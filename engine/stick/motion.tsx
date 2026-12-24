// Smooth body motion for stick characters (Short #15 on; owner 2026-12-13: "movements should be much more smooth").
// Everything is driven by t in 30-fps time units (fractional when the video runs at 60 fps), so renders are repeatable.
// Smoothness rules: only sine-based curves (no kinks: knee bends use a squared half-wave, not max(0, sin)), forearms lag
// the upper arm (follow-through), the hip sways with the step, gestures mix two slow frequencies so they never look looped,
// and every change of pose is blended with `mix` over several frames instead of a hard switch.
import type { Expr, Pose } from "./char";
import { RIG } from "./char";

type PP = Partial<Pose>;
const sn = Math.sin, cs = Math.cos;
// v13 blend of every pose field. When either pose plants its feet (footL/footR), the other's angle legs are converted to
// ankle positions first, so a walk blends into a stance without the feet skating
type V2 = [number, number];
const D = Math.PI / 180;
export const feetOf = (p: PP): { footL: V2; footR: V2; ftL: number; ftR: number } => {
  const hy = -RIG.HIP - (p.hipY ?? 0), hx = p.hipX ?? 0;
  const one = (side: number, a: V2 = side < 0 ? [-6, 2] : [6, -2], f?: V2, ft?: number): [V2, number] => f ? [f, ft ?? 0]
    : [[hx + side * RIG.SOCK + Math.sin(a[0] * D) * RIG.THIGH + Math.sin((a[0] + a[1]) * D) * RIG.SHIN, hy + Math.cos(a[0] * D) * RIG.THIGH + Math.cos((a[0] + a[1]) * D) * RIG.SHIN], ft ?? -(a[0] + a[1])];
  const [footL, ftL] = one(-1, p.legL, p.footL, p.ftL), [footR, ftR] = one(1, p.legR, p.footR, p.ftR);
  return { footL, footR, ftL, ftR };
};
export const blend = (a: PP, b: PP, e: number): PP => {
  const n = (x?: number, y?: number) => (x ?? 0) + ((y ?? 0) - (x ?? 0)) * e;
  const u = (x?: number, y?: number) => (x === undefined && y === undefined ? undefined : n(x, y));
  const v = (x?: V2, y?: V2, d: V2 = [0, 0]): V2 => [n((x ?? d)[0], (y ?? d)[0]), n((x ?? d)[1], (y ?? d)[1])];
  const out: PP = { lean: n(a.lean, b.lean), tilt: n(a.tilt, b.tilt), hipY: n(a.hipY, b.hipY), hipX: u(a.hipX, b.hipX),
    armL: v(a.armL, b.armL, [14, 8]), armR: v(a.armR, b.armR, [-16, -6]), legL: v(a.legL, b.legL, [-6, 2]), legR: v(a.legR, b.legR, [6, -2]),
    wrL: u(a.wrL, b.wrL), wrR: u(a.wrR, b.wrR) };
  // hand targets (hR / hL, head frame): the arm eases from its angle pose into the target and back (hk weight)
  if (a.hR || b.hR || a.hL || b.hL) Object.assign(out, { hR: b.hR ?? a.hR, hL: b.hL ?? a.hL,
    hk: n(a.hR || a.hL ? a.hk ?? 1 : 0, b.hR || b.hL ? b.hk ?? 1 : 0) });
  if (a.footL || b.footL || a.footR || b.footR) { const A = feetOf(a), B = feetOf(b);
    Object.assign(out, { footL: v(A.footL, B.footL), footR: v(A.footR, B.footR), ftL: n(A.ftL, B.ftL), ftR: n(A.ftR, B.ftR) }); }
  return out;
};
// smooth half-wave: 0 when x <= 0, x^2 when x > 0 (no corner where it starts)
const hw = (x: number) => (x > 0 ? x * x : 0);
export const smooth = (k: number) => { const c = Math.max(0, Math.min(1, k)); return c * c * (3 - 2 * c); };

export const REST: PP = { armL: [14, 8], armR: [-16, -6] };
export const CROSS: PP = { armL: [30, -100], armR: [-40, 100] };

