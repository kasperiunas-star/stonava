# Deployment — www.stonava.lt (Hostinger, static)

Production: **https://www.stonava.lt** (canonical). Hosting: docs/HOSTINGER.md. DNS: docs/DNS.md.

## Deploy
Requirements: clean Git working tree, `~/.ssh/stonava_hostinger`, Git Bash.
```bash
bash deploy/deploy.sh                          # build + upload (canonical redirect off)
FORCE_CANONICAL=true bash deploy/deploy.sh     # after SSL covers stonava.lt AND www.stonava.lt
```
The script:
1. refuses to run with uncommitted changes; reads version (package.json) and commit;
2. builds with `VITE_SITE_URL=https://www.stonava.lt`, `VITE_ALLOW_INDEXING=true`, optional `VITE_FORCE_CANONICAL`;
3. aborts if `localhost`/`example.com` appears in `dist/`; writes `dist/version.json`;
4. archives the live `public_html` to `private/backups/releases/` (keeps 5);
5. uploads `dist/` to a temp dir, sets 755/644, swaps it in atomically.

Only `dist/` is uploaded — never archives, `design/`, docs, `node_modules`, `.git`, source PNGs or tests.

## Canonical redirect
`.htaccess` (from `scripts/prerender.mjs`) always has: 404 page, no directory listing, caching, `nosniff`,
`Referrer-Policy`, `X-Frame-Options`. With `VITE_FORCE_CANONICAL=true` it also 301-redirects every request that is
not `https://www.stonava.lt` (http, or the bare domain) to `https://www.stonava.lt` + path. Enable it only after the
certificate is valid for both names, otherwise visitors of the bare domain get a certificate error.

## Rollback (website)
```bash
ssh -i ~/.ssh/stonava_hostinger -p 65002 u589880835@92.112.182.80
cd domains/stonava.lt && ls private/backups/releases/
mv public_html public_html.bad && mkdir public_html && tar -xzf private/backups/releases/<file>.tgz -C . && rm -rf public_html.bad
```
(the archive contains the `public_html/` folder). Or check out an earlier commit and run `deploy.sh`.
DNS rollback: docs/DNS.md.

## Form
Server path (v1.0.9+): `public/api/inquiry.php` (web root) requires `private/inquiry/handler.php` (uploaded by deploy.sh).
SMTP credentials: `bash deploy/inquiry/setup-mail.sh iv|hostinger` (owner types the password; config.php 0600 on the
server; runs an SMTP login check). `php domains/stonava.lt/private/inquiry/handler.php test` sends one [TEST] e-mail.
deploy.sh switches the site to the endpoint only if config.php exists. Logs: `private/inquiry/logs/YYYY-MM.log`
(time, result, language, hash prefix — no personal data), kept 6 months.

Fallback (no SMTP config):
No server-side mail. Without `VITE_FORM_ENDPOINT` the form validates and opens the visitor's e-mail app with a
prepared message to `info@stonava.lt` (it never claims to have sent anything). Phone and e-mail are shown next to it.
