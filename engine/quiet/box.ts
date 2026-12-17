// Unsaid Stories · boxing motion (owner 2026-12-17: fighting kit, step 1 = shadow-boxing to the beat).
// Pure TypeScript (no imports) so Node can test it. Side view, facing +x, orthodox stance:
//   lead (left) side = the near side = Stick "F" (front arm/leg), rear (right) side = Stick "B".
// Rig = Stick: hip (0,-214) is the lean pivot, shoulder (0,-368), arms 80 + 80, legs 108 + 108, ankle y 0 = floor.
// Arms are in the torso frame (inside the lean); legs are in the figure frame (before off).
// Time: everything takes t in SECONDS plus a punch script; each punch's IMPACT (full extension) lands on its time.

type P = [number, number];
type Arm = [P, P];
const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpP = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (k: number) => { const c = clamp01(k); return c * c * (3 - 2 * c); };
const HIP: P = [0, -214], SH: P = [0, -368], UA = 80, FA = 80, THIGH = 108, SHIN = 108, TOE = 46;

/** 2-bone solve from a to c with bone lengths l1, l2; picks the joint on the side given by `down` (+1 = larger y). */
const joint = (a: P, c: P, l1: number, l2: number, prefer: "down" | "fwd"): P => {
  const dx = c[0] - a[0], dy = c[1] - a[1], L = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - 0.01);
  const ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
  const along = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  const m: P = [a[0] + ux * along, a[1] + uy * along];
  const j1: P = [m[0] - uy * h, m[1] + ux * h], j2: P = [m[0] + uy * h, m[1] - ux * h];
  if (prefer === "down") return j1[1] > j2[1] ? j1 : j2;
  return j1[0] > j2[0] ? j1 : j2;
};
const elbowDown = (h: P) => joint(SH, h, UA, FA, "down");
/** Hand point for a given reach fraction along a direction from the shoulder (keeps the arm length honest). */
const clampReach = (h: P, max = UA + FA - 2): P => {
  const dx = h[0] - SH[0], dy = h[1] - SH[1], L = Math.hypot(dx, dy);
  return L <= max ? h : [SH[0] + (dx / L) * max, SH[1] + (dy / L) * max];
};

/* ------------------------------------------------------------------ poses */
// Guard: lead fist in front of the face at eye height, rear fist tucked under the chin, elbows down on the ribs.
export const GUARD_L: P = [64, -420], GUARD_R: P = [48, -394];
// Gloved guard (owner 2026-12-17: "gloves not sitting right"): a real boxer's guard. Lead glove held out in front of
// the face (forearm angled up and forward, a forearm's length from the chin); rear glove parked against the jaw.
// The rear glove is the far one: drawn BEHIND the head/body, so only the part in front of the chin shows.
export const GUARD_GL: P = [114, -410], GUARD_GR: P = [58, -392];
// Stance: feet wider than the hips, lead foot ahead, knees bent, on the balls of the feet (heels a touch up).
const HEEL = 8;
export type PunchKind = "jab" | "cross" | "hook" | "upper" | "duck" | "pull";
/** A blow RECEIVED: head = snaps back, block = gloves slammed back into the guard, body = folds forward. */
export type Hit = { t: number; kind: "head" | "block" | "body"; power?: number };
export type Punch = { t: number; kind: PunchKind };
/** Straight punches land at shoulder-to-chin height; the hook's elbow comes up level with the fist (foreshortened,
 *  the upper arm points at the camera); the uppercut dips low first and drives up under an imagined chin. */
