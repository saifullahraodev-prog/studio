// Day 12 ("KEPT ME HUMAN") motion tests, silent, 30 fps timing (rendered at 60). f = frame in 30 fps units, t = seconds.
//   hook   0-3.75 s: he walks into the neon corridor, pistol up; two shots, two guards drop (a little red);
//          the runner at the far end flinches, turns and bolts; the camera tracks him side-on (owner 2026-12-26).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, Bubble } from "./kit";
import { Light } from "./day01-sets";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { runCycle, runStride } from "./day04-cast";
import { walk } from "./people";
import { SetCorridor12, CorridorLight12, F12, RIM12, SetHospital12, HospLook12, F_HR12, BED12, PENCIL12, Pencil12, DESK_TOP12 } from "./day12-sets";
import { Hero12, Guard12, Runner12, Wife12, Pistol12, Collar12, Puppy12, PuppyBox12, AIM1_F, AIM1_B, BLOOD12, COLLAR_RED } from "./day12-cast";

type P = [number, number]; type Arm = [P, P]; type Legs = { F: [P, P]; B: [P, P]; off: number }; type Cam = { s: number; cx: number; cy: number };
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const seg = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const ll = (a: Legs, b: Legs, k: number): Legs => ({ F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
const shake = (t: number, at: number, a: number, d = 0.3): P => { const k = t >= at ? Math.max(0, 1 - (t - at) / d) : 0; return [a * k * Math.sin(t * 93), a * k * Math.cos(t * 71)]; };
const STAND: Legs = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">{children}</svg></AbsoluteFill>;
const LitC: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <Lit10 id={id} dir={[1, -0.5]} {...RIM12} u={1 / s} rimS={0.55} shadeO={0.4} bloom={0.16}>{children}</Lit10>;
const Contact: React.FC<{ x: number; w?: number; o?: number }> = ({ x, w = 80, o = 0.5 }) => <ellipse cx={x} cy={F12 + 6} rx={w} ry={w * 0.16} fill="#050407" opacity={o} />;

/** a falling body: k 0..1 rotates the figure about its feet (backwards = away from the shooter), with a small hop */
const fallK = (t: number, at: number, d = 0.5) => { const k = seg(t, at, at + d); return { k, rot: 86 * k ** 1.7, hop: -26 * Math.sin(Math.PI * Math.min(1, k * 1.25)) * (k < 0.8 ? 1 : 0) }; };
/** a few red drops flying off a hit, then gone */
const Spray: React.FC<{ x: number; y: number; t: number; at: number; dir?: number }> = ({ x, y, t, at, dir = 1 }) => {
  const u = t - at; if (u < 0 || u > 0.45) return null;
  return <g opacity={1 - u / 0.45}>{[[1, -0.6], [1.3, -0.1], [0.8, 0.3], [1.1, -1]].map(([vx, vy], k) => { const px = x + dir * vx * 260 * u, py = y + vy * 160 * u + 600 * u * u; return <circle key={k} cx={px} cy={py} r={6 - k} fill={BLOOD12} />; })}</g>;
};
/** the tracer: a hot streak from the muzzle to the hit, one frame or two */
const Tracer12: React.FC<{ a: P; b: P; t: number; at: number }> = ({ a, b, t, at }) => {
  const u = (t - at) / 0.07; if (u < 0 || u > 1) return null;
  return <g opacity={1 - u}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#ffe3a0" strokeWidth={10} opacity={0.35} /><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff8e8" strokeWidth={3} /></g>;
};

/** real seconds -> story seconds through [real, story] key pairs (linear between; slower where story moves less) */
const warp = (t: number, k: [number, number][]) => { for (let i = 1; i < k.length; i++) if (t <= k[i][0] || i === k.length - 1) { const [a0, b0] = k[i - 1], [a1, b1] = k[i]; return b0 + (b1 - b0) * ((t - a0) / (a1 - a0)); } return t; };
/* ================= hook v2 (owner 2026-12-26: "not dramatic enough", falls stiff; 3 bars = 5.625 s) =================
   0.00 tight on his face in the dark, the neon flickers on
   0.45 shot 1 in slow motion (flash, smoke, a spinning casing, the camera punches in): the guard jolts, buckles, crumples
   1.2  a second guard bursts out of the door behind him: he turns, blocks, elbows him in the face, shoots him point-blank
   2.3  a third steps out ahead: without looking, he double-taps behind himself
   3.0  the runner screams and bolts; he turns and runs after him                                                      */
export const HOOK12_S = 5.625;
/** real time -> story time: slow motion (x0.35) over 0.5-1.0 s real */
const SLO0 = 0.5, SLO1 = 1.0, SLOK = 0.35;
const storyT = (t: number) => (t < SLO0 ? t : t < SLO1 ? SLO0 + SLOK * (t - SLO0) : SLO0 + SLOK * (SLO1 - SLO0) + (t - SLO1));
const BUCKLE: Legs = { F: [[72, -150], [12, -106]], B: [[58, -146], [-14, -108]], off: 106 };
/** a hit and a crumple: jolt back, knees buckle, the body goes down backwards (dir +1 = falls toward +x) */
const crumple = (T: number, at: number, dir: 1 | -1) => {
  const k1 = sm(seg(T, at, at + 0.1)), k2 = sm(seg(T, at + 0.08, at + 0.38)), k3 = seg(T, at + 0.32, at + 0.74);
  const bounce = k3 >= 1 ? 3 * Math.max(0, 1 - (T - at - 0.74) / 0.25) * Math.sin((T - at - 0.74) * 30) : 0;
  return { on: T >= at, k3, lean: -24 * k1 * (1 - k2) - 16 * k2, legs: ll(STAND, BUCKLE, k2), rot: dir * (84 * k3 ** 1.5 + bounce),
    arms: [[[34, -360], [lerp(40, 70, k1), lerp(-300, -450, k1)]], [[-20, -360], [lerp(-20, -60, k1), lerp(-300, -440, k1)]]] as [Arm, Arm] };
};
const Smoke12: React.FC<{ x: number; y: number; T: number; at: number }> = ({ x, y, T, at }) => {
  const u = T - at; if (u < 0 || u > 0.9) return null;
  return <g>{[0, 1, 2].map((k) => { const v = Math.max(0, u - k * 0.05); return <circle key={k} cx={x + 30 * v + k * 14} cy={y - 50 * v - k * 6} r={12 + 70 * v} fill="#cfc6dc" opacity={0.32 * (1 - u / 0.9)} />; })}</g>;
};
const Casing: React.FC<{ x: number; y: number; T: number; at: number; dir: number }> = ({ x, y, T, at, dir }) => {
  const u = T - at; if (u < 0 || u > 0.7) return null;
  const px = x - dir * 150 * u, py = y - 300 * u + 900 * u * u;
  return <rect x={px - 5} y={py - 2.5} width={10} height={5} rx={1.5} fill="#e2b84a" stroke="#121416" strokeWidth={1.4} transform={`rotate(${1100 * u} ${px} ${py})`} />;
};
const HookShot: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, T = storyT(t);
  const S1 = 0.55, S2 = 1.95, S3 = [2.6, 2.75];
  // him: stands at HX; faces right, turns left to meet guard 2 (1.4), keeps facing left for the double tap, turns back (3.2) and runs (3.4)
  const HX = 720, RGO = 3.3, HR = 520, hRun = T >= RGO, hx = hRun ? HX + HR * (T - RGO) : HX;
  const facingL = T >= 1.4 && T < 3.25;
  const hrc = runCycle(Math.max(0, T - RGO) * HR / runStride(0.9), 0.9), rk = sm(seg(T, RGO, RGO + 0.18));
  const READY_F: Arm = [[46, -330], [54, -412]], BLOCK_B: Arm = [[46, -372], [70, -440]], LOW_F: Arm = [[34, -300], [62, -312]];
  const ELBOW_F: Arm = [[78, -404], [16, -384]], PB_F: Arm = [[54, -352], [104, -352]], BEHIND_F: Arm = [[-40, -362], [-128, -364]];
  const RUN_F: Arm = [[54, -326], [100, -340]], RUN_B: Arm = [[-20, -320], [-40, -258]];
  const recoil = (at: number) => (T >= at ? Math.max(0, 1 - (T - at) / 0.12) : 0);
  const kick = (a: Arm, r: number, back = 1): Arm => [[a[0][0] - 6 * r * back, a[0][1] - 6 * r], [a[1][0] - 12 * r * back, a[1][1] - 14 * r]];
  let aF: Arm, aB: Arm, pr = 0;
  if (T < 0.42) { aF = READY_F; aB = [[30, -340], [44, -400]]; pr = -80; }
  else if (T < 1.4) { const k = sm(seg(T, 0.42, 0.52)); aF = kick([lp(READY_F[0], AIM1_F[0], k), lp(READY_F[1], AIM1_F[1], k)], recoil(S1)); aB = kick([lp([30, -340], AIM1_B[0], k), lp([44, -400], AIM1_B[1], k)], recoil(S1)); pr = lerp(-80, 0, k); }
  else if (T < 1.7) { aF = LOW_F; aB = BLOCK_B; pr = 10; }                                    // turned: block the swing
  else if (T < 1.9) { aF = ELBOW_F; aB = [[30, -340], [40, -380]]; pr = 170; }               // the elbow
  else if (T < 2.35) { aF = kick(PB_F, recoil(S2)); aB = [[20, -330], [30, -280]]; pr = 0; } // point-blank
  else if (T < 3.25) { const k = sm(seg(T, 2.35, 2.5)); aF = kick([lp(PB_F[0], BEHIND_F[0], k), lp(PB_F[1], BEHIND_F[1], k)], recoil(S3[0]) + recoil(S3[1]), -1); aB = [[20, -330], [30, -280]]; pr = lerp(0, 180, k); }
  else { aF = [lp(LOW_F[0], RUN_F[0], rk), lp(LOW_F[1], RUN_F[1], rk)]; aB = [lp([20, -330], RUN_B[0], rk), lp([30, -280], RUN_B[1], rk)]; pr = 0; }
  const hLegs: Legs = hRun ? ll(STAND, hrc.legs as Legs, rk) : facingL && T < 2.35 ? { F: [[30, -106], [44, 4]], B: [[-22, -106], [-40, 4]], off: 6 } : STAND;
  const sgn = facingL ? -1 : 1, hw = (b: P): P => [hx + sgn * b[0], F12 + b[1] - hLegs.off];
  const muzzleW = (): P => { const a = (pr * Math.PI) / 180; return hw([aF[1][0] + 58 * Math.cos(a) + 9 * Math.sin(a), aF[1][1] + 58 * Math.sin(a) - 9 * Math.cos(a)]); };
  const firing = [S1, S2, ...S3].map((at) => (T >= at && T < at + 0.05 ? 1 - (T - at) / 0.05 : 0)), fireNow = Math.max(...firing);
  // the guards
  const G1X = 1000, G2X0 = 300, G2X = 545, G3X = 1580;
  const c1 = crumple(T, S1, 1), c2 = crumple(T, S2, -1), c3 = crumple(T, S3[1], 1);
  const g2x = T < 1.15 ? G2X0 : lerp(G2X0, G2X, sm(seg(T, 1.15, 1.5))) - 40 * sm(seg(T, 1.72, 1.9));
  const g2rc = runCycle(Math.max(0, T - 1.15) * 800 / runStride(0.9), 0.9), g2Run = T >= 1.15 && T < 1.5;
  const g3x = T < 2.25 ? G3X - 40 : lerp(G3X - 40, G3X, sm(seg(T, 2.25, 2.45)));
  // the runner, far down the corridor: freezes, screams (3.0), bolts (3.15)
  const RX0 = 1850, RGO2 = 3.15, RV = 380, rRun = T >= RGO2, rx = rRun ? RX0 + RV * (T - RGO2) : RX0;
  const rrc = runCycle(Math.max(0, T - RGO2) * RV / runStride(0.95), 0.95), scream = T >= 2.95;
  // the camera: face close -> punch in on the first shot -> the fight behind -> wide for the double tap -> follow the chase
  const C_FACE: Cam = { s: 2.6, cx: HX + 40, cy: F12 - 420 }, C_S1: Cam = { s: 1.35, cx: 870, cy: F12 - 300 }, C_PUNCH: Cam = { s: 1.6, cx: 940, cy: F12 - 320 };
  const C_G2: Cam = { s: 1.35, cx: 640, cy: F12 - 300 }, C_G3: Cam = { s: 0.95, cx: 1180, cy: F12 - 340 }, C_RUN: Cam = { s: 0.9, cx: (hx + rx) / 2 + 30, cy: 1160 };
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  let cam = cl(C_FACE, C_S1, sm(seg(T, 0.38, 0.54)));
  cam = cl(cam, C_PUNCH, sm(seg(T, S1, S1 + 0.06)) * (1 - sm(seg(T, S1 + 0.12, 0.95))));
  cam = cl(cam, C_G2, sm(seg(T, 1.15, 1.4)));
  cam = cl(cam, C_G3, sm(seg(T, 2.25, 2.55)));
  cam = cl(cam, C_RUN, sm(seg(T, 2.95, 3.5)));
  const sk = [S1, S2, ...S3].reduce((a, at, n) => { const q = shake(T, at, n === 0 ? 14 : 8, 0.25); return [a[0] + q[0], a[1] + q[1]] as P; }, [0, 0] as P);
  // the lights come on: dark, flicker, on
  const dark = T < 0.06 ? 0.92 : T < 0.1 ? 0.35 : T < 0.16 ? 0.85 : T < 0.22 ? 0.25 : T < 0.3 ? 0.55 : 0.55 * (1 - sm(seg(T, 0.3, 0.42)));
  const GuardFig: React.FC<{ id: string; x: number; flip: boolean; c: ReturnType<typeof crumple>; arms?: [Arm, Arm]; legs?: Legs; lean?: number; gun?: React.ReactNode; face?: "calm" | "fury" }> = ({ id, x, flip, c, arms, legs, lean = 0, gun, face = "calm" }) => {
    const pv = x + (flip ? -1 : 1) * 40;
    return (
      <g>
        <Contact x={x + (c.rot > 0 ? 1 : -1) * 200 * c.k3} w={lerp(70, 170, c.k3)} />
        <g transform={`rotate(${c.rot} ${pv} ${F12})`}>
          <LitC id={id} s={cam.s}><Guard12 x={x} y={F12} flip={flip} face={c.on ? "pain" : face} blood={c.on ? 1 : 0} lean={c.on ? c.lean : lean}
            legsCustom={(c.on ? c.legs : legs ?? STAND) as never} armF={c.on ? c.arms[0] : arms?.[0]} armB={c.on ? c.arms[1] : arms?.[1]} holdF={c.on ? undefined : gun} /></LitC>
        </g>
      </g>
    );
  };
  return (
    <Svg>
      <g transform={`translate(${sk[0]} ${sk[1]})`}>
        <SideCam {...cam}>
          <SetCorridor12 f={f} />
          {/* guard 1 (ahead, facing him): hand inside the jacket */}
          <GuardFig id="g1" x={G1X} flip c={c1} arms={[[[22, -330], [14, -352]], [[-10, -300], [-14, -222]]]} />
          <Spray x={G1X} y={F12 - 330} t={T} at={S1} />
          {/* guard 3: steps out of the door ahead, raising his gun */}
          {T >= 2.2 && <GuardFig id="g3" x={g3x} flip c={c3} arms={[[[44, -340], [96, -360]], [[-10, -300], [-14, -222]]]} gun={<Pistol12 x={96} y={-360} />} />}
          <Spray x={G3X} y={F12 - 330} t={T} at={S3[1]} />
          {/* the runner */}
          <Contact x={rx} w={70} />
          <LitC id="hr" s={cam.s}><Runner12 x={rx} y={F12} flip={!rRun} face={scream ? "fear" : T >= S1 ? "fear" : "sneer"}
            lean={rRun ? rrc.lean + 6 : -6 * sm(seg(T, S1, S1 + 0.2))} legsCustom={(rRun ? ll(STAND, rrc.legs as Legs, sm(seg(T, RGO2, RGO2 + 0.12))) : STAND) as never} footRoll={rRun}
            armF={rRun ? [[30, -320], [64, -300]] : [[30, -340], [60, -420]]} armB={rRun ? [[-30, -320], [-60, -280]] : [[20, -340], [50, -410]]} /></LitC>
          {/* guard 2: bursts out of the door behind him, swings, eats the elbow, then the point-blank shot */}
          {T >= 1.1 && <GuardFig id="g2" x={g2x} flip={false} c={c2} face="fury" lean={g2Run ? g2rc.lean + 6 : T < 1.72 ? 10 : -14}
            legs={g2Run ? (g2rc.legs as Legs) : STAND} arms={T < 1.5 ? [[[40, -330], [70, -300]], [[-30, -330], [-60, -300]]] : T < 1.72 ? [[[30, -400], [90, -440]], [[-10, -340], [20, -300]]] : [[[20, -380], [10, -440]], [[-10, -340], [-30, -410]]]} />}
          <Spray x={G2X - 40} y={F12 - 330} t={T} at={S2} dir={-1} />
          {/* him */}
          <Contact x={hx} w={80} />
          <LitC id="hh" s={cam.s}><Hero12 x={hx} y={F12} flip={facingL} face={T < 0.42 ? "cold" : "fury"} lean={hRun ? (hrc.lean + 4) * rk : T >= 1.7 && T < 1.9 ? 12 : 0} footRoll={hRun}
            legsCustom={hLegs as never} armF={aF} armB={aB} holdF={<Pistol12 x={aF[1][0]} y={aF[1][1]} r={pr} fire={fireNow} />} /></LitC>
          {/* shot effects */}
          {[S1, S2, ...S3].map((at, n) => { const m = T >= at && T < at + 0.9 ? muzzleW() : null; return m && <g key={n}><Smoke12 x={m[0]} y={m[1]} T={T} at={at} /><Casing x={m[0] - sgn * 40} y={m[1] - 6} T={T} at={at} dir={sgn} /></g>; })}
          <Tracer12 a={muzzleW()} b={[G1X + 4, F12 - 330]} t={T} at={S1} />
          <Tracer12 a={muzzleW()} b={[G3X, F12 - 330]} t={T} at={S3[0]} /><Tracer12 a={muzzleW()} b={[G3X, F12 - 320]} t={T} at={S3[1]} />
          {fireNow > 0 && <Light id="mf" x={muzzleW()[0]} y={muzzleW()[1]} rx={620} ry={620} c="#ffd27a" o={0.7 * fireNow} />}
        </SideCam>
      </g>
      <CorridorLight12 f={f} />
      {/* the first shot's white punch + slow-motion bars */}
      <rect width={W} height={H} fill="#fff6e0" opacity={T >= S1 && T < S1 + 0.035 ? 0.3 * (1 - (T - S1) / 0.035) : 0} />
      <rect width={W} height={H} fill="#000" opacity={dark} />
    </Svg>
  );
};

/* ================= chase (owner 2026-12-26: short, 2 bars = 3.75 s), continuous from the hook's last frame =================
   0.0  both running; a guard blocks his way -> 0.55 he grabs him and throws him over his shoulder (lands 1.1)
   1.2  another runs at him from ahead -> 1.55 shot, he crumples
   2.45 the camera pulls wide: the runner far down at the dead end; he aims... 2.6 *click*, empty (the slide locks back)
   2.95 he drops the pistol and runs on                                                                                    */
export const CHASE12_S = 4.15;
/** owner 2026-12-26: the throw was rushed. Story 0.45-1.25 (grab, throw, land) now plays over 1.2 s real (+0.4 s) */
const CHASE_WARP: [number, number][] = [[0, 0], [0.45, 0.45], [1.65, 1.25], [4.15, 3.75]];
const ChaseShot: React.FC<{ f: number }> = ({ f }) => {
  const T = warp(f / 30, CHASE_WARP);
  const HV = 460, P0 = 1760;
  // his x: run 0-0.5, plant for the throw + the shot (0.5-1.8), run 1.8-2.45, stop + aim (2.45-3.0), run 3.0-
  const hxAt = (tt: number) => { let x = P0 + HV * Math.min(tt, 0.5) - 0; if (tt > 1.8) x += HV * (Math.min(tt, 2.45) - 1.8); if (tt > 3.0) x += HV * (tt - 3.0); return x; };
  const hx = hxAt(T), running = T < 0.5 || (T >= 1.8 && T < 2.45) || T >= 3.0;
  const dist = (tt: number) => hxAt(tt) - P0, hrc = runCycle(dist(T) / runStride(0.9), 0.9);
  const legs: Legs = running ? (hrc.legs as Legs) : { F: [[30, -106], [48, 4]], B: [[-22, -106], [-40, 4]], off: 6 };
  // the runner: still running away, at the far end by the click
  const rx = 2667 + 380 * T, rrc = runCycle((380 * T) / runStride(0.95), 0.95);
  // guard 4: blocks the way, grabbed (0.55), thrown over (0.6-1.1) to land behind him
  // the shoulder throw (owner round 2: "the arc looks wrong, the landing is weak"): he turns his back into him, loads him on
  // his shoulder, bows forward; the guard's hip circles up and over the shoulder, feet over the top, slowly at first, then
  // gravity takes over and he slams down flat on his back in front of him, head by his feet (rot 0 -> -270)
  const G4X = 2100, HXT = hxAt(0.6), TH0 = 0.58, TH1 = 1.12, thr = seg(T, TH0, TH1);
  const thrU = thr < 0.55 ? 0.45 * (thr / 0.55) : 0.45 + 0.55 * ((thr - 0.55) / 0.45) ** 2;
  const TK: [number, number, number, number][] = [[0, 110, -214, 0], [0.2, 60, -330, -40], [0.45, -10, -470, -150], [0.7, -150, -380, -225], [0.9, -205, -130, -262], [1, -215, -46, -270]];
  const tk = (u: number) => { for (let i = 1; i < TK.length; i++) if (u <= TK[i][0]) { const a = TK[i - 1], b = TK[i], k = (u - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; } return TK[TK.length - 1].slice(1); };
  const landed = T >= TH1, bnc = landed ? -16 * Math.max(0, 1 - (T - TH1) / 0.3) * Math.abs(Math.sin((T - TH1) * 22)) : 0;
  const [tdx, tdy, trot] = T < TH0 ? [lerp(G4X - HXT, 110, sm(seg(T, 0.45, TH0))), -214, 0] : tk(thrU);
  const g4hip: P = [HXT + tdx, F12 + tdy + bnc], g4rot = trot;
  const g4chest: P = [g4hip[0] + 130 * Math.sin((g4rot * Math.PI) / 180), g4hip[1] - 130 * Math.cos((g4rot * Math.PI) / 180)];
  const g4p: P = [g4hip[0], g4hip[1] + 214];
  const throwing = T >= 0.5 && T < 1.2, thrFlip = T >= 0.56 && T < 1.2;
  // guard 5: runs in from ahead (1.2), shot (1.55)
  const S5 = 1.55, g5x = T < 1.2 ? 2560 : lerp(2560, 2340, sm(seg(T, 1.2, 1.55))), c5 = crumple(T, S5, 1);
  const g5rc = runCycle(Math.max(0, T - 1.2) * 600 / runStride(0.9), 0.9), g5Run = T >= 1.2 && T < S5;
  // his arms
  const GRAB_F: Arm = [[60, -380], [106, -404]], GRAB_B: Arm = [[50, -390], [96, -420]], OVER_F: Arm = [[10, -440], [-40, -470]], OVER_B: Arm = [[20, -430], [-30, -460]];
  const RUN_F: Arm = [[54, -326], [100, -340]], RUN_B: Arm = [[-20, -320], [-40, -258]];
  const rec = (at: number) => (T >= at ? Math.max(0, 1 - (T - at) / 0.12) : 0);
  let aF: Arm = RUN_F, aB: Arm = RUN_B, lean = running ? hrc.lean + 6 : 0, gunOn = true;
  if (throwing) {
    // he pulls in, turns his back into him and bows: lean back on the load, then forward into the slam
    lean = T < TH0 ? 6 : lerp(-6, 0, sm(seg(thr, 0, 0.3))) + 38 * sm(seg(thr, 0.35, 1)) - 14 * sm(seg(T, TH1 + 0.02, 1.2));
    // both hands stay on him (his chest / collar), within reach of the shoulder
    const sx = thrFlip ? -1 : 1, rel: P = [sx * (g4chest[0] - HXT), g4chest[1] - F12];
    const unlean = (v: P): P => { const a = (-lean * Math.PI) / 180, d: P = [v[0], v[1] + 214]; return [d[0] * Math.cos(a) - d[1] * Math.sin(a), d[0] * Math.sin(a) + d[1] * Math.cos(a) - 214]; };
    const SH: P = [8, -372], tg = unlean(rel), dv: P = [tg[0] - SH[0], tg[1] - SH[1]], L = Math.hypot(dv[0], dv[1]), R = Math.min(L, 150);
    const hand: P = [SH[0] + (dv[0] / (L || 1)) * R, SH[1] + (dv[1] / (L || 1)) * R], elb: P = [(SH[0] + hand[0]) / 2 + 10, (SH[1] + hand[1]) / 2 + 30];
    const release = sm(seg(T, TH1, 1.2));
    aF = [lp(elb, GRAB_F[0], release * 0), lp(hand, [hand[0] + 20, hand[1] + 40], release)]; aB = [[elb[0] - 8, elb[1] + 6], [hand[0] - 12, hand[1] + 10]];
  }
  else if (T >= 1.2 && T < 1.8) { const k = sm(seg(T, 1.2, 1.35)); aF = [lp(OVER_F[0], AIM1_F[0], k), [AIM1_F[1][0] - 12 * rec(S5), AIM1_F[1][1] - 14 * rec(S5)]]; aB = [lp(OVER_B[0], AIM1_B[0], k), lp(OVER_B[1], AIM1_B[1], k)]; lean = 0; }
  else if (T >= 2.45 && T < 3.0) { aF = AIM1_F; aB = AIM1_B; lean = 0; }
  const dropping = T >= 2.95, gunHand: P = aF[1];
  if (dropping) gunOn = false;
  const click = T >= 2.6, clickJolt = T >= 2.6 && T < 2.7 ? 1 - (T - 2.6) / 0.1 : 0;
  // the dropped pistol: falls from his hand, bounces once, lies
  const dk = seg(T, 2.95, 3.3), dropP: P = [hxAt(2.95) + AIM1_F[1][0] + 10 * dk, lerp(F12 + AIM1_F[1][1], F12 - 6, dk * dk)];
  const fire5 = T >= S5 && T < S5 + 0.05 ? 1 - (T - S5) / 0.05 : 0;
  const muzzle: P = [hx + AIM1_F[1][0] + 58, F12 + AIM1_F[1][1] - 9 - legs.off];
  // the camera
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  const follow: Cam = { s: 0.9, cx: (hx + Math.min(rx, hx + 900)) / 2 + 30, cy: 1160 };
  let cam = cl({ s: 0.9, cx: (1760 + 2667) / 2 + 30, cy: 1160 }, { s: 1.25, cx: hxAt(0.6) - 40, cy: F12 - 320 }, sm(seg(T, 0.3, 0.6)));
  cam = cl(cam, { s: 1.1, cx: hx + 220, cy: F12 - 320 }, sm(seg(T, 1.15, 1.35)));
  cam = cl(cam, follow, sm(seg(T, 1.8, 2.2)));
  cam = cl(cam, { s: 0.62, cx: (hx + rx) / 2, cy: 1180 }, sm(seg(T, 2.3, 2.5)));
  cam = cl(cam, { s: 2.3, cx: hx + AIM1_F[1][0] + 20, cy: F12 + AIM1_F[1][1] }, sm(seg(T, 2.62, 2.72)) * (1 - sm(seg(T, 3.0, 3.15))));
  cam = cl(cam, { s: 0.95, cx: hx + 260, cy: 1160 }, sm(seg(T, 3.05, 3.4)));
  const sk = add2(shake(T, TH1, 20, 0.35), shake(T, S5, 8, 0.22));
  return (
    <Svg>
      <g transform={`translate(${sk[0]} ${sk[1]})`}>
        <SideCam {...cam}>
          <SetCorridor12 f={f + 169} />
          {/* guard 4, thrown */}
          <Contact x={landed ? g4hip[0] + 110 : g4hip[0]} w={landed ? 190 : lerp(70, 40, sm(thr))} o={landed ? 0.55 : 0.3} />
          <g transform={`rotate(${g4rot} ${g4hip[0]} ${g4hip[1]})`}>
            <LitC id="g4" s={cam.s}><Guard12 x={g4p[0]} y={g4p[1]} flip face={T >= 0.55 ? "pain" : "fury"}
              legsCustom={(T >= TH0 && !landed ? { F: [[34, -120], [60, -24]], B: [[-6, -118], [20, -14]], off: 0 } : STAND) as never}
              armF={T < 0.55 ? [[40, -340], [86, -370]] : landed ? [[30, -380], [lerp(60, 40, seg(T, TH1, 1.4)), lerp(-470, -420, seg(T, TH1, 1.4))]] : [[30, -380], [50, -460]]}
              armB={T < 0.55 ? [[-20, -330], [10, -380]] : landed ? [[-10, -380], [-30, -440]] : [[-10, -380], [-20, -460]]} /></LitC>
          </g>
          {/* the slam: a hard dust burst along the floor + short impact strokes */}
          {landed && T < 1.75 && <g opacity={1 - seg(T, TH1, 1.75)}>{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={g4hip[0] - 200 + k * 90 + (k < 3 ? -1 : 1) * 160 * (T - TH1)} cy={F12 - 14 - 50 * (T - TH1)} r={36 + 120 * (T - TH1)} fill="#8c8496" opacity={0.26} filter="url(#c12rb)" />)}</g>}
          {landed && T < TH1 + 0.12 && <g opacity={1 - seg(T, TH1, TH1 + 0.12)} stroke="#f4eefc" strokeWidth={5} strokeLinecap="round">{[-150, -60, 40, 140, 220].map((d, k) => <line key={k} x1={g4hip[0] + d} y1={F12 - 40} x2={g4hip[0] + d * 1.3} y2={F12 - 80 - (k % 2) * 30} />)}</g>}
          {/* guard 5 */}
          <g>
            <Contact x={g5x + 200 * c5.k3} w={lerp(70, 170, c5.k3)} />
            <g transform={`rotate(${c5.rot} ${g5x - 40} ${F12})`}>
              <LitC id="g5" s={cam.s}><Guard12 x={g5x} y={F12} flip face={c5.on ? "pain" : "fury"} blood={c5.on ? 1 : 0} lean={c5.on ? c5.lean : g5Run ? g5rc.lean + 6 : 0}
                legsCustom={(c5.on ? c5.legs : g5Run ? g5rc.legs : STAND) as never} armF={c5.on ? c5.arms[0] : [[40, -330], [70, -300]]} armB={c5.on ? c5.arms[1] : [[-30, -330], [-60, -300]]} /></LitC>
            </g>
            <Spray x={g5x} y={F12 - 330} t={T} at={S5} />
          </g>
          {/* the runner */}
          <Contact x={rx} w={70} />
          <LitC id="cr" s={cam.s}><Runner12 x={rx} y={F12} face="fear" lean={rrc.lean + 6} legsCustom={rrc.legs as never} footRoll armF={[[30, -320], [64, -300]]} armB={[[-30, -320], [-60, -280]]} /></LitC>
          {/* him */}
          <Contact x={hx} w={80} />
          <LitC id="ch" s={cam.s}><Hero12 x={hx} y={F12} flip={thrFlip} face={click && T < 3.0 ? "cold" : "fury"} lean={lean} footRoll={running} legsCustom={legs as never} armF={aF} armB={aB}
            holdF={gunOn ? <Pistol12 x={gunHand[0]} y={gunHand[1] + 3 * clickJolt} fire={fire5} open={click} /> : undefined} /></LitC>
          {dropping && <Pistol12 x={dropP[0]} y={dropP[1]} r={lerp(0, 160, dk) + (dk >= 1 ? 0 : 0)} open />}
          <Tracer12 a={muzzle} b={[g5x, F12 - 330]} t={T} at={S5} />
          {fire5 > 0 && <Light id="cmf" x={muzzle[0]} y={muzzle[1]} rx={560} ry={560} c="#ffd27a" o={0.6 * fire5} />}
          {/* "click": a tiny white tick by the hammer, no text */}
          {T >= 2.6 && T < 2.85 && <g opacity={1 - seg(T, 2.6, 2.85)}>{[[-10, -24], [6, -30], [20, -22]].map(([dx, dy], k) => <line key={k} x1={hx + AIM1_F[1][0] + 4 + dx * 0.4} y1={F12 + AIM1_F[1][1] - 18 + dy * 0.3} x2={hx + AIM1_F[1][0] + 4 + dx} y2={F12 + AIM1_F[1][1] - 18 + dy} stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />)}</g>}
        </SideCam>
      </g>
      <CorridorLight12 f={f + 169} />
    </Svg>
  );
};
const add2 = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];

