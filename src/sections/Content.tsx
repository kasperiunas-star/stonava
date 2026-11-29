import { useEffect, useRef, useState } from 'react';
import { SECTION_IDS, SELECT_SERVICE_EVENT } from '../config/sections';
import { useI18n } from '../i18n';
import { ABOUT_IMAGE, SERVICE_IMAGES, WORK_IMAGES } from '../config/media';
import { Icon, type IconName } from '../components/Icon';
import { ProcessIllustration } from '../components/ProcessIllustration';
import { servicePath, type ServiceId } from '../config/servicePages';

const srcset = (base: string) => `${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1200.webp 1200w`;

export function Photo({ base, alt, sizes, className }: { base: string; alt: string; sizes: string; className?: string }) {
  return (
    <img
      className={className}
      src={`${base}-800.webp`}
      srcSet={srcset(base)}
      sizes={sizes}
      width={1200}
      height={675}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

export function About() {
  const { t } = useI18n();
  return (
    <section className="section about" id={SECTION_IDS.about} aria-labelledby="about-title">
      <div className="container about__grid">
        <figure className="about__media frame">
          <Photo base={ABOUT_IMAGE} alt={t.about.imageAlt} sizes="(max-width: 899px) 100vw, 50vw" />
        </figure>
        <div className="about__text">
          <p className="eyebrow"><span className="eyebrow__num" aria-hidden="true">02</span>{t.about.eyebrow}</p>
          <h2 id="about-title">{t.about.title}</h2>
          <div className="about__body">
            {t.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="about__aside" aria-labelledby="about-audience-title">
          <h3 className="about__audience-title" id="about-audience-title">{t.about.audienceTitle}</h3>
          <ul className="about__audience">
            {t.about.audience.map((a) => (
              <li key={a.label}>
                <Icon name={a.icon as IconName} size={28} />
                <span>{a.label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

/** Service-direction drawings [file, width, height] — cut from one approved mock-up (shared scale). */
const SERVICE_ART: [string, number, number][] = [
  ['01-statyba', 326, 152],
  ['02-remontas', 245, 153],
  ['03-apdaila', 290, 173],
];

export function Services() {
  const { t, lang } = useI18n();
  return (
    <section className="section services" id={SECTION_IDS.services} aria-labelledby="services-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div>
            <p className="eyebrow"><span className="eyebrow__num" aria-hidden="true">01</span>{t.services.eyebrow}</p>
            <h2 id="services-title">{t.services.title}</h2>
          </div>
          <p className="section-head__lead">{t.services.lead}</p>
          {/* three service-direction drawings (decorative), fading bronze base line in CSS — desktop ≥1200 only, lazy */}
          <div className="services__art" aria-hidden="true">
            {SERVICE_ART.map(([file, w, h], i) => (
              <img key={file} className={`services__art-img services__art-img--${i + 1}`} src={`/stonava/services/${file}.webp`} alt="" width={w} height={h} loading="lazy" decoding="async" />
            ))}
          </div>
        </header>
        <div className="services__list">
          {t.services.items.map((s) => (
            <article className="service" key={s.id} id={`service-${s.id}`}>
              <figure className="service__media frame">
                <Photo base={SERVICE_IMAGES[s.id]} alt={s.imageAlt} sizes="(max-width: 899px) 100vw, 33vw" />
              </figure>
              <div className="service__body">
                <div className="service__head">
                  <Icon name={s.icon as IconName} size={40} variant="metal" className="service__icon" />
                  <h3 className="service__title">{s.title}</h3>
                </div>
                <p className="service__text">{s.text}</p>
                <ul className="service__scope">
                  {s.scope.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="service__links">
                <a className="service__detail" href={servicePath(s.id as ServiceId, lang)}>
                  {t.services.detail} <span className="visually-hidden">– {s.title}</span>
                </a>
                <a className="service__more" href={`#${SECTION_IDS.contact}`} aria-label={`${t.services.more}: ${s.title}`}
                  onClick={() => window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: s.id }))}
                >
                  <span>{t.services.more}</span>
                  <Icon name="arrow-right" size={18} />
                </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Bronze line icons [file, source width, source height] — cut from one approved mock-up, so they share one scale. */
const WORK_ICONS: [string, number, number][] = [
  ['01-tiles', 157, 84],
  ['02-notched-trowel', 133, 88],
  ['03-wall', 142, 107],
  ['04-paint-roller', 129, 95],
  ['05-ceiling-lighting', 202, 102],
  ['06-roof-tiles', 181, 79],
];

export function Work() {
  const { t } = useI18n();
  const items = Object.keys(WORK_IMAGES)
    .map((id) => ({ p: t.work.items.find((x) => x.id === id), img: WORK_IMAGES[id] }))
    .filter((x): x is { p: (typeof t.work.items)[number]; img: (typeof WORK_IMAGES)[string] } => !!x.p && !!x.img);
  // phones (< 768 px): the list becomes a horizontal swipe strip (CSS scroll-snap); the dots show the position
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const ul = listRef.current;
    if (!ul) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const first = ul.firstElementChild as HTMLElement | null;
        if (!first) return;
        const step = first.offsetWidth + parseFloat(getComputedStyle(ul).columnGap || '0');
        const atEnd = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 4;
        setActive(atEnd ? ul.children.length - 1 : Math.round(ul.scrollLeft / step));
      });
    };
    ul.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      ul.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const goTo = (i: number) => {
    const el = listRef.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
  };
  return (
    <section className="section work" id={SECTION_IDS.work} aria-labelledby="work-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div>
            <p className="eyebrow"><span className="eyebrow__num" aria-hidden="true">03</span>{t.work.eyebrow}</p>
            <h2 id="work-title">{t.work.title}</h2>
          </div>
          {/* bronze icon composition (decorative): six icons, evenly spaced, no lines (owner) — desktop only, lazy */}
          <div className="work__tools" aria-hidden="true">
            {WORK_ICONS.map(([file, w, h], i) => (
                <img key={file} className={`work__tool work__tool--${i + 1}`} src={`/stonava/work/icons/${file}.webp`} alt="" width={w} height={h} loading="lazy" decoding="async" />
            ))}
          </div>
          <p className="gallery__swipe" aria-hidden="true">
            {t.work.swipe} <Icon name="arrow-right" size={16} />
          </p>
        </header>
        <ul className="gallery" ref={listRef} tabIndex={0} aria-label={t.work.gallery}>
          {items.map(({ p, img }) => (
            <li className="gallery__item" key={p.id}>
              <figure>
                <div className="gallery__media frame">
                  <Photo base={img.base} alt={p.alt} sizes="(max-width: 767px) 74vw, (max-width: 1099px) 33vw, 16vw" />
                </div>
                <figcaption className="gallery__title">{p.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="gallery__dots">
          {items.map(({ p }, i) => (
            <button
              key={p.id}
              type="button"
              className={i === active ? 'is-active' : undefined}
              aria-label={t.work.slide.replace('{i}', String(i + 1)).replace('{n}', String(items.length))}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const { t } = useI18n();
  return (
    <section className="section process" id={SECTION_IDS.process} aria-labelledby="process-title">
      <div className="container">
        <header className="section-head process__head-row">
          <div>
            <p className="eyebrow"><span className="eyebrow__num" aria-hidden="true">04</span>{t.process.eyebrow}</p>
            <h2 id="process-title">{t.process.title}</h2>
          </div>
          <ProcessIllustration />
        </header>
        <ol className="process__list">
          {t.process.steps.map((s, i) => (
            <li className="process__step" key={s.title}>
              <div className="process__head" aria-hidden="true">
                <span className="process__frame">
                  <Icon name={s.icon as IconName} size={24} />
                </span>
                {i < t.process.steps.length - 1 && (
                  <span className="process__link">
                    <Icon name="arrow-right" size={16} />
                  </span>
                )}
              </div>
              <h3 className="process__title">
                <span className="process__num">{i + 1}.</span> {s.title}
              </h3>
              <p className="process__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
