// Day 12 ("KEPT ME HUMAN") motion tests, silent, 30 fps timing (rendered at 60). f = frame in 30 fps units, t = seconds.
//   hook   0-3.75 s: he walks into the neon corridor, pistol up; two shots, two guards drop (a little red);
//          the runner at the far end flinches, turns and bolts; the camera tracks him side-on (owner 2026-12-26).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Light } from "./day01-sets";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { runCycle, runStride } from "./day04-cast";
import { walk } from "./people";
import { SetCorridor12, CorridorLight12, F12, RIM12 } from "./day12-sets";
import { Hero12, Guard12, Runner12, Pistol12, AIM1_F, AIM1_B, BLOOD12 } from "./day12-cast";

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

/* ================= hook ================= */
export const HOOK12_S = 3.75;
const HookShot: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  // him: walks in from the left at a steady 165 px/s, the pistol up in both hands the whole time
  // ...and when the runner bolts he breaks into a run after him (1.8 s on)
  const HX0 = 230, HV = 165, HGO = 1.8, HR = 390, hRun = t >= HGO;
  const hx = hRun ? HX0 + HV * HGO + HR * (t - HGO) : HX0 + HV * t, ph = (Math.min(t, HGO) * HV / 350) * Math.PI * 2, wk = walk(ph, 0.85);
  const hrc = runCycle(Math.max(0, t - HGO) * HR / runStride(0.85), 0.85), rk = sm(seg(t, HGO, HGO + 0.18));
  const hLegs = hRun ? ll(wk.legs as Legs, hrc.legs as Legs, rk) : (wk.legs as Legs);
  const SHOTS = [0.62, 1.22], G = [{ x: 640, at: SHOTS[0] }, { x: 860, at: SHOTS[1] }];
  const fire = (at: number) => (t >= at && t < at + 0.06 ? 1 - (t - at) / 0.06 : 0);
  const recoil = SHOTS.reduce((a, at) => a + (t >= at ? Math.max(0, 1 - (t - at) / 0.14) : 0), 0);
  const RUN_F: Arm = [[54, -326], [100, -340]], RUN_B: Arm = [[-20, -320], [-40, -258]];
  const aimF: Arm = hRun ? [lp(AIM1_F[0], RUN_F[0], rk), lp(AIM1_F[1], RUN_F[1], rk)] : [[AIM1_F[0][0] - 6 * recoil, AIM1_F[0][1] - 6 * recoil], [AIM1_F[1][0] - 10 * recoil, AIM1_F[1][1] - 12 * recoil]];
  const aimB: Arm = hRun ? [lp(AIM1_B[0], RUN_B[0], rk), lp(AIM1_B[1], RUN_B[1], rk)] : [[AIM1_B[0][0] - 6 * recoil, AIM1_B[0][1] - 6 * recoil], [AIM1_B[1][0] - 10 * recoil, AIM1_B[1][1] - 12 * recoil]];
  const muzzle = (tt: number): P => [HX0 + HV * tt + AIM1_F[1][0] + 58, F12 - (hLegs.off ?? 0) - AIM1_F[1][1] * -1 - 9];
  // the runner: at the far end, flinches at the first shot, turns at 1.45 and bolts right
  const RX0 = 1210, RGO = 1.3, RV = 460, rRun = t >= RGO, rx = rRun ? RX0 + RV * (t - RGO) : RX0;
  const rrc = runCycle(Math.max(0, t - RGO) * RV / runStride(0.95), 0.95), flinch = sm(seg(t, SHOTS[0], SHOTS[0] + 0.2));
  // the camera: holds the corridor, then slides right with him and the runner, a small kick on each shot
  const mid = (hx + rx) / 2, cam: Cam = { s: 1.0, cx: lerp(730, mid + 40, sm(seg(t, 1.15, 1.85))), cy: 1160 };
  const sk = SHOTS.reduce((a, at) => { const q = shake(t, at, 7, 0.22); return [a[0] + q[0], a[1] + q[1]] as P; }, [0, 0] as P);
  return (
    <Svg>
      <g transform={`translate(${sk[0]} ${sk[1]})`}>
        <SideCam {...cam}>
          <SetCorridor12 f={f} />
          {/* the guards: one reaching into his jacket, one raising his gun; each drops on his shot */}
          {G.map((g, n) => {
            const fk = fallK(t, g.at), raise = sm(seg(t, 0.2 + n * 0.4, 0.55 + n * 0.4));
            const gArmF: Arm = n === 0 ? [[22, -330], [lerp(30, 14, raise), lerp(-260, -350, raise)]] : [[44, -340], [lerp(40, 96, raise), lerp(-280, -360, raise)]];
            return (
              <g key={n}>
                <Contact x={g.x + 120 * fk.k} w={lerp(70, 160, fk.k)} />
                <g transform={`translate(0 ${fk.hop}) rotate(${fk.rot} ${g.x} ${F12})`}>
                  <LitC id={`hg${n}`} s={cam.s}><Guard12 x={g.x} y={F12} flip face={t >= g.at ? "pain" : "calm"} blood={t >= g.at ? 1 : 0}
                    armF={fk.k > 0 ? [[30, -320], [60, -260]] : gArmF} armB={[[-10, -300], [-14, -222]]}
                    holdF={n === 1 && fk.k < 0.3 ? <Pistol12 x={gArmF[1][0]} y={gArmF[1][1]} r={lerp(60, 0, raise)} /> : undefined} /></LitC>
                </g>
                <Spray x={g.x + 6} y={F12 - 330} t={t} at={g.at} />
              </g>
            );
          })}
          {/* the runner */}
          <Contact x={rx} w={70} />
          <LitC id="hr" s={cam.s}><Runner12 x={rx} y={F12} flip={!rRun} face={t >= SHOTS[0] ? "fear" : "sneer"}
            lean={rRun ? rrc.lean + 6 : -8 * flinch} legsCustom={(rRun ? ll(STAND, rrc.legs as Legs, sm(seg(t, RGO, RGO + 0.12))) : STAND) as never} footRoll={rRun}
            armF={rRun ? [[30, -320], [64, -300]] : [[30, -340], [lerp(40, 60, flinch), lerp(-300, -420, flinch)]]} armB={rRun ? [[-30, -320], [-60, -280]] : [[20, -340], [lerp(20, 50, flinch), lerp(-300, -410, flinch)]]} /></LitC>
          {/* him */}
          <Contact x={hx} w={80} />
          <LitC id="hh" s={cam.s}><Hero12 x={hx} y={F12} face="cold" lean={hRun ? (hrc.lean + 4) * rk : 0} footRoll={hRun} legsCustom={hLegs as never} armF={aimF} armB={aimB}
            holdF={<Pistol12 x={aimF[1][0]} y={aimF[1][1]} fire={SHOTS.reduce((a, at) => Math.max(a, fire(at)), 0)} />} /></LitC>
          {SHOTS.map((at, n) => <Tracer12 key={n} a={muzzle(at)} b={[G[n].x + 4, F12 - 330]} t={t} at={at} />)}
          {SHOTS.map((at, n) => fire(at) > 0 && <Light key={n} id={`mf${n}`} x={muzzle(at)[0]} y={muzzle(at)[1]} rx={420} ry={420} c="#ffd27a" o={0.5 * fire(at)} />)}
        </SideCam>
      </g>
      <CorridorLight12 f={f} />
    </Svg>
  );
};

export const D12M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "hook", frames: Math.round(HOOK12_S * 30), el: HookShot },
];
export const Day12Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2; const M = D12M[i]; return <M.el f={f} />; };
