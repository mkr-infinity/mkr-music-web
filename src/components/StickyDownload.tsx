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
      className="fixed z-40"
      style={{
        bottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
        right: 'max(1rem, env(safe-area-inset-right, 0px))',
      }}
      aria-label="Floating download button"
    >
      <div className="flex items-center gap-1.5">
        <a
          href={OFFICIAL_LINKS.universalApkDownload}
          download={OFFICIAL_LINKS.universalApkName}
          className="clay-cookie-btn text-xs sm:text-sm"
          style={{ padding: '0.625rem 1.125rem' }}
          aria-label="Download Universal APK"
        >
          <img
            src={APP_LOGO}
            onError={handleLogoError}
            alt="MKR Music"
            width={26}
            height={26}
            className="w-6 h-6 rounded-full object-cover border border-black/20"
          />
          <span>Download App</span>
          <Download size={15} className="stroke-[2.5]" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close floating download button"
          className="clay-cookie-secondary shrink-0"
          style={{ padding: '0.625rem' }}
        >
          <X size={16} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};
