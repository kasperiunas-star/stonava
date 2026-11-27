import { hydrateRoot, createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './styles/index.css';
import { App, NotFound } from './App';
import { langFromPath } from './config/site';
import { dictionaries } from './i18n/dictionaries';

const container = document.getElementById('root')!;
const isNotFound = document.body.dataset.page === '404';
const lang = langFromPath(location.pathname);
const ssrLang = document.documentElement.lang;
const app = isNotFound ? <NotFound lang={lang} /> : <App lang={lang} />;

if (container.firstElementChild && lang === ssrLang) {
  hydrateRoot(container, app);
} else {
  // dev server (no prerender) or a 404 under /en/… /ru/… served by the single 404.html
  container.textContent = '';
  document.documentElement.lang = lang;
  if (isNotFound) document.title = dictionaries[lang].meta.notFoundTitle;
  else if (!document.title) document.title = dictionaries[lang].meta.title;
  createRoot(container).render(app);
}
