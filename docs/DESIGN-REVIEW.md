# Independent design review & performance report (Phase III, 2026-11-28)

Compared: WWW v1.0.8 (before) vs `develop` v1.1.1 (after). Screenshots: `docs/review/v1.1.0/before-*`, `after-*`.

## Independent opinion
**Professional and solid?** Yes. The MONOLITH lockup, graphite stage and evening photograph give a calm, expensive-
but-not-luxury first impression; services, process and contact read clearly in under a minute.

**Individual character vs template?** The HERO intro, the stone/bronze lockup, the v1.7 construction drawings and
the restrained bronze hairlines are individual. The underlying page grammar (3 cards → about → gallery → 4 steps →
form) is conventional — that is acceptable for a service business, but the *content* (generic AI photography) is
what makes it feel less individual, not the layout.

**Colours:** graphite + bronze are harmonious and consistent. Weak point: the middle of the page is a long run of
near-identical dark surfaces (about → gallery); separation relies on hairlines only.

**Typography:** clear hierarchy after the phase-III sizes; Inter fits the engineered look. Small labels (13 px
uppercase, tracked) are on the edge of readability on phones but pass contrast.

**Logo integration:** strong in the HERO and header; the footer lockup is fine; favicon is weaker (upscaled raster).

**Photography:** the biggest limitation. Well-chosen and consistent, but recognisably generated; real project photos
would raise trust more than any design change.

**Mobile:** as good as desktop after the full-height HERO, horizontal tablet cards and the action bar.

**Animation:** worth keeping — it is the brand moment. It must never cost access to content (now: early start,
skip, 24 h rule, static fallback on slow connections).

**What looks generic or weak:** gallery captions without context; the identical "Aptarti projektą" links ×3; the long
dark mid-section; generated photos.

**Strongest:** HERO, header, process section with the v1.7 drawings, footer composition. **Weakest:** gallery and
trust content (no real projects/reviews).

