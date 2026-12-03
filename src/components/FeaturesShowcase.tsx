import React, { useState } from 'react';
import { Disc3, Eye, HardDrive, Layers, Music2, Radio, Users } from 'lucide-react';
import { getAssetUrl, handleScreenshotError } from '@/lib/assets';
import { DiscordIcon, LastfmIcon, YouTubeMusicIcon } from './BrandIcons';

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
  tone: 'emerald' | 'amber' | 'neutral';
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
}

const RECORDS: RecordFeature[] = [
  {
    id: 'yt-sync',
    title: 'YouTube Music Sync',
    subtitle: 'Likes, Mixes & Playlists',
    tag: 'CLOUD SYNC',
    description:
      'Keep your YouTube Music likes, custom playlists, and listening history synced with low-latency playback and zero ads.',
    file: 'ytsync.jpg',
    shotIndex: 1,
    tone: 'amber',
    icon: YouTubeMusicIcon,
  },
  {
    id: 'jiosaavn',
    title: 'JioSaavn Dual Stream',
    subtitle: 'Regional + Global Search',
    tag: 'UNIFIED QUEUE',
    description:
      'Search JioSaavn regional catalogues and YouTube Music side by side in one unified search bar and queue.',
    file: 'iosavan.jpg',
    shotIndex: 2,
    tone: 'emerald',
    icon: Layers,
  },
  {
    id: 'lyrics-canvas',
    title: 'Canvas & Synced Lyrics',
    subtitle: 'Live Motion & Verse Seek',
    tag: 'PLAYBACK',
    description:
      'Full-screen Canvas video loops and time-aligned lyrics over softened album artwork—tap any line to jump straight to that verse.',
    file: 'lyrics.jpg',
    shotIndex: 8,
    tone: 'neutral',
    icon: Music2,
  },
  {
    id: 'smart-cache',
    title: 'Smart Offline Cache',
    subtitle: '5s–90s Delay & Quota',
    tag: 'OFFLINE READY',
    description:
      'Cache tracks automatically after a configurable delay (5s to 90s) and cap local storage usage so favorites play anywhere.',
    file: 'storage_cache.jpg',
    shotIndex: 13,
    tone: 'emerald',
    icon: HardDrive,
  },
  {
    id: 'discord-rpc',
    title: 'Discord Rich Presence',
    subtitle: 'Live Track Broadcast',
    tag: 'SOCIAL',
    description:
      'Display your active track title, artist, album art, and playback progress directly on your Discord profile in real time.',
    file: 'player.jpg',
    shotIndex: 5,
    tone: 'neutral',
    icon: DiscordIcon,
  },
  {
    id: 'listen-lastfm',
    title: 'Listen Together & Last.fm',
    subtitle: 'Shared Rooms & Scrobbling',
    tag: 'COMMUNITY',
    description:
      'Sync playback in Listen Together rooms with friends and scrobble every track automatically to Last.fm.',
    file: 'appearance.jpg',
    shotIndex: 12,
    tone: 'amber',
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
            The MKR Music Record Wall
          </h2>
          <p className="text-base sm:text-lg text-anime-cream/75 leading-relaxed">
            Hover any sleeve to lift it off the shelf, or click a record to slide the vinyl out and
            inspect the feature.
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
                  <span className="record-cover">
                    <span className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-anime-green/15 text-anime-green">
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
                <span>Now Playing Sleeve • {activeRecord.tag}</span>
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
