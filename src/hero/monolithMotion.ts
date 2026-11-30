/**
 * MONOLITH signature intro — approved v1.4 motion (design/brand-v1.4/integration/monolith-motion.mjs).
 *
 * Four registered 740×255 transparent stone layers,
 * the registered metallic wordmark and bronze divider travel into place and the same DOM lockup
 * docks into the large left HERO position. Piece paths and timings are copied 1:1 from v1.4;
 * only typing, the session key, the gate class and the external-navigation hook were added.
 * Docking (owner, 2026-11-30, final): the lockup assembles at its final size and at its final height,
 * centred horizontally in the HERO, holds, then slides left in ONE translate3d(dx,0,0) → 0 (no scale,
 * no vertical motion, no overshoot) to its DOM position — the end state is transform:none, no layout change.
 * Pieces (owner, 2026-11-30): they slide in horizontally only (the v1.4 X paths and timings; no vertical
 * travel, rotation or scale) and without the projected depth layers (they reached above the faces and
 * faded out on landing, which read as a ~7 px settle), so the visible top edge of the lockup never moves.
 */
export const DURATION = 4.5;
/** How long a first visit may wait for the logo images before the intro is skipped. Matches the 2.5 s safety
 *  release of the gate in index.html. (700 ms skipped the intro on most first visits over slower networks:
 *  the logo finished loading at ~2.5 s on 1.6 Mbit/s, so the page showed the static HERO until a reload.) */
