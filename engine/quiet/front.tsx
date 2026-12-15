// Front-view stick figure, same style as Stick (day01-cast): big round head, dot eyes, outlined limbs, plain clothes.
// Local coords: ground = 0, shoulders (+-40,-368), hips (+-16,-214), head centre (0,-440). Arms/legs = [joint, end].
import React from "react";
import { Look, tone } from "./people";
import type { PullUpFront } from "./exercise";

const INKC = "#121416";
type Pt = [number, number];
const pts = (a: Pt[]) => a.map((p) => p.join(",")).join(" ");
const Limb: React.FC<{ a: Pt; b: Pt; c: Pt; w: number; col: string; ink: number }> = ({ a, b, c, w, col, ink }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={pts([a, b, c])} stroke={INKC} strokeWidth={w + ink * 2} />
    <polyline points={pts([a, b, c])} stroke={col} strokeWidth={w} />
  </g>
);
/** Shoe seen from the front with the toe pointing down (hanging) or forward (standing, toeDown 0). */
const ShoeFront: React.FC<{ p: Pt; c: string; ink: number; toeDown?: number }> = ({ p, c, ink, toeDown = 1 }) => (
  <ellipse cx={p[0]} cy={p[1] + 6 + 8 * toeDown} rx={15} ry={14 + 8 * toeDown} fill={c} stroke={INKC} strokeWidth={ink * 1.6} />
);

export type StickFrontProps = Omit<PullUpFront, "p" | "barLocalY" | "grip"> & {
  x: number; y: number; s?: number; lk: Look; ink?: number; dim?: number; brow?: number;
  /** 1 = toes pointing down (hanging, take-off), 0 = flat on the floor. */ toeDown?: number;
};
export const StickFront: React.FC<StickFrontProps> = ({ x, y, s = 1, lk, off, armL, armR, legL, legR, shL, shR, look, squint, crossed, ink = 3.2, dim = 1, brow = 0.6, toeDown = 1 }) => {
  const front = (c: string) => tone(c, dim), back = (c: string) => tone(c, 0.82 * dim);
  const st = { stroke: INKC, strokeWidth: ink * 2, strokeLinejoin: "round" as const, paintOrder: "stroke" as const };
  const LW = 18, AW = 15, hy = -440 - 4 * look;
  const hipL: Pt = [-16, -214], hipR: Pt = [16, -214];
  const sq = squint, ey = hy - 2 - 5 * look;                                        // eyes lift to the bar as he rises
  const topY = Math.min(shL[1], shR[1]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 ${off})`}>
        {/* legs: the back (crossed-behind) leg first */}
        <Limb a={hipR} b={legR[0]} c={legR[1]} w={LW} col={crossed ? back(lk.bottom) : front(lk.bottom)} ink={ink} />
        <ShoeFront p={legR[1]} c={crossed ? back(lk.shoe) : front(lk.shoe)} ink={ink} toeDown={toeDown} />
        <Limb a={hipL} b={legL[0]} c={legL[1]} w={LW} col={front(lk.bottom)} ink={ink} />
        <ShoeFront p={legL[1]} c={front(lk.shoe)} ink={ink} toeDown={toeDown} />
        {/* torso: shoulders follow the shrug, shorts at the hips */}
        <path d={`M${shL[0] - 6},${shL[1] - 6} Q0,${topY - 16} ${shR[0] + 6},${shR[1] - 6} L32,-236 Q0,-226 -32,-236 Z`} fill={front(lk.top)} {...st} />
        <path d="M-34,-246 L34,-246 L34,-204 Q0,-196 -34,-204 Z" fill={front(lk.bottom)} {...st} />
        <line x1={0} y1={-246} x2={0} y2={-204} stroke={INKC} strokeWidth={ink} strokeLinecap="round" />
        {/* neck */}
        <line x1={0} y1={topY - 6} x2={0} y2={hy + 30} stroke={INKC} strokeWidth={16 + ink * 2} strokeLinecap="round" />
        <line x1={0} y1={topY - 6} x2={0} y2={hy + 30} stroke={front(lk.skin)} strokeWidth={16} strokeLinecap="round" />
        {/* head */}
        <circle cx={0} cy={hy} r={46} fill={front(lk.skin)} {...st} />
        {lk.style !== "bald" && <path d={`M-46,${hy - 2} C-50,${hy - 56} 50,${hy - 56} 46,${hy - 2} C30,${hy - 26} -30,${hy - 26} -46,${hy - 2} Z`} fill={front(lk.hair)} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />}
        {[-15, 15].map((ex) => sq > 0.5
          ? <path key={ex} d={`M${ex - 6},${ey} q6,${-4} 12,0`} fill="none" stroke={INKC} strokeWidth={3.5} strokeLinecap="round" />
          : <ellipse key={ex} cx={ex} cy={ey} rx={4.4} ry={6.4 * (1 - 0.7 * sq)} fill={INKC} />)}
        <g stroke={INKC} strokeWidth={4.2} strokeLinecap="round" fill="none">
          <path d={`M-23,${ey - 15 + brow * 2 + 4 * sq} L-8,${ey - 13 - brow * 4 + 6 * sq}`} />
          <path d={`M8,${ey - 13 - brow * 4 + 6 * sq} L23,${ey - 15 + brow * 2 + 4 * sq}`} />
        </g>
        {/* arms over the torso, hands on the bar */}
        <Limb a={shL} b={armL[0]} c={armL[1]} w={AW} col={front(lk.top)} ink={ink} />
        <Limb a={shR} b={armR[0]} c={armR[1]} w={AW} col={front(lk.top)} ink={ink} />
        {[armL[1], armR[1]].map((h, i) => <circle key={i} cx={h[0]} cy={h[1]} r={12} fill={front(lk.skin)} {...st} />)}
      </g>
    </g>
  );
};