// blend two poses (k 0..1, eased): use it for every pose change so limbs travel instead of popping
export const mix = (a: PP, b: PP, k: number): PP => blend(a, b, smooth(k));
// a relaxed walk (one full cycle ~ 1.1 s): legs swing, the back knee bends smoothly, arms swing against the legs with the
// forearm trailing, the body bobs twice per cycle and sways a little
export const walk = (t: number, ph = 0, sp = 0.19, amp = 1): PP => {
  const p = t * sp + ph, a = sn(p), b = sn(p - 0.5);
  return { lean: 4 * amp, tilt: 1.5 * sn(p) * amp, hipY: -5 * amp * (1 - cs(2 * p)) * 0.5,
    legL: [26 * a * amp, -6 - 26 * hw(-sn(p + 0.35)) * amp], legR: [-26 * a * amp, -6 - 26 * hw(sn(p + 0.35)) * amp],
    armL: [-24 * a * amp, 16 + 10 * (0.5 + 0.5 * b) * amp], armR: [24 * a * amp, 18 + 10 * (0.5 - 0.5 * b) * amp] };
};
// a hurried walk / jog
export const hurry = (t: number, ph = 0) => ({ ...walk(t, ph, 0.27, 1.3), lean: 9 });
// standing, alive: slow weight shift foot to foot, breathing, the free hands drift (two frequencies, never looks looped)
export const idle = (t: number, ph = 0, base: PP = REST, amp = 1): PP => {
  const a = sn(t * 0.045 + ph), b = sn(t * 0.071 + ph * 1.7), c = sn(t * 0.113 + ph * 0.6);
  const L = base.armL ?? [14, 8], R = base.armR ?? [-16, -6];
  return { ...base, lean: (base.lean ?? 0) + 1.6 * a * amp, tilt: (base.tilt ?? 0) + 1.2 * c * amp, hipY: (base.hipY ?? 0) + 1.5 * b * amp,
    legL: [-6 + 3 * a * amp, 2 - 2.5 * hw(a) * amp], legR: [6 + 3 * a * amp, -2 - 2.5 * hw(-a) * amp],
    armL: [L[0] + (4 * b + 2 * c) * amp, L[1] + (6 * a + 3 * c) * amp], armR: [R[0] - (4 * a + 2 * c) * amp, R[1] + (6 * b - 3 * c) * amp] };
};
// talking hand: slow beats on the words, the forearm follows the upper arm a moment later
export const talk = (t: number, ph = 0, base: [number, number] = [35, 55], amp = 1): [number, number] => {
  const a = sn(t * 0.13 + ph) + 0.45 * sn(t * 0.29 + ph * 2), b = sn(t * 0.13 + ph - 0.7) + 0.45 * sn(t * 0.29 + ph * 2 - 0.9);
  return [base[0] + 10 * a * amp, base[1] + 16 * b * amp];
};
// arms crossed, breathing, an impatient foot tap (smooth)
export const crossed = (t: number, ph = 0, tap = true): PP => ({ ...CROSS, lean: 1.5 * sn(t * 0.06 + ph), hipY: 1.5 * sn(t * 0.09 + ph),
  legL: [-6, 2], legR: [6 + (tap ? 5 * hw(sn(t * 0.32 + ph)) : 0), -2 - (tap ? 10 * hw(sn(t * 0.32 + ph)) : 0)] });
// reach out over k (0..1): from a base pose to an arm target, eased, with a small settle afterwards
export const reach = (t: number, k: number, base: PP, armR: [number, number], ph = 0): PP => {
  const e = smooth(k), settle = k >= 1 ? 3 * sn(t * 0.2 + ph) : 0, R = base.armR ?? [-16, -6];
  return { ...base, armR: [R[0] + (armR[0] - R[0]) * e + settle, R[1] + (armR[1] - R[1]) * e + settle * 1.4] };
};
// seated (car seat / chair): thighs forward, shins down
export const seated = (t: number, ph = 0, base: PP = REST): PP => ({ ...idle(t, ph, base, 0.6), hipY: -60, legL: [80, -85], legR: [86, -90] });
// crawling on hands and knees toward +x (Short #16): body near horizontal, head up, knees on the ground,
// opposite arm and leg move together (a real crawl), small body roll
export const crawl = (t: number, ph = 0, sp = 0.2, amp = 1): PP => {
  const p = t * sp + ph, a = sn(p);
  return { lean: 74 + 3 * sn(2 * p), tilt: -66, hipY: -74 + 3 * Math.abs(a),
    legL: [-4 + 16 * a * amp, -86 - 16 * a * amp], legR: [-4 - 16 * a * amp, -86 + 16 * a * amp],
    armL: [20 - 20 * a * amp, -12 - 14 * hw(a) * amp], armR: [20 + 20 * a * amp, -12 - 14 * hw(-a) * amp] };
};
// thrown down: from standing (k=0) to sprawled on the ground (k=1)
export const fallen = (k: number): PP => {
  const e = smooth(k);
  return { lean: 82 * e, tilt: -60 * e, hipY: -100 * e, armL: [-40 + 70 * e, 40 - 50 * e], armR: [40 + 40 * e, 30 - 40 * e], legL: [-6 - 40 * e, 2 - 40 * e], legR: [6 - 50 * e, -2 - 30 * e] };
};

