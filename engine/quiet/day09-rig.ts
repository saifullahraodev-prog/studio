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
export const fallAt = (xc: number, dt: number, spin: number, vx: number) => ({
  x: xc + vx * dt, y: YG + 0.5 * GRAV * dt * dt, rot: spin * (1 - Math.exp(-dt * 1.6)) / 1.6 * 60 + 25 * sm(dt / 0.25), fade: c01(dt / 1.0),
});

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
export const heroX = (t: number) => walkX(HERO_X0, 0.15, Math.min(t, T.heroStop), S0);
export const HERO_STAND = heroX(T.heroStop);
/** the cliff: a few paces past where the hero stops (computed from the real walking speed) */
export const LEDGE_X = Math.round(HERO_STAND + 330);

/* ---------------------------------------------------------------- the crowd ---------------------------------------------------------------- */
export type Member = { id: number; x0: number; z: number; s: number; ph: number; lane: "line" | "yard"; spin: number; vx: number; wakeable: boolean };
/** the factory line: single file at z = 0 through the machine and out of the door (the hero is one of them) */
const LINE_GAP = 175;
/** the yard: the huge crowd on the block (z rows), spilling out of the other gates behind the building */
export const MEMBERS: Member[] = (() => {
  const out: Member[] = [];
  let id = 1;
  for (let i = -40; i < 8; i++) { const x0 = HERO_X0 + i * LINE_GAP; if (i === 0) continue; out.push({ id: id++, x0, z: 0, s: S0, ph: hash(id) , lane: "line", spin: 1 + hash(id + 9), vx: 170 + 160 * hash(id + 4), wakeable: hash(id + 2) < 0.3 }); }
  const rows = 18;
  for (let r = 0; r < rows; r++) {
    const z = 60 + (r / (rows - 1)) * (ZMAX - 60), gap = 62 + 14 * hash(r);
    for (let x0 = DOOR_X - SPEED * T.end * 1.05 + hash(r * 7) * gap; x0 < LEDGE_X + 40; x0 += gap * (0.8 + 0.5 * hash(id))) {
      out.push({ id: id++, x0, z, s: S0 * (0.92 + 0.12 * hash(id + 1)), ph: hash(id + 3), lane: "yard", spin: (hash(id + 5) - 0.5) * 6, vx: 150 + 220 * hash(id + 6), wakeable: hash(id + 8) < 0.27 });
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
  for (let k = 0; k < 3; k++) { const x = walkX(m.x0, m.ph, ta, m.s); ta = T.wave + Math.hypot(x - HERO_STAND, m.z * 0.8) / T.waveSpeed; }
  const x = walkX(m.x0, m.ph, ta, m.s);
  return x > DOOR_X + 600 && x < LEDGE_X - 60 ? ta : Infinity;
};

/** the full state of a crowd member at time t */
export function memberAt(m: Member, t: number): Rig {
  const base: Rig = { id: m.id, x: 0, y: YG, z: m.z, s: m.s, facing: 1, stridePhase: m.ph + t / CYCLE, still: 0, mode: "blindfolded", blindfoldProgress: 1, bandUp: 0, white: 0,
    rimGlow: 0, lagAngle: 0, rot: 0, fade: 0, eyes: 0, leanAdd: 0, tremble: 0, vis: true };
  const pk = m.lane === "line" ? P_LINE.indexOf(Math.round((m.x0 - HERO_X0) / LINE_GAP)) : -1;
  if (pk >= 0) { const tf = pTime(pk); if (t >= tf) return pAt(pk, m, t - tf, tf, base); }
  const ta = wakeTime(m);
  if (t >= ta) {                                                            // awakened: band off, stops, turns white, walks back against the flow
    const xa = walkX(m.x0, m.ph, ta, m.s), u = t - ta, turn = 1.1;
    const r: Rig = { ...base, mode: u < 0.6 ? "resisting" : "awakened", blindfoldProgress: 0, eyes: 1.2, white: sm((u - 0.15) / 0.5), rimGlow: sm((u - 0.3) / 0.6),
      leanAdd: u < 0.6 ? -6 * Math.sin((u / 0.6) * Math.PI) : 0, still: u < turn ? sm(u / 0.3) : 1 - sm((u - turn) / 0.3), x: xa, stridePhase: m.ph + ta / CYCLE };
    if (u >= turn) { const w = Math.min(u - turn, 2.4); return { ...r, facing: -1, x: walkX(xa, 0.5, w * 0.85, m.s, -1), stridePhase: 0.5 + (w * 0.85) / CYCLE }; }
    return r;
  }
  const x = walkX(m.x0, m.ph, t, m.s);
  if (x >= LEDGE_X) {                                                       // falling off the edge
    const tc = timeAt(m.x0, m.ph, 0, m.s, LEDGE_X), dt = t - tc, f = fallAt(LEDGE_X, dt, m.spin, m.vx);
    return { ...base, mode: "falling", x: f.x, y: f.y, rot: f.rot, fade: f.fade, stridePhase: m.ph + tc / CYCLE, vis: f.y < 1900 };
  }
  const band = m.lane === "line" ? sm((x - (MACHINE_X - 10)) / 30) : 1;
  // line members who walk on past the hero step one pace back in depth, so they pass behind him
  const z = m.lane === "line" && x > DOOR_X ? 40 * sm((x - DOOR_X) / 300) : m.z;
  return { ...base, x, z, mode: band > 0 ? "blindfolded" : "marching", blindfoldProgress: band, vis: m.lane === "line" ? true : x > DOOR_X - 80, lagAngle: 0 };
}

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
  return { ...st, still: 0, mode: "falling", x: f.x, y: f.y, rot: f.rot, fade: f.fade, stridePhase: tc / CYCLE, vis: f.y < 2600 };
}
