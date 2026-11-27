# Owner backlog — information and decisions needed before publication

Status v1.0.1 (2026-11-27). Items are ordered by importance.

## Blocking publication
1. **Company identity** — see COMPANY-INFORMATION.md. The only public "UAB STONAVA" (code 122040728)
   is listed as a car-parking business. Confirm the operating entity, company code, VAT code.
2. **Public contacts** — phone and e-mail. Set in `src/config/site.ts` (`company.phone`, `company.email`).
3. **Inquiry form delivery** — no backend exists. The form validates and then honestly says
   "not connected". Options: Hostinger PHP mail script, Formspree/Web3Forms, or e-mail link only.
   Set `VITE_FORM_ENDPOINT`. Needs a decision about who receives messages and where they are stored.
4. **Privacy notice** — required once the form sends personal data (controller, purpose, retention,
   rights). The site uses no cookies, analytics or tracking; keep it that way unless approved.
5. **Production domain** — set `VITE_SITE_URL` (canonical, hreflang, sitemap, OG) and
   `VITE_ALLOW_INDEXING=true` only for the approved release.

## Content to confirm
6. **Service scope** — confirm every listed item, or tell us what to remove/add:
   - Statyba: individualių namų statyba; mūro ir stogo konstrukcijos; rekonstrukcija ir priestatai
   - Remontas: butų ir namų remontas; vonios ir virtuvės atnaujinimas; dalinis ir kapitalinis remontas
   - Apdaila: sienos ir lubos; grindys ir plytelės; fasadai ir klinkeris
   - "Su kuo dirbame": butai, individualūs namai, **komercinės patalpos** (confirm commercial work)
   - Gallery captions: plytelės, vonia, klinkeris, virtuvė, stogo dengimas, fasado šiltinimas
7. **Working method claims** in About / Process ("aiškiai sutariame kainą ir terminus", "objekto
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
