// Stickbelievable Short #14 props: Adi & Rudolf Dassler (Herzogenaurach, 1924-1978): the brothers who split one shoe company
// into Adidas and Puma, and a town along the river Aurach.
// Kit rules v2 (see saccharin-kit.tsx): material gradient, shadow side, hard highlight, contact shadow, 5 px outline.
// Hero object = the 1930s leather spike shoe (two leather side strips, like the 1936 shoes). No brand logos are drawn
// (names only, as text), no wartime symbols.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { lw, WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat } from "./saccharin-kit";

export { WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat, lw };
// the two sides of the river: Adi = blue (north bank), Rudolf = red (south bank). Used everywhere so viewers learn the code.
export const ADI_C = "#2F5F9A", RUDI_C = "#A8342E", LEATHER = "#4A3326", COPPER = "#B8693A", GRASS = "#7E9A5A", WATER = "#5E8FA8";
type P = [number, number];

// ---------- the shoe (origin = under the sole centre, toe to the right; ~520 px long at s=1) ----------
const UPPER = "M-250 -14 C -264 -84 -252 -150 -214 -192 L -118 -206 Q -60 -150 24 -150 C 124 -140 212 -100 252 -52 C 270 -30 266 -8 248 -2 Z";
const ShoeBody: React.FC<{ id: string; c: string; spikes: boolean; trim?: string }> = ({ id, c, spikes, trim }) => (
  <g>
    <Mat id={`${id}-up`} c={c} v hi={1.45} lo={0.62} />
    <path d={UPPER} fill={`url(#${id}-up)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* heel counter + toe cap seams */}
    <path d="M-246 -40 C -230 -110 -200 -150 -150 -160 L -150 -10" fill="none" stroke={shadeOf(c, 0.6)} strokeWidth={5} />
    <path d="M150 -118 C 170 -80 176 -40 170 -4" fill="none" stroke={shadeOf(c, 0.6)} strokeWidth={5} />
    {/* the two leather side strips */}
    {[[-40, -150, 0, -8], [26, -146, 74, -6]].map(([x0, y0, x1, y1], i) => <path key={i} d={`M${x0} ${y0} L ${x1} ${y1}`} stroke={trim ?? shadeOf(c, 0.55)} strokeWidth={26} strokeLinecap="round" />)}
    {[[-40, -150, 0, -8], [26, -146, 74, -6]].map(([x0, y0, x1, y1], i) => <path key={`h${i}`} d={`M${x0 - 8} ${y0 + 6} L ${x1 - 8} ${y1 - 4}`} stroke="#fff" strokeWidth={4} opacity={0.25} />)}
    {/* laces */}
    {Array.from({ length: 5 }).map((_, i) => { const x = -100 + i * 32, y = -178 + i * 7;
      return <g key={i}><path d={`M${x - 10} ${y - 8} L ${x + 26} ${y + 10} M${x + 26} ${y - 6} L ${x - 10} ${y + 12}`} stroke="#F2EBDC" strokeWidth={6} strokeLinecap="round" />
        <circle cx={x - 10} cy={y + 2} r={4} fill={BRASS} /></g>; })}
    {/* sole */}
    <path d="M-258 -16 H 246 Q 272 -14 268 6 L 262 14 H -254 Q -266 2 -258 -16 Z" fill="#2A2220" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {spikes && [20, 80, 140, 200].map((sx) => <path key={sx} d={`M${sx - 10} 14 L ${sx} 46 L ${sx + 10} 14 Z`} fill="#C8CED4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}
    {/* hard highlight along the top of the toe */}
    <path d="M40 -138 C 120 -128 190 -96 232 -58" fill="none" stroke="#fff" strokeWidth={7} opacity={0.45} strokeLinecap="round" />
    <path d="M-236 -60 C -238 -110 -222 -150 -200 -176" fill="none" stroke="#fff" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
  </g>
);
const TEAR = "M-6 -240 L 18 -190 L -12 -150 L 14 -100 L -16 -60 L 10 -20 L -8 60";
export const Shoe: React.FC<{ x: number; y: number; s: number; id: string; c?: string; spikes?: boolean; rot?: number; tear?: number; flip?: boolean; trim?: string; shadow?: boolean }> =
  ({ x, y, s, id, c = LEATHER, spikes = true, rot = 0, tear = 0, flip, trim, shadow = true }) => {
  const sx = flip ? -s : s;
  if (tear <= 0) return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx} ${s})`}>
    {shadow && <ContactShadow x={0} y={spikes ? 46 : 14} rx={300} id={`${id}-cs`} op={0.4} />}<ShoeBody id={id} c={c} spikes={spikes} trim={trim} /></g>;
  // torn in two: back half to the left, front half to the right, a jagged tear between them
  const g = tear * 110, r = tear * 9;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx} ${s})`}>
    <defs>
      <clipPath id={`${id}-cl`}><path d={`${TEAR} L -400 60 L -400 -240 Z`} /></clipPath>
      <clipPath id={`${id}-cr`}><path d={`${TEAR} L 400 60 L 400 -240 Z`} /></clipPath>
    </defs>
    {shadow && <ContactShadow x={0} y={46} rx={340} id={`${id}-cs`} op={0.35} />}
    <g transform={`translate(${-g} 0) rotate(${-r} -250 0)`}><g clipPath={`url(#${id}-cl)`}><ShoeBody id={`${id}a`} c={c} spikes={spikes} trim={trim} /></g>
      <path d={TEAR} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
    <g transform={`translate(${g} 0) rotate(${r} 250 0)`}><g clipPath={`url(#${id}-cr)`}><ShoeBody id={`${id}b`} c={c} spikes={spikes} trim={trim} /></g>
      <path d={TEAR} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
    {/* loose threads in the gap */}
    {tear > 0.05 && [-150, -90, -30].map((ty, i) => <path key={i} d={`M${-g + 6} ${ty} Q 0 ${ty + 20 + i * 6} ${g - 6} ${ty + 4}`} fill="none" stroke="#E9DFC8" strokeWidth={4} opacity={Math.min(1, 1.6 - tear)} />)}
  </g>;
};

