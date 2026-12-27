// Day 9 ("BLINDFOLD") the film: ONE continuous world, ONE timeline, ONE perspective camera. 42 s, 60 fps, f = frame / 2 (authorF).
// No cards, no labels. Every figure is a closed-form function of t from day09-rig.ts, so any frame renders on its own.
//   0-5    angled tunnel: a gantry clamp tracks each head, drops its jaws and snaps the red band on (3-frame recoil); the hero resists; portal exit
//   5-10   the camera pitches down into the dense multi-row crowd, city fog behind
//   10-21  side-on cliff: the march, staggered drops; close-up as the hero peeks, then tears the band off with both hands
//   21-36  he turns and pushes back into the flow, frees a second white figure (crimson impact), person 3 re-blinds and falls, a small wave of runners
//   36-42  overhead reveal: the dark mass, scattered white survivors, casualties at the rim
// DEBUG_OVERLAY shows ledgeX, deathY, suspicion, mode dots and the wave front (never on in the real render).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BOLD, H, W } from "./kit";
import { HeroRimLight, MotivatedLight } from "./lighting";
import { authorF } from "./motion";
import { LooseBand, Walker, WalkerProps, ik9, toTorso9 } from "./day09-cast";
import { Arch, FarCity, Fog, RED9, RedDot, SKY9, SPOT } from "./day09-sets";
import { CYCLE, DEATH_Y, DOOR_X, HERO_HOLD, HERO_STAND, LEDGE_X, MACHINE_X, MEMBERS, Mode, PUSH_PACE, RUN, Rig, S0, SPEED, T, YG, ZMAX,
  heroBrake, heroGlance, heroPushX, heroTau, heroX, lerp, memberAt, pTime, sm, snapK, suspicion, timeAt, walkX } from "./day09-rig";
/** dev overlay: ledgeX, deathY, hero suspicion, mode dots, ripple front. Never on in the real render */
export const DEBUG_OVERLAY = false;

type P = [number, number];
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (k: number) => { const u = c01(k); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
export const FILM_FPS = 60, FILM_FRAMES = Math.round(T.end * FILM_FPS);
const CRIMSON = "#b3121f";

/* ================================================================ timing ================================================================ */
const heroTimeAt = (X: number) => { let a = 0, b = T.heroStop; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (heroX(m) < X) a = m; else b = m; } return (a + b) / 2; };
const T_MACH = heroTimeAt(MACHINE_X);
const PT = [0, 1, 2].map(pTime);
const PX = HERO_HOLD - 110;                                              // where persons 1-3 stop, facing him
const P3_FALL = PT[2] + 2.9 + timeAt(PX, 0, 0, S0, LEDGE_X);
const RIP_P = [PT[0] + 0.55, PT[1] + 0.55];                             // when he tears persons 1 and 2's bands off
const PAUSE = 0.15, GRIP = T.heroRip - 0.45, PAUSE_AT = T.heroRip - PAUSE - 0.03;
/** the held breath: everything on his arms freezes for 150 ms with his fingers on the band */
const pauseClock = (t: number) => (t < PAUSE_AT ? t : t < PAUSE_AT + PAUSE ? PAUSE_AT : t - PAUSE);
const HERO_RUN_MAX = (HERO_HOLD - DOOR_X - 800) / (RUN * SPEED);