const TARGET: Record<Exclude<PunchKind, "duck" | "pull">, P> = {
  jab: clampReach([156, -420]), cross: clampReach([158, -414]), hook: [112, -418], upper: [108, -434],
};
const CTRL: Record<Exclude<PunchKind, "duck" | "pull">, (g: P) => P> = {
  jab: (g) => [lerp(g[0], 156, 0.5), g[1] + 6],
  cross: (g) => [lerp(g[0], 158, 0.45), g[1] + 4],
  hook: () => [30, -440],                          // the fist swings out wide (up and back) before it whips across
  upper: () => [58, -300],                         // drops to the belt first
};
// timing (seconds): the fist travels out fast, freezes on the impact, comes back a little slower (always back to guard)
const OUT = { jab: 0.085, cross: 0.11, hook: 0.13, upper: 0.15, duck: 0.13, pull: 0.1 };
const HOLD = 0.04, BACK = { jab: 0.14, cross: 0.17, hook: 0.17, upper: 0.19, duck: 0.24, pull: 0.22 };
/** Hips lead the fist (owner: "hip movement"): the body's drive runs HIP_LEAD seconds ahead of the arm. */
const HIP_LEAD = 0.04;
/** 0..1..0 envelope of one punch at time t (1 = impact). The way out eases in (accelerates into the target). */
const env = (t: number, p: Punch) => {
  const a = p.t - OUT[p.kind], b = p.t + HOLD, c = b + BACK[p.kind];
  if (t <= a || t >= c) return 0;
  if (t < p.t) { const k = (t - a) / (p.t - a); return k * k * (1.6 - 0.6 * k); }   // fast, still accelerating at the hit
  if (t < b) return 1;
  return 1 - smooth((t - b) / (c - b));
};
/** Body envelope: leads the arm, and settles with a small overshoot past neutral (weight rocks back after the punch). */
const envBody = (t: number, p: Punch) => {
  const tb = t + HIP_LEAD, e = env(tb, p);
  const c = p.t + HOLD + BACK[p.kind], after = tb - c;
  if (e > 0 || after < 0 || after > 0.22) return e;
  return -0.22 * Math.sin((Math.PI * after) / 0.22);                                // rock back, then settle
};
const bez = (a: P, c: P, b: P, k: number): P => [
  (1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0],
  (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1],
];

export type BoxPose = {
  legs: { F: [P, P]; B: [P, P]; off: number }; armF: Arm; armB: Arm; lean: number; tilt: number;
  footAngleF: number; footAngleB: number; dx: number;
  /** which arm is punching hardest right now and how far out it is (for motion smear / impact effects) */
  hot: { arm: "F" | "B"; e: number; kind: PunchKind } | null;
  /** 0..1: how rocked he is by a blow right now (eyes shut above ~0.4). */ stun: number;
};
/** gloves: gloved guard + fighter's stance. energy 0..1: how lively the idle rhythm is (bounce, weight rock, hands). */
export type BoxOpts = { beat?: number; bounce?: number; bounceAt?: number; gloves?: boolean; energy?: number; hits?: Hit[];
  /** Aim height shift for punches in figure units (+ = lower, - = higher), e.g. to hit a taller/shorter opponent's head.
   *  Set aim (any number, even 0) to aim in the UPRIGHT frame: the fist lands at that height however far he leans. */ aim?: number };
/** Boxing pose at time t (s). `script` = punches with their impact times. Between punches he is never still:
 *  a springy bounce on the balls of his feet (lowest ON the beat), the hips rocking his weight forward and back over
 *  two beats with the shoulders following a moment later, the gloves circling small and the head moving with them. */