// ---------- 1924: the workshop in their mother's house (wash-house room) ----------
export const Washroom: React.FC<{ id: string; t?: number }> = ({ id, t = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#D9CBB0" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-300 + i * 210} -300 V 1300`} stroke="#CFC0A2" strokeWidth={30} />)}
    {/* tiled lower wall */}
    <rect x={-300} y={1300} width={1700} height={1000} fill="#E6E4DA" />
    {Array.from({ length: 16 }).map((_, i) => <path key={`v${i}`} d={`M${-300 + i * 110} 1300 V 2300`} stroke="#C9CCC4" strokeWidth={4} />)}
    {Array.from({ length: 10 }).map((_, i) => <path key={`h${i}`} d={`M-300 ${1300 + i * 110} H 1400`} stroke="#C9CCC4" strokeWidth={4} />)}
    <rect x={-300} y={1290} width={1700} height={24} fill="#8FA6A8" stroke={INK} strokeWidth={4} />
    {/* window with morning light */}
    <g transform="translate(640 120)"><rect x={0} y={0} width={360} height={460} fill="#F4F0DC" stroke={INK} strokeWidth={6} />
      <rect x={14} y={14} width={332} height={432} fill="#CFE0E6" /><path d="M14 300 Q 120 250 200 290 T 346 270 V 446 H 14 Z" fill="#9DB58A" />
      <path d="M180 0 V 460 M0 230 H 360" stroke={WOOD_D} strokeWidth={14} /><rect x={-20} y={450} width={400} height={26} fill={WOOD} stroke={INK} strokeWidth={5} /></g>
    {/* shelf of finished shoes */}
    <rect x={-300} y={760} width={900} height={24} fill={WOOD} stroke={INK} strokeWidth={5} />
    {[-200, -20, 160, 340, 500].map((sx, i) => <Shoe key={i} x={sx} y={760} s={0.26} id={`${id}-sh${i}`} spikes={i % 2 === 0} flip={i % 2 === 1} shadow={false} c={i === 2 ? "#5A3E2C" : LEATHER} />)}
    {/* the copper wash boiler in the corner */}
    <g transform="translate(-140 1620)">
      <Mat id={`${id}-cu`} c={COPPER} hi={1.45} lo={0.58} />
      <rect x={-150} y={-60} width={300} height={360} rx={20} fill="#B9B2A4" stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={-60} rx={150} ry={40} fill={`url(#${id}-cu)`} stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={-80} rx={120} ry={30} fill={`url(#${id}-cu)`} stroke={INK} strokeWidth={5} /><rect x={-16} y={-130} width={32} height={46} rx={8} fill={WOOD_D} stroke={INK} strokeWidth={4} />
      <rect x={-60} y={160} width={120} height={70} rx={8} fill="#2A2522" stroke={INK} strokeWidth={4} />
    </g>
    {/* hanging bulb */}
    <path d="M300 -300 V 160" stroke={INK} strokeWidth={4} /><circle cx={300} cy={185} r={26} fill="#FFF2C8" stroke={INK} strokeWidth={4} opacity={0.95} />
    <circle cx={300} cy={185} r={60 + Math.sin(t * 0.2) * 2} fill="#FFE7A0" opacity={0.25} />
  </g>
);
// a shoemaker's last on the bench with a shoe on it, hammer in the air handled by the character
export const Workbench: React.FC<{ top: number; id: string; x0?: number; x1?: number }> = ({ top, id, x0 = -300, x1 = 1400 }) => (
  <g>
    <Mat id={`${id}-wb`} c={WOOD} v hi={1.25} lo={0.7} />
    <rect x={x0} y={top} width={x1 - x0} height={46} fill={`url(#${id}-wb)`} stroke={INK} strokeWidth={5} />
    <rect x={x0} y={top + 46} width={x1 - x0} height={900} fill={shadeOf(WOOD, 0.62)} />
    <path d={`M${x0} ${top + 6} H ${x1}`} stroke="#fff" strokeWidth={4} opacity={0.3} />
    {/* nails + leather offcuts */}
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x0 + 120 + i * 37} ${top - 2} l 6 -14`} stroke="#8A9098" strokeWidth={5} strokeLinecap="round" />)}
    <path d={`M${x1 - 360} ${top} q 60 -40 140 -20 q 30 10 60 20 Z`} fill="#8A5A34" stroke={INK} strokeWidth={4} />
  </g>
);
export const Last: React.FC<{ x: number; y: number; s: number; id: string; shoe?: boolean }> = ({ x, y, s, id, shoe = true }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={180} id={`${id}-ls`} op={0.35} />
    <rect x={-30} y={-260} width={60} height={260} fill="#4A4F56" stroke={INK} strokeWidth={L} /><rect x={-120} y={-20} width={240} height={24} rx={6} fill="#4A4F56" stroke={INK} strokeWidth={L} />
    {shoe ? <g transform="translate(0 -250) scale(0.62)"><ShoeBody id={`${id}-ls`} c={LEATHER} spikes={false} /></g>
      : <path d="M-150 -260 Q -150 -330 -60 -330 H 80 Q 160 -320 160 -270 Z" fill="#8A6A4A" stroke={INK} strokeWidth={L} />}
  </g>;
};
export const Hammer: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-8} y={-10} width={16} height={150} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} />
    <rect x={-44} y={-34} width={88} height={34} rx={6} fill="#5A6068" stroke={INK} strokeWidth={4} /><path d="M-36 -26 H 30" stroke="#fff" strokeWidth={4} opacity={0.4} /></g>
);

// ---------- 1936: the Berlin stadium (side view of the cinder track) ----------
export const Stadium: React.FC<{ id: string; t?: number; pan?: number }> = ({ id, t = 0, pan = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1200} fill="#BFD6E4" />
    <g transform={`translate(${-pan} 0)`}>
      {/* stands: rows of tiny crowd heads */}
      <rect x={-600} y={560} width={3200} height={760} fill="#8E8576" />
      {Array.from({ length: 8 }).map((_, row) => <g key={row}>
        <rect x={-600} y={600 + row * 90} width={3200} height={14} fill="#6E665A" />
        {Array.from({ length: 46 }).map((_, i) => { const cx = -580 + i * 70 + (row % 2) * 35, cy = 585 + row * 90, c = ["#E9E1D0", "#C9A27A", "#5A6A7A", "#8A4A3A", "#D8D0B8"][Math.floor(rnd(i * 13 + row * 7) * 5)];
          const bob = Math.sin(t * 0.4 + i + row) * 4; return <g key={i}><circle cx={cx} cy={cy - 16 + bob} r={17} fill="#E8D6BC" /><rect x={cx - 20} y={cy + bob} width={40} height={36} rx={10} fill={c} /></g>; })}
      </g>)}
      {/* flags on the stand roof */}
      {Array.from({ length: 9 }).map((_, i) => { const fx = -400 + i * 360, w = Math.sin(t * 0.3 + i) * 10;
        return <g key={i}><path d={`M${fx} 560 V 340`} stroke={INK} strokeWidth={6} />
          <path d={`M${fx} 345 Q ${fx + 50} ${330 + w} ${fx + 110} ${350 + w} L ${fx + 110} ${410 + w} Q ${fx + 50} ${390 + w} ${fx} ${405} Z`} fill={["#E9E4D8", "#3A5A8A", "#B03A32", "#3A7A4A"][i % 4]} stroke={INK} strokeWidth={4} /></g>; })}
    </g>
    {/* infield wall + cinder track */}
    <rect x={-300} y={1320} width={1700} height={60} fill="#5A7A4A" stroke={INK} strokeWidth={5} />
    <Mat id={`${id}-tr`} c="#B0603E" v hi={1.15} lo={0.8} />
    <rect x={-300} y={1380} width={1700} height={1000} fill={`url(#${id}-tr)`} />
    {[1520, 1700, 1930, 2210].map((ly) => <path key={ly} d={`M-300 ${ly} H 1400`} stroke="#F4EEE0" strokeWidth={8 + (ly - 1400) / 60} opacity={0.9} />)}
    {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={((rnd(i) * 1700 - pan * 2) % 1700 + 1700) % 1700 - 300} cy={1400 + rnd(i * 3) * 900} r={3 + rnd(i * 5) * 4} fill="#8A4A30" opacity={0.6} />)}
  </g>
);
export const GoldMedal: React.FC<{ x: number; y: number; s: number; id: string; rot?: number }> = ({ x, y, s, id, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs><radialGradient id={`${id}-gm`} cx="0.35" cy="0.3"><stop offset="0" stopColor="#FFF3B0" /><stop offset="0.5" stopColor="#E9B83A" /><stop offset="1" stopColor="#A8761A" /></radialGradient></defs>
    <path d="M-60 -260 L -20 -60 M60 -260 L 20 -60" stroke="#2F5F9A" strokeWidth={40} />
    <path d="M-60 -260 L -20 -60 M60 -260 L 20 -60" stroke="#F4F0E6" strokeWidth={10} />
    <circle cx={0} cy={0} r={90} fill={`url(#${id}-gm)`} stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={0} r={66} fill="none" stroke="#A8761A" strokeWidth={5} />
    <path d="M0 -40 L 12 -12 L 42 -10 L 18 10 L 26 40 L 0 22 L -26 40 L -18 10 L -42 -10 L -12 -12 Z" fill="#F7D66A" stroke="#A8761A" strokeWidth={4} />
    <path d="M-60 -40 Q -40 -70 -6 -76" fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
  </g>
);

// ---------- the war: a dim room + the call-up paper ----------
export const DarkRoom: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#4A4038" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-300 + i * 210} -300 V 2300`} stroke="#433A33" strokeWidth={30} />)}
    {/* blacked-out window with a search-light sky through a crack */}
    <g transform="translate(620 200)"><rect x={0} y={0} width={380} height={480} fill="#1C2232" stroke={INK} strokeWidth={6} />
      <path d="M40 480 L 160 0 M300 480 L 230 0" stroke="#8FA6C8" strokeWidth={26} opacity={0.35} />
      <rect x={0} y={0} width={380} height={480} fill="#2A2A30" opacity={0.55} /><path d="M190 0 V 480 M0 240 H 380" stroke={WOOD_D} strokeWidth={14} /></g>
    <rect x={-300} y={1760} width={1700} height={600} fill="#3A3029" />
    <path d="M-300 1760 H 1400" stroke="#2A221E" strokeWidth={8} />
  </g>
);
export const CallUp: React.FC<{ x: number; y: number; s: number; id: string; rot?: number }> = ({ x, y, s, id, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} fill={PAPERC} stroke={INK} strokeWidth={6} />
    <Tx x={0} y={-140} size={34} w={900}>EINBERUFUNG</Tx>
    <Tx x={0} y={-104} size={22} w={700} c="#5A5048">call-up · 1943</Tx>
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-110 ${-60 + i * 30} H ${i === 6 ? 20 : 110}`} stroke="#8A8070" strokeWidth={6} />)}
    <circle cx={80} cy={140} r={40} fill="none" stroke="#7A2A2A" strokeWidth={6} opacity={0.8} />
    <path d="M-110 150 q 30 -26 60 0 t 60 -6" fill="none" stroke={INK} strokeWidth={4} />
  </g>
);

// ---------- 1948: the company sign that splits (origin = centre) ----------
export const SplitSign: React.FC<{ x: number; y: number; s: number; id: string; k?: number; text?: string }> = ({ x, y, s, id, k = 0, text = "GEBRÜDER DASSLER" }) => {
  const W = 900, H = 200, cr = "M0 -110 L 22 -60 L -14 -20 L 18 20 L -10 60 L 8 110";
  const board = (key: string) => <g key={key}>
    <Mat id={`${id}-${key}-sb`} c="#B8875A" v hi={1.3} lo={0.7} />
    <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={14} fill={`url(#${id}-${key}-sb)`} stroke={INK} strokeWidth={7} />
    {[-40, 40].map((py) => <path key={py} d={`M${-W / 2 + 10} ${py} H ${W / 2 - 10}`} stroke={shadeOf("#B8875A", 0.75)} strokeWidth={4} />)}
    <rect x={-W / 2 + 20} y={-H / 2 + 20} width={W - 40} height={H - 40} rx={8} fill="none" stroke="#6A4A2A" strokeWidth={5} />
    <Tx x={0} y={28} size={82} w={900} c="#2A1E16" ls={3}>{text}</Tx>
    <path d={`M${-W / 2 + 30} ${-H / 2 + 14} H ${W / 2 - 30}`} stroke="#fff" strokeWidth={5} opacity={0.35} /></g>;
  const g = k * 160, r = k * 8;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={`${id}-l`}><path d={`${cr} L -600 110 L -600 -110 Z`} /></clipPath><clipPath id={`${id}-r`}><path d={`${cr} L 600 110 L 600 -110 Z`} /></clipPath></defs>
    {k <= 0 ? board("w") : <>
      <g transform={`translate(${-g} ${k * 20}) rotate(${-r})`}><g clipPath={`url(#${id}-l)`}>{board("l")}</g><path d={cr} fill="none" stroke={INK} strokeWidth={7} /></g>
      <g transform={`translate(${g} ${k * 30}) rotate(${r})`}><g clipPath={`url(#${id}-r)`}>{board("r")}</g><path d={cr} fill="none" stroke={INK} strokeWidth={7} /></g>
      {Array.from({ length: 10 }).map((_, i) => { const a = rnd(i * 7) * Math.PI * 2, d = 40 + k * 260 * rnd(i * 3);
        return <rect key={i} x={Math.cos(a) * d * 0.5} y={Math.sin(a) * d - k * 40} width={14} height={30} fill="#9A6A40" stroke={INK} strokeWidth={3} transform={`rotate(${i * 40 + k * 200} ${Math.cos(a) * d * 0.5} ${Math.sin(a) * d})`} opacity={Math.max(0, 1 - k * 0.8)} />; })}
    </>}
  </g>;
};

// ---------- the two factories (origin = ground under the gate). flip = gate faces left ----------
export const Factory2: React.FC<{ x: number; y: number; s: number; id: string; name: string; c: string; t?: number; flip?: boolean; lit?: number }> = ({ x, y, s, id, name, c, t = 0, flip, lit = 0 }) => {
  const L = lw(s), BR = "#A8573E";
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={560} id={`${id}-fs`} op={0.35} />
    <Mat id={`${id}-br`} c={BR} hi={1.2} lo={0.7} />
    <g transform={flip ? "scale(-1 1)" : undefined}>
      {/* chimney + smoke */}
      <rect x={260} y={-880} width={90} height={600} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
      <rect x={248} y={-900} width={114} height={36} fill={shadeOf(BR, 0.7)} stroke={INK} strokeWidth={L} />
      {Array.from({ length: 5 }).map((_, i) => { const k = (t * 0.012 + i / 5) % 1; return <circle key={i} cx={305 + k * 220} cy={-930 - k * 380} r={36 + k * 70} fill="#E9E4DA" opacity={(1 - k) * 0.55} />; })}
      {/* sawtooth roof hall */}
      <rect x={-500} y={-420} width={1000} height={420} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
      <path d={`M-500 -420 ${Array.from({ length: 5 }).map((_, i) => `L ${-500 + i * 200 + 150} -540 L ${-500 + i * 200 + 200} -420`).join(" ")}`} fill={shadeOf(BR, 0.8)} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-500 + i * 200 + 150} -534 V -424`} stroke="#9FB8C8" strokeWidth={14} />)}
      {/* windows */}
      {Array.from({ length: 4 }).map((_, i) => <g key={i}><rect x={-450 + i * 240} y={-340} width={150} height={150} fill={lit > 0 ? mixC("#55636E", "#FFC96A", lit) : "#55636E"} stroke={INK} strokeWidth={L * 0.8} />
        <path d={`M${-375 + i * 240} -340 V -190 M${-450 + i * 240} -265 H ${-300 + i * 240}`} stroke="#E9E4DA" strokeWidth={6} /></g>)}
      {/* gate */}
      <path d="M-120 0 V -130 Q 0 -200 120 -130 V 0 Z" fill={WOOD_D} stroke={INK} strokeWidth={L} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-500 ${-30 - (i % 4) * 100} h 1000`} stroke={shadeOf(BR, 0.85)} strokeWidth={3} opacity={0.5} />)}
    </g>
    {/* the name board on the roof (never mirrored) */}
    <rect x={-380} y={-720} width={760} height={150} rx={10} fill={c} stroke={INK} strokeWidth={L} />
    <path d="M-300 -570 V -520 M300 -570 V -520" stroke={INK} strokeWidth={L * 1.4} />
    <Tx x={0} y={-618} size={98} w={900} c="#FFFFFF" ls={6}>{name}</Tx>
    <path d="M-360 -706 H 360" stroke="#fff" strokeWidth={5} opacity={0.3} />
  </g>;
};

