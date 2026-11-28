import { useEffect, useState } from 'react';
import { langPath, site } from '../config/site';
import { SECTION_IDS } from '../config/sections';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

/**
 * Phones/tablets (< 900 px): a slim bottom bar with "Call" and "Enquiry" once the HERO (with its own CTAs) has
 * scrolled away; hidden again while the contact section or the footer is visible. Fixed position → no layout shift.
 * Not rendered on desktop (CSS) and absent without JavaScript (the page keeps its normal CTAs).
 */
export function MobileActions() {
  const { t, lang } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero');
    const ends = [document.getElementById(SECTION_IDS.contact), document.querySelector('.site-footer')].filter(Boolean) as Element[];
    if (!hero || !('IntersectionObserver' in window)) return;
    const state = { heroVisible: true, endVisible: false };
    const update = () => setShow(!state.heroVisible && !state.endVisible);
    const heroIo = new IntersectionObserver(([e]) => {
      state.heroVisible = e.isIntersecting;
      update();
    }, { threshold: 0.05 });
    const visibleEnds = new Set<Element>();
    const endIo = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visibleEnds.add(e.target);
        else visibleEnds.delete(e.target);
      }
      state.endVisible = visibleEnds.size > 0;
      update();
    });
    heroIo.observe(hero);
    ends.forEach((el) => endIo.observe(el));
    return () => {
      heroIo.disconnect();
      endIo.disconnect();
    };
  }, []);

  if (!site.company.phone) return null;
  return (
    <div className={`mobile-actions${show ? ' is-visible' : ''}`} aria-hidden={!show} inert={!show}>
      <a className="btn btn--ghost mobile-actions__btn" href={`tel:${site.company.phone.replace(/\s/g, '')}`}>
        <Icon name="phone" size={18} />
        {t.hero.call}
      </a>
      <a className="btn btn--primary mobile-actions__btn" href={`${langPath(lang)}#${SECTION_IDS.contact}`}>
        {t.mobileActions.enquiry}
        <Icon name="arrow-right" size={18} />
      </a>
    </div>
  );
}
