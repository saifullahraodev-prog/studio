// Day 10 ("LAST THOUGHT") background sets. 1080x1920, empty of people.
// The garden is the ONLY coloured world in the channel (owner 2026-12-23): low gold sun, green grass, pink blossom.
// The battlefield is our usual gray world (cold blue-gray light, smoke, ash); red is kept for the wound and the ribbon.
// The lying shot and the hard cut are seen from straight ABOVE, so both overhead sets share one world plane:
//   world = 4320 x 7680 (4 x the frame), the couple lies at the centre (CX, CY). TopCam s = 1 is the close shot,
//   s = 0.25 shows the whole battlefield (the pull-back ends there). Same camera + same spot = the cut matches exactly.
// Sets:
//   GardenWide  side view, the spin: low sun up left, blossom tree right, meadow          + GardenLight10
//   GardenBokeh the ribbon close-up: the same garden, out of focus, warm bokeh            + BokehLight10
//   GardenTop   overhead grass: tufts, clover, daisies, petals, sun dapples under leaves   + TopSunLight10
//   FieldTop    overhead mud: ruts, puddles, craters, wire, planks, drifting smoke, ash    + FieldTopLight10
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { MotivatedLight } from "./lighting";

type P = { f?: number; id?: string };
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const Blur: React.FC<{ id: string; s: number }> = ({ id, s }) => <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={s} /></filter>;

export const SUN10 = "#ffe7b0", COLD10 = "#c9d4e2", RIBBON = "#e0262f";
export const WW = 4320, WH = 7680, CX = WW / 2, CY = WH / 2;

