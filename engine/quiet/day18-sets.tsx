// Day 18 ("NOT ONE ARROW") background sets, empty of people. Scale: a person at s = 1 is ~490 px (~1.75 m), 1 m ~ 280 px.
// Dawn, warm gold. GREEN is NEVER used in the sets (it is kept for the village scarf): the grass is late-summer dry gold,
// the trees are autumn rust. Each set has ONE motivated light:
//   1  Field18    our side, low camera looking across the plain at the enemy ridge; the dawn sun rises right behind the ridge
//                 (so the archers will be dark against gold). Trampled dirt in the middle = where the old man stands.
//   2  Ridge18    the reverse: on the enemy ridge looking down at the plain; the sun is behind the camera and lights the
//                 general's rock from the front; our small line will stand far away on the low ground.
//   3  Ground18   high angle on the plain (for the ring of arrows and the last pull-up): trampled dirt circle, dry grass,
//                 stones, long low-sun shadows.
//   4  Village18  FLASHBACK, years ago: the village archery range on an autumn afternoon (straw target, fence, huts).
//                 Drawn in colour; the scene grade turns it sepia (`Sepia18`), the scarf is redrawn on top in green.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink, Contact } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { Dad16, Son16 } from "./day16-cast";

type P = { f?: number; id?: string };
type Pt = [number, number];
const sn = Math.sin, cs = Math.cos;
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const RG: React.FC<{ id: string; c: string; o?: number; o2?: number }> = ({ id, c, o = 1, o2 = 0 }) => (
  <radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={o2} /></radialGradient>
);
const blob = (r: () => number, rx: number, ry: number, n = 9, j = 0.25) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [cs(a) * rx * k, sn(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)} `}Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }).join(" ") + " Z";
};
/** a wavy horizon line from x0 to x1 around height y (amplitudes a, seed) closed down to `bottom` */
const hill = (seed: number, y: number, a: number, bottom: number, x0 = -200, x1 = W + 200, n = 14) => {
  const r = rng(seed), pts: Pt[] = [];
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; pts.push([x, y + (r() - 0.5) * a * 2 + sn(i * 0.9 + seed) * a * 0.6]); }
  let d = `M${x0},${bottom} L${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i]; d += ` Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)},${((p[1] + q[1]) / 2).toFixed(1)}`; }
  return d + ` L${x1},${pts[n][1].toFixed(1)} L${x1},${bottom} Z`;
};

export const SUN18 = "#ffd27a", DAWN18 = "#ffb86a", HAZE18 = "#f3c79a";
/* ======================= shared pieces ======================= */
/** dry grass tufts on a band of ground; y0..y1 depth band, k = size at the front; rim = which side the low sun lights */
const Grass18: React.FC<{ seed: number; y0: number; y1: number; n: number; k0: number; k1: number; c?: [string, string]; rim?: string; back?: boolean; f?: number }> =
  ({ seed, y0, y1, n, k0, k1, c = ["#a9773a", "#c99550"], rim = "#ffe3a0", back = true, f = 0 }) => {
    const r = rng(seed);
    const tufts = Array.from({ length: n }, () => { const u = r(); return { x: r() * (W + 200) - 100, y: y0 + (y1 - y0) * u * u, u: u * u, s: r() }; }).sort((a, b) => a.y - b.y);
    return <g>{tufts.map((t, i) => {
      const k = k0 + (k1 - k0) * t.u, sway = sn(f / 24 + t.x * 0.01) * 4 * k;
      const blades = 5 + Math.floor(t.s * 4);
      return <g key={i} transform={`translate(${t.x.toFixed(1)} ${t.y.toFixed(1)})`}>
        {Array.from({ length: blades }).map((_, b) => { const a = (b / (blades - 1) - 0.5) * 1.3, h = (34 + ((b * 37 + i * 11) % 22)) * k, tipx = sn(a) * h * 0.8 + sway;
          return <g key={b}><path d={`M${(a * 6 * k).toFixed(1)},0 Q${(sn(a) * h * 0.3).toFixed(1)},${(-h * 0.55).toFixed(1)} ${tipx.toFixed(1)},${(-h).toFixed(1)}`} fill="none" stroke={b % 2 ? c[0] : c[1]} strokeWidth={Math.max(1.4, 3.4 * k)} strokeLinecap="round" />
            {back && <path d={`M${(sn(a) * h * 0.45).toFixed(1)},${(-h * 0.7).toFixed(1)} Q${(sn(a) * h * 0.65 + sway * 0.6).toFixed(1)},${(-h * 0.88).toFixed(1)} ${tipx.toFixed(1)},${(-h).toFixed(1)}`} fill="none" stroke={rim} strokeWidth={Math.max(1, 2 * k)} strokeLinecap="round" opacity={0.85} />}</g>; })}
      </g>; })}</g>;
  };
