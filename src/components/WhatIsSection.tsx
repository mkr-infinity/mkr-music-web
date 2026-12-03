import React from 'react';
import { Check, Info } from 'lucide-react';
import { CORE_FEATURES } from '@/lib/seo-data';

export const WhatIsSection: React.FC = () => {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 py-10" aria-labelledby="what-is-heading">
      <div className="mx-auto max-w-6xl clay-card p-6 sm:p-8 space-y-6">
        <h2 id="what-is-heading" className="text-2xl sm:text-3xl font-extrabold text-anime-cream tracking-tight">
          What is MKR Music?
        </h2>

        <p className="text-base leading-relaxed text-anime-cream/80">
          <strong className="text-anime-cream">MKR Music</strong> is a free, open-source music
          player app for Android (8.0 and newer). It lets you stream YouTube Music without ads,
          import your Spotify playlists, download or cache songs for offline listening, and tune
          your sound with synced lyrics and a 10-band equalizer.
        </p>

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
        <p className="flex items-start gap-2.5 clay-amber px-4 py-3 text-xs sm:text-sm text-anime-cream/85">
          <Info className="h-4 w-4 shrink-0 text-anime-yellow mt-0.5" aria-hidden="true" />
          <span>
            Independent open-source project. MKR Music is not affiliated with, endorsed by, or
            sponsored by Spotify, YouTube, or Google.
          </span>
        </p>
      </div>
    </section>
  );
};
