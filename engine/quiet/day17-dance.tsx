// Day 17 dance test (6 bars of "Amour plastique", 60 fps): every move lands ON the beat.
//   bars 1-2  young Walter + Rose in the 1975 dance hall: closed hold, rock step on every beat
//   bar 3     the twirl: she turns under his arm over beats 1-2 (lands on b3), back into the hold
//   bar 4     the dip: down over b1-b2 (lowest ON b3), held, up on b4
//   bar 5     now: old Walter alone in his room, dancing with nobody
//   bar 6     now: old Walter + old Rose, the same hold, smaller steps
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Contact } from "./day01-sets";
import { LifeCtx } from "./motion";
import { Walter17, Rose17, holdPose, aloneHold, twirlPose, dipPose, ArmOver17, WALTER17, WALTEROLD17, type CouplePose } from "./day17-cast";
import { SetDanceHall17, DanceHallLight17, F_DH17, SetCareRoom17, CareRoomLight17, F_CR17, camOn17 } from "./day17-sets";
import { BEAT17, BAR17 } from "./day17-beats";

type Pt = [number, number];
type SP = CouplePose["w"];
const sm = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };
const lp = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const la = (a: [Pt, Pt], b: [Pt, Pt], k: number): [Pt, Pt] => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
/** blend two Stick poses (position, lean, arms, legs) */
export const blendSP = (a: SP, b: SP, k: number): SP => {
  if (k <= 0) return a; if (k >= 1) return b;
  const A = a.legsCustom!, B = b.legsCustom!;
  return { ...b, x: a.x + (b.x - a.x) * k, lean: (a.lean ?? 0) + ((b.lean ?? 0) - (a.lean ?? 0)) * k,
    armF: la(a.armF!, b.armF!, k), armB: la(a.armB!, b.armB!, k),
    legsCustom: { F: la(A.F as [Pt, Pt], B.F as [Pt, Pt], k), B: la(A.B as [Pt, Pt], B.B as [Pt, Pt], k), off: (A.off ?? 0) + ((B.off ?? 0) - (A.off ?? 0)) * k } };
};
const blendC = (a: CouplePose, b: CouplePose, k: number): CouplePose => ({ w: blendSP(a.w, b.w, k), r: blendSP(a.r, b.r, k), wx: a.wx + (b.wx - a.wx) * k, rx: a.rx + (b.rx - a.rx) * k });

/** the young couple's dance at time t (s), centred at cx on floor y: hold -> twirl -> hold -> dip -> hold */
export const youngDance = (t: number, cx: number, y: number, s = 1) => {
  const tw0 = 2 * BAR17, tw1 = tw0 + 2 * BEAT17, dp0 = 3 * BAR17, dpLow = dp0 + 2 * BEAT17, dpUp = dp0 + 3 * BEAT17, dp1 = dp0 + 4 * BEAT17;
  const hold = holdPose(cx, y, s, t);
  let pose: CouplePose = hold, cs = 1, flare = 0, swing = 0, faceR: "smile" | "laugh" = "smile", faceW: "smile" | "grin" = "smile";
  if (t > tw0 - 0.25 && t < tw1 + 0.3) {
    const u = sm((t - tw0) / (tw1 - tw0)), tp = twirlPose(cx, y, s, u);
    const k = Math.min(sm((t - (tw0 - 0.25)) / 0.25), sm((tw1 + 0.3 - t) / 0.3));
    pose = blendC(hold, tp, k); cs = 1 + (tp.cs - 1) * k; flare = tp.flare * k; swing = -24 * Math.sin(u * Math.PI * 2) * k; faceR = "laugh"; faceW = "grin";
  } else if (t > dp0 - 0.1 && t < dp1 + 0.2) {
    const kd = t < dpLow ? sm((t - dp0) / (dpLow - dp0)) : t < dpUp ? 1 : 1 - sm((t - dpUp) / (dp1 - dpUp));
    const dpz = dipPose(cx, y, s, kd), kb = Math.min(sm((t - (dp0 - 0.1)) / 0.2), sm((dp1 + 0.2 - t) / 0.2));
    pose = blendC(hold, dpz, kb); swing = -30 * kd; faceR = "laugh"; faceW = "grin";
  }
  return { pose, cs, flare, swing, faceR, faceW };
};

const Shad: React.FC<{ x: number; y: number }> = ({ x, y }) => <Contact x={x} y={y} w={170} o={0.5} />;
export const DanceTest17: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / 60, f = t * 30;
  let scene: React.ReactNode;
  if (t < 4 * BAR17) {
    const y = F_DH17 + 260, cx = 540, d = youngDance(t, cx, y);
    const { w, r } = d.pose;
    scene = <g transform={camOn17(cx, y - 260, 1.8)}>
      <SetDanceHall17 f={f} id="dt1" />
      <Shad x={d.pose.wx} y={y} /><Shad x={d.pose.rx} y={y} />
      <Walter17 {...w} mouth={d.faceW} eye="soft" />
      <g transform={`translate(${d.pose.rx} 0) scale(${d.cs} 1) translate(${-d.pose.rx} 0)`}><Rose17 {...r} flare={d.flare} swing={d.swing} mouth={d.faceR} eye={d.faceR === "laugh" ? "shut" : "soft"} /></g>
      {d.cs > 0.999 && <ArmOver17 p={w} top={WALTER17.top} />}
      <DanceHallLight17 />
    </g>;
  } else if (t < 5 * BAR17) {
    const y = F_CR17 + 60, cx = 600, w = aloneHold(cx, y, 1, t);
    scene = <g transform={camOn17(cx - 40, y - 260, 1.8)}>
      <SetCareRoom17 f={f} id="dt2" /><Shad x={w.x} y={y} /><Walter17 old {...w} mouth="smile" eye="shut" /><CareRoomLight17 />
    </g>;
  } else {
    const y = F_CR17 + 60, cx = 560, p = holdPose(cx, y, 1, t, { old: true });
    scene = <g transform={camOn17(cx, y - 260, 1.8)}>
      <SetCareRoom17 f={f} id="dt3" /><Shad x={p.wx} y={y} /><Shad x={p.rx} y={y} />
      <Walter17 old {...p.w} mouth="smile" eye="shut" /><Rose17 age="old" {...p.r} mouth="smile" eye="shut" /><ArmOver17 p={p.w} top={WALTEROLD17.top} /><CareRoomLight17 />
    </g>;
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
      <LifeCtx.Provider value={{ on: true, f }}>{scene}</LifeCtx.Provider>
      {/* beat marker (test only): flashes ON every beat */}
      <circle cx={980} cy={1840} r={22} fill="#fff" opacity={0.15 + 0.7 * Math.max(0, 1 - ((t / BEAT17) % 1) * 5)} />
    </svg></AbsoluteFill>
  );
};
export const DANCE_TEST_FRAMES17 = Math.round(6 * BAR17 * 60);
