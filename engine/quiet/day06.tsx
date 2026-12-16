// Day 6 · TREADMILL · shots + video (owner approved plan 2026-12-16; beats in day06-beats.ts).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Stick } from "./day01-cast";
import { runCycle, runStride } from "./day04-cast";
import { LifeCtx, camEase, sp, stag } from "./motion";
import { walkGait } from "./gait";
import { elbow } from "./exercise";
import { SITFLOOR } from "./day05-cast";
import { KNEEL2, crawlHand, mixLegs, prone } from "./crawl";
import { HeroRimLight, MotivatedLight, WallCastShadow, WhipBlur } from "./lighting";
import { Pop } from "./day01";
import { BOLD } from "./kit";
import { BELT_Y, DECK_X1, FLOOR_Y, LANES, LANE_H, LANE_S, Lane, LaneUi, PX_M, RUN_X, Treadmill } from "./day06-sets";

/** Runner looks: plain and bald, one tone per lane (owner: protagonist plain and bald). */
export const RUNNER_LOOK = LANES.map((L, i) => ({
  skin: L.color, hair: L.color, style: "bald" as const,
  top: L.color, bottom: i === 0 ? "#e4e7ea" : i === 1 ? "#9ea4aa" : "#555b62", shoe: i === 0 ? "#c4c9ce" : i === 1 ? "#8d939a" : "#4a4f55",
}));

