import { Header } from './components/Header';
import { I18nProvider, useI18n } from './i18n';
import type { Lang } from './config/site';
import { langPath, privacyPath } from './config/site';
import { PrivacyPage } from './sections/PrivacyPage';
import { ServicePage } from './sections/ServicePage';
import { servicePath, type ServiceId } from './config/servicePages';
import { Hero } from './sections/Hero';
import { About, Process, Services, Work } from './sections/Content';
import { IconDefs } from './components/Icon';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Lockup } from './components/Logo';
import { MobileActions } from './components/MobileActions';

function SkipLink() {
  const { t } = useI18n();
  return (
    <a className="skip-link" href="#main">
      {t.a11y.skipToContent}
    </a>
  );
}

export function App({ lang }: { lang: Lang }) {
  return (
    <I18nProvider lang={lang}>
      <IconDefs />
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <About />
        <Work />
        <Process />
        <Contact />
      </main>
      <Footer />
      <MobileActions />
    </I18nProvider>
  );
}

function NotFoundContent() {
  const { t, lang } = useI18n();
  return (
    <main id="main" className="not-found">
      <div className="not-found__inner container">
        <a href={langPath(lang)} className="not-found__brand" aria-label={t.a11y.home}>
          <Lockup />
        </a>
        <p className="not-found__code" aria-hidden="true">{t.notFound.code}</p>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <a className="btn btn--primary" href={langPath(lang)}>
          {t.notFound.back}
        </a>
      </div>
    </main>
  );
}

export function NotFound({ lang }: { lang: Lang }) {
  return (
    <I18nProvider lang={lang}>
      <NotFoundContent />
    </I18nProvider>
  );
}

export function Privacy({ lang }: { lang: Lang }) {
  return (
    <I18nProvider lang={lang}>
      <IconDefs />
      <SkipLink />
      <Header langHref={privacyPath} />
      <main id="main" tabIndex={-1} className="legal-page">
        <PrivacyPage />
      </main>
      <Footer />
    </I18nProvider>
  );
}

export function Service({ lang, id }: { lang: Lang; id: ServiceId }) {
  return (
    <I18nProvider lang={lang}>
      <IconDefs />
      <SkipLink />
      <Header langHref={(l) => servicePath(id, l)} />
      <main id="main" tabIndex={-1} className="svc-page">
        <ServicePage id={id} />
      </main>
      <Footer />
      <MobileActions />
    </I18nProvider>
  );
}
