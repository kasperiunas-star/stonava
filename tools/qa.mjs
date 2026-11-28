// Visual + behavioural QA against a running site (dev server or `npm run preview`).
//   node tools/qa.mjs <mode> [baseUrl]
// modes: compare | pages | intro | checks      output: tools/shots/ (git-ignored)
import fs from 'node:fs/promises';


const [mode = 'pages', base = 'http://localhost:5173'] = process.argv.slice(2);
const OUT = 'tools/shots';
await fs.mkdir(OUT, { recursive: true });
// QA_RESOLVE="MAP www.stonava.lt 92.112.182.80" tests a server before/while DNS propagates
const browser = await (await import('@playwright/test'))[process.env.QA_BROWSER || 'chromium'].launch(process.env.QA_RESOLVE ? { args: [`--host-resolver-rules=${process.env.QA_RESOLVE}`] } : {});
const results = [];
const log = (ok, name, info = '') => {
  results.push({ ok, name, info });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`);
};

async function newPage(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()));
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && page.errors.push(`${r.status()} ${r.url()}`));
  page.on('requestfailed', (r) => !r.url().startsWith('mailto:') && page.errors.push(`failed ${r.url()}`)); // mailto = e-mail app hand-off
  return { ctx, page };
}

async function loadLazy(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager'));
    await Promise.all([...document.images].map((i) => i.decode().catch(() => null)));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}

if (mode === 'compare') {
  for (const [name, base64] of [['family-home', '/images/hero/family-home'], ['compact-home', '/images/hero/compact-home']]) {
    for (const [w, h] of [[1672, 941], [1440, 900], [390, 844]]) {
      const { ctx, page } = await newPage({ viewport: { width: w, height: h } });
      await page.goto(`${base}/?intro=off`, { waitUntil: 'networkidle' });
      await page.evaluate((b) => {
        document.querySelector('.hero__building source')?.remove();
        const img = document.querySelector('.hero__building img');
        img.srcset = [640, 960, 1280, 1672].map((x) => `${b}-${x}.webp ${x}w`).join(', ');
        img.src = `${b}-1280.webp`;
      }, base64);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/hero-${name}-${w}x${h}.png` });
      await ctx.close();
    }
  }
}

if (mode === 'pages') {
  const viewports = [[1920, 1080], [1672, 941], [1440, 900], [1280, 720], [768, 1024], [390, 844], [360, 800]];
  for (const lang of ['lt', 'en', 'ru']) {
    const path = lang === 'lt' ? '/' : `/${lang}/`;
    for (const [w, h] of viewports) {
      if (lang !== 'lt' && ![1440, 390].includes(w)) continue;
      const { ctx, page } = await newPage({ viewport: { width: w, height: h } });
      await page.goto(`${base}${path}?intro=off`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: `${OUT}/hero-${lang}-${w}x${h}.png` });
      await loadLazy(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      log(overflow <= 0, `no horizontal overflow ${lang} ${w}x${h}`, overflow > 0 ? `${overflow}px` : '');
      if ([1440, 390].includes(w)) await page.screenshot({ path: `${OUT}/full-${lang}-${w}.png`, fullPage: true });
      log(page.errors.length === 0, `console/network clean ${lang} ${w}x${h}`, page.errors.join(' | '));
      await ctx.close();
    }
  }
}

if (mode === 'intro') {
  for (const [w, h] of [[1672, 941], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, recordVideo: { dir: OUT, size: { width: w > 1000 ? 1280 : 390, height: w > 1000 ? 720 : 844 } } });
    const page = await ctx.newPage();
    await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    const t0 = Date.now();
    for (const t of [250, 900, 1500, 2100, 2550, 2900, 3400, 3800, 4300, 5200]) {
      const wait = t - (Date.now() - t0);
      if (wait > 0) await page.waitForTimeout(wait);
      await page.screenshot({ path: `${OUT}/intro-${w}-${String(t).padStart(4, '0')}.png` });
    }
    await page.waitForTimeout(800);
    const video = page.video();
    await ctx.close();
    const p = await video.path();
    await fs.rename(p, `${OUT}/intro-${w}x${h}.webm`);
    console.log('video', `${OUT}/intro-${w}x${h}.webm`);
  }
}

