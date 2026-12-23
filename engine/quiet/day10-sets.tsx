// Day 10 ("LAST THOUGHT") background sets, v2 (owner 2026-12-23: low side view for the lying shot and the cut; a sharper
// sunset + blossom behind the ribbon close-up). 1080x1920, empty of people.
// The garden is the ONLY coloured world in the channel: a low sunset sun, green meadow, pink blossom.
// The battlefield is its gray TWIN: the same hills, the same tree (shattered, no blossom), the same sun spot (a pale disc
// in the smoke), mounds where the bushes were. So at the hard cut the frame stays identical and only the world changes.
// One world in screen units (SideCam s = 1 = the spin shot). The couple lies at SPOT; the close lying shot is
// SideCam CLOSE; the battlefield pull-back zooms from CLOSE out to WIDE (whole field, sky and smoke).
// Sets:  Garden (+ GardenLight10)   GardenBokeh (+ BokehLight10)   Field (+ FieldLight10)
//        GrassFore / MudFore = blurred near-ground layer in front of the camera for the close shot (screen space)
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { Smoke as FireSmoke } from "./day05-sets";

type P = { f?: number; id?: string };
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const Blur: React.FC<{ id: string; s: number }> = ({ id, s }) => <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={s} /></filter>;
const blob = (r: () => number, rx: number, ry: number, n = 11, j = 0.28) => { const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)}`} Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)},${((p[1] + q[1]) / 2).toFixed(1)}`; }).join(" ") + " Z"; };

export const SUN10 = "#ffd9a0", COLD10 = "#c9d4e2", RIBBON = "#e0262f";
/** world layout shared by both twins */
export const F_GARDEN = 1430;                         // the far edge of the meadow (ground line at the hills)
export const SUN_P: [number, number] = [380, 1180];   // low sunset sun, just above the hills
export const TREE_X = 1010, SPOT: [number, number] = [560, 1640];
export const CLOSE = { s: 2.6, cx: 560, cy: 1518 }, WIDE = { s: 0.9, cx: 540, cy: 1060 };
const WX0 = -700, WX1 = 1800, WY0 = -300, WY1 = 2500;   // drawn area (room for the pull-back)
const HILL_FAR = "M-700,1290 Q-400,1200 -100,1250 Q160,1130 360,1200 Q560,1260 760,1150 Q920,1080 1100,1180 Q1400,1240 1800,1170 L1800,1500 L-700,1500 Z";
const HILL_NEAR = "M-700,1380 Q-300,1300 0,1350 Q240,1270 480,1340 Q740,1410 1100,1300 Q1450,1250 1800,1330 L1800,1520 L-700,1520 Z";
const BUSHES: [number, number, number][] = [[90, F_GARDEN + 40, 260], [720, F_GARDEN + 24, 200], [-280, F_GARDEN + 60, 300], [1400, F_GARDEN + 50, 280]];

