# Owner backlog — information and decisions needed before publication

Status v1.0.1 (2026-11-27). Items are ordered by importance.

## Done at launch (2026-11-27)
- Company identity confirmed (UAB STONAVA, 122040728) and contacts published: +370 640 15551, info@stonava.lt.
- Production domain https://www.stonava.lt, indexing on, privacy note without cookies/tracking.

## Open
1. **E-mail migration** IV → Hostinger (weekend) — IV plan ends **2026-12-17** (docs/EMAIL-MIGRATION.md).
2. **Form delivery** — currently opens the visitor's e-mail app (mailto). A server endpoint (Hostinger PHP mail
   or a form service) can be added after the e-mail migration; then update the privacy note.
3. **Full privacy policy** (controller, purpose, retention, rights) if the form starts storing/sending data.
4. Directory listings describe a parking business — consider updating them (COMPANY-INFORMATION.md).
5. IV account shows one unpaid invoice — check.
6. Google Search Console: verify the domain (TXT at IV) and submit the sitemap.

## Refinement phase (2026-11-27) — decisions needed (details: docs/AUDIT.md)
- **Deploy v1.0.8** (security headers, smaller images, Call button, numbering, tablet cards, JSON-LD) — say "PILNAI" or "diek".
- **Form backend** (ST-13.2): server-side sending from www.stonava.lt instead of mailto — yes/no; who receives.
- **Privacy page** (ST-19.1): approve publishing a full privacy notice.
- **DMARC + SPF cleanup** (ST-18.2): during the e-mail migration.
- **Firefox/WebKit testing** (ST-22.1): allow downloading Playwright browsers (~200 MB).
- **Trust content** (ST-12.1): real project photos, territory, guarantees/contract principles, reviews (only real ones).
- **Service pages / FAQ** (ST-15.2, ST-11.1): only if you can provide real content per service.
- **Typography** (ST-04.1): keep compact H1 (46 px) or go larger (56–72 px).

## Content to confirm
7. **Service scope** — confirm every listed item, or tell us what to remove/add:
   - Statyba: individualių namų statyba; mūro ir stogo konstrukcijos; rekonstrukcija ir priestatai
   - Remontas: butų ir namų remontas; vonios ir virtuvės atnaujinimas; dalinis ir kapitalinis remontas
   - Apdaila: sienos ir lubos; grindys ir plytelės; fasadai ir klinkeris
   - "Su kuo dirbame": butai, individualūs namai, **komercinės patalpos** (confirm commercial work)
   - Gallery captions: plytelės, vonia, klinkeris, virtuvė, stogo dengimas, fasado šiltinimas
8. **Working method claims** in About / Process ("aiškiai sutariame kainą ir terminus", "objekto
   apžiūra", "informuojame apie eigą", "kartu peržiūrime ir perduodame") — confirm they match practice.
8. **Working territory** (e.g. Vilnius / Kaunas / all Lithuania) — not stated anywhere yet.

## Photography
9. All photographs are AI illustrations (v1.5) and are labelled as such. Replace with **real STONAVA
   project photos** when available (`src/config/media.ts`, set `illustrative: false`).
10. **Before/after**: a real same-viewpoint pair (same room, same camera position, before and after) is
    needed. v1.5 #13/#19 must not be paired. A comparison component can be added once real pairs exist.
11. HERO photograph: v1.5 #02 (compact single-storey home) selected; #01 comparison in
    `docs/review/v1.0.1/20–23-*`. Owner may choose #01 instead (one-line change).

## Brand
12. Logo/animation are the approved v1.4 registered rasters. Favicon / 512 px icons are upscaled from the
    184 px symbol; a vector or high-resolution master of the S symbol would give sharper icons.
13. Social media: no profiles are shown. Provide URLs if they exist.
