// Grampsake Short #8 "The Tin Knight": cast, props and sets (a burning brick building 1968, the smoky room inside, old Sam's flat
// 2018, the street with the fire truck and ambulance lights). No gore, no burns: smoke, orange glow, soot.
import React from "react";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";
import { Glow, GRANDPA, SH } from "./kit";
import { Moon, sm } from "./watch-sets";
import { MoBlur } from "./finish";
import type { V2 } from "./watch-sets";
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
const fr = (x: number) => x - Math.floor(x);

// ---------- cast ----------
export const SAM = K({ hair: "side", hairC: "#3A2A20", wear: { style: "shirt", c: "#E6DCC4", short: true, pants: "#4A4438", belt: "#3A2C22", shoe: "#2E241C", strap: true } });
export const LEO_KID = K({ hair: "cowlick", hairC: "#7A4A2A", wear: { style: "sweater", c: "#8AB0DA", check: "#E8EEF8", pants: "#8AB0DA", shoe: "#E8E0D0" } });
export const MOTHER = K({ hair: "bun", hairC: "#6A3E28", wear: { style: "cardigan", c: "#A86A5A", inner: "#F2E8D8", skirt: "#6A4A50", shoe: "#3A2C22", hat: "kerchief", hatC: "#E0C26A" } });
export const NEIGH_A = K({ hair: "side", hairC: "#2E2420", stache: true, wear: { style: "vest", c: "#5A4A3A", inner: "#E6DCC8", pants: "#4A4438", shoe: "#2A201A" } });
export const NEIGH_B = K({ hair: "bun", hairC: "#C9C5BE", wear: { style: "coat", c: "#5E7090", skirt: "#3E4A66", shoe: "#2A201A" } });
export const NEIGH_C = K({ hair: "cowlick", hairC: "#C8763A", wear: { style: "sweater", c: "#7A9A5A", pants: "#4A4A52", shoe: "#ECE8DE" } });
export const OLD_SAM = K({ ...GRANDPA, wear: { style: "cardigan", c: "#5A6A8E", inner: "#C8D2E4", pants: "#7A8AA8", shoe: "#3A2C22" } });
export const FIRE_LEO = K({ hair: "side", hairC: "#6A3E22", wear: { style: "hivis", c: "#B8933E", inner: "#3A3A40", pants: "#B8933E", boots: "#1A1A1E", belt: "#2A2A2E" } });
export const CAPT_LEO = K({ hair: "side", hairC: "#8E8780", wear: { style: "coat", c: "#2A3654", inner: "#E8E4DA", pants: "#2A2E3A", shoe: "#15161A" } });

// soot smudges on a face (head frame, face toward +x)
export const SOOT = <g fill="#2A2420" opacity={0.42}><ellipse cx={-6} cy={22} rx={12} ry={6} /><ellipse cx={36} cy={14} rx={8} ry={5} /><ellipse cx={18} cy={-34} rx={10} ry={4} /></g>;
// a black firefighter helmet (head frame, face toward +x): dome, the long back brim, a plain shield badge in front (no brigade name)
export const FireHelmet: React.FC<{ visor?: number }> = ({ visor = 0 }) => <g strokeLinejoin="round" transform="translate(0 -9)">
  <path d="M-70 -14 Q -72 -86 0 -92 Q 62 -90 70 -30 L 74 -16 Q 0 -30 -70 -14 Z" fill="#1E1E24" stroke={ink} strokeWidth={4.5} />
  <path d="M-70 -16 Q -110 -10 -122 14 Q -90 4 -64 4 Z" fill="#18181C" stroke={ink} strokeWidth={4} />
  <path d="M-4 -88 Q 10 -60 4 -28" fill="none" stroke="#3A3A44" strokeWidth={8} />
  <path d="M40 -76 L 64 -70 L 62 -46 Q 52 -36 46 -34 Q 38 -42 36 -52 Z" fill="#C9A24A" stroke={ink} strokeWidth={3} />
  <path d="M-40 -72 Q -20 -84 6 -84" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.25} strokeLinecap="round" />
  {visor > 0 && <path d={`M56 -30 Q 82 ${-26 + 40 * visor} 70 ${-10 + 50 * visor} L 56 ${-12 + 40 * visor} Z`} fill="#C8D8E8" opacity={0.45} stroke={ink} strokeWidth={2.5} />}
