import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { APP_LOGO, getRouteUrl, handleLogoError } from '@/lib/assets';
import { ExpressiveCookie } from './ExpressiveShapes';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const homeBase = getRouteUrl('/');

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
        <div className="flex items-center justify-between gap-3">
          <div className="clay-navbar flex items-center gap-3 px-3 sm:px-4 py-1.5 flex-1 md:flex-initial">
            <a
              href={homeBase}
              className="flex items-center gap-2.5 group rounded-full pr-1"
            >
              <ExpressiveCookie className="h-9 w-9 shrink-0">
                <img
                  src={APP_LOGO}
                  onError={handleLogoError}
                  alt="MKR Music logo"
                  width={26}
                  height={26}
                  className="w-6 h-6 rounded-full object-cover"
                />
              </ExpressiveCookie>
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-anime-cream group-hover:text-anime-green transition-colors">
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

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={OFFICIAL_LINKS.universalApkDownload}
              download={OFFICIAL_LINKS.universalApkName}
              className="clay-cookie-btn text-xs sm:text-sm"
              style={{ padding: '0.6875rem 1.25rem' }}
            >
              <Download size={15} aria-hidden="true" />
              <span>Get APK</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden clay-cookie-secondary"
              style={{ padding: '0.6875rem' }}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Claymorphism Floating Mobile Sheet */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-3 clay-popup p-4 space-y-2 shadow-2xl"
          >
            <div className="flex items-center justify-between px-2 pb-2 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-anime-green">
                Navigate
              </span>
              <span className="text-[11px] font-mono text-anime-cream/55">MKR Music</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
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
