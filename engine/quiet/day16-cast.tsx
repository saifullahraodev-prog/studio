// Day 16 ("I WON'T LET GO") cast: bright everyday clothes (owner 2026-12-28: no black/dark outfits).
//   DAD16      the plain white bald hero, young: a mustard sweater, blue jeans, brown shoes.
//   DADOLD16   the same man thirty years on: grey hair at the sides, grey stubble + brows, a soft brown cardigan, glasses.
//   SONKID16   small son (s 0.62): brown tuft, sky-blue T-shirt, khaki shorts, white trainers.
//   SONTEEN16  teen (s 0.9) and SON16 grown (s 1): the same tuft, the same blue family, so viewers track him through the years.
// Faces: dot eyes + brows (Stick) plus a drawn MOUTH: flat | smile | grin | laugh | o | sad | cry (wobble; pass tear too).
// Posing helpers lock hands/feet onto things: ik2 (two-bone), armTo / legTo (world point -> Stick arm/leg in body units),
// riderOn (the kid on the bike: hips on the saddle, feet on the pedals, hands on the red grips).
// Red is NEVER in the clothes: it is kept for the little bike's grips.
import React from "react";
import { Stick } from "./day01-cast";
import { OnHead } from "./day08-cast";
import { Stubble } from "./day12-cast";
import { BIKE16, bikePedal, Bike16K } from "./day16-props";

type Pt = [number, number];
type Look = React.ComponentProps<typeof Stick>["look"];
type SP = Omit<React.ComponentProps<typeof Stick>, "look">;
const INK = "#121416";
export const DAD16: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#e8a83e", bottom: "#4d74a8", shoe: "#6b4a30" };
export const DADOLD16: Look = { skin: "#ffffff", hair: "#d5d8dc", style: "grey", top: "#a86e48", bottom: "#6b7384", shoe: "#4a3626" };
export const SONKID16: Look = { skin: "#ffffff", hair: "#6a4330", style: "short", top: "#4fb3e8", bottom: "#c9b07a", shoe: "#f3f1ea" };
export const SONTEEN16: Look = { skin: "#ffffff", hair: "#6a4330", style: "short", top: "#3f8fd6", bottom: "#5a6f8c", shoe: "#f3f1ea" };
export const SON16: Look = { skin: "#ffffff", hair: "#6a4330", style: "short", top: "#3f7fc8", bottom: "#d9c9a3", shoe: "#5a4030" };
export const S_KID16 = 0.62, S_TEEN16 = 0.9;

export type Mouth16 = "flat" | "smile" | "grin" | "laugh" | "o" | "sad" | "cry";
/** a mouth on the side-view head (face looks to +x; OnHead handles flip/lean/tilt) */
export const MouthSide16: React.FC<{ m: Mouth16 }> = ({ m }) => (
  <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.4}>
    {m === "flat" && <path d="M26,-418 L40,-419" fill="none" />}
    {m === "smile" && <path d="M23,-422 Q33,-411 43,-423" fill="none" />}
    {m === "grin" && <path d="M22,-424 Q33,-404 45,-425 Z" fill="#fff" />}
    {m === "laugh" && <g><path d="M20,-426 Q33,-396 47,-427 Z" fill="#3a2226" /><path d="M26,-412 Q33,-404 40,-413" fill="#e8909a" stroke="none" /></g>}
    {m === "o" && <ellipse cx={34} cy={-416} rx={5} ry={7} fill="#3a2226" />}
    {m === "sad" && <path d="M25,-414 Q33,-421 41,-415" fill="none" />}
    {m === "cry" && <path d="M22,-412 q5,-6 10,0 q5,-6 10,0" fill="none" />}
  </g>
);
/** the same mouths seen from the front (StickFront head centre at (0, hy)) */
export const MouthFront16: React.FC<{ m: Mouth16; hy?: number }> = ({ m, hy = -440 }) => (
  <g transform={`translate(0 ${hy + 24})`} stroke={INK} strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.6}>
    {m === "flat" && <path d="M-8,0 L8,0" fill="none" />}
    {m === "smile" && <path d="M-12,-3 Q0,9 12,-3" fill="none" />}
    {m === "grin" && <path d="M-14,-4 Q0,16 14,-4 Z" fill="#fff" />}
    {m === "laugh" && <path d="M-15,-5 Q0,22 15,-5 Z" fill="#3a2226" />}
    {m === "o" && <ellipse cx={0} cy={2} rx={5} ry={7} fill="#3a2226" />}
    {m === "sad" && <path d="M-10,4 Q0,-4 10,4" fill="none" />}
    {m === "cry" && <path d="M-12,4 q6,-7 12,0 q6,-7 12,0" fill="none" />}
  </g>
);

