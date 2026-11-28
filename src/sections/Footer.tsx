import { SECTION_IDS } from '../config/sections';
import { Lockup } from '../components/Logo';
import { Icon } from '../components/Icon';
import { SocialLinks } from '../components/SocialLinks';
import { ContactList } from '../components/ContactList';
import { langPath, privacyPath, site, socialProfiles } from '../config/site';
import { useI18n } from '../i18n';
import { SERVICE_IDS, servicePath } from '../config/servicePages';

/**
 * Footer (v1.1.14): three horizontal levels in normal document flow —
 *  1) four top-aligned columns: brand · company details · contacts · navigation (services open in place, <details>);
 *  2) social row: "Follow us" + icons on one line between two fading bronze hairlines;
 *  3) copyright / privacy / back to top.
 * Opening "Services" only grows level 1; levels 2–3 move down with it (no absolute positions, no fixed heights, no JS).
 */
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
        <div className="site-footer__col site-footer__brand">
          <Lockup className="site-footer__logo" />
          <p>{t.footer.tagline}</p>
        </div>

        <div className="site-footer__col">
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

        <div className="site-footer__col">
          <h2 className="site-footer__title">{t.footer.contactsTitle}</h2>
          <ul className="site-footer__contacts">
            <li>
              <Icon name="phone" size={18} />
              <ContactList kind="phone" />
            </li>
            <li>
              <Icon name="email" size={18} />
              <ContactList kind="email" />
            </li>
          </ul>
        </div>

        <nav className="site-footer__col" aria-labelledby="footer-nav-title">
          <h2 className="site-footer__title" id="footer-nav-title">{t.footer.navTitle}</h2>
          <ul className="site-footer__links">
            <li>
              <details className="site-footer__group">
                <summary>{t.nav.services}</summary>
                <ul className="site-footer__sublist">
                  {SERVICE_IDS.map((id) => (
                    <li key={id}><a href={servicePath(id, lang)}>{t.services.items.find((s) => s.id === id)?.title}</a></li>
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

      {socialProfiles().length > 0 && (
        <div className="container site-footer__social">
          <span className="site-footer__rule" aria-hidden="true" />
          <h2 className="site-footer__title site-footer__social-title">{t.footer.followTitle}</h2>
          <SocialLinks className="social--footer" />
          <span className="site-footer__rule" aria-hidden="true" />
        </div>
      )}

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
