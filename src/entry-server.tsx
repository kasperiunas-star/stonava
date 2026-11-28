/* eslint-disable react-refresh/only-export-components -- server entry, not hot-reloaded */
import { renderToString } from 'react-dom/server';
import { App, NotFound, Privacy, Service } from './App';
import { SERVICE_IDS, servicePath, type ServiceId } from './config/servicePages';
import { LANGS, langPath, privacyPath, site, type Lang } from './config/site';
import { headTags, notFoundHead, privacyHead, serviceHead } from './seo';

export { LANGS, langPath, privacyPath, site, SERVICE_IDS, servicePath };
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

export function renderService(lang: Lang, id: ServiceId) {
  return { html: renderToString(<Service lang={lang} id={id} />), head: serviceHead(lang, id) };
}
