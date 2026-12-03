import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Settings, ShieldAlert, ShieldCheck } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getRouteUrl } from '@/lib/assets';
import { LAST_UPDATED } from '@/lib/seo-data';

export const InstallPage: React.FC = () => {
  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-20 space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          Install Guide
        </span>
      </nav>

      <header className="space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-anime-cream leading-tight">
          How to Install MKR Music APK on Android
        </h1>
        <p className="text-base sm:text-lg text-anime-cream/75 max-w-2xl">
          MKR Music is distributed directly from GitHub Releases rather than the Google Play Store.
          Follow these three steps on Android 8.0 or newer.
        </p>
        <p className="font-mono text-xs text-anime-cream/60">
          Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time> • Requires Android 8.0+ (API 26+)
        </p>
        <div className="pt-2">
          <a
            href={OFFICIAL_LINKS.universalApkDownload}
            download={OFFICIAL_LINKS.universalApkName}
            className="liquid-glass-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm sm:text-base"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Official MKR Music APK</span>
          </a>
        </div>
      </header>

      <section className="space-y-4" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="text-2xl font-bold text-anime-cream">
          Step-by-step installation
        </h2>

        <ol className="space-y-4">
          <li className="neo-glass-card rounded-2xl p-5 sm:p-6 flex gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-anime-green/15 text-anime-green">
              <Download className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-anime-cream">
                1. Download the universal APK from GitHub
              </h3>
              <p className="text-sm sm:text-base text-anime-cream/75 leading-relaxed">
                Tap the download button above to save <code>mkr-music-universal.apk</code> directly
                from{' '}
                <a
                  href={OFFICIAL_LINKS.latestRelease}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-anime-green underline underline-offset-4"
                >
                  github.com/mkr-infinity/mkr-music/releases
                </a>
                .
              </p>
            </div>
          </li>

          <li className="neo-glass-card rounded-2xl p-5 sm:p-6 flex gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-anime-green/15 text-anime-green">
              <Settings className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-anime-cream">
                2. Allow &ldquo;Install unknown apps&rdquo; once
              </h3>
              <p className="text-sm sm:text-base text-anime-cream/75 leading-relaxed">
                Open the downloaded APK from your notifications or Files app. Android will prompt
                you to grant your browser or file manager permission to install apps outside the
                Play Store. Toggle it on, then return to continue.
              </p>
            </div>
          </li>

          <li className="neo-glass-card rounded-2xl p-5 sm:p-6 flex gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-anime-green/15 text-anime-green">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-anime-cream">
                3. Handle the Google Play Protect prompt
              </h3>
              <p className="text-sm sm:text-base text-anime-cream/75 leading-relaxed">
                Because MKR Music is an independent open-source APK not listed on Google Play,
                Play Protect may show an &ldquo;Unknown app&rdquo; or &ldquo;Unsafe app blocked&rdquo;
                notice. Tap <strong>More details</strong>, then tap <strong>Install anyway</strong>.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="neo-glass-card rounded-2xl p-5 sm:p-6 space-y-3" aria-labelledby="verify-heading">
        <div className="flex items-center gap-2 text-anime-green">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          <h2 id="verify-heading" className="text-lg font-bold text-anime-cream">
            How to verify your download
          </h2>
        </div>
        <ul className="space-y-2 text-sm text-anime-cream/75">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-anime-green mt-0.5" aria-hidden="true" />
            <span>Only download MKR Music APK files from the official GitHub repository.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-anime-green mt-0.5" aria-hidden="true" />
            <span>
              Review the GPL-3.0 source code anytime at{' '}
              <a
                href={OFFICIAL_LINKS.androidRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-anime-green underline underline-offset-4"
              >
                github.com/mkr-infinity/mkr-music
              </a>
              .
            </span>
          </li>
        </ul>
      </section>

      <nav aria-label="Related guides" className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
        <a
          href={getRouteUrl('/')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-anime-cream hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to MKR Music Home</span>
        </a>
        <a
          href={getRouteUrl('/spotify-import/')}
          className="liquid-glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm"
        >
          <span>Next: Import Spotify Playlists</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </nav>
    </article>
  );
};