/* ================= pile-on + into the memory (3 bars = 5.625 s), continuous from the chase =================
   0.25 the side door behind him bursts open; five guards pour out
   0.55 he turns, 0.85 one punch lands; 1.0-1.25 they grab both arms, one tackles; 1.3-1.8 he is driven down onto his back
   2.2  the runner strolls back, crouches by his head (2.7), dangles + twirls the red collar over his face
   2.9-4.4 bubble: "All this... for a stupid dog?"   4.4- push in on his eye, 4.9- soft warm white (into the flashback) */
export const PILE12_S = 7.5;
/** owner 2026-12-26: "a little too fast". Story 0.5-2.0 (punch, grab, takedown) over 2.3 s real; the runner + bubble (2.0-4.4) over 3.1 s; the push 4.4-5.625 over 1.6 s */
const PILE_WARP: [number, number][] = [[0, 0], [0.5, 0.5], [2.8, 2.0], [5.9, 4.4], [7.5, 5.625]];
const KNEEL12: Legs = { F: [[96, -196], [72, -100]], B: [[-30, -104], [-122, -96]], off: 100 };
let TILT12 = 0;
export const setTilt12 = (v: number) => { TILT12 = v; };
const PileShot: React.FC<{ f: number; tilt?: number; look?: number }> = ({ f, tilt, look }) => {
  const LK = look !== undefined, L = look ?? 0, T = LK ? 4.3 : warp(f / 30, PILE_WARP); if (tilt !== undefined) TILT12 = tilt;
  const HX = 2772, hx = T < 0.3 ? 2634 + 460 * T : HX;
  const hrc = runCycle((Math.min(T, 0.3) * 460 + 1534) / runStride(0.9), 0.9);
  const turned = T >= 0.55, fallK = seg(T, 1.3, 1.8), fall = 90 * fallK ** 1.4, down = T >= 1.8;
  const bounce = T >= 1.8 && T < 2.1 ? 3 * Math.sin((T - 1.8) * 40) * (1 - (T - 1.8) / 0.3) : 0;
  // the guards: [door exit time, target x, ends facing left?, role]
  const DOOR = 2380, GV = 700;
  // tx = where he grabs him standing, px = where he pins him once he is down (on his legs / chest / shoulder)
  type Gd = { t0: number; tx: number; px: number; flipEnd: boolean; role: "punched" | "armF" | "armB" | "chest" | "gun" };
  const GS: Gd[] = [
    { t0: 0.3, tx: HX - 130, px: HX + 40, flipEnd: false, role: "punched" }, { t0: 0.5, tx: HX - 95, px: HX + 230, flipEnd: false, role: "armF" },
    { t0: 0.62, tx: HX + 110, px: HX + 330, flipEnd: true, role: "chest" }, { t0: 0.74, tx: HX + 160, px: HX + 120, flipEnd: true, role: "armB" }, { t0: 0.88, tx: HX - 270, px: HX - 190, flipEnd: false, role: "gun" },
  ];
  const gx = (g: Gd) => { const ta = g.t0 + Math.abs(g.tx - DOOR) / GV; const x = T < g.t0 ? DOOR : T < ta ? DOOR + Math.sign(g.tx - DOOR) * GV * (T - g.t0) : g.tx; return lerp(x, g.px, sm(seg(T, 1.35, 1.85))); };
  const sideOpen = sm(seg(T, 0.22, 0.34));
  // the runner: strolls in from the right (2.2-2.7), crouches (2.7-2.95), the collar dangles + twirls
  const RXC = HX + 640, rx = T < 2.2 ? HX + 1300 : lerp(HX + 1300, RXC, sm(seg(T, 2.2, 2.75))), rph = Math.max(0, T - 2.2) * 6;
  const crouch = sm(seg(T, 2.7, 2.95)), rwk = walk(rph, 0.7);
  const rLegs: Legs = crouch > 0 ? ll(STAND, KNEEL12, crouch) : T < 2.75 ? (rwk.legs as Legs) : STAND;
  const rHandB: P = [lerp(60, 150, crouch), lerp(-330, -300, crouch)];
  const twirl = Math.sin(((LK ? 4.3 + L : T) - 2.95) * 5) * 18 * sm(seg(T, 2.95, 3.2));
  const handW: P = [rx - rHandB[0], F12 + rHandB[1] + rLegs.off];
  // the camera
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  let cam = cl({ s: 0.95, cx: hx + 260, cy: 1160 }, { s: 0.8, cx: 2640, cy: 1180 }, sm(seg(T, 0.2, 0.45)));
  cam = cl(cam, { s: 1.2, cx: 2740, cy: F12 - 300 }, sm(seg(T, 0.75, 0.95)));
  cam = cl(cam, { s: 0.95, cx: 3050, cy: F12 - 260 }, sm(seg(T, 1.5, 2.0)));
  cam = cl(cam, { s: 1.35, cx: HX + 470, cy: F12 - 200 }, sm(seg(T, 2.9, 4.4)));
  const EYE: P = [HX + 444, F12 - 24];
  cam = cl(cam, { s: 7, cx: EYE[0], cy: EYE[1] }, sm(seg(T, 4.4, 5.5)) ** 1.5);
  const sk = add2(shake(T, 0.85, 9, 0.2), shake(T, 1.8, 15, 0.3));
  const scr = (p: P): P => [W / 2 + cam.s * (p[0] - cam.cx) + sk[0], H / 2 + cam.s * (p[1] - cam.cy) + sk[1]];
  // his pose
  const PUNCH: Arm = [[70, -372], [146, -384]], GRD: Arm = [[30, -330], [56, -380]];
  const aF: Arm = T < 0.3 ? [[54, -326], [100, -340]] : T < 0.75 ? GRD : T < 1.0 ? PUNCH : down ? [[10, -300], [14, -226]] : [[40, -330], [70, -300]];
  const aB: Arm = T < 0.3 ? [[-20, -320], [-40, -258]] : T < 1.0 ? [[30, -330], [56, -380]] : down ? [[-8, -300], [-10, -226]] : [[-30, -330], [-60, -300]];
  const hLegs: Legs = T < 0.3 ? (hrc.legs as Legs) : down ? { F: [[10, -106], [16, 4]], B: [[-6, -106], [-12, 4]], off: 0 } : { F: [[34, -106], [50, 4]], B: [[-24, -106], [-44, 4]], off: 6 };
  const hFace = LK ? (L < 0.4 ? "soft" : "cold") : T < 1.3 ? "fury" : T < 2.1 ? "pain" : T < 4.4 ? "cold" : "soft";
  const white = LK ? 0 : sm(seg(T, 4.9, 5.6));
  // THE LOOK (owner plan 2026-12-26): hard cut from the white to his eye, wet -> cold; pull back: the runner still dangling the collar; close on his fist closing
  const HAND: P = [HX + 226, F12 - 44];
  // hard cuts: 0-0.75 his eye (the frame turned so his face reads upright), 0.75-1.25 wide on the runner + the collar, 1.25- his fist
  const shot = !LK ? -1 : L < 0.75 ? 0 : L < 1.25 ? 1 : 2;
  if (shot === 0) cam = { s: lerp(5.2, 6.2, L / 0.75), cx: EYE[0] - 6, cy: EYE[1] - 4 };
  if (shot === 1) cam = { s: lerp(1.35, 1.5, (L - 0.75) / 0.5), cx: HX + 430, cy: F12 - 230 };
  if (shot === 2) cam = { s: lerp(3.6, 4.2, (L - 1.25) / 0.625), cx: HAND[0] + 20, cy: HAND[1] - 60 };
  const camRot = shot === 0 ? -90 : 0;
  const fist = LK ? sm(seg(L, 1.4, 1.7)) : 0;
  const guard = (g: Gd, i: number) => {
    const x = gx(g), arrived = T >= g.t0 + Math.abs(g.tx - DOOR) / GV, running = T >= g.t0 && !arrived;
    const rc = runCycle(Math.max(0, T - g.t0) * GV / runStride(0.9), 0.9), flip = arrived ? g.flipEnd : g.tx < DOOR;
    let legs: Legs = running ? (rc.legs as Legs) : STAND, lean = running ? rc.lean + 6 : 0, arms: [Arm, Arm] = [[[40, -330], [70, -300]], [[-30, -330], [-60, -300]]], dx = 0, face: "calm" | "fury" | "pain" = "fury", gun: React.ReactNode;
    if (arrived) {
      if (g.role === "punched") { const k = sm(seg(T, 0.85, 1.05)); lean = -22 * k * (1 - sm(seg(T, 1.3, 1.6))); dx = -50 * k; face = T >= 0.85 && T < 1.4 ? "pain" : "fury"; if (T >= 1.3) { const d = sm(seg(T, 1.3, 1.8)); legs = ll(STAND, KNEEL12, d); lean = lerp(0, 30, d); arms = [[[60, -280], [116, -132]], [[40, -290], [100, -140]]]; dx = -50 * (1 - d); } }
      if (g.role === "armF" || g.role === "armB" || g.role === "chest") { const k = sm(seg(T, 1.0, 1.2)); arms = [[[50, -340], [lerp(80, 110, k), lerp(-320, -360, k)]], [[30, -330], [lerp(60, 96, k), lerp(-300, -350, k)]]]; lean = 10 * k;
        if (T >= 1.3) { const d = sm(seg(T, 1.3, 1.8)); legs = ll(STAND, KNEEL12, d); lean = lerp(10, 30, d); arms = [[[50, -290], [lerp(110, 116, d), lerp(-340, -132, d)]], [[30, -290], [lerp(96, 100, d), lerp(-330, -140, d)]]]; } }
      if (g.role === "gun") { arms = [[[50, -330], [96, -300]], [[30, -330], [86, -296]]]; gun = <Pistol12 x={96} y={-300} r={lerp(0, 32, sm(seg(T, 1.4, 1.9)))} />; face = "calm"; }
    }
    return (
      <g key={i}>
        <Contact x={x + dx} w={70} />
        <LitC id={`pg${i}`} s={cam.s}><Guard12 x={x + dx} y={F12} flip={flip} face={face} lean={lean} legsCustom={legs as never} footRoll={running} armF={arms[0]} armB={arms[1]} holdF={gun} /></LitC>
      </g>
    );
  };
  const back = GS.filter((g) => g.role === "gun" || g.role === "armB"), front = GS.filter((g) => !(g.role === "gun" || g.role === "armB"));
  return (
    <Svg>
      <g transform={`translate(${sk[0]} ${sk[1]}) rotate(${camRot} ${W / 2} ${H / 2})`}>
        <SideCam {...cam}>
          <SetCorridor12 f={f + 293} sideOpen={sideOpen} />
          {back.map((g) => guard(g, GS.indexOf(g)))}
          {/* him: turned to meet them, driven down onto his back (rotation about his feet: the head goes toward the runner) */}
          <Contact x={hx + 240 * fallK} w={lerp(80, 260, fallK)} o={0.55} />
          <g transform={`translate(0 ${-30 * fallK}) rotate(${fall + bounce} ${hx} ${F12})`}>
            <LitC id="ph" s={cam.s}><Hero12 x={hx} y={F12} flip={turned} face={hFace} lean={T < 0.3 ? hrc.lean + 6 : T >= 0.85 && T < 1.0 ? 10 : T >= 1.3 && !down ? -14 * fallK : 0}
              tilt={0} footRoll={T < 0.3} legsCustom={hLegs as never} armF={aF} armB={aB} eye={T >= 4.4 ? "soft" : LK && L < 0.4 ? "soft" : undefined} tear={LK && L < 0.75 ? 0.2 : 0} /></LitC>
          </g>
          {front.map((g) => guard(g, GS.indexOf(g)))}
          {LK && shot === 2 && <g transform={`translate(${HAND[0]} ${HAND[1]}) rotate(-90)`} stroke="#121416" strokeLinecap="round">
            {/* open fingers curl in, one after another, into a tight fist */}
            {[-10.5, -3.5, 3.5, 10.5].map((y, k) => { const c = sm(seg(fist * 1.3 - k * 0.1, 0, 1)); return <line key={k} x1={12} y1={y} x2={12 + 24 * (1 - c)} y2={y + 4 * c} strokeWidth={8} stroke="#eeeef2" />; })}
            {[-10.5, -3.5, 3.5, 10.5].map((y, k) => { const c = sm(seg(fist * 1.3 - k * 0.1, 0, 1)); return <path key={k} d={`M12,${y - 3.5} L${12 + 24 * (1 - c)},${y - 3.5 + 4 * c} M12,${y + 3.5} L${12 + 24 * (1 - c)},${y + 3.5 + 4 * c}`} strokeWidth={1.4} />; })}
            <rect x={-14} y={-15} width={30} height={30} rx={11} fill="#eeeef2" strokeWidth={2.4} />
            <path d={`M${-6},-15 Q${-12 + 8 * fist},-24 ${-2},-20`} fill="none" stroke="#eeeef2" strokeWidth={8} />
            {fist > 0.6 && <path d="M15,-10 Q19,-7 15,-4 M15,-3 Q19,0 15,3 M15,4 Q19,7 15,10" fill="none" strokeWidth={1.8} opacity={(fist - 0.6) / 0.4} />}
          </g>}
          {/* the runner */}
          {T >= 2.15 && <g><Contact x={rx} w={70} />
            <LitC id="pr" s={cam.s}><Runner12 x={rx} y={F12} flip face="sneer" lean={crouch * 18} legsCustom={rLegs as never} footRoll={crouch === 0 && T < 2.75}
              armF={[[30, -330], [40, -280]]} armB={[[lerp(40, 90, crouch), -320], rHandB]} /></LitC>
            {crouch > 0.3 && <g transform={`rotate(${twirl} ${handW[0]} ${handW[1]})`}><Collar12 x={handW[0]} y={handW[1]} s={1.3} /></g>}</g>}
        </SideCam>
      </g>
      <CorridorLight12 f={f + 293} />
      {!LK && T >= 2.9 && T < 4.45 && (() => { const m = scr([rx - 40, F12 - 100 - 440 + 100]); const o = sm(seg(T, 2.9, 3.0)) * (1 - seg(T, 4.3, 4.45)), sc = 0.85 + 0.15 * sm(seg(T, 2.9, 3.05));
        return <g opacity={o} transform={`translate(${W / 2} 380) scale(${sc}) translate(${-W / 2} -380)`}><Bubble x={W / 2 - 330} y={240} w={660} lines={["All this...", "for a stupid dog?"]} tail={[Math.min(W - 80, Math.max(80, m[0])), Math.min(m[1] - 40, 620)]} fs={58} /></g>; })()}
      <rect width={W} height={H} fill="#fff4e2" opacity={white} />
    </Svg>
  );
};