// ---------- 2026-12-15 smoothness upgrade (owner spec: springs, follow-through, anticipation) ----------
// spring 0 -> 1 started at t0 (t in 30-fps units, fractional at 60 fps): the same physics as Remotion's
// spring({ config: { damping: 16, stiffness: 120, mass: 0.85 } }), solved exactly so any fractional frame works.
// Settles in ~0.5 s with a ~2 % overshoot. Use it for entrances, props arriving and limb moves instead of linear ramps.
const SPR = (() => { const m = 0.85, k = 120, c = 16, w = Math.sqrt(k / m), z = c / (2 * Math.sqrt(k * m)); return { w, z, wd: w * Math.sqrt(1 - z * z) }; })();
export const spr = (t: number, t0 = 0) => {
  const s = (t - t0) / 30; if (s <= 0) return 0;
  const { w, z, wd } = SPR; return 1 - Math.exp(-z * w * s) * (Math.cos(wd * s) + ((z * w) / wd) * Math.sin(wd * s));
};
// pose blend driven by a spring (k may overshoot 1 a little: limbs settle like real weight, not a robot stop)
export const mixS = (a: PP, b: PP, t: number, t0: number): PP => blend(a, b, spr(t, t0));
// a big gesture from pose a to pose b starting at t0, staggered like a real body: hips/torso first, the head ~3.5 frames
// later, the arms ~7 frames later (60 fps), with a short anticipation pull-back of the arms just before they go
export const act = (a: PP, b: PP, t: number, t0: number, pull = 0.14): PP => {
  const body = spr(t, t0), head = spr(t, t0 + 1.75), arms = spr(t, t0 + 3.5);
  const wind = t > t0 - 3 && t < t0 + 3.5 ? -pull * Math.sin(Math.PI * (t - (t0 - 3)) / 6.5) : 0; // arms dip the other way first
  const ea = arms + wind, n = (x: number | undefined, y: number | undefined, e: number) => (x ?? 0) + ((y ?? 0) - (x ?? 0)) * e;
  const v = (x: [number, number] | undefined, y: [number, number] | undefined, d: [number, number], e: number): [number, number] => [n((x ?? d)[0], (y ?? d)[0], e), n((x ?? d)[1], (y ?? d)[1], e)];
  return { ...blend(a, b, body), tilt: n(a.tilt, b.tilt, head),
    armL: v(a.armL, b.armL, [14, 8], ea), armR: v(a.armR, b.armR, [-16, -6], ea), wrL: n(a.wrL, b.wrL, ea), wrR: n(a.wrR, b.wrR, ea) };
};

