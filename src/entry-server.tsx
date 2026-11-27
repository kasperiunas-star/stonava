/* eslint-disable react-refresh/only-export-components -- server entry, not hot-reloaded */
import { renderToString } from 'react-dom/server';
import { App, NotFound } from './App';
import { LANGS, langPath, site, type Lang } from './config/site';
import { headTags, notFoundHead } from './seo';

export { LANGS, langPath, site };
export type { Lang };

export function render(lang: Lang) {
  return { html: renderToString(<App lang={lang} />), head: headTags(lang) };
}

export function render404(lang: Lang) {
  return { html: renderToString(<NotFound lang={lang} />), head: notFoundHead(lang) };
}
