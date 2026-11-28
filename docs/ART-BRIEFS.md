# Art briefs — section graphics in the "05 Kontaktai" style (2026-11-28)

Benchmark: `public/stonava/contact/contact-architecture.webp` (owner-approved, see DESIGN-SYSTEM.md → "Design
reference"). Every new graphic must look like it was drawn by the same hand.

## Shared style block (paste into every prompt)
> Architectural illustration on a near-black graphite background (#101214), fine thin bronze/champagne linework
> (#b08d57–#d3b184, muted, not bright gold), precise technical drawing with construction lines that fade out,
> realistic proportions and perspective, subtle warm interior light glowing softly from windows or lamps, no neon,
> no glow halos, no 3D toy look, no stone/granite/marble textures, no people, no text, no logos, no frame.
> Elegant, minimal, engineering precision. Wide composition, generous empty space at the edges, edges fade into
> the dark background so it can be cut out on a transparent background.

Delivery: PNG with transparent background (or on pure #101214 so it can be cut out) + the approximate size below.
No dark rectangle may remain around the drawing. Same light direction (warm light from inside, from the left).

## 1. "01 Paslaugos — Trys darbų kryptys" (replaces the three small drawings)
Size: ~1600 × 320 px (shown ≈ 700 × 140 px, right of the heading).
> One continuous cross-section of a single modern two-storey building seen slightly from the front, read from left to
> right as three zones without hard borders: LEFT — structure under construction (masonry blocks, reinforced
> concrete slab edge, timber roof rafters, scaffold lines); MIDDLE — the same wall being finished (plaster layer
> half applied, a paint roller on a pole leaning against it, tile spacers on the floor); RIGHT — the finished
> interior (calm living space, recessed ceiling lights, warm light, one plant). A thin ground line runs through all
> three zones. [shared style block]
Avoid: the exterior of a whole house (house motif already in HERO, Process and Contact).

## 2. "03 Darbai iš arti — Nuo plytelių iki stogo" (the six icons were removed)
Size: ~1400 × 300 px (shown ≈ 600 × 130 px, right of the heading).
> A close-up axonometric construction detail: a cut-away corner of a floor and wall showing the build-up layers —
> large-format floor tiles on adhesive, screed, thermal insulation, concrete slab; the wall corner shows clinker
> brick slips on the outside and a plastered inner face; a few tile spacers and a notched trowel lying on the floor
> edge. Very fine linework, dimension-like construction lines, subtle warm light grazing the tile surface.
> [shared style block]
Avoid: houses, roofs as a whole building, floating icons.

## 3. Service pages (later; replaces the small drawing above the eyebrow), ~1200 × 360 px each, all different
- **Statyba:** structural frame of a building corner — masonry walls rising, a concrete lintel, roof rafters,
  scaffolding lines; seen from below at an angle. [shared style block]
- **Remontas:** an interior room mid-renovation — opened wall with new studs/boards on one side, plastered and
  primed on the other, a ladder and a roller; light from a window. [shared style block]
- **Apdaila:** a finished interior detail — wall panelling, recessed ceiling with a light line, tiled floor meeting
  a wooden floor, a soft lamp light. [shared style block]

## Integration rules (for the developer)
WebP with alpha, `alt=""`, width/height set, lazy if below the fold, no frame/box/shadow, opacity 0.85–0.95, shown
≥ 1200 px where it sits beside a heading (hidden below, not fetched), CSS classes only (strict CSP), keep the
section height unchanged where possible. Compare with the contact drawing side by side before committing.
