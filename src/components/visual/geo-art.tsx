/**
 * GeoArt: generated isometric compositions.
 *
 * Original, deterministic SVG artworks built from the brand's "block" motif.
 * They provide a consistent visual language (abstract industrial architecture
 * and geometric form) until approved photography is supplied. They are
 * conceptual graphics, never representations of real facilities or products.
 *
 * Server component: renders static SVG, zero client JavaScript, ~0 image weight.
 */
import type { ArtVariant } from "@/content/types";

type Box = { x: number; y: number; z: number; w: number; d: number; h: number; accent?: boolean };

const C = Math.cos(Math.PI / 6);
const S = 0.5;
const U = 28; // unit size in SVG px

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const proj = (x: number, y: number, z: number): [number, number] => [
  (x - y) * C * U,
  ((x + y) * S - z) * U,
];

function layout(variant: ArtVariant, seed: number): Box[] {
  const r = mulberry32(seed * 9973 + variant.length * 31);
  const boxes: Box[] = [];
  switch (variant) {
    case "city": {
      const n = 7;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          if (r() < 0.16) continue;
          const centre = 1 - (Math.abs(i - 3) + Math.abs(j - 3)) / 7;
          boxes.push({ x: i * 1.25, y: j * 1.25, z: 0, w: 0.95, d: 0.95, h: 0.4 + r() * 3.2 * centre + r() * 0.6 });
        }
      break;
    }
    case "monolith": {
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 6; j++) {
          if ((i === 2 || i === 3) && (j === 2 || j === 3)) continue;
          if (r() < 0.35) continue;
          boxes.push({ x: i * 1.2, y: j * 1.2, z: 0, w: 1, d: 1, h: 0.25 + r() * 0.5 });
        }
      boxes.push({ x: 2.4, y: 2.4, z: 0, w: 2.2, d: 2.2, h: 6.4 });
      break;
    }
    case "steps": {
      for (let i = 0; i < 7; i++) {
        boxes.push({ x: i * 1.1, y: 0, z: 0, w: 1, d: 3.2, h: 0.5 + i * 0.62 });
        if (r() < 0.6) boxes.push({ x: i * 1.1, y: 3.6, z: 0, w: 1, d: 1.2, h: 0.3 + r() * 0.5 });
      }
      break;
    }
    case "array": {
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 4; j++) {
          if (r() < 0.08) continue;
          boxes.push({ x: i * 1.05, y: j * 1.6, z: 0, w: 0.82, d: 1.2, h: 0.55 + (r() < 0.2 ? 0.4 : 0) });
        }
      break;
    }
    case "stack": {
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 4; j++) {
          const levels = Math.floor(r() * 4);
          for (let k = 0; k < levels; k++)
            boxes.push({ x: i * 1.15, y: j * 1.15, z: k * 1.02, w: 1, d: 1, h: 0.96 });
        }
      break;
    }
    case "lattice": {
      const n = 8;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const h = 0.6 + (Math.sin(i * 0.9 + seed) + Math.cos(j * 0.8 + seed * 0.5) + 2) * 0.9 + r() * 0.4;
          boxes.push({ x: i * 0.9, y: j * 0.9, z: 0, w: 0.32, d: 0.32, h });
        }
      break;
    }
    case "wall": {
      for (let row = 0; row < 4; row++)
        for (let k = 0; k < 6; k++) {
          if (r() < 0.12) continue;
          boxes.push({ x: k * 1.5, y: row * 2.1, z: 0, w: 1.35, d: 0.38, h: 1.6 - row * 0.15 + r() * 0.3 });
        }
      for (let k = 0; k < 4; k++) boxes.push({ x: k * 2.2 + 0.4, y: 1.1, z: 0, w: 0.5, d: 0.5, h: 2.6 + r() });
      break;
    }
    case "core": {
      const ring = 14;
      for (let k = 0; k < ring; k++) {
        const a = (k / ring) * Math.PI * 2;
        boxes.push({ x: 3.4 + Math.cos(a) * 3.4, y: 3.4 + Math.sin(a) * 3.4, z: 0, w: 0.45, d: 0.45, h: 0.8 + r() * 2.2 });
      }
      boxes.push({ x: 2.6, y: 2.6, z: 0, w: 1.6, d: 1.6, h: 1.6 });
      boxes.push({ x: 2.9, y: 2.9, z: 1.6, w: 1, d: 1, h: 1 });
      break;
    }
    case "horizon": {
      for (let i = 0; i < 10; i++)
        for (let j = 0; j < 3; j++) {
          if (r() < 0.25) continue;
          boxes.push({ x: i * 1.1, y: j * 1.6, z: 0, w: 0.9, d: 1.3, h: 0.15 + r() * 0.35 });
        }
      boxes.push({ x: 7.5, y: -2, z: 0, w: 1, d: 1, h: 4.5 });
      boxes.push({ x: 9, y: -1.5, z: 0, w: 0.7, d: 0.7, h: 3 });
      break;
    }
  }
  // Accent: a single positioned block (the brand's accent module)
  if (boxes.length) {
    const ranked = boxes.map((b, i) => ({ i, k: b.h + b.z })).sort((a, b) => b.k - a.k);
    const pick = ranked[Math.min(ranked.length - 1, Math.floor(r() * Math.min(4, ranked.length)))];
    boxes[pick.i].accent = true;
  }
  return boxes;
}

