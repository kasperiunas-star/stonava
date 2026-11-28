// "01 Paslaugos" header screenshots at 390/768/1024/1440/1920 for LT/EN/RU.  node tools/work-shots.mjs <base> <outDir> <prefix>
import { chromium } from '@playwright/test';
const [base = 'http://localhost:4173', out = 'docs/review', prefix = 'shot'] = process.argv.slice(2);
const b = await chromium.launch();
for (const [path, lang] of [['/', 'lt'], ['/en/', 'en'], ['/ru/', 'ru']]) {
  for (const w of [390, 768, 1024, 1440, 1920]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, isMobile: w < 768, hasTouch: w < 768 });
    await p.goto(`${base}${path}?intro=off`, { waitUntil: 'networkidle' });
    const sec = p.locator('#services');
    await sec.scrollIntoViewIfNeeded();
    await p.evaluate(() => document.querySelectorAll('#services img').forEach((i) => (i.loading = 'eager')));
    await p.waitForTimeout(500);
    const m = await p.evaluate(() => {
      const r = (s) => document.querySelector(s)?.getBoundingClientRect();
      const t = r('#services-title'), art = r('.services__art'), sec = r('#services'), g = r('.services__list');
      const ov = t && art && art.width && t.right > art.left - 8 && t.bottom > art.top && art.bottom > t.top;
      return { sectionH: Math.round(sec.height), title: t && `${Math.round(t.width)}w`, art: art ? `${Math.round(art.width)}x${Math.round(art.height)}` : 'none', overlap: !!ov, galleryTop: Math.round(g.top - sec.top), overflow: document.documentElement.scrollWidth > innerWidth };
    });
    console.log(`${lang} ${w}`, JSON.stringify(m));
    await sec.screenshot({ path: `${out}/${prefix}-${lang}-${w}.png` });
    await p.close();
  }
}
await b.close();
