# DNS — stonava.lt

Registrar and authoritative DNS: **Interneto Vizija** (nameservers `ns1`–`ns4.serveriai.lt`, unchanged).
DNSSEC: **enabled** at IV (DS 11419, algorithm 8). Live zone snapshots: `backups/dns/` (Git-ignored).

## Before (IV automatic zone "nukreipimas" → server Anona), read 2026-11-27 15:1x UTC, serial 2026111400
| Name | Type | Value |
|---|---|---|
| `@` | A | 79.98.24.85 (IV parking page) |
| `*` | A | 79.98.24.85 (covers www, mail, webmail, smtp, imap, pop, ftp, autodiscover, autoconfig …) |
| `@` | MX | 10 anona.serveriai.lt. / 20 mx-backup.serveriai.lt. |
| `@` | TXT | "v=spf1 a mx ptr redirect=spf.serveriai.lt" |
| `_domainkey` | TXT | "o=~;" |
| `x._domainkey` | TXT | IV DKIM public key (v=DKIM1; k=rsa; p=MIGfMA0…) |
No AAAA, CAA, DMARC, SRV.

## After (IV manual zone, saved 2026-11-27 ~15:40 UTC)
| Name | TTL | Type | Value |
|---|---|---|---|
| `@` | 15 min | A | **92.112.182.80** (Hostinger) |
| `www` | 15 min | A | **92.112.182.80** (Hostinger) — new explicit record |
| `*` | default | A | 79.98.24.85 (IV — mail client host names) |
| `@` | default | MX | 10 anona.serveriai.lt. |
| `@` | default | MX | 20 mx-backup.serveriai.lt. |
| `@` | default | TXT | "v=spf1 a mx ptr redirect=spf.serveriai.lt" |
| `_domainkey` | default | TXT | "o=~;" |
| `x._domainkey` | default | TXT | unchanged IV DKIM key |

### Change 2026-11-28 ~05:45 UTC (owner request) — Google Search Console domain verification
Added one row in the IV manual zone; all other rows unchanged (snapshot `backups/dns/stonava.lt-zone-before-20261128-053843.txt`):
| Name | TTL | Type | Value |
|---|---|---|---|
| `@` | default | TXT | "google-site-verification=EkwcskzmZRz2V128fS0yGlzqdbkFbxOa4jdJWNIWzXM" |
Keep this record — removing it un-verifies the Search Console property. It is separate from the SPF TXT record.

Hostinger suggested `www CNAME stonava.lt`; an A record with the same IP was used (same result, matches the AN24
pattern). Canonical address: `https://www.stonava.lt`; the bare domain is redirected by `.htaccess` once SSL is valid.

Manual-zone consequence: IV no longer updates these records automatically (e.g. a new DKIM key or mail server).

## Propagation / verification log
Serial 2026112701 on ns1/ns2 at 15:40 UTC (DNSSEC validates, AD=true); Let's Encrypt certificate for both names
at 15:46 UTC (valid to 2027-02-25). ns3/ns4 (Cloudflare secondaries) lagged; the owner re-saved the zone unchanged at ~16:14 UTC. At 16:58 UTC all four
nameservers answer 92.112.182.80 for @ (ns3/ns4 still report the old SOA serial — cosmetic). Timeline: pakeitimai/2026-11-27-v1.0.1-production.md.

## Rollback
- Fast: klientams.iv.lt → Paslaugos → stonava.lt → **Nukreipti** → server **Anona** (restores IV's automatic zone =
  the "Before" table), or
- edit the manual zone: `@` A back to 79.98.24.85 and delete the `www` row (empty value).
TTL of the changed records is 15 min.

### Change 2026-11-28 ~07:55 UTC — e-mail to Hostinger (owner-approved)
MX → 5 mx1.hostinger.com. / 10 mx2.hostinger.com.; SPF → "v=spf1 include:_spf.mail.hostinger.com include:spf.serveriai.lt ~all"; added hostingermail-{a,b,c}._domainkey CNAME → hostingermail-{a,b,c}.dkim.mail.hostinger.com. Snapshot backups/dns/stonava.lt-zone-before-mx-20261128-074240.txt (+ .iv-editor.txt for rollback). Website records untouched. Details: EMAIL-MIGRATION.md.

### Change 2026-11-28 ~09:25 UTC — DMARC (owner-approved)
Added `_dmarc TXT "v=DMARC1; p=none; rua=mailto:info@stonava.lt"` (monitoring only). Nothing else changed.
Snapshot `backups/dns/stonava.lt-zone-before-dmarc-20261128-092130.txt`. Details: EMAIL-MIGRATION.md → DMARC.

### Change 2026-11-28 ~09:35 UTC — mail clean-up
SPF Hostinger-only; old IV DKIM rows removed; autodiscover/autoconfig CNAME → Hostinger. Snapshot backups/dns/stonava.lt-zone-before-cleanup-20261128-092853.txt.