const poly = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export function GeoArt({
  variant,
  seed = 1,
  className,
  label,
}: {
  variant: ArtVariant;
  seed?: number;
  className?: string;
  /** Provide for meaningful images; omit for decorative use (aria-hidden). */
  label?: string;
}) {
  const boxes = layout(variant, seed).sort(
    (a, b) => a.x + a.w / 2 + (a.y + a.d / 2) - (b.x + b.w / 2 + (b.y + b.d / 2)) || a.z - b.z,
  );

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const b of boxes) {
    for (const [x, y, z] of [
      [b.x, b.y, b.z], [b.x + b.w, b.y, b.z], [b.x, b.y + b.d, b.z], [b.x + b.w, b.y + b.d, b.z],
      [b.x, b.y, b.z + b.h],
    ] as const) {
      const [px, py] = proj(x, y, z);
      minX = Math.min(minX, px); maxX = Math.max(maxX, px);
      minY = Math.min(minY, py); maxY = Math.max(maxY, py);
    }
  }
  const pad = 90;
  const vb = { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 };
  const id = `g${variant}${seed}`;

  return (
    <svg
      viewBox={`${vb.x.toFixed(0)} ${vb.y.toFixed(0)} ${vb.w.toFixed(0)} ${vb.h.toFixed(0)}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: false })}
    >
      <defs>
        <radialGradient id={`${id}bg`} gradientUnits="userSpaceOnUse" cx={vb.x + vb.w / 2} cy={vb.y + vb.h * 0.38} r={Math.max(vb.w, vb.h) * 0.75}>
          <stop offset="0" stopColor="#134b50" />
          <stop offset="1" stopColor="#0d3b3f" />
        </radialGradient>
        <linearGradient id={`${id}fade`} gradientUnits="userSpaceOnUse" x1="0" y1={vb.y} x2="0" y2={vb.y + vb.h}>
          <stop offset="0.55" stopColor="#0d3b3f" stopOpacity="0" />
          <stop offset="1" stopColor="#0d3b3f" stopOpacity="0.85" />
        </linearGradient>
        <pattern id={`${id}grid`} width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="#b5cacc" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x={vb.x - vb.w} y={vb.y - vb.h} width={vb.w * 3} height={vb.h * 3} fill={`url(#${id}bg)`} />
      <rect x={vb.x - vb.w} y={vb.y - vb.h} width={vb.w * 3} height={vb.h * 3} fill={`url(#${id}grid)`} />
      <g strokeLinejoin="round" strokeWidth="0.75">
        {boxes.map((b, i) => {
          const { x, y, z, w, d, h } = b;
          const top = poly([proj(x, y, z + h), proj(x + w, y, z + h), proj(x + w, y + d, z + h), proj(x, y + d, z + h)]);
          const left = poly([proj(x, y + d, z), proj(x + w, y + d, z), proj(x + w, y + d, z + h), proj(x, y + d, z + h)]);
          const right = poly([proj(x + w, y, z), proj(x + w, y + d, z), proj(x + w, y + d, z + h), proj(x + w, y, z + h)]);
          const [t, l, rr, s] = b.accent
            ? ["#f08a5d", "#e8612c", "#c2410c", "#ffc4a8"]
            : ["#1d5a5f", "#134549", "#0c3336", "#b5cacc"];
          return (
            <g key={i} stroke={s} strokeOpacity={b.accent ? 0.5 : 0.26}>
              <polygon points={left} fill={l} />
              <polygon points={right} fill={rr} />
              <polygon points={top} fill={t} />
            </g>
          );
        })}
      </g>
      <rect x={vb.x - vb.w} y={vb.y - vb.h} width={vb.w * 3} height={vb.h * 3} fill={`url(#${id}fade)`} />
    </svg>
  );
}
