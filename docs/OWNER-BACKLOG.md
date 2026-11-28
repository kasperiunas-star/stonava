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

## Refinement phase II (2026-11-27) — decisions needed (details: docs/AUDIT.md)
- **Enable the enquiry form:** run `bash deploy/inquiry/setup-mail.sh iv` and type the info@stonava.lt password (hidden;
  stored only on the server, 0600). Then approve deploying v1.0.9 (form + privacy page). One [TEST] e-mail will be sent.
- **Privacy page review** (docs/PRIVACY-NOTES.md): registered address yes/no, concrete retention period for enquiry e-mails.
- **SPF/DMARC** (docs/EMAIL-DNS-PLAN.md): approve the 2 records now, or together with the e-mail migration.
- **Other senders** as @stonava.lt (accounting, invoices…)? Needed before tightening SPF/DMARC.
- **HERO title size** (docs/review/v1.0.9/hero-title-*): keep, or the recommended mild increase (one line, ~44 px at 1440).
- **Construction graphics:** two more drawings (roof, facade) of the same model for a 6-stage sequence (ST-10.1).
- **Service pages:** per-service content (docs/SEO-SERVICES.md).
- **Trust content:** real projects, area served, guarantees/contract principles, real reviews.

## Phase III (2026-11-28)
- **Light palette** (#F7F6F2 …): evaluated and not applied — see docs/AUDIT.md P3-07. Say if you want a light-section preview.
- **Enquiry form live since 2026-11-28 08:48 UTC (v1.1.2):** server endpoint, Hostinger SMTP as info@, every enquiry to
  info@ and rokas@ (verified: test + real form enquiry arrived in both inboxes). **Change the info@ password** (it was
  typed into the chat once) and re-run `bash deploy/inquiry/setup-mail.sh` afterwards.

## Phase III close-out decisions (2026-11-28)
- **Mobile action bar:** owner approved keeping the Call / Enquiry bar on mobile and tablet; it appears after
  the HERO and hides when contacts or footer are visible.
- **Slow-asset animation fallback:** owner approved keeping the 700 ms readiness limit. If animation assets
  are not ready, the static HERO is shown to protect page loading performance.
- **WWW deployment:** owner approved ("DIEK"); v1.1.1 live since 2026-11-28 05:26 (`65eef8f`).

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

- **Social links (v1.1.14):** the footer "Sekite mus" row is hidden until at least one real Facebook / Instagram / Google Maps / WhatsApp / YouTube URL is set in src/config/site.ts → social; it then appears automatically with only working icons.
