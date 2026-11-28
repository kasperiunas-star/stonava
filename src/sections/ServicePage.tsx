import { SERVICE_IDS, servicePath, type ServiceId } from '../config/servicePages';
import { SECTION_IDS } from '../config/sections';
import { SERVICE_IMAGES } from '../config/media';
import { langPath, site } from '../config/site';
import { servicePages, servicePagesCommon } from '../i18n/servicePages';
import { useI18n } from '../i18n';
import { Icon, type IconName } from '../components/Icon';
import { Photo } from './Content';

const SERVICE_DRAWINGS: Record<ServiceId, string> = { statyba: '01-statyba', remontas: '02-remontas', apdaila: '03-apdaila' };
const SERVICE_DRAWING_SIZE: Record<ServiceId, [number, number]> = { statyba: [238, 105], remontas: [166, 107], apdaila: [196, 120] };

/** Dedicated service page (SEO): what we do, how the work goes, what affects the price, where we work, enquiry CTA. */
export function ServicePage({ id }: { id: ServiceId }) {
  const { t, lang } = useI18n();
  const p = servicePages[lang][id];
  const c = servicePagesCommon[lang];
  const card = t.services.items.find((s) => s.id === id)!;
  const home = langPath(lang);
  // the landing form reads ?service= and preselects the type of work
  const enquiry = `${home}?service=${id}#${SECTION_IDS.contact}`;
  const phone = site.company.phone;
  return (
    <article className="svc" aria-labelledby="svc-title">
      <div className="container">
        <nav className="svc__crumbs" aria-label={c.services}>
          <ol>
            <li><a href={home}>{c.home}</a></li>
            <li><a href={`${home}#${SECTION_IDS.services}`}>{c.services}</a></li>
            <li aria-current="page">{card.title}</li>
          </ol>
        </nav>

        <header className="svc__head">
          <div className="svc__lead">
            {/* this direction's bronze drawing (same set as the home "01 Paslaugos" header) — each page its own */}
            <img className="svc__drawing" src={`/stonava/services/${SERVICE_DRAWINGS[id]}.webp`} alt="" width={SERVICE_DRAWING_SIZE[id][0]} height={SERVICE_DRAWING_SIZE[id][1]} decoding="async" />
            <p className="eyebrow">
              {c.services}
            </p>
            <h1 id="svc-title">{p.h1}</h1>
            <p className="svc__intro">{p.intro}</p>
            <div className="svc__actions">
              <a className="btn btn--primary" href={enquiry}>
                {c.cta} <Icon name="arrow-right" />
              </a>
              {phone && (
                <a className="btn btn--ghost" href={`tel:${phone.replace(/\s/g, '')}`}>
                  <Icon name="phone" size={18} /> {c.call}
                </a>
              )}
            </div>
          </div>
          <figure className="svc__media frame">
            <Photo base={SERVICE_IMAGES[id]} alt={card.imageAlt} sizes="(max-width: 899px) 100vw, 46vw" />
          </figure>
        </header>

        <div className="svc__grid">
          <section className="svc__block">
            <h2>{p.scopeTitle}</h2>
            <ul className="svc__list">
              {p.scope.map((x) => (
                <li key={x}><Icon name="check" size={18} /> <span>{x}</span></li>
              ))}
            </ul>
          </section>
          <section className="svc__block">
            <h2>{c.processTitle}</h2>
            <ol className="svc__steps">
              {c.process.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </section>
          <section className="svc__block">
            <h2>{p.priceTitle}</h2>
            <p>{p.priceIntro}</p>
            <ul className="svc__bullets">
              {p.price.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <section className="svc__block">
            <h2>{c.prepareTitle}</h2>
            <ul className="svc__bullets">
              {p.prepare.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h2 className="svc__where-title">{c.whereTitle}</h2>
            <p>{c.where}</p>
          </section>
        </div>

        <section className="svc__cta" aria-labelledby="svc-cta-title">
          <div>
            <h2 id="svc-cta-title">{p.ctaTitle}</h2>
            <p>{c.ctaText}</p>
          </div>
          <a className="btn btn--primary btn--lg" href={enquiry}>
            {c.cta} <Icon name="arrow-right" />
          </a>
        </section>

        <nav className="svc__others" aria-labelledby="svc-others-title">
          <h2 id="svc-others-title">{c.others}</h2>
          <ul>
            {SERVICE_IDS.filter((x) => x !== id).map((x) => {
              const s = t.services.items.find((i) => i.id === x)!;
              return (
                <li key={x}>
                  <a className="svc__other" href={servicePath(x, lang)}>
                    <Icon name={s.icon as IconName} size={28} variant="metal" />
                    <span>
                      <strong>{s.title}</strong>
                      <span>{s.text}</span>
                    </span>
                    <Icon name="arrow-right" size={18} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </article>
  );
}
