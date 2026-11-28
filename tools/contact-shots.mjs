// Contact section screenshots (desktop 1440/1920, mobile 390) for LT/EN/RU.  node tools/contact-shots.mjs <base> <outDir> <prefix>
import { chromium } from '@playwright/test';
const [base = 'http://localhost:4173', out = 'docs/review', prefix = 'shot'] = process.argv.slice(2);
const b = await chromium.launch();
for (const [path, lang] of [['/', 'lt'], ['/en/', 'en'], ['/ru/', 'ru']]) {
  for (const [w, h] of [[1440, 900], [1920, 1080], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 900, hasTouch: w < 900 });
    await p.goto(`${base}${path}?intro=off`, { waitUntil: 'networkidle' });
    const sec = p.locator('#contact');
    await sec.scrollIntoViewIfNeeded();
    await p.evaluate(() => document.querySelectorAll('#contact img').forEach((i) => (i.loading = 'eager')));
    await p.waitForTimeout(500);
    const m = await p.evaluate(() => {
      const r = (s) => document.querySelector(s)?.getBoundingClientRect();
      const img = r('.contact__art');
      const form = r('.contact .form');
      const intro = r('.contact__intro');
      return { img: img ? `${Math.round(img.width)}x${Math.round(img.height)} display=${getComputedStyle(document.querySelector('.contact__art')).display}` : 'none', introBottom: Math.round(intro.bottom), formTop: Math.round(form.top), formBottom: Math.round(form.bottom), overflow: document.documentElement.scrollWidth > innerWidth };
    });
    console.log(`${lang} ${w}`, JSON.stringify(m));
    await sec.screenshot({ path: `${out}/${prefix}-${lang}-${w}.png` });
    await p.close();
  }
}
await b.close();
