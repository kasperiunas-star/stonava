import { socialProfiles } from '../config/site';
import { useI18n } from '../i18n';
import { Icon, type IconName } from './Icon';

/** Circular outlined profile icons (owner, restored v1.1.5). Entries without a URL are shown but inactive
 *  ("coming soon") until the owner adds the link in src/config/site.ts. */
export function SocialLinks({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  return (
    <ul className={`social ${className}`}>
      {socialProfiles().map((s) => (
        <li key={s.id}>
          {s.url ? (
            <a className="social__link" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
              <Icon name={s.icon as IconName} size={18} />
            </a>
          ) : (
            <span className="social__link social__link--soon" role="img" aria-label={`${s.label} — ${t.footer.soon}`} title={`${s.label} — ${t.footer.soon}`}>
              <Icon name={s.icon as IconName} size={18} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