/** a stone lying in the field; light from `lx` (-1 left, 1 right, 0 from behind = rim on top) */
const Stone18: React.FC<{ x: number; y: number; k?: number; seed: number; lx?: number; shadow?: Pt }> = ({ x, y, k = 1, seed, lx = 0, shadow = [0, 1] }) => {
  const r = rng(seed), d = blob(r, 40 * k, 22 * k, 8, 0.2);
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cx={shadow[0] * 30 * k} cy={6 * k + shadow[1] * 14 * k} rx={46 * k + Math.abs(shadow[0]) * 26 * k} ry={10 * k + shadow[1] * 10 * k} fill="#000" opacity={0.28} />
    <path d={d} transform={`translate(0 ${-14 * k})`} fill="#9a8a7a" {...ink(Math.max(2, 3.5 * k))} />
    <path d={d} transform={`translate(${lx * 6 * k} ${-18 * k}) scale(0.7 0.5)`} fill="#d8c8b0" opacity={0.6} />
  </g>;
};
/** dust motes drifting in the low sun */
const Motes18: React.FC<{ f: number; seed: number; n?: number; box: [number, number, number, number]; c?: string }> = ({ f, seed, n = 40, box, c = "#fff1c8" }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x0 = box[0] + r() * box[2], y0 = box[1] + r() * box[3], sp = 0.3 + r() * 0.6, ph = r() * 6.28, rr = 1.5 + r() * 3;
    const x = x0 + ((f * sp * 0.8) % box[2]) * 0.25 + sn(f / 50 + ph) * 18, y = y0 + sn(f / 70 + ph * 2) * 14;
    return <circle key={i} cx={((x - box[0]) % box[2] + box[2]) % box[2] + box[0]} cy={y} r={rr} fill={c} opacity={0.25 + 0.35 * (0.5 + 0.5 * sn(f / 30 + ph))} />; })}</g>;
};
/** long thin dawn clouds, lit gold from below */
const Clouds18: React.FC<{ f: number; seed: number; y0: number; y1: number; n?: number; c?: string; lit?: string }> = ({ f, seed, y0, y1, n = 7, c = "#c98aa0", lit = "#ffd9a0" }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x = r() * W, y = y0 + r() * (y1 - y0), w = 260 + r() * 380, h = 16 + r() * 22, dx = ((f * (0.15 + r() * 0.15)) % 300);
    return <g key={i} transform={`translate(${x + dx - 150} ${y})`}><ellipse cx={0} cy={0} rx={w / 2} ry={h} fill={c} opacity={0.75} /><ellipse cx={w * 0.05} cy={h * 0.45} rx={w * 0.42} ry={h * 0.45} fill={lit} opacity={0.8} /></g>; })}</g>;
};
/** sepia grade for the flashback: wrap any content in <g filter="url(#sepia18)"> after placing <Sepia18 /> once */
export const Sepia18: React.FC<{ id?: string; k?: number }> = ({ id = "sepia18", k = 1 }) => {
  const m = (a: number, b: number) => a + (b - a) * k;
  return <defs><filter id={id} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={
    `${m(1, 0.393)} ${m(0, 0.769)} ${m(0, 0.189)} 0 0  ${m(0, 0.349)} ${m(1, 0.686)} ${m(0, 0.168)} 0 0  ${m(0, 0.272)} ${m(0, 0.534)} ${m(1, 0.131)} 0 0  0 0 0 1 0`} /></filter></defs>;
};