export const LOOK12_S = 1.875;
const LookShot12: React.FC<{ f: number }> = ({ f }) => <PileShot f={f} look={f / 30} />;
/* ================= flashback (4 bars = 7.5 s, owner plan 2026-12-26): the warm hospital room, the song's soft part =================
   0.0 out of the white: she sits up in bed, smiling; he sits beside her (suit, no tie)
   1.3 she nudges the box toward him; 1.9 a beagle puppy pops its head out; 2.3-3.2 close on the note "So you won't be alone."
   3.3 she lifts the puppy out, 3.6-4.4 into his hands; he draws it in, almost smiles
   5.0 she rests back, eyes closing; 5.3 the monitor line goes flat
   6.0 the puppy licks his hand; 6.2 a tear.   7.1 white                                                                    */
export const FLASH12_S = 9.375;
/** owner 2026-12-26 round 2: too fast; her death needs weight. Real -> story keys (story times below are the v1 beats) */
const FLASH_WARP: [number, number][] = [[0, 0], [1.6, 1.2], [2.5, 1.9], [3.0, 2.3], [4.2, 3.2], [4.3, 3.3], [5.6, 4.4], [6.1, 4.9], [6.7, 4.97], [7.4, 5.55], [8.0, 5.9], [8.35, 6.35], [8.95, 6.9], [9.375, 7.5]];
const FlashShot12: React.FC<{ f: number }> = ({ f }) => {
  const R = f / 30, T = warp(R, FLASH_WARP);
  const F = F_HR12, WX = 420, WY = BED12 + 214, HXS = 780;
  // her lean: back on the pillow; forward to hand him the puppy; back and still at the end
  const wLean = -8 + 16 * sm(seg(T, 3.1, 3.5)) * (1 - sm(seg(T, 4.3, 4.8))) + 8 * sm(seg(T, 4.5, 4.9)) - 26 * sm(seg(T, 5.1, 5.7));
  const wTilt = 10 * sm(seg(T, 4.5, 4.9)) - 30 * sm(seg(T, 5.15, 5.7)), wShut = T >= 5.3, wHalf = T >= 5.12 && T < 5.3;
  // the box + the puppy
  const boxX = lerp(600, 630, sm(seg(T, 1.3, 1.8))), boxY = BED12 - 6;
  const pop = sm(seg(T, 1.9, 2.2));
  const inBox: P = [boxX - 34, boxY - 2 - 64 * pop];
  const herHold: P = [WX + 150, BED12 - 150], hisTake: P = [HXS - 150, BED12 - 135], hisChest: P = [HXS - 78, F - 300 + 105];
  const pupW: P = T < 3.3 ? inBox : T < 3.6 ? lp(inBox, herHold, sm(seg(T, 3.3, 3.6))) : T < 4.4 ? lp(herHold, hisTake, sm(seg(T, 3.6, 4.4))) : lp(hisTake, hisChest, sm(seg(T, 4.4, 4.9)));
  const pupHeld = T >= 3.3, lick = T >= 6.0 && T < 6.9 ? Math.abs(Math.sin((T - 6.0) * 9)) : 0;
  // arms: world targets -> body frame (undo the lean about (0,-214)); she faces right, he faces left (mirrored x)
  const toBody = (w: P, x: number, y: number, flip: boolean, lean: number): P => { const v: P = [(flip ? -1 : 1) * (w[0] - x), w[1] - y + 214]; const a = (-lean * Math.PI) / 180; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a) - 214]; };
  const armTo = (hb: P, sh: P = [8, -372]): Arm => [[(sh[0] + hb[0]) / 2 + 6, (sh[1] + hb[1]) / 2 + 30], hb];
  const wRest: Arm = [[30, -300], [60, -240]], wNudge = armTo([150, -238]);
  const wHand = T < 1.2 ? wRest : T < 1.9 ? [lp(wRest[0], wNudge[0], sm(seg(T, 1.2, 1.4))), lp(wRest[1], wNudge[1], sm(seg(T, 1.2, 1.4)))] as Arm
    : T < 3.2 ? [lp(wNudge[0], wRest[0], sm(seg(T, 1.9, 2.3))), lp(wNudge[1], wRest[1], sm(seg(T, 1.9, 2.3)))] as Arm
    : T < 4.45 ? armTo(toBody([pupW[0] - 30, pupW[1] - 20], WX, WY, false, wLean)) : (() => { const touch: P = [hisChest[0] + 36, hisChest[1] + 30], rest: P = [WX + 250, BED12 - 58];
      const w = T < 5.2 ? lp(hisTake, touch, sm(seg(T, 4.45, 4.9))) : lp(touch, rest, sm(seg(T, 5.2, 5.6)) ** 1.6); return armTo(toBody(w, WX, WY, false, wLean)); })();
  const wB: Arm = T >= 3.2 && T < 4.45 ? armTo(toBody([pupW[0] + 20, pupW[1] - 10], WX, WY, false, wLean), [0, -372]) : [[0, -300], [10, -240]];
  const hLean = 10 * sm(seg(T, 3.7, 4.3)) * (1 - sm(seg(T, 4.6, 5.0))) + 6;
  const hRest: Arm = [[34, -300], [62, -260]];
  const hTake: Arm = armTo(toBody([pupW[0] + 20, pupW[1] + 8], HXS, F, true, hLean));
  const hF: Arm = T < 3.7 ? hRest : armTo(toBody([pupW[0] + 30, pupW[1] + 6], HXS, F + 105, true, hLean));
  const hB: Arm = T < 3.7 ? [[20, -300], [50, -262]] : armTo(toBody([pupW[0] - 20, pupW[1] + 14], HXS, F + 105, true, hLean), [0, -372]);
  void hTake;
  const flat = T >= 5.47 ? 1 : 0, drain = 0.28 * sm(seg(T, 5.5, 6.2));
  // camera
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  let cam = cl({ s: 1.35, cx: 580, cy: 1180 }, { s: 1.5, cx: 600, cy: 1220 }, sm(seg(T, 0, 2.2)));
  cam = cl(cam, { s: 3.6, cx: boxX, cy: boxY - 42 }, sm(seg(T, 2.25, 2.55)) * (1 - sm(seg(T, 3.15, 3.45))));
  cam = cl(cam, { s: 1.6, cx: 560, cy: 1200 }, sm(seg(T, 4.6, 5.2)));
  // her eyes close, then the camera drifts to the monitor as the line goes flat, then down to him and the puppy
  cam = cl(cam, { s: lerp(2.3, 2.9, sm(seg(R, 7.1, 8.0))), cx: lerp(330, 200, sm(seg(R, 7.1, 8.0))), cy: lerp(960, 900, sm(seg(R, 7.1, 8.0))) }, sm(seg(T, 5.15, 5.55)));
  cam = cl(cam, { s: 2.4, cx: hisChest[0] + 10, cy: hisChest[1] - 60 }, sm(seg(T, 5.9, 6.35)));
  const fromWhite = 1 - sm(seg(T, 0, 0.6)), toWhite = sm(seg(T, 7.05, 7.5));
  return (
    <Svg>
      <SideCam {...cam}>
        <SetHospital12 f={f} flat={flat} />
        {/* her: sitting up in bed, the pillow behind, the blanket over her legs */}
        <path d={`M${WX - 70},${BED12 - 4} Q${WX - 96},${BED12 - 120} ${WX - 40},${BED12 - 170} L${WX + 10},${BED12 - 150} Q${WX - 20},${BED12 - 70} ${WX},${BED12 - 4} Z`} fill="#fbf8f2" stroke="#121416" strokeWidth={3} />
        <LitE12 id="fw"><Wife12 x={WX} y={WY} face={wShut || wHalf ? "soft" : "smile"} eye={wShut ? "shut" : wHalf ? "soft" : undefined} lean={wLean} tilt={wTilt}
          legsCustom={{ F: [[110, -214], [230, -212]], B: [[110, -210], [226, -208]], off: 0 } as never} armF={wHand} armB={wB} /></LitE12>
        <path d={`M${WX - 10},${BED12 + 2} Q${WX + 40},${BED12 - 64} ${WX + 160},${BED12 - 50} Q${WX + 300},${BED12 - 40} ${WX + 420},${BED12 - 18} L${WX + 430},${BED12 + 40} L${WX - 14},${BED12 + 40} Z`} fill="#e9d6c4" stroke="#121416" strokeWidth={3} />
        {/* the box with the puppy in it, then the puppy in their hands */}
        <clipPath id="fbox"><rect x={boxX - 54} y={boxY - 400} width={108} height={400} /></clipPath>
        {!pupHeld && T >= 1.9 && <g clipPath="url(#fbox)"><Puppy12 x={inBox[0]} y={inBox[1]} s={0.85} tail={T * 1.5} collar /></g>}
        {T < 3.6 && <PuppyBox12 x={boxX} y={boxY} s={1} />}
        {T >= 3.6 && <PuppyBox12 x={boxX} y={boxY} s={1} note={1} />}
        {/* him: in a chair by the bed, facing her */}
        <g transform={`translate(${HXS + 40} ${F})`}><rect x={-80} y={-130} width={150} height={20} rx={6} fill="#9a8672" stroke="#121416" strokeWidth={3} /><rect x={50} y={-330} width={22} height={220} rx={8} fill="#9a8672" stroke="#121416" strokeWidth={3} />{[-70, 56].map((x) => <rect key={x} x={x} y={-110} width={10} height={110} fill="#5a4c40" />)}</g>
        <LitE12 id="fh"><Hero12 x={HXS} y={F} flip legs="sit" tie={false} tilt={16 * sm(seg(T, 4.4, 4.9)) * (1 - sm(seg(T, 4.95, 5.15))) + 14 * sm(seg(T, 6.0, 6.4))} face={T < 1.95 ? "soft" : T < 5.2 ? "smile" : T < 5.62 ? "calm" : T < 5.95 ? "fear" : "pain"} lean={hLean} tear={T >= 6.1 ? Math.min(0.99, (R - 8.15) / 0.8) : 0}
          armF={hF} armB={hB} /></LitE12>
        {pupHeld && <Puppy12 x={pupW[0]} y={pupW[1] + 30} s={1} held lick={lick} tail={T * 2} flip={T >= 4.4} />}
      </SideCam>
      <HospLook12 />
      <rect width={W} height={H} fill="#5b6470" opacity={drain} style={{ mixBlendMode: "saturation" }} />
      <rect width={W} height={H} fill="#fff4e2" opacity={Math.max(fromWhite, toWhite)} />
    </Svg>
  );
};
const LitE12: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => <Lit10 id={id} dir={[1, -0.5]} rim="#ffd59a" shade="#6a5a50" u={1} rimS={0.5} shadeO={0.3} bloom={0.12}>{children}</Lit10>;

