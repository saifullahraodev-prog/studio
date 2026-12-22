// Stickbelievable Short #25 kit: William Kamkwamba (Wimbe, Malawi, 2001-2002), the windmill he built from junk.
// Playbook 4d: curved, closed silhouettes, every drawing checked alone on the windmill-props sheet first.
import React from "react";
import { INK } from "./char";
import { Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mixC = (a: string, b: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
export const RUST = "#A4573A", RUST_D = "#6E3A26", METAL = "#8E969E", METAL_L = "#C4CAD0", METAL_D = "#5A6168", PVC = "#E9EEF0", PVC_D = "#B9C3C8",
  GUM = "#8A6A4A", GUM_D = "#5E4630", MUD = "#B9764E", MUD_D = "#8E5638", THATCH = "#C9A45A", THATCH_D = "#9A7A3A", DUST = "#D9B07A",
  MAIZE = "#C8A050", MAIZE_G = "#6FA040", GLOW = "#FFE27A";

// ---------- light bulb on a wire (origin = top of the bulb's screw) ----------
export const Bulb: React.FC<{ s?: number; glow: number; t?: number }> = ({ s = 1, glow, t = 0 }) => {
  const g = clamp(glow) * (0.92 + 0.08 * sn(t * 1.3));
  return <g transform={`scale(${s})`}>
    {g > 0.02 && <g><circle cx={0} cy={60} r={150} fill={GLOW} opacity={0.18 * g} /><circle cx={0} cy={60} r={90} fill={GLOW} opacity={0.3 * g} /></g>}
    <rect x={-20} y={-6} width={40} height={34} rx={6} fill={METAL} stroke={INK} strokeWidth={6} />
    {[6, 16].map((y) => <path key={y} d={`M-20 ${y} H 20`} stroke={METAL_D} strokeWidth={4} />)}
    <path d="M-20 28 C -60 50 -58 112 0 122 C 58 112 60 50 20 28 Z" fill={mixC("#F4F1E6", "#FFF6C8", g)} stroke={INK} strokeWidth={7} />
    <path d="M-10 32 L -8 72 Q 0 60 8 72 L 10 32" fill="none" stroke={mixC("#9A8A6A", "#FF9A2A", g)} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-34 60 Q -34 40 -20 36" fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
  </g>;
};

// ---------- the broken bicycle wheel with a little dynamo (origin = hub) ----------
// spin = wheel angle in degrees; bent = how buckled the rim looks
export const BikeWheel: React.FC<{ s?: number; spin: number; rusty?: boolean; dynamo?: boolean }> = ({ s = 1, spin, rusty = true, dynamo = true }) => <g transform={`scale(${s})`}>
  <g transform={`rotate(${spin})`}>
    <circle r={250} fill="none" stroke={INK} strokeWidth={46} />
    <circle r={250} fill="none" stroke="#3A3532" strokeWidth={34} />
    {Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2; return <circle key={i} cx={250 * cs(a)} cy={250 * sn(a)} r={4} fill="#5A524C" />; })}
    <circle r={222} fill="none" stroke={INK} strokeWidth={18} />
    <circle r={222} fill="none" stroke={rusty ? RUST : METAL} strokeWidth={10} />
    {rusty && [0.4, 1.9, 3.6, 5.1].map((a, i) => <path key={i} d={`M${222 * cs(a)} ${222 * sn(a)} A 222 222 0 0 1 ${222 * cs(a + 0.35)} ${222 * sn(a + 0.35)}`} fill="none" stroke={RUST_D} strokeWidth={10} />)}
    {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2, b = a + (i % 2 ? 0.25 : -0.25);
      return i === 5 || i === 11 ? null : <path key={i} d={`M${18 * cs(b)} ${18 * sn(b)} L ${214 * cs(a)} ${214 * sn(a)}`} stroke={METAL_D} strokeWidth={4} />; })}
    <path d="M-40 -150 Q -20 -170 10 -160" stroke={METAL_D} strokeWidth={4} fill="none" />
    <circle r={30} fill={METAL} stroke={INK} strokeWidth={8} /><circle r={11} fill={METAL_D} />
    <path d="M-150 -170 A 228 228 0 0 1 -40 -224" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} strokeLinecap="round" />
  </g>
  {dynamo && <g transform="translate(190 -190) rotate(45)">
    <rect x={-26} y={-60} width={52} height={92} rx={22} fill="#D6D2C4" stroke={INK} strokeWidth={7} />
    <rect x={-14} y={32} width={28} height={20} rx={5} fill="#3A3532" stroke={INK} strokeWidth={5} />
    <path d="M-12 -44 V 10" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
  </g>}