/* ================================================================ hero ================================================================ */
type HeroState = { p: WalkerProps; turn: number; hand?: P; holding: boolean };
function heroAt(t: number): HeroState {
  const x = heroX(t), ph = 0.15 + heroTau(t) / CYCLE, sus = suspicion(t), gl = heroGlance(t), brake = heroBrake(t);
  const settle = 1 - sm((t - T.heroLift) / 0.4);
  const peek = 0.6 * sm((t - T.heroLift) / 0.4);
  const banded = x >= MACHINE_X && t < T.heroRip + 0.02;
  const p: WalkerProps = { x, y: YG, s: S0, t: ph, still: sm((t - (T.heroStop - 0.25)) / 0.35), hero: true, band: banded, bandUp: peek,
    eyes: t > T.heroRip ? 1.5 : peek > 0.4 ? 1 + 0.4 * sm((t - T.heroSees) / 0.3) : 0,
    headAdd: gl.up * settle, headTurn: gl.turn * settle, leanAdd: (-2.2 * sus - 5 * brake + 0.15 * gl.up) * settle };
  // the clamp: he pushes up at the jaws as they come down, then the band snaps on (recoil)
  const dxm = x - MACHINE_X, fight = sm((dxm + 140) / 45) * (1 - sm((dxm + 4) / 14));
  if (fight > 0) { p.armF = ik9([66, -476], 1); p.armB = ik9([-14, -484], 1); p.armK = fight; p.armBK = fight; p.leanAdd = (p.leanAdd ?? 0) - 8 * fight; p.tremble = 0.5 * fight; }
  p.leanAdd = (p.leanAdd ?? 0) - 7 * snapK(t - T_MACH);
  // at the cliff: one hand lifts the band to peek; both hands grip it; a held breath; he tears it off
  const tp = pauseClock(t);
  const peekK = sm((tp - (T.heroLift - 0.2)) / 0.3), grip = sm((tp - GRIP) / 0.2), rip = sm((t - T.heroRip) / 0.1), rel = 1 - sm((t - T.heroRip - 0.35) / 0.45);
  if (peekK > 0 && rel > 0) {
    const fPeek: P = [56, -456 - 30 * peek], fGrip: P = [46, -440], fRip: P = [150, -300], bGrip: P = [-34, -438], bRip: P = [-124, -330];
    const fT: P = rip > 0 ? [lerp(fGrip[0], fRip[0], rip), lerp(fGrip[1], fRip[1], rip)] : [lerp(fPeek[0], fGrip[0], grip), lerp(fPeek[1], fGrip[1], grip)];
    const bT: P = [lerp(bGrip[0], bRip[0], rip), lerp(bGrip[1], bRip[1], rip)];
    p.armF = ik9(fT, 1); p.armK = peekK * rel; p.armB = ik9(bT, 1); p.armBK = grip * rel;
    p.leanAdd = (p.leanAdd ?? 0) - 7 * Math.sin(Math.PI * c01((t - T.heroRip) / 0.4));
  }
  // turns to face the walkers coming at him
  const turn = sm((t - T.heroTurn) / 0.3);
  if (turn > 0.5) p.flip = true;
  // pushes back against the flow: leans into it, short steps, jostled
  if (t > T.pushA) {
    const w = Math.min(t, T.pushB) - T.pushA;
    p.x = heroPushX(t); p.t = 0.5 + (w * PUSH_PACE) / CYCLE; p.still = (1 - sm(w / 0.3)) + sm((t - T.pushB + 0.25) / 0.3);
    const pushing = sm((t - T.pushA) / 0.3) * (1 - sm((t - T.pushB) / 0.4));
    p.leanAdd = 10 * pushing; p.tremble = 0.25 * pushing;
  }
  // freeing persons 1-3: both hands to their head; 1 and 2 get the band torn off, 3 gets it pushed up
  for (let k = 0; k < 3; k++) {
    const tf = PT[k], a = tf - 0.25, u = t - a;
    if (u < 0 || u > 1.5) continue;
    const reach = sm(u / 0.3) * (1 - sm((u - 1.0) / 0.4));
    const head: P = [PX + 6 * S0, YG - 432 * S0];
    const pull = k < 2 ? sm((u - 0.8) / 0.1) : 0, push = k === 2 ? sm((u - 0.6) / 0.35) : 0;
    const hand: P = [head[0] + 30 * S0 - 90 * pull * S0, head[1] - 4 * S0 - 70 * pull * S0 - 26 * push * S0];
    const hand2: P = [head[0] - 30 * S0 - 40 * pull * S0, head[1] - 2 * S0 + 40 * pull * S0];
    const base = { ...p, armF: undefined, armB: undefined };
    p.armF = ik9(toTorso9(base, hand), -1); p.armK = reach;
    if (k < 2) { p.armB = ik9(toTorso9(base, hand2), -1); p.armBK = reach; }
    p.leanAdd = (p.leanAdd ?? 0) - 6 * Math.sin(Math.PI * c01((u - 0.8) / 0.4)) * (k < 2 ? 1 : 0);
    return { p, turn, hand, holding: k < 2 && u > 0.8 && u < 1.0 };
  }
  // the wave: he runs back with the awakened, against the dark mass
  if (t > T.wave + 0.2) {
    const w = Math.min(t - T.wave - 0.2, HERO_RUN_MAX), stop = sm((t - T.wave - 0.2 - HERO_RUN_MAX) / 0.4);
    p.x = walkX(HERO_HOLD, 0.5, w * RUN, S0, -1); p.t = 0.5 + (w * RUN) / CYCLE; p.still = (1 - sm(w / 0.3)) + stop; p.flip = true; p.leanAdd = 9 * (1 - stop); p.tremble = 0;
  }
  return { p, turn, holding: false };
}

