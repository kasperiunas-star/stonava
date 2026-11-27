# Hostinger hosting — stonava.lt

Set up 2026-11-27 (owner-authorised production deployment v1.0.1). No credentials in this file or in Git.

| Item | Value (verified in hPanel / over SSH) |
|---|---|
| Account | owner's Hostinger account `u589880835`, plan **Unlimited** (until 2030-11-15) — shared with automobiliunuoma24.lt, nothing purchased |
| Website | `stonava.lt`, type **PHP/HTML, empty project** (no WordPress, no builder, **no database**, no Node.js) |
| Server IP | **92.112.182.80** (shown by hPanel "Prijungti per DNS įrašus" for stonava.lt; it happens to be the same server as AN24) |
| Document root | `/home/u589880835/domains/stonava.lt/public_html/` |
| Private dir | `/home/u589880835/domains/stonava.lt/private/` (0700) — release backups only, never served |
| SSH | `ssh -i ~/.ssh/stonava_hostinger -p 65002 u589880835@92.112.182.80` — key **`stonava-deploy`** (hPanel → SSH prieiga). Private key only on the owner's PC. The AN24 key is not used. |
| Runtime | static files only (prerendered HTML, JS, CSS, images); LiteSpeed + `.htaccess` |
| SSL | Let's Encrypt (Hostinger, auto-renew), `stonava.lt` + `www.stonava.lt`, issued 2026-11-27, valid to 2027-02-25 |

## Isolation from AutomobiliuNuoma24
- Own website entry and own `domains/stonava.lt/` tree; no shared files, config or libraries.
- Nothing in `domains/automobiliunuoma24.lt/` was read for deployment or changed.
- Plan limitation (same as AN24 doc): all websites of the account run as the same Linux user; the SSH key and
  main FTP account are account-wide. Keep only owner-controlled code on this account.

## Layout
```
domains/stonava.lt/
  DO_NOT_UPLOAD_HERE                Hostinger marker
  public_html/                      = contents of dist/ (index.html, en/, ru/, 404.html, assets/, images/,
                                      stonava/, brand/, og/, robots.txt, sitemap.xml, .htaccess, version.json)
  private/backups/releases/         public_html-<UTC stamp>.tgz before every deploy (newest 5 kept)
```
First backup `public_html-20261127-152338.tgz` contains Hostinger's original `default.php` placeholder.

`version.json` in the web root tells which build is live (`version`, `commit`, `built`, `canonicalRedirect`).
