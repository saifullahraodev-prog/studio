// Day 13 ("ADVANCE", rifle era) background sets, empty of people. Scale: a person at s = 1 is ~490 px (~1.75 m), 1 m ~ 280 px.
// Our side is LEFT, the enemy RIGHT. Dawn: a cold blue-grey sky with orange explosion light; `dawn` 0..1 warms the sky to a
// sunrise gold for the montage and the ending. Red only for blood and the flag (never in the sets).
//   1  Trench   (screen units) our trench in section: the front wall (right) with a sandbag parapet, a fire step, ladders,
//               duckboards, mud, rain; explosions beyond the parapet. The hook's panic + the speech + climbing out.
//   2  Field    ONE long side-on world (SideCam, world units, F13 = ground line), left to right: our trench -> craters, stumps,
//               the wire -> the enemy trench + MG nest on a rise -> the hill -> the hilltop (where the flag is planted).
//   Props here: Tank13 (OUR tank, alive, ~6.5 m), MGNest13 (sandbag ring + a machine gun on a tripod), Rain13, Blast13.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { Smoke as FireSmoke } from "./day05-sets";
import { SideCam } from "./day10-sets";
import { Wire, Sandbags, Tracers, Flames } from "./day11-sets";
import { Lit10 } from "./day10-keys";
import { Rifle11 } from "./day11-props";
import { Pistol12 } from "./day12-cast";
import { Commander13, Soldier13, Enemy13, Flag13, HOLD_F, HOLD_B, SPEAK_F, SPEAK_B, POINT_F, RAISE_F, FLAG_F, FLAG_B } from "./day13-cast";