// ---------- Herzogenaurach: the river Aurach running from the horizon to us, a bank on each side ----------
export const RiverValley: React.FC<{ id: string; t?: number; horizon?: number }> = ({ id, t = 0, horizon = 1100 }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9EC3DD" /><stop offset="1" stopColor="#F1EEE4" /></linearGradient></defs>
    <rect x={-300} y={-300} width={1700} height={horizon + 300} fill={`url(#${id}-sky)`} />
    <path d={`M-300 ${horizon} Q 100 ${horizon - 160} 420 ${horizon - 60} T 1400 ${horizon - 90} V ${horizon} Z`} fill="#A9B98E" />
    <Mat id={`${id}-gl`} c={GRASS} v hi={1.2} lo={0.8} />
    <rect x={-300} y={horizon} width={1700} height={2300 - horizon} fill={`url(#${id}-gl)`} />
    {/* river: narrow at the horizon, wide at the bottom */}
    <path d={`M500 ${horizon} H 580 L 900 2300 H 180 Z`} fill={WATER} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 14 }).map((_, i) => { const q = ((i / 14) + t * 0.004) % 1, yy = horizon + q * q * (2300 - horizon), hw = 40 + q * 320;
      return <path key={i} d={`M${540 - hw * 0.5 + rnd(i) * hw * 0.3} ${yy} h ${hw * 0.35}`} stroke="#DCEAF0" strokeWidth={3 + q * 6} opacity={0.7} strokeLinecap="round" />; })}
    {/* banks */}
    <path d={`M500 ${horizon} L 180 2300`} stroke="#6A5A3A" strokeWidth={18} /><path d={`M580 ${horizon} L 900 2300`} stroke="#6A5A3A" strokeWidth={18} />
  </g>
);
// a small stone bridge nobody crosses (origin = centre of the deck)
export const Bridge: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-bs`} c="#B8AE98" hi={1.2} lo={0.7} />
    <path d="M-260 0 H 260 V 70 H 180 Q 0 -40 -180 70 H -260 Z" fill={`url(#${id}-bs)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-270} y={-40} width={540} height={40} fill={shadeOf("#B8AE98", 0.85)} stroke={INK} strokeWidth={5} />
  </g>
);