export function boxPose(t: number, script: Punch[], opts: BoxOpts = {}): BoxPose {
  const { beat = 0.46875, bounce = 1, bounceAt = 0, gloves = false, energy = gloves ? 1 : 0.6 } = opts;
  const GL = gloves ? GUARD_GL : GUARD_L, GR = gloves ? GUARD_GR : GUARD_R;
  const ANK_L = gloves ? 74 : 60, ANK_R = gloves ? -82 : -66;
  const tb = t - bounceAt, ph = (((tb / beat) % 1) + 1) % 1, w2 = (2 * Math.PI * tb) / (2 * beat);
  // springy bounce: quick dip on the beat, longer float between (cos^3 shape)
  const c = Math.cos(Math.PI * ph), bob = bounce * Math.pow(c * c, 1.5);
  // weight rock over two beats: hips first, shoulders ~0.08 of a cycle later, head later still
  const rock = energy * Math.sin(w2), rockSh = energy * Math.sin(w2 - 0.5), rockHd = energy * Math.sin(w2 - 0.9);
  let off = (gloves ? 14 : 6) + (gloves ? 12 : 8) * bob, lean = (gloves ? 7 : 4) + 3 * rockSh, tilt = (gloves ? 9 : 6) + 2.5 * rockHd;
  let dx = 9 * rock, heelF = HEEL - 4 * bob + 3 * rock, heelB = HEEL + 4 - 4 * bob - 3 * rock;
  const circ = (k: number, a: number, b: number): P => [a * Math.sin(w2 + k), b * Math.sin(2 * w2 + k)];   // small figure-8
  const cL = circ(0, 5 * energy, 4 * energy), cR = circ(2.1, 4 * energy, 3 * energy);
  let hL: P = [GL[0] + cL[0], GL[1] + 4 * bob + cL[1]], hR: P = [GR[0] + cR[0], GR[1] + 4 * bob + cR[1]];
  let eL: P | null = null, eR: P | null = null;
  let hot: BoxPose["hot"] = null;
  for (const p of script) {
    const e = env(t, p), eb = envBody(t, p);
    if (e <= 0 && eb === 0) continue;
    const goingOut = t < p.t;
    if (p.kind === "duck") {                       // bob under a punch: knees bend, chest folds forward, hands stay up
      off += 50 * e; lean += 16 * e; tilt += 5 * e; dx -= 6 * e;
      continue;
    }
    if (p.kind === "pull") {                       // pull back out of range: weight onto the back foot, chin away
      lean -= 16 * e; dx -= 22 * e; tilt -= 8 * e; off += 4 * e; heelF += 10 * e;
      continue;
    }
    const lead = p.kind === "jab" || p.kind === "hook";
    // the body drives every punch, hips first (eb runs ahead of the arm and rocks back after)
    if (p.kind === "jab") { lean += 6 * eb; dx += 12 * eb; tilt -= 2 * eb; heelF += 4 * Math.max(0, eb); }
    if (p.kind === "cross") { lean += 15 * eb; dx += 30 * eb; heelB += 32 * Math.max(0, eb); off += 5 * eb; tilt -= 3 * eb; }
    if (p.kind === "hook") { lean += 8 * eb; dx += 10 * eb; heelF += 22 * Math.max(0, eb); tilt -= 3 * eb; }
    if (p.kind === "upper") {                      // dip then rise: sink on the way down, pop up through the impact
      const dip = goingOut ? Math.sin(Math.PI * Math.min(1, Math.max(0, eb) * 1.15)) : 0;
      off += 24 * dip - 10 * eb; lean += 6 * dip + 4 * eb; heelB += 22 * Math.max(0, eb); dx += 8 * eb;
    }
    if (e <= 0) continue;
    const g = lead ? GL : GR;
    // aiming: targets are given upright; un-rotate by the current lean so leaning in does not drag the fist down
    const tgt0 = TARGET[p.kind];
    const tgt: P = opts.aim === undefined ? tgt0 : (() => {
      if (p.kind === "hook") return [tgt0[0], tgt0[1] + opts.aim];
      if (p.kind === "upper") return [tgt0[0], tgt0[1] + opts.aim + 22];            // under the chin
      // straight punches: land at height (target + aim) in the upright frame, as far forward as the arm reaches from the
      // LEANED shoulder (leaning in carries the shoulder forward, so the fist goes further, not lower)
      const rot = (q: P, deg: number): P => { const a = rad(deg), ddx = q[0] - HIP[0], ddy = q[1] - HIP[1]; return [HIP[0] + ddx * Math.cos(a) - ddy * Math.sin(a), HIP[1] + ddx * Math.sin(a) + ddy * Math.cos(a)]; };
      const shW = rot(SH, lean), R = Math.hypot(tgt0[0] - SH[0], tgt0[1] - SH[1]) - 1, y = tgt0[1] + opts.aim, dy = y - shW[1];
      return clampReach(rot([shW[0] + Math.sqrt(Math.max(0, R * R - dy * dy)), y], -lean));
    })();
    // on the way out: a curved path through CTRL; on the way back: straight home along the same line
    const h = goingOut || p.kind === "jab" || p.kind === "cross" ? bez(g, CTRL[p.kind](g), tgt, e) : lerpP(g, tgt, e);
    if (lead) hL = h; else hR = h;
    if (p.kind === "hook") eL = lerpP(elbowDown(GL), [52, -404], smooth(e * 1.3));      // elbow rises to fist height
    if (p.kind === "upper") eR = lerpP(elbowDown(GR), [84, -360], smooth(e));          // elbow stays under the fist
    if (!hot || e > hot.e) hot = { arm: lead ? "F" : "B", e: goingOut ? e : e * 0.6, kind: p.kind };
  }
  // blows received (applied before the legs so the feet stay planted): a fast snap, then a damped return
  let stun = 0;
  const shove = (h: P, k: number, v: P): P => [h[0] + v[0] * k, h[1] + v[1] * k];
  for (const h of opts.hits ?? []) {
    const u = t - h.t, P0 = h.power ?? 1;
    if (u < 0 || u > 0.6) continue;
    const r = P0 * (u < 0.045 ? smooth(u / 0.045) : Math.exp(-(u - 0.045) * 6.5) * (1 + 0.25 * Math.sin((u - 0.045) * 18)));
    if (h.kind === "head") { lean -= 11 * r; tilt -= 24 * r; dx -= 18 * r; off += 4 * r; hL = shove(hL, r, [-18, 14]); hR = shove(hR, r, [-14, 18]); stun = Math.max(stun, r); }
    if (h.kind === "block") { lean -= 4 * r; dx -= 12 * r; tilt -= 4 * r; hL = shove(hL, r, [-22, 4]); hR = shove(hR, r, [-10, 2]); }
    if (h.kind === "body") { lean += 13 * r; off += 12 * r; dx -= 10 * r; tilt += 10 * r; hL = shove(hL, r, [-6, 30]); hR = shove(hR, r, [-4, 36]); stun = Math.max(stun, 0.6 * r); }
  }
  if (eL && stun > 0) eL = null;                 // a rocked fighter's elbows fall back to the natural solve
  // legs: ankles planted on the floor (figure frame: y = -off); a lifted heel raises the ankle and keeps the toe planted
  const foot = (ax: number, heel: number): P => {
    const r = rad(Math.max(0, heel)); return [ax - dx + TOE * (1 - Math.cos(r)), -off - TOE * Math.sin(r)];
  };
  const aF = foot(ANK_L, heelF), aB = foot(ANK_R, heelB);
  const kF = joint(HIP, aF, THIGH, SHIN, "fwd"), kB = joint(HIP, aB, THIGH, SHIN, "fwd");
  const armF: Arm = [eL ?? elbowDown(hL), hL], armB: Arm = [eR ?? elbowDown(hR), hR];
  return { legs: { F: [kF, aF], B: [kB, aB], off }, armF, armB, lean, tilt, footAngleF: Math.max(0, heelF), footAngleB: Math.max(0, heelB), dx, hot, stun };
}

/** Torso-frame point -> figure-world point (Stick at x, y, scale s, with the pose's dx/off/lean; no LifeCtx breathing). */
export const torsoToWorld = (p: P, pose: Pick<BoxPose, "dx" | "lean" | "legs">, x: number, y: number, s: number): P => {
  const a = rad(pose.lean), ddx = p[0] - HIP[0], ddy = p[1] - HIP[1];
  const rx = HIP[0] + ddx * Math.cos(a) - ddy * Math.sin(a), ry = HIP[1] + ddx * Math.sin(a) + ddy * Math.cos(a);
  return [x + s * (pose.dx + rx), y + s * (pose.legs.off + ry)];
};
export const BOX_SHOULDER = SH;
