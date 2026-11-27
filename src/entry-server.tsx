/* eslint-disable react-refresh/only-export-components -- server entry, not hot-reloaded */
import { renderToString } from 'react-dom/server';
import { App, NotFound, Privacy } from './App';
import { LANGS, langPath, privacyPath, site, type Lang } from './config/site';
import { headTags, notFoundHead, privacyHead } from './seo';

export { LANGS, langPath, privacyPath, site };
export type { Lang };

export function render(lang: Lang) {
  return { html: renderToString(<App lang={lang} />), head: headTags(lang) };
}

export function render404(lang: Lang) {
  return { html: renderToString(<NotFound lang={lang} />), head: notFoundHead(lang) };
}

export function renderPrivacy(lang: Lang) {
  return { html: renderToString(<Privacy lang={lang} />), head: privacyHead(lang) };
}
