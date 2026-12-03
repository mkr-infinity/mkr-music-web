import { defineConfig, build as viteBuild, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { PAGE_META, FAQ_ITEMS, LAST_UPDATED, CORE_FEATURES, type AppRoute } from './src/lib/seo-data';
import { EMPTY_RELEASE, type ReleaseInfo } from './src/lib/release';
import { parseAndSanitizeChangelog, type ChangelogRelease } from './src/lib/changelog';
import { parseAndSanitizePrivacy, type PrivacyDocument } from './src/lib/privacy';

const DEFAULT_FALLBACK_URL = 'https://mkr-infinity.github.io/mkr-music-web/';
const UPSTREAM_CHANGELOG_URL = 'https://raw.githubusercontent.com/mkr-infinity/mkr-music/main/CHANGELOG.md';
const UPSTREAM_RELEASE_URL = 'https://api.github.com/repos/mkr-infinity/mkr-music/releases/latest';

interface SiteResolution {
  siteUrl: string;
  origin: string;
  basePath: string;
  hostname: string;
  isCustomDomain: boolean;
}

function resolveSite(): SiteResolution {
  let rawCandidate = (process.env.SITE_URL || '').trim();
  let fallback = DEFAULT_FALLBACK_URL;

  try {
    const cfgRaw = fs.readFileSync(path.resolve(__dirname, 'site.config.json'), 'utf8');
    const cfg = JSON.parse(cfgRaw) as { siteUrl?: string; fallbackUrl?: string };
    if (cfg.fallbackUrl?.trim()) fallback = cfg.fallbackUrl.trim();
    if (!rawCandidate && cfg.siteUrl?.trim()) rawCandidate = cfg.siteUrl.trim();
  } catch {
    // Use fallback
  }

  let parsed: URL;
  try {
    parsed = new URL(rawCandidate || fallback);
  } catch {
    parsed = new URL(DEFAULT_FALLBACK_URL);
  }

  let basePath = parsed.pathname || '/';
  if (!basePath.startsWith('/')) basePath = `/${basePath}`;
  if (!basePath.endsWith('/')) basePath = `${basePath}/`;

  const siteUrl = `${parsed.origin}${basePath}`;
  const hostname = parsed.hostname;
  const isCustomDomain =
    !hostname.endsWith('.github.io') && hostname !== 'localhost' && hostname !== '127.0.0.1';

  return { siteUrl, origin: parsed.origin, basePath, hostname, isCustomDomain };
}

async function fetchTextWithTimeout(url: string, timeoutMs = 3500): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'mkr-music-web-build' },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function loadLatestRelease(changelog: ChangelogRelease[]): Promise<ReleaseInfo> {
  const latestFromChangelog = changelog[0]?.version || '';
  const latestDateFromChangelog = changelog[0]?.date || '';
  const raw = await fetchTextWithTimeout(UPSTREAM_RELEASE_URL);
  if (!raw) {
    return {
      ...EMPTY_RELEASE,
      version: latestFromChangelog,
      publishedAt: latestDateFromChangelog,
    };
  }
  try {
    const data = JSON.parse(raw) as {
      tag_name?: string;
      published_at?: string;
      assets?: Array<{ name?: string; size?: number }>;
    };
    const apk = data.assets?.find((a) => a.name?.endsWith('.apk')) ?? data.assets?.[0];
    const sizeBytes = apk?.size && apk.size > 0 ? apk.size : 0;
    const sizeLabel = sizeBytes > 0 ? `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB` : '';
    return {
      version: data.tag_name || latestFromChangelog,
      sizeBytes,
      sizeLabel,
      publishedAt: (data.published_at || latestDateFromChangelog).slice(0, 10),
    };
  } catch {
    return {
      ...EMPTY_RELEASE,
      version: latestFromChangelog,
      publishedAt: latestDateFromChangelog,
    };
  }
}

async function loadChangelog(): Promise<{ releases: ChangelogRelease[]; rawMarkdown: string }> {
  const liveMd = await fetchTextWithTimeout(UPSTREAM_CHANGELOG_URL);
  if (liveMd && liveMd.includes('## ')) {
    return { releases: parseAndSanitizeChangelog(liveMd), rawMarkdown: liveMd };
  }
  const fallbackPath = path.resolve(__dirname, 'src/data/CHANGELOG.fallback.md');
  const fallbackMd = fs.existsSync(fallbackPath) ? fs.readFileSync(fallbackPath, 'utf8') : '';
  return { releases: parseAndSanitizeChangelog(fallbackMd), rawMarkdown: fallbackMd };
}

