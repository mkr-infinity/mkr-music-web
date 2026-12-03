# Project Instructions

Keep this file concise, structured, and updated whenever durable preferences, workflow rules, or project decisions are confirmed. Ask before recording unresolved choices.

## Workflow & Git

- **Read first:** Consult `AGENTS.md` at the start of every task.
- **Branching:** Never work on `main`. Create a short, descriptive branch per task (e.g. `fix-player-controls`).
- **Pull first:** Run `git pull --ff-only` (or pull from remote base branch) before editing; resolve blockers first.
- **Commits & pushes:** Local commits on the task branch are allowed. Push only when explicitly requested for that specific push; prior approval never carries over.
- **No assumptions:** Ask focused questions using the `ask_question` popup (so custom answers are always possible) and wait before acting on unresolved decisions.
- **Approvals:** Wait for explicit approval when required. If 3 minutes pass with no reply and no authorized work remains, stop and re-ask.
- **Verification:** Inspect actual changes, run checks, and report only verified results; note any unverified or incomplete items.

## Skills

- Prefer installed custom skills over built-in ones; ask if unclear.
- **Default stack:** Always use `ponytail` (minimal changes) and `impeccable` (UI/UX & responsiveness).
- **Disabled:** Never use `ui-ux-pro-max`.

## MKR Music Showcase

- **Tooling:** Use `pnpm` (`pnpm run build` for production).
- **Preview refresh:** Delete `dist` and `dist-ssr`, run fresh `pnpm run build`, then start preview.
- **URL & SEO:** Read official URL from `site.config.json` (blank/missing -> GitHub Pages fallback); derive canonical URLs, structured data, sitemap, and crawler files from it.
- **Visual & Responsive:**
  - Material 3 Expressive direction; anime artwork off by default (optional setting).
  - Immersive = easy to adjust across all devices and works cleanly on all screen sizes.
- **Content & Structure:**
  - App-first: lead with real Canvas Player screenshot + plain-language Android benefits.
  - Follow hero with real screenshots + 3 clear listening benefits.
  - Keep homepage interactive, direct official APK link visible, and clear links to dedicated guides.
  - Prioritize installation guide before feature walkthroughs; explain outside-Play-Store install and Play Protect in beginner-friendly language.
  - Reuse real repo assets; label generic Android screenshots as examples in site assets with source credits.
  - Ask user before adding new design directions, content claims, distribution changes, or missing screenshots/facts.
- **Primary APK Button:** Dark liquid tendrils with emerald edge; stable download link; honor touch and `prefers-reduced-motion`. Verify desktop effect both on approach and direct hover.
- **Post-redesign check:** Rebuild production preview and verify rendered homepage beyond the hero (gallery, demos, install links).