/** side camera: s = zoom, centred on world point (cx, cy) */
export const SideCam: React.FC<{ s: number; cx: number; cy: number; children: React.ReactNode }> = ({ s, cx, cy, children }) => (
  <g transform={`translate(${W / 2} ${H / 2}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
);

/* ================= GARDEN (the spin, and low and close for the lying shot) ================= */
export const Petals: React.FC<{ f: number; n?: number; seed?: number; x0?: number; x1?: number; y0?: number; y1?: number; s?: number }> = ({ f, n = 26, seed = 7, x0 = 0, x1 = W, y0 = 0, y1 = H, s = 1 }) => {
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
export const GrassBlades: React.FC<{ y: number; n: number; seed: number; h: number; c: string; f?: number; x0?: number; x1?: number }> = ({ y, n, seed, h, c, f = 0, x0 = -20, x1 = W + 20 }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x = x0 + r() * (x1 - x0), hh = h * (0.5 + r() * 0.7), lean = (r() - 0.5) * 30 + 8 * Math.sin(f * 0.04 + x * 0.01); return <path key={i} d={`M${x - 6},${y} Q${x + lean * 0.4},${y - hh * 0.6} ${x + lean},${y - hh} Q${x + lean * 0.3 + 3},${y - hh * 0.5} ${x + 6},${y} Z`} fill={c} />; })}</g>;
};
/** grass blades scattered over a depth band (each blade on its own baseline), sized by depth: no rows, no edges */
const GrassScatter: React.FC<{ f: number; y0: number; y1: number; n: number; seed: number; x0?: number; x1?: number }> = ({ f, y0, y1, n, seed, x0 = WX0, x1 = WX1 }) => {
  const r = rng(seed), cs = ["#5d9c48", "#4b8a3d", "#76b05a", "#3f7a35"];
  const bl = Array.from({ length: n }, () => ({ x: x0 + r() * (x1 - x0), y: y0 + r() * (y1 - y0), k: r(), c: cs[Math.floor(r() * 4)], l: (r() - 0.5) * 26 })).sort((a, b) => a.y - b.y);
  return <g>{bl.map((b, i) => { const d = Math.max(0.12, (b.y - F_GARDEN) / (H - F_GARDEN)), hh = (10 + b.k * 16) * d * 2.2, w = 2.6 * d * 2, lean = b.l * d + 4 * Math.sin(f * 0.04 + b.x * 0.02);
    return <path key={i} d={`M${b.x - w},${b.y} Q${b.x + lean * 0.4},${b.y - hh * 0.6} ${b.x + lean},${b.y - hh} Q${b.x + lean * 0.3 + w * 0.5},${b.y - hh * 0.5} ${b.x + w},${b.y} Z`} fill={b.c} />; })}</g>;
};
/** depth scale on the meadow: 0 at the far edge, ~1 at the bottom of the spin frame */
const depth = (y: number) => Math.max(0.12, (y - F_GARDEN) / (H - F_GARDEN));
export const SetGarden: React.FC<P> = ({ f = 0, id = "gw" }) => (
  <g>
    <defs><Grad id={`${id}sk`} stops={[[0, "#c98a86"], [0.35, "#efb08a"], [0.6, "#f8d39c"], [0.68, "#ffe6b6"]]} /><Grad id={`${id}gr`} stops={[[0, "#9cbd5f"], [0.25, "#6fa652"], [1, "#336a31"]]} /><Blur id={`${id}b`} s={6} /></defs>
    <rect x={WX0} y={WY0} width={WX1 - WX0} height={WY1 - WY0} fill={`url(#${id}sk)`} />
    <Light id={`${id}sun`} x={SUN_P[0]} y={SUN_P[1]} rx={900} ry={620} c="#fff0c8" o={0.95} />
    <circle cx={SUN_P[0]} cy={SUN_P[1]} r={150} fill="#fff1c8" opacity={0.35} /><circle cx={SUN_P[0]} cy={SUN_P[1]} r={78} fill="#fffaea" />
    {/* long sunset clouds, gold underneath */}
    <g filter={`url(#${id}b)`}>{[[640, 520, 260], [100, 760, 230], [900, 880, 200], [420, 980, 300], [1300, 700, 260]].map(([x, y, w], i) => <g key={i}><ellipse cx={x + Math.sin(f * 0.006 + i) * 16} cy={y} rx={w} ry={w * 0.13} fill="#f7c7b0" opacity={0.8} /><ellipse cx={x + 10 + Math.sin(f * 0.006 + i) * 16} cy={y + w * 0.07} rx={w * 0.85} ry={w * 0.06} fill="#ffe5b4" opacity={0.9} /></g>)}</g>
    <path d={HILL_FAR} fill="#c9a9a6" opacity={0.75} />
    {[-200, 120, 260, 640, 980, 1320].map((x, i) => <g key={x}><rect x={x - 5} y={1214 - (i % 2) * 34} width={10} height={44} fill="#8a6f66" /><circle cx={x} cy={1200 - (i % 2) * 34} r={32} fill={i % 2 ? "#a2b07a" : "#eab3bd"} opacity={0.9} /></g>)}
    <path d={HILL_NEAR} fill="#93b66e" />
    <path d={HILL_NEAR.split(" L")[0]} stroke="#ffe2a6" strokeWidth={8} fill="none" opacity={0.7} />
    <BlossomTree x={TREE_X} y={F_GARDEN + 60} s={0.82} />
    <rect x={WX0} y={F_GARDEN} width={WX1 - WX0} height={WY1 - F_GARDEN} fill={`url(#${id}gr)`} />
    <path d={`M${WX0},${F_GARDEN} Q300,${F_GARDEN - 30} 560,${F_GARDEN - 6} Q840,${F_GARDEN + 16} ${WX1},${F_GARDEN - 20}`} {...ink(5)} fill="none" />
    <GrassBlades y={F_GARDEN + 4} n={160} seed={3} h={30} c="#7cb25a" f={f} x0={WX0} x1={WX1} />
    {BUSHES.map(([x, y, w], i) => <Bush key={i} x={x} y={y} w={w} seed={5 + i * 4} fl={i % 2 ? "#ffd3dc" : "#f29bb5"} />)}
    {/* meadow flowers in depth: small far, big near */}
    {Array.from({ length: 140 }).map((_, i) => { const r = rng(i * 13 + 5); const y = F_GARDEN + 10 + r() ** 1.5 * (WY1 - F_GARDEN), k = depth(y) * 1.3, x = WX0 + r() * (WX1 - WX0), c = ["#f29bb5", "#fff7f2", "#ffd75e"][i % 3];
      return <g key={i}><path d={`M${x},${y} l0,${-18 * k}`} stroke="#3e7a36" strokeWidth={3 * k} /><circle cx={x} cy={y - 20 * k} r={8 * k} fill={c} stroke="#7a5a4a" strokeWidth={1.5 * k} /><circle cx={x} cy={y - 20 * k} r={3 * k} fill={c === "#ffd75e" ? "#e39a3a" : "#ffd75e"} /></g>; })}
    {/* the patch where they lie: fine grass and a few flowers, small in the world, big in the close shot */}
    <GrassScatter f={f} y0={SPOT[1] - 160} y1={SPOT[1] + 200} n={900} seed={44} />
    {Array.from({ length: 18 }).map((_, i) => { const r = rng(i * 7 + 90); const x = SPOT[0] - 300 + r() * 600, y = SPOT[1] - 30 + r() * 120, c = ["#f29bb5", "#fff7f2", "#ffd75e"][i % 3]; return <g key={`n${i}`}><path d={`M${x},${y} q2,-8 0,-14`} stroke="#3e7a36" strokeWidth={2} fill="none" /><circle cx={x} cy={y - 15} r={4.5} fill={c} stroke="#7a5a4a" strokeWidth={1} /><circle cx={x} cy={y - 15} r={1.6} fill="#e39a3a" /></g>; })}
    <GrassBlades y={WY1} n={140} seed={8} h={150} c="#2f622c" f={f} x0={WX0} x1={WX1} />
    <Petals f={f} n={40} x0={WX0} x1={WX1} y0={WY0} y1={WY1} />
    <Petals f={f} n={14} seed={61} x0={SPOT[0] - 260} x1={SPOT[0] + 260} y0={SPOT[1] - 400} y1={SPOT[1] + 200} s={0.4} />
  </g>
);
export const GardenLight10: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><MotivatedLight id="gw10" x={SUN_P[0]} y={SUN_P[1]} color={SUN10} core={0.01} pool={760} intensity={0.55} flicker={0.15 + 0.1 * Math.sin(f * 0.02)} /></g>
);
/** close shot only: soft out-of-focus grass blades right in front of the camera */
export const GrassFore: React.FC<{ f: number; o?: number }> = ({ f, o = 1 }) => (
  <g opacity={o}><defs><Blur id="gfb" s={9} /></defs><g filter="url(#gfb)"><GrassBlades y={H + 40} n={46} seed={71} h={420} c="#2c5a28" f={f} /><GrassBlades y={H + 40} n={20} seed={72} h={300} c="#4f8c3c" f={f} /></g>
    {[[90, 1720, "#f29bb5"], [980, 1660, "#fff7f2"]].map(([x, y, c], i) => <g key={i} filter="url(#gfb)"><path d={`M${x},${H} L${x},${y}`} stroke="#2c5a28" strokeWidth={14} /><circle cx={x as number} cy={y as number} r={46} fill={c as string} opacity={0.85} /></g>)}</g>
);

/* ================= GARDEN behind the ribbon close-up: the sunset, blossom branches framing the top ================= */
export const Branch: React.FC<{ x: number; y: number; a: number; s: number; seed: number }> = ({ x, y, a, s, seed }) => {
  const r = rng(seed);
  const pts = Array.from({ length: 7 }, (_, i) => [i * 120, Math.sin(i * 0.9) * 30 + i * 18] as [number, number]);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d={`M${pts.map((p) => p.join(",")).join(" L")}`} stroke="#3e2c26" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${pts.map((p) => p.join(",")).join(" L")}`} stroke="#6b5040" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {pts.slice(1).map((p, i) => <path key={`t${i}`} d={`M${p[0]},${p[1]} q40,${i % 2 ? 50 : -50} 90,${i % 2 ? 70 : -60}`} stroke="#5a4236" strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {Array.from({ length: 46 }).map((_, i) => { const p = pts[1 + Math.floor(r() * 6)], fx = p[0] + (r() - 0.4) * 140, fy = p[1] + (r() - 0.5) * 120, rr = 13 + r() * 9;
        return <g key={i} transform={`translate(${fx} ${fy}) rotate(${r() * 72})`}>{[0, 72, 144, 216, 288].map((k) => <ellipse key={k} cx={0} cy={-rr * 0.75} rx={rr * 0.55} ry={rr * 0.8} fill={i % 4 ? "#f6b6c6" : "#fde3e9"} stroke="#c47a90" strokeWidth={2} transform={`rotate(${k})`} />)}<circle r={rr * 0.3} fill="#ffd36a" /></g>; })}
    </g>
  );
};
export const SetGardenBokeh: React.FC<P> = ({ f = 0, id = "gb" }) => {
  const r = rng(77);
  return (
    <g>
      <defs><Grad id={`${id}bg`} stops={[[0, "#d98f86"], [0.38, "#f4b98c"], [0.56, "#ffe1a8"], [0.6, "#c9b27c"], [1, "#4f8a45"]]} /><Blur id={`${id}b`} s={4} /><Blur id={`${id}b2`} s={10} /></defs>
      <rect width={W} height={H} fill={`url(#${id}bg)`} />
      {/* the big low sun right behind where the hands will be */}
      <Light id={`${id}sun`} x={540} y={1030} rx={900} ry={760} c="#fff1c6" o={1} />
      <circle cx={540} cy={1060} r={210} fill="#fff4d4" opacity={0.4} /><circle cx={540} cy={1060} r={130} fill="#fffbee" />
      {/* soft hills on the horizon, lit gold on top */}
      <g filter={`url(#${id}b)`}><path d="M-40,1110 Q180,1020 400,1080 Q620,1140 820,1050 Q960,1000 1120,1060 L1120,1300 L-40,1300 Z" fill="#c8a38f" opacity={0.85} /><path d="M-40,1180 Q300,1110 560,1170 Q820,1230 1120,1150 L1120,1400 L-40,1400 Z" fill="#8fae6a" /></g>
      <rect y={1300} width={W} height={H - 1300} fill="#5e9a4c" filter={`url(#${id}b2)`} />
      {/* sun rays through the branches */}
      <g opacity={0.22}>{[-62, -38, -14, 12, 36, 58].map((a, i) => <path key={i} d={`M540,1060 L${540 + Math.sin(((a - 4) * Math.PI) / 180) * 1600},${1060 - Math.cos(((a - 4) * Math.PI) / 180) * 1600} L${540 + Math.sin(((a + 4) * Math.PI) / 180) * 1600},${1060 - Math.cos(((a + 4) * Math.PI) / 180) * 1600} Z`} fill="#fff3d0" opacity={0.6 + 0.4 * Math.sin(f * 0.03 + i)} />)}</g>
      {/* blossom branches framing the top: sharp, the near one a little soft */}
      <Branch x={1180} y={140} a={168} s={1.1} seed={3} />
      <Branch x={-120} y={420} a={-18} s={0.9} seed={8} />
      <g filter={`url(#${id}b)`}><Branch x={1240} y={560} a={196} s={1.3} seed={12} /></g>
      {/* petals glowing in the light, and a few floating sparkles */}
      <Petals f={f} n={22} s={1.7} seed={21} />
      {Array.from({ length: 24 }).map((_, i) => { const x = r() * W, y = 300 + r() * 1300; return <circle key={i} cx={x + Math.sin(f * 0.02 + i) * 14} cy={y - (f * 0.3) % 60} r={3 + r() * 4} fill="#fff8e0" opacity={0.5 + 0.4 * Math.sin(f * 0.07 + i)} />; })}
      <Vignette id={id} v={0.32} />
    </g>
  );
};
export const BokehLight10: React.FC<{ f?: number }> = () => <MotivatedLight id="gb10" x={540} y={1060} color={SUN10} core={0.01} pool={860} intensity={0.45} />;

/* ================= BATTLEFIELD: the garden's gray twin ================= */
/** the blossom tree's trunk, shattered: same shape and place, the crown blown off */
const DeadTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40,0 Q-28,-200 -36,-420 Q-90,-500 -150,-540 L-160,-580 L-126,-548 Q-80,-520 -22,-470 L-34,-560 L-10,-600 L-2,-540 L6,-640 L18,-560 Q60,-600 120,-610 L150,-640 L140,-596 Q90,-560 38,-430 Q28,-200 46,0 Z" fill="#0e1117" {...ink(6)} />
    <path d="M-6,-40 Q2,-220 -8,-400" stroke="#4a4d51" strokeWidth={8} fill="none" opacity={0.7} />
    <path d="M-30,-300 l26,30 M10,-180 l20,-26" stroke="#141517" strokeWidth={4} />
  </g>
);
const Mound: React.FC<{ x: number; y: number; w: number; seed: number }> = ({ x, y, w, seed }) => {
  const r = rng(seed), h = w * 0.36;
  return (
    <g>
      <path d={`M${x - w / 2 - 20},${y} Q${x - w * 0.4},${y - h} ${x},${y - h * 1.05} Q${x + w * 0.4},${y - h} ${x + w / 2 + 20},${y} Z`} fill="#24272e" {...ink(5)} />
      {Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${x - w * 0.42 + i * w * 0.2} ${y - h * (0.25 + 0.5 * Math.sin(((i + 0.5) / 5) * Math.PI))})`}><path d={`M0,0 Q-6,-22 8,-34 Q40,-40 70,-34 Q82,-18 72,0 Q36,6 0,0 Z`} fill={i % 2 ? "#3c3f47" : "#353840"} {...ink(3)} /></g>)}
      {Array.from({ length: 10 }).map((_, i) => { const s = 6 + r() * 12; return <path key={`s${i}`} transform={`translate(${x - w / 2 + r() * w} ${y - r() * 8})`} d={blob(r, s, s * 0.7, 6, 0.3)} fill="#4c4a47" stroke="#1b1a19" strokeWidth={2} />; })}
    </g>
  );
};
const Smoke: React.FC<React.ComponentProps<typeof FireSmoke>> = (p) => <g style={{ filter: "saturate(0.15)" }}><FireSmoke {...p} /></g>;
export const SetField: React.FC<P> = ({ f = 0, id = "bf" }) => {
  const r = rng(202);
  const rand = (a: number, b: number) => a + r() * (b - a);
  const dk = (y: number) => Math.max(0.12, (y - F_GARDEN) / (H - F_GARDEN));
  const nearSpot = (x: number, y: number) => Math.abs(x - SPOT[0]) < 360 && Math.abs(y - SPOT[1]) < 110;
  return (
    <g>
      <defs>
        <Grad id={`${id}sk`} stops={[[0, "#060a12"], [0.38, "#111a29"], [0.58, "#26304a"], [0.665, "#6a4a3c"]]} /><Grad id={`${id}gr`} stops={[[0, "#383b44"], [0.3, "#2a2d35"], [1, "#121419"]]} />
        <Blur id={`${id}b`} s={10} /><Blur id={`${id}b2`} s={24} />
        <filter id={`${id}mud`} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves={5} seed={4} result="n" />
          <feDiffuseLighting in="n" surfaceScale={7} diffuseConstant={1.05} lightingColor="#ffffff"><feDistantLight azimuth={225} elevation={34} /></feDiffuseLighting>
        </filter>
      </defs>
      <rect x={WX0} y={WY0} width={WX1 - WX0} height={WY1 - WY0} fill={`url(#${id}sk)`} />
      {/* night: a pale moon where the sunset sun was, half hidden by smoke */}
      <Light id={`${id}sun`} x={SUN_P[0]} y={SUN_P[1] - 120} rx={520} ry={420} c="#b9c8de" o={0.3} />
      <circle cx={SUN_P[0]} cy={SUN_P[1] - 120} r={62} fill="#dfe6ef" opacity={0.5} />
      {/* fires burning beyond the ridge: the one warm light of the night */}
      <Light id={`${id}fgT`} x={TREE_X - 40} y={1250} rx={620} ry={260} c="#ff8c3c" o={0.9} /><Light id={`${id}fgT2`} x={TREE_X - 40} y={1290} rx={300} ry={110} c="#ffb070" o={0.7} />
      {/* fires behind the ridges and their smoke columns */}
      {[[-260, 1240], [820, 1170], [1500, 1220]].map(([x, y], i) => <g key={i}><Light id={`${id}fg${i}`} x={x} y={y} rx={420} ry={190} c="#ff9a4a" o={0.75} /><Smoke f={f + i * 30} x={x} y={y + 20} id={`${id}s${i}`} s={2.4} o={0.65} seed={3 + i * 5} /></g>)}
      <g filter={`url(#${id}b2)`} opacity={0.6}>{[[640, 520, 420], [100, 760, 360], [1100, 880, 380], [420, 980, 460]].map(([x, y, w], i) => <ellipse key={i} cx={x + f * 0.2 + Math.sin(i) * 20} cy={y} rx={w} ry={w * 0.22} fill="#4a4d50" />)}</g>
      <path d={HILL_FAR} fill="#1b2130" /><path d={HILL_FAR.split(" L")[0]} stroke="#c8703a" strokeWidth={5} fill="none" opacity={0.45} />
      {[-200, 120, 260, 640, 980, 1320].map((x, i) => <g key={x}><path d={`M${x - 5},${1258 - (i % 2) * 34} L${x - 3},${1196 - (i % 2) * 34} L${x + 4},${1214 - (i % 2) * 34} L${x + 5},${1258 - (i % 2) * 34} Z`} fill="#0c0f15" /></g>)}
      <path d={HILL_NEAR} fill="#151a24" /><path d={HILL_NEAR.split(" L")[0]} stroke="#a85e34" strokeWidth={4} fill="none" opacity={0.35} />
      {/* the wire fence along the far edge */}
      {Array.from({ length: 12 }).map((_, i) => { const x = WX0 + 60 + i * 220; return <g key={`w${i}`}><path d={`M${x},${F_GARDEN + 6} L${x + (i % 3 - 1) * 8},${F_GARDEN - 80}`} stroke="#1c1d1f" strokeWidth={9} strokeLinecap="round" /></g>; })}
      {[0, 1, 2].map((k) => <path key={`l${k}`} d={Array.from({ length: 11 }).map((_, i) => { const x = WX0 + 60 + i * 220, y = F_GARDEN - 70 + k * 24; return `${i ? `Q${x - 110},${y + 18}` : "M"} ${x},${y}`; }).join(" ")} stroke="#232426" strokeWidth={3} fill="none" />)}
      <DeadTree x={TREE_X} y={F_GARDEN + 60} s={0.82} />
      <rect x={WX0} y={F_GARDEN} width={WX1 - WX0} height={WY1 - F_GARDEN} fill={`url(#${id}gr)`} />
      <rect x={WX0} y={F_GARDEN} width={WX1 - WX0} height={WY1 - F_GARDEN} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.7} />
      <path d={`M${WX0},${F_GARDEN} Q300,${F_GARDEN - 30} 560,${F_GARDEN - 6} Q840,${F_GARDEN + 16} ${WX1},${F_GARDEN - 20}`} {...ink(5)} fill="none" />
      {BUSHES.map(([x, y, w], i) => <Mound key={i} x={x} y={y} w={w} seed={9 + i} />)}
      {/* shell holes in depth (flattened by the low camera), puddles holding the gray sky */}
      {Array.from({ length: 14 }).map((_, i) => { const y = F_GARDEN + 40 + r() ** 1.3 * (WY1 - F_GARDEN - 40), k = dk(y), x = rand(WX0, WX1); if (nearSpot(x, y)) return null; const w = 170 * k + 40;
        return <g key={`c${i}`}><ellipse cx={x} cy={y} rx={w * 1.2} ry={w * 0.22} fill="#5e5a55" {...ink(4)} /><ellipse cx={x} cy={y + w * 0.03} rx={w} ry={w * 0.16} fill="#1f1e1d" /><ellipse cx={x + w * 0.1} cy={y + w * 0.06} rx={w * 0.55} ry={w * 0.07} fill="#4b5157" /></g>; })}
      {Array.from({ length: 22 }).map((_, i) => { const y = F_GARDEN + 30 + r() ** 1.4 * (WY1 - F_GARDEN), k = dk(y), x = rand(WX0, WX1); const w = 90 * k + 16; return <g key={`p${i}`}><ellipse cx={x} cy={y} rx={w} ry={w * 0.14} fill="#3f454b" stroke="#1c1c1c" strokeWidth={3} /><path d={`M${x - w * 0.5},${y - w * 0.03} L${x + w * 0.2},${y - w * 0.05}`} stroke="#9aa3ad" strokeWidth={Math.max(2, w * 0.03)} opacity={0.3} /></g>; })}
      {/* clods, stones and broken planks: small far, big near */}
      {Array.from({ length: 420 }).map((_, i) => { const y = F_GARDEN + 6 + r() ** 1.4 * (WY1 - F_GARDEN), k = dk(y), x = rand(WX0, WX1), s = (6 + r() * 14) * k * 1.6; return <g key={`s${i}`} transform={`translate(${x} ${y})`}><path d={blob(r, s, s * 0.6, 7, 0.3)} fill={r() < 0.5 ? "#4a4744" : "#605b56"} stroke="#1b1a19" strokeWidth={Math.max(1.2, 2.5 * k)} /><ellipse cx={-s * 0.3} cy={-s * 0.25} rx={s * 0.3} ry={s * 0.15} fill="#8a847d" opacity={0.45} /></g>; })}
      {Array.from({ length: 9 }).map((_, i) => { const y = F_GARDEN + 60 + r() * (WY1 - F_GARDEN - 60), k = dk(y), x = rand(WX0, WX1); if (nearSpot(x, y)) return null; return <g key={`b${i}`} transform={`translate(${x} ${y}) rotate(${rand(-14, 14)}) scale(${k})`}><path d="M0,0 L180,0 L164,12 L186,24 L0,24 Z" fill="#5d564d" {...ink(3)} /></g>; })}
      {/* the mud where they lie: trampled, wet, a few stones (small in the world, big in the close shot) */}
      <ellipse cx={SPOT[0]} cy={SPOT[1] + 30} rx={340} ry={46} fill="#2f2d2b" opacity={0.55} />
      <ellipse cx={SPOT[0] + 210} cy={SPOT[1] + 50} rx={70} ry={10} fill="#41474d" stroke="#1c1c1c" strokeWidth={2} />
      {Array.from({ length: 40 }).map((_, i) => { const x = SPOT[0] - 330 + r() * 660, y = SPOT[1] - 10 + r() * 110, s = 2 + r() * 6; return <path key={`n${i}`} transform={`translate(${x} ${y})`} d={blob(r, s, s * 0.6, 6, 0.3)} fill={r() < 0.5 ? "#4a4744" : "#6a645e"} stroke="#1b1a19" strokeWidth={1.2} />; })}
      {/* ash settled on everything near the camera */}
      {Array.from({ length: 300 }).map((_, i) => { const y = F_GARDEN + r() * (WY1 - F_GARDEN), k = dk(y); return <circle key={`a${i}`} cx={rand(WX0, WX1)} cy={y} r={(1 + r() * 2.4) * k * 1.6} fill="#c2c3c4" opacity={0.35} />; })}
    </g>
  );
};
/** falling ash in screen space (between the camera and everything) */
export const AshFall10: React.FC<{ f: number; n?: number }> = ({ f, n = 60 }) => { const r = rng(909); return <g>{Array.from({ length: n }).map((_, i) => { const x0 = r() * W, y0 = r() * H, v = 0.6 + r() * 1.4, s = 2 + r() * 5; return <ellipse key={i} cx={(x0 + f * v * 0.7 + 24 * Math.sin(f * 0.03 + i)) % W} cy={(y0 + f * v * 0.9) % H} rx={s} ry={s * 0.6} fill="#e1e3e5" opacity={0.25 + 0.35 * r()} />; })}</g>; };
/** light of the field; pass the camera so the world-placed glows follow it */
export const FieldLight10: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#34507a" opacity={0.42} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="bf10" x={180} y={300} color={COLD10} core={0.01} pool={900} intensity={0.18} />
    <AshFall10 f={f} /><Vignette id="bf10v" v={0.6} />
  </g>
);
/** close shot only: blurred mud clods right in front of the camera */
export const MudFore: React.FC<{ f: number; o?: number }> = ({ o = 1 }) => {
  const r = rng(515);
  return <g opacity={o}><defs><Blur id="mfb" s={10} /></defs><g filter="url(#mfb)"><path d={`M-40,${H + 20} Q200,1760 420,1840 Q640,1900 860,1780 Q1000,1720 1120,1800 L1120,${H + 40} L-40,${H + 40} Z`} fill="#1d1c1a" />
    {Array.from({ length: 9 }).map((_, i) => { const x = r() * W, s = 40 + r() * 70; return <path key={i} transform={`translate(${x} ${1800 + r() * 80})`} d={blob(r, s, s * 0.6, 7, 0.3)} fill={i % 2 ? "#2b2a28" : "#3a3835"} />; })}</g></g>;
};

