import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { getAssetUrl, handleScreenshotError } from '@/lib/assets';

export interface ScreenshotItem {
  title: string;
  category: 'tri-engine' | 'playback' | 'discovery' | 'tuning' | 'settings';
  file: string;
  alt: string;
  description: string;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    title: 'Playlist Migration',
    category: 'tri-engine',
    file: 'spotify.jpg',
    alt: 'MKR Music playlist migration screen',
    description: 'Import playlists and track lists cleanly into your unified music queue.',
  },
  {
    title: 'YouTube Music Library Sync',
    category: 'tri-engine',
    file: 'ytsync.jpg',
    alt: 'MKR Music YouTube Music synchronization screen',
    description: 'Synchronize your YouTube Music likes, custom playlists, and listening history in one place.',
  },
  {
    title: 'JioSaavn & YT Music Dual Stream',
    category: 'tri-engine',
    file: 'iosavan.jpg',
    alt: 'MKR Music JioSaavn and YouTube Music dual streaming catalogue',
    description: 'Listen from JioSaavn regional catalogues and YouTube Music simultaneously in one unified app.',
  },
  {
    title: 'A Home for Every Mood',
    category: 'discovery',
    file: 'home.jpg',
    alt: 'MKR Music home screen with mood filters, quick picks and community playlists',
    description: 'Dynamic home screen with quick picks, recent rotations, and atmospheric mood filters.',
  },
  {
    title: 'Find What You Feel',
    category: 'discovery',
    file: 'search.jpg',
    alt: 'MKR Music search screen with instant suggestions and album artwork',
    description: 'Rapid search with instant song suggestions, trending music, and rich album artwork.',
  },
  {
    title: 'The Player, Made Personal',
    category: 'playback',
    file: 'player.jpg',
    alt: 'MKR Music now playing screen with album art and listening controls',
    description: 'Material 3 playback interface with seamless controls, queue management, and volume normalization.',
  },
  {
    title: 'Artwork Takes Over',
    category: 'playback',
    file: 'immersive_player.jpg',
    alt: 'MKR Music immersive player with full-screen artwork',
    description: 'Full-screen immersive player mode letting high-res cover art fill the entire display.',
  },
  {
    title: 'Canvas Video Player',
    category: 'playback',
    file: 'canvas_player.jpg',
    alt: 'MKR Music canvas player with artwork and playback information',
    description: 'Ambient canvas loops and animated visual motion synced directly with song playback.',
  },
  {
    title: 'Synchronized Lyrics',
    category: 'playback',
    file: 'lyrics.jpg',
    alt: 'MKR Music synchronized lyrics displayed over softened artwork',
    description: 'Time-aligned lyrics with instant verse seeking and ambient glow background.',
  },
  {
    title: 'Artist Deep Dive',
    category: 'discovery',
    file: 'artist.jpg',
    alt: 'MKR Music artist profile with biography and top songs',
    description: 'Rich artist profiles with discographies, singles, related creators, and biographies.',
  },
  {
    title: 'Hardware Audio Chooser',
    category: 'tuning',
    file: 'audio_output.jpg',
    alt: 'MKR Music audio output chooser with Bluetooth and audio quality options',
    description: 'Direct routing to Bluetooth headphones, USB DACs, and system audio engines.',
  },
  {
    title: '10-Band Equalizer',
    category: 'tuning',
    file: 'equalizer.jpg',
    alt: 'MKR Music 10-band equalizer interface with presets and bass boost',
    description: 'Parametric acoustic fine-tuning with 10 decibel sliders and custom sound presets.',
  },
  {
    title: 'Atmosphere & Appearance',
    category: 'settings',
    file: 'appearance.jpg',
    alt: 'MKR Music appearance settings for themes, launcher icons and fonts',
    description: 'Custom themes, accent colors, launcher icon styles, and display typography.',
  },
  {
    title: 'Storage & Cache Control',
    category: 'settings',
    file: 'storage_cache.jpg',
    alt: 'MKR Music storage screen with adjustable song cache timing and limits',
    description: 'Fine-grained song caching delay (5s–90s) and protective capacity quota controls.',
  },
  {
    title: 'Streamlined Settings',
    category: 'settings',
    file: 'settings.jpg',
    alt: 'MKR Music settings screen with clean categories and direct search',
    description: 'Organized preference categories with instant keyword search and zero clutter.',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Screens (15)' },
  { id: 'tri-engine', label: 'Streaming & Sync' },
  { id: 'playback', label: 'Playback & Lyrics' },
  { id: 'discovery', label: 'Discovery' },
  { id: 'tuning', label: 'Audio & EQ' },
  { id: 'settings', label: 'Storage & Settings' },
] as const;

