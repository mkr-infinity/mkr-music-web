export const LAST_UPDATED = '2026-12-03';

export type AppRoute =
  | '/'
  | '/install/'
  | '/features/'
  | '/offline-music-player/'
  | '/changelog/'
  | '/about/'
  | '/privacy/'
  | '/404/';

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
    title: 'MKR Music — Free Open-Source Android Music Player APK',
    description:
      'MKR Music (mkr-music) is a free, open-source, ad-free YouTube Music player for Android 8.0+ with Spotify import, offline caching, synced lyrics & EQ.',
    breadcrumbName: 'Home',
  },
  '/install/': {
    route: '/install/',
    title: 'Install MKR Music APK on Android — Step-by-Step Guide',
    description:
      'How to safely download and install the official MKR Music offline music player APK on Android 8.0+ and handle Google Play Protect.',
    breadcrumbName: 'Install Guide',
  },
  '/features/': {
    route: '/features/',
    title: 'MKR Music Features — Free Ad-Free Android Music Player',
    description:
      'Explore MKR Music features: ad-free YouTube Music streaming, Spotify playlist import, offline caching, synced lyrics, and a 10-band equalizer.',
    breadcrumbName: 'Features',
  },
  '/offline-music-player/': {
    route: '/offline-music-player/',
    title: 'Offline Music Player & Synced Lyrics Guide — MKR Music',
    description:
      'Learn how to download songs, set smart offline caching (5s–90s), manage local playlists, and back up your library in MKR Music for Android.',
    breadcrumbName: 'Offline Player & Lyrics',
  },
  '/changelog/': {
    route: '/changelog/',
    title: 'MKR Music Changelog & Android APK Release History',
    description:
      'Latest MKR Music Android app updates, new features, improvements, and bug fixes synced directly from the official GitHub repository.',
    breadcrumbName: 'Changelog',
  },
  '/about/': {
    route: '/about/',
    title: 'About MKR Music & Android Developer Mohammad Kaif Raja',
    description:
      'Learn about MKR Music, an independent free and open-source (GPL-3.0) Android music player built by Mohammad Kaif Raja (mkr-infinity).',
    breadcrumbName: 'About',
  },
  '/privacy/': {
    route: '/privacy/',
    title: 'MKR Music Privacy Policy — Local Storage & Permissions',
    description:
      'Verified facts on what data MKR Music and this website store or send, including optional third-party services like YouTube Music, Last.fm, and Discord.',
    breadcrumbName: 'Privacy',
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
      'MKR Music is a free, open-source music player app for Android. It lets you stream from YouTube Music, import your Spotify playlists, listen offline with cached songs, and enjoy synced lyrics and a 10-band equalizer with zero ads.',
  },
  {
    question: 'Is MKR Music free and ad-free?',
    answer:
      'Yes. MKR Music is a 100% free, ad-free music app with no subscription fees, no banner ads, and no hidden tracking.',
  },
  {
    question: 'How do I import Spotify playlists?',
    answer:
      'Open Spotify Import inside MKR Music and paste your playlist link or import a CSV list. The app matches tracks automatically so you can play them without a paid subscription.',
  },
  {
    question: 'Can I play downloaded songs and offline playlists?',
    answer:
      'Yes. MKR Music works as an offline music player APK—you can download or auto-cache songs (with a 5s to 90s delay option) and organize local playlists saved right on your phone.',
  },
  {
    question: 'Does it have synced lyrics and an equalizer?',
    answer:
      'Yes. MKR Music is a music player with synced lyrics (word-by-word and line-by-line) and a built-in 10-band equalizer with presets and bass boost.',
  },
  {
    question: 'Which Android version is required?',
    answer:
      'MKR Music works on Android 8.0 and newer, and ships as a single universal APK for most Android phones.',
  },
  {
    question: 'Is the MKR Music APK safe to install?',
    answer:
      'Yes, as long as you download it from the official website or GitHub Releases (github.com/mkr-infinity/mkr-music). Because it is not on the Google Play Store, Play Protect may show an "Unknown app" prompt—tap More details and then Install anyway.',
  },
  {
    question: 'What open-source license does MKR Music use?',
    answer:
      'MKR Music is open-source software released under the GNU General Public License v3.0 (GPL-3.0).',
  },
  {
    question: 'Do I need an account or login to use MKR Music?',
    answer:
      'No. You can search and play music right away without signing in. Logging in is optional and only needed if you want to sync your YouTube Music library.',
  },
  {
    question: 'Does MKR Music support background playback and lock-screen controls?',
    answer:
      'Yes. Music keeps playing when your screen is off or while you use other apps, with full controls on your lock screen, notification shade, and Bluetooth devices.',
  },
  {
    question: 'How do I update MKR Music without losing my playlists?',
    answer:
      'Download the latest official APK and install it over your existing MKR Music app. You can also save a backup anytime using the built-in Backup & Restore option in Settings.',
  },
  {
    question: 'Does MKR Music work with Discord and Last.fm?',
    answer:
      'Yes. You can optionally turn on Discord Rich Presence to show what you are listening to, or connect Last.fm to scrobble your plays.',
  },
];

export const CORE_FEATURES: string[] = [
  'Ad-free YouTube Music streaming and optional library sync',
  'Spotify and CSV playlist import with automatic track matching',
  'Offline song downloads, smart caching (5s–90s), and local playlists on your phone',
  '10-band equalizer with presets, bass boost, and Bluetooth/device audio chooser',
  'Time-synchronized lyrics and full-screen artwork player',
  'Optional Listen Together rooms, Discord Rich Presence, and Last.fm scrobbling',
  'Built-in Backup & Restore and GPL-3.0 open-source code',
];