</g>;
// the helmet in a hand (held by the brim, upright)
export const HelmetHeld: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s}) translate(10 60)`}><FireHelmet /></g>;

// ---------- the hero object: a tiny tin knight (origin = his feet). melt 0..1 = the round shield sags and drips ----------
export const TinKnight: React.FC<{ s?: number; melt?: number; glint?: number; soot?: number; scorch?: number }> = ({ s = 1, melt = 0, glint = -1, soot = 0, scorch = 1 }) => { const m = melt;
  const tin = "#B8BCC4", tinD = "#8A8E98", tinL = "#E4E8EE";
  return <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={0} rx={26} ry={6} fill={tinD} stroke={ink} strokeWidth={2.6} />
    <path d="M-9 -2 L -7 -30 M 9 -2 L 7 -30" stroke={ink} strokeWidth={8} /><path d="M-9 -2 L -7 -30 M 9 -2 L 7 -30" stroke={tin} strokeWidth={4.5} />
    <path d="M-14 -30 L 14 -30 L 12 -66 L -12 -66 Z" fill="#3E5A9A" stroke={ink} strokeWidth={2.6} />
    <path d="M0 -62 V -36 M -8 -50 H 8" stroke="#E8C24A" strokeWidth={3} />
    <circle cx={0} cy={-80} r={13} fill={tin} stroke={ink} strokeWidth={2.6} />
    <path d="M-13 -80 Q 0 -98 13 -80" fill={tinL} stroke={ink} strokeWidth={2} /><path d="M-2 -84 H 12 M -2 -78 H 12" stroke={ink} strokeWidth={1.8} />
    <path d="M0 -93 Q 6 -106 -4 -112" fill="none" stroke="#C0463A" strokeWidth={4} />
    {/* sword, raised in the right hand */}
    <path d="M14 -58 L 22 -44" stroke={ink} strokeWidth={6} /><path d="M18 -50 L 30 -112" stroke={ink} strokeWidth={6} /><path d="M18 -50 L 30 -112" stroke={tinL} strokeWidth={3} />
    <path d="M10 -54 L 26 -48" stroke={ink} strokeWidth={4} />
    {/* the round shield on the left arm: melt makes it sag into a drip */}
    <path d={`M-30 ${-60 - 20} Q -6 ${-80} -8 ${-56} Q ${-10 + 2 * m} ${-36 + 18 * m} ${-20 - 2 * m} ${-32 + 22 * m} Q -26 ${-28 + 30 * m} ${-30 - 4 * m} ${-34 + 18 * m} Q -44 ${-40 + 10 * m} -46 -58 Q -46 -78 -30 -80 Z`} fill="#C9A24A" stroke={ink} strokeWidth={2.6} />
    {m > 0.2 && <path d={`M-22 ${-26 + 26 * m} q 3 ${10 * m} 0 ${16 * m}`} stroke="#C9A24A" strokeWidth={5} />}
    <path d="M-34 -70 Q -26 -76 -18 -70" fill="none" stroke="#FFF2C4" strokeWidth={2.4} opacity={0.8} />
    {m > 0.1 && <path d={`M-40 -60 Q -30 ${-50 + 6 * m} -16 -58`} fill="none" stroke="#6A4A20" strokeWidth={2} opacity={0.6 * m} />}
    {scorch > 0 && <path d={`M-40 -66 Q -30 -74 -22 -66 Q -16 -58 -24 ${-50 + 4 * m} Q -36 ${-46 + 4 * m} -42 -56 Z`} fill="#1E1814" opacity={0.8 * scorch} />}
    {soot > 0 && <g fill="#2A2420" opacity={0.35 * soot}><circle cx={-4} cy={-44} r={8} /><circle cx={6} cy={-82} r={5} /><circle cx={-34} cy={-50} r={6} /></g>}
    {glint >= 0 && glint <= 1 && <path d={`M${-12 + 24 * glint} -64 l 5 -12 l 5 12 l -5 4 Z`} fill="#FFFFFF" opacity={Math.sin(Math.PI * glint)} />}
  </g>; };

// ---------- props ----------
export const Axe: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M0 40 L 0 -150" stroke={ink} strokeWidth={14} strokeLinecap="round" /><path d="M0 40 L 0 -150" stroke="#9A6A3A" strokeWidth={8} strokeLinecap="round" />
  <path d="M-4 -150 L 46 -178 Q 62 -140 46 -104 L -4 -122 Z" fill="#C8CCD2" stroke={ink} strokeWidth={4} /><path d="M-4 -148 L -34 -140 L -34 -128 L -4 -124 Z" fill="#B03A2E" stroke={ink} strokeWidth={4} />
  <path d="M44 -170 Q 56 -140 44 -112" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.6} /></g>;
export const Bag: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-40 0 Q -44 -70 0 -72 Q 44 -70 40 0 Z" fill="#9A8A5A" stroke={ink} strokeWidth={4} />
  <path d="M-30 -50 Q 0 -60 30 -50 L 30 -30 Q 0 -40 -30 -30 Z" fill="#8A7A4A" stroke={ink} strokeWidth={3} /><path d="M-10 -10 H 10" stroke={ink} strokeWidth={2} opacity={0.4} /></g>;
// the brown jacket wrapped round little Leo (drawn in the carried child's frame: feet at 0,0, head up at about -300)
export const Wrap: React.FC = () => <g strokeLinejoin="round"><path d="M-44 -120 Q -68 -190 -50 -252 Q 0 -272 50 -252 Q 68 -190 44 -120 Q 0 -100 -44 -120 Z" fill="#7A5434" stroke={ink} strokeWidth={6} />
  <path d="M-46 -240 Q 0 -222 46 -240" fill="none" stroke="#5E3E24" strokeWidth={8} /><path d="M6 -230 L 0 -118" stroke={ink} strokeWidth={3} opacity={0.4} /><path d="M-30 -220 Q -40 -180 -30 -130" fill="none" stroke="#9A7454" strokeWidth={5} opacity={0.6} /></g>;
export const Stretcher: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 520 }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
  <path d={`M${-w / 2 + 30} 0 V 110 M${w / 2 - 30} 0 V 110`} stroke={ink} strokeWidth={10} /><circle cx={-w / 2 + 30} cy={120} r={16} fill="#2A2A30" stroke={ink} strokeWidth={4} /><circle cx={w / 2 - 30} cy={120} r={16} fill="#2A2A30" stroke={ink} strokeWidth={4} />
  <rect x={-w / 2} y={-20} width={w} height={34} rx={10} fill="#E8EEF4" stroke={ink} strokeWidth={5} /><path d={`M${-w / 2} 60 H ${w / 2}`} stroke="#9AA4B0" strokeWidth={8} /></g>;
// an ambulance stretcher (gurney) in side view, on the ground: mattress top at G - 190 s (about 0.8 m), 2 m long, scissor legs,
// four casters (two seen). cx = centre, s = the scale of the people beside it. Returns nothing else; lie the patient on top with lieY().
export const gurneyTop = (G: number, s: number) => G - 190 * s;
export const Gurney: React.FC<{ cx: number; G: number; s: number; id: string }> = ({ cx, G, s, id }) => { const L = 457 * s, yT = gurneyTop(G, s), th = 30 * s, fy = yT + th + 12 * s, by = G - 30 * s, r = 13 * s;
  const lx = cx - L * 0.34, rx = cx + L * 0.34;
  return <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={cx} cy={G - 2} rx={L * 0.5} ry={10 * s} fill="#000" opacity={0.35} />
    {/* scissor legs + base */}
    <path d={`M${lx} ${fy} L ${rx} ${by} M${rx} ${fy} L ${lx} ${by}`} stroke="#5C6470" strokeWidth={9 * s} /><path d={`M${lx} ${fy} L ${rx} ${by} M${rx} ${fy} L ${lx} ${by}`} stroke="#9AA3AE" strokeWidth={4 * s} />
    <circle cx={cx} cy={(fy + by) / 2} r={6 * s} fill="#5C6470" stroke={ink} strokeWidth={2.5 * s} />
    <rect x={lx - 26 * s} y={by - 7 * s} width={rx - lx + 52 * s} height={14 * s} rx={6 * s} fill="#7E8792" stroke={ink} strokeWidth={4 * s} />
    {[lx - 14 * s, rx + 14 * s].map((x, i) => <g key={i}><path d={`M${x} ${by} V ${G - 2 * r}`} stroke={ink} strokeWidth={5 * s} /><circle cx={x} cy={G - r} r={r} fill="#22242A" stroke={ink} strokeWidth={4 * s} /><circle cx={x} cy={G - r} r={r * 0.35} fill="#8A929C" /></g>)}
    {/* frame under the mattress, head end raised a little */}
    <rect x={cx - L / 2 + 6 * s} y={yT + th} width={L - 12 * s} height={13 * s} rx={5 * s} fill="#B4BCC6" stroke={ink} strokeWidth={4 * s} />
    <path d={`M${cx + L / 2 - 6 * s} ${yT + th + 6 * s} h ${22 * s} v ${-60 * s}`} fill="none" stroke="#9AA3AE" strokeWidth={7 * s} />
    <path d={`M${cx - L / 2 + 6 * s} ${yT + th + 6 * s} h ${-22 * s} v ${-60 * s}`} fill="none" stroke="#9AA3AE" strokeWidth={7 * s} />
    {/* mattress + pillow */}
    <rect x={cx - L / 2} y={yT} width={L} height={th} rx={12 * s} fill="#E4EAF0" stroke={ink} strokeWidth={5 * s} />
    <path d={`M${cx - L / 2 + 14 * s} ${yT + th * 0.62} H ${cx + L / 2 - 14 * s}`} stroke="#B8C2CC" strokeWidth={3 * s} />
    <path d={`M${cx - L / 2 + 10 * s} ${yT + 4 * s} Q ${cx - L / 2 + 14 * s} ${yT - 26 * s} ${cx - L / 2 + 70 * s} ${yT - 24 * s} Q ${cx - L / 2 + 110 * s} ${yT - 20 * s} ${cx - L / 2 + 112 * s} ${yT + 4 * s} Z`} fill="#F4F6F8" stroke={ink} strokeWidth={4 * s} />
    {/* strap across the legs */}
    <rect x={cx + L * 0.2} y={yT - 4 * s} width={22 * s} height={th + 8 * s} rx={4 * s} fill="#2E3440" stroke={ink} strokeWidth={3 * s} opacity={0.9} id={`${id}st`} />
  </g>; };
export const Blanket: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 360 }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2} 0 Q ${-w / 2 + 10} -56 ${-w / 4} -62 Q 0 -70 ${w / 2 - 20} -48 Q ${w / 2} -30 ${w / 2} 0 Z`} fill="#C0463A" stroke={ink} strokeWidth={5} strokeLinejoin="round" />;

// ---------- fire ----------
// a tongue of flame (origin = base). k = size
export const Flame: React.FC<{ t: number; k?: number; ph?: number; w?: number }> = ({ t, k = 1, ph = 0, w = 1 }) => { const h = 160 * k * (0.82 + 0.16 * sn(t * 0.45 + ph) + 0.08 * sn(t * 1.13 + ph * 2)), x = 10 * sn(t * 0.37 + ph) + 5 * sn(t * 0.91 + ph);
  const hs = (q: number) => h * (0.45 + 0.2 * sn(t * (0.7 + 0.1 * q) + ph + q * 2)), wisp = fr(t / 40 + ph * 0.3);
  return <g>
    <path d={`M${-56 * w} 0 Q ${-60 * w} ${-hs(1) * 0.5} ${-38 * w + x * 0.5} ${-hs(1)} Q ${-20 * w} ${-hs(1) * 0.5} ${-14 * w} ${-h * 0.25} Z`} fill="#E8501A" />
    <path d={`M${56 * w} 0 Q ${62 * w} ${-hs(2) * 0.5} ${40 * w + x * 0.6} ${-hs(2) * 0.9} Q ${22 * w} ${-hs(2) * 0.45} ${14 * w} ${-h * 0.2} Z`} fill="#E8501A" />
    <path d={`M${-50 * w} 0 Q ${-52 * w} ${-h * 0.5} ${x - 6 * w} ${-h * 0.82} Q ${x} ${-h * 0.92} ${x + 4} ${-h} Q ${x + 14 * w} ${-h * 0.7} ${30 * w} ${-h * 0.5} Q ${48 * w} ${-h * 0.3} ${50 * w} 0 Z`} fill="#FF6A1A" stroke="#C0401A" strokeWidth={3} />
    <path d={`M${x * 1.4} ${-h - 20 - 60 * wisp} q ${8 * w} -10 0 -22`} stroke="#FF9A3A" strokeWidth={8 * (1 - wisp)} fill="none" strokeLinecap="round" opacity={1 - wisp} />
    <path d={`M${-32 * w} 0 Q ${-28 * w} ${-h * 0.4} ${x * 0.6 + 4} ${-h * 0.72} Q ${30 * w} ${-h * 0.4} ${32 * w} 0 Z`} fill="#FFA22A" />
    <path d={`M${-14 * w} 0 Q ${-12 * w} ${-h * 0.25} ${x * 0.3} ${-h * 0.4} Q ${12 * w} ${-h * 0.25} ${14 * w} 0 Z`} fill="#FFF0B0" /></g>; };
