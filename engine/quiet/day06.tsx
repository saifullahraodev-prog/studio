// Day 6 · TREADMILL · shots + video (owner approved plan 2026-12-16; beats in day06-beats.ts).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Stick } from "./day01-cast";
import { runCycle, runStride } from "./day04-cast";
import { LifeCtx } from "./motion";
import { BELT_Y, LANES, LANE_H, LANE_S, Lane, RUN_X, Treadmill } from "./day06-sets";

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
export const BEAT = 60 / 128, SONG_AT = 39.36;
export const CUT_B = [0, 11, 30, 51], END_S = 36;
export const CUT_S = CUT_B.map((b) => b * BEAT);
export const D6_FRAMES = END_S * 60;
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
/** Effort (stride size / knee lift) per lane at video second s. start = 0..1 blend from standing into the run. */
export const laneState = (i: number, s: number): LaneState => {
  const b = s / BEAT, start = smooth(b / (i === 2 ? 1 : 2));
  if (i === 0) return { t: phaseObs(b), effort: lerpN(0.5, 0.75, c01(s / 5)) + 0.25 * c01((s - 5) / 9), start };
  if (i === 1) return { t: phaseJog(b), effort: 0.55, start };
  const burst = 0.95 * smooth(b / 1.2), fade = 1 - 0.65 * smooth((s - 2.6) / 4.6);
  return { t: phaseMot(b), effort: Math.max(0.3, burst * fade), start };
};

/** Story-time miles (the counters): DISCIPLINE even, OBSESSION escalating, MOTIVATION fades and stops at 2.4. */
export const milesAt = (i: number, s: number) => {
  if (i === 1) return 0.5 * s;
  if (i === 2) return s >= 9 ? 2.4 : (2.4 * (1 - Math.exp(-s / 2.2))) / (1 - Math.exp(-9 / 2.2));
  if (s < 14) return 0.6 * s + (0.25 * s * s) / 14;
  if (s < 24) return 11.9 + (s - 14);
  return 21.9 + 0.375 * (s - 24);
};

/** Belt travel (metres) = sum of stride length per frame, so the slats move exactly with the planted foot. */
const beltCache: number[][] = [[], [], []];
export const beltAt = (i: number, frame: number) => {
  const C = beltCache[i];
  if (C.length === 0) C.push(0);
  for (let k = C.length; k <= frame; k++) {
    const a = laneState(i, (k - 1) / 60), z = laneState(i, k / 60);
    C.push(C[k - 1] + ((z.t - a.t) * runStride(z.effort) * z.start) / 274);
  }
  return C[frame];
};

const STAND_LEGS = { B: [[-12, -108], [-20, 0]] as [number, number][], F: [[10, -108], [16, 0]] as [number, number][], off: 0 };
const mixPt = (a: [number, number], b: [number, number], k: number): [number, number] => [lerpN(a[0], b[0], k), lerpN(a[1], b[1], k)];
const mix2 = (a: [number, number][], b: [number, number][], k: number) => [mixPt(a[0], b[0], k), mixPt(a[1], b[1], k)] as [[number, number], [number, number]];

/** One lane's runner pose at video second s (blocks 1-2 running; later blocks extend this). */
export const runnerPose = (i: number, s: number) => {
  const L = laneState(i, s), r = runCycle(L.t, L.effort), k = L.start;
  const legs = { F: mix2(STAND_LEGS.F, r.legs.F, k), B: mix2(STAND_LEGS.B, r.legs.B, k), off: lerpN(0, r.legs.off, k) };
  const armF = mix2([[6, -290], [8, -212]], r.armF, k), armB = mix2([[-6, -290], [-4, -212]], r.armB, k);
  const fwd = i === 2 ? 70 * c01((L.effort - 0.55) / 0.4) * k : 0;          // MOTIVATION surges toward the console
  return { legs, armF, armB, lean: r.lean * k, dx: fwd };
};

/** Camera: zoom about a point plus a slow hand-held drift (STATIC_DRIFT). */
const Cam: React.FC<{ s: number; z: number; at: [number, number]; drift: number; children: React.ReactNode }> = ({ s, z, at, drift, children }) => {
  const dx = drift * Math.sin(s * 1.35) , dy = drift * 0.7 * Math.cos(s * 1.1);
  return <g transform={`translate(${W / 2 + dx} ${H / 2 + dy}) scale(${z}) translate(${-at[0]} ${-at[1]})`} style={{ willChange: "transform" }}>{children}</g>;
};

/** The three lanes at video second s (frame for the belts). */
const Lanes: React.FC<{ s: number; frame: number }> = ({ s, frame }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const p = runnerPose(i, s);
      return (
        <Lane key={i} y={i * LANE_H} i={i} miles={milesAt(i, s)}>
          <Treadmill id={`v${i}`} belt={beltAt(i, frame)} screen={i === 0 ? "#ff7a2e" : "#6b7178"} />
          <Stick x={RUN_X + p.dx} y={BELT_Y} s={LANE_S} look={RUNNER_LOOK[i]} footRoll legsCustom={p.legs} armF={p.armF} armB={p.armB} lean={p.lean} eye="open" />
          <Treadmill id={`v${i}f`} belt={0} front />
        </Lane>
      );
    })}
  </g>
);

export const Day06Video: React.FC = () => {
  const frame = useCurrentFrame(), s = frame / 60;
  // block 1 (the-burst): WIDE, STATIC_DRIFT: zoom 1 -> 1.04, drift 10
  const blk = s < CUT_S[1] ? 0 : s < CUT_S[2] ? 1 : s < CUT_S[3] ? 2 : 3;
  const u = (s - CUT_S[blk]) / ((blk < 3 ? CUT_S[blk + 1] : END_S) - CUT_S[blk]);
  const z = blk === 0 ? 1 + 0.04 * u : 1.02;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
        <LifeCtx.Provider value={{ on: true, f: frame / 2 }}>
          <Cam s={s} z={z} at={[W / 2, H / 2]} drift={10}><Lanes s={s} frame={frame} /></Cam>
        </LifeCtx.Provider>
      </svg>
    </AbsoluteFill>
  );
};
