// Check clip for the exercise helpers: pull-ups (left) and push-ups (right), 2 reps each, 60 fps (30-fps author time).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Stick } from "./day01-cast";
import { authorF } from "./motion";
import { pullUpFront, pushUpCycle } from "./exercise";
import { StickFront } from "./front";
import { runCycle, runStride } from "./day04-cast";
import { jumpBig, jumpHop } from "./jump";
import { boxPose, torsoToWorld, BOX_SHOULDER, Punch, PunchKind } from "./box";
const GP_FATHER = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" } as const;   // tests: plain bald protagonist

export const EXT_W = 1920, EXT_H = 1080, EXT_FRAMES = 2 * 2 * 72;   // 2 reps x 72 author frames (2.4 s a rep), at 60 fps
export const ExerciseTest: React.FC = () => {
  const f = authorF(useCurrentFrame()), REP = 72, t = f / REP, s = 1.1;
  const pu = pullUpFront(t, { fatigue: t > 1 ? 0.8 : 0.2 });
  const BAR_Y = 300, BAR_X = 470, py = BAR_Y - pu.barLocalY * s;
  const ps = pushUpCycle(t, { fatigue: t > 1 ? 0.8 : 0.2 });
  const FLOOR = 930, TOE_X = 1180;
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${EXT_W} ${EXT_H}`} width="100%" height="100%">
        <rect x={0} y={FLOOR} width={EXT_W} height={EXT_H - FLOOR} fill="#24272b" />
        <line x1={0} y1={FLOOR} x2={EXT_W} y2={FLOOR} stroke="#8d939a" strokeWidth={4} />
        {/* pull-up frame: two posts and the bar (the bar is drawn under the hands) */}
        <rect x={250} y={BAR_Y - 20} width={16} height={FLOOR - BAR_Y + 20} fill="#5b6168" />
        <rect x={680} y={BAR_Y - 20} width={16} height={FLOOR - BAR_Y + 20} fill="#5b6168" />
        <rect x={240} y={BAR_Y - 9} width={470} height={18} rx={9} fill="#9aa1a8" stroke="#16181b" strokeWidth={4} />
        <StickFront x={BAR_X} y={py} s={s} lk={GP_FATHER} {...pu} />
        <Stick x={TOE_X + ps.x * s} y={FLOOR} s={s} look={GP_FATHER} legsCustom={ps.legs} armF={ps.armF} armB={ps.armB} lean={ps.lean} tilt={ps.tilt}
          footAngleF={ps.footAngleF} footAngleB={ps.footAngleB} eye="open" brow={0.8} />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- beat test: reps locked to "ELECTROSOULS" (128 BPM). Video 0 = song 35.610 s (beat 11 of the grid
   30.454 + k * 0.46875 s); the drop lands on video beat 8 (song 39.360). Before the drop one slow rep per 8 beats,
   after it one rep per 4 beats. Pull-up drives on beat 1 and peaks on beat 3; the push-up runs half a rep later
   (drives on 3, peaks on 1), so the two see-saw on the beat. ---------- */
export const BEAT_S = 60 / 128, BT_BEATS = 40, BT_FRAMES = Math.round(BT_BEATS * BEAT_S * 60), BT_SONG_AT = 35.61;
/** Owner 2026-12-15: one rep = 2 beats. On beat 1 they snap to HALF way up, on beat 2 to the TOP; they drop back down
 *  on the "and" after beat 2 and snap to half again on the next beat 1. u = beats into the rep (0..2). */
const easeOut = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
const easeIO = (k: number) => { const c = Math.min(1, Math.max(0, k)); return c * c * (3 - 2 * c); };
const hit = (a: number, b: number, from: number, to: number, u: number) => from + (to - from) * easeOut((u - a) / (b - a));
export const beatRep = (t: number) => {
  const u = (((t % 1) + 1) % 1) * 2;
  if (u < 0.5) return 0.5;                                     // hold HALF (landed on beat 1)
  if (u < 1.0) return hit(0.5, 1.0, 0.5, 1, u);                // drive to the TOP, landing on beat 2
  if (u < 1.15) return 1;                                      // hold the top a moment
  if (u < 1.62) return 1 - easeIO((u - 1.15) / 0.47);          // controlled drop to the bottom on the "and"
  if (u < 1.66) return 0;
  return hit(1.66, 2.0, 0, 0.5, u);                            // snap to HALF, landing on the next beat 1
};
/** Owner 2026-12-15 (v3): one full rep per beat. The TOP lands on the beat; they drop on the off-beat and drive back up. */
export const beatRep1 = (t: number) => {
  const u = ((t % 1) + 1) % 1;
  if (u < 0.1) return 1;                                       // on the beat: at the top
  if (u < 0.5) return 1 - easeIO((u - 0.1) / 0.4);             // lower
  if (u < 0.56) return 0;                                      // bottom, on the "and"
  return hit(0.56, 1.0, 0, 1, u);                              // drive up, landing on the next beat
};
export const BeatTest: React.FC = () => {
  const n = useCurrentFrame(), b = n / 60 / BEAT_S;                       // beats since video start (60 fps frames)
  // build-up: half / top every OTHER beat (a 4-beat rep); from the drop: half / top on every beat (a 2-beat rep)
  // build-up: one rep every 2 beats; from the drop: one rep on every beat
  const t = b < 8 ? b / 2 : 4 + (b - 8);
  const reps = Math.max(0, t - 4), fat = Math.min(0.8, reps / 28);
  const s = 1.1;
  const pu = pullUpFront(t, { fatigue: fat, curve: beatRep1 });
  const ps = pushUpCycle(t, { fatigue: fat, curve: beatRep1 });
  const BAR_Y = 300, BAR_X = 470, py = BAR_Y - pu.barLocalY * s, FLOOR = 930, TOE_X = 1180;
  const ib = Math.floor(b), ph = b - ib, kick = Math.exp(-ph * 7) * (b >= 8 ? 1 : 0.5), down = ib % 4 === 0;
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${EXT_W} ${EXT_H}`} width="100%" height="100%">
        <rect x={0} y={0} width={EXT_W} height={EXT_H} fill="#ffffff" opacity={0.035 * kick * (down ? 1.6 : 1)} />
        <rect x={0} y={FLOOR} width={EXT_W} height={EXT_H - FLOOR} fill="#24272b" />
        <line x1={0} y1={FLOOR} x2={EXT_W} y2={FLOOR} stroke="#8d939a" strokeWidth={4 + 4 * kick} />
        {/* beat dots: which beat of the bar we are on (for checking sync) */}
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={EXT_W / 2 - 54 + k * 36} cy={60} r={9 + (k === ib % 4 ? 5 * kick : 0)}
          fill={k === ib % 4 ? (k === 0 ? "#ffb347" : "#e8ecef") : "#4a5057"} />)}
        <rect x={250} y={BAR_Y - 20} width={16} height={FLOOR - BAR_Y + 20} fill="#5b6168" />
        <rect x={680} y={BAR_Y - 20} width={16} height={FLOOR - BAR_Y + 20} fill="#5b6168" />
        <rect x={240} y={BAR_Y - 9} width={470} height={18} rx={9} fill="#9aa1a8" stroke="#16181b" strokeWidth={4} />
        <StickFront x={BAR_X} y={py} s={s} lk={GP_FATHER} {...pu} />
        <Stick x={TOE_X + ps.x * s} y={FLOOR} s={s} look={GP_FATHER} legsCustom={ps.legs} armF={ps.armF} armB={ps.armB} lean={ps.lean} tilt={ps.tilt}
          footAngleF={ps.footAngleF} footAngleB={ps.footAngleB} eye={fat > 0.6 && ps.p < 0.6 ? "shut" : "open"} brow={0.8 + fat} />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- running to the beat (owner 2026-12-15). Same song cut as BeatTest (video 0 = song 35.610 s, 128 BPM).
   Build-up: a jog with a footfall on every beat. From the drop (video beat 8): a sprint with a footfall on every
   half-beat (2 per beat). Footfalls = run cycle contact at t = k / 2, so t is a whole or half number on each footfall.
   Bald, plain protagonist; the camera follows him; faint floor marks slide by at exactly his travel speed. ---------- */
