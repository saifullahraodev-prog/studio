// Day 13 ("ADVANCE", rifle era) motion tests, silent, 30 fps timing (rendered at 60). f = frame in 30 fps units, t = seconds.
// Music grid: 128 BPM, one bar = 1.875 s; every shot cut lands on a bar line (pack v1).
//   hook  0-7.5 s, 4 bars, one beat per bar, hard cuts (we're LOSING):
//         1 wide field: our men charge into the wire, the MG cuts two of them down, a shell bursts behind
//         2 our trench: a shell lands on the parapet, sandbags fly, a man is thrown, the others duck
//         3 close: the young soldier pressed against the wall, hands over his helmet, shaking; dirt rains down
//         4 slow motion: the flag-bearer is hit, our red flag tips over and falls into the mud
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, rng } from "./kit";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { runCycle, runStride } from "./day04-cast";
import { Rifle11 } from "./day11-props";
import { CROUCH } from "./day11-cast";
import { Tracers } from "./day11-sets";
import { Soldier13, Flag13, HOLD_F, HOLD_B, KNEEL, BLOOD13, type Face13 } from "./day13-cast";
import { SetTrench13, TrenchLight13, SetField13, FieldLight13, Blast13, Rain13, ground13, surface13, NEST13_MUZZLE, NEST13_POS, T_FLOOR, T_TOP, FIRE13 } from "./day13-sets";

type P = [number, number]; type Arm = [P, P]; type Legs = { F: [P, P]; B: [P, P]; off: number }; type Cam = { s: number; cx: number; cy: number };
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const seg = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const ll = (a: Legs, b: Legs, k: number): Legs => ({ F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
const shake = (t: number, at: number, a: number, d = 0.3): P => { const k = t >= at ? Math.max(0, 1 - (t - at) / d) : 0; return [a * k * Math.sin(t * 93), a * k * Math.cos(t * 71)]; };
const STAND: Legs = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const BUCKLE: Legs = { F: [[72, -150], [12, -106]], B: [[58, -146], [-14, -108]], off: 106 };
export const BAR = 1.875;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">{children}</svg></AbsoluteFill>;
const LitC: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <Lit10 id={id} dir={[1, -0.5]} rim={FIRE13} shade="#1d2738" u={1 / s} rimS={0.5} shadeO={0.38} bloom={0.14}>{children}</Lit10>;
const Contact: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 70, o = 0.5 }) => <ellipse cx={x} cy={y + 6} rx={w} ry={w * 0.16} fill="#050407" opacity={o} />;
const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
/** real seconds -> story seconds through [real, story] key pairs */
const warp = (t: number, k: [number, number][]) => { for (let i = 1; i < k.length; i++) if (t <= k[i][0] || i === k.length - 1) { const [a0, b0] = k[i - 1], [a1, b1] = k[i]; return b0 + (b1 - b0) * ((t - a0) / (a1 - a0)); } return t; };