/* ================================================================ perspective camera ================================================================ */
/** x, y = world point at screen centre; zoom; pitchSkew 0 = side-on .. 1 = overhead; horizonY = screen y of the horizon (derived) */
export type Cam = { x: number; y: number; zoom: number; pitchSkew: number; horizonY: number };
const KEYS: [number, number, number, number, number][] = [               // t, x, y, zoom, pitchSkew
  [0, 0, YG - 380, 1.05, 0.16],
  [T_MACH - 0.2, MACHINE_X + 10, YG - 430, 1.3, 0.14],
  [T.door - 0.5, DOOR_X - 60, YG - 380, 1.05, 0.14],
  [T.door + 1.3, DOOR_X + 560, YG - 360, 0.72, 0.3],
  [8.6, (DOOR_X + LEDGE_X) / 2, YG - 430, 0.5, 0.42],
  [10.8, LEDGE_X - 520, YG - 320, 0.56, 0.12],
  [14.6, LEDGE_X - 420, YG - 310, 0.64, 0.1],
  [T.heroStop, HERO_STAND, YG - 330, 1.1, 0.06],
  [T.heroLift + 0.3, HERO_STAND + 14, YG - 345, 2.0, 0.04],
  [T.heroRip + 0.7, HERO_STAND, YG - 330, 1.6, 0.05],
  [T.heroTurn + 0.5, HERO_STAND - 60, YG - 310, 1.2, 0.08],
  [T.pushB, HERO_HOLD - 70, YG - 315, 1.15, 0.1],
  [PT[0] + 1.4, HERO_HOLD - 60, YG - 325, 1.35, 0.08],
  [PT[1] + 1.2, HERO_HOLD - 60, YG - 310, 1.1, 0.1],
  [PT[2] - 0.2, HERO_HOLD - 40, YG - 320, 1.35, 0.08],
  [PT[2] + 2.9, (HERO_HOLD + LEDGE_X) / 2, YG - 290, 1.0, 0.1],
  [P3_FALL + 0.4, LEDGE_X + 80, YG + 240, 0.85, 0.08],
  [T.wave + 0.9, HERO_HOLD - 320, YG - 330, 0.65, 0.22],
  [T.crane, HERO_HOLD - 560, YG - 360, 0.5, 0.32],
  [T.craneEnd, (DOOR_X + LEDGE_X) / 2 + 650, YG - 820, 0.26, 1],
  [T.end, (DOOR_X + LEDGE_X) / 2 + 620, YG - 860, 0.245, 1],
];
const SHAKES = [{ t: T_MACH, a: 4 }, { t: T.heroRip, a: 10 }, { t: RIP_P[0], a: 7 }, { t: RIP_P[1], a: 5 }];
export function camAt(t: number): Cam {
  let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = ease((t - a[0]) / (b[0] - a[0]));
  let x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), zoom = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k));
  const pitch = lerp(a[4], b[4], k);
  // cliff shots: zoom in [0.5, 0.8], ledge 33-42% down the frame, the lower half left for the drop
  const w = sm((t - 10.2) / 0.7) * (1 - sm((t - (T.heroStop - 0.6)) / 0.6));
  if (w > 0) { const z = Math.min(0.8, Math.max(0.5, zoom)), yLo = YG + (0.08 * H) / z, yHi = YG + (0.17 * H) / z; zoom = Math.exp(lerp(Math.log(zoom), Math.log(z), w)); y = lerp(y, Math.min(yHi, Math.max(yLo, y)), w); }
  for (const s of SHAKES) { const d = t - s.t; if (d > 0 && d < 0.2) { const e = 1 - d / 0.2; x += (s.a * e * Math.sin(d * 120)) / zoom; y += (s.a * 0.8 * e * Math.cos(d * 97)) / zoom; } }
  return { x, y, zoom, pitchSkew: pitch, horizonY: H / 2 + (YG - 40 - y) * zoom - pitch * 1700 };
}
/** perspective: depth z shrinks toward the camera centre (vanishing), lifts up the screen as the camera pitches down */
const persp = (z: number) => 1 / (1 + z * 0.00045);
const depthK = (pitch: number) => lerp(0.2, 1.7, pitch * pitch);
const proj = (x: number, y: number, z: number, cam: Cam): P => { const ps = persp(z); return [cam.x + (x - cam.x) * ps + z * 1.1 * cam.pitchSkew * cam.pitchSkew * ps, cam.y + (y - cam.y) * ps - z * depthK(cam.pitchSkew) * ps]; };
/** the affine transform of the depth plane z (for walls drawn flat in world units) */
const planeT = (z: number, cam: Cam) => { const ps = persp(z); return `matrix(${ps} 0 0 ${ps} ${cam.x * (1 - ps) + z * 1.1 * cam.pitchSkew * cam.pitchSkew * ps} ${cam.y * (1 - ps) - z * depthK(cam.pitchSkew) * ps})`; };

