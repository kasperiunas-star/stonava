# Deployment (Hostinger) — NOT authorised yet

No deployment has been performed. Publish only after owner approval and the items in OWNER-BACKLOG.md.

1. `.env.production.local` (not committed):
   ```
   VITE_SITE_URL=https://<confirmed-domain>
   VITE_ALLOW_INDEXING=true
   VITE_FORM_ENDPOINT=<confirmed endpoint or empty>
   ```
2. `npm ci && npm run build`
3. Upload the **contents** of `dist/` to `public_html/` (includes `.htaccess`: 404 page, caching,
   security headers, no directory listing).
4. Check: `/`, `/en/`, `/ru/`, `/robots.txt`, `/sitemap.xml`, a missing URL → 404 page, HTTPS redirect
   (enable in Hostinger panel), OG preview.

Production output contains no archives, source PNGs or docs — only `dist/`.
Preview builds (default env) are `noindex` and `robots.txt` disallows everything.