/* ================= 1) THE FIELD: our side, looking at the enemy ridge (sun behind the ridge) ================= */
export const F_FD18 = 1560;               // where the old man stands (front ground line used for the scale figures)
export const RIDGE_FD18 = 930;            // the ridge crest height at the centre (the archer rows stand on it)
export const SUN_FD18: Pt = [560, 905];   // the sun, sitting right on the ridge
export const SetField18: React.FC<P & { sun?: number }> = ({ f = 0, id = "fd18", sun = 1 }) => {
  const r = rng(1801);
  return (
    <g>
      <defs>
        <Grad id={`${id}sky`} stops={[[0, "#4e5f9e"], [0.35, "#a8789e"], [0.62, "#f29a6a"], [0.85, "#ffc777"], [1, "#ffe3a0"]]} />
        <Grad id={`${id}gr`} stops={[[0, "#d9a45e"], [0.25, "#c48a46"], [1, "#9a6630"]]} />
        <Grad id={`${id}rd`} stops={[[0, "#7a5260"], [1, "#a8735a"]]} />
        <RG id={`${id}sg`} c={SUN18} o={0.9} />
        <RG id={`${id}dirt`} c="#8a6038" o={0.85} />
      </defs>
      <rect width={W} height={RIDGE_FD18 + 80} fill={`url(#${id}sky)`} />
      <Clouds18 f={f} seed={1802} y0={160} y1={640} n={8} />
      {/* the sun and its glow, right behind the ridge crest */}
      <circle cx={SUN_FD18[0]} cy={SUN_FD18[1]} r={520 * sun} fill={`url(#${id}sg)`} opacity={0.55} />
      <circle cx={SUN_FD18[0]} cy={SUN_FD18[1]} r={110} fill="#fff4cf" opacity={sun} />
      <circle cx={SUN_FD18[0]} cy={SUN_FD18[1]} r={150} fill="#ffe7a8" opacity={0.35 * sun} />
      {/* far hazy hills, left and right of the ridge */}
      <path d={hill(11, RIDGE_FD18 - 40, 30, RIDGE_FD18 + 200)} fill="#c98a8a" opacity={0.55} />
      <path d={hill(12, RIDGE_FD18 + 10, 22, RIDGE_FD18 + 200)} fill="#b07a78" opacity={0.7} />
      {/* THE RIDGE: a long low crest, backlit (shadowed face, a gold rim along the top) */}
      <path d={`M-100,${RIDGE_FD18 + 60} Q120,${RIDGE_FD18 + 10} 300,${RIDGE_FD18 - 2} Q540,${RIDGE_FD18 - 22} 780,${RIDGE_FD18 - 2} Q960,${RIDGE_FD18 + 10} ${W + 100},${RIDGE_FD18 + 60} L${W + 100},${RIDGE_FD18 + 260} L-100,${RIDGE_FD18 + 260} Z`} fill={`url(#${id}rd)`} />
      <path d={`M-100,${RIDGE_FD18 + 60} Q120,${RIDGE_FD18 + 10} 300,${RIDGE_FD18 - 2} Q540,${RIDGE_FD18 - 22} 780,${RIDGE_FD18 - 2} Q960,${RIDGE_FD18 + 10} ${W + 100},${RIDGE_FD18 + 60}`} fill="none" stroke="#ffd98a" strokeWidth={5} opacity={0.9} />
      {/* the plain: from the ridge foot down to us */}
      <path d={`M-100,${RIDGE_FD18 + 110} Q540,${RIDGE_FD18 + 70} ${W + 100},${RIDGE_FD18 + 110} L${W + 100},${H} L-100,${H} Z`} fill={`url(#${id}gr)`} />
      {/* low-sun light streak across the far plain, and the long shadow bands of the ground waves */}
      <ellipse cx={SUN_FD18[0]} cy={RIDGE_FD18 + 150} rx={640} ry={90} fill={`url(#${id}sg)`} opacity={0.5} />
      {[1210, 1330, 1470].map((y, i) => <path key={i} d={`M-100,${y} Q${300 + i * 80},${y - 26} 540,${y - 6} Q${800 - i * 50},${y + 16} ${W + 100},${y - 10}`} fill="none" stroke="#8a5a2c" strokeWidth={18 + i * 8} opacity={0.18} />)}
      {/* trampled dirt in the middle, where he stands (the arrow ring lands here) */}
      <ellipse cx={540} cy={F_FD18 + 10} rx={360} ry={70} fill={`url(#${id}dirt)`} />
      {Array.from({ length: 26 }).map((_, i) => { const a = r() * 6.28, rr = 80 + r() * 260; return <ellipse key={i} cx={540 + cs(a) * rr} cy={F_FD18 + 10 + sn(a) * rr * 0.18} rx={10 + r() * 16} ry={3 + r() * 3} fill="#5f3f22" opacity={0.35} />; })}
      {/* grass: far fine band, then the near tufts (rim lit from behind on top) */}
      <Grass18 seed={1803} y0={RIDGE_FD18 + 120} y1={1320} n={150} k0={0.18} k1={0.5} f={f} />
      <Grass18 seed={1804} y0={1320} y1={H + 40} n={90} k0={0.6} k1={1.5} f={f} />
      {[[150, 1430, 0.8, 1], [930, 1390, 0.6, 2], [250, 1780, 1.4, 3], [880, 1720, 1.1, 4], [700, 1240, 0.4, 5]].map(([x, y, k, s]) => <Stone18 key={s} x={x} y={y} k={k} seed={1810 + s} shadow={[0, 1]} />)}
      <Motes18 f={f} seed={1805} n={46} box={[0, 600, W, 1000]} />
    </g>
  );
};
export const FieldLight18: React.FC<{ sun?: number }> = ({ sun = 1 }) => (
  <g><MotivatedLight id="fd18m" x={SUN_FD18[0]} y={SUN_FD18[1]} color={SUN18} core={30} pool={900} intensity={0.55 * sun} /><Vignette id="fd18v" v={0.42} /></g>
);

