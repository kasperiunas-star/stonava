# E-mail authentication plan (SPF · DKIM · DMARC) — NEEDS OWNER APPROVAL

Audit 2026-11-27. **Nothing has been changed.** Records are applied only together with an approved zone edit
(IV manual zone — re-enter the full zone exactly, IV pre-fills wrong MX/SPF values, see docs/EMAIL-MIGRATION.md).

## Current state (verified in DNS)
| Record | Value | Assessment |
|---|---|---|
| MX | 10 anona.serveriai.lt / 20 mx-backup.serveriai.lt | IV mail — works (SMTP banners checked, RCPT info@ → 250) |
| SPF `@` | `v=spf1 a mx ptr redirect=spf.serveriai.lt` | `ptr` is deprecated (RFC 7208, slow, ignored by many receivers); `a` now authorises the Hostinger web server 92.112.182.80, which does not send stonava.lt mail |
| DKIM | `x._domainkey` RSA **1024-bit** (IV) | valid, but 1024-bit is the minimum; use 2048-bit after migration |
| DMARC | **none** | receivers cannot apply a policy; no reports |

## Legitimate senders
1. IV mail server (mailboxes, webmail) — covered by `mx` and `redirect=spf.serveriai.lt` (includes 79.98.24.0/21 etc.).
2. Website enquiry form — sends by authenticated SMTP **through the same IV mailbox** (`anona.serveriai.lt:465`), so it
   is covered by the IV entries; the web server itself sends nothing (port 25 is blocked on Hostinger).
3. No newsletters, CRM or other third-party senders known. **Owner: confirm** (e.g. accounting software, invoices).

## Proposed now (IV mail stays) — one zone save, everything else unchanged
| Name | Type | Value |
|---|---|---|
| `@` | TXT | `"v=spf1 mx redirect=spf.serveriai.lt"` (removes `a` and `ptr`) |
| `_dmarc` | TXT | `"v=DMARC1; p=none; rua=mailto:info@stonava.lt; fo=1"` (monitoring only, no delivery impact) |

Risk: if an unknown service sends as @stonava.lt from an IP only matched by `a`/`ptr`, SPF would fail — with
`p=none` that only shows up in DMARC reports, mail is still delivered. Review the reports for 2–4 weeks.

## After the e-mail migration to Hostinger (replaces the above)
| Name | Type | Value |
|---|---|---|
| `@` | MX | `5 mx1.hostinger.com.` / `10 mx2.hostinger.com.` |
| `@` | TXT | `"v=spf1 include:_spf.mail.hostinger.com ~all"` |
| `hostingermail-a/-b/-c._domainkey` | CNAME | values shown in hPanel (2048-bit) |
| `_dmarc` | TXT | `"v=DMARC1; p=none; rua=mailto:info@stonava.lt; fo=1"` → after 2–4 clean weeks `p=quarantine` |
| `x._domainkey`, `_domainkey` | TXT | remove once IV no longer sends |
Website form: `bash deploy/inquiry/setup-mail.sh hostinger` (switches SMTP to smtp.hostinger.com).

## Status 2026-11-28
MX/SPF/DKIM switched to Hostinger for info@stonava.lt — details, values and rollback in docs/EMAIL-MIGRATION.md (Migration log). DMARC published 2026-11-28 with p=none (monitoring), reports to info@stonava.lt.