const HERO_PLAIN = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" } as const;
const runT = (b: number) => (b < 8 ? b / 2 : 4 + (b - 8));                // cycles (2 footfalls each)
const runEffort = (b: number) => (b < 8 ? 0.45 : 0.45 + 0.55 * Math.min(1, (b - 8) / 1.5));
export const RunBeatTest: React.FC = () => {
  const n = useCurrentFrame(), bt = (k: number) => k / 60 / BEAT_S, b = bt(n);
  // travel: sum of ground covered per frame (stride grows with effort), so the floor marks match his feet
  let travel = 0;
  for (let k = 1; k <= n; k++) travel += (runT(bt(k)) - runT(bt(k - 1))) * runStride(runEffort(bt(k)));
  const s = 1.25, r = runCycle(runT(b), runEffort(b));
  const FLOOR = 880, SX = 820, camX = travel * s;                          // runner stays at screen x SX
  const GAP = 180, first = Math.floor(camX / GAP) * GAP;
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${EXT_W} ${EXT_H}`} width="100%" height="100%">
        <rect x={0} y={FLOOR} width={EXT_W} height={EXT_H - FLOOR} fill="#24272b" />
        <line x1={0} y1={FLOOR} x2={EXT_W} y2={FLOOR} stroke="#8d939a" strokeWidth={4} />
        {Array.from({ length: 14 }).map((_, i) => {
          const wx = first + i * GAP - SX - GAP; const x = wx - camX + SX;
          return <line key={i} x1={x} y1={FLOOR + 14} x2={x + 46} y2={FLOOR + 14} stroke="#8d939a" strokeOpacity={0.28} strokeWidth={4} strokeLinecap="round" />;
        })}
        <Stick x={SX} y={FLOOR} s={s} look={HERO_PLAIN} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} eye="open" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- jumping to the beat (owner 2026-12-15). Same song cut (video 0 = song 35.610 s, 128 BPM).
   Build-up: big jumps on a 4-beat cycle (stand, wind-up, launch) landing on beats 4 and 8 - the second landing is the
   drop. After the drop: a quick hop on every beat, each landing ON the beat. Plain floor, static camera. ---------- */
export const JumpBeatTest: React.FC = () => {
  const n = useCurrentFrame(), b = n / 60 / BEAT_S, s = 1.35;
  const j = b < 8 ? jumpBig(b < 4 ? Math.max(b / 4, 0.34) : b / 4, 4 * BEAT_S) : jumpHop(b - 8, BEAT_S, b < 9 ? 0.55 : 0.32);
  const FLOOR = 900;
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${EXT_W} ${EXT_H}`} width="100%" height="100%">
        <rect x={0} y={FLOOR} width={EXT_W} height={EXT_H - FLOOR} fill="#24272b" />
        <line x1={0} y1={FLOOR} x2={EXT_W} y2={FLOOR} stroke="#8d939a" strokeWidth={4} />
        <Stick x={EXT_W / 2} y={FLOOR} s={s} look={HERO_PLAIN} legsCustom={j.legs} armF={j.armF} armB={j.armB} lean={j.lean} tilt={j.tilt}
          footAngleF={j.footAngleF} footAngleB={j.footAngleB} eye="open" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- skipping rope to the beat (owner 2026-12-15). Same song cut. Build-up: a hop every 2 beats (landing on the
   even beats, rope turning slowly). From the drop: a hop on every beat. Every landing is ON a beat; the rope passes
   under his feet at the top of each hop (slapping the floor) and over his head while he is on the ground. ---------- */
