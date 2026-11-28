# MONOLITH signature intro (approved v1.4)

Source of truth: `design/brand-v1.4/` (copied unchanged from `originals/STONAVA-COMPLETE-v1.4.zip`,
folder `03-HERO-v1.4`). Review clips of the approved motion: `design/brand-v1.4` README → MP4/WebM in the
archive. Recording of the integrated site: `docs/review/v1.0.1/31-intro-desktop.webm`, `32-intro-mobile.webm`.

## How it is built
- **Camera-locked 2.5D, no WebGL.** Four registered 740×255 transparent stone faces (`lower`, `bronze`,
  `middle`, `upper`), four projected depth layers, registered bronze divider and metallic wordmark,
  all on the same canvas, stacked in `.hero__logo` (`src/sections/Hero.tsx`).
- The PNG layers were re-encoded to **lossless WebP with exact alpha** (`public/stonava/logo/*.webp`);
  RGBA pixels verified identical to the v1.4 PNGs. Sources stay in `design/brand-v1.4/logo/`.
- Motion: `src/hero/monolithMotion.ts` — a typed 1:1 port of `integration/monolith-motion.mjs`.
  Paths, easing, timings, scale and docking maths are unchanged.
- Composition CSS: `src/styles/sections.css` (HERO block) — values from `integration/monolith.css`.
- The **same DOM lockup** that flies in stays on screen; at 4.5 s inline transforms are removed and the
  element sits exactly in its static HERO position (QA: max delta 0.00 px). No image swap.

## Timeline
| Time | Action |
|---|---|
| 0–1.8 s | four stone structures travel in from different directions |
| 1.8–2.3 s | they lock into the S |
| 2.22–2.85 s | bronze light flash |
| 2.48–3.05 s | wordmark + divider reveal |
| 3.02–4.10 s | complete lockup scales down and docks into the large left HERO position |
| 2.95–4.12 s / 3.6–4.44 s | building photograph / headline, text and CTA reveal |
| 4.5 s | settle: transforms removed, RAF cancelled, nothing keeps rendering |

## Behaviour
- Plays on the **first visit and again only after ≥ 5 working days (Mon–Fri) without a visit** (owner, v1.1.14; was 24 h since v1.1.0). On localhost / 127.0.0.1 / *.local it **always** plays (owner: review convenience), unless navigator.webdriver is set (Playwright QA keeps testing the WWW rule). The gate script in
  `index.html` decides once per page load and sets `data-intro="play"`; `localStorage['stonava-last-visit']` holds only
  the time of the last visit (all languages, all pages). Never with a `#section` link, reduced motion or blocked storage.
- **Early start (v1.1.1):** `src/hero/boot.ts` is a separate Vite entry injected by `scripts/prerender.mjs` before the React
  bundle (landing pages only), so the intro starts without waiting for React; the Hero component reuses the running
  instance (`window.__stonavaMonolith`) and only mounts it itself in dev.
- **Gate:** an inline script in `index.html` adds `html.intro-pending` before first paint when the intro
  will play, hiding the prerendered final HERO → no flash of the assembled logo. Released by the motion
  module as soon as the t=0 state is painted; 2.5 s safety timeout if JS fails.
- Images get a 700 ms decode window; slow/failed assets → static final HERO immediately. **Owner decision
  2026-11-28: keep 700 ms** (protects loading on slow connections; on typical 4G the intro plays every time).
- Skip button (`Praleisti animaciją`), clicks/focus in the header navigation or CTA, tab hidden, or a
  switch to reduced motion all finalize instantly. After skip, focus moves to the CTA.
- `prefers-reduced-motion: reduce` → static HERO, no motion.
- No sound. No video files are shipped to visitors.
- Review helpers: `?intro=on` replays, `?intro=off` shows the static final state.

## Do not
- redraw the S, swap the wordmark for live text, use the v1.3 Three.js geometry, use the review MP4 as a
  background, or crop layers individually (they are registered to one canvas).
