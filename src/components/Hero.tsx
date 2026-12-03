import React from 'react';
import { Download, ArrowRight, Disc3, Zap, Shield, Layers } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getAssetUrl, handleScreenshotError } from '@/lib/assets';
import { GithubIcon, YouTubeMusicIcon } from './BrandIcons';

interface HeroProps {
  onOpenScreenshot: (index: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenScreenshot }) => {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Subtle Pure-CSS Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(60%_50%_at_20%_15%,rgba(34,197,94,0.14)_0%,transparent_70%),radial-gradient(45%_40%_at_82%_20%,rgba(250,204,21,0.08)_0%,transparent_70%)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1
              className="font-extrabold tracking-[-0.03em] text-anime-cream leading-[1.06] mb-6"
              style={{ fontSize: 'clamp(2.25rem, 1.5rem + 3vw, 4.25rem)' }}
            >
              MKR Music — Free Open-Source Android Music Player
            </h1>

            <p className="text-base sm:text-lg text-anime-cream/80 max-w-2xl leading-relaxed mb-8">
              A free, open-source Material Design music player for Android. Sync your YouTube Music
              library and stream JioSaavn audio in one app with dynamic artwork-adaptive theming and
              synchronized lyrics — zero ads.
            </p>

            {/* Engine Chips */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8 font-mono text-xs">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-graphite-900/90 border border-anime-yellow/30 text-anime-yellow">
                <YouTubeMusicIcon size={13} />
                <span>YT Music Sync</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-graphite-900/90 border border-white/20 text-anime-cream">
                <Layers size={13} className="text-anime-cream" />
                <span>JioSaavn Dual Stream</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8">
              <a
                href={OFFICIAL_LINKS.universalApkDownload}
                download={OFFICIAL_LINKS.universalApkName}
                className="liquid-glass-btn inline-flex min-h-[52px] items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-extrabold text-graphite-950 text-center group cursor-pointer shadow-[0_12px_32px_-4px_rgba(34,197,94,0.65)] hover:shadow-[0_18px_45px_-4px_rgba(34,197,94,0.85)]"
                aria-label="Download Universal APK for Android"
              >
                <Download size={20} className="stroke-[2.5] transition-transform group-hover:-translate-y-0.5" />
                <span>Download Universal APK</span>
              </a>

              <a
                href={OFFICIAL_LINKS.androidRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-semibold bg-graphite-900/90 hover:bg-graphite-800 text-anime-cream border border-white/10 hover:border-anime-yellow/40 transition-all text-center"
              >
                <GithubIcon size={17} />
                <span>Source Code</span>
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Specification Feature Badges */}
            <div className="p-3.5 rounded-2xl neo-glass border border-white/10 flex flex-wrap items-center gap-4 text-xs font-mono text-anime-cream/75">
              <div className="flex items-center gap-2">
                <span className="text-anime-cream font-semibold">Package:</span>
                <span className="text-anime-green font-bold">{OFFICIAL_LINKS.universalApkName}</span>
              </div>
              <span className="hidden sm:inline text-white/20">|</span>
              <div className="flex items-center gap-1.5">
                <Shield size={13} className="text-anime-yellow" />
                <span>GPL-3.0 Open-Source</span>
              </div>
              <span className="hidden sm:inline text-white/20">|</span>
              <div>
                <span>Compatibility: </span>
                <span className="text-anime-cream font-medium">Android 8.0+</span>
              </div>
            </div>
          </div>

          {/* Right Column: Phone Showcase */}
          <div className="lg:col-span-5 flex justify-center relative perspective-1000">
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] group">
              <div
                className="absolute -inset-3 bg-gradient-to-r from-anime-green/25 via-anime-yellow/15 to-transparent rounded-[46px] blur-2xl opacity-60 group-hover:opacity-90 transition duration-500 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative rounded-[40px] p-3 bg-gradient-to-b from-graphite-900 to-graphite-950 border border-white/20 shadow-2xl">
                <div className="w-32 h-4 bg-graphite-950 rounded-full mx-auto mb-3 flex items-center justify-between px-3 border border-white/10">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-graphite-700" />
                    <span className="w-1.5 h-1.5 rounded-full bg-graphite-800" />
                  </div>
                  <span className="w-8 h-1 rounded-full bg-graphite-800" />
                </div>

                <button
                  type="button"
                  onClick={() => onOpenScreenshot(7)}
                  aria-label="Preview Canvas Player screenshot"
                  className="relative block w-full rounded-[30px] overflow-hidden cursor-pointer group/screen bg-graphite-950 aspect-[9/16]"
                >
                  <img
                    src={getAssetUrl('assets/screenshots/canvas_player.jpg')}
                    onError={(e) => handleScreenshotError(e, 'canvas_player.jpg')}
                    alt="MKR Music Canvas Player interface on Android"
                    width={540}
                    height={1170}
                    fetchPriority="high"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/screen:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/85 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-mono text-anime-cream/90 flex items-center gap-2">
                      <Disc3 size={14} className="text-anime-yellow animate-spin-slow" />
                      <span>Tap to preview canvas player</span>
                    </span>
                  </div>
                </button>

                <div className="absolute -top-3 -left-4 sm:-left-8 neo-glass p-3 rounded-2xl border border-anime-green/40 shadow-neo-glow-green animate-float hidden sm:flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-anime-green/20 flex items-center justify-center text-anime-green">
                    <Zap size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono uppercase text-anime-green font-bold">
                      Instant Audio
                    </span>
                    <span className="text-xs text-anime-cream font-medium">
                      0-Buffer Lag
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