const ropeUnder = (() => {                                       // beats at which the rope is under his feet (mid-flight)
  const t: number[] = [];
  for (let k = 0; k < 4; k++) t.push(2 * k + 2 * (0.62 + 0.38 / 2));
  for (let k = 0; k < 34; k++) t.push(8 + k + (0.4 + 0.6 / 2));
  return t;
})();
const ropeAngle = (b: number) => {                               // radians, 0 = under the feet
  const T = ropeUnder;
  if (b < T[0]) return (2 * Math.PI * (b - T[0])) / 2;
  for (let i = 0; i < T.length - 1; i++) if (b < T[i + 1]) return 2 * Math.PI * (i + (b - T[i]) / (T[i + 1] - T[i]));
  return 2 * Math.PI * (T.length - 1);
};
/** Front view (owner wants exercises seen from the front where both hands matter): the rope is a loop through both
 *  handles whose far side sweeps over the head (theta = pi) and under the feet (theta = 0, slapping the floor). */
const ropeGeo = (nf: number) => {                                // everything at (fractional) frame nf
  const b = nf / 60 / BEAT_S, s = 1.35, FLOOR = 900, X = EXT_W / 2;
  const j = b < 8 ? jumpHop(b / 2, 2 * BEAT_S, 0.3, 0.62) : jumpHop(b - 8, BEAT_S, 0.26, 0.4);
  const th = ropeAngle(b), toeDown = Math.min(1, Math.max(0, j.footAngleF / 26));
  // front-view legs from the side solver's heights (knees come toward us, so a bent leg just looks shorter)
  const kF = j.legs.F[0][1], aF = j.legs.F[1][1], kB = j.legs.B[0][1], aB = j.legs.B[1][1];
  const legL: [[number, number], [number, number]] = [[-21, kF], [-19, aF]], legR: [[number, number], [number, number]] = [[21, kB], [19, aB]];
  const off = -(Math.max(aF, aB) + 20 + 16 * toeDown) - j.air;
  const hand = (sx: number): [number, number] => [sx * (56 + 4 * Math.sin(th)), -258 - 8 * Math.cos(th)];   // wrists turn with the rope
  const hl = hand(-1), hr = hand(1);
  const pose = { off, legL, legR, shL: [-40, -368] as [number, number], shR: [40, -368] as [number, number],
    armL: [[-50, -310], hl] as [[number, number], [number, number]], armR: [[50, -310], hr] as [[number, number], [number, number]],
    look: 0, squint: 0, crossed: false };
  const W = (p: [number, number]): [number, number] => [X + s * p[0], FLOOR + s * (p[1] + off)];
  const L = W(hl), R = W(hr), hy = (L[1] + R[1]) / 2;
  const c = Math.cos(th), bulge = c > 0 ? c * (FLOOR - hy) : c * 300 * s, wOut = (20 + 100 * Math.abs(c)) * s;   // the loop bows out wider than the hands
  const rope = `M${L[0]},${L[1]} C${L[0] - wOut},${L[1] + 1.333 * bulge} ${R[0] + wOut},${R[1] + 1.333 * bulge} ${R[0]},${R[1]}`;
  return { s, FLOOR, X, pose, toeDown, rope, inFront: Math.sin(th) < 0 };   // over the head -> in front -> under the feet -> behind
};
/** Front view (owner wants exercises seen from the front where both hands matter): the rope is a loop through both
 *  handles whose far side sweeps over the head and under the feet, slapping the floor.
 *  Motion blur (owner: "does not feel smooth"): the rope moves ~80 px per frame, so it is drawn at 8 moments across a
 *  half-frame shutter (like a film camera at 180 degrees), each faint; the newest sample is the solid one. */
