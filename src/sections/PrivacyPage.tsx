import { privacy } from '../i18n/privacy';
import { langPath, site } from '../config/site';
import { useI18n } from '../i18n';
import { Icon } from '../components/Icon';

const fill = (s: string) =>
  s
    .replace('{company}', site.company.legalName)
    .replace('{code}', site.company.companyCode ?? '')
    .replace('{vat}', site.company.vatCode ?? '')
    .replace(/\{email\}/g, site.company.email ?? '')
    .replace('{phone}', site.company.phone ?? '');

export function PrivacyPage() {
  const { lang } = useI18n();
  const p = privacy[lang];
  return (
    <article className="legal container" aria-labelledby="legal-title">
      <header className="legal__head">
        <h1 id="legal-title">{p.title}</h1>
        <p className="legal__updated">{p.updated}</p>
        <p className="legal__intro">{p.intro}</p>
      </header>
      {p.sections.map((s) => (
        <section key={s.h} className="legal__section">
          <h2>{s.h}</h2>
          {s.p.map((x) => (
            <p key={x}>{fill(x)}</p>
          ))}
        </section>
      ))}
      <a className="btn btn--ghost legal__back" href={langPath(lang)}>
        <Icon name="arrow-up" size={18} className="legal__back-icon" />
        {p.back}
      </a>
    </article>
  );
}
