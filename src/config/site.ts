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
    // verified 2026-11-27: rekvizitai.vz.lt/imone/uab_stonava (owner-provided source)
    phone: '+370 640 15551' as string | null,
    email: 'info@stonava.lt' as string | null, // owner-provided 2026-11-27 (mailbox at IV)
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

/** Real social profiles only (entries with a URL; Rekvizitai.lt is a company record, shown with the company details). */
export const socialProfiles = () => site.social.filter((s) => s.url && s.id !== 'rekvizitai');
