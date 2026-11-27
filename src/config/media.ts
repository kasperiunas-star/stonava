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
 * "Work up close" gallery. Replace with real STONAVA photographs when available:
 * add public/images/work/<id>-800.webp and -1200.webp, add the id here and a title/alt per language,
 * and set `illustrative: false`.
 */
/** Display order alternates interior and exterior work. */
export const WORK_IMAGES: Record<string, { base: string; illustrative: boolean }> = {
  tiles: { base: '/images/work/floor-tiles', illustrative: true },
  roof: { base: '/images/work/roof', illustrative: true },
  bathroom: { base: '/images/work/bathroom', illustrative: true },
  clinker: { base: '/images/work/clinker', illustrative: true },
  kitchen: { base: '/images/work/kitchen', illustrative: true },
  facade: { base: '/images/work/facade', illustrative: true },
};
