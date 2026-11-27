import { SECTION_IDS } from '../config/sections';
import { Lockup } from '../components/Logo';
import { Icon } from '../components/Icon';
import { site } from '../config/site';
import { useI18n } from '../i18n';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  const c = site.company;
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Lockup className="site-footer__logo" />
          <p>{t.footer.tagline}</p>
        </div>
        <nav aria-labelledby="footer-nav-title">
          <h2 className="site-footer__title" id="footer-nav-title">{t.footer.navTitle}</h2>
          <ul className="site-footer__links">
            <li><a href={`#${SECTION_IDS.about}`}>{t.nav.about}</a></li>
            <li><a href={`#${SECTION_IDS.services}`}>{t.nav.services}</a></li>
            <li><a href={`#${SECTION_IDS.work}`}>{t.nav.work}</a></li>
            <li><a href={`#${SECTION_IDS.contact}`}>{t.nav.contact}</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="site-footer__title">{t.footer.companyTitle}</h2>
          <p>
            {c.legalName}
            {c.companyCode && <><br />{t.contact.details.code} {c.companyCode}</>}
            {c.vatCode && <><br />{t.contact.details.vat} {c.vatCode}</>}
            {c.phone && <><br /><a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a></>}
            {c.email && <><br /><a href={`mailto:${c.email}`}>{c.email}</a></>}
          </p>
        </div>
        <div>
          <h2 className="site-footer__title">{t.footer.privacyTitle}</h2>
          <p className="site-footer__small">{t.footer.privacy}</p>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>© {year} {c.legalName}. {t.footer.rights}</p>
        <p>{t.footer.illustrations}</p>
        <a className="site-footer__top" href="#main">
          <Icon name="arrow-up" size={18} />
          <span className="visually-hidden">{t.a11y.backToTop}</span>
        </a>
      </div>
    </footer>
  );
}
