import { createContext, useContext, type ReactNode } from 'react';
import type { Lang } from '../config/site';
import lt, { type Dictionary } from './lt';
import { dictionaries } from './dictionaries';


interface I18nValue {
  lang: Lang;
  t: Dictionary;
}

const I18nContext = createContext<I18nValue>({ lang: 'lt', t: lt });

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <I18nContext.Provider value={{ lang, t: dictionaries[lang] }}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = () => useContext(I18nContext);
