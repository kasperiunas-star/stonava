// Footer screenshots, collapsed + expanded services, LT/EN/RU at 1440/768/390.  node tools/footer-shots.mjs <base> <outDir>
import { chromium } from '@playwright/test';
const [base = 'http://localhost:4173', out = 'docs/review'] = process.argv.slice(2);
const b = await chromium.launch();
for (const [path, lang] of [['/', 'lt'], ['/en/', 'en'], ['/ru/', 'ru']]) {
  for (const w of [1440, 768, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, isMobile: w < 768, hasTouch: w < 768 });
    await p.goto(`${base}${path}?intro=off`, { waitUntil: 'networkidle' });
    const f = p.locator('.site-footer');
    await f.scrollIntoViewIfNeeded();
    const m = async () => p.evaluate(() => {
      const r = (s) => document.querySelector(s).getBoundingClientRect();
      const cols = [...document.querySelectorAll('.site-footer__col')].map((c) => Math.round(c.getBoundingClientRect().top));
      return { footerH: Math.round(r('.site-footer').height), colTops: cols.join(','), socialTop: Math.round(r('.site-footer__social').top - r('.site-footer').top), bottomTop: Math.round(r('.site-footer__bottom').top - r('.site-footer').top), overflow: document.documentElement.scrollWidth > innerWidth };
    });
    const closed = await m();
    await f.screenshot({ path: `${out}/${lang}-${w}-closed.png` });
    await p.click('.site-footer__group summary');
    await p.waitForTimeout(450);
    const open = await m();
    await f.screenshot({ path: `${out}/${lang}-${w}-open.png` });
    console.log(lang, w, 'closed', JSON.stringify(closed), '| open', JSON.stringify(open));
    await p.close();
  }
}
await b.close();
