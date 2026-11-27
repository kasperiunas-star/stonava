// Process-section screenshots at the v1.7 QA widths.  node tools/process-shots.mjs <baseUrl> <prefix>
import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
const [base = 'http://localhost:5173', prefix = 'x'] = process.argv.slice(2);
await fs.mkdir('tools/shots/v17', { recursive: true });
const b = await chromium.launch();
for (const [w, h] of [[1768, 994], [1440, 900], [1280, 720], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  p.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await p.goto(`${base}/?intro=off`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelector('.process').scrollIntoView());
  await p.waitForTimeout(3000);
  await p.locator('.process').screenshot({ path: `tools/shots/v17/${prefix}-${w}.png` });
  const info = await p.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    art: (() => { const i = document.querySelector('.process-art'); if (!i) return null; const r = i.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), loaded: i.tagName === 'IMG' ? i.complete && i.naturalWidth > 0 : 'svg' }; })(),
    headH: Math.round(document.querySelector('.process__head-row')?.getBoundingClientRect().height || 0),
    sectionH: Math.round(document.querySelector('.process').getBoundingClientRect().height),
  }));
  console.log(w, JSON.stringify(info), errors.length ? 'ERR ' + errors.join(' | ') : 'clean');
  await p.close();
}
await b.close();
