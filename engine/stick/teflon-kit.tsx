// Stickbelievable Short #23 kit: Teflon (April 1938), the gas tank that was empty but still weighed full.
// Playbook 4d: curved, closed silhouettes; no thin line joins two uprights into a box; every drawing is checked alone on the
// teflon-props sheet before any shot uses it.
import React from "react";
import { INK } from "./char";
import { rnd } from "./morgan";
import { Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const STEEL = "#9AA3AD", STEEL_L = "#C9D0D7", STEEL_D = "#5E666F", BRASSC = "#C9A24A", POWDER = "#F7F5EE", POWDER_D = "#D9D6CC",
  RED = "#D6343A", GREEN = "#5FCB7A", PAN = "#2E3238", PAN_L = "#5A6068";

// ---------- the tank (origin = bottom centre; valve wheel at about y -690) ----------
// valve: wheel turn 0..1; cut: the top part lifts off along the cut line (0..1); powder: how much white powder shows inside
const TANK_W = 115, TANK_H = 560, CUT_Y = -300;
const tankBody = `M${-TANK_W} -20 Q ${-TANK_W} 0 ${-TANK_W + 20} 0 H ${TANK_W - 20} Q ${TANK_W} 0 ${TANK_W} -20 V ${-TANK_H + 60}
  Q ${TANK_W} ${-TANK_H - 20} 0 ${-TANK_H - 26} Q ${-TANK_W} ${-TANK_H - 20} ${-TANK_W} ${-TANK_H + 60} Z`;
export const SteelTank: React.FC<{ s?: number; valve?: number; cut?: number; powder?: number; label?: boolean; frost?: number }> =
  ({ s = 1, valve = 0, cut = 0, powder = 0, label = true, frost = 0 }) => {
  const top = (<g>
    <rect x={-30} y={-TANK_H - 90} width={60} height={70} rx={10} fill={BRASSC} stroke={INK} strokeWidth={6} />
    <g transform={`translate(0 ${-TANK_H - 110})`}>
      <ellipse rx={70} ry={20} fill={RED} stroke={INK} strokeWidth={6} />
      <path d={`M${-56 * cs(valve * 9)} ${-14 * sn(valve * 9)} L ${56 * cs(valve * 9)} ${14 * sn(valve * 9)}`} stroke="#8A1E22" strokeWidth={8} strokeLinecap="round" />
      <circle r={12} fill={BRASSC} stroke={INK} strokeWidth={4} />
    </g>
  </g>);
  const shell = (<g>
    <path d={tankBody} fill={STEEL} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M${-TANK_W + 26} -40 V ${-TANK_H + 70} Q ${-TANK_W + 30} ${-TANK_H + 10} -30 ${-TANK_H - 8}`} stroke={STEEL_L} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d={`M${TANK_W - 30} -40 V ${-TANK_H + 80}`} stroke={STEEL_D} strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.45} />
    {label && <g transform="translate(0 -190)"><rect x={-70} y={-44} width={140} height={84} rx={12} fill="#F4F0E6" stroke={INK} strokeWidth={5} /><Tx x={0} y={14} size={40} w={900}>TFE</Tx></g>}
    {frost > 0 && <path d={`M${-TANK_W + 6} -120 Q 0 -90 ${TANK_W - 6} -130`} stroke="#FFFFFF" strokeWidth={30} opacity={0.6 * frost} fill="none" strokeLinecap="round" />}
  </g>);
  if (cut <= 0) return <g transform={`scale(${s})`}>{shell}{top}</g>;
  const lift = 140 * cut, tilt = 38 * cut;
  return <g transform={`scale(${s})`}>
    <defs><clipPath id="tk-lo"><rect x={-400} y={CUT_Y} width={800} height={400} /></clipPath><clipPath id="tk-hi"><rect x={-400} y={-900} width={800} height={900 + CUT_Y} /></clipPath></defs>
    <g clipPath="url(#tk-lo)">{shell}</g>
    {/* the open cut: dark inside, caked white powder rising up the walls */}
    <ellipse cx={0} cy={CUT_Y} rx={TANK_W - 4} ry={30} fill="#2A2E33" stroke={INK} strokeWidth={6} />
    {powder > 0 && <g opacity={clamp(powder * 1.5)}>
      <path d={`M${-TANK_W + 12} ${CUT_Y} Q ${-TANK_W + 30} ${CUT_Y + 26} 0 ${CUT_Y + 30 - 28 * powder} Q ${TANK_W - 30} ${CUT_Y + 26} ${TANK_W - 12} ${CUT_Y} Q 0 ${CUT_Y - 26} ${-TANK_W + 12} ${CUT_Y} Z`} fill={POWDER} stroke={POWDER_D} strokeWidth={4} />
      {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-70 + 24 * i} cy={CUT_Y + 4 * sn(i * 2.1)} r={9 + 5 * rnd(i + 3)} fill={POWDER_D} opacity={0.7} />)}
    </g>}
    <g transform={`translate(${170 * cut} ${-lift}) rotate(${tilt} 0 ${CUT_Y})`}>
      <g clipPath="url(#tk-hi)">{shell}</g>{top}
      <ellipse cx={0} cy={CUT_Y} rx={TANK_W - 4} ry={30} fill="#3A3F45" stroke={INK} strokeWidth={6} />
      {powder > 0 && <ellipse cx={0} cy={CUT_Y - 4} rx={TANK_W - 30} ry={16} fill={POWDER} opacity={clamp(powder * 1.5)} />}
    </g>
  </g>;
};

// ---------- the scale (origin = bottom centre; platform top at y -250; dial centre at y -125) ----------
// k: needle 0 (EMPTY, left) .. 1 (FULL, right); glow: the FULL mark lights up
export const SCALE_TOP = -250;
export const Scale: React.FC<{ s?: number; k: number; glow?: number }> = ({ s = 1, k, glow = 0 }) => {
  const a = (-150 + 120 * clamp(k, -0.1, 1.1)) * Math.PI / 180;
  return <g transform={`scale(${s})`}>
    <path d="M-260 0 Q -270 -10 -250 -20 L -210 -230 H 210 L 250 -20 Q 270 -10 260 0 Z" fill="#3E5A6E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-200 -210 L -232 -40" stroke="#5E7E94" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
    <rect x={-240} y={-270} width={480} height={40} rx={14} fill={STEEL_L} stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={-125} r={92} fill="#F4F0E6" stroke={INK} strokeWidth={7} />
    <path d="M-66 -125 A 66 66 0 0 1 66 -125" stroke="#C9C1AF" strokeWidth={10} fill="none" />
    <Tx x={-40} y={-84} size={17} w={900} c="#5E646C">EMPTY</Tx>
    {glow > 0 && <circle cx={56} cy={-170} r={26} fill="#FFE27A" opacity={0.8 * glow} />}
    <Tx x={42} y={-84} size={19} w={900} c={glow > 0.3 ? RED : "#5E646C"}>FULL</Tx>
    <path d={`M0 -125 L ${76 * cs(a)} ${-125 + 76 * sn(a)}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={-125} r={12} fill={INK} />
  </g>;
};

// ---------- powder ----------
// a stream of white flakes falling from (x,y) down by len; k = flow amount 0..1 (t animates the flakes)
export const Trickle: React.FC<{ x: number; y: number; len: number; k: number; t: number }> = ({ x, y, len, k, t }) => k <= 0 ? null : <g opacity={clamp(k * 2)}>
  {Array.from({ length: 16 }).map((_, i) => { const f = ((t * 0.035 + rnd(i * 1.7)) % 1), r = 6 + 6 * rnd(i + 9);
    return <circle key={i} cx={x + 18 * sn(i * 2.3 + t * 0.05) * f} cy={y + len * f} r={r * (0.6 + 0.4 * k)} fill={POWDER} stroke={POWDER_D} strokeWidth={2} />; })}
</g>;
export const PowderPile: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d={`M${-150 * k - 30} 0 Q ${-60 * k} ${-90 * k - 10} 0 ${-110 * k - 12} Q ${60 * k} ${-90 * k - 10} ${150 * k + 30} 0 Z`} fill={POWDER} stroke={POWDER_D} strokeWidth={5} strokeLinejoin="round" />
  <path d={`M${-60 * k} ${-50 * k} Q 0 ${-90 * k} ${40 * k} ${-70 * k}`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
</g>;

// ---------- the hacksaw (origin = middle of the blade; rot in degrees) ----------
export const Hacksaw: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-200 0 V -100 Q -200 -120 -180 -120 H 170 Q 190 -120 190 -100 V 0" stroke={INK} strokeWidth={24} fill="none" strokeLinejoin="round" />
  <path d="M-200 0 V -100 Q -200 -120 -180 -120 H 170 Q 190 -120 190 -100 V 0" stroke={STEEL_D} strokeWidth={13} fill="none" strokeLinejoin="round" />
  <rect x={-210} y={-12} width={410} height={24} rx={6} fill={STEEL_L} stroke={INK} strokeWidth={5} />
  <path d={`M-200 12 ${Array.from({ length: 20 }).map((_, i) => `L ${-195 + i * 20} 24 L ${-185 + i * 20} 12`).join(" ")}`} fill="none" stroke={INK} strokeWidth={3} />
  <path d="M190 -10 Q 250 -20 270 30 Q 280 70 240 80 Q 200 80 196 30 Z" fill="#7A4A2E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
</g>;

// ---------- molecules: loose gas bubbles (k = 0) lock into one solid chain (k = 1). Origin = centre ----------
export const Chain: React.FC<{ k: number; t: number; s?: number }> = ({ k, t, s = 1 }) => {
  const n = 6, q = clamp(k);
  const P = Array.from({ length: n }).map((_, i) => {
    const fx = -300 + 600 * rnd(i * 3.1) + 40 * sn(t * 0.05 + i), fy = -260 + 520 * rnd(i * 5.7) + 40 * cs(t * 0.04 + i * 2);
    const cx = -300 + 120 * i, cy = 30 * (i % 2 ? 1 : -1);
    return [fx + (cx - fx) * q, fy + (cy - fy) * q];
  });
  return <g transform={`scale(${s})`}>
    {q > 0.6 && P.slice(1).map(([x, y], i) => <path key={i} d={`M${P[i][0]} ${P[i][1]} L ${x} ${y}`} stroke={INK} strokeWidth={14} opacity={(q - 0.6) / 0.4} strokeLinecap="round" />)}
    {P.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
      {[-1, 1].map((d) => <g key={d}><path d={`M0 0 L ${d * 34} ${-48}`} stroke={INK} strokeWidth={8} /><circle cx={d * 34} cy={-52} r={24} fill={GREEN} stroke={INK} strokeWidth={5} /></g>)}
      {[-1, 1].map((d) => <g key={`b${d}`}><path d={`M0 0 L ${d * 34} 48`} stroke={INK} strokeWidth={8} /><circle cx={d * 34} cy={52} r={24} fill={GREEN} stroke={INK} strokeWidth={5} /></g>)}
      <circle r={38} fill="#4A4E56" stroke={INK} strokeWidth={6} /><Tx x={0} y={11} size={32} w={900} c="#FFFFFF">C</Tx>
    </g>)}
  </g>;
};

// ---------- what can't hurt it ----------
// a block of the white stuff (origin = bottom centre)
export const Block: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-200 0 V -110 Q -200 -130 -180 -130 H 180 Q 200 -130 200 -110 V 0 Z" fill={POWDER} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M-200 -130 L -150 -170 H 230 L 200 -130 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M200 0 L 230 -40 V -170 L 200 -130 Z" fill={POWDER_D} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-170 -150 H 120" stroke="#FFFFFF" strokeWidth={8} opacity={0.9} strokeLinecap="round" />
</g>;
export const Egg: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-110 10 Q -130 -50 -70 -66 Q -40 -100 20 -80 Q 90 -90 110 -40 Q 140 10 90 40 Q 40 70 -20 56 Q -90 60 -110 10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <circle cx={-6} cy={-16} r={38} fill="#FFC23A" stroke={INK} strokeWidth={5} /><circle cx={-18} cy={-28} r={10} fill="#FFFFFF" opacity={0.8} />
</g>;
// a falling acid drop (k 0..1 falls from y-400 to y), then a little fizz ring that fades (k 1..2)
export const AcidDrop: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 || k >= 2 ? null : k < 1
  ? <path transform={`translate(${x} ${y - 400 * (1 - k * k)})`} d="M0 -30 Q 22 0 18 12 Q 12 28 0 28 Q -12 28 -18 12 Q -22 0 0 -30 Z" fill="#8FE36A" stroke={INK} strokeWidth={4} />
  : <g transform={`translate(${x} ${y})`} opacity={2 - k}>{[0, 1, 2].map((i) => <circle key={i} cx={-30 + 30 * i} cy={-14 - 30 * (k - 1) * (1 + i % 2)} r={8 + 4 * (k - 1)} fill="none" stroke="#8FE36A" strokeWidth={4} />)}</g>;
export const Dropper: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-12 0 L -16 -160 H 16 L 12 0 Q 0 20 -12 0 Z" fill="#DDEEFF" opacity={0.8} stroke={INK} strokeWidth={4} />
  <path d="M-26 -160 Q -30 -240 0 -244 Q 30 -240 26 -160 Z" fill={RED} stroke={INK} strokeWidth={5} />
</g>;
export const Flame: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.06 * sn(t * 0.7))} ${s * (1 + 0.1 * sn(t * 0.9 + 1))})`}>
  <path d="M0 0 Q -70 -20 -60 -90 Q -50 -150 0 -220 Q 20 -160 50 -130 Q 80 -80 60 -30 Q 40 0 0 0 Z" fill="#FF8A2A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M0 -10 Q -34 -20 -28 -70 Q -20 -110 4 -140 Q 16 -100 32 -80 Q 44 -40 24 -18 Q 12 -8 0 -10 Z" fill="#FFE27A" />
</g>;
export const Burner: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-70 0 Q -80 -20 -60 -30 H 60 Q 80 -20 70 0 Z" fill={STEEL_D} stroke={INK} strokeWidth={5} />
  <rect x={-18} y={-170} width={36} height={145} rx={6} fill={BRASSC} stroke={INK} strokeWidth={5} />
</g>;

// ---------- the frying pan (seen from above at a slant; origin = pan centre) ----------
// coat 0..1: the white-grey non-stick coat spreads; logo 0..1: the TEFAL name stamps on the handle
export const FryingPan: React.FC<{ s?: number; coat?: number; logo?: number; rot?: number }> = ({ s = 1, coat = 1, logo = 0, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M200 -10 L 470 -40 Q 500 -42 500 -14 Q 500 12 470 14 L 200 30 Z" fill="#2A2016" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <ellipse cx={0} cy={0} rx={240} ry={150} fill={PAN} stroke={INK} strokeWidth={8} />
  <ellipse cx={0} cy={10} rx={200} ry={118} fill="#1E2126" />
  {coat > 0 && <ellipse cx={0} cy={10} rx={200 * clamp(coat)} ry={118 * clamp(coat)} fill="#5E6670" />}
  {coat > 0 && <path d="M-120 -60 Q -20 -100 90 -70" stroke="#C9D0D7" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7 * clamp(coat)} />}
  {logo > 0 && <g transform={`translate(360 -12) scale(${clamp(logo)})`}><rect x={-80} y={-26} width={160} height={46} rx={10} fill={RED} stroke={INK} strokeWidth={4} /><Tx x={0} y={10} size={30} w={900} c="#FFFFFF">TEFAL</Tx></g>}
</g>;
export const Brush: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <rect x={-14} y={-220} width={28} height={160} rx={10} fill="#B0703A" stroke={INK} strokeWidth={5} />
  <rect x={-30} y={-70} width={60} height={30} rx={6} fill={STEEL_L} stroke={INK} strokeWidth={5} />
  <path d="M-30 -40 Q -36 20 -22 40 H 22 Q 36 20 30 -40 Z" fill="#C9C1AF" stroke={INK} strokeWidth={5} />
</g>;

// ---------- stamp, plant, fridge, kitchen ----------
export const SecretStamp: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(-10) scale(${s * (1 + 0.6 * Math.max(0, 1 - k * 1.4))})`} opacity={clamp(k * 2)}>
  <rect x={-300} y={-80} width={600} height={160} rx={18} fill="none" stroke={RED} strokeWidth={18} />
  <Tx x={0} y={30} size={88} w={900} c={RED}>TOP SECRET</Tx>
