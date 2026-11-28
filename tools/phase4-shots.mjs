// Phase IV full-page screenshots: landing LT/EN/RU + one service page + privacy, desktop/tablet/mobile.
//   node tools/phase4-shots.mjs <base> <outDir>
import { chromium } from '@playwright/test';
const [base = 'http://localhost:4173', out = 'docs/review'] = process.argv.slice(2);
const pages = [['/', 'lt'], ['/en/', 'en'], ['/ru/', 'ru'], ['/paslaugos/remontas/', 'svc-lt'], ['/privatumas/', 'privacy-lt']];
const b = await chromium.launch();
for (const [path, name] of pages) {
  for (const [w, h, dev] of [[1440, 900, 'desktop'], [820, 1180, 'tablet'], [390, 844, 'mobile']]) {
    if (name !== 'lt' && dev === 'tablet') continue;
    const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 900, hasTouch: w < 900 });
    await p.goto(`${base}${path}?intro=off`, { waitUntil: 'networkidle' });
    await p.evaluate(async () => {
      document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager'));
      await Promise.all([...document.images].map((i) => i.decode().catch(() => 0)));
    });
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${out}/${name}-${dev}.png`, fullPage: true });
    await p.close();
  }
}
await b.close();
console.log('done');
