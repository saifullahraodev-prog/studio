// Day 7 ("GLOVES") props, drawn alone first (sets -> props -> cast). Origins are noted per item.
// Accent: the RED of the gloves is the only colour. Real-world scale: PX_M7 = 280 px per metre at s = 1
// (a 1.75 m adult at s = 1). Glove ~26 cm, bike wheels 0.66 m, wheelbase ~1.1 m, box 40 x 28 cm, photo 20 x 25 cm.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { ink } from "./day01-sets";
import { GLOVE_RED, GLOVE_RED_D } from "./day07-sets";
import { Stick } from "./day01-cast";
import { boxPose, torsoToWorld } from "./box";

type P = [number, number];
const GLOVE_HI = "#ff6a5e";

/** One boxing glove seen from the side, on a fist. Origin = the hand point; `ang` = forearm direction in degrees
 *  (elbow -> hand, screen angle). Size in the owner's local units (s = 1 adult). `col` lets the rival wear gray. */
export const Glove: React.FC<{ x: number; y: number; ang: number; s?: number; col?: string; colD?: string; flipThumb?: boolean }> = ({ x, y, ang, s = 1, col = GLOVE_RED, colD = GLOVE_RED_D, flipThumb }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s} ${flipThumb ? -s : s}) translate(-10 0)`}>
    {/* cuff around the wrist, then the padded mitt; thumb ridge along the top */}
    <rect x={-40} y={-17} width={30} height={34} rx={8} fill={colD} {...ink(3.5)} />
    <line x1={-34} y1={-15} x2={-34} y2={15} stroke="#f2f2f2" strokeWidth={3} opacity={0.75} />
    <path d="M-16,-20 C-8,-30 26,-31 36,-20 C46,-9 46,12 34,22 C22,30 -6,28 -16,20 C-22,10 -22,-10 -16,-20 Z" fill={col} {...ink(3.5)} />
    <path d="M-12,-14 C-2,-22 10,-20 14,-10 C16,-4 12,2 4,2" fill="none" stroke={colD} strokeWidth={3.5} strokeLinecap="round" />
    <ellipse cx={18} cy={-14} rx={12} ry={5} fill={GLOVE_HI} opacity={col === GLOVE_RED ? 0.7 : 0} />
  </g>
);
/** A pair of gloves hanging from their joined laces (held up / hung on a nail). Origin = the knot. */
export const GlovePair: React.FC<{ x: number; y: number; s?: number; sway?: number }> = ({ x, y, s = 1, sway = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0,0 Q-14,20 -26,46 M0,0 Q14,20 28,50`} fill="none" stroke="#e8ecef" strokeWidth={3} />
    <g transform={`rotate(${sway})`}><Glove x={-26} y={86} ang={96} /></g>
    <g transform={`rotate(${-sway * 0.8})`}><Glove x={28} y={90} ang={84} flipThumb /></g>
  </g>
);

/** Cloth hand wraps (the boy's "gloves" before the real ones): an off-white rag wound round the fist with a loose
 *  tail. Origin = the hand point, `ang` = forearm direction. */
