import React from 'react';
import { ArrowLeft, Database, Globe, ShieldCheck } from 'lucide-react';
import { getRouteUrl } from '@/lib/assets';
import { LAST_UPDATED } from '@/lib/seo-data';

export const PrivacyPage: React.FC = () => {
  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-20 space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-anime-cream/65 flex items-center gap-2">
        <a href={getRouteUrl('/')} className="hover:text-anime-cream underline underline-offset-4">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-anime-cream font-semibold">
          Privacy
        </span>
      </nav>

      <header className="space-y-4">
        <h1
          className="font-extrabold tracking-tight text-anime-cream leading-tight"
          style={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 3.25rem)' }}
        >
          Privacy &amp; Data Practices
        </h1>
        <p className="text-base sm:text-lg text-anime-cream/80 max-w-2xl">
          Plain facts about what MKR Music and this website store on your device or send over the
          internet.
        </p>
        <p className="font-mono text-xs text-anime-cream/60">
          Last verified: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
        </p>
      </header>

      <section className="clay-emerald p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2.5 text-anime-green">
          <ShieldCheck size={22} aria-hidden="true" />
          <h2 className="text-xl font-bold text-anime-cream">No ads, no analytics, no trackers</h2>
        </div>
        <p className="text-sm sm:text-base text-anime-cream/85 leading-relaxed">
          MKR Music does not contain ad networks, analytics SDKs, or hidden telemetry. The app
          does not collect or sell personal data.
        </p>
      </section>

      <section className="clay-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-anime-yellow">
          <Database size={20} aria-hidden="true" />
          <h2 className="text-xl font-bold text-anime-cream">What the Android app stores on your phone</h2>
        </div>
        <ul className="space-y-2.5 text-sm sm:text-base text-anime-cream/80 leading-relaxed list-disc pl-5">
          <li>
            Your playlists, liked songs, listening history, cached audio, and app preferences
            (theme, equalizer presets) are stored locally on your device.
          </li>
          <li>
            If you use <strong>Backup &amp; Restore</strong>, the app creates a local backup archive
            in the folder you pick.
          </li>
          <li>
            If you sign in to optional services (like YouTube Music or Last.fm), your session
            credentials stay on your device.
          </li>
        </ul>
      </section>

      <section className="clay-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-anime-green">
          <Globe size={20} aria-hidden="true" />
          <h2 className="text-xl font-bold text-anime-cream">Third-party services the app connects to</h2>
        </div>
        <p className="text-sm text-anime-cream/75">
          Network requests are made only for playback, lyrics, or optional features you turn on:
        </p>
        <ul className="space-y-2.5 text-sm sm:text-base text-anime-cream/80 leading-relaxed list-disc pl-5">
          <li>
            <strong>YouTube Music:</strong> Used to search, stream audio, and optionally sync your
            library when you sign in.
          </li>
          <li>
            <strong>Spotify:</strong> Contacted only when you choose to import a Spotify playlist.
          </li>
          <li>
            <strong>Lyrics providers:</strong> Contacted to fetch synced or plain lyrics for the
            current song.
          </li>
          <li>
            <strong>Last.fm &amp; Discord (optional):</strong> Contacted only if you enable Last.fm
            scrobbling or Discord Rich Presence in Settings.
          </li>
          <li>
            <strong>Listen Together server (optional):</strong> Connects to{' '}
            <code>listen-together-mkr-music.onrender.com</code> only when you join or host a shared
            listening room.
          </li>
          <li>
            <strong>GitHub Releases:</strong> Checked when you look for app updates or download the
            latest APK.
          </li>
        </ul>
      </section>

      <section className="clay-card p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-anime-cream">What this website stores</h2>
        <p className="text-sm sm:text-base text-anime-cream/80 leading-relaxed">
          This website is a static showcase hosted on GitHub Pages. It does not use login
          accounts, advertising cookies, or third-party analytics trackers. Clicking external links
          (GitHub, Telegram, Instagram, or Buy Me a Coffee) opens those platforms under their own
          privacy policies.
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
