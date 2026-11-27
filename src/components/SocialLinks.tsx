import { site } from '../config/site';
import { useI18n } from '../i18n';
import { Icon, type IconName } from './Icon';

/** Circular outlined profile icons. Entries without a URL are shown but inactive until the owner adds the link. */
export function SocialLinks({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  return (
    <ul className={`social ${className}`}>
      {site.social.map((s) =>
        s.url ? (
          <li key={s.id}>
            <a className="social__link" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
              <Icon name={s.icon as IconName} size={18} />
            </a>
          </li>
        ) : (
          <li key={s.id}>
            <span className="social__link social__link--soon" role="img" aria-label={`${s.label} — ${t.footer.soon}`} title={`${s.label} — ${t.footer.soon}`}>
              <Icon name={s.icon as IconName} size={18} />
            </span>
          </li>
        ),
      )}
    </ul>
  );
}