</g>;

// ---------- wire from the dynamo to a bulb ----------
export const Wire: React.FC<{ d: string }> = ({ d }) => <g fill="none" strokeLinecap="round">
  <path d={d} stroke={INK} strokeWidth={14} /><path d={d} stroke="#C44A3A" strokeWidth={7} /></g>;

// ---------- Malawi village, dry season (full-frame background; ground line y = floor) ----------
// green = 0 dry, 1 after the windmill; dusk = 0 day, 1 evening (windows glow by lit)
export const Village: React.FC<{ t: number; floor?: number; green?: number; dusk?: number; lit?: number; huts?: boolean; field?: boolean }> =
  ({ t, floor = 1760, green = 0, dusk = 0, lit = 0, huts = true, field = true }) => {
    const sky0 = mixC(mixC("#F2D7A0", "#BFDCEB", green), "#3A3F66", dusk), sky1 = mixC(mixC("#E8B878", "#E6F0E0", green), "#D9805A", dusk);
    const ground = mixC(mixC(DUST, "#A8B868", green * 0.8), "#5A4A50", dusk * 0.6);
    return <g>
      <defs><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky0} /><stop offset="1" stopColor={sky1} /></linearGradient></defs>
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#vsky)" />
      {/* sun (hard white-yellow in the drought, low and orange at dusk) */}
      <circle cx={820 - 120 * dusk} cy={300 + 700 * dusk} r={110} fill={mixC("#FFF4C8", "#FF9A50", dusk)} opacity={0.95} />
      <circle cx={820 - 120 * dusk} cy={300 + 700 * dusk} r={190} fill={mixC("#FFF4C8", "#FF9A50", dusk)} opacity={0.18} />
      {/* far hills */}
      <path d={`M-400 ${floor - 420} Q 0 ${floor - 560} 340 ${floor - 450} Q 700 ${floor - 360} 1000 ${floor - 500} Q 1300 ${floor - 600} 1480 ${floor - 440} V ${floor} H -400 Z`} fill={mixC(mixC("#C89A6A", "#7A9A5A", green), "#4A4058", dusk)} opacity={0.75} />
      <rect x={-400} y={floor - 300} width={1880} height={2320 - floor + 300} fill={ground} />
      {/* cracked earth (fades as the field turns green) */}
      <g stroke={MUD_D} strokeWidth={5} fill="none" opacity={0.5 * (1 - green)} strokeLinecap="round">
        {[[-100, 60], [200, 120], [560, 40], [860, 140], [1100, 70], [60, 260], [420, 300], [760, 240], [1000, 330]].map(([x, y], i) =>
          <path key={i} d={`M${x} ${floor + y} l 40 -14 l 30 22 l 46 -8 M${x + 70} ${floor + y + 8} l 10 34 l -20 26`} />)}
      </g>
      {field && <MaizeRow y={floor - 260} n={14} green={green} t={t} s={0.7} />}
      {huts && <g>
        <Hut x={130} y={floor - 230} s={0.9} lit={lit} />
        <Hut x={980} y={floor - 250} s={0.75} lit={lit} />
      </g>}
    </g>;
  };

