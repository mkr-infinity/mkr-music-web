import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { APP_LOGO, handleLogoError } from '@/lib/assets';

export const StickyDownload: React.FC = () => {
  const [visible, setVisible] = useState(false);
  // Session-in-memory only: resets automatically on page refresh or new tab
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible || dismissed) return null;

  return (
    <aside
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 animate-in fade-in slide-in-from-bottom-5 duration-300"
      aria-label="Floating download button"
    >
      <div className="relative inline-block">
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close floating download button"
          className="absolute -top-2 -right-2 z-10 inline-flex h-6 w-6 items-center justify-center rounded-full bg-graphite-950 border border-white/25 text-anime-cream shadow-lg hover:bg-graphite-800 hover:border-anime-green/60 transition-colors cursor-pointer"
        >
          <X size={13} strokeWidth={2.5} aria-hidden="true" />
        </button>

        <a
          href={OFFICIAL_LINKS.universalApkDownload}
          download={OFFICIAL_LINKS.universalApkName}
          className="clay-cookie-btn text-xs sm:text-sm"
          style={{ padding: '0.625rem 1.25rem' }}
          aria-label="Download Universal APK"
        >
          <img
            src={APP_LOGO}
            onError={handleLogoError}
            alt="MKR Music"
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover border border-black/20"
          />
          <span>Download App</span>
          <Download size={16} className="stroke-[2.5]" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
};
