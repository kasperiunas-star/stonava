# STONAVA — Professional Refinement audit & task register

Started 2026-11-27 on v1.0.7 (WWW = local = `2ffc5d6`). Tools: `tools/audit.mjs` (10 widths × LT/EN/RU, layout,
links, images, headings, labels), `tools/qa.mjs checks` (19 behaviour checks), `tools/csp-check.mjs`,
`tools/unused.mjs`, Lighthouse 12.8.2. Status: OPEN · IN PROGRESS · DONE · BLOCKED · NEEDS OWNER APPROVAL · DEFERRED.

## Baseline (v1.0.7, before this phase)
| Measure | Result | Evidence |
|---|---|---|
| Lighthouse WWW mobile | Perf 93 · A11y 100 · BP 100 · SEO 100; FCP 2.0 s, LCP 2.9 s, TBT 20 ms, CLS 0 | `.lighthouse/base-mobile.json` |
| Lighthouse WWW desktop | Perf 97 · 100 · 100 · 100; LCP 0.8 s, CLS 0 | `.lighthouse/base-desktop.json` |
| Layout audit (Chromium) | 0 FAIL, 0 WARN (no overflow, clipped text, broken images/links) at 320–2560 px, LT/EN/RU | `tools/audit.mjs` |
| Behaviour | 19/19 | `tools/qa.mjs checks` |
| Responsive images waste | mobile 246 KB, desktop 527 KB | Lighthouse `uses-responsive-images` |
| Security headers | nosniff, Referrer-Policy, X-Frame-Options; **no HSTS, no Permissions-Policy, CSP only `upgrade-insecure-requests`** | `curl -I` |
| Exposure | `/.git/config`, `/.env`, `/.htaccess` → 403; no source/maps/private files served | `curl` |
| Mail DNS | SPF `a mx ptr redirect=…`, DKIM `x._domainkey`, **no DMARC** | DNS |
| JS / CSS | 266 KB / 84 KB br JS; 25 KB CSS; DOM 422 nodes | build, Lighthouse |
| Real-user CWV | **not available** (no field data, no analytics by design) | — |
| Firefox / WebKit | **NOT VERIFIED** — Playwright browsers not installed (download needs approval) | — |

## Register
| ID | P | Finding (evidence) | Cause | Action | Status | Commit |
|---|---|---|---|---|---|---|
| ST-01 | — | Baseline audit done (above) | — | tools + screenshots `tools/shots/audit/` | DONE | e38ffaf |
| ST-18.1 | P0 | No HSTS / Permissions-Policy / real CSP | headers never configured | `.htaccess`: HSTS 1 y **without includeSubDomains** (mail/webmail still on IV), Permissions-Policy, COOP, strict CSP with SHA-256 of the intro gate; verified 0 violations, intro works | DONE (local), deploy pending | c654024 |
| ST-18.2 | P1 | No DMARC; SPF uses deprecated `ptr` | IV defaults | add DMARC `p=none` + clean SPF during the e-mail migration | NEEDS OWNER APPROVAL | — |
| ST-20.1 | P2 | Dead code: `.tag` CSS, `footer.companyTitle`, `illustrative` flag, inline SVG style (blocks strict CSP) | leftovers from earlier versions | removed / replaced by class | DONE | e38ffaf |
| ST-16.1 | P2 | Oversized images (gallery 800 px shown at ~200 px, 688 px logo shown at 200 px) | only 800/1200 variants | 480 px variants + 400 px logo (same v1.4 artwork, downscaled); waste 246→72 KB mobile, 527→173 KB desktop | DONE | 1302d4d |
| ST-13.1 | P1 | Only one CTA; phone not offered in the first screen | — | secondary "Paskambinti / Call us / Позвонить" (tel:, verified number) | DONE | 1302d4d |
| ST-14.1 | P1 | 768 px: service cards in a narrow left column, empty right half | 1-column fallback | horizontal cards 600–899 px | DONE | 1302d4d |
| ST-08.1 | P2 | Section hierarchy | — | eyebrow numbering 01–05 (services, about, work, process, contact) | DONE | 1302d4d |
| ST-14.2 | P3 | 2560 px: content small in the middle | container 1280 | container 1440 from 1800 px | DONE | 1302d4d |
| ST-15.1 | P2 | JSON-LD minimal | — | `@id`, description, identifier (company code), vatID, contactPoint, sameAs; type stays Organization (no public address) | DONE | (this phase) |
| ST-13.2 | P1 | Form uses mailto (depends on visitor's mail app) | no backend | proposal: Hostinger PHP endpoint (server validation, honeypot + rate limit, sends to info@stonava.lt) — needs privacy text and e-mail decision | NEEDS OWNER APPROVAL | — |
| ST-19.1 | P1 | No full privacy page | — | `/privatumas/` text (controller, purpose, retention, rights) — legal content | NEEDS OWNER APPROVAL | — |
| ST-15.2 | P2 | Single-page site; service landing pages possible | — | only with real content per service (no thin pages) | NEEDS OWNER APPROVAL | — |
| ST-12.1 | P1 | No real projects, reviews, territory, guarantees | no verified content | owner input (backlog) | BLOCKED | — |
| ST-11.1 | P2 | FAQ / before-after sections | no verified content / no real pairs | DEFERRED until content exists | DEFERRED | — |
| ST-04.1 | P3 | H1 46 px vs suggested 56–72 | owner asked for compact proportions (v1.0.2) | keep; owner decision if larger | NEEDS OWNER APPROVAL | — |
| ST-05.1 | P3 | Flat/mono logo variants | SVG traces in v1.4 are "convenience traces", not masters | needs vector master from owner/designer | BLOCKED | — |
| ST-22.1 | P2 | Firefox/WebKit not tested | browsers not installed | install Playwright Firefox/WebKit (≈ 200 MB download) | NEEDS OWNER APPROVAL | — |
| ST-16.2 | P3 | Mobile LCP element = intro logo layer (by design) | approved 4.5 s intro | keep approved animation; static users (repeat/reduced motion) unaffected | DEFERRED | — |
| ST-16.3 | P3 | Images cached 30 days (not hashed) | file names not versioned | acceptable; hash names only if images change often | DEFERRED | — |

## After (local production build, same code as the next release)
| Measure | Result |
|---|---|
| Layout audit | 0 FAIL, 0 WARN (320–2560, LT/EN/RU) |
| Behaviour | 19/19 |
| CSP | 0 violations (LT, EN, RU, 404), intro runs |
| Lighthouse local desktop | Perf 99 · 100 · 100 · 100; LCP 0.9 s; CLS 0; image waste 173 KB |
| Lighthouse local mobile | Perf 90 · 100 · 100 · 100; LCP 3.3 s (local preview has no brotli/CDN — compare on WWW after deploy) |
