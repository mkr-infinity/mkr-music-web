import React from 'react';
import {
  Globe,
  Coffee,
  ArrowUp,
  Download,
  ExternalLink
} from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { APP_LOGO, getRouteUrl, handleLogoError } from '@/lib/assets';
import { GithubIcon, InstagramIcon, TelegramIcon } from './BrandIcons';

export const Footer: React.FC = () => {
  const homeBase = getRouteUrl('/');
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-graphite-950/90 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <a href={homeBase} className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-anime-green via-anime-yellow to-anime-cream shadow-neo-glow-green overflow-hidden">
                <img
                  src={APP_LOGO}
                  onError={handleLogoError}
                  alt="MKR Music"
                  width={40}
                  height={40}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="font-extrabold text-xl text-anime-cream group-hover:text-anime-green transition-colors">
                  MKR Music
                </span>
                <span className="block text-[11px] font-medium text-anime-cream/70">
                  Android Music Player
                </span>
              </div>
            </a>

            <p className="text-sm text-anime-cream/75 leading-relaxed max-w-sm mb-6">
              A free, open-source music player app for Android. Stream YouTube Music ad-free, import Spotify playlists, and listen offline. Not affiliated with Spotify, YouTube, or Google.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={OFFICIAL_LINKS.androidRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[var(--target-size)] min-w-[var(--target-size)] inline-flex items-center justify-center p-2.5 rounded-xl bg-graphite-900 border border-white/10 text-anime-cream hover:text-anime-green hover:border-anime-green/40 transition-all"
                aria-label="GitHub Repository"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[var(--target-size)] min-w-[var(--target-size)] inline-flex items-center justify-center p-2.5 rounded-xl bg-graphite-900 border border-white/10 text-anime-cream hover:text-anime-yellow hover:border-anime-yellow/40 transition-all"
                aria-label="Instagram Profile"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={OFFICIAL_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[var(--target-size)] min-w-[var(--target-size)] inline-flex items-center justify-center p-2.5 rounded-xl bg-graphite-900 border border-white/10 text-anime-cream hover:text-anime-green hover:border-anime-green/40 transition-all"
                aria-label="Telegram Channel"
              >
                <TelegramIcon size={18} />
              </a>
              <a
                href={OFFICIAL_LINKS.devWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[var(--target-size)] min-w-[var(--target-size)] inline-flex items-center justify-center p-2.5 rounded-xl bg-graphite-900 border border-white/10 text-anime-cream hover:text-anime-cream hover:border-white/40 transition-all"
                aria-label="Developer Website"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-anime-green mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-anime-cream/70">
              <li>
                <a href={`${homeBase}#features`} className="hover:text-anime-cream transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href={`${homeBase}#screenshots`} className="hover:text-anime-cream transition-colors">
                  App Screenshots
                </a>
              </li>
              <li>
                <a href={`${homeBase}#faq`} className="hover:text-anime-cream transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href={getRouteUrl('/features/')} className="hover:text-anime-cream transition-colors">
                  All Features
                </a>
              </li>
              <li>
                <a href={getRouteUrl('/offline-music-player/')} className="hover:text-anime-cream transition-colors">
                  Offline Player &amp; Lyrics
                </a>
              </li>
              <li>
                <a href={getRouteUrl('/changelog/')} className="hover:text-anime-cream transition-colors">
                  Changelog
                </a>
              </li>
              <li>
                <a href={getRouteUrl('/about/')} className="hover:text-anime-cream transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href={getRouteUrl('/privacy/')} className="hover:text-anime-cream transition-colors">
                  Privacy
                </a>
              </li>
            </ul>
          </div>

          {/* Developer & Community */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-anime-yellow mb-4">
              Community
            </h2>
            <ul className="space-y-2.5 text-sm text-anime-cream/70">
              <li>
                <a
                  href={OFFICIAL_LINKS.devGitHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-anime-cream transition-colors"
                >
                  <span>Developer GitHub</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.androidRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-anime-cream transition-colors"
                >
                  <span>MKR Music Repo</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-anime-cream transition-colors"
                >
                  <span>Instagram</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-anime-cream transition-colors"
                >
                  <span>Telegram</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.devWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-anime-cream transition-colors"
                >
                  <span>Developer Site</span>
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Downloads & Releases */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-anime-cream mb-4">
              Downloads
            </h2>
            <ul className="space-y-2.5 text-sm text-anime-cream/70">
              <li>
                <a
                  href={OFFICIAL_LINKS.universalApkDownload}
                  download={OFFICIAL_LINKS.universalApkName}
                  className="inline-flex items-center gap-1.5 text-anime-green font-semibold hover:underline"
                >
                  <Download size={13} />
                  <span>Universal APK</span>
                </a>
              </li>
              <li>
                <a
                  href={getRouteUrl('/install/')}
                  className="hover:text-anime-cream transition-colors"
                >
                  Install Guide
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.latestRelease}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-anime-cream transition-colors"
                >
                  Latest Release
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.issues}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-anime-cream transition-colors"
                >
                  Report an Issue
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.buyMeACoffee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-anime-yellow font-semibold hover:underline"
                >
                  <Coffee size={13} />
                  <span>Buy Me a Coffee</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar without copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-anime-cream/70">
          <span>Free, ad-free, and open-source Android music playback.</span>

          <button
            type="button"
            onClick={scrollToTop}
            className="clay-cookie-secondary text-xs font-semibold"
            style={{ padding: '0.5rem 1rem' }}
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