/* ================================================================ world pieces ================================================================ */
const ROOF = YG - 1150, WALL_Z = 300;
const Cone: React.FC<{ id: string; x: number; y0: number; y1: number; bot: number; o: number }> = ({ id, x, y0, y1, bot, o }) => (
  <g style={{ mixBlendMode: "screen" }}><defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SPOT} stopOpacity={o} /><stop offset="1" stopColor={SPOT} stopOpacity={0} /></linearGradient><filter id={`${id}f`} x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation={16} /></filter></defs>
    <path d={`M${x - 30},${y0} L${x + 30},${y0} L${x + bot},${y1} L${x - bot},${y1} Z`} fill={`url(#${id}g)`} filter={`url(#${id}f)`} /><ellipse cx={x} cy={y1} rx={bot} ry={bot * 0.12} fill={SPOT} opacity={o} filter={`url(#${id}f)`} /></g>
);
const LAMPS = [200, 700, MACHINE_X, 1600];
/** the tunnel: back wall on the WALL_Z plane, a floor strip in front of it, ceiling ribs running toward us (they converge: perspective) */
const Tunnel: React.FC<{ f: number; cam: Cam }> = ({ f, cam }) => {
  const x0 = -4000, ribs = Array.from({ length: 30 }).map((_, i) => DOOR_X - 40 - i * 190);
  const fl = [proj(x0, YG, 0, cam), proj(DOOR_X, YG, 0, cam), proj(DOOR_X, YG, WALL_Z, cam), proj(x0, YG, WALL_Z, cam)];
  return (
    <g>
      <defs><linearGradient id="fwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0e11" /><stop offset="0.6" stopColor="#171b20" /><stop offset="1" stopColor="#20252b" /></linearGradient>
        <linearGradient id="ffloor" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#2c3238" /><stop offset="1" stopColor="#181c21" /></linearGradient></defs>
      <g transform={planeT(WALL_Z, cam)}>
        <rect x={x0} y={ROOF - 2400} width={DOOR_X - x0} height={YG - ROOF + 2400} fill="url(#fwall)" />
        {ribs.map((x) => <line key={x} x1={x} y1={ROOF + 160} x2={x} y2={YG} stroke="#0b0d10" strokeWidth={5} opacity={0.8} />)}
        {Array.from({ length: 30 }).map((_, i) => { const x = DOOR_X - 60 - i * 90; return <RedDot key={i} x={x} y={ROOF + 300} r={5} o={0.55 + 0.45 * Math.sin(f * 0.24 - i * 0.6)} />; })}
        {Array.from({ length: 6 }).map((_, i) => <rect key={`s${i}`} x={DOOR_X - 140 - i * 34} y={YG - 640} width={14} height={640} fill={RED9} opacity={0.7} />)}
      </g>
      <path d={`M${fl.map((p) => p.join(",")).join(" L")} Z`} fill="url(#ffloor)" />
      {/* the line's track, on the front of the floor */}
      <rect x={x0} y={YG - 8} width={DOOR_X - x0} height={10} fill="#3a4047" />
      {Array.from({ length: 60 }).map((_, i) => { const x = x0 + ((i * 95 + f * 2.4) % (95 * 60)); return <rect key={i} x={x} y={YG - 6} width={4} height={6} fill="#14171a" />; })}
      {/* ceiling: ribs from the front edge back to the wall (they angle toward the camera centre) */}
      {ribs.map((x) => { const A = proj(x, ROOF, 0, cam), B = proj(x, ROOF, WALL_Z, cam); return <path key={`r${x}`} d={`M${A[0] - 16},${A[1]} L${A[0] + 16},${A[1]} L${B[0] + 10},${B[1]} L${B[0] - 10},${B[1]} Z`} fill="#121519" stroke="#08090b" strokeWidth={3} />; })}
      <rect x={x0} y={ROOF - 3200} width={DOOR_X - x0 + 60} height={3200} fill="#07080a" />
      <rect x={x0} y={ROOF - 24} width={DOOR_X - x0 + 60} height={34} fill="#15181c" stroke="#0b0d10" strokeWidth={4} />
      {LAMPS.map((x) => <path key={x} d={`M${x - 52},${ROOF + 76} L${x - 34},${ROOF + 36} L${x + 34},${ROOF + 36} L${x + 52},${ROOF + 76} Z`} fill="#1d2126" stroke="#0b0d10" strokeWidth={4} />)}
      {/* the portal: the tunnel mouth, its header and a pillar edge */}
      <rect x={DOOR_X - 50} y={ROOF} width={100} height={YG - ROOF - 600} fill="#15181c" stroke="#0b0d10" strokeWidth={5} />
      <rect x={DOOR_X + 30} y={ROOF} width={26} height={YG - ROOF} fill="#101317" stroke="#0b0d10" strokeWidth={4} />
    </g>
  );
};
/** the gantry clamp: rides a rail, tracks the head under it, drops its jaws, snaps the band on (recoil), lifts away */
const Gantry: React.FC<{ dx: number; snap: number; f: number }> = ({ dx, snap, f }) => {
  const cx = MACHINE_X + Math.max(-110, Math.min(110, dx)), railY = YG - 690;
  const drop = sm((dx + 150) / 70) * (1 - sm((dx - 20) / 60)), close = sm((dx + 55) / 35) * (1 - sm((dx - 6) / 22));
  const headTop = YG - 476 * S0, jawY = lerp(railY + 120, headTop - 8, drop) - 20 * snap, open = lerp(64, 38, close);
  const jaw = (sd: number) => { const x0 = cx + sd * 54, tip: P = [cx + sd * open, jawY + 62], d = `M${x0},${jawY} L${x0 + sd * 6},${jawY + 30} Q${tip[0] + sd * 16},${tip[1] - 10} ${tip[0]},${tip[1]}`;
    return <g key={sd}><path d={d} stroke="#0b0d10" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={d} stroke="#59616b" strokeWidth={12} fill="none" strokeLinecap="round" /></g>; };
  return (
    <g>
      <rect x={MACHINE_X - 250} y={railY - 16} width={500} height={30} fill="#1b1f24" stroke="#0b0d10" strokeWidth={4} />
      {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={MACHINE_X - 240 + i * 48} y={railY - 10} width={6} height={18} fill="#0b0d10" />)}
      <rect x={cx - 46} y={railY - 26} width={92} height={56} rx={6} fill="#262b31" stroke="#0b0d10" strokeWidth={4} />
      <RedDot x={cx} y={railY + 2} r={6} o={0.4 + 0.6 * Math.max(close, Math.abs(Math.sin(f * 0.3)) * 0.4)} />
      <rect x={cx - 9} y={railY + 30} width={18} height={Math.max(0, jawY - railY - 30)} fill="#3d444c" stroke="#0b0d10" strokeWidth={3} />
      <rect x={cx - 66} y={jawY - 14} width={132} height={26} rx={5} fill="#2c3238" stroke="#0b0d10" strokeWidth={4} />
      {jaw(-1)}{jaw(1)}
      {snap > 0.05 && <circle cx={cx} cy={YG - 432 * S0} r={60 + 40 * snap} fill="none" stroke={RED9} strokeWidth={8 * snap} opacity={snap} />}
    </g>
  );
};
/** the block: top face (floor plane), a bevelled lip, the front face fading into dark fog at its base, the side face at the ledge */
const Block: React.FC<{ cam: Cam }> = ({ cam }) => {
  const x0 = -4000, a = proj(x0, YG, 0, cam), b = proj(LEDGE_X, YG, 0, cam), c = proj(LEDGE_X, YG, ZMAX + 120, cam), d = proj(x0, YG, ZMAX + 120, cam);
  const face = 2400 * (1 - 0.55 * cam.pitchSkew), bev = 18;
  return (
    <g>
      <defs>
        <linearGradient id="btop" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#2e343a" /><stop offset="1" stopColor={cam.pitchSkew > 0.5 ? "#2b2730" : "#1f2429"} /></linearGradient>
        <linearGradient id="bbev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d7884" /><stop offset="1" stopColor="#2a3036" /></linearGradient>
        <linearGradient id="bface" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#20252a" /><stop offset="0.25" stopColor="#14171b" /><stop offset="1" stopColor="#07080a" /></linearGradient>
        <linearGradient id="blift" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b7785" stopOpacity={0.4} /><stop offset="1" stopColor="#6b7785" stopOpacity={0} /></linearGradient>
        <linearGradient id="bfog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2027" stopOpacity={0} /><stop offset="1" stopColor="#1a2027" stopOpacity={0.95} /></linearGradient>
      </defs>
      <path d={`M${a} L${b} L${c} L${d} Z`} fill="url(#btop)" />
      <path d={`M${a[0]},${a[1] + bev} L${b[0] - bev * 0.6},${b[1] + bev} L${b[0] - bev * 0.6},${b[1] + face} L${a[0]},${a[1] + face} Z`} fill="url(#bface)" />
      <path d={`M${b[0]},${b[1]} L${c[0]},${c[1]} L${c[0]},${c[1] + face * 0.9} L${b[0] - bev * 0.6},${b[1] + face} L${b[0] - bev * 0.6},${b[1] + bev} Z`} fill="#0a0b0d" />
      {/* the chamfered lip catches the sky light */}
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${b[0] - bev * 0.6},${b[1] + bev} L${a[0]},${a[1] + bev} Z`} fill="url(#bbev)" />
      <line x1={b[0] - bev * 0.6} y1={b[1] + bev} x2={b[0] - bev * 0.6} y2={b[1] + face} stroke="#3c444d" strokeWidth={3} opacity={0.7} />
      <line x1={b[0]} y1={b[1]} x2={c[0]} y2={c[1]} stroke="#7d8996" strokeWidth={3} opacity={0.5} />
      {Array.from({ length: 14 }).map((_, i) => { const x = LEDGE_X - 60 - i * 210 - (i % 3) * 40, [px, py] = proj(x, YG, 0, cam); return <path key={i} d={`M${px},${py + bev} l${14},${10} l${12},${-10} Z`} fill="#0d0f12" />; })}
      {/* wide shots: a rim of sky light on the lip and a fog lift under it, so the edge never crushes to black */}
      {cam.zoom < 0.7 && <g opacity={sm((0.7 - cam.zoom) / 0.25)}>
        <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}`} stroke="#aab6c3" strokeWidth={5 / cam.zoom} fill="none" opacity={0.55} />
        <rect x={a[0]} y={a[1] + bev} width={b[0] - a[0] + 600} height={340 / cam.zoom} fill="url(#blift)" />
      </g>}
      {/* dark fog pooling at the base of the face */}
      <rect x={a[0]} y={a[1] + face * 0.35} width={b[0] - a[0] + 3000} height={face * 0.65 + 400} fill="url(#bfog)" />
    </g>
  );
};
/** the mid-ground: long walls and red slat gates far behind the block (its own parallax layer) */
const MidWalls: React.FC<{ f: number }> = ({ f }) => (
  <g>{Array.from({ length: 16 }).map((_, i) => { const x = -1200 + i * 520, h = 220 + ((i * 137) % 160); return (
    <g key={i}><rect x={x} y={-h} width={460} height={h} fill="#1a1f25" /><rect x={x} y={-h} width={460} height={10} fill="#262c33" />
      {i % 2 === 0 && Array.from({ length: 5 }).map((_, j) => <rect key={j} x={x + 170 + j * 24} y={-h * 0.7} width={10} height={h * 0.7} fill={RED9} opacity={0.45} />)}
      <RedDot x={x + 40} y={-h + 30} r={5} o={0.5 + 0.5 * Math.sin(f * 0.2 + i)} /></g>); })}</g>
);
/** crimson impact accents: shards + a ring where a band is torn off */
const Impact: React.FC<{ x: number; y: number; s: number; d: number; big?: number }> = ({ x, y, s, d, big = 1 }) => {
  if (d < 0 || d > 0.55) return null;
  const k = sm(d / 0.3), o = 1 - sm((d - 0.12) / 0.43);
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={(40 + 110 * k) * s * big} fill="none" stroke={CRIMSON} strokeWidth={10 * (1 - k) * s + 2} />
      {Array.from({ length: 11 }).map((_, i) => { const a = (i / 11) * Math.PI * 2 + 0.3, r = (50 + 170 * k * (0.7 + (0.5 * ((i * 7) % 3)) / 2)) * s * big, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + 120 * d * d * s;
        return <path key={i} d={`M${px},${py} l${26 * s},${-10 * s} l${-15 * s},${36 * s} Z`} transform={`rotate(${i * 47 + d * 600} ${px} ${py})`} fill={i % 2 ? RED9 : CRIMSON} stroke="#1a0306" strokeWidth={1.5} />; })}
    </g>
  );
};