// ---------- v13 (Short #18, owner 2026-12-16): real-world movement physics. Use these with body "v13". ----------
// WALK / RUN driven by DISTANCE, not time: pass how far the character has travelled in its own body units
// ((worldX - startX) / scale, positive = the way it faces). A planted foot moves backwards exactly as fast as the body
// moves forwards, so feet never skate. Heel strike (toe up) -> flat foot -> heel lifts, push off the toe -> swing.
// The hips are highest over the standing foot and lowest when both feet are down; arms swing against the legs with the
// forearm trailing; hands hang loose (the v13 wrist does the rest).
export type GaitOpt = { step?: number; duty?: number; lift?: number; run?: boolean; arms?: number; lean?: number };
export const gait = (dist: number, o: GaitOpt = {}): PP => {
  const run = !!o.run, S = o.step ?? (run ? 110 : 88), duty = o.duty ?? (run ? 0.36 : 0.62), lift = o.lift ?? (run ? 46 : 20), A = o.arms ?? 1;
  const ph = dist / (2 * S), G = RIG.GND;
  const foot = (c: number, side: number): [V2, number] => {
    const f = c - Math.floor(c), half = duty * S, sx = side * 9;
    if (f < duty) { // stance: planted
      let x = (duty / 2 - f) * 2 * S, y = G, pit = 0;
      if (f < 0.1) pit = -13 * (1 - smooth(f / 0.1));
      const off = duty - (run ? 0.2 : 0.17); if (f > off) pit = (run ? 34 : 28) * smooth((f - off) / (duty - off));
      if (pit > 0) { y -= 30 * Math.sin(pit * D); x += 30 * (1 - Math.cos(pit * D)); } else y -= 14 * Math.sin(-pit * D);
      return [[sx + x, y], pit];
    }
    const k = (f - duty) / (1 - duty), e = (1 - Math.cos(Math.PI * k)) / 2, ex = 30 * (1 - Math.cos((run ? 34 : 28) * D));
    const x = -half + ex * (1 - e) + 2 * half * e, y = G - 30 * Math.sin((run ? 34 : 28) * D) * (1 - e) - lift * Math.pow(Math.sin(Math.PI * Math.min(1, k * 1.08)), 0.9);
    const pit = (run ? 34 : 28) * (1 - smooth(k * 1.6)) - 13 * smooth((k - 0.55) / 0.45);
    return [[sx + x, y], pit];
  };
  const [footL, ftL] = foot(ph, -1), [footR, ftR] = foot(ph + 0.5, 1);
  const bob = Math.cos(4 * Math.PI * (ph - duty / 2));
  const hipY = run ? -20 + 9 * Math.cos(4 * Math.PI * (ph - duty - 0.04)) : -10 + 4 * bob;
  const sw = (q: number) => Math.cos(2 * Math.PI * q);
  // right arm swings with the left leg, left arm with the right leg; the forearm follows ~0.1 cycle later and bends more going forward
  const arm = (q: number): V2 => run ? [46 * sw(q - 0.03) * A - 4, 78 + 18 * sw(q - 0.12) * A] : [24 * sw(q - 0.04) * A, 14 + 13 * (0.5 + 0.5 * sw(q - 0.12)) * A];
  return { lean: o.lean ?? (run ? 15 : 5), tilt: (run ? -3 : 0) - 1.6 * bob, hipY, hipX: 0, footL, footR, ftL, ftR, armR: arm(ph), armL: arm(ph + 0.5),
    legL: [0, 0], legR: [0, 0] };
};
// STANDING, planted: both feet stay where they are; the weight drifts from foot to foot through the hips (knees take it),
// the chest breathes, the head balances against the hips, hands hang and drift a little
export const stand = (t: number, ph = 0, base: PP = {}, amp = 1, wide = 1): PP => {
  const a = sn(t * 0.042 + ph), b = sn(t * 0.067 + ph * 1.7), c = sn(t * 0.105 + ph * 0.6), L = base.armL ?? [10, 10], R = base.armR ?? [-8, 8];
  return { lean: (base.lean ?? 0) - 1.2 * a * amp, tilt: (base.tilt ?? 0) + 1.6 * a * amp + 0.8 * c * amp, hipY: (base.hipY ?? 0) - 4 + 1.2 * b * amp, hipX: (base.hipX ?? 0) + 4.5 * a * amp,
    footL: base.footL ?? [-24 * wide, RIG.GND], footR: base.footR ?? [24 * wide, RIG.GND], ftL: base.ftL ?? 0, ftR: base.ftR ?? 0,
    armL: [L[0] + (2.5 * b + 1.5 * c) * amp, L[1] + (4 * a + 2 * c) * amp], armR: [R[0] - (2.5 * a + 1.5 * c) * amp, R[1] + (4 * b - 2 * c) * amp],
    wrL: base.wrL, wrR: base.wrR, legL: [0, 0], legR: [0, 0] };
};
// CAUSE AND EFFECT. ant = anticipation (0 -> 1 over `lead` before t0, then springs back after the action);
// kick = the reaction after an impact (a quick jolt that rings out: 0 before t0, peak ~3 frames after, decays);
// land = squash on landing (0..1 spike that recovers)
export const ant = (t: number, t0: number, lead = 7) => (t < t0 ? smooth((t - (t0 - lead)) / lead) : 1 - spr(t, t0));
export const kick = (t: number, t0: number, freq = 0.34, decay = 0.11) => (t < t0 ? 0 : Math.exp(-decay * (t - t0)) * Math.sin(freq * (t - t0)) * 1.25);
export const land = (t: number, t0: number) => (t < t0 ? 0 : Math.exp(-0.16 * (t - t0)) * Math.cos(0.3 * (t - t0)) * smooth((t - t0) / 1.5 + 0.4));
// a crouch-and-spring for any jump, hop, throw or swing: blend the body down by ant() before the move
export const crouch = (pose: PP, k: number): PP => ({ ...pose, hipY: (pose.hipY ?? 0) - 26 * k, lean: (pose.lean ?? 0) + 6 * k, tilt: (pose.tilt ?? 0) + 4 * k });
// THROWN / KNOCKED-OFF things (hats, tools, splashes): gravity, a spin that slows, bounces that lose energy on the ground.
// t in 30-fps units; v in px per unit; g px per unit^2; floor = ground y. Returns [x, y, rotation].
export const fly = (t: number, t0: number, p: V2, v: V2, o: { g?: number; floor?: number; bounce?: number; spin?: number; drag?: number } = {}): [number, number, number] => {
  const g = o.g ?? 1.1, fl = o.floor ?? 1e9, bo = o.bounce ?? 0.32, sp = o.spin ?? 0, dr = o.drag ?? 0.985;
  if (t <= t0) return [p[0], p[1], 0];
  let x = p[0], y = p[1], vx = v[0], vy = v[1], r = 0, vr = sp, tt = t0;
  while (tt < t) { const h = Math.min(0.5, t - tt); vy += g * h; vx *= Math.pow(dr, h); x += vx * h; y += vy * h; r += vr * h; vr *= Math.pow(0.97, h);
    if (y > fl) { y = fl; vy = -vy * bo; vx *= 0.6; vr *= 0.4; if (Math.abs(vy) < 1.2) vy = 0; } tt += h; }
  return [x, y, r];
};
// FACE TIMELINE: keys [t0, expression] in order. Each change comes with a 2-frame blink (a real reaction blink),
// the new mouth grows in on a spring (gasps open, a grin widens), brows jump with surprise / pull down with anger and
// settle, and the mouth breathes a little so it is never frozen. Spread the result into ST/Stick: { expr, blink, mo, browY }.
const BIG: Expr[] = ["shocked", "scared", "furious", "laugh", "starry"];
export const feel = (t: number, keys: [number, Expr][]) => {
  let i = 0; for (let k = 0; k < keys.length; k++) if (t >= keys[k][0]) i = k;
  const [t0, expr] = keys[i], since = t - t0, changed = i > 0 || t0 > 0;
  const grow = changed ? spr(t, t0) : 1, from = BIG.includes(expr) ? 0.25 : 0.6;
  const jump = expr === "shocked" || expr === "scared" || expr === "starry" ? -13 : expr === "angry" || expr === "furious" || expr === "determined" ? 7 : expr === "happy" || expr === "laugh" ? -4 : 0;
  const mo = (from + (1 - from) * grow) * (1 + 0.07 * sn(t * 0.14 + i));
  const browY = jump * (changed ? Math.max(0, 1 - spr(t, t0 + 1)) * 1.6 - 0.15 * kick(t, t0) : 0) + 1.2 * sn(t * 0.09 + i);
  return { expr, blink: changed && since > 0.2 && since < 2.2, mo, browY };
};

// patch 2026-12-24: speech for a character's line from frame t0 to t1. Syllables open and close the mouth, words are separated by short
// closed-mouth gaps (no random flapping), ramps in and out over 4 frames. Pass the function itself as `talk` so the rig can blink on each
// new phrase and nod / lift the brows on the beat.
export const say = (t0: number, t1: number, ph = 0, rate = 0.42) => (t: number): number => {
  if (t < t0 || t > t1) return 0;
  const u = t - t0, w = u / 21 + ph, inWord = w % 1 < 0.8, env = Math.min(1, u / 4, (t1 - t) / 4);
  if (!inWord) return 0;
  const syl = Math.abs(Math.sin(u * rate + ph * 3)), stress = 0.75 + 0.25 * Math.sin(Math.floor(w) * 2.3 + ph);
  return Math.max(0, env * stress * (0.2 + 0.8 * syl));
};
