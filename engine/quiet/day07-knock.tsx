// Day 7 ("GLOVES") fighting kit step: the KNOCKDOWN (owner 2026-12-17). Lit ring, 9:16.
// The hero's cross is slipped (the rival ducks), the rival comes up with a rear uppercut on the beat. Slow motion
// through the hit and the fall: head snaps back, red blood sprays from the mouth, the body goes limp and drops onto
// its back on the canvas (bounce, dust, shake). The crowd erupts. The referee walks in from the left and counts
// "1", "2", "3" with a chopping arm over the downed hero.
// Story time S (seconds) runs at a variable speed; frames are mapped to S once (slow-mo ramps).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BOLD, W, H, rng } from "./kit";
import { boxPose, Hit, Punch } from "./box";
import { walkGait } from "./gait";
import { BEAT_S } from "./exercise-test";
import { F_RING } from "./day07-sets";
import { BowTie, REF, RIVAL_S } from "./day07-cast";
import { Stick } from "./day01-cast";
import { LitRing } from "./day07-lit";
import { Rim, Shadow } from "./day07-light";
import { AIM_H, AIM_R, GAP, headAt } from "./day07-fight";
import { GLOVE_RED, GLOVE_RED_D } from "./day07-sets";

type P = [number, number];
type BP = ReturnType<typeof boxPose>;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const sm = (v: number) => { const c = c01(v); return c * c * (3 - 2 * c); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpP = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

/* ---------- timeline (story seconds) ---------- */
export const T_UP = 3 * BEAT_S;                                   // the uppercut lands on beat 3
const LAND = 0.57;                                                // he hits the canvas this long after the uppercut
const REF_IN = T_UP + 0.9, COUNT0 = T_UP + 2.5, END_S = T_UP + 5.4;
const speed = (S: number) => {                                    // 1 = real time; slow-mo 0.25 through the hit and fall
  const a = T_UP - 0.14, b = T_UP - 0.04, c = T_UP + LAND - 0.05, d = T_UP + LAND + 0.1;
  if (S < a || S > d) return 1;
  if (S < b) return lerp(1, 0.25, sm((S - a) / (b - a)));
  if (S < c) return 0.25;
  return lerp(0.25, 1, sm((S - c) / (d - c)));
};
const STORY: number[] = (() => { const s = [0]; while (s[s.length - 1] < END_S) s.push(s[s.length - 1] + speed(s[s.length - 1]) / 60); return s; })();
export const KO_FRAMES = STORY.length;
/** First frame at which story time reaches S. */
export const koFrame = (S: number) => Math.max(0, STORY.findIndex((v) => v >= S));
export const KO_COUNT0 = T_UP + 2.5;

/* ---------- the two fighters before the hit ---------- */
const HX = 440;
const RX = HX + GAP;
const SCRIPT_H: Punch[] = [{ t: 0.1, kind: "jab" }, { t: 2 * BEAT_S, kind: "cross" }];
const HITS_H: Hit[] = [{ t: BEAT_S, kind: "block", power: 0.8 }];
const SCRIPT_R: Punch[] = [{ t: BEAT_S, kind: "jab" }, { t: 2 * BEAT_S, kind: "duck" }, { t: T_UP, kind: "upper" }];
const HITS_R: Hit[] = [{ t: 0.1, kind: "block", power: 0.7 }];
const heroBox = (S: number) => boxPose(S, SCRIPT_H, { beat: BEAT_S, gloves: true, hits: HITS_H, aim: AIM_H });
const rivalAt = (S: number) => boxPose(S, SCRIPT_R, { beat: BEAT_S, gloves: true, hits: HITS_R, aim: AIM_R, bounceAt: 0.08, energy: S > T_UP + 1 ? 0.5 : 1 });

/* ---------- the fall: snap -> limp -> flat on his back ---------- */
const THIGH = 108, SHIN = 108, HIP: P = [0, -214];
const knee = (a: P, c: P): P => {                                 // 2-bone, knee bends forward (+x)
  const dx = c[0] - a[0], dy = c[1] - a[1], L0 = Math.hypot(dx, dy) || 1, L = Math.min(L0, THIGH + SHIN - 0.5);
  const ux = dx / L0, uy = dy / L0, along = L / 2, h = Math.sqrt(Math.max(0, THIGH * THIGH - along * along));
  const m: P = [a[0] + ux * along, a[1] + uy * along], j1: P = [m[0] - uy * h, m[1] + ux * h], j2: P = [m[0] + uy * h, m[1] - ux * h];
  return j1[0] > j2[0] ? j1 : j2;
};
// lying flat: legs out toward the rival, one knee up; near arm flung above the head, far arm along the body
const SUP_OFF = 168;
const SUP_F: [P, P] = [[92, -252], [186, -172]], SUP_B: [P, P] = [[110, -198], [214, -172]];
const SUP_ARM_F: [P, P] = [[-42, -446], [-36, -524]], SUP_ARM_B: [P, P] = [[-24, -324], [-30, -254]];   // near arm flung on the floor past his head
const SNAP_ARM_F: [P, P] = [[40, -330], [96, -350]], SNAP_ARM_B: [P, P] = [[24, -320], [70, -300]];      // arms fly up in front as he goes back (never over the face)
/** A knockout fall from any standing box pose s0 (u = seconds since the punch landed). Used for both fighters. */
export const makeFall = (s0: BP) => (u: number): BP => {
  const k1 = sm(u / 0.12), f = c01((u - 0.1) / (LAND - 0.1)), g = f * f, fs = sm(f);
  const leanSnap = s0.lean - 20 * k1, offSnap = s0.legs.off - 8 * k1;
  let lean = lerp(leanSnap, -90, g), off = lerp(offSnap, SUP_OFF, g), tilt = lerp(lerp(s0.tilt, -42, k1), -14, sm((u - 0.2) / 0.5));
  const dx = s0.dx - 22 * k1 - 64 * fs;
  if (u > LAND) {                                                 // the canvas: a small bounce, the head knocks back once
    const v = u - LAND;
    off -= 12 * Math.exp(-v * 9) * Math.abs(Math.sin(v * 22));
    lean += 3 * Math.exp(-v * 8) * Math.sin(v * 20);
    tilt -= 9 * Math.exp(-v * 10) * Math.sin(v * 25);
    off += 1.6 * Math.sin(v * 2.4);                               // breathing, barely
  }
  // feet: planted where they were until he leaves them, then kick out to the lying pose
  const plant = (a: P): P => [a[0] + s0.dx - dx, -off];
  const ankle = (a0: P, sup: P) => lerpP(plant(a0), sup, sm((f - 0.45) / 0.55));
  const aF = ankle(s0.legs.F[1], SUP_F[1]), aB = ankle(s0.legs.B[1], SUP_B[1]);
  const kF = lerpP(knee(HIP, aF), SUP_F[0], sm((f - 0.55) / 0.45)), kB = lerpP(knee(HIP, aB), SUP_B[0], sm((f - 0.55) / 0.45));
  const arm = (a0: [P, P], snap: [P, P], sup: [P, P]): [P, P] => [lerpP(lerpP(a0[0], snap[0], k1), sup[0], fs), lerpP(lerpP(a0[1], snap[1], k1), sup[1], fs)];
  return {
    legs: { F: [kF, aF], B: [kB, aB], off }, armF: arm(s0.armF, SNAP_ARM_F, SUP_ARM_F), armB: arm(s0.armB, SNAP_ARM_B, SUP_ARM_B),
    lean, tilt, footAngleF: lerp(s0.footAngleF, -78, fs), footAngleB: lerp(s0.footAngleB, -84, fs), dx, hot: null, stun: 1,
  };
};
const fallPose = makeFall(heroBox(T_UP));
/** The hero lying flat after the knockdown (start pose of the get-up). */
export const LYING = fallPose(4);
export { knee as legKnee, LAND as FALL_LAND };
const heroAt = (S: number): BP => (S < T_UP ? heroBox(S) : fallPose(S - T_UP));
const mouthAt = (p: BP): P => { const h = headAt(p, HX, 1); const a = (p.lean + p.tilt) * Math.PI / 180; return [h[0] + 30 * Math.cos(a) - 22 * Math.sin(a), h[1] + 30 * Math.sin(a) + 22 * Math.cos(a)]; };

/* ---------- blood: a spray from the mouth on the hit, splats where it lands; a thin trail at the mouth after ---------- */
const MOUTH0 = mouthAt(fallPose(0.02));
const DROPS = (() => { const r = rng(1701); return Array.from({ length: 18 }, (_, i) => ({
  vx: -140 - r() * 360, vy: -260 - r() * 480, s: i < 6 ? 6 + r() * 4 : 2.5 + r() * 3.5, floor: F_RING - 24 + r() * 60, delay: r() * 0.05 })); })();
const Blood: React.FC<{ S: number; mouth: P }> = ({ S, mouth }) => {
  const u = S - T_UP;
  if (u < 0) return null;
  return (
    <g>
      {DROPS.map((d, i) => {
        const tt = u - d.delay; if (tt < 0) return null;
        const G = 2400, x = MOUTH0[0] + d.vx * tt, y = MOUTH0[1] + d.vy * tt + 0.5 * G * tt * tt;
        if (y < d.floor) {
          const vy = d.vy + G * tt, ang = Math.atan2(vy, d.vx) * 180 / Math.PI;
          return <ellipse key={i} cx={x} cy={y} rx={d.s * 1.5} ry={d.s} transform={`rotate(${ang} ${x} ${y})`} fill={GLOVE_RED} stroke={GLOVE_RED_D} strokeWidth={1.2} />;
        }
        // landed: time of landing, splat there
        const A = 0.5 * G, B = d.vy, Cc = MOUTH0[1] - d.floor, tl = (-B + Math.sqrt(B * B - 4 * A * Cc)) / (2 * A), lx = MOUTH0[0] + d.vx * tl;
        return <ellipse key={i} cx={lx} cy={d.floor} rx={d.s * 2.2} ry={d.s * 0.7} fill={GLOVE_RED_D} opacity={0.9} />;
      })}
      {u > 0.25 && <path d={`M${mouth[0]},${mouth[1]} q-6,${8 + 10 * c01((u - 0.25) / 1.5)} -2,${18 + 16 * c01((u - 0.25) / 1.5)}`} stroke={GLOVE_RED} strokeWidth={5} strokeLinecap="round" fill="none" />}
    </g>
  );
};
const Dust: React.FC<{ S: number; at: P }> = ({ S, at }) => {
  const v = S - (T_UP + LAND); if (v < 0 || v > 0.8) return null;
  const k = v / 0.8;
  return <g opacity={0.5 * (1 - k)}>{[-150, -60, 30, 120].map((dx, i) => <ellipse key={i} cx={at[0] + dx + (dx < 0 ? -1 : 1) * 60 * k} cy={at[1] - 10 - 24 * k} rx={40 + 50 * k} ry={14 + 12 * k} fill="#d8dde2" />)}</g>;
};

/* ---------- the referee: walks in, then counts with a chopping arm ---------- */
const REF_X0 = -160, REF_STOP = 210, REF_Y = F_RING - 30, REF_S = 0.96;
const refAt = (S: number) => {
  const tw = Math.max(0, S - REF_IN) * 1.05;
  let t = tw, g = walkGait(t, { stride: 1 });
  if (REF_X0 + g.x * REF_S > REF_STOP) {                              // stop: find the cycle time he arrives, stand there
    let lo = 0, hi = tw; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (REF_X0 + walkGait(m, { stride: 1 }).x * REF_S > REF_STOP) hi = m; else lo = m; }
    t = lo; g = walkGait(t, { stride: 1 });
    return { x: REF_X0 + g.x * REF_S, walking: false, g };
  }
  return { x: REF_X0 + g.x * REF_S, walking: S >= REF_IN, g };
};
const COUNTS = [0, 1, 2].map((k) => COUNT0 + k);
const RefFig: React.FC<{ S: number }> = ({ S }) => {
  const r = refAt(S);
  if (S < REF_IN) return null;
  if (r.walking) return <Stick x={r.x} y={REF_Y} s={REF_S} look={REF} holdM={<BowTie />} legsCustom={r.g.legs} armF={r.g.armF} armB={r.g.armB} lean={r.g.lean + 4} tilt={8} footAngleF={r.g.footAngleF} footAngleB={r.g.footAngleB} />;
  // counting: lean over him; arm rises before each count and chops down ON it
  let hand: P = [70, -330];
  for (const tc of COUNTS) {
    const u = S - tc;
    if (u > -0.45 && u < 0) hand = lerpP([70, -330], [36, -500], sm((u + 0.45) / 0.3));
    if (u >= 0 && u < 0.4) hand = lerpP([36, -500], [150, -290], sm(u / 0.1));
    if (u >= 0.4 && u < 0.6) hand = lerpP([150, -290], [70, -330], sm((u - 0.4) / 0.2));
  }
  const el: P = [(0 + hand[0]) / 2 + 30, (-368 + hand[1]) / 2 + 10];
  const lean = lerp(4, 24, sm((S - (REF_IN + 1)) / 0.6));
  return <Stick x={r.x} y={REF_Y} s={REF_S} look={REF} holdM={<BowTie />} lean={lean} tilt={18} brow={0.2} armF={[el, hand]} armB={[[-10, -300], [-4, -226]]} />;
};

