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
export const DEATH_Y = YG + 1400;
const DRAG = 0.35, VY0 = -90, OMEGA_MAX = 75;          // 1/s linear air drag, small hop off the lip (px/s), spin cap (deg/s)
/** ballistic drop dt seconds after the hip crossed the ledge: vy += g dt with slight drag (closed form), capped damped spin, fade to deathY */
export const fallAt = (xc: number, dt: number, spin: number, vx: number) => {
  const e = (1 - Math.exp(-DRAG * dt)) / DRAG, vt = GRAV / DRAG, y = YG + vt * dt + (VY0 - vt) * e;
  const om = Math.max(-OMEGA_MAX, Math.min(OMEGA_MAX, spin * 40));
  return { x: xc + vx * e, y, rot: 28 * sm(dt / 0.3) + (om * (1 - Math.exp(-0.8 * dt))) / 0.8, fade: sm((y - YG - 300) / (DEATH_Y - YG - 300)), vis: y < DEATH_Y };
};

/* ---------------------------------------------------------------- the beat timeline ---------------------------------------------------------------- */
export const T = {
  end: 40,
  heroStop: 12.6, heroLift: 13.2, heroSees: 13.7,        // at the cliff: stops, lifts his band, sees
  heroTurn: 14.6,                                        // turns to face the crowd
  p1: 15.9, p2: 18.6, p3: 21.0,                          // he frees person 1, 2; person 3's moment
  p3Down: 22.4, p3Walk: 23.4,                            // person 3 pulls it back down, walks to the edge
  wave: 26.0, waveSpeed: 150,                            // the awakening ripple spreads from the hero
  crane: 30.0, craneEnd: 36.5,                           // high-angle payoff
};
export const HERO_X0 = 300;                              // hero's hip at t = 0, in the factory line
/** the hero's hip x over time (walks with the line, stops near the edge, then holds ground) */
/** the hero "getting sus": 0 in the factory, rises after the door, 1 by the time he stops */
export const suspicion = (t: number) => sm((t - 4.2) / 7.6);
/** hesitations: he slows (lag builds), then catches up (lag returns to 0), so his stopping point never moves. A*pi/D < 1 keeps him moving forward */
const HESIT = [{ t: 6.9, A: 0.2, D: 1.3 }, { t: 9.6, A: 0.26, D: 1.4 }];
const lagOf = (t: number) => HESIT.reduce((a, h) => a + h.A * Math.pow(Math.sin(Math.PI * c01((t - h.t) / h.D)), 2), 0);
/** how hard he is braking right now (0..1, from the lag's slope) */
export const heroBrake = (t: number) => c01(HESIT.reduce((a, h) => { const u = c01((t - h.t) / h.D); return a + (u > 0 && u < 1 ? (h.A * Math.PI / h.D) * Math.sin(2 * Math.PI * u) : 0); }, 0) / 0.5);
/** his walk clock: real time minus the hesitation lag (legs and travel both use it, so feet stay locked) */
export const heroTau = (t: number) => Math.min(t, T.heroStop) - lagOf(Math.min(t, T.heroStop));
/** head-scan glances: up, back over the shoulder, toward us. k = envelope 0..1 */
const GLANCES = [{ t: 4.9, d: 0.5, up: 12, turn: 0 }, { t: 7.5, d: 0.65, up: 3, turn: 1 }, { t: 8.9, d: 0.45, up: 6, turn: 0.45 }, { t: 10.6, d: 0.7, up: 4, turn: 1 }, { t: 11.7, d: 0.5, up: 14, turn: 0 }];
export const heroGlance = (t: number) => {
  let up = 0, turn = 0;
  for (const g of GLANCES) { const k = sm((t - g.t) / 0.16) * (1 - sm((t - g.t - g.d) / 0.22)); const a = 0.45 + 0.55 * suspicion(g.t); up += g.up * k * a; turn = Math.max(turn, g.turn * k); }
  return { up, turn };
};
export const heroX = (t: number) => walkX(HERO_X0, 0.15, heroTau(t), S0);
export const HERO_STAND = heroX(T.heroStop);
/** the cliff: a few paces past where the hero stops (computed from the real walking speed) */
export const LEDGE_X = Math.round(HERO_STAND + 330);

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
  for (let i = -40; i < 8; i++) { const x0 = HERO_X0 + i * LINE_GAP; if (i === 0) continue; out.push({ id: id++, x0, z: 0, s: S0, ph: hash(id), sp: 1, laneZ: 80 + 170 * hash(id + 13), lane: "line", spin: 1 + hash(id + 9), vx: 260 + 300 * hash(id + 4), wakeable: hash(id + 2) < 0.3 }); }
  const rows = 18;
  for (let r = 0; r < rows; r++) {
    const zr = 70 + (r / (rows - 1)) * (ZMAX - 70), gap = 74 + 16 * hash(r), dz = (ZMAX - 70) / (rows - 1);
    for (let x0 = DOOR_X - SPEED * T.end * 1.05 + hash(r * 7) * gap; x0 < LEDGE_X + 40; x0 += gap * (0.8 + 0.5 * hash(id))) {
      out.push({ id: id++, x0, z: zr + (hash(id + 17) - 0.5) * dz * 0.8, s: S0 * (0.92 + 0.12 * hash(id + 1)), ph: hash(id + 3), sp: 1 + 0.12 * (hash(id + 11) - 0.5), laneZ: 0, lane: "yard", spin: (hash(id + 5) - 0.5) * 6, vx: 240 + 380 * hash(id + 6), wakeable: hash(id + 8) < 0.27 });
    }
  }
  return out;
})();
/** persons 1-3 are line members (3rd, 6th, 9th behind the hero): each is freed the moment they reach him */
export const P_LINE = [-4, -8, -12];
export const P_STOP_DX = 110;                             // they stop this far in front of him (he faces them)
export const pMember = (k: number) => MEMBERS.find((m) => m.lane === "line" && Math.round((m.x0 - HERO_X0) / LINE_GAP) === P_LINE[k])!;
export const pTime = (k: number) => { const m = pMember(k); return timeAt(m.x0, m.ph, 0, m.s, HERO_STAND - P_STOP_DX); };

