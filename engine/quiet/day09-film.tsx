// Day 9 ("BLINDFOLD") the film: ONE continuous world, ONE timeline, ONE camera (owner refactor brief 2026-12-21).
// No cards, no labels. Everything is a function of t (seconds) from day09-rig.ts, so any frame renders on its own.
//   0-6     the factory line: arms clamp red bands on the gray line; the hero (white) is one of them; out through the lit door
//   6-14    wide over the block: the blindfolded crowd marches past LEDGE_X and tumbles off; the hero stops near the edge, lifts his band
//   14-30   he turns, frees person 1 and 2; person 3 puts it back on and walks off; then the ripple of white spreads
//   30-40   crane up: pockets of white moving against the dark mass, stragglers still falling at the rim
// debug = true draws LEDGE_X, the time, P times, mode dots and the ripple front (never in the real render).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BOLD, H, W, rng } from "./kit";
import { HeroRimLight, MotivatedLight } from "./lighting";
import { LooseBand, Walker, WalkerProps, ik9, toTorso9, toWorld9 } from "./day09-cast";
import { Arch, FarCity, Fog, RED9, RedDot, SKY9, SPOT } from "./day09-sets";
import { CYCLE, DEATH_Y, DOOR_X, HERO_STAND, HERO_X0, LEDGE_X, MACHINE_X, MEMBERS, Mode, Rig, S0, T, YG, ZMAX, heroBrake, heroGlance, heroTau, heroX, lerp, memberAt, pMember, pTime, sm, suspicion, timeAt, walkX } from "./day09-rig";
/** dev overlay: ledgeX, deathY, hero suspicion, mode dots, ripple front. Never on in the real render */
export const DEBUG_OVERLAY = false;

