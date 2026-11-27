# STONAVA — Architectural process assets v1.7

## Scope
Replace the simplified architectural drawings in the existing **Kaip dirbame** section only. Preserve the current site, approved MONOLITH logo and intro, graphite background, content, translations, section dimensions, existing process icons and arrows. No redesign, no granite, no new generic drawings.

## Assets
`assets/construction-sequence.svg` is the primary production asset: transparent, 1306×250 viewBox, no headings, branding or UI baked in. Four separate SVGs share one axonometric model (same 10×6.4 m conceptual footprint and gabled roof). High-density transparent PNG equivalents are included for fallback, not required for normal use. Dimensions in the architectural art are illustrative, not construction documentation.

1. Floor plan — walls, partition layout, stairs, doors, reference dimensions.
2. Foundations — slab, beams, reinforcement mesh and rebar cages.
3. Structural frame — two-level frame, joists, bracing and roof trusses.
4. Completed house — façade, glazing, cladding, roof and subtle warm lighting.

## Integration
- Open `START-HERE.html` locally and inspect `preview/desktop.png` and `preview/mobile.png`.
- Copy the sequence SVG to `public/stonava/process/` (or use existing project asset conventions). Use the provided SVG as-is; do not redraw it or trace the reference.
- `integration/ProcessArt.tsx` and `integration/process-art.css` show a minimal React/Vite integration. Adapt the selectors and the asset base path to existing markup; no need to replace the entire section.
- The full strip should occupy approximately 60–65% of the heading row, to its right, without overlap. Keep the existing section height and text sizes. Start with opacity .76; compare actual desktop rendering at 100% zoom, adjust between .55 and .85 if needed. No rectangle/background in the graphic, no heavy glow, no stone print.
- Mobile: move below heading if it fits without excessive height, or hide the decorative image when necessary. It is not content; use empty alt and aria-hidden. Avoid horizontal overflow. Preserve heading and process icons.
- Do not animate unless already approved separately. If a reveal exists, keep it restrained and honor reduced-motion.
- Keep source illustrations, references and preview files outside production `public/`. Only deploy the asset(s) actually used. Do not copy the full demo as the live page.

## QA
Compare with `references/current-implementation.png` and `references/approved-concept.png`. Check desktop 1768, 1440, 1280 and mobile 390; check visual density, no clipping, opacity, contrast, language switching, existing intro. Record a screenshot and essential build/test results. Update the existing development branch. This package is not itself a production deployment; follow owner instructions for WWW and do not touch DNS or email.

## Limitation
This is original programmatically drawn vector art, not a photorealistic architectural render or BIM model. The same geometry is reused across stages, but the illustrations are conceptual rather than structural engineering documents. Existing process copy in the preview is for layout demonstration, not a substitute for the live translations.