/** when (if ever) the ripple reaches member m: distance from the hero over the block, measured where m is then */
export const wakeTime = (m: Member) => {
  if (!m.wakeable || m.lane === "line") return Infinity;
  let ta = T.wave;
  for (let k = 0; k < 3; k++) { const x = mX(m, ta); ta = T.wave + Math.hypot(x - HERO_STAND, m.z * 0.8) / T.waveSpeed; }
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
    if (u >= turn) { const w = Math.min(u - turn, 2.4); return { ...r, facing: -1, x: walkX(xa, 0.5, w * 0.85, m.s, -1), stridePhase: 0.5 + (w * 0.85) / CYCLE }; }
    return r;
  }
  const x = mX(m, t);
  // line members fan out into staggered depth lanes after the door (persons 1-3 stay in the front lane, they walk up to him)
  const z = m.lane === "line" ? (pk >= 0 ? 0 : m.laneZ * sm((x - DOOR_X) / 320)) : m.z;
  if (x >= LEDGE_X) {                                                       // falling off the edge
    const tc = mTimeAt(m, LEDGE_X), f = fallAt(LEDGE_X, t - tc, m.spin, m.vx);
    return { ...base, z, mode: "falling", x: f.x, y: f.y, rot: f.rot, fade: Math.max(f.fade, 0.55 * (z / ZMAX)), stridePhase: mPhase(m, tc), vis: f.vis };
  }
  const band = m.lane === "line" ? sm((x - (MACHINE_X - 10)) / 30) : 1;
  // the yard spills out from behind the building: each member fades in out of the dark (no pop-in)
  const spawn = m.lane === "yard" ? 1 - sm((x - (DOOR_X - 260)) / 320) : 0;
  return { ...base, x, z, mode: band > 0 ? "blindfolded" : "marching", blindfoldProgress: band, fade: Math.max(spawn, clearance(x, z, t)), vis: m.lane === "line" ? true : x > DOOR_X - 420, lagAngle: 0 };
}
/** keep the hero readable: crowd right around him, in the near rows, melts back into the fog */
export const clearance = (x: number, z: number, t: number) => {
  const hx = heroX(t); if (hx < DOOR_X) return 0;
  return 0.6 * (1 - sm((Math.abs(x - hx) - 50) / 150)) * (1 - sm((z - 40) / 280));
};

/** persons 1-3 after the moment they reach the hero (u = seconds since) */
function pAt(k: number, m: Member, u: number, tf: number, base: Rig): Rig {
  const xs = HERO_STAND - P_STOP_DX, still = sm(u / 0.3), st = { ...base, x: xs, z: 0, stridePhase: m.ph + tf / CYCLE, still };
  if (k < 2) {                                                            // he pulls the band off; white sweeps down; later walks back with the wave
    const off = u > 0.55, white = sm((u - 0.75) / 0.5);
    const r: Rig = { ...st, mode: off ? "awakened" : "blindfolded", blindfoldProgress: off ? 0 : 1, eyes: off ? 1 + 0.4 * sm((u - 0.6) / 0.3) : 0, white, rimGlow: sm((u - 1.0) / 0.5),
      leanAdd: off ? -4 * Math.sin(c01((u - 0.55) / 0.5) * Math.PI) : 0 };
    const go = T.wave + 0.4 + k * 0.5 - tf;
    if (u > go) { const w = Math.min(u - go, 3.0); return { ...r, facing: -1, still: (1 - sm(w / 0.3)) + sm((w - 2.7) / 0.3), x: walkX(xs, 0.5, w * 0.85, m.s, -1), stridePhase: 0.5 + (w * 0.85) / CYCLE }; }
    return r;
  }
  // person 3: band pushed up, sees, shakes, pulls it back down, gray again, walks to the edge and falls
  const up = sm((u - 0.35) / 0.35) * (1 - sm((u - 1.9) / 0.35)), white = sm((u - 0.6) / 0.45) * (1 - sm((u - 2.3) / 0.5));
  const walk0 = 2.9;
  if (u < walk0) return { ...st, mode: up > 0.5 ? "resisting" : "blindfolded", bandUp: up, eyes: up > 0.6 ? 1.6 : 0, white, sweepUp: u > 2.0, rimGlow: white,
    leanAdd: -7 * sm((u - 0.7) / 0.4) * (1 - sm((u - 2.4) / 0.4)), tremble: u > 0.8 && u < 1.9 ? 0.9 : 0,
    armF: [[40, -330], [52, -446 - 30 * up]], armK: sm((u - 1.55) / 0.2) * (1 - sm((u - 2.1) / 0.3)) };
  const w = u - walk0, xw = walkX(xs, 0.0, w, m.s);
  if (xw < LEDGE_X) return { ...st, still: 1 - sm(w / 0.3), x: xw, stridePhase: w / CYCLE, mode: "blindfolded" };
  const tc = timeAt(xs, 0, 0, m.s, LEDGE_X), dt = w - tc, f = fallAt(LEDGE_X, dt, 1.4, 200);
  return { ...st, still: 0, mode: "falling", x: f.x, y: f.y, rot: f.rot, fade: f.fade, stridePhase: tc / CYCLE, vis: f.vis };
}