type P = { f?: number; id?: string; dawn?: number };
type Pt = [number, number];
const INK = "#121416";
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const blob = (r: () => number, rx: number, ry: number, n = 9, j = 0.3) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)} `}Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }).join(" ") + " Z";
};
const Smoke: React.FC<React.ComponentProps<typeof FireSmoke>> = (p) => <g style={{ filter: "saturate(0.2)" }}><FireSmoke {...p} /></g>;
export const FIRE13 = "#ff8f45", COLD13 = "#b9c9de", SUN13 = "#ffc477";
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
/** the sky stops, cold dawn (0) -> sunrise (1) */
const skyStops = (d: number): [number, string][] => [[0, mix("#0b111b", "#3b4a66", d)], [0.4, mix("#1d2738", "#8a6a62", d)], [0.56, mix("#3b4356", "#e08a54", d)], [0.64, mix("#6a5450", "#ffcf86", d)]];

/* ================= shared pieces ================= */
/** rain: thin slanted streaks falling; o = strength */
export const Rain13: React.FC<{ f: number; o?: number; n?: number; seed?: number }> = ({ f, o = 1, n = 90, seed = 5 }) => {
  const r = rng(seed);
  return o > 0 ? <g opacity={o} stroke="#c9d6e6" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => {
    const x0 = r() * (W + 300), sp = 34 + r() * 22, y = ((r() * H + f * sp) % (H + 200)) - 100, x = x0 - (y * 0.18), l = 40 + r() * 50;
    return <path key={i} d={`M${x},${y} L${x - l * 0.18},${y + l}`} strokeWidth={1.4 + r() * 1.2} opacity={0.18 + r() * 0.3} />; })}</g> : null;
};
/** an explosion: k 0..1 = life (white flash -> fireball rising -> a billowing column of dark earth + flying clods -> smoke).
 *  (x, y) = ground point; s scales (1 = a shell burst ~3 m tall) */
export const Blast13: React.FC<{ x: number; y: number; k: number; s?: number; seed?: number; id: string; scorch?: boolean }> = ({ x, y, k, s = 1, seed = 1, id, scorch = true }) => {
  if (k <= 0 || k >= 1) return null;
  const r = rng(seed), fl = Math.max(0, 1 - k * 6), grow = 1 - (1 - Math.min(1, k * 2.5)) ** 3, fb = Math.max(0, 1 - k * 2.2), col = Math.min(1, k * 4) * (1 - Math.max(0, k - 0.55) / 0.45);
  const puffs = Array.from({ length: 22 }, () => [r(), r(), r(), r()]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><radialGradient id={`${id}fl`}><stop offset="0" stopColor="#fffbe8" /><stop offset="0.4" stopColor="#ffe6a8" stopOpacity={0.8} /><stop offset="1" stopColor="#ffb060" stopOpacity={0} /></radialGradient></defs>
      <Light id={`${id}l`} x={0} y={-260} rx={1100} ry={700} c={FIRE13} o={0.9 * Math.max(fl, fb * 0.7)} />
      {/* the column of thrown earth: dark puffs rising and spreading, then thinning out */}
      {col > 0.02 && <g opacity={col}>{puffs.map(([a, b, c, d], i) => { const h = (0.15 + 0.85 * a) * 760 * grow, sp = (b - 0.5) * (120 + 260 * a) * grow, pr = (60 + 70 * c) * (0.5 + 0.7 * a) * (0.6 + 0.4 * grow) * (1 + 0.3 * k);
        return <circle key={i} cx={sp} cy={-h - 20 * k * d} r={pr} fill={d < 0.5 ? "#2f2a25" : "#3d3730"} stroke={INK} strokeWidth={3} />; })}</g>}
      {/* fireball inside the column, rising */}
      {fb > 0.02 && <g opacity={Math.min(1, fb * 1.6)}>
        {[[0, -230, 210], [-150, -150, 150], [150, -160, 155], [-70, -360, 140], [90, -350, 130], [0, -170, 150]].map(([px, py, pr], i) => <circle key={i} cx={px * grow} cy={py * grow - 60 * k} r={pr * (0.4 + 0.6 * grow)} fill="#ff6a24" />)}
        {[[0, -220, 140], [-100, -150, 95], [100, -160, 100], [0, -320, 90]].map(([px, py, pr], i) => <circle key={i} cx={px * grow} cy={py * grow - 60 * k} r={pr * (0.4 + 0.6 * grow)} fill="#ffb04a" />)}
        <circle cx={0} cy={-200 * grow - 60 * k} r={90 * fb} fill="#fff1c2" /></g>}
      {/* flying clods */}
      {Array.from({ length: 14 }).map((_, i) => { const a = -Math.PI / 2 + (r() - 0.5) * 2.2, v = 700 + r() * 900, t = k * 1.2, px = Math.cos(a) * v * t, py = Math.sin(a) * v * t + 1300 * t * t, kk = 12 + r() * 22;
        return py < 0 ? <path key={i} transform={`translate(${px} ${py}) rotate(${k * 400 * (r() - 0.5)})`} d={blob(r, kk, kk * 0.7)} fill={r() < 0.5 ? "#3a3530" : "#4b443c"} stroke={INK} strokeWidth={3} /> : null; })}
      {/* the white flash (soft, no hard edge) */}
      {fl > 0 && <ellipse cx={0} cy={-200} rx={620} ry={520} fill={`url(#${id}fl)`} opacity={fl} />}
      <Smoke f={k * 90} x={0} y={-300 * grow} id={`${id}s`} s={3.4} o={0.7 * Math.min(1, k * 3) * (1 - k)} seed={seed + 3} />
      {/* a scorch on the ground */}
      {scorch && <ellipse cx={0} cy={4} rx={260 * grow} ry={30 * grow} fill="#141210" opacity={0.7} />}
    </g>
  );
};
/** OUR tank, side-on facing right, alive (olive, gun level, a little dust). (x, y) = ground centre; s 0.9 ~ real size */
export const Tank13: React.FC<{ x: number; y: number; s?: number; f?: number; fire?: number; aim?: number }> = ({ x, y, s = 0.9, f = 0, fire = 0, aim = -4 }) => {
  const hull = "#59614c", hullL = "#69715a", dark = "#22251f", track = "#252722", roll = (f * 4) % 52;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-900,-60 Q-940,-160 -860,-250 L860,-250 Q940,-160 900,-60 Q880,0 800,0 L-800,0 Q-880,0 -900,-60 Z" fill={track} {...ink(7)} />
      <path d="M-860,-250 L860,-250 M-800,0 L800,0" stroke="#3d4038" strokeWidth={12} strokeDasharray="34 18" strokeDashoffset={-roll} />
      {[-720, -480, -240, 0, 240, 480, 720].map((wx) => <g key={wx}><circle cx={wx} cy={-110} r={92} fill="#383b33" {...ink(5)} /><circle cx={wx} cy={-110} r={30} fill={dark} /><path d={`M${wx},-110 L${wx + 60 * Math.cos(f * 0.3)},${-110 + 60 * Math.sin(f * 0.3)}`} stroke={dark} strokeWidth={10} /></g>)}
      <path d="M-960,-250 L-930,-470 L640,-470 L960,-300 L960,-250 Z" fill={hull} {...ink(7)} />
      <path d="M-930,-420 L700,-420" stroke={dark} strokeWidth={6} opacity={0.5} /><path d="M-880,-470 L-860,-520 L-540,-520 L-520,-470 Z" fill={hullL} {...ink(5)} />
      <path d="M-420,-470 Q-440,-700 -260,-740 L240,-740 Q380,-720 400,-600 L420,-470 Z" fill={hullL} {...ink(7)} />
      <rect x={-230} y={-772} width={170} height={34} rx={10} fill={hull} {...ink(5)} />
      <g transform={`rotate(${aim} 400 -620)`}>
        <path d="M400,-620 L1120,-620" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M400,-620 L1120,-620" stroke="#505848" strokeWidth={38} strokeLinecap="round" />
        <rect x={1080} y={-650} width={70} height={60} rx={8} fill={dark} {...ink(4)} />
        {fire > 0 && <g opacity={fire}><path d="M1150,-620 L1300,-700 L1260,-640 L1420,-620 L1260,-600 L1300,-540 Z" fill="#ffd27a" /><circle cx={1170} cy={-620} r={70} fill="#fff3c8" /></g>}
      </g>
      <rect x={340} y={-660} width={110} height={90} rx={14} fill={hull} {...ink(5)} />
      {/* a plain white number block, no national star */}
      <rect x={-200} y={-640} width={150} height={70} rx={6} fill="#4d5442" stroke="#3c4234" strokeWidth={4} /><path d="M-170,-622 L-170,-588 M-130,-622 L-100,-622 L-130,-588 L-100,-588" stroke="#d9dccf" strokeWidth={8} fill="none" />
      <g opacity={0.5}>{[0, 1, 2].map((k) => <circle key={k} cx={-900 - k * 70} cy={-30 - ((f * 2 + k * 30) % 60)} r={40 + k * 14} fill="#6a645c" />)}</g>
    </g>
  );
};
/** the machine-gun nest: a low ring of sandbags with a heavy MG on a tripod poking LEFT (at us). (x, y) = ground, s 1 = real.
 *  aim = barrel angle (deg, 180 = straight left); fire = muzzle flash; ruined = blown apart (after the grenade) */