export const FlameRow: React.FC<{ t: number; x0: number; x1: number; y: number; k?: number; n?: number; seed?: number }> = ({ t, x0, x1, y, k = 1, n = 7, seed = 1 }) =>
  <g>{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${x0 + ((x1 - x0) * (i + 0.5)) / n} ${y})`}><Flame t={t} k={k * (0.7 + 0.5 * fr(i * 0.37 * seed + 0.2))} ph={i * 1.9 + seed} w={0.8 + 0.4 * fr(i * 0.61)} /></g>)}</g>;
export const Sparks: React.FC<{ t: number; x0: number; x1: number; y: number; h?: number; n?: number; k?: number }> = ({ t, x0, x1, y, h = 900, n = 18, k = 1 }) =>
  <g opacity={k}>{Array.from({ length: n }).map((_, i) => { const q = fr(t / (70 + (i % 5) * 9) + i * 0.29), x = x0 + ((i * 131) % Math.max(1, x1 - x0)) + 40 * sn(q * 7 + i);
    return <circle key={i} cx={x} cy={y - h * q} r={4.5 * (1 - q) + 1.5} fill={i % 3 ? "#FFC05A" : "#FFE6A0"} opacity={1 - q} />; })}</g>;
// rolling smoke over the top of the frame (o = thickness)
export const SmokeRoof: React.FC<{ t: number; y: number; o?: number; c?: string; n?: number }> = ({ t, y, o = 1, c = "#3A3034", n = 9 }) =>
  <g opacity={o} filter="url(#kb28)">{Array.from({ length: n }).map((_, i) => { const x = fr(i / n + t / 1400) * 1700 - 300, r = 150 + 60 * sn(i * 2.1);
    return <circle key={i} cx={x} cy={y + 40 * sn(t * 0.01 + i)} r={r} fill={c} opacity={0.75} />; })}</g>;
// near-lens foreground fire: charred beams + irregular flames, softly blurred (depth)
export const FgFire: React.FC<{ t: number; y: number; seed?: number }> = ({ t, y, seed = 1 }) => <g filter="url(#kb10)">
  {[[-120, 40, -8], [520, 70, 6], [980, 30, -4]].map(([x, dy, a], i) => <g key={i} transform={`translate(${x} ${y + dy}) rotate(${a})`}><rect x={-260} y={-30} width={520} height={70} rx={14} fill="#1A100C" /><path d="M-240 -6 H 240" stroke="#FF6A1A" strokeWidth={4} opacity={0.5 + 0.3 * sn(t * 0.4 + i)} strokeDasharray="40 60" /></g>)}
  {Array.from({ length: 9 }).map((_, i) => { const x = -200 + ((i * 197 * seed) % 1500), k = 0.8 + 1.1 * fr(i * 0.53 * seed + 0.1); return <g key={i} transform={`translate(${x} ${y + 10 + 30 * fr(i * 0.71)})`}><Flame t={t} k={k} ph={i * 2.3 + seed} w={0.8 + 0.6 * fr(i * 0.37)} /></g>; })}
</g>;
// ember glow wash over a whole frame (screen blend)
export const FireWash: React.FC<{ t: number; k?: number; x?: number; y?: number; id: string }> = ({ t, k = 1, x = 540, y = 1300, id }) =>
  <g transform={`translate(${x} ${y})`}><Glow id={id} r={1300} c="#FF6A1A" o={(0.55 + 0.08 * sn(t * 0.5) + 0.05 * sn(t * 1.3)) * k} /></g>;

// ---------- sets ----------
const Stars: React.FC<{ n?: number }> = ({ n = 30 }) => <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={-300 + ((i * 7919) % 1700)} cy={-500 + ((i * 3571) % 900)} r={1.4 + (i % 3)} fill="#fff" opacity={0.25 + (i % 4) * 0.1} />)}</g>;
// a brick wall pattern inside a rect
const Bricks: React.FC<{ x: number; y: number; w: number; h: number; c?: string; id: string }> = ({ x, y, w, h, c = "#7A3A2E", id }) => <g>
  <defs><pattern id={`${id}br`} width={60} height={32} patternUnits="userSpaceOnUse"><rect width={60} height={32} fill={c} /><path d="M0 0 H60 M0 16 H60 M30 0 V16 M0 16 V32 M60 16 V32" stroke="#4A2018" strokeWidth={2.4} opacity={0.6} /></pattern></defs>
  <rect x={x} y={y} width={w} height={h} fill={`url(#${id}br)`} stroke={ink} strokeWidth={6} /></g>;
// 1968: the burning brick building at night. fire = window fire, door = the doorway fire, fall = the doorway collapses (0..1)
export const Street: React.FC<{ G: number; t: number; id: string; fire?: number; fall?: number; bx?: number }> = ({ G, t, id, fire = 1, fall = 0, bx = 300 }) => { const top = G - 1250, dw = 220, dx = bx + 180;
  const wins: V2[] = [[bx + 60, top + 130], [bx + 260, top + 130], [bx + 460, top + 130], [bx + 60, top + 520], [bx + 460, top + 520]];
  return <g>
    <defs><linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1528" /><stop offset="0.7" stopColor="#3A2440" /><stop offset="1" stopColor="#8A3A2A" /></linearGradient></defs>
    <rect x={-700} y={-900} width={2500} height={G + 900} fill={`url(#${id}sky)`} /><Stars n={24} /><Moon x={140} y={180} r={44} />
    {/* far rooftops */}
    <path d={`M-700 ${G - 700} H-120 V${G - 880} H60 V${G - 760} H200 V${G} H-700 Z M1100 ${G - 820} H1300 V${G - 700} H1800 V${G} H1100 Z`} fill="#1A1A2A" />
    <g transform={`translate(${bx + 330} ${top})`}><Glow id={`${id}top`} r={900} c="#FF6A1A" o={0.5 * fire} /></g>
    <SmokeRoof t={t} y={top - 220} o={0.85} c="#2A2228" />
    <Bricks x={bx} y={top} w={660} h={1250} id={id} />
    <path d={`M${bx - 20} ${top} H ${bx + 680} V ${top - 40} H ${bx - 20} Z`} fill="#3A2A2A" stroke={ink} strokeWidth={6} />
    {wins.map(([x, y], i) => <g key={i}><rect x={x} y={y} width={140} height={190} fill="#FF9A3A" stroke={ink} strokeWidth={6} />
      <rect x={x} y={y} width={140} height={190} fill="#FFE08A" opacity={0.35 + 0.3 * sn(t * 0.35 + i * 1.7)} />
      <g transform={`translate(${x + 70} ${y + 190})`}><Flame t={t} k={0.9 * fire} ph={i * 2} w={1.2} /></g>
      <path d={`M${x + 70} ${y} V ${y + 190} M${x} ${y + 95} H ${x + 140}`} stroke="#3A1A14" strokeWidth={8} />
      {Array.from({ length: 4 }).map((_, j) => { const q = fr(t / 160 + j * 0.25 + i * 0.13); return <circle filter="url(#kb20)" key={j} cx={x + 70 + 60 * q + 20 * sn(q * 5)} cy={y - 40 - 380 * q} r={40 + 90 * q} fill="#2E2630" opacity={0.6 * (1 - q)} />; })}</g>)}
    {/* the doorway: fire inside, and the lintel falling */}
    <rect x={dx} y={G - 400} width={dw} height={400} fill="#FF8A2A" stroke={ink} strokeWidth={7} />
    <rect x={dx} y={G - 400} width={dw} height={400} fill="#FFE08A" opacity={0.3 + 0.25 * sn(t * 0.5)} />
    <g transform={`translate(${dx + dw / 2} ${G})`}><Flame t={t} k={1.3 * fire} w={1.6} /></g>
    <g transform={`translate(${dx + dw / 2} ${G - 200})`}><Glow id={`${id}dg`} r={500} c="#FF7A2A" o={0.6 * fire} /></g>
    {fall > 0 && <g><g transform={`translate(${dx + dw / 2} ${G - 420 + 380 * sm(0, 0.4, fall)}) rotate(${-14 * sm(0, 0.4, fall)})`}><rect x={-150} y={-24} width={300} height={48} fill="#4A2E20" stroke={ink} strokeWidth={6} /><FlameRow t={t} x0={-140} x1={140} y={-20} k={0.4} n={4} /></g>
      {Array.from({ length: 10 }).map((_, i) => { const q = sm(0.1, 0.8, fall), a = -Math.PI * (0.1 + 0.8 * (i / 9)); return <rect key={i} x={dx + dw / 2 + Math.cos(a) * 340 * q - 14} y={G - 40 + Math.sin(a) * 300 * q + 260 * q * q - 10} width={28} height={18} fill="#7A3A2E" stroke={ink} strokeWidth={3} opacity={1 - sm(0.7, 1, fall)} />; })}
      <g transform={`translate(${dx + dw / 2} ${G - 60})`}><Glow id={`${id}bl`} r={600} c="#FFB040" o={0.8 * (1 - sm(0, 0.6, fall))} /></g></g>}
    {/* lamp post + cobbles */}
    <path d={`M${bx - 120} ${G} V ${G - 620}`} stroke={ink} strokeWidth={14} /><path d={`M${bx - 150} ${G - 620} H ${bx - 90} L ${bx - 100} ${G - 680} H ${bx - 140} Z`} fill="#E8D08A" stroke={ink} strokeWidth={5} />
    <rect x={-700} y={G} width={2500} height={1200} fill="#2E2A30" />
    {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={-600 + (i % 20) * 120 + (Math.floor(i / 20) % 2) * 60} cy={G + 40 + Math.floor(i / 20) * 90} rx={50} ry={16} fill="#3A3438" stroke="#1E1A20" strokeWidth={3} />)}
    <rect x={-700} y={G} width={2500} height={1200} fill="#FF6A1A" opacity={0.12 + 0.04 * sn(t * 0.5)} />
    <Sparks t={t} x0={bx} x1={bx + 660} y={top + 400} h={900} n={16} />
  </g>; };
