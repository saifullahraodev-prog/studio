// Smooth body motion for stick characters (Short #15 on; owner 2026-12-13: "movements should be much more smooth").
// Everything is driven by the frame number t (30 fps), so renders are repeatable.
// Smoothness rules: only sine-based curves (no kinks: knee bends use a squared half-wave, not max(0, sin)), forearms lag
// the upper arm (follow-through), the hip sways with the step, gestures mix two slow frequencies so they never look looped,
// and every change of pose is blended with `mix` over several frames instead of a hard switch.
import type { Pose } from "./char";

type PP = Partial<Pose>;
const sn = Math.sin, cs = Math.cos;
// smooth half-wave: 0 when x <= 0, x^2 when x > 0 (no corner where it starts)
const hw = (x: number) => (x > 0 ? x * x : 0);
export const smooth = (k: number) => { const c = Math.max(0, Math.min(1, k)); return c * c * (3 - 2 * c); };

export const REST: PP = { armL: [14, 8], armR: [-16, -6] };
export const CROSS: PP = { armL: [30, -100], armR: [-40, 100] };

// blend two poses (k 0..1, eased): use it for every pose change so limbs travel instead of popping
export const mix = (a: PP, b: PP, k: number): PP => {
  const e = smooth(k), n = (x?: number, y?: number) => (x ?? 0) + ((y ?? 0) - (x ?? 0)) * e;
  const v = (x?: [number, number], y?: [number, number], d: [number, number] = [0, 0]): [number, number] => [n((x ?? d)[0], (y ?? d)[0]), n((x ?? d)[1], (y ?? d)[1])];
  return { lean: n(a.lean, b.lean), tilt: n(a.tilt, b.tilt), hipY: n(a.hipY, b.hipY),
    armL: v(a.armL, b.armL, [14, 8]), armR: v(a.armR, b.armR, [-16, -6]), legL: v(a.legL, b.legL, [-6, 2]), legR: v(a.legR, b.legR, [6, -2]) };
};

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