// a row of maize plants (dry and drooping at green 0, tall and green at 1)
export const MaizeRow: React.FC<{ y: number; n: number; green: number; t: number; s?: number; x0?: number; dx?: number; grow?: number }> =
  ({ y, n, green, t, s = 1, x0 = -340, dx = 130, grow = 1 }) => <g>
    {Array.from({ length: n }).map((_, i) => { const x = x0 + i * dx + (i % 2) * 30, h = (180 + 40 * ((i * 37) % 3)) * (0.6 + 0.4 * green) * grow,
      droop = 40 * (1 - green), sway = 6 * sn(t * 0.05 + i), c = mixC(MAIZE, MAIZE_G, green), cd = mixC("#9A7A3A", "#4A7A2A", green);
      return h < 4 ? null : <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={`M0 0 Q ${sway} ${-h * 0.5} ${sway * 2} ${-h}`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d={`M0 0 Q ${sway} ${-h * 0.5} ${sway * 2} ${-h}`} stroke={cd} strokeWidth={8} fill="none" strokeLinecap="round" />
        {[0.35, 0.6, 0.82].map((f, j) => { const side = j % 2 ? 1 : -1, yy = -h * f;
          return <path key={j} d={`M${sway * f} ${yy} Q ${side * 60} ${yy - 40 + droop} ${side * 90} ${yy + droop * 1.6}`} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" />; })}
        {green > 0.6 && <ellipse cx={sway * 1.2 + 10} cy={-h * 0.55} rx={10} ry={26} fill="#F2D35A" stroke={INK} strokeWidth={4} opacity={(green - 0.6) * 2.5} />}
      </g>; })}
  </g>;

// a round mud-brick hut with a thatched cone roof (origin = bottom centre)
export const Hut: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-150 0 V -170 Q 0 -190 150 -170 V 0 Q 0 16 -150 0 Z" fill={MUD} stroke={INK} strokeWidth={8} />
  <path d="M60 -170 Q 110 -176 150 -170 V 0 Q 110 8 60 10 Z" fill={MUD_D} opacity={0.45} />
  {[-120, -60, 0, 60, 120].map((bx, i) => <path key={i} d={`M${bx - 20} ${-60 - (i % 2) * 50} h 40`} stroke={MUD_D} strokeWidth={4} opacity={0.5} />)}
  <path d="M-40 0 V -100 Q 0 -124 40 -100 V 0 Z" fill={lit > 0 ? mixC("#3A2A20", "#FFD878", lit) : "#3A2A20"} stroke={INK} strokeWidth={6} />
  {lit > 0 && <ellipse cx={0} cy={-40} rx={120} ry={90} fill={GLOW} opacity={0.18 * lit} />}
  <path d="M-200 -150 Q -100 -280 0 -330 Q 100 -280 200 -150 Q 0 -120 -200 -150 Z" fill={THATCH} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[-140, -90, -40, 10, 60, 110, 160].map((tx, i) => <path key={i} d={`M${tx} -150 Q ${tx * 0.6} -230 ${tx * 0.15} -310`} stroke={THATCH_D} strokeWidth={4} fill="none" opacity={0.6} />)}
</g>;

// ---------- a woven mat with ONE small bowl (origin = mat centre) ----------
export const Mat: React.FC<{ s?: number; bowl?: number }> = ({ s = 1, bowl = 1 }) => <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={0} rx={300} ry={60} fill="#D9B46A" stroke={INK} strokeWidth={7} />
  {[-220, -150, -80, -10, 60, 130, 200].map((x) => <path key={x} d={`M${x} -48 Q ${x + 20} 0 ${x} 50`} stroke="#B08A44" strokeWidth={5} fill="none" />)}
  {bowl > 0 && <g transform={`translate(0 -20) scale(${bowl})`}>
    <path d="M-60 -10 Q -56 40 0 44 Q 56 40 60 -10 Z" fill="#7A5236" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-10} rx={60} ry={16} fill="#F4EEDC" stroke={INK} strokeWidth={6} />
    <ellipse cx={4} cy={-14} rx={30} ry={7} fill="#FFFFFF" opacity={0.8} />
  </g>}
</g>;

// three plates, two cross out (origin = middle plate); k = how many crossed (0..2)
export const Plates: React.FC<{ s?: number; k: number }> = ({ s = 1, k }) => <g transform={`scale(${s})`}>
  {[-1, 0, 1].map((i) => { const x = i * 170, cross = i === -1 ? clamp(k) : i === 1 ? clamp(k - 1) : 0;
    return <g key={i} transform={`translate(${x} 0)`} opacity={1 - 0.45 * cross}>
      <ellipse rx={70} ry={30} fill="#F4F0E6" stroke={INK} strokeWidth={7} /><ellipse rx={42} ry={16} fill="none" stroke="#C9C2B0" strokeWidth={4} />
      {cross > 0 && <g stroke="#D6343A" strokeWidth={14} strokeLinecap="round"><path d={`M-60 -44 L ${-60 + 120 * clamp(cross * 2)} ${-44 + 88 * clamp(cross * 2)}`} />
        {cross > 0.5 && <path d={`M60 -44 L ${60 - 120 * clamp(cross * 2 - 1)} ${-44 + 88 * clamp(cross * 2 - 1)}`} />}</g>}
    </g>; })}
  <Tx x={0} y={110} size={44} w={900} c="#3A3A44">{k >= 2 ? "ONE MEAL A DAY" : ""}</Tx>
</g>;

// ---------- the school: brick front with a gate (full-frame background; ground y = floor) ----------
export const School: React.FC<{ t: number; floor?: number }> = ({ t, floor = 1800 }) => <g>
  <Village t={t} floor={floor} huts={false} field={false} />
  <g transform={`translate(560 ${floor - 260})`}>
    <rect x={-420} y={-560} width={840} height={560} fill="#C7704E" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 10 }).map((_, r) => <path key={r} d={`M-420 ${-560 + r * 56} H 420`} stroke="#A55A3C" strokeWidth={3} />)}
    <path d="M-470 -560 L 0 -700 L 470 -560 Z" fill="#8E9AA4" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-260, 260].map((x) => <g key={x}><rect x={x - 80} y={-440} width={160} height={150} fill="#3A4A56" stroke={INK} strokeWidth={7} /><path d={`M${x} -440 V -290 M${x - 80} -365 H ${x + 80}`} stroke="#8EA0AC" strokeWidth={6} /></g>)}
    <rect x={-90} y={-330} width={180} height={330} fill="#5A3A24" stroke={INK} strokeWidth={7} />
    <rect x={-180} y={-650} width={360} height={70} rx={10} fill="#F4F0E6" stroke={INK} strokeWidth={6} />
    <Tx x={0} y={-600} size={40} w={900} c="#3A3A44">SCHOOL</Tx>
  </g>
  {/* low gate in front */}
  <g stroke={INK} strokeWidth={8}>{[-300, -220, -140, 260, 340, 420].map((x) => <rect key={x} x={x} y={floor - 330} width={22} height={140} fill="#6A5240" />)}
    <path d={`M-320 ${floor - 300} H -110 M240 ${floor - 300} H 460`} /></g>
