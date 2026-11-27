# STONAVA website — working rules

Corporate landing page for UAB STONAVA (construction · renovation · finishing). React 19 + Vite + TS,
custom CSS, static prerender, LT/EN/RU, Hostinger target. Version **1.0.1 — MONOLITH Professional Landing**.

## Non-negotiable
- **Brand is approved (MONOLITH v1.4)**: never redraw the S, never render the STONAVA wordmark as text,
  never swap logo layers, geometry, textures, proportions or the bronze insert. Logo = files in
  `public/stonava/logo/` (sources in `design/brand-v1.4/logo/`).
- **Signature intro is approved**: `src/hero/monolithMotion.ts` is a 1:1 port of the v1.4 module. Do not
  change paths/timings/docking or replace with WebGL/video. See `docs/MONOLITH-ANIMATION.md`.
- **No invented facts**: no years, project counts, reviews, awards, guarantees, prices, territory,
  social profiles. Company data stays `null` in `src/config/site.ts` until the owner confirms
  (`docs/COMPANY-INFORMATION.md` — entity is currently ambiguous).
- Photos are AI illustrations — keep the "Iliustracija" labels; never build fake before/after pairs.
- Form must never simulate success without a real endpoint.
- No deployment, DNS, `main` changes, analytics/cookies or new dependencies without owner approval.
- Do not touch other repositories.

## Commands
- `npm run dev` (5173) · `npm run build` · `npm run preview` (4173) · `npm run lint` · `npm run typecheck`
- `npm run qa` (needs preview running) · `node tools/qa.mjs pages|intro|compare|checks <url>`
- `npm run assets:images|assets:brand|assets:icons` — regenerate derived assets
- WebStorm: run configurations "STONAVA: npm run dev/build/preview" in `.idea/runConfigurations/`.
- If CSS edits don't show in dev, `touch src/styles/index.css` (Vite caches @import chains).

## Docs
`docs/PROJECT-VISION.md`, `ARCHITECTURE.md`, `DESIGN-SYSTEM.md`, `MONOLITH-ANIMATION.md`,
`ASSET-INVENTORY.md`, `COMPANY-INFORMATION.md`, `DEPLOYMENT.md`, `OWNER-BACKLOG.md`; changelog in
`pakeitimai/`; review screenshots/recordings in `docs/review/`.