type P = [number, number];
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (k: number) => { const u = c01(k); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
export const FILM_FPS = 60, FILM_FRAMES = Math.round(T.end * FILM_FPS);

/* ---------------------------------------------------------------- hero ---------------------------------------------------------------- */
const T_MACH = timeAt(HERO_X0, 0.15, 0, S0, MACHINE_X), T_DOOR = timeAt(HERO_X0, 0.15, 0, S0, DOOR_X);
const PT = [0, 1, 2].map(pTime);
const HERO_BAND_OFF = 14.25;
/** the held breath: a 150 ms freeze with his fingers on the band, right before he pulls it off */
const PAUSE_AT = HERO_BAND_OFF - 0.22, PAUSE = 0.15;
const pauseClock = (t: number) => (t < PAUSE_AT ? t : t < PAUSE_AT + PAUSE ? PAUSE_AT : t - PAUSE);
type HeroState = { p: WalkerProps; turn: number; hand?: P; holding: boolean };
function heroAt(t: number): HeroState {
  const x = heroX(t), ph = 0.15 + heroTau(t) / CYCLE, sus = suspicion(t), gl = heroGlance(t), brake = heroBrake(t);
  const still = sm((t - (T.heroStop - 0.25)) / 0.35);
  const up = sm((t - T.heroLift) / 0.4);
  // suspicion: glances (up / back / toward us), counter-lean back while he brakes, a little lean back that grows as he doubts
  const settle = 1 - sm((t - T.heroLift) / 0.4);
  const p: WalkerProps = { x, y: YG, s: S0, t: ph, still, hero: true, band: t < HERO_BAND_OFF + PAUSE && sm((x - (MACHINE_X - 10)) / 30) > 0.5, bandUp: up, eyes: up > 0.6 ? 1 + 0.5 * sm((t - T.heroSees) / 0.3) : 0,
    headAdd: gl.up * settle, headTurn: gl.turn * settle, leanAdd: (-2.2 * sus - 5 * brake + 0.15 * gl.up) * settle };
  // lifting his own band: hand up to the forehead, a held breath, then he pulls it off (all on the pause clock)
  const tp = pauseClock(t);
  const liftK = sm((tp - (T.heroLift - 0.2)) / 0.3) * (1 - sm((tp - (HERO_BAND_OFF + 0.05)) / 0.35));
  if (liftK > 0) { p.armF = ik9([52 + 30 * sm((tp - HERO_BAND_OFF + 0.2) / 0.3), -446 - 30 * up], 1); p.armK = liftK; }
  // turning to face the crowd coming at him
  const turn = sm((t - T.heroTurn) / 0.3);
  if (turn > 0.5) p.flip = true;
  // freeing persons 1-3: reach to their head, take hold, pull (1, 2) or push the band up (3)
  for (let k = 0; k < 3; k++) {
    const tf = PT[k], a = tf - 0.25, u = t - a;
    if (u < 0 || u > 1.4) continue;
    const reach = sm(u / 0.3) * (1 - sm((u - 0.85) / 0.4));
    const head: P = [HERO_STAND - 110 + 6 * S0, YG - 432 * S0];
    const pull = k < 2 ? sm((u - 0.45) / 0.3) : 0, push = k === 2 ? sm((u - 0.55) / 0.35) : 0;
    const hand: P = [head[0] + 30 * S0 - 70 * pull * S0, head[1] - 4 * S0 - 60 * pull * S0 - 26 * push * S0];
    p.armF = ik9(toTorso9({ ...p, armF: undefined }, hand), -1); p.armK = reach;
    return { p, turn, hand, holding: k < 2 && u > 0.45 && u < 0.8 };
  }
  // after the ripple starts he walks back into the crowd, against the flow
  if (t > T.wave + 0.2) { const w = t - T.wave - 0.2; p.x = walkX(HERO_STAND, 0.5, w * 0.8, S0, -1); p.t = 0.5 + (w * 0.8) / CYCLE; p.still = 1 - sm(w / 0.3); p.flip = true; }
  return { p, turn, holding: false };
}

/* ---------------------------------------------------------------- camera ---------------------------------------------------------------- */
type Cam = { x: number; y: number; z: number; tilt: number };
const KEYS: [number, number, number, number, number][] = [               // t, x, y, zoom, tilt
  [0, HERO_X0 + 160, YG - 340, 1.05, 0],
  [T_MACH, MACHINE_X + 20, YG - 400, 1.2, 0],
  [T_DOOR, DOOR_X + 120, YG - 340, 0.95, 0],
  [T_DOOR + 2.2, (DOOR_X + LEDGE_X) / 2 + 200, YG - 260, 0.42, 0],
  [T.heroStop - 1.2, LEDGE_X - 380, YG - 320, 0.62, 0],
  [T.heroLift + 0.3, HERO_STAND + 14, YG - 345, 2.0, 0],
  [T.heroTurn + 0.4, HERO_STAND - 40, YG - 300, 1.25, 0],
  [PT[0] + 1.6, HERO_STAND - 60, YG - 310, 1.15, 0],
  [PT[2] - 0.2, HERO_STAND - 50, YG - 320, 1.35, 0],
  [PT[2] + 2.9, (HERO_STAND + LEDGE_X) / 2, YG - 280, 1.0, 0],
  [PT[2] + 4.4, LEDGE_X + 80, YG + 260, 0.85, 0],
  [T.wave + 0.8, HERO_STAND - 320, YG - 320, 0.7, 0],
  [T.crane, HERO_STAND - 520, YG - 330, 0.55, 0.04],
  [T.craneEnd, (DOOR_X + LEDGE_X) / 2 + 650, YG - 820, 0.26, 1],
  [T.end, (DOOR_X + LEDGE_X) / 2 + 620, YG - 860, 0.245, 1],
];
export function camAt(t: number): Cam {
  let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = ease((t - a[0]) / (b[0] - a[0]));
  // zoom eases in log space so push-ins and pull-backs feel even
  const c = { x: lerp(a[1], b[1], k), y: lerp(a[2], b[2], k), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k)), tilt: lerp(a[4], b[4], k) };
  // cliff shots: zoom stays in [0.5, 0.8] and the ledge sits in the upper-middle band (33-42% down), leaving the lower half for the drop
  const w = sm((t - (T_DOOR + 0.8)) / 0.7) * (1 - sm((t - (T.heroLift - 0.7)) / 0.6));
  if (w > 0) {
    const z = Math.min(0.8, Math.max(0.5, c.z)), yLo = YG + (0.08 * H) / z, yHi = YG + (0.17 * H) / z;
    c.z = Math.exp(lerp(Math.log(c.z), Math.log(z), w)); c.y = lerp(c.y, Math.min(yHi, Math.max(yLo, c.y)), w);
  }
  return c;
}
/** 2.5D: depth z lifts a point up the screen (more as the camera tilts down) and shrinks it a little */
const depthK = (tilt: number) => lerp(0.2, 1.7, tilt * tilt);
const proj = (x: number, y: number, z: number, cam: Cam): P => [x + z * 1.1 * cam.tilt * cam.tilt, y - z * depthK(cam.tilt)];
const zScale = (z: number, cam: Cam) => 1 - (z / ZMAX) * (0.24 + 0.18 * cam.tilt);

