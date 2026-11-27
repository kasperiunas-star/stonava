import { useEffect, useRef } from 'react';

/**
 * Four construction stages of the same house as fine architectural line drawings (SVG, no text):
 * floor plan → foundation with reinforcement → structural frame and roof → finished house.
 * Oblique projection, muted bronze / warm grey, low opacity. Optional one-time line-drawing reveal
 * when the section enters the viewport (skipped with prefers-reduced-motion or without JS).
 */
type P = [number, number];
const W = 150; // footprint width (x)
const D = 84; // footprint depth (y)
const H = 56; // wall height (z)
const R = 40; // roof rise above walls
const proj = (ox: number, base: number) => (x: number, y: number, z: number): P => [ox + x + y * 0.62, base - z - y * 0.34];
const path = (pts: P[], close = false) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + (close ? 'Z' : '');
const seg = (a: P, b: P) => path([a, b]);

function stages() {
  const base = 196;
  const out: { lines: string[]; faint?: string[]; fills?: { d: string; cls: string }[] }[] = [];

  // 1 — floor plan (z = 0)
  {
    const p = proj(40, base);
    const lines = [
      path([p(0, 0, 0), p(W, 0, 0), p(W, D, 0), p(0, D, 0)], true),
      seg(p(62, 0, 0), p(62, 50, 0)),
      seg(p(62, 50, 0), p(W, 50, 0)),
      seg(p(0, 46, 0), p(40, 46, 0)),
      seg(p(100, 50, 0), p(100, D, 0)),
      seg(p(62, 66, 0), p(100, 66, 0)),
    ];
    // door swings / openings as short ticks, dimension line
    const faint = [
      seg(p(-10, -14, 0), p(W + 10, -14, 0)),
      seg(p(0, -18, 0), p(0, -8, 0)),
      seg(p(W, -18, 0), p(W, -8, 0)),
      seg(p(W + 16, 0, 0), p(W + 16, D, 0)),
    ];
    out.push({ lines, faint });
  }

  // 2 — foundation slab with rebar
  {
    const p = proj(330, base);
    const t = 10;
    const lines = [
      path([p(0, 0, t), p(W, 0, t), p(W, D, t), p(0, D, t)], true),
      path([p(0, 0, 0), p(W, 0, 0), p(W, 0, t)]),
      path([p(0, 0, 0), p(0, 0, t)]),
      path([p(W, 0, 0), p(W, D, 0), p(W, D, t)]),
    ];
    const faint: string[] = [];
    for (const [x, y] of [[0, 0], [W, 0], [0, D], [W, D], [62, 0], [62, D], [0, 46], [W, 50], [100, D]] as P[]) {
      for (const dx of [-3, 3]) faint.push(seg(p(x + dx, y, t), p(x + dx, y, t + 34)));
    }
    for (let x = 12; x < W; x += 14) faint.push(seg(p(x, 2, t), p(x, D - 2, t)));
    out.push({ lines, faint });
  }

  // 3 — structural frame and roof rafters
  {
    const p = proj(620, base);
    const lines: string[] = [path([p(0, 0, 0), p(W, 0, 0), p(W, D, 0)])];
    const cols: P[] = [[0, 0], [W / 2, 0], [W, 0], [0, D], [W, D], [W / 2, D]];
    for (const [x, y] of cols) lines.push(seg(p(x, y, 0), p(x, y, H)));
    lines.push(path([p(0, 0, H), p(W, 0, H), p(W, D, H), p(0, D, H)], true));
    const faint: string[] = [];
    for (let x = 0; x <= W; x += W / 5) {
      lines.push(path([p(x, 0, H), p(x, D / 2, H + R), p(x, D, H)]));
    }
    lines.push(seg(p(0, D / 2, H + R), p(W, D / 2, H + R)));
    for (const [x, y] of cols) faint.push(seg(p(x, y, H * 0.5), p(x === 0 ? x : x - 18, y, H)));
    out.push({ lines, faint });
  }

  // 4 — finished house
  {
    const p = proj(910, base);
    const front = path([p(0, 0, 0), p(W, 0, 0), p(W, 0, H), p(0, 0, H)], true);
    const side = path([p(W, 0, 0), p(W, D, 0), p(W, D, H), p(W, D / 2, H + R), p(W, 0, H)], true);
    const roofFront = path([p(-6, -6, H - 3), p(W + 6, -6, H - 3), p(W + 6, D / 2, H + R + 2), p(-6, D / 2, H + R + 2)], true);
    const fills = [
      { d: front, cls: 'pi-wall' },
      { d: side, cls: 'pi-wall pi-wall--side' },
      { d: roofFront, cls: 'pi-roof' },
    ];
    const win = (x0: number, w: number, z0: number, h: number) => path([p(x0, 0, z0), p(x0 + w, 0, z0), p(x0 + w, 0, z0 + h), p(x0, 0, z0 + h)], true);
    fills.push({ d: win(14, 22, 18, 26), cls: 'pi-light' }, { d: win(48, 22, 18, 26), cls: 'pi-light' }, { d: win(108, 26, 18, 26), cls: 'pi-light' }, { d: win(82, 14, 0, 40), cls: 'pi-door' });
    const lines = [front, side, roofFront, seg(p(W + 6, D / 2, H + R + 2), p(W + 6, D + 6, H - 3))];
    const faint = [seg(p(-30, -16, 0), p(W + 40, -16, 0)), seg(p(-20, -26, 0), p(W + 60, -26, 0))];
    out.push({ lines, faint, fills });
  }
  return out;
}

const STAGES = stages();

export function ProcessIllustration() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return; // already visible: no reveal, avoid a blink
    el.classList.add('is-pending');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('is-drawn');
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} className="process-art" viewBox="20 46 1160 174" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="pi-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.9" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="pi-mask">
          <rect width="1200" height="220" fill="url(#pi-fade)" />
        </mask>
      </defs>
      <g mask="url(#pi-mask)">
        {/* perspective ground grid */}
        <g className="pi-grid">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h${i}`} x1="0" x2="1200" y1={170 + i * 6} y2={170 + i * 6} />
          ))}
          {Array.from({ length: 31 }, (_, i) => (
            <line key={`v${i}`} x1={i * 40} x2={i * 40 + 52} y1="218" y2="166" />
          ))}
        </g>
        {STAGES.map((s, i) => (
          <g key={i} className="pi-stage" style={{ ['--i' as string]: i }}>
            {s.fills?.map((f, k) => <path key={`f${k}`} d={f.d} className={f.cls} />)}
            {s.faint?.map((d, k) => <path key={`a${k}`} d={d} className="pi-faint" pathLength={1} />)}
            {s.lines.map((d, k) => <path key={`l${k}`} d={d} className="pi-line" pathLength={1} />)}
          </g>
        ))}
      </g>
    </svg>
  );
}
