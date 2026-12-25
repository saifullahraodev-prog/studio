// Day 11 ("COME HOME") background sets. 1080x1920, empty of people. The Day 8 world before dawn: cold gray-blue sky, the
// burning convoy is the one warm light, red only for blood (never in the sets). Scale: a person at s = 1 is ~490 px
// (~1.75 m), so 1 m ~ 280 px. Props at real size: a truck ~6.5 x 3 m, the jeep ~3.4 x 1.6 m, the MG tower ~5 m.
//   1  Hook      the convoy road from behind the burning lead truck; the MG tower on the ridge, tracers raking the road
//   2  Crater    low inside the shell hole they hide in: the far wall to lean on, the lip, tracers just overhead
//   3  Field     ONE long side-on world for the charge, left to right: crater -> wrecked jeep -> wire -> sandbags + MG tower
//                (SideCam over world units; F11 = ground line). Board shows it from several framings.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { Smoke as FireSmoke } from "./day05-sets";
import { SideCam } from "./day10-sets";

type P = { f?: number; id?: string };
type Pt = [number, number];
const INK = "#121416";
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const Blur: React.FC<{ id: string; s: number }> = ({ id, s }) => <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={s} /></filter>;
const blob = (r: () => number, rx: number, ry: number, n = 9, j = 0.3) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)} `}Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }).join(" ") + " Z";
};
/** smoke kept almost colourless */
const Smoke: React.FC<React.ComponentProps<typeof FireSmoke>> = (p) => <g style={{ filter: "saturate(0.2)" }}><FireSmoke {...p} /></g>;
export const FIRE11 = "#ff8f45", COLD11 = "#b9c9de";

/* ================= shared pieces (world or screen units; s scales them) ================= */
export const Flames: React.FC<{ x: number; y: number; w: number; h: number; f: number; seed?: number }> = ({ x, y, w, h, f, seed = 1 }) => {
  const r = rng(seed), n = 7;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => { const u = (i + 0.5) / n, fx = x - w / 2 + u * w, hh = h * (0.55 + 0.45 * Math.sin(Math.PI * u)) * (0.8 + 0.3 * Math.sin(f * 0.35 + i * 1.7 + r() * 3)), ww = (w / n) * 1.5;
        const d = `M${fx - ww / 2},${y} Q${fx - ww * 0.55},${y - hh * 0.5} ${fx + Math.sin(f * 0.2 + i) * ww * 0.3},${y - hh} Q${fx + ww * 0.55},${y - hh * 0.45} ${fx + ww / 2},${y} Z`;
        return <g key={i}><path d={d} fill="#ff7a2e" opacity={0.92} /><path d={d} fill="#ffd27a" opacity={0.8} transform={`translate(${fx} ${y}) scale(0.55 0.6) translate(${-fx} ${-y})`} /></g>; })}
    </g>
  );
};
/** a 2.5-ton army truck from the side, facing right. (x, y) = ground under the rear wheels' midpoint; 1 = real size */
export const Truck: React.FC<{ x: number; y: number; s?: number; burnt?: boolean; flip?: boolean }> = ({ x, y, s = 1, burnt, flip }) => {
  const body = burnt ? "#3a3c3d" : "#5d6359", canvas = burnt ? "#2b2c2d" : "#6f7468", dark = "#1d1f20";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* chassis */}<rect x={-760} y={-330} width={1720} height={70} fill={dark} {...ink(6)} />
      {/* bed with a canvas hood (burnt: the canvas is gone, only the ribs) */}
      <rect x={-760} y={-560} width={1180} height={240} rx={10} fill={body} {...ink(6)} />
      {burnt ? <g stroke={dark} strokeWidth={16} fill="none" strokeLinecap="round">{[-700, -460, -220, 40, 300].map((bx) => <path key={bx} d={`M${bx},-560 Q${bx + 10},-760 ${bx + 70},-800`} />)}<path d="M-700,-560 Q-680,-780 -620,-812 L360,-812" strokeWidth={10} /></g>
        : <path d="M-760,-560 L-760,-760 Q-740,-840 -640,-850 L340,-850 Q410,-840 420,-760 L420,-560 Z" fill={canvas} {...ink(6)} />}
      {!burnt && [-560, -330, -100, 130].map((bx) => <path key={bx} d={`M${bx},-850 L${bx},-560`} stroke="#4f5349" strokeWidth={6} />)}
      {/* cab + bonnet */}
      <path d="M440,-330 L440,-720 L700,-720 Q740,-718 752,-680 L800,-520 L960,-500 Q1000,-490 1004,-450 L1004,-330 Z" fill={body} {...ink(6)} />
      <path d="M480,-690 L690,-690 L736,-540 L480,-540 Z" fill={burnt ? "#141516" : "#2c3340"} {...ink(4)} />
      {!burnt && <path d="M500,-670 L560,-670 L520,-560" stroke="#7d8da3" strokeWidth={6} fill="none" opacity={0.5} />}
      <rect x={960} y={-470} width={50} height={110} fill={dark} {...ink(4)} />
      {/* white star-free plain markings: just a stencil block */}
      {!burnt && <rect x={-380} y={-500} width={240} height={90} fill="#565b52" stroke="#4a4e47" strokeWidth={4} />}
      {/* wheels */}
      {[-520, -230, 760].map((wx) => <g key={wx}><circle cx={wx} cy={-150} r={150} fill="#1a1b1c" {...ink(6)} /><circle cx={wx} cy={-150} r={66} fill={burnt ? "#2a2b2c" : "#4d524b"} {...ink(4)} /><circle cx={wx} cy={-150} r={20} fill={dark} /></g>)}
      {burnt && <g fill="#0f1011" opacity={0.6}><ellipse cx={-200} cy={-430} rx={420} ry={90} /><ellipse cx={600} cy={-560} rx={200} ry={120} /></g>}
    </g>
  );
};
/** a knocked-out tank from the side (~6.5 m long, ~2.7 m tall), burnt dark, the gun drooping toward the tower side.
 *  (x, y) = ground centre. He hides on its LEFT (crater) side, so the hull is between him and the gun. */
export const Tank: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => {
  const hull = "#3e423f", hullL = "#4b4f4b", dark = "#1b1d1c", track = "#242626";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* tracks: the long rounded belt with road wheels inside */}
      <path d="M-900,-60 Q-940,-160 -860,-250 L860,-250 Q940,-160 900,-60 Q880,0 800,0 L-800,0 Q-880,0 -900,-60 Z" fill={track} {...ink(7)} />
      {[-720, -480, -240, 0, 240, 480, 720].map((wx) => <g key={wx}><circle cx={wx} cy={-110} r={92} fill="#323534" {...ink(5)} /><circle cx={wx} cy={-110} r={30} fill={dark} /></g>)}
      <path d="M-860,-250 L860,-250" stroke="#3a3c3b" strokeWidth={10} strokeDasharray="34 18" />
      {/* hull: sloped front (right), side skirt, engine deck */}
      <path d="M-960,-250 L-930,-470 L640,-470 L960,-300 L960,-250 Z" fill={hull} {...ink(7)} />
      <path d="M-930,-420 L700,-420" stroke={dark} strokeWidth={6} opacity={0.6} /><path d="M-880,-470 L-860,-520 L-540,-520 L-520,-470 Z" fill={hullL} {...ink(5)} />
      {/* turret, turned a little, hatch blown open */}
      <path d="M-420,-470 Q-440,-700 -260,-740 L240,-740 Q380,-720 400,-600 L420,-470 Z" fill={hullL} {...ink(7)} />
      <path d="M-200,-740 L-120,-860 L-40,-840 L-110,-740 Z" fill={hull} {...ink(5)} /><rect x={-230} y={-760} width={160} height={24} rx={6} fill={dark} />
      {/* the gun, drooping, its end burst */}
      <path d="M400,-620 L1000,-380" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M400,-620 L1000,-380" stroke="#454946" strokeWidth={38} strokeLinecap="round" />
      <path d="M975,-410 L1040,-400 L1010,-330 L960,-356 Z" fill={dark} {...ink(4)} />
      <rect x={340} y={-660} width={110} height={90} rx={14} fill={hull} {...ink(5)} />
      {/* scorch, holes, one track link broken and hanging */}
      <ellipse cx={-80} cy={-560} rx={360} ry={120} fill="#0f1010" opacity={0.55} /><ellipse cx={600} cy={-380} rx={220} ry={70} fill="#0f1010" opacity={0.5} />
      {[[-520, -370], [-480, -340], [160, -640], [520, -380]].map(([hx, hy], i) => <circle key={i} cx={hx} cy={hy} r={14} fill="#0b0c0c" />)}
      <path d="M880,-40 L960,40 L1010,30" stroke={track} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M880,-40 L960,40 L1010,30" stroke={INK} strokeWidth={4} fill="none" />
      {/* a thin smoke wisp from the open hatch */}
      <Smoke f={f} x={-120} y={-860} id="tks" s={1.1} o={0.4} seed={12} />
    </g>
  );
};
const PH = 1100, PIV: Pt = [-150, -PH - 170], BARREL = 420;   // platform height ~3.9 m; the gun's pivot and barrel length (tower units)
const aimLocal = (x: number, y: number, s: number, aim: Pt) => Math.atan2((aim[1] - y) / s - PIV[1], (aim[0] - x) / s - PIV[0]);
/** where the rounds leave the barrel, in the tower's parent units, when the gun is aimed at `aim` */
export const muzzleOf = (x: number, y: number, s: number, aim: Pt): Pt => { const a = aimLocal(x, y, s, aim); return [x + s * (PIV[0] + BARREL * Math.cos(a)), y + s * (PIV[1] + BARREL * Math.sin(a))]; };
export const MGTower: React.FC<{ x: number; y: number; s?: number; f?: number; firing?: boolean; ruined?: boolean; aim?: Pt }> = ({ x, y, s = 1, f = 0, firing = true, ruined, aim }) => {
  const log = "#4a4038", logD = "#2c2621";
  const flash = firing && Math.floor(f / 2) % 2 === 1;   // on in the board frame (f = 30)
  const ang = aim ? aimLocal(x, y, s, aim) : Math.PI + 0.07, deg = (ang * 180) / Math.PI, tip: Pt = [PIV[0] + BARREL * Math.cos(ang), PIV[1] + BARREL * Math.sin(ang)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {ruined ? <g>
        <path d={`M-260,0 L-200,-${PH * 0.45} L-160,-${PH * 0.5} L-180,0 Z`} fill={log} {...ink(6)} /><path d={`M200,0 L170,-${PH * 0.7} L230,-${PH * 0.68} L260,0 Z`} fill={log} {...ink(6)} />
        <path d="M-380,-40 L380,-140 L392,-90 L-370,10 Z" fill={logD} {...ink(6)} /><path d="M-200,-10 L120,-260 L150,-230 L-170,20 Z" fill={log} {...ink(5)} />
        <path d="M-120,-30 Q0,-120 160,-40 L170,0 L-140,0 Z" fill="#5a5f63" {...ink(5)} />
      </g> : <g>
        {/* legs + cross braces */}
        <path d={`M-250,0 L-200,-${PH}`} stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d={`M-250,0 L-200,-${PH}`} stroke={log} strokeWidth={56} strokeLinecap="round" />
        <path d={`M250,0 L200,-${PH}`} stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d={`M250,0 L200,-${PH}`} stroke={log} strokeWidth={56} strokeLinecap="round" />
        <path d={`M-236,-80 L212,-${PH - 120} M236,-80 L-212,-${PH - 120} M-230,-${PH * 0.5} L230,-${PH * 0.5}`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d={`M-236,-80 L212,-${PH - 120} M236,-80 L-212,-${PH - 120} M-230,-${PH * 0.5} L230,-${PH * 0.5}`} stroke={logD} strokeWidth={18} strokeLinecap="round" />
        {/* the platform floor and its sandbag rim */}
        <rect x={-330} y={-PH - 40} width={660} height={60} fill={logD} {...ink(6)} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-330 + i * 132},${-PH - 40} q-12,-40 6,-80 q60,-14 120,0 q16,40 6,80 q-66,10 -132,0 Z`} fill={i % 2 ? "#6b6f72" : "#62666a"} {...ink(4)} />)}
        {/* posts + tin roof */}
        <path d={`M-300,-${PH + 110} L-300,-${PH + 420} M300,-${PH + 110} L300,-${PH + 420}`} stroke={INK} strokeWidth={30} /><path d={`M-300,-${PH + 110} L-300,-${PH + 420} M300,-${PH + 110} L300,-${PH + 420}`} stroke={log} strokeWidth={18} />
        <path d={`M-400,-${PH + 400} L0,-${PH + 520} L400,-${PH + 400} L380,-${PH + 370} L0,-${PH + 480} L-380,-${PH + 370} Z`} fill="#55595b" {...ink(6)} />
        {/* the gun: barrel out to the left over the sandbags, a dark slit behind */}
        <rect x={-260} y={-PH - 260} width={520} height={140} fill="#0d0f11" />
        <path d={`M${PIV[0]},${PIV[1]} L${tip[0]},${tip[1]}`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M${PIV[0]},${PIV[1]} L${tip[0]},${tip[1]}`} stroke="#3a3e40" strokeWidth={16} strokeLinecap="round" />
        <g transform={`translate(${PIV[0]} ${PIV[1]}) rotate(${deg - 180})`}><rect x={-50} y={-26} width={130} height={52} rx={8} fill="#2d3133" {...ink(4)} /><rect x={70} y={-14} width={50} height={28} rx={4} fill="#3a3e40" {...ink(3)} /></g>
        {flash && <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${deg})`}><path d="M0,0 L60,-40 L40,-8 L150,0 L40,8 L60,40 Z" fill="#ffd27a" /><circle r={34} fill="#fff3c8" /></g>}
      </g>}
    </g>
  );
};
export const Sandbags: React.FC<{ x: number; y: number; rows?: number; n?: number; s?: number }> = ({ x, y, rows = 3, n = 4, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: rows }).map((_, r) => Array.from({ length: n - r }).map((__, i) => (
    <g key={`${r}-${i}`} transform={`translate(${i * 118 + r * 59} ${-r * 48})`}>
      <path d="M8,0 Q-8,-24 8,-48 Q60,-58 112,-48 Q128,-24 112,0 Q60,8 8,0 Z" fill={r % 2 ? "#6c7073" : "#63676b"} {...ink(4)} />
      <path d="M20,-40 Q60,-48 100,-40" stroke="#8b8f92" strokeWidth={3} fill="none" opacity={0.6} /></g>)))}</g>
);
/** the MG nest's wall (owner: a real wall, not a pyramid): 8 courses, flat left face, bags a little uneven, a ragged top */
export const NEST_X = 3150, NEST_N = 6;
export const NestWall: React.FC<{ y: number }> = ({ y }) => {
  const r = rng(77);
  return <g>{Array.from({ length: 8 }).map((_, row) => Array.from({ length: NEST_N - (row === 7 ? 2 : 0) }).map((__, i) => {
    const jx = (r() - 0.5) * 10, jr = (r() - 0.5) * 6, x = NEST_X + i * 124 + (row % 2 ? 62 : 0) - (row % 2 && i === NEST_N - 1 ? 62 : 0) + jx + (row === 7 ? 124 : 0), yy = y - row * 50;
    return <g key={`${row}-${i}`} transform={`translate(${x} ${yy}) rotate(${jr}) scale(1.05)`}>
      <path d="M8,0 Q-8,-24 8,-48 Q60,-58 112,-48 Q128,-24 112,0 Q60,8 8,0 Z" fill={(row + i) % 3 === 0 ? "#5e6266" : (row + i) % 3 === 1 ? "#6a6e71" : "#646769"} {...ink(4)} />
      <path d="M20,-40 Q60,-48 100,-40" stroke="#8b8f92" strokeWidth={3} fill="none" opacity={0.5} /><path d="M60,-50 L60,4" stroke="#4a4d50" strokeWidth={2} opacity={0.5} /></g>; }))}
    <rect x={NEST_X - 14} y={y - 420} width={22} height={430} fill="#3b3128" {...ink(4)} transform={`rotate(-3 ${NEST_X} ${y})`} /></g>;
};
export const Wire: React.FC<{ x0: number; x1: number; y: number; n?: number }> = ({ x0, x1, y, n = 3 }) => {
  const posts = Array.from({ length: n }, (_, i) => x0 + ((x1 - x0) * i) / (n - 1));
  return (
    <g>
      {posts.map((x, i) => <g key={i}><path d={`M${x - 46},${y} L${x + 34},${y - 170} M${x + 46},${y} L${x - 34},${y - 170}`} stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d={`M${x - 46},${y} L${x + 34},${y - 170} M${x + 46},${y} L${x - 34},${y - 170}`} stroke="#4a4e52" strokeWidth={8} strokeLinecap="round" /></g>)}
      {[0, 1, 2].map((k) => { const yy = y - 150 + k * 42; return <path key={k} d={posts.slice(1).map((x, i) => `M${posts[i]},${yy} Q${(posts[i] + x) / 2},${yy + 34} ${x},${yy}`).join(" ")} stroke="#1a1d20" strokeWidth={4} fill="none" />; })}
    </g>
  );
};
const Stump: React.FC<{ x: number; y: number; h: number; w?: number; c?: string; lean?: number }> = ({ x, y, h, w = 54, c = "#22262c", lean = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean})`}>
    <path d={`M${-w * 0.7},6 Q${-w * 0.45},-30 ${-w * 0.4},${-h * 0.5} L${-w * 0.42},${-h + 30} L${-w * 0.2},${-h - 16} L${-w * 0.06},${-h + 24} L${w * 0.12},${-h - 44} L${w * 0.24},${-h + 12} L${w * 0.4},${-h + 4} L${w * 0.42},${-h * 0.5} Q${w * 0.5},-30 ${w * 0.8},6 Z`} fill={c} {...ink(5)} />
  </g>
);
/** a burst of tracer rounds: every dash flies from the muzzle `a` along the line to `b` (no stray angles); grow = how much
 *  longer the dashes get toward b (perspective: rounds coming at the camera); hits at b = sparks + kicked dirt */
export const Tracers: React.FC<{ a: Pt; b: Pt; f: number; n?: number; w?: number; seed?: number; grow?: number; hit?: "dirt" | "metal" | "none"; spread?: number }> = ({ a, b, f, n = 4, w = 7, seed = 3, grow = 0, hit = "dirt", spread = 0.015 }) => {
  const r = rng(seed), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, ph = r();
  const dashes = Array.from({ length: n }).map((_, i) => { const u = (f * 0.07 + ph + i / n) % 1, j = (r() - 0.5) * 2 * spread * L * u; return { u, j, len: (w * 14) * (1 + grow * u) }; });
  const fl = Math.floor(f / 2) % 3;
  return (
    <g strokeLinecap="round">
      {dashes.map(({ u, j, len }, i) => { const x = a[0] + ux * L * u - uy * j, y = a[1] + uy * L * u + ux * j, ww = w * (1 + grow * u * 0.6);
        return <g key={i}><path d={`M${x},${y} L${x - ux * len},${y - uy * len}`} stroke="#ffb35a" strokeWidth={ww * 2.6} opacity={0.28} /><path d={`M${x},${y} L${x - ux * len},${y - uy * len}`} stroke="#fff0c0" strokeWidth={ww} /></g>; })}
      {hit !== "none" && <g transform={`translate(${b[0]} ${b[1]})`}>
        {hit === "metal" ? [0, 1, 2, 3].map((k) => { const an = -Math.PI / 2 + (k - 1.5) * 0.6 + fl * 0.2, l = w * (6 + 4 * ((k + fl) % 2)); return <path key={k} d={`M0,0 L${Math.cos(an) * l},${Math.sin(an) * l}`} stroke="#ffe3a0" strokeWidth={w * 0.5} />; })
          : [0, 1, 2].map((k) => <circle key={k} cx={(k - 1) * w * 2.4} cy={-w * (2 + ((k + fl) % 3) * 2.4)} r={w * (1.3 + (k % 2) * 0.6)} fill="#55575b" opacity={0.75} />)}
        <circle r={w * 1.2} fill="#ffd27a" opacity={fl === 0 ? 0.9 : 0.3} /></g>}
    </g>
  );
};
const Rubble: React.FC<{ seed: number; x0: number; x1: number; y0: number; y1: number; n: number; s?: number }> = ({ seed, x0, x1, y0, y1, n, s = 1 }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), k = (8 + r() * 26) * s * (0.6 + 0.8 * (y - y0) / Math.max(1, y1 - y0)); return <path key={i} transform={`translate(${x} ${y})`} d={blob(r, k, k * 0.6)} fill={r() < 0.5 ? "#3d4045" : "#51555a"} stroke={INK} strokeWidth={2.5} />; })}</g>;
};
const Stars: React.FC<{ seed: number; y1: number }> = ({ seed, y1 }) => { const r = rng(seed); return <g>{Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={r() * W} cy={r() * y1} r={1 + r() * 1.8} fill="#dfe7f2" opacity={0.25 + 0.4 * r()} />)}</g>; };

/* ================= 1) HOOK: the convoy road (screen units) ================= */
export const HOOK_TOWER: Pt = [880, 1080], HOOK_AIM: Pt = [330, 1420], HOOK_GUN: Pt = muzzleOf(880, 1080, 0.16, [330, 1420]);
export const SetHook: React.FC<P> = ({ f = 0, id = "hk" }) => (
  <g>
    <defs><Grad id={`${id}sk`} stops={[[0, "#070b12"], [0.4, "#141c29"], [0.56, "#2c3242"], [0.62, "#55443f"]]} /><Grad id={`${id}rd`} stops={[[0, "#2b2e33"], [1, "#16181b"]]} /><Blur id={`${id}b`} s={3} /></defs>
    <rect width={W} height={H} fill={`url(#${id}sk)`} /><Stars seed={11} y1={700} />
    <Light id={`${id}fg`} x={330} y={1280} rx={700} ry={460} c={FIRE11} o={0.65} />
    <Smoke f={f} x={340} y={1180} id={`${id}s1`} s={3.2} o={0.6} seed={4} /><Smoke f={f + 50} x={720} y={1080} id={`${id}s2`} s={2} o={0.45} seed={9} />
    {/* the far ridge with the tower on it */}
    <path d="M-20,1150 Q200,1110 420,1130 Q640,1080 820,1078 Q980,1080 1100,1110 L1100,1260 L-20,1260 Z" fill="#191e28" />
    <g filter={`url(#${id}b)`}><MGTower x={HOOK_TOWER[0]} y={HOOK_TOWER[1]} s={0.16} f={f} aim={HOOK_AIM} /></g>
    {/* the road running away from us toward the ridge */}
    <path d={`M-20,1260 L1100,1250 L1100,${H} L-20,${H} Z`} fill="#34373c" />
    <path d={`M-20,${H} L330,1262 L520,1262 L1000,${H} Z`} fill={`url(#${id}rd)`} {...ink(4)} />
    <path d={`M425,1270 L425,1300 M425,1360 L428,1420 M432,1520 L436,1640 M444,1780 L450,${H}`} stroke="#6d6a62" strokeWidth={8} opacity={0.6} />
    {/* the convoy: two trucks stopped on the road, the lead one burning in front of us */}
    <Truck x={590} y={1300} s={0.12} />
    <Flames x={250} y={1380} w={340} h={300} f={f} seed={2} /><Flames x={560} y={1440} w={110} h={130} f={f + 7} seed={5} />
    <Truck x={330} y={1560} s={0.3} />
    <path d="M110,1310 Q180,1290 260,1300 Q340,1296 420,1312 L420,1330 L110,1330 Z" fill="#141516" opacity={0.7} />
    <Light id={`${id}fl`} x={220} y={1320} rx={320} ry={220} c="#ffb070" o={0.55} />
    {/* tracers raking down from the tower onto the road */}
    <Tracers a={HOOK_GUN} b={[300, 1440]} f={f} n={4} w={2.4} grow={2.2} hit="metal" seed={2} /><Tracers a={HOOK_GUN} b={[470, 1620]} f={f + 9} n={3} w={2.4} grow={2.6} seed={6} /><Tracers a={HOOK_GUN} b={[130, 1580]} f={f + 4} n={3} w={2.4} grow={2.6} seed={8} />
    {/* rubble and a crater edge right in front of the camera */}
    <Rubble seed={31} x0={-20} x1={1100} y0={1560} y1={1900} n={50} />
    <path d={`M-20,1760 Q260,1700 560,1740 Q860,1780 1100,1720 L1100,${H} L-20,${H} Z`} fill="#1d1f23" {...ink(5)} />
  </g>
);
export const HookLight11: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><rect width={W} height={H} fill="#2e4670" opacity={0.22} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="hk11" x={300} y={1340} color={FIRE11} core={0.01} pool={760} intensity={0.55 + 0.06 * Math.sin(f * 0.7)} />
    <Vignette id="hk11v" v={0.62} /></g>
);

