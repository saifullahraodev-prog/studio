// Day 7 ("GLOVES") fighting kit step: the COMEBACK (owner 2026-12-17). Lit ring, 9:16.
// Picks up from the knockdown: the hero lies flat while the referee counts 5..8. His eyes open, he sits up (hand
// pushing the canvas), comes to one knee, stands into his guard by "8". The referee waves the fight on and walks out.
// On the drop the rival walks in and throws jab / cross / hook: the hero pulls, ducks, ducks. Then his combo lands:
// jab, cross, hook, and a rear uppercut (slow motion, red blood from the rival) that drops the rival flat.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BOLD, W, H, rng } from "./kit";
import { boxPose, Hit, Punch } from "./box";
import { walkGait } from "./gait";
import { BEAT_S } from "./exercise-test";
import { F_RING, GLOVE_RED, GLOVE_RED_D } from "./day07-sets";
import { BowTie, REF, RIVAL_S } from "./day07-cast";
import { Stick } from "./day01-cast";
import { LitRing } from "./day07-lit";
import { Rim, Shadow } from "./day07-light";
import { AIM_H, AIM_R, GAP, Impact, gloveFront, headAt } from "./day07-fight";
import { FALL_LAND, LYING, legKnee, makeFall } from "./day07-knock";

type P = [number, number];
type BP = ReturnType<typeof boxPose>;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const sm = (v: number) => { const c = c01(v); return c * c * (3 - 2 * c); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpP = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const lerpA = (a: [P, P], b: [P, P], k: number): [P, P] => [lerpP(a[0], b[0], k), lerpP(a[1], b[1], k)];
const blend = (a: BP, b: BP, k: number): BP => ({
  legs: { F: lerpA(a.legs.F, b.legs.F, k), B: lerpA(a.legs.B, b.legs.B, k), off: lerp(a.legs.off, b.legs.off, k) },
  armF: lerpA(a.armF, b.armF, k), armB: lerpA(a.armB, b.armB, k), lean: lerp(a.lean, b.lean, k), tilt: lerp(a.tilt, b.tilt, k),
  footAngleF: lerp(a.footAngleF, b.footAngleF, k), footAngleB: lerp(a.footAngleB, b.footAngleB, k), dx: lerp(a.dx, b.dx, k),
  hot: k < 0.5 ? a.hot : b.hot, stun: lerp(a.stun, b.stun, k),
});
const B = (b: number) => b * BEAT_S;
const HIP: P = [0, -214];
const kneeUp = (a: P, c: P): P => {                               // 2-bone knee that bends UP (sitting, knees raised)
  const L1 = 108, dx = c[0] - a[0], dy = c[1] - a[1], L0 = Math.hypot(dx, dy) || 1, L = Math.min(L0, 2 * L1 - 0.5);
  const ux = dx / L0, uy = dy / L0, h = Math.sqrt(Math.max(0, L1 * L1 - (L / 2) ** 2)), m: P = [a[0] + ux * L / 2, a[1] + uy * L / 2];
  const j1: P = [m[0] - uy * h, m[1] + ux * h], j2: P = [m[0] + uy * h, m[1] - ux * h];
  return j1[1] < j2[1] ? j1 : j2;
};

/* ---------- timeline (story seconds; beats of the song) ---------- */
const COUNT_B = [0, 2, 4, 6];                                     // referee counts 5, 6, 7, 8
const T_EYES = B(1), T_SIT = [B(1.6), B(3)], T_KNEE = [B(3.6), B(4.9)], T_STAND = [B(5.4), B(6.9)];
const T_WAVE = B(6.9), T_REF_OUT = B(7.7);
// the fight after the drop: footwork, three slips, the rival lands one, the hero steps in with a 4-punch combo, the
// rival stumbles back and throws a desperate hook -> the hero ducks under it, LOADS (slow motion, heartbeat) and
// releases a long rising uppercut. Freeze on contact, then the rival falls in slow motion.
const R_ATT: [number, Punch["kind"]][] = [[12, "jab"], [13, "cross"], [13.5, "hook"], [14, "jab"], [19, "hook"]];
const H_DODGE: [number, Punch["kind"]][] = [[12, "pull"], [13, "duck"], [13.5, "duck"], [19, "duck"]];
const COMBO: [number, Punch["kind"], number][] = [[16, "jab", 0.8], [16.5, "jab", 0.85], [17, "cross", 1.05], [17.5, "hook", 1.2]];
const T_DUCK = B(19), T_LOAD = [T_DUCK + 0.05, T_DUCK + 0.2];
export const T_KO = T_DUCK + 0.8;
const T_REL = T_KO - 0.15, FREEZE = 0.012;
const END_S = T_KO + 4.2;
const speed = (S: number) => {
  if (S < T_DUCK - 0.05) return 1;
  if (S < T_DUCK + 0.1) return lerp(1, 0.3, sm((S - (T_DUCK - 0.05)) / 0.15));   // slow into the duck and the load
  if (S < T_REL - 0.02) return 0.3;
  if (S < T_KO) return 1;                                                         // the release is FAST
  if (S < T_KO + FREEZE) return 0.035;                                            // freeze frame on contact (~0.35 s)
  if (S < T_KO + FALL_LAND - 0.05) return 0.25;                                   // the fall in slow motion
  if (S < T_KO + FALL_LAND + 0.15) return lerp(0.25, 1, sm((S - (T_KO + FALL_LAND - 0.05)) / 0.2));
  return 1;
};
const FINAL_EXTRA = 4.8;                                          // the film's ending: glove to the sky, hold, fade
const STORY: number[] = (() => { const s = [0]; while (s[s.length - 1] < END_S + FINAL_EXTRA) s.push(s[s.length - 1] + speed(s[s.length - 1]) / 60); return s; })();
/** First frame at which story time reaches S. */
export const cbFrame = (S: number) => Math.max(0, STORY.findIndex((v) => v >= S));
export const CB_FRAMES = cbFrame(END_S) + 1, CB_FINAL_FRAMES = STORY.length;
export const CB_BEAT = (b: number) => b * BEAT_S;
const T_RAISE = T_KO + 2.4;
const RAISE_F: [P, P] = [[62, -424], [92, -538]];

/* ---------- footwork: steps in each fighter's own forward direction (figure units) ---------- */
type Step = [number, number];                                     // [beat, distance (+ forward)]
const STEP_T = 0.26;
const H_STEPS: Step[] = [[8, -73], [8.6, -73], [9.2, -74], [10, 40], [11, -40], [15, 45], [18.4, 50]];
const R_STEPS: Step[] = ([[8, 63], [8.5, 63], [9, 62], [9.5, 62], [11.5, 30], [14.5, -30], [15.4, -45], [18, -50]] as Step[]).map(([b, d]) => [b, d / RIVAL_S]);
const feet = (steps: Step[], S: number) => {
  let body = 0, fF = 0, fB = 0, lF = 0, lB = 0;
  for (const [b, D] of steps) {
    const u = (S - B(b)) / STEP_T; if (u <= 0) continue;
    const first = sm(u / 0.6), second = sm((u - 0.35) / 0.65), up1 = u < 0.6 ? Math.sin(Math.PI * u / 0.6) : 0, up2 = u > 0.35 && u < 1 ? Math.sin(Math.PI * (u - 0.35) / 0.65) : 0;
    if (D > 0) { fF += D * first; fB += D * second; lF += 14 * up1; lB += 12 * up2; }      // forward: lead foot first
    else { fB += D * first; fF += D * second; lB += 14 * up1; lF += 12 * up2; }          // backward: rear foot first
    body += D * sm((u - 0.1) / 0.75);
  }
  return { body, fF, fB, lF, lB };
};
const stepPose = (p: BP, st: ReturnType<typeof feet>): BP => {
  const one = (leg: [P, P], df: number, lift: number): [P, P] => {
    const a: P = [leg[1][0] + df, leg[1][1] - lift], w = c01(Math.abs(df) / 6 + lift / 6);
    return [lerpP(leg[0], legKnee(HIP, a), w), a];
  };
  return { ...p, dx: p.dx + st.body, legs: { ...p.legs, F: one(p.legs.F, st.fF - st.body, st.lF), B: one(p.legs.B, st.fB - st.body, st.lB) } };
};

/* ---------- places ---------- */
const HS0 = 440 + LYING.dx + 100;                                 // where he stands once up (feet under his lying hips' forward)
const RX0 = HS0 - 220 + GAP + 280;                               // rival's waiting spot (the steps bring them to exactly GAP)
const hx = HS0, rx = RX0;

/* ---------- hero: lying -> sit -> one knee -> guard -> footwork, slips, combo, load, uppercut ---------- */
const LIE: BP = { ...LYING, dx: -100, stun: 1 };
const SIT: BP = {
  legs: { F: [kneeUp(HIP, [150, -196]), [150, -196]], B: [kneeUp(HIP, [178, -196]), [178, -196]], off: 196 },
  armF: [[40, -300], [92, -272]], armB: [[-44, -296], [-88, -214]], lean: -12, tilt: 20,
  footAngleF: -66, footAngleB: -72, dx: -82, hot: null, stun: 0.3,
};
const KNEE: BP = {
  legs: { F: [legKnee(HIP, [76, -120]), [76, -120]], B: [[-32, -128], [-142, -124]], off: 120 },
  armF: [[44, -300], [84, -236]], armB: [[-10, -292], [-4, -214]], lean: 20, tilt: 18,
  footAngleF: 0, footAngleB: -62, dx: -34, hot: null, stun: 0.2,
};
const H_SCRIPT: Punch[] = [...H_DODGE.map(([b, kind]) => ({ t: B(b), kind })), ...COMBO.map(([b, kind]) => ({ t: B(b), kind })), { t: T_KO, kind: "upper" as const }];
const H_HITS: Hit[] = [{ t: B(14), kind: "head", power: 0.95 }];
const heroBox = (S: number) => boxPose(S, H_SCRIPT, { beat: BEAT_S, gloves: true, aim: AIM_H, hits: H_HITS, energy: S < B(8) ? 0.4 : S > T_KO + 1.5 ? 0.55 : 1 });
// the load: crouched under the hook, rear glove dropped low and cocked, eyes up on his chin, trembling
const LOADED: BP = (() => {
  const d = heroBox(T_DUCK), extra = 12;
  const leg = (l: [P, P]): [P, P] => { const a: P = [l[1][0], l[1][1] - extra]; return [legKnee(HIP, a), a]; };
  return { ...d, legs: { F: leg(d.legs.F), B: leg(d.legs.B), off: d.legs.off + extra }, armB: [[-38, -298], [-4, -244]], lean: d.lean + 4, tilt: -6, hot: null, stun: 0 };
})();
const heroCore = (S: number): BP => {
  if (S < T_SIT[0]) {                                            // lying; comes to at T_EYES with a small head roll
    const v = S - T_EYES;
    return { ...LIE, tilt: LIE.tilt + (v > 0 ? 10 * Math.sin(v * 7) * Math.exp(-v * 2) : 0), stun: v > 0 ? 0.3 : 1 };
  }
  if (S < T_SIT[1]) return blend({ ...LIE, stun: 0.3 }, SIT, sm((S - T_SIT[0]) / (T_SIT[1] - T_SIT[0])));
  if (S < T_KNEE[0]) return SIT;
  if (S < T_KNEE[1]) return blend(SIT, KNEE, sm((S - T_KNEE[0]) / (T_KNEE[1] - T_KNEE[0])));
  if (S < T_STAND[0]) return { ...KNEE, legs: { ...KNEE.legs, off: KNEE.legs.off + 2 * Math.sin(S * 9) } };
  const box = heroBox(S);
  if (S < T_STAND[1]) return blend(KNEE, box, sm((S - T_STAND[0]) / (T_STAND[1] - T_STAND[0])));
  const kIn = sm((S - T_LOAD[0]) / (T_LOAD[1] - T_LOAD[0])), kOut = sm((S - T_REL) / 0.09), k = kIn * (1 - kOut);
  if (k > 0) {
    const tr = S < T_REL ? Math.sin(S * 95) * 0.9 : 0;
    return blend(box, { ...LOADED, lean: LOADED.lean + tr }, k);
  }
  return box;
};
const heroAt = (S: number): BP => (S < B(7.9) ? heroCore(S) : stepPose(heroCore(S), feet(H_STEPS, S)));

/* ---------- rival: waits, walks in, attacks, eats the combo, the long uppercut, falls ---------- */
const R_SCRIPT: Punch[] = R_ATT.map(([b, kind]) => ({ t: B(b), kind }));
const R_HITS: Hit[] = COMBO.map(([b, , pw]) => ({ t: B(b), kind: "head" as const, power: pw }));
const rivalBox = (S: number) => stepPose(boxPose(S, R_SCRIPT, { beat: BEAT_S, gloves: true, hits: R_HITS, aim: AIM_R, bounceAt: 0.08, energy: S < B(8) ? 0.5 : 1 }), feet(R_STEPS, S));
const rivalFall = makeFall(rivalBox(T_KO));
const rivalAt = (S: number): BP => (S < T_KO ? rivalBox(S) : rivalFall(S - T_KO));

/* ---------- blood ---------- */
const mouth = (p: BP, X: number, s: number, flip?: boolean): P => {
  const h = headAt(p, X, s, flip), a = ((p.lean + p.tilt) * Math.PI) / 180, sx = flip ? -1 : 1;
  return [h[0] + sx * s * (30 * Math.cos(a) - 22 * Math.sin(a)), h[1] + s * (30 * Math.sin(a) + 22 * Math.cos(a))];
};
const R_MOUTH0 = mouth(rivalFall(0.02), rx, RIVAL_S, true);
const DROPS = (() => { const r = rng(1707); return Array.from({ length: 18 }, (_, i) => ({
  vx: 140 + r() * 360, vy: -300 - r() * 480, s: i < 6 ? 6 + r() * 4 : 2.5 + r() * 3.5, floor: F_RING - 24 + r() * 60, delay: r() * 0.05 })); })();
const Spray: React.FC<{ S: number }> = ({ S }) => {
  const u = S - T_KO; if (u < 0) return null;
  const G = 2400, o = R_MOUTH0;
  return <g>{DROPS.map((d, i) => {
    const tt = u - d.delay; if (tt < 0) return null;
    const x = o[0] + d.vx * tt, y = o[1] + d.vy * tt + 0.5 * G * tt * tt;
    if (y < d.floor) { const ang = Math.atan2(d.vy + G * tt, d.vx) * 180 / Math.PI;
      return <ellipse key={i} cx={x} cy={y} rx={d.s * 1.5} ry={d.s} transform={`rotate(${ang} ${x} ${y})`} fill={GLOVE_RED} stroke={GLOVE_RED_D} strokeWidth={1.2} />; }
    const A = 0.5 * G, tl = (-d.vy + Math.sqrt(d.vy * d.vy - 4 * A * (o[1] - d.floor))) / (2 * A);
    return <ellipse key={i} cx={o[0] + d.vx * tl} cy={d.floor} rx={d.s * 2.2} ry={d.s * 0.7} fill={GLOVE_RED_D} opacity={0.9} />;
  })}</g>;
};
// the hero's own blood from the knockdown: splats on the canvas where he fell + a trickle at his mouth
const SPLATS = (() => { const r = rng(1701); return Array.from({ length: 12 }, () => ({ x: 120 + r() * 220, w: 4 + r() * 12 })); })();
const HeroBlood: React.FC<{ p: BP; part: "floor" | "mouth"; X: number }> = ({ p, part, X }) => {
  const m = mouth(p, X, 1);
  return <g>
    {part === "floor" && SPLATS.map((s, i) => <ellipse key={i} cx={s.x} cy={F_RING - 4 + (i % 3) * 8} rx={s.w} ry={s.w * 0.32} fill={GLOVE_RED_D} opacity={0.85} />)}
    {part === "mouth" && <path d={`M${m[0]},${m[1]} q-5,14 -1,30`} stroke={GLOVE_RED} strokeWidth={5} strokeLinecap="round" fill="none" />}
  </g>;
};

/* ---------- referee: counts 5..8 over him, waves the fight on, walks out left ---------- */
const REF_STOP = 210, REF_Y = F_RING - 30, REF_S = 0.96;
const RefFig: React.FC<{ S: number; chops?: number[] }> = ({ S, chops = COUNT_B }) => {
  const common = { y: REF_Y, s: REF_S, look: REF, holdM: <BowTie /> };
  if (S >= T_REF_OUT) {
    const g = walkGait((S - T_REF_OUT) * 1.15, { stride: 1 }), x = REF_STOP - g.x * REF_S;
    if (x < -200) return null;
    return <Stick x={x} {...common} flip legsCustom={g.legs} armF={g.armF} armB={g.armB} lean={g.lean} tilt={4} footAngleF={g.footAngleF} footAngleB={g.footAngleB} />;
  }
  if (S >= T_WAVE) {                                            // straighten up, both arms swing out flat: "fight!"
    const k = sm((S - T_WAVE) / 0.18), w = Math.sin(c01((S - T_WAVE) / (T_REF_OUT - T_WAVE)) * Math.PI);
    const hand: P = lerpP([70, -330], [160, -380 + 30 * w], k);
    return <Stick x={REF_STOP} {...common} lean={lerp(24, 2, k)} tilt={lerp(18, 0, k)} brow={0.2}
      armF={[lerpP([60, -330], [84, -372], k), hand]} armB={[lerpP([-10, -300], [-80, -372], k), lerpP([-4, -226], [-158, -380 + 30 * w], k)]} />;
  }
  let hand: P = [70, -330];
  for (const b of chops) {
    const u = S - B(b);
    if (u > -0.4 && u < 0) hand = lerpP([70, -330], [36, -500], sm((u + 0.4) / 0.28));
    if (u >= 0 && u < 0.3) hand = lerpP([36, -500], [150, -290], sm(u / 0.09));
    if (u >= 0.3 && u < 0.45) hand = lerpP([150, -290], [70, -330], sm((u - 0.3) / 0.15));
  }
  const el: P = [hand[0] / 2 + 30, (-368 + hand[1]) / 2 + 10];
  return <Stick x={REF_STOP} {...common} lean={24} tilt={18} brow={0.2} armF={[el, hand]} armB={[[-10, -300], [-4, -226]]} />;
};

// radial speed lines from the contact point (the freeze frame)
const Lines: React.FC<{ at: P; k: number }> = ({ at, k }) => {
  const r = rng(77);
  return <g opacity={k}>{Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2 + r() * 0.2, r0 = 120 + r() * 60, r1 = r0 + 260 + r() * 300;
    return <line key={i} x1={at[0] + Math.cos(a) * r0} y1={at[1] + Math.sin(a) * r0} x2={at[0] + Math.cos(a) * r1} y2={at[1] + Math.sin(a) * r1}
      stroke="#ffffff" strokeWidth={2 + r() * 4} strokeLinecap="round" opacity={0.55} />;
  })}</g>;
};

