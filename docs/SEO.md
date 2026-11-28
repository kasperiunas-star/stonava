# SEO — status and owner action plan (2026-11-28, v1.1.7)

Service area confirmed by the owner: **Vilnius and the surrounding area**. No invented facts (years, project counts,
reviews, guarantees, prices) — CLAUDE.md.

## What the website already does (technical + on-page)
| Item | State |
|---|---|
| Pages | Landing LT `/`, EN `/en/`, RU `/ru/` + **9 service pages** (v1.1.7) + 3 privacy pages = 15 URLs in `sitemap.xml` |
| Service pages | LT `/paslaugos/{statyba,remontas,apdaila}/`, EN `/en/services/{construction,renovation,finishing}/`, RU `/ru/uslugi/{stroitelstvo,remont,otdelka}/` — own title (50–59 chars), description, H1 with "Vilnius", ~300–400 words: scope, process, price factors, what to prepare, where we work, enquiry CTA (form preselects the service via `?service=`), links to the other services |
| Titles / descriptions | unique per page and language, "Vilnius" in landing and service titles |
| hreflang | lt / en / ru + x-default on every page, also in the sitemap |
| canonical | absolute `https://www.stonava.lt/...`; bare domain and http redirect to it |
| Structured data | landing: Organization (legal name, company code, VAT, phone, e-mail, contact point, areaServed Vilnius, OfferCatalog → the 3 service pages, sameAs Rekvizitai.lt) + WebSite; service pages: Service (provider = Organization, areaServed, offer list) + BreadcrumbList. All JSON-LD valid. Type stays Organization (LocalBusiness expects a public address — not approved) |
| Internal links | service cards → "Plačiau"; footer navigation lists the 3 services; service pages link to each other and to the form |
| robots.txt | `Allow: /` + sitemap; 404 page `noindex` |
| Speed / quality (Lighthouse 12.8, 2026-11-28) | live landing: mobile 93 / desktop 100 performance, **SEO 100, accessibility 100, best practices 100**; service page mobile 95 / SEO 100 |
| Security headers | HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP |
| Social preview | Open Graph + Twitter card on all landing and service pages |

## Owner actions (free, in your own Google/Microsoft accounts) — in this order
1. **Google Search Console** (search.google.com/search-console) — the TXT record is already in DNS:
   - Property type **Domain** → `stonava.lt` → **Verify**.
   - Sitemaps → submit `https://www.stonava.lt/sitemap.xml`.
   - URL inspection → `https://www.stonava.lt/` → **Request indexing**; repeat for the three LT service pages.
2. **Google Business Profile** (business.google.com) — the biggest lever for "remontas Vilnius" searches and Maps:
   - Category e.g. "General contractor" / "Construction company"; add "Renovation"/"Home improvement" as secondary.
   - **Service-area business**: hide the address, service area = Vilnius + surrounding municipalities.
   - Phone +370 640 15551, website `https://www.stonava.lt/`, services = Statyba / Remontas / Apdaila (same texts).
   - Verification by Google (postcard/video/phone). Then send us the profile link → it goes into the Google Maps icon
     and the structured data (`sameAs`).
   - Ask satisfied customers for **real** Google reviews (never write them yourself).
3. **Bing Webmaster Tools** (bing.com/webmasters) → "Import from Google Search Console" (2 min). Also covers
   DuckDuckGo, Yahoo, Copilot / ChatGPT search.
4. **Directories with a link** (free, Lithuanian): Rekvizitai.lt (add the website URL to the company record),
   1588.lt, Paslaugos.lt / Kainos.lt style catalogues, Google Maps (via Business Profile). Same name, phone and
   website everywhere (NAP consistency).
5. **Social profiles**: when Facebook / Instagram exist, send the URLs → icons become active and are added to `sameAs`.
6. **Real project photos** (with the customer's permission): later a "Atlikti darbai" page — the strongest content for
   both trust and search. Only real projects; before/after only from the same viewpoint.

## Free monitoring tools
| Tool | Use |
|---|---|
| Google Search Console | indexing, queries, clicks, errors — check monthly |
| PageSpeed Insights (pagespeed.web.dev) | speed / Core Web Vitals |
| Rich Results Test (search.google.com/test/rich-results) | structured data |
| Ahrefs Webmaster Tools (free with GSC verification) | technical audit, backlinks |
| securityheaders.com, ssllabs.com/ssltest | headers (A/A+), TLS |
| mail-tester.com, mxtoolbox.com | e-mail deliverability (SPF/DKIM/DMARC) |
| Bing Webmaster Tools | Bing index + SEO reports |

## What we deliberately did not do
- No FAQ schema / FAQ blocks with invented answers; no review stars; no fake locations or city doorway pages.
- No LocalBusiness/GeneralContractor with an address (not approved for publication).
- No analytics/cookies (owner rule) — Search Console gives search data without tracking visitors.
