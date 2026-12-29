// Day 18 ("NOT ONE ARROW") props. Scale: a person at s = 1 is ~490 px (~1.75 m), so 1 m ~ 280 px.
// GREEN is used ONLY by the village scarf (SCARF18). Everything else: wood, leather, iron, cream fletching, fire orange.
//   Longbow18     bow with a `draw` 0..1 (limbs bend, string pulls back), optional nocked arrow, `split` for the bow that breaks
//   Arrow18       one arrow along +x (head at the +x end); `fire` flame, `blur` motion smear, `len` drawn length (for burying)
//   Stuck18       an arrow stuck in the ground at an angle, wobbling after the hit (t = seconds since impact), dust puff
//   Volley18      a whole volley: n arrows on ballistic arcs from the archers to the target area, at flight time u 0..1
//   Quiver18, Sword18, Armour18 (worn / dropped), Shield18 (the boy's too-big round shield), Scarf18 (THE green scarf)
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { ink, Contact } from "./day01-sets";

type Pt = [number, number];
const sn = Math.sin, cs = Math.cos, cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const SCARF18 = "#2fb05a", SCARF18D = "#1f7d3e";
export const WOOD18 = "#8a5a34", WOOD18L = "#b07a48", LEATHER18 = "#9a6a3a", IRON18 = "#9aa6ae", FLETCH18 = "#f4ead6", FIRE18 = "#ff9a3a";

