import React from 'react';
import { Download, ArrowRight, Disc3, Shield, HardDrive } from 'lucide-react';
import { OFFICIAL_LINKS, getLatestRelease } from '@/lib/release';
import { getAssetUrl, getRouteUrl, handleScreenshotError } from '@/lib/assets';
import { GithubIcon, SpotifyIcon, YouTubeMusicIcon } from './BrandIcons';
import { ExpressiveCookie, WavyDivider, WavySeekbar } from './ExpressiveShapes';

interface HeroProps {
  onOpenScreenshot: (index: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenScreenshot }) => {
  const release = getLatestRelease();

  return (
    <section
      className="relative px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        paddingTop: 'clamp(6.5rem, 5.5rem + 3vw, 9.5rem)',
        paddingBottom: 'clamp(2.5rem, 2rem + 2.5vw, 4.5rem)',
      }}
    >
      <div className="max-w-6xl mx-auto fluid-container">
        <div className="fluid-two-col">
          {/* Left Column: Copy & Cookie Clay Actions */}
          <div className="flex flex-col items-start text-left gap-6">
            <h1
              className="font-extrabold tracking-[-0.03em] text-anime-cream leading-[1.06]"
              style={{ fontSize: 'clamp(2.125rem, 1.45rem + 2.8vw, 4rem)' }}
            >
              MKR Music — Free Open-Source Android Music Player
            </h1>

            <p className="text-base sm:text-lg text-anime-cream/80 max-w-xl leading-relaxed">
              An ad-free music app for Android. Stream YouTube Music, import your Spotify
              playlists, save songs for offline listening, and enjoy synced lyrics and a 10-band
              equalizer.
            </p>

            {/* Cookie Clay Chips */}
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="clay-cookie-chip text-anime-yellow">
                <YouTubeMusicIcon size={13} />
                <span>YouTube Music</span>
              </span>
              <span className="clay-cookie-chip text-anime-green">
                <SpotifyIcon size={13} />
                <span>Spotify Import</span>
              </span>
              <span className="clay-cookie-chip text-anime-cream">
                <HardDrive size={13} className="text-anime-green" />
                <span>Offline Cache</span>
              </span>
              <a
                href={getRouteUrl('/install/')}
                className="clay-cookie-chip text-anime-green hover:text-anime-cream"
              >
                <span>Install Guide</span>
                <ArrowRight size={12} />
              </a>
            </div>

            {/* Cookie Clay Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={OFFICIAL_LINKS.universalApkDownload}
                download={OFFICIAL_LINKS.universalApkName}
                className="clay-cookie-btn text-sm sm:text-base"
                aria-label="Download Universal APK for Android"
              >
                <Download size={19} className="stroke-[2.5]" aria-hidden="true" />
                <span>Download Universal APK</span>
              </a>

              <a
                href={OFFICIAL_LINKS.androidRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-cookie-secondary text-sm"
              >
                <GithubIcon size={17} />
                <span>Source Code</span>
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Clay Spec Pill with M3 Expressive Cookie */}
            <div className="clay-card px-4 py-3 flex flex-wrap items-center gap-3 text-xs font-mono text-anime-cream/75">
              <ExpressiveCookie className="h-7 w-7 shrink-0 animate-spin-slow">
                <Disc3 size={13} className="text-graphite-950" aria-hidden="true" />
              </ExpressiveCookie>
              <span>
                APK:{' '}
                <strong className="text-anime-green">
                  {OFFICIAL_LINKS.universalApkName}
                  {release.version || release.sizeLabel
                    ? ` (${[release.version, release.sizeLabel].filter(Boolean).join(' • ')})`
                    : ''}
                </strong>
              </span>
              <span className="text-white/20">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Shield size={13} className="text-anime-yellow" />
                <span>GPL-3.0 Open Source</span>
              </span>
              <span className="text-white/20">•</span>
              <span>Android 8.0+</span>
            </div>
          </div>

          {/* Right Column: Clay Phone Showcase */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-[20rem] sm:max-w-[22rem] group">
              <div className="clay-card p-3.5 rounded-[2.5rem]">
                <div className="w-28 h-4 bg-graphite-950 rounded-full mx-auto mb-3 flex items-center justify-between px-3 border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-graphite-700" />
                  <span className="w-8 h-1 rounded-full bg-graphite-800" />
                </div>

                <button
                  type="button"
                  onClick={() => onOpenScreenshot(5)}
                  aria-label="Preview Immersive Player screenshot"
                  className="relative block w-full rounded-[1.875rem] overflow-hidden cursor-pointer bg-graphite-950 aspect-[9/16]"
                >
                  <img
                    src={getAssetUrl('assets/screenshots/immersive_player.jpg')}
                    onError={(e) => handleScreenshotError(e, 'immersive_player.jpg')}
                    alt="MKR Music Immersive Player interface on Android"
                    width={540}
                    height={1170}
                    fetchPriority="high"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-mono text-anime-cream/90 flex items-center gap-2">
                      <Disc3 size={14} className="text-anime-yellow animate-spin-slow" />
                      <span>Tap to inspect Immersive Player</span>
                    </span>
                  </div>
                </button>

                <div className="px-2 pt-3 pb-1">
                  <WavySeekbar />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WavyDivider className="mt-12 sm:mt-16" />
    </section>
  );
};