/* ================= break free (3 bars = 5.625 s, on the drop; owner plan 2026-12-26) =================
   0.00 wide: his fist punches up, the guard on his chest flies off      0.35 he kips up to a knee, 0.62 headbutts the guard on his legs
   0.9  on his feet; the gun guard steps in, 1.3 he catches the arm, 1.45 elbow to the face, the pistol flies
   1.6  the last guard charges from behind: 1.9 he turns, 2.1-2.65 throws him over his shoulder onto the pile (slam)
   the runner stands, backs away, 2.9 flees.   3.0 he steps to the desk, 3.4-3.75 picks up the pencil
   3.6 three more guards come through the side door; 4.05 he turns to them      4.4 close: his hand grips the pencil, flips it   */
export const BREAK12_S = 5.625;
const BreakShot12: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 2772;
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  const armTo = (hb: P, sh: P = [8, -372]): Arm => { const d: P = [hb[0] - sh[0], hb[1] - sh[1]], L = Math.hypot(d[0], d[1]), R = Math.min(L, 160); const h: P = [sh[0] + (d[0] / (L || 1)) * R, sh[1] + (d[1] / (L || 1)) * R]; return [[(sh[0] + h[0]) / 2 + 8, (sh[1] + h[1]) / 2 + 28], h]; };
  const KNEEL_F: Legs = KNEEL12;
  // ---- him: lying (flip, head to +x) -> kip up to a knee about his hip -> stand; steps; turns
  const rise = sm(seg(T, 0.35, 0.6)), stand = sm(seg(T, 0.88, 1.15));
  const step1 = sm(seg(T, 1.15, 1.32)), step2 = sm(seg(T, 3.0, 3.4));
  const hx = lerp(lerp(HX + 214, HX + 120, step1), 3060, step2);
  const facingR = (T >= 1.88 && T < 4.05);
  const off = rise < 1 ? lerp(0, KNEEL_F.off, rise) : lerp(KNEEL_F.off, 0, stand);
  const hLegs: Legs = rise < 1 ? ll(STAND, KNEEL_F, rise) : step2 > 0 && step2 < 1 ? (walk(T * 2.2, 0.7).legs as Legs) : ll(KNEEL_F, STAND, stand);
  const R = 90 * (1 - rise), ty = 184 * (1 - rise);
  // ---- guards
  const gChest = { x: HX + 330, c: crumple(T, 0.22, 1) }, gLeg = { x: HX + 80, c: crumple(T, 0.64, -1) };
  const gunX = T < 0.9 ? HX - 260 : lerp(HX - 260, HX - 40, sm(seg(T, 0.9, 1.3))), gunC = crumple(T, 1.45, -1);
  // the throw (same mechanics as the chase): guard hip relative to his shoulder, rot 0 -> -270, gravity on the way down
  const TH0 = 2.1, TH1 = 2.65, thr = seg(T, TH0, TH1), thrU = thr < 0.55 ? 0.45 * (thr / 0.55) : 0.45 + 0.55 * ((thr - 0.55) / 0.45) ** 2;
  const TK: [number, number, number, number][] = [[0, 110, -214, 0], [0.2, 60, -330, -40], [0.45, -10, -470, -150], [0.7, -150, -380, -225], [0.9, -205, -130, -262], [1, -215, -46, -270]];
  const tk = (u: number) => { for (let i = 1; i < TK.length; i++) if (u <= TK[i][0]) { const a = TK[i - 1], b = TK[i], k = (u - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; } return TK[TK.length - 1].slice(1); };
  const gtRun = T >= 1.3 && T < 2.05, gtX0 = HX + 1000, gtArr = hx + 110;
  const landed = T >= TH1, bnc = landed ? -16 * Math.max(0, 1 - (T - TH1) / 0.3) * Math.abs(Math.sin((T - TH1) * 22)) : 0;
  const [tdx, tdy, trot] = T < TH0 ? [T < 1.3 ? gtX0 - hx : lerp(gtX0 - hx, 110, c01((T - 1.3) / 0.75)), -214, 0] : tk(thrU);
  const gtHip: P = [hx + tdx, F12 + tdy + bnc];
  // the runner: crouched -> up in fear -> backs off -> flees
  const rUp = sm(seg(T, 0.3, 0.6)), rx = T < 2.9 ? HX + 760 + 160 * sm(seg(T, 0.6, 2.9)) : HX + 920 + 900 * (T - 2.9);
  // three more through the side door
  const dg = [0, 1, 2].map((k) => { const t0 = 3.6 + k * 0.18, tx = 2440 + k * 110; return { x: T < t0 ? 2380 : Math.min(tx, 2380 + 620 * (T - t0)), on: T >= t0, run: T >= t0 && 2380 + 620 * (T - t0) < tx }; });
  const sideOpen = sm(seg(T, 3.45, 3.6));
  // his arms
  let aF: Arm = [[34, -300], [60, -240]], aB: Arm = [[20, -300], [44, -244]], lean = 0, face: "fury" | "cold" | "pain" = "fury";
  if (T < 0.35) { const k = sm(seg(T, 0.12, 0.24)); aF = [lp([10, -300], [70, -372], k), lp([14, -226], [150, -384], k)]; aB = [[-8, -300], [-10, -226]]; }
  else if (T < 0.9) { aF = [[30, -330], [56, -380]]; aB = [[24, -330], [50, -372]]; lean = 26 * sm(seg(T, 0.55, 0.64)) * (1 - sm(seg(T, 0.7, 0.85))); }
  else if (T < 1.6) { const g = sm(seg(T, 1.2, 1.3)), e = sm(seg(T, 1.38, 1.47)); aB = [lp([24, -330], [70, -360], g), lp([50, -372], [150, -350], g)]; aF = [lp([30, -330], [70, -398], e), lp([56, -380], [12, -400], e)]; lean = 14 * e; }
  else if (T < TH1 + 0.1) { // the throw: both hands on him
    const g4chest: P = [gtHip[0] + 130 * Math.sin((trot * Math.PI) / 180), gtHip[1] - 130 * Math.cos((trot * Math.PI) / 180)];
    if (T >= 1.95) { lean = T < TH0 ? 6 : lerp(-6, 0, sm(seg(thr, 0, 0.3))) + 38 * sm(seg(thr, 0.35, 1)); const rel: P = [g4chest[0] - hx, g4chest[1] - F12];
      const a = (-lean * Math.PI) / 180, d: P = [rel[0], rel[1] + 214], tg: P = [d[0] * Math.cos(a) - d[1] * Math.sin(a), d[0] * Math.sin(a) + d[1] * Math.cos(a) - 214];
      aF = armTo(tg); aB = armTo([tg[0] - 12, tg[1] + 10], [0, -372]); }
  } else if (T < 3.4) { lean = 30 * (1 - sm(seg(T, TH1 + 0.1, 2.9))); face = "cold"; }
  else { face = "cold"; const pk = sm(seg(T, 3.4, 3.62)), up = sm(seg(T, 3.75, 4.0)); lean = 22 * pk * (1 - up);
    const pen: P = [PENCIL12[0] - hx, PENCIL12[1] - F12]; const a = (-lean * Math.PI) / 180, d: P = [pen[0], pen[1] + 214], tg: P = [d[0] * Math.cos(a) - d[1] * Math.sin(a), d[0] * Math.sin(a) + d[1] * Math.cos(a) - 214];
    const hold: P = [44, -300]; aF = armTo(lp(lp([60, -240], tg, pk), hold, up)); }
  const got = T >= 3.62, penHand = aF[1];
  // camera: wide on the fight -> the desk -> hard cut to the hand
  let cam: Cam = { s: 0.9, cx: HX + 210, cy: F12 - 330 };
  cam = cl(cam, { s: 1.05, cx: 2900, cy: F12 - 360 }, sm(seg(T, 2.9, 3.4)));
  cam = cl(cam, { s: 0.92, cx: 2780, cy: F12 - 360 }, sm(seg(T, 3.7, 4.2)));
  const close = T >= 4.4;
  const hW: P = [hx + (facingR ? 1 : -1) * penHand[0], F12 + penHand[1]];
  if (close) cam = { s: lerp(5.2, 5.9, (T - 4.4) / 1.225), cx: hW[0], cy: hW[1] - 10 };
  const sk = add2(add2(shake(T, 0.22, 14, 0.25), shake(T, 0.64, 12, 0.25)), add2(shake(T, 1.45, 10, 0.22), shake(T, TH1, 22, 0.35)));
  const flipSpin = close ? 360 * sm(seg(T, 4.75, 5.1)) : 0;
  const penR = got ? (T < 4.0 ? -4 : 96) : -4;
  const knock = (g: { x: number; c: ReturnType<typeof crumple> }, flip: boolean, id: string, faceUp = false) => (
    <g key={id}><Contact x={g.x + (flip ? 1 : -1) * 0 + 200 * g.c.k3 * (flip ? 1 : -1)} w={lerp(80, 180, g.c.k3)} />
      <g transform={`rotate(${g.c.on ? g.c.rot : 0} ${g.x} ${F12})`}>
        <LitC id={id} s={cam.s}><Guard12 x={g.x} y={F12} flip={flip} face={g.c.on ? "pain" : "fury"} lean={g.c.on ? g.c.lean : 30} legsCustom={KNEEL_F as never}
          armF={g.c.on ? g.c.arms[0] : [[60, -280], [116, -132]]} armB={g.c.on ? g.c.arms[1] : [[40, -290], [100, -140]]} /></LitC>
      </g>{void faceUp}</g>);
  return (
    <Svg>
      <g transform={`translate(${sk[0]} ${sk[1]})`}>
        <SideCam {...cam}>
          <SetCorridor12 f={f + 350} sideOpen={sideOpen} pencil={!got} />
          {/* the three new guards at the door */}
          {dg.map((g, k) => g.on && <g key={k}><Contact x={g.x} /><LitC id={`bd${k}`} s={cam.s}><Guard12 x={g.x} y={F12} face="fury" lean={g.run ? 8 : 0} footRoll={g.run}
            legsCustom={(g.run ? walk(T * 3 + k, 0.9).legs : STAND) as never} armF={[[40, -330], [70, -300]]} armB={[[-30, -330], [-60, -300]]} /></LitC></g>)}
          {/* gun guard */}
          <Contact x={gunX - 200 * gunC.k3} w={lerp(80, 180, gunC.k3)} />
          <g transform={`rotate(${gunC.on ? gunC.rot : 0} ${gunX} ${F12})`}>
            <LitC id="bgg" s={cam.s}><Guard12 x={gunX} y={F12} face={gunC.on ? "pain" : "fury"} blood={gunC.on ? 1 : 0} lean={gunC.on ? gunC.lean : 0} legsCustom={(gunC.on ? gunC.legs : T >= 0.9 && T < 1.3 ? walk(T * 2.4, 0.8).legs : STAND) as never}
              armF={gunC.on ? gunC.arms[0] : [[50, -330], [96, -300]]} armB={gunC.on ? gunC.arms[1] : [[30, -330], [86, -296]]}
              holdF={!gunC.on ? <Pistol12 x={96} y={-300} r={T < 0.9 ? 34 : lerp(34, -6, sm(seg(T, 0.9, 1.2)))} /> : undefined} /></LitC>
          </g>
          {gunC.on && T < 2.4 && (() => { const u = T - 1.45; return <Pistol12 x={gunX - 60 - 380 * u} y={F12 - 300 - 520 * u + 1200 * u * u > F12 - 14 ? F12 - 14 : F12 - 300 - 520 * u + 1200 * u * u} r={-900 * Math.min(u, 0.75)} />; })()}
          {gunC.on && T >= 2.4 && <Pistol12 x={gunX - 60 - 380 * 0.95} y={F12 - 14} r={-675} />}
          <Spray x={gunX + 34} y={F12 - 440} t={T} at={1.45} dir={-1} />
          {knock(gLeg, false, "bgl")}
          {/* him */}
          <Contact x={hx} w={rise < 1 ? 220 : 80} o={0.55} />
          <g transform={`translate(0 ${ty}) rotate(${R} ${hx} ${F12 - 214 + off})`}>
            <LitC id="bh" s={cam.s}><Hero12 x={hx} y={F12} flip={!facingR} face={face} lean={lean} legsCustom={hLegs as never} footRoll={step2 > 0 && step2 < 1} armF={aF} armB={aB}
              holdF={got ? <g transform={`translate(${penHand[0]} ${penHand[1]}) rotate(${penR + flipSpin})`}><Pencil12 x={-26} y={0} /></g> : undefined} /></LitC>
          </g>
          {knock(gChest, true, "bgc")}
          <Spray x={gChest.x - 20} y={F12 - 360} t={T} at={0.22} dir={1} />
          {/* the thrown guard */}
          {T >= 1.3 && <g><Contact x={landed ? gtHip[0] - 110 : gtHip[0]} w={landed ? 190 : 70} o={0.5} />
            <g transform={`rotate(${trot} ${gtHip[0]} ${gtHip[1]})`}>
              <LitC id="bgt" s={cam.s}><Guard12 x={gtHip[0]} y={gtHip[1] + 214} flip face={T >= TH0 ? "pain" : "fury"} footRoll={gtRun} lean={gtRun ? 10 : 0}
                legsCustom={(gtRun ? runCycle(T * 3.2, 0.9).legs : T >= TH0 && !landed ? { F: [[34, -120], [60, -24]], B: [[-6, -118], [20, -14]], off: 0 } : STAND) as never}
                armF={gtRun ? [[40, -340], [86, -370]] : [[30, -380], [50, -460]]} armB={gtRun ? [[-20, -330], [10, -380]] : [[-10, -380], [-20, -460]]} /></LitC>
            </g>
            {landed && T < 3.3 && <g opacity={1 - seg(T, TH1, 3.3)}>{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={gtHip[0] - 200 + k * 90 + (k < 3 ? -1 : 1) * 160 * (T - TH1)} cy={F12 - 14 - 50 * (T - TH1)} r={36 + 120 * (T - TH1)} fill="#8c8496" opacity={0.26} filter="url(#c12rb)" />)}</g>}</g>}
          {/* the runner */}
          {rx < 4400 && <g><Contact x={rx} w={70} /><LitC id="br" s={cam.s}><Runner12 x={rx} y={F12} flip={T < 2.9} face="fear" lean={T >= 2.9 ? 12 : (1 - rUp) * 18 - 6 * rUp}
            legsCustom={(T >= 2.9 ? runCycle(T * 3.4, 0.9).legs : T > 0.6 ? walk(-T * 1.6, 0.5).legs : ll(KNEEL_F, STAND, rUp)) as never} footRoll={T >= 2.9}
            armF={[[40, -340], [lerp(40, 80, rUp), lerp(-280, -400, rUp)]]} armB={[[30, -340], [lerp(90, 70, rUp), lerp(-300, -390, rUp)]]} /></LitC></g>}
        </SideCam>
      </g>
      <CorridorLight12 f={f + 350} />
    </Svg>
  );
};

