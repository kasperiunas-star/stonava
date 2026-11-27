import { DEFAULT_LANG, LANGS, langPath, privacyPath, site, type Lang } from './config/site';
import { privacy } from './i18n/privacy';
import { dictionaries } from './i18n/dictionaries';
import { HERO_IMAGE } from './config/media';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const OG_LOCALE: Record<Lang, string> = { lt: 'lt_LT', en: 'en_GB', ru: 'ru_RU' };

/** <head> tags for a language version of the landing page. */
export function headTags(lang: Lang): string {
  const t = dictionaries[lang];
  const url = site.url + langPath(lang);
  const og = `${site.url}/og/stonava.jpg`;
  const tags = [
    `<title>${esc(t.meta.title)}</title>`,
    `<meta name="description" content="${esc(t.meta.description)}" />`,
    `<meta name="robots" content="${site.allowIndexing ? 'index, follow' : 'noindex, nofollow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${site.url + langPath(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${site.url + langPath(DEFAULT_LANG)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="STONAVA" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(t.meta.ogAlt)}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...['part-lower', 'part-bronze', 'part-middle', 'part-upper', 'wordmark-registered'].map((f) => `<link rel="preload" as="image" href="/stonava/logo/${f}.webp" />`),
    `<link rel="preload" as="image" media="(min-width: 651px)" href="${HERO_IMAGE}-1280.webp" imagesrcset="${[640, 960, 1280, 1672].map((w) => `${HERO_IMAGE}-${w}.webp ${w}w`).join(", ")}" imagesizes="100vw" fetchpriority="high" />`,
    `<link rel="preload" as="image" media="(max-width: 650px)" href="${HERO_IMAGE}-mobile-560.webp" imagesrcset="${HERO_IMAGE}-mobile-560.webp 560w, ${HERO_IMAGE}-mobile-800.webp 800w" imagesizes="145vw" fetchpriority="high" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(lang))}</script>`,
  ];
  return tags.join('\n    ');
}

/** Only verified facts: legal name, brand, URL, logo. Contacts/address are added once confirmed. */
function structuredData(lang: Lang) {
  // Only verified facts (docs/COMPANY-INFORMATION.md). Type stays Organization: GeneralContractor/LocalBusiness
  // expects a public address, which the owner has not approved for publication.
  const c = site.company;
  const t = dictionaries[lang];
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: c.brandName,
    legalName: c.legalName,
    description: t.meta.description,
    url: site.url + '/',
    logo: `${site.url}/brand/stonava-mark-512.png`,
    image: `${site.url}/og/stonava.jpg`,
  };
  if (c.companyCode) org.identifier = { '@type': 'PropertyValue', propertyID: 'LT company code', value: c.companyCode };
  if (c.vatCode) org.vatID = c.vatCode;
  if (c.email) org.email = c.email;
  if (c.phone) org.telephone = c.phone;
  if (c.phone || c.email) {
    org.contactPoint = {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      ...(c.phone && { telephone: c.phone }),
      ...(c.email && { email: c.email }),
      availableLanguage: ['lt', 'en', 'ru'],
    };
  }
  const sameAs = site.social.map((x) => x.url).filter(Boolean);
  if (sameAs.length) org.sameAs = sameAs;
  return org;
}

export function notFoundHead(lang: Lang): string {
  const t = dictionaries[lang];
  return [`<title>${esc(t.meta.notFoundTitle)}</title>`, `<meta name="robots" content="noindex" />`].join('\n    ');
}

export function privacyHead(lang: Lang): string {
  const p = privacy[lang];
  const url = site.url + privacyPath(lang);
  return [
    `<title>${esc(p.metaTitle)}</title>`,
    `<meta name="description" content="${esc(p.metaDescription)}" />`,
    `<meta name="robots" content="${site.allowIndexing ? 'index, follow' : 'noindex, nofollow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${site.url + privacyPath(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${site.url + privacyPath(DEFAULT_LANG)}" />`,
  ].join('\n    ');
}