/** labels: the number shown on each count of COUNT_B (null = the referee does not count that one). final = the film's
 *  ending: after the knockout the hero raises his lead glove to the sky, the camera eases in, fade to black. */
export const ComebackTest: React.FC<{ labels?: (number | null)[]; final?: boolean }> = ({ labels = [5, 6, 7, 8], final = false }) => {
  const n = useCurrentFrame(), S = STORY[Math.min(n, STORY.length - 1)];
  const rp = rivalAt(S);
  let hp = heroAt(S);
  const kR = final ? sm((S - T_RAISE) / 1.1) : 0;
  if (kR > 0) hp = { ...hp, armF: [lerpP(hp.armF[0], RAISE_F[0], kR), lerpP(hp.armF[1], RAISE_F[1], kR)], tilt: lerp(hp.tilt, -16, kR), lean: lerp(hp.lean, -3, kR) };
  // impacts: the combo, the rival's one clean jab, and the uppercut
  let shake = 0;
  const lands: { t: number; who: "H" | "R"; arm: "F" | "B"; pw: number }[] = [
    ...COMBO.map(([b, kind, pw]) => ({ t: B(b), who: "H" as const, arm: (kind === "jab" || kind === "hook" ? "F" : "B") as "F" | "B", pw })),
    { t: B(14), who: "R", arm: "F", pw: 0.95 }, { t: T_KO, who: "H", arm: "B", pw: 1.7 }];
  const fx = lands.map((L, i) => {
    const u = (S - L.t) * (L.t === T_KO ? 0.5 : 1); if (u < 0 || u > 0.3) return null;
    const g = L.who === "H" ? gloveFront(heroAt(L.t), L.arm, hx, 1) : gloveFront(rivalAt(L.t), L.arm, rx, RIVAL_S, true);
    shake += 11 * L.pw * Math.exp(-u * 18) * Math.sin(u * 95);
    return <Impact key={i} u={u} at={g.at} dir={g.dir} power={L.pw} landed seed={i * 11 + 5} />;
  });
  const vL = S - (T_KO + FALL_LAND);
  if (vL > 0) shake += 18 * Math.exp(-vL * 14) * Math.sin(vL * 80);
  const koAt = gloveFront(heroAt(T_KO), "B", hx, 1).at;
  const frz = S >= T_KO && S < T_KO + FREEZE + 0.04 ? 1 - c01((S - T_KO - FREEZE) / 0.04) : 0;
  const flash = S > T_KO && S < T_KO + 0.05 ? 0.22 * (1 - (S - T_KO) / 0.05) : 0;
  // the load: the world darkens to a vignette, a heartbeat pulses the camera
  const load = sm((S - T_DUCK) / 0.25) * (1 - sm((S - T_KO - FREEZE) / 0.3));
  const beat = S > T_DUCK && S < T_KO ? Math.pow(Math.max(0, Math.sin(((S - T_DUCK) / 0.3) * Math.PI)), 8) : 0;
  // crowd: murmurs during the count, roars when he stands, gasps at his hit, jumps on the combo, erupts at the knockout
  const cheer = S < T_STAND[1] ? 0.15 + 0.5 * sm((S - T_STAND[0]) / 0.8) : S < B(16) ? 0.4 : S < T_DUCK ? 0.7 : S < T_KO ? 0.3 : 1;
  // camera: low on the downed hero -> two-shot following the footwork -> slow push into both faces during the load ->
  // punch in on the rival's chin at contact -> follow him down -> wide over the knockout
  const hW = hx + hp.dx, rW = rx - (S < T_KO ? feet(R_STEPS, S).body : feet(R_STEPS, T_KO).body) * RIVAL_S;
  const low: P = [300, F_RING - 210], two: P = [(hx + feet(H_STEPS, S).body + rW) / 2, F_RING - 220];
  const faces: P = lerpP(headAt(LOADED, hx + feet(H_STEPS, T_KO).body, 1), headAt(rivalBox(T_DUCK), rx, RIVAL_S, true), 0.5);
  const rHead = headAt(rivalBox(T_KO), rx, RIVAL_S, true), rx0 = rx - feet(R_STEPS, T_KO).body * RIVAL_S, rLie: P = [rx0 + 90, F_RING - 170];
  const k1 = sm((S - T_KNEE[0]) / (T_STAND[1] + 0.6 - T_KNEE[0]));
  let c = lerpP(low, two, k1), z = lerp(1.5, 1.5, k1);
  const kL = sm((S - T_DUCK) / (T_REL - T_DUCK));
  c = lerpP(c, faces, kL); z = lerp(z, 2.35, kL) + 0.03 * beat;
  const kC = sm((S - T_REL) / 0.12);
  c = lerpP(c, lerpP(koAt, rHead, 0.5), kC); z = lerp(z, 2.7, kC);
  const k3 = sm((S - (T_KO + FREEZE + 0.05)) / 0.45), k4 = sm((S - (T_KO + 1.3)) / 1.3);
  c = lerpP(c, rLie, k3); z = lerp(z, 1.75, k3);
  c = lerpP(c, [(hW + rx0) / 2 + 170, F_RING - 270], k4); z = lerp(z, 1.18, k4);   // wide: the hero standing over him
  const kE = final ? sm((S - T_RAISE) / 3.0) : 0;
  c = lerpP(c, [hW + 140, F_RING - 330], kE); z = lerp(z, 1.42, kE);              // ease in on the raised glove
  const fade = final ? sm((S - (END_S + FINAL_EXTRA - 1.2)) / 1.1) : 0;
  const ci = COUNT_B.findIndex((b, i) => labels[i] != null && S >= B(b) && S < B(b) + 0.85), cu = ci >= 0 ? S - B(COUNT_B[ci]) : 0;
  const chops = COUNT_B.filter((_, i) => labels[i] != null);
  const refX = S >= T_REF_OUT ? REF_STOP - walkGait((S - T_REF_OUT) * 1.15).x * REF_S : REF_STOP;
  const ref = <g><Shadow rig="ring" id="cref" feet={[refX, REF_Y]}>{() => <RefFig S={S} chops={chops} />}</Shadow><Rim rig="ring" id="crefr" x={refX} strength={0.4} bloom={0.3}><RefFig S={S} chops={chops} /></Rim></g>;
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="cbvig" cx="50%" cy="48%" r="62%"><stop offset="45%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={1} /></radialGradient>
        </defs>
        <g transform={`translate(${540 - z * c[0] + shake} ${1080 - z * c[1] + shake * 0.5}) scale(${z})`}>
          <LitRing f={n / 2} hero={hp} heroX={hx} rival={rp} rivalX={rx} cheer={cheer}
            back={<g><HeroBlood p={hp} part="floor" X={hx} />{ref}</g>}
            fx={<g><HeroBlood p={hp} part="mouth" X={hx} />{fx}<Spray S={S} />{frz > 0 && <Lines at={koAt} k={frz} />}</g>} />
        </g>
        {load > 0 && <rect width={W} height={H} fill="url(#cbvig)" opacity={0.75 * load + 0.1 * beat} />}
        {flash > 0 && <rect width={W} height={H} fill="#ffffff" opacity={flash} />}
        {ci >= 0 && <text x={250} y={760} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={230 * (1 + 0.35 * Math.exp(-cu * 10))}
          fill="#ffffff" opacity={cu > 0.6 ? Math.max(0, (0.85 - cu) / 0.25) : 1} style={{ filter: "drop-shadow(0 0 18px rgba(255,255,255,0.55))" }}>{labels[ci]}</text>}
        {fade > 0 && <rect width={W} height={H} fill="#000" opacity={fade} />}
      </svg>
    </AbsoluteFill>
  );
};

/** Sound cues (story seconds) for the mixer. */
export const CB_SFX = { COUNT_B: COUNT_B.map(B), T_STAND, T_WAVE, T_REF_OUT, R_ATT: R_ATT.map(([b, k]) => [B(b), k]), H_DODGE: H_DODGE.map(([b, k]) => [B(b), k]),
  COMBO: COMBO.map(([b, k, p]) => [B(b), k, p]), RIVAL_LAND: B(14), T_DUCK, T_REL, T_KO, FREEZE, LAND: T_KO + FALL_LAND, T_RAISE, STEPS_H: H_STEPS.map(([b]) => B(b)), STEPS_R: R_STEPS.map(([b]) => B(b)) };
