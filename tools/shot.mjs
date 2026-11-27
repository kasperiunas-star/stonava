// Dev helper: screenshot a URL at given viewport.  node tools/shot.mjs <url> <out.png> [w] [h] [fullPage] [waitMs]
import { chromium } from '@playwright/test';
const [url, out, w = '1440', h = '900', full = '0', wait = '600'] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
const logs = [];
p.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && logs.push(`${m.type()}: ${m.text()}`));
p.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForTimeout(+wait);
await p.screenshot({ path: out, fullPage: full === '1' });
console.log(logs.join('\n') || 'no console errors');
await b.close();
