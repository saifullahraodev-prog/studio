// Day 7 ("GLOVES") fighting kit step: the two-fighter EXCHANGE (owner 2026-12-17). Lit ring, 9:16, ELECTROSOULS cut.
// Every blow is either LANDED (defender's head snaps back, impact ring + sweat spray + camera shake), BLOCKED (gloves
// slammed back into the guard), DUCKED or PULLED (the defender moves on the same beat and the punch misses).
// The gap between them is solved so a jab at full extension just reaches the other face.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, rng } from "./kit";
import { boxPose, torsoToWorld, BOX_SHOULDER, Hit, Punch, PunchKind } from "./box";
import { BEAT_S } from "./exercise-test";
import { F_RING } from "./day07-sets";
import { RIVAL_S } from "./day07-cast";
import { LitRing } from "./day07-lit";

type P = [number, number];
type BP = ReturnType<typeof boxPose>;
const rad = (d: number) => (d * Math.PI) / 180;

/* ---------- geometry in the world (flip = the rival, who faces left) ---------- */
const mirror = (p: P, cx: number, flip?: boolean): P => (flip ? [2 * cx - p[0], p[1]] : p);
/** World x where the Stick is placed for a pose (dx moves him toward the opponent). */
export const standX = (X: number, p: BP, s: number, flip?: boolean) => (flip ? X - p.dx * s : X + p.dx * s);
/** Front of the glove on one arm (hand + 34 px along the forearm). */
export const gloveFront = (p: BP, arm: "F" | "B", X: number, s: number, flip?: boolean): { at: P; dir: P } => {
  const x = standX(X, p, s, flip), pose = { dx: 0, lean: p.lean, legs: p.legs } as Parameters<typeof torsoToWorld>[1];
  const a = arm === "F" ? p.armF : p.armB;
  const e = mirror(torsoToWorld(a[0], pose, x, F_RING, s), x, flip), h = mirror(torsoToWorld(a[1], pose, x, F_RING, s), x, flip);
  const L = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1, d: P = [(h[0] - e[0]) / L, (h[1] - e[1]) / L];
  return { at: [h[0] + d[0] * 34 * s, h[1] + d[1] * 34 * s], dir: d };
};
/** Centre of the head (the head turns with tilt about the neck, then the torso leans about the hip). */
export const headAt = (p: BP, X: number, s: number, flip?: boolean): P => {
  const a = rad(p.tilt), c: P = [4 - 40 * Math.sin(a) * 0, -400 - 40 * Math.cos(a)];
  const hc: P = [4 + 40 * Math.sin(a), c[1]];
  const x = standX(X, p, s, flip), pose = { dx: 0, lean: p.lean, legs: p.legs } as Parameters<typeof torsoToWorld>[1];
  return mirror(torsoToWorld(hc, pose, x, F_RING, s), x, flip);
};
// Solve the gap once: hero's jab at impact, rival standing in guard. The glove front sinks 10 px into his face.
// Aim: each fighter's straight punches land at the OTHER's head height (the rival is 8% bigger).
export const AIM_H = -34, AIM_R = 18;
export const GAP = (() => {
  const jab = boxPose(0, [{ t: 0, kind: "jab" }], { gloves: true, energy: 0, aim: AIM_H });
  const g = gloveFront(jab, "F", 0, 1);
  const rv = boxPose(0, [], { gloves: true, energy: 0 });
  const face = headAt(rv, 0, RIVAL_S, true)[0] - 46 * RIVAL_S;            // face front when the rival stands at x = 0
  return g.at[0] + 10 - face;
})();

/* ---------- the choreography: [beat, attacker, punch, result, power] ---------- */
type Res = "land" | "block" | "duck" | "pull";
type Ex = [number, "H" | "R", PunchKind, Res, number?];
const BUILD: Ex[] = [[2, "H", "jab", "block"], [4, "R", "jab", "pull"], [6, "H", "jab", "land", 0.6], [7, "R", "jab", "block"], [7.5, "R", "cross", "duck"]];
const BARS: Ex[] = [
  [0, "H", "cross", "land", 1.4], [1, "R", "jab", "block"], [2, "R", "cross", "duck"], [3, "H", "hook", "land", 1.0],
  [4, "R", "jab", "land", 0.6], [5, "H", "jab", "block"], [5.5, "H", "cross", "land", 1.0], [6, "R", "hook", "pull"], [7, "H", "upper", "land", 1.2],
  [8, "R", "jab", "block"], [9, "R", "cross", "land", 1.0], [10, "H", "jab", "land", 0.5], [10.5, "H", "jab", "land", 0.5], [11, "H", "cross", "land", 1.1],
  [12, "H", "jab", "duck"], [13, "R", "upper", "land", 1.2], [14, "H", "cross", "block"], [15, "H", "hook", "land", 1.0],
];
export const EXCHANGE: Ex[] = [...BUILD, ...BARS.map(([b, ...r]) => [8 + b, ...r] as Ex), ...BARS.map(([b, ...r]) => [24 + b, ...r] as Ex).filter((e) => e[0] < 39.5)];
const scripts = (() => {
  const H: Punch[] = [], R: Punch[] = [], hitH: Hit[] = [], hitR: Hit[] = [];
  for (const [b, who, kind, res, pw] of EXCHANGE) {
    const t = b * BEAT_S, mine = who === "H" ? H : R, theirs = who === "H" ? R : H, theirHits = who === "H" ? hitR : hitH;
    mine.push({ t, kind });
    if (res === "duck") theirs.push({ t, kind: "duck" });
    if (res === "pull") theirs.push({ t, kind: "pull" });
    if (res === "land") theirHits.push({ t, kind: "head", power: pw ?? 1 });
    if (res === "block") theirHits.push({ t, kind: "block", power: 0.8 });
  }
  return { H, R, hitH, hitR };
})();