/* ================= 2) CRATER: low, inside the shell hole (screen units) ================= */
export const CRATER_FLOOR = 1680, CRATER_LIP = 1080;
export const SetCrater: React.FC<P> = ({ f = 0, id = "cr" }) => {
  const r = rng(77);
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#070b12"], [0.5, "#172030"], [0.62, "#3a3a44"]]} /><Grad id={`${id}w`} x2={1} y2={0} stops={[[0, "#33363b"], [0.6, "#2a2d31"], [1, "#4a4d52"]]} />
        <filter id={`${id}mud`} x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={8} /><feDiffuseLighting surfaceScale={6} lightingColor="#ffffff"><feDistantLight azimuth={45} elevation={38} /></feDiffuseLighting></filter></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} /><Stars seed={12} y1={800} />
      <Light id={`${id}fg`} x={980} y={1080} rx={620} ry={300} c={FIRE11} o={0.55} />
      <Smoke f={f} x={860} y={1040} id={`${id}s`} s={2.4} o={0.5} seed={6} />
      {/* tracers flying just over the lip, right to left */}
      <Tracers a={[1400, 880]} b={[-300, 1010]} f={f} n={5} w={5} seed={4} hit="none" spread={0.01} /><Tracers a={[1400, 900]} b={[1010, CRATER_LIP - 20]} f={f + 13} n={2} w={5} seed={8} />
      {/* the bowl seen from inside: the far (right) wall they lean on is steep and lit by the fire, the near (left) wall in shadow */}
      <path d={`M-20,${CRATER_LIP + 140} L60,${CRATER_LIP + 110} L140,${CRATER_LIP + 160} Q300,${CRATER_LIP + 280} 380,${CRATER_FLOOR - 120} Q520,${CRATER_FLOOR + 10} 700,${CRATER_FLOOR - 10} Q800,${CRATER_FLOOR - 60} 840,${CRATER_FLOOR - 260} Q880,${CRATER_LIP + 160} 940,${CRATER_LIP + 10} L990,${CRATER_LIP - 30} L1040,${CRATER_LIP + 4} L1100,${CRATER_LIP - 20} L1100,${H} L-20,${H} Z`} fill="#3c3f45" {...ink(6)} />
      <path d={`M840,${CRATER_FLOOR - 260} Q880,${CRATER_LIP + 160} 940,${CRATER_LIP + 10} L990,${CRATER_LIP - 30} L1040,${CRATER_LIP + 4} L1100,${CRATER_LIP - 20} L1100,${H} L700,${H} L700,${CRATER_FLOOR - 10} Q800,${CRATER_FLOOR - 60} 840,${CRATER_FLOOR - 260} Z`} fill="#565960" />
      <path d={`M-20,${CRATER_LIP + 140} L60,${CRATER_LIP + 110} L140,${CRATER_LIP + 160} Q300,${CRATER_LIP + 280} 380,${CRATER_FLOOR - 120} Q440,${CRATER_FLOOR - 40} 460,${H} L-20,${H} Z`} fill="#2b2e33" />
      <path d={`M-20,${CRATER_LIP + 140} L60,${CRATER_LIP + 110} L140,${CRATER_LIP + 160} Q300,${CRATER_LIP + 280} 380,${CRATER_FLOOR - 120} Q520,${CRATER_FLOOR + 10} 700,${CRATER_FLOOR - 10} Q800,${CRATER_FLOOR - 60} 840,${CRATER_FLOOR - 260} Q880,${CRATER_LIP + 160} 940,${CRATER_LIP + 10} L990,${CRATER_LIP - 30} L1040,${CRATER_LIP + 4} L1100,${CRATER_LIP - 20} L1100,${H} L-20,${H} Z`} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.32} />
      {/* layered soil bands in the walls */}
      {[0, 2].map((k) => <path key={k} d={`M${880 + k * 10},${CRATER_LIP + 120 + k * 110} Q${980},${CRATER_LIP + 110 + k * 110} 1100,${CRATER_LIP + 90 + k * 110}`} stroke="#2e3136" strokeWidth={5} fill="none" opacity={0.7} />)}
      {/* lip: torn earth, roots, a broken sandbag */}
      {Array.from({ length: 16 }).map((_, i) => { const x = 900 + r() * 200, y = CRATER_LIP - 20 + r() * 40, k = 10 + r() * 22; return <path key={i} transform={`translate(${x} ${y})`} d={blob(r, k, k * 0.6)} fill="#3a3d42" stroke={INK} strokeWidth={3} />; })}
      <path d={`M920,${CRATER_LIP + 40} q-30,40 -10,90 M980,${CRATER_LIP + 20} q20,50 -6,100`} stroke="#1b1c1e" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* the floor: a puddle holding the sky, stones, a dropped helmet strap */}
      <ellipse cx={600} cy={CRATER_FLOOR + 30} rx={230} ry={34} fill="#3b4656" stroke="#16181b" strokeWidth={4} /><path d={`M440,${CRATER_FLOOR + 24} L640,${CRATER_FLOOR + 20}`} stroke="#9fb0c6" strokeWidth={4} opacity={0.35} />
      <Rubble seed={41} x0={60} x1={1060} y0={CRATER_FLOOR - 40} y1={1900} n={40} />
      {/* dirt kicked up where rounds hit the lip */}
      {[[960, CRATER_LIP - 40], [1050, CRATER_LIP - 70]].map(([x, y], i) => <g key={i} opacity={0.75}>{Array.from({ length: 7 }).map((_, k) => <circle key={k} cx={x + (k - 3) * 14} cy={y - k * 16 - ((f * 3 + i * 20) % 30)} r={6 + (k % 3) * 3} fill="#4a4c50" />)}</g>)}
      <path d={`M-20,1820 Q300,1790 600,1830 Q860,1860 1100,1810 L1100,${H} L-20,${H} Z`} fill="#17191c" {...ink(5)} />
    </g>
  );
};
export const CraterLight11: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><rect width={W} height={H} fill="#2e4670" opacity={0.24} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="cr11" x={1000} y={1020} color={FIRE11} core={0.01} pool={720} intensity={0.5 + 0.06 * Math.sin(f * 0.6)} />
    <MotivatedLight id="cr11m" x={120} y={300} color={COLD11} core={0.01} pool={800} intensity={0.3} />
    <Vignette id="cr11v" v={0.6} /></g>
);

