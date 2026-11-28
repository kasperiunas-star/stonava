import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { SECTION_IDS, SELECT_SERVICE_EVENT } from '../config/sections';
import { Icon, type IconName } from '../components/Icon';
import { privacyPath, site } from '../config/site';
import { SocialLinks } from '../components/SocialLinks';
import { useI18n } from '../i18n';

type Field = 'name' | 'phone' | 'email' | 'message';
const FIELDS: Field[] = ['name', 'phone', 'email', 'message'];
type Values = { name: string; phone: string; email: string; service: string; message: string; website: string };
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'rate' | 'not-configured' | 'mailto';

const LT_PREFIX = '+370 ';
const EMPTY: Values = { name: '', phone: LT_PREFIX, email: '', service: '', message: '', website: '' };
// local part @ domain labels . TLD (letters, ≥ 2); no spaces, no consecutive dots — the server re-checks and also looks up MX
const EMAIL_RE = /^(?!.*\.\.)[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

/** "861234567", "370 612 34567", "+37061234567" → "+370 612 34567"; foreign numbers keep their own country code. */
function formatPhone(raw: string): string {
  let d = raw.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
  if (/^8\d{8}$/.test(d)) d = '+370' + d.slice(1);
  else if (/^370/.test(d)) d = '+' + d;
  else if (d && !d.startsWith('+')) d = '+370' + d;
  if (d.startsWith('+370')) {
    // the national trunk "8" (8 6XX XXXXX) never follows +370 → drop it while the visitor types
    const n = d.slice(4).replace(/^8/, '').slice(0, 8);
    return (LT_PREFIX + n.slice(0, 3) + (n.length > 3 ? ' ' + n.slice(3) : '')).trimEnd();
  }
  return d.slice(0, 16);
}
/** Lithuania: +370 and exactly 8 digits; other countries: + country code, 8–15 digits in total (E.164). */
function validPhone(v: string): boolean {
  const d = v.replace(/\s/g, '');
  return /^\+370\d{8}$/.test(d) || (/^\+[1-9]\d{7,14}$/.test(d) && !d.startsWith('+370'));
}

export function Contact() {
  const { t, lang } = useI18n();
  const f = t.contact.form;
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const summaryRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef('');
  const startedRef = useRef(0);
  useEffect(() => {
    startedRef.current = Date.now();
    // a service card CTA preselects the type of work (keeps everything else the visitor typed)
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (t.services.items.some((s) => s.id === id)) setValues((v) => ({ ...v, service: id }));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, [t]);
  const statusRef = useRef<HTMLDivElement>(null);

  const validate = (v: Values): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = f.errors.name;
    if (!validPhone(v.phone)) e.phone = f.errors.phone;
    if (!EMAIL_RE.test(v.email.trim()) || v.email.trim().length > 254) e.email = f.errors.email;
    if (v.message.trim().length < 10) e.message = f.errors.message;
    return e;
  };

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (values.website) return; // honeypot: silently ignore bots
    if (!site.formEndpoint) {
      // No delivery backend: hand the enquiry to the visitor's own e-mail app (never simulate sending).
      if (site.company.email) {
        const service = t.services.items.find((s) => s.id === values.service)?.title ?? (values.service ? f.serviceOther : f.serviceAny);
        const body = [`${f.name}: ${values.name.trim()}`, `${f.phone}: ${values.phone.trim()}`, `${f.email}: ${values.email.trim()}`, `${f.service}: ${service}`, '', values.message.trim()].join('\n');
        window.location.href = `mailto:${site.company.email}?subject=${encodeURIComponent(f.mailSubject)}&body=${encodeURIComponent(body)}`;
        setStatus('mailto');
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      setStatus('not-configured');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    setStatus('sending');
    // one idempotency key per enquiry: a retry after a network error is recognised by the server as the same enquiry
    keyRef.current ||= typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now());
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const { website, ...payload } = values;
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, website, lang, key: keyRef.current, elapsed: Date.now() - startedRef.current }),
        signal: ctrl.signal,
      });
      const data: { ok?: boolean; error?: string; fields?: Record<string, string> } = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('success');
        setValues(EMPTY);
        setSubmitted(false);
        keyRef.current = '';
        startedRef.current = Date.now();
      } else if (res.status === 422 && data.fields) {
        const e: Errors = {};
        for (const k of Object.keys(data.fields)) if ((FIELDS as string[]).includes(k)) e[k as Field] = f.errors[k as Field];
        setErrors(e);
        setStatus('idle');
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      } else {
        setStatus(res.status === 429 ? 'rate' : 'error'); // values stay in the form
      }
    } catch {
      setStatus('error'); // network error or timeout: values stay in the form
    } finally {
      clearTimeout(timer);
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const id = (name: string) => `${uid}-${name}`;
  const invalid = (name: Field) => (errors[name] ? { 'aria-invalid': true as const, 'aria-describedby': id(`${name}-err`) } : {});
  const errorText = (name: Field) =>
    errors[name] ? (
      <p className="field__error" id={id(`${name}-err`)}>
        <Icon name="alert" size={16} /> {errors[name]}
      </p>
    ) : null;

  const c = site.company;
  const d = t.contact.details;
  const details: { icon: IconName; label: string; value: string | null; href?: string }[] = [
    { icon: 'phone', label: d.phone, value: c.phone, href: c.phone ? `tel:${c.phone.replace(/\s/g, '')}` : undefined },
    { icon: 'email', label: d.email, value: c.email, href: c.email ? `mailto:${c.email}` : undefined },
    { icon: 'document', label: d.company, value: [c.legalName, c.companyCode && `${d.code} ${c.companyCode}`, c.vatCode && `${d.vat} ${c.vatCode}`].filter(Boolean).join('\n') },
  ];
  const errorCount = Object.keys(errors).length;

  return (
    <section className="section contact" id={SECTION_IDS.contact} aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <p className="eyebrow"><span className="eyebrow__num" aria-hidden="true">05</span>{t.contact.eyebrow}</p>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p className="contact__lead">{t.contact.lead}</p>
          <dl className="contact__details">
            {details.map((x) => (
              <div className="contact__detail" key={x.label}>
                <dt>
                  <Icon name={x.icon} size={20} />
                  {x.label}
                </dt>
                <dd>
                  {x.value ? (
                    x.href ? <a href={x.href}>{x.value}</a> : x.value
                  ) : (
                    <span className="placeholder" data-placeholder="owner-backlog">{d.pending}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <SocialLinks className="contact__social" />
        </div>

        <form className="form" noValidate onSubmit={onSubmit}>
          {submitted && errorCount > 0 && (
            <div className="form__summary" role="alert" tabIndex={-1} ref={summaryRef}>
              <Icon name="alert" size={18} /> {f.errors.summary}
            </div>
          )}

          <div className="form__row">
            <div className="field">
              <label htmlFor={id('name')}>
                {f.name} <span className="field__req" aria-hidden="true">*</span>
              </label>
              <input id={id('name')} name="name" type="text" autoComplete="name" required maxLength={100} placeholder={f.namePh} value={values.name} onChange={(e) => update('name', e.target.value)} {...invalid('name')} />
              {errorText('name')}
            </div>
            <div className="field">
              <label htmlFor={id('phone')}>
                {f.phone} <span className="field__req" aria-hidden="true">*</span>
              </label>
              <input
                id={id('phone')}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={20}
                placeholder={f.phonePh}
                value={values.phone}
                onFocus={() => { if (!values.phone.trim()) update('phone', LT_PREFIX); }}
                onChange={(e) => update('phone', e.target.value === '' || e.target.value === '+' ? e.target.value : formatPhone(e.target.value))}
                {...invalid('phone')}
                aria-describedby={errors.phone ? id('phone-err') : id('phone-hint')}
              />
              {!errors.phone && <p className="field__hint" id={id('phone-hint')}>{f.phoneHint}</p>}
              {errorText('phone')}
            </div>
          </div>

          <div className="form__row">
            <div className="field">
              <label htmlFor={id('email')}>
                {f.email} <span className="field__req" aria-hidden="true">*</span>
              </label>
              <input id={id('email')} name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={254} placeholder={f.emailPh} value={values.email} onChange={(e) => update('email', e.target.value.trim())} {...invalid('email')} />
              {errorText('email')}
            </div>
          <div className="field">
            <label htmlFor={id('service')}>
              {f.service} <span className="field__optional">({f.optional})</span>
            </label>
            <select id={id('service')} name="service" value={values.service} onChange={(e) => update('service', e.target.value)}>
              <option value="">{f.serviceAny}</option>
              {t.services.items.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
              <option value="kita">{f.serviceOther}</option>
            </select>
          </div>
          </div>

          <div className="field">
            <label htmlFor={id('message')}>
              {f.message} <span className="field__req" aria-hidden="true">*</span>
            </label>
            <textarea
              id={id('message')}
              name="message"
              rows={5}
              required
              placeholder={f.messageHint}
              value={values.message}
              onChange={(e) => update('message', e.target.value)}
              {...invalid('message')}
            />
            {errorText('message')}
          </div>

          <div className="field field--hp" aria-hidden="true">
            <label htmlFor={id('website')}>Website</label>
            <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update('website', e.target.value)} />
          </div>

          <div className="form__actions">
            <button className="btn btn--primary" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
              {status === 'sending' ? f.sending : site.formEndpoint || !site.company.email ? f.submit : f.submitMail}
              <Icon name="arrow-right" />
            </button>
            <p className="form__note">
              <span aria-hidden="true">*</span> {f.required}. {f.privacy} <a href={privacyPath(lang)}>{t.footer.privacyTitle}</a>
            </p>
          </div>

          <div className="form__status-region" aria-live="polite">
            {status !== 'idle' && status !== 'sending' && (
              <div className={`form__status form__status--${status}`} tabIndex={-1} ref={statusRef}>
                <Icon name={status === 'success' ? 'check' : status === 'error' || status === 'rate' ? 'alert' : 'info'} size={18} />
                <span>{(status === 'success' ? f.status.success : status === 'error' ? f.status.error : status === 'rate' ? f.status.rate : status === 'mailto' ? f.status.mailto : f.status.notConfigured)
                  .replace('{phone}', site.company.phone ?? '')
                  .replace('{email}', site.company.email ?? '')}</span>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
