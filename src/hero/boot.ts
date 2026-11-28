/**
 * Early start of the MONOLITH intro on prerendered pages.
 * Loaded as a separate tiny module before the React bundle, so the intro (and the gate release) no longer waits
 * for React to download, parse and hydrate (~266 KB) — on slow phones that wait was ~2 s of an empty stage.
 * The motion itself is unchanged (src/hero/monolithMotion.ts). React hydrates the same markup later; the Hero
 * component sees the running instance and does not mount a second one. In dev (no prerender) .hero does not exist
 * yet, so the Hero component mounts the intro as before.
 */
import { mountMonolith } from './monolithMotion';

const root = document.querySelector<HTMLElement>('.hero');
if (root && !window.__stonavaMonolith) {
  const q = location.search;
  window.__stonavaMonolith = mountMonolith(root, {
    replay: /[?&]intro=on\b/.test(q),
    manual: /[?&]intro=off\b/.test(q),
    navSelector: '.site-header',
  });
}