/** overhead camera: s = zoom (1 = close), centred on world point (cx, cy) */
export const TopCam: React.FC<{ s: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ s, cx = CX, cy = CY, children }) => (
  <g transform={`translate(${W / 2} ${H / 2}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
);

/* ================= GARDEN, side view (the spin) ================= */
export const F_GARDEN = 1500;
const Petals: React.FC<{ f: number; n?: number; seed?: number; x0?: number; x1?: number; y0?: number; y1?: number; s?: number }> = ({ f, n = 26, seed = 7, x0 = 0, x1 = W, y0 = 0, y1 = H, s = 1 }) => {
  const r = rng(seed), w = x1 - x0, h = y1 - y0;
  return <g>{Array.from({ length: n }).map((_, i) => {
    const px = r() * w, py = r() * h, v = 0.6 + r() * 0.9, sz = (9 + r() * 9) * s, c = r() < 0.7 ? "#f6b9c8" : "#fbd8df";
    const x = x0 + ((px + f * v * 1.1 + 40 * Math.sin(f * 0.03 + i)) % w), y = y0 + ((py + f * v * 0.9) % h), a = (f * (1 + i % 3) * 2 + i * 47) % 360;
    return <ellipse key={i} cx={x} cy={y} rx={sz} ry={sz * 0.55} fill={c} opacity={0.85} transform={`rotate(${a} ${x} ${y})`} stroke="#c98597" strokeWidth={1.5} />;
  })}</g>;
};
const Bush: React.FC<{ x: number; y: number; w: number; seed: number; c?: string; fl?: string }> = ({ x, y, w, seed, c = "#5f9a4e", fl = "#f29bb5" }) => {
  const r = rng(seed), h = w * 0.5;
  const lumps = Array.from({ length: 7 }, (_, i) => { const u = (i + 0.5) / 7; return { lx: x - w / 2 + u * w, ly: y - h * (0.35 + 0.45 * Math.sin(u * Math.PI)) + r() * 10, lr: w * (0.14 + 0.06 * Math.sin(u * Math.PI)) }; });
  return (
    <g>
      {lumps.map((l, i) => <circle key={`o${i}`} cx={l.lx} cy={l.ly} r={l.lr + 5} fill="#1c1a1f" />)}<rect x={x - w / 2 - 5} y={y - h * 0.4} width={w + 10} height={h * 0.4 + 4} rx={10} fill="#1c1a1f" />
      {lumps.map((l, i) => <circle key={i} cx={l.lx} cy={l.ly} r={l.lr} fill={c} />)}<rect x={x - w / 2} y={y - h * 0.4} width={w} height={h * 0.4} fill={c} />
      {lumps.map((l, i) => <circle key={`h${i}`} cx={l.lx - l.lr * 0.3} cy={l.ly - l.lr * 0.3} r={l.lr * 0.45} fill="#86bd6c" opacity={0.6} />)}
      {Array.from({ length: Math.round(w / 24) }).map((_, i) => { const l = lumps[Math.floor(r() * lumps.length)], a = r() * Math.PI * 2, rr = r() * l.lr * 0.8; const fx = l.lx + Math.cos(a) * rr, fy = l.ly + Math.sin(a) * rr; return <g key={`f${i}`}><circle cx={fx} cy={fy} r={7 + r() * 4} fill={r() < 0.25 ? "#fff6f0" : fl} stroke="#b9677e" strokeWidth={2} /><circle cx={fx} cy={fy} r={2.5} fill="#ffd75e" /></g>; })}
    </g>
  );
};
const BlossomTree: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 11 }) => {
  const r = rng(seed);
  const blobs = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, rr = 0.55 + r() * 0.45; return { bx: Math.cos(a) * 300 * rr, by: -760 + Math.sin(a) * 230 * rr, br: 90 + r() * 70 }; });
  blobs.push({ bx: 0, by: -760, br: 260 }, { bx: -120, by: -700, br: 200 }, { bx: 130, by: -820, br: 190 });
  const hi = Array.from({ length: 9 }, () => ({ hx: -260 + r() * 360, hy: -980 + r() * 260, hr: 40 + r() * 40 }));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-40,0 Q-28,-200 -36,-420 Q-110,-540 -200,-600 L-180,-626 Q-90,-570 -22,-490 Q-8,-600 -50,-700 L-18,-712 Q22,-600 18,-510 Q80,-600 180,-650 L196,-624 Q100,-570 38,-430 Q28,-200 46,0 Z" fill="#6b5040" {...ink(6)} />
      <path d="M-6,-40 Q2,-220 -8,-400" stroke="#8c6c58" strokeWidth={8} fill="none" opacity={0.6} />
      {blobs.map((b, i) => <circle key={`o${i}`} cx={b.bx} cy={b.by} r={b.br + 5} fill="#1c1a1f" />)}
      {blobs.map((b, i) => <circle key={i} cx={b.bx} cy={b.by} r={b.br} fill="#eda7b8" />)}
      {blobs.filter((_, i) => i % 3 === 0).map((b, i) => <circle key={`m${i}`} cx={b.bx + b.br * 0.25} cy={b.by + b.br * 0.3} r={b.br * 0.6} fill="#df8ea3" opacity={0.7} />)}
      {hi.map((h, i) => <circle key={`h${i}`} cx={h.hx} cy={h.hy} r={h.hr} fill="#fbd3dd" />)}
      {Array.from({ length: 46 }).map((_, i) => <circle key={`d${i}`} cx={(r() - 0.5) * 640} cy={-560 - r() * 420} r={4 + r() * 6} fill={i % 4 ? "#fff3f5" : "#c96f88"} opacity={0.9} />)}
    </g>
  );
};
const GrassBlades: React.FC<{ y: number; n: number; seed: number; h: number; c: string; f?: number; x0?: number; x1?: number }> = ({ y, n, seed, h, c, f = 0, x0 = -20, x1 = W + 20 }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x = x0 + r() * (x1 - x0), hh = h * (0.5 + r() * 0.7), lean = (r() - 0.5) * 30 + 8 * Math.sin(f * 0.04 + x * 0.01); return <path key={i} d={`M${x - 6},${y} Q${x + lean * 0.4},${y - hh * 0.6} ${x + lean},${y - hh} Q${x + lean * 0.3 + 3},${y - hh * 0.5} ${x + 6},${y} Z`} fill={c} />; })}</g>;
};
export const SetGardenWide: React.FC<P> = ({ f = 0, id = "gw" }) => (
  <g>
    <defs><Grad id={`${id}sk`} stops={[[0, "#f4c98f"], [0.35, "#f9e2b8"], [0.7, "#eef0d6"]]} /><Grad id={`${id}gr`} stops={[[0, "#7fb865"], [1, "#3f7a3a"]]} /><Blur id={`${id}b`} s={6} /></defs>
    <rect width={W} height={H} fill={`url(#${id}sk)`} />
    <Light id={`${id}sun`} x={210} y={560} rx={760} ry={680} c="#fff4d2" o={0.95} />
    <circle cx={210} cy={560} r={92} fill="#fff8e4" /><circle cx={210} cy={560} r={130} fill="#fff1c8" opacity={0.4} />
    {/* soft clouds, lit gold from below-left */}
    <g opacity={0.75} filter={`url(#${id}b)`}>{[[640, 380, 190], [900, 620, 150], [360, 860, 210]].map(([x, y, w], i) => <ellipse key={i} cx={x + Math.sin(f * 0.006 + i) * 16} cy={y} rx={w} ry={w * 0.22} fill="#fff6e6" />)}</g>
    {/* far hills, hazy blue-green, then nearer green */}
    <path d="M-20,1230 Q160,1110 360,1170 Q560,1230 760,1120 Q920,1040 1100,1150 L1100,1400 L-20,1400 Z" fill="#a9c9a4" opacity={0.85} />
    <path d="M-20,1330 Q240,1220 480,1300 Q740,1380 1100,1260 L1100,1460 L-20,1460 Z" fill="#8ab67c" />
    {/* a row of small trees on the far hill */}
    {[120, 260, 640, 980].map((x, i) => <g key={x}><rect x={x - 5} y={1240 - (i % 2) * 30} width={10} height={44} fill="#6e6250" /><circle cx={x} cy={1226 - (i % 2) * 30} r={34} fill={i % 2 ? "#79a86a" : "#e9b6c2"} opacity={0.9} /></g>)}
    <BlossomTree x={1010} y={F_GARDEN - 10} s={0.82} />
    <rect y={F_GARDEN - 70} width={W} height={H - F_GARDEN + 70} fill={`url(#${id}gr)`} />
    <path d={`M-20,${F_GARDEN - 70} Q300,${F_GARDEN - 110} 560,${F_GARDEN - 76} Q840,${F_GARDEN - 44} 1100,${F_GARDEN - 90}`} {...ink(5)} fill="none" />
    <GrassBlades y={F_GARDEN - 66} n={90} seed={3} h={34} c="#6aa556" f={f} />
    <Bush x={90} y={F_GARDEN - 30} w={260} seed={5} /><Bush x={720} y={F_GARDEN - 46} w={200} seed={9} fl="#ffd3dc" />
    {/* meadow flowers in depth: small far, big near */}
    {Array.from({ length: 60 }).map((_, i) => { const r = rng(i * 13 + 5); const y = F_GARDEN - 40 + r() ** 1.6 * (H - F_GARDEN + 20), k = 0.5 + (y - F_GARDEN) / 400, x = r() * W, c = ["#f29bb5", "#fff7f2", "#ffd75e"][i % 3];
      return <g key={i}><path d={`M${x},${y} l0,${-18 * k}`} stroke="#3e7a36" strokeWidth={3 * k} /><circle cx={x} cy={y - 20 * k} r={8 * k} fill={c} stroke="#7a5a4a" strokeWidth={1.5 * k} /><circle cx={x} cy={y - 20 * k} r={3 * k} fill={c === "#ffd75e" ? "#e39a3a" : "#ffd75e"} /></g>; })}
    <GrassBlades y={H + 10} n={70} seed={8} h={120} c="#356c31" f={f} />
    <Petals f={f} n={30} />
    <Vignette id={id} v={0.28} />
  </g>
);
export const GardenLight10: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><MotivatedLight id="gw10" x={210} y={560} color={SUN10} core={0.01} pool={760} intensity={0.55} flicker={0.15 + 0.1 * Math.sin(f * 0.02)} />
    <MotivatedLight id="gw10g" x={300} y={F_GARDEN - 40} color="#ffd9a0" core={0.01} pool={520} intensity={0.3} /></g>
);

/* ================= GARDEN, out-of-focus background for the ribbon close-up ================= */
export const SetGardenBokeh: React.FC<P> = ({ f = 0, id = "gb" }) => {
  const r = rng(77);
  return (
    <g>
      <defs><Grad id={`${id}bg`} stops={[[0, "#f3d29e"], [0.5, "#c9d79f"], [1, "#5f9550"]]} /><Blur id={`${id}b`} s={22} /><Blur id={`${id}b2`} s={5} /></defs>
      <rect width={W} height={H} fill={`url(#${id}bg)`} />
      <g filter={`url(#${id}b)`}>
        <ellipse cx={180} cy={420} rx={420} ry={380} fill="#fff1cc" opacity={0.9} />
        <ellipse cx={900} cy={560} rx={360} ry={300} fill="#f2b3c2" opacity={0.85} />
        <ellipse cx={760} cy={300} rx={260} ry={200} fill="#f7c6d1" opacity={0.8} />
        <rect x={-50} y={1200} width={W + 100} height={800} fill="#4f8a45" />
        <ellipse cx={300} cy={1320} rx={320} ry={160} fill="#7fb468" />
      </g>
      {/* bokeh discs: warm sun sparkles and pink blossom */}
      <g filter={`url(#${id}b2)`}>{Array.from({ length: 34 }).map((_, i) => { const x = r() * W, y = r() * 1300, rr = 26 + r() * 60, c = r() < 0.55 ? "#fff6dc" : "#ffd0da"; return <circle key={i} cx={x + Math.sin(f * 0.01 + i) * 10} cy={y} r={rr} fill={c} opacity={0.22 + r() * 0.3} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={3} />; })}</g>
      <Petals f={f} n={12} s={1.8} seed={21} />
      <Vignette id={id} v={0.35} />
    </g>
  );
};
export const BokehLight10: React.FC<{ f?: number }> = () => <MotivatedLight id="gb10" x={160} y={400} color={SUN10} core={0.01} pool={820} intensity={0.45} />;

/* ================= GARDEN, from above (they lie face to face here) ================= */
const GX0 = CX - 900, GX1 = CX + 900, GY0 = CY - 1400, GY1 = CY + 1400;   // drawn area: room for a slow zoom
export const SetGardenTop: React.FC<P> = ({ f = 0, id = "gt" }) => {
  const r = rng(101);
  const tufts = Array.from({ length: 2200 }, () => ({ x: GX0 + r() * (GX1 - GX0), y: GY0 + r() * (GY1 - GY0), k: r(), a: r() * 360 }));
  return (
    <g>
      <defs><radialGradient id={`${id}g`} cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#86c06a" /><stop offset="0.6" stopColor="#5f9c4c" /><stop offset="1" stopColor="#3f7836" /></radialGradient><Blur id={`${id}b`} s={30} /></defs>
      <rect x={GX0} y={GY0} width={GX1 - GX0} height={GY1 - GY0} fill={`url(#${id}g)`} />
      {/* big soft patches of lighter / darker grass */}
      <g filter={`url(#${id}b)`} opacity={0.55}>{Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={GX0 + r() * (GX1 - GX0)} cy={GY0 + r() * (GY1 - GY0)} rx={120 + r() * 220} ry={80 + r() * 140} fill={i % 2 ? "#97cc78" : "#4a8a40"} />)}</g>
      {/* grass tufts seen from above: little stars of blades */}
      {tufts.map((t, i) => { const s = 10 + t.k * 16, c = t.k < 0.33 ? "#4c8a3f" : t.k < 0.66 ? "#6eab57" : "#8cc46e";
        return <path key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.a + 6 * Math.sin(f * 0.03 + i)})`} d={`M0,0 L${-s * 0.5},${-s} M0,0 L${s * 0.15},${-s * 1.2} M0,0 L${s * 0.7},${-s * 0.8} M0,0 L${s * 0.9},${s * 0.1}`} stroke={c} strokeWidth={4} strokeLinecap="round" />; })}
      {/* clover patches */}
      {Array.from({ length: 40 }).map((_, i) => { const x = GX0 + r() * (GX1 - GX0), y = GY0 + r() * (GY1 - GY0), s = 9 + r() * 5; return <g key={`c${i}`} transform={`translate(${x} ${y}) rotate(${r() * 360})`}>{[0, 120, 240].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * s} cy={Math.sin((a * Math.PI) / 180) * s} r={s} fill="#4f9443" stroke="#2f6a2b" strokeWidth={2} />)}</g>; })}
      {/* daisies and little pink flowers, open to the sky */}
      {Array.from({ length: 70 }).map((_, i) => { const x = GX0 + r() * (GX1 - GX0), y = GY0 + r() * (GY1 - GY0), pink = r() < 0.35, s = 8 + r() * 6;
        return <g key={`d${i}`} transform={`translate(${x} ${y})`}>{Array.from({ length: 8 }).map((_, k) => <ellipse key={k} cx={0} cy={-s} rx={s * 0.42} ry={s * 0.9} fill={pink ? "#f6a9be" : "#fffaf4"} stroke={pink ? "#c26f86" : "#b9b2a6"} strokeWidth={1.5} transform={`rotate(${k * 45})`} />)}<circle r={s * 0.5} fill="#ffcf4a" stroke="#c98b24" strokeWidth={1.5} /></g>; })}
      {/* fallen blossom petals lying on the grass */}
      {Array.from({ length: 90 }).map((_, i) => { const x = GX0 + r() * (GX1 - GX0), y = GY0 + r() * (GY1 - GY0), s = 9 + r() * 7; return <ellipse key={`p${i}`} cx={x} cy={y} rx={s} ry={s * 0.55} fill={r() < 0.6 ? "#f6b9c8" : "#fde2e8"} stroke="#c98597" strokeWidth={1.5} transform={`rotate(${r() * 360} ${x} ${y})`} />; })}
      {/* leaf shadows from the blossom tree above (top right), slowly moving: the sun comes through between them */}
      <g filter={`url(#${id}b)`} opacity={0.34}>{Array.from({ length: 14 }).map((_, i) => { const x = CX + 120 + r() * 800, y = GY0 + r() * 1300; return <ellipse key={`s${i}`} cx={x + 18 * Math.sin(f * 0.012 + i)} cy={y + 10 * Math.cos(f * 0.01 + i)} rx={110 + r() * 150} ry={70 + r() * 90} fill="#1d3b1a" />; })}</g>
      {/* falling petals passing over (they are between the camera and the grass) */}
      <Petals f={f} n={18} seed={33} x0={CX - 600} x1={CX + 600} y0={CY - 1000} y1={CY + 1000} s={1.6} />
    </g>
  );
};
export const TopSunLight10: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><MotivatedLight id="gt10" x={150} y={420} color={SUN10} core={0.01} pool={900} intensity={0.5} flicker={0.12 * Math.sin(f * 0.02)} /><Vignette id="gt10v" v={0.3} /></g>
);

/* ================= BATTLEFIELD, from above (the same spot after the cut, then the pull-back) ================= */
const blob = (r: () => number, rx: number, ry: number, n = 11, j = 0.28) => { const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)}`} Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)},${((p[1] + q[1]) / 2).toFixed(1)}`; }).join(" ") + " Z"; };
const Crater: React.FC<{ x: number; y: number; w: number; id: string; seed: number }> = ({ x, y, w, id, seed }) => {
  const r = rng(seed);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r() * 360})`}>
      <path d={blob(r, w * 1.5, w * 1.35, 13, 0.3)} fill="#2a2928" opacity={0.45} filter={`url(#${id})`} />
      {/* thrown-out clods around the hole */}
      {Array.from({ length: 22 }).map((_, i) => { const a = r() * Math.PI * 2, d = w * (1.05 + r() * 0.8), s = 6 + r() * 16; return <path key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${r() * 360})`} d={blob(r, s, s * 0.7, 6, 0.35)} fill={r() < 0.5 ? "#4b4845" : "#6c6762"} stroke="#1b1a19" strokeWidth={2.5} />; })}
      <path d={blob(r, w, w * 0.92, 13, 0.16)} fill="#67625d" {...ink(5)} />
      <path d={blob(r, w * 0.76, w * 0.7, 11, 0.18)} fill="#34312f" />
      <path d={blob(r, w * 0.5, w * 0.4, 9, 0.25)} fill="#383d42" />
      <path d={`M${-w * 0.36},${-w * 0.1} Q${-w * 0.1},${-w * 0.24} ${w * 0.2},${-w * 0.16}`} stroke="#9aa6b4" strokeWidth={5} fill="none" opacity={0.4} strokeLinecap="round" />
    </g>
  );
};
const Puddle: React.FC<{ x: number; y: number; rx: number; ry: number; a: number; seed: number }> = ({ x, y, rx, ry, a, seed }) => {
  const r = rng(seed);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d={blob(r, rx, ry, 10, 0.3)} fill="#3b4046" stroke="#1d1d1d" strokeWidth={4} />
      <path d={`M${-rx * 0.5},${-ry * 0.2} L${rx * 0.2},${-ry * 0.35}`} stroke="#9aa3ad" strokeWidth={Math.max(3, ry * 0.12)} strokeLinecap="round" opacity={0.25} />
    </g>
  );
};
const WireCoil: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number }> = ({ x0, y0, x1, y1, n = 16 }) => {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, r = 34;
  let d = "";
  for (let i = 0; i <= n * 8; i++) { const t = i / (n * 8), a = t * n * Math.PI * 2; const cx = x0 + dx * t + ux * Math.cos(a) * r * 0.6, cy = y0 + dy * t + uy * Math.cos(a) * r * 0.6; const ox = px * Math.sin(a) * r, oy = py * Math.sin(a) * r; d += `${i ? "L" : "M"}${(cx + ox).toFixed(1)},${(cy + oy).toFixed(1)}`; }
  return <g><path d={d} stroke="#121212" strokeWidth={6} fill="none" /><path d={d} stroke="#6e6c6a" strokeWidth={2.5} fill="none" /></g>;
};
const Plank: React.FC<{ x: number; y: number; w: number; a: number; broken?: boolean }> = ({ x, y, w, a, broken }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={broken ? `M0,0 L${w},0 L${w - 16},14 L${w + 4},26 L${w - 10},34 L0,34 Z` : `M0,0 L${w},0 L${w},34 L0,34 Z`} fill="#6d6559" {...ink(4)} />
    <path d={`M10,11 L${w - 20},11 M18,23 L${w * 0.6},23`} stroke="#4c463e" strokeWidth={3} />
  </g>
);
const RX0 = 0, RX1 = WW, RY0 = 0, RY1 = WH;
export const SetFieldTop: React.FC<P> = ({ f = 0, id = "ft" }) => {
  const r = rng(202);
  const rand = (a: number, b: number) => a + r() * (b - a);
  // keep the couple's spot (CX, CY) clear: plain trampled mud where she lay
  const away = (x: number, y: number, d = 520) => Math.hypot(x - CX, (y - CY) * 0.7) > d;
  const pick = (d = 520) => { for (let k = 0; k < 20; k++) { const x = rand(RX0, RX1), y = rand(RY0, RY1); if (away(x, y, d)) return [x, y]; } return [RX0, RY0]; };
  return (
    <g>
      <defs>
        <radialGradient id={`${id}g`} cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#5a5754" /><stop offset="1" stopColor="#3b3a38" /></radialGradient>
        <Blur id={`${id}b`} s={40} /><Blur id={`${id}b2`} s={14} /><Blur id={`${id}sm`} s={70} />
        {/* churned mud relief: noise lit from the upper left (the same side as the cold sky light) */}
        <filter id={`${id}mud`} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves={5} seed={4} result="n" />
          <feDiffuseLighting in="n" surfaceScale={9} diffuseConstant={1.05} lightingColor="#ffffff" result="l"><feDistantLight azimuth={225} elevation={38} /></feDiffuseLighting>
        </filter>
      </defs>
      <rect x={RX0} y={RY0} width={RX1 - RX0} height={RY1 - RY0} fill={`url(#${id}g)`} />
      {/* churned mud: big soft dark / light blotches */}
      <g filter={`url(#${id}b)`} opacity={0.6}>{Array.from({ length: 120 }).map((_, i) => <ellipse key={i} cx={rand(RX0, RX1)} cy={rand(RY0, RY1)} rx={rand(120, 420)} ry={rand(80, 260)} fill={i % 3 ? "#2e2d2c" : "#76726d"} />)}</g>
      <rect x={RX0} y={RY0} width={RX1 - RX0} height={RY1 - RY0} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.75} />
      {/* wet dark patches and dry pale crust, crisp enough to read in the close shot */}
      {Array.from({ length: 260 }).map((_, i) => { const x = rand(RX0, RX1), y = rand(RY0, RY1), s = rand(30, 120); return <path key={`w${i}`} transform={`translate(${x} ${y}) rotate(${rand(0, 360)})`} d={blob(r, s, s * rand(0.4, 0.8), 9, 0.35)} fill={i % 3 ? "#363433" : "#77716b"} opacity={i % 3 ? 0.55 : 0.4} />; })}
      {/* cart ruts: two parallel grooves that wander across the field */}
      {Array.from({ length: 7 }).map((_, i) => { let x = rand(RX0, RX1), y = rand(RY0, RY1), a = rand(0, Math.PI * 2); const pts: [number, number][] = [[x, y]]; for (let k = 0; k < 9; k++) { a += rand(-0.18, 0.18); x += Math.cos(a) * 220; y += Math.sin(a) * 220; pts.push([x, y]); }
        const off = (o: number) => pts.map((p, k) => { const q = pts[Math.min(k + 1, pts.length - 1)], pp = pts[Math.max(k - 1, 0)], dx = q[0] - pp[0], dy = q[1] - pp[1], L = Math.hypot(dx, dy) || 1; return `${k ? "L" : "M"}${(p[0] - (dy / L) * o).toFixed(0)},${(p[1] + (dx / L) * o).toFixed(0)}`; }).join(" ");
        return <g key={`r${i}`}>{[-70, 70].map((o) => <g key={o}><path d={off(o)} stroke="#242322" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} /><path d={off(o - 16)} stroke="#827c75" strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.4} /></g>)}</g>; })}
      {/* shell craters */}
      {Array.from({ length: 18 }).map((_, i) => { const [x, y] = pick(700); return <Crater key={`k${i}`} x={x} y={y} w={rand(110, 300)} id={`${id}b2`} seed={500 + i} />; })}
      {/* rain puddles holding the gray sky */}
      {Array.from({ length: 40 }).map((_, i) => { const [x, y] = pick(380); return <Puddle key={`p${i}`} x={x} y={y} rx={rand(50, 150)} ry={rand(34, 90)} a={rand(0, 180)} seed={700 + i} />; })}
      {/* clods and stones */}
      {Array.from({ length: 1400 }).map((_, i) => { const x = rand(RX0, RX1), y = rand(RY0, RY1), s = rand(5, 18), g = r(); return <g key={`s${i}`} transform={`translate(${x} ${y})`}><path d={blob(r, s, s * 0.75, 7, 0.3)} fill={g < 0.5 ? "#4a4846" : "#625e5a"} stroke="#1d1c1b" strokeWidth={2} /><circle cx={-s * 0.3} cy={-s * 0.3} r={s * 0.3} fill="#8a857f" opacity={0.5} /></g>; })}
      {/* barbed wire coils and broken duckboards */}
      <WireCoil x0={300} y0={2300} x1={1900} y1={2050} n={22} /><WireCoil x0={2700} y0={5600} x1={4100} y1={5900} n={20} /><WireCoil x0={3300} y0={1300} x1={4300} y1={1900} n={14} />
      {Array.from({ length: 18 }).map((_, i) => { const [x, y] = pick(600); return <Plank key={`b${i}`} x={x} y={y} w={rand(140, 260)} a={rand(0, 180)} broken={i % 2 === 0} />; })}
      {/* close to the couple: the mud where they lie, trampled, a few small stones, boot prints */}
      {Array.from({ length: 10 }).map((_, i) => { const x = CX + rand(-520, 520), y = CY + rand(-760, 760); return <g key={`f${i}`} transform={`translate(${x} ${y}) rotate(${rand(0, 360)})`}><ellipse rx={18} ry={42} fill="#2f2e2d" opacity={0.6} /><ellipse cy={-50} rx={14} ry={16} fill="#2f2e2d" opacity={0.6} /></g>; })}
      {/* ash lying on the mud */}
      {Array.from({ length: 500 }).map((_, i) => <circle key={`a${i}`} cx={rand(RX0, RX1)} cy={rand(RY0, RY1)} r={rand(2, 5)} fill="#c2c3c4" opacity={0.35} />)}
      {/* smoke drifting low over the field: its shadow on the mud, then the smoke itself */}
      <g filter={`url(#${id}sm)`}>{Array.from({ length: 14 }).map((_, i) => { const x = rand(RX0, RX1), y = rand(RY0, RY1), w = rand(400, 900); return <g key={`m${i}`}><ellipse cx={x + f * 0.6 + 120} cy={y + 160} rx={w} ry={w * 0.45} fill="#141414" opacity={0.25} /><ellipse cx={x + f * 0.6} cy={y} rx={w} ry={w * 0.45} fill="#b7b9bb" opacity={0.3} /></g>; })}</g>
    </g>
  );
};
/** falling ash, drawn in SCREEN space over the overhead camera (it is between the camera and the ground) */
export const AshFall10: React.FC<{ f: number; n?: number }> = ({ f, n = 60 }) => { const r = rng(909); return <g>{Array.from({ length: n }).map((_, i) => { const x0 = r() * W, y0 = r() * H, v = 0.6 + r() * 1.4, s = 2 + r() * 5; return <ellipse key={i} cx={(x0 + f * v * 0.7 + 24 * Math.sin(f * 0.03 + i)) % W} cy={(y0 + f * v * 0.9) % H} rx={s} ry={s * 0.6} fill="#e1e3e5" opacity={0.25 + 0.35 * r()} />; })}</g>; };
export const FieldTopLight10: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#5f7590" opacity={0.16} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="ft10" x={160} y={260} color={COLD10} core={0.01} pool={900} intensity={0.35} />
    <MotivatedLight id="ft10f" x={1040} y={1820} color="#e8d2b8" core={0.01} pool={520} intensity={0.22} flicker={0.4 + 0.3 * Math.sin(f * 0.21)} />
    <AshFall10 f={f} /><Vignette id="ft10v" v={0.62} />
  </g>
);