/** a hit and a crumple: jolt, knees buckle, the body goes down (dir -1 = falls back toward -x, away from a shot from the right) */
const crumple = (T: number, at: number, dir: 1 | -1, slow = 1) => {
  const u = (T - at) / slow, k1 = sm(c01(u / 0.1)), k2 = sm(c01((u - 0.08) / 0.3)), k3 = c01((u - 0.32) / 0.42);
  const bounce = k3 >= 1 ? 3 * Math.max(0, 1 - (u - 0.74) / 0.25) * Math.sin((u - 0.74) * 30) : 0;
  return { on: T >= at, k3, lean: 24 * k1 * (1 - k2) * -dir + 16 * k2 * -dir, legs: ll(STAND, BUCKLE, k2), rot: dir * (84 * k3 ** 1.5 + bounce),
    arms: [[[34, -360], [lerp(40, 70, k1), lerp(-300, -450, k1)]], [[-20, -360], [lerp(-20, -60, k1), lerp(-300, -440, k1)]]] as [Arm, Arm] };
};
const Spray: React.FC<{ x: number; y: number; t: number; at: number; dir?: number }> = ({ x, y, t, at, dir = -1 }) => {
  const u = t - at; if (u < 0 || u > 0.45) return null;
  return <g opacity={1 - u / 0.45}>{[[1, -0.6], [1.3, -0.1], [0.8, 0.3], [1.1, -1]].map(([vx, vy], k) => <circle key={k} cx={x + dir * vx * 260 * u} cy={y + vy * 160 * u + 600 * u * u} r={7 - k} fill={BLOOD13} />)}</g>;
};
/** a soldier who runs, is hit at `hitAt` and crumples; rifle drops beside him */
const RunnerDown: React.FC<{ id: string; x0: number; v: number; T: number; hitAt?: number; look: number; s: number; face?: Face13; kid?: boolean; gy: (x: number) => number }> = ({ id, x0, v, T, hitAt, look, s, face = "charge", kid, gy }) => {
  const runT = hitAt === undefined ? T : Math.min(T, hitAt), x = x0 + v * runT, y = gy(x), rc = runCycle(Math.max(0, x - x0) / runStride(0.85), 0.85);
  const c = hitAt === undefined ? null : crumple(T, hitAt, -1);
  if (!c || !c.on) return <g><Contact x={x} y={y} /><LitC id={id} s={s}><Soldier13 x={x} y={y} v={look} kid={kid} face={face} lean={rc.lean} legsCustom={rc.legs} footRoll armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} /></LitC></g>;
  return (
    <g>
      <Contact x={x - 200 * c.k3} y={y} w={lerp(70, 170, c.k3)} />
      <g transform={`translate(${x + 120 * c.k3} ${y - 6}) rotate(${-8 + 20 * c.k3})`}><Rifle11 x={0} y={0} s={0.95} /></g>
      <g transform={`rotate(${c.rot} ${x - 40} ${y})`}><LitC id={id} s={s}><Soldier13 x={x} y={y} v={look} kid={kid} face="pain" blood={1} lean={c.lean} legsCustom={c.legs} armF={c.arms[0]} armB={c.arms[1]} /></LitC></g>
      <Spray x={x} y={y - 330} t={T} at={hitAt!} />
    </g>
  );
};

/* ---------- beat 1: the wide field, the MG cuts the charge down ---------- */
const Beat1: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const cam: Cam = cl({ s: 0.52, cx: 1150, cy: 950 }, { s: 0.56, cx: 1260, cy: 960 }, sm(t / BAR));
  const gun = NEST13_MUZZLE(NEST13_POS[0], NEST13_POS[1] + 6, 1, 186), sk = shake(t, 0.35, 10, 0.4);
  return (
    <g transform={`translate(${sk[0]} ${sk[1]})`}>
      <SideCam {...cam}>
        <SetField13 f={f} tracers={false} />
        <Blast13 x={1700} y={ground13(1700)} k={(t - 0.3) / 1.6} s={1.1} seed={4} id="b1a" />
        <RunnerDown id="r1" x0={1000} v={560} T={t} hitAt={0.75} look={0} s={cam.s} gy={ground13} />
        <RunnerDown id="r2" x0={620} v={600} T={t} hitAt={1.2} look={1} s={cam.s} gy={ground13} />
        <RunnerDown id="r3" x0={160} v={620} T={t} look={2} s={cam.s} gy={ground13} face="fear" />
        <Tracers a={gun} b={[1300, ground13(1300) - 260]} f={f} n={6} w={7} seed={9} hit="none" />
        <Tracers a={gun} b={[900, ground13(900) - 20]} f={f + 5} n={4} w={7} seed={3} />
      </SideCam>
      <FieldLight13 f={f} />
      <Rain13 f={f} o={0.6} />
    </g>
  );
};

