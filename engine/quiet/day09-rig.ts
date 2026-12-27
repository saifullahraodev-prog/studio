// Day 9 ("BLINDFOLD") one-timeline rig (owner refactor brief 2026-12-21): every figure is a shared rig whose whole state is a
// closed-form function of time t (seconds), so any frame can be drawn on its own (Remotion renders frames out of order):
//   walking = foot-locked travel from walkGait (speed comes from the stride; planted feet never skate)
//   falling = starts the instant the hip crosses LEDGE_X: vy += g dt in closed form, damped spin, culled off-screen
//   modes   = marching (no band) | blindfolded | awakened | resisting | falling
// World units: px at zoom 1. Ground line at y = YG; z = depth into the block (0 = front edge, ZMAX = back).
import { walkGait } from "./gait";

export const YG = 0;                                  // ground line (world y)
export const MACHINE_X = 1150, DOOR_X = 1850, ZMAX = 900;
export const CYCLE = 0.9375;                          // s per 2-step cycle = a step on every beat at 128 BPM
export const S0 = 0.8;                                // base figure scale (~390 px tall)
export const GRAV = 2300;                             // px / s^2 at zoom 1
const G = (u: number) => walkGait(u, { stride: 0.8, lean: 5, armSwing: 0.8 });
export const STEP = G(1).x - G(0).x;                  // local units per cycle
export const SPEED = (STEP * S0) / CYCLE;             // px / s for a figure at S0
export type Mode = "marching" | "blindfolded" | "awakened" | "resisting" | "falling";
export type Rig = {
  id: number; x: number; y: number; z: number; s: number; facing: 1 | -1; stridePhase: number; still: number;
  mode: Mode; blindfoldProgress: number; bandUp: number; white: number; sweepUp?: boolean; rimGlow: number; lagAngle: number;
  rot: number; fade: number; eyes: number; leanAdd: number; tremble: number; armF?: [[number, number], [number, number]]; armK?: number; vis: boolean;
  /** falling: limb flail phase (radians) */ flail?: number; /** the clamp just snapped the band on: 0..1 recoil */ snap?: number;
};
const c01 = (v: number) => Math.max(0, Math.min(1, v));
export const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** hip x after walking for `sec` seconds from phase ph, starting at x0 (scale s): exact foot-locked travel */
export const walkX = (x0: number, ph: number, sec: number, s: number, dir: 1 | -1 = 1) => x0 + dir * (G(ph + sec / CYCLE).x - G(ph).x) * s;
/** time (s, >= t0) at which a walker starting at x0 at t0 reaches X (bisection; travel is monotonic) */
export const timeAt = (x0: number, ph: number, t0: number, s: number, X: number, dir: 1 | -1 = 1) => {
  if ((X - x0) * dir <= 0) return t0;
  let a = 0, b = (Math.abs(X - x0) / (SPEED * s / S0)) * 1.3 + 1;
  for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if ((walkX(x0, ph, m, s, dir) - X) * dir < 0) a = m; else b = m; }
  return t0 + (a + b) / 2;
};
/** falling from the ledge: dt seconds after the hip crossed it */
/** below this (world y) a faller has fully melted into the dark and is culled */
export const DEATH_Y = YG + 1000;
/** a third of the fallers stay drawn all the way down; the rest drop out of sight behind the lip after a beat */
const FEATURED = (m: Member) => hash(m.id + 31) < 0.34;
/** awakened runners move at this multiple of walking pace (cadence and travel both, so feet stay locked) */
export const RUN = 1.55;
const DRAG = 0.35, VY0 = -90, OMEGA_MAX = 55;          // 1/s linear air drag, small hop off the lip (px/s), spin cap (deg/s)
/** ballistic drop dt seconds after the hip crossed the ledge: vy += g dt with slight drag (closed form), capped damped spin, fade to deathY */
export const fallAt = (xc: number, dt: number, spin: number, vx: number) => {
  const e = (1 - Math.exp(-DRAG * dt)) / DRAG, vt = GRAV / DRAG, y = YG + vt * dt + (VY0 - vt) * e;
  const om = Math.max(-OMEGA_MAX, Math.min(OMEGA_MAX, spin * 40));
  return { x: xc + vx * e, y, rot: 28 * sm(dt / 0.3) + (om * (1 - Math.exp(-1.8 * dt))) / 1.8, fade: sm((y - YG - 200) / (DEATH_Y - YG - 200)), vis: y < DEATH_Y };
};

