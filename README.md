# MKR Music — Official Website

Official showcase and guide website for **MKR Music**, a free, open-source (GPL-3.0) music player app for Android 8.0+.

## Features

- **YouTube Music Streaming & Sync**: Stream ad-free and optionally sync your YouTube Music library, likes, and playlists.
- **Spotify & CSV Playlist Import**: Bring your Spotify playlists into MKR Music with automatic track matching.
- **Offline Caching & Local Playlists**: Download songs, auto-cache tracks (5s–90s), and organize local playlists on your phone.
- **Synced Lyrics & 10-Band Equalizer**: Word-by-word and line-synced lyrics with a built-in 10-band equalizer and presets.
- **Pre-rendered Pages**: Static pre-rendered HTML for `/`, `/install/`, `/changelog/`, `/about/`, `/privacy/`, and `404.html`.

## Development

```bash
pnpm install
pnpm run dev
pnpm run build
```

Set `siteUrl` in `site.config.json` (or override via `SITE_URL` environment variable; falls back to `https://mkr-infinity.github.io/mkr-music-web/`).

## Disclaimer

MKR Music is an independent open-source project by Mohammad Kaif Raja (`mkr-infinity`) and is not affiliated with Spotify or YouTube.