function loadPrivacy(): { doc: PrivacyDocument; rawMarkdown: string } {
  const privacyPath = path.resolve(__dirname, 'PRIVACY.md');
  const rawMarkdown = fs.existsSync(privacyPath) ? fs.readFileSync(privacyPath, 'utf8') : '';
  return { doc: parseAndSanitizePrivacy(rawMarkdown), rawMarkdown };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHead(
  route: AppRoute,
  site: SiteResolution,
  release: ReleaseInfo,
  versionRelease?: ChangelogRelease
): string {
  const meta = PAGE_META[route];
  const title = versionRelease
    ? `MKR Music ${versionRelease.version} Changelog — Release Notes & Fixes`
    : meta.title;
  const description = versionRelease
    ? `What is new in MKR Music ${versionRelease.version}${versionRelease.date ? ` (${versionRelease.date})` : ''} for Android: new features, improvements, and bug fixes.`
    : meta.description;
  const canonicalUrl = versionRelease
    ? `${site.siteUrl}changelog/${versionRelease.slug}/`
    : route === '/'
      ? site.siteUrl
      : `${site.siteUrl}${route.replace(/^\/+/, '')}`;
  const ogImageUrl = `${site.siteUrl}og-image.png`;
  const robots = meta.robots || 'index, follow';

  const personSchema = {
    '@type': 'Person',
    '@id': `${site.siteUrl}#developer`,
    name: 'Mohammad Kaif Raja',
    alternateName: 'mkr-infinity',
    url: 'https://mkr-infinity.github.io',
    sameAs: [
      'https://github.com/mkr-infinity',
      'https://www.instagram.com/mkr_infinity',
      'https://t.me/mkr_infinity',
    ],
  };

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${site.siteUrl}#website`,
    url: site.siteUrl,
    name: 'MKR Music',
    alternateName: ['MKR Music App', 'mkr-music'],
    description: PAGE_META['/'].description,
    about: { '@id': `${site.siteUrl}#app` },
    inLanguage: 'en',
    publisher: { '@id': `${site.siteUrl}#organization` },
  };

  const orgSchema = {
    '@type': 'Organization',
    '@id': `${site.siteUrl}#organization`,
    name: 'MKR Music',
    url: site.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${site.siteUrl}favicon-512x512.png`,
      width: 512,
      height: 512,
    },
    founder: { '@id': `${site.siteUrl}#developer` },
    sameAs: ['https://github.com/mkr-infinity/mkr-music'],
  };

  const appSchema = {
    '@type': 'SoftwareApplication',
    '@id': `${site.siteUrl}#app`,
    name: 'MKR Music',
    alternateName: 'mkr-music',
    description: PAGE_META['/'].description,
    operatingSystem: 'Android 8.0+',
    softwareRequirements: 'Android 8.0 or higher',
    applicationCategory: 'MultimediaApplication',
    ...(release.version ? { softwareVersion: release.version } : {}),
    ...(release.sizeLabel ? { fileSize: release.sizeLabel } : {}),
    keywords:
      'MKR Music, mkr-music, MKR Music APK, free open-source Android music player, YouTube Music player Android, Spotify playlist import, offline music player synced lyrics',
    image: ogImageUrl,
    screenshot: [
      `${site.siteUrl}assets/screenshots/immersive_player.jpg`,
      `${site.siteUrl}assets/screenshots/home.jpg`,
      `${site.siteUrl}assets/screenshots/lyrics.jpg`,
      `${site.siteUrl}assets/screenshots/equalizer.jpg`,
    ],
    featureList: CORE_FEATURES,
    sameAs: ['https://github.com/mkr-infinity/mkr-music'],
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: site.siteUrl,
    installUrl: `${site.siteUrl}install/`,
    releaseNotes: `${site.siteUrl}changelog/`,
    downloadUrl:
      'https://github.com/mkr-infinity/mkr-music/releases/latest/download/mkr-music-universal.apk',
    author: { '@id': `${site.siteUrl}#developer` },
    datePublished: '2026-10-24',
    dateModified: release.publishedAt || LAST_UPDATED,
  };

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: site.siteUrl,
    },
  ];
  if (route !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbName,
      item: `${site.siteUrl}${route.replace(/^\/+/, '')}`,
    });
  }
  if (versionRelease) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: versionRelease.version,
      item: canonicalUrl,
    });
  }

  const graph: Record<string, unknown>[] = [
    personSchema,
    orgSchema,
    websiteSchema,
    appSchema,
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (route === '/') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (route === '/about/') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': `${site.siteUrl}#website` },
      about: { '@id': `${site.siteUrl}#app` },
      mainEntity: { '@id': `${site.siteUrl}#developer` },
      primaryImageOfPage: ogImageUrl,
      dateModified: LAST_UPDATED,
    });
  }

  if (route === '/install/') {
    graph.push({
      '@type': 'HowTo',
      name: 'How to Install MKR Music APK on Android',
      description:
        'Download the official MKR Music Universal APK from GitHub Releases and install it safely on Android 8.0+.',
      totalTime: 'PT2M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Download the Universal APK',
          text: 'Download mkr-music-universal.apk from the official MKR Music GitHub Releases page.',
          url: `${site.siteUrl}install/`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Allow browser installs',
          text: 'Open the downloaded APK and allow your browser to install unknown apps when Android prompts.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Confirm installation',
          text: 'Tap Install and follow any Google Play Protect verification prompt if shown.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Open MKR Music',
          text: 'Launch MKR Music, stream YouTube Music ad-free, or import your Spotify playlists.',
        },
      ],
    });
  }

  if (route === '/features/') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does ad-free streaming work in MKR Music?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'MKR Music streams songs from YouTube Music with zero banner or audio ads. You can search and play immediately without signing in, or optionally connect your account to sync likes and playlists.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I import my Spotify playlists?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, MKR Music includes built-in Spotify and CSV playlist import with automatic track matching. You do not need a paid subscription to bring your playlists over.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does offline listening work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'MKR Music works as an offline music player APK with song downloads and automatic smart caching (5s to 90s delay). Cached songs and local playlists are stored directly on your Android phone.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does MKR Music include synced lyrics and an equalizer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, MKR Music displays word-by-word and line-synced lyrics over blurred artwork and lets you tap any line to jump to that verse. It also includes a 10-band equalizer with presets, bass boost, and quick Bluetooth output switching.',
          },
        },
      ],
    });
  }

  if (route === '/offline-music-player/') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does smart offline caching work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In Settings -> Storage, you can set a caching delay between 5 and 90 seconds and cap maximum cache size. Songs you listen past that delay are saved automatically so they replay offline without using mobile data again.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do synced lyrics and local playlists work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'MKR Music supports word-by-word and line-by-line lyrics with provider switching and tap-to-seek. You can also create, reorder, and play local playlists saved on your device.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I back up my offline playlists?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Open Settings -> Backup & Restore to export your playlists, listening history, and preferences into a local archive file you can restore anytime or when switching phones.',
          },
        },
      ],
    });
  }

  if (route === '/privacy/') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': `${site.siteUrl}#website` },
      about: { '@id': `${site.siteUrl}#app` },
      primaryImageOfPage: ogImageUrl,
      dateModified: LAST_UPDATED,
    });
  }

  if (route === '/changelog/') {
    const highlights = versionRelease
      ? versionRelease.sections.flatMap((s) => s.items.map((i) => i.title)).slice(0, 12)
      : CORE_FEATURES.slice(0, 8);
    graph.push({
      '@type': 'TechArticle',
      headline: title,
      description,
      image: ogImageUrl,
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      url: canonicalUrl,
      datePublished: versionRelease?.date || release.publishedAt || LAST_UPDATED,
      dateModified: versionRelease?.date || release.publishedAt || LAST_UPDATED,
      author: { '@id': `${site.siteUrl}#developer` },
      publisher: { '@id': `${site.siteUrl}#organization` },
      about: { '@id': `${site.siteUrl}#app` },
      keywords: highlights.join(', '),
    });
  }

  if (route !== '/404/' && route !== '/privacy/' && route !== '/about/') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': `${site.siteUrl}#website` },
      about: { '@id': `${site.siteUrl}#app` },
      primaryImageOfPage: ogImageUrl,
      dateModified: versionRelease?.date || release.publishedAt || LAST_UPDATED,
    });
  }

  const finalGraph = route === '/404/' ? [] : graph;
  const jsonLd = finalGraph.length > 0 ? JSON.stringify({ '@context': 'https://schema.org', '@graph': finalGraph }) : '';
  const robotsContent =
    route === '/404/'
      ? robots
      : `${robots}, max-image-preview:large, max-snippet:-1, max-video-preview:-1`;
  const ogType = route === '/changelog/' ? 'article' : 'website';
  const keywords =
    'MKR Music, mkr-music, MKR Music APK, free open-source Android music player, ad-free YouTube Music player Android, Spotify playlist import, offline music player synced lyrics';

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    ...(route === '/404/' ? [] : [`<meta name="keywords" content="${escapeHtml(keywords)}" />`, `<meta name="author" content="Mohammad Kaif Raja" />`]),
    `<meta name="robots" content="${robotsContent}" />`,
    ...(route === '/404/' ? [] : [`<link rel="canonical" href="${canonicalUrl}" />`]),
    `<link rel="icon" href="${site.basePath}favicon.ico" sizes="any" />`,
    `<link rel="shortcut icon" href="${site.basePath}favicon.ico" />`,
    `<link rel="icon" type="image/png" sizes="48x48" href="${site.basePath}favicon-48x48.png" />`,
    `<link rel="icon" type="image/png" sizes="96x96" href="${site.basePath}favicon-96x96.png" />`,
    `<link rel="icon" type="image/png" sizes="192x192" href="${site.basePath}favicon-192x192.png" />`,
    `<link rel="icon" type="image/png" sizes="512x512" href="${site.basePath}favicon-512x512.png" />`,
    `<link rel="apple-touch-icon" sizes="180x180" href="${site.basePath}apple-touch-icon.png" />`,
    `<link rel="manifest" href="${site.basePath}site.webmanifest" />`,
    ...(route === '/404/'
      ? []
      : [
          `<meta property="og:locale" content="en_US" />`,
          `<meta property="og:site_name" content="MKR Music" />`,
          `<meta property="og:type" content="${ogType}" />`,
          `<meta property="og:url" content="${canonicalUrl}" />`,
          `<meta property="og:title" content="${escapeHtml(title)}" />`,
          `<meta property="og:description" content="${escapeHtml(description)}" />`,
          `<meta property="og:image" content="${ogImageUrl}" />`,
          `<meta property="og:image:type" content="image/png" />`,
          `<meta property="og:image:alt" content="${escapeHtml(title)}" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
          `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
          `<meta name="twitter:image" content="${ogImageUrl}" />`,
          `<meta name="twitter:image:alt" content="${escapeHtml(title)}" />`,
        ]),
    ...(jsonLd ? [`<script type="application/ld+json">${jsonLd}</script>`] : []),
  ].join('\n    ');
}