export const Dad16: React.FC<SP & { old?: boolean; mouth?: Mouth16 }> = ({ old, mouth = "smile", ...p }) => (
  <g>
    <Stick {...p} look={old ? DADOLD16 : DAD16} cardigan={old || undefined} glasses={old || undefined} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
      {old && <Stubble />}
      <MouthSide16 m={mouth} />
      {old && <path d="M14,-462 Q24,-466 32,-462 M38,-461 Q46,-464 54,-459" stroke="#b9bdc2" strokeWidth={4} fill="none" strokeLinecap="round" />}
    </OnHead>
  </g>
);
export const Son16: React.FC<SP & { age?: "kid" | "teen" | "adult"; mouth?: Mouth16 }> = ({ age = "adult", mouth = "smile", ...p }) => {
  const s = p.s ?? (age === "kid" ? S_KID16 : age === "teen" ? S_TEEN16 : 1);
  return (
    <g>
      <Stick {...p} s={s} look={age === "kid" ? SONKID16 : age === "teen" ? SONTEEN16 : SON16} />
      <OnHead x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><MouthSide16 m={mouth} /></OnHead>
    </g>
  );
};
const offOf = (p: SP) => (p.legsCustom as { off?: number } | undefined)?.off ?? (p.legs === "sit" ? 105 : 0);

/* ---------------- posing: lock hands and feet onto world points ---------------- */
/** two-bone IK from a to target b with bone lengths l1, l2; bend = +1 / -1 picks the side the joint bows to */
export const ik2 = (a: Pt, b: Pt, l1: number, l2: number, bend: 1 | -1): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(l1 + l2 - 0.5, Math.max(1, Math.hypot(dx, dy)));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), ux = dx / d, uy = dy / d;
  return [a[0] + ux * k - uy * h * bend, a[1] + uy * k + ux * h * bend];
};
export type Body16 = { x: number; y: number; s: number; flip?: boolean; off?: number };
/** world -> body units (no lean): the Stick draws body (bx, by) at (x +- bx*s, y + (by + off)*s) */
export const toBody16 = (b: Body16, w: Pt): Pt => [((w[0] - b.x) / b.s) * (b.flip ? -1 : 1), (w[1] - b.y) / b.s - (b.off ?? 0)];
/** a Stick arm reaching a world point (elbow bows down/back) */
export const armTo16 = (b: Body16, w: Pt, bend: 1 | -1 = 1): [Pt, Pt] => { const h = toBody16(b, w), sh: Pt = [0, -368]; return [ik2(sh, h, 80, 80, bend), h]; };
/** a Stick leg (knee forward) reaching a world foot point */
export const legTo16 = (b: Body16, w: Pt): [Pt, Pt] => { const f = toBody16(b, w), hip: Pt = [0, -214]; return [ik2(hip, f, 108, 108, -1), f]; };

/** the kid riding the little bike at (bx, by) scale bs: hips on the saddle, feet on the pedals (crank angle), hands on the red grips */
export const riderOn16 = (bx: number, by: number, bs: number, crank: number, s = S_KID16) => {
  const seat: Pt = [bx + (BIKE16.seat[0] + 4) * bs, by + (BIKE16.seat[1] - 8) * bs];
  const off = 214 + (seat[1] - by) / s;                                          // lift the body so the hip sits on the saddle
  const b: Body16 = { x: seat[0], y: by, s, off };
  const pw = (side: 1 | -1): Pt => { const p = bikePedal(crank, side); return [bx + p[0] * bs, by + (p[1] - 8) * bs]; };
  const grip: Pt = [bx + (BIKE16.grip[0] + 12) * bs, by + (BIKE16.grip[1] - 6) * bs];
  const legF = legTo16(b, pw(1)), legB = legTo16(b, pw(-1));
  return { x: b.x, y: by, s, lean: 0, legsCustom: { F: legF, B: legB, off }, armF: armTo16(b, [grip[0] + 4, grip[1]], 1), armB: armTo16(b, grip, 1) };
};

/** the kid ON the bike, layered like a real side view: far leg (and far pedal) BEHIND the frame, the bike, then the body
 *  and the near leg in FRONT. Pass the bike values once; mouth/eye/brow go to the kid. */
export const Rider16: React.FC<{ bx: number; by: number; bs?: number; crank: number; spin?: number; lean?: number; s?: number;
  mouth?: Mouth16; eye?: SP["eye"]; brow?: number; tear?: number; flip?: boolean }> = ({ bx, by, bs = 1, crank, spin = 0, lean = 0, s = S_KID16, flip, ...face }) => {
  const r = riderOn16(bx, by, bs, crank, s), near = { ...r.legsCustom, B: r.legsCustom.F };
  return (
    <g transform={flip ? `translate(${2 * bx} 0) scale(-1 1)` : undefined}>
      <Son16 age="kid" {...r} {...face} pin="FB" />
      <Bike16K x={bx} y={by} s={bs} crank={crank} spin={spin} lean={lean} />
      <Son16 age="kid" {...r} {...face} legsCustom={near} pin="FB" />
    </g>
  );
};
