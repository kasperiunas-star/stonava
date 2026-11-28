import { hydrateRoot, createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './styles/index.css';
import { App, NotFound, Privacy, Service } from './App';
import { serviceFromPath } from './config/servicePages';
import { servicePages } from './i18n/servicePages';
import { isPrivacyPath, langFromPath } from './config/site';
import { privacy } from './i18n/privacy';
import { dictionaries } from './i18n/dictionaries';

// last-visit time for the intro replay rule (5 working days) (pages without the intro gate, e.g. privacy, also count as a visit)
try {
  localStorage.setItem('stonava-last-visit', String(Date.now()));
} catch {
  /* storage unavailable: the intro simply never plays */
}

const container = document.getElementById('root')!;
const isNotFound = document.body.dataset.page === '404';
const lang = langFromPath(location.pathname);
const ssrLang = document.documentElement.lang;
const isPrivacy = !isNotFound && isPrivacyPath(location.pathname);
const service = !isNotFound && !isPrivacy ? serviceFromPath(location.pathname) : null;
const app = isNotFound ? <NotFound lang={lang} /> : isPrivacy ? <Privacy lang={lang} /> : service ? <Service lang={service.lang} id={service.id} /> : <App lang={lang} />;

if (container.firstElementChild && lang === ssrLang) {
  hydrateRoot(container, app);
} else {
  // dev server (no prerender) or a 404 under /en/… /ru/… served by the single 404.html
  container.textContent = '';
  document.documentElement.lang = lang;
  if (isNotFound) document.title = dictionaries[lang].meta.notFoundTitle;
  else if (isPrivacy) document.title = privacy[lang].metaTitle;
  else if (service) document.title = servicePages[service.lang][service.id].metaTitle;
  else if (!document.title) document.title = dictionaries[lang].meta.title;
  createRoot(container).render(app);
}
