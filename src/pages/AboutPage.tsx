import React from 'react';
import { ArrowLeft, Code2, ExternalLink, Globe, HeartHandshake, Mail, Scale } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/lib/release';
import { getRouteUrl, handleDeveloperAvatarError } from '@/lib/assets';

export const AboutPage: React.FC = () => {
  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-20 space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          About
        </span>
      </nav>

      <header className="space-y-4">
        <h1
          className="font-extrabold tracking-tight text-anime-cream leading-tight"
          style={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 3.25rem)' }}
        >
          About MKR Music &amp; Developer Mohammad Kaif Raja
        </h1>
        <p className="text-base sm:text-lg text-anime-cream/80 max-w-2xl">
          MKR Music is a free, open-source Android music player built to give listeners an
          ad-free, customizable way to stream and organize music.
        </p>
      </header>

      <section className="clay-card p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
        <img
          src="https://avatars.githubusercontent.com/u/125804924?v=4"
          onError={handleDeveloperAvatarError}
          alt="Mohammad Kaif Raja (mkr-infinity)"
          width={112}
          height={112}
          loading="lazy"
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border border-anime-green/35 shrink-0"
        />
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-anime-cream">
            Mohammad Kaif Raja <span className="text-anime-green font-mono text-base">(mkr-infinity)</span>
          </h2>
          <p className="text-sm sm:text-base text-anime-cream/80 leading-relaxed">
            Independent Android developer and creator of MKR Music. Focused on clean Material 3
            interfaces, practical offline playback tools, and transparent open-source software.
          </p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="clay-card p-6 space-y-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-anime-green/15 text-anime-green">
            <Code2 size={20} aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-anime-cream">Open-Source Repository</h2>
          <p className="text-sm text-anime-cream/75 leading-relaxed">
            Inspect every line of code, report issues, or contribute pull requests on GitHub.
          </p>
          <a
            href={OFFICIAL_LINKS.androidRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-anime-green hover:underline"
          >
            <span>github.com/mkr-infinity/mkr-music</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="clay-card p-6 space-y-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-anime-yellow/15 text-anime-yellow">
            <Scale size={20} aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-anime-cream">GPL-3.0 License</h2>
          <p className="text-sm text-anime-cream/75 leading-relaxed">
            MKR Music is licensed under the GNU General Public License v3.0—free to use, study,
            modify, and share.
          </p>
          <a
            href={OFFICIAL_LINKS.license}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-anime-yellow hover:underline"
          >
            <span>Read LICENSE on GitHub</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="clay-emerald p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-anime-cream">Contact &amp; Official Links</h2>
        <div className="flex flex-wrap gap-3">
          <a
            href={OFFICIAL_LINKS.devWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-cookie-secondary text-sm"
          >
            <Globe size={15} aria-hidden="true" />
            <span>Developer Website</span>
          </a>
          <a
            href={OFFICIAL_LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-cookie-secondary text-sm"
          >
            <Mail size={15} aria-hidden="true" />
            <span>Telegram</span>
          </a>
          <a
            href={OFFICIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-cookie-secondary text-sm"
          >
            <ExternalLink size={15} aria-hidden="true" />
            <span>Instagram</span>
          </a>
          <a
            href={OFFICIAL_LINKS.buyMeACoffee}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-cookie-btn text-sm"
          >
            <HeartHandshake size={16} aria-hidden="true" />
            <span>Buy Me a Coffee</span>
          </a>
        </div>
        <p className="text-xs text-anime-cream/70 pt-2">
          MKR Music is an independent open-source project and is not affiliated with Spotify,
          YouTube, or Google.
        </p>
      </section>

      <nav className="pt-4 border-t border-white/10">
        <a href={getRouteUrl('/')} className="clay-cookie-secondary text-sm">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to MKR Music Home</span>
        </a>
      </nav>
    </article>
  );
};