// inside the burning room: orange smoke, a table, flames along the floor and up the walls. beam = the burning beam fall (0..1)
export const FireRoom: React.FC<{ G: number; t: number; id: string; beam?: number; k?: number; table?: boolean; bx?: number }> = ({ G, t, id, beam = -1, k = 1, table = true, bx = 300 }) => <g>
  <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1A1A" /><stop offset="0.6" stopColor="#6A3020" /><stop offset="1" stopColor="#A04A22" /></linearGradient></defs>
  <rect x={-700} y={-900} width={2500} height={G + 900} fill={`url(#${id}w)`} />
  {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-500 + i * 240} -800 V${G}`} stroke="#000" strokeWidth={18} opacity={0.12} />)}
  {/* a window with the night outside, a picture frame, wallpaper going */}
  <rect x={700} y={500} width={300} height={380} fill="#16284A" stroke="#2A1A14" strokeWidth={18} /><path d="M850 500 V880 M700 690 H1000" stroke="#2A1A14" strokeWidth={10} />
  <g transform="rotate(-7 205 600)"><path d="M150 620 L 205 590 L 260 620" fill="none" stroke="#2A1A14" strokeWidth={3} /><circle cx={205} cy={590} r={5} fill="#2A2A2A" />
    <rect x={120} y={620} width={170} height={130} fill="#6A4A2A" stroke={ink} strokeWidth={5} /><rect x={136} y={636} width={138} height={98} fill="#C8B48A" />
    <path d="M150 712 Q 180 670 205 700 Q 230 660 262 708 Z" fill="#7A8A6A" opacity={0.8} /><path d="M232 736 Q 262 720 274 690 V 734 Z" fill="#2A1A14" opacity={0.85} /></g>
  <rect x={-260} y={G - 700} width={300} height={700} fill="#2A1A14" opacity={0.55} /><rect x={-240} y={G - 680} width={260} height={680} fill="none" stroke="#3A2418" strokeWidth={14} />
  <FlameRow t={t} x0={-300} x1={260} y={G - 10} k={0.9 * k} n={5} seed={2} /><FlameRow t={t + 40} x0={900} x1={1500} y={G - 10} k={1.0 * k} n={5} seed={3} />
  <g transform={`translate(1000 ${G - 120})`}><Flame t={t} k={2.2 * k} ph={1} w={1.6} /></g><g transform={`translate(40 ${G - 60})`}><Flame t={t} k={1.8 * k} ph={3} w={1.4} /></g>
  <SmokeRoof t={t} y={60} o={0.9} c="#3A2A2A" n={10} /><SmokeRoof t={t + 500} y={300} o={0.55} c="#5A3A30" n={8} />
  {/* ceiling beam: hangs, then falls burning and crashes to the floor behind */}
  {beam >= 0 && (() => { const f = sm(0, 0.55, beam), y = 180 + (G - 260) * f * f, a = -8 + 30 * f, bounce = beam > 0.55 ? 30 * Math.exp(-(beam - 0.55) * 18) * sn((beam - 0.55) * 60) : 0;
    return <g><g transform={`translate(${bx} ${y - bounce}) rotate(${a})`}><rect x={-280} y={-34} width={560} height={68} fill="#4A2E20" stroke={ink} strokeWidth={7} /><path d="M-260 -10 H 260" stroke="#2A1A12" strokeWidth={5} /><FlameRow t={t} x0={-260} x1={260} y={-30} k={0.45} n={6} /></g>
      {beam > 0.55 && <Sparks t={t * 2} x0={bx - 300} x1={bx + 300} y={G - 40} h={500 * (1 - sm(0.55, 1, beam))} n={18} />}</g>; })()}
  {table && <g transform={`translate(560 ${G})`} strokeLinejoin="round"><rect x={-260} y={-220} width={520} height={34} fill="#6A4430" stroke={ink} strokeWidth={6} />
    <path d="M-230 -186 V0 M230 -186 V0 M-200 -186 V-10 M200 -186 V-10" stroke={ink} strokeWidth={16} /><path d="M-230 -186 V0 M230 -186 V0" stroke="#5A3A26" strokeWidth={9} />
    <path d="M-280 -250 Q -200 -270 -150 -224 H 230 Q 290 -270 290 -220" fill="#E8DCC4" stroke={ink} strokeWidth={5} opacity={0.95} /></g>}
  <rect x={-700} y={G - 40} width={2500} height={40} fill="#4A2A1C" stroke={ink} strokeWidth={4} />
  <rect x={-700} y={G} width={2500} height={1200} fill="#3A2420" /><path d={`M-700 ${G} H1800`} stroke="#5A3A2A" strokeWidth={8} />
  {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-700 ${G + 40 + i * i * 22} H1800`} stroke="#24140E" strokeWidth={3} opacity={0.6} />)}
  {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-600 + i * 170} ${G} L ${-900 + i * 240} ${G + 900}`} stroke="#24140E" strokeWidth={3} opacity={0.4} />)}
  <rect x={-700} y={-900} width={2500} height={3200} fill="#FF7A2A" opacity={0.08 + 0.04 * sn(t * 0.45)} />
  <Sparks t={t} x0={-100} x1={1200} y={G} h={1200} n={20} k={0.8} />
</g>;
// 2018: old Sam's small flat at night. smoke = smoke under the door (0..1), burn = the room going orange (0..1), door = broken in (0..1)
export const Flat: React.FC<{ G: number; t: number; id: string; smoke?: number; burn?: number; door?: number; dx?: number }> = ({ G, t, id, smoke = 0, burn = 0, door = 0, dx = 760 }) => { const dw = 260, dh = 640;
  return <g>
    <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141C30" /><stop offset="1" stopColor="#24304A" /></linearGradient></defs>
    <rect x={-700} y={-900} width={2500} height={G + 900} fill={`url(#${id}w)`} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-500 + i * 130} -900 V${G}`} stroke="#FFFFFF" strokeWidth={12} opacity={0.025} />)}
    <rect x={60} y={420} width={330} height={420} fill="#0B1528" stroke="#3A3046" strokeWidth={18} /><Moon x={260} y={540} r={40} /><path d="M225 420 V840 M60 630 H390" stroke="#3A3046" strokeWidth={10} />
    <rect x={-700} y={G - 150} width={2500} height={16} fill="#2C3450" />
    {/* the door */}
    <rect x={dx - 20} y={G - dh - 20} width={dw + 40} height={dh + 20} fill="#3A3046" stroke={ink} strokeWidth={6} />
    {door < 0.5 ? <g><rect x={dx} y={G - dh} width={dw} height={dh} fill="#5A4636" stroke={ink} strokeWidth={5} /><circle cx={dx + dw - 36} cy={G - 320} r={10} fill="#C9A24A" stroke={ink} strokeWidth={3} />
      <rect x={dx + 30} y={G - dh + 40} width={dw - 60} height={220} fill="none" stroke="#4A3828" strokeWidth={6} /><rect x={dx + 30} y={G - 340} width={dw - 60} height={260} fill="none" stroke="#4A3828" strokeWidth={6} />
      {door > 0 && <path d={`M${dx + 140} ${G - 380} l 40 -60 l 20 50 l 30 -20 l -20 70 Z`} fill="#FF9A3A" stroke={ink} strokeWidth={4} />}
      {burn > 0 && <rect x={dx} y={G - dh} width={dw} height={dh} fill="#FF6A1A" opacity={0.35 * burn * (0.8 + 0.2 * sn(t * 0.6))} />}</g>
      : <g><rect x={dx} y={G - dh} width={dw} height={dh} fill="#FF8A2A" /><rect x={dx} y={G - dh} width={dw} height={dh} fill="#FFE08A" opacity={0.3 + 0.2 * sn(t * 0.5)} />
        <g transform={`translate(${dx + dw / 2} ${G})`}><Flame t={t} k={1.6} w={1.8} /></g>
        <path d={`M${dx} ${G - dh} L ${dx - 90} ${G - dh + 30} L ${dx - 100} ${G + 10} L ${dx} ${G}`} fill="#5A4636" stroke={ink} strokeWidth={5} />
        <path d={`M${dx + dw - 40} ${G - dh + 50} l 30 70 M${dx + 40} ${G - 200} l -30 50`} stroke="#3A2A1E" strokeWidth={10} /></g>}
    <g transform={`translate(${dx + dw / 2} ${G - 10})`}><Glow id={`${id}dg`} r={300 + 500 * burn} c="#FF6A1A" o={0.7 * Math.max(smoke * 0.5, burn)} /></g>
    {/* smoke curling in under the door, rolling along the floor and up */}
    {smoke > 0 && <g filter="url(#kb20)">{Array.from({ length: 12 }).map((_, i) => { const q = fr(t / 200 + i / 12), x = dx + dw / 2 - (80 + 700 * q) * (i % 2 ? 1 : 0.7), y = G - 20 - 40 * q - 500 * q * q * smoke;
      return <circle key={i} cx={x + 30 * sn(q * 6 + i)} cy={y} r={30 + 120 * q} fill="#4A4448" opacity={0.7 * (1 - q) * smoke} />; })}</g>}
    {burn > 0 && <SmokeRoof t={t} y={80} o={0.85 * burn} c="#3A3034" />}
    <rect x={-700} y={G} width={2500} height={1200} fill="#2A2230" /><path d={`M-700 ${G} H1800`} stroke="#3E3246" strokeWidth={8} />
    {burn > 0 && <rect x={-700} y={-900} width={2500} height={3200} fill="#FF6A1A" opacity={0.18 * burn * (0.85 + 0.15 * sn(t * 0.5))} />}
  </g>; };