export const HandWrap: React.FC<{ x: number; y: number; ang: number; s?: number; f?: number }> = ({ x, y, ang, s = 1, f = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`}>
    <rect x={-30} y={-11} width={22} height={22} rx={6} fill="#d8d2c6" {...ink(3)} />
    <circle cx={0} cy={0} r={14} fill="#e4dfd4" {...ink(3.2)} />
    <path d="M-8,-12 L4,12 M2,-13 L12,9 M-24,-10 L-16,10" stroke="#b5ad9e" strokeWidth={2.5} />
    <path d={`M-26,10 q-10,${10 + 3 * Math.sin(f * 0.3)} -22,${14 + 4 * Math.sin(f * 0.3 + 1)}`} fill="none" stroke="#e4dfd4" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Dad's old bicycle (roadster: rack, mudguards, chain guard, bell), side view facing right. Origin = ground under
 *  the middle of the wheelbase. Wheels 0.66 m (r 92), wheelbase 1.07 m. `grip` = where a hand holds the bars. */
export const BIKE_GRIP: P = [92, -282], BIKE_SADDLE: P = [-58, -266];
export const Bicycle: React.FC<{ x: number; y: number; s?: number; spin?: number; dim?: number }> = ({ x, y, s = 1, spin = 0, dim = 1 }) => {
  const R = 92, RW: P = [-150, -R], FW: P = [150, -R], BB: P = [-12, -78], SC: P = [-48, -230], HT: P = [104, -238], HB: P = [116, -200];
  const fr = "#5b6168", st = { stroke: fr, strokeWidth: 9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  const wheel = (c: P, k: number) => (
    <g key={k}>
      <circle cx={c[0]} cy={c[1]} r={R} fill="none" stroke="#1d2024" strokeWidth={12} />
      <circle cx={c[0]} cy={c[1]} r={R - 7} fill="none" stroke="#8d939a" strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2 + spin; return <line key={i} x1={c[0]} y1={c[1]} x2={c[0] + Math.cos(a) * (R - 8)} y2={c[1] + Math.sin(a) * (R - 8)} stroke="#9aa0a6" strokeWidth={1.6} opacity={0.8} />; })}
      <circle cx={c[0]} cy={c[1]} r={8} fill="#3a3f45" {...ink(2)} />
      <path d={`M${c[0] - R - 10},${c[1] + 8} A${R + 12},${R + 12} 0 0 1 ${c[0] + R + 4},${c[1] - 26}`} fill="none" stroke="#4a5057" strokeWidth={6} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dim}>
      {wheel(RW, 0)}{wheel(FW, 1)}
      {/* rear rack over the back wheel */}
      <path d={`M-210,-196 L-60,-196 M-200,-196 L${RW[0]},${RW[1]} M-120,-196 L${RW[0]},${RW[1]}`} stroke="#4a5057" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* frame (diamond), fork, seat post, stem */}
      <path d={`M${RW[0]},${RW[1]} L${BB[0]},${BB[1]} L${SC[0]},${SC[1]} Z M${SC[0]},${SC[1]} L${HT[0]},${HT[1]} L${HB[0]},${HB[1]} L${BB[0]},${BB[1]}`} {...st} />
      <path d={`M${HB[0]},${HB[1]} Q${FW[0] - 6},${FW[1] - 40} ${FW[0]},${FW[1]}`} {...st} strokeWidth={8} />
      <path d={`M${SC[0]},${SC[1]} L${BIKE_SADDLE[0] + 2},${BIKE_SADDLE[1] + 10} M${HT[0]},${HT[1]} L${HT[0] - 6},${HT[1] - 36} Q${HT[0] - 14},${HT[1] - 50} ${BIKE_GRIP[0] - 20},${BIKE_GRIP[1] + 4} L${BIKE_GRIP[0]},${BIKE_GRIP[1]}`} stroke="#3a3f45" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M${BIKE_SADDLE[0] - 34},${BIKE_SADDLE[1]} Q${BIKE_SADDLE[0]},${BIKE_SADDLE[1] - 16} ${BIKE_SADDLE[0] + 30},${BIKE_SADDLE[1] - 2} Q${BIKE_SADDLE[0]},${BIKE_SADDLE[1] + 12} ${BIKE_SADDLE[0] - 34},${BIKE_SADDLE[1]} Z`} fill="#2a2d31" {...ink(3)} />
      {/* chain guard, crank, pedal */}
      <path d={`M${BB[0] + 24},${BB[1] - 18} L${RW[0] + 10},${RW[1] - 12} Q${RW[0] - 6},${RW[1] + 4} ${RW[0] + 10},${RW[1] + 14} L${BB[0] + 24},${BB[1] + 20} Q${BB[0] + 44},${BB[1]} ${BB[0] + 24},${BB[1] - 18} Z`} fill="#4a5057" {...ink(3)} />
      <line x1={BB[0]} y1={BB[1]} x2={BB[0] + 30 * Math.cos(spin)} y2={BB[1] + 30 * Math.sin(spin)} stroke="#2a2d31" strokeWidth={7} strokeLinecap="round" />
      <rect x={BB[0] + 30 * Math.cos(spin) - 12} y={BB[1] + 30 * Math.sin(spin) - 4} width={24} height={8} rx={2} fill="#2a2d31" />
      {/* bell, rust spots (old bike) */}
      <circle cx={BIKE_GRIP[0] - 26} cy={BIKE_GRIP[1] - 4} r={7} fill="#b8bdc2" {...ink(2)} />
      {[[30, -232], [-30, -150], [70, -140]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={4} fill="#6b5a4e" opacity={0.8} />)}
    </g>
  );
};

/** The box Dad brings home (cardboard, 40 x 28 cm, lid off): the red gloves and boxing shoes inside. Origin = bottom-centre. */
export const GiftBox: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open > 0 && <g opacity={open}>
      <g transform="translate(-26 -76)"><Glove x={0} y={0} ang={-70} s={0.9} /></g>
      <g transform="translate(22 -72)"><Glove x={0} y={0} ang={-110} s={0.9} flipThumb /></g>
    </g>}
    <path d="M-56,-78 L56,-78 L56,0 L-56,0 Z" fill="#9a8f80" {...ink(4)} />
    <line x1={-56} y1={-60} x2={56} y2={-60} stroke="#7a7064" strokeWidth={3} />
    {open < 1 && <rect x={-60} y={-92} width={120} height={22} rx={3} fill="#a99e8e" opacity={1 - open} {...ink(4)} />}
  </g>
);
/** Boxing shoe (high top, laced) for the boy; origin = ankle like Shoe. Used by the cast on his feet. */
export const BoxShoe: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = "#e8ecef", r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-12,0 L-12,-40 Q-4,-46 10,-40 L14,-20 C30,-18 46,-10 46,-2 L46,0 Z" fill={c} {...ink(3.5)} />
    {[-32, -22, -12].map((yy) => <line key={yy} x1={-6} y1={yy} x2={10} y2={yy + 2} stroke="#5c6268" strokeWidth={2.5} />)}
    <rect x={-13} y={-4} width={60} height={5} fill="#5c6268" />
  </g>
);

