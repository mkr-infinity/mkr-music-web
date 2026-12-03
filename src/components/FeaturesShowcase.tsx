import React, { useState } from 'react';
import { Disc3, Eye, HardDrive, Music2 } from 'lucide-react';
import { getAssetUrl, handleScreenshotError } from '@/lib/assets';
import { DiscordIcon, LastfmIcon, SpotifyIcon, YouTubeMusicIcon } from './BrandIcons';
import { WavySeekbar } from './ExpressiveShapes';

interface FeaturesShowcaseProps {
  onOpenScreenshot: (index: number) => void;
}

interface RecordFeature {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  tag: string;
  description: string;
  file: string;
  shotIndex: number;
  spineStyle: string;
  badgeStyle: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
}

const RECORDS: RecordFeature[] = [
  {
    id: 'yt-sync',
    num: '01',
    title: 'YouTube Music Sync',
    shortTitle: 'YT Music Sync',
    tag: 'STREAMING',
    description:
      'Stream YouTube Music ad-free and optionally sign in to keep your liked songs, mixes, and playlists synced.',
    file: 'ytsync.jpg',
    shotIndex: 1,
    spineStyle: 'linear-gradient(160deg, #2d2015 0%, #17120e 100%)',
    badgeStyle: 'bg-amber-400/15 text-amber-300',
    icon: YouTubeMusicIcon,
  },
  {
    id: 'spotify-import',
    num: '02',
    title: 'Spotify Playlist Import',
    shortTitle: 'Spotify Import',
    tag: 'IMPORT',
    description:
      'Import your Spotify playlists or CSV track lists into MKR Music with automatic track matching—no paid subscription needed.',
    file: 'spotify.jpg',
    shotIndex: 0,
    spineStyle: 'linear-gradient(160deg, #142f21 0%, #0d1c14 100%)',
    badgeStyle: 'bg-emerald-400/15 text-emerald-300',
    icon: SpotifyIcon,
  },
  {
    id: 'lyrics-canvas',
    num: '03',
    title: 'Synced Lyrics & Artwork',
    shortTitle: 'Synced Lyrics',
    tag: 'LYRICS',
    description:
      'Read word-by-word or line-synced lyrics over blurred album artwork, switch lyrics providers, and tap any line to jump to that verse.',
    file: 'lyrics.jpg',
    shotIndex: 6,
    spineStyle: 'linear-gradient(160deg, #16292e 0%, #0e181b 100%)',
    badgeStyle: 'bg-teal-400/15 text-teal-300',
    icon: Music2,
  },
  {
    id: 'offline-local',
    num: '04',
    title: 'Offline Songs & Local Playlists',
    shortTitle: 'Offline Cache',
    tag: 'OFFLINE',
    description:
      'Download songs for offline playback, auto-cache tracks after 5s to 90s, and organize local playlists right on your phone.',
    file: 'storage_cache.jpg',
    shotIndex: 11,
    spineStyle: 'linear-gradient(160deg, #1d2916 0%, #11180d 100%)',
    badgeStyle: 'bg-lime-400/15 text-lime-300',
    icon: HardDrive,
  },
  {
    id: 'discord-rpc',
    num: '05',
    title: 'Discord Rich Presence',
    shortTitle: 'Discord RPC',
    tag: 'DISCORD',
    description:
      'Optionally share what you are listening to—track title, artist, album art, and progress—on your Discord profile.',
    file: 'player.jpg',
    shotIndex: 4,
    spineStyle: 'linear-gradient(160deg, #1f1f2e 0%, #12121b 100%)',
    badgeStyle: 'bg-indigo-400/15 text-indigo-300',
    icon: DiscordIcon,
  },
  {
    id: 'listen-lastfm',
    num: '06',
    title: 'Listen Together & Last.fm',
    shortTitle: 'Listen & Last.fm',
    tag: 'COMMUNITY',
    description:
      'Listen in sync with friends in Listen Together rooms and optionally scrobble your plays to Last.fm.',
    file: 'appearance.jpg',
    shotIndex: 10,
    spineStyle: 'linear-gradient(160deg, #2b1a22 0%, #180f13 100%)',
    badgeStyle: 'bg-rose-400/15 text-rose-300',
    icon: LastfmIcon,
  },
];

