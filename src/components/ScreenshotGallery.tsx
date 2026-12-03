import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Eye, X } from 'lucide-react';
import { getAssetUrl, handleScreenshotError } from '@/lib/assets';

export interface ScreenshotItem {
  title: string;
  category: 'streaming' | 'playback' | 'discovery' | 'tuning' | 'settings';
  file: string;
  alt: string;
  description: string;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    title: 'Spotify Playlist Import',
    category: 'streaming',
    file: 'spotify.jpg',
    alt: 'MKR Music Spotify playlist import screen',
    description: 'Import your Spotify playlists into MKR Music with automatic track matching.',
  },
  {
    title: 'YouTube Music Library Sync',
    category: 'streaming',
    file: 'ytsync.jpg',
    alt: 'MKR Music YouTube Music synchronization screen',
    description: 'Synchronize your YouTube Music likes, custom playlists, and listening history in one place.',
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
    description: 'Fast search with instant song suggestions and album artwork.',
  },
  {
    title: 'The Player, Made Personal',
    category: 'playback',
    file: 'player.jpg',
    alt: 'MKR Music now playing screen with album art and listening controls',
    description: 'Material 3 playback interface with queue management and volume normalization.',
  },
  {
    title: 'Immersive Artwork Player',
    category: 'playback',
    file: 'immersive_player.jpg',
    alt: 'MKR Music immersive player with full-screen artwork',
    description: 'Full-screen immersive player mode letting high-res cover art fill the display.',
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
    alt: 'MKR Music artist profile with top songs and albums',
    description: 'Artist profiles with albums, singles, and related artists.',
  },
  {
    title: 'Hardware Audio Chooser',
    category: 'tuning',
    file: 'audio_output.jpg',
    alt: 'MKR Music audio output chooser with Bluetooth and speaker options',
    description: 'Quick routing to Bluetooth headphones, speakers, and device audio outputs.',
  },
  {
    title: '10-Band Equalizer',
    category: 'tuning',
    file: 'equalizer.jpg',
    alt: 'MKR Music 10-band equalizer interface with presets and bass boost',
    description: 'Fine-tune your audio with 10 frequency sliders and built-in sound presets.',
  },
  {
    title: 'Atmosphere & Appearance',
    category: 'settings',
    file: 'appearance.jpg',
    alt: 'MKR Music appearance settings for themes, launcher icons and fonts',
    description: 'Custom themes, accent colors, launcher icon styles, and typography options.',
  },
  {
    title: 'Storage & Cache Control',
    category: 'settings',
    file: 'storage_cache.jpg',
    alt: 'MKR Music storage screen with adjustable song cache timing and limits',
    description: 'Adjustable song caching delay (5s–90s) and storage quota controls.',
  },
  {
    title: 'Streamlined Settings',
    category: 'settings',
    file: 'settings.jpg',
    alt: 'MKR Music settings screen with clean categories and direct search',
    description: 'Organized preference categories with instant keyword search.',
  },
];

