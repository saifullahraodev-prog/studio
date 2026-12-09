// Stickbelievable Short #11 kit: Elisha Otis's safety-hoist demonstration (New York Crystal Palace, 1854), the 1857 Haughwout store,
// and a modern elevator shaft. Same drawing rules as benz-kit: material gradient + one shadow side + one highlight + contact shadow + ink outline.
// References: 1850s engravings of the demonstration (open wooden tower, platform loaded with crates and barrels, a bowed wagon spring over the
// platform, toothed iron racks on the guide posts); the Crystal Palace (iron ribbed dome, glass, two-tier galleries); the Haughwout Building
// (cast-iron facade, arched windows between small columns, five floors, Broadway at Broome Street).
import React from "react";
import { INK, shadeOf } from "./char";
import { Mat, mixC, Tx, ContactShadow, IRON, IRON_L, BRASS, WOOD, WOOD_D, PAPERC, RED } from "./benz-kit";
import { rnd } from "./morgan";

export { Tx, Mat, mixC, ContactShadow, IRON, IRON_L, BRASS, WOOD, WOOD_D, PAPERC, RED };
export const POST = "#7A5A3E", POST_L = "#9A7652", ROPE = "#C9A86A", GLASSC = "#DCE9EC", RIB = "#5E6E78", CREAM = "#E6DCC2", STEEL = "#A9B3BA";

// ---------- rope (a slightly fibrous line). Optional slack sag ----------
export const Rope: React.FC<{ pts: [number, number][]; w?: number; sag?: number }> = ({ pts, w = 12, sag = 0 }) => {
  const d = pts.map((p, i) => {
    if (i === 0) return `M${p[0]} ${p[1]}`;
    const q = pts[i - 1], mx = (p[0] + q[0]) / 2 + sag * 0.3, my = (p[1] + q[1]) / 2 + sag;
    return `Q ${mx} ${my} ${p[0]} ${p[1]}`;
  }).join(" ");
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={w + 6} /><path d={d} stroke={ROPE} strokeWidth={w} />
    <path d={d} stroke="#8E6E3A" strokeWidth={w * 0.3} strokeDasharray={`${w * 0.6} ${w * 0.9}`} /></g>;
};

// ---------- crates and barrels (the platform's load) ----------
export const Crate: React.FC<{ x: number; y: number; w: number; h: number; id: string; c?: string }> = ({ x, y, w, h, id, c = "#B48A5A" }) => (
  <g><Mat id={`${id}-m`} c={c} />
    <rect x={x} y={y - h} width={w} height={h} fill={`url(#${id}-m)`} stroke={INK} strokeWidth={5} />
    <path d={`M${x + 8} ${y - h + 8} L ${x + w - 8} ${y - 8} M${x + w - 8} ${y - h + 8} L ${x + 8} ${y - 8}`} stroke={shadeOf(c, 0.72)} strokeWidth={8} />
    <rect x={x} y={y - h} width={w} height={h} fill="none" stroke={shadeOf(c, 0.6)} strokeWidth={10} />
    <rect x={x} y={y - h} width={w} height={h} fill="none" stroke={INK} strokeWidth={5} /></g>
);
export const Barrel: React.FC<{ x: number; y: number; r: number; h: number; id: string }> = ({ x, y, r, h, id }) => (
  <g><Mat id={`${id}-m`} c="#9A6A3E" />
    <path d={`M${x - r * 0.86} ${y} Q ${x - r * 1.05} ${y - h / 2} ${x - r * 0.86} ${y - h} H ${x + r * 0.86} Q ${x + r * 1.05} ${y - h / 2} ${x + r * 0.86} ${y} Z`} fill={`url(#${id}-m)`} stroke={INK} strokeWidth={5} />
    {[0.12, 0.88, 0.38, 0.62].map((k, i) => <path key={i} d={`M${x - r * (i < 2 ? 0.88 : 1.0)} ${y - h * k} H ${x + r * (i < 2 ? 0.88 : 1.0)}`} stroke={IRON} strokeWidth={9} />)}
    {[-0.4, 0, 0.4].map((k, i) => <path key={`s${i}`} d={`M${x + r * k} ${y} V ${y - h}`} stroke="#7A5232" strokeWidth={3} opacity={0.7} />)}</g>
);