/* ================= 3) FIELD: one long side-on world for the charge (world units, SideCam) ================= */
export const F11 = 1500;                                         // ground line
export const CRATER_X = 200, JEEP_X = 1900, TANK_X = 1900, WIRE_X0 = 2700, BAGS_X = 3500, TOWER_X = 4050, MOUND = 170;
const FX0 = -1400, FX1 = 5400, FY0 = -1800, FY1 = 3900;
const groundY = (x: number) => {
  const dip = Math.abs(x - CRATER_X) < 420 ? Math.cos(((x - CRATER_X) / 420) * Math.PI / 2) ** 2 * 300 : 0;      // the crater bowl
  const rise = x > 3200 ? Math.min(1, (x - 3200) / 500) * MOUND : 0;                                               // the tower's mound
  return F11 + dip - rise + 14 * Math.sin(x * 0.004);
};
export const groundAt = groundY;
/** the gun sweeps the crater lip (where they hide); in shots it can be re-aimed at him */
export const FIELD_AIM: Pt = [CRATER_X + 380, F11 - 20], FIELD_GUN: Pt = muzzleOf(TOWER_X, groundY(TOWER_X) + 4, 1, FIELD_AIM);
/** aim = where the tower gun points this frame; ruined = after the grenade; guns = tower tracers on/off */
/** perspective scatter: near the bottom (close to camera) stones are big and sparse, toward the horizon small, dense, faint */
const RubbleP: React.FC<{ seed: number; x0: number; x1: number; y0: number; y1: number; n: number }> = ({ seed, x0, x1, y0, y1, n }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const v = r() ** 2.2, x = x0 + r() * (x1 - x0), y = y0 + v * (y1 - y0), k = 6 + 64 * v ** 1.2, o = 0.3 + 0.7 * v;
    return r() < 0.35 + 0.6 * (1 - v) || v > 0.2 ? <path key={i} transform={`translate(${x} ${y})`} d={blob(r, k, k * (0.45 + 0.2 * v))} fill={r() < 0.5 ? "#3d4045" : "#51555a"} stroke={INK} strokeWidth={1 + 3 * v} opacity={o} /> : null; })}</g>;
};
/** layer: "far" = sky, glows, smoke, ridge, stumps, burning truck (gets parallax) · "near" = ground and everything on it ·
 *  noTank / noTower / noTracers let a shot redraw those on its own planes */