/* ---------- boards ---------- */
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const cam = (t: number) => ({ s: lerp(CLOSE.s, WIDE.s, t), cx: lerp(CLOSE.cx, WIDE.cx, t), cy: lerp(CLOSE.cy, WIDE.cy, t) });
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SideCam s={1} cx={540} cy={960}><SetGarden {...p} /></SideCam><GardenLight10 f={p.f} /><Vignette id="gwv" v={0.28} /></g>, name: "1 · Garden (the spin)" },
  { el: (p) => <g><SetGardenBokeh {...p} /><BokehLight10 /></g>, name: "2 · Sunset + blossom (ribbon close-up)" },
  { el: (p) => <g><SideCam {...CLOSE}><SetGarden {...p} /></SideCam><GardenLight10 f={p.f} /><GrassFore f={p.f} /><Vignette id="gcv" v={0.3} /></g>, name: "3 · Garden, low and close (lying)" },
  { el: (p) => <g><SideCam {...CLOSE}><SetField {...p} /></SideCam><FieldLight10 f={p.f} /><MudFore f={p.f} /></g>, name: "4 · Battlefield, same frame (the cut)" },
  { el: (p) => <g><SideCam {...cam(0.5)}><SetField {...p} /></SideCam><FieldLight10 f={p.f} /><MudFore f={p.f} o={0.3} /></g>, name: "5 · Pull-back, halfway" },
  { el: (p) => <g><SideCam {...WIDE}><SetField {...p} /></SideCam><FieldLight10 f={p.f} /></g>, name: "6 · Pull-back, the end" },
];
export const Day10SetFull: React.FC<{ i: number }> = ({ i }) => { const S = SETS[i]; return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><S.el f={30} id={`d10f${i}`} /></svg></AbsoluteFill>; };
export const DAY10_SET_NAMES = SETS.map((s) => s.name);
