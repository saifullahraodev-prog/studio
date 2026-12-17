// Day 7 ("GLOVES") cast on Day 1's Stick figure. The hero is the plain bald white protagonist, as a man (the ring)
// and as a boy of ten (s 0.74, the flashback). Everyone else is gray. The only colour is his RED gloves.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Look, walk } from "./people";
import { Stick, StickProps } from "./day01-cast";
import { boxPose, torsoToWorld } from "./box";
import { BIKE_GRIP, Bicycle, Glove, HandWrap, PhotoFrame } from "./day07-props";

type P = [number, number];
type Arm = [P, P];
export const HERO7: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#e8ecef" };
export const RIVAL: Look = { skin: "#6b7178", hair: "#2a2e33", style: "bald", top: "#6b7178", bottom: "#2a2e33", shoe: "#3a3f45" };
export const REF: Look = { skin: "#b8bdc2", hair: "#5c6268", style: "short", top: "#d4d8dc", bottom: "#2a2e33", shoe: "#2a2e33" };
export const DAD7: Look = { skin: "#a9aeb3", hair: "#4a4f55", style: "short", top: "#7a828a", bottom: "#4a4f55", shoe: "#5c6268" };
export const MOM7: Look = { skin: "#b0b5ba", hair: "#3a3f45", style: "short", top: "#6b7178", bottom: "#4a4f55", shoe: "#5c6268" };
export const BOY_S = 0.74, RIVAL_S = 1.08;
export const RIVAL_GLOVE = "#3a3f45", RIVAL_GLOVE_D = "#24282d";

/** Gloves (or cloth wraps) on a Stick's hands. The NEAR (F) glove is drawn over the figure; the FAR (B) glove is
 *  drawn behind it (owner: the guard must sit right: the far glove hides behind the head, only its front shows).
 *  `which` picks one hand so the caller can layer them; kind "red" | "rival" | "wrap". */
export const HandsOn: React.FC<{ x: number; y: number; s: number; flip?: boolean; lean?: number; off?: number; dx?: number; armF: Arm; armB: Arm; kind: "red" | "rival" | "wrap"; f?: number; which?: "F" | "B" | "FB" }> = ({ x, y, s, flip, lean = 0, off = 0, armF, armB, kind, f = 0, which = "FB" }) => {
  const pose = { dx: 0, lean, legs: { off } } as unknown as Parameters<typeof torsoToWorld>[1];
  const at = (arm: Arm) => {
    const e = torsoToWorld(arm[0], pose, x, y, s), h = torsoToWorld(arm[1], pose, x, y, s);
    const m = (p: P): P => (flip ? [2 * x - p[0], p[1]] : p);
    const E = m(e), H = m(h);
    return { h: H, a: (Math.atan2(H[1] - E[1], H[0] - E[0]) * 180) / Math.PI };
  };
  const one = (arm: Arm, k: number) => {
    const g = at(arm);
    if (kind === "wrap") return <HandWrap key={k} x={g.h[0]} y={g.h[1]} ang={g.a} s={s} f={f} />;
    return kind === "red" ? <Glove key={k} x={g.h[0]} y={g.h[1]} ang={g.a} s={s} flipThumb={flip} />
      : <Glove key={k} x={g.h[0]} y={g.h[1]} ang={g.a} s={s} col={RIVAL_GLOVE} colD={RIVAL_GLOVE_D} flipThumb={flip} />;
  };
  return <g>{which.includes("B") && one(armB, 0)}{which.includes("F") && one(armF, 1)}</g>;
};
/** The forearm stops where the glove cuff begins (so a far glove behind the body is not crossed by its own arm). */
const intoCuff = (arm: Arm, by: number): Arm => {
  const [e, h] = arm, dx = h[0] - e[0], dy = h[1] - e[1], L = Math.hypot(dx, dy) || 1, k = Math.max(0, 1 - by / L);
  return [e, [e[0] + dx * k, e[1] + dy * k]];
};
/** A Stick fighter with gloves in one call (pose from boxPose, or any arms). Far glove behind, near glove in front. */
export const Fighter: React.FC<Omit<StickProps, "armF" | "armB"> & { armF: Arm; armB: Arm; kind: "red" | "rival" | "wrap"; f?: number }> = (p) => {
  const { kind, f, ...st } = p;
  const gloved = kind !== "wrap";
  const hp = { x: st.x, y: st.y, s: st.s ?? 1, flip: st.flip, lean: st.lean, off: st.legsCustom?.off ?? 0, armF: p.armF, armB: p.armB, kind, f };
  return (
    <g>
      {gloved && <HandsOn {...hp} which="B" />}
      <Stick {...st} hands={!gloved} armB={gloved ? intoCuff(p.armB, 30) : p.armB} />
      <HandsOn {...hp} which={gloved ? "F" : "FB"} />
    </g>
  );
};
/** Referee's bow tie (holdM, torso frame). */
export const BowTie = () => <path d="M-6,-382 L-20,-392 L-20,-372 Z M8,-382 L22,-392 L22,-372 Z" fill="#1a1c1f" stroke="#121416" strokeWidth={3} strokeLinejoin="round" />;

