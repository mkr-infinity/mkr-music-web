import React from 'react';
import { Info } from 'lucide-react';

export const WhatIsSection: React.FC = () => {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 py-8" aria-labelledby="what-is-heading">
      <div className="mx-auto max-w-6xl clay-card p-6 sm:p-8 space-y-5">
        <h2 id="what-is-heading" className="text-2xl sm:text-3xl font-extrabold text-anime-cream tracking-tight">
          What is MKR Music?
        </h2>

        <p className="text-base leading-relaxed text-anime-cream/80 max-w-4xl">
          <strong className="text-anime-cream">MKR Music</strong> is a free, open-source music
          player for Android 8.0+ built with Material 3 Expressive design. Stream YouTube Music
          without ads, import Spotify playlists, cache tracks for offline playback, and tune audio
          with synced lyrics and a 10-band equalizer.
        </p>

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
