// Targeted form check (mocked endpoint, nothing is sent): a 7-character message is rejected with a field-specific
// summary + focus on the field; fixing it removes only that error, keeps the other values; server error keeps values;
// success only after {ok:true}. LT desktop, EN/RU mobile.   node tools/form-message-test.mjs [base]
import { chromium } from '@playwright/test';

const base = process.argv[2] || 'http://localhost:4173';
const b = await chromium.launch();
let fails = 0;
const ok = (c, m) => { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
for (const [lang, path, w, h] of [['lt', '/', 1440, 900], ['en', '/en/', 390, 844], ['ru', '/ru/', 360, 800]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  let posts = 0;
  let reply = { status: 200, body: { ok: true } };
  await p.route('**/api/inquiry.php', (r) => { posts++; r.fulfill({ status: reply.status, contentType: 'application/json', body: JSON.stringify(reply.body) }); });
  await p.goto(`${base}${path}?intro=off#contact`, { waitUntil: 'networkidle' });
  await p.fill('input[name=name]', 'Jonas Jonaitis');
  await p.fill('input[name=phone]', '');
  await p.type('input[name=phone]', '61234567');
  await p.fill('input[name=email]', 'jonas@gmail.com');
  await p.fill('textarea[name=message]', 'TRUMPAI');
  await p.click('form button[type=submit]');
  await p.waitForTimeout(300);
  const summary = (await p.locator('.form__summary').innerText().catch(() => '')).replace(/\n+/g, ' / ');
  const focused = await p.evaluate(() => document.activeElement?.getAttribute('name'));
  const ta = p.locator('textarea[name=message]');
  const desc = (await ta.getAttribute('aria-describedby')) || '';
  const errId = desc.split(' ').find((x) => x.endsWith('message-err'));
  ok(posts === 0, `${lang}: 7 characters are not sent`);
  ok(/7/.test(summary) && (await p.locator('.form__summary li').count()) === 1, `${lang}: summary names the field — "${summary}"`);
  ok(focused === 'message', `${lang}: focus on the message field (${focused})`);
  ok(!!errId && (await p.locator(`[id="${errId}"]`).count()) === 1 && (await ta.getAttribute('aria-invalid')) === 'true', `${lang}: error linked (aria-describedby="${desc}", aria-invalid)`);
  await p.locator('form').screenshot({ path: `tools/shots/msg-${lang}.png` });
  await ta.type(' DARBAI');
  await p.waitForTimeout(150);
  ok((await p.locator('.form__summary').count()) === 0 && (await p.locator('.field__error').count()) === 0, `${lang}: error disappears at >= 10 characters`);
  ok((await p.inputValue('input[name=name]')) === 'Jonas Jonaitis' && (await p.inputValue('input[name=email]')) === 'jonas@gmail.com', `${lang}: other values kept`);
  reply = { status: 502, body: { ok: false, error: 'server' } };
  await p.click('form button[type=submit]');
  await p.waitForTimeout(500);
  ok(/form__status--error/.test((await p.locator('.form__status').getAttribute('class')) || '') && (await p.inputValue('textarea[name=message]')).length >= 10, `${lang}: server/SMTP error → values kept, no success`);
  reply = { status: 200, body: { ok: true } };
  await p.click('form button[type=submit]');
  await p.waitForTimeout(500);
  ok(/form__status--success/.test((await p.locator('.form__status').getAttribute('class')) || ''), `${lang}: success only after server ok (requests: ${posts})`);
  await p.close();
}
await b.close();
console.log(fails ? `${fails} FAILED` : 'all passed');
process.exit(fails ? 1 : 0);