/* ================= 2) THE RIDGE: the enemy side, looking down at the plain (sun behind the camera) ================= */
export const F_RG18 = 1640;               // ridge ground in front (where the archer rows stand)
export const ROCK_RG18: Pt = [330, 1500]; // the general's rock: top centre, he stands at y = ROCK top
export const ROCK_TOP18 = 1270;
export const FAR_RG18 = 1010;             // the low ground far away, where our small line stands
export const SetRidge18: React.FC<P> = ({ f = 0, id = "rg18" }) => {
  const r = rng(1820);
  return (
    <g>
      <defs>
        <Grad id={`${id}sky`} stops={[[0, "#7d93c8"], [0.55, "#c9b0c8"], [1, "#f6d0b0"]]} />
        <Grad id={`${id}pl`} stops={[[0, "#e2b878"], [1, "#c89452"]]} />
        <Grad id={`${id}fg`} stops={[[0, "#c9924c"], [1, "#a06a32"]]} />
        <Grad id={`${id}rk`} stops={[[0, "#c8b498"], [0.6, "#9c8a76"], [1, "#6f6052"]]} x2={1} y2={1} />
      </defs>
      <rect width={W} height={FAR_RG18 + 40} fill={`url(#${id}sky)`} />
      <Clouds18 f={f} seed={1821} y0={180} y1={700} n={6} c="#e6c6d6" lit="#fff0dc" />
      {/* far hills on our side (west), soft and pale */}
      <path d={hill(21, FAR_RG18 - 70, 26, FAR_RG18 + 100)} fill="#b9a3b8" opacity={0.7} />
      <path d={hill(22, FAR_RG18 - 30, 18, FAR_RG18 + 100)} fill="#c9a890" opacity={0.85} />
      {/* the plain below, lit full by the sun behind us; our line will stand along FAR_RG18 */}
      <rect x={-100} y={FAR_RG18 - 10} width={W + 200} height={H} fill={`url(#${id}pl)`} />
      <Grass18 seed={1822} y0={FAR_RG18} y1={1240} n={140} k0={0.12} k1={0.32} c={["#b8843e", "#d9a85a"]} rim="#fff0c0" f={f} />
      {/* the slope of the ridge falling away in front of us */}
      <path d={`M-100,1260 Q300,1200 620,1230 Q900,1260 ${W + 100},1220 L${W + 100},${H} L-100,${H} Z`} fill={`url(#${id}fg)`} />
      <path d="M-100,1260 Q300,1200 620,1230 Q900,1260 1180,1220" fill="none" stroke="#ffe2a8" strokeWidth={5} opacity={0.7} />
      <Grass18 seed={1823} y0={1250} y1={H + 40} n={110} k0={0.5} k1={1.4} c={["#a06a32", "#c48a46"]} rim="#ffe8b0" f={f} />
      {/* THE GENERAL'S ROCK: a big boulder, flat on top, lit from the front; its shadow falls away up the slope */}
      <g>
        <ellipse cx={ROCK_RG18[0] + 40} cy={ROCK_RG18[1] - 40} rx={300} ry={60} fill="#000" opacity={0.22} />
        <path d={`M${ROCK_RG18[0] - 250},${ROCK_RG18[1] + 30} Q${ROCK_RG18[0] - 270},${ROCK_TOP18 + 60} ${ROCK_RG18[0] - 170},${ROCK_TOP18 + 10} L${ROCK_RG18[0] + 150},${ROCK_TOP18} Q${ROCK_RG18[0] + 260},${ROCK_TOP18 + 50} ${ROCK_RG18[0] + 240},${ROCK_RG18[1] + 30} Z`} fill={`url(#${id}rk)`} {...ink(6)} />
        <path d={`M${ROCK_RG18[0] - 170},${ROCK_TOP18 + 10} L${ROCK_RG18[0] + 150},${ROCK_TOP18} Q${ROCK_RG18[0] + 200},${ROCK_TOP18 + 24} ${ROCK_RG18[0] + 190},${ROCK_TOP18 + 44} L${ROCK_RG18[0] - 190},${ROCK_TOP18 + 50} Z`} fill="#e2d2b8" opacity={0.75} />
        {[[-120, 120, 60], [40, 170, 90], [140, 90, 50], [-40, 60, 40]].map(([dx, dy, l], i) => <path key={i} d={`M${ROCK_RG18[0] + dx},${ROCK_TOP18 + dy} l${l * 0.6},${l * 0.5} l${l * 0.2},${l * 0.6}`} fill="none" stroke="#5a4c40" strokeWidth={4} strokeLinecap="round" />)}
        <Contact x={ROCK_RG18[0]} y={ROCK_RG18[1] + 34} w={560} o={0.45} />
        <Grass18 seed={1824} y0={ROCK_RG18[1] + 10} y1={ROCK_RG18[1] + 60} n={18} k0={0.9} k1={1.2} c={["#a06a32", "#c48a46"]} rim="#ffe8b0" f={f} />
      </g>
      {[[820, 1560, 0.9, 1], [620, 1760, 1.2, 2], [980, 1840, 1, 3]].map(([x, y, k, s]) => <Stone18 key={s} x={x} y={y} k={k} seed={1830 + s} lx={0} shadow={[0.2, -0.8]} />)}
      {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={r() * W} cy={1300 + r() * 500} rx={60 + r() * 60} ry={10} fill="#7a4c22" opacity={0.18} />)}
      <Motes18 f={f} seed={1825} n={34} box={[0, 500, W, 1100]} c="#fffbe6" />
    </g>
  );
};
export const RidgeLight18: React.FC = () => (
  <g><Light id="rg18l" x={540} y={1900} rx={1100} ry={900} c={SUN18} o={0.3} /><MotivatedLight id="rg18m" x={540} y={2300} color={SUN18} core={0} pool={1100} intensity={0.32} /><Vignette id="rg18v" v={0.38} /></g>
);