/* ---------- boards ---------- */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SetGardenWide {...p} /><GardenLight10 f={p.f} /></g>, name: "1 · Garden (the spin)" },
  { el: (p) => <g><SetGardenBokeh {...p} /><BokehLight10 /></g>, name: "2 · Garden blur (ribbon close-up)" },
  { el: (p) => <g><TopCam s={1}><SetGardenTop {...p} /></TopCam><TopSunLight10 f={p.f} /></g>, name: "3 · Garden from above (lying)" },
  { el: (p) => <g><TopCam s={1}><SetFieldTop {...p} /></TopCam><FieldTopLight10 f={p.f} /></g>, name: "4 · Battlefield from above (the cut)" },
  { el: (p) => <g><TopCam s={0.5}><SetFieldTop {...p} /></TopCam><FieldTopLight10 f={p.f} /></g>, name: "5 · Pull-back, halfway" },
  { el: (p) => <g><TopCam s={0.25}><SetFieldTop {...p} /></TopCam><FieldTopLight10 f={p.f} /></g>, name: "6 · Pull-back, the end" },
];
export const Day10SetFull: React.FC<{ i: number }> = ({ i }) => { const S = SETS[i]; return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><S.el f={30} id={`d10f${i}`} /></svg></AbsoluteFill>; };
export const DAY10_SET_NAMES = SETS.map((s) => s.name);
