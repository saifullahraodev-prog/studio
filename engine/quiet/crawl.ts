// Unsaid Stories · collapse + arm-drag crawl poses (Day 6, owner-approved plan 2026-12-16). Pure TypeScript.
// Stick rig, side view facing right: hip (0,-214) = lean pivot, shoulder (0,-368), thigh 108 + shin 108, ground = 0.
// The scene supplies hand targets (already converted to torso-local points); this file only shapes the body.

type P = [number, number];
export type Legs = { F: [P, P]; B: [P, P]; off: number };

/** Both knees down on the ground, shins flat behind, hips over the knees (an exhausted kneel). */
/** Toes tucked under (shoe ~70 deg): the ankles ride ~43 above the ground so the toe tips just touch it. */
export const KNEEL2: Legs = { F: [[22, -80], [-80, -121]], B: [[12, -80], [-90, -123]], off: 80 };

/** Lying prone, hips just off the ground, legs trailing straight back. edgeX = how far behind the hip (local units)
 *  the surface ends (the treadmill's rear roller); dropY = how far below the surface the floor is there (local units).
 *  Past the edge the shins bend down to the floor, so long legs hang off the back of a short belt. sway 0..1 drags
 *  the legs a little behind the body's surge. */
export const prone = (edgeX: number, dropY: number, sway = 0): Legs => {
  const off = 184, hipY = -214;
  const leg = (dz: number, lag: number): [P, P] => {
    const knee: P = [-104 - lag, hipY + 10 + dz];
    const kneeG = -knee[0];                                     // knee distance behind the hip
    const past = Math.max(0, Math.min(1, (kneeG + 104 - edgeX) / 80));   // 0 = shin lies on the belt, 1 = hangs off
    const ay = lerp(hipY - 10 + dz, dropY - off - 42, past);              // ankles ~40 up: the tucked toes rest on the surface
    const ax = knee[0] - Math.sqrt(Math.max(0, 108 * 108 - (ay - knee[1]) ** 2));
    return [knee, [ax, ay]];
  };
  return { F: leg(0, 6 * sway), B: leg(-6, 10 * sway), off };
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Mix two leg sets. */
export const mixLegs = (a: Legs, b: Legs, k: number): Legs => {
  const m = (p: P, q: P): P => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
  return { F: [m(a.F[0], b.F[0]), m(a.F[1], b.F[1])], B: [m(a.B[0], b.B[0]), m(a.B[1], b.B[1])], off: lerp(a.off, b.off, k) };
};

/** One arm's crawl cycle at phase u (0..1, one stroke): planted for the first half (the hand rides back with the
 *  surface from reach to pull), then lifted and swung forward to reach again. Returns the hand's offset from the
 *  reach point along the surface (x, - = back) and its lift (y, - = up), in world pixels. */
export const crawlHand = (u0: number, stroke: number, lift = 38): [number, number] => {
  const u = ((u0 % 1) + 1) % 1;
  if (u < 0.5) return [-stroke * (u / 0.5), 0];                          // planted: rides back with the belt
  const k = (u - 0.5) / 0.5, e = k * k * (3 - 2 * k);
  return [-stroke * (1 - e), -lift * Math.sin(Math.PI * k)];             // recover: up and forward
};
