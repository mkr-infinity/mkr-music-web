import { defineConfig, build as viteBuild, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { PAGE_META, FAQ_ITEMS, LAST_UPDATED, CORE_FEATURES, type AppRoute } from './src/lib/seo-data';

const DEFAULT_FALLBACK_URL = 'https://mkr-infinity.github.io/mkr-music-web/';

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

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHead(route: AppRoute, site: SiteResolution): string {
  const meta = PAGE_META[route];
  const canonicalUrl =
    route === '/' ? site.siteUrl : `${site.siteUrl}${route.replace(/^\/+/, '')}`;
  const ogImageUrl = `${site.siteUrl}og-image.png`;
  const robots = meta.robots || 'index, follow';

  const personSchema = {
    '@type': 'Person',
    '@id': `${site.siteUrl}#developer`,
    name: 'MKR Infinity',
    url: 'https://mkr-infinity.github.io',
    sameAs: ['https://github.com/mkr-infinity'],
  };

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${site.siteUrl}#website`,
    url: site.siteUrl,
    name: 'MKR Music',
    publisher: { '@id': `${site.siteUrl}#developer` },
  };

  const appSchema = {
    '@type': 'SoftwareApplication',
    '@id': `${site.siteUrl}#app`,
    name: 'MKR Music',
    operatingSystem: 'Android 8.0+',
    applicationCategory: 'MusicApplication',
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: site.siteUrl,
    downloadUrl:
      'https://github.com/mkr-infinity/mkr-music/releases/latest/download/mkr-music-universal.apk',
    author: { '@id': `${site.siteUrl}#developer` },
    dateModified: LAST_UPDATED,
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
      item: canonicalUrl,
    });
  }

  const graph: Record<string, unknown>[] = [
    personSchema,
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

  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:site_name" content="MKR Music" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${ogImageUrl}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImageUrl}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

function prerenderAndSeoPlugin(site: SiteResolution, isSsr: boolean): Plugin {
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
      const { render } = (await import(ssrEntryUrl)) as { render: (route: AppRoute) => string };

      const routes: Array<{ route: AppRoute; outFile: string }> = [
        { route: '/', outFile: path.join(distDir, 'index.html') },
        { route: '/install/', outFile: path.join(distDir, 'install', 'index.html') },
        { route: '/spotify-import/', outFile: path.join(distDir, 'spotify-import', 'index.html') },
        { route: '/404/', outFile: path.join(distDir, '404.html') },
      ];

      for (const { route, outFile } of routes) {
        const appHtml = render(route);
        const headHtml = buildRouteHead(route, site);
        let pageHtml = template.replace(
          /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
          headHtml
        );
        pageHtml = pageHtml.replace('<!--APP_HTML-->', appHtml);
        fs.mkdirSync(path.dirname(outFile), { recursive: true });
        fs.writeFileSync(outFile, pageHtml, 'utf8');
      }

      // Generate sitemap.xml, robots.txt, llms.txt, and optional CNAME
      const indexRoutes: AppRoute[] = ['/', '/install/', '/spotify-import/'];
      const sitemapXml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        indexRoutes
          .map((r) => {
            const loc = r === '/' ? site.siteUrl : `${site.siteUrl}${r.replace(/^\/+/, '')}`;
            const priority = r === '/' ? '1.0' : '0.8';
            return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${LAST_UPDATED}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
          })
          .join('\n') +
        `\n</urlset>\n`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

      const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${site.siteUrl}sitemap.xml\n`;
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

      const llmsTxt = [
        '# MKR Music',
        '',
        '> Free, open-source Android music player (GPL-3.0) for Android 8.0+. Streams YouTube Music and JioSaavn in one app, imports Spotify playlists, and includes a 10-band equalizer, synced lyrics, and smart offline caching with zero ads.',
        '',
        `- Official Website: ${site.siteUrl}`,
        `- Install Guide: ${site.siteUrl}install/`,
        `- Spotify Import Guide: ${site.siteUrl}spotify-import/`,
        '- GitHub Repository: https://github.com/mkr-infinity/mkr-music',
        '- Official APK Download: https://github.com/mkr-infinity/mkr-music/releases/latest/download/mkr-music-universal.apk',
        `- Last Updated: ${LAST_UPDATED}`,
        '',
        '## Key Features',
        ...CORE_FEATURES.map((f) => `- ${f}`),
        '',
        '## Disclaimer',
        'MKR Music is an independent open-source project and is not affiliated with Spotify, YouTube, or JioSaavn.',
        '',
      ].join('\n');
      fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');

      if (site.isCustomDomain) {
        fs.writeFileSync(path.join(distDir, 'CNAME'), `${site.hostname}\n`, 'utf8');
      }

      fs.rmSync(ssrOutDir, { recursive: true, force: true });
    },
  };
}

export default defineConfig(({ isSsrBuild }) => {
  const site = resolveSite();

  return {
    plugins: [react(), prerenderAndSeoPlugin(site, Boolean(isSsrBuild))],
    base: site.basePath,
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