interface ScreenshotGalleryProps {
  onOpenScreenshot: (index: number) => void;
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({ onOpenScreenshot }) => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all');

  const filtered = SCREENSHOTS.map((item, originalIndex) => ({
    ...item,
    originalIndex,
  })).filter((item) => filter === 'all' || item.category === filter);

  return (
    <section
      id="screenshots"
      className="px-4 sm:px-6 lg:px-8 relative"
      style={{ paddingBlock: 'clamp(3rem, 2.25rem + 3vw, 5.5rem)' }}
      aria-label="Authentic App Screenshots"
    >
      <div className="max-w-6xl mx-auto fluid-container">
        <div className="max-w-2xl mb-8 space-y-3">
          <h2
            className="font-extrabold text-anime-cream tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 1.25rem + 2.2vw, 3rem)' }}
          >
            Inside the Android App
          </h2>
          <p className="text-base sm:text-lg text-anime-cream/75 leading-relaxed">
            Captured directly from MKR Music on Android. Tap any screen to open the claymorphism
            preview popup.
          </p>
        </div>

        {/* Cookie Filter Chips */}
        <div className="flex flex-wrap gap-2.5 mb-8" role="group" aria-label="Filter screenshots">
          {FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className="clay-cookie-chip text-xs sm:text-sm text-anime-cream/85"
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Fluid Container Grid */}
        <div className="fluid-gallery-grid">
          {filtered.map((item) => (
            <button
              key={item.file}
              type="button"
              onClick={() => onOpenScreenshot(item.originalIndex)}
              className="group clay-card p-2.5 text-left hover:-translate-y-1 cursor-pointer"
            >
              <div className="overflow-hidden rounded-2xl bg-graphite-950 aspect-[9/19.5]">
                <img
                  src={getAssetUrl(`assets/screenshots/${item.file}`)}
                  onError={(e) => handleScreenshotError(e, item.file)}
                  alt={item.alt}
                  width={540}
                  height={1170}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="px-1.5 pt-3 pb-1 text-sm font-bold text-anime-cream leading-snug">
                {item.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ScreenshotLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({
  activeIndex,
  onClose,
  onChange,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        onChange((activeIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length);
      } else if (e.key === 'ArrowRight') {
        onChange((activeIndex + 1) % SCREENSHOTS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, onChange]);

  const current = activeIndex !== null ? SCREENSHOTS[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label={current ? current.title : 'Screenshot preview'}
      className="clay-dialog clay-popup m-auto max-h-[92dvh] w-[min(94dvw,46rem)] p-5 sm:p-6 text-anime-cream"
    >
      {current && activeIndex !== null && (
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-anime-cream">
                {current.title}
              </h3>
              <p className="mt-1 text-sm text-anime-cream/75">{current.description}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screenshot popup"
              className="clay-cookie-secondary shrink-0"
              style={{ padding: '0.625rem' }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="flex justify-center">
            <div className="max-h-[60dvh] overflow-hidden rounded-2xl bg-graphite-950 border border-white/10 aspect-[9/19.5]">
              <img
                src={getAssetUrl(`assets/screenshots/${current.file}`)}
                onError={(e) => handleScreenshotError(e, current.file)}
                alt={current.alt}
                width={540}
                height={1170}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => onChange((activeIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length)}
              className="clay-cookie-secondary text-sm"
              style={{ padding: '0.625rem 1.25rem' }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <span className="font-mono text-xs text-anime-cream/70">
              {activeIndex + 1} / {SCREENSHOTS.length}
            </span>
            <button
              type="button"
              onClick={() => onChange((activeIndex + 1) % SCREENSHOTS.length)}
              className="clay-cookie-secondary text-sm"
              style={{ padding: '0.625rem 1.25rem' }}
            >
              <span>Next</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
