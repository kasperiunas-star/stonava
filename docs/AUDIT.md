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

## Phase II (2026-11-27)
### Deployed to WWW: v1.0.8 (`1a3e220`) — owner-approved
| Measure | v1.0.7 (before) | v1.0.8 (WWW) |
|---|---|---|
| Lighthouse mobile | 93 · 100 · 100 · 100; LCP 2.9 s | **94** · 100 · 100 · 100; LCP 2.9 s, TBT 0 ms, CLS 0 |
| Lighthouse desktop | 97 · 100 · 100 · 100 | **100** · 100 · 100 · 100; LCP 0.7 s |
| Image waste (LH) | 246 / 527 KB | 72 / 173 KB |
| Headers | no HSTS/CSP/Permissions-Policy | HSTS, strict CSP, Permissions-Policy, COOP live (curl) |
| Behaviour on WWW | 19/19 | 19/19 (incl. CSP: no console errors) |
Rollback: `private/backups/releases/public_html-20261127-200230.tgz` = v1.0.7 (docs/DEPLOYMENT.md).

### Local / develop only (v1.0.9, not deployed)
| ID | P | Item | Status | Evidence |
|---|---|---|---|---|
| ST-13.2 | P1 | Server-side enquiry handler (PHP outside web root): origin/type/size checks, validation, honeypot, ≥3 s fill time, rate limit 5/h & 20/day per hashed IP, idempotency key (15 min), SMTP over TLS to info@, logs without personal data (6 months) | DONE (code), **needs owner SMTP setup** | server CLI tests 10/10 on Hostinger PHP 8.5 (isolated, nothing sent) |
| ST-13.3 | P1 | Client: no mail app, button disabled while sending, same key on retry, values kept on error, server field errors mapped, LT/EN/RU messages with phone/e-mail fallback | DONE | tools/form-e2e.mjs 12/12 in Chromium, Firefox, WebKit |
| ST-13.4 | P1 | deploy.sh enables the endpoint only when private/inquiry/config.php exists, otherwise mailto stays | DONE | deploy/deploy.sh |
| ST-20.2 | P0 (build) | Git Bash rewrote VITE_FORM_ENDPOINT=/api/… into C:/Program Files/Git/api/… | DONE: MSYS_NO_PATHCONV=1 in deploy + code accepts only /… or https://… | bundle check |
| ST-19.1 | P1 | Privacy page LT/EN/RU (hreflang, sitemap, footer + form links); facts in docs/PRIVACY-NOTES.md | DONE, **legal review points open** | CSP 0 violations on 7 pages |
| ST-18.2 | P1 | SPF/DKIM/DMARC plan with exact records | NEEDS OWNER APPROVAL | docs/EMAIL-DNS-PLAN.md |
| ST-22.1 | P2 | Firefox + WebKit: layout audit 0 FAIL/0 WARN (10 widths × 3 languages); behaviour checks pass after fixing test semantics (form never fakes success) | DONE | tools/audit.mjs, qa.mjs (QA_BROWSER) |
| ST-08.2 | P2 | Process descriptions wrapped to 3 lines (24ch → 30ch); company details broke mid-value → one item per line | DONE | screenshots |
| ST-14.3 | P3 | Footer "Privatumas" link 16 px high → min 24 px target | DONE | audit |
| ST-04.1 | P3 | HERO title: at 1440 px it is **36.7 px** (2.55vw), 46 px only from ~1800 px. 56/64 px → 2 lines (EN breaks "We build. We / renovate."), CTA ~45 px lower; mobile 40–46 px → 3 lines | NEEDS OWNER APPROVAL | docs/review/v1.0.9/hero-title-*.jpg |
| ST-10.1 | P2 | Graphics: v1.7 has 4 stages. A 6-stage sequence (plot → foundation → structure → roof → facade → finished) needs **two new drawings of the same model**: "roof" (frame + roof covering, no walls) and "facade" (walls + windows, roof done, no landscaping) — transparent SVG, same axonometric camera and 10×6.4 m footprint, 340×250 viewBox, 0.5–1.2 px strokes | BLOCKED (asset) | 04-ARCHITECTURE-v1.7 README |
| ST-15.2 | P2 | Service pages not created (would be thin); URL plan + needed info | NEEDS OWNER INPUT | docs/SEO-SERVICES.md |

## Phase III (2026-11-28) — develop only (v1.1.0), WWW stays v1.0.8
Scope per owner: design/UX/performance; mail infrastructure and the enquiry backend untouched.