/* ---------- beat 2: the trench, a shell lands on the parapet ---------- */
const Beat2: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const HIT = 0.4, kb = (t - HIT) / 1.4, sk = shake(t, HIT, 26, 0.6), flash = t >= HIT ? Math.max(0, 1 - (t - HIT) / 0.18) : 0;
  const cam: Cam = { s: 1.04 + 0.06 * sm(seg(t, HIT, HIT + 0.2)), cx: 540, cy: 990 };
  // soldier A by the blast: blown backwards off his feet, the body turns in the air about the hips and lands flat on his back
  const u = t - HIT, fl = c01(u / 0.55), land = u > 0.55, after = Math.max(0, u - 0.55);
  const hipX = u < 0 ? 760 : land ? 400 - 30 * sm(c01(after / 0.35)) : lerp(760, 400, fl);
  const hipY = u < 0 ? T_FLOOR - 214 : land ? T_FLOOR - 46 - 18 * Math.abs(Math.sin(after * 14)) * Math.max(0, 1 - after / 0.3) : lerp(T_FLOOR - 214, T_FLOOR - 46, fl) - 230 * Math.sin(Math.PI * fl);
  const arot = u < 0 ? 0 : land ? -90 + 7 * Math.sin(after * 16) * Math.max(0, 1 - after / 0.35) : -90 * sm(fl) ** 0.8;
  const flop = sm(c01(after / 0.18));
  const aLegs: Legs = u < 0 ? STAND : { F: [lp([34, -100], [22, -108], flop), lp([44, 2], [30, 4], flop)], B: [lp([-4, -104], [-2, -106], flop), lp([12, 0], [8, 4], flop)], off: 0 };
  const aArmF: Arm = [lp([44, -380], [-36, -400], flop), lp([104, -420], [-40, -474], flop)], aArmB: Arm = [lp([30, -392], [-30, -404], flop), lp([84, -472], [-26, -480], flop)];
  // soldier B: ducks, hands on his helmet
  const dk = sm(seg(t, HIT + 0.05, HIT + 0.3)), DUCK_F: Arm = [[60, -430], [24, -506]], DUCK_B: Arm = [[50, -440], [-4, -508]];
  const r = rng(7);
  const bags = Array.from({ length: 5 }, () => [r() - 0.5, r(), r()]);
  return (
    <g transform={`translate(${sk[0]} ${sk[1]})`}>
      <SideCam {...cam}>
        <SetTrench13 f={f} />
        {/* soldier B, right of the blast */}
        <Contact x={960} y={T_FLOOR} />
        <LitC id="b2" s={cam.s}><Soldier13 x={960} y={T_FLOOR} v={1} face={t > HIT ? "fear" : "calm"} legsCustom={ll(STAND, CROUCH as Legs, dk) as never} lean={14 * dk}
          armF={t > HIT ? [lp(HOLD_F[0], DUCK_F[0], dk), lp(HOLD_F[1], DUCK_F[1], dk)] : HOLD_F} armB={t > HIT ? [lp(HOLD_B[0], DUCK_B[0], dk), lp(HOLD_B[1], DUCK_B[1], dk)] : HOLD_B}
          holdF={t > HIT ? undefined : <Rifle11 x={64} y={-318} r={-7} />} /></LitC>
        {t > HIT && <g transform={`translate(${900 - 60 * dk} ${T_FLOOR - 8}) rotate(${-4})`}><Rifle11 x={0} y={0} /></g>}
        {/* soldier A: his rifle spins away, he flies back and lands flat */}
        <Contact x={hipX - 90} y={T_FLOOR} w={lerp(60, 220, c01((hipY - (T_FLOOR - 300)) / 254))} o={0.25 + 0.25 * c01((hipY - (T_FLOOR - 300)) / 254)} />
        {u > 0 && (() => { const k = c01(u / 0.7), rx = lerp(820, 720, k), ry = lerp(T_FLOOR - 320, T_FLOOR - 10, k) - 300 * Math.sin(Math.PI * k); return <g transform={`translate(${rx} ${ry}) rotate(${-720 * k})`}><Rifle11 x={0} y={0} /></g>; })()}
        <g transform={`rotate(${arot} ${hipX} ${hipY})`}><LitC id="a2" s={cam.s}><Soldier13 x={hipX} y={hipY + 214} v={0} face={u > 0 ? "pain" : "calm"} blood={u > 0 ? 1 : 0}
          legsCustom={aLegs as never} armF={u > 0 ? aArmF : HOLD_F} armB={u > 0 ? aArmB : HOLD_B} holdF={u > 0 ? undefined : <Rifle11 x={64} y={-318} r={-7} />} /></LitC></g>
        {/* the shell on the parapet + sandbags flying */}
        <Blast13 x={700} y={T_TOP - 40} k={kb} s={1.05} seed={11} id="b2b" scorch={false} />
        {t > HIT && bags.map(([vx, vy, sp], i) => { const u = t - HIT, px = 700 + vx * 1400 * u, py = T_TOP - 60 - (700 + 500 * vy) * u + 1400 * u * u;
          return py < H ? <g key={i} transform={`translate(${px} ${py}) rotate(${u * 600 * (sp - 0.5)})`}><path d="M-52,22 Q-62,0 -52,-22 Q0,-30 52,-22 Q62,0 52,22 Q0,28 -52,22 Z" fill="#62666a" stroke="#121416" strokeWidth={4} /></g> : null; })}
      </SideCam>
      <TrenchLight13 f={f} flash={flash + (t > HIT ? 0.4 * Math.max(0, 1 - (t - HIT) / 1) : 0)} />
      {flash > 0 && <rect width={W} height={H} fill="#fff6e0" opacity={flash * 0.9} />}
    </g>
  );
};

