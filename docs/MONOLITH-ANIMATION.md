# MONOLITH signature intro (v1.4 timings, horizontal docking since v1.2.3)

Source of truth: `design/brand-v1.4/` (copied unchanged from `originals/STONAVA-COMPLETE-v1.4.zip`,
folder `03-HERO-v1.4`). Review clips of the approved motion: `design/brand-v1.4` README → MP4/WebM in the
archive. Recording of the integrated site: `docs/review/v1.0.1/31-intro-desktop.webm`, `32-intro-mobile.webm`.

## How it is built
- **No WebGL.** Four registered 740×255 transparent stone faces (`lower`, `bronze`, `middle`, `upper`),
  registered bronze divider and metallic wordmark, all on the same canvas, stacked in `.hero__logo`
  (`src/sections/Hero.tsx`). The four projected depth layers (`part-*-depth.webp`) are no longer in the markup
  since v1.2.3 (they only showed during the rotating fly-in); the files stay in `public/stonava/logo/`.
- The PNG layers were re-encoded to **lossless WebP with exact alpha** (`public/stonava/logo/*.webp`);
  RGBA pixels verified identical to the v1.4 PNGs. Sources stay in `design/brand-v1.4/logo/`.
- Motion: `src/hero/monolithMotion.ts` — typed port of `integration/monolith-motion.mjs` with the v1.4 timings and
  easing. **Owner change v1.2.3 (2026-11-30):** the pieces use only the X part of their v1.4 paths (no vertical
  travel, rotation or scale); the lockup is never scaled — it assembles centred horizontally at its final height and
  slides left with one `translate3d(dx,0,0)` → 0 (smoothstep, no overshoot). Measured: visible logo top constant
  ±1 px from the first frame to the end (1920×1080, 1440×900, 390×844); before/after settle identical.
- Composition CSS: `src/styles/sections.css` (HERO block) — values from `integration/monolith.css`.
- The **same DOM lockup** that flies in stays on screen; at 4.5 s inline transforms are removed and the
  element sits exactly in its static HERO position (QA: max delta 0.00 px). No image swap.

## Timeline
| Time | Action |
|---|---|
| 0–1.8 s | four stone structures slide in horizontally from left and right |
| 1.8–2.3 s | they lock into the S |
| 2.22–2.85 s | bronze light flash |
| 2.48–3.05 s | wordmark + divider reveal |
| 3.02–4.10 s | complete lockup slides left (X only, same size, same height) into the HERO position |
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
- Images get a **2.5 s** load/decode window (v1.2.3; was 700 ms, owner decision 2026-11-28). With 700 ms a first visit
  in an empty browser showed the static HERO and the intro only played after a reload (logo cached): the logo
  finished at ~2.5 s on 1.6 Mbit/s. The logo layers now load with `fetchpriority="high"` (ready at ~1.3 s on
  1.6 Mbit/s, ~0.4 s on 4G) and 2.5 s matches the gate's safety release. Slower (e.g. 750 kbit/s: logo at ~3.9 s)
  → static final HERO after 2.5 s.
- Skip button (`Praleisti animaciją`), clicks/focus in the header navigation or CTA, tab hidden, or a
  switch to reduced motion all finalize instantly. After skip, focus moves to the CTA.
- `prefers-reduced-motion: reduce` → static HERO, no motion.
- No sound. No video files are shipped to visitors.
- Review helpers: `?intro=on` replays, `?intro=off` shows the static final state.

## Do not
- redraw the S, swap the wordmark for live text, use the v1.3 Three.js geometry, use the review MP4 as a
  background, or crop layers individually (they are registered to one canvas).
