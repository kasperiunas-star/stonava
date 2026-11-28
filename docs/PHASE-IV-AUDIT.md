# Phase IV — Visual identity & design system (2026-11-28, v1.2.0)

Baseline: WWW v1.1.14 · screenshots `docs/review/v1.2.0-phase4/before/` (WWW) and `after/` (develop), landing LT/EN/RU +
service page + privacy, desktop 1440 / tablet 820 / mobile 390.

## Overall impression (independent)
Solid, calm, consistent graphite + bronze; the HERO, the process drawings, the bronze icon strips and the new footer
read as one brand. The site no longer looks like a template. Weak points are now small and systemic rather than
structural: link styles, one missing section rhythm, repeated literal colours in CSS, and the generated photography.

## Findings by priority
| # | Area | Finding | Decision |
|---|---|---|---|
| 1 | Hierarchy | Service cards: secondary "Plačiau" (white, 600, underlined) competed with the bronze primary "Aptarti projektą" | **Fixed** — quieter secondary link (text colour, 500, thin bronze underline) |
| 2 | Section transitions | About → Work ran together as one long dark block (Work had no top spacing, no hairline) | **Fixed** — Work gets its own top spacing + the same hairline used above Services/Process/Contact |
| 3 | Links | Two underline languages (grey 40 % currentColor vs bronze) | **Fixed** — one rule: thin bronze underline (`--link-line`), brighter on hover, animated colour |
| 4 | Design system | 17 literal bronze `rgba()` values, two near-identical greys (#8f8c87/#8d8a85), footer colour literal, 4 radii (2/4/6/7 px), 2 `!important` | **Fixed** — tokens `--tint-bronze(-strong)`, `--focus-ring`, `--c-subtle`, `--c-footer`, `--link-line`; buttons share the 6 px card radius; no `!important` left |
| 5 | Service pages | Only a photo; no link to the visual language of the home page | **Added** — each page shows its own bronze direction drawing (statyba/remontas/apdaila) above the eyebrow; the duplicate small eyebrow icon removed |
| 6 | Icons | Audited all 28 line icons: one 24 px grid, 1.55 stroke, round caps/joins, `metal` variant only for the larger service icons; social glyphs share the same circle | **No change** — already a coherent system; redrawing would be change for its own sake |
| 7 | Navigation / language switch | Animated bronze underline for hover/active; active language underlined | **No change** — consistent |
| 8 | Footer | Rebuilt in v1.1.14 (3 levels, in-place services menu, centred social row) | **No change** |
| 9 | Photography | Generated photos remain the biggest limit to individuality and trust | **Open** — needs real project photos from the owner |
| 10 | Positioning | Copy still mentions small jobs next to larger projects | **Open** — wording waits for the owner (no business facts changed) |

## Removed
- Duplicate eyebrow icon on service pages (the drawing carries the meaning).
- Literal colours / `!important` overrides listed above.

## Graphics
- Re-used the approved bronze direction drawings on the service pages (each page its own, not repeated).
- No stone/granite textures, no new decorative layers (decoration target 15 %).

## Remaining / next phase
1. Real project photos (with permission) → replace generated images, add a "Atlikti darbai" page.
2. Owner wording for larger-project positioning (services, about text, meta descriptions).
3. Optional: an icon set for the process steps drawn in the same architectural line as the process drawings (now
   standard line icons in circles — acceptable, not distinctive).
4. Social profile URLs (icons become active).