/* ---------------------------------------------------------------- world pieces ---------------------------------------------------------------- */
const ROOF = YG - 1150;
const Cone: React.FC<{ id: string; x: number; y0: number; y1: number; bot: number; o: number }> = ({ id, x, y0, y1, bot, o }) => (
  <g style={{ mixBlendMode: "screen" }}><defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SPOT} stopOpacity={o} /><stop offset="1" stopColor={SPOT} stopOpacity={0} /></linearGradient><filter id={`${id}f`} x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation={16} /></filter></defs>
    <path d={`M${x - 30},${y0} L${x + 30},${y0} L${x + bot},${y1} L${x - bot},${y1} Z`} fill={`url(#${id}g)`} filter={`url(#${id}f)`} /><ellipse cx={x} cy={y1} rx={bot} ry={bot * 0.12} fill={SPOT} opacity={o} filter={`url(#${id}f)`} /></g>
);
const LAMPS = [300, MACHINE_X, 1600];
/** the factory: back wall, roof, tracks, lamps, the machine, the door (drawn in world units, x < DOOR_X) */
const Factory: React.FC<{ f: number; arms: number; flash: number; headX: number }> = ({ f, arms, flash, headX }) => {
  const x0 = -4000;
  return (
    <g>
      <defs><linearGradient id="fwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0e11" /><stop offset="0.6" stopColor="#171b20" /><stop offset="1" stopColor="#1f242a" /></linearGradient></defs>
      <rect x={x0} y={ROOF} width={DOOR_X - x0} height={YG - ROOF} fill="url(#fwall)" />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={x0 + i * 140} y1={ROOF + 160} x2={x0 + i * 140} y2={YG} stroke="#0b0d10" strokeWidth={5} opacity={0.8} />)}
      {/* red strip along the wall */}
      {Array.from({ length: 30 }).map((_, i) => { const x = DOOR_X - 60 - i * 90; return <RedDot key={i} x={x} y={ROOF + 300} r={5} o={0.55 + 0.45 * Math.sin(f * 0.12 - i * 0.6)} />; })}
      <rect x={x0} y={ROOF - 3000} width={DOOR_X - x0 + 60} height={3000} fill="#07080a" />
      <rect x={x0} y={ROOF - 20} width={DOOR_X - x0 + 60} height={30} fill="#15181c" stroke="#0b0d10" strokeWidth={4} />
      {LAMPS.map((x) => <g key={x}><path d={`M${x - 52},${ROOF + 76} L${x - 34},${ROOF + 36} L${x + 34},${ROOF + 36} L${x + 52},${ROOF + 76} Z`} fill="#1d2126" stroke="#0b0d10" strokeWidth={4} /></g>)}
      {/* the line's track on the floor */}
      <rect x={x0} y={YG - 8} width={DOOR_X - x0} height={10} fill="#3a4047" />
      {Array.from({ length: 60 }).map((_, i) => { const x = x0 + ((i * 95 + f * 1.2) % (95 * 60)); return <rect key={i} x={x} y={YG - 6} width={4} height={6} fill="#14171a" />; })}
      {/* the machine with its arms */}
      <Arch f={f + flash * 40} x={MACHINE_X} y={YG} on={1 + flash} />
      {[-1, 1].map((sd) => { const top = YG - 720, pv: P = [MACHINE_X + sd * 91, top + 10], tip: P = [headX + sd * 42, YG - 432 * S0 - 8], rest: P = [pv[0] + sd * 10, pv[1] + 40];
        const e: P = [lerp(rest[0], tip[0], arms), lerp(rest[1], tip[1], arms)], mid: P = [(pv[0] + e[0]) / 2 + sd * 40 * arms, (pv[1] + e[1]) / 2];
        return <g key={sd}><path d={`M${pv} L${mid} L${e}`} stroke="#0c0e10" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${pv} L${mid} L${e}`} stroke="#4a515a" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={mid[0]} cy={mid[1]} r={9} fill="#22262b" stroke="#0c0e10" strokeWidth={3} /></g>; })}
      {/* the door: an opening in the end wall, red slats each side, pale fog light through it */}
      <rect x={DOOR_X - 40} y={ROOF} width={80} height={YG - ROOF - 560} fill="#15181c" stroke="#0b0d10" strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={DOOR_X - 34 + i * 18} y={YG - 560} width={8} height={560} fill={RED9} opacity={0.0} />)}
      {Array.from({ length: 6 }).map((_, i) => <rect key={`s${i}`} x={DOOR_X - 140 - i * 34} y={YG - 640} width={14} height={640} fill={RED9} opacity={0.7} />)}
    </g>
  );
};
/** the block: one long slab, top face (depth) + front face, ending at LEDGE_X */
const Block: React.FC<{ cam: Cam }> = ({ cam }) => {
  const x0 = -4000, a = proj(x0, YG, 0, cam), b = proj(LEDGE_X, YG, 0, cam), c = proj(LEDGE_X, YG, ZMAX + 120, cam), d = proj(x0, YG, ZMAX + 120, cam), face = 2400 * (1 - 0.55 * cam.tilt);
  return (
    <g>
      <defs>
        <linearGradient id="btop" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#2c3238" /><stop offset="1" stopColor={cam.tilt > 0.5 ? "#2b2730" : "#22272d"} /></linearGradient>
        <linearGradient id="bface" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2126" /><stop offset="0.3" stopColor="#121417" /><stop offset="1" stopColor="#040506" /></linearGradient>
      </defs>
      <path d={`M${a} L${b} L${c} L${d} Z`} fill="url(#btop)" />
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${b[0]},${b[1] + face} L${a[0]},${a[1] + face} Z`} fill="url(#bface)" />
      <path d={`M${b} L${c} L${c[0] + 20},${c[1] + face * 0.9} L${b[0]},${b[1] + face} Z`} fill="#08090b" />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#7d8996" strokeWidth={3} opacity={0.6} />
      <line x1={b[0]} y1={b[1]} x2={c[0]} y2={c[1]} stroke="#7d8996" strokeWidth={3} opacity={0.5} />
    </g>
  );
};