/* ---------------------------------------------------------------- the beat timeline ---------------------------------------------------------------- */
// 42 s arc (owner brief 2): 0-5 tunnel + clamp + resistance + portal | 5-10 into the crowd | 10-21 cliff, falls, the rip
//                          21-36 push back, free a 2nd white figure, person 3 re-blinds and falls, small wave | 36-42 overhead
export const T = {
  end: 42, door: 4.7,                                    // the hero steps through the portal
  heroStop: 16.2, heroLift: 16.8, heroSees: 17.3,        // at the cliff: stops, lifts the band to peek, sees
  heroRip: 18.2,                                         // two hands, tears it off
  heroTurn: 19.3, pushA: 19.9, pushB: 21.5,              // turns, pushes back a few steps against the flow
  pTarget: [22.4, 24.7, 26.9],                           // when persons 1, 2, 3 walk into him
  wave: 33.0, waveSpeed: 190,                            // the small wave of awakened runners
  crane: 36.0, craneEnd: 40.8,                           // overhead reveal
};
export const HERO_X0 = Math.round(DOOR_X - SPEED * T.door); // hero's hip at t = 0, so he reaches the door at T.door
/** the hero's hip x over time (walks with the line, stops near the edge, then holds ground) */
/** the hero "getting sus": 0 in the factory, rises after the door, 1 by the time he stops */
export const suspicion = (t: number) => sm((t - 6.0) / 9.6);
/** hesitations: he slows (lag builds), then catches up (lag returns to 0), so his stopping point never moves. A*pi/D < 1 keeps him moving forward */
const HESIT = [{ t: 1.15, A: 0.3, D: 1.05 }, { t: 9.8, A: 0.2, D: 1.3 }, { t: 12.9, A: 0.26, D: 1.4 }];   // 1st = he resists the clamp
const lagOf = (t: number) => HESIT.reduce((a, h) => a + h.A * Math.pow(Math.sin(Math.PI * c01((t - h.t) / h.D)), 2), 0);
/** how hard he is braking right now (0..1, from the lag's slope) */
export const heroBrake = (t: number) => c01(HESIT.reduce((a, h) => { const u = c01((t - h.t) / h.D); return a + (u > 0 && u < 1 ? (h.A * Math.PI / h.D) * Math.sin(2 * Math.PI * u) : 0); }, 0) / 0.5);
/** his walk clock: real time minus the hesitation lag (legs and travel both use it, so feet stay locked) */
export const heroTau = (t: number) => Math.min(t, T.heroStop) - lagOf(Math.min(t, T.heroStop));
/** head-scan glances: up, back over the shoulder, toward us. k = envelope 0..1 */
const GLANCES = [{ t: 6.6, d: 0.5, up: 12, turn: 0 }, { t: 9.1, d: 0.65, up: 3, turn: 1 }, { t: 11.3, d: 0.45, up: 6, turn: 0.45 }, { t: 13.9, d: 0.7, up: 4, turn: 1 }, { t: 15.3, d: 0.5, up: 14, turn: 0 }];
export const heroGlance = (t: number) => {
  let up = 0, turn = 0;
  for (const g of GLANCES) { const k = sm((t - g.t) / 0.16) * (1 - sm((t - g.t - g.d) / 0.22)); const a = 0.45 + 0.55 * suspicion(g.t); up += g.up * k * a; turn = Math.max(turn, g.turn * k); }
  return { up, turn };
};
export const heroX = (t: number) => walkX(HERO_X0, 0.15, heroTau(t), S0);
export const HERO_STAND = heroX(T.heroStop);
/** the cliff: a few paces past where the hero stops (computed from the real walking speed) */
export const LEDGE_X = Math.round(HERO_STAND + 330);
/** after he turns he leans in and walks a few steps back against the oncoming walkers, then holds there */
export const PUSH_PACE = 0.55;
export const heroPushX = (t: number) => walkX(HERO_STAND, 0.5, c01((t - T.pushA) / (T.pushB - T.pushA)) * (T.pushB - T.pushA) * PUSH_PACE, S0, -1);
export const HERO_HOLD = heroPushX(T.pushB);
/** the machine clamps each head as it passes: when member at x0/ph reaches it */
export const SNAP_DX = 0;

