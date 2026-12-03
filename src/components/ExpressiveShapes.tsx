import React, { useId } from 'react';

interface CookieBadgeProps {
  className?: string;
  variant?: 'emerald' | 'amber';
  children?: React.ReactNode;
}

/**
 * Material 3 Expressive 9-sided scalloped cookie badge.
 */
export const ExpressiveCookie: React.FC<CookieBadgeProps> = ({
  className = '',
  variant = 'emerald',
  children,
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `${variant === 'amber' ? 'm3-cookie-amber' : 'm3-cookie-emerald'}-${uid}`;
  const emeraldId = `m3-cookie-emerald-${uid}`;
  const amberId = `m3-cookie-amber-${uid}`;
  const shadowColor =
    variant === 'amber' ? 'rgba(250,204,21,0.35)' : 'rgba(34,197,94,0.35)';

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full m3-cookie-spin"
        style={{ filter: `drop-shadow(0 0.375rem 0.75rem ${shadowColor})` }}
      >
        <defs>
          <linearGradient id={emeraldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="55%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id={amberId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="55%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${gradId})`}
          d="M50 3 C57 3, 61 11, 68 13 C75 15, 82 10, 87 15 C92 20, 87 27, 89 34 C91 41, 98 44, 98 51 C98 58, 90 61, 88 68 C86 75, 91 82, 86 87 C81 92, 74 87, 67 89 C60 91, 57 98, 50 98 C43 98, 40 91, 33 89 C26 87, 19 92, 14 87 C9 82, 14 75, 12 68 C10 61, 2 58, 2 51 C2 44, 9 41, 11 34 C13 27, 8 20, 13 15 C18 10, 25 15, 32 13 C39 11, 43 3, 50 3 Z"
        />
      </svg>
      {children && <span className="relative z-10 flex items-center justify-center">{children}</span>}
    </span>
  );
};

/**
 * Material 3 Expressive animated wavy audio seekbar.
 */
export const WavySeekbar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
    <div className="relative flex-1 h-4 overflow-hidden">
      <svg
        viewBox="0 0 240 20"
        preserveAspectRatio="none"
        className="w-[200%] h-full wavy-track-anim text-anime-green"
      >
        <path
          d="M0 10 Q 10 2, 20 10 T 40 10 T 60 10 T 80 10 T 100 10 T 120 10 T 140 10 T 160 10 T 180 10 T 200 10 T 220 10 T 240 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
    <span className="h-2.5 w-2.5 rounded-full bg-anime-yellow shadow-[0_0_0.5rem_rgba(250,204,21,0.7)] shrink-0" />
    <div className="w-12 h-1 rounded-full bg-white/15 shrink-0" />
  </div>
);

/**
 * Animated wavy ribbon accent for M3 Expressive clay cards.
 */
export const WavyCardRibbon: React.FC<{ tone?: 'emerald' | 'amber' }> = ({ tone = 'emerald' }) => (
  <div className="w-full h-3 overflow-hidden opacity-75 pointer-events-none select-none" aria-hidden="true">
    <svg
      viewBox="0 0 240 16"
      preserveAspectRatio="none"
      className={`w-[200%] h-full wavy-track-anim ${
        tone === 'amber' ? 'text-anime-yellow/60' : 'text-anime-green/60'
      }`}
    >
      <path
        d="M0 8 Q 10 2, 20 8 T 40 8 T 60 8 T 80 8 T 100 8 T 120 8 T 140 8 T 160 8 T 180 8 T 200 8 T 220 8 T 240 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

/**
 * Soft wavy SVG divider between major clay sections.
 */
export const WavyDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-6 sm:h-8 text-anime-green/20">
      <path
        d="M0 20 Q 75 4, 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  </div>
);