/* ================= 3) THE GROUND, high angle (the ring of arrows; the last pull-up) ================= */
export const CEN_GD18: Pt = [540, 1060];  // where he stands, seen from above (the ring is centred here)
export const SetGround18: React.FC<P> = ({ f = 0, id = "gd18" }) => {
  const r = rng(1840);
  return (
    <g>
      <defs>
        <Grad id={`${id}g`} stops={[[0, "#d4a05a"], [1, "#b07a3c"]]} />
        <RG id={`${id}d`} c="#8a5c34" o={0.9} o2={0} />
        <RG id={`${id}sun`} c="#ffe0a0" o={0.5} o2={0} />
      </defs>
      <rect width={W} height={H} fill={`url(#${id}g)`} />
      {/* soft ground waves */}
      {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={r() * W} cy={r() * H} rx={260 + r() * 300} ry={120 + r() * 140} fill={i % 2 ? "#e2b06a" : "#9a6a34"} opacity={0.22} />)}
      {/* trampled dirt circle in the middle (where he stands), boot prints */}
      <circle cx={CEN_GD18[0]} cy={CEN_GD18[1]} r={420} fill={`url(#${id}d)`} />
      {Array.from({ length: 40 }).map((_, i) => { const a = r() * 6.28, rr = r() * 330; const x = CEN_GD18[0] + cs(a) * rr, y = CEN_GD18[1] + sn(a) * rr; return <ellipse key={i} cx={x} cy={y} rx={12} ry={22} transform={`rotate(${r() * 180} ${x} ${y})`} fill="#5f3c1e" opacity={0.25} />; })}
      {/* grass from a high angle: small fans of blades leaning away from the camera, short soft shadows to the lower left */}
      {Array.from({ length: 260 }).map((_, i) => { const x = r() * (W + 100) - 50, y = r() * (H + 100) - 50; const d = Math.hypot(x - CEN_GD18[0], y - CEN_GD18[1]); const k = 0.5 + r() * 0.8, tilt = (r() - 0.5) * 0.8;
        if (d < 300 + r() * 80) return null;
        const nb = 6 + Math.floor(r() * 5);
        return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
          <ellipse cx={-14 * k} cy={8 * k} rx={26 * k} ry={9 * k} fill="#5f3c1e" opacity={0.16} />
          {Array.from({ length: nb }).map((_, b) => { const a = -Math.PI / 2 + tilt + (b / (nb - 1) - 0.5) * 1.6, h = (22 + ((b * 13 + i * 7) % 16)) * k, sw = sn(f / 30 + i) * 2;
            return <path key={b} d={`M0,0 Q${(cs(a) * h * 0.4).toFixed(1)},${(sn(a) * h * 0.4).toFixed(1)} ${(cs(a) * h + sw).toFixed(1)},${(sn(a) * h * 0.8).toFixed(1)}`} fill="none" stroke={b % 3 === 0 ? "#f0c87a" : b % 2 ? "#a06a32" : "#c99550"} strokeWidth={3 * k} strokeLinecap="round" />; })}
        </g>; })}
      {[[200, 520, 1.2, 1], [880, 760, 0.9, 2], [300, 1560, 1.1, 3], [860, 1500, 1.3, 4], [120, 1080, 0.8, 5], [960, 1180, 0.7, 6]].map(([x, y, k, s]) => <Stone18 key={s} x={x} y={y} k={k} seed={1850 + s} lx={1} shadow={[-1, 0.7]} />)}
      <circle cx={900} cy={240} r={900} fill={`url(#${id}sun)`} />
      <Motes18 f={f} seed={1845} n={30} box={[0, 0, W, H]} />
    </g>
  );
};
export const GroundLight18: React.FC = () => (<g><Light id="gd18l" x={900} y={300} rx={1200} ry={1200} c={SUN18} o={0.28} /><Vignette id="gd18v" v={0.45} /></g>);