// the fire truck (side view, no names or numbers); origin = rear wheel line on the ground at x
// a full-size fire engine, side view (origin = ground under its middle; the cab faces +x, dir -1 turns it round). ~8.5 m long, 3.1 m tall
// against a 1.75 m man (~400 px at s 1). dist = how far it has rolled (turns the wheels, no sliding tyres), pitch = body tilt in degrees
// (+ = nose dips when braking, - = squats when pulling away), bob = suspension bounce from the road
export const Truck: React.FC<{ x: number; G: number; t: number; dist?: number; pitch?: number; dir?: number; s?: number; id?: string; v?: number }> = ({ x, G, t, dist = 0, pitch = 0, dir = -1, s = 1, id = "tk", v = 0 }) => {
  const R = 118, rot = (dist / (R * s)) * (180 / Math.PI), bob = 3 * sn(dist * 0.045) * Math.min(1, Math.abs(dist) / 200), on = (k: number) => (Math.floor(t / 7 + k) % 2 === 0 ? 1 : 0.18);
  const Wheel = ({ cx }: { cx: number }) => <g transform={`translate(${cx} ${-R})`}>
    <circle r={R} fill="#17171B" stroke={ink} strokeWidth={6} /><circle r={R - 20} fill="none" stroke="#2A2A30" strokeWidth={6} />
    <g transform={`rotate(${rot})`}><circle r={62} fill="#B8BCC4" stroke={ink} strokeWidth={5} /><circle r={44} fill="#8A9098" stroke="#5A6068" strokeWidth={3} />
      {Array.from({ length: 8 }).map((_, i) => { const a = (i * 45 * Math.PI) / 180; return <circle key={i} cx={34 * Math.cos(a)} cy={34 * Math.sin(a)} r={5} fill="#D8DCE2" stroke="#4A5058" strokeWidth={2} />; })}
      <circle r={16} fill="#D8DCE2" stroke={ink} strokeWidth={3} /><path d="M-56 0 A 56 56 0 0 1 0 -56" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.35} /></g></g>;
  const arch = (cx: number) => `M${cx - R - 26} -70 V -150 A ${R + 26} ${R + 26} 0 0 1 ${cx + R + 26} -150 V -70`;
  // v = screen-space travel per frame: real motion blur along the road when it moves fast
  return <MoBlur id={`${id}mb`} v={[v, 0]}><g transform={`translate(${x} ${G}) scale(${dir * s} ${s})`} strokeLinejoin="round">
    <defs><linearGradient id={`${id}red`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8463A" /><stop offset="0.55" stopColor="#B32E24" /><stop offset="1" stopColor="#7E1C16" /></linearGradient>
      <linearGradient id={`${id}gl`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9FB6D2" /><stop offset="1" stopColor="#3A4A62" /></linearGradient></defs>
    <ellipse cx={0} cy={4} rx={980} ry={22} fill="#000" opacity={0.35} />
    <g transform={`translate(0 ${-bob}) rotate(${pitch} 0 -200)`}>
      {/* chassis rail + rear step */}
      <rect x={-905} y={-120} width={1700} height={40} fill="#26262C" stroke={ink} strokeWidth={5} />
      {/* body: equipment lockers with roller shutters */}
      <path d={`M-900 -650 H 300 V -110 H ${-480 + R + 26} V -150 A ${R + 26} ${R + 26} 0 0 0 ${-480 - R - 26} -150 V -110 H -900 Z`} fill={`url(#${id}red)`} stroke={ink} strokeWidth={7} />
      {[[-880, -660], [-650, -430], [-300, -80], [90, 290]].map(([a, b], i) => <g key={i}><rect x={a} y={-620} width={b - a} height={i === 1 ? 300 : 420} rx={6} fill="#C9CDD4" stroke={ink} strokeWidth={5} />
        {Array.from({ length: i === 1 ? 11 : 15 }).map((_, j) => <path key={j} d={`M${a + 6} ${-600 + j * 27} H ${b - 6}`} stroke="#8E949C" strokeWidth={4} />)}
        <rect x={(a + b) / 2 - 26} y={i === 1 ? -334 : -214} width={52} height={12} rx={5} fill="#5A6068" /></g>)}
      <path d="M-900 -250 H 300 M -900 -232 H 300" stroke="#F4F0DC" strokeWidth={14} /><path d="M-900 -241 H 300" stroke="#E8C23A" strokeWidth={6} />
      <g transform={`translate(-20 -160) scale(${dir} 1)`}><text x={0} y={0} fontFamily="Arial, sans-serif" fontWeight={900} fontSize={54} fill="#F4F0DC" letterSpacing={6} textAnchor="middle" stroke={ink} strokeWidth={2}>FIRE RESCUE</text></g>
      {/* rear lights + rear step */}
      <rect x={-912} y={-560} width={16} height={60} rx={4} fill="#FF2A1A" stroke={ink} strokeWidth={3} /><rect x={-912} y={-480} width={16} height={34} rx={4} fill="#FFB02A" stroke={ink} strokeWidth={3} />
      {/* ladder on the roof, resting on a support over the cab */}
      <path d="M-860 -650 V -690 M 150 -650 V -690 M 560 -735 V -768" stroke="#5A6068" strokeWidth={14} />
      <g><path d="M-900 -690 L 640 -770 M -900 -720 L 640 -800" stroke="#C9CDD4" strokeWidth={12} strokeLinecap="round" />
        {Array.from({ length: 22 }).map((_, j) => { const x2 = -880 + j * 70, y2 = -690 - (80 * (x2 + 900)) / 1540; return <path key={j} d={`M${x2} ${y2} V ${y2 - 30}`} stroke="#9AA0A8" strokeWidth={6} />; })}</g>
      {/* cab */}
      <path d={`M300 -700 H 700 Q 760 -700 772 -640 L 800 -300 V -110 H ${560 + R + 26} V -150 A ${R + 26} ${R + 26} 0 0 0 ${560 - R - 26} -150 V -110 H 300 Z`} fill={`url(#${id}red)`} stroke={ink} strokeWidth={7} />
      <path d="M318 -680 H 500 V -470 H 318 Z" fill={`url(#${id}gl)`} stroke={ink} strokeWidth={5} /><path d="M520 -680 H 700 Q 740 -680 748 -630 L 762 -470 H 520 Z" fill={`url(#${id}gl)`} stroke={ink} strokeWidth={5} />
      <g opacity={0.85}><circle cx={640} cy={-560} r={34} fill="#1A1E2A" /><path d="M596 -470 Q 600 -520 640 -526 Q 680 -520 690 -470 Z" fill="#1A1E2A" /><path d="M612 -600 Q 640 -628 668 -600" fill="#3A2A1E" />
        <circle cx={410} cy={-556} r={30} fill="#1A1E2A" /><path d="M372 -470 Q 376 -514 410 -520 Q 446 -514 452 -470 Z" fill="#1A1E2A" /></g>
      <path d="M330 -660 L 400 -680 M 540 -660 L 640 -680" stroke="#FFFFFF" strokeWidth={6} opacity={0.3} />
      <path d="M510 -700 V -110 M 300 -460 H 800" stroke={ink} strokeWidth={4} opacity={0.6} /><rect x={440} y={-440} width={44} height={12} rx={5} fill="#D8DCE2" stroke={ink} strokeWidth={2} /><rect x={650} y={-440} width={44} height={12} rx={5} fill="#D8DCE2" stroke={ink} strokeWidth={2} />
      <path d="M330 -250 H 790 M 330 -232 H 790" stroke="#F4F0DC" strokeWidth={14} /><path d="M330 -241 H 790" stroke="#E8C23A" strokeWidth={6} />
      {/* steps, mirror, bumper, headlight */}
      <rect x={330} y={-140} width={160} height={22} fill="#C9CDD4" stroke={ink} strokeWidth={4} />
      <path d="M770 -640 L 830 -660 V -520" stroke="#26262C" strokeWidth={8} fill="none" /><rect x={818} y={-620} width={26} height={110} rx={6} fill="#26262C" stroke={ink} strokeWidth={4} />
      <rect x={790} y={-150} width={60} height={70} rx={8} fill="#C9CDD4" stroke={ink} strokeWidth={5} />
      <rect x={784} y={-330} width={30} height={56} rx={8} fill="#FFF4C8" stroke={ink} strokeWidth={4} /><rect x={790} y={-264} width={20} height={24} rx={5} fill="#FFB02A" stroke={ink} strokeWidth={3} />
      <g transform="translate(814 -302)"><Glow id={`${id}hl`} r={220} c="#FFF4C8" o={0.45} /></g>
      {/* light bar: red / white rotating beacons */}
      <rect x={330} y={-736} width={370} height={36} rx={14} fill="#2A2A30" stroke={ink} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={344 + i * 70} y={-732} width={56} height={28} rx={10} fill={i % 2 ? "#F4F4FF" : "#FF2A1A"} opacity={on(i % 2 ? 0 : 1)} />
        <g transform={`translate(${372 + i * 70} -718)`}><Glow id={`${id}lb${i}`} r={170} c={i % 2 ? "#E8EEFF" : "#FF2A1A"} o={0.55 * on(i % 2 ? 0 : 1)} /></g></g>)}
      <path d={arch(560)} fill="#141418" /><path d={arch(-480)} fill="#141418" />
    </g>
    <Wheel cx={560} /><Wheel cx={-480} />
    <path d={`M${560 - R - 30} ${-R - 28 - bob} A ${R + 30} ${R + 30} 0 0 1 ${560 + R + 30} ${-R - 28 - bob}`} fill="none" stroke="#26262C" strokeWidth={14} />
    <path d={`M${-480 - R - 30} ${-R - 28 - bob} A ${R + 30} ${R + 30} 0 0 1 ${-480 + R + 30} ${-R - 28 - bob}`} fill="none" stroke="#26262C" strokeWidth={14} />
  </g></MoBlur>; };