| ID | P | Finding (evidence) | Decision / change | Status |
|---|---|---|---|---|
| P3-01 | P1 | Intro replayed once per browser session (sessionStorage) | Gate in index.html decides once per load: first visit, then only after ≥ 24 h without a visit; localStorage holds only the last-visit time (shared by LT/EN/RU, also written on privacy pages); never with a #section link, reduced motion or unavailable storage; module only executes the decision | DONE — qa: 23 h → no, 25 h → yes, #contact → no, language switch → no, reload → no |
| P3-02 | P2 | Title at 1440 px was 36.7 px (2.55vw); 48 px breaks EN, 52 px breaks all languages | clamp(30px, 3.05vw, 46px) → 39 / 44 / 46 px at 1280 / 1440 / 1920, one line in LT/EN/RU; mobile unchanged (31 px at 390) | DONE |
| P3-03 | P2 | Nav order (About, Services…) differed from section order (Services, About…) | nav in page order + active-section indicator (bronze underline, aria-current="location") | DONE |
| P3-04 | P2 | Service CTA only scrolled to the form | CTA preselects the matching type of work (custom event; no-JS fallback = plain anchor) | DONE — form E2E 13/13 ×3 browsers |
| P3-05 | P2 | Optional field not marked | "Darbų sritis (neprivaloma)" in LT/EN/RU | DONE |
| P3-06 | P1 | Inactive social icons shown (no real profiles) | only profiles with a real URL are rendered (none today); Rekvizitai.lt link moved to the company details | DONE |
| P3-07 | P3 | Light palette proposed (#F7F6F2 …) | **Evaluated, not applied:** the approved MONOLITH logo (stone + metallic wordmark + bronze) and the photography are built for the graphite stage the owner approved in v1.0.4; a light theme would be a redesign and weakens the logo. Possible later as light *sections* (e.g. process/contact) after owner review | NEEDS OWNER APPROVAL |
| P3-08 | P3 | Scroll reveal animations | not added: adds motion to every section, risks hiding content, little value for a short page | DECIDED (no) |
| P3-09 | P2 | 6-stage construction graphic | still needs two drawings (roof, facade) of the v1.7 model — see ST-10.1 | BLOCKED (asset) |
| P3-10 | — | Typography check | H2 36.7 px desktop / 26 px mobile, H3 22 px, body 16 px, nav 15 px, labels 13 px — within the requested ranges; Inter kept (variable WOFF2, self-hosted, subsets via unicode-range) | DONE |

Verification (local production build): qa checks 23/23; layout audit 0 FAIL / 0 WARN at 320–2560 px incl. 375 and 720 (= 1440 px at 200 % zoom) × LT/EN/RU in **Chromium, Firefox, WebKit**; form E2E 13/13 in all three; CSP 0 violations; Lighthouse (local vite preview, no brotli/CDN): mobile 90 · 100 · 100 · 100 (LCP 3.4 s = intro logo on a first visit), desktop 99 · 100 · 100 · 100 (LCP 0.8 s), CLS 0, TBT ≤ 20 ms. Real-user Core Web Vitals: not available.

### Phase III, items 19–25 (2026-11-28) — develop v1.1.1
| ID | Finding | Change | Status |
|---|---|---|---|
| P3-11 | Dead code: .social__link--soon, i18n "soon" | removed; npm audit 0 vulnerabilities; no inline styles, console.log, TODO, duplicate public files; TypeScript 7 (major) not adopted without need | DONE |
| P3-12 | **Intro started only after React download/parse/hydration** (~2 s empty stage on slow phones; mobile LCP 4.1–4.7 s) | separate early entry `src/hero/boot.ts` (0.26 KB + 3.6 KB motion chunk) injected by prerender before the React bundle; motion unchanged; Vite manifest removed from dist | DONE — see docs/DESIGN-REVIEW.md |
| P3-13 | Owner: compact HERO (86 % height) makes the intro and photo lose impact | HERO = full viewport again (min 600 px), content sizes unchanged; docking delta 0.00 px | DONE |
| P3-14 | Contact not reachable while scrolling on phones | mobile action bar (Call + Enquiry) < 900 px, only after the HERO, hidden at contact/footer, fixed (no layout shift), inert when hidden | DONE |
| P3-15 | AGENTS.md re-created by another tool and committed | removed again, added to .gitignore | DONE |
| P3-16 | Lighthouse simulated vs real throttling disagree for the intro | documented with measurements; no metric manipulation | DOCUMENTED |

Owner decisions 2026-11-28: mobile action bar kept (P3-14 DONE), 700 ms intro readiness window kept (P3-12/P3-16).
WWW stays v1.0.8 (`1a3e220`); develop v1.1.1 awaits a deployment approval.

Deployed 2026-11-28: WWW v1.1.1 (`65eef8f`), backup of v1.0.8 at private/backups/releases/public_html-20261127-200230.tgz.