/* ================================================================ figures ================================================================ */
const MODE_C: Record<Mode, string> = { marching: "#9aa1a8", blindfolded: RED9, awakened: "#ffffff", resisting: "#ffd23a", falling: "#4aa8ff" };
const FOG = "#0b0d0f";
const toProps = (r: Rig, cam: Cam): WalkerProps => {
  const [x, y] = proj(r.x, r.y, r.z, cam), dz = r.z / ZMAX, white = r.white > 0.5;
  const p: WalkerProps = { x, y, s: r.s * persp(r.z), t: r.stridePhase, still: r.still, flip: r.facing < 0, band: r.blindfoldProgress > 0.5, bandUp: r.bandUp, whiteK: r.white, sweepUp: r.sweepUp,
    eyes: r.eyes, leanAdd: r.leanAdd, tremble: r.tremble, armF: r.armF, armK: r.armK, pose: r.mode === "falling" && r.y > 30 ? "fall" : "walk", rot: r.rot,
    // depth attenuation: far rows melt into the fog, fill and outline both (awakened figures keep their white)
    fade: Math.min(0.95, Math.max(r.fade, white ? 0 : 0.1 + 0.5 * dz) * 0.92), inkFade: white ? 0 : 0.15 + 0.75 * dz, fogC: FOG };
  if (r.flail !== undefined && r.y > 30) { const a = r.flail;
    p.armF = [[46 + 22 * Math.cos(a), -430 + 16 * Math.sin(a)], [86 + 40 * Math.cos(a + 1.1), -510 + 44 * Math.sin(a + 0.7)]]; p.armK = 1;
    p.armB = [[-40 + 20 * Math.cos(a + 2), -428 + 18 * Math.sin(a + 2)], [-70 + 40 * Math.cos(a + 3), -512 + 40 * Math.sin(a + 2.6)]]; p.armBK = 1; }
  return p;
};
const Glow: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => k <= 0.01 ? <>{children}</> : <g>{children}<g style={{ mixBlendMode: "screen" }} opacity={0.55 * k} filter="url(#fbloom)">{children}</g></g>;
type Entry = { m: { id: number; lane: string }; r: Rig; p: WalkerProps };
/** one crowd layer: gray pass (no rim), then the white ones in a single rim-lit pass */
const CrowdLayer: React.FC<{ id: string; list: Entry[] }> = ({ id, list }) => {
  const gray = list.filter((e) => e.r.white <= 0.5), white = list.filter((e) => e.r.white > 0.5);
  const one = ({ m, r, p }: Entry) => <g key={m.id}>{r.mode !== "falling" && <ellipse cx={p.x + 8 * p.s!} cy={p.y + 3} rx={70 * p.s!} ry={9 * p.s!} fill="#000" opacity={0.45 * (1 - (p.fade ?? 0))} />}<Glow k={r.rimGlow}><Walker {...p} /></Glow></g>;
  return <g style={{ willChange: "transform" }}>{gray.map(one)}{white.length > 0 && <HeroRimLight id={id} color={SPOT} dir={[0, -1]} strength={0.55} width={4} ink={3}><g>{white.map(one)}</g></HeroRimLight>}</g>;
};