</g>;

// a fee envelope, empty (origin = centre)
export const Envelope: React.FC<{ s?: number; open?: number }> = ({ s = 1, open = 1 }) => <g transform={`scale(${s})`}>
  <rect x={-90} y={-56} width={180} height={112} rx={8} fill="#E8DDC0" stroke={INK} strokeWidth={6} />
  <path d={`M-90 -56 L 0 ${-56 + 64 * (1 - 0.3 * open)} L 90 -56`} fill="#D9CCA8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <Tx x={0} y={44} size={26} w={900} c="#6A5A40">FEES</Tx>
</g>;

// ---------- the village library: one shelf, a dusty sunbeam (full-frame background; floor y 1800) ----------
export const Library: React.FC<{ t: number }> = ({ t }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#E2C9A0" />
  <rect x={-400} y={1800} width={1880} height={600} fill="#B8875E" />
  <path d="M-400 1800 H 1480" stroke={INK} strokeWidth={8} />
  {/* window + sunbeam */}
  <rect x={680} y={300} width={300} height={360} rx={12} fill="#F8E6B8" stroke={INK} strokeWidth={8} />
  <path d="M830 300 V 660 M680 480 H 980" stroke="#C9A878" strokeWidth={8} />
  <path d="M680 660 L 120 1800 L 760 1800 L 980 660 Z" fill="#FFF3C8" opacity={0.28} />
  {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={500 + 220 * sn(i * 2.1 + t * 0.01)} cy={900 + ((i * 140 + t * 1.2) % 800)} r={4} fill="#FFFFFF" opacity={0.6} />)}
  {/* the shelf */}
  <g transform="translate(60 820)">
    <rect x={0} y={0} width={520} height={760} fill="#7A5236" stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={20} y={30 + r * 240} width={480} height={200} fill="#5A3A24" />
      {Array.from({ length: 7 + (r % 2) }).map((_, i) => { const h = 150 + ((i * 53 + r * 17) % 40), w = 44 + ((i * 31) % 20);
        return <rect key={i} x={30 + i * 62} y={230 + r * 240 - h} width={w} height={h} rx={4} fill={["#6E8A5A", "#B5523B", "#4A6A8E", "#D9B46A", "#8A5A7A"][(i + r) % 5]} stroke={INK} strokeWidth={4} />; })}
      <rect x={0} y={230 + r * 240} width={520} height={20} fill="#8E6440" stroke={INK} strokeWidth={5} /></g>)}
  </g>
</g>;

