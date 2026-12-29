// Day 17 ("THE LAST DANCE") cast. Bright clothes; RED only on Rose's feet (look.shoe) and the Shoe17 props.
//   WALTER17 young: dark quiff, mustard shirt, navy trousers.   WALTEROLD17: grey sides, glasses, a blue cardigan, brown slippers.
//   ROSE17 young: brown ponytail, sky-blue dress, RED shoes.     ROSEWED17: white dress + veil.   ROSEOLD17: grey bun, lilac cardigan,
//   dusty-blue skirt, RED slippers.   NURSE17: mint scrubs, short dark hair.   GIRL17: their daughter (s 0.55), pigtails, yellow dress.
// Faces: Stick dot eyes + brows plus the Day 16 drawn mouths (MouthSide16).
// Dance (side view, Walter on the left facing right, Rose on the right facing left), all locked to the beat (BEAT17):
//   holdPose   closed hold: his near hand on her waist, her near hand on his shoulder, far hands joined between them
//   rockStep   the slow-dance step: the couple rocks one step towards / away from her ON every beat, the stepping foot lifts
//   twirlPose  she turns under his raised arm (u 0..1 = one full turn), her skirt flares
//   dipPose    he lowers her back over his arm (k 0..1)
import React from "react";
import { Stick } from "./day01-cast";
import { OnHead } from "./day08-cast";
import { reach, stand, toWorld, type Body } from "./day08-motion";
import { MouthSide16, type Mouth16 } from "./day16-cast";
import { RED17 } from "./day17-props";
import { BEAT17 } from "./day17-beats";

type Pt = [number, number];
type Look = React.ComponentProps<typeof Stick>["look"];
type SP = Omit<React.ComponentProps<typeof Stick>, "look">;
const INK = "#121416";
export const WALTER17: Look = { skin: "#ffffff", hair: "#3a2a20", style: "bald", top: "#e8a83e", bottom: "#3f5a8a", shoe: "#6b4a30" };
export const WALTEROLD17: Look = { skin: "#ffffff", hair: "#d5d8dc", style: "grey", top: "#4f7fc8", bottom: "#7a7f8c", shoe: "#7a4a2a" };
export const ROSE17: Look = { skin: "#ffffff", hair: "#7a4a2a", style: "bald", top: "#4fb3e8", bottom: "#ffffff", shoe: RED17 };
export const ROSEWED17: Look = { skin: "#ffffff", hair: "#7a4a2a", style: "bald", top: "#fbf8f0", bottom: "#ffffff", shoe: RED17 };
export const ROSEOLD17: Look = { skin: "#ffffff", hair: "#d9dce2", style: "bald", top: "#a98fd6", bottom: "#ffffff", shoe: RED17 };
export const NURSE17: Look = { skin: "#ffffff", hair: "#2f2a2a", style: "short", top: "#6fcfb0", bottom: "#6fcfb0", shoe: "#f3f1ea" };
export const GIRL17: Look = { skin: "#ffffff", hair: "#7a4a2a", style: "bald", top: "#f4c430", bottom: "#ffffff", shoe: "#f3f1ea" };
export const S_ROSE17 = 0.94, S_GIRL17 = 0.55;