/* ---------------- bow ---------------- */
/** vertical bow, grip at (x, y), archer faces +x so the string is pulled toward -x. 1.6 m tall at s = 1 */
export const Longbow18: React.FC<{ x: number; y: number; s?: number; r?: number; draw?: number; arrow?: boolean; fire?: boolean; split?: number; c?: string; f?: number; nockAt?: number }> =
  ({ x, y, s = 1, r = 0, draw = 0, arrow = false, fire = false, split = 0, c = WOOD18, f = 0, nockAt }) => {
    const L = 225, d = cl(draw), tipx = -26 - 34 * d, tipy = L - 18 * d, nock = nockAt ?? tipx - 150 * d;
    const limb = (k: number) => `M4,${k * 18} Q${24 + 8 * d},${k * 120} ${tipx},${k * tipy}`;
    const half = (k: number) => {   // one half of the bow, flying apart after the split
      const a = split * k * 70, dx = -split * 40, dy = split * k * 60;
      return <g transform={`translate(${dx} ${dy}) rotate(${a} 0 ${k * 10})`}>
        <path d={limb(k)} fill="none" stroke="#121416" strokeWidth={13} strokeLinecap="round" />
        <path d={limb(k)} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${tipx + 2},${k * (tipy - 6)} l-6,${k * 10}`} stroke="#121416" strokeWidth={4} />
      </g>;
    };
    return (
      <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
        {split > 0 ? <g>{half(-1)}{half(1)}
          {/* splinters at the break */}
          {Array.from({ length: 7 }).map((_, i) => { const a = (i / 7) * 6.28 + 0.4, rr = 20 + split * 120 * (0.6 + (i % 3) * 0.2); return <path key={i} d={`M${cs(a) * rr},${sn(a) * rr} l${cs(a) * 14},${sn(a) * 6}`} stroke={WOOD18L} strokeWidth={4} strokeLinecap="round" opacity={1 - split * 0.6} />; })}
        </g> : <g>
          {/* string */}
          <path d={`M${tipx},${-tipy} L${nock},0 L${tipx},${tipy}`} fill="none" stroke="#4a3a2a" strokeWidth={2.6} />
          {[-1, 1].map((k) => <g key={k}><path d={limb(k)} fill="none" stroke="#121416" strokeWidth={13} strokeLinecap="round" /><path d={limb(k)} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" /><path d={`M8,${k * 30} Q${20 + 6 * d},${k * 110} ${tipx * 0.5},${k * tipy * 0.82}`} fill="none" stroke="#fff" strokeWidth={2} opacity={0.3} /></g>)}
          {/* leather grip */}
          <rect x={-2} y={-24} width={14} height={48} rx={5} fill={LEATHER18} {...ink(3)} />
          {arrow && <Arrow18 x={nock} y={0} s={1} len={245} fire={fire} f={f} />}
        </g>}
      </g>
    );
  };

/* ---------------- arrow ---------------- */
const Flame18: React.FC<{ x: number; y: number; k?: number; f: number; dir?: number }> = ({ x, y, k = 1, f, dir = 0 }) => {
  const w = sn(f * 0.9) * 4, w2 = cs(f * 1.3) * 3;
  return <g transform={`translate(${x} ${y}) rotate(${dir}) scale(${k})`}>
    <path d={`M8,0 Q-10,${-16 + w} -46,${-4 + w2} Q-28,0 -50,${6 - w} Q-12,${16 + w2} 8,0 Z`} fill={FIRE18} opacity={0.9} />
    <path d={`M6,0 Q-6,${-8 + w} -26,${-2 + w2} Q-10,${8 - w} 6,0 Z`} fill="#ffe27a" />
    <circle cx={4} cy={0} r={12} fill="#ffcf6a" opacity={0.35} />
  </g>;
};
/** one arrow along +x, tail at (x, y). 0.88 m (245 px) at s = 1. `len` < 245 hides the head end (buried in the ground) */
export const Arrow18: React.FC<{ x: number; y: number; s?: number; r?: number; len?: number; fire?: boolean; blur?: number; dark?: boolean; f?: number }> =
  ({ x, y, s = 1, r = 0, len = 245, fire = false, blur = 0, dark = false, f = 0 }) => {
    const full = 245, show = Math.min(full, len), shaft = dark ? "#4a3a2e" : "#c89a62", fl = dark ? "#3a3d42" : FLETCH18;
    return (
      <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
        {blur > 0 && [1, 2, 3, 4].map((k) => <line key={k} x1={-k * 26 * blur} y1={0} x2={show - k * 26 * blur} y2={0} stroke="#fff" strokeWidth={5} opacity={0.18 / k} strokeLinecap="round" />)}
        <line x1={0} y1={0} x2={Math.min(show, full - 22)} y2={0} stroke="#121416" strokeWidth={7} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.min(show, full - 22)} y2={0} stroke={shaft} strokeWidth={3.6} strokeLinecap="round" />
        {/* fletching */}
        {[-1, 1].map((k) => <path key={k} d={`M6,0 L14,${k * 13} L52,${k * 11} L46,0 Z`} fill={fl} stroke="#121416" strokeWidth={2} strokeLinejoin="round" />)}
        <line x1={4} y1={0} x2={10} y2={0} stroke="#121416" strokeWidth={5} />
        {/* iron head */}
        {show >= full - 2 && <path d={`M${full - 26},-9 L${full + 6},0 L${full - 26},9 L${full - 20},0 Z`} fill={IRON18} stroke="#121416" strokeWidth={2.4} strokeLinejoin="round" />}
        {fire && show >= full - 2 && <Flame18 x={full - 10} y={0} k={1.1} f={f} />}
      </g>
    );
  };
/** an arrow stuck in the ground at (x, y): `a` = lean from vertical in degrees (+ leans right), t = seconds since it hit */
export const Stuck18: React.FC<{ x: number; y: number; s?: number; a?: number; t?: number; bury?: number; fire?: boolean; f?: number; dust?: boolean; dark?: boolean }> =
  ({ x, y, s = 1, a = 0, t = 9, bury = 70, fire = false, f = 0, dust = true, dark = false }) => {
    const wob = t < 0 ? 0 : 9 * Math.exp(-t * 6) * sn(t * 48), lean = a + wob;
    const puff = dust && t >= 0 && t < 0.6 ? t / 0.6 : -1;
    if (t < 0) return null;
    return <g transform={`translate(${x} ${y})`}>
      <ellipse cx={sn((a * Math.PI) / 180) * 18 * s} cy={3 * s} rx={16 * s} ry={5 * s} fill="#000" opacity={0.3} />
      <ellipse cx={0} cy={0} rx={12 * s} ry={4 * s} fill="#5f3f22" opacity={0.55} />
      {/* the arrow points down into the ground: tail up. Arrow18 draws tail at the origin, so start from the tail end */}
      <g transform={`rotate(${lean})`}><Arrow18 x={0} y={-(245 - bury) * s} s={s} r={90} len={245 - bury} f={f} dark={dark} />
        {fire && <Flame18 x={0} y={-8 * s} k={0.9 * s} f={f} dir={90} />}</g>
      {puff >= 0 && [0, 1, 2, 3, 4].map((k) => { const ang = -Math.PI / 2 + (k - 2) * 0.55; return <circle key={k} cx={cs(ang) * 40 * s * puff + (k - 2) * 6 * s} cy={sn(ang) * 22 * s * puff} r={(10 + 16 * puff) * s} fill="#d8b888" opacity={0.55 * (1 - puff)} />; })}
    </g>;
  };

/* ---------------- a volley ---------------- */
export type VolleyArrow = { p: Pt; r: number; on: boolean; landed: boolean; land: Pt; lean: number; tLand: number };
/** n arrows fired together from a band [x0..x1] at height y0, landing scattered inside an ellipse around `to` (rx, ry).
 *  u = flight progress 0..1 per arrow (each has a little stagger). `peak` = how high the arc rises above the launch line. */
export const volley18 = (u: number, n: number, seed: number, from: [number, number, number], to: [number, number, number, number], peak = 900, hole = 0): VolleyArrow[] => {
  const r = rng(seed), out: VolleyArrow[] = [];
  for (let i = 0; i < n; i++) {
    const sx = from[0] + r() * (from[1] - from[0]), sy = from[2], ang = r() * 6.28, rad = hole + Math.sqrt(r()) * (1 - hole);
    const ex = to[0] + cs(ang) * to[2] * rad, ey = to[1] + sn(ang) * to[3] * rad, st = r() * 0.12, k = cl((u - st) / (1 - 0.12));
    const pk = peak * (0.85 + r() * 0.3);
    const px = sx + (ex - sx) * k, py = sy + (ey - sy) * k - 4 * pk * k * (1 - k);
    const vx = ex - sx, vy = ey - sy - 4 * pk * (1 - 2 * k);
    out.push({ p: [px, py], r: (Math.atan2(vy, vx) * 180) / Math.PI, on: u > st, landed: k >= 1, land: [ex, ey], lean: (Math.atan2(vx, -(ey - sy - 4 * pk * -1)) * 180) / Math.PI * 0.5, tLand: st + (1 - 0.12) });
  }
  return out;
};
/** draw a volley in the air (arrows still flying) at progress u; landed ones are left to the scene (Stuck18) */
export const Volley18: React.FC<{ u: number; n: number; seed: number; from: [number, number, number]; to: [number, number, number, number]; peak?: number; s?: number; fire?: boolean; f?: number; blur?: number; dark?: boolean; hole?: number }> =
  ({ u, n, seed, from, to, peak = 900, s = 0.5, fire, f = 0, blur = 1, dark = true, hole = 0 }) => (
    <g>{volley18(u, n, seed, from, to, peak, hole).map((a, i) => a.on && !a.landed && <Arrow18 key={i} x={a.p[0] - cs((a.r * Math.PI) / 180) * 245 * s} y={a.p[1] - sn((a.r * Math.PI) / 180) * 245 * s} s={s} r={a.r} blur={blur} fire={fire} f={f + i} dark={dark} />)}</g>
  );

/* ---------------- gear ---------------- */
/** leather quiver with arrow tails sticking out; worn on the back, (x, y) = its bottom, r tilts it */
export const Quiver18: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 6 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => { const dx = -22 + (i * 44) / (n - 1), a = (i - n / 2) * 3; return <g key={i} transform={`translate(${dx} -170) rotate(${a})`}><line x1={0} y1={0} x2={0} y2={-46} stroke="#c89a62" strokeWidth={4} /><path d="M0,-34 L-10,-50 L-8,-74 L0,-62 Z" fill={FLETCH18} stroke="#121416" strokeWidth={2} /><path d="M0,-34 L10,-50 L8,-74 L0,-62 Z" fill="#e2d6bc" stroke="#121416" strokeWidth={2} /></g>; })}
    <path d="M-34,-176 L34,-176 L28,0 Q0,10 -28,0 Z" fill={LEATHER18} {...ink(4)} />
    <rect x={-36} y={-182} width={72} height={16} rx={5} fill="#7a4e28" {...ink(3)} />
    <path d="M-30,-120 L30,-120 M-29,-60 L29,-60" stroke="#7a4e28" strokeWidth={6} />
    <path d="M-20,-160 Q-24,-80 -18,-10" fill="none" stroke="#fff" strokeWidth={4} opacity={0.18} />
  </g>
);
/** straight sword, hilt at (x, y), blade along -y when r = 0 (point up). 0.9 m at s = 1. `dark` = the general's */
export const Sword18: React.FC<{ x: number; y: number; s?: number; r?: number; dark?: boolean; stuck?: number; glint?: number }> = ({ x, y, s = 1, r = 0, dark, stuck = 0, glint = 0 }) => {
  const bl = 210 - stuck;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M-9,-14 L-9,${-14 - bl + 20} L0,${-14 - bl} L9,${-14 - bl + 20} L9,-14 Z`} fill={dark ? "#5a626c" : "#c8d0d6"} {...ink(3.5)} />
    <line x1={0} y1={-20} x2={0} y2={-14 - bl + 24} stroke={dark ? "#3a4048" : "#9aa6ae"} strokeWidth={3} />
    {glint > 0 && <g transform={`translate(0 ${-14 - bl * 0.6})`} opacity={glint}><path d="M0,-26 L5,-5 L26,0 L5,5 L0,26 L-5,5 L-26,0 L-5,-5 Z" fill="#fff" /></g>}
    <rect x={-34} y={-18} width={68} height={12} rx={5} fill={dark ? "#2e3238" : "#a07a3a"} {...ink(3)} />
    <rect x={-6} y={-6} width={12} height={50} rx={4} fill={dark ? "#2a2420" : "#6b4a30"} {...ink(3)} />
    <circle cx={0} cy={50} r={9} fill={dark ? "#2e3238" : "#a07a3a"} {...ink(3)} />
  </g>;
};
/** leather chest armour. worn = drawn front-on at chest centre (x, y); dropped = lying flat on the ground */
export const Armour18: React.FC<{ x: number; y: number; s?: number; r?: number; dropped?: boolean }> = ({ x, y, s = 1, r = 0, dropped }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${dropped ? s * 0.42 : s})`}>
    {dropped && <ellipse cx={0} cy={110} rx={120} ry={30} fill="#000" opacity={0.3} />}
    <path d="M-74,-90 Q-40,-110 0,-104 Q40,-110 74,-90 L80,60 Q0,96 -80,60 Z" fill={LEATHER18} {...ink(4)} />
    <path d="M-60,-70 Q0,-84 60,-70 M-66,-10 Q0,-22 66,-10 M-70,44 Q0,30 70,44" fill="none" stroke="#7a4e28" strokeWidth={5} />
    {[-50, 50].map((dx) => <g key={dx}><rect x={dx - 10} y={-118} width={20} height={34} rx={4} fill="#7a4e28" {...ink(2.5)} /><circle cx={dx} cy={-92} r={5} fill="#c8b070" /></g>)}
    {[-58, -26, 6, 38].map((yy) => <circle key={yy} cx={-70} cy={yy} r={4} fill="#c8b070" />)}
    <path d="M-50,-80 Q-58,0 -54,50" fill="none" stroke="#fff" strokeWidth={6} opacity={0.15} />
  </g>
);
/** the boy's big round wooden shield, seen from the front at (x, y). r ~ 0.45 m: too big for a 13-year-old */
export const Shield18: React.FC<{ x: number; y: number; s?: number; r?: number; sq?: number }> = ({ x, y, s = 1, r = 0, sq = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sq} ${s})`}>
    <circle r={128} fill={WOOD18L} {...ink(5)} />
    {[-80, -40, 0, 40, 80].map((dx) => <line key={dx} x1={dx} y1={-Math.sqrt(124 * 124 - dx * dx)} x2={dx} y2={Math.sqrt(124 * 124 - dx * dx)} stroke="#8a5a34" strokeWidth={3} />)}
    <circle r={120} fill="none" stroke={IRON18} strokeWidth={12} />
    <circle r={120} fill="none" stroke="#121416" strokeWidth={2} />
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={cs((i / 12) * 6.28) * 120} cy={sn((i / 12) * 6.28) * 120} r={4} fill="#5a626c" />)}
    <circle r={34} fill={IRON18} {...ink(4)} /><circle cx={-9} cy={-10} r={10} fill="#fff" opacity={0.5} />
    {/* a scuff and an old dent */}
    <path d="M40,-70 l30,18 M-70,50 l22,-6" stroke="#6b4a30" strokeWidth={4} strokeLinecap="round" />
  </g>
);
/** THE green scarf: knot at (x, y) (the throat), two tails flowing to -x (wind from +x), f animates the flutter */
export const Scarf18: React.FC<{ x: number; y: number; s?: number; f?: number; wind?: number; flip?: boolean }> = ({ x, y, s = 1, f = 0, wind = 1, flip }) => {
  const w1 = sn(f / 5) * 10 * wind, w2 = sn(f / 4 + 1.3) * 12 * wind, L = 60 + 40 * wind;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {/* the band around the neck */}
    <path d="M-30,-8 Q0,10 30,-8 L30,8 Q0,26 -30,8 Z" fill={SCARF18} {...ink(3)} />
    {/* two tails */}
    <path d={`M-6,8 Q${-L * 0.5},${20 + w1} ${-L},${30 + w1 * 1.6} L${-L + 8},${46 + w1 * 1.6} Q${-L * 0.45},${36 + w1} 4,18 Z`} fill={SCARF18} {...ink(3)} />
    <path d={`M-2,12 Q${-L * 0.4},${40 + w2} ${-L * 0.8},${58 + w2 * 1.5} L${-L * 0.8 + 10},${72 + w2 * 1.5} Q${-L * 0.3},${52 + w2} 8,20 Z`} fill={SCARF18D} {...ink(3)} />
    <circle cx={2} cy={12} r={10} fill={SCARF18} {...ink(3)} />
    <path d="M-24,0 Q0,14 24,0" fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />
  </g>;
};