</g>;
// a dim wartime plant wall: big pipes with flanges; seal 0..1 lights white rings at the joints
export const Plant: React.FC<{ t: number; seal?: number }> = ({ t, seal = 0 }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#2E3A3C" />
  {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-300 + i * 200} y={-400} width={8} height={2720} fill="#253032" />)}
  {[700, 1150, 1600].map((py, r) => <g key={r}>
    <rect x={-400} y={py - 70} width={1880} height={140} fill="#7A8A8C" stroke={INK} strokeWidth={7} />
    <rect x={-400} y={py - 52} width={1880} height={26} fill="#A9B8BA" opacity={0.6} />
    {Array.from({ length: 4 }).map((_, i) => { const fx = -100 + i * 360 + (r % 2) * 180;
      return <g key={i}><rect x={fx - 26} y={py - 100} width={52} height={200} rx={10} fill="#5E6E70" stroke={INK} strokeWidth={6} />
        {seal > 0 && <rect x={fx - 8} y={py - 96} width={16} height={192} rx={6} fill="#FFFFFF" opacity={clamp(seal * 1.6 - i * 0.15)} />}</g>; })}
  </g>)}
  <g transform="translate(860 1150)"><circle r={60} fill="#F4F0E6" stroke={INK} strokeWidth={6} /><path d={`M0 0 L ${40 * sn(1 + 0.2 * sn(t * 0.05))} ${-40 * cs(1 + 0.2 * sn(t * 0.05))}`} stroke={RED} strokeWidth={6} strokeLinecap="round" /></g>
