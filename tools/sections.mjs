// Element screenshots for visual before/after review.
//   node tools/sections.mjs <baseUrl> <outDir> [prefix]
// Captures services, process, footer and the full page at 1440 and 390 px (static HERO, all images loaded).
import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';

const [base = 'http://localhost:5173', out = 'tools/shots/sections', prefix = ''] = process.argv.slice(2);
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(`${base}/?intro=off`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager'));
    await Promise.all([...document.images].map((i) => i.decode().catch(() => null)));
  });
  await page.waitForTimeout(300);
  for (const [name, sel] of [['services', '.services'], ['process', '.process'], ['footer', '.site-footer']]) {
    await page.locator(sel).screenshot({ path: `${out}/${prefix}${name}-${w}.png` });
  }
  await page.screenshot({ path: `${out}/${prefix}full-${w}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log('saved to', out);