**Where I disagree with earlier recommendations:**
- *Light palette (#F7F6F2 …)*: would undo the approved graphite stage and weaken the metallic logo — rejected.
- *H1 56–72 px*: breaks EN/RU into awkward two-line titles at 1440 px and competes with the logo; 44 px is better.
- *Section numbering everywhere / "01 — ATLIKTI DARBAI"*: numbering is useful only as a quiet label; making it
  prominent would feel like a template.
- *Many dedicated service pages now*: without real content they would be thin and hurt SEO/trust.
- *Scroll-reveal animations*: add motion everywhere for little value on a short page.
- *Earlier compact HERO (86 % height, my v1.0.2 change)*: wrong for the intro and photograph — reverted to full
  screen on the owner's remark. My mistake.

## Design scores (subjective, 1–10)
| Area | WWW v1.0.8 | v1.1.1 | Reason |
|---|---|---|---|
| Overall design | 8 | 8.5 | same language, better first screen and details |
| Individuality | 7.5 | 7.5 | identity strong; generated photos limit it |
| Colour harmony | 8.5 | 8.5 | unchanged by decision |
| Typography | 7.5 | 8.5 | title 37 → 44 px at 1440, one line in 3 languages |
| Logo integration | 9 | 9 | unchanged (approved) |
| Visual hierarchy | 7.5 | 8 | full-screen HERO, nav in page order |
| HERO | 7.5 | 9 | full screen again, two-level CTA, faster intro start |
| Header | 8 | 8.5 | active-section indicator |
| Navigation | 7.5 | 8.5 | order = page order; indicator; mobile action bar |
| Service cards | 8 | 8.5 | CTA preselects the type of work |
| Gallery | 6.5 | 6.5 | illustrative photos, captions only — needs real projects |
| Process | 8.5 | 8.5 | v1.7 drawings; 6-stage set still missing |
| Contact | 7.5 | 8 | optional field marked, clear company block (form backend pending) |
| Footer | 8 | 8.5 | no empty social icons, Rekvizitai.lt with company data |
| Micro-interactions | 7.5 | 8 | consistent 150–250 ms states |
| Animation | 7.5 | 9 | same motion; starts ~2 s earlier; 24 h rule |
| Desktop UI | 8 | 8.5 | |
| Mobile UI | 7.5 | 8.5 | full-screen HERO, action bar, tablet cards |
| UX | 7.5 | 8.5 | contact reachable everywhere, preselect, no repeated intro |
| Trust | 6.5 | 7 | privacy page, company data; still no real projects/reviews |
| Overall professionalism | 8 | 8.5 | |

## Performance (separate, measured)
Conditions: Playwright + CDP on this PC; **slow 4G** = 150 ms RTT, 1.6 Mbps, CPU ×4; **4G** = 40 ms, 9 Mbps, CPU ×4;
412 × 823 @1.75. Median of 3. Local = `tools/serve-br.mjs` (brotli) or `vite preview`; WWW = Hostinger (brotli, CDN).
Tool: `node tools/perf-scenarios.mjs <url> 3 [slow4g|4g]`.

| Scenario | WWW v1.0.8 | v1.1.x local |
|---|---|---|
| Slow 4G, first visit | LCP 4.72 s (intro after ~2–3 s of empty stage) | **2.40 s** — logo layers miss the 700 ms readiness window → static HERO (v1.4 rule) |
| Slow 4G, repeat / reduced motion | 4.73 s (intro replayed per session) / 3.16 s | **2.39 s** / **2.38 s** |
| 4G, first visit (intro plays 3/3) | 2.30 s | **2.19 s** |
| 4G, repeat / reduced motion | 2.26 s / — | **0.49 s** / **0.47 s** |
| CLS (all) | 0 | 0 |
| Intro frame rate @CPU ×4 | — | 60 fps, 0 frames > 34 ms; nothing runs after settle |

Lighthouse 12.8.2, mobile:
| Method | WWW v1.0.8 | v1.1.x local (brotli) |
|---|---|---|
| devtools throttling (real) | Perf **71**, LCP 7.0 s | Perf **95**, LCP 2.8 s |
| simulated (default, Lantern) | 94, LCP 2.9 s | 85, LCP 4.0 s |
Why the methods disagree: Lantern records an *unthrottled* load (the intro always plays there) and stretches that
timeline mathematically; it does not model the 700 ms readiness fallback nor the animation timing. Real throttling
and field users follow the actual behaviour. Each Lighthouse run uses a fresh profile, so it always measures a
first visit. Desktop (simulated): 99–100, LCP 0.8–0.9 s. Real-user CWV: no data (no analytics, by design).

**Root cause fixed:** the intro used to start only after React (~266 KB) was downloaded, parsed and hydrated — on
slow phones ~2 s of an empty stage. It now starts from a separate 0.26 KB boot module (+3.6 KB motion chunk);
motion, timings and look are unchanged. **Owner decision:** on slow connections the v1.4 rule shows the static HERO
when the logo layers are not ready within 700 ms; a longer window would show the intro to more slow phones at the
cost of LCP.

## Owner decisions (2026-11-28)
- Mobile action bar "Paskambinti / Užklausa" — **kept**.
- 700 ms readiness window for the intro assets — **kept** (static HERO on slow connections).
- Graphite palette, 44 px title, no social icons until real profiles exist, 24 h intro rule — kept.
- Deployment of v1.1.1 approved and done 2026-11-28 ("DIEK").

## Live WWW v1.1.1 (deployed 2026-11-28 05:26, commit 65eef8f)
| Measurement | WWW v1.0.8 | WWW v1.1.1 |
|---|---|---|
| perf-scenarios slow 4G, first visit | LCP 4.72 s | **2.83 s** (intro played 3/3 — CDN delivers layers within 700 ms) |
| perf-scenarios 4G, first visit / repeat | 2.30 / 2.26 s | **2.04 / 0.62 s** |
| Lighthouse mobile simulated | 94, LCP 2.9 s | 93–95, LCP 2.6–2.9 s |
| Lighthouse mobile devtools throttling | 71, LCP 7.0 s | **85, LCP 3.7 s** |
| Lighthouse desktop | 100 | 100, LCP 0.6 s |
| CLS | 0 | 0 |
Note: Lighthouse desktop *simulated* on the landing pages fails with `NO_NAVSTART` over HTTP/3 (Hostinger CDN) in this
Chromium build; with `--chrome-flags="--headless=new --disable-quic"` it runs normally (100). Tool issue, not the site
(privacy page and local build are unaffected).