</g>;
// a 1930s "monitor top" fridge (origin = floor centre)
export const Fridge30: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  {[-110, 110].map((lx) => <path key={lx} d={`M${lx - 14} 0 L ${lx - 8} -70 H ${lx + 8} L ${lx + 14} 0 Z`} fill="#3A3A3E" stroke={INK} strokeWidth={5} />)}
  <rect x={-150} y={-560} width={300} height={500} rx={30} fill="#F7F5EE" stroke={INK} strokeWidth={7} />
  <path d="M-150 -330 H 150" stroke={INK} strokeWidth={5} /><rect x={104} y={-470} width={18} height={80} rx={8} fill={STEEL_L} stroke={INK} strokeWidth={4} />
  <path d="M-120 -530 Q -128 -400 -120 -360" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" />
  <ellipse cx={0} cy={-620} rx={110} ry={58} fill="#E3E0D6" stroke={INK} strokeWidth={6} />
  {[0, 1, 2].map((i) => <path key={i} d={`M-90 ${-640 + 18 * i} Q 0 ${-600 + 18 * i} 90 ${-640 + 18 * i}`} stroke="#B9B6AC" strokeWidth={5} fill="none" />)}
  <rect x={-40} y={-572} width={80} height={14} fill="#B9B6AC" stroke={INK} strokeWidth={4} />