/* ================= 4) THE VILLAGE RANGE, years ago (flashback, autumn afternoon; sun from the left) ================= */
export const F_VL18 = 1580;
export const TARGET_VL18: Pt = [860, F_VL18 + 40];   // the straw target on its stand (centre of the boss at y - 330)
export const SetVillage18: React.FC<P> = ({ f = 0, id = "vl18" }) => {
  const r = rng(1860);
  return (
    <g>
      <defs>
        <Grad id={`${id}sky`} stops={[[0, "#8fb8e0"], [1, "#f6dcae"]]} />
        <Grad id={`${id}gr`} stops={[[0, "#d8ac64"], [1, "#b88444"]]} />
        <Grad id={`${id}th`} stops={[[0, "#e8c070"], [1, "#b88a40"]]} />
      </defs>
      <rect width={W} height={F_VL18} fill={`url(#${id}sky)`} />
      <Clouds18 f={f} seed={1861} y0={140} y1={500} n={5} c="#fff6e8" lit="#ffffff" />
      {/* far hills + a thin smoke from a chimney */}
      <path d={hill(31, 1080, 40, F_VL18)} fill="#c8a8a0" opacity={0.6} />
      <path d={hill(32, 1180, 30, F_VL18)} fill="#c49870" opacity={0.8} />
      {/* autumn tree (left), rust and orange, no green */}
      <g transform={`translate(150 ${F_VL18 - 20})`}>
        <path d="M-30,0 Q-20,-260 -16,-420 L16,-420 Q20,-260 30,0 Z" fill="#6b4a30" {...ink(4)} />
        {[[-130, -560, 170, "#d0682a"], [120, -580, 180, "#e08a34"], [0, -720, 200, "#c45a24"], [-50, -500, 150, "#e8a040"], [90, -480, 140, "#d47a30"]].map(([cx, cy, rr, c], i) => (
          <path key={i} transform={`translate(${cx} ${cy})`} d={blob(rng(1870 + i), rr as number, (rr as number) * 0.88)} fill={c as string} {...ink(5)} />
        ))}
        <path transform="translate(-80 -760)" d={blob(r, 100, 60)} fill="#fff" opacity={0.14} />
      </g>
      {/* two thatched huts at the back */}
      {[[560, 1.0], [370, 0.72]].map(([x, k], i) => <g key={i} transform={`translate(${x} ${F_VL18 - 120}) scale(${k})`}>
        <rect x={-150} y={-230} width={300} height={230} fill="#e8d2a8" {...ink(5)} /><rect x={-40} y={-150} width={80} height={150} fill="#6b4a30" {...ink(4)} />
        <rect x={80} y={-180} width={50} height={50} fill="#5a6a80" {...ink(3)} />
        <path d="M-200,-210 L0,-420 L200,-210 Z" fill={`url(#${id}th)`} {...ink(5)} />
        {Array.from({ length: 9 }).map((_, b) => <path key={b} d={`M${-170 + b * 40},${-222} l${10},${-40}`} stroke="#9a6a2a" strokeWidth={3} />)}
        <Contact x={0} y={0} w={330} o={0.35} />
      </g>)}
      <rect x={600} y={F_VL18 - 520} width={34} height={70} fill="#9a8a7a" {...ink(3)} />
      <path d={`M617,${F_VL18 - 525} q-20,-80 20,-150 q40,-70 0,-150`} fill="none" stroke="#fff" strokeWidth={22} opacity={0.35} strokeLinecap="round" transform={`translate(${sn(f / 40) * 6} 0)`} />
      {/* the ground */}
      <rect x={0} y={F_VL18 - 140} width={W} height={H} fill={`url(#${id}gr)`} />
      <path d={`M0,${F_VL18 - 140} Q540,${F_VL18 - 170} ${W},${F_VL18 - 140}`} fill="none" stroke="#f2d08a" strokeWidth={4} opacity={0.7} />
      {/* wooden fence along the back of the range */}
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={-20 + i * 140} y={F_VL18 - 270} width={18} height={150} fill="#8a6440" {...ink(3)} /></g>)}
      {[F_VL18 - 250, F_VL18 - 190].map((y, i) => <rect key={i} x={-40} y={y} width={W + 80} height={14} fill="#9a7450" {...ink(3)} />)}
      {/* a rack of small bows against the fence (props come later; this is just the rack) */}
      <g transform={`translate(330 ${F_VL18 - 60})`}><rect x={-90} y={-160} width={180} height={14} fill="#8a6440" {...ink(3)} />{[-80, 70].map((dx) => <rect key={dx} x={dx} y={-160} width={14} height={160} fill="#8a6440" {...ink(3)} />)}<Contact x={0} y={0} w={220} o={0.3} /></g>
      {/* hay bales */}
      {[[640, F_VL18 + 40, 1], [520, F_VL18 + 60, 0.8]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><Contact x={0} y={0} w={240} o={0.4} /><rect x={-110} y={-120} width={220} height={120} rx={16} fill="#e6c072" {...ink(4)} />{[-60, 0, 60].map((dx) => <path key={dx} d={`M${dx},-118 L${dx},-2`} stroke="#b88a40" strokeWidth={4} />)}</g>)}
      {/* THE STRAW TARGET on its wooden stand, facing us at an angle */}
      <g transform={`translate(${TARGET_VL18[0]} ${TARGET_VL18[1]})`}>
        <Contact x={0} y={0} w={300} o={0.45} />
        <path d="M-110,0 L-40,-420 M110,0 L40,-420 M0,-60 L0,-420" stroke="#7a5434" strokeWidth={16} strokeLinecap="round" />
        <ellipse cx={0} cy={-330} rx={150} ry={160} fill="#e2b660" {...ink(5)} />
        {[120, 88, 56, 26].map((rr, i) => <ellipse key={i} cx={0} cy={-330} rx={rr} ry={rr * 1.06} fill={["#f6ecd4", "#5f7fb0", "#f6ecd4", "#e8a838"][i]} {...ink(3)} />)}
        {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * 6.28; return <path key={i} d={`M${cs(a) * 130},${-330 + sn(a) * 138} l${cs(a) * 18},${sn(a) * 18}`} stroke="#b88a40" strokeWidth={4} />; })}
      </g>
      <Grass18 seed={1862} y0={F_VL18 - 130} y1={H + 40} n={70} k0={0.35} k1={1.2} c={["#a87838", "#d0a050"]} rim="#ffeec0" f={f} />
      <Stone18 x={260} y={1820} k={1.1} seed={1880} lx={-1} shadow={[1, 0.6]} />
      <Light id={`${id}l`} x={-100} y={500} rx={1100} ry={1200} c="#ffdca0" o={0.32} />
    </g>
  );
};
export const VillageLight18: React.FC = () => (<g><MotivatedLight id="vl18m" x={-60} y={300} color="#ffe2b0" core={0} pool={1300} intensity={0.35} /><Vignette id="vl18v" v={0.4} /></g>);

