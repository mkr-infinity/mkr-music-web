import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Info, ListMusic, Search, Sparkles } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getAssetUrl, getRouteUrl, handleScreenshotError } from '@/lib/assets';
import { LAST_UPDATED } from '@/lib/seo-data';

export const SpotifyImportPage: React.FC = () => {
  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-20 space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          Spotify Import Guide
        </span>
      </nav>

      <header className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] items-center">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-anime-cream leading-tight">
            How to Import Spotify Playlists into MKR Music
          </h1>
          <p className="text-base sm:text-lg text-anime-cream/75">
            Move your playlists, liked songs, and followed artists into MKR Music on Android with
            automatic track matching—no paid subscription or API key required.
          </p>
          <p className="font-mono text-xs text-anime-cream/60">
            Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
          </p>
          <div className="pt-2">
            <a
              href={OFFICIAL_LINKS.universalApkDownload}
              download={OFFICIAL_LINKS.universalApkName}
              className="liquid-glass-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm sm:text-base"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download MKR Music APK</span>
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-2xl border border-white/15 bg-graphite-900 aspect-[9/19.5]">
          <img
            src={getAssetUrl('assets/screenshots/spotify.jpg')}
            onError={(e) => handleScreenshotError(e, 'spotify.jpg')}
            alt="MKR Music Spotify playlist import screen on Android"
            width={540}
            height={1170}
            className="h-full w-full object-cover"
          />
        </div>
      </header>

      <section className="space-y-4" aria-labelledby="import-steps-heading">
        <h2 id="import-steps-heading" className="text-2xl font-bold text-anime-cream">
          How playlist migration works
        </h2>

        <ol className="grid gap-4 md:grid-cols-3">
          <li className="neo-glass-card rounded-2xl p-5 space-y-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-anime-green/15 text-anime-green">
              <ListMusic className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-anime-cream">1. Copy your playlist link</h3>
            <p className="text-sm text-anime-cream/75 leading-relaxed">
              In Spotify, open any public playlist or album, tap Share, and copy the link.
            </p>
          </li>

          <li className="neo-glass-card rounded-2xl p-5 space-y-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-anime-green/15 text-anime-green">
              <Search className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-anime-cream">2. Paste into MKR Music</h3>
            <p className="text-sm text-anime-cream/75 leading-relaxed">
              Open the Spotify Import screen in MKR Music and paste the link. No developer API key
              setup is needed.
            </p>
          </li>

          <li className="neo-glass-card rounded-2xl p-5 space-y-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-anime-green/15 text-anime-green">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-anime-cream">3. Stream or cache offline</h3>
            <p className="text-sm text-anime-cream/75 leading-relaxed">
              MKR Music matches each track against its YouTube Music and JioSaavn engines so you
              can play immediately or cache tracks offline.
            </p>
          </li>
        </ol>
      </section>

      <section className="neo-glass-card rounded-2xl p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-anime-cream">What gets imported</h2>
        <ul className="space-y-2 text-sm text-anime-cream/75">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-anime-green mt-0.5" aria-hidden="true" />
            <span>Track titles, artists, and playlist order preserved locally on your device.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-anime-green mt-0.5" aria-hidden="true" />
            <span>Works alongside YouTube Music library sync and JioSaavn search in one queue.</span>
          </li>
        </ul>
        <p className="flex items-start gap-2 pt-2 text-xs text-anime-cream/65">
          <Info className="h-4 w-4 shrink-0 text-anime-yellow mt-0.5" aria-hidden="true" />
          <span>
            Disclaimer: MKR Music is an independent open-source app and is not affiliated with
            Spotify, YouTube, or JioSaavn.
          </span>
        </p>
      </section>

      <nav aria-label="Related guides" className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
        <a
          href={getRouteUrl('/install/')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-anime-cream hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>APK Install Guide</span>
        </a>
        <a
          href={getRouteUrl('/')}
          className="liquid-glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm"
        >
          <span>Explore All Features</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </nav>
    </article>
  );
};
