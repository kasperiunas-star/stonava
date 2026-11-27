# STONAVA MONOLITH — HERO fidelity package v1.4

**Scope:** targeted repair of the existing React/Vite landing page HERO and signature intro. Not a replacement of the full application. No deployment, no business facts, no changes to other sections.

## Review first

- Double-click `MONOLITH-PREVIEW.html` to open a self-contained prototype in a desktop browser. It includes a real HTML/CSS/JS animation with embedded assets. Scroll down to switch between the two background directions or replay.
- Alternatively, run `START-PREVIEW.cmd` (Node.js) and open `http://127.0.0.1:4174/`. Add `?scene=accessible&replay=1` for the more approachable architectural scene. The preview defaults to the original architectural direction for visual comparison.
- `public/stonava/animation/monolith-preview.mp4` is an actual browser-frame capture of the same animation, 1280×720, 24 fps, 4.5 s movement + 1 s hold. WebM also supplied. These are review clips, NOT a fullscreen video layer to insert into the site.
- `qa/frame-4.50.png` is the actual stable desktop render; `qa/desktop-accessible.png` and `qa/mobile-accessible.png` show the less luxurious direction.
- `references/approved-hero.png` is the owner-approved concept. `references/claude-before.png` is the owner-provided before screenshot. The reference storyboard is not part of the live page.

## Design and engineering decisions

The approved stone-and-bronze logo is extracted from the approved art instead of being reinterpreted with a new font or simplified S geometry. Four separate transparent front layers (upper, middle, lower, bronze), four projected depth layers, the exact wordmark and a separate bronze divider are aligned to the same 740×255 reference canvas. Their relative positions are never recalculated by visual guesswork. The final state is the same DOM composition that moved on screen, not an image replacement. The header uses a smaller lockup with the same symbol and letters. The CSS motion uses no WebGL, Three.js or third-party animation package; React is retained. The existing GSAP/Three.js dependencies need not be removed unless no longer referenced elsewhere.

The web animation is **camera-locked 2.5D**, not full photoreal volumetric 3D. This deliberately prioritizes fidelity of the final art and a seamless handoff. The source is native reference pixels: 740×255 overall; the S itself is about 180×221 pixels. Large intermediate frames are enlarged; no claim of native 4K. The dark stone backdrop is a non-repeating 510×425 decorative crop from earlier generated art, not a real material scan. The approachable mobile image is a crop of the accessible desktop photograph. The building pictures are AI illustrations, not real completed STONAVA projects.

Optional: `source/relief-models/` contains actual closed polygon relief volumes with registered reference-face textures, separated into front and shell materials. They are a camera-matched 3D approximation, not an accurate 360-degree reconstruction. Do not substitute them for the web animation by default. `source/blender-import-relief.py` is an optional unexecuted Blender import script; Blender is not installed in the creation environment, so no tested `.blend` file or Cycles animation is claimed. v1.3's inaccurate logo and GLB must not be used for this HERO.

## Integration

1. Read `CLAUDE-TASK.md`, `docs/ART-DIRECTION.md`, `docs/ANIMATION.md`, and `qa/VALIDATION.md`.
2. Copy `public/stonava/` assets needed by the site to the existing Vite `public/stonava/` path. Keep the review movies and non-runtime files outside the production asset tree unless the owner explicitly requests them. Preserve the existing assets/archives and Git history.
3. Inspect `integration/MonolithHero.tsx`, `monolith.css`, `monolith-motion.mjs`, and the type declaration. They are an integration starter, not a replacement of the existing router, language system, or footer. Use the existing site's navigation and i18n data. Map anchors to the existing real section IDs. Avoid duplicate site header.
4. Use `scene='accessible'` for the production candidate, preserving the owner's earlier requirement not to look exclusively expensive; use `scene='reference'` for visual A/B review. The final decision about which building is public remains with the owner. Preserve the approved logo and text placement for both.
5. Run the existing project build, inspect actual desktop/mobile render, compare visually with supplied screenshots and the approved reference, test skip/session/reduced motion and translation lengths. Do not publish without approval.

## File roles

- `public/stonava/logo/`: exact reference registered transparent layers, isolated symbol/wordmark, completed lockups and traced SVG flat variants. SVG versions are convenience traces, not a legally finalized trademark master. Header should use `stonava-header.webp`; Hero should use registered layers, not a generic SVG or font.
- `public/stonava/backgrounds/`: two desktop scenes, two mobile scenes, black stone background.
- `public/stonava/graphics/`: independent transparent bronze light.
- `public/stonava/animation/`: review captures only.
- `integration/`: scoped reusable frontend implementation.
- `source/`: mask coordinates, reconstruction code, optional relief GLBs and Blender import script.
- `references/`: visual sources; not runtime assets.
- `qa/`: actual Chromium screenshots, checks, and QA notes.

No dependency on paid fonts, remote image servers, or external CDNs. No font files included. Use the current project's licensed local fonts if available. Preserve source files outside production.