/* ---------------------------------------------------------------- the crowd ---------------------------------------------------------------- */
/** ph = per-figure phaseOffset; sp = per-figure speed (yard: 1 +-6%), laneZ = depth the line member steps to after the door */
export type Member = { id: number; x0: number; z: number; s: number; ph: number; sp: number; laneZ: number; lane: "line" | "yard"; spin: number; vx: number; wakeable: boolean };
/** a member's walk: time is scaled by its own speed, so cadence and travel stay locked together */
export const mX = (m: Member, t: number) => walkX(m.x0, m.ph, t * m.sp, m.s);
export const mPhase = (m: Member, t: number) => m.ph + (t * m.sp) / CYCLE;
export const mTimeAt = (m: Member, X: number) => timeAt(m.x0, m.ph, 0, m.s, X) / m.sp;
/** the factory line: single file at z = 0 through the machine and out of the door (the hero is one of them) */
const LINE_GAP = 175;
/** the yard: the huge crowd on the block (z rows), spilling out of the other gates behind the building */
export const MEMBERS: Member[] = (() => {
  const out: Member[] = [];
  let id = 1;
  for (let i = -48; i < 10; i++) { const x0 = HERO_X0 + i * LINE_GAP; if (i === 0) continue; out.push({ id: id++, x0, z: 0, s: S0, ph: hash(id), sp: 1, laneZ: 80 + 170 * hash(id + 13), lane: "line", spin: 1 + hash(id + 9), vx: 260 + 300 * hash(id + 4), wakeable: hash(id + 2) < 0.3 }); }
  const rows = 18;
  for (let r = 0; r < rows; r++) {
    const zr = 70 + (r / (rows - 1)) * (ZMAX - 70), gap = 74 + 16 * hash(r), dz = (ZMAX - 70) / (rows - 1);
    for (let x0 = DOOR_X - SPEED * T.end * 1.05 + hash(r * 7) * gap; x0 < LEDGE_X + 40; x0 += gap * (0.8 + 0.5 * hash(id))) {
      out.push({ id: id++, x0, z: zr + (hash(id + 17) - 0.5) * dz * 0.8, s: S0 * (0.92 + 0.12 * hash(id + 1)), ph: hash(id + 3), sp: 1 + 0.12 * (hash(id + 11) - 0.5), laneZ: 0, lane: "yard", spin: (hash(id + 5) - 0.5) * 6, vx: 240 + 380 * hash(id + 6), wakeable: hash(id + 8) < 0.27 });
    }
  }
  return out;
})();
/** persons 1-3 are line members behind the hero: the ones whose arrival at him is nearest each target time */
export const P_STOP_DX = 110;                             // they stop this far in front of him (he faces them)
const lineIdx = (m: Member) => Math.round((m.x0 - HERO_X0) / LINE_GAP);
const arrive = (m: Member) => timeAt(m.x0, m.ph, 0, m.s, HERO_HOLD - P_STOP_DX);
export const P_LINE = T.pTarget.map((tt) => { let best = -1, bd = 1e9; for (const m of MEMBERS) if (m.lane === "line" && lineIdx(m) < 0) { const d = Math.abs(arrive(m) - tt); if (d < bd) { bd = d; best = lineIdx(m); } } return best; });
export const pMember = (k: number) => MEMBERS.find((m) => m.lane === "line" && lineIdx(m) === P_LINE[k])!;
export const pTime = (k: number) => arrive(pMember(k));

/** when (if ever) the ripple reaches member m: distance from the hero over the block, measured where m is then */
export const wakeTime = (m: Member) => {
  if (m.lane === "line") return Infinity;
  const k = WAVE_IDS.indexOf(m.id);
  if (k < 0) return Infinity;
  return T.wave + 0.2 + k * 0.8;                                         // staggered breakouts
};
/** the wave is small: 2 breakouts in the yard (plus persons 1, 2 and the hero), spaced apart in x and depth */
const WAVE_SPOTS = [[HERO_HOLD - 330, 140], [HERO_HOLD - 720, 420]];
export const WAVE_IDS: number[] = WAVE_SPOTS.map(([X, Z]) => { let best = -1, bd = 1e9;
  for (const m of MEMBERS) if (m.lane === "yard") { const d = Math.hypot(mX(m, T.wave) - X, (m.z - Z) * 1.5); if (d < bd) { bd = d; best = m.id; } } return best; });
