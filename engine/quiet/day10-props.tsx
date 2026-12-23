// Day 10 ("LAST THOUGHT") props. Real scale: 1 m ~ 280 px at s = 1 (a person ~490 px). Origins noted per prop.
// Colour: the ribbon is the one red that lives in BOTH worlds (bright in the garden, mud-stained after the cut).
// The flower is pink in the garden and gray, broken and muddy on the battlefield. Blood = Day 8 BLOOD.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, rng } from "./kit";
import { ink } from "./day01-sets";
import { Stick } from "./day01-cast";
import { HAIR_LONG } from "./day05-cast";
import { BLOOD, BLOOD_D, HELMET, RifleH } from "./day08-props";

type P = [number, number]; type Look = React.ComponentProps<typeof Stick>["look"];
export const RIBBON = "#e0262f", RIBBON_D = "#9c1219", RIBBON_HI = "#ff7a7f";
const MUD = "#3a3531";

/* ---------- the ribbon (satin, ~2.5 cm wide = 7 px) ---------- */
/** loose ribbon, ~45 cm, hanging from a hand. Origin = where it is held. sway = -1..1 */
export const RibbonLoose: React.FC<{ x?: number; y?: number; s?: number; sway?: number; len?: number }> = ({ x = 0, y = 0, s = 1, sway = 0, len = 126 }) => {
  const a = sway * 26, d = `M0,0 C${8 + a * 0.3},${len * 0.3} ${-10 + a},${len * 0.6} ${a * 1.4},${len}`;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={d} stroke="#1c1a1f" strokeWidth={10} fill="none" strokeLinecap="round" /><path d={d} stroke={RIBBON} strokeWidth={6.5} fill="none" strokeLinecap="round" /><path d={d} stroke={RIBBON_HI} strokeWidth={1.6} fill="none" transform="translate(-1.2 0)" opacity={0.7} /></g>;
};
/** tied round a wrist: band + small bow + two tails. Origin = the wrist, r = forearm angle (deg). mud 0..1, ash on it */
export const RibbonBow: React.FC<{ x?: number; y?: number; r?: number; s?: number; mud?: number; sway?: number }> = ({ x = 0, y = 0, r = 0, s = 1, mud = 0, sway = 0 }) => {
  const c = mud > 0 ? mix(RIBBON, "#5a2a28", mud * 0.55) : RIBBON, cd = mud > 0 ? mix(RIBBON_D, "#3a1c1a", mud * 0.5) : RIBBON_D;
  const tw = sway * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {/* band round the wrist, seen from the side */}
      <rect x={-5} y={-9} width={10} height={18} rx={3} fill={c} {...ink(2.5)} />
      {/* two tails */}
      <path d={`M2,4 Q${8 + tw},16 ${4 + tw * 1.5},30 L${10 + tw * 1.5},27 Q${12 + tw},14 6,3 Z`} fill={cd} {...ink(2)} />
      <path d={`M2,4 Q${-2 + tw},18 ${-8 + tw * 1.4},28 L${-2 + tw * 1.4},31 Q${4 + tw},18 4,4 Z`} fill={c} {...ink(2)} />
      {/* the bow loops */}
      <path d="M2,2 Q16,-14 20,-2 Q16,8 2,2 Z" fill={c} {...ink(2)} /><path d="M2,2 Q-12,-14 -16,-2 Q-12,8 2,2 Z" fill={c} {...ink(2)} />
      <circle cx={2} cy={2} r={3.4} fill={cd} {...ink(1.6)} />
      <path d="M6,-4 Q12,-8 15,-3" stroke={RIBBON_HI} strokeWidth={1.4} fill="none" opacity={mud > 0 ? 0.25 : 0.8} />
      {mud > 0 && <g opacity={mud}><path d="M-5,4 Q0,9 5,6 L5,9 L-5,9 Z" fill={MUD} opacity={0.7} /><circle cx={12} cy={-2} r={1.4} fill="#d0d1d2" /><circle cx={-9} cy={0} r={1.1} fill="#d0d1d2" /><circle cx={6} cy={22} r={1.2} fill="#d0d1d2" /></g>}
    </g>
  );
};
const mix = (a: string, b: string, t: number) => { const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")}`; };

/* ---------- the flower (a small wild flower: 5 pink petals, ~15 cm stem = 42 px) ---------- */
/** fresh. Origin = the bottom of the stem. r = stem angle (0 = up). */
export const Flower: React.FC<{ x?: number; y?: number; r?: number; s?: number; open?: number }> = ({ x = 0, y = 0, r = 0, s = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 Q4,-22 0,-42" stroke="#1c1a1f" strokeWidth={4.6} fill="none" strokeLinecap="round" /><path d="M0,0 Q4,-22 0,-42" stroke="#4e9442" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    <path d="M2,-18 Q12,-24 16,-18 Q10,-12 2,-16 Z" fill="#5fa64e" {...ink(1.6)} />
    <g transform={`translate(0 -46) scale(${0.5 + 0.5 * open})`}>
      {[0, 72, 144, 216, 288].map((k) => <ellipse key={k} cx={0} cy={-7} rx={5.2} ry={8} fill="#f6a3bb" stroke="#a9566e" strokeWidth={1.5} transform={`rotate(${k})`} />)}
      {[36, 180].map((k) => <ellipse key={`h${k}`} cx={0} cy={-8} rx={1.8} ry={4} fill="#ffd9e3" transform={`rotate(${k})`} opacity={0.8} />)}
      <circle r={3.6} fill="#ffd25c" stroke="#b9862a" strokeWidth={1.2} />
    </g>
  </g>
);
/** the same flower on the battlefield: stem snapped, petals torn and gray with mud, two lying loose. Origin = stem bottom (lying) */
export const FlowerRuined: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,0 Q12,-4 22,-6 L34,-2 Q44,2 50,-2" stroke="#1c1a1f" strokeWidth={4.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M0,0 Q12,-4 22,-6 L34,-2 Q44,2 50,-2" stroke="#4f5a45" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18,-6 Q22,-16 30,-16 Q28,-8 20,-5 Z" fill="#53604a" {...ink(1.6)} />
    <g transform="translate(56 -5) rotate(80)">
      {[0, 72, 216].map((k) => <ellipse key={k} cx={0} cy={-6} rx={4.4} ry={6.4} fill="#9e8f92" stroke="#4c4446" strokeWidth={1.4} transform={`rotate(${k})`} />)}
      <path d="M-3,-10 Q0,-14 3,-11" stroke="#4c4446" strokeWidth={1.2} fill="none" />
      <circle r={3.2} fill="#8a7c52" stroke="#4c4446" strokeWidth={1.1} />
    </g>
    {[[72, 3, 40], [-14, 4, -70]].map(([px, py, a], i) => <ellipse key={i} cx={px} cy={py} rx={4.6} ry={2.4} fill="#8f8285" stroke="#4c4446" strokeWidth={1.2} transform={`rotate(${a} ${px} ${py})`} />)}
    <path d="M8,2 Q28,7 48,3 Q34,10 10,6 Z" fill={MUD} opacity={0.75} />
    {[[30, -10], [52, -12], [6, -6]].map(([cx, cy], i) => <circle key={`a${i}`} cx={cx} cy={cy} r={1.2} fill="#d2d3d4" />)}
  </g>
);

/* ---------- the wound ---------- */
/** a bullet wound on his chest, drawn in the BODY frame (pass as holdM). k = 0..1 how far the blood has spread */
export const ChestWound: React.FC<{ k?: number; at?: P }> = ({ k = 1, at = [6, -330] }) => {
  const r = rng(31), g = 0.35 + 0.65 * k;
  return (
    <g transform={`translate(${at[0]} ${at[1]})`}>
      <path d={`M${-26 * g},${-6 * g} Q${-30 * g},${-30 * g} ${-4 * g},${-32 * g} Q${24 * g},${-34 * g} ${28 * g},${-8 * g} Q${34 * g},${16 * g} ${18 * g},${34 * g} Q${10 * g},${50 * g} ${4 * g},${56 * g} Q${-6 * g},${40 * g} ${-14 * g},${30 * g} Q${-30 * g},${18 * g} ${-26 * g},${-6 * g} Z`} fill={BLOOD} opacity={0.92} />
      <path d={`M${-16 * g},${-4 * g} Q${-12 * g},${-20 * g} ${4 * g},${-20 * g}`} stroke="#e0464c" strokeWidth={3} fill="none" opacity={0.6} />
      {Array.from({ length: 4 }).map((_, i) => { const a = r() * Math.PI * 2, d = (22 + r() * 12) * g; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={2 + r() * 3} fill={BLOOD} />; })}
      <circle r={5.2} fill={BLOOD_D} stroke="#2a0507" strokeWidth={1.6} />
    </g>
  );
};
/** blood pooled on the mud under him, seen from the low camera (a flat ellipse). Origin = centre. k grows 0..1 */
export const BloodPool: React.FC<{ x: number; y: number; k?: number; w?: number }> = ({ x, y, k = 1, w = 120 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><ellipse rx={w * k} ry={w * 0.12 * k} fill={BLOOD_D} opacity={0.9} /><ellipse cx={-w * 0.15 * k} cy={-w * 0.02 * k} rx={w * 0.55 * k} ry={w * 0.05 * k} fill={BLOOD} opacity={0.8} /><ellipse cx={-w * 0.3 * k} cy={-w * 0.035 * k} rx={w * 0.2 * k} ry={w * 0.015 * k} fill="#ff9da0" opacity={0.4} /></g>
);

/* ---------- on the field ---------- */
/** his helmet, fallen off and lying on its side in the mud. Origin = where it touches the ground */
export const HelmetDown: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={66} ry={8} fill="#000" opacity={0.35} />
    <g transform="rotate(-160) translate(-4 470)"><path d={HELMET} fill="#4b5156" stroke="#121416" strokeWidth={5} strokeLinejoin="round" /></g>
    <path d="M-30,-10 Q-6,-2 24,-12" stroke={MUD} strokeWidth={6} opacity={0.6} fill="none" strokeLinecap="round" />
  </g>
);
/** a rifle lying flat in the mud. Origin = the grip */
export const RifleDown: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cx={30} cy={10} rx={150} ry={7} fill="#000" opacity={0.35} /><RifleH r={2} /><path d="M-90,8 Q-40,14 10,8" stroke={MUD} strokeWidth={6} opacity={0.5} fill="none" /></g>
);