/* ---------- impact FX (landed: bright ring, streaks, sweat; blocked: small dull ring) ---------- */
export const Impact: React.FC<{ u: number; at: P; dir: P; power: number; landed: boolean; seed: number }> = ({ u, at, dir, power, landed, seed }) => {
  const k = Math.min(1, u / (landed ? 0.2 : 0.12));
  if (k >= 1) return null;
  const r = rng(seed), ang = Math.atan2(dir[1], dir[0]);
  const drops = landed ? Array.from({ length: 7 }, () => ({ a: ang + (r() - 0.5) * 1.3, v: 380 + r() * 420, s: 3 + r() * 3 })) : [];
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={(landed ? 14 : 8) + (landed ? 95 : 40) * power * Math.sqrt(k)} fill="none" stroke={landed ? "#ffffff" : "#c9cdd1"}
        strokeWidth={(landed ? 7 : 4) * (1 - k)} opacity={(landed ? 0.95 : 0.6) * (1 - k)} style={{ mixBlendMode: "screen" }} />
      {landed && <circle cx={at[0]} cy={at[1]} r={26 * power * (1 - k)} fill="#ffffff" opacity={0.7 * (1 - k)} style={{ mixBlendMode: "screen" }} />}
      {landed && [-0.5, -0.17, 0.17, 0.5].map((da, i) => {
        const a = ang + da, l0 = 30 + 40 * k, l1 = l0 + 60 * power * (1 - k);
        return <line key={i} x1={at[0] + Math.cos(a) * l0} y1={at[1] + Math.sin(a) * l0} x2={at[0] + Math.cos(a) * l1} y2={at[1] + Math.sin(a) * l1}
          stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.9 * (1 - k)} />;
      })}
      {drops.map((d, i) => {
        const tt = u, x = at[0] + Math.cos(d.a) * d.v * tt, y = at[1] + Math.sin(d.a) * d.v * tt + 900 * tt * tt;
        return <ellipse key={i} cx={x} cy={y} rx={d.s} ry={d.s * 1.5} fill="#dfeaf5" opacity={0.85 * (1 - k)} />;
      })}
    </g>
  );
};

export const ExchangeTest: React.FC = () => {
  const n = useCurrentFrame(), t = n / 60, sH = 1, sR = RIVAL_S;
  const HX = 330, RX = HX + GAP;
  const hAt = (tt: number) => boxPose(tt, scripts.H, { beat: BEAT_S, gloves: true, hits: scripts.hitH, aim: AIM_H });
  const rAt = (tt: number) => boxPose(tt, scripts.R, { beat: BEAT_S, gloves: true, hits: scripts.hitR, bounceAt: 0.08, aim: AIM_R });
  const hp = hAt(t), rp = rAt(t);
  // motion smear on any fast punching arm (both fighters)
  const smearOf = (p: BP, at: (tt: number) => BP, X: number, s: number, flip?: boolean, col = "#f0d0cc") => p.hot && p.hot.e > 0.05 ? [1, 2, 3, 4, 5].map((k) => {
    const q = at(t - (k * 0.16) / 60), arm = p.hot!.arm === "F" ? q.armF : q.armB, x = standX(X, q, s, flip);
    const pose = { dx: 0, lean: q.lean, legs: q.legs } as Parameters<typeof torsoToWorld>[1];
    const pts = [BOX_SHOULDER, arm[0], arm[1]].map((v) => mirror(torsoToWorld(v, pose, x, F_RING, s), x, flip));
    return <polyline key={`${flip ? "r" : "h"}${k}`} points={pts.map((v) => v.join(",")).join(" ")} fill="none" stroke={col} strokeWidth={34 * s}
      strokeLinecap="round" strokeLinejoin="round" opacity={0.13 * (1 - k / 6)} />;
  }) : null;
  // impacts: where the attacker's glove is at the moment of contact
  let shake = 0;
  const fx = EXCHANGE.map(([b, who, kind, res, pw], i) => {
    if (res !== "land" && res !== "block") return null;
    const ti = b * BEAT_S, u = t - ti;
    if (u < 0 || u > 0.3) return null;
    const lead = kind === "jab" || kind === "hook", ap = who === "H" ? hAt(ti) : rAt(ti);
    const g = who === "H" ? gloveFront(ap, lead ? "F" : "B", HX, sH) : gloveFront(ap, lead ? "F" : "B", RX, sR, true);
    const power = res === "land" ? pw ?? 1 : 0.6;
    if (res === "land") shake += 10 * power * Math.exp(-u * 20) * Math.sin(u * 95);
    return <Impact key={i} u={u} at={g.at} dir={g.dir} power={power} landed={res === "land"} seed={i * 7 + 3} />;
  });
  // crowd: wakes at the drop, jumps when the hero lands something big
  const big = EXCHANGE.filter((e) => e[1] === "H" && e[3] === "land" && (e[4] ?? 1) >= 1).map((e) => e[0] * BEAT_S);
  const cheer = (t > 8 * BEAT_S ? 0.25 : 0) + Math.max(0, ...big.map((tb) => (t >= tb && t < tb + 0.9 ? 0.75 * (1 - (t - tb) / 0.9) : 0)));
  const mid = (HX + RX) / 2, Z = 1.55;
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${540 - Z * mid + shake} ${1150 - Z * (F_RING - 210) + shake * 0.4}) scale(${Z})`}>
          <LitRing f={n / 2} hero={hp} heroX={HX} rival={rp} rivalX={RX} cheer={cheer}
            smear={<g>{smearOf(hp, hAt, HX, sH)}{smearOf(rp, rAt, RX, sR, true, "#9aa0a6")}</g>} fx={<g>{fx}</g>} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
export const _d7f = { headAt };
