// v13 rig check reel (not used in videos): the same five actions with the old rig (top) and the v13 physics rig (bottom).
// 1 walk  2 sprint + stop  3 carry a full can  4 lightning strike reaction  5 branch swing that knocks a can off a post
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HatArt, INK, Kit } from "./char";
import { Lit, ST } from "./benz";
import { act, ant, crouch, feel, fly, gait, hurry, idle, kick, mixS, spr, stand, walk } from "./motion";
import type { Pose } from "./char";
import { Bolt, Branch, Flash, HairFire, WaterCan } from "./sullivan-kit";

type PP = Partial<Pose>;
const V = { soft: true, face: "v12" as const, shoe: "#2A221E", cuffs: "#F4F0E6", shirt: "#A3A08A", sleeve: "#A3A08A", pants: "#3E5A3A", tie: "#3E4A34", hair: "side" as const, hairC: "#4A3424" };
const OLD: Kit = { ...V, body: "v11", hat: "ranger" }, OLD_B: Kit = { ...OLD, hat: undefined };
const NEW: Kit = { ...V, body: "v13", hat: "ranger" }, NEW_B: Kit = { ...NEW, hat: undefined };
const GY = 820, S = 0.95, SEG = 120, HEAD = 334;
const TITLES = ["WALK", "SPRINT + STOP", "CARRY A FULL CAN", "STRUCK BY LIGHTNING", "SWING + HIT"];
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const Scene: React.FC<{ i: number; T: number; nw: boolean }> = ({ i, T, nw }) => {
  const t = T, tau = T - i * SEG, T0 = i * SEG;
  const K = nw ? NEW : OLD, KB = nw ? NEW_B : OLD_B;
  if (i === 0) {
    const X = (tt: number) => 140 + 5.3 * (tt - T0);
    return nw ? ST({ t, x: X(t), y: GY, s: S, id: "a", kit: K, expr: "calm", look: 6, pose: gait((X(t) - 140) / S), motion: (tt) => gait((X(tt) - 140) / S), path: (tt) => [X(tt), GY] })
      : ST({ t, x: X(t), y: GY, s: S, id: "a", kit: K, expr: "calm", look: 6, pose: walk(t, 0, 0.21) });
  }
  if (i === 1) {
    const STOP = 62, X = (tt: number) => 80 + 600 * (1 - Math.exp(-Math.min(tt - T0, STOP) / 34));
    if (!nw) return ST({ t, x: X(t), y: GY, s: S, id: "b", kit: K, expr: tau > STOP ? "happy" : "determined", look: 6, pose: mixS(hurry(t), idle(t), t, T0 + STOP) });
    const P = (tt: number): PP => { const run = gait((X(tt) - 80) / S, { run: true });
      const f = gait((X(T0 + STOP) - 80) / S, { run: true }), base = stand(tt, 0.3, { footL: [f.footL![0], -7], footR: [f.footR![0], -7] });
      const k = kick(tt, T0 + STOP, 0.3, 0.12), brake = { ...base, lean: (base.lean ?? 0) - 9 * k, hipY: (base.hipY ?? 0) - 14 * k, armL: [40 * k, 30] as [number, number], armR: [50 * k - 6, 40] as [number, number] };
      return mixS(run, brake, tt, T0 + STOP); };
    const fe = feel(t, [[T0, "determined"], [T0 + STOP + 1, "worried"], [T0 + STOP + 26, "happy"]]);
    return ST({ t, x: X(t), y: GY, s: S, id: "b", kit: K, ...fe, look: 6, pose: P(t), motion: P, path: (tt) => [X(tt), GY] });
  }
  if (i === 2) {
    const X = (tt: number) => 150 + 4.6 * (tt - T0);
    if (!nw) return ST({ t, x: X(t), y: GY, s: S, id: "c", kit: K, expr: "calm", look: 6, gr: "hold", pose: { ...walk(t, 0, 0.21), armR: [40, 20] }, hold: <g transform="translate(0 70)"><WaterCan s={1.1} /></g> });
    // the can pulls the arm straight down and the body leans away from it; that arm barely swings
    const P = (tt: number): PP => { const g = gait((X(tt) - 150) / S); return { ...g, lean: 2, tilt: (g.tilt ?? 0) - 3, armR: [g.armR![0] * 0.25 - 4, 4] }; };
    return ST({ t, x: X(t), y: GY, s: S, id: "c", kit: K, expr: "determined", look: 6, gr: "hold", pose: P(t), motion: P, path: (tt) => [X(tt), GY], holdAt: "hang",
      hold: <g transform="translate(0 102)"><WaterCan s={0.86} /></g> });
  }
  if (i === 3) {
    const HIT = 40, x = 520, top: [number, number] = [x + 8, GY - (HEAD + 74) * S], q = tau - HIT;
    const fireK = cl(q / 4) * (1 - cl((tau - 92) / 10));
    const fx = <><Bolt x0={x + 260} y0={-60} x1={top[0]} y1={top[1]} q={q} seed={7} /><Flash q={q} max={0.3} /><HairFire x={top[0]} y={top[1] + 14} s={S} t={t} k={fireK} id={nw ? "hfn" : "hfo"} /></>;
    if (!nw) { const SHOCK: PP = { lean: -6, tilt: -9, hipY: 30, armL: [-122, -38], armR: [124, 36] };
      const pose = act(idle(t, 0.4), SHOCK, t, T0 + HIT, 0.05), k = q / 30;
      return <>{ST({ t, x, y: GY, s: S, id: "d", kit: q < 0 ? K : KB, expr: tau > 98 ? "smug" : q > 0 ? "shocked" : "calm", look: 4, pose })}
        {q > 0 && <g transform={`translate(${top[0] - 260 * k * S} ${top[1] - (620 * k - 900 * k * k) * S}) rotate(${-420 * k}) scale(${S})`}><HatArt hat="ranger" lamp={0} id="fo" /></g>}{fx}</>; }
    // cause -> effect: the strike jolts the whole body (knees buckle, torso snaps back, arms fly up a beat later and come
    // down slowly), the hat is blown off and falls under gravity, spins and bounces, the face goes calm -> shock -> pain -> relief
    const P = (tt: number): PP => { const b = stand(tt, 0.4), k = kick(tt, T0 + HIT, 0.36, 0.09);
      const hitP: PP = { ...b, lean: -10, tilt: -16, hipY: -26, armL: [-125, -50], armR: [135, 40], wrL: -20, wrR: 20 };
      const phew: PP = { ...stand(tt, 0.4), tilt: 6, armR: [70, 105], armL: [8, 12] };
      const p1 = act(act(b, hitP, tt, T0 + HIT, 0), phew, tt, T0 + 96, 0.08);
      return { ...p1, lean: (p1.lean ?? 0) - 7 * k, hipY: (p1.hipY ?? 0) - 10 * Math.abs(k) }; };
    const [hx, hy, hr] = fly(t, T0 + HIT, [top[0], top[1] + 60 * S], [-5.5, -17], { g: 1.15, floor: GY - 4, bounce: 0.3, spin: -16 });
    const fe = feel(t, [[T0, "calm"], [T0 + HIT + 0.5, "shocked"], [T0 + 72, "scared"], [T0 + 98, "worried"], [T0 + 108, "happy"]]);
    return <>{ST({ t, x, y: GY, s: S, id: "d", kit: q < 0 ? K : KB, ...fe, look: 4, pose: P(t), motion: P, fx: tau > 72 && tau < 98 ? ["sweat"] : undefined })}
      {q > 0 && <g transform={`translate(${hx} ${hy}) rotate(${hr}) scale(${S})`}><HatArt hat="ranger" lamp={0} id="fn" /></g>}{fx}</>;
  }
  // 4: swing
  const HIT = 52, x = 330, post = 700, q = tau - HIT;
  const Post = <g><rect x={post - 14} y={GY - 170} width={28} height={170} fill="#6A4A2E" stroke={INK} strokeWidth={5} /></g>;
  const Can = ([cx, cy, r]: [number, number, number]) => <g transform={`translate(${cx} ${cy}) rotate(${r})`}><rect x={-24} y={-56} width={48} height={56} rx={5} fill="#B8C2C8" stroke={INK} strokeWidth={5} /><path d="M-24 -40 H 24 M-24 -16 H 24" stroke={INK} strokeWidth={3} opacity={0.4} /></g>;
  if (!nw) { const back: PP = { lean: -6, armR: [-150, 40] }, swing: PP = { lean: 14, tilt: 8, armR: [110, 20], armL: [60, 40] };
    const pose = act(act(idle(t, 0.4), back, t, T0, 0), swing, t, T0 + HIT - 4, 0.12);
    const c: [number, number, number] = q < 0 ? [post, GY - 170, 0] : [post + 9 * q, GY - 170 - 2 * q, 12 * q];
    return <>{Post}{Can(c)}{ST({ t, x, y: GY, s: S, id: "e", kit: OLD_B, expr: "furious", look: 6, pose, hold: <Branch s={0.9} rot={-70 + 150 * spr(t, T0 + HIT - 4)} /> })}</>; }
  // anticipation (crouch + wind the branch back and up, slow) -> fast strike (hips and torso lead, the arms whip through a beat
  // later) -> follow-through past the target -> recover; the can is knocked off under gravity and bounces
  const P = (tt: number): PP => { const b = stand(tt, 0.4, {}, 1, 1.35), a = ant(tt, T0 + HIT - 8, 22);
    const wind = crouch({ ...b, lean: -8, tilt: -8, hipX: -9, armR: [-165, -40], armL: [-150, -30] }, 0.6);
    const strike: PP = { ...b, lean: 20, tilt: 10, hipX: 12, hipY: -18, armR: [112, 6], armL: [104, 12] };
    const follow: PP = { ...b, lean: 24, tilt: 12, hipX: 14, hipY: -16, armR: [150, -12], armL: [138, -4] };
    const settle: PP = { ...stand(tt, 0.4, {}, 1, 1.35), armR: [40, 30], armL: [20, 20], tilt: 4 };
    return act(act(act(act(b, wind, tt, T0 + 12, 0), strike, tt, T0 + HIT - 9, 0.2), follow, tt, T0 + HIT - 2, 0), settle, tt, T0 + HIT + 26, 0.05) as PP & { a?: number }; };
  const c = fly(t, T0 + HIT, [post, GY - 170], [10, -12], { g: 1.1, floor: GY, bounce: 0.35, spin: 22 });
  const fe = feel(t, [[T0, "determined"], [T0 + 30, "angry"], [T0 + HIT - 3, "furious"], [T0 + HIT + 24, "happy"]]);
  return <>{Post}{Can(c)}{ST({ t, x, y: GY, s: S, id: "e", kit: NEW_B, ...fe, look: 6, gr: "hold", pose: P(t), motion: P, holdAt: "hand", hold: <Branch s={0.9} /> })}</>;
};