/* ================= the pencil fight (5 bars = 9.375 s; owner plan 2026-12-26). Hard cuts to a close-up on every hit =================
   G1  0.35 swings, he ducks; 0.75 pencil into the foot [close]; 1.45 punch to the throat [close]; drops
   G2  2.4 grabs his arm; 2.9 pencil into the forearm [close]; 3.5 knee to the gut; 3.9 elbow down [close]; drops
   G3  5.0 a knife; 5.4 lunges, he sidesteps; 5.7 pins the hand to the desk, 5.85 pencil through it [close]; 6.6 head into the desk; slides down
   7.4 he breathes; 7.9 drops the bloody pencil; 8.4 turns and looks down the corridor: the runner, at the window                       */
export const PENCIL12_S = 11.25;
/** owner 2026-12-26 round 2: too fast, hits not powerful. Story (the v1 beats) -> real: slower overall, slower still around each hit,
 *  and a short hit-stop freeze on every impact. Built once as a [real, story] table, stretched to 6 bars. */
const P12_HITS = [0.77, 1.47, 2.92, 3.6, 3.92, 5.88, 6.6];
const P12_WARP: [number, number][] = (() => { const out: [number, number][] = [[0, 0]]; let r = 0; const hs = new Set<number>();
  for (let i = 1; i <= 938; i++) { const s = i / 100, near = P12_HITS.some((h) => Math.abs(s - h) < 0.2);
    r += 0.01 / (near ? 0.55 : 0.9); const h = P12_HITS.find((h) => !hs.has(h) && s >= h); if (h !== undefined) { hs.add(h); out.push([r, s]); r += 0.09; } out.push([r, s]); }
  const k = 11.25 / r; return out.map(([a, b]) => [a * k, b] as [number, number]); })();