/* ================= board ================= */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string; sepia?: boolean }[] = [
  { el: (p) => <g><SetField18 {...p} /><FieldLight18 /></g>, name: "1 · The field, our side" },
  { el: (p) => <g><SetRidge18 {...p} /><RidgeLight18 /></g>, name: "2 · The ridge, the general's rock" },
  { el: (p) => <g><SetGround18 {...p} /><GroundLight18 /></g>, name: "3 · The ground from above" },
  { el: (p) => <g><SetVillage18 {...p} /><VillageLight18 /></g>, name: "4 · Village range (colour)" },
  { el: (p) => <g><SetVillage18 {...p} /><VillageLight18 /></g>, name: "4 · Village range (sepia)", sepia: true },
];
/** scale check: plain stand-ins (Day 16 figures, not the Day 18 cast), feet on the ground with a contact shadow */
const STAND: { x: number; y: number; who: "old" | "dad" | "son"; flip?: boolean; s?: number }[][] = [
  [{ x: 540, y: F_FD18, who: "old" }, { x: 380, y: F_FD18 + 120, who: "son" }],
  [{ x: ROCK_RG18[0], y: ROCK_TOP18 + 30, who: "dad", flip: true }],
  [],
  [{ x: 560, y: F_VL18 + 120, who: "dad", flip: true }, { x: 700, y: F_VL18 + 130, who: "son" }],
  [{ x: 560, y: F_VL18 + 120, who: "dad", flip: true }, { x: 700, y: F_VL18 + 130, who: "son" }],
];
const ScaleIn: React.FC<{ i: number }> = ({ i }) => (
  <g>{STAND[i].map((p, k) => <g key={k}><Contact x={p.x} y={p.y} w={190} o={0.5} />
    {p.who === "son" ? <Son16 x={p.x} y={p.y} flip={p.flip} /> : <Dad16 x={p.x} y={p.y} old={p.who === "old"} flip={p.flip} />}</g>)}</g>
);
export const CLOSE18 = 1.6;
export const camOn18 = (x: number, y: number, s = CLOSE18) => {
  const hw = W / 2 / s, hh = H / 2 / s, cx = Math.min(W - hw, Math.max(hw, x)), cy = Math.min(H - hh, Math.max(hh, y));
  return `translate(${W / 2} ${H / 2}) scale(${s}) translate(${-cx} ${-cy})`;
};
export const Day18Set: React.FC<{ i: number; scale?: boolean; f?: number; label?: boolean; close?: boolean }> = ({ i, scale, f = 30, label, close }) => {
  const S = SETS[i], st = STAND[i], mx = st.length ? st.reduce((a, p) => a + p.x, 0) / st.length : W / 2, my = st.length ? st[0].y - 240 : H / 2;
  return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
    <Sepia18 />
    <g filter={S.sepia ? "url(#sepia18)" : undefined}><g transform={close ? camOn18(mx, my) : undefined}><S.el f={f} id={`d18s${i}`} />{scale && <ScaleIn i={i} />}</g></g>
    {label && <g><rect x={24} y={24} width={720} height={82} rx={18} fill="#000" opacity={0.6} /><text x={48} y={80} fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={44} fill="#fff">{S.name}</text></g>}
  </svg></AbsoluteFill>;
};
export const DAY18_SET_N = SETS.length;
export const DAY18_SET_NAMES = SETS.map((s) => s.name);
