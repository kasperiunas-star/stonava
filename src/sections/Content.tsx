import { SECTION_IDS, SELECT_SERVICE_EVENT } from '../config/sections';
import { useI18n } from '../i18n';
import { ABOUT_IMAGE, SERVICE_IMAGES, WORK_IMAGES } from '../config/media';
import { Icon, type IconName } from '../components/Icon';
import { ProcessIllustration } from '../components/ProcessIllustration';

const srcset = (base: string) => `${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1200.webp 1200w`;

function Photo({ base, alt, sizes, className }: { base: string; alt: string; sizes: string; className?: string }) {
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

export function Services() {
  const { t } = useI18n();
  return (
    <section className="section services" id={SECTION_IDS.services} aria-labelledby="services-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div>
            <p className="eyebrow"><span className="eyebrow__num" aria-hidden="true">01</span>{t.services.eyebrow}</p>
            <h2 id="services-title">{t.services.title}</h2>
          </div>
          <p className="section-head__lead">{t.services.lead}</p>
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
                <a className="service__more" href={`#${SECTION_IDS.contact}`} aria-label={`${t.services.more}: ${s.title}`}
                  onClick={() => window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: s.id }))}
                >
                  <span>{t.services.more}</span>
                  <Icon name="arrow-right" size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  const { t } = useI18n();
  return (
    <section className="section work" id={SECTION_IDS.work} aria-labelledby="work-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div>
            <p className="eyebrow"><span className="eyebrow__num" aria-hidden="true">03</span>{t.work.eyebrow}</p>
            <h2 id="work-title">{t.work.title}</h2>
          </div>
        </header>
        <ul className="gallery">
          {Object.keys(WORK_IMAGES).map((id) => {
            const p = t.work.items.find((x) => x.id === id);
            const img = WORK_IMAGES[id];
            if (!p) return null;
            if (!img) return null;
            return (
              <li className="gallery__item" key={p.id}>
                <figure>
                  <div className="gallery__media frame">
                    <Photo base={img.base} alt={p.alt} sizes="(max-width: 599px) 50vw, (max-width: 1099px) 33vw, 16vw" />
                  </div>
                  <figcaption className="gallery__title">{p.title}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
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