/** Dad's framed photo (20 x 25 cm). Origin = centre. `ribbon` = black mourning ribbon on the corner. */
export const PhotoFrame: React.FC<{ x: number; y: number; s?: number; r?: number; ribbon?: boolean }> = ({ x, y, s = 1, r = 0, ribbon = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-30} y={-38} width={60} height={76} rx={3} fill="#4a3e36" {...ink(3.5)} />
    <rect x={-22} y={-30} width={44} height={60} fill="#c9cdd1" />
    <path d="M-20,30 Q-18,6 0,4 Q18,6 20,30 Z" fill="#9aa0a6" />
    <circle cx={0} cy={-8} r={11} fill="#d4d8dc" stroke="#121416" strokeWidth={1.6} />
    <path d="M-5,-4 q5,3 10,0" fill="none" stroke="#121416" strokeWidth={1.4} />
    {ribbon && <path d="M14,-38 L30,-38 L30,-22 Z M18,-38 L30,-26" fill="#121416" stroke="#121416" strokeWidth={4} />}
  </g>
);

/* ---------- board: everything at true scale next to the adult and the boy, plus 3x close-ups ---------- */
const HERO = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" } as const;
const GuardWithGloves: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const p = boxPose(0.1, [], { gloves: true });
  const g = (arm: [P, P]) => { const e = torsoToWorld(arm[0], p, x, y, s), h = torsoToWorld(arm[1], p, x, y, s); return { h, a: (Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI }; };
  const B = g(p.armB), F = g(p.armF);
  return (
    <g>
      <Stick x={x + p.dx * s} y={y} s={s} look={HERO} legsCustom={p.legs} armF={p.armF} armB={p.armB} lean={p.lean} tilt={p.tilt} footAngleF={p.footAngleF} footAngleB={p.footAngleB} brow={-0.6} />
      <Glove x={B.h[0]} y={B.h[1]} ang={B.a} s={s} />
      <Glove x={F.h[0]} y={F.h[1]} ang={F.a} s={s} />
    </g>
  );
};
export const D7PB_W = 2200, D7PB_H = 1240;
export const Day07PropsBoard: React.FC = () => {
  const FL = 1060;
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${D7PB_W} ${D7PB_H}`} width="100%" height="100%">
        <text x={40} y={60} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 7 · GLOVES · props at true scale (adult 1.75 m, boy 1.38 m)</text>
        <rect x={0} y={FL} width={D7PB_W} height={D7PB_H - FL} fill="#24272b" />
        <line x1={0} y1={FL} x2={D7PB_W} y2={FL} stroke="#8d939a" strokeWidth={4} />
        <GuardWithGloves x={200} y={FL} s={1} />
        <Bicycle x={700} y={FL} />
        <Stick x={1080} y={FL} s={0.79} look={HERO} />
        <GiftBox x={1260} y={FL} />
        <PhotoFrame x={1400} y={FL - 40} />
        {/* close-ups x3 */}
        <g transform="translate(1660 300) scale(3)"><Glove x={0} y={0} ang={0} /></g>
        <g transform="translate(1960 280) scale(2)"><GlovePair x={0} y={0} sway={4} /></g>
        <g transform="translate(1660 560) scale(3)"><HandWrap x={0} y={0} ang={10} /></g>
        <g transform="translate(1660 820) scale(3)"><BoxShoe x={-10} y={20} /></g>
        <g transform="translate(1960 760) scale(3)"><PhotoFrame x={0} y={0} /></g>
        {[["glove (x3)", 1580, 420], ["pair on laces", 1880, 590], ["cloth wraps (x3)", 1580, 660], ["boxing shoe (x3)", 1580, 900], ["Dad's photo (x3)", 1880, 920]].map(([t, x, y]) =>
          <text key={t as string} x={x as number} y={y as number} fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#cfd3d7">{t}</text>)}
        {[["hero in guard + gloves", 80], ["Dad's old bike", 600], ["boy", 1030], ["box", 1220], ["photo", 1370]].map(([t, x]) =>
          <text key={t as string} x={x as number} y={FL + 60} fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#cfd3d7">{t}</text>)}
      </svg>
    </AbsoluteFill>
  );
};