/* ---------- beat 3: close on the young soldier, pressed against the wall, shaking ---------- */
const Beat3: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const KX = 560, cam: Cam = cl({ s: 1.9, cx: KX + 20, cy: T_FLOOR - 330 }, { s: 2.3, cx: KX + 30, cy: T_FLOOR - 400 }, sm(t / BAR));
  const jit = 2.4 * Math.sin(t * 80), DUCK_F: Arm = [[62, -424], [26, -504]], DUCK_B: Arm = [[52, -436], [-2, -506]];
  const boom = [0.5, 1.4], sk = boom.reduce((a, at) => { const q = shake(t, at, 9, 0.35); return [a[0] + q[0], a[1] + q[1]] as P; }, [0, 0] as P);
  const lit = boom.reduce((a, at) => a + (t >= at ? Math.max(0, 1 - (t - at) / 0.4) : 0), 0);
  const r = rng(21);
  return (
    <g transform={`translate(${sk[0]} ${sk[1]})`}>
      <SideCam {...cam}>
        <SetTrench13 f={f} />
        <Contact x={KX} y={T_FLOOR} w={90} />
        <LitC id="k3" s={cam.s}><Soldier13 x={KX + jit} y={T_FLOOR} kid face="fear" t={t * 1.4} legsCustom={CROUCH as never} lean={10} armF={DUCK_F} armB={DUCK_B} /></LitC>
        {/* dirt shaken loose from the parapet, raining down after each blast */}
        {boom.map((at, b) => t >= at ? Array.from({ length: 14 }).map((_, i) => { const x = KX - 260 + r() * 520, u = t - at - r() * 0.2, y = T_TOP + 40 + 900 * Math.max(0, u) * Math.max(0, u) * 2.2, k = 4 + r() * 8;
          return u > 0 && y < T_FLOOR ? <circle key={`${b}-${i}`} cx={x} cy={y} r={k} fill="#3b342c" stroke="#121416" strokeWidth={1.5} /> : null; }) : null)}
      </SideCam>
      <TrenchLight13 f={f} flash={0.6 * lit} />
    </g>
  );
};