/** an impact burst: a white flash ring + spikes, ~0.12 s */
const Impact12: React.FC<{ x: number; y: number; t: number; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  const u = (t - at) / 0.14; if (u < 0 || u > 1) return null;
  return <g opacity={1 - u} transform={`translate(${x} ${y}) scale(${s})`}><circle r={18 + 60 * u} fill="none" stroke="#fff6ff" strokeWidth={6 * (1 - u) + 1} />
    <circle r={16 * (1 - u)} fill="#ffffff" opacity={0.8} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1={(26 + 40 * u) * Math.cos((a * Math.PI) / 180)} y1={(26 + 40 * u) * Math.sin((a * Math.PI) / 180)} x2={(52 + 70 * u) * Math.cos((a * Math.PI) / 180)} y2={(52 + 70 * u) * Math.sin((a * Math.PI) / 180)} stroke="#fff6ff" strokeWidth={5} strokeLinecap="round" />)}</g>;
};
const PencilShot12: React.FC<{ f: number }> = ({ f }) => {
  const R = f / 30, T = warp(R, P12_WARP);
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  const armTo = (hb: P, sh: P = [8, -372]): Arm => { const d: P = [hb[0] - sh[0], hb[1] - sh[1]], L = Math.hypot(d[0], d[1]), R = Math.min(L, 165); const h: P = [sh[0] + (d[0] / (L || 1)) * R, sh[1] + (d[1] / (L || 1)) * R]; return [[(sh[0] + h[0]) / 2 + 8, (sh[1] + h[1]) / 2 + 28], h]; };
  const toB = (w: P, x: number, flip: boolean, lean: number, off: number): P => { const v: P = [(flip ? -1 : 1) * (w[0] - x), w[1] - F12 - off + 214]; const a = (-lean * Math.PI) / 180; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a) - 214]; };
  const toW = (b: P, x: number, flip: boolean, lean: number, off: number): P => { const v: P = [b[0], b[1] + 214]; const a = (lean * Math.PI) / 180; const r: P = [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a) - 214]; return [x + (flip ? -1 : 1) * r[0], F12 + off + r[1]]; };
  const CROUCH: Legs = { F: [[80, -120], [40, -40]], B: [[-50, -90], [-60, -10]], off: 110 };
  const KNEE_UP: Legs = { F: [[70, -190], [90, -130]], B: [[-6, -106], [-12, 4]], off: 0 };
  // ---------- him (faces -x, toward the door, until 8.4)
  let hx = 2900, lean = 0, legs: Legs = STAND, face: "fury" | "cold" = "fury", aB: Arm = [[-20, -320], [-40, -260]], pen: P | null = null, penR = -90, hFlip = true;
  const G1X = 2660, g1c = crumple(T, 1.5, -1);
  const g1Foot: P = [G1X + 22, F12 - 8], g1Neck: P = [G1X + 8, F12 - 392];
  const G2X = T < 2.4 ? 2380 : Math.min(2650, 2380 + 900 * (T - 2.4) + 0), g2Down = sm(seg(T, 3.95, 4.5));
  const g2Arm: P = [2770, F12 - 330];
  const G3X = T < 5.0 ? 2300 : Math.min(2760, 2300 + 1100 * (T - 5.0));
  const deskHand: P = [2905, DESK_TOP12 - 8];
  let hand: P = [hx - 50, F12 - 300];
  if (T < 0.5) { lean = 6; hand = [hx - 40, F12 - 330]; }
  else if (T < 1.3) { const d = sm(seg(T, 0.45, 0.6)); legs = ll(STAND, CROUCH, d); lean = 46 * d; hx = lerp(2900, 2800, sm(seg(T, 0.55, 0.72)));
    hand = lp([hx - 60, F12 - 300], [g1Foot[0], g1Foot[1] - 50], sm(seg(T, 0.62, 0.76))); }
  else if (T < 2.3) { const u = sm(seg(T, 1.3, 1.42)); legs = ll(CROUCH, STAND, u); lean = lerp(46, 12, u); hx = lerp(2800, 2830, u);
    hand = [hx - 40, F12 - 320]; const p = sm(seg(T, 1.36, 1.47)); aB = armTo(toB(lp([hx - 30, F12 - 330], [g1Neck[0] + 30, g1Neck[1]], p), hx, true, lean, 0), [0, -372]); }
  else if (T < 4.6) { hx = 2830; lean = 4; const st = sm(seg(T, 2.8, 2.92)); hand = lp([hx - 60, F12 - 360], [g2Arm[0] - 30, g2Arm[1] - 26], st);
    if (T >= 3.35) hand = lp([g2Arm[0] - 30, g2Arm[1] - 26], [hx - 30, F12 - 300], sm(seg(T, 3.35, 3.5)));
    if (T >= 3.4 && T < 3.8) legs = ll(STAND, KNEE_UP, Math.sin(Math.PI * seg(T, 3.42, 3.72)));
    if (T >= 3.75) { const e = sm(seg(T, 3.78, 3.92)); lean = 4 + 26 * e * (1 - sm(seg(T, 4.2, 4.5))); aB = [lp([-20, -320], [40, -420], e), lp([-40, -260], [-10, -340], e)]; } }
  else if (T < 7.4) { face = "cold"; hx = T < 5.45 ? 2830 : T < 7.0 ? lerp(2830, 3020, sm(seg(T, 5.45, 5.65))) : lerp(3020, 2960, sm(seg(T, 7.0, 7.4)));
    hand = [hx - 40, F12 - 330];
    if (T >= 5.6) { aB = armTo(toB(lp([hx - 40, F12 - 330], [deskHand[0] - 20, deskHand[1] - 6], sm(seg(T, 5.6, 5.75))), hx, true, lean, 0), [0, -372]); }
    if (T >= 5.75) { const s = sm(seg(T, 5.78, 5.88)); lean = 20 * s; hand = lp([hx - 40, F12 - 380], [deskHand[0] + 6, deskHand[1] - 26], s); }
    if (T >= 6.25) { const g = sm(seg(T, 6.25, 6.4)); hand = lp([deskHand[0] + 6, deskHand[1] - 26], [hx - 30, F12 - 320], g); lean = 20 * (1 - g); }
    if (T >= 6.35 && T < 7.0) { const sl = sm(seg(T, 6.4, 6.6)); lean = 30 * sl * (1 - sm(seg(T, 6.75, 7.0))); aB = armTo(toB([lerp(2830, 2860, sl), lerp(F12 - 420, F12 - 250, sl)], hx, true, lean, 0), [0, -372]); } }
  else { face = "cold"; hx = 2960; const br = Math.sin((T - 7.4) * 7) * 3; lean = 8 + br;
    hand = T < 7.9 ? [hx - 40, F12 - 290] : [hx - 40, F12 - 280]; aB = [[-20, -310], [-30, -250]]; if (T >= 8.4) { hFlip = false; lean = 2; } }
  const footClose = T >= 0.76 && T < 1.3, held = T < 7.9 && !(T >= 5.88 && T < 6.25) && !footClose;
  pen = held ? hand : null;
  const off = legs.off;
  const aF = armTo(toB(hand, hx, hFlip, lean, off));
  const hW = toW(aF[1], hx, hFlip, lean, off);
  void penR;
  // the dropped pencil
  const dropU = T - 7.9, dropP: P = [hW[0], Math.min(F12 - 6, hW[1] + 900 * Math.max(0, dropU) ** 2)];
  // ---------- cameras (hard cuts)
  const M: Cam = { s: 1.3, cx: 2760, cy: F12 - 330 };
  let cam = M; let tag = "m";
  if (T >= 0.76 && T < 1.3) { cam = { s: 4.6, cx: g1Foot[0] + 10, cy: g1Foot[1] - 50 }; tag = "c1"; }
  else if (T >= 1.45 && T < 1.75) { cam = { s: 3.0, cx: G1X + 60, cy: F12 - 400 }; tag = "c2"; }
  else if (T >= 2.9 && T < 3.35) { cam = { s: 4.2, cx: g2Arm[0] - 10, cy: g2Arm[1] - 20 }; tag = "c3"; }
  else if (T >= 3.9 && T < 4.25) { cam = { s: 2.6, cx: 2760, cy: F12 - 300 }; tag = "c4"; }
  else if (T >= 5.85 && T < 6.3) { cam = { s: 4.4, cx: deskHand[0] + 10, cy: deskHand[1] - 30 }; tag = "c5"; }
  else if (T >= 8.4) { cam = cl({ s: 1.25, cx: 2960, cy: F12 - 330 }, { s: 0.8, cx: 3560, cy: F12 - 330 }, sm(seg(T, 8.5, 9.2))); }
  const hitR = P12_HITS.map((h) => P12_WARP.find(([, s]) => s >= h)![0]);
  const AMP = [16, 26, 14, 20, 26, 14, 34];
  let sk: P = [0, 0], punch = 0; hitR.forEach((hr, i) => { sk = add2(sk, shake(R, hr, AMP[i], 0.3)); punch = Math.max(punch, R >= hr ? Math.max(0, 1 - (R - hr) / 0.22) : 0); });
  cam = { ...cam, s: cam.s * (1 + 0.14 * punch) };
  void tag;
  // ---------- guards
  // G1: steps in, swings over him, hit in the foot (hops, doubles), throat punch -> crumples back
  const g1Swing = sm(seg(T, 0.3, 0.55)), g1Hurt = T >= 0.77 && T < 1.5;
  const g1 = (
    <g transform={`translate(${-150 * sm(seg(T, 1.47, 1.75))} 0) rotate(${g1c.on ? g1c.rot : 0} ${G1X} ${F12})`}>
      <LitC id="p1" s={cam.s}><Guard12 x={G1X} y={F12} face={g1c.on ? "pain" : g1Hurt ? "pain" : "fury"} blood={g1c.on ? 0.6 : 0}
        lean={g1c.on ? g1c.lean : g1Hurt ? 26 : 10 * g1Swing} legsCustom={(g1c.on ? g1c.legs : STAND) as never}
        armF={g1c.on ? g1c.arms[0] : g1Hurt ? [[40, -300], [70, -200]] : [lp([40, -360], [120, -400], g1Swing), lp([80, -380], [190, -360], g1Swing)]}
        armB={g1c.on ? g1c.arms[1] : g1Hurt ? [[20, -300], [40, -210]] : [[-30, -330], [-60, -300]]} /></LitC></g>);
  // G2: runs in, grabs his arm; stabbed in the forearm; kneed (doubles over); elbow -> down on his face
  const g2Bend = sm(seg(T, 3.55, 3.7)), g2Run = T >= 2.4 && G2X < 2650;
  const g2 = T >= 2.4 ? (
    <g transform={`translate(0 ${-40 * Math.sin(Math.PI * seg(T, 3.6, 3.78))}) rotate(${84 * g2Down ** 1.5} ${G2X + 30} ${F12})`}>
      <LitC id="p2" s={cam.s}><Guard12 x={G2X} y={F12} face={T >= 2.92 ? "pain" : "fury"} lean={g2Run ? 8 : 6 + 44 * g2Bend} footRoll={g2Run}
        legsCustom={(g2Run ? runCycle(T * 3.2, 0.9).legs : g2Down > 0 ? ll(STAND, BUCKLE, Math.min(1, g2Down * 1.6)) : STAND) as never}
        armF={g2Run ? [[40, -340], [86, -370]] : T < 3.4 ? armTo(toB(g2Arm, G2X, false, 6, 0)) : [[40, -300], [60, -220]]}
        armB={T >= 3.55 ? [[30, -300], [70, -240]] : [[-30, -330], [-60, -300]]} /></LitC></g>) : <g />;
  // G3: a knife; lunge; hand pinned to the desk; head into the desk; slides down and falls back
  const g3Run = T >= 5.0 && G3X < 2760, lunge = sm(seg(T, 5.35, 5.5)), pinned = T >= 5.72, smash = sm(seg(T, 6.42, 6.6)), g3c = crumple(T, 6.95, -1);
  const g3Lean = g3c.on ? g3c.lean : pinned ? lerp(30, 68, smash) : 10 * lunge;
  const g3Legs = g3c.on ? g3c.legs : pinned ? ll(STAND, BUCKLE, 0.35 * smash) : g3Run ? (runCycle(T * 3.2, 0.9).legs as Legs) : STAND;
  const g3 = T >= 5.0 ? (
    <g transform={`rotate(${g3c.on ? g3c.rot : 0} ${G3X} ${F12})`}>
      <LitC id="p3" s={cam.s}><Guard12 x={G3X} y={F12} face={T >= 5.88 ? "pain" : "fury"} blood={T >= 6.6 ? 0.8 : 0} lean={g3Lean} footRoll={g3Run} legsCustom={g3Legs as never}
        armF={g3c.on ? g3c.arms[0] : pinned ? armTo(toB(deskHand, G3X, false, g3Lean, g3Legs.off)) : [lp([40, -340], [90, -370], lunge), lp([80, -330], [190, -360], lunge)]}
        armB={g3c.on ? g3c.arms[1] : [[-30, -330], [-60, -300]]}
        holdF={!pinned ? <path d="M0,-4 L46,-2 L52,0 L46,2 L0,4 Z M-18,-5 L0,-5 L0,5 L-18,5 Z" fill="#d9dde4" stroke="#121416" strokeWidth={1.6} transform={`translate(${lerp(80, 190, lunge)} ${lerp(-330, -360, lunge)})`} /> : undefined} /></LitC></g>) : <g />;
  const knifeDrop = T >= 5.72 && T < 7.0 ? (() => { const u = T - 5.72; return <path d="M0,-4 L46,-2 L52,0 L46,2 L0,4 Z M-18,-5 L0,-5 L0,5 L-18,5 Z" fill="#d9dde4" stroke="#121416" strokeWidth={1.6} transform={`translate(${2930 + 60 * u} ${Math.min(F12 - 6, DESK_TOP12 + 600 * u * u)}) rotate(${Math.min(1, u * 3) * 200})`} />; })() : null;
  // the pencil stuck in the hand on the desk (while he lets go)
  const stuck = T >= 5.88 && T < 6.95;
  return (
    <Svg>
      <g transform={`translate(${sk[0]} ${sk[1]})`}>
        <SideCam {...cam}>
          <SetCorridor12 f={f + 520} sideOpen={1} pencil={false} />
          {/* the bodies from the break-free, on the floor */}
          <g opacity={0.95}>{[2380, 2560].map((x, k) => <g key={k} transform={`rotate(${k ? 86 : -86} ${x} ${F12})`}><LitC id={`pb${k}`} s={cam.s}><Guard12 x={x} y={F12} face="pain" /></LitC></g>)}</g>
          {/* the runner, far down at the window (seen at the end) */}
          <LitC id="pr" s={cam.s}><Runner12 x={3900} y={F12} flip face="fear" lean={-6} armF={[[40, -340], [70, -400]]} armB={[[30, -340], [60, -390]]} /></LitC>
          <Contact x={G1X - 200 * g1c.k3} w={lerp(80, 180, g1c.k3)} />{g1}
          <Contact x={G2X + 200 * g2Down} w={lerp(80, 180, g2Down)} />{g2}
          <Contact x={G3X - 200 * g3c.k3} w={lerp(80, 180, g3c.k3)} />{g3}
          {knifeDrop}
          <Contact x={hx} w={90} />
          <LitC id="ph" s={cam.s}><Hero12 x={hx} y={F12} flip={hFlip} face={face} lean={lean} legsCustom={legs as never} armF={aF} armB={aB}
            holdF={pen ? (() => { const po = T >= 0.7 && T < 1.3 ? -50 : -26; return <g transform={`translate(${aF[1][0]} ${aF[1][1]}) rotate(${-90 - lean})`}><Pencil12 x={po} y={0} /><circle cx={po} cy={0} r={T > 0.8 ? 3.6 : 0} fill={BLOOD12} /></g>; })() : undefined} /></LitC>
          {/* close-up: the pencil driven into the shoe, his fist on it (sleeve off to the right) */}
          {footClose && (() => { const dn = sm(seg(T, 0.76, 0.84)), tip: P = [g1Foot[0] + 4, g1Foot[1] - 2 + 8 * dn], top: P = [tip[0], tip[1] - 53];
            return <g><Pencil12 x={tip[0]} y={tip[1]} r={-90} /><circle cx={tip[0]} cy={tip[1] - 2} r={4} fill={BLOOD12} />
              <path d={`M${top[0] + 4},${top[1] - 6} L${top[0] + 150},${top[1] - 170}`} stroke="#1e1f24" strokeWidth={26} strokeLinecap="round" />
              <circle cx={top[0]} cy={top[1] + 4} r={14} fill="#eeeef2" stroke="#121416" strokeWidth={2.4} /></g>; })()}
          {stuck && <g><Pencil12 x={deskHand[0] + 6} y={deskHand[1] - 4} r={-90} /><circle cx={deskHand[0] + 6} cy={deskHand[1] + 2} r={5} fill={BLOOD12} /></g>}
          {T >= 7.9 && <g><Pencil12 x={dropP[0]} y={dropP[1]} r={dropP[1] >= F12 - 6 ? -8 : -90 + 300 * dropU} /><circle cx={dropP[0]} cy={dropP[1]} r={3.6} fill={BLOOD12} /></g>}
          <Impact12 x={g1Foot[0]} y={g1Foot[1] - 10} t={T} at={0.77} s={0.5} />
          <Impact12 x={g1Neck[0] + 20} y={g1Neck[1]} t={T} at={1.47} />
          <Impact12 x={g2Arm[0]} y={g2Arm[1]} t={T} at={2.92} s={0.5} />
          <Impact12 x={2700} y={F12 - 300} t={T} at={3.6} s={0.9} />
          <Impact12 x={2700} y={F12 - 330} t={T} at={3.92} />
          <Impact12 x={deskHand[0]} y={deskHand[1] - 6} t={T} at={5.88} s={0.5} />
          <Impact12 x={2860} y={DESK_TOP12 - 20} t={T} at={6.6} s={1.3} />
          <Spray x={g1Foot[0]} y={g1Foot[1] - 10} t={T} at={0.77} dir={-1} />
          <Spray x={g1Neck[0]} y={g1Neck[1]} t={T} at={1.47} dir={-1} />
          <Spray x={g2Arm[0]} y={g2Arm[1]} t={T} at={2.92} dir={-1} />
          <Spray x={deskHand[0]} y={deskHand[1] - 10} t={T} at={5.88} dir={-1} />
          <Spray x={2860} y={DESK_TOP12 - 30} t={T} at={6.6} dir={-1} />
          {T >= 6.6 && T < 6.72 && <g opacity={1 - seg(T, 6.6, 6.72)} stroke="#f4eefc" strokeWidth={4} strokeLinecap="round">{[-70, -20, 30, 80].map((d, k) => <line key={k} x1={2860 + d} y1={DESK_TOP12 - 20} x2={2860 + d * 1.4} y2={DESK_TOP12 - 60 - (k % 2) * 20} />)}</g>}
        </SideCam>
      </g>
      <CorridorLight12 f={f + 520} />
    </Svg>
  );
};

