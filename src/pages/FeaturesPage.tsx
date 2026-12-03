import React from 'react';
import { ArrowLeft, ArrowRight, Download, HardDrive, Music2, Sliders, Sparkles, Users } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getRouteUrl } from '@/lib/assets';
import { LAST_UPDATED } from '@/lib/seo-data';

const FEATURE_BLOCKS = [
  {
    icon: Sparkles,
    heading: 'How does ad-free streaming work in MKR Music?',
    answer:
      'MKR Music streams songs from YouTube Music with zero banner or audio ads. You can search and play immediately without signing in, or optionally connect your account to sync likes and playlists.',
  },
  {
    icon: Music2,
    heading: 'Can I import my Spotify playlists?',
    answer:
      'Yes, MKR Music includes built-in Spotify and CSV playlist import with automatic track matching. You do not need a paid subscription to bring your playlists over.',
  },
  {
    icon: HardDrive,
    heading: 'How does offline listening work?',
    answer:
      'MKR Music works as an offline music player APK with song downloads and automatic smart caching (5s to 90s delay). Cached songs and local playlists are stored directly on your Android phone.',
  },
  {
    icon: Sliders,
    heading: 'Does MKR Music include synced lyrics and an equalizer?',
    answer:
      'Yes, MKR Music displays word-by-word and line-synced lyrics over blurred artwork and lets you tap any line to jump to that verse. It also includes a 10-band equalizer with presets, bass boost, and quick Bluetooth output switching.',
  },
  {
    icon: Users,
    heading: 'What optional social features are included?',
    answer:
      'You can optionally listen in sync with friends in Listen Together rooms, show your active song on Discord Rich Presence, or scrobble plays to Last.fm.',
  },
];

export const FeaturesPage: React.FC = () => {
  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-20 space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          Features
        </span>
      </nav>

      <header className="space-y-4">
        <h1
          className="font-extrabold tracking-tight text-anime-cream leading-tight"
          style={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 3.25rem)' }}
        >
          MKR Music Features — Free Ad-Free Android Music Player
        </h1>
        <p className="text-base sm:text-lg text-anime-cream/80 max-w-2xl">
          MKR Music is a free, open-source (GPL-3.0) music player app for Android 8.0+ combining
          ad-free streaming, offline caching, synced lyrics, and a 10-band equalizer.
        </p>
        <p className="font-mono text-xs text-anime-cream/60">
          Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={OFFICIAL_LINKS.universalApkDownload}
            download={OFFICIAL_LINKS.universalApkName}
            className="clay-cookie-btn text-sm"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Universal APK</span>
          </a>
          <a href={getRouteUrl('/install/')} className="clay-cookie-secondary text-sm">
            <span>Install Guide</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="space-y-4" aria-label="Feature breakdown">
        {FEATURE_BLOCKS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.heading} className="clay-card p-6 space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-anime-green/15 text-anime-green shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-anime-cream">{item.heading}</h2>
              </div>
              <p className="text-sm sm:text-base text-anime-cream/80 leading-relaxed">
                {item.answer}
              </p>
            </div>
          );
        })}
      </section>

      <nav aria-label="Related pages" className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
        <a href={getRouteUrl('/')} className="clay-cookie-secondary text-sm">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </a>
        <a href={getRouteUrl('/offline-music-player/')} className="clay-cookie-btn text-sm">
          <span>Offline Player &amp; Lyrics Guide</span>
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </article>
  );
};
