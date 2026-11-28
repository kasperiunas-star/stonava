import { LANGS, type Lang } from './site';

/** Dedicated service pages (SEO, owner 2026-11-28). The ids match the service cards and the form's service values. */
export const SERVICE_IDS = ['statyba', 'remontas', 'apdaila'] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

const SLUGS: Record<ServiceId, Record<Lang, string>> = {
  statyba: { lt: 'paslaugos/statyba', en: 'en/services/construction', ru: 'ru/uslugi/stroitelstvo' },
  remontas: { lt: 'paslaugos/remontas', en: 'en/services/renovation', ru: 'ru/uslugi/remont' },
  apdaila: { lt: 'paslaugos/apdaila', en: 'en/services/finishing', ru: 'ru/uslugi/otdelka' },
};

/** URL path of a service page, e.g. "/paslaugos/statyba/", "/en/services/construction/". */
export const servicePath = (id: ServiceId, lang: Lang) => `/${SLUGS[id][lang]}/`;

/** Service page addressed by a pathname (language + id), or null. */
export function serviceFromPath(pathname: string): { id: ServiceId; lang: Lang } | null {
  const p = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
  for (const id of SERVICE_IDS) for (const lang of LANGS) if (SLUGS[id][lang] === p) return { id, lang };
  return null;
}