/* ================= the runner (3 bars = 5.625 s; owner plan 2026-12-26) =================
   0.0 he walks slowly down the corridor, the neon flickering; the runner backed up against the end wall by the rainy window
   1.3 the runner's hand shakes, he drops the red collar [close as it lands]; 2.0 he stops, kneels, picks it up gently, stands
   3.4 bubble "That dog kept me human."   5.0 close on the runner's terrified face -> (cut to black: next shot)              */
export const RUNNER12_S = 5.625;
const RunnerShot12: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30;
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  const RX = 4070, HSTOP = 3760;
  const walking = T < 2.0, hx = walking ? lerp(3250, HSTOP, T / 2.0) : HSTOP;
  const kneel = sm(seg(T, 2.05, 2.4)) * (1 - sm(seg(T, 2.8, 3.2)));
  const legs: Legs = walking ? (walk(T * 1.7, 0.75).legs as Legs) : ll(STAND, KNEEL12, kneel);
  const trem = Math.sin(T * 47) * 3;
  // the collar: in his hand -> dropped (falls, bounces) -> on the floor -> picked up -> in the hero's hand
  const rHand: P = [RX - 70, F12 - 330 + trem], drop = 1.3, landT = 1.55, floorP: P = [3890, F12 - 6];
  const pickA = sm(seg(T, 2.4, 2.6));
  const hHandUp: P = [hx - 56 + 0, F12 - 300];
  let collar: { p: P; hang: boolean; r: number };
  if (T < drop) collar = { p: rHand, hang: true, r: Math.sin(T * 9) * 10 };
  else if (T < landT) { const u = (T - drop) / (landT - drop); collar = { p: [lerp(rHand[0], floorP[0], u), lerp(rHand[1], floorP[1] - 54, u * u)], hang: true, r: 30 * u }; }
  else if (T < 2.45) collar = { p: floorP, hang: false, r: 0 };
  else { const kw: P = [floorP[0], floorP[1] - 10]; const hw = lp(kw, [hx + 90, F12 - 250 - 20 * sm(seg(T, 2.8, 3.2))], sm(seg(T, 2.5, 3.2))); collar = { p: hw, hang: true, r: 0 }; }
  // his arms (faces +x): reach down to the collar when kneeling, then holding it up in front of him
  const armTo = (hb: P, sh: P = [8, -372]): Arm => { const d: P = [hb[0] - sh[0], hb[1] - sh[1]], L = Math.hypot(d[0], d[1]), R = Math.min(L, 165); const h: P = [sh[0] + (d[0] / (L || 1)) * R, sh[1] + (d[1] / (L || 1)) * R]; return [[(sh[0] + h[0]) / 2 + 8, (sh[1] + h[1]) / 2 + 28], h]; };
  const off = legs.off, lean = walking ? 4 : 20 * kneel;
  const toB = (w: P): P => { const v: P = [w[0] - hx, w[1] - F12 - off + 214]; const a = (-lean * Math.PI) / 180; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a) - 214]; };
  const aF: Arm = T < 2.3 ? (walking ? [[30, -300], [40, -230]] : [[30, -300], [60, -240]]) : armTo(toB([collar.p[0] - 2, collar.p[1] - (collar.hang ? 2 : 6)]));
  void hHandUp; void pickA;
  // camera
  let cam: Cam = { s: 0.95, cx: hx + 250, cy: F12 - 380 };
  if (T >= 1.32 && T < 1.85) cam = { s: 3.2, cx: floorP[0] + 10, cy: F12 - 120 };
  else if (T >= 1.85 && T < 3.35) cam = cl({ s: 1.4, cx: 3900, cy: F12 - 340 }, { s: 1.55, cx: 3910, cy: F12 - 360 }, seg(T, 1.85, 3.35));
  else if (T >= 3.35 && T < 5.0) cam = cl({ s: 1.7, cx: 3915, cy: F12 - 430 }, { s: 1.9, cx: 3915, cy: F12 - 430 }, seg(T, 3.35, 5.0));
  else if (T >= 5.0) cam = { s: lerp(4.2, 4.8, (T - 5.0) / 0.625), cx: RX - 6, cy: F12 - 440 };
  const scr = (p: P): P => [W / 2 + cam.s * (p[0] - cam.cx), H / 2 + cam.s * (p[1] - cam.cy)];
  return (
    <Svg>
      <SideCam {...cam}>
        <SetCorridor12 f={f + 900} sideOpen={1} pencil={false} />
        <Contact x={RX} w={70} />
        <LitC id="rr" s={cam.s}><Runner12 x={RX + trem * 0.5} y={F12} flip face="fear" lean={-8} tilt={-6}
          armF={T < drop ? [[40, -340], [70 + trem, -330]] : [[40, -340], [60, -400]]} armB={[[30, -340], [50, -410]]} /></LitC>
        <Contact x={hx} w={80} />
        <LitC id="rh" s={cam.s}><Hero12 x={hx} y={F12} face="cold" lean={lean} legsCustom={legs as never} footRoll={walking} armF={aF} armB={[[-10, -300], [-20, -236]]} /></LitC>
        <Collar12 x={collar.p[0]} y={collar.p[1]} s={1.3} hang={collar.hang} r={collar.r} />
        {T >= landT && T < landT + 0.2 && <g opacity={1 - (T - landT) / 0.2}>{[-30, 0, 30].map((d) => <line key={d} x1={floorP[0] + d} y1={F12 - 14} x2={floorP[0] + d * 1.5} y2={F12 - 34} stroke="#f4eefc" strokeWidth={3} strokeLinecap="round" />)}</g>}
      </SideCam>
      <CorridorLight12 f={f + 900} />
      {T >= 3.4 && T < 5.0 && (() => { const m = scr([hx + 34, F12 - 470]); const o = sm(seg(T, 3.4, 3.5)) * (1 - seg(T, 4.85, 5.0)), sc = 0.85 + 0.15 * sm(seg(T, 3.4, 3.55));
        return <g opacity={o} transform={`translate(${W / 2} 380) scale(${sc}) translate(${-W / 2} -380)`}><Bubble x={W / 2 - 340} y={230} w={680} lines={["That dog", "kept me human."]} tail={[Math.min(W - 80, Math.max(80, m[0])), Math.min(m[1] - 30, 700)]} fs={60} /></g>; })()}
    </Svg>
  );
};