/** Set approval still: all three lanes, runners mid-stride, counters at the plan's 5 s values. */
export const Day06Set: React.FC = () => {
  const miles = [3.5, 2.5, 2.2], eff = [0.6, 0.5, 0.9], ph = [0.15, 0.4, 0.65];
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
        {[0, 1, 2].map((i) => {
          const r = runCycle(ph[i], eff[i]);
          return (
            <Lane key={i} y={i * LANE_H} i={i} miles={miles[i]}>
              <Treadmill id={`s${i}`} belt={i * 0.37} />
              <Stick x={RUN_X} y={BELT_Y} s={LANE_S} look={RUNNER_LOOK[i]} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} eye="open" />
              <Treadmill id={`s${i}f`} belt={0} front />
            </Lane>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ======================================================================================================
   TIMELINE (owner-approved plan). Video 0 = ELECTROSOULS 39.360 s (the first drop, beat 19 of the grid
   30.454 + k * 0.46875 s), so every beat in the video is at k * BEAT. Cuts snapped to beats: 11, 30, 51.
   Footfalls land on beats: a run cycle has 2 footfalls (t = k/2), so a lane's phase is a whole or half
   number on every beat. JOG = 1 footfall per beat (0.5 cycle/beat), SPRINT = 2 per beat (1 cycle/beat).
   ====================================================================================================== */
/** Owner 2026-12-16: music changed to REVENGE (Super Slowed): 122.64 BPM, beats at song 0.069 + k * 0.48925 s,
 *  the full drop on beat 33 (16.214 s). (Was ELECTROSOULS at 128 BPM.) */
export const BEAT = 0.48925;
/** Owner 2026-12-16: the block 1 lines come while they stand, just before they start. So the video opens with a
 *  4-beat standing pre-roll over the song's riser; the drop (song 39.360) lands at PRE and they take off on it. */
export const PRE = 4 * BEAT, SONG_AT = 0.069 + 33 * BEAT - PRE;
export const CUT_B = [0, 11, 30, 51];
export const CUT_S = CUT_B.map((b, k) => (k === 0 ? 0 : PRE + b * BEAT));
export const END_S = PRE + 36;
export const D6_FRAMES = Math.round(END_S * 60);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (k: number) => { const c = c01(k); return c * c * (3 - 2 * c); };
const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;

/** Leg phase (cycles) at beat b. Standing start: the first footfall comes on beat 1 (sprint) or beat 2 (jog). */
const phaseJog = (b: number) => (b < 2 ? 0.125 * b * b : 0.5 + 0.5 * (b - 2));
const phaseSprint = (b: number) => (b < 1 ? 0.5 * b * b : 0.5 + (b - 1));
/** OBSESSION: jogs with DISCIPLINE at first, switches to sprint cadence on beat 8 (3.75 s). */
const phaseObs = (b: number) => (b < 8 ? phaseJog(b) : phaseJog(8) + (b - 8));
/** MOTIVATION: sprints from beat 1, drops to jog cadence on beat 8. (Blocks 2+ add the stumble and the stop.) */
const phaseMot = (b: number) => (b < 8 ? phaseSprint(b) : phaseSprint(8) + 0.5 * (b - 8));

export type LaneState = { t: number; effort: number; start: number };
/** Block 3 starts here (music seconds). */
export const TOLL = 30 * BEAT;
/** Effort (stride size / knee lift) per lane at video second s. start = 0..1 blend from standing into the run. */
export const laneState = (i: number, sv: number): LaneState => {
  const s = Math.max(0, sv - PRE), b = s / BEAT, start = sv < PRE ? 0 : smooth(b / (i === 2 ? 1 : 2));
  if (i === 0) {
    const t = phaseObs(b), base = lerpN(0.5, 0.75, c01(s / 5)) + 0.25 * c01((s - 5) / 9);
    const toll = smooth((s - TOLL) / 1.5);                              // block 3: one leg weaker -> uneven strides
    return { t, effort: base * (1 - toll * (0.08 + 0.07 * Math.cos(2 * Math.PI * t))), start };
  }
  if (i === 1) return { t: phaseJog(b), effort: 0.55, start };
  const burst = 0.95 * smooth(b / 1.2), fade = 1 - 0.65 * smooth((s - 2.6) / 4.6);
  return { t: phaseMot(b), effort: Math.max(0.3, burst * fade), start };
};

/** Story-time miles (the counters): DISCIPLINE even, OBSESSION escalating, MOTIVATION fades and stops at 2.4. */
/* Owner 2026-12-16: faster counters: OBSESSION hits 100 MI as he collapses, MOTIVATION stops at 10 MI. Same shapes as
   the approved table, scaled: x 100/21.9 for OBSESSION and DISCIPLINE, MOTIVATION normalised to 10. */
const MI_K = 100 / 21.9, MOT_STOP = 10;
export const milesAt = (i: number, sv: number) => {
  const s = Math.max(0, sv - PRE), c = Math.min(s, C4);                   // OBSESSION's curve keys off the collapse beat
  if (i === 1) return MI_K * 0.5 * s;
  if (i === 2) return s >= 9 ? MOT_STOP : (MOT_STOP * (1 - Math.exp(-s / 2.2))) / (1 - Math.exp(-9 / 2.2));
  if (s < 14) return MI_K * (0.6 * s + (0.25 * s * s) / 14);
  if (s < C4) return MI_K * 11.9 + ((100 - MI_K * 11.9) * (c - 14)) / (C4 - 14);
  return 100 + MI_K * 0.375 * (s - C4);
};

/* ---------- MOTIVATION quits (block 2, music seconds): tired jog -> stumble + grab the rail + hit stop -> the belt winds
   down while he walks it out holding the rail -> lets go and sits down on the stopped belt, head down. ---------- */
export const MQ = { stumble: 7.5, grab: 8.2, halt: 9.6, sit0: 9.9, sit1: 11.1 };
const runSpeed = (i: number, sv: number) => {                    // belt speed (units/s) while running
  const a = laneState(i, sv - 1 / 120), z = laneState(i, sv + 1 / 120);
  return (z.t - a.t) * 120 * runStride(z.effort) * z.start;
};
/** Belt speed (units/s) per lane. MOTIVATION's belt eases to a stop between grab and halt. */
/* ---------- the collapse (block 4, music seconds). His legs give out mid-stride, knees hit the moving belt (the impact),
   the belt carries him back while he tips forward onto his hands, he drops prone, then drags himself forward with his
   arms, one pull every 2 beats; his legs trail behind and hang off the rear of the belt. The belt slows to his pace. ---------- */
export const C4 = 51 * BEAT;
export const OC = { buckle: C4 + 0.45, knees: C4 + 0.85, hands: C4 + 1.35, prone: C4 + 1.9, payoff: 30.0 };
const PULL_BEATS = 2, V_CRAWL = 150 / LANE_S;                              // belt speed while he crawls (units/s): 150 px/s
export const beltSpeed = (i: number, sv: number) => {
  if (i === 0) {
    const m = sv - PRE;
    if (m < OC.buckle) return runSpeed(0, sv);
    return lerpN(runSpeed(0, PRE + OC.buckle), V_CRAWL, smooth((m - OC.buckle) / (OC.knees - OC.buckle)));
  }
  if (i !== 2) return runSpeed(i, sv);
  const m = sv - PRE;
  if (m < MQ.grab) return runSpeed(2, sv);
  return runSpeed(2, PRE + MQ.grab) * (1 - smooth((m - MQ.grab) / (MQ.halt - MQ.grab)));
};
/** Belt travel (metres) = sum of belt speed per frame, so the slats move exactly with the planted foot. */
const beltCache: number[][] = [[], [], []];
export const beltAt = (i: number, frame: number) => {
  const C = beltCache[i];
  if (C.length === 0) C.push(0);
  for (let k = C.length; k <= frame; k++) C.push(C[k - 1] + beltSpeed(i, (k - 0.5) / 60) / 60 / 274);
  return C[frame];
};
/** How far the belt has carried him back since his knees hit (px), up to the first pull (then the crawl holds him). */
const carry: number[] = [];
const carryAt = (frame: number) => {
  if (carry.length === 0) carry.push(0);
  for (let k = carry.length; k <= frame; k++) {
    const m = (k - 0.5) / 60 - PRE;
    carry.push(carry[k - 1] + (m > OC.knees && m < OC.prone ? (beltSpeed(0, (k - 0.5) / 60) * LANE_S) / 60 : 0));
  }
  return carry[frame];
};
/** MOTIVATION's walking phase while the belt winds down: cycles = belt travel / ground per walk cycle. */
const WALK_S = 0.55, WALK_PER = walkGait(1, { stride: WALK_S }).x - walkGait(0, { stride: WALK_S }).x;
const motWalk: number[] = [];
const motWalkAt = (frame: number) => {
  if (motWalk.length === 0) motWalk.push(0);
  for (let k = motWalk.length; k <= frame; k++) {
    const sv = (k - 0.5) / 60, m = sv - PRE;
    motWalk.push(motWalk[k - 1] + (m > MQ.grab ? beltSpeed(2, sv) / 60 / WALK_PER : 0));
  }
  return motWalk[frame];
};
/** Lane point -> MOTIVATION's torso-local frame (for hands on the rail). */
const toLocal = (X: number, Y: number, dx: number, lean: number, off: number): [number, number] => {
  const lx = (X - RUN_X - dx) / LANE_S, ly = (Y - BELT_Y) / LANE_S - off, a = (-lean * Math.PI) / 180, ddy = ly + 214;
  return [lx * Math.cos(a) - ddy * Math.sin(a), -214 + lx * Math.sin(a) + ddy * Math.cos(a)];
};
const RAIL_Y = FLOOR_Y - PX_M + 4, GRIP_X = DECK_X1 - 40 - 0.45 * PX_M;

const STAND_LEGS = { B: [[-12, -108], [-20, 0]] as [number, number][], F: [[10, -108], [16, 0]] as [number, number][], off: 0 };
const mixPt = (a: [number, number], b: [number, number], k: number): [number, number] => [lerpN(a[0], b[0], k), lerpN(a[1], b[1], k)];
const mix2 = (a: [number, number][], b: [number, number][], k: number) => [mixPt(a[0], b[0], k), mixPt(a[1], b[1], k)] as [[number, number], [number, number]];

/** OBSESSION from the buckle on. */
const collapsePose = (m: number, frame: number, run: Pose): Pose => {
  const A = (a: number, b: number) => c01(sp(m * 30, a * 30, b * 30));
  const k1 = A(OC.buckle, OC.knees), k2 = A(OC.knees, OC.hands), k3 = A(OC.hands, OC.prone);
  const back = 80 * k1 - carryAt(frame);                                 // pitches forward as his legs go, then the belt carries him back
  // legs: running -> both knees down -> prone, trailing off the rear of the belt
  const hipX = RUN_X + back;
  const edge = (hipX - (250 + 30)) / LANE_S, drop = (FLOOR_Y - BELT_Y) / LANE_S;
  const ph = (m - OC.prone) / (PULL_BEATS * BEAT);                        // pull cycles since he went prone
  const surge = m > OC.prone ? Math.sin(2 * Math.PI * ph) : 0;            // each pull jolts the body a little
  const legs = mixLegs(mixLegs(run.legs as never, KNEEL2, k1), prone(edge, drop, 0.5 + 0.5 * surge), k3);
  const lean = lerpN(lerpN(run.lean, 8, k1), 62, k2) + 20 * k3 - 2.5 * surge * k3;
  const dx = back + 6 * surge * k3;
  // hands: flail forward while falling, catch on the belt, then the crawl (planted hands ride back with the belt)
  const shW = (ln: number, off: number): [number, number] => {           // shoulder in lane coords
    const a = (ln * Math.PI) / 180;
    return [RUN_X + dx + LANE_S * 154 * Math.sin(a), BELT_Y + LANE_S * (-214 - 154 * Math.cos(a) + off)];
  };
  const sh = shW(lean, legs.off), PALM = 11 * LANE_S, STROKE = V_CRAWL * LANE_S * PULL_BEATS * BEAT / 2 * 2;
  const reachX = sh[0] + 140;                                            // reach past the head, then pull back to the shoulder
  const handW = (side: number): [number, number] => {
    if (m < OC.hands) { const fall = c01((m - OC.knees) / (OC.hands - OC.knees)); return [sh[0] + 70 + 20 * side, lerpN(sh[1] + 60, BELT_Y - PALM, fall)]; }
    const [hx, hy] = crawlHand(Math.max(0, ph) / 2 + (side > 0 ? 0 : 0.5), STROKE, 16);   // low recovery: the hand stays under the face
    const crawlW: [number, number] = [reachX + hx, BELT_Y - PALM + hy];
    if (m < OC.prone) return [lerpN(sh[0] + 64 + 16 * side, crawlW[0], k3), BELT_Y - PALM];
    return crawlW;
  };
  const toL = (w: [number, number]) => toLocal(w[0], w[1], dx, lean, legs.off);
  const armTo = (w: [number, number]): [[number, number], [number, number]] => { const h = toL(w); return [elbow(h, 1), h]; };   // elbows bend down toward the belt
  const catchK = c01((m - OC.knees) / 0.35);
  const armF = mix2(run.armF, armTo(handW(1)), catchK), armB = mix2(run.armB, armTo(handW(-1)), catchK);
  const tilt = lerpN(lerpN(run.tilt, 12, k1), -20, k2) - 34 * k3 + 4 * surge * k3;   // the head comes up to look ahead
  return { legs, armF, armB, lean, dx, tilt, brow: -1,                   // angry: glaring ahead while he drags, squeezing on each pull
    eye: m < OC.knees + 0.4 ? "wide" : m > OC.prone && Math.sin(ph * Math.PI * 2) > 0.6 ? "shut" : "down",
    footF: k1 > 0.5 ? lerpN(70, 55, k3) : undefined, footB: k1 > 0.5 ? lerpN(74, 60, k3) : undefined };
};
type Pose = { legs: { F: [[number, number], [number, number]]; B: [[number, number], [number, number]]; off: number };
  armF: [[number, number], [number, number]]; armB: [[number, number], [number, number]]; lean: number; dx: number;
  tilt: number; eye: "open" | "down" | "shut" | "wide"; footF?: number; footB?: number; brow?: number; tear?: number };
/** One lane's runner pose at video second s. */
export const runnerPose = (i: number, s: number, frame = Math.round(s * 60)): Pose => {
  const L = laneState(i, s), r = runCycle(L.t, L.effort), k = L.start;
  const legs = { F: mix2(STAND_LEGS.F, r.legs.F, k), B: mix2(STAND_LEGS.B, r.legs.B, k), off: lerpN(0, r.legs.off, k) };
  const armF = mix2([[6, -290], [8, -212]], r.armF, k), armB = mix2([[-6, -290], [-4, -212]], r.armB, k);
  const fwd = i === 2 ? 70 * c01((L.effort - 0.55) / 0.4) * k : 0;          // MOTIVATION surges toward the console
  const run: Pose = { legs, armF, armB, lean: r.lean * k, dx: fwd, tilt: 0, eye: "open" };
  const m = s - PRE;
  if (i === 0 && m >= OC.buckle) return collapsePose(m, frame, run);
  if (i === 0) {
    const toll = smooth((m - TOLL) / 1.5);
    const wob = toll * (3.2 * Math.sin(m * 2.3) + 1.6 * Math.sin(m * 5.1 + 1));
    // owner 2026-12-16: OBSESSION is ANGRY, not hurt: frustrated brows (inner ends down) from block 2 on, a narrowed
    // glare, and in the toll a hard squeeze of the eyes now and then as he forces each stride
    const anger = smooth((m - 9) / 5);
    return { ...run, lean: run.lean + 2 * toll + wob, tilt: toll * (8 + 5 * Math.sin(m * 3.1)), brow: anger > 0.05 ? -anger : undefined,
      eye: toll > 0.4 && Math.sin(m * 1.7) > 0.7 ? "shut" : anger > 0.3 ? "down" : "open" };
  }
  if (i !== 2) return run;
  if (m < MQ.stumble) {                                                   // tiring: head and arms drop as the effort fades
    const tired = smooth((m - 4) / 3.5);
    return { ...run, tilt: 10 * tired, eye: tired > 0.5 ? "down" : "open", lean: run.lean - 3 * tired };
  }
  // stumble -> lurch forward and grab the rail (hands lock to it), then walk the slowing belt out
  const g = c01(sp(m * 30, MQ.stumble * 30, MQ.grab * 30)), dx = lerpN(fwd, 92, g);
  const lean = lerpN(run.lean - 3, 22, g) + 6 * Math.sin(Math.PI * c01((m - MQ.stumble) / 0.35));   // the trip pitches him forward
  const v = beltSpeed(2, s), v0 = beltSpeed(2, PRE + MQ.grab - 0.01), amp = m > MQ.grab ? c01(v / Math.max(1, v0)) : 1;
  const w = walkGait(motWalkAt(frame), { stride: WALK_S * Math.max(0.15, amp), lean: 0 });
  const toWalk = smooth((m - MQ.stumble) / (MQ.grab - MQ.stumble));
  const still = smooth((m - MQ.halt + 0.3) / 0.5);                       // the belt stops: he stands still
  const wl = { F: mix2(w.legs.F, STAND_LEGS.F, still), B: mix2(w.legs.B, STAND_LEGS.B, still), off: lerpN(w.legs.off, 0, still) };
  const walkLegs = { F: mix2(run.legs.F, wl.F, toWalk), B: mix2(run.legs.B, wl.B, toWalk), off: lerpN(run.legs.off, wl.off, toWalk) };
  const hand = (dy: number): [[number, number], [number, number]] => { const h = toLocal(GRIP_X + dy, RAIL_Y, dx, lean, walkLegs.off); return [elbow(h, 1), h]; };
  const railF = hand(8), railB = hand(-6);
  const pre: Pose = { legs: walkLegs, armF: mix2(run.armF, railF, g), armB: mix2(run.armB, railB, g), lean, dx, tilt: 12, eye: "down",
    footF: toWalk > 0.5 ? w.footAngleF * (1 - still) : undefined, footB: toWalk > 0.5 ? w.footAngleB * (1 - still) : undefined };
  if (m < MQ.sit0) return pre;
  // lets go and sits down on the stopped belt: legs first, then the body, then the head (stag)
  const kL = c01(sp(m * 30, MQ.sit0 * 30, MQ.sit1 * 30)), kB = stag(m * 30, MQ.sit0 * 30, MQ.sit1 * 30, 1), kH = stag(m * 30, MQ.sit0 * 30, MQ.sit1 * 30, 2);
  const sit = SITFLOOR as unknown as Pose["legs"];
  const sLegs = { F: mix2(pre.legs.F, sit.F, kL), B: mix2(pre.legs.B, sit.B, kL), off: lerpN(pre.legs.off, sit.off, kL) };
  const knees: [[number, number], [number, number]] = [elbow([86, -300], 1), [86, -300]], kneesB: [[number, number], [number, number]] = [elbow([74, -296], 1), [74, -296]];
  return { legs: sLegs, armF: mix2(pre.armF, knees, kB), armB: mix2(pre.armB, kneesB, kB), lean: lerpN(lean, 18, kB), dx: lerpN(dx, -60, kL),
    tilt: lerpN(12, 24, kH), eye: "down", footF: kL > 0.5 ? undefined : pre.footF, footB: kL > 0.5 ? undefined : pre.footB };
};

/** Camera: zoom about a point plus a slow hand-held drift (STATIC_DRIFT). toScreen maps a set point to the screen. */
const camXf = (s: number, z: number, at: [number, number], drift: number) => {
  const dx = drift * Math.sin(s * 1.35), dy = drift * 0.7 * Math.cos(s * 1.1);
  return { tx: W / 2 + dx, ty: H / 2 + dy, z, at, toScreen: (p: [number, number]): [number, number] => [W / 2 + dx + z * (p[0] - at[0]), H / 2 + dy + z * (p[1] - at[1])] };
};
const Cam: React.FC<{ c: ReturnType<typeof camXf>; children: React.ReactNode }> = ({ c, children }) =>
  <g transform={`translate(${c.tx} ${c.ty}) scale(${c.z}) translate(${-c.at[0]} ${-c.at[1]})`} style={{ willChange: "transform" }}>{children}</g>;

/* ---------- speech bubbles (owner-picked lines 2026-12-16: block 3 = B, the rest = A; Day06_Treadmill_Lines.md) ----------
   A block's bubbles pop 2 s before its cut, top lane first, 0.25 s apart, and stay until the cut. Block 4's stay to the end. */
export const LINES: { lane: number; at: number; until: number; text: string }[] = (() => {
  const B: [number, string][][] = [
    [[0, "I have to prove|them wrong."], [1, "Same time as|yesterday."], [2, "New year.|New me!"]],
    [[0, "Not enough.|Faster."], [1, "I don't need a|reason anymore."], [2, "I'll start again|Monday."]],
    [[0, "Pain means|it's working."], [1, "Halfway is still|progress."], [2, "Maybe it's just|not for me."]],
    [[0, "I can't stop."], [1, "See you|tomorrow."]],
  ];
  const out: { lane: number; at: number; until: number; text: string }[] = [];
  B.forEach((blk, k) => blk.forEach(([lane, text], j) => {
    // block 1: while they stand before the drop, held until 1.6 s into the run; later blocks: 2 s before the cut
    // owner 2026-12-16: hold each caption ~2 s longer (block 1 stays 2 s more into the run; blocks 2-3 pop 4 s before the cut)
    const until = k === 0 ? PRE + 3.6 : k < 3 ? CUT_S[k + 1] : END_S;
    const at = k === 0 ? 0.25 + 0.25 * j : k === 1 && lane === 2 ? PRE + MQ.sit0 + 0.3 : k < 3 ? until - 4.0 + 0.25 * j : PRE + 31 + 0.5 * j;
    out.push({ lane, at, until, text });
  }));
  return out;
})();
const BUB_FS = 30, BUB_X = 40, BUB_W = 340, BUB_Y = 110;
/** Speech bubble beside the speaker: rounded box with a short tail from its left edge to the mouth (owner's lines
 *  are pre-broken with "|" so each row ends on a phrase). */
const SideBubble: React.FC<{ rows: string[]; mouth: [number, number] }> = ({ rows, mouth }) => {
  const h = rows.length * BUB_FS * 1.25 + 44, cy = BUB_Y + h * 0.62, R0 = BUB_X + BUB_W;
  const ty = Math.min(BUB_Y + h - 26, Math.max(BUB_Y + 26, cy));
  return (
    <g>
      <path d={`M${R0 - 2},${ty - 16} L${mouth[0]},${mouth[1]} L${R0 - 2},${ty + 12} Z`} fill="#17191c" stroke="#dfe3e6" strokeWidth={3} strokeLinejoin="round" />
      <rect x={BUB_X} y={BUB_Y} width={BUB_W} height={h} rx={24} fill="#17191c" stroke="#dfe3e6" strokeWidth={3} />
      <rect x={R0 - 6} y={ty - 14} width={8} height={24} fill="#17191c" />
      {rows.map((t, k) => <text key={k} x={BUB_X + BUB_W / 2} y={BUB_Y + 22 + BUB_FS + k * BUB_FS * 1.25 - 4} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={BUB_FS} fill="#f2f4f6" letterSpacing={0.5}>{t}</text>)}
    </g>
  );
};
/** The bubble for lane i at second s (or nothing). mouth = the speaker's mouth, in lane coordinates. */
const LaneBubble: React.FC<{ i: number; s: number; mouth: [number, number] }> = ({ i, s, mouth }) => {
  const L = LINES.find((l) => l.lane === i && s >= l.at && s < l.until);
  if (!L) return null;
  const rows = L.text.split("|");
  return <Pop t={(s - L.at) / 0.25} cx={BUB_X + BUB_W} cy={BUB_Y + 60}><SideBubble rows={rows} mouth={mouth} /></Pop>;
};

/* ---------- the toll (block 3): heat-orange strain marks bleeding through his shoes, and drops left on the belt that ride
   back with it and fall off the rear roller. Shoe angle mirrors Stick's footRoll so the marks sit on the shoes. ---------- */
const HEAT = "#ff7a2e", BLOOD = "#d0242a", BLOOD_D = "#8e1418";   // owner: the blood must read as red
const rollDeg = (leg: [[number, number], [number, number]], off: number) => {
  const dx = leg[1][0] - leg[0][0], dy = leg[1][1] - leg[0][1], lift = c01((-(leg[1][1] + off) - 4) / 40);
  return ((Math.atan2(-dx, dy) * 180) / Math.PI) * lift;
};
const ShoeMarks: React.FC<{ p: Pose; k: number }> = ({ p, k }) => {
  if (k <= 0) return null;
  const mark = (leg: [[number, number], [number, number]], j: number) => {
    const a = leg[1], r = (j === 1 ? p.footF : p.footB) ?? rollDeg(leg, p.legs.off);
    return <g key={j} transform={`translate(${RUN_X + p.dx + LANE_S * a[0]} ${BELT_Y + LANE_S * (a[1] + p.legs.off)}) scale(${LANE_S}) rotate(${r})`} opacity={k}>
      <path d="M14,-19 C26,-23 40,-15 44,-6 C42,-2 30,-2 22,-6 C16,-9 12,-14 14,-19 Z" fill={BLOOD} />
      <path d="M-11,-6 C-8,-14 2,-15 5,-7 C3,-2 -6,-1 -11,-6 Z" fill={BLOOD} opacity={0.9} />
      <path d="M-12,-1 L44,-1" stroke={BLOOD_D} strokeWidth={4} strokeLinecap="round" />
      <circle cx={30} cy={-12} r={3} fill={BLOOD_D} />
    </g>;
  };
  // blood running down each shin into the sock (along the last half of the lower leg)
  const shin = (leg: [[number, number], [number, number]], j: number) => {
    const W = (q: [number, number]): [number, number] => [RUN_X + p.dx + LANE_S * q[0], BELT_Y + LANE_S * (q[1] + p.legs.off)];
    const kn = W(leg[0]), an = W(leg[1]), at = (u: number): [number, number] => [lerpN(kn[0], an[0], u), lerpN(kn[1], an[1], u)];
    const a = at(0.5), b = at(0.96), d = at(0.72);
    return <g key={`s${j}`} opacity={k * (j === 0 ? 0.75 : 1)}>
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke={BLOOD} strokeWidth={7 * LANE_S} strokeLinecap="round" />
      <circle cx={d[0] + 5} cy={d[1]} r={4 * LANE_S} fill={BLOOD} />
    </g>;
  };
  return <g>{shin(p.legs.B, 0)}{mark(p.legs.B, 0)}{shin(p.legs.F, 1)}{mark(p.legs.F, 1)}</g>;
};
/** Drops: one at some footfalls after the toll sets in; each rides back with the belt from where the foot landed. */
const DROP_T0 = TOLL + 1.2;
const BX0 = 250 + 30, BX1 = DECK_X1 - 60;
const BeltDrops: React.FC<{ s: number; frame: number }> = ({ s, frame }) => {
  const m = s - PRE, out: React.ReactNode[] = [];
  const tNow = laneState(0, s).t;
  for (let k = Math.ceil(laneState(0, PRE + DROP_T0).t * 2); k / 2 <= tNow; k++) {
    if ((k * 7) % 2 !== 0) continue;                                    // about one footfall in two
    const tk = k / 2, bk = tk - phaseJog(8) + 8, sk = PRE + bk * BEAT;   // that footfall's time (sprint cadence)
    if (sk - PRE < DROP_T0 || sk > s || sk - PRE > OC.buckle) continue;
    const fk = Math.round(sk * 60), leg = runCycle(tk, laneState(0, sk).effort).legs, foot = k % 2 === 0 ? leg.F[1] : leg.B[1];
    const x0 = RUN_X + LANE_S * (foot[0] + 22), x = x0 - (beltAt(0, frame) - beltAt(0, fk)) * PX_M;
    if (x < BX0 - 4 || x > BX1) continue;
    const r = 4 + ((k * 13) % 4);
    out.push(<ellipse key={k} cx={x} cy={BELT_Y - 1} rx={r * 2.2} ry={r * 0.7} fill={BLOOD} opacity={0.9 * c01((x - BX0 + 4) / 14)} />);
  }
  return m >= DROP_T0 ? <g>{out}</g> : null;
};

/** The three lanes at video second s (frame for the belts). blur = how many shutter samples to draw for OBSESSION
 *  (close-ups only: fast limbs at high zoom strobe without it; same 180-degree shutter as the rope). */
/* ---------- lighting trial (owner 2026-12-16): lit = the lighting kit on (off = the approved final, unchanged).
   Each console is the lane's practical light: amber for OBSESSION (red once he collapses), monitor blue for the others
   (MOTIVATION's goes dark when he hits stop). It throws each runner's soft shadow on the wall behind, and wraps OBSESSION
   in a rim of its colour; the top of each lane falls into shadow. ---------- */
const CONSOLE: [number, number] = [DECK_X1 - 40 + 34, FLOOR_Y - 1.35 * PX_M + 22];
const laneLight = (i: number, s: number) => {
  const m = s - PRE;
  if (i === 0) { const red = smooth((m - C4) / 0.6); return { color: red > 0.5 ? "#ff2e2e" : "#ff7a2e", I: 0.75 + 0.35 * red }; }
  if (i === 2) return { color: "#3b82f6", I: 0.7 * (1 - smooth((m - MQ.grab) / 0.4)) };
  return { color: "#3b82f6", I: 0.7 };
};
const Lanes: React.FC<{ s: number; frame: number; blur?: number; solo?: number; lit?: boolean }> = ({ s, frame, blur = 0, solo = 0, lit = false }) => (
  <g>
    {/* close-up: only OBSESSION's lane; his floor runs on below so the next lane never peeks in */}
    {solo > 0 && <rect x={-200} y={FLOOR_Y} width={1480} height={1400} fill="#141418" opacity={solo} />}
    {[0, 1, 2].map((i) => {
      if (i > 0 && solo >= 1) return null;
      const p = runnerPose(i, s, frame), mStop = s - PRE > MQ.grab;
      return (
        <g key={i} opacity={i > 0 ? 1 - solo : 1}><Lane y={i * LANE_H} i={i} miles={milesAt(i, s)}
          ui={false} divider={solo < 0.5}>
          <Treadmill id={`v${i}`} belt={beltAt(i, frame)} screen={i === 0 ? "#ff7a2e" : i === 2 && mStop ? "#2a2d33" : "#6b7178"} />
          {lit && (() => { const L = laneLight(i, s); return L.I > 0.01 && <MotivatedLight id={`ml${i}`} x={CONSOLE[0]} y={CONSOLE[1]} color={L.color} core={18} pool={330}
            intensity={L.I} flicker={i === 0 ? 0.5 + 0.5 * Math.sin(s * 9) * Math.sin(s * 3.7) : 0} ceiling={{ y0: 0, y1: 260, opacity: 0.6, x0: -400, x1: 1480 }} />; })()}
          {lit && <WallCastShadow id={`sh${i}`} light={CONSOLE} anchor={[RUN_X + p.dx, BELT_Y]} distance={70} opacity={0.42} blur={14}
            render={() => <Stick x={RUN_X + p.dx} y={BELT_Y} s={LANE_S} look={RUNNER_LOOK[i]} footRoll={p.footF === undefined} footAngleF={p.footF} footAngleB={p.footB}
              legsCustom={p.legs} armF={p.armF} armB={p.armB} lean={p.lean} tilt={p.tilt} eye={p.eye} />} />}
          {i === 0 && <BeltDrops s={s} frame={frame} />}
          {i === 0 && s - PRE > OC.buckle && <Treadmill id="v0fb" belt={0} front />}
          {i === 0 && blur > 1 && Array.from({ length: blur - 1 }, (_, k) => {
            const sk = s - (0.5 / 60) * (blur - 1 - k) / (blur - 1), q = runnerPose(0, sk, frame);
            return <g key={k} opacity={0.16 + 0.18 * (k / (blur - 1))}><Stick x={RUN_X + q.dx} y={BELT_Y} s={LANE_S} look={RUNNER_LOOK[0]} footRoll legsCustom={q.legs} armF={q.armF} armB={q.armB} lean={q.lean} tilt={q.tilt} eye={q.eye} /></g>;
          })}
          {(() => {
            const hero = <Stick x={RUN_X + p.dx} y={BELT_Y} s={LANE_S} look={RUNNER_LOOK[i]} footRoll={p.footF === undefined} footAngleF={p.footF} footAngleB={p.footB}
              pin={i === 2 && mStop ? "FB" : undefined} legsCustom={p.legs} armF={p.armF} armB={p.armB} lean={p.lean} tilt={p.tilt} eye={p.eye} brow={p.brow} tear={p.tear} />;
            if (!lit || i !== 0) return hero;
            const L = laneLight(0, s);
            return <HeroRimLight id="rim0" color={L.color} dir={[CONSOLE[0] - RUN_X - p.dx, CONSOLE[1] - (BELT_Y - 250)]} strength={0.4 + 0.2 * L.I} width={3} ink={4}>{hero}</HeroRimLight>;   // thin: close-ups magnify it 3x
          })()}
          {i === 0 && <ShoeMarks p={p} k={smooth((s - PRE - TOLL - 0.3) / 3)} />}
          {!(i === 0 && s - PRE > OC.buckle) && <Treadmill id={`v${i}f`} belt={0} front />}
        </Lane></g>
      );
    })}
  </g>
);

const V_KNEES = PRE + OC.knees;
export const Day06Video: React.FC<{ lit?: boolean }> = ({ lit = false }) => {
  const frame = useCurrentFrame(), s = frame / 60;
  // block 1 (the-burst): WIDE, STATIC_DRIFT: zoom 1 -> 1.04, drift 10
  const blk = s < CUT_S[1] ? 0 : s < CUT_S[2] ? 1 : s < CUT_S[3] ? 2 : 3;
  const u = (s - CUT_S[blk]) / ((blk < 3 ? CUT_S[blk + 1] : END_S) - CUT_S[blk]);
  // block 2 cuts back to the full frame and creeps in again (a full-height zoom past ~1.04 would clip the top lane's head)
  // blocks 1-2: one continuous slow creep (a 4% zoom jump at the 5.16 s cut read as a twitch with all lanes in view)
  let z = blk === 0 ? 1 + 0.02 * u : blk === 1 ? 1.02 + 0.015 * u : 1.02, at: [number, number] = [W / 2, H / 2], drift = 10;
  if (blk === 2) {
    // the toll: hard cut to a CU on his shoes (SLOW_ZOOM 1.55 -> 1.77), then the camera eases out to all three lanes
    // (a lane is a third of the frame, so the shoes need ~3.4x where a full-frame CU would be 1.55x)
    const m = s - PRE, FEET: [number, number] = [RUN_X - 30, BELT_Y - 70], CU_END = 19.0, OUT = 1.6;
    const zin = 2.9 * Math.pow(1.14, c01((m - TOLL) / (CU_END - TOLL))), k = camEase(c01((m - CU_END) / OUT));
    z = Math.exp(lerpN(Math.log(zin), Math.log(1.02), k));
    at = [lerpN(FEET[0], W / 2, k), lerpN(FEET[1], H / 2, k)];
    drift = lerpN(6, 10, k);
  }
  let shake: [number, number] = [0, 0];
  if (blk === 3) {
    const m = s - PRE, BODY: [number, number] = [RUN_X - 30, BELT_Y - 90], OUT = 1.8;
    const k = camEase(c01((m - OC.payoff) / OUT));
    z = Math.exp(lerpN(Math.log(2.05 + 0.25 * c01((m - C4) / (OC.payoff - C4))), Math.log(1.0), k));
    at = [lerpN(BODY[0], W / 2, k), lerpN(BODY[1], H / 2, k)];
    drift = lerpN(5, 10, k);
    const u = (m - OC.knees) * 30;                                         // impact shake (author frames after the knees hit)
    if (u >= 0 && u < 18) { const a = 22 * Math.exp(-u / 5); shake = [a * Math.sin(u * 2.3), a * 0.7 * Math.cos(u * 1.9)]; }
  }
  const c0 = camXf(s, z, at, drift), c = { ...c0, tx: c0.tx + shake[0], ty: c0.ty + shake[1], toScreen: (p: [number, number]): [number, number] => { const q = c0.toScreen(p); return [q[0] + shake[0], q[1] + shake[1]]; } };
  const fadeEnd = c01((s - (END_S - 0.6)) / 0.6);
  const uiO = (i: number) => (i === 0 ? 1 : c01((1.3 - z) / 0.25));     // in the close-up only OBSESSION's label + badge show
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
        <LifeCtx.Provider value={{ on: true, f: frame / 2 }}>
          {(() => {
            const cam = <Cam c={c}><Lanes s={s} frame={frame} blur={blk === 2 && z > 1.6 ? 7 : 0} solo={c01((z - 1.3) / 0.5)} lit={lit} /></Cam>;
            if (!lit) return cam;
            const cuts = [Math.ceil(CUT_S[2] * 60), Math.ceil(CUT_S[3] * 60), Math.ceil(V_KNEES * 60)];   // the two hard cuts + the knee impact
            return <WhipBlur id="whip" frame={frame} cuts={cuts} frames={4} amount={16}>{cam}</WhipBlur>;
          })()}
          {/* labels, mile badges and speech bubbles stay fixed on screen while the camera moves; tails follow the mouths */}
          {[0, 1, 2].map((i) => {
            const p = runnerPose(i, s, frame), a = (p.lean * Math.PI) / 180;   // tail to the back of the head (head centre 226 above the hip, radius 46)
            const m = c.toScreen([RUN_X + p.dx + LANE_S * (4 + 226 * Math.sin(a) - 40), i * LANE_H + BELT_Y + LANE_S * (-214 - 226 * Math.cos(a) + 6 + p.legs.off)]);
            return <g key={i} opacity={uiO(i)}><LaneUi y={i * LANE_H} i={i} miles={milesAt(i, s)} />
              <g transform={`translate(0 ${i * LANE_H})`}><LaneBubble i={i} s={s} mouth={[m[0], m[1] - i * LANE_H]} /></g></g>;
          })}
        </LifeCtx.Provider>
        {fadeEnd > 0 && <rect width={W} height={H} fill="#000" opacity={fadeEnd} />}
      </svg>
    </AbsoluteFill>
  );
};
