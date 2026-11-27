import type { Lang } from '../config/site';
import lt, { type Dictionary } from './lt';
import en from './en';
import ru from './ru';

export const dictionaries: Record<Lang, Dictionary> = { lt, en, ru };

/** Native language names for the selector. */
export const LANG_LABELS: Record<Lang, { short: string; name: string }> = {
  lt: { short: 'LT', name: 'Lietuvių' },
  en: { short: 'EN', name: 'English' },
  ru: { short: 'RU', name: 'Русский' },
};