const READY_TIMEOUT = 2500;
/** Whether the intro plays is decided once per page load by the gate script in index.html (data-intro="play"). */
export const PLAY_ATTR = 'data-intro';
/** Set on <html> by the inline gate script in index.html; hides the final hero until JS takes over. */
export const GATE_CLASS = 'intro-pending';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (t: number, a: number, b: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/** v1.4 paths; only x, start and end are used since 2026-11-30 (y, rot, rotY kept for reference). */
type PiecePath = [x: number, y: number, rot: number, rotY: number, start: number, end: number];
const PATHS: Record<string, PiecePath> = {
  lower: [-0.58, 0.73, -14, -8, 0.3, 1.98],
  upper: [0.54, -0.75, 16, 12, 0.12, 2.04],
  middle: [-0.65, -0.24, -10, 8, 0.43, 2.18],
  bronze: [0.64, 0.22, 10, -10, 0.68, 2.3],
};

declare global {
  interface Window {
    /** the single running intro instance (started by boot.ts on prerendered pages, or by the Hero component) */
    __stonavaMonolith?: MonolithHandle;
  }
}

export interface MonolithHandle {
  setTime(seconds: number): void;
  finish(): void;
  destroy(): void;
}

const releaseGate = () => document.documentElement.classList.remove(GATE_CLASS);

export function mountMonolith(
  root: HTMLElement,
  { replay = false, manual = false, navSelector = '[data-main-nav]' }: { replay?: boolean; manual?: boolean; navSelector?: string } = {},
): MonolithHandle {
  const logo = root.querySelector<HTMLElement>('[data-monolith-logo]');
  const pieces = [...root.querySelectorAll<HTMLElement>('[data-piece]')];
  const word = root.querySelector<HTMLElement>('[data-wordmark]');
  const divider = root.querySelector<HTMLElement>('[data-divider]');
  const skip = root.querySelector<HTMLButtonElement>('[data-skip]');
  if (!logo || pieces.length !== 4 || !word || !divider) {
    releaseGate();
    return { setTime() {}, finish() {}, destroy() {} };
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;
  let dead = false;
  let active = false;
  let box: DOMRect | undefined;
  let view: DOMRect | undefined;
  let start = 0;
  let elapsed = 0;

  function measure() {
    const old = logo!.style.transform;
    logo!.style.transform = 'none';
    box = logo!.getBoundingClientRect();
    view = root.getBoundingClientRect();
    logo!.style.transform = old;
  }

  function paint(time: number) {
    const t = Math.max(0, Math.min(time, DURATION));
    elapsed = t;
    if (t >= DURATION) {
      settle();
      return;
    }
    if (!box || !view) measure();
    const b = box!;
    const v = view!;
    active = true;
    root.classList.add('monolith-active');
    if (skip) skip.hidden = false;

    const s = 1; // the lockup never scales — only the horizontal slide below moves it
    const wordIn = ease(t, 2.48, 3.05);
    const dock = ease(t, 3.02, 4.1);
    // horizontal only: offset = HERO horizontal centre − final lockup centre, eased to 0
    const dx = (v.left + v.width / 2 - (b.left + b.width / 2)) * (1 - dock);
    logo!.style.transform = `translate3d(${dx}px,0,0)`;

    for (const n of pieces) {
      const [x, , , , b0, c] = PATHS[n.dataset.piece!];
      const k = ease(t, b0, c);
      const inv = 1 - k;
      n.style.transform = `translate3d(${(v.width * x * inv) / s}px,0,0)`;
      n.style.opacity = String(ease(t, b0, b0 + 0.26));
    }
    word!.style.opacity = String(wordIn);
    divider!.style.opacity = String(ease(t, 2.53, 3.12));
    root.style.setProperty('--reveal', String(ease(t, 2.95, 4.12)));
    root.style.setProperty('--copy-reveal', String(ease(t, 3.6, 4.44)));
    root.style.setProperty('--flash', String(Math.sin(Math.PI * clamp((t - 2.22) / 0.63)) * 0.82));
  }

  function settle() {
    cancelAnimationFrame(raf);
    active = false;
    root.classList.remove('monolith-active');
    for (const n of [...pieces, word!, divider!]) {
      n.style.removeProperty('opacity');
      n.style.removeProperty('transform');
    }
    logo!.style.removeProperty('transform');
    for (const k of ['--reveal', '--copy-reveal', '--flash']) root.style.removeProperty(k);
    if (skip) skip.hidden = true;
    elapsed = DURATION;
    releaseGate();
  }

  function tick(now: number) {
    if (dead) return;
    const t = (now - start) / 1000;
    if (t >= DURATION) {
      settle();
      return;
    }
    paint(t);
    raf = requestAnimationFrame(tick);
  }

  async function begin() {
    const decided = document.documentElement.getAttribute(PLAY_ATTR) === 'play';
    if (reduced.matches || (!replay && !decided) || document.hidden) {
      releaseGate();
      return;
    }
    measure();
    paint(0);
    releaseGate(); // t=0 state is painted inline; the gate is no longer needed
    const imgs = [...logo!.querySelectorAll('img')];
    const ready = Promise.all(imgs.map((i) => i.decode())).then(
      () => true,
      () => false,
    );
    const ok = await Promise.race([ready, new Promise<boolean>((r) => setTimeout(() => r(false), READY_TIMEOUT))]);
    if (dead || !active || !ok || reduced.matches || document.hidden) {
      if (active) settle();
      return;
    }
    measure();
    paint(0);
    start = performance.now();
    raf = requestAnimationFrame(tick);
  }

  const resize = () => {
    if (active) {
      measure();
      paint(elapsed);
    }
  };
  const motion = () => {
    if (reduced.matches) settle();
  };
  const visibility = () => {
    if (document.hidden && active) settle();
  };
  const skipClick = () => {
    settle();
    root.querySelector<HTMLElement>('[data-primary-cta]')?.focus({ preventScroll: true });
  };
  const interact = (e: Event) => {
    const target = e.target as Element | null;
    if (active && target?.closest?.(`[data-primary-cta],${navSelector}`)) settle();
  };

  addEventListener('resize', resize);
  reduced.addEventListener('change', motion);
  document.addEventListener('visibilitychange', visibility);
  // navigation lives in the site header (outside the hero root), so listen on the document
  document.addEventListener('click', interact);
  document.addEventListener('focusin', interact);
  skip?.addEventListener('click', skipClick);
  if (!manual) void begin();
  else {
    measure();
    releaseGate();
  }

  return {
    setTime(t: number) {
      cancelAnimationFrame(raf);
      paint(t);
    },
    finish: () => settle(),
    destroy() {
      dead = true;
      settle();
      removeEventListener('resize', resize);
      reduced.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('click', interact);
      document.removeEventListener('focusin', interact);
      skip?.removeEventListener('click', skipClick);
    },
  };
}