// 2018 outside: the building alight behind, the fire truck and ambulance lights flashing red / blue
export const Street18: React.FC<{ G: number; t: number; id: string; tx?: number; pitch?: number; vx?: number }> = ({ G, t, id, tx = 0, pitch = 0, vx = 0 }) => { const red = 0.5 + 0.5 * sn(t * 0.32), blue = 0.5 + 0.5 * sn(t * 0.32 + Math.PI);
  return <g>
    <defs><linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1528" /><stop offset="1" stopColor="#3A2A44" /></linearGradient></defs>
    <rect x={-700} y={-900} width={2500} height={G + 900} fill={`url(#${id}sky)`} /><Stars n={20} />
    <rect x={-300} y={G - 1100} width={700} height={1100} fill="#3A3448" stroke={ink} strokeWidth={6} />
    {[[-220, G - 1000], [60, G - 1000], [-220, G - 700], [60, G - 700]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={140} height={180} fill={i === 1 ? "#FF9A3A" : "#2A2E44"} stroke={ink} strokeWidth={6} />
      {i === 1 && <g transform={`translate(${x + 70} ${y + 180})`}><Flame t={t} k={0.8} w={1.1} /></g>}</g>)}
    <SmokeRoof t={t} y={G - 1300} o={0.7} c="#2A2830" n={6} />
    <Truck x={900 + tx} G={G} t={t} dist={-tx} pitch={pitch} dir={-1} id={`${id}t`} v={vx} />
    <g transform={`translate(${385 + tx} ${G - 718})`}><Glow id={`${id}r`} r={700} c="#FF2A2A" o={0.35 * red} /></g>
    <g transform={`translate(160 ${G - 380})`}><Glow id={`${id}b`} r={700} c="#3A6AFF" o={0.45 * blue} /></g>
    <rect x={-700} y={G} width={2500} height={1200} fill="#24222C" /><path d={`M-700 ${G + 90} H1800`} stroke="#F2F2E8" strokeWidth={6} strokeDasharray="60 50" opacity={0.3} />
    <rect x={-700} y={-900} width={2500} height={3200} fill="#3A6AFF" opacity={0.06 * blue} /><rect x={-700} y={-900} width={2500} height={3200} fill="#FF2A2A" opacity={0.06 * red} />
  </g>; };

// ===================== v2 props and sets =====================
// old Sam's flat layout (2008), the same in every shot: window 60-390, curtain 300-400, heater at 330, armchair at 680 (the knight on its right arm), door at 1180
export const FL = { heater: 330, curtL: 300, curtW: 100, chair: 680, door: 1180, s: 1.3 } as const;
// the knight's place on the right armrest of old Sam's chair (world)
export const ARM_K: V2 = [680 + 186 * 1.3, 1500 - 232 * 1.3 - 2];
// an old electric bar heater (origin = floor centre). g = how hot the bars glow (0..1)
export const Heater: React.FC<{ x: number; G: number; t: number; g?: number; s?: number }> = ({ x, G, t, g = 1, s = 1 }) => { const f = g * (0.85 + 0.15 * sn(t * 0.21));
  return <g transform={`translate(${x} ${G}) scale(${s})`} strokeLinejoin="round">
    <path d="M-62 0 V -10 M 62 0 V -10" stroke={ink} strokeWidth={10} />
    <rect x={-78} y={-150} width={156} height={140} rx={12} fill="#CBBE9C" stroke={ink} strokeWidth={6} />
    <rect x={-64} y={-136} width={128} height={98} rx={6} fill="#3A2A22" stroke={ink} strokeWidth={4} />
    {[-118, -98, -78, -58].map((y, i) => <g key={i}><path d={`M-56 ${y} H 56`} stroke="#5A2A1A" strokeWidth={10} strokeLinecap="round" />
      <path d={`M-56 ${y} H 56`} stroke="#FF5A2A" strokeWidth={7} strokeLinecap="round" opacity={f} /><path d={`M-50 ${y} H 50`} stroke="#FFC07A" strokeWidth={2.5} opacity={f * 0.8} /></g>)}
    {[-40, -20, 0, 20, 40].map((x2) => <path key={x2} d={`M${x2} -136 V -38`} stroke="#8A7A62" strokeWidth={3} />)}
    <circle cx={50} cy={-24} r={7} fill="#8A3A2A" stroke={ink} strokeWidth={2.5} /><path d="M-70 -146 Q 0 -156 70 -146" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.3} />
    <g transform="translate(0 -90)"><Glow id={`ht${x}`} r={260} c="#FF6A2A" o={0.45 * f} /></g></g>; };