export const NEST13_MUZZLE = (x: number, y: number, s = 1, aim = 186): Pt => [x + s * (-60 + 300 * Math.cos((aim * Math.PI) / 180)), y + s * (-270 + 300 * Math.sin((aim * Math.PI) / 180))];
export const MGNest13: React.FC<{ x: number; y: number; s?: number; f?: number; fire?: boolean; aim?: number; ruined?: boolean }> = ({ x, y, s = 1, f = 0, fire = true, aim = 186, ruined }) => {
  const flash = fire && !ruined && Math.floor(f / 2) % 2 === 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {ruined ? <g><Sandbags x={-360} y={0} rows={2} n={3} /><Sandbags x={80} y={0} rows={1} n={2} />
        <path d="M-120,-10 L60,-90 L80,-60 L-100,20 Z" fill="#2d3133" {...ink(4)} /><ellipse cx={-40} cy={-6} rx={260} ry={30} fill="#141516" opacity={0.6} /></g>
      : <g>
        {/* the back bags (behind the gun) */}
        <Sandbags x={-120} y={-150} rows={1} n={3} />
        {/* the gun on its tripod */}
        <path d="M-60,-270 L-120,-150 M-60,-270 L0,-150 M-60,-270 L-60,-150" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <g transform={`translate(-60 -270) rotate(${aim - 180})`}>
          <rect x={-40} y={-30} width={130} height={60} rx={8} fill="#2d3133" {...ink(4)} />
          <path d="M0,0 L-300,0" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M0,0 L-300,0" stroke="#3a3e40" strokeWidth={14} strokeLinecap="round" />
          <path d="M-40,-4 L-220,-4" stroke="#24272a" strokeWidth={34} strokeLinecap="round" opacity={0.9} />
          {[-80, -120, -160, -200].map((hx) => <circle key={hx} cx={hx} cy={-4} r={4} fill="#121416" />)}
          <path d="M30,30 q10,40 -10,70 q-20,20 -40,10" stroke="#a98a3c" strokeWidth={8} fill="none" />
          {flash && <g transform="translate(-300 0)"><path d="M0,0 L-60,-40 L-40,-8 L-150,0 L-40,8 L-60,40 Z" fill="#ffd27a" /><circle r={34} fill="#fff3c8" /></g>}
        </g>
        {/* the front wall of bags (the gun pokes over it) */}
        <Sandbags x={-420} y={0} rows={3} n={4} />
      </g>}
    </g>
  );
};
const Stump: React.FC<{ x: number; y: number; h: number; w?: number; c?: string; lean?: number }> = ({ x, y, h, w = 54, c = "#22262c", lean = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean})`}>
    <path d={`M${-w * 0.7},6 Q${-w * 0.45},-30 ${-w * 0.4},${-h * 0.5} L${-w * 0.42},${-h + 30} L${-w * 0.2},${-h - 16} L${-w * 0.06},${-h + 24} L${w * 0.12},${-h - 44} L${w * 0.24},${-h + 12} L${w * 0.4},${-h + 4} L${w * 0.42},${-h * 0.5} Q${w * 0.5},-30 ${w * 0.8},6 Z`} fill={c} {...ink(5)} />
  </g>
);
const RubbleP: React.FC<{ seed: number; x0: number; x1: number; y0: number; y1: number; n: number; skip?: (x: number) => boolean }> = ({ seed, x0, x1, y0, y1, n, skip }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const v = r() ** 2.2, x = x0 + r() * (x1 - x0), y = y0 + v * (y1 - y0), k = 6 + 64 * v ** 1.2, o = 0.3 + 0.7 * v, d = blob(r, k, k * (0.45 + 0.2 * v)), c = r() < 0.5 ? "#3d3a36" : "#514c45";
    return skip?.(x) ? null : <path key={i} transform={`translate(${x} ${y})`} d={d} fill={c} stroke={INK} strokeWidth={1 + 3 * v} opacity={o} />; })}</g>;
};

/* ================= 1) TRENCH (screen units, 1080 x 1920) ================= */
export const T_FLOOR = 1520, T_STEP = 1390, T_TOP = 960;   // duckboard top, fire-step top, parapet foot (the wall faces the camera)
export const LADDERS13 = [210, 560, 900];
/** our trench, looking straight at its FRONT wall (the enemy is beyond it): plank revetment across the whole frame, the fire
 *  step along its foot, a sandbag parapet on top, three ladders leaning on it; the sky + the battle's glow above. Soldiers
 *  stand on the duckboards in front of the wall and climb the ladders UP the frame to go over. */
export const SetTrench13: React.FC<P & { rain?: number; blasts?: number }> = ({ f = 0, id = "tr", rain = 1, blasts = 1 }) => {
  const r = rng(91);
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#0a0f18"], [0.3, "#1b2331"], [0.44, "#3a3f4c"], [0.5, "#5a4a44"]]} /><Grad id={`${id}w`} stops={[[0, "#433c33"], [1, "#2a2520"]]} />
        <filter id={`${id}mud`} x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={3} seed={13} /><feDiffuseLighting surfaceScale={6} lightingColor="#ffffff"><feDistantLight azimuth={60} elevation={36} /></feDiffuseLighting></filter></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* the battle beyond the parapet: fire glows + smoke columns */}
      {blasts > 0 && [[820, 900, 560], [240, 880, 460]].map(([x, y, w], i) => <g key={i}><Light id={`${id}g${i}`} x={x} y={y} rx={w} ry={w * 0.5} c={FIRE13} o={0.75 * blasts * (0.8 + 0.2 * Math.sin(f * 0.5 + i * 2))} /><Smoke f={f + i * 40} x={x} y={y} id={`${id}s${i}`} s={2.6} o={0.6} seed={3 + i * 5} /></g>)}
      {/* a broken tree line on the far side, barely seen */}
      {[120, 470, 760, 1010].map((x, i) => <Stump key={x} x={x} y={T_TOP - 100} h={120 + (i % 2) * 70} w={22} lean={(i % 2 ? 1 : -1) * 7} c="#1a1d24" />)}
      {/* the sandbag parapet: three uneven rows across the whole top of the wall */}
      {[0, 1, 2].map((row) => Array.from({ length: 11 }).map((_, i) => { const x = -60 + i * 116 + (row % 2 ? 58 : 0) + (r() - 0.5) * 10, y = T_TOP + 8 - row * 46;
        return <g key={`${row}-${i}`} transform={`translate(${x} ${y}) rotate(${(r() - 0.5) * 6})`}><path d="M8,0 Q-8,-24 8,-48 Q60,-58 112,-48 Q128,-24 112,0 Q60,8 8,0 Z" fill={(row + i) % 3 === 0 ? "#5e6266" : (row + i) % 3 === 1 ? "#6a6e71" : "#646769"} {...ink(4)} /><path d="M20,-40 Q60,-48 100,-40" stroke="#8b8f92" strokeWidth={3} fill="none" opacity={0.5} /></g>; }))}
      {/* the front wall: plank revetment + timber posts */}
      <rect x={-20} y={T_TOP} width={W + 40} height={T_STEP - T_TOP} fill={`url(#${id}w)`} {...ink(5)} />
      {Array.from({ length: 8 }).map((_, i) => { const y = T_TOP + 46 + i * 52; return <path key={i} d={`M-20,${y + (r() - 0.5) * 6} L${W + 20},${y + (r() - 0.5) * 10}`} stroke="#1f1c18" strokeWidth={4} opacity={0.8} />; })}
      {[60, 390, 730, 1040].map((px) => <rect key={px} x={px - 14} y={T_TOP - 10} width={28} height={T_FLOOR - T_TOP + 10} fill="#4a3f33" {...ink(4)} />)}
      <path d={`M-20,${T_TOP + 200} q120,30 200,-6 q90,-30 160,10`} stroke="#2a2520" strokeWidth={16} fill="none" opacity={0.5} />
      {/* the fire step along its foot (a ledge you stand on to see over) */}
      <rect x={-20} y={T_STEP} width={W + 40} height={T_FLOOR - T_STEP} fill="#3a342c" {...ink(5)} />
      <path d={`M-20,${T_STEP + 4} L${W + 20},${T_STEP + 4}`} stroke="#5a5046" strokeWidth={8} />
      {/* ladders leaning on the wall, top over the parapet */}
      {LADDERS13.map((lx) => <g key={lx}>{[[-46, -24], [46, 24]].map(([b, t], k) => <g key={k}><path d={`M${lx + b},${T_FLOOR} L${lx + t},${T_TOP - 150}`} stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d={`M${lx + b},${T_FLOOR} L${lx + t},${T_TOP - 150}`} stroke="#7a5e3e" strokeWidth={12} strokeLinecap="round" /></g>)}
        {Array.from({ length: 9 }).map((_, k) => { const u = (k + 0.5) / 9, y = T_FLOOR - u * (T_FLOOR - T_TOP + 150), hw = 46 - 22 * u; return <path key={k} d={`M${lx - hw},${y} L${lx + hw},${y}`} stroke="#7a5e3e" strokeWidth={10} {...ink(3)} />; })}</g>)}
      {/* duckboards on the floor, mud below with puddles holding the fire light */}
      <path d={`M-20,${T_FLOOR} L1100,${T_FLOOR} L1100,${H} L-20,${H} Z`} fill="#2a2520" />
      <path d={`M-20,${T_FLOOR} L1100,${T_FLOOR} L1100,${H} L-20,${H} Z`} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.35} />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-10 + i * 80} y={T_FLOOR - 6} width={64} height={30} rx={4} fill={i % 2 ? "#5a4a38" : "#524332"} {...ink(3)} />)}
      <path d={`M-20,${T_FLOOR + 24} L1100,${T_FLOOR + 24}`} stroke="#3a2f24" strokeWidth={10} />
      {[[220, 1640, 160], [700, 1720, 210], [980, 1610, 90]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={w * 0.14} fill="#3e3c3e" stroke="#16181b" strokeWidth={4} /><path d={`M${x - w * 0.6},${y - 2} L${x + w * 0.3},${y - 4}`} stroke="#e8a070" strokeWidth={4} opacity={0.4} /></g>)}
      {Array.from({ length: 18 }).map((_, i) => { const x = r() * W, y = T_FLOOR + 60 + r() * 360, k = 10 + r() * 30; return <path key={i} transform={`translate(${x} ${y})`} d={blob(r, k, k * 0.5)} fill="#3a332b" stroke={INK} strokeWidth={2.5} />; })}
      {/* a rifle and a helmet left in the mud */}
      <path d="M60,1800 L330,1770" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d="M60,1800 L330,1770" stroke="#5a4532" strokeWidth={9} strokeLinecap="round" />
      <path d="M780,1830 Q800,1790 850,1792 Q890,1796 896,1830 Z" fill="#59604e" {...ink(4)} />
      <Rain13 f={f} o={rain} />
    </g>
  );
};
export const TrenchLight13: React.FC<{ f?: number; flash?: number }> = ({ f = 0, flash = 0 }) => (
  <g><rect width={W} height={H} fill="#2e4670" opacity={0.24} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="tr13" x={900} y={820} color={FIRE13} core={0.01} pool={760} intensity={0.5 + 0.08 * Math.sin(f * 0.7) + 0.5 * flash} />
    <MotivatedLight id="tr13c" x={120} y={300} color={COLD13} core={0.01} pool={800} intensity={0.25} />
    <Vignette id="tr13v" v={0.6} /></g>
);

