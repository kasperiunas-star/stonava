# STONAVA website — working rules

Corporate landing page for UAB STONAVA (construction · renovation · finishing). React 19 + Vite + TS,
custom CSS, static prerender, LT/EN/RU, Hostinger target. Version: see `package.json` (live: `https://www.stonava.lt/version.json`), live at **https://www.stonava.lt** (Hostinger, static).

## Non-negotiable
- **Design benchmark (owner, 2026-11-28)**: section "05 KONTAKTAI" is final — never change it; all other sections follow its
  aesthetic (docs/DESIGN-SYSTEM.md → "Design reference"). Avoid floating mini-icons, toy 3D, bright gold, glow, stone
  textures, repeating the house motif.
- **Brand is approved (MONOLITH v1.4)**: never redraw the S, never render the STONAVA wordmark as text,
  never swap logo layers, geometry, textures, proportions or the bronze insert. Logo = files in
  `public/stonava/logo/` (sources in `design/brand-v1.4/logo/`).
- **Intro replay rule** (owner, 2026-11-28, updated v1.1.14): WWW — first visit, then only after ≥ 5 working days (Mon–Fri) without a visit; localhost/preview — always (automated tests keep the WWW rule) — decided by the gate
  script in `index.html` (localStorage last-visit time only). Do not move this logic into React.
- **Signature intro is approved**: `src/hero/monolithMotion.ts` — v1.4 timings; since v1.2.3 (owner, 2026-11-30)
  the pieces slide in horizontally and the lockup assembles at its final size and height, centred, then moves only
  along X (`translate3d(dx,0,0)` → 0). The visible logo top must not move (±1 px). Do not add vertical motion,
  scale, bounce or WebGL/video. See `docs/MONOLITH-ANIMATION.md`.
- **No invented facts**: no years, project counts, reviews, awards, guarantees, prices, territory,
  social profiles. Company data in `src/config/site.ts` = only verified values
  (`docs/COMPANY-INFORMATION.md`); registered address and director are not published.
- Photos are AI-generated (v1.5). Owner decision 2026-11-27: no "Iliustracija" labels on the site. Still never
  describe them as completed STONAVA projects and never build fake before/after pairs.
- Form must never simulate success without a real endpoint. Enquiries: `public/api/inquiry.php` → `deploy/inquiry/handler.php`
  (private dir on the server); SMTP config only via `deploy/inquiry/setup-mail.sh` (owner types the password).
- Deploy only with `bash deploy/deploy.sh` (docs/DEPLOYMENT.md). DNS changes only in the IV manual zone after a
  snapshot to `backups/dns/`; **never touch MX/SPF/DKIM/`*`** outside an approved e-mail migration (docs/EMAIL-MIGRATION.md).
- No `main` changes, nameserver changes, analytics/cookies or new dependencies without owner approval.
- Never modify AutomobiliuNuoma24 (same Hostinger account, `domains/automobiliunuoma24.lt`).
- Do not touch other repositories.

## Commands
- `npm run dev` (5173) · `npm run build` · `npm run preview` (4173) · `npm run lint` · `npm run typecheck`
- `npm run qa` (needs preview running) · `node tools/qa.mjs pages|intro|compare|checks <url>`
- `node tools/audit.mjs <url>` (10 widths × 3 languages) · `node tools/csp-check.mjs` (after build) · `node tools/unused.mjs`
- Performance: `node tools/serve-br.mjs` (dist with brotli, :4180) · `node tools/perf-scenarios.mjs <url> 3 slow4g|4g`
  (first/repeat/after-24h/reduced-motion LCP) — report Lighthouse simulated AND devtools-throttled (docs/DESIGN-REVIEW.md)
- Audit/task register: `docs/AUDIT.md` (ST-01…ST-22) · form E2E: `node tools/form-e2e.mjs <url> [chromium|firefox|webkit]`
  (build with `MSYS_NO_PATHCONV=1 VITE_FORM_ENDPOINT=/api/inquiry.php`) · `QA_BROWSER=firefox node tools/qa.mjs checks <url>`
- `npm run assets:images|assets:brand|assets:icons` — regenerate derived assets
- WebStorm: run configurations "STONAVA: npm run dev/build/preview" in `.idea/runConfigurations/`.
- If CSS edits don't show in dev, `touch src/styles/index.css` (Vite caches @import chains).

## Docs
`docs/PROJECT-VISION.md`, `ARCHITECTURE.md`, `DESIGN-SYSTEM.md`, `MONOLITH-ANIMATION.md`,
`ASSET-INVENTORY.md`, `COMPANY-INFORMATION.md`, `DEPLOYMENT.md`, `HOSTINGER.md`, `DNS.md`,
`EMAIL-MIGRATION.md`, `OPERATIONS.md`, `OWNER-BACKLOG.md`; changelog in
`pakeitimai/`; review screenshots/recordings in `docs/review/`.
