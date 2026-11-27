/**
 * Compact STONAVA lockup for header, footer and 404 — the approved v1.4 artwork
 * (`stonava-header.webp`, same S symbol, bronze divider and metallic wordmark as the HERO).
 * Never replace with live text: the wordmark lettering is part of the approved identity.
 */
export function Lockup({ className = '', decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <img
      className={`lockup ${className}`}
      src="/stonava/logo/stonava-header.webp"
      width={688}
      height={180}
      alt={decorative ? '' : 'STONAVA'}
      decoding="async"
    />
  );
}
