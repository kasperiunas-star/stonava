# Design system — STONAVA MONOLITH · Stone, Light, Architecture

Tokens: `src/styles/tokens.css` (single source). Premium in look, approachable in content.

## Colour
| Token | Value | Use |
|---|---|---|
| `--c-ink` | #101214 | page background |
| `--c-ink-2` / `--c-surface` | #15181a / #191d20 | alternating sections, form panel |
| `--c-paper` | #f5f3ef | headings, primary text |
| `--c-text` / `--c-muted` | #e9e6e0 / #b4b1ab | body / secondary |
| `--c-bronze` / `--c-bronze-light` | #b08d57 / #d3b184 | hairlines, eyebrows, icons — accent only |
| `--c-focus` | #e4c49c | focus ring |
| HERO accent | #d0a16c | "Kuriame." (v1.4 value) |

Bronze is an accent: hairlines, eyebrow rules, icons, the single primary button. No glow, no glass, no
gradient cards.

## Typography
- **Inter Variable** (self-hosted via @fontsource, no external requests) for everything, matching the
  approved v1.4 HERO headline (600, −0.035em).
- The **STONAVA wordmark is artwork**, never live text.
- Scale: `--fs-h1` … `--fs-xs`; headings 600 weight, `text-wrap: balance`.

## Layout
- `--gutter: clamp(20px, 6.1vw, 108px)` = v1.4 HERO content inset; header uses v1.4 `--header-gutter`.
- `--container: 1480px`; sections `--section-y` vertical rhythm; alternating ink / ink-2 backgrounds.
- Photos: `.frame` — 2 px radius, 1 px inner hairline, subtle zoom on hover; no rounded cards.

## Components
- Primary button `.btn--primary`: v1.4 bronze plate, ivory text, 7 px radius (`--radius-btn`). One per view.
- Eyebrow: 28 px bronze gradient rule + uppercase tracking.
- Icons: v1.6 line icons 16–24 px; metal variant only for the 40 px service icons; 1.55 stroke everywhere.
- No "Iliustracija" tags (owner decision 2026-11-27); photos are never described as completed STONAVA projects.

## Interaction & accessibility
- Visible focus ring everywhere (`--c-focus`), 44 px minimum targets, skip link, reduced-motion support.
- Errors use icon + text, never colour alone.

## Materials and details (v1.0.3)
Shared tokens in `tokens.css`: `--surface-metal` (graphite gradient), `--line-bronze` / `--line-bronze-strong`
(hairline borders), `--edge-light` (upper-edge reflection), `--hairline` (section separators), `--radius-card` 6px.
- Service cards: metal surface, bronze hairline border, light along the top edge, diamond bullets, bronze
  "Aptarti projektą →" link; hover = brighter border, 2 px lift, arrow +4 px.
- Process: 56 px circular bronze frames, gradient connector ending in a small arrow, numbered titles;
  heading row shows architecture v1.7 `construction-sequence.svg` (opacity .76, decorative, no animation),
  one thin diagonal accent at the section edge (hidden below 1000 px).
- Footer: brand · company codes · contacts with bronze icons · navigation; legal row with a vertical separator,
  privacy note in a disclosure, square bronze-outlined back-to-top; social icons under the brand (inactive until URLs exist).
- Sections separated by a centred bronze hairline; photo frames take a bronze edge on hover.
All transitions are short and disabled by `prefers-reduced-motion`.

## Background (v1.0.4)
No stone/granite textures. HERO = one continuous graphite layer (`--graphite-0..3` + soft warm key light); other sections use graphite gradients, bronze hairlines and photography for depth.

## Design reference — "05 KONTAKTAI" (owner-approved, 2026-11-28) — DO NOT CHANGE
The contact section ("05 Kontaktai – Aptarkime jūsų projektą": heading, lead, details with hairlines, the architecture
drawing under the company details, the form panel) is **final**. Its design must not be changed. It is the aesthetic
benchmark for every other section.

**Every section aims for the same level:**
- one graphite + muted-bronze palette; subtle architectural / engineering graphics;
- thin, precise lines; graphics melting into the background (transparent, no boxes);
- realistic proportions and perspective; subtle warm light accents;
- symmetric layout, balanced empty space, clear typographic hierarchy;
- minimalism, solidity, individuality.

**Avoid:** separate floating mini-icons, toy-like 3D, over-bright gold, neon glow, granite/stone textures, surplus
decoration, repeating the same house motif in every section.

**Each section gets its own thematic graphic, all sharing one artistic style** (fine bronze linework on graphite,
architectural drawing, gentle light).

### Audit of the integrated graphics against the reference (2026-11-28)
| Section | Graphic | Matches the reference? | Proposal |
|---|---|---|---|
| HERO | photo + MONOLITH logo | n/a (approved) | — |
| 01 Paslaugos | 3 bronze drawings v2 (2026-11-29), sized like the 03 icons (≈ 40–45 px), same opacity and gaps | **Partly** — the line style and light match, but as three small separate items they read as floating icons; the house frame repeats the house motif | One wide **building section-cut** in the contact style: one continuous drawing whose left part is structure (frame/masonry), middle a wall being finished, right a finished interior — "three directions" in one building, ~700 × 140 px, right of the heading |
| 03 Darbai iš arti | 6 bronze mini-icons — **kept (owner 2026-11-29: "lieka kaip yra"; 01 must match them)** | **No** — exactly the "separate floating icons" to avoid | Remove them, or replace with one **close-up construction detail**: axonometric floor/wall build-up (tiles · adhesive · screed · insulation · slab; clinker corner), thin lines, no house |
| 04 Kaip dirbame | 4-stage construction sequence (SVG) | **Yes** — closest to the reference (thin lines, perspective, light) | Keep |
| 05 Kontaktai | modern house drawing | Reference | Do not change |
| Service pages | the matching small drawing above the eyebrow | **Partly** — same floating-icon concern | Later: one wide drawing per service (structure / renovation / finishing scenes), each different |
| Footer | none | ✓ | — |

Art briefs for the replacement drawings: docs/ART-BRIEFS.md (owner generates, developer integrates).