export const SetFieldCharge: React.FC<P & { aim?: Pt; ruined?: boolean; guns?: boolean; layer?: "far" | "near" | "all"; noTank?: boolean; noTower?: boolean; noTracers?: boolean }> = ({ f = 0, id = "fc", aim = FIELD_AIM, ruined, guns = true, layer = "all", noTank, noTower, noTracers }) => {
  const far = layer !== "near", near = layer !== "far";
  const r = rng(303), xs = Array.from({ length: 136 }, (_, i) => FX0 + (i / 135) * (FX1 - FX0));
  const gd = `M${FX0},${FY1} ` + xs.map((x) => `L${x.toFixed(0)},${groundY(x).toFixed(1)}`).join(" ") + ` L${FX1},${FY1} Z`;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#0b111b"], [0.42, "#1d2738"], [0.58, "#3b4356"], [0.66, "#6a5450"]]} /><Grad id={`${id}gr`} stops={[[0, "#3f4247"], [0.15, "#33363a"], [1, "#16181b"]]} />
        <filter id={`${id}mud`} x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={3} seed={5} /><feDiffuseLighting surfaceScale={6} lightingColor="#ffffff"><feDistantLight azimuth={225} elevation={36} /></feDiffuseLighting></filter></defs>
      {far && <g>
      <rect x={FX0} y={FY0} width={FX1 - FX0} height={FY1 - FY0} fill={`url(#${id}sk)`} />
      {/* fire glows beyond the ridge + smoke columns; the burning convoy far left behind them */}
      {[[-600, 1250, 700], [1500, 1220, 520], [4300, 1200, 640]].map(([x, y, w], i) => <g key={i}><Light id={`${id}fg${i}`} x={x} y={y} rx={w} ry={w * 0.45} c={FIRE11} o={0.7} /><Smoke f={f + i * 40} x={x} y={y} id={`${id}s${i}`} s={3} o={0.55} seed={2 + i * 4} /></g>)}
      <path d={`M${FX0},1320 Q-600,1230 200,1280 Q900,1200 1600,1260 Q2400,1190 3100,1250 Q3900,1170 4600,1230 Q5000,1260 ${FX1},1220 L${FX1},2600 L${FX0},2600 Z`} fill="#181d27" />
      {[-900, -200, 700, 1300, 2300, 2900, 4700].map((x, i) => <Stump key={x} x={x} y={1300 - (i % 3) * 12} h={150 + (i % 3) * 60} w={26} lean={(i % 2 ? 1 : -1) * 6} />)}
      <Truck x={-800} y={1390} s={0.3} burnt /><Flames x={-760} y={1310} w={180} h={150} f={f} seed={7} /></g>}
      {near && <g>
      {/* the crater's back wall, seen across the hole */}
      <path d={`M${CRATER_X - 430},${F11} Q${CRATER_X - 300},${F11 - 40} ${CRATER_X},${F11 - 30} Q${CRATER_X + 300},${F11 - 40} ${CRATER_X + 430},${F11} L${CRATER_X + 430},${F11 + 320} L${CRATER_X - 430},${F11 + 320} Z`} fill="#1d1f23" {...ink(5)} />
      <path d={`M${CRATER_X - 360},${F11 + 40} Q${CRATER_X},${F11 + 10} ${CRATER_X + 360},${F11 + 40}`} stroke="#3a3d42" strokeWidth={8} fill="none" />
      {/* the ground with the crater bowl and the mound */}
      <path d={gd} fill={`url(#${id}gr)`} {...ink(6)} /><path d={gd} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.3} />
      {/* small shell holes along the surface */}
      {[700, 1250, 2400, 3050].map((x, i) => <g key={i}><ellipse cx={x} cy={groundY(x) + 10} rx={130 + i * 10} ry={22} fill="#1c1e21" stroke={INK} strokeWidth={4} /></g>)}
      {/* the knocked-out tank: first cover (owner 2026-12-24: reads better than the jeep) */}
      {!noTank && <Tank x={TANK_X} y={groundY(TANK_X) + 10} s={0.82} f={f} />}
      {/* wire, then the sandbag wall at the foot of the tower */}
      <Wire x0={WIRE_X0} x1={WIRE_X0 + 520} y={groundY(WIRE_X0 + 260) + 6} n={3} />
      <NestWall y={groundY(NEST_X) + 6} />
      {!noTower && <MGTower x={TOWER_X} y={groundY(TOWER_X) + 4} s={1} f={f} aim={aim} ruined={ruined} firing={guns} />}
      <RubbleP seed={51} x0={FX0} x1={FX1} y0={F11 + 20} y1={F11 + 1700} n={760} />
      {/* rounds from the tower raking the field toward the crater */}
      {guns && !ruined && !noTracers && <Tracers a={muzzleOf(TOWER_X, groundY(TOWER_X) + 4, 1, aim)} b={aim} f={f} n={6} w={7} seed={9} />}
      </g>}
    </g>
  );
};
export const FieldLight11: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><rect width={W} height={H} fill="#2e4670" opacity={0.22} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="fc11m" x={120} y={260} color={COLD11} core={0.01} pool={900} intensity={0.3} />
    <MotivatedLight id="fc11f" x={W} y={1180} color={FIRE11} core={0.01} pool={700} intensity={0.32 + 0.05 * Math.sin(f * 0.7)} />
    <Vignette id="fc11v" v={0.58} /></g>
);
/* the charge framings (also the motion tests' cameras) */
export const C11_ALL = { s: 0.2, cx: 1900, cy: 1150 }, C11_CRATER = { s: 0.62, cx: 420, cy: 1380 }, C11_JEEP = { s: 0.5, cx: 1950, cy: 1220 }, C11_TOWER = { s: 0.42, cx: 3750, cy: 1100 };

/* ================= board ================= */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SetHook {...p} /><HookLight11 f={p.f} /></g>, name: "1 · Hook: the convoy road" },
  { el: (p) => <g><SetCrater {...p} /><CraterLight11 f={p.f} /></g>, name: "2 · The crater (inside)" },
  { el: (p) => <g><SideCam {...C11_CRATER}><SetFieldCharge {...p} /></SideCam><FieldLight11 f={p.f} /></g>, name: "3a · Field: climbing out of the crater" },
  { el: (p) => <g><SideCam {...C11_JEEP}><SetFieldCharge {...p} /></SideCam><FieldLight11 f={p.f} /></g>, name: "3b · Field: the burnt-out tank (cover)" },
  { el: (p) => <g><SideCam {...C11_TOWER}><SetFieldCharge {...p} /></SideCam><FieldLight11 f={p.f} /></g>, name: "3c · Field: sandbags + MG tower" },
];
export const Day11SetFull: React.FC<{ i: number }> = ({ i }) => { const S = SETS[i]; return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><S.el f={30} id={`d11f${i}`} /></svg></AbsoluteFill>; };
export const DAY11_SET_NAMES = SETS.map((s) => s.name);