// ---------- the divided town: shop fronts with side colours (origin = ground at the left edge) ----------
export const ShopFront: React.FC<{ x: number; y: number; w?: number; id: string; name: string; side: string; kind: "bakery" | "bar" | "barber" }> = ({ x, y, w = 480, id, name, side, kind }) => {
  const H = 760;
  return <g transform={`translate(${x} ${y})`}>
    <Mat id={`${id}-pl`} c="#E8D9B8" hi={1.12} lo={0.82} />
    <rect x={0} y={-H} width={w} height={H} fill={`url(#${id}-pl)`} stroke={INK} strokeWidth={6} />
    {/* sign board in the side colour */}
    <rect x={20} y={-H + 40} width={w - 40} height={110} rx={8} fill={side} stroke={INK} strokeWidth={6} />
    <Tx x={w / 2} y={-H + 116} size={60} w={900} c="#FFFFFF" ls={2}>{name}</Tx>
    {/* striped awning */}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${i * w / 6} ${-H + 180} h ${w / 6} l 10 90 h ${-w / 6} Z`} fill={i % 2 ? "#F4F0E6" : side} stroke={INK} strokeWidth={4} />)}
    {/* window with goods */}
    <rect x={30} y={-H + 290} width={w * 0.58} height={330} fill="#F6EBCB" stroke={INK} strokeWidth={6} />
    {kind === "bakery" && Array.from({ length: 6 }).map((_, i) => <g key={i}><ellipse cx={80 + (i % 3) * 80} cy={-H + 400 + Math.floor(i / 3) * 130} rx={34} ry={22} fill="#C88A4A" stroke={INK} strokeWidth={4} />
      <path d={`M${66 + (i % 3) * 80} ${-H + 396 + Math.floor(i / 3) * 130} l 10 -8 M${82 + (i % 3) * 80} ${-H + 398 + Math.floor(i / 3) * 130} l 10 -8`} stroke="#F4D8A8" strokeWidth={3} /></g>)}
    {kind === "bar" && Array.from({ length: 4 }).map((_, i) => <g key={i}><rect x={60 + i * 62} y={-H + 440} width={46} height={80} rx={6} fill="#E9B83A" stroke={INK} strokeWidth={4} />
      <rect x={60 + i * 62} y={-H + 430} width={46} height={22} rx={8} fill="#FBF6EA" stroke={INK} strokeWidth={3} /><path d={`M${106 + i * 62} ${-H + 460} q 16 4 0 34`} fill="none" stroke={INK} strokeWidth={4} /></g>)}
    {kind === "barber" && <g><rect x={w * 0.24} y={-H + 330} width={30} height={240} fill="#F4F0E6" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${w * 0.24} ${-H + 350 + i * 45} l 30 -20`} stroke={side} strokeWidth={10} />)}</g>}
    <path d={`M${30} ${-H + 300} L ${30 + w * 0.2} ${-H + 300}`} stroke="#fff" strokeWidth={6} opacity={0.5} />
    {/* door */}
    <rect x={w * 0.68} y={-330} width={w * 0.26} height={330} fill={WOOD_D} stroke={INK} strokeWidth={6} /><circle cx={w * 0.72} cy={-160} r={7} fill={BRASS} />
  </g>;
};
// a football club pennant on a pole (origin = pole foot)
export const Pennant: React.FC<{ x: number; y: number; s: number; text: string; c: string; t?: number; h?: number }> = ({ x, y, s, text, c, t = 0, h = 520 }) => {
  const w = Math.sin(t * 0.35) * 14;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 0 V ${-h}`} stroke={INK} strokeWidth={10} /><circle cx={0} cy={-h - 8} r={12} fill={BRASS} stroke={INK} strokeWidth={4} />
    <path d={`M6 ${-h + 6} L 320 ${-h + 70 + w} L 6 ${-h + 150} Z`} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <Tx x={110} y={-h + 96 + w * 0.3} size={46} w={900} c="#FFFFFF">{text}</Tx>
  </g>;
};

// ---------- the cemetery (dusk) ----------
export const Cemetery: React.FC<{ id: string; t?: number; pan?: number }> = ({ id, pan = 0 }) => (
  <g>
    <defs><linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B4B7A" /><stop offset="0.6" stopColor="#E9926A" /><stop offset="1" stopColor="#F4C98A" /></linearGradient></defs>
    <rect x={-300} y={-300} width={1700} height={1600} fill={`url(#${id}-sk)`} />
    <g transform={`translate(${-pan} 0)`}>
      {Array.from({ length: 12 }).map((_, i) => { const cx = -500 + i * 330 + rnd(i) * 80, hh = 520 + rnd(i * 3) * 300;
        return <path key={i} d={`M${cx} 1300 Q ${cx - 70} ${1300 - hh * 0.5} ${cx} ${1300 - hh} Q ${cx + 70} ${1300 - hh * 0.5} ${cx} 1300 Z`} fill="#2E3A2E" />; })}
      <rect x={-800} y={1180} width={3400} height={140} rx={60} fill="#3A4A34" />
    </g>
    <Mat id={`${id}-gr`} c="#5E7A4A" v hi={1.15} lo={0.75} />
    <rect x={-300} y={1300} width={1700} height={1100} fill={`url(#${id}-gr)`} />
    <path d="M-300 1700 Q 540 1600 1400 1700 V 1820 Q 540 1720 -300 1820 Z" fill="#B8A888" opacity={0.85} />
  </g>
);
export const Grave: React.FC<{ x: number; y: number; s: number; id: string; name: string; years: string; c?: string }> = ({ x, y, s, id, name, years, c }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={200} id={`${id}-gs`} op={0.45} />
    <Mat id={`${id}-gm`} c="#8A8C8A" hi={1.35} lo={0.6} />
    <path d="M-140 0 V -300 Q -140 -400 0 -400 Q 140 -400 140 -300 V 0 Z" fill={`url(#${id}-gm)`} stroke={INK} strokeWidth={L} />
    <path d="M-110 -300 Q -110 -370 0 -372" fill="none" stroke="#fff" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
    <Tx x={0} y={-250} size={42} w={900} c="#2A2A2A">{name}</Tx>
    <Tx x={0} y={-196} size={30} w={700} c="#2A2A2A">{years}</Tx>
    {c && <rect x={-100} y={-160} width={200} height={14} rx={6} fill={c} opacity={0.9} />}
    <rect x={-170} y={-10} width={340} height={30} rx={6} fill={shadeOf("#8A8C8A", 0.7)} stroke={INK} strokeWidth={L} />
    {[-90, -50, 60, 100].map((fx, i) => <g key={i}><path d={`M${fx} -10 V -60`} stroke="#3A5A2A" strokeWidth={5} /><circle cx={fx} cy={-66} r={12} fill={c ?? ["#E9C24A", "#E98A6A"][i % 2]} stroke={INK} strokeWidth={3} /></g>)}
  </g>;
};