// a long curtain on a rod (top-left at x, top). drift = how far the hem has swung right (px); burn 0..1 = flames climbing from the hem, fabric charring
export const Curtain: React.FC<{ x: number; top: number; G: number; w: number; t: number; drift?: number; burn?: number }> = ({ x, top, G, w, t, drift = 0, burn = 0 }) => { const h = G - 12 - top, sw = 6 * sn(t * 0.03) + drift;
  const edge = (k: number) => `${x + w + sw * k * k} ${top + h * k}`;
  return <g strokeLinejoin="round">
    <path d={`M${x - 30} ${top - 8} H ${x + w + 60}`} stroke="#6A5A44" strokeWidth={12} strokeLinecap="round" />
    <path d={`M${x} ${top} L ${x + sw * 0.3} ${top + h} L ${edge(1)} Q ${x + w + sw * 0.6} ${top + h * 0.5} ${x + w} ${top} Z`} fill="#8A4A4A" stroke={ink} strokeWidth={5} />
    {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${x + w * k} ${top + 4} Q ${x + w * k + sw * 0.4} ${top + h * 0.6} ${x + w * k + sw * 0.7} ${top + h - 4}`} stroke="#6A3434" strokeWidth={6} fill="none" opacity={0.7} />)}
    {burn > 0 && <g><path d={`M${x + sw * 0.3} ${top + h} L ${edge(1)} L ${x + w + sw * (1 - burn) ** 2} ${top + h * (1 - burn)} L ${x} ${top + h * (1 - burn)} Z`} fill="#1E1614" opacity={0.85} />
      <FlameRow t={t} x0={x - 10} x1={x + w + sw + 10} y={top + h * (1 - 0.8 * burn) + 60} k={0.5 + 1.1 * burn} n={3} seed={4} />
      <g transform={`translate(${x + w / 2} ${top + h * (1 - burn * 0.7)})`}><Glow id={`cb${x}`} r={500} c="#FF7A2A" o={0.6 * Math.min(1, burn * 2)} /></g></g>}
  </g>; };
// a small round side table (origin = floor centre)
export const SideTable: React.FC<{ x: number; G: number; children?: React.ReactNode }> = ({ x, G, children }) => <g transform={`translate(${x} ${G})`} strokeLinejoin="round">
  <path d="M-36 0 L -18 -200 M 36 0 L 18 -200" stroke={ink} strokeWidth={12} /><path d="M-36 0 L -18 -200 M 36 0 L 18 -200" stroke="#6A4A30" strokeWidth={6} />
  <ellipse cx={0} cy={-206} rx={70} ry={14} fill="#7A5638" stroke={ink} strokeWidth={5} /><g transform="translate(6 -208)">{children}</g></g>;
// a smoke alarm on the ceiling (origin = centre). on = the red light (0..1)
export const SmokeAlarm: React.FC<{ s?: number; on?: number }> = ({ s = 1, on = 0 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-80 -16 H 80 V 0 Q 80 26 0 30 Q -80 26 -80 0 Z" fill="#E8E4DA" stroke={ink} strokeWidth={5} />
  {[-40, -20, 0, 20, 40].map((x) => <path key={x} d={`M${x} 6 V 18`} stroke="#9A968C" strokeWidth={4} strokeLinecap="round" />)}
  <circle cx={56} cy={8} r={7} fill={on > 0.5 ? "#FF3A2A" : "#5A2A24"} stroke={ink} strokeWidth={2} />
  {on > 0.5 && <g transform="translate(56 8)"><Glow id="alm" r={70} c="#FF2A2A" o={0.8} /></g>}</g>;
// a 2000s cordless phone (origin = the grip, in the hand)
export const Phone: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s}) rotate(-20)`} strokeLinejoin="round">
  <rect x={-12} y={-70} width={24} height={86} rx={8} fill="#2A2C32" stroke={ink} strokeWidth={3.5} /><rect x={-7} y={-60} width={14} height={18} fill="#8AC0A0" />
  <path d="M8 -70 V -86" stroke={ink} strokeWidth={5} strokeLinecap="round" /></g>;
// a firefighter's torch (origin = the grip; it points along +x)
export const Torch: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <rect x={-24} y={-12} width={58} height={24} rx={5} fill="#2A2A2E" stroke={ink} strokeWidth={3.5} /><path d="M34 -16 L 52 -20 V 20 L 34 16 Z" fill="#3A3A40" stroke={ink} strokeWidth={3.5} />
  <path d="M52 -16 V 16" stroke="#FFF6D0" strokeWidth={5} /></g>;
// a soft cone of torch light from p, pointing at angle a (degrees), length L, half-angle w
export const Beam: React.FC<{ p: V2; a: number; L?: number; w?: number; o?: number; id: string }> = ({ p, a, L = 900, w = 14, o = 0.55, id }) => { const r = (a * Math.PI) / 180, r1 = ((a - w) * Math.PI) / 180, r2 = ((a + w) * Math.PI) / 180;
  return <g><defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={p[0]} y1={p[1]} x2={p[0] + L * Math.cos(r)} y2={p[1] + L * Math.sin(r)}><stop offset="0" stopColor="#FFF4C8" stopOpacity={o} /><stop offset="1" stopColor="#FFF4C8" stopOpacity={0} /></linearGradient></defs>
    <path d={`M${p[0]} ${p[1]} L ${p[0] + L * Math.cos(r1)} ${p[1] + L * Math.sin(r1)} L ${p[0] + L * Math.cos(r2)} ${p[1] + L * Math.sin(r2)} Z`} fill={`url(#${id})`} filter="url(#kb10)" /></g>; };
// an oxygen mask over nose and mouth (head frame, face toward +x) with its tube
export const OxyMask = <g strokeLinejoin="round"><path d="M30 34 Q 40 80 -20 140" fill="none" stroke="#9AC8D8" strokeWidth={7} opacity={0.8} />
  <ellipse cx={34} cy={24} rx={26} ry={22} fill="#D8EEF4" opacity={0.75} stroke={ink} strokeWidth={3.5} /><path d="M10 14 Q -30 0 -60 10" stroke="#5A8A9A" strokeWidth={3} fill="none" /></g>;
// 1968 stairwell inside the burning building: the stairs rise to the left. stairY(x) = the tread line under x
export const stairY = (x: number, G: number) => G - 0.62 * (1000 - x);
export const Stairs: React.FC<{ G: number; t: number; id: string }> = ({ G, t, id }) => <g>
  <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1A1A" /><stop offset="1" stopColor="#5A2A1E" /></linearGradient></defs>
  <rect x={-700} y={-900} width={2500} height={3200} fill={`url(#${id}w)`} />
  <g transform="translate(-100 -200)"><Glow id={`${id}up`} r={900} c="#FF6A1A" o={0.5 + 0.1 * sn(t * 0.4)} /></g>
  {Array.from({ length: 24 }).map((_, i) => { const x = 1300 - i * 70; return <path key={i} d={`M${x} ${stairY(x, G)} V ${stairY(x - 70, G)} H ${x - 70}`} fill="none" stroke="#2A140E" strokeWidth={6} />; })}
  <path d={`M1400 ${stairY(1400, G)} L -400 ${stairY(-400, G)} L -400 2400 L 1400 2400 Z`} fill="#3A2218" opacity={0.95} />
  {Array.from({ length: 24 }).map((_, i) => { const x = 1300 - i * 70; return <path key={i} d={`M${x} ${stairY(x, G)} H ${x - 70}`} stroke="#5A3A26" strokeWidth={5} />; })}
  <path d={`M1400 ${stairY(1400, G) - 230} L -400 ${stairY(-400, G) - 230}`} stroke={ink} strokeWidth={16} strokeLinecap="round" /><path d={`M1400 ${stairY(1400, G) - 230} L -400 ${stairY(-400, G) - 230}`} stroke="#6A4430" strokeWidth={8} />
  {Array.from({ length: 12 }).map((_, i) => { const x = 1300 - i * 140; return <path key={i} d={`M${x} ${stairY(x, G)} V ${stairY(x, G) - 230}`} stroke="#4A2E20" strokeWidth={8} />; })}
  <SmokeRoof t={t} y={0} o={0.9} c="#3A2A2A" n={10} /><SmokeRoof t={t + 300} y={260} o={0.5} c="#4A3430" n={8} />
  <Sparks t={t} x0={-100} x1={1100} y={1600} h={1300} n={14} k={0.7} />
</g>;
// a door on a smoky landing that bursts open onto the burning room. open 0..1
export const InnerDoor: React.FC<{ G: number; t: number; id: string; open?: number; x?: number }> = ({ G, t, id, open = 0, x = 520 }) => { const w = 260, h = 640;
  return <g>
    <rect x={-700} y={-900} width={2500} height={3200} fill="#2E1E1C" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-500 + i * 160} -900 V${G}`} stroke="#000" strokeWidth={14} opacity={0.12} />)}
    <rect x={x - 22} y={G - h - 22} width={w + 44} height={h + 22} fill="#3A2620" stroke={ink} strokeWidth={6} />
    <rect x={x} y={G - h} width={w} height={h} fill="#FF8A2A" /><rect x={x} y={G - h} width={w} height={h} fill="#FFE08A" opacity={0.25 + 0.2 * sn(t * 0.5)} />
    <g transform={`translate(${x + w / 2} ${G})`}><Flame t={t} k={1.4} w={1.6} /></g>
    <g transform={`translate(${x + w / 2} ${G - 300})`}><Glow id={`${id}g`} r={700} c="#FF7A2A" o={0.8 * open} /></g>
    <path d={`M${x + w} ${G - h} L${x + w - w * (1 - 0.9 * open)} ${G - h + 30 * open} V ${G + 10 * open} L${x + w} ${G}`} fill="#5A3E2C" stroke={ink} strokeWidth={5} />
    <rect x={-700} y={G} width={2500} height={1200} fill="#2A1A16" /><path d={`M-700 ${G} H1800`} stroke="#4A2E22" strokeWidth={8} />
    <SmokeRoof t={t} y={60} o={0.85} c="#3A2A2A" n={9} />
  </g>; };
// 2008: the hallway outside old Sam's flat (door 3B at x, the neighbour's open door on the left). smoke = under 3B, broken = door 3B broken in
export const Hallway: React.FC<{ G: number; t: number; id: string; smoke?: number; broken?: number; x?: number }> = ({ G, t, id, smoke = 0, broken = 0, x = 560 }) => { const w = 260, h = 640;
  return <g>
    <defs><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A3A4A" /><stop offset="1" stopColor="#5A5664" /></linearGradient></defs>
    <rect x={-700} y={-900} width={2500} height={G + 900} fill={`url(#${id}w)`} />
    <rect x={-700} y={G - 160} width={2500} height={14} fill="#2E2C3A" />
    <circle cx={x - 220} cy={160} r={40} fill="#F2E6C0" /><g transform={`translate(${x - 220} 170)`}><Glow id={`${id}lp`} r={420} c="#F2E0B0" o={0.35} /></g>
    {/* the neighbour's door, open, warm light inside */}
    <rect x={-120} y={G - h - 20} width={w + 40} height={h + 20} fill="#4A4456" stroke={ink} strokeWidth={6} /><rect x={-100} y={G - h} width={w} height={h} fill="#FFD9A0" />
    <path d={`M-100 ${G - h} L -40 ${G - h + 26} V ${G + 6} L -100 ${G}`} fill="#6A5A48" stroke={ink} strokeWidth={5} />
    {/* door 3B */}
    <rect x={x - 20} y={G - h - 20} width={w + 40} height={h + 20} fill="#4A4456" stroke={ink} strokeWidth={6} />
    {broken < 0.5 ? <g><rect x={x} y={G - h} width={w} height={h} fill="#5A4636" stroke={ink} strokeWidth={5} /><circle cx={x + 36} cy={G - 320} r={10} fill="#C9A24A" stroke={ink} strokeWidth={3} />
      <rect x={x + 90} y={G - h + 60} width={80} height={44} rx={6} fill="#C9A24A" stroke={ink} strokeWidth={3} /><text x={x + 130} y={G - h + 94} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={32} fill="#2A2018">3B</text>
      <rect x={x} y={G - 10} width={w} height={10} fill="#FF8A2A" opacity={0.5 + 0.4 * smoke} /></g>
      : <g><rect x={x} y={G - h} width={w} height={h} fill="#FF8A2A" /><rect x={x} y={G - h} width={w} height={h} fill="#FFE08A" opacity={0.3 + 0.2 * sn(t * 0.5)} />
        <g transform={`translate(${x + w / 2} ${G})`}><Flame t={t} k={1.5} w={1.7} /></g>
        <path d={`M${x + w} ${G - h} L ${x + w + 90} ${G - h + 30} L ${x + w + 100} ${G + 10} L ${x + w} ${G}`} fill="#5A4636" stroke={ink} strokeWidth={5} />
        <g transform={`translate(${x + w / 2} ${G - 300})`}><Glow id={`${id}fg`} r={800} c="#FF7A2A" o={0.7} /></g></g>}
    {smoke > 0 && <g filter="url(#kb20)">{Array.from({ length: 10 }).map((_, i) => { const q = fr(t / 220 + i / 10), sx = x + w / 2 + (i % 2 ? 1 : -1) * (60 + 500 * q), sy = G - 20 - 60 * q - 420 * q * q * smoke;
      return <circle key={i} cx={sx + 30 * sn(q * 6 + i)} cy={sy} r={30 + 110 * q} fill="#4A4448" opacity={0.65 * (1 - q) * smoke} />; })}</g>}
    {(smoke > 0.5 || broken > 0) && <SmokeRoof t={t} y={40} o={0.6 * Math.max(smoke - 0.4, broken)} c="#3A3438" n={8} />}
    <rect x={-700} y={G} width={2500} height={1200} fill="#4A3A3A" /><path d={`M-700 ${G} H1800`} stroke="#2E2428" strokeWidth={8} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-700 ${G + 40 + i * i * 26} H1800`} stroke="#3A2C2E" strokeWidth={3} opacity={0.6} />)}
  </g>; };
// the fire station at night: the open bay door; the truck rolls out (tx = its offset), its lights sweeping the walls
export const Station: React.FC<{ G: number; t: number; id: string; tx?: number; pitch?: number; vx?: number }> = ({ G, t, id, tx = 0, pitch = 0, vx = 0 }) => { const red = 0.5 + 0.5 * sn(t * 0.32);
  return <g>
    <rect x={-700} y={-900} width={2500} height={3200} fill="#0B1528" /><Stars n={16} />
    <Bricks x={-700} y={G - 1300} w={2500} h={1300} c="#5A3A34" id={`${id}b`} />
    <rect x={-60} y={G - 760} width={1200} height={760} fill="#1A1A22" stroke={ink} strokeWidth={8} />
    <rect x={-60} y={G - 760} width={1200} height={760} fill="#FFE8B0" opacity={0.12} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-60 ${G - 800 - i * 22} H 1140`} stroke="#2A2A32" strokeWidth={10} />)}
    <Truck x={tx} G={G} t={t} dist={tx} pitch={pitch} dir={1} s={0.62} id={`${id}t`} v={vx} />
    <g transform={`translate(${tx + 320} ${G - 445})`}><Glow id={`${id}r`} r={800} c="#FF2A2A" o={0.5 * red} /></g>
    <rect x={-700} y={G} width={2500} height={1200} fill="#2A2A30" /><path d={`M-60 ${G + 6} H 1140`} stroke="#F2D24A" strokeWidth={8} opacity={0.6} />
    <rect x={-700} y={-900} width={2500} height={3200} fill="#FF2A2A" opacity={0.07 * red} />
  </g>; };
export { sm, SH };