export const _oldWake = (m: Member) => {
  if (!m.wakeable || m.lane === "line") return Infinity;
  let ta = T.wave;
  for (let k = 0; k < 3; k++) { const x = mX(m, ta); ta = T.wave + Math.hypot(x - HERO_HOLD, m.z * 0.8) / T.waveSpeed; }
  const x = mX(m, ta);
  return x > DOOR_X + 600 && x < LEDGE_X - 60 ? ta : Infinity;
};

/** the full state of a crowd member at time t */
export function memberAt(m: Member, t: number): Rig {
  const base: Rig = { id: m.id, x: 0, y: YG, z: m.z, s: m.s, facing: 1, stridePhase: mPhase(m, t), still: 0, mode: "blindfolded", blindfoldProgress: 1, bandUp: 0, white: 0,
    rimGlow: 0, lagAngle: 0, rot: 0, fade: 0, eyes: 0, leanAdd: 0, tremble: 0, vis: true };
  const pk = m.lane === "line" ? P_LINE.indexOf(Math.round((m.x0 - HERO_X0) / LINE_GAP)) : -1;
  if (pk >= 0) { const tf = pTime(pk); if (t >= tf) return pAt(pk, m, t - tf, tf, base); }
  const ta = wakeTime(m);
  if (t >= ta) {                                                            // awakened: band off, stops, turns white, walks back against the flow
    const xa = mX(m, ta), u = t - ta, turn = 1.1;
    const r: Rig = { ...base, mode: u < 0.6 ? "resisting" : "awakened", blindfoldProgress: 0, eyes: 1.2, white: sm((u - 0.15) / 0.5), rimGlow: sm((u - 0.3) / 0.6),
      leanAdd: u < 0.6 ? -6 * Math.sin((u / 0.6) * Math.PI) : 0, still: u < turn ? sm(u / 0.3) : 1 - sm((u - turn) / 0.3), x: xa, stridePhase: mPhase(m, ta) };
    if (u >= turn) { const wmax = Math.max(0, (xa - DOOR_X - 350 - 1100 * hash(m.id + 29)) / (RUN * SPEED)), w = Math.min(u - turn, wmax);
      return { ...r, facing: -1, still: sm((u - turn - wmax) / 0.4), leanAdd: 9 * (1 - sm((u - turn - wmax) / 0.4)), x: walkX(xa, 0.5, w * RUN, m.s, -1), stridePhase: 0.5 + (w * RUN) / CYCLE }; }
    return r;
  }
  const x = mX(m, t);
  // line members fan out into staggered depth lanes after the door (persons 1-3 stay in the front lane, they walk up to him)
  const z = m.lane === "line" ? (pk >= 0 ? 0 : m.laneZ * sm((x - DOOR_X) / 320)) : m.z;
  if (x >= LEDGE_X) {                                                       // the lip: a short teeter (staggered per walker), then the drop
    const tc = mTimeAt(m, LEDGE_X), dl = 0.04 + 0.16 * hash(m.id + 21), u = t - tc;
    if (u < dl) return { ...base, z, x: LEDGE_X, still: sm(u / dl), rot: 16 * sm(u / dl), stridePhase: mPhase(m, tc), mode: "falling", fade: clearance(LEDGE_X, z, t) };
    // spacing: each lane drops on its own arc (depth row -> wider throw), and only ~1 in 3 stays visible past the lip
    const dt = u - dl, lane = Math.round(z / 60), f = fallAt(LEDGE_X, dt, m.spin, m.vx + 55 * (lane % 5));
    if (!FEATURED(m) && dt > 0.25) return { ...base, vis: false, mode: "falling", x: f.x, y: f.y };
    return { ...base, z, mode: "falling", x: f.x, y: f.y, rot: f.rot + 7 * Math.sin(dt * 95) * (1 - sm(dt / 0.14)), fade: Math.max(f.fade, 0.55 * (z / ZMAX)), stridePhase: mPhase(m, tc),
      flail: dt * (7 + 5 * hash(m.id + 23)) + hash(m.id + 25) * 6.28, vis: f.vis };
  }
  const band = m.lane === "line" ? (x >= MACHINE_X + SNAP_DX ? 1 : 0) : 1;
  const snap = m.lane === "line" ? snapK(t - mTimeAt(m, MACHINE_X + SNAP_DX)) : 0;
  // the yard spills out from behind the building: each member fades in out of the dark (no pop-in)
  const spawn = m.lane === "yard" ? 1 - sm((x - (DOOR_X - 260)) / 320) : 0;
  return { ...base, x, z, snap, leanAdd: -6 * snap, mode: band > 0 ? "blindfolded" : "marching", blindfoldProgress: band, fade: Math.max(spawn, clearance(x, z, t)), vis: m.lane === "line" ? true : x > DOOR_X - 420, lagAngle: 0 };
}
/** clamp impact recoil: 3 author frames (0.1 s) up, then settles */
export const snapK = (u: number) => (u < 0 || u > 0.22 ? 0 : Math.sin(Math.PI * c01(u / 0.1)) * (u < 0.1 ? 1 : 0) + (u >= 0.1 ? -0.25 * Math.sin(Math.PI * (u - 0.1) / 0.12) : 0));
/** keep the hero readable: crowd right around him, in the near rows, melts back into the fog */
export const clearance = (x: number, z: number, t: number) => {
  const hx = heroX(t); if (hx < DOOR_X) return 0;
  return 0.6 * (1 - sm((Math.abs(x - hx) - 50) / 150)) * (1 - sm((z - 40) / 280));
};