/* ---------------------------------------------------------------- figures ---------------------------------------------------------------- */
const MODE_C: Record<Mode, string> = { marching: "#9aa1a8", blindfolded: RED9, awakened: "#ffffff", resisting: "#ffd23a", falling: "#4aa8ff" };
const toProps = (r: Rig, cam: Cam): WalkerProps => {
  const [x, y] = proj(r.x, r.y, r.z, cam);
  return { x, y, s: r.s * zScale(r.z, cam), t: r.stridePhase, still: r.still, flip: r.facing < 0, band: r.blindfoldProgress > 0.5, bandUp: r.bandUp, whiteK: r.white, sweepUp: r.sweepUp,
    eyes: r.eyes, leanAdd: r.leanAdd, tremble: r.tremble, armF: r.armF, armK: r.armK, pose: r.mode === "falling" ? (r.y > 40 ? "fall" : "stand") : "walk", rot: r.rot, fade: r.fade * 0.9, fogC: "#0b0d0f" };
};
const Glow: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => k <= 0.01 ? <>{children}</> : <g>{children}<g style={{ mixBlendMode: "screen" }} opacity={0.55 * k} filter="url(#fbloom)">{children}</g></g>;

/* ---------------------------------------------------------------- the film ---------------------------------------------------------------- */
export const FilmFrame: React.FC<{ t: number; f: number; debug?: boolean }> = ({ t, f, debug }) => {
  const cam = camAt(t), hw = W / 2 / cam.z + 400, hh = H / 2 / cam.z + 700;
  const inView = (x: number, y: number) => x > cam.x - hw && x < cam.x + hw && y > cam.y - hh && y < cam.y + hh + 600;
  const hero = heroAt(t);
  const rigs = MEMBERS.map((m) => ({ m, r: memberAt(m, t) })).filter(({ r }) => r.vis && inView(r.x, r.y));
  // per-instance z order (ties by id, so it never flickers); line members out of the door sort in with the yard
  const out = ({ m, r }: { m: { lane: string }; r: Rig }) => m.lane === "yard" || r.x > DOOR_X + 60;
  const byZ = (a: { m: { id: number }; r: Rig }, b: { m: { id: number }; r: Rig }) => b.r.z - a.r.z || a.m.id - b.m.id;
  const yard = rigs.filter(out).sort(byZ);
  const front = rigs.filter((e) => !out(e)).sort(byZ);
  // the machine: arms come down on whoever is under it
  let near = Infinity, headX = MACHINE_X;
  for (const { r } of [...front, { r: { x: hero.p.x } as Rig }]) { const dx = r.x - MACHINE_X; if (Math.abs(dx) < Math.abs(near)) { near = dx; headX = r.x + 6 * S0; } }
  const arms = Math.max(0, 1 - Math.abs(near + 30) / 70), flash = Math.max(0, 1 - Math.abs(near - 10) / 30);
  // parallax skyline: three layers, horizon follows the camera (and leaves the top of frame as it tilts down)
  const hz = H / 2 + (YG - 40 - cam.y) * cam.z - cam.tilt * 1700;
  const layer = (k: number, seed: number, h: number, c: string, beacons: number, tower?: number) => {
    const zz = lerp(1, cam.z, k) * 1.4;
    return <g transform={`translate(${W / 2 - cam.x * k * zz * 0.6} ${hz}) scale(${zz})`}><FarCity y={0} h={h} seed={seed} c={c} x0={-1400} x1={6400} f={f} beacons={beacons} tower={tower} /></g>;
  };
  // loose bands: his own, then persons 1 and 2
  const bands: React.ReactNode[] = [];
  const dropBand = (key: string, t0: number, from: P, s: number) => { const d = t - t0; if (d < 0) return; const tl = Math.min(d, 0.5), land = d > 0.5; const [x, y] = proj(from[0] + 60 * tl, land ? YG - 4 : Math.min(YG - 4, from[1] + 0.5 * 2300 * tl * tl), 0, cam);
    bands.push(<LooseBand key={key} x={x} y={y} s={s} r={land ? 2 : 20 + 300 * tl} open={land ? 1.6 : 1} />); };
  dropBand("h", HERO_BAND_OFF + PAUSE + 0.3, [HERO_STAND + 60, YG - 450 * S0], S0);
  [0, 1].forEach((k) => dropBand(`p${k}`, PT[k] + 0.6, [HERO_STAND - 110 - 40 * S0, YG - 470 * S0], S0));
  const heroHold = hero.holding && hero.hand ? <LooseBand x={hero.hand[0]} y={hero.hand[1]} s={S0} r={30} open={0.6} /> : null;
  const heroProps: WalkerProps = { ...hero.p, ...(() => { const [x, y] = proj(hero.p.x, YG, 0, cam); return { x, y }; })() };
  const turnSquash = hero.turn > 0 && hero.turn < 1 ? Math.max(0.15, Math.abs(Math.cos(hero.turn * Math.PI))) : 1;
  return (
    <g>
      <defs><filter id="fhalo" x="-60%" y="-30%" width="220%" height="160%"><feMorphology operator="dilate" radius={10} /><feGaussianBlur stdDeviation={10} /></filter><filter id="fbloom" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation={9} result="b1" /><feGaussianBlur in="SourceGraphic" stdDeviation={26} result="b2" /><feMerge><feMergeNode in="b2" /><feMergeNode in="b1" /></feMerge></filter>
        <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07080b" /><stop offset={c01(hz / H) * 0.8} stopColor="#1a1f26" /><stop offset={c01(hz / H)} stopColor="#46505a" /><stop offset={Math.min(1, c01(hz / H) + 0.04)} stopColor="#1b2026" /><stop offset="1" stopColor="#08090b" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#fsky)" />
      <Fog id="ff0" f={f} y0={hz - 420} y1={hz - 60} n={8} o={0.18} seed={3} />
      {layer(0.15, 41, 300, "#161b21", 0.4, 900)}
      {layer(0.35, 57, 200, "#1d232a", 0.3)}
      {layer(0.65, 63, 110, "#252c34", 0.2)}
      <Fog id="ff1" f={f * 1.3} y0={hz - 80} y1={hz + 60} n={10} o={0.3} seed={5} />
      <g transform={`translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
        <Block cam={cam} />
        <HeroRimLight id="fyard" color={SPOT} dir={[0, -1]} strength={0.28} width={4} ink={3}>
          <g>{yard.map(({ m, r }) => { const p = toProps(r, cam); return <g key={m.id}>{r.mode !== "falling" && <ellipse cx={p.x + 8 * p.s!} cy={p.y + 3} rx={70 * p.s!} ry={9 * p.s!} fill="#000" opacity={0.45} />}<Glow k={r.rimGlow}><Walker {...p} /></Glow></g>; })}</g>
        </HeroRimLight>
        <Factory f={f} arms={arms} flash={flash} headX={headX} />
        {LAMPS.map((x, i) => <Cone key={x} id={`fc${i}`} x={x} y0={ROOF + 70} y1={YG} bot={x === MACHINE_X ? 300 : 250} o={0.14} />)}
        {LAMPS.map((x, i) => <MotivatedLight key={x} id={`fl${i}`} x={x} y={ROOF + 80} color={SPOT} core={16} pool={150} intensity={0.85} />)}
        <MotivatedLight id="fred" x={MACHINE_X - 120} y={YG - 1000} color={RED9} core={0.01} pool={300} intensity={0.4 + 0.4 * flash} />
        <MotivatedLight id="fdoor" x={DOOR_X - 220} y={YG - 300} color={RED9} core={0.01} pool={420} intensity={0.3} />
        <HeroRimLight id="fline" color={SPOT} dir={[0, -1]} strength={0.32} width={4} ink={3}>
          <g>{front.map(({ m, r }) => { const p = toProps(r, cam); return <g key={m.id}>{r.mode !== "falling" && <ellipse cx={p.x + 8 * p.s!} cy={p.y + 3} rx={70 * p.s!} ry={9 * p.s!} fill="#000" opacity={0.5} />}<Glow k={r.rimGlow}><Walker {...p} /></Glow></g>; })}</g>
        </HeroRimLight>
        {bands}
        <ellipse cx={heroProps.x + 8 * S0} cy={heroProps.y + 3} rx={70 * S0} ry={9 * S0} fill="#000" opacity={0.55} />
        <g transform={`translate(${heroProps.x} 0) scale(${turnSquash} 1) translate(${-heroProps.x} 0)`}>
          <g opacity={0.75} filter="url(#fhalo)"><Walker {...heroProps} body="#000" head="#000" band={false} /></g>
          <HeroRimLight id="fhero" color={SPOT} dir={[0, -1]} strength={0.7} width={5} ink={4}><Glow k={1}><Walker {...heroProps} /></Glow></HeroRimLight>
        </g>
        {heroHold}
        <MotivatedLight id="fsky1" x={LEDGE_X - 600} y={YG - 900} color={SKY9} core={0.01} pool={900} intensity={0.16} />
        {debug && <g>
          <line x1={cam.x - hw} y1={DEATH_Y} x2={cam.x + hw} y2={DEATH_Y} stroke="#ff4ad2" strokeWidth={4 / cam.z} strokeDasharray={`${30 / cam.z} ${14 / cam.z}`} />
          <line x1={LEDGE_X} y1={YG - 3000} x2={LEDGE_X} y2={YG + 3000} stroke="#4aa8ff" strokeWidth={4 / cam.z} strokeDasharray={`${20 / cam.z} ${12 / cam.z}`} />
          {t > T.wave && <ellipse cx={HERO_STAND} cy={YG - 0} rx={(t - T.wave) * T.waveSpeed} ry={(t - T.wave) * T.waveSpeed * depthK(cam.tilt) / 0.8} fill="none" stroke="#ffd23a" strokeWidth={4 / cam.z} />}
          {[...yard, ...front].map(({ m, r }) => { const [x, y] = proj(r.x, r.y, r.z, cam); return <circle key={`d${m.id}`} cx={x} cy={y - 470 * r.s} r={7 / cam.z + 4} fill={MODE_C[r.mode]} />; })}
        </g>}
      </g>
      <rect width={W} height={H} fill="url(#fvig)" />
      <defs><radialGradient id="fvig" cx="0.5" cy="0.55" r="0.8"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient></defs>
      {/* fade to black at the very end */}
      <rect width={W} height={H} fill="#000" opacity={sm((t - (T.end - 1.0)) / 1.0)} />
      {debug && <g fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#fff">
        <rect x={20} y={1700} width={1040} height={200} fill="#000" opacity={0.6} />
        <text x={40} y={1750}>{`t ${t.toFixed(2)}s  cam ${cam.x.toFixed(0)},${cam.y.toFixed(0)} z${cam.z.toFixed(2)} tilt ${cam.tilt.toFixed(2)}`}</text>
        <text x={40} y={1800}>{`machine ${T_MACH.toFixed(2)}  door ${T_DOOR.toFixed(2)}  heroStand ${HERO_STAND.toFixed(0)} (ledge ${LEDGE_X})`}</text>
        <text x={600} y={1750}>{`sus ${suspicion(t).toFixed(2)}`}</text><rect x={760} y={1726} width={280 * suspicion(t)} height={26} fill="#ffd23a" />
        <text x={40} y={1850}>{`P1 ${PT[0].toFixed(2)}  P2 ${PT[1].toFixed(2)}  P3 ${PT[2].toFixed(2)}  wave ${T.wave}  drawn ${rigs.length}`}</text>
      </g>}
    </g>
  );
};
export const Day09Film: React.FC<{ debug?: boolean; from?: number }> = ({ debug = DEBUG_OVERLAY, from = 0 }) => {
  const frame = useCurrentFrame(), t = from + frame / FILM_FPS;
  return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision"><FilmFrame t={t} f={frame + from * 60} debug={debug} /></svg></AbsoluteFill>;
};
export const _unused = { rng, pMember, toWorld9 };