// ---------- THE TOWER: Otis's open demonstration hoist. Origin = ground centre. py = platform floor height above the ground.
// taut 1 = rope holds the platform (spring bowed, catches in); taut 0 = rope cut (spring flat, catches out in the teeth).
export const TOWER_W = 420;
export const platTop = (y: number, py: number) => y - py;   // world y of the platform floor
export const Tower: React.FC<{ x: number; y: number; h?: number; py: number; taut: number; id: string; cut?: number; load?: boolean }> =
  ({ x, y, h = 1500, py, taut, id, cut = 0, load = true }) => {
  const W = TOWER_W, xl = x - W / 2, xr = x + W / 2, fy = y - py, top = y - h, sy = fy - 470;   // sy = spring bar height (above the rider's hat)
  const bow = 34 * taut, out = (1 - taut) * 22;
  const teeth = (px: number, dir: number) => { const n = Math.floor((h - 60) / 34); let d = "";
    for (let i = 0; i < n; i++) { const yy = y - 40 - i * 34; d += `M${px} ${yy} l ${dir * 16} -24 l ${-dir * 16} -10 `; } return d; };
  return (
    <g>
      <Mat id={`${id}-p`} c={POST} />
      {/* posts with iron racks on the inner faces */}
      {[xl - 40, xr].map((px, i) => <g key={i}><rect x={px} y={top} width={40} height={h} fill={`url(#${id}-p)`} stroke={INK} strokeWidth={5} />
        <path d={`M${px + 8} ${top + 10} V ${y}`} stroke={POST_L} strokeWidth={5} opacity={0.6} /></g>)}
      <path d={teeth(xl, 1)} fill={IRON_L} stroke={INK} strokeWidth={3} />
      <path d={teeth(xr, -1)} fill={IRON_L} stroke={INK} strokeWidth={3} />
      <path d={`M${xl} ${top + 30} V ${y} M${xr} ${top + 30} V ${y}`} stroke={IRON} strokeWidth={6} />
      {/* braces + top beam + sheave */}
      <path d={`M${xl - 40} ${y} L ${xl - 190} ${y} L ${xl - 40} ${y - 420} M${xr + 40} ${y} L ${xr + 190} ${y} L ${xr + 40} ${y - 420}`} fill="none" stroke={INK} strokeWidth={30} strokeLinejoin="round" />
      <path d={`M${xl - 40} ${y} L ${xl - 190} ${y} L ${xl - 40} ${y - 420} M${xr + 40} ${y} L ${xr + 190} ${y} L ${xr + 40} ${y - 420}`} fill="none" stroke={POST} strokeWidth={20} strokeLinejoin="round" />
      <rect x={xl - 70} y={top - 50} width={W + 140} height={56} fill={`url(#${id}-p)`} stroke={INK} strokeWidth={5} />
      <circle cx={x} cy={top + 30} r={44} fill={IRON} stroke={INK} strokeWidth={5} /><circle cx={x} cy={top + 30} r={14} fill={IRON_L} stroke={INK} strokeWidth={4} />
      {/* the rope: spring bar -> sheave -> down outside the right post to the cleat (cut: hangs limp from the sheave) */}
      {cut < 1 ? <Rope pts={[[x, sy - bow], [x, top + 30]]} /> : <Rope pts={[[x, sy - bow], [x + 30, sy - 200], [x - 10, sy - 420]]} sag={20} />}
      {cut < 1 ? <Rope pts={[[x + 44, top + 30], [xr + 70, top + 40], [xr + 70, y - 60]]} /> : <Rope pts={[[x + 44, top + 30], [xr + 80, top + 140], [xr + 70, top + 700 + cut * 200]]} sag={30} />}
      <rect x={xr + 50} y={y - 70} width={44} height={40} rx={6} fill={IRON} stroke={INK} strokeWidth={4} />
      {/* platform: floor, side frame, spring bar */}
      <g>
        <path d={`M${xl + 8} ${fy} V ${sy} M${xr - 8} ${fy} V ${sy}`} stroke={INK} strokeWidth={24} /><path d={`M${xl + 8} ${fy} V ${sy} M${xr - 8} ${fy} V ${sy}`} stroke={WOOD} strokeWidth={14} />
        {load && <><Crate x={xl + 24} y={fy} w={120} h={110} id={`${id}-c1`} /><Crate x={xl + 34} y={fy - 110} w={96} h={80} id={`${id}-c2`} c="#C49A64" />
          <Barrel x={xr - 80} y={fy} r={50} h={120} id={`${id}-b1`} /></>}
        <rect x={xl + 4} y={fy} width={W - 8} height={30} fill={WOOD} stroke={INK} strokeWidth={5} />
        <path d={`M${xl + 4} ${fy + 8} H ${xr - 4}`} stroke="#fff" strokeWidth={4} opacity={0.25} />
        {/* wagon spring (a 3-leaf carriage spring) + catches at its ends; a top rail closes the frame */}
        <path d={`M${xl + 8} ${sy + 40} H ${xr - 8}`} stroke={INK} strokeWidth={22} /><path d={`M${xl + 8} ${sy + 40} H ${xr - 8}`} stroke={WOOD} strokeWidth={12} />
        {[0, 1, 2].map((k) => { const L = 1 - k * 0.22, d = `M${x - (W / 2 - 30 + out) * L} ${sy + k * 12} Q ${x} ${sy - bow * 2 + k * 12} ${x + (W / 2 - 30 + out) * L} ${sy + k * 12}`;
          return <g key={k}><path d={d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={d} fill="none" stroke={k ? IRON : IRON_L} strokeWidth={8} strokeLinecap="round" /></g>; })}
        <rect x={x - 22} y={sy - bow - 18} width={44} height={50} rx={6} fill={IRON} stroke={INK} strokeWidth={4} />
        {[[xl + 10 - out, -1], [xr - 10 + out, 1]].map(([px, d], i) => <path key={i} d={`M${px} ${sy - 12} l ${d * 22} 10 l ${-d * 22} 14 Z`} fill={IRON} stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}
      </g>
      <ContactShadow x={x} y={y + 6} rx={360} id={`${id}-cs`} />
    </g>
  );
};

// ---------- the catch in close-up (ECU of one post): k 0 = catch held in, 1 = catch thrown into the teeth; drop = platform drop px ----------
export const CatchECU: React.FC<{ k: number; drop: number; id: string }> = ({ k, drop, id }) => (
  <g>
    <Mat id={`${id}-p`} c={POST} />
    <rect x={-300} y={-300} width={1700} height={2600} fill="#3E4650" />
    <rect x={560} y={-300} width={420} height={2600} fill={`url(#${id}-p)`} stroke={INK} strokeWidth={8} />
    <rect x={520} y={-300} width={60} height={2600} fill={IRON} stroke={INK} strokeWidth={6} />
    <path d={Array.from({ length: 30 }).map((_, i) => `M520 ${-260 + i * 90} l -60 -70 l 60 -20`).join(" ")} fill={IRON_L} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <g transform={`translate(0 ${drop})`}>
      <rect x={-300} y={1040} width={720} height={70} fill={WOOD} stroke={INK} strokeWidth={7} />
      <path d={`M-300 960 Q 100 ${960 - 120 * (1 - k)} 300 ${960 + 10 * k}`} fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" />
      <path d={`M-300 960 Q 100 ${960 - 120 * (1 - k)} 300 ${960 + 10 * k}`} fill="none" stroke={IRON_L} strokeWidth={30} strokeLinecap="round" />
      <g transform={`translate(${300 + 150 * k} ${960})`}><path d="M-60 -34 L 120 0 L -60 34 Z" fill={IRON} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-50 -20 L 90 0" stroke="#fff" strokeWidth={5} opacity={0.35} /></g>
    </g>
  </g>
);

// ---------- AXE ----------
export const Axe: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 L 0 -300" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M0 0 L 0 -300" stroke="#B88A52" strokeWidth={16} strokeLinecap="round" />
    <path d="M-14 -300 L -14 -250 L -110 -226 Q -130 -275 -110 -330 L -14 -306 Z" fill={IRON} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-108 -232 Q -124 -276 -108 -322" fill="none" stroke="#E8EEF2" strokeWidth={7} />
    <rect x={-14} y={-318} width={30} height={52} rx={4} fill={IRON} stroke={INK} strokeWidth={5} />
  </g>
);

// ---------- NEW YORK CRYSTAL PALACE, interior (1853): iron ribbed dome over the crossing, glass, two-tier arched galleries, flags ----------
const Flag: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${i * 20} q 60 ${8 * Math.sin(t * 0.1 + i)} 120 0 q 60 ${-8 * Math.sin(t * 0.1 + i)} 120 0 v 20 q -60 ${8 * Math.sin(t * 0.1 + i)} -120 0 q -60 ${-8 * Math.sin(t * 0.1 + i)} -120 0 Z`} fill={i % 2 ? "#F2EEE4" : "#B8323A"} />)}
    <rect x={0} y={0} width={100} height={80} fill="#2E3E6E" />
    <rect x={0} y={0} width={240} height={140} fill="none" stroke={INK} strokeWidth={4} />
  </g>
);
export const CrystalPalace: React.FC<{ id: string; t: number; y?: number }> = ({ id, t, y = 1500 }) => {
  const cx = 540, dy = 360, R = 640;
  return (
    <g>
      <defs><radialGradient id={`${id}-dome`} cx="0.5" cy="0.9" r="0.9"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={GLASSC} /></radialGradient></defs>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#C9D3D2" />
      {/* the dome */}
      <path d={`M${cx - R} ${dy + 300} A ${R} ${R * 0.95} 0 0 1 ${cx + R} ${dy + 300} Z`} fill={`url(#${id}-dome)`} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 17 }).map((_, i) => { const a = Math.PI * (i / 16); return <path key={i} d={`M${cx} ${dy + 300 - R * 0.95} L ${cx - Math.cos(a) * R} ${dy + 300 - Math.sin(a) * 0}`} stroke={RIB} strokeWidth={i % 2 ? 6 : 12} />; })}
      {[0.3, 0.55, 0.78].map((k, i) => <path key={i} d={`M${cx - R * k} ${dy + 300} A ${R * k} ${R * 0.95 * k} 0 0 1 ${cx + R * k} ${dy + 300}`} fill="none" stroke={RIB} strokeWidth={8} />)}
      <rect x={-300} y={dy + 296} width={1700} height={40} fill={RIB} stroke={INK} strokeWidth={5} />
      {/* two tiers of arched galleries */}
      {[0, 1].map((tier) => { const ty = dy + 336 + tier * 360, hh = 360;
        return <g key={tier}>
          <rect x={-300} y={ty} width={1700} height={hh} fill={tier ? "#B9C4C4" : "#C3CDCD"} />
          {Array.from({ length: 9 }).map((_, i) => { const ax = -260 + i * 190;
            return <g key={i}><path d={`M${ax} ${ty + hh} V ${ty + 120} A 80 80 0 0 1 ${ax + 160} ${ty + 120} V ${ty + hh} Z`} fill={tier ? "#E8EEEE" : "#F1F4F2"} stroke={INK} strokeWidth={4} />
              <rect x={ax - 22} y={ty} width={22} height={hh} fill={RIB} stroke={INK} strokeWidth={3} /></g>; })}
          <rect x={-300} y={ty + hh - 40} width={1700} height={40} fill={RIB} stroke={INK} strokeWidth={4} />
          <path d={Array.from({ length: 80 }).map((_, i) => `M${-300 + i * 22} ${ty + hh - 40} v -50`).join(" ")} stroke={RIB} strokeWidth={4} />
          <path d={`M-300 ${ty + hh - 90} H 1400`} stroke={RIB} strokeWidth={6} />
        </g>; })}
      <Flag x={60} y={dy + 380} s={0.9} t={t} /><Flag x={800} y={dy + 380} s={0.9} t={t + 3} />
      <Flag x={260} y={dy + 740} s={0.7} t={t + 5} /><Flag x={640} y={dy + 740} s={0.7} t={t + 7} />
      <rect x={-300} y={y} width={1700} height={900} fill="#9C8466" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-300 ${y + 20 + i * i * 7} H 1400`} stroke="#8A7458" strokeWidth={4} />)}
      <path d={`M-300 ${y} H 1400`} stroke={INK} strokeWidth={5} />
    </g>
  );
};

// ---------- crowd: back rows as simple head-and-shoulder shapes (hats: top hats and bonnets). Facing the camera or away ----------
const CROWD_C = ["#3A3A46", "#5A4A3A", "#2E3B55", "#6A3A3A", "#4A5A3E", "#5A4A6A", "#3E4A4A"];
export const Crowd: React.FC<{ y: number; n: number; s: number; seed?: number; t: number; x0?: number; x1?: number; faces?: boolean; cheer?: number }> =
  ({ y, n, s, seed = 1, t, x0 = -260, x1 = 1340, faces, cheer = 0 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = x0 + ((i + rnd(i + seed) * 0.6) / n) * (x1 - x0), yy = y + rnd(i * 3 + seed) * 30 * s, c = CROWD_C[Math.floor(rnd(i + seed * 7) * CROWD_C.length)];
      const lady = rnd(i * 11 + seed) > 0.55, bob = Math.sin(t * 0.15 + i) * 3 * s - cheer * Math.abs(Math.sin(t * 0.5 + i)) * 20 * s;
      return <g key={i} transform={`translate(${x} ${yy + bob}) scale(${s})`}>
        <path d="M-70 120 Q -70 20 0 20 Q 70 20 70 120 Z" fill={c} stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={-20} r={44} fill="#F4EEE0" stroke={INK} strokeWidth={5} />
        {faces && <><circle cx={-14} cy={-22} r={5} fill={INK} /><circle cx={14} cy={-22} r={5} fill={INK} /><ellipse cx={0} cy={0} rx={cheer > 0.5 ? 10 : 6} ry={cheer > 0.5 ? 10 : 3} fill={INK} /></>}
        {lady ? <path d="M-52 -14 Q -56 -78 0 -78 Q 56 -78 52 -14 Q 30 -50 0 -50 Q -30 -50 -52 -14 Z" fill={mixC(c, "#FFFFFF", 0.35)} stroke={INK} strokeWidth={5} />
          : <><rect x={-34} y={-130} width={68} height={80} rx={6} fill="#1E1E24" stroke={INK} strokeWidth={5} /><rect x={-50} y={-56} width={100} height={12} rx={6} fill="#1E1E24" stroke={INK} strokeWidth={4} /></>}
        {cheer > 0.5 && i % 3 === 0 && <path d={`M40 60 L 80 ${-40 - 20 * Math.sin(t * 0.6 + i)}`} stroke={c} strokeWidth={22} strokeLinecap="round" />}
      </g>;
    })}
  </g>
);

// ---------- 1850s warehouse hoist (the danger flashback) ----------
export const OldHoist: React.FC<{ id: string; fall: number; t: number }> = ({ id, fall }) => {
  const py = 980 + 900 * fall * fall;
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#8A5A44" />
      {Array.from({ length: 70 }).map((_, i) => <path key={i} d={Array.from({ length: 16 }).map((_, k) => `M${-300 + k * 120 + (i % 2) * 60} ${-300 + i * 40} h 116`).join(" ")} stroke="#6E4434" strokeWidth={3} />)}
      {Array.from({ length: 70 }).map((_, i) => <path key={`h${i}`} d={`M-300 ${-300 + i * 40} H 1400`} stroke="#6E4434" strokeWidth={4} />)}
      <rect x={240} y={-300} width={600} height={2100} fill="#2E2420" stroke={INK} strokeWidth={8} />
      <rect x={180} y={360} width={720} height={40} fill={WOOD_D} stroke={INK} strokeWidth={5} />
      {fall < 0.02 && <Rope pts={[[540, 380], [540, py - 160]]} />}
      {fall >= 0.02 && <><Rope pts={[[540, 380], [520, 560]]} /><Rope pts={[[540, py - 160], [560, py - 330 - 100 * fall]]} /></>}
      <g><path d={`M300 ${py} V ${py - 160} H 780 V ${py}`} fill="none" stroke={INK} strokeWidth={16} /><path d={`M300 ${py} V ${py - 160} H 780 V ${py}`} fill="none" stroke={WOOD} strokeWidth={8} />
        <Crate x={320} y={py} w={180} h={150} id={`${id}-c1`} /><Crate x={520} y={py} w={140} h={120} id={`${id}-c2`} c="#C49A64" /><Barrel x={720} y={py} r={44} h={110} id={`${id}-b`} />
        <rect x={290} y={py} width={500} height={28} fill={WOOD} stroke={INK} strokeWidth={5} /></g>
      <rect x={-300} y={1860} width={1700} height={500} fill="#4A3A30" />
    </g>
  );
};

// ---------- order book ----------
export const OrderBook: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = -4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-430} y={-300} width={860} height={600} rx={14} fill="#5A3A2A" stroke={INK} strokeWidth={6} />
    <rect x={-410} y={-284} width={404} height={568} fill={PAPERC} stroke={INK} strokeWidth={4} /><rect x={6} y={-284} width={404} height={568} fill={PAPERC} stroke={INK} strokeWidth={4} />
    <Tx x={-208} y={-220} size={44} w={900}>ORDERS</Tx><Tx x={208} y={-220} size={44} w={900}>1853-54</Tx>
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-390 ${-170 + i * 50} H -26 M26 ${-170 + i * 50} H 390`} stroke="#9BB0C9" strokeWidth={3} />)}
    <Tx x={-380} y={-130} size={30} w={700} a="start" c="#2A3A6A">Sept. 20 - 1 freight hoist</Tx>
    <Tx x={-380} y={-80} size={30} w={700} a="start" c="#2A3A6A">Dec. - 1 freight hoist</Tx>
  </g>
);

