import { SECTION_IDS } from '../config/sections';
import { Lockup } from '../components/Logo';
import { Icon } from '../components/Icon';
import { SocialLinks } from '../components/SocialLinks';
import { langPath, privacyPath, site } from '../config/site';
import { useI18n } from '../i18n';
import { SERVICE_IDS, servicePath } from '../config/servicePages';

export function Footer() {
  const { t, lang } = useI18n();
  const year = new Date().getFullYear();
  const c = site.company;
  const d = t.contact.details;
  const home = langPath(lang);
  const rekvizitai = site.social.find((s) => s.id === 'rekvizitai')?.url;
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Lockup className="site-footer__logo" />
          <p>{t.footer.tagline}</p>
          <div>
            <h2 className="site-footer__title">{t.footer.followTitle}</h2>
            <SocialLinks className="social--compact" />
          </div>
        </div>

        <div>
          <h2 className="site-footer__title">{c.legalName}</h2>
          <p className="site-footer__legal">
            {c.companyCode && <>{d.code} {c.companyCode}<br /></>}
            {c.vatCode && <>{d.vat} {c.vatCode}</>}
            {rekvizitai && (
              <>
                <br />
                <a href={rekvizitai} target="_blank" rel="noopener noreferrer">Rekvizitai.lt ↗</a>
              </>
            )}
          </p>
        </div>

        <div>
          <h2 className="site-footer__title">{t.footer.contactsTitle}</h2>
          <ul className="site-footer__contacts">
            {c.phone && (
              <li>
                <Icon name="phone" size={18} />
                <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>
              </li>
            )}
            {c.email && (
              <li>
                <Icon name="email" size={18} />
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
            )}
          </ul>
        </div>

        <nav aria-labelledby="footer-nav-title">
          <h2 className="site-footer__title" id="footer-nav-title">{t.footer.navTitle}</h2>
          <ul className="site-footer__links">
            {/* service pages collapsed under "Paslaugos" (owner): opens on click, no JS; links stay in the HTML for crawlers */}
            <li>
              <details className="site-footer__group">
                <summary>
                  {t.nav.services}
                </summary>
                <ul>
                  {SERVICE_IDS.map((id) => (
                    <li key={id} className="site-footer__sub"><a href={servicePath(id, lang)}>{t.services.items.find((s) => s.id === id)?.title}</a></li>
                  ))}
                </ul>
              </details>
            </li>
            <li><a href={`${home}#${SECTION_IDS.about}`}>{t.nav.about}</a></li>
            <li><a href={`${home}#${SECTION_IDS.work}`}>{t.nav.work}</a></li>
            <li><a href={`${home}#${SECTION_IDS.contact}`}>{t.nav.contact}</a></li>
          </ul>
        </nav>
      </div>

      <div className="container site-footer__bottom">
        <p>© {year} {c.legalName}. {t.footer.rights}</p>
        <div className="site-footer__meta">
          <a href={privacyPath(lang)}>{t.footer.privacyTitle}</a>
          <span className="site-footer__sep" aria-hidden="true" />
          <span>{t.footer.cookies}</span>
          <a className="site-footer__top" href="#main">
            <Icon name="arrow-up" size={18} />
            <span className="visually-hidden">{t.a11y.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