</g>;
// today's kitchen: pale wall, tiles, grey counter, a black hob (origin-free background; counter top at y)
export const ModernKitchen: React.FC<{ t: number; y?: number }> = ({ t, y = 1400 }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#EEF1F2" />
  {Array.from({ length: 12 }).map((_, i) => Array.from({ length: 5 }).map((_, j) => <rect key={`${i}-${j}`} x={-300 + i * 150} y={y - 520 + j * 100} width={146} height={96} fill="#FFFFFF" stroke="#DCE2E4" strokeWidth={3} />))}
  <rect x={-400} y={-400} width={1880} height={500} fill="#C9D3D6" /><rect x={-400} y={90} width={1880} height={20} fill="#9AA6AA" />
  {[-200, 200, 600, 1000].map((cx) => <rect key={cx} x={cx} y={-300} width={360} height={360} rx={12} fill="#DDE4E6" stroke="#9AA6AA" strokeWidth={5} />)}
  <rect x={-400} y={y} width={1880} height={60} fill="#8C9599" stroke={INK} strokeWidth={6} />
  <rect x={-400} y={y + 60} width={1880} height={900} fill="#5A6E7A" />
  {[-300, 120, 540, 960].map((cx) => <g key={cx}><rect x={cx} y={y + 100} width={380} height={520} rx={10} fill="#6A808C" stroke={INK} strokeWidth={5} /><rect x={cx + 150} y={y + 140} width={80} height={14} rx={7} fill={STEEL_L} /></g>)}
  <rect x={180} y={y - 18} width={720} height={26} rx={8} fill="#1A1C20" stroke={INK} strokeWidth={5} />
  <circle cx={880} cy={260} r={6 + 2 * sn(t * 0.2)} fill="#FFFFFF" opacity={0} />
</g>;