const FILTERS = [
  { id: 'all', label: `All Screens (${SCREENSHOTS.length})` },
  { id: 'streaming', label: 'Streaming & Sync' },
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
  const [activeSlide, setActiveSlide] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const filtered = SCREENSHOTS.map((item, originalIndex) => ({
    ...item,
    originalIndex,
  })).filter((item) => filter === 'all' || item.category === filter);

  const count = filtered.length;
  const safeActive = activeSlide < count ? activeSlide : 0;
  const current = filtered[safeActive];

  const handleFilterChange = (nextFilter: (typeof FILTERS)[number]['id']) => {
    setFilter(nextFilter);
    setActiveSlide(0);
  };

  const prevSlide = () => setActiveSlide((safeActive - 1 + count) % count);
  const nextSlide = () => setActiveSlide((safeActive + 1) % count);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (dx > 44) prevSlide();
    else if (dx < -44) nextSlide();
  };

  // Compute wrapped signed offset (-floor(count/2) .. +floor(count/2)) for smooth left-to-right stage
  const getOffset = (idx: number) => {
    let diff = idx - safeActive;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="screenshots"
      className="px-4 sm:px-6 lg:px-8 relative overflow-x-clip"
      style={{ paddingBlock: 'clamp(2.5rem, 2rem + 2.5vw, 4.5rem)' }}
      aria-label="Authentic App Screenshots Carousel"
    >
      <div className="max-w-6xl mx-auto fluid-container space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2
              className="font-extrabold text-anime-cream tracking-tight"
              style={{ fontSize: 'clamp(1.625rem, 1.2rem + 2vw, 2.625rem)' }}
            >
              Inside the Android App
            </h2>
            <p className="text-sm sm:text-base text-anime-cream/75 leading-relaxed">
              Slide left or right to browse real Android screens. Tap the center card to inspect
              full size.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous screenshot"
              className="clay-cookie-secondary"
              style={{ padding: '0.6875rem' }}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <span className="font-mono text-xs text-anime-cream/75 min-w-[3.75rem] text-center">
              {safeActive + 1} / {count}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next screenshot"
              className="clay-cookie-secondary"
              style={{ padding: '0.6875rem' }}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Cookie Filter Chips */}
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter screenshots">
          {FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={filter === tab.id}
              onClick={() => handleFilterChange(tab.id)}
              className="clay-cookie-chip text-xs sm:text-sm text-anime-cream/85"
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Expressive Material Design Center-Focus Sliding Carousel */}
        <div
          className="relative mx-auto flex items-center justify-center touch-pan-y select-none"
          style={{ minBlockSize: 'clamp(22rem, 18rem + 14vw, 31rem)' }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {filtered.map((item, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            const translateX = offset * 68;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.48 : absOffset === 2 ? 0.16 : 0;

            return (
              <button
                key={item.file}
                type="button"
                aria-hidden={!isVisible}
                tabIndex={isVisible ? 0 : -1}
                aria-label={isCenter ? `Inspect ${item.title}` : `Slide to ${item.title}`}
                onClick={() => {
                  if (isCenter) onOpenScreenshot(item.originalIndex);
                  else setActiveSlide(idx);
                }}
                style={{
                  transform: `translateX(${translateX}%) scale(${scale})`,
                  opacity,
                  zIndex: 20 - absOffset,
                  pointerEvents: isVisible ? 'auto' : 'none',
                  transition:
                    'transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.36s ease',
                  width: 'clamp(12.5rem, 10rem + 8vw, 17rem)',
                }}
                className={`absolute clay-card p-2.5 text-left cursor-pointer ${
                  isCenter
                    ? 'border-anime-green/60 shadow-[0_1.75rem_3.5rem_-0.75rem_rgba(34,197,94,0.28)]'
                    : 'hover:opacity-75'
                }`}
              >
                <div className="overflow-hidden rounded-2xl bg-graphite-950 aspect-[9/19.5]">
                  <img
                    src={getAssetUrl(`assets/screenshots/${item.file}`)}
                    onError={(e) => handleScreenshotError(e, item.file)}
                    alt={item.alt}
                    width={540}
                    height={1170}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Slide Caption + M3 Expressive Indicator Pills */}
        {current && (
          <div className="clay-emerald p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <h3 className="text-lg sm:text-xl font-extrabold text-anime-cream">
                {current.title}
              </h3>
              <p className="text-sm text-anime-cream/80">{current.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide indicators">
                {filtered.map((item, idx) => (
                  <button
                    key={item.file}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeActive}
                    aria-label={`Show ${item.title}`}
                    onClick={() => setActiveSlide(idx)}
                    style={{
                      minInlineSize: idx === safeActive ? '1.75rem' : '0.625rem',
                      minBlockSize: '0.625rem',
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === safeActive
                        ? 'w-7 bg-anime-green'
                        : 'w-2.5 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenScreenshot(current.originalIndex)}
                className="clay-cookie-btn text-xs sm:text-sm"
                style={{ padding: '0.6875rem 1.25rem' }}
              >
                <Eye size={15} aria-hidden="true" />
                <span>Inspect Full</span>
              </button>
            </div>
          </div>
        )}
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
