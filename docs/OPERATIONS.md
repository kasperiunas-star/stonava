# Operations

## Environments (keep them distinct)
| Environment | Where | How to check |
|---|---|---|
| LOCAL | working copy, `npm run dev` (5173) / `npm run preview` (4173) | `git status` |
| Git development branch | `develop` (local; no remote configured as of 2026-11-27) | `git log -1` |
| Git main | not created / not modified | — |
| WWW production | Hostinger `domains/stonava.lt/public_html` | `https://www.stonava.lt/version.json` |

They are synchronised only when `version.json.commit` equals the deployed `develop` commit.

## Routine tasks
- **Change text/photos:** edit `src/i18n/*`, `src/config/*`; `npm run lint && npm run typecheck`; commit; `bash deploy/deploy.sh`.
- **Check production:** `node tools/qa.mjs checks https://www.stonava.lt` (light: ~10 page loads), plus
  `curl -I https://stonava.lt/` (301 → www once canonical redirect is on).
- **Contacts:** `src/config/site.ts` (`company.*`); never add unverified data.
- **Form backend:** set `VITE_FORM_ENDPOINT` when a delivery endpoint exists (owner decision; privacy text update).
- **Search Console:** add a Domain property via a TXT record in the IV manual zone (zone snapshot first).

## Monitoring / renewals
- Hostinger plan until 2030-11-15; SSL auto-renews (Let's Encrypt).
- IV domain stonava.lt until **2027-06-10** (renew at IV).
- IV hosting+mail plan "Svetainei" until **2026-12-17** — e-mail depends on it (docs/EMAIL-MIGRATION.md).
- IV account shows one unpaid invoice (seen 2026-11-27) — owner to check.

## Incidents
- Site down: check `version.json`, Hostinger status, DNS (`nslookup www.stonava.lt ns1.serveriai.lt`).
- Wrong release: rollback in docs/DEPLOYMENT.md. DNS problems: docs/DNS.md rollback.
