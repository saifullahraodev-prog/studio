// Unsaid Stories · keyed walk gait (owner brief 2026-12-15, "biomechanical walk refactor").
// Pure TypeScript (no imports) so Node can test it directly; people.tsx re-exports walkGait + WALK_STRIDE.
// Rig units match Stick: hip (0,-214), thigh 108, shin 108, shoulder (0,-368), upper arm 84, forearm 80.
// Shoe (day01-cast Shoe): origin = ankle, heel at x -12, toe at x +46, sole on y 0.

type P = [number, number];
type Key = [number, number, number, number];     // [t, thigh deg (+ = forward), knee bend deg, shoe deg (- = toe up, + = heel up)]

/** One leg over a full 2-step cycle (t 0..1). The other leg runs half a cycle later. */
export const WALK_KEYS: Key[] = [
  [0.00, 24, 6, -14],    // heel strike: leg reaching, knee nearly straight, toe up so the heel lands first
  [0.14, 16, 18, 0],     // loading response: knee cushions, foot flat, body drops
  [0.30, -7, 4, 0],      // mid-stance / passing: stance leg straight, body at its highest (thigh just past vertical keeps the speed even)
  [0.48, -20, 14, 16],   // push-off: thigh behind the hip, heel lifting, rolling onto the toe
  [0.65, -6, 52, 24],    // initial swing: knee folds, foot trails toe-down
  [0.78, 14, 42, 6],     // swing passing: the 42 deg knee bend while the OTHER leg is at mid-stance, so the toe clears
  [0.88, 26, 12, 0],     // terminal swing: thigh reaches, knee opens, foot levels for contact
];

/** Periodic Catmull-Rom style Hermite through the keys (same scheme as runCycle). */
const herm = (keys: Key[], t: number, j: 1 | 2 | 3) => {
  const n = keys.length, u = ((t % 1) + 1) % 1;
  let i = n - 1;
  for (let q = 0; q < n; q++) if (keys[q][0] <= u) i = q;
  const at = (q: number) => { const m = ((q % n) + n) % n, wrap = Math.floor(q / n); return [keys[m][0] + wrap, keys[m][j]]; };
  const [t0, p0] = at(i), [t1, p1] = at(i + 1), [tm, pm] = at(i - 1), [t2, p2] = at(i + 2);
  const m0 = (p1 - pm) / (t1 - tm), m1 = (p2 - p0) / (t2 - t0), h = t1 - t0, s = (u - t0) / h;
  const s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
};
const rad = (d: number) => (d * Math.PI) / 180;
const TH = 108, SHIN = 108, HEEL = 12, TOE = 46;

/** Leg at cycle position t: knee, ankle, shoe angle (deg). stride scales the thigh swing. */
const legAt = (t: number, stride: number) => {
  const th = rad(herm(WALK_KEYS, t, 1) * stride), be = rad(herm(WALK_KEYS, t, 2));
  const knee: P = [Math.sin(th) * TH, -214 + Math.cos(th) * TH];
  const ankle: P = [knee[0] + Math.sin(th - be) * SHIN, knee[1] + Math.cos(th - be) * SHIN];
  return { knee, ankle, shoe: herm(WALK_KEYS, t, 3) };
};
/** Lowest point of a shoe (y, down = +): heel when the toe is up, toe when the heel is up. */
const shoeLow = (ankle: P, deg: number) => { const a = rad(deg); return ankle[1] + Math.max(0, TOE * Math.sin(a), -HEEL * Math.sin(a)); };
/** The x of the part of the shoe that is on the ground (heel pivot, flat ankle, or toe pivot), relative to a flat foot. */
const contactX = (ankle: P, deg: number) => { const a = rad(deg); return deg > 0 ? ankle[0] + TOE * (Math.cos(a) - 1) : ankle[0] + HEEL * (1 - Math.cos(a)); };

/** Body travel (local units) at cycle time t: the stance foot's ground point stays fixed, so nothing slides.
 *  F is the stance leg for t in [0, 0.5), B for [0.5, 1). Continuous: each half-step adds the same step length. */
const stepLen = (stride: number) => { const a = legAt(0, stride), b = legAt(0.5, stride); return contactX(a.ankle, a.shoe) - contactX(b.ankle, b.shoe); };
const travel = (t: number, stride: number) => {
  const n = Math.floor(t * 2), u = t - n / 2;                                  // half-steps done, time into this one
  const c = legAt(0, stride), now = legAt(u, stride);
  return n * stepLen(stride) + (contactX(c.ankle, c.shoe) - contactX(now.ankle, now.shoe));
};
/** Ground covered by one full 2-step cycle at stride 1 (local units). Average speed = WALK_STRIDE * stride per cycle. */
export const WALK_STRIDE = 2 * stepLen(1);

export type WalkGaitOpts = { stride?: number; lean?: number; armSwing?: number };
export type WalkGait = {
  legs: { F: [P, P]; B: [P, P]; off: number }; armF: [P, P]; armB: [P, P];
  lean: number; headTilt: number; footAngleF: number; footAngleB: number; x: number;
};
/** Walk pose at cycle time t (any real number; 1 = one full 2-step cycle). x = foot-locked body travel (local units):
 *  place the figure at x0 + x * scale (flip: minus) and the planted foot never slides. */
export function walkGait(t: number, opts: WalkGaitOpts = {}): WalkGait {
  const { stride = 1, lean = 6, armSwing = 1 } = opts;
  const F = legAt(t, stride), B = legAt(t + 0.5, stride);
  // pin the lowest shoe point to the ground: the body dips on loading, rises at passing, feet never sink
  const off = -Math.max(shoeLow(F.ankle, F.shoe), shoeLow(B.ankle, B.shoe));
  // arms: each swings opposite its own-side leg (-0.65x its thigh), forearm a beat behind, relaxed elbow 16-26 deg
  const arm = (lt: number): [P, P] => {
    const up = (q: number) => -0.65 * herm(WALK_KEYS, q, 1) * stride * armSwing;
    const u = up(lt), uLag = up(lt - 0.08);
    const bend = 16 + 10 * Math.max(0, u) / 17;                                  // more bend as the arm swings forward
    const e: P = [Math.sin(rad(u)) * 84, -368 + Math.cos(rad(u)) * 84];
    const fa = rad(uLag + bend);
    return [e, [e[0] + Math.sin(fa) * 80, e[1] + Math.cos(fa) * 80]];
  };
  return {
    legs: { F: [F.knee, F.ankle], B: [B.knee, B.ankle], off },
    armF: arm(t), armB: arm(t + 0.5),
    lean: lean + 1.2 * Math.cos(4 * Math.PI * (t - 0.14)),
    headTilt: -1.8 * Math.cos(4 * Math.PI * (t - 0.06)),
    footAngleF: F.shoe, footAngleB: B.shoe,
    x: travel(t, stride),
  };
}
