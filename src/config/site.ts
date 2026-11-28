/**
 * Central site configuration.
 *
 * Company facts: only values verified in public registers and confirmed by the owner
 * (docs/COMPANY-INFORMATION.md). null = not published. Never fill these with guesses.
 */
export type Lang = 'lt' | 'en' | 'ru';

export const LANGS: readonly Lang[] = ['lt', 'en', 'ru'];
export const DEFAULT_LANG: Lang = 'lt';

const env = import.meta.env;

export const site = {
  /** Production origin, no trailing slash. Set VITE_SITE_URL at build time. */
  url: (env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://www.stonava.lt',
  /** Only the owner-approved production build may be indexed. */
  allowIndexing: env.VITE_ALLOW_INDEXING === 'true',
  /** JSON POST endpoint for the inquiry form. Empty → form reports "not connected". */
  formEndpoint: /^(\/[^/]|https:\/\/)/.test((env.VITE_FORM_ENDPOINT as string | undefined) ?? '') ? (env.VITE_FORM_ENDPOINT as string) : '', // only '/path' or 'https://…'

  company: {
    legalName: 'UAB STONAVA',
    brandName: 'STONAVA',
    // primary contacts (form fallback, structured data, "Call" buttons): verified 2026-11-27 (rekvizitai.vz.lt) / owner
    phone: '+370 640 15551' as string | null,
    email: 'info@stonava.lt' as string | null,
    // all public contacts, shown one under another (owner 2026-11-28); the first entry is the primary one above
    phones: ['+370 640 15551', '+370 683 90736'],
    emails: ['info@stonava.lt', 'rokas@stonava.lt'],
    companyCode: '122040728' as string | null,
    vatCode: 'LT220407219' as string | null,
  },

  /**
   * Public profiles shown as circular icons (footer + contact). Owner decision 2026-11-27: show the icons now,
   * add the real URLs later. url null = icon visible but inactive ("soon"); never put a guessed URL here.
   * whatsapp: https://wa.me/37064015551 only if this number uses WhatsApp · google: Google Business Profile link.
   */
  social: [
    { id: 'facebook', icon: 'facebook', label: 'Facebook', url: null },
    { id: 'instagram', icon: 'instagram', label: 'Instagram', url: null },
    { id: 'google', icon: 'map', label: 'Google Maps', url: null },
    { id: 'whatsapp', icon: 'whatsapp', label: 'WhatsApp', url: null },
    { id: 'youtube', icon: 'youtube', label: 'YouTube', url: null },
    { id: 'rekvizitai', icon: 'link', label: 'Rekvizitai.lt', url: 'https://rekvizitai.vz.lt/imone/uab_stonava/' },
  ] as { id: string; icon: string; label: string; url: string | null }[],
} as const;

/** Privacy page per language. */
export const privacyPath = (lang: Lang) => (lang === DEFAULT_LANG ? '/privatumas/' : `/${lang}/privacy/`);
export const isPrivacyPath = (pathname: string) => /\/(privatumas|privacy)\/?$/.test(pathname);

/** URL path for a language version. LT is served from the root. */
export const langPath = (lang: Lang) => (lang === DEFAULT_LANG ? '/' : `/${lang}/`);

export function langFromPath(pathname: string): Lang {
  const seg = pathname.split('/').filter(Boolean)[0];
  return (LANGS as readonly string[]).includes(seg) ? (seg as Lang) : DEFAULT_LANG;
}

/** Real social profiles only (owner v1.1.14: no inactive icons). Rekvizitai.lt is a company record → shown with the
 *  company details, not here. The footer "Follow us" row appears automatically once at least one URL is filled in. */
export const socialProfiles = () => site.social.filter((x) => x.url && x.id !== 'rekvizitai');

/** Clickable contact hrefs (single source for every contact block). */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;
export const mailHref = (email: string) => `mailto:${email}`;
