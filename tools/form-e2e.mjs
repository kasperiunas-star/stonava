// Enquiry form E2E against a mocked /api/inquiry.php (no e-mail is sent).
// Build first with VITE_FORM_ENDPOINT=/api/inquiry.php, serve with `vite preview`.
//   node tools/form-e2e.mjs [baseUrl] [chromium|firefox|webkit]
import pw from '@playwright/test';

const [base = 'http://localhost:4173', engine = 'chromium'] = process.argv.slice(2);
const b = await pw[engine].launch();
let pass = 0, fail = 0;
const log = (ok, name, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? ' — ' + info : ''}`); };

async function scenario(name, respond, check) {
  const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const calls = [];
  await page.route('**/api/inquiry.php', async (route) => {
    calls.push(JSON.parse(route.request().postData() || '{}'));
    await new Promise((r) => setTimeout(r, 400));
    const r = respond(calls.length);
    if (r === 'abort') return route.abort();
    return route.fulfill({ status: r.status, contentType: 'application/json', body: JSON.stringify(r.body) });
  });
  await page.goto(`${base}/?intro=off#contact`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(3100); // human-like fill time (server requires ≥ 3 s)
  await page.fill('input[name=name]', 'Jonas');
  await page.fill('input[name=phone]', '+370 600 00000');
  await page.fill('input[name=email]', 'jonas@example.com');
  await page.selectOption('select[name=service]', 'remontas');
  await page.fill('textarea[name=message]', 'Vonios kambario remontas, apie 6 m2.');
  await check(page, calls);
  await page.close();
}
const submit = (p) => p.locator('form button[type=submit]');
const status = (p) => p.locator('.form__status').getAttribute('class').catch(() => '');

await scenario('success', () => ({ status: 200, body: { ok: true } }), async (p, calls) => {
  await submit(p).click();
  log(await submit(p).isDisabled(), 'button disabled while sending');
  await submit(p).click({ force: true }).catch(() => {});
  await p.waitForTimeout(900);
  log(calls.length === 1, 'double click sends once', `requests ${calls.length}`);
  const c = calls[0] || {};
  log(c.lang === 'lt' && c.key && c.elapsed >= 3000 && c.website === '' && c.service === 'remontas', 'payload has lang, key, elapsed, honeypot, service', JSON.stringify({ lang: c.lang, key: !!c.key, elapsed: c.elapsed }));
  log(/success/.test(await status(p)), 'success message shown');
  log((await p.inputValue('textarea[name=message]')) === '', 'form cleared after success');
});
await scenario('server error keeps input, retry reuses key', (n) => (n === 1 ? { status: 502, body: { ok: false, error: 'server' } } : { status: 200, body: { ok: true } }), async (p, calls) => {
  await submit(p).click(); await p.waitForTimeout(900);
  log(/form__status--error/.test(await status(p)), 'error message shown');
  log((await p.inputValue('textarea[name=message]')).length > 10, 'input kept after error');
  log(/\+370 640 15551/.test(await p.locator('.form__status').textContent()), 'error offers phone/e-mail fallback');
  await submit(p).click(); await p.waitForTimeout(900);
  log(calls.length === 2 && calls[0].key === calls[1].key, 'retry uses the same idempotency key');
});
await scenario('network failure keeps input', () => 'abort', async (p) => {
  await submit(p).click(); await p.waitForTimeout(900);
  log(/form__status--error/.test(await status(p)) && (await p.inputValue('input[name=name]')) === 'Jonas', 'network error: message + input kept');
});
await scenario('rate limit', () => ({ status: 429, body: { ok: false, error: 'rate' } }), async (p) => {
  await submit(p).click(); await p.waitForTimeout(900);
  log(/form__status--rate/.test(await status(p)), 'rate-limit message shown');
});
await scenario('server validation mapped to fields', () => ({ status: 422, body: { ok: false, error: 'validation', fields: { email: 'email' } } }), async (p) => {
  await submit(p).click(); await p.waitForTimeout(900);
  log((await p.locator('#' + (await p.locator('input[name=email]').getAttribute('aria-describedby'))).count()) === 1, 'server field error shown on the email field');
});
// service card CTA preselects the type of work
{
  const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${base}/?intro=off`, { waitUntil: 'networkidle' });
  await page.locator('#service-apdaila .service__more').click();
  await page.waitForTimeout(600);
  log((await page.inputValue('select[name=service]')) === 'apdaila', 'service card CTA preselects "Apdaila" in the form');
  await page.close();
}
await b.close();
console.log(`\n${engine}: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