const QUIFF = "M-40,-432 C-46,-476 -14,-500 20,-498 C44,-508 64,-492 56,-468 C40,-476 20,-474 4,-468 C-12,-462 -26,-450 -34,-428 Z";
const CAP = "M-42,-424 C-48,-474 -10,-494 24,-488 C42,-484 52,-470 50,-456 C30,-468 8,-470 -6,-462 C-20,-454 -30,-440 -36,-416 Z";
const Ponytail: React.FC<{ c: string; swing?: number }> = ({ c, swing = 0 }) => (
  <g transform={`rotate(${swing} -38 -462)`}>
    <path d="M-36,-470 C-72,-474 -88,-432 -80,-392 C-76,-372 -64,-366 -60,-380 C-66,-410 -60,-440 -34,-452 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-46} y={-472} width={14} height={22} rx={5} fill="#f4c430" stroke={INK} strokeWidth={3} transform="rotate(-20 -40 -462)" />
  </g>
);
const Pigtails: React.FC<{ c: string }> = ({ c }) => (
  <g>{[[-40, -462], [-30, -486]].map(([x, y], i) => <g key={i}><path d={`M${x},${y} C${x - 34},${y - 8} ${x - 40},${y + 26} ${x - 22},${y + 36} C${x - 18},${y + 20} ${x - 12},${y + 8} ${x + 2},${y + 4} Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cx={x - 4} cy={y + 2} r={7} fill="#7fb8e8" stroke={INK} strokeWidth={3} /></g>)}</g>
);
const Lashes: React.FC = () => <path d="M34,-452 l5,-7 M40,-450 l7,-5" stroke={INK} strokeWidth={3} strokeLinecap="round" />;
const offOf = (p: SP) => (p.legsCustom as { off?: number } | undefined)?.off ?? (p.legs === "sit" ? 105 : 0);

export const Walter17: React.FC<SP & { old?: boolean; mouth?: Mouth16 }> = ({ old, mouth = "smile", ...p }) => (
  <g>
    <Stick {...p} look={old ? WALTEROLD17 : WALTER17} hairD={old ? undefined : QUIFF} cardigan={old || undefined} glasses={old || undefined} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
      <MouthSide16 m={mouth} />
      {old && <path d="M14,-462 Q24,-466 32,-462 M38,-461 Q46,-464 54,-459" stroke="#b9bdc2" strokeWidth={4} fill="none" strokeLinecap="round" />}
    </OnHead>
  </g>
);
export type RoseAge = "young" | "wed" | "old";
export const Rose17: React.FC<SP & { age?: RoseAge; mouth?: Mouth16; swing?: number; flare?: number }> = ({ age = "young", mouth = "smile", swing = 0, flare = 0, ...p }) => {
  const s = p.s ?? S_ROSE17, look = age === "old" ? ROSEOLD17 : age === "wed" ? ROSEWED17 : ROSE17;
  const skirt = age === "old" ? "#8fa6d6" : age === "wed" ? "#fbf8f0" : "#4fb3e8";
  return (
    <g>
      <Stick {...p} s={s} look={look} hairD={CAP} skirt={skirt} bun={age === "old" || undefined} veil={age === "wed" || undefined} cardigan={age === "old" || undefined} />
      {flare > 0 && <SkirtFlare x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} c={skirt} k={flare} />}
      <OnHead x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
        {age !== "old" && <Ponytail c={look.hair} swing={swing} />}
        <Lashes /><MouthSide16 m={mouth} />
      </OnHead>
    </g>
  );
};
/** the skirt flaring out while she turns (drawn over the Stick's own skirt) */
const SkirtFlare: React.FC<{ x: number; y: number; s: number; flip?: boolean; lean?: number; c: string; k: number }> = ({ x, y, s, flip, lean = 0, c, k }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean} 0 -214)`}>
    <path d={`M-26,-246 L26,-246 Q${70 + 40 * k},${-120 + 20 * k} ${86 + 60 * k},${-80 + 10 * k} Q0,${-60 + 20 * k} ${-86 - 60 * k},${-80 + 10 * k} Q${-70 - 40 * k},${-120 + 20 * k} -26,-246 Z`} fill={c} stroke={INK} strokeWidth={6.4} strokeLinejoin="round" opacity={Math.min(1, k * 3)} />
  </g>
);
export const Nurse17: React.FC<SP & { mouth?: Mouth16 }> = ({ mouth = "flat", ...p }) => (
  <g><Stick {...p} look={NURSE17} tee />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><Lashes /><MouthSide16 m={mouth} /></OnHead></g>
);
export const Girl17: React.FC<SP & { mouth?: Mouth16 }> = ({ mouth = "grin", ...p }) => {
  const s = p.s ?? S_GIRL17;
  return <g><Stick {...p} s={s} look={GIRL17} hairD={CAP} skirt="#f4c430" />
    <OnHead x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><Pigtails c={GIRL17.hair} /><MouthSide16 m={mouth} /></OnHead></g>;
};

/* ======================= dancing ======================= */
const sm = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };
export type CouplePose = { w: SP; r: SP; wx: number; rx: number };
/** the couple's frame: centre cx on floor y; Walter at cx - gap/2 (faces right), Rose at cx + gap/2 (flip) */
export const GAP17 = 116;
/** rock step on the beat: t seconds; returns the couple's shift + each foot's world spot and lift.
 *  On every beat the couple has rocked one step: towards her (+) on even beats, back (-) on odd ones. */
export const rockStep = (t: number, s = 1, amp = 22) => {
  const p = t / BEAT17, k = Math.floor(p), u = p - k, dir = k % 2 ? -1 : 1;
  // the move happens in the half-beat BEFORE the beat lands (lands ON the beat), lead foot first, trail foot after
  const from = -dir * amp * s, to = dir * amp * s, mv = (a: number, b: number) => from + (to - from) * sm((u - a) / (b - a));
  // between beats (u small) we hold the landed position of the previous beat
  const X = mv(0.45, 1.0), lead = mv(0.4, 0.85), trail = mv(0.6, 1.05);
  const lift = (a: number, b: number) => 14 * s * Math.sin(Math.PI * Math.max(0, Math.min(1, (u - a) / (b - a))));
  return { X, lead, trail, liftLead: lift(0.4, 0.85), liftTrail: lift(0.6, 1.05), dir };
};
/** closed hold at centre cx, floor y. t drives the rock step (omit for a still hold). old = smaller steps. */
export const holdPose = (cx: number, y: number, s = 1, t?: number, o: { old?: boolean; gap?: number; lean?: number } = {}): CouplePose => {
  const g = (o.gap ?? GAP17) * s, rs = t === undefined ? { X: 0, lead: 0, trail: 0, liftLead: 0, liftTrail: 0, dir: 1 } : rockStep(t, s, o.old ? 8 : 14);
  const sr = s * S_ROSE17, wx = cx - g / 2 + rs.X, rx = cx + g / 2 + rs.X, lean = o.lean ?? 4;
  const wb: Body = { x: wx, y, s, lean }, rb: Body = { x: rx, y, s: sr, flip: true, lean };
  // feet: when moving towards her (dir +) his FRONT foot leads and her BACK foot... her near foot steps back first
  const fwd = rs.dir > 0;
  const wF: Pt = [cx - g / 2 + 26 * s + (fwd ? rs.lead : rs.trail), y - (fwd ? rs.liftLead : rs.liftTrail)], wB: Pt = [cx - g / 2 - 22 * s + (fwd ? rs.trail : rs.lead), y - (fwd ? rs.liftTrail : rs.liftLead)];
  const rF: Pt = [cx + g / 2 - 24 * sr + (fwd ? rs.trail : rs.lead), y - (fwd ? rs.liftTrail : rs.liftLead)], rB: Pt = [cx + g / 2 + 22 * sr + (fwd ? rs.lead : rs.trail), y - (fwd ? rs.liftLead : rs.liftTrail)];
  const waist = toWorld(rb, [4, -272]), shoulder = toWorld(wb, [16, -378]), join: Pt = [cx + rs.X + 2 * s, y - 384 * s];
  return {
    wx, rx,
    w: { x: wx, y, s, lean, legsCustom: stand(wb, wF, wB), armF: reach(wb, waist, 1), armB: reach(wb, join, 1), pin: "FB" },
    r: { x: rx, y, s: sr, flip: true, lean, legsCustom: stand(rb, rF, rB), armF: reach(rb, shoulder, 1), armB: reach(rb, [join[0] + 6, join[1] + 4], 1), pin: "FB" },
  };
};
/** the same hold with nobody in it (Walter alone): his arms around the air where she would be */
export const aloneHold = (cx: number, y: number, s = 1, t?: number): SP => {
  const w = holdPose(cx, y, s, t, { old: true }).w, b: Body = { x: w.x, y, s, lean: w.lean };
  return { ...w, armF: reach(b, [w.x + 96 * s, y - 286 * s], 1), armB: reach(b, [w.x + 104 * s, y - 372 * s], 1) };
};
/** the twirl: u 0..1 = one full turn under his raised far arm; returns her squash (scaleX about rx) too */
export const twirlPose = (cx: number, y: number, s = 1, u: number) => {
  const sr = s * S_ROSE17, g = 168 * s, wx = cx - g / 2, rx = cx + g / 2, a = u * Math.PI * 2, c = Math.cos(a), cs = Math.sign(c) * Math.max(0.32, Math.abs(c));
  const wb: Body = { x: wx, y, s, lean: 6 }, H: Pt = [rx - 40 * s, y - 470 * s];
  // her hand must land on H after the squash: body-space x = (H - rx) / cs (flip handled by her facing)
  const hb: Body = { x: rx, y, s: sr, flip: true }, hTarget: Pt = [rx + (H[0] - rx) / cs, H[1]];
  const turn = Math.sin(a), stepL: Pt = [rx - 20 * sr + 10 * turn * s, y], stepR: Pt = [rx + 18 * sr - 10 * turn * s, y - 8 * s * Math.max(0, Math.sin(a * 2))];
  return {
    wx, rx, cs, flare: 0.15 + 0.75 * Math.sin(Math.PI * Math.min(1, Math.max(0, u))),
    w: { x: wx, y, s, lean: 6, legsCustom: stand(wb, [wx + 30 * s, y], [wx - 26 * s, y]), armB: reach(wb, H, 1), armF: reach(wb, [wx + 50 * s, y - 250 * s], 1), pin: "B" } as SP,
    r: { x: rx, y, s: sr, flip: true, legsCustom: stand(hb, stepL, stepR), armB: reach(hb, hTarget, -1), armF: reach(hb, [rx - 70 * sr, y - 260 * sr], 1), pin: "B" } as SP,
  };
};
/** the dip: k 0..1, she leans back over his near arm, he bends over her */
export const dipPose = (cx: number, y: number, s = 1, k: number) => {
  const sr = s * S_ROSE17, g = 130 * s, e = sm(k), wx = cx - g / 2, rx = cx + g / 2 + 14 * e * s;
  const wl = 4 + 10 * e, rl = 4 - 22 * e;
  const wb: Body = { x: wx, y, s, lean: wl }, rb: Body = { x: rx, y, s: sr, flip: true, lean: rl };
  const back = toWorld(rb, [-24, -318]), shoulder = toWorld(wb, [16, -378]), out = toWorld(rb, [-100, -300]);
  return {
    wx, rx,
    w: { x: wx, y, s, lean: wl, legsCustom: stand(wb, [wx + 46 * s + 24 * e * s, y], [wx - 34 * s, y]), armF: reach(wb, back, 1), armB: reach(wb, [rx - 30 * s, y - 330 * s], 1), pin: "FB" } as SP,
    r: { x: rx, y, s: sr, flip: true, lean: rl, legsCustom: stand(rb, [rx - 28 * sr, y], [rx + 34 * sr * e + 18 * sr, y]), armF: reach(rb, shoulder, 1), armB: reach(rb, out, -1), pin: "FB" } as SP,
  };
};
/** his near arm drawn again ON TOP of her (his hand rests on her waist / back): same look as the Stick's own arm */
export const ArmOver17: React.FC<{ p: SP; top: string; skin?: string }> = ({ p, top, skin = "#ffffff" }) => {
  const b: Body = { x: p.x, y: p.y, s: p.s ?? 1, flip: p.flip, lean: p.lean, off: (p.legsCustom as { off?: number } | undefined)?.off ?? 0 };
  const arm = p.armF ?? [[6, -290], [8, -212]], s = b.s ?? 1, P = [toWorld(b, [0, -368]), toWorld(b, arm[0]), toWorld(b, arm[1])];
  const pts = P.map((q) => q.join(",")).join(" ");
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={pts} stroke={INK} strokeWidth={(15 + 6.4) * s} /><polyline points={pts} stroke={top} strokeWidth={15 * s} />
    <circle cx={P[2][0]} cy={P[2][1]} r={11 * s} fill={skin} stroke={INK} strokeWidth={6.4 * s} /></g>;
};