function prerenderAndSeoPlugin(
  site: SiteResolution,
  isSsr: boolean,
  release: ReleaseInfo,
  changelog: ChangelogRelease[],
  rawChangelogMd: string,
  privacy: PrivacyDocument,
  rawPrivacyMd: string
): Plugin {
  return {
    name: 'mkr-prerender-seo',
    async closeBundle() {
      if (isSsr) return;

      const distDir = path.resolve(__dirname, 'dist');
      const ssrOutDir = path.resolve(__dirname, 'dist-ssr');
      const templatePath = path.join(distDir, 'index.html');
      if (!fs.existsSync(templatePath)) return;

      const template = fs.readFileSync(templatePath, 'utf8');

      await viteBuild({
        configFile: false,
        base: site.basePath,
        plugins: [react()],
        define: {
          __MKR_RELEASE__: JSON.stringify(release),
          __MKR_CHANGELOG__: JSON.stringify(changelog),
          __MKR_PRIVACY__: JSON.stringify(privacy),
        },
        resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
        build: {
          ssr: path.resolve(__dirname, 'src/entry-server.tsx'),
          outDir: ssrOutDir,
          emptyOutDir: true,
          rollupOptions: {
            output: { format: 'esm', entryFileNames: 'entry-server.mjs' },
          },
        },
        logLevel: 'silent',
      });

      const ssrEntryUrl = `${pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href}?t=${Date.now()}`;
      const { render } = (await import(ssrEntryUrl)) as {
        render: (route: AppRoute, versionSlug?: string) => string;
      };

      const routes: Array<{ route: AppRoute; outFile: string; versionRelease?: ChangelogRelease }> = [
        { route: '/', outFile: path.join(distDir, 'index.html') },
        { route: '/install/', outFile: path.join(distDir, 'install', 'index.html') },
        { route: '/features/', outFile: path.join(distDir, 'features', 'index.html') },
        {
          route: '/offline-music-player/',
          outFile: path.join(distDir, 'offline-music-player', 'index.html'),
        },
        { route: '/changelog/', outFile: path.join(distDir, 'changelog', 'index.html') },
        ...changelog.map((rel) => ({
          route: '/changelog/' as AppRoute,
          outFile: path.join(distDir, 'changelog', rel.slug, 'index.html'),
          versionRelease: rel,
        })),
        { route: '/about/', outFile: path.join(distDir, 'about', 'index.html') },
        { route: '/privacy/', outFile: path.join(distDir, 'privacy', 'index.html') },
        { route: '/404/', outFile: path.join(distDir, '404.html') },
      ];

      for (const { route, outFile, versionRelease } of routes) {
        const appHtml = render(route, versionRelease?.slug);
        const headHtml = buildRouteHead(route, site, release, versionRelease);
        let pageHtml = template.replace(
          /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
          headHtml
        );
        pageHtml = pageHtml.replace('<!--APP_HTML-->', appHtml);
        fs.mkdirSync(path.dirname(outFile), { recursive: true });
        fs.writeFileSync(outFile, pageHtml, 'utf8');
      }

      const latestDate = release.publishedAt || LAST_UPDATED;
      const sitemapUrls = [
        {
          loc: site.siteUrl,
          lastmod: latestDate,
          priority: '1.0',
          images: [
            `${site.siteUrl}og-image.png`,
            `${site.siteUrl}assets/screenshots/immersive_player.jpg`,
            `${site.siteUrl}assets/screenshots/home.jpg`,
            `${site.siteUrl}assets/screenshots/lyrics.jpg`,
          ],
        },
        { loc: `${site.siteUrl}install/`, lastmod: latestDate, priority: '0.8', images: [] as string[] },
        { loc: `${site.siteUrl}features/`, lastmod: latestDate, priority: '0.8', images: [] as string[] },
        { loc: `${site.siteUrl}offline-music-player/`, lastmod: latestDate, priority: '0.8', images: [] as string[] },
        { loc: `${site.siteUrl}changelog/`, lastmod: latestDate, priority: '0.8', images: [] as string[] },
        ...changelog.map((rel) => ({
          loc: `${site.siteUrl}changelog/${rel.slug}/`,
          lastmod: rel.date || latestDate,
          priority: '0.7',
          images: [] as string[],
        })),
        { loc: `${site.siteUrl}about/`, lastmod: LAST_UPDATED, priority: '0.8', images: [] as string[] },
        { loc: `${site.siteUrl}privacy/`, lastmod: LAST_UPDATED, priority: '0.8', images: [] as string[] },
      ];
      const sitemapXml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
        sitemapUrls
          .map(
            (u) =>
              `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>${
                u.images.length
                  ? '\n' + u.images.map((img) => `    <image:image><image:loc>${img}</image:loc></image:image>`).join('\n')
                  : ''
              }\n  </url>`
          )
          .join('\n') +
        `\n</urlset>\n`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

      const robotsTxt = [
        'User-agent: *',
        'Allow: /',
        '',
        ...['Googlebot', 'Googlebot-Image', 'Bingbot', 'msnbot', 'DuckDuckBot', 'YandexBot', 'Applebot', 'Applebot-Extended', 'OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'Google-Extended'].flatMap(
          (ua) => [`User-agent: ${ua}`, 'Allow: /', '']
        ),
        `Sitemap: ${site.siteUrl}sitemap.xml`,
        '',
      ].join('\n');
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

      const latestRel = changelog[0];
      const latestHighlights = latestRel
        ? latestRel.sections
            .flatMap((s) => s.items.map((i) => `- [${s.kind}] ${i.title}${i.detail ? `: ${i.detail}` : ''}`))
            .slice(0, 12)
        : [];

      const releaseMetaSummary = [release.version, release.sizeLabel ? `APK ${release.sizeLabel}` : '', 'GPL-3.0']
        .filter(Boolean)
        .join(', ');

      const llmsTxt = [
        '# MKR Music',
        '',
        `> Free, open-source Android music player (${releaseMetaSummary}) for Android 8.0+. Streams YouTube Music ad-free, imports Spotify playlists, and supports offline caching, local playlists, synced lyrics, and a 10-band equalizer.`,
        '',
        '## Core Guides & Pages',
        `- Official Website: ${site.siteUrl}`,
        `- Features Overview: ${site.siteUrl}features/`,
        `- Offline Player & Lyrics Guide: ${site.siteUrl}offline-music-player/`,
        `- Install Guide: ${site.siteUrl}install/`,
        `- Changelog: ${site.siteUrl}changelog/`,
        `- Changelog (Raw Markdown): ${site.siteUrl}changelog.md`,
        ...changelog.map((rel) => `- Changelog ${rel.version}: ${site.siteUrl}changelog/${rel.slug}/`),
        `- About: ${site.siteUrl}about/`,
        `- Privacy Policy: ${site.siteUrl}privacy/`,
        `- Privacy Policy (Raw Markdown): ${site.siteUrl}privacy.md`,
        `- Full LLM Context: ${site.siteUrl}llms-full.txt`,
        `- XML Sitemap: ${site.siteUrl}sitemap.xml`,
        '',
        '## Specifications',
        '- Package / Repo: https://github.com/mkr-infinity/mkr-music',
        '- Official APK Download: https://github.com/mkr-infinity/mkr-music/releases/latest/download/mkr-music-universal.apk',
        `- Latest Version: ${[release.version || 'latest', release.sizeLabel ? `(${release.sizeLabel} release asset)` : ''].filter(Boolean).join(' ')}`,
        '- Minimum OS: Android 8.0+ (API 26+)',
        '- License: GPL-3.0 (Free, no ads, no paid tiers)',
        `- Last Updated: ${LAST_UPDATED}`,
        '',
        '## Key Features',
        ...CORE_FEATURES.map((f) => `- ${f}`),
        ...(latestRel
          ? [
              '',
              `## Latest Release Highlights (${latestRel.version}${latestRel.date ? ` - ${latestRel.date}` : ''})`,
              ...latestHighlights,
            ]
          : []),
        '',
        '## Disclaimer',
        'MKR Music is an independent open-source project by Mohammad Kaif Raja (mkr-infinity) and is not affiliated with Spotify, YouTube, or Google.',
        '',
      ].join('\n');
      fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');

      const llmsFullTxt = [
        llmsTxt,
        '## Frequently Asked Questions',
        ...FAQ_ITEMS.flatMap((item) => [`### ${item.question}`, item.answer, '']),
        ...(rawPrivacyMd ? ['## Privacy Policy', rawPrivacyMd.trim(), ''] : []),
      ].join('\n');
      fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
      if (rawPrivacyMd) {
        fs.writeFileSync(path.join(distDir, 'privacy.md'), rawPrivacyMd, 'utf8');
      }
      if (rawChangelogMd) {
        fs.writeFileSync(path.join(distDir, 'changelog.md'), rawChangelogMd, 'utf8');
      }

      if (site.isCustomDomain) {
        fs.writeFileSync(path.join(distDir, 'CNAME'), `${site.hostname}\n`, 'utf8');
      }

      const indexNowKey = (process.env.INDEXNOW_KEY || '').trim();
      if (indexNowKey) {
        fs.writeFileSync(path.join(distDir, `${indexNowKey}.txt`), `${indexNowKey}\n`, 'utf8');
      }

      fs.rmSync(ssrOutDir, { recursive: true, force: true });
    },
  };
}

export default defineConfig(async ({ isSsrBuild }) => {
  const site = resolveSite();
  const { releases: changelog, rawMarkdown: rawChangelogMd } = await loadChangelog();
  const { doc: privacy, rawMarkdown: rawPrivacyMd } = loadPrivacy();
  const release = await loadLatestRelease(changelog);

  return {
    plugins: [
      react(),
      prerenderAndSeoPlugin(
        site,
        Boolean(isSsrBuild),
        release,
        changelog,
        rawChangelogMd,
        privacy,
        rawPrivacyMd
      ),
    ],
    base: site.basePath,
    define: {
      __MKR_RELEASE__: JSON.stringify(release),
      __MKR_CHANGELOG__: JSON.stringify(changelog),
      __MKR_PRIVACY__: JSON.stringify(privacy),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            lucide: ['lucide-react'],
          },
        },
      },
    },
    server: {
      port: 5000,
      host: '0.0.0.0',
      allowedHosts: true,
    },
    preview: {
      port: 5000,
      host: '0.0.0.0',
      allowedHosts: true,
    },
  };
});