// ---------- HAUGHWOUT BUILDING (1857): five floors of cast-iron arcades, cream paint, shop windows, sign ----------
export const Haughwout: React.FC<{ x: number; y: number; w?: number; id: string; lit?: number }> = ({ x, y, w = 1200, id, lit = 0 }) => {
  const FH = 240, floors = 5, bays = 6, bw = w / bays;
  return (
    <g>
      <Mat id={`${id}-f`} c={CREAM} />
      <rect x={x} y={y - FH * floors - 80} width={w} height={FH * floors + 80} fill={`url(#${id}-f)`} stroke={INK} strokeWidth={6} />
      {Array.from({ length: floors }).map((_, f) => { const fy = y - FH * (f + 1);
        return <g key={f}>
          {f > 0 && Array.from({ length: bays }).map((_, b) => { const bx = x + b * bw;
            return <g key={b}>
              <path d={`M${bx + bw * 0.22} ${fy + FH - 30} V ${fy + 90} A ${bw * 0.28} ${bw * 0.28} 0 0 1 ${bx + bw * 0.78} ${fy + 90} V ${fy + FH - 30} Z`} fill={lit ? mixC("#3A4A5A", "#FFD27A", lit) : "#3A4A5A"} stroke={INK} strokeWidth={5} />
              <path d={`M${bx + bw / 2} ${fy + 60} V ${fy + FH - 30} M${bx + bw * 0.22} ${fy + 130} H ${bx + bw * 0.78}`} stroke={CREAM} strokeWidth={7} />
              {[0.14, 0.86].map((k, i) => <g key={i}><rect x={bx + bw * k - 9} y={fy + 70} width={18} height={FH - 100} fill={mixC(CREAM, "#FFFFFF", 0.3)} stroke={INK} strokeWidth={3} />
                <rect x={bx + bw * k - 14} y={fy + 62} width={28} height={12} fill={CREAM} stroke={INK} strokeWidth={3} /></g>)}
              <path d={`M${bx + bw * 0.18} ${fy + FH - 30} H ${bx + bw * 0.82}`} stroke={INK} strokeWidth={8} />
              <path d={Array.from({ length: 6 }).map((_, k) => `M${bx + bw * (0.24 + k * 0.105)} ${fy + FH - 30} v -22`).join(" ")} stroke={INK} strokeWidth={4} />
            </g>; })}
          <rect x={x - 14} y={fy - 4} width={w + 28} height={20} fill={mixC(CREAM, "#FFFFFF", 0.25)} stroke={INK} strokeWidth={4} />
          {Array.from({ length: bays + 1 }).map((_, b) => <rect key={b} x={x + b * bw - 16} y={fy} width={32} height={FH} fill={shadeOf(CREAM, 0.93)} stroke={INK} strokeWidth={3} />)}
        </g>; })}
      {/* cornice */}
      <rect x={x - 40} y={y - FH * floors - 110} width={w + 80} height={50} fill={mixC(CREAM, "#FFFFFF", 0.2)} stroke={INK} strokeWidth={6} />
      <path d={Array.from({ length: 30 }).map((_, i) => `M${x - 20 + i * (w + 40) / 29} ${y - FH * floors - 60} v 30`).join(" ")} stroke={INK} strokeWidth={5} />
      {/* ground floor: tall shop windows + sign */}
      {Array.from({ length: bays }).map((_, b) => <rect key={b} x={x + b * bw + 22} y={y - FH + 40} width={bw - 44} height={FH - 40} fill={mixC("#46606E", "#FFD27A", lit * 0.8)} stroke={INK} strokeWidth={5} />)}
      <rect x={x + 60} y={y - FH - 20} width={w - 120} height={70} fill="#2A2A2A" stroke={INK} strokeWidth={5} />
      <Tx x={x + w / 2} y={y - FH + 32} size={46} c="#E8C877" ls={6}>E. V. HAUGHWOUT &amp; CO.</Tx>
    </g>
  );
};

