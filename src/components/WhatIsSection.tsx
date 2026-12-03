import React from 'react';
import { Check, Info } from 'lucide-react';
import { CORE_FEATURES, LAST_UPDATED } from '@/lib/seo-data';

export const WhatIsSection: React.FC = () => {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 py-10" aria-labelledby="what-is-heading">
      <div className="mx-auto max-w-5xl neo-glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="what-is-heading" className="text-2xl sm:text-3xl font-extrabold text-anime-cream tracking-tight">
            What is MKR Music?
          </h2>
          <span className="inline-flex self-start rounded-full bg-graphite-900/90 border border-anime-green/30 px-3 py-1 font-mono text-xs text-anime-green">
            Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
          </span>
        </div>

        <p className="text-base leading-relaxed text-anime-cream/80">
          <strong className="text-anime-cream">MKR Music</strong> is a free, open-source Android music
          player (GPL-3.0) for Android 8.0 and newer. It works as a unified YouTube Music client and
          JioSaavn player in one app, lets you import Spotify playlists without a subscription, and
          plays ad-free with a 10-band equalizer, synchronized lyrics, and smart offline caching.
        </p>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-anime-yellow mb-3">
            Key features
          </h3>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {CORE_FEATURES.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-xl bg-graphite-900/60 border border-white/5 px-3.5 py-2.5 text-sm text-anime-cream/80"
              >
                <Check className="h-4 w-4 shrink-0 text-anime-green mt-0.5" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="flex items-start gap-2.5 rounded-xl bg-graphite-900/70 border border-anime-yellow/25 px-4 py-3 text-xs sm:text-sm text-anime-cream/75">
          <Info className="h-4 w-4 shrink-0 text-anime-yellow mt-0.5" aria-hidden="true" />
          <span>
            Independent open-source project. MKR Music is not affiliated with, endorsed by, or
            sponsored by Spotify, YouTube, Google, or JioSaavn.
          </span>
        </p>
      </div>
    </section>
  );
};