/* ================= 2) FIELD: one long side-on world (world units, SideCam) ================= */
export const F13 = 1500;
export const OUR_T0 = -420, OUR_T1 = -60, EN_T0 = 3000, EN_T1 = 3260, NEST_X13 = 3560, HILL_X0 = 3700, HILL_X1 = 4500, HILL_H = 520, TOP_X = 4800, WIRE13 = 1500;
const FX0 = -5600, FX1 = 10200, FY0 = -7000, FY1 = 9000;
const notch = (x: number, a: number, b: number, d: number) => (x > a && x < b ? d * Math.min(1, (x - a) / 40, (b - x) / 40) : 0);
export const ground13 = (x: number) => {
  const hill = x < HILL_X0 ? 0 : x > HILL_X1 ? HILL_H : HILL_H * (0.5 - 0.5 * Math.cos(((x - HILL_X0) / (HILL_X1 - HILL_X0)) * Math.PI));
  const rise = x > EN_T1 && x < HILL_X0 ? Math.min(1, (x - EN_T1) / 200) * 60 : x >= HILL_X0 ? 60 : 0;
  return F13 + notch(x, OUR_T0, OUR_T1, 520) + notch(x, EN_T0, EN_T1, 460) - hill - rise + 12 * Math.sin(x * 0.004);
};
/** the surface line with no trench notches (for where things sit on the lip) */
export const surface13 = (x: number) => ground13(x) - notch(x, OUR_T0, OUR_T1, 520) - notch(x, EN_T0, EN_T1, 460);
export const NEST13_POS: Pt = [NEST_X13, surface13(NEST_X13)];
export const SetField13: React.FC<P & { layer?: "far" | "near" | "all"; nestAim?: number; nestFire?: boolean; ruined?: boolean; tracers?: boolean; noNest?: boolean }> = ({ f = 0, id = "fd", dawn = 0, layer = "all", nestAim = 186, nestFire = true, ruined, tracers = true, noNest }) => {
  const far = layer !== "near", near = layer !== "far";
  const xs = Array.from({ length: 600 }, (_, i) => FX0 + (i / 599) * (FX1 - FX0));
  const gd = `M${FX0},${FY1} ` + xs.map((x) => `L${x.toFixed(0)},${ground13(x).toFixed(1)}`).join(" ") + ` L${FX1},${FY1} Z`;
  const sunY = 1300 - 260 * dawn;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={skyStops(dawn)} /><Grad id={`${id}gr`} stops={[[0, mix("#46403a", "#6a5848", dawn)], [0.15, mix("#36322d", "#4e4236", dawn)], [1, "#17150f"]]} />
        <filter id={`${id}mud`} x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={3} seed={7} /><feDiffuseLighting surfaceScale={6} lightingColor="#ffffff"><feDistantLight azimuth={225} elevation={36} /></feDiffuseLighting></filter></defs>
      {far && <g>
        <rect x={FX0} y={FY0} width={FX1 - FX0} height={FY1 - FY0} fill={`url(#${id}sk)`} />
        {/* the rising sun behind the enemy hill (right), warmer with dawn */}
        {dawn > 0 && <g opacity={dawn}><Light id={`${id}sun`} x={5200} y={sunY} rx={2200} ry={900} c={SUN13} o={0.85} /><circle cx={5200} cy={sunY} r={170} fill="#fff1c4" /></g>}
        {/* fire glows + smoke columns all along the front, fading as the battle is won */}
        {[[-700, 1250, 700], [1200, 1220, 520], [2600, 1200, 600], [4200, 1100, 640]].map(([x, y, w], i) => <g key={i}><Light id={`${id}fg${i}`} x={x} y={y} rx={w} ry={w * 0.45} c={FIRE13} o={0.7 * (1 - 0.6 * dawn)} /><Smoke f={f + i * 40} x={x} y={y} id={`${id}s${i}`} s={3} o={0.55 * (1 - 0.5 * dawn)} seed={2 + i * 4} /></g>)}
        <path d={`M${FX0},1330 Q-600,1240 400,1290 Q1300,1210 2200,1270 Q3000,1200 3800,1120 Q4600,1000 5400,1040 Q5900,1060 ${FX1},1050 L${FX1},2600 L${FX0},2600 Z`} fill={mix("#181d27", "#4a3e3a", dawn)} />
        {[-1100, -300, 900, 1700, 2300, 3300, 5600].map((x, i) => <Stump key={x} x={x} y={1310 - (i % 3) * 12 - (x > 3000 ? 140 : 0)} h={150 + (i % 3) * 60} w={26} lean={(i % 2 ? 1 : -1) * 6} />)}
      </g>}
      {near && <g>
        <path d={gd} fill={`url(#${id}gr)`} {...ink(6)} /><path d={gd} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.3} />
        {/* our trench: the sandbag parapet on its front (right) lip, a ladder sticking up */}
        <Sandbags x={OUR_T1 - 30} y={surface13(OUR_T1) + 6} rows={3} n={4} />
        <path d={`M${OUR_T1 - 70},${F13 + 520} L${OUR_T1 - 10},${F13 - 120} M${OUR_T1 - 10},${F13 + 520} L${OUR_T1 + 50},${F13 - 120}`} stroke="#6b5236" strokeWidth={14} {...ink(4)} />
        {/* shell holes */}
        {[600, 1100, 2100, 2600].map((x, i) => <ellipse key={i} cx={x} cy={ground13(x) + 10} rx={140 + i * 10} ry={24} fill="#1c1a17" stroke={INK} strokeWidth={4} />)}
        {/* the wire, two belts */}
        <Wire x0={WIRE13} x1={WIRE13 + 560} y={ground13(WIRE13 + 280) + 6} n={3} />
        <Wire x0={2300} x1={2700} y={ground13(2500) + 6} n={2} />
        {/* the enemy trench: its parapet on the front (left) lip, facing us */}
        <Sandbags x={EN_T0 - 470} y={surface13(EN_T0 - 10) + 6} rows={3} n={4} />
        {!noNest && <MGNest13 x={NEST13_POS[0]} y={NEST13_POS[1] + 6} f={f} aim={nestAim} fire={nestFire} ruined={ruined} />}
        {/* the hilltop: a broken fence post where the flag will go, a shattered tree */}
        <Stump x={TOP_X + 600} y={ground13(TOP_X + 600)} h={380} w={60} lean={-8} c="#2a2622" />
        <rect x={TOP_X - 300} y={ground13(TOP_X - 300) - 150} width={20} height={160} fill="#4a3f33" {...ink(4)} transform={`rotate(10 ${TOP_X - 300} ${ground13(TOP_X - 300)})`} />
        <RubbleP seed={52} x0={-1800} x1={6400} y0={F13 + 20} y1={F13 + 1700} n={760} skip={(x) => (x > OUR_T0 && x < OUR_T1) || (x > EN_T0 && x < EN_T1)} />
        {tracers && !ruined && nestFire && !noNest && <Tracers a={NEST13_MUZZLE(NEST13_POS[0], NEST13_POS[1] + 6, 1, nestAim)} b={[1300, ground13(1300) - 20]} f={f} n={6} w={7} seed={9} />}
      </g>}
    </g>
  );
};
export const FieldLight13: React.FC<{ f?: number; dawn?: number }> = ({ f = 0, dawn = 0 }) => (
  <g><rect width={W} height={H} fill={mix("#2e4670", "#a8743e", dawn)} opacity={0.22} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="fd13m" x={120} y={260} color={mix(COLD13, SUN13, dawn)} core={0.01} pool={900} intensity={0.3 + 0.2 * dawn} />
    <MotivatedLight id="fd13f" x={W} y={1000 - 200 * dawn} color={dawn > 0.5 ? SUN13 : FIRE13} core={0.01} pool={800} intensity={0.32 + 0.05 * Math.sin(f * 0.7) + 0.3 * dawn} />
    <Vignette id="fd13v" v={0.58 - 0.12 * dawn} /></g>
);
/* framings (also the motion tests' cameras) */
// ground sits ~65% down the frame: cy = ground - 290 / s
export const C13_ALL = { s: 0.16, cx: 2300, cy: 1000 }, C13_OURS = { s: 0.5, cx: 0, cy: 920 }, C13_WIRE = { s: 0.45, cx: 1750, cy: 860 },
  C13_NEST = { s: 0.42, cx: 3350, cy: 760 }, C13_HILL = { s: 0.38, cx: 4300, cy: 500 }, C13_TOP = { s: 0.5, cx: TOP_X, cy: 400 };

