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

Hostinger suggested `www CNAME stonava.lt`; an A record with the same IP was used (same result, matches the AN24
pattern). Canonical address: `https://www.stonava.lt`; the bare domain is redirected by `.htaccess` once SSL is valid.

Manual-zone consequence: IV no longer updates these records automatically (e.g. a new DKIM key or mail server).

## Propagation / verification log
See pakeitimai/2026-11-27-v1.0.1-production.md for the timeline (serial change, DNSSEC check, certificate).

## Rollback
- Fast: klientams.iv.lt → Paslaugos → stonava.lt → **Nukreipti** → server **Anona** (restores IV's automatic zone =
  the "Before" table), or
- edit the manual zone: `@` A back to 79.98.24.85 and delete the `www` row (empty value).
TTL of the changed records is 15 min.
