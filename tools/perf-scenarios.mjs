// LCP/FCP/CLS per visit scenario under Lighthouse-like mobile throttling (CDP: Slow 4G 150 ms RTT, 1.6 Mbps,
// CPU 4x, 412×823 @1.75). Median of N runs. Same conditions for any base URL → compare WWW vs local fairly.
//   node tools/perf-scenarios.mjs <baseUrl> [runs=3]
import { chromium } from '@playwright/test';

const [base = 'http://localhost:4173', runsArg = '3', profile = 'slow4g'] = process.argv.slice(2);
// slow4g = Lighthouse mobile default; 4g = typical good mobile connection (still 4x CPU)
const NET = profile === '4g' ? { latency: 40, down: 9 } : { latency: 150, down: 1.6 };
const RUNS = Number(runsArg);
const KEY = 'stonava-last-visit';
const browser = await chromium.launch();

async function measure(scenario) {
  const ctx = await browser.newContext({
    viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true,
    reducedMotion: scenario === 'reduced-motion' ? 'reduce' : 'no-preference',
  });
  // storage state before the measured load
  const now = Date.now();
  const last = scenario === 'repeat' ? now - 5 * 60e3 : scenario === 'after-24h' ? now - 25 * 3600e3 : null;
  if (last !== null) await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('__seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('__seeded', '1'); } }, [KEY, String(last)]);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: NET.latency, downloadThroughput: (NET.down * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__m = { lcp: 0, lcpEl: '', fcp: 0, cls: 0, ran: false };
    const mo = new MutationObserver(() => { if (document.querySelector('.hero.monolith-active')) window.__m.ran = true; });
    document.addEventListener('DOMContentLoaded', () => { const h = document.querySelector('.hero'); if (h) { mo.observe(h, { attributes: true, attributeFilter: ['class'] }); if (h.classList.contains('monolith-active')) window.__m.ran = true; } });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__m.lcp = e.startTime; window.__m.lcpEl = (e.element?.tagName || '') + '.' + (e.element?.className || '') + ' ' + (e.url || '').split('/').pop(); } }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') window.__m.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto(base + '/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(7000); // let the intro finish so the final LCP candidate is recorded
  const m = await page.evaluate(() => ({ ...window.__m, intro: document.documentElement.getAttribute('data-intro') === 'play' }));
  await ctx.close();
  return m;
}

const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
for (const sc of ['first-visit', 'repeat', 'after-24h', 'reduced-motion']) {
  const rs = [];
  for (let i = 0; i < RUNS; i++) rs.push(await measure(sc));
  const lcp = median(rs.map((r) => r.lcp)), fcp = median(rs.map((r) => r.fcp)), cls = Math.max(...rs.map((r) => r.cls));
  console.log(`${sc.padEnd(15)} intro decided=${rs[0].intro ? 'yes' : 'no '} played=${rs.filter((r) => r.ran).length}/${rs.length}  FCP ${(fcp / 1000).toFixed(2)} s  LCP ${(lcp / 1000).toFixed(2)} s  CLS ${cls.toFixed(3)}  LCP el: ${rs[rs.length - 1].lcpEl}`);
}
await browser.close();