/* ================= board ================= */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SetTrench13 {...p} /><TrenchLight13 f={p.f} /></g>, name: "1 · Our trench (rain, the battle beyond)" },
  { el: (p) => <g><SideCam {...C13_ALL}><SetField13 {...p} /></SideCam><FieldLight13 f={p.f} /></g>, name: "2a · Field: the whole line" },
  { el: (p) => <g><SideCam {...C13_OURS}><SetField13 {...p} /></SideCam><FieldLight13 f={p.f} /></g>, name: "2b · Field: going over our parapet" },
  { el: (p) => <g><SideCam {...C13_WIRE}><SetField13 {...p} /><Blast13 x={1900} y={ground13(1900)} k={0.3} s={0.9} id={`${p.id}b`} /></SideCam><FieldLight13 f={p.f} /></g>, name: "2c · Field: the wire + a shell" },
  { el: (p) => <g><SideCam {...C13_NEST}><SetField13 {...p} dawn={0.3} /><Tank13 x={2500} y={ground13(2500) + 8} f={p.f} /></SideCam><FieldLight13 f={p.f} dawn={0.3} /></g>, name: "2d · Field: enemy trench + MG nest (our tank)" },
  { el: (p) => <g><SideCam {...C13_TOP}><SetField13 {...p} dawn={1} ruined /></SideCam><FieldLight13 f={p.f} dawn={1} /></g>, name: "2e · Hilltop at sunrise" },
];
/** scale check: the cast placed in a set (i: 0 trench, 1 our parapet, 2 enemy line, 3 hilltop) */
const CastIn: React.FC<{ i: number }> = ({ i }) => {
  const L = (id: string, el: React.ReactNode) => <Lit10 id={id} dir={[1, -0.5]} rim={FIRE13} shade="#1d2738" u={1} rimS={0.4} shadeO={0.35} bloom={0.12}>{el}</Lit10>;
  if (i === 0) return <g>{L("c0", <Soldier13 x={150} y={T_FLOOR} kid face="fear" t={0.4} armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} />)}
    {L("c1", <Soldier13 x={420} y={T_FLOOR} v={1} face="fear" flip />)}{L("c2", <Commander13 x={760} y={T_STEP} face="calm" flip armF={SPEAK_F} armB={SPEAK_B} />)}</g>;
  if (i === 1) return <SideCam {...C13_OURS}>{L("c3", <Commander13 x={120} y={surface13(120)} face="shout" lean={8} armF={POINT_F} holdF={<Pistol12 x={POINT_F[1][0]} y={POINT_F[1][1]} r={-22} />} />)}
    {L("c4", <Soldier13 x={420} y={surface13(420)} v={2} face="charge" armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} />)}</SideCam>;
  if (i === 2) return <SideCam {...C13_NEST}>{L("c5", <Enemy13 x={NEST13_POS[0] + 40} y={NEST13_POS[1]} flip armF={HOLD_F} armB={HOLD_B} />)}
    {L("c6", <Soldier13 x={2950} y={surface13(2950)} v={0} face="charge" armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} fire={1} />} />)}</SideCam>;
  return <SideCam {...C13_TOP}>{L("c7", <Commander13 x={TOP_X} y={ground13(TOP_X)} face="proud" blood={1} dirt={0.6} armF={FLAG_F} armB={FLAG_B} holdB={<Flag13 x={86} y={-60} t={0.6} />} />)}
    {L("c8", <Soldier13 x={TOP_X - 300} y={ground13(TOP_X - 300)} v={1} face="charge" armF={RAISE_F} />)}</SideCam>;
};
const CAST_SET = [0, 2, 4, 5];
export const Day13Set: React.FC<{ i: number; cast?: boolean }> = ({ i, cast }) => { const S = SETS[i]; const ci = CAST_SET.indexOf(i); return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><S.el f={30} id={`d13s${i}`} />{cast && ci >= 0 && <CastIn i={ci} />}</svg></AbsoluteFill>; };
export const DAY13_SET_N = SETS.length;
/** blast life test strip: k = 0.05 .. 0.9 */
export const Day13BlastTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}><svg viewBox="0 0 2400 900" width="100%" height="100%">
    <rect width={2400} height={900} fill="#1d2433" /><rect y={760} width={2400} height={140} fill="#3a342c" />
    {[0.04, 0.1, 0.2, 0.35, 0.55, 0.8].map((k, i) => <g key={i}><Blast13 x={200 + i * 400} y={760} k={k} s={0.55} seed={3} id={`bt${i}`} /><text x={200 + i * 400} y={860} textAnchor="middle" fill="#fff" fontSize={34}>{k}</text></g>)}
  </svg></AbsoluteFill>
);
