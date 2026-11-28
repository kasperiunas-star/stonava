import { useEffect, useRef, useState } from 'react';
import { LANGS, langPath, type Lang } from '../config/site';
import { SECTION_IDS } from '../config/sections';
import { useI18n } from '../i18n';
import { LANG_LABELS } from '../i18n/dictionaries';
import { Icon } from './Icon';
import { Lockup } from './Logo';

export function Header({ langHref = langPath }: { langHref?: (l: Lang) => string } = {}) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState('');

  // active section indicator (home page only; no effect where the sections do not exist)
  useEffect(() => {
    const ids = [SECTION_IDS.services, SECTION_IDS.about, SECTION_IDS.work, SECTION_IDS.process, SECTION_IDS.contact];
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (!els.length || !('IntersectionObserver' in window)) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        const best = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
        // the process section belongs to "Darbai/Our work" in the navigation
        setActive(best && best[1] > 0 ? (best[0] === SECTION_IDS.process ? SECTION_IDS.work : best[0]) : '');
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 900px)');
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    document.documentElement.classList.add('nav-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
      document.documentElement.classList.remove('nav-open');
    };
  }, [open]);

  const links = [
    // same order as the sections on the page
    { id: SECTION_IDS.services, label: t.nav.services },
    { id: SECTION_IDS.about, label: t.nav.about },
    { id: SECTION_IDS.work, label: t.nav.work },
    { id: SECTION_IDS.contact, label: t.nav.contact },
  ];

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="site-header__inner container">
        <a className="site-header__brand" href={langPath(lang)} aria-label={t.a11y.home}>
          <Lockup />
        </a>

        <nav className="site-nav" id="site-nav" aria-label={t.a11y.mainNav}>
          <ul className="site-nav__list">
            {links.map((l) => (
              <li key={l.id}>
                <a className={`site-nav__link${active === l.id ? ' is-active' : ''}`} href={`${langPath(lang)}#${l.id}`} aria-current={active === l.id ? 'location' : undefined} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="lang-switch" aria-label={t.a11y.language}>
            {LANGS.map((l) => (
              <li key={l}>
                <a
                  className="lang-switch__link"
                  href={langHref(l)}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === lang ? 'true' : undefined}
                  title={LANG_LABELS[l].name}
                >
                  <span aria-hidden="true">{LANG_LABELS[l].short}</span>
                  <span className="visually-hidden">{LANG_LABELS[l].name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
          <span className="visually-hidden">{open ? t.a11y.closeMenu : t.a11y.openMenu}</span>
        </button>
      </div>
    </header>
  );
}
