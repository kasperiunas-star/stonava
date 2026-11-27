/**
 * Photography used on the page — STONAVA Photos v1.5 (AI illustrations, not completed STONAVA work).
 * Sources and selection rationale: docs/ASSET-INVENTORY.md. WebP files are built by
 * `npm run assets:images` into public/images/<base>-<width>.webp.
 */

/** HERO building: v1.5 #02 compact home (selected; #01 comparison in docs/ASSET-INVENTORY.md). */
export const HERO_IMAGE = '/images/hero/compact-home';

export const ABOUT_IMAGE = '/images/about/laminate';

/** Service id → photograph. */
export const SERVICE_IMAGES: Record<string, string> = {
  statyba: '/images/services/construction',
  remontas: '/images/services/renovation',
  apdaila: '/images/services/finishing',
};

/**
 * "Work up close" gallery. To use real STONAVA photos: add public/images/work/<id>-<w>.webp, add the id here
 * (display order) and a title/alt per language in src/i18n.
 */
/** Display order alternates interior and exterior work. */
export const WORK_IMAGES: Record<string, { base: string }> = {
  tiles: { base: '/images/work/floor-tiles' },
  roof: { base: '/images/work/roof' },
  bathroom: { base: '/images/work/bathroom' },
  clinker: { base: '/images/work/clinker' },
  kitchen: { base: '/images/work/kitchen' },
  facade: { base: '/images/work/facade' },
};