/* ================= board ================= */
const Cell: React.FC<{ x: number; y: number; w: number; h: number; name: string; dark?: boolean; children: React.ReactNode }> = ({ x, y, w, h, name, dark, children }) => (
  <g transform={`translate(${x} ${y})`}><rect x={8} y={8} width={w - 16} height={h - 16} rx={22} fill={dark ? "#e7c690" : "#f3ead8"} stroke="#d6c4a2" strokeWidth={3} />
    {children}<text x={w / 2} y={h - 24} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={25} fill="#4a3a2a">{name}</text></g>
);
export const Day18Props: React.FC<{ f?: number }> = ({ f = 30 }) => {
  const cw = W / 2, ch = H / 5, g = ch - 70;   // cell-local: g = the ground line just above the label
  const cells: [string, React.ReactNode, boolean?][] = [
    ["Longbow: rest / half / full draw", <g>{[0, 0.5, 1].map((d, i) => <Longbow18 key={i} x={140 + i * 150} y={g / 2 + 14} s={0.6} draw={d} arrow={d > 0} f={f} />)}</g>],
    ["Arrow · fire arrow · flying (blur)", <g><Arrow18 x={90} y={90} s={1.4} /><Arrow18 x={90} y={170} s={1.4} fire f={f} /><Arrow18 x={110} y={250} s={1.2} r={-10} blur={1} dark /></g>],
    ["Arrows stuck in the ground (+ dust)", <g><Contact x={cw / 2} y={g + 6} w={440} o={0.2} />{[[-140, -14, 9], [-60, 8, 0.12], [20, -4, 9], [100, 18, 0.05], [170, 6, 9]].map(([dx, a, t], i) => <Stuck18 key={i} x={cw / 2 + dx} y={g} s={0.85} a={a} t={t} f={f} />)}</g>, true],
    ["Fire arrows stuck, still burning", <g>{[[-120, -10], [-20, 12], [90, -6], [170, 20]].map(([dx, a], i) => <Stuck18 key={i} x={cw / 2 + dx} y={g} s={0.85} a={a} t={9} fire f={f + i * 7} />)}</g>, true],
    ["A volley in the sky", <g><Volley18 u={0.42} n={60} seed={7} from={[30, 200, g]} to={[440, g, 80, 14]} peak={260} s={0.3} f={f} /></g>],
    ["Bow split by an arrow", <g><Longbow18 x={cw / 2 - 20} y={g / 2 + 14} s={0.6} split={0.45} /><Arrow18 x={cw / 2 + 30} y={g / 2 - 40} s={0.8} r={-8} blur={1} /></g>],
    ["Quiver · his sword · the general's sword", <g><Quiver18 x={120} y={g} s={1} r={-8} /><Sword18 x={290} y={g - 50} s={1.0} glint={0.8} /><Sword18 x={420} y={g - 50} s={1.1} dark /></g>],
    ["Leather armour: worn / dropped in the dirt", <g><Armour18 x={150} y={g / 2 + 10} s={0.95} /><Armour18 x={370} y={g - 40} s={0.9} r={-8} dropped /><Sword18 x={300} y={g + 4} s={0.6} r={96} /></g>, true],
    ["The boy's big round shield", <g><Shield18 x={cw / 2} y={g / 2 + 10} s={1.0} /></g>],
    ["THE green scarf (the only green)", <g><Scarf18 x={cw / 2 + 60} y={110} s={2.1} f={f} /><Scarf18 x={cw / 2 - 120} y={g - 80} s={1.2} f={f + 17} wind={0.4} /></g>],
  ];
  return (
    <AbsoluteFill style={{ background: "#e9dcc4" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      {cells.map(([name, el, dark], i) => <Cell key={i} x={(i % 2) * cw} y={Math.floor(i / 2) * ch} w={cw} h={ch} name={name} dark={dark}>{el}</Cell>)}
    </svg></AbsoluteFill>
  );
};