/* ================================================================ the film ================================================================ */
export const FilmFrame: React.FC<{ t: number; f: number; debug?: boolean }> = ({ t, f, debug }) => {
  const cam = camAt(t), hw = W / 2 / cam.zoom + 300, hh = H / 2 / cam.zoom + 600;
  const inView = ([x, y]: P) => x > cam.x - hw && x < cam.x + hw && y > cam.y - hh && y < cam.y + hh;
  const hero = heroAt(t);
  const all: Entry[] = [];
  for (const m of MEMBERS) { const r = memberAt(m, t); if (!r.vis) continue; const p = toProps(r, cam); if (inView([p.x, p.y])) all.push({ m, r, p }); }
  // per-instance z order (ties by id, so it never flickers); line members out of the portal sort in with the yard
  const out = (e: Entry) => e.m.lane === "yard" || e.r.x > DOOR_X + 60;
  const byZ = (a: Entry, b: Entry) => b.r.z - a.r.z || a.m.id - b.m.id;
  // hard cap: at most 18 bodies in the air at once (the nearest rows win)
  const falling = all.filter((e) => e.r.mode === "falling" && e.r.y > 30).sort((a, b) => a.r.z - b.r.z || a.m.id - b.m.id).slice(18);
  const drop = new Set(falling.map((e) => e.m.id));
  const kept = all.filter((e) => !drop.has(e.m.id));
  const yard = kept.filter(out).sort(byZ), line = kept.filter((e) => !out(e)).sort(byZ);
  // the gantry tracks whichever head is coming under it (the hero included)
  let dx = -999, snap = 0;
  for (const c of [...line.map((e) => ({ x: e.r.x, snap: e.r.snap ?? 0 })), { x: hero.p.x, snap: snapK(t - T_MACH) }]) { const d = c.x + 6 * S0 - MACHINE_X; if (d > -170 && d < 80 && Math.abs(d + 20) < Math.abs(dx + 20)) { dx = d; snap = c.snap; } }
  // parallax layers, all hung off the camera's horizon
  const hz = cam.horizonY;
  const layer = (k: number, node: React.ReactNode) => { const zz = lerp(1, cam.zoom, k) * 1.4; return <g style={{ willChange: "transform" }} transform={`translate(${W / 2 - cam.x * k * zz * 0.6} ${hz}) scale(${zz})`}>{node}</g>; };
  // loose bands: torn off and flying, then lying on the ground
  const bands: React.ReactNode[] = [];
  const fly = (key: string, t0: number, from: P, v: P, spin: number) => { const d = t - t0; if (d < 0) return; const tl = (-v[1] + Math.sqrt(v[1] * v[1] + 2 * 2300 * (YG - 6 - from[1]))) / 2300, u = Math.min(d, tl);
    const [x, y] = proj(from[0] + v[0] * u, from[1] + v[1] * u + 0.5 * 2300 * u * u, 0, cam); bands.push(<LooseBand key={key} x={x} y={y} s={S0} r={d < tl ? spin * d : 4} open={d < tl ? 1 : 1.6} />); };
  fly("h", T.heroRip + 0.05, [HERO_STAND + 70, YG - 450 * S0], [380, -520], 820);
  RIP_P.forEach((tr, k) => fly(`p${k}`, tr + 0.05, [PX + 10, YG - 460 * S0], [-300, -460], -760));
  const heroHold = hero.holding && hero.hand ? <LooseBand x={hero.hand[0]} y={hero.hand[1]} s={S0} r={30} open={0.6} /> : null;
  const [hx, hy] = proj(hero.p.x, YG, 0, cam), heroProps: WalkerProps = { ...hero.p, x: hx, y: hy };
  const turnSquash = hero.turn > 0 && hero.turn < 1 ? Math.max(0.15, Math.abs(Math.cos(hero.turn * Math.PI))) : 1;
  const portal = 1 - sm((t - (T.door + 1.6)) / 1.2);
  return (
    <g>
      <defs><filter id="fhalo" x="-60%" y="-30%" width="220%" height="160%"><feMorphology operator="dilate" radius={10} /><feGaussianBlur stdDeviation={10} /></filter>
        <filter id="fbloom" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation={9} result="b1" /><feGaussianBlur in="SourceGraphic" stdDeviation={26} result="b2" /><feMerge><feMergeNode in="b2" /><feMergeNode in="b1" /></feMerge></filter>
        <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07080b" /><stop offset={c01(hz / H) * 0.8} stopColor="#1a1f26" /><stop offset={c01(hz / H)} stopColor="#46505a" /><stop offset={Math.min(1, c01(hz / H) + 0.04)} stopColor="#1b2026" /><stop offset="1" stopColor="#08090b" /></linearGradient>
        <radialGradient id="fportal"><stop offset="0" stopColor="#e9eef4" stopOpacity={0.9} /><stop offset="0.35" stopColor="#aab6c3" stopOpacity={0.45} /><stop offset="1" stopColor="#aab6c3" stopOpacity={0} /></radialGradient>
        <linearGradient id="fvoid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14191f" stopOpacity={0} /><stop offset="1" stopColor="#14191f" stopOpacity={0.9} /></linearGradient>
        <radialGradient id="fvig" cx="0.5" cy="0.55" r="0.8"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient></defs>
      {/* sky (fixed) -> far city + beacons (0.12) -> near city (0.3) -> mid-ground walls (0.6) */}
      <rect width={W} height={H} fill="url(#fsky)" />
      <Fog id="ff0" f={f} y0={hz - 420} y1={hz - 60} n={8} o={0.18} seed={3} />
      {layer(0.12, <FarCity y={0} h={300} seed={41} c="#161b21" x0={-1400} x1={6400} f={f} beacons={0.4} tower={900} />)}
      {layer(0.3, <FarCity y={0} h={200} seed={57} c="#1d232a" x0={-1400} x1={6400} f={f} beacons={0.3} />)}
      <Fog id="ff1" f={f * 1.3} y0={hz - 120} y1={hz + 40} n={10} o={0.32} seed={5} />
      {layer(0.6, <MidWalls f={f} />)}
      <Fog id="ff2" f={f * 1.6} y0={hz - 40} y1={hz + 90} n={10} o={0.26} seed={7} />
      {/* the world plane (1.0): floor, crowd, tunnel, hero */}
      <g style={{ willChange: "transform" }} transform={`translate(${W / 2} ${H / 2}) scale(${cam.zoom}) translate(${-cam.x} ${-cam.y})`}>
        <Block cam={cam} />
        <CrowdLayer id="fyard" list={yard} />
        <rect x={LEDGE_X - 400} y={YG + 700} width={5000} height={1400} fill="url(#fvoid)" />
        <Tunnel f={f} cam={cam} />
        {portal > 0 && <ellipse cx={DOOR_X + 140} cy={YG - 330} rx={520} ry={620} fill="url(#fportal)" opacity={portal * 0.8} style={{ mixBlendMode: "screen" }} />}
        <Arch f={f + snap * 40} x={MACHINE_X} y={YG} on={1 + snap} />
        {LAMPS.map((x, i) => <Cone key={x} id={`fc${i}`} x={x} y0={ROOF + 70} y1={YG} bot={x === MACHINE_X ? 300 : 250} o={0.14} />)}
        {LAMPS.map((x, i) => <MotivatedLight key={x} id={`fl${i}`} x={x} y={ROOF + 80} color={SPOT} core={16} pool={150} intensity={0.85} />)}
        <MotivatedLight id="fred" x={MACHINE_X - 120} y={YG - 1000} color={RED9} core={0.01} pool={300} intensity={0.4 + 0.5 * snap} />
        <CrowdLayer id="fline" list={line} />
        <Gantry dx={dx} snap={snap} f={f} />
        {bands}
        {RIP_P.map((tr, k) => { const [ix, iy] = proj(PX + 6 * S0, YG - 440 * S0, 0, cam); return <Impact key={k} x={ix} y={iy} s={S0} d={t - tr} big={k === 0 ? 1.2 : 0.8} />; })}
        <Impact x={hx + 6 * S0} y={hy - 440 * S0} s={S0} d={t - T.heroRip} big={1.4} />
        <ellipse cx={hx + 8 * S0} cy={hy + 3} rx={70 * S0} ry={9 * S0} fill="#000" opacity={0.55} />
        <g style={{ willChange: "transform" }} transform={`translate(${hx} 0) scale(${turnSquash} 1) translate(${-hx} 0)`}>
          <g opacity={0.75} filter="url(#fhalo)"><Walker {...heroProps} body="#000" head="#000" band={false} /></g>
          <HeroRimLight id="fhero" color={SPOT} dir={[0, -1]} strength={0.7} width={5} ink={4}><Glow k={1}><Walker {...heroProps} /></Glow></HeroRimLight>
        </g>
        {heroHold}
        <MotivatedLight id="fsky1" x={LEDGE_X - 600} y={YG - 900} color={SKY9} core={0.01} pool={900} intensity={0.16} />
        {debug && <g>
          <line x1={cam.x - hw} y1={DEATH_Y} x2={cam.x + hw} y2={DEATH_Y} stroke="#ff4ad2" strokeWidth={4 / cam.zoom} strokeDasharray={`${30 / cam.zoom} ${14 / cam.zoom}`} />
          <line x1={LEDGE_X} y1={YG - 3000} x2={LEDGE_X} y2={YG + 3000} stroke="#4aa8ff" strokeWidth={4 / cam.zoom} strokeDasharray={`${20 / cam.zoom} ${12 / cam.zoom}`} />
          {t > T.wave && <ellipse cx={HERO_HOLD} cy={YG} rx={(t - T.wave) * T.waveSpeed} ry={((t - T.wave) * T.waveSpeed * depthK(cam.pitchSkew)) / 0.8} fill="none" stroke="#ffd23a" strokeWidth={4 / cam.zoom} />}
          {all.map(({ m, r, p }) => <circle key={`d${m.id}`} cx={p.x} cy={p.y - 470 * p.s!} r={7 / cam.zoom + 4} fill={MODE_C[r.mode]} />)}
        </g>}
      </g>
      {/* foreground haze (1.25): drifts faster than the world */}
      <g style={{ willChange: "transform" }} transform={`translate(${-((cam.x * cam.zoom * 0.25) % 1400)} ${(YG - cam.y) * cam.zoom * 0.08})`}>
        <Fog id="ffg" f={f * 2} y0={H * 0.8} y1={H * 1.05} n={9} o={0.1 * (1 - cam.pitchSkew)} seed={11} x0={-300} x1={W + 1700} />
      </g>
      <rect width={W} height={H} fill="url(#fvig)" />
      <rect width={W} height={H} fill="#000" opacity={sm((t - (T.end - 1.0)) / 1.0)} />
      {debug && <g fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#fff">
        <rect x={20} y={1700} width={1040} height={200} fill="#000" opacity={0.6} />
        <text x={40} y={1750}>{`t ${t.toFixed(2)}  cam ${cam.x.toFixed(0)},${cam.y.toFixed(0)} z${cam.zoom.toFixed(2)} p${cam.pitchSkew.toFixed(2)}`}</text>
        <text x={640} y={1750}>{`sus ${suspicion(t).toFixed(2)}`}</text><rect x={800} y={1726} width={240 * suspicion(t)} height={26} fill="#ffd23a" />
        <text x={40} y={1800}>{`machine ${T_MACH.toFixed(2)}  door ${T.door}  stand ${HERO_STAND.toFixed(0)} hold ${HERO_HOLD.toFixed(0)} ledge ${LEDGE_X}`}</text>
        <text x={40} y={1850}>{`P ${PT.map((v) => v.toFixed(2)).join(" ")}  P3fall ${P3_FALL.toFixed(2)}  wave ${T.wave}  drawn ${all.length}`}</text>
      </g>}
    </g>
  );
};
export const Day09Film: React.FC<{ debug?: boolean; from?: number }> = ({ debug = DEBUG_OVERLAY, from = 0 }) => {
  const frame = useCurrentFrame(), t = from + frame / FILM_FPS;
  return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision"><FilmFrame t={t} f={authorF(frame) + from * 30} debug={debug} /></svg></AbsoluteFill>;
};
