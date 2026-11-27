/**
 * Central site configuration.
 *
 * Company facts are intentionally `null` until the owner confirms them
 * (see docs/COMPANY-INFORMATION.md and docs/OWNER-BACKLOG.md). Public registers list a
 * "UAB STONAVA" whose activity is car parking/storage, so registry data is NOT copied here
 * until the owner confirms which legal entity operates this website. Components render a clearly marked placeholder
 * for null values and structured data omits them. Never fill these with guesses.
 */
export type Lang = 'lt' | 'en' | 'ru';

export const LANGS: readonly Lang[] = ['lt', 'en', 'ru'];
export const DEFAULT_LANG: Lang = 'lt';

const env = import.meta.env;

export const site = {
  /** Production origin, no trailing slash. Set VITE_SITE_URL at build time. */
  url: (env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://www.example.com',
  /** Only the owner-approved production build may be indexed. */
  allowIndexing: env.VITE_ALLOW_INDEXING === 'true',
  /** JSON POST endpoint for the inquiry form. Empty → form reports "not connected". */
  formEndpoint: (env.VITE_FORM_ENDPOINT as string | undefined) || '',

  company: {
    legalName: 'UAB STONAVA',
    brandName: 'STONAVA',
    // ---- awaiting owner confirmation ----
    phone: null as string | null,
    email: null as string | null,
    companyCode: null as string | null,
    vatCode: null as string | null,
  },
} as const;

/** URL path for a language version. LT is served from the root. */
export const langPath = (lang: Lang) => (lang === DEFAULT_LANG ? '/' : `/${lang}/`);

export function langFromPath(pathname: string): Lang {
  const seg = pathname.split('/').filter(Boolean)[0];
  return (LANGS as readonly string[]).includes(seg) ? (seg as Lang) : DEFAULT_LANG;
}