const SHUTTER = 0.5, SAMPLES = 8;
export const RopeBeatTest: React.FC = () => {
  const n = useCurrentFrame(), g = ropeGeo(n);
  const trail = Array.from({ length: SAMPLES }, (_, k) => ropeGeo(n - (SHUTTER * (SAMPLES - 1 - k)) / (SAMPLES - 1)));
  const draw = (front: boolean) => trail.map((t, k) => t.inFront === front &&
    <path key={k} d={t.rope} fill="none" stroke={front ? "#e3e7eb" : "#9aa1a8"} strokeWidth={5} strokeLinecap="round"
      opacity={k === SAMPLES - 1 ? 1 : 0.22 + 0.3 * (k / (SAMPLES - 1))} />);
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${EXT_W} ${EXT_H}`} width="100%" height="100%">
        <rect x={0} y={g.FLOOR} width={EXT_W} height={EXT_H - g.FLOOR} fill="#24272b" />
        <line x1={0} y1={g.FLOOR} x2={EXT_W} y2={g.FLOOR} stroke="#8d939a" strokeWidth={4} />
        {draw(false)}
        <StickFront x={g.X} y={g.FLOOR} s={g.s} lk={HERO_PLAIN} toeDown={g.toeDown} {...g.pose} />
        {draw(true)}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- shadow-boxing to the beat (owner 2026-12-17, fighting kit step 1). Same song cut (video 0 = song
   35.610 s, 128 BPM, drop on video beat 8). Side view, orthodox. Build-up: bouncing in guard, a jab every 2 beats,
   a double jab into the drop; the drop is a big cross. After it, 4-beat combos with every IMPACT on a beat (or the
   half-beat for doubles). Fast fists get a short motion smear (rule: anything over ~30 px / frame). ---------- */
export const BOX_SCRIPT: Punch[] = (() => {
  const B = (b: number, kind: PunchKind): Punch => ({ t: b * BEAT_S, kind });
  const s: Punch[] = [B(2, "jab"), B(4, "jab"), B(6, "jab"), B(7, "jab"), B(7.5, "jab")];
  const bars: [number, PunchKind][][] = [
    [[0, "cross"], [1, "jab"], [2, "cross"], [3, "hook"]],
    [[0, "jab"], [0.5, "jab"], [1, "cross"], [2, "duck"], [3, "upper"]],
    [[0, "jab"], [1, "cross"], [2, "jab"], [3, "cross"]],
    [[0, "duck"], [1, "hook"], [2, "cross"], [2.5, "hook"], [3, "upper"]],
  ];
  for (let k = 0; k < 8; k++) for (const [o, kind] of bars[k % 4]) if (8 + 4 * k + o < 39.5) s.push(B(8 + 4 * k + o, kind));
  return s;
})();
export const BoxBeatTest: React.FC = () => {
  const n = useCurrentFrame(), b = n / 60 / BEAT_S, s = 1.35, FLOOR = 900, X = EXT_W / 2 - 60;
  const at = (nf: number) => boxPose(nf / 60, BOX_SCRIPT, { beat: BEAT_S });
  const p = at(n);
  // motion smear: the punching arm drawn at 5 earlier moments within the last ~0.8 frame, faint, behind the body
  const smear = p.hot && p.hot.e > 0.05 ? [1, 2, 3, 4, 5].map((k) => {
    const q = at(n - k * 0.16), arm = p.hot!.arm === "F" ? q.armF : q.armB;
    const pts = [BOX_SHOULDER, arm[0], arm[1]].map((v) => torsoToWorld(v, q, X, FLOOR, s));
    return <polyline key={k} points={pts.map((v) => v.join(",")).join(" ")} fill="none" stroke="#e8ecef" strokeWidth={15 * s}
      strokeLinecap="round" strokeLinejoin="round" opacity={0.16 * (1 - k / 6)} />;
  }) : null;
  const ib = Math.floor(b), ph = b - ib, kick = Math.exp(-ph * 7);
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${EXT_W} ${EXT_H}`} width="100%" height="100%">
        <rect x={0} y={FLOOR} width={EXT_W} height={EXT_H - FLOOR} fill="#24272b" />
        <line x1={0} y1={FLOOR} x2={EXT_W} y2={FLOOR} stroke="#8d939a" strokeWidth={4} />
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={EXT_W / 2 - 54 + k * 36} cy={60} r={9 + (k === ib % 4 ? 5 * kick : 0)}
          fill={k === ib % 4 ? (k === 0 ? "#ffb347" : "#e8ecef") : "#4a5057"} />)}
        {smear}
        <Stick x={X + p.dx * s} y={FLOOR} s={s} look={HERO_PLAIN} legsCustom={p.legs} armF={p.armF} armB={p.armB} lean={p.lean} tilt={p.tilt}
          footAngleF={p.footAngleF} footAngleB={p.footAngleB} eye="open" brow={-0.6} />
      </svg>
    </AbsoluteFill>
  );
};