if (mode === 'checks') {
  // 1. intro plays once per session, final logo position equals static position
  {
    const { ctx, page } = await newPage({ viewport: { width: 1672, height: 941 } });
    await page.goto(`${base}/?intro=off`, { waitUntil: 'networkidle' });
    const staticBox = await page.locator('.hero__logo').boundingBox();
    await page.goto(`${base}/?intro=on`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const active = await page.evaluate(() => document.querySelector('.hero').classList.contains('monolith-active'));
    log(active, 'intro plays on first visit');
    const skipVisible = await page.locator('.hero__skip').isVisible();
    log(skipVisible, 'skip button visible during intro');
    await page.waitForTimeout(4800);
    const after = await page.evaluate(() => ({
      active: document.querySelector('.hero').classList.contains('monolith-active'),
      transform: document.querySelector('.hero__logo').style.transform,
      played: localStorage.getItem('stonava-last-visit'),
      gate: document.documentElement.classList.contains('intro-pending'),
    }));
    log(!after.active && !after.transform && !after.gate, 'intro settles, no residual transform/gate', JSON.stringify(after));
    log(Number(after.played) > Date.now() - 60000, 'last-visit time stored (localStorage)');
    const finalBox = await page.locator('.hero__logo').boundingBox();
    const d = Math.max(...['x', 'y', 'width', 'height'].map((k) => Math.abs(finalBox[k] - staticBox[k])));
    log(d < 1, 'final docked logo == static HERO logo position', `max delta ${d.toFixed(2)}px`);
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    const replay = await page.evaluate(() => document.querySelector('.hero').classList.contains('monolith-active') || document.documentElement.classList.contains('intro-pending'));
    log(!replay, 'no replay on reload within the same session');
    log(page.errors.length === 0, 'intro console/network clean', page.errors.join(' | '));
    await ctx.close();
  }
  // 1b. replay rule (WWW, owner 2026-11-28): 5 working days. 4 working days ago → no intro; 7 calendar days
  //     (always ≥ 5 working days) → intro; #section link → no intro. Playwright sets navigator.webdriver, so the
  //     local "always play" mode is off here and the real rule is tested.
  {
    const { ctx, page } = await newPage();
    const probe = async (agoH, url = '/') => {
      await page.goto(`${base}/?intro=off`, { waitUntil: 'domcontentloaded' });
      await page.evaluate((h) => localStorage.setItem('stonava-last-visit', String(Date.now() - h * 3600e3)), agoH);
      await page.goto(base + url, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);
      return page.evaluate(() => document.documentElement.getAttribute('data-intro') === 'play');
    };
    log(!(await probe(24)), 'no intro 1 day after the last visit');
    log(!(await probe(4 * 24 - 1)), 'no intro < 4 calendar days after the last visit (< 5 working days)');
    log(await probe(7 * 24 + 1), 'intro again after a full week (≥ 5 working days)');
    log(!(await probe(7 * 24 + 1, '/#contact')), 'no intro when opening a #section link');
    await page.goto(`${base}/en/`, { waitUntil: 'domcontentloaded' });
    log(!(await page.evaluate(() => document.documentElement.getAttribute('data-intro') === 'play')), 'no intro after switching language');
    await ctx.close();
  }
  // 2. skip button
  {
    const { ctx, page } = await newPage();
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.locator('.hero__skip').click();
    await page.waitForTimeout(100);
    const st = await page.evaluate(() => ({
      active: document.querySelector('.hero').classList.contains('monolith-active'),
      copy: getComputedStyle(document.querySelector('.hero__copy')).opacity,
      focus: document.activeElement?.className,
    }));
    log(!st.active && st.copy === '1', 'skip finalizes immediately', JSON.stringify(st));
    log(/hero__cta/.test(st.focus || ''), 'focus moves to primary CTA after skip');
    await ctx.close();
  }
  // 3. reduced motion
  {
    const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);
    const st = await page.evaluate(() => ({
      active: document.querySelector('.hero').classList.contains('monolith-active'),
      gate: document.documentElement.classList.contains('intro-pending'),
      logo: getComputedStyle(document.querySelector('.hero__logo')).opacity,
    }));
    log(!st.active && !st.gate && st.logo === '1', 'reduced motion: static HERO immediately', JSON.stringify(st));
    await ctx.close();
  }
  // 4. JavaScript disabled: prerendered content visible (gate safety)
  {
    const { ctx, page } = await newPage({ javaScriptEnabled: false });
    await page.goto(`${base}/`, { waitUntil: 'load' });
    const h1 = await page.locator('h1').textContent().catch(() => '');
    log(!!h1 && /Statome/.test(h1), 'static HTML contains H1 without JS (prerender build only)', h1 || 'no h1');
    await ctx.close();
  }
  // 5. navigation, language switch, mobile menu, form
  {
    const { ctx, page } = await newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${base}/?intro=off`, { waitUntil: 'networkidle' });
    const toggle = page.locator('.nav-toggle');
    await toggle.click();
    log((await toggle.getAttribute('aria-expanded')) === 'true' && (await page.locator('.site-nav').isVisible()), 'mobile menu opens');
    await page.keyboard.press('Escape');
    log((await toggle.getAttribute('aria-expanded')) === 'false', 'mobile menu closes on Escape');
    await toggle.click();
    await page.locator('.site-nav__link[href$="#services"]').click();
    await page.waitForTimeout(900);
    const top = await page.evaluate(() => document.getElementById('services').getBoundingClientRect().top);
    log(Math.abs(top - 68) < 30 && (await toggle.getAttribute('aria-expanded')) === 'false', 'menu anchor navigates to #services and closes menu', `top ${top}`);
    await page.locator('.nav-toggle').click();
    await page.locator('.lang-switch__link[hreflang="en"]').click();
    await page.waitForLoadState('networkidle');
    const en = await page.evaluate(() => ({ lang: document.documentElement.lang, h1: document.querySelector('h1').textContent }));
    log(en.lang === 'en' && /We build/.test(en.h1), 'language switch to EN', JSON.stringify(en));
    await page.goto(`${base}/ru/?intro=off`, { waitUntil: 'networkidle' });
    log(/Строим/.test(await page.locator('h1').textContent()), 'RU version renders');
    // form
    await page.goto(`${base}/?intro=off#contact`, { waitUntil: 'networkidle' });
    await page.locator('form button[type=submit]').click();
    const errs = await page.locator('.field__error').count();
    log(errs === 4, 'form validation shows 4 field errors on empty submit (name, phone, email, message)', String(errs));
    await page.locator('input[name=name]').fill('Jonas');
    await page.locator('input[name=phone]').fill('+370 600 00000');
    await page.locator('input[name=email]').fill('jonas@example.com');
    await page.locator('textarea[name=message]').fill('Vonios kambario remontas, apie 6 m2.');
    // live: the endpoint is intercepted in the browser → QA never sends a real enquiry; success must follow the server's ok
    if (!/localhost|127.0.0.1/.test(base)) await page.route('**/api/inquiry.php', (r) => setTimeout(() => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }), 400));
    await page.locator('form button[type=submit]').click();
    await page.locator('.form__status').waitFor({ timeout: 8000 }).catch(() => {});
    const status = await page.locator('.form__status').getAttribute('class').catch(() => '');
    // local preview has no backend → must never show success; the live site has a real endpoint (submission < 3 s is dropped as spam server-side, nothing is sent)
    const local = /localhost|127.0.0.1/.test(base);
    log(local ? /not-configured|mailto|error/.test(status || '') && !/success/.test(status || '') : /success/.test(status || ''), local ? 'form never fakes success without a working backend' : 'live form shows success only after the (intercepted) server ok — nothing sent', status);
    log(page.errors.length === 0, 'checks console/network clean', page.errors.join(' | '));
    await ctx.close();
  }
  await fs.writeFile(`${OUT}/qa-results.json`, JSON.stringify(results, null, 2));
  console.log(`\n${results.filter((r) => r.ok).length}/${results.length} passed`);
}

await browser.close();
