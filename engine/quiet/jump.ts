// Unsaid Stories · jumping (owner training session 2026-12-15). Pure TypeScript, re-exported by people.tsx.
// Side view, Stick rig: hip (0,-214) = lean pivot, shoulder (0,-368), arms 80 + 80, legs 108 + 108, Shoe origin = ankle
// at sole level (heel -12, toe +46). Flight follows real gravity (figure 480 units = 1.75 m -> g = 2690 units/s^2).

type P = [number, number];
type Arm = [P, P];
const rad = (d: number) => (d * Math.PI) / 180;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm = (k: number) => { const c = clamp01(k); return c * c * (3 - 2 * c); };
const easeOut = (k: number) => 1 - Math.pow(1 - clamp01(k), 3);
const easeIn = (k: number) => Math.pow(clamp01(k), 2);
export const G_UNITS = 2690;                                   // gravity in body units per s^2
const THIGH = 108, SHIN = 108, HEEL = 12, TOE = 46;

/** Keyframed channel: [u, value, ease] where ease shapes the segment that ENDS at that key. */
type K = [number, number, (k: number) => number];
const track = (keys: K[], u: number) => {
  if (u <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) {
    const [u0, v0] = keys[i - 1], [u1, v1, e] = keys[i];
    return lerp(v0, v1, e((u - u0) / (u1 - u0)));
  }
  return keys[keys.length - 1][1];
};

export type JumpState = { crouch: number; air: number; tuck: number; foot: number; arm: number; lean: number; tilt: number };
export type JumpPose = { legs: { F: [P, P]; B: [P, P]; off: number }; armF: Arm; armB: Arm; lean: number; tilt: number; footAngleF: number; footAngleB: number; air: number };

/** Turn a body state into Stick props. crouch 0..1 (how far the hips drop), air = height of the soles above the floor,
 *  tuck 0..1 (knees up in flight), foot = shoe angle (+ = heel up / toes down), arm = arm swing deg (0 = hanging,
 *  + = forward/up, 180 = overhead, - = swung back). The lowest shoe point sits exactly on the floor when air = 0. */
export function jumpPose(s: JumpState): JumpPose {
  const reach = 2 * 108 * (1 - 0.42 * s.crouch - 0.3 * s.tuck);              // hip -> ankle distance
  const fx = 14 * s.crouch - 10 * s.tuck;                                    // feet stay under the body (hips go back)
  const H: P = [0, -214];
  const leg = (dx: number): [P, P] => {
    const ax = fx + dx, ay = H[1] + Math.sqrt(Math.max(1, reach * reach - ax * ax));
    const A: P = [ax, ay], vx = A[0] - H[0], vy = A[1] - H[1], d = Math.hypot(vx, vy);
    const h = Math.sqrt(Math.max(0, THIGH * THIGH - (d / 2) ** 2));
    const knee: P = [(H[0] + A[0]) / 2 + (vy / d) * h, (H[1] + A[1]) / 2 - (vx / d) * h];   // knee bends forward
    return [knee, A];
  };
  const F = leg(6), B = leg(-6);
  const low = (a: P) => a[1] + Math.max(0, TOE * Math.sin(rad(s.foot)), -HEEL * Math.sin(rad(s.foot)));
  const off = -Math.max(low(F[1]), low(B[1])) - s.air;
  const arm = (a: number): Arm => {
    const e: P = [Math.sin(rad(a)) * 80, -368 + Math.cos(rad(a)) * 80];
    const f = rad(a + 22);                                                   // relaxed elbow, forearm leads forward
    return [e, [e[0] + Math.sin(f) * 80, e[1] + Math.cos(f) * 80]];
  };
  return { legs: { F, B, off }, armF: arm(s.arm), armB: arm(s.arm - 10), lean: s.lean, tilt: s.tilt, footAngleF: s.foot, footAngleB: s.foot, air: s.air };
}

/** Flight height at progress k (0 take-off .. 1 landing) for a flight lasting T seconds: a real gravity arc. */
export const arc = (k: number, T: number) => (G_UNITS * T * T / 2) * clamp01(k) * (1 - clamp01(k));

/** Big jump, one per cycle; LANDS at u = 0 (put that on the beat). Cycle: land and absorb -> stand -> wind-up crouch with
 *  arms swung back (anticipation) -> explosive push, arms swing overhead -> flight (knees tuck at the top) -> arms come
 *  down to balance -> toes touch first, heels settle. cycleS = cycle length in seconds (flight = the last 30%). */