/* ================= black + the walk away (owner plan 2026-12-26) =================
   BLACK 1.875 s: pure black (the scream is sound only)
   WALK  5.625 s: 0.0 fade up at the window: the runner still on the floor, rain; he turns and walks away down the corridor
                  1.5 tracking past the guards on the floor, the neon flickering;  3.2 close: the red collar wrapped round his knuckles
                  4.4 wide: he walks into the light of the open side door; 5.0 fade to black                                    */
export const BLACK12_S = 1.875, WALK12_S = 5.625;
const BlackShot12: React.FC<{ f: number }> = () => <Svg><rect width={W} height={H} fill="#000" /></Svg>;
const WalkShot12: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30;
  const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
  const V = 300, hx = T < 0.7 ? 3760 : 3760 - V * (T - 0.7);
  const walking = T >= 0.7, wk = walk(T * 1.55, 0.72);
  const sw = walking ? Math.sin(T * 1.55 * Math.PI * 2) : 0;
  const hand: P = [14 + 26 * sw, -228];
  const aF: Arm = [[8 + 12 * sw, -300], hand], aB: Arm = [[-8 - 12 * sw, -300], [-14 - 26 * sw, -228]];
  const handW: P = [hx - hand[0], F12 + hand[1]];
  let cam: Cam = cl({ s: 1.1, cx: 3900, cy: F12 - 320 }, { s: 1.0, cx: hx - 120, cy: F12 - 320 }, sm(seg(T, 0.6, 1.6)));
  if (T >= 3.2 && T < 4.4) cam = { s: lerp(6.2, 7.0, (T - 3.2) / 1.2), cx: handW[0] - 4, cy: handW[1] + 4 };
  else if (T >= 4.4) cam = { s: 0.85, cx: 2560, cy: F12 - 380 };
  const fadeIn = 1 - sm(seg(T, 0, 0.9)), fadeOut = sm(seg(T, 5.0, 5.6));
  const doorGlow = 0.5 + 0.5 * sm(seg(T, 4.4, 5.2));
  const bodies: [number, number][] = [[2300, -86], [2470, 86], [2600, -84], [2760, 86], [2860, 84], [3150, -86]];
  return (
    <Svg>
      <SideCam {...cam}>
        <SetCorridor12 f={f + 1100} sideOpen={1} pencil={false} />
        {/* the light pouring out of the open side door */}
        <path d={`M2335,${F12 - 590} L2425,${F12 - 590} L2700,${F12 + 40} L2120,${F12 + 40} Z`} fill="#efe6ff" opacity={0.12 * doorGlow} />
        {bodies.map(([x, r], k) => <g key={k} transform={`rotate(${r} ${x} ${F12})`}><LitC id={`wb${k}`} s={cam.s}><Guard12 x={x} y={F12} face="pain" eye="shut" /></LitC></g>)}
        {/* the runner, still, under the window */}
        <g transform={`rotate(-86 4070 ${F12})`}><LitC id="wr" s={cam.s}><Runner12 x={4070} y={F12} face="fear" eye="shut" /></LitC></g>
        <Contact x={hx} w={80} />
        <g opacity={1 - sm(seg(hx, 2470, 2390))}>
          <LitC id="wh" s={cam.s}><Hero12 x={hx} y={F12} flip={T >= 0.45} face="cold" lean={walking ? 3 : 0} legsCustom={(walking ? wk.legs : STAND) as never} footRoll={walking} armF={aF} armB={aB}
            holdF={<g transform={`translate(${hand[0]} ${hand[1]})`}>
              {/* a clenched fist (knuckles forward) */}<rect x={-15} y={-14} width={30} height={28} rx={10} fill="#eeeef2" stroke="#121416" strokeWidth={2.2} /><path d="M-15,-6 Q-19,-2 -15,2 M-15,3 Q-19,7 -15,11" fill="none" stroke="#121416" strokeWidth={1.4} />
              {/* the collar, wrapped twice round his knuckles, the gold tag hanging */}
              <path d="M-13,-6 Q0,-12 13,-6" fill="none" stroke={COLLAR_RED} strokeWidth={5.5} strokeLinecap="round" />
              <path d="M-14,2 Q0,-3 14,2" fill="none" stroke={COLLAR_RED} strokeWidth={5.5} strokeLinecap="round" />
              <path d={`M8,6 Q${10 + 4 * sw},16 ${6 + 6 * sw},24`} fill="none" stroke={COLLAR_RED} strokeWidth={4} strokeLinecap="round" />
              <circle cx={6 + 6 * sw} cy={28} r={4.4} fill="#e2b84a" stroke="#121416" strokeWidth={1.4} /></g>} /></LitC>
        </g>
      </SideCam>
      <CorridorLight12 f={f + 1100} />
      <rect width={W} height={H} fill="#000" opacity={Math.max(fadeIn, fadeOut)} />
    </Svg>
  );
};

export const D12M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "hook", frames: Math.round(HOOK12_S * 30), el: HookShot },
  { id: "chase", frames: Math.round(CHASE12_S * 30), el: ChaseShot },
  { id: "pile", frames: Math.round(PILE12_S * 30), el: PileShot },
  { id: "flash", frames: Math.round(FLASH12_S * 30), el: FlashShot12 },
  { id: "look", frames: Math.round(LOOK12_S * 30), el: LookShot12 },
  { id: "break", frames: Math.round(BREAK12_S * 30), el: BreakShot12 },
  { id: "pencil", frames: Math.round(PENCIL12_S * 30), el: PencilShot12 },
  { id: "runner", frames: Math.round(RUNNER12_S * 30), el: RunnerShot12 },
  { id: "black", frames: Math.round(BLACK12_S * 30), el: BlackShot12 },
  { id: "walk", frames: Math.round(WALK12_S * 30), el: WalkShot12 },
];
export const Day12Motion: React.FC<{ i: number; tilt?: number }> = ({ i, tilt }) => { const f = useCurrentFrame() / 2; const M = D12M[i] as { el: React.FC<{ f: number; tilt?: number }> }; return <M.el f={f} tilt={tilt} />; };