const Half: React.FC<{ y0: number; nw: boolean; T: number }> = ({ y0, nw, T }) => {
  const i = Math.min(4, Math.floor(T / SEG));
  return <g transform={`translate(0 ${y0})`}>
    <defs><clipPath id={`hc${y0}`}><rect x={0} y={0} width={1080} height={960} /></clipPath><linearGradient id={`sky${y0}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#9CC3DE" /><stop offset="1" stopColor="#E4EEF0" /></linearGradient></defs>
    <g clipPath={`url(#hc${y0})`}>
      <rect x={0} y={0} width={1080} height={960} fill={`url(#sky${y0})`} />
      <rect x={0} y={GY} width={1080} height={200} fill="#7DA35A" /><path d={`M0 ${GY} H 1080`} stroke="#4E6E3A" strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M${k * 96 + 20} ${GY + 40} l 14 0`} stroke="#5E8444" strokeWidth={5} strokeLinecap="round" />)}
      <Lit l="day"><Scene i={i} T={T} nw={nw} /></Lit>
      <rect x={30} y={30} width={nw ? 470 : 300} height={84} rx={14} fill={nw ? "#1F7A4A" : "#8A2A2A"} />
      <text x={52} y={88} fontSize={50} fontWeight={800} fill="#fff" fontFamily="Arial">{nw ? "AFTER (rig v13)" : "BEFORE"}</text>
      <text x={1050} y={88} fontSize={40} fontWeight={800} fill={INK} textAnchor="end" fontFamily="Arial">{`${i + 1}. ${TITLES[i]}`}</text>
    </g>
  </g>;
};
// 60 fps reel; t in 30-fps units like every stick shot
export const RigLab: React.FC = () => {
  const T = useCurrentFrame() / 2;
  return <AbsoluteFill style={{ background: "#fff" }}><svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <Half y0={0} nw={false} T={T} /><Half y0={960} nw T={T} /><path d="M0 960 H 1080" stroke={INK} strokeWidth={8} />
  </svg></AbsoluteFill>;
};