// ---------- TODAY: modern elevator shaft cutaway. Several hoist ropes, guide rails, counterweight, governor; clamp = safety brake glowing ----------
export const Shaft: React.FC<{ x: number; y: number; h: number; carY: number; id: string; clamp?: number; children?: React.ReactNode }> = ({ x, y, h, carY, id, clamp = 0, children }) => {
  const W = 620, top = y - h, xl = x - W / 2, xr = x + W / 2;
  return (
    <g>
      <Mat id={`${id}-car`} c={STEEL} />
      <rect x={xl - 120} y={top} width={W + 240} height={h} fill="#7E8890" stroke={INK} strokeWidth={6} />
      <rect x={xl - 80} y={top} width={W + 160} height={h} fill="#5E6870" />
      {Array.from({ length: Math.floor(h / 300) }).map((_, i) => <path key={i} d={`M${xl - 80} ${top + 150 + i * 300} H ${xr + 80}`} stroke="#535C64" strokeWidth={6} />)}
      {/* guide rails */}
      <path d={`M${xl - 20} ${top} V ${y} M${xr + 20} ${top} V ${y}`} stroke={INK} strokeWidth={26} /><path d={`M${xl - 20} ${top} V ${y} M${xr + 20} ${top} V ${y}`} stroke="#C9D0D5" strokeWidth={14} />
      {/* machine + sheave + governor at the top */}
      <rect x={xl - 60} y={top - 40} width={W + 120} height={90} fill="#3A4248" stroke={INK} strokeWidth={5} />
      <circle cx={x} cy={top + 110} r={80} fill="#3A4248" stroke={INK} strokeWidth={6} /><circle cx={x} cy={top + 110} r={24} fill={STEEL} stroke={INK} strokeWidth={4} />
      <circle cx={xr - 10} cy={top + 120} r={40} fill="#C8A23A" stroke={INK} strokeWidth={5} />
      <path d={`M${xr - 10 + 40} ${top + 120} V ${carY - 280}`} stroke="#C8A23A" strokeWidth={5} />
      {/* several hoist ropes */}
      {[-36, -12, 12, 36].map((dx, i) => <path key={i} d={`M${x + dx} ${top + 110} V ${carY - 340}`} stroke={INK} strokeWidth={9} />)}
      {[-36, -12, 12, 36].map((dx, i) => <path key={`c${i}`} d={`M${x + dx} ${top + 110} V ${carY - 340}`} stroke="#B8C0C6" strokeWidth={4} />)}
      {/* the car */}
      <rect x={xl + 10} y={carY - 340} width={W - 20} height={340} fill={`url(#${id}-car)`} stroke={INK} strokeWidth={6} />
      <rect x={xl + 40} y={carY - 310} width={W - 80} height={280} fill="#EEF1EF" stroke={INK} strokeWidth={4} />
      {children}
      <rect x={xl - 4} y={carY - 30} width={46} height={44} fill={clamp > 0 ? mixC("#C8A23A", "#FF5A3A", clamp) : "#C8A23A"} stroke={INK} strokeWidth={5} />
      <rect x={xr - 42} y={carY - 30} width={46} height={44} fill={clamp > 0 ? mixC("#C8A23A", "#FF5A3A", clamp) : "#C8A23A"} stroke={INK} strokeWidth={5} />
      <rect x={xl + 10} y={carY - 4} width={W - 20} height={22} fill={IRON} stroke={INK} strokeWidth={5} />
    </g>
  );
};
export const Skyline: React.FC<{ y: number; lit?: number }> = ({ y, lit = 1 }) => (
  <g>{Array.from({ length: 9 }).map((_, i) => { const x = -300 + i * 200, h = 600 + rnd(i * 7) * 900, w = 160 + rnd(i + 2) * 40;
    return <g key={i}><rect x={x} y={y - h} width={w} height={h} fill={mixC("#1E2A3E", "#2E3E5A", rnd(i))} />
      {Array.from({ length: Math.floor(h / 60) * 3 }).map((_, k) => rnd(i * 50 + k) > 0.45 ? <rect key={k} x={x + 16 + (k % 3) * 48} y={y - h + 30 + Math.floor(k / 3) * 60} width={28} height={30} fill="#FFD27A" opacity={0.7 * lit} /> : null)}</g>; })}</g>
);