export function jumpBig(u0: number, cycleS: number): JumpPose {
  const u = ((u0 % 1) + 1) % 1, TO = 0.7, T = (1 - TO) * cycleS;
  const air = u > TO ? arc((u - TO) / (1 - TO), T) : 0;
  const crouch = u > TO ? 0 : track([[0, 0, sm], [0.13, 0.62, easeOut], [0.34, 0.1, sm], [0.45, 0.1, sm], [0.62, 0.82, sm], [TO, 0, easeIn]], u);
  const fl = u > TO ? (u - TO) / (1 - TO) : 0;
  return jumpPose({
    crouch, air,
    tuck: u > TO ? 0.55 * Math.sin(Math.PI * fl) : 0,
    foot: track([[0, 14, sm], [0.05, 0, easeOut], [0.64, 0, sm], [TO, 32, easeIn], [0.8, 26, sm], [1, 14, sm]], u),
    arm: track([[0, 40, sm], [0.14, 28, easeOut], [0.4, 6, sm], [0.47, 6, sm], [0.62, -58, sm], [0.73, 168, easeOut], [0.88, 150, sm], [1, 40, sm]], u),
    lean: track([[0, 10, sm], [0.13, 24, easeOut], [0.34, 4, sm], [0.45, 4, sm], [0.62, 28, sm], [TO, 6, easeIn], [0.9, 2, sm], [1, 10, sm]], u),
    tilt: track([[0, 6, sm], [0.13, 10, easeOut], [0.4, 0, sm], [0.62, 8, sm], [0.75, -8, sm], [1, 6, sm]], u),
  });
}

/** Quick hop, one per cycle; LANDS at u = 0 (the beat). Short ground contact (absorb + rebound in one bounce), then a
 *  small gravity flight (the last 60% of the cycle). cMax = how deep the bounce sinks. */
export function jumpHop(u0: number, cycleS: number, cMax = 0.32, TO = 0.4): JumpPose {
  const u = ((u0 % 1) + 1) % 1, T = (1 - TO) * cycleS;
  const air = u > TO ? arc((u - TO) / (1 - TO), T) : 0, fl = u > TO ? (u - TO) / (1 - TO) : 0;
  const crouch = u > TO ? 0 : cMax * Math.pow(Math.sin(Math.PI * u / TO), 1.3);
  return jumpPose({
    crouch, air,
    tuck: u > TO ? 0.25 * Math.sin(Math.PI * fl) : 0,
    foot: track([[0, 10, sm], [0.06, 0, easeOut], [TO - 0.08, 0, sm], [TO, 26, easeIn], [TO + 0.3 * (1 - TO), 18, sm], [1, 10, sm]], u),
    arm: 22 + 26 * Math.sin(2 * Math.PI * (u - 0.22)),
    lean: 6 + 10 * crouch,
    tilt: 3 * crouch * 3 - 2 * Math.sin(Math.PI * fl),
  });
}

/* ------------------------------------------------------------------ skipping rope */
/** Rope hand pose: handles held low beside the hips, the wrists turning a small circle with the rope (angle in radians,
 *  0 = rope under the feet). Torso-local points (Stick armF / armB). */
export const ropeArms = (theta: number): { armF: Arm; armB: Arm } => {
  const hand = (dx: number): P => [40 + dx + 9 * Math.sin(theta), -262 - 9 * Math.cos(theta)];
  const hF = hand(4), hB = hand(-4);
  return { armF: [[14, -300], hF], armB: [[6, -302], hB] };
};
/** Rope as a whipping curve from a handle (world point H) to its far point at angle theta (0 = straight down, turning
 *  so the rope comes over the head and forward, then under the feet). The far point never goes below floorY: the rope
 *  slaps the floor. s = figure scale. Returns an SVG path. */
export const ropePath = (H: P, theta: number, s: number, floorY: number): string => {
  const d: P = [-Math.sin(theta), Math.cos(theta)];
  const ry = (d[1] > 0 ? 262 : 280) * s, rx = 210 * s;
  const F: P = [H[0] + rx * d[0], Math.min(floorY, H[1] + ry * d[1])];
  const L = Math.hypot(F[0] - H[0], F[1] - H[1]);
  const trail: P = [Math.cos(theta), Math.sin(theta)];                                   // the rope bows back against its swing
  const C: P = [(H[0] + F[0]) / 2 + trail[0] * 0.28 * L, (H[1] + F[1]) / 2 + trail[1] * 0.28 * L];
  return `M${H[0].toFixed(1)},${H[1].toFixed(1)} Q${C[0].toFixed(1)},${C[1].toFixed(1)} ${F[0].toFixed(1)},${F[1].toFixed(1)}`;
};
