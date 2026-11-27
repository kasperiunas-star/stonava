import { SECTION_IDS } from '../config/sections';
import { useI18n } from '../i18n';
import { ABOUT_IMAGE, SERVICE_IMAGES, WORK_IMAGES } from '../config/media';
import { Icon, type IconName } from '../components/Icon';

const srcset = (base: string) => `${base}-800.webp 800w, ${base}-1200.webp 1200w`;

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
        <div className="about__text">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 id="about-title">{t.about.title}</h2>
          <div className="about__body">
            {t.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="about__audience-title">{t.about.audienceTitle}</h3>
          <ul className="about__audience">
            {t.about.audience.map((a) => (
              <li key={a.label}>
                <Icon name={a.icon as IconName} size={26} />
                <span>{a.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="about__media frame">
          <Photo base={ABOUT_IMAGE} alt={t.about.imageAlt} sizes="(max-width: 899px) 100vw, 50vw" />
        </figure>
      </div>
    </section>
  );
}

export function Services() {
  const { t } = useI18n();
  return (
    <section className="section services" id={SECTION_IDS.services} aria-labelledby="services-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 id="services-title">{t.services.title}</h2>
          <p className="section-head__lead">{t.services.lead}</p>
        </header>
        <div className="services__list">
          {t.services.items.map((s, i) => (
            <article className="service" key={s.id} id={`service-${s.id}`}>
              <figure className="service__media frame">
                <Photo base={SERVICE_IMAGES[s.id]} alt={s.imageAlt} sizes="(max-width: 899px) 100vw, 56vw" />
              </figure>
              <div className="service__body">
                <div className="service__head">
                  <Icon name={s.icon as IconName} size={48} variant="metal" className="service__icon" />
                  <span className="service__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="service__title">{s.title}</h3>
                <p className="service__text">{s.text}</p>
                <ul className="service__scope">
                  {s.scope.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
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
            <p className="eyebrow">{t.work.eyebrow}</p>
            <h2 id="work-title">{t.work.title}</h2>
          </div>
          <p className="work__note">
            <Icon name="info" size={18} />
            <span>{t.work.note}</span>
          </p>
        </header>
        <ul className="gallery">
          {t.work.items.map((p) => {
            const img = WORK_IMAGES[p.id];
            if (!img) return null;
            return (
              <li className="gallery__item" key={p.id}>
                <figure>
                  <div className="gallery__media frame">
                    <Photo base={img.base} alt={p.alt} sizes="(max-width: 599px) 100vw, (max-width: 999px) 50vw, 33vw" />
                  </div>
                  <figcaption>
                    <span className="gallery__title">{p.title}</span>
                    {img.illustrative && <span className="tag">{t.work.illustration}</span>}
                  </figcaption>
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
        <header className="section-head">
          <p className="eyebrow">{t.process.eyebrow}</p>
          <h2 id="process-title">{t.process.title}</h2>
        </header>
        <ol className="process__list">
          {t.process.steps.map((s, i) => (
            <li className="process__step" key={s.title}>
              <div className="process__head">
                <Icon name={s.icon as IconName} size={30} className="process__icon" />
                <span className="process__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="process__title">{s.title}</h3>
              <p className="process__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
