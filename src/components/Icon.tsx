import { ICON_PATHS, type IconName } from './iconPaths';

export type { IconName };

/**
 * STONAVA Icon System v1.6, inlined (only the used subset, see scripts/build-icons.mjs).
 * - `line` (default): 1.55 stroke in currentColor — navigation, controls, contact.
 * - `metal`: bronze gradient stroke — reserved for the larger service illustrations.
 * Decorative by default (aria-hidden); pass `label` for a meaningful standalone icon.
 */
export function Icon({
  name,
  size = 20,
  variant = 'line',
  label,
  className,
}: {
  name: IconName;
  size?: number;
  variant?: 'line' | 'metal';
  label?: string;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={variant === 'metal' ? 'url(#st-metal)' : 'currentColor'}
      strokeWidth={1.55}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] }}
    />
  );
}

/** Shared gradient for `variant="metal"` (v1.6 metal palette). Render once per page. */
export function IconDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="st-metal" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f5e1c4" />
          <stop offset=".35" stopColor="#d3b184" />
          <stop offset=".65" stopColor="#9b7045" />
          <stop offset="1" stopColor="#e4c49c" />
        </linearGradient>
      </defs>
    </svg>
  );
}
