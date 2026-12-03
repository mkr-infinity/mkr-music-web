import React from 'react';
import { ArrowLeft, ArrowRight, Download, FolderArchive, HardDrive, Music } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getAssetUrl, getRouteUrl, handleScreenshotError } from '@/lib/assets';
import { LAST_UPDATED } from '@/lib/seo-data';

export const OfflinePlayerPage: React.FC = () => {
  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-20 space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          Offline Player &amp; Lyrics
        </span>
      </nav>

      <header className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] items-center">
        <div className="space-y-4">
          <h1
            className="font-extrabold tracking-tight text-anime-cream leading-tight"
            style={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 3.25rem)' }}
          >
            Offline Music Player &amp; Synced Lyrics for Android
          </h1>
          <p className="text-base sm:text-lg text-anime-cream/80">
            MKR Music lets you download songs, auto-cache tracks while you listen, organize local
            playlists on your phone, and read time-synced lyrics without ads.
          </p>
          <p className="font-mono text-xs text-anime-cream/60">
            Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time> • Android 8.0+
          </p>
          <div className="pt-2">
            <a
              href={OFFICIAL_LINKS.universalApkDownload}
              download={OFFICIAL_LINKS.universalApkName}
              className="clay-cookie-btn text-sm"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Offline Music Player APK</span>
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[14.5rem] clay-card p-2.5">
          <div className="overflow-hidden rounded-2xl bg-graphite-950 aspect-[9/19.5]">
            <img
              src={getAssetUrl('assets/screenshots/storage_cache.jpg')}
              onError={(e) => handleScreenshotError(e, 'storage_cache.jpg')}
              alt="MKR Music offline storage and cache settings on Android"
              width={540}
              height={1170}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <div className="clay-card p-6 space-y-2.5">
          <div className="flex items-center gap-2.5 text-anime-green">
            <HardDrive size={20} aria-hidden="true" />
            <h2 className="text-xl font-bold text-anime-cream">
              How does smart offline caching work?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-anime-cream/80 leading-relaxed">
            In Settings → Storage, you can set a caching delay between 5 and 90 seconds and cap
            maximum cache size. Songs you listen past that delay are saved automatically so they
            replay offline without using mobile data again.
          </p>
        </div>

        <div className="clay-card p-6 space-y-2.5">
          <div className="flex items-center gap-2.5 text-anime-yellow">
            <Music size={20} aria-hidden="true" />
            <h2 className="text-xl font-bold text-anime-cream">
              How do synced lyrics and local playlists work?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-anime-cream/80 leading-relaxed">
            MKR Music supports word-by-word and line-by-line lyrics with provider switching and
            tap-to-seek. You can also create, reorder, and play local playlists saved on your
            device.
          </p>
        </div>

        <div className="clay-emerald p-6 space-y-2.5">
          <div className="flex items-center gap-2.5 text-anime-green">
            <FolderArchive size={20} aria-hidden="true" />
            <h2 className="text-xl font-bold text-anime-cream">
              How do I back up my offline playlists?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-anime-cream/85 leading-relaxed">
            Open Settings → Backup &amp; Restore to export your playlists, listening history, and
            preferences into a local archive file you can restore anytime or when switching phones.
          </p>
        </div>
      </section>

      <nav aria-label="Related pages" className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
        <a href={getRouteUrl('/features/')} className="clay-cookie-secondary text-sm">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>All Features</span>
        </a>
        <a href={getRouteUrl('/install/')} className="clay-cookie-btn text-sm">
          <span>How to Install APK</span>
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </article>
  );
};
