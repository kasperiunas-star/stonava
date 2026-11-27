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
  formEndpoint: (env.VITE_FORM_ENDPOINT as string | undefined) || '',

  company: {
    legalName: 'UAB STONAVA',
    brandName: 'STONAVA',
    // verified 2026-11-27: rekvizitai.vz.lt/imone/uab_stonava (owner-provided source)
    phone: '+370 640 15551' as string | null,
    email: 'info@stonava.lt' as string | null, // owner-provided 2026-11-27 (mailbox at IV)
    companyCode: '122040728' as string | null,
    vatCode: 'LT220407219' as string | null,
  },
} as const;

/** URL path for a language version. LT is served from the root. */
export const langPath = (lang: Lang) => (lang === DEFAULT_LANG ? '/' : `/${lang}/`);

export function langFromPath(pathname: string): Lang {
  const seg = pathname.split('/').filter(Boolean)[0];
  return (LANGS as readonly string[]).includes(seg) ? (seg as Lang) : DEFAULT_LANG;
}
