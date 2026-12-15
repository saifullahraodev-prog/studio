// Unsaid Stories · exercise motion: pull-ups and push-ups (owner brief 2026-12-15).
// Pure TypeScript (no imports) so Node can test it; people.tsx re-exports everything.
// Rig = Stick: hip (0,-214) is the lean pivot, shoulder (0,-368), upper arm 80 + forearm 80 (same as day05 elb()),
// thigh 108 + shin 108, Shoe origin = ankle with the toe 46 ahead. lean + = top tips forward (to +x), tilt + = head nods down.
// Time: t = rep progress (1 = one rep). At 60 fps with f in 30-fps author units, use t = f / repFrames.

type P = [number, number];
type Arm = [P, P];
type Legs = { F: [P, P]; B: [P, P]; off: number };
const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const HIP: P = [0, -214], SH: P = [0, -368], UA = 80, FA = 80, THIGH = 108, SHIN = 108, TOE = 46;

/** 2-bone elbow (same solver as day05 elb): k = +1 bends the elbow to the left of shoulder->hand, -1 to the right. */
export const elbow = (h: P, k = 1): P => {
  const dx = h[0] - SH[0], dy = h[1] - SH[1], L = Math.hypot(dx, dy) || 1;
  const b = Math.sqrt(Math.max(0, UA * FA - (L / 2) ** 2)) * k;
  return [(SH[0] + h[0]) / 2 - (dy / L) * b, (SH[1] + h[1]) / 2 + (dx / L) * b];
};
/** Inner elbow angle -> shoulder-to-hand distance. 8 deg soft bend = 172 deg inner angle. */
const reachFor = (bendDeg: number) => 2 * UA * Math.sin(rad(180 - bendDeg) / 2);
/** Point in the upright figure frame (before off) -> torso-local frame (undo the lean about the hip). */
const unLean = (p: P, lean: number): P => {
  const a = rad(-lean), dx = p[0] - HIP[0], dy = p[1] - HIP[1];
  return [HIP[0] + dx * Math.cos(a) - dy * Math.sin(a), HIP[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};
const doLean = (p: P, lean: number): P => {
  const a = rad(lean), dx = p[0] - HIP[0], dy = p[1] - HIP[1];
  return [HIP[0] + dx * Math.cos(a) - dy * Math.sin(a), HIP[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};

/* ------------------------------------------------------------------ rep curve */
type HK = [number, number, number];                       // [t, value, slope]
const hseg = (a: HK, b: HK, t: number) => {
  const h = b[0] - a[0], s = (t - a[0]) / h, s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * a[1] + (s3 - 2 * s2 + s) * h * a[2] + (-2 * s3 + 3 * s2) * b[1] + (s3 - s2) * h * b[2];
};
export type Rep = { p: number; tremorY: number; tremorRot: number };
/** Effort/gravity rep curve. p = 0 at the start (dead hang / bottom), 1 at the top.
 *  0 -> 0.45 drive (strong start, slower through the sticking point ~0.25, finish), 0.45 -> 0.56 squeeze hold,
 *  0.56 -> 1 controlled lowering with a soft cushion at the bottom. fatigue 0..1 deepens the sticking point and adds a
 *  small isometric tremor there (tremorY up to 0.8 units, tremorRot up to 0.6 deg). Works for any t (wraps per rep). */
export function repCurve(t: number, fatigue = 0): Rep {
  const u = ((t % 1) + 1) % 1, fa = clamp01(fatigue);
  const stick = 0.5 - 0.08 * fa, stickSlope = 1.2 * (1 - 0.6 * fa);
  const K: HK[] = [
    [0, 0, 2.6], [0.25, stick, stickSlope], [0.45, 1, 0],      // drive, sticking point, finish
    [0.56, 1, 0],                                              // squeeze hold
    [0.8, 0.42, -2.6], [1, 0, 0],                              // gravity-controlled lowering, cushioned bottom
  ];
  let p = 0;
  for (let i = 0; i < K.length - 1; i++) if (u >= K[i][0] && u <= K[i + 1][0]) { p = hseg(K[i], K[i + 1], u); break; }
  if (u > 0.45 && u < 0.56) p = 1 + 0.006 * Math.sin(Math.PI * (u - 0.45) / 0.11);   // the squeeze: a hair higher, then settle
  const env = fa * Math.exp(-(((u - 0.25) / 0.07) ** 2));
  const n = Math.sin(u * 173) * 0.6 + Math.sin(u * 311 + 1.3) * 0.4;                 // fast shiver, not a smooth wave
  return { p, tremorY: 0.8 * env * n, tremorRot: 0.6 * env * Math.sin(u * 241 + 0.7) };
}

/* ------------------------------------------------------------------ pull-up */
export type PullUpOpts = { barLocalY?: number; fatigue?: number; crossedLegs?: boolean; rise?: number };
export type PullUp = {
  legs: Legs; armF: Arm; armB: Arm; lean: number; tilt: number; footAngleF: number; footAngleB: number;
  p: number; barLocalY: number; handX: [number, number];
};
const GRIP_F = -10, GRIP_B = -20;                    // hands on the bar, side view: just behind the eyes so the arms rise past the ear, not across the face
const LEAN_HANG = -2, LEAN_TOP = -11;
/** Bar height (figure-local, ground = 0) that gives a soft 8 deg elbow at dead hang. */
export const PULLUP_BAR_Y = (() => {
  const s = doLean(SH, LEAN_HANG), d = reachFor(8);
  return s[1] - Math.sqrt(d * d - (GRIP_F - s[0]) ** 2);
})();
/** Pull-up at rep time t. Place the Stick so its local barLocalY sits on the bar: y = barWorldY - barLocalY * s.
 *  Hands stay exactly on the bar at local (handX, barLocalY) for every t. Pass pin="FB" on Stick if LifeCtx.limbs is on. */
export function pullUpCycle(t: number, opts: PullUpOpts = {}): PullUp {
  const { barLocalY = PULLUP_BAR_Y, fatigue = 0, crossedLegs = true, rise = 145 } = opts;
  const r = repCurve(t, fatigue), p = r.p, pHead = repCurve(t - 0.05, fatigue).p, pLeg = repCurve(t - 0.07, fatigue).p;
  const off = -rise * p + r.tremorY;
  const lean = lerp(LEAN_HANG, LEAN_TOP, p) + r.tremorRot;
  const tilt = lerp(4, -14, pHead);
  // hands: the bar is fixed in the figure-local frame; the body moved by off, so in the pre-off frame the bar is at y - off
  const hand = (gx: number) => unLean([gx, barLocalY - off], lean);
  const hF = hand(GRIP_F), hB = hand(GRIP_B);
  // trailing legs: knees 20-35 deg, the thighs lag the body (swing forward as it rises, trail back as it lowers)
  const swing = Math.max(-14, Math.min(14, 90 * (p - pLeg)));
  const leg = (th: number, be: number): [P, P] => {
    const knee: P = [HIP[0] + Math.sin(rad(th)) * THIGH, HIP[1] + Math.cos(rad(th)) * THIGH];
    return [knee, [knee[0] + Math.sin(rad(th - be)) * SHIN, knee[1] + Math.cos(rad(th - be)) * SHIN]];
  };
  const th = 10 + swing, be = 20 + 15 * p;
  const F = leg(th, be), B = crossedLegs ? leg(th - 3, be + 14) : leg(th - 6, be - 4);
  return {
    legs: { F, B, off }, armF: [elbow(hF, 1), hF], armB: [elbow(hB, 0.9), hB],
    lean, tilt, footAngleF: 34 + 6 * p, footAngleB: crossedLegs ? 48 + 6 * p : 30 + 6 * p,
    p, barLocalY, handX: [GRIP_F, GRIP_B],
  };
}

/* ------------------------------------------------------------------ push-up */
export type PushUpOpts = { fatigue?: number; curve?: (t: number) => number };
export type PushUp = {
  legs: Legs; armF: Arm; armB: Arm; lean: number; tilt: number; footAngleF: number; footAngleB: number;
  p: number; x: number; handX: number;
};
const PALM = 11;                                     // hand circle radius: palm rests on the floor
/** Plank pose with the legs at body angle thL and the torso at thT (deg from vertical, ~68-84 = near flat).
 *  Returns everything in the pre-off figure frame plus the toe point (the pivot). */
const plank = (thL: number, thT: number) => {
  const u: P = [-Math.sin(rad(thL)), Math.cos(rad(thL))];                     // hip -> feet direction
  const kneeBend = 3;                                                          // legs nearly straight
  const knee: P = [HIP[0] + u[0] * THIGH, HIP[1] + u[1] * THIGH];
  const sa = rad(-thL + kneeBend);
  const ankle: P = [knee[0] - Math.sin(-sa) * SHIN, knee[1] + Math.cos(-sa) * SHIN];
  const fa = thL - 10;                                                         // shoe nearly square to the shin, toes tucked under
  const toe: P = [ankle[0] + TOE * Math.cos(rad(fa)), ankle[1] + TOE * Math.sin(rad(fa))];
  const sh = doLean(SH, thT);
  return { knee, ankle, fa, toe, sh };
};
/** Torso angle for a given elbow bend, with the hand under the top-plank shoulder (solved once, numerically). */
const solveTheta = (handWX: number, bendDeg: number, lo: number, hi: number) => {
  const want = reachFor(bendDeg);
  const dist = (th: number) => {
    const g = plank(th, th), off = -g.toe[1], dx = -g.toe[0];
    const shW: P = [g.sh[0] + dx, g.sh[1] + off];
    return Math.hypot(shW[0] - handWX, shW[1] - -PALM);
  };
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dist(m) > want) lo = m; else hi = m; }   // flatter = closer to the floor
  return (lo + hi) / 2;
};
// Top plank: soft 8 deg elbow, hands a little behind the shoulders (toward the feet) so at the bottom they sit beside the
// chest with the forearm near vertical (proper push-up form). Bottom (owner 2026-12-15: "go a little more down"):
// solved for the chest, not the elbow: the chest stops CHEST_GAP above the floor.
const HAND_BACK = 24, CHEST_GAP = 16, CHEST: P = [26, -336];        // CHEST = front of the torso (local), faces the floor in a plank
const chestH = (th: number) => { const g = plank(th, th), c = doLean(CHEST, th); return -(c[1] + -g.toe[1]); };
const PU = (() => {
  let top = 68, handX = 0;
  for (let k = 0; k < 8; k++) {
    const g = plank(top, top), dx = -g.toe[0];
    handX = g.sh[0] + dx - HAND_BACK;
    top = solveTheta(handX, 8, 55, 89);
  }
  let lo = top, hi = 89.5;                                         // flatter = chest lower
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (chestH(m) > CHEST_GAP) lo = m; else hi = m; }
  return { top, bottom: (lo + hi) / 2, handX };
})();
export const PUSHUP_TOP_DEG = PU.top, PUSHUP_BOTTOM_DEG = PU.bottom, PUSHUP_HAND_X = PU.handX;
/** Push-up at rep time t: t = 0 bottom (chest near the floor), 0.45 top plank (drive), squeeze, then lowered under control.
 *  The whole body pivots about the planted toes. Place the Stick at x = toeWorldX + x * s, y = floor: the toes and both
 *  palms then stay fixed on the floor for every t. The chest leads the hips by 0.03 of a rep on the press. */
export function pushUpCycle(t: number, opts: PushUpOpts = {}): PushUp {
  const { fatigue = 0, curve } = opts;
  const r0 = repCurve(t, fatigue), r = curve ? { ...r0, p: curve(t) } : r0, rHip = { p: curve ? curve(t - 0.03) : repCurve(t - 0.03, fatigue).p };
  const pT = Math.min(1, r.p), pL = Math.min(1, rHip.p);                              // the top squeeze never locks the elbows
  const thT = lerp(PU.bottom, PU.top, pT) + r.tremorRot, thL = lerp(PU.bottom, PU.top, pL);
  const g = plank(thL, thT);
  const off = -g.toe[1] + r.tremorY, x = -g.toe[0];                            // toe -> (0, 0)
  const hand = (wx: number) => unLean([wx - x, -PALM - off], thT);             // floor point -> torso-local
  const hF = hand(PU.handX + 6), hB = hand(PU.handX - 4);
  const leg: [P, P] = [g.knee, g.ankle], legB: [P, P] = [[g.knee[0] - 4, g.knee[1] - 3], [g.ankle[0] - 4, g.ankle[1] - 2]];
  return {
    legs: { F: leg, B: legB, off }, armF: [elbow(hF, 1), hF], armB: [elbow(hB, 1), hB],
    lean: thT, tilt: 58 - thT, footAngleF: g.fa, footAngleB: g.fa,
    p: r.p, x, handX: PU.handX,
  };
}

/* ------------------------------------------------------------------ pull-up, FRONT view (both hands seen) */
// Front-view rig (StickFront in front.tsx): shoulders (+-40, -368), hips (+-16, -214), same 80 + 80 arms, 108 + 108 legs.
// L = the figure's right side drawn on screen-left (x < 0), R = screen-right.
export const FRONT_SH = 40, FRONT_HIP = 16;
const elbowAt = (sh: P, h: P, k: number): P => {
  const dx = h[0] - sh[0], dy = h[1] - sh[1], L = Math.hypot(dx, dy) || 1;
  const b = Math.sqrt(Math.max(0, UA * FA - (L / 2) ** 2)) * k;
  return [(sh[0] + h[0]) / 2 - (dy / L) * b, (sh[1] + h[1]) / 2 + (dx / L) * b];
};
/** curve: custom height-over-time (p 0..1 for rep time t) instead of repCurve, e.g. to hit poses on music beats. */
export type PullUpFrontOpts = { grip?: number; barLocalY?: number; fatigue?: number; crossedLegs?: boolean; rise?: number; curve?: (t: number) => number };
export type PullUpFront = {
  off: number; armL: Arm; armR: Arm; legL: [P, P]; legR: [P, P]; shL: P; shR: P;
  look: number; squint: number; p: number; barLocalY: number; grip: number; crossed: boolean;
};
const SHRUG = 10;                                    // dead hang: shoulders ride up toward the ears; they set down as he pulls
/** Bar height (figure-local) that gives a soft 8 deg elbow at dead hang for a given grip half-width. */
export const pullUpFrontBarY = (grip = 118) => -368 - SHRUG - Math.sqrt(reachFor(8) ** 2 - (grip - FRONT_SH) ** 2);
/** Front-view pull-up at rep time t, hands wide on the bar at (+-grip, barLocalY). Place StickFront at
 *  x = barCenterX, y = barWorldY - barLocalY * s; pass the returned pose straight to <StickFront {...pose} />.
 *  Elbows bend out and down (a "W" at the top), chin clears the bar at the top, legs hang with a lagging knee lift. */
export function pullUpFront(t: number, opts: PullUpFrontOpts = {}): PullUpFront {
  const { grip = 118, fatigue = 0, crossedLegs = true, rise = 145 } = opts;
  const barLocalY = opts.barLocalY ?? pullUpFrontBarY(grip);
  const P = (q: number) => (opts.curve ? opts.curve(q) : repCurve(q, fatigue).p);
  const r = repCurve(t, fatigue), p = P(t), pHead = P(t - 0.05), pLeg = P(t - 0.07);
  const off = -rise * p + r.tremorY;
  const shY = -368 - SHRUG * (1 - clamp01(p * 3));                   // shoulders set down first (scapula), then the arms pull
  const shL: P = [-FRONT_SH + r.tremorRot, shY], shR: P = [FRONT_SH + r.tremorRot, shY];
  const hL: P = [-grip, barLocalY - off], hR: P = [grip, barLocalY - off];
  // legs: seen from the front a knee lift shows as a shorter leg (the knee comes toward us); the lag makes them trail
  const lift = clamp01(0.25 + 0.35 * p + 1.6 * (p - pLeg));
  const leg = (hx: number, ax: number, k: number): [P, P] => {
    const th = rad(14 + 30 * k * lift), sh = rad(-(10 + 34 * lift));   // thigh toward us, shin back
    const knee: P = [hx * 0.9, -214 + Math.cos(th) * THIGH];
    return [knee, [ax, knee[1] + Math.cos(sh) * SHIN]];
  };
  const legL = leg(-FRONT_HIP, crossedLegs ? 7 : -18, 1), legR = leg(FRONT_HIP, crossedLegs ? -7 : 18, 0.9);
  const uu = (((t % 1) + 1) % 1 - 0.28) / 0.1, env = Math.exp(-uu * uu);              // effort face around the sticking point
  return {
    off, armL: [elbowAt(shL, hL, -1), hL], armR: [elbowAt(shR, hR, 1), hR], legL, legR, shL, shR,
    look: pHead, squint: clamp01(0.25 + 0.75 * fatigue) * env, p, barLocalY, grip, crossed: crossedLegs,
  };
}
