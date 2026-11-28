// Local static server for dist/ with brotli and long-cache headers — closer to Hostinger than `vite preview`
// (which sends everything uncompressed), so local Lighthouse numbers are comparable with WWW.
//   node tools/serve-br.mjs [port=4180]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const port = Number(process.argv[2] || 4180);
const root = path.resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
const compressible = /\.(html|js|css|svg|json|xml|txt|webmanifest)$/;

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  let file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    if (fs.existsSync(path.join(file, 'index.html'))) file = path.join(file, 'index.html');
    else { res.writeHead(404, { 'Content-Type': types['.html'] }); return res.end(fs.readFileSync(path.join(root, '404.html'))); }
  }
  const ext = path.extname(file);
  const headers = { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': /\/assets\//.test(p) ? 'public, max-age=31536000, immutable' : ext === '.html' ? 'no-cache' : 'public, max-age=2592000' };
  let body = fs.readFileSync(file);
  if (compressible.test(ext) && /\bbr\b/.test(req.headers['accept-encoding'] || '')) {
    body = zlib.brotliCompressSync(body, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } });
    headers['Content-Encoding'] = 'br';
  }
  res.writeHead(200, headers);
  res.end(body);
}).listen(port, () => console.log(`serving dist/ with brotli on http://localhost:${port}`));
