export const LAST_UPDATED = '2026-12-03';

export type AppRoute = '/' | '/install/' | '/spotify-import/' | '/404/';

export interface PageMeta {
  route: AppRoute;
  title: string;
  description: string;
  breadcrumbName: string;
  robots?: string;
}

export const PAGE_META: Record<AppRoute, PageMeta> = {
  '/': {
    route: '/',
    title: 'MKR Music — Free Open-Source Android Music Player (APK)',
    description:
      'MKR Music is a free, open-source Android music player (GPL-3.0) combining YouTube Music, JioSaavn, and Spotify playlist import with a 10-band equalizer and synced lyrics.',
    breadcrumbName: 'Home',
  },
  '/install/': {
    route: '/install/',
    title: 'Install MKR Music APK on Android — Step-by-Step Guide',
    description:
      'How to safely download and install the official MKR Music APK on Android 8.0+, allow unknown apps, and handle the Google Play Protect prompt.',
    breadcrumbName: 'Install Guide',
  },
  '/spotify-import/': {
    route: '/spotify-import/',
    title: 'Import Spotify Playlists into MKR Music — Step-by-Step Guide',
    description:
      'Migrate your Spotify playlists, liked tracks, and artists into MKR Music on Android with automatic acoustic track matching and no subscription.',
    breadcrumbName: 'Spotify Import Guide',
  },
  '/404/': {
    route: '/404/',
    title: 'Page Not Found — MKR Music',
    description: 'The requested page on MKR Music could not be found.',
    breadcrumbName: 'Not Found',
    robots: 'noindex, nofollow',
  },
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is MKR Music?',
    answer:
      'MKR Music is a free, open-source Android music player built with Material 3 that lets you stream from YouTube Music and JioSaavn, import Spotify playlists, and listen offline without ads.',
  },
  {
    question: 'Is MKR Music free and ad-free?',
    answer:
      'Yes. MKR Music is 100% free, contains zero ads, and includes no telemetry or tracking.',
  },
  {
    question: 'How do I import Spotify playlists?',
    answer:
      'Open the Spotify Import tab inside MKR Music and paste your public playlist link or connect your library. The app automatically matches tracks across its streaming engines without requiring a paid subscription.',
  },
  {
    question: 'Does MKR Music include JioSaavn and YouTube Music in one app?',
    answer:
      'Yes. You can search and stream both JioSaavn regional catalogues and YouTube Music tracks from one unified search bar and audio queue.',
  },
  {
    question: 'Can I listen offline?',
    answer:
      'Yes. MKR Music supports smart offline caching with adjustable cache delay (5s to 90s) and local storage quota controls so recently played and saved tracks play without an internet connection.',
  },
  {
    question: 'Does it support synchronized lyrics?',
    answer:
      'Yes. MKR Music displays time-aligned lyrics over softened album artwork and lets you tap any line to jump to that verse.',
  },
  {
    question: 'Which Android version is required?',
    answer:
      'MKR Music requires Android 8.0 (API level 26) or higher and ships as a universal APK.',
  },
  {
    question: 'Is the MKR Music APK safe to install?',
    answer:
      'Yes, when downloaded from the official GitHub Releases page (github.com/mkr-infinity/mkr-music). Because it is distributed outside the Google Play Store, Google Play Protect may show an "Unknown app" prompt—tap More details and then Install anyway.',
  },
  {
    question: 'What open-source license does MKR Music use?',
    answer:
      'MKR Music is open-source software licensed under the GNU General Public License v3.0 (GPL-3.0).',
  },
];

export const CORE_FEATURES: string[] = [
  'Unified YouTube Music & JioSaavn streaming in a single search and queue',
  'Spotify playlist import with automatic track matching',
  '10-band studio graphic equalizer with presets and bass boost',
  'Time-synchronized lyrics and full-screen Canvas video player',
  'Smart offline caching (5s–90s) and local storage quota control',
  'Material 3 Expressive UI, Discord Rich Presence, and Listen Together rooms',
  'Zero ads, zero trackers, and GPL-3.0 open-source code',
];
