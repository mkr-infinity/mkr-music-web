import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { APP_LOGO, getRouteUrl, handleLogoError } from '@/lib/assets';
import { ExpressiveCookie } from './ExpressiveShapes';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const homeBase = getRouteUrl('/');

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Features', href: `${homeBase}#features` },
    { label: 'Screens', href: `${homeBase}#screenshots` },
    { label: 'Changelog', href: getRouteUrl('/changelog/') },
    { label: 'Install', href: getRouteUrl('/install/') },
    { label: 'About', href: getRouteUrl('/about/') },
  ];

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center"
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))' }}
    >
      <div className="w-full max-w-5xl pointer-events-auto">
        {/* Split Expressive Navigation: Left Clay Dock + Detached Cookie APK Action */}
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="clay-navbar flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 py-1.5 flex-1 md:flex-initial min-w-0">
            <a
              href={homeBase}
              className="flex items-center gap-2 sm:gap-2.5 group rounded-full pr-1 shrink-0"
            >
              <ExpressiveCookie className="h-8 w-8 sm:h-9 sm:w-9 shrink-0">
                <img
                  src={APP_LOGO}
                  onError={handleLogoError}
                  alt="MKR Music logo"
                  width={26}
                  height={26}
                  className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover"
                />
              </ExpressiveCookie>
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-anime-cream group-hover:text-anime-green transition-colors whitespace-nowrap">
                MKR Music
              </span>
            </a>

            <span className="hidden md:inline-block h-4 w-px bg-white/15" aria-hidden="true" />

            <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="clay-cookie-chip text-xs font-semibold text-anime-cream/85 hover:text-anime-cream"
                  style={{ padding: '0.4375rem 0.875rem' }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={OFFICIAL_LINKS.universalApkDownload}
              download={OFFICIAL_LINKS.universalApkName}
              className="clay-cookie-btn text-xs sm:text-sm whitespace-nowrap"
              style={{ padding: '0.625rem 0.9375rem' }}
            >
              <Download size={15} aria-hidden="true" />
              <span>Get APK</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden clay-cookie-secondary shrink-0"
              style={{ padding: '0.625rem' }}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Claymorphism Floating Mobile Sheet */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-3 clay-popup p-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="clay-cookie-chip justify-start px-4 py-3 text-sm font-bold text-anime-cream hover:text-anime-green"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