/** persons 1-3 after the moment they reach the hero (u = seconds since) */
function pAt(k: number, m: Member, u: number, tf: number, base: Rig): Rig {
  const xs = HERO_HOLD - P_STOP_DX, still = sm(u / 0.3), st = { ...base, x: xs, z: 0, stridePhase: m.ph + tf / CYCLE, still };
  if (k < 2) {                                                            // he pulls the band off; white sweeps down; later walks back with the wave
    const off = u > 0.55, white = sm((u - 0.75) / 0.5);
    const r: Rig = { ...st, mode: off ? "awakened" : "blindfolded", blindfoldProgress: off ? 0 : 1, eyes: off ? 1 + 0.4 * sm((u - 0.6) / 0.3) : 0, white, rimGlow: sm((u - 1.0) / 0.5),
      leanAdd: off ? -4 * Math.sin(c01((u - 0.55) / 0.5) * Math.PI) : 0 };
    const go = T.wave + 0.4 + k * 0.5 - tf;
    if (u > go) { const wmax = (xs - DOOR_X - 500) / (RUN * SPEED), w = Math.min(u - go, wmax);
      return { ...r, facing: -1, still: (1 - sm(w / 0.3)) + sm((u - go - wmax) / 0.4), leanAdd: 9 * (1 - sm((u - go - wmax) / 0.4)), x: walkX(xs, 0.5, w * RUN, m.s, -1), stridePhase: 0.5 + (w * RUN) / CYCLE }; }
    return r;
  }
  // person 3: band pushed up, sees, shakes, pulls it back down, gray again, walks to the edge and falls
  const up = sm((u - 0.35) / 0.35) * (1 - sm((u - 1.9) / 0.35)), white = sm((u - 0.6) / 0.45) * (1 - sm((u - 2.3) / 0.5));
  const walk0 = 2.9;
  if (u < walk0) return { ...st, mode: up > 0.5 ? "resisting" : "blindfolded", bandUp: up, eyes: up > 0.6 ? 1.6 : 0, white, sweepUp: u > 2.0, rimGlow: white,
    leanAdd: -7 * sm((u - 0.7) / 0.4) * (1 - sm((u - 2.4) / 0.4)), tremble: u > 0.8 && u < 1.9 ? 0.9 : 0,
    armF: [[40, -330], [52, -446 - 30 * up]], armK: sm((u - 1.55) / 0.2) * (1 - sm((u - 2.1) / 0.3)) };
  const w = u - walk0, xw = walkX(xs, 0.0, w, m.s);
  const zp = 90 * sm((xw - xs) / 160);                                    // steps round him, one pace back in depth
  if (xw < LEDGE_X) return { ...st, z: zp, still: 1 - sm(w / 0.3), x: xw, stridePhase: w / CYCLE, mode: "blindfolded" };
  const tc = timeAt(xs, 0, 0, m.s, LEDGE_X), dt = w - tc, f = fallAt(LEDGE_X, dt, 1.4, 200);
  return { ...st, z: 90, still: 0, mode: "falling", x: f.x, y: f.y, rot: f.rot, fade: f.fade, stridePhase: tc / CYCLE, flail: dt * 9, vis: f.vis };
}
