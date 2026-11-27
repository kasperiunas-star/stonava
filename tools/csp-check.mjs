// Verifies the CSP generated in dist/.htaccess against the built site (served by `vite preview`).
//   node tools/csp-check.mjs [baseUrl]
import fs from 'node:fs';
import { chromium } from '@playwright/test';

const base = process.argv[2] || 'http://localhost:4173';
const csp = fs.readFileSync('dist/.htaccess', 'utf8').match(/Content-Security-Policy "([^"]+)"/)[1].replace('; upgrade-insecure-requests', '');
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.route('**/*', async (route) => {
  const res = await route.fetch();
  await route.fulfill({ response: res, headers: { ...res.headers(), 'content-security-policy': csp } });
});
const violations = [];
const p = await ctx.newPage();
p.on('console', (m) => /Content Security Policy|Refused to/i.test(m.text()) && violations.push(m.text()));
for (const path of ['/', '/en/', '/ru/', '/privatumas/', '/en/privacy/', '/ru/privacy/', '/nera']) {
  await p.goto(base + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(path === '/' ? 600 : 100);
  if (path === '/') {
    const s = await p.evaluate(() => ({ active: document.querySelector('.hero')?.classList.contains('monolith-active'), gateRan: typeof sessionStorage !== 'undefined' }));
    console.log('intro running under CSP:', s.active);
    await p.waitForTimeout(4600);
    console.log('settled:', await p.evaluate(() => !document.querySelector('.hero').classList.contains('monolith-active')));
  }
}
console.log(violations.length ? 'CSP VIOLATIONS:\n' + [...new Set(violations)].join('\n') : 'no CSP violations');
await b.close();
