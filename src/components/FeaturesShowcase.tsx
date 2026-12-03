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
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  file: string;
  shotIndex: number;
  coverStyle: string;
  badgeStyle: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
}

const RECORDS: RecordFeature[] = [
  {
    id: 'yt-sync',
    title: 'YouTube Music Sync',
    subtitle: 'Likes, Mixes & Playlists',
    tag: 'STREAMING',
    description:
      'Stream YouTube Music ad-free and optionally sign in to keep your liked songs, mixes, and playlists synced.',
    file: 'ytsync.jpg',
    shotIndex: 1,
    coverStyle: 'linear-gradient(145deg, #2d2015 0%, #17120e 100%)',
    badgeStyle: 'bg-amber-400/15 text-amber-300',
    icon: YouTubeMusicIcon,
  },
  {
    id: 'spotify-import',
    title: 'Spotify Playlist Import',
    subtitle: 'Bring Playlists Over',
    tag: 'IMPORT',
    description:
      'Import your Spotify playlists or CSV track lists into MKR Music with automatic track matching—no paid subscription needed.',
    file: 'spotify.jpg',
    shotIndex: 0,
    coverStyle: 'linear-gradient(145deg, #142f21 0%, #0d1c14 100%)',
    badgeStyle: 'bg-emerald-400/15 text-emerald-300',
    icon: SpotifyIcon,
  },
  {
    id: 'lyrics-canvas',
    title: 'Synced Lyrics & Artwork',
    subtitle: 'Word & Line Seeking',
    tag: 'LYRICS',
    description:
      'Read word-by-word or line-synced lyrics over blurred album artwork, switch lyrics providers, and tap any line to jump to that verse.',
    file: 'lyrics.jpg',
    shotIndex: 6,
    coverStyle: 'linear-gradient(145deg, #16292e 0%, #0e181b 100%)',
    badgeStyle: 'bg-teal-400/15 text-teal-300',
    icon: Music2,
  },
  {
    id: 'offline-local',
    title: 'Offline Songs & Local Playlists',
    subtitle: 'Smart Cache & Downloads',
    tag: 'OFFLINE',
    description:
      'Download songs for offline playback, auto-cache tracks after 5s to 90s, and organize local playlists right on your phone.',
    file: 'storage_cache.jpg',
    shotIndex: 11,
    coverStyle: 'linear-gradient(145deg, #1d2916 0%, #11180d 100%)',
    badgeStyle: 'bg-lime-400/15 text-lime-300',
    icon: HardDrive,
  },
  {
    id: 'discord-rpc',
    title: 'Discord Rich Presence',
    subtitle: 'Live Track Status',
    tag: 'DISCORD',
    description:
      'Optionally share what you are listening to—track title, artist, album art, and progress—on your Discord profile.',
    file: 'player.jpg',
    shotIndex: 4,
    coverStyle: 'linear-gradient(145deg, #1f1f2e 0%, #12121b 100%)',
    badgeStyle: 'bg-indigo-400/15 text-indigo-300',
    icon: DiscordIcon,
  },
  {
    id: 'listen-lastfm',
    title: 'Listen Together & Last.fm',
    subtitle: 'Shared Rooms & Scrobbling',
    tag: 'COMMUNITY',
    description:
      'Listen in sync with friends in Listen Together rooms and optionally scrobble your plays to Last.fm.',
    file: 'appearance.jpg',
    shotIndex: 10,
    coverStyle: 'linear-gradient(145deg, #2b1a22 0%, #180f13 100%)',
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
      style={{ paddingBlock: 'clamp(3rem, 2.25rem + 3vw, 5.5rem)' }}
      aria-label="MKR Music Record Wall Features"
    >
      <div className="max-w-6xl mx-auto record-wall-container space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2
            className="font-extrabold tracking-tight text-anime-cream"
            style={{ fontSize: 'clamp(1.75rem, 1.25rem + 2.2vw, 3rem)' }}
          >
            What can MKR Music do?
          </h2>
          <p className="text-base sm:text-lg text-anime-cream/75 leading-relaxed">
            MKR Music combines ad-free YouTube Music streaming, Spotify playlist import, offline
            caching, synced lyrics, and a 10-band equalizer. Hover any sleeve to lift it off the
            shelf, or click a record to slide the vinyl out.
          </p>
        </div>

        {/* Record Wall Shelf */}
        <div className="record-shelf-grid" role="list" aria-label="Feature records">
          {RECORDS.map((rec) => {
            const Icon = rec.icon;
            const isSelected = rec.id === activeId;
            return (
              <div key={rec.id} className="record-item" role="listitem">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(rec.id)}
                  className="record-sleeve-btn"
                >
                  <span className="vinyl-disc" aria-hidden="true" />
                  <span className="record-cover" style={{ background: rec.coverStyle }}>
                    <span className="flex items-center justify-between gap-2">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${rec.badgeStyle}`}>
                        <Icon size={20} />
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-anime-cream/85">
                        {rec.tag}
                      </span>
                    </span>

                    <span className="space-y-1">
                      <span className="block text-base sm:text-lg font-extrabold text-anime-cream leading-snug">
                        {rec.title}
                      </span>
                      <span className="block text-xs text-anime-cream/65">
                        {rec.subtitle}
                      </span>
                    </span>
                  </span>
                </button>
                <div className="record-shelf-ledge" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        {/* Selected Record Inspection Panel */}
        <div className="clay-emerald p-6 sm:p-8 fluid-container">
          <div className="fluid-two-col items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/25 px-3.5 py-1.5 font-mono text-xs text-anime-green">
                <Disc3 size={14} className="animate-spin-slow" aria-hidden="true" />
                <span>Selected Feature • {activeRecord.tag}</span>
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

              <div className="pt-2 flex flex-wrap gap-3">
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
                className="clay-card p-2.5 max-w-[14.5rem] w-full cursor-pointer hover:-translate-y-1 transition-transform"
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
      </div>
    </section>
  );
};