// ---------- an open book with a windmill diagram (origin = spine centre); open 0 closed .. 1 open ----------
export const Book: React.FC<{ s?: number; open: number; t?: number }> = ({ s = 1, open, t = 0 }) => {
  const o = clamp(open);
  return <g transform={`scale(${s})`}>
    {o < 0.5 ? <g transform={`scale(${1 - o * 1.2} 1)`}>
      <rect x={-10} y={-150} width={210} height={300} rx={10} fill="#4A6A8E" stroke={INK} strokeWidth={7} />
      <rect x={20} y={-110} width={150} height={60} rx={6} fill="#E8DDC0" stroke={INK} strokeWidth={4} />
      <Tx x={95} y={-90} size={22} w={900} c="#3A3A44">USING</Tx><Tx x={95} y={-62} size={22} w={900} c="#3A3A44">ENERGY</Tx></g>
      : <g opacity={clamp((o - 0.5) * 3)}>
        <path d="M0 -150 Q -120 -170 -250 -150 V 150 Q -120 130 0 150 Z" fill="#F7F0DC" stroke={INK} strokeWidth={7} />
        <path d="M0 -150 Q 120 -170 250 -150 V 150 Q 120 130 0 150 Z" fill="#FBF5E4" stroke={INK} strokeWidth={7} />
        <path d="M0 -150 V 150" stroke={INK} strokeWidth={5} />
        {[-100, -60, -20, 20, 60, 100].map((y) => <path key={y} d={`M-220 ${y} H -40`} stroke="#B8AE96" strokeWidth={5} strokeLinecap="round" />)}
        {/* windmill diagram on the right page */}
        <g transform="translate(125 10)" stroke="#3A3A44" strokeWidth={5} fill="none" strokeLinecap="round">
          <path d="M-30 120 L 0 -40 L 30 120 M-20 70 H 20" />
          <g transform={`translate(0 -40) rotate(${t * 2})`}>{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 Q 16 -40 0 -86 Q -14 -40 0 0" fill="#E9EEF0" />)}</g>
          <circle cx={0} cy={-40} r={8} fill="#3A3A44" />
        </g>
      </g>}
  </g>;
};

// ---------- chalk chain: wind -> power -> water -> food (origin = centre); k = 0..4 how many links are on ----------
export const PowerChain: React.FC<{ k: number; t: number; s?: number }> = ({ k, t, s = 1 }) => {
  const icon = (i: number) => clamp(k - i);
  const pos: [number, number][] = [[-280, -330], [280, -330], [-280, 230], [280, 230]];
  return <g transform={`scale(${s})`}>
    {/* arrows between the links */}
    {[[0, 1], [1, 2], [2, 3]].map(([a, b], i) => { const on = clamp(k - b + 0.4); const [x0, y0] = pos[a], [x1, y1] = pos[b];
      return on > 0 && <g key={i} opacity={on}><path d={`M${x0 + (x1 - x0) * 0.32} ${y0 + (y1 - y0) * 0.32} L ${x0 + (x1 - x0) * 0.68} ${y0 + (y1 - y0) * 0.68}`} stroke="#3A3A44" strokeWidth={12} strokeLinecap="round" strokeDasharray="4 22" /></g>; })}
    {/* 1 wind */}
    {icon(0) > 0 && <g transform={`translate(${pos[0][0]} ${pos[0][1]}) scale(${icon(0)})`} fill="none" stroke="#5A8EB0" strokeWidth={16} strokeLinecap="round">
      <path d={`M-120 -30 H 60 Q 110 -30 100 -70 Q 90 -100 60 -90`} /><path d={`M-120 20 H 90 Q 140 20 130 60 Q 120 90 90 80`} /><path d={`M-100 70 H 20`} /></g>}
    {icon(0) > 0 && <g transform={`translate(${pos[0][0]} ${pos[0][1]}) scale(${icon(0)})`}><Tx x={0} y={170} size={46} w={900} c="#3A3A44">WIND</Tx></g>}
    {/* 2 power */}
    {icon(1) > 0 && <g transform={`translate(${pos[1][0]} ${pos[1][1]}) scale(${icon(1)})`}>
      <path d="M20 -120 L -60 20 H 0 L -30 130 L 70 -20 H 10 L 50 -120 Z" fill={GLOW} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <Tx x={0} y={210} size={46} w={900} c="#3A3A44">POWER</Tx></g>}
    {/* 3 water */}
    {icon(2) > 0 && <g transform={`translate(${pos[2][0]} ${pos[2][1]}) scale(${icon(2)})`}>
      <path d="M0 -120 C 30 -60 90 0 90 50 C 90 110 40 140 0 140 C -40 140 -90 110 -90 50 C -90 0 -30 -60 0 -120 Z" fill="#6AB4E0" stroke={INK} strokeWidth={8} />
      <path d="M-40 40 Q -44 90 -6 110" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
      <Tx x={0} y={230} size={46} w={900} c="#3A3A44">WATER</Tx></g>}
    {/* 4 food */}
    {icon(3) > 0 && <g transform={`translate(${pos[3][0]} ${pos[3][1] + 40}) scale(${icon(3)})`}>
      <path d={`M0 100 Q ${4 * sn(t * 0.1)} 0 0 -110`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M0 100 Q ${4 * sn(t * 0.1)} 0 0 -110`} stroke="#4A7A2A" strokeWidth={12} fill="none" strokeLinecap="round" />
      {[[-1, 10], [1, -30], [-1, -70]].map(([sd, y], i) => <path key={i} d={`M0 ${y} Q ${sd * 70} ${y - 50} ${sd * 110} ${y - 10} Q ${sd * 60} ${y + 10} 0 ${y}`} fill={MAIZE_G} stroke={INK} strokeWidth={6} />)}
      <ellipse cx={14} cy={-30} rx={16} ry={42} fill="#F2D35A" stroke={INK} strokeWidth={6} />
      <Tx x={0} y={190} size={46} w={900} c="#3A3A44">FOOD</Tx></g>}
  </g>;
};

// ---------- scrapyard heap behind a wire fence (full-frame background; ground y = floor) ----------
export const Scrapyard: React.FC<{ t: number; floor?: number }> = ({ t, floor = 1800 }) => <g>
  <Village t={t} floor={floor} huts={false} field={false} />
  <g transform={`translate(560 ${floor - 260})`}>
    <path d="M-560 0 Q -420 -420 -120 -470 Q 120 -500 300 -380 Q 480 -260 560 0 Z" fill="#7A6A5E" stroke={INK} strokeWidth={8} />
    {/* junk: car door, tyres, pipes, a bed frame, cans */}
    <g transform="translate(-300 -200) rotate(-14)"><rect x={-110} y={-80} width={220} height={160} rx={20} fill="#5A7A9A" stroke={INK} strokeWidth={7} /><rect x={-80} y={-60} width={110} height={60} rx={10} fill="#2A3440" /></g>
    {[[-80, -300, 70], [140, -240, 80], [330, -120, 66]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#2A2522" stroke={INK} strokeWidth={8} /><circle cx={x} cy={y} r={r * 0.45} fill="#7A6A5E" stroke={INK} strokeWidth={5} /></g>)}
    <path d="M-200 -380 L 160 -430" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M-200 -380 L 160 -430" stroke={METAL} strokeWidth={18} strokeLinecap="round" />
    <path d="M-40 -120 L 280 -320" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M-40 -120 L 280 -320" stroke={RUST} strokeWidth={14} strokeLinecap="round" />
    {[[-420, -60], [-140, -60], [60, -90], [420, -40]].map(([x, y], i) => <rect key={i} x={x} y={y} width={50} height={64} rx={8} fill={["#B5523B", "#9AA3AD", "#D9B46A", "#6E8A5A"][i]} stroke={INK} strokeWidth={6} transform={`rotate(${i * 23 - 30} ${x + 25} ${y + 32})`} />)}
  </g>
  {/* wire fence */}
  <g stroke="#5A524C" strokeWidth={6}>{[-360, -60, 240, 540, 840, 1140].map((x) => <path key={x} d={`M${x} ${floor - 520} V ${floor - 120}`} stroke={INK} strokeWidth={14} />)}
    {[0, 1, 2, 3].map((r) => <path key={r} d={`M-400 ${floor - 480 + r * 100} H 1480`} opacity={0.7} />)}</g>
</g>;

// ---------- the parts (origins = centre) ----------
export const TractorFan: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`scale(${s}) rotate(${rot})`}>
  {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -20 Q 50 -60 46 -150 Q 0 -160 -26 -120 Q -30 -60 0 -20 Z" fill={METAL} stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}
  {[0, 90, 180, 270].map((a) => <path key={`h${a}`} transform={`rotate(${a})`} d="M10 -40 Q 30 -80 30 -130" stroke={METAL_L} strokeWidth={6} fill="none" strokeLinecap="round" />)}
  {[45, 200].map((a) => <circle key={a} transform={`rotate(${a})`} cx={20} cy={-110} r={8} fill={RUST} opacity={0.8} />)}
  <circle r={34} fill={METAL_D} stroke={INK} strokeWidth={7} /><circle r={12} fill="#2A2522" />
</g>;
export const Pipes: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`scale(${s}) rotate(${rot})`}>
  {[-24, 24].map((y, i) => <g key={y} transform={`translate(${i * 20} ${y})`}>
    <rect x={-170} y={-22} width={340} height={44} rx={22} fill={PVC} stroke={INK} strokeWidth={7} />
    <path d="M-150 -8 H 150" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={170} cy={0} rx={12} ry={22} fill={PVC_D} stroke={INK} strokeWidth={5} /></g>)}
</g>;
export const Poles: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`scale(${s}) rotate(${rot})`}>
  {[-30, 0, 30].map((y, i) => <g key={y} transform={`translate(${i * 14 - 14} ${y})`}>
    <path d="M-230 0 L 230 0" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M-230 0 L 230 0" stroke={i === 1 ? GUM : GUM_D} strokeWidth={22} strokeLinecap="round" />
    <path d="M-150 -4 q 20 -8 40 0 M40 4 q 24 -6 50 0" stroke={GUM_D} strokeWidth={4} fill="none" /></g>)}
</g>;

// ---------- the windmill head: PVC blades on a hub + the bicycle wheel behind (origin = hub) ----------
export const MillHead: React.FC<{ s?: number; spin: number; blur?: number }> = ({ s = 1, spin, blur = 0 }) => <g transform={`scale(${s})`}>
  {/* tail vane + shaft */}
  <path d="M0 0 L 200 20" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M0 0 L 200 20" stroke={METAL_D} strokeWidth={12} strokeLinecap="round" />
  <path d="M170 -40 L 270 -10 L 270 70 L 170 50 Z" fill={METAL} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {blur > 0.05 && <circle r={250} fill="#FFFFFF" opacity={0.18 * blur} />}
  <g transform={`rotate(${spin})`}>
    {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}>
      <path d="M-14 -30 L -8 -250 Q 40 -246 52 -230 L 26 -30 Z" fill={PVC} stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={1 - 0.4 * blur} />
      <path d="M-2 -60 L 4 -230" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.8 - 0.5 * blur} />
      <path d="M30 -40 L 44 -226" stroke={PVC_D} strokeWidth={5} strokeLinecap="round" opacity={0.8 - 0.5 * blur} /></g>)}
    <circle r={46} fill={METAL} stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={30 * cs(i)} cy={30 * sn(i)} r={5} fill={METAL_D} />)}
  </g>
  <circle r={14} fill="#2A2522" />
</g>;

// ---------- the tower of blue-gum poles (origin = ground centre; top at y = -H) ----------
export const TOWER_H = 980;
export const Tower: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <g strokeLinecap="round">
    {[[-150, 0, -40, -TOWER_H], [150, 0, 40, -TOWER_H]].map(([x0, y0, x1, y1], i) => <g key={i}>
      <path d={`M${x0} ${y0} L ${x1} ${y1}`} stroke={INK} strokeWidth={42} /><path d={`M${x0} ${y0} L ${x1} ${y1}`} stroke={i ? GUM_D : GUM} strokeWidth={28} /></g>)}
    {[0.15, 0.38, 0.6, 0.82].map((f, i) => { const y = -TOWER_H * f, w = 150 - 110 * f;
      return <g key={i}><path d={`M${-w} ${y} L ${w} ${y - 40}`} stroke={INK} strokeWidth={24} /><path d={`M${-w} ${y} L ${w} ${y - 40}`} stroke={GUM_D} strokeWidth={14} /></g>; })}
    {/* rope lashings */}
    {[0.15, 0.38, 0.6, 0.82].map((f, i) => { const y = -TOWER_H * f, w = 150 - 110 * f;
      return <g key={`r${i}`}>{[-w, w].map((x) => <path key={x} d={`M${x - 14} ${y - 10 - (x > 0 ? 40 : 0)} l 28 20 M${x - 14} ${y + 6 - (x > 0 ? 40 : 0)} l 28 -18`} stroke="#E0C890" strokeWidth={6} />)}</g>; })}
  </g>
  <rect x={-70} y={-TOWER_H - 20} width={140} height={36} rx={8} fill={GUM} stroke={INK} strokeWidth={7} />
</g>;

// ---------- leaves blowing (wind 0 still .. 1 swirling) ----------
export const Leaves: React.FC<{ t: number; wind: number; n?: number }> = ({ t, wind, n = 9 }) => <g>
  {Array.from({ length: n }).map((_, i) => { const ph = i * 1.7, u = ((t * (2 + 14 * wind) + i * 160) % 1700), x = -200 + u, y = 600 + i * 120 + 60 * sn(t * 0.08 + ph) * wind,
    still = 1 - wind, hx = 100 + i * 110, hy = 400 + (i % 3) * 30;
    const X = x * wind + hx * still, Y = y * wind + hy * still;
    return <g key={i} transform={`translate(${X} ${Y}) rotate(${(t * 8 + i * 40) * wind + 20 * sn(i)})`}>
      <path d="M-22 0 Q 0 -16 22 0 Q 0 16 -22 0 Z" fill={i % 2 ? "#8AA050" : "#C9A04A"} stroke={INK} strokeWidth={4} /><path d="M-18 0 H 18" stroke={INK} strokeWidth={2} /></g>; })}
</g>;

// ---------- an old mobile phone (origin = centre) ----------
export const Phone: React.FC<{ s?: number; c?: string; charge?: number }> = ({ s = 1, c = "#3A3F46", charge = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-38} y={-80} width={76} height={160} rx={16} fill={c} stroke={INK} strokeWidth={6} />
  <rect x={-26} y={-64} width={52} height={50} rx={5} fill={charge > 0 ? "#B8E07A" : "#6A7A6A"} />
  {charge > 0 && <rect x={-16} y={-48} width={32 * clamp(charge)} height={18} fill="#4A8A2A" />}
  {[0, 1, 2].map((r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={-24 + q * 18} y={4 + r * 20} width={12} height={12} rx={3} fill="#9AA0A6" />))}
</g>;
// a plank with a row of plugged-in chargers (origin = centre)
export const ChargeBoard: React.FC<{ s?: number; k: number; t: number }> = ({ s = 1, k, t }) => <g transform={`scale(${s})`}>
  <rect x={-260} y={-40} width={520} height={80} rx={14} fill={GUM} stroke={INK} strokeWidth={7} />
  {[-180, -60, 60, 180].map((x, i) => <g key={x} opacity={clamp(k * 4 - i)}><rect x={x - 26} y={-24} width={52} height={48} rx={8} fill="#F4F0E6" stroke={INK} strokeWidth={5} />
    <path d={`M${x} 24 Q ${x + 10} 120 ${x - 20} 200`} fill="none" stroke={INK} strokeWidth={6} />
    <g transform={`translate(${x - 20} 250)`}><Phone s={0.6} c={["#3A3F46", "#7A2A2A", "#2A4A6E", "#4A4A4A"][i]} charge={clamp((t % 60) / 60 + i * 0.2)} /></g></g>)}
</g>;

// ---------- water: a pipe pouring into a channel (origin = pipe mouth) ----------
export const Pour: React.FC<{ k: number; t: number; s?: number }> = ({ k, t, s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-260 -10 H 0" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d="M-260 -10 H 0" stroke={PVC} strokeWidth={36} strokeLinecap="round" />
  <ellipse cx={4} cy={-10} rx={12} ry={22} fill={PVC_D} stroke={INK} strokeWidth={5} />
  {k > 0 && <g>
    <path d={`M8 -14 Q 70 ${20} 80 ${120 * clamp(k * 2)}`} stroke="#4A9AD0" strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={`M8 -14 Q 70 ${20} 80 ${120 * clamp(k * 2)}`} stroke="#9AD4F4" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
    {k > 0.4 && Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={80 + 30 * sn(t * 0.4 + i * 2)} cy={130 - 10 * ((t * 0.6 + i * 7) % 10)} r={8} fill="#BFE6FA" opacity={0.8} />)}
  </g>}
</g>;
// an irrigation channel along the ground (origin = left end); k = how far the water has run
export const Channel: React.FC<{ w: number; k: number; t: number }> = ({ w, k, t }) => <g>
  <path d={`M0 0 H ${w}`} stroke={INK} strokeWidth={58} strokeLinecap="round" /><path d={`M0 0 H ${w}`} stroke="#8E5638" strokeWidth={44} strokeLinecap="round" />
  {k > 0 && <path d={`M0 0 H ${w * clamp(k)}`} stroke="#4A9AD0" strokeWidth={32} strokeLinecap="round" />}
  {k > 0 && Array.from({ length: 6 }).map((_, i) => { const x = ((t * 3 + i * 120) % (w * clamp(k) + 1)); return <path key={i} d={`M${x} -4 h 30`} stroke="#BFE6FA" strokeWidth={6} strokeLinecap="round" />; })}
</g>;

// ---------- a village tap with a bucket (origin = ground) ----------
export const Tap: React.FC<{ s?: number; k: number; t: number }> = ({ s = 1, k, t }) => <g transform={`scale(${s})`}>
  <rect x={-30} y={-340} width={60} height={340} fill="#9AA3AD" stroke={INK} strokeWidth={7} />
  <path d="M0 -320 H 90 V -280" fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" /><path d="M0 -320 H 90 V -280" fill="none" stroke={METAL_L} strokeWidth={20} strokeLinejoin="round" />
  {k > 0 && <path d={`M90 -270 V ${-270 + 160 * clamp(k * 2)}`} stroke="#6AB4E0" strokeWidth={14} strokeLinecap="round" />}
  <g transform="translate(90 -40)">
    <path d="M-70 -80 L -56 40 Q 0 54 56 40 L 70 -80 Z" fill="#E0A040" stroke={INK} strokeWidth={7} />
    <ellipse cx={0} cy={-80} rx={70} ry={18} fill={k > 0.3 ? "#6AB4E0" : "#5A3A24"} stroke={INK} strokeWidth={6} />
    {k > 0.3 && <ellipse cx={-10 + 6 * sn(t * 0.5)} cy={-82} rx={30} ry={6} fill="#FFFFFF" opacity={0.6} />}
    <path d="M-70 -80 Q 0 -190 70 -80" fill="none" stroke={INK} strokeWidth={6} />
  </g>
</g>;
