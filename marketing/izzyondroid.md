# IzzyOnDroid Inclusion Request Draft

> Rules check: FOSS license (GPL-3.0), public GitHub repo, no proprietary ad/analytics trackers, tagged release (`v2.0.0`) with developer-signed APK under 30 MB (`19.8 MB`), and Fastlane metadata in the app repo.

## Pre-Submission Checklist (in `mkr-infinity/mkr-music`)

1. Confirm `fastlane/metadata/android/en-US/` exists in `mkr-infinity/mkr-music` with:
   - `title.txt` (`MKR Music`)
   - `short_description.txt` (<= 80 chars, e.g. `Free open-source Android music player with lyrics, EQ, and offline cache`)
   - `full_description.txt`
   - `images/icon.png` and `images/phoneScreenshots/*.jpg`
2. Confirm `v2.0.0` tag matches `versionName` and has `mkr-music-universal.apk` (`20,773,294` bytes) attached.

## Issue Template (IzzyOnDroid Repo)

- **App Name:** MKR Music
- **Source Code:** https://github.com/mkr-infinity/mkr-music
- **License:** GPL-3.0
- **Release Tag / APK:** https://github.com/mkr-infinity/mkr-music/releases/tag/v2.0.0 (`mkr-music-universal.apk`, 19.8 MB)
- **Website:** https://mkr-music.is-a.software/
- **Summary:**
  MKR Music is a free, open-source Material 3 music player for Android 8.0+ with ad-free YouTube Music playback, Spotify/CSV playlist import, offline caching, synced lyrics, a 10-band equalizer, and optional Discord Rich Presence / Last.fm scrobbling. No ads, no analytics, and no tracking SDKs.
- **Permissions & Network Notes:**
  Network access is used for streaming, lyrics lookup, GitHub release checks, and optional YouTube Music, Spotify import, Last.fm, Discord, or Listen Together features.
