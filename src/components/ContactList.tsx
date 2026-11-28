import { mailHref, site, telHref } from '../config/site';

/** All public phones or e-mails, one under another, each clickable (tel:/mailto:). The icon is drawn once by the caller. */
export function ContactList({ kind, className = '' }: { kind: 'phone' | 'email'; className?: string }) {
  const items = kind === 'phone' ? site.company.phones : site.company.emails;
  return (
    <span className={`contact-list ${className}`}>
      {items.map((x) => (
        <a key={x} href={kind === 'phone' ? telHref(x) : mailHref(x)}>
          {x}
        </a>
      ))}
    </span>
  );
}