/* ---------- camera ---------- */
const camAt = (S: number, hero: BP): { c: P; z: number } => {
  const two: P = [(HX + RX) / 2, F_RING - 210], head = headAt(hero, HX, 1);
  const lowC: P = [HX + hero.dx - 60, F_RING - 130], wide: P = [330, F_RING - 230];
  const k1 = sm((S - (T_UP - 0.3)) / 0.45), k2 = sm((S - (T_UP + 0.2)) / 0.4), k3 = sm((S - (T_UP + 1.1)) / 1.1);
  let c = lerpP(two, head, k1), z = lerp(1.55, 2.4, k1);
  c = lerpP(c, lowC, k2); z = lerp(z, 2.0, k2);
  c = lerpP(c, wide, k3); z = lerp(z, 1.45, k3);
  return { c, z };
};

export const KnockdownTest: React.FC = () => {
  const n = useCurrentFrame(), S = STORY[Math.min(n, STORY.length - 1)];
  const hp = heroAt(S), rp = rivalAt(S), cam = camAt(S, hp);
  const vL = S - (T_UP + LAND), vH = S - T_UP;
  const shake = (vL > 0 ? 16 * Math.exp(-vL * 14) * Math.sin(vL * 80) : 0) + (vH > 0 && vH < 0.3 ? 6 * Math.exp(-vH * 16) * Math.sin(vH * 120) : 0);
  const cheer = S > T_UP ? lerp(1, 0.45, sm((S - T_UP - 1) / 2)) : 0.2;
  const ref = <g><Shadow rig="ring" id="kref" feet={[refAt(S).x, REF_Y]}>{() => <RefFig S={S} />}</Shadow><Rim rig="ring" id="krefr" x={refAt(S).x} strength={0.4} bloom={0.3}><RefFig S={S} /></Rim></g>;
  const flash = vH > 0 && vH < 0.12 ? 0.35 * (1 - vH / 0.12) : 0;
  const count = COUNTS.findIndex((tc) => S >= tc && S < tc + 0.95);
  const cu = count >= 0 ? S - COUNTS[count] : 0;
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${540 - cam.z * cam.c[0] + shake} ${1080 - cam.z * cam.c[1] + shake * 0.5}) scale(${cam.z})`}>
          <LitRing f={n / 2} hero={hp} heroX={HX} rival={rp} rivalX={RX} cheer={cheer} back={ref}
            fx={<g><Blood S={S} mouth={mouthAt(hp)} /><Dust S={S} at={[HX + hp.dx - 60, F_RING]} /></g>} />
        </g>
        {flash > 0 && <rect width={W} height={H} fill="#ffffff" opacity={flash} />}
        {count >= 0 && <text x={250} y={760} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={230 * (1 + 0.35 * Math.exp(-cu * 10))}
          fill="#ffffff" opacity={cu > 0.7 ? (0.95 - cu) / 0.25 : 1} style={{ filter: "drop-shadow(0 0 18px rgba(255,255,255,0.55))" }}>{count + 1}</text>}
      </svg>
    </AbsoluteFill>
  );
};

/** Sound cues (story seconds) for the mixer. */
export const KO_SFX = { T_UP, LAND, COUNT0, REF_IN };
