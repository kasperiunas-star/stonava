// ST-01 audit: layout, links, images, a11y basics across widths and languages.
//   node tools/audit.mjs <baseUrl> [browser=chromium|firefox|webkit] [--shots]
import fs from 'node:fs/promises';
import pw from '@playwright/test';

const [base = 'http://localhost:4173', engine = 'chromium', shotsFlag] = process.argv.slice(2);
// 720 = a 1440 px window at 200 % browser zoom
const WIDTHS = [320, 360, 375, 390, 430, 720, 768, 1024, 1280, 1440, 1920, 2560];
const LANGS = ['', 'en/', 'ru/'];
const shots = shotsFlag === '--shots';
if (shots) await fs.mkdir('tools/shots/audit', { recursive: true });
const browser = await pw[engine].launch();
const issues = [];
const add = (sev, where, msg) => issues.push(`${sev} [${where}] ${msg}`);

for (const lang of LANGS) {
  for (const w of WIDTHS) {
    const h = w < 800 ? 844 : w < 1500 ? 900 : 1200;
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errs = [];
    page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    page.on('pageerror', (e) => errs.push(e.message));
    page.on('response', (r) => r.status() >= 400 && errs.push(`${r.status()} ${r.url()}`));
    await page.goto(`${base}/${lang}?intro=off`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager'));
      await Promise.all([...document.images].map((i) => i.decode().catch(() => null)));
    });
    const r = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const out = { overflow: document.documentElement.scrollWidth - vw, outside: [], clipped: [], small: [], imgs: [] };
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('.visually-hidden,.field--hp,[hidden]')) continue;
        const b = el.getBoundingClientRect();
        if (b.width && (b.right > vw + 1 || b.left < -1) && !el.closest('.hero__logo,.process,.site-nav,.skip-link,.gallery') /* .gallery = phone swipe strip (scrolls horizontally by design) */) out.outside.push(el.tagName + '.' + el.className);
        if (['H1', 'H2', 'H3', 'P', 'A', 'BUTTON', 'LI', 'LABEL', 'SPAN', 'DD', 'DT'].includes(el.tagName) && el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible') out.clipped.push(el.tagName + ':' + el.textContent.trim().slice(0, 30));
        if ((el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SELECT' || el.tagName === 'INPUT') && b.width && (b.width < 24 || b.height < 24) && !el.closest('.site-footer__links,.contact__detail,.site-footer__contacts')) out.small.push(el.tagName + ':' + (el.textContent.trim() || el.getAttribute('aria-label') || el.className).slice(0, 25) + ` ${Math.round(b.width)}x${Math.round(b.height)}`);
      }
      for (const i of document.images) if (!i.naturalWidth) out.imgs.push(i.src);
      return out;
    });
    const where = `${lang || 'lt/'}${w}`;
    if (r.overflow > 0) add('FAIL', where, `horizontal overflow ${r.overflow}px`);
    if (r.outside.length) add('WARN', where, `outside viewport: ${[...new Set(r.outside)].slice(0, 4).join(', ')}`);
    if (r.clipped.length) add('WARN', where, `clipped text: ${r.clipped.slice(0, 4).join(' | ')}`);
    if (r.small.length) add('INFO', where, `targets <24px: ${[...new Set(r.small)].slice(0, 5).join(', ')}`);
    if (r.imgs.length) add('FAIL', where, `broken images: ${r.imgs.join(', ')}`);
    if (errs.length) add('FAIL', where, `console/network: ${errs.slice(0, 3).join(' | ')}`);
    if (shots && lang === '') await page.screenshot({ path: `tools/shots/audit/${engine}-${w}.png`, fullPage: true });
    await page.close();
  }
}

// links, anchors, headings, landmarks, alt (LT/EN/RU at 1440)
for (const lang of LANGS) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${base}/${lang}?intro=off`, { waitUntil: 'networkidle' });
  const d = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    h: [...document.querySelectorAll('h1,h2,h3')].map((e) => e.tagName),
    h1: document.querySelectorAll('h1').length,
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    missingAnchors: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.getElementById(h.slice(1))),
    noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.src),
    landmarks: ['header', 'nav', 'main', 'footer'].filter((t) => !document.querySelector(t)),
    unlabeled: [...document.querySelectorAll('input,select,textarea')].filter((f) => f.type !== 'hidden' && !f.closest('.field--hp') && !document.querySelector(`label[for="${f.id}"]`)).map((f) => f.name),
  }));
  const where = `links ${lang || 'lt/'}`;
  if (d.h1 !== 1) add('FAIL', where, `h1 count ${d.h1}`);
  for (let i = 1; i < d.h.length; i++) if (+d.h[i][1] - +d.h[i - 1][1] > 1) add('WARN', where, `heading jump ${d.h[i - 1]}→${d.h[i]}`);
  if (d.missingAnchors.length) add('FAIL', where, `missing anchors ${d.missingAnchors.join(',')}`);
  if (d.noAlt.length) add('FAIL', where, `img without alt ${d.noAlt.length}`);
  if (d.landmarks.length) add('WARN', where, `missing landmarks ${d.landmarks}`);
  if (d.unlabeled.length) add('FAIL', where, `unlabeled fields ${d.unlabeled}`);
  for (const href of new Set(d.links.filter((h) => h.startsWith('/') || h.startsWith(base)))) {
    const res = await page.request.get(new URL(href, base).href).catch(() => null);
    if (!res || res.status() >= 400) add('FAIL', where, `broken link ${href} ${res?.status()}`);
  }
  for (const href of new Set(d.links.filter((h) => /^https?:/.test(h) && !h.startsWith(base)))) add('INFO', where, `external ${href}`);
  await page.close();
}
await browser.close();
console.log(issues.length ? issues.join('\n') : 'no issues');
console.log(`\n${engine}: ${issues.filter((i) => i.startsWith('FAIL')).length} FAIL, ${issues.filter((i) => i.startsWith('WARN')).length} WARN, ${issues.filter((i) => i.startsWith('INFO')).length} INFO`);