export const FeaturesShowcase: React.FC<FeaturesShowcaseProps> = ({ onOpenScreenshot }) => {
  const [activeId, setActiveId] = useState<string>(RECORDS[0].id);
  const activeRecord = RECORDS.find((r) => r.id === activeId) ?? RECORDS[0];

  return (
    <section
      id="features"
      className="px-4 sm:px-6 lg:px-8 relative"
      style={{ paddingBlock: 'clamp(2.5rem, 2rem + 2.5vw, 4.5rem)' }}
      aria-label="MKR Music Features Rack"
    >
      <div className="max-w-6xl mx-auto record-wall-container space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div className="max-w-2xl space-y-2">
            <h2
              className="font-extrabold tracking-tight text-anime-cream"
              style={{ fontSize: 'clamp(1.625rem, 1.2rem + 2vw, 2.625rem)' }}
            >
              What can MKR Music do?
            </h2>
            <p className="text-sm sm:text-base text-anime-cream/75 leading-relaxed">
              Pick any spine on the rack below to slide the vinyl out and showcase that feature in
              the center screen.
            </p>
          </div>
          <span className="font-mono text-xs text-anime-green shrink-0">
            {activeRecord.num} / 0{RECORDS.length}
          </span>
        </div>

        {/* Center Feature Showcase Screen (All-in-one-screen) */}
        <div className="clay-emerald p-5 sm:p-7 fluid-container">
          <div className="fluid-two-col items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/30 px-3.5 py-1.5 font-mono text-xs text-anime-green">
                <Disc3 size={14} className="animate-spin-slow" aria-hidden="true" />
                <span>Now Showcasing • {activeRecord.tag}</span>
              </div>

              <h3
                className="font-extrabold text-anime-cream tracking-tight"
                style={{ fontSize: 'clamp(1.375rem, 1.1rem + 1.2vw, 2rem)' }}
              >
                {activeRecord.title}
              </h3>

              <p className="text-sm sm:text-base text-anime-cream/80 leading-relaxed max-w-xl">
                {activeRecord.description}
              </p>

              <WavySeekbar className="max-w-md pt-1" />

              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenScreenshot(activeRecord.shotIndex)}
                  className="clay-cookie-btn text-sm"
                >
                  <Eye size={16} aria-hidden="true" />
                  <span>Open Screen Popup</span>
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onOpenScreenshot(activeRecord.shotIndex)}
                aria-label={`Open ${activeRecord.title} screenshot`}
                className="clay-card p-2 max-w-[12.5rem] w-full cursor-pointer hover:-translate-y-1 transition-transform"
              >
                <div className="overflow-hidden rounded-2xl bg-graphite-950 aspect-[9/19.5]">
                  <img
                    src={getAssetUrl(`assets/screenshots/${activeRecord.file}`)}
                    onError={(e) => handleScreenshotError(e, activeRecord.file)}
                    alt={`${activeRecord.title} screen in MKR Music`}
                    width={540}
                    height={1170}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Book-Spine / Record-Spine Rack Underneath */}
        <div className="spine-rack-wrap">
          <div className="spine-rack-grid" role="list" aria-label="Feature spines on rack">
            {RECORDS.map((rec) => {
              const Icon = rec.icon;
              const isSelected = rec.id === activeId;
              return (
                <div key={rec.id} role="listitem">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveId(rec.id)}
                    className="spine-book-btn"
                    style={{ background: rec.spineStyle }}
                  >
                    <span className="spine-vinyl-peek" aria-hidden="true" />
                    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-xl shrink-0 ${rec.badgeStyle}`}>
                      <Icon size={16} />
                    </span>
                    <span className="spine-title-vertical">{rec.shortTitle}</span>
                    <span className="font-mono text-[10px] font-bold text-anime-cream/60">
                      {rec.num}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
          <div className="spine-rack-ledge" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