/* ---------- cast sheet ---------- */
export const D7CS_W = 2420, D7CS_H = 1820;
export const Day07CastSheet: React.FC = () => {
  const cell = (col: number, row: number, label: string, el: React.ReactNode, sub?: string) => {
    const x = 30 + col * 340, y = 90 + row * 880;
    return (
      <g key={`${col}-${row}`}>
        <rect x={x} y={y} width={310} height={700} rx={16} fill="#2a2e33" />
        <svg x={x} y={y} width={310} height={700} viewBox="-155 -650 310 700" overflow="hidden">{el}</svg>
        <text x={x + 155} y={y + 744} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ddd">{label}</text>
        {sub && <text x={x + 155} y={y + 776} textAnchor="middle" fontFamily={BOLD} fontWeight={600} fontSize={19} fill="#999">{sub}</text>}
      </g>
    );
  };
  const g = boxPose(0.1, [], { gloves: true });
  const jab = boxPose(0.5, [{ t: 0.5, kind: "jab" }], { gloves: true }), kidJab = boxPose(0.5, [{ t: 0.5, kind: "jab" }]);
  const w = walk(1.1, 1.0);
  const HIT: { armF: Arm; armB: Arm } = { armF: [[-10, -300], [20, -236]], armB: [[-40, -300], [-50, -228]] };
  const MOM_ARM: Arm = [[30, -300], [62, -318]], MOM_ARM_B: Arm = [[24, -302], [54, -330]];
  const DAD_GRIP: Arm = [[54, -322], [100, -282]];
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D7CS_W} ${D7CS_H}`} width="100%" height="100%">
        <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 7 · GLOVES · the cast (hero = plain bald white · everyone else gray · red gloves only)</text>
        {/* row 1: the ring */}
        {cell(0, 0, "HERO · guard", <Fighter x={-40} y={0} s={1} look={HERO7} shorts kind="red" legsCustom={g.legs} armF={g.armF} armB={g.armB} lean={g.lean} tilt={g.tilt} footAngleF={g.footAngleF} footAngleB={g.footAngleB} brow={-0.6} />, "shorts, red gloves")}
        {cell(1, 0, "HERO · jab", <Fighter x={-90} y={0} s={1} look={HERO7} shorts kind="red" legsCustom={jab.legs} armF={jab.armF} armB={jab.armB} lean={jab.lean} tilt={jab.tilt} footAngleF={jab.footAngleF} footAngleB={jab.footAngleB} brow={-0.8} />)}
        {cell(2, 0, "HERO · takes the uppercut", <Fighter x={10} y={0} s={1} look={HERO7} shorts kind="red" lean={-16} tilt={-26} eye="shut" brow={1} {...HIT} />, "head snaps back")}
        {cell(3, 0, "RIVAL · guard", <Fighter x={80} y={0} s={RIVAL_S} flip look={RIVAL} shorts kind="rival" legsCustom={g.legs} armF={g.armF} armB={g.armB} lean={g.lean} tilt={g.tilt} footAngleF={g.footAngleF} footAngleB={g.footAngleB} brow={-1} />, "darker gray, bigger, gray gloves")}
        {cell(4, 0, "REFEREE · counting", <Stick x={-60} y={0} s={1} look={REF} lean={18} tilt={10} brow={0} armF={[[60, -300], [140, -330]]} armB={[[-10, -300], [0, -230]]} holdM={<BowTie />} />, "light shirt, bow tie")}
        {cell(5, 0, "REFEREE · stands", <Stick x={0} y={0} s={1} look={REF} holdM={<BowTie />} />)}
        {cell(6, 0, "scale check", <g><Fighter x={-125} y={0} s={0.7} look={HERO7} shorts kind="red" legsCustom={g.legs} armF={g.armF} armB={g.armB} lean={g.lean} tilt={g.tilt} footAngleF={g.footAngleF} footAngleB={g.footAngleB} brow={-0.6} /><Fighter x={125} y={0} s={0.7 * RIVAL_S} flip look={RIVAL} shorts kind="rival" legsCustom={g.legs} armF={g.armF} armB={g.armB} lean={g.lean} tilt={g.tilt} footAngleF={g.footAngleF} footAngleB={g.footAngleB} brow={-1} /></g>, "hero vs rival")}
        {/* row 2: the flashback */}
        {cell(0, 1, "BOY · cloth wraps", <Fighter x={-60} y={0} s={BOY_S} look={HERO7} kind="wrap" f={10} legsCustom={kidJab.legs} armF={kidJab.armF} armB={kidJab.armB} lean={kidJab.lean} tilt={kidJab.tilt} footAngleF={kidJab.footAngleF} footAngleB={kidJab.footAngleB} brow={-0.4} />, "age 10, punching the air")}
        {cell(1, 1, "BOY · asks", <Stick x={0} y={0} s={BOY_S} look={HERO7} eye="soft" brow={1} tilt={-10} />, "\"Dad... can I get real gloves?\"")}
        {cell(2, 1, "BOY · red gloves", <Fighter x={-30} y={0} s={BOY_S} look={HERO7} kind="red" legsCustom={g.legs} armF={g.armF} armB={g.armB} lean={g.lean} tilt={g.tilt} footAngleF={g.footAngleF} footAngleB={g.footAngleB} brow={-0.3} />, "the gift")}
        {cell(3, 1, "DAD", <Stick x={0} y={0} s={1.02} look={DAD7} eye="soft" brow={0.3} />, "work shirt, short hair")}
        {cell(4, 1, "DAD · walks the bike", <g><g transform="scale(0.8)"><Stick x={-20} y={0} s={1.02} look={DAD7} legsCustom={w.legs} armF={DAD_GRIP} armB={w.armB} eye="down" /><Bicycle x={-20 + 1.02 * 100 - 92} y={0} s={1} /></g></g>, "to sell it")}
        {cell(5, 1, "MOM · with his photo", <g><rect x={-150} y={-106} width={260} height={22} fill="#7a7068" stroke="#121416" strokeWidth={4} /><Stick x={-20} y={0} s={0.96} look={MOM7} legs="sit" lean={14} tilt={14} eye="shut" brow={1} tear={0.5} armF={MOM_ARM} armB={MOM_ARM_B} holdM={<PhotoFrame x={78} y={-332} s={1} r={-12} />} /></g>, "sits, crying")}
        {cell(6, 1, "BOY · at the door", <Fighter x={0} y={0} s={BOY_S} look={HERO7} kind="red" eye="down" brow={1} tear={0.4} armF={[[10, -300], [24, -226]]} armB={[[-6, -300], [-2, -226]]} />, "\"I'll win it for you, Dad.\"")}
      </svg>
    </AbsoluteFill>
  );
};
export const _d7c = { BIKE_GRIP };
