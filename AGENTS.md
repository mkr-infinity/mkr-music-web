# Project Instructions

Keep this file concise, structured, and updated whenever durable preferences, workflow rules, or project decisions are confirmed. Ask before recording unresolved choices.

## Workflow & Git

- **Read first:** Consult `AGENTS.md` at the start of every task.
- **Branching:** Never work on `main`. Create a short, descriptive branch per task (e.g. `fix-player-controls`).
- **Pull first:** Run `git pull --ff-only` (or pull from remote base branch) before editing; resolve blockers first.
- **Commits & pushes:** Always commit changes locally on the task branch. Push only when explicitly requested for that specific push; prior approval never carries over.
- **No assumptions & strict scope:** Never do anything the user did not ask for. Ask focused questions using the `ask_question` popup (so custom answers are always possible) and wait before acting on unresolved decisions.
- **Approvals:** Wait for explicit approval when required. If 3 minutes pass with no reply and no authorized work remains, stop and re-ask.
- **Verification:** Inspect actual changes, run checks, and report only verified results; note any unverified or incomplete items.

## Skills

- Prefer installed custom skills over built-in ones; ask if unclear.
- **Default stack:** Always use `ponytail` (minimal changes), `impeccable` (UI/UX & responsiveness), and `modern-web-guidance` (modern HTML/CSS/JS best practices).
- **Disabled:** Never use `ui-ux-pro-max`.

## MKR Music Showcase

- **Tooling:** Use `pnpm` (`pnpm run build` for production).
- **Preview refresh:** Delete `dist` and `dist-ssr`, run fresh `pnpm run build`, then start preview.
- **URL & SEO:** Read `siteUrl` from `site.config.json` (`SITE_URL` env overrides; invalid/missing -> `https://mkr-infinity.github.io/mkr-music-web/`). Derive Vite `base`, canonical URLs, OG/Twitter tags, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt`, and `CNAME` (custom domain only) at build time.
- **Pre-rendering:** Pre-render `/`, `/install/`, `/features/`, `/offline-music-player/`, `/changelog/`, `/about/`, `/privacy/`, and `404.html` to static HTML via React `renderToString` + `hydrateRoot`.
- **Factual Rules:** Verify claims against `mkr-infinity/mkr-music` (Android 8.0+, GPL-3.0, free/ad-free); no fake ratings/downloads; state non-affiliation with Spotify or YouTube. Write for everyday Android users, not technical jargon.
- **Visual & Responsive:**
  - Claymorphism + Material 3 Expressive direction on a graphite dark background (`#080809`) (cookie-style clay buttons, claymorphic popups, Record Wall features shelf); no anime backgrounds.
  - Use `rem` + `clamp()` and `@container` queries instead of generic `@media` width breakpoints; use `rem` for button padding.
  - Immersive = easy to adjust across all devices and works cleanly on all screen sizes.
- **Releases & Downloads:** Never hardcode app version or APK size; fetch from latest GitHub release / `CHANGELOG.md` at build time and always keep `releases/latest/download/mkr-music-universal.apk` as the APK download URL.
- **Content & Structure:**
- **App-first:** Lead with real Immersive Player screenshot + plain-language Android benefits.
  - Follow hero with real screenshots + 3 clear listening benefits.
  - Keep homepage interactive, direct official APK link visible, and clear links to dedicated guides.
  - Prioritize installation guide before feature walkthroughs; explain outside-Play-Store install and Play Protect in beginner-friendly language.
  - Reuse real repo assets; label generic Android screenshots as examples in site assets with source credits.
  - Ask user before adding new design directions, content claims, distribution changes, or missing screenshots/facts.
- **Primary APK Button:** Dark liquid tendrils with emerald edge; stable download link; honor touch and `prefers-reduced-motion`. Verify desktop effect both on approach and direct hover.
- **Post-redesign check:** Rebuild production preview and verify rendered homepage beyond the hero (gallery, demos, install links).
