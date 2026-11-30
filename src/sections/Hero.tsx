import { useLayoutEffect, useRef } from 'react';
import { mountMonolith } from '../hero/monolithMotion';
import { Icon } from '../components/Icon';
import { SECTION_IDS } from '../config/sections';
import { HERO_IMAGE } from '../config/media';
import { useI18n } from '../i18n';
import { site } from '../config/site';

const LOGO = '/stonava/logo';
/** Stacking order of the registered layers — identical to v1.4. */
const PIECES = ['lower', 'bronze', 'middle', 'upper'] as const;
const srcSet = (base: string) => [640, 960, 1280, 1672].map((w) => `${base}-${w}.webp ${w}w`).join(', ');

export function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // Prerendered pages: src/hero/boot.ts already started the intro before React loaded — keep that instance.
    if (!ref.current || window.__stonavaMonolith) return;
    // dev / client-only render: mount here. ?intro=on replays, ?intro=off shows the static final HERO.
    const replay = /[?&]intro=on\b/.test(location.search);
    const off = /[?&]intro=off\b/.test(location.search);
    const m = mountMonolith(ref.current, { replay, manual: off, navSelector: '.site-header' });
    window.__stonavaMonolith = m;
    return () => {
      m.destroy();
      window.__stonavaMonolith = undefined;
    };
  }, []);

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero__stone" aria-hidden="true" />
      <picture className="hero__building" aria-hidden="true">
        <source media="(max-width: 650px)" srcSet={`${HERO_IMAGE}-mobile-560.webp 560w, ${HERO_IMAGE}-mobile-800.webp 800w`} sizes="145vw" />
        <img
          src={`${HERO_IMAGE}-1280.webp`}
          srcSet={srcSet(HERO_IMAGE)}
          sizes="100vw"
          width={1672}
          height={941}
          alt=""
          fetchPriority="high"
          // no decoding="async": while transparent Chrome would defer the decode and the photo would pop in at the end
          decoding="sync"
        />
      </picture>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__logo" data-monolith-logo role="img" aria-label="STONAVA">
          {PIECES.map((part) => (
            <span key={part} className="hero__piece" data-piece={part}>
              {/* the logo is what the intro waits for, so it loads before the photo (revealed from ~3 s) */}
              <img data-face src={`${LOGO}/part-${part}.webp`} alt="" width={740} height={255} fetchPriority="high" />
            </span>
          ))}
          <img data-divider src={`${LOGO}/divider-registered.webp`} alt="" width={740} height={255} fetchPriority="high" />
          <img data-wordmark src={`${LOGO}/wordmark-registered.webp`} alt="" width={740} height={255} fetchPriority="high" />
          <i className="hero__flash" aria-hidden="true" />
        </div>

        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            <span className="visually-hidden">STONAVA — </span>
            {t.hero.titleLead} <span className="accent">{t.hero.titleAccent}</span>
          </h1>
          <p className="hero__lead">{t.hero.lead}</p>
          <div className="hero__actions">
            <a className="btn btn--primary btn--lg hero__cta" data-primary-cta href={`#${SECTION_IDS.contact}`}>
              {t.hero.cta}
              <Icon name="arrow-right" size={22} />
            </a>
            {site.company.phone && (
              <a className="btn btn--ghost btn--lg hero__call" href={`tel:${site.company.phone.replace(/\s/g, '')}`}>
                <Icon name="phone" size={20} />
                {t.hero.call}
              </a>
            )}
          </div>
        </div>
      </div>

      <a className="hero__scroll" href={`#${SECTION_IDS.about}`}>
        <span className="visually-hidden">{t.a11y.scrollDown}</span>
        <svg viewBox="0 0 22 48" fill="none" aria-hidden="true">
          <rect x="3" y="1" width="16" height="25" rx="8" stroke="currentColor" />
          <path d="M11 7v4M3 32l8 7 8-7M3 40l8 7 8-7" stroke="currentColor" />
        </svg>
      </a>
      <button type="button" className="hero__skip" data-skip hidden>
        {t.a11y.skipIntro}
      </button>
    </section>
  );
}
