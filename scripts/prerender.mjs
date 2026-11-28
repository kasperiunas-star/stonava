// Static prerender: writes dist/index.html (LT), dist/en/index.html, dist/ru/index.html,
// dist/404.html, sitemap.xml, robots.txt and .htaccess. Runs after the client + SSR builds.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import crypto from 'node:crypto';

const DIST = path.resolve('dist');
const SSR = path.resolve('dist-ssr/entry-server.js');
const { render, render404, renderPrivacy, renderService, LANGS, langPath, privacyPath, site, SERVICE_IDS, servicePath } = await import(pathToFileURL(SSR).href);

const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');

// Separate intro boot chunk (vite.config.ts input "boot"): injected only into the landing pages, before the React
// bundle, so the MONOLITH intro starts without waiting for React. Its imports are modulepreloaded.
const manifest = JSON.parse(await fs.readFile(path.join(DIST, '.vite', 'manifest.json'), 'utf8'));
const bootEntry = manifest['src/hero/boot.ts'];
if (!bootEntry) throw new Error('boot entry missing from the Vite manifest');
const bootTags = [
  ...(bootEntry.imports || []).map((k) => `<link rel="modulepreload" crossorigin href="/${manifest[k].file}">`),
  `<script type="module" crossorigin src="/${bootEntry.file}"></script>`,
].join('\n    ');
const mainScript = `<script type="module" crossorigin src="/${manifest['index.html'].file}"></script>`;
const withBoot = (html) => {
  if (!html.includes(mainScript)) throw new Error('main script tag not found for the boot injection');
  const tags = bootTags.split('\n    ').filter((t) => !html.includes(t)).join('\n    '); // Vite may already preload shared chunks
  return html.replace(mainScript, `${tags}\n    ${mainScript}`);
};

function page(lang, { html, head }, attrs = '') {
  return template
    .replace('<html lang="lt">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html)
    .replace('<body>', `<body${attrs}>`);
}

for (const lang of LANGS) {
  const out = path.join(DIST, langPath(lang), 'index.html');
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, withBoot(page(lang, render(lang))));
  console.log('prerendered', path.relative(DIST, out));
}

// privacy pages (no HERO → no intro gate)
for (const lang of LANGS) {
  const out = path.join(DIST, privacyPath(lang), 'index.html');
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, page(lang, renderPrivacy(lang), ' data-page="privacy"').replace(/<script>\s*\/\* MONOLITH intro gate[\s\S]*?<\/script>/, ''));
  console.log('prerendered', path.relative(DIST, out));
}

// service pages (SEO, v1.1.7): /paslaugos/<id>/, /en/services/<id>/, /ru/uslugi/<id>/ — no HERO → no intro gate
for (const id of SERVICE_IDS) {
  for (const lang of LANGS) {
    const out = path.join(DIST, servicePath(id, lang), 'index.html');
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, page(lang, renderService(lang, id), ' data-page="service"').replace(/<script>\s*\/\* MONOLITH intro gate[\s\S]*?<\/script>/, ''));
    console.log('prerendered', path.relative(DIST, out));
  }
}

// 404 (Lithuanian by default; client switches language for /en/… and /ru/… paths)
const nf = page('lt', render404('lt'), ' data-page="404"').replace(/<script>\s*\/\* MONOLITH intro gate[\s\S]*?<\/script>/, '');
await fs.writeFile(path.join(DIST, '404.html'), nf);
console.log('prerendered 404.html');

// sitemap with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${langPath(l)}"/>`).join('\n');
const urls = LANGS.map(
  (l) => `  <url>\n    <loc>${site.url}${langPath(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${site.url}/"/>\n  </url>`,
).join('\n');
const privAlt = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${privacyPath(l)}"/>`).join('\n');
const privUrls = LANGS.map((l) => `  <url>\n    <loc>${site.url}${privacyPath(l)}</loc>\n    <lastmod>${today}</lastmod>\n${privAlt}\n  </url>`).join('\n');
const svcUrls = SERVICE_IDS.flatMap((id) => {
  const alt = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${servicePath(id, l)}"/>`).join('\n');
  return LANGS.map((l) => `  <url>\n    <loc>${site.url}${servicePath(id, l)}</loc>\n    <lastmod>${today}</lastmod>\n${alt}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${site.url}${servicePath(id, 'lt')}"/>\n  </url>`);
}).join('\n');
await fs.writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n${svcUrls}\n${privUrls}\n</urlset>\n`,
);

// robots: closed until the owner-approved production build (VITE_ALLOW_INDEXING=true)
await fs.writeFile(
  path.join(DIST, 'robots.txt'),
  site.allowIndexing ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` : `# Preview build — indexing disabled (VITE_ALLOW_INDEXING != true)\nUser-agent: *\nDisallow: /\n`,
);

// Apache / Hostinger. Canonical https://www redirect only when VITE_FORCE_CANONICAL=true
// (enable after the SSL certificate covers both stonava.lt and www.stonava.lt).
const host = new URL(site.url).host;
const canonical = process.env.VITE_FORCE_CANONICAL === 'true'
  ? `
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on [OR]
  RewriteCond %{HTTP_HOST} !^${host.replace(/\./g, '\\.')}$ [NC]
  RewriteRule ^ https://${host}%{REQUEST_URI} [L,R=301]
</IfModule>
`
  : '';
// Content-Security-Policy: everything is self-hosted; the only inline script is the MONOLITH intro gate in
// index.html, allowed by its SHA-256 hash (recomputed on every build). JSON-LD is a data block, not executed.
const gate = template.match(/<script>([\s\S]*?)<\/script>/);
if (!gate) throw new Error('intro gate script not found in index.html');
const gateHash = crypto.createHash('sha256').update(gate[1]).digest('base64');
const formOrigin = /^https?:/.test(site.formEndpoint) ? new URL(site.formEndpoint).origin : ''; // relative = same origin
const csp = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${gateHash}'`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${formOrigin ? ' ' + formOrigin : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'upgrade-insecure-requests',
].join('; ');

await fs.writeFile(
  path.join(DIST, '.htaccess'),
  `# Generated by scripts/prerender.mjs
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
${canonical}
<IfModule mod_mime.c>
  AddType image/webp .webp
  AddType font/woff2 .woff2
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/plain application/xml
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(webp|png|jpg|svg|ico)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  # HSTS without includeSubDomains: mail/webmail host names still point to IV (docs/EMAIL-MIGRATION.md)
  Header always set Strict-Transport-Security "max-age=31536000"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"
  Header always set Cross-Origin-Opener-Policy "same-origin"
  Header always set Content-Security-Policy "${csp}"
</IfModule>
`,
);

await fs.rm(path.resolve('dist-ssr'), { recursive: true, force: true });
await fs.rm(path.join(DIST, '.vite'), { recursive: true, force: true }); // build manifest is not a public file
console.log('sitemap.xml, robots.txt, .htaccess written; indexing', site.allowIndexing ? 'ENABLED' : 'disabled');
