import React from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getRouteUrl } from '@/lib/assets';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 pt-36 pb-24 text-center space-y-6">
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-anime-cream">
        404 — Page Not Found in MKR Music
      </h1>
      <p className="text-base text-anime-cream/75">
        The page you requested does not exist or moved. Jump back to the homepage or open one of
        the Android guides below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a
          href={getRouteUrl('/')}
          className="liquid-glass-btn inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Go to MKR Music Home</span>
        </a>
        <a
          href={getRouteUrl('/install/')}
          className="inline-flex min-h-[48px] items-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-anime-cream hover:bg-white/10"
        >
          Install Guide
        </a>
        <a
          href={getRouteUrl('/spotify-import/')}
          className="inline-flex min-h-[48px] items-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-anime-cream hover:bg-white/10"
        >
          Spotify Import Guide
        </a>
      </div>
      <div className="pt-2">
        <a
          href={OFFICIAL_LINKS.universalApkDownload}
          download={OFFICIAL_LINKS.universalApkName}
          className="inline-flex items-center gap-2 text-sm font-semibold text-anime-green hover:underline"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download MKR Music APK</span>
        </a>
      </div>
    </section>
  );
};
