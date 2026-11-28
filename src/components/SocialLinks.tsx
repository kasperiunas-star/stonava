import { socialProfiles } from '../config/site';
import { Icon, type IconName } from './Icon';

/** Social profiles with a real URL only; nothing is rendered when none exist. */


export function SocialLinks({ className = '' }: { className?: string }) {
  const items = socialProfiles();
  if (!items.length) return null;
  return (
    <ul className={`social ${className}`}>
      {items.map((s) => (
        <li key={s.id}>
          <a className="social__link" href={s.url!} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            <Icon name={s.icon as IconName} size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