/* ---------- beat 4: slow motion, the flag-bearer is hit and our flag falls into the mud ---------- */
const Beat4: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  // slow motion throughout; a hit-stop freeze on the hit; the flag tips, falls under gravity with the cloth streaming, and slams into the mud
  const HIT = 0.2, tt = t < HIT ? t : t < HIT + 0.09 ? HIT : t - 0.09;
  const BX = 260, by = surface13(BX), footX = BX + 100, footY = by;
  // the bearer: jolt, sag to his knees holding the pole, let go, topple forward reaching for it
  const jolt = sm(seg(tt, HIT, HIT + 0.08)) * (1 - sm(seg(tt, HIT + 0.1, HIT + 0.35))), kn = sm(seg(tt, HIT + 0.12, 0.72));
  const rel = sm(seg(tt, 0.78, 0.95)), top = sm(seg(tt, 0.85, 1.3)) ** 1.4, settle = tt > 1.3 ? 2 * Math.sin((tt - 1.3) * 26) * Math.max(0, 1 - (tt - 1.3) / 0.25) : 0;
  const CARRY_F: Arm = [[56, -345], [96, -390]], CARRY_B: Arm = [[44, -305], [94, -315]], REACH_F: Arm = [[62, -350], [126, -372]], REACH_B: Arm = [[40, -330], [100, -330]];
  const OVER_F: Arm = [[26, -474], [30, -596]], OVER_B: Arm = [[16, -468], [18, -588]], ov = sm(seg(tt, 1.0, 1.32));   // flat on his face, arms out ahead toward the flag
  const bLegs = ll(ll(STAND, KNEEL as Legs, kn), { F: [[26, -108], [30, 2]], B: [[-2, -106], [-6, 2]], off: 0 }, top), hit = tt >= HIT;
  // the flag: a little wobble back as he sags, then it goes over under gravity
  const FALL0 = 0.8, FALL1 = 1.44, fk = c01((tt - FALL0) / (FALL1 - FALL0)), landed = tt >= FALL1, ad = Math.max(0, tt - FALL1);
  const fr = tt < FALL0 ? -4 * Math.sin(Math.PI * seg(tt, 0.45, FALL0)) : landed ? 88 - 5 * Math.abs(Math.sin(ad * 18)) * Math.max(0, 1 - ad / 0.3) : 88 * fk * fk;
  const trail = landed ? 0.85 * (1 - sm(c01(ad / 0.1))) : 0.85 * sm(seg(fk, 0.25, 0.8)), flat = landed ? sm(c01(ad / 0.12)) : 0;
  const cam0: Cam = { s: 1.05, cx: BX + 160, cy: by - 330 }, camF: Cam = { s: 0.98, cx: BX + 330, cy: by - 250 }, camL: Cam = { s: 1.22, cx: BX + 400, cy: by - 130 };
  let cam = cl(cam0, { s: 1.22, cx: BX + 130, cy: by - 340 }, sm(seg(tt, HIT, HIT + 0.05)) * (1 - sm(seg(tt, HIT + 0.1, 0.6))));
  cam = cl(cam, camF, sm(seg(tt, 0.7, 1.3)));
  cam = cl(cam, camL, sm(seg(tt, FALL1 + 0.05, 1.85)));
  const sk = shake(tt, HIT, 12, 0.3), sk2 = shake(tt, FALL1, 16, 0.4), flash = hit ? Math.max(0, 1 - (tt - HIT) / 0.12) : 0;
  const r = rng(33), splash = Array.from({ length: 12 }, () => [r(), r(), r()]);
  return (
    <g transform={`translate(${sk[0] + sk2[0]} ${sk[1] + sk2[1]})`}>
      <SideCam {...cam}>
        <SetField13 f={f * 0.4} tracers={false} />
        <Flag13 x={footX} y={footY} r={fr} t={tt * (1.5 + 4 * fk * (landed ? 0 : 1))} wind={landed ? 0.05 : 1} trail={trail} flat={flat} mud={sm(c01(ad / 0.4))} />
        {/* mud thrown up where the pole and cloth slam down */}
        {landed && ad < 0.6 && splash.map(([a, b, c], k) => { const x0 = footX + 200 + a * 440, vx = (b - 0.5) * 240, vy = 260 + c * 380, px = x0 + vx * ad, py = footY - 6 - vy * ad + 1300 * ad * ad;
          return py < footY + 4 ? <circle key={k} cx={px} cy={py} r={5 + c * 7} fill="#3a332b" stroke="#121416" strokeWidth={1.6} /> : null; })}
        <Contact x={BX + 230 * top} y={by} w={lerp(70, 240, top)} />
        <g transform={`translate(0 ${-34 * top}) rotate(${84 * top + settle} ${BX + lerp(72, 0, top)} ${by})`}><LitC id="fb" s={cam.s}><Soldier13 x={BX} y={by} v={2} face={hit ? "pain" : "charge"} blood={hit ? 1 : 0}
          lean={-18 * jolt} legsCustom={bLegs as never}
          armF={hit ? [lp(lp(CARRY_F[0], REACH_F[0], rel), OVER_F[0], ov), lp(lp(CARRY_F[1], REACH_F[1], rel), OVER_F[1], ov)] : CARRY_F} armB={hit ? [lp(lp(CARRY_B[0], REACH_B[0], rel), OVER_B[0], ov), lp(lp(CARRY_B[1], REACH_B[1], rel), OVER_B[1], ov)] : CARRY_B} /></LitC></g>
        <Spray x={BX} y={by - 330} t={tt} at={HIT} />
        <Tracers a={NEST13_MUZZLE(NEST13_POS[0], NEST13_POS[1] + 6, 1, 186)} b={[BX + 10, by - 330]} f={f * 0.4} n={3} w={7} seed={5} hit="none" />
      </SideCam>
      <FieldLight13 f={f} />
      <Rain13 f={f * 0.4} o={0.7} />
      {flash > 0 && <rect width={W} height={H} fill="#fff1dc" opacity={0.5 * flash} />}
    </g>
  );
};

export const HOOK13_S = 4 * BAR;
const HookShot13: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, b = Math.min(3, Math.floor(t / BAR)), tb = t - b * BAR;
  return <Svg>{b === 0 ? <Beat1 t={tb} f={f} /> : b === 1 ? <Beat2 t={tb} f={f} /> : b === 2 ? <Beat3 t={tb} f={f} /> : <Beat4 t={tb} f={f} />}</Svg>;
};

export const D13M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "hook", frames: Math.round(HOOK13_S * 30), el: HookShot13 },
];
export const Day13Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2; const M = D13M[i]; return <M.el f={f} />; };
