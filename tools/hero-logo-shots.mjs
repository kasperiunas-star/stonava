// HERO logo position: screenshots + numbers (logo visible-box centre vs HERO centre, overlaps with title/CTA/nav).
//   node tools/hero-logo-shots.mjs <base> <outDir> <prefix>
import { chromium } from '@playwright/test';
const [base = 'http://localhost:4173', out = 'docs/review', prefix = 'shot'] = process.argv.slice(2);
const b = await chromium.launch();
const sizes = [[390, 844, true], [360, 800, true], [1440, 900, false]];
for (const [path, lang] of [['/', 'lt'], ['/en/', 'en'], ['/ru/', 'ru']]) {
  for (const [w, h, mobile] of sizes) {
    const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
    await p.goto(`${base}${path}?intro=off`, { waitUntil: 'networkidle' });
    await p.waitForTimeout(300);
    const m = await p.evaluate(() => {
      const r = (el) => el && el.getBoundingClientRect();
      const hero = r(document.querySelector('.hero'));
      const logo = document.querySelector('.hero__logo');
      // visible box = union of the logo's visible images/svg (not the CSS container start)
      const parts = [...logo.querySelectorAll('img, svg')].map(r).filter((x) => x.width && x.height);
      const vis = parts.reduce((a, x) => ({ top: Math.min(a.top, x.top), bottom: Math.max(a.bottom, x.bottom), left: Math.min(a.left, x.left), right: Math.max(a.right, x.right) }), { top: 1e9, bottom: -1e9, left: 1e9, right: -1e9 });
      const title = r(document.querySelector('.hero h1'));
      const cta = r(document.querySelector('.hero__actions'));
      const nav = r(document.querySelector('.site-header'));
      const ov = (a, c) => !!a && !!c && a.top < c.bottom - 1 && c.top < a.bottom - 1 && a.left < c.right - 1 && c.left < a.right - 1;
      return { heroH: Math.round(hero.height), logoCentre: Math.round((vis.top + vis.bottom) / 2 - hero.top), heroCentre: Math.round(hero.height / 2), logoTop: Math.round(vis.top), logoBottom: Math.round(vis.bottom), titleTop: Math.round(title.top), navBottom: Math.round(nav.bottom),
        overlapTitle: ov(vis, title), overlapCta: ov(vis, cta), overlapNav: ov(vis, nav) };
    });
    console.log(`${lang} ${w}x${h}`, JSON.stringify(m));
    await p.screenshot({ path: `${out}/${prefix}-${lang}-${w}x${h}.png` });
    await p.close();
  }
}
await b.close();