/* ---------- board: each prop big, then the two lying frames (garden / battlefield) at real size ---------- */
const HERO: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#aeb3b7", bottom: "#8b9095", shoe: "#4a4f54" };
const HER: Look = { skin: "#f3e3d6", hair: "#6b4a3a", style: "bald", top: "#f2b8c4", bottom: "#e9a0b2", shoe: "#8a5a4e" };   // placeholder until the cast gate
const LYING: NonNullable<React.ComponentProps<typeof Stick>["legsCustom"]> = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
export const D10PB_W = 2400, D10PB_H = 1560;
const Cell: React.FC<{ x: number; y: number; w?: number; name: string; bg?: string; children: React.ReactNode }> = ({ x, y, w = 370, name, bg = "#63686d", children }) => <g transform={`translate(${x} ${y})`}><svg width={w} height={400}><rect width={w} height={400} rx={14} fill={bg} />{children}</svg><text x={w / 2} y={436} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">{name}</text></g>;
/** him lying on his side, head to the right (toward her). wrist = where the ribbon is tied */
const HimLying: React.FC<{ x: number; y: number; s: number; eye?: React.ComponentProps<typeof Stick>["eye"]; wound?: number; mud?: number }> = ({ x, y, s, eye = "soft", wound = 0, mud }) => {
  const armF: [P, P] = [[22, -300], [28, -226]];
  return (
    <g transform={`translate(${x} ${y}) rotate(90) scale(${s})`}>
      <Stick x={0} y={0} look={HERO} legsCustom={LYING} armF={armF} armB={[[-4, -296], [10, -226]]} eye={eye} holdM={wound > 0 ? <ChestWound k={wound} /> : undefined} />
      <RibbonBow x={28} y={-232} r={-80} s={1} mud={mud} />
    </g>
  );
};
export const Day10PropsBoard: React.FC = () => {
  const F = 1440;
  return (
    <AbsoluteFill style={{ background: "#33373b" }}><svg viewBox={`0 0 ${D10PB_W} ${D10PB_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      <text x={40} y={58} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1f3f4">Day 10 · LAST THOUGHT · props (top: each one, enlarged · bottom: real size, the two lying frames)</text>
      <Cell x={40} y={90} name="Ribbon: loose, then tied" bg="#9fb985"><RibbonLoose x={90} y={60} s={2.2} sway={0.3} /><RibbonBow x={260} y={200} s={5} r={-10} /></Cell>
      <Cell x={430} y={90} name="Ribbon after the cut (muddy)" bg="#5a5753"><RibbonBow x={185} y={190} s={6} r={-10} mud={1} /></Cell>
      <Cell x={820} y={90} name="Flower" bg="#9fb985"><Flower x={185} y={330} s={5.6} /></Cell>
      <Cell x={1210} y={90} name="Flower after the cut" bg="#5a5753"><FlowerRuined x={70} y={250} s={3.4} /></Cell>
      <Cell x={1600} y={90} name="Chest wound (spreading)" bg="#5a5753"><g transform="translate(0 700) scale(1.45)"><Stick x={75} y={0} look={HERO} holdM={<ChestWound k={0.3} />} /><Stick x={185} y={0} look={HERO} holdM={<ChestWound k={1} />} /></g></Cell>
      <Cell x={1990} y={90} name="Helmet + rifle in the mud" bg="#5a5753"><HelmetDown x={110} y={200} r={8} s={1.5} /><RifleDown x={170} y={330} r={-3} s={1.25} /></Cell>
      {/* bottom: real size at s = 1, the garden frame and the battlefield frame side by side */}
      <rect x={40} y={590} width={1150} height={900} rx={14} fill="#a9c98d" /><rect x={40} y={F} width={1150} height={50} fill="#5f9c4c" />
      <g><HimLying x={130} y={F - 34} s={1} /><g transform={`translate(1110 ${F - 34}) rotate(-90)`}><Stick x={0} y={0} flip look={HER} hairD={HAIR_LONG} skirt="#e9a0b2" legsCustom={LYING} eye="soft" armF={[[30, -300], [60, -240]]} /></g><Flower x={622} y={F + 2} r={-6} s={1} /></g>
      <text x={615} y={1532} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#f1f3f4">Garden: lying face to face, the flower between them, ribbon on his wrist</text>
      <rect x={1210} y={590} width={1150} height={900} rx={14} fill="#4d4a46" /><rect x={1210} y={F} width={1150} height={50} fill="#38342f" />
      <g><BloodPool x={1540} y={F + 6} k={1} w={150} /><HimLying x={1300} y={F - 34} s={1} eye="down" wound={1} mud={1} /><FlowerRuined x={1790} y={F + 2} s={1} /><HelmetDown x={2080} y={F + 2} r={10} /><RifleDown x={2180} y={F + 8} r={-4} s={0.75} /></g>
      <text x={1785} y={1532} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#f1f3f4">After the cut: same pose, she is gone, wound, muddy ribbon, broken flower</text>
    </svg></AbsoluteFill>
  );
};
