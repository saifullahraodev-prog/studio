// Day 9 ("BLINDFOLD") cast, reference style (owner 2026-12-21: "use reference style for all").
// Thin stick people seen side-on: blue-gray limbs and body with a dark ink edge, a light gray round head, and a RED
// band over the eyes with two short tails at the back. The hero is white. Everyone walks with walkGait (gait.ts),
// each a little out of step. Rig units match Stick: hip (0,-214), shoulder (0,-368); a person at s = 1 is ~490 px tall.
import React from "react";
import { rng } from "./kit";
import { walkGait } from "./gait";

type P = [number, number];
export const INK9 = "#101216", RED9 = "#ff3434";
export const BODY9 = "#5d6676", HEAD9 = "#aeb5bf", HERO_BODY = "#f4f6f8", HERO_HEAD = "#ffffff";
const HEAD_C: P = [6, -432], HEAD_R = 44;

export type WalkerProps = {
  x: number; y: number; s?: number; t?: number; flip?: boolean;
  hero?: boolean; band?: boolean; body?: string; head?: string;
  /** fog: 0 = full colour, 1 = melted into the fog colour */ fade?: number; fogC?: string;
  /** "fall" = arms flung up, knees bent (rotate the whole figure with rot) */ pose?: "walk" | "stand" | "fall"; rot?: number;
};
const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("")}`;
};
/** the red blindfold: a band round the head at eye level, knot + two tails at the back */
export const Band: React.FC<{ fade?: number; fogC?: string; sway?: number }> = ({ fade = 0, fogC = "#2a3037", sway = 0 }) => {
  const c = mix(RED9, fogC, fade * 0.8), dark = mix("#a81c1c", fogC, fade * 0.8);
  const [cx, cy] = HEAD_C;
  return (
    <g>
      {/* tails behind the head */}
      <path d={`M${cx - HEAD_R + 4},${cy - 4} q${-26},${8 + sway} ${-44},${30 + sway * 2} l${10},${6} q${16},${-18} ${36},${-26} Z`} fill={dark} stroke={INK9} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${cx - HEAD_R + 4},${cy - 2} q${-30},${0 + sway} ${-52},${14 + sway} l${4},${10} q${22},${-6} ${48},${-14} Z`} fill={c} stroke={INK9} strokeWidth={3} strokeLinejoin="round" />
      {/* the band itself, clipped to the head circle */}
      <defs><clipPath id={`hb${Math.round(cx)}`}><circle cx={cx} cy={cy} r={HEAD_R + 1} /></clipPath></defs>
      <g clipPath={`url(#hb${Math.round(cx)})`}>
        <path d={`M${cx - HEAD_R - 4},${cy - 18} Q${cx},${cy - 26} ${cx + HEAD_R + 4},${cy - 20} L${cx + HEAD_R + 4},${cy + 8} Q${cx},${cy + 2} ${cx - HEAD_R - 4},${cy + 10} Z`} fill={c} />
        <path d={`M${cx - HEAD_R},${cy - 10} Q${cx},${cy - 18} ${cx + HEAD_R},${cy - 12}`} stroke="#ff9a9a" strokeWidth={4} fill="none" opacity={0.6 * (1 - fade)} />
        <path d={`M${cx - HEAD_R - 4},${cy + 10} Q${cx},${cy + 2} ${cx + HEAD_R + 4},${cy + 8}`} stroke={INK9} strokeWidth={3} fill="none" />
        <path d={`M${cx - HEAD_R - 4},${cy - 18} Q${cx},${cy - 26} ${cx + HEAD_R + 4},${cy - 20}`} stroke={INK9} strokeWidth={3} fill="none" />
      </g>
      <circle cx={cx - HEAD_R + 6} cy={cy - 4} r={7} fill={dark} stroke={INK9} strokeWidth={2.5} />
    </g>
  );
};

const Seg: React.FC<{ pts: P[]; w: number; c: string; ink?: number }> = ({ pts, w, c, ink = 6 }) => {
  const d = `M${pts.map((p) => p.join(",")).join(" L")}`;
  return <g><path d={d} stroke={INK9} strokeWidth={w + ink} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
const footTip = (ankle: P, deg: number): P => { const a = (deg * Math.PI) / 180; return [ankle[0] + Math.cos(a) * 26, ankle[1] + Math.sin(a) * 26]; };

export const Walker: React.FC<WalkerProps> = ({ x, y, s = 1, t = 0, flip, hero, band = true, body, head, fade = 0, fogC = "#2a3037", pose = "walk", rot = 0 }) => {
  const bc = mix(body ?? (hero ? HERO_BODY : BODY9), fogC, fade), hc = mix(head ?? (hero ? HERO_HEAD : HEAD9), fogC, fade);
  const back = mix(bc, "#000000", 0.22);
  let legsF: [P, P], legsB: [P, P], armF: [P, P], armB: [P, P], off = 0, lean = 4, fF = 0, fB = 0, tilt = 0;
  if (pose === "walk") {
    const g = walkGait(t, { stride: 0.8, lean: 5, armSwing: 0.8 });
    legsF = g.legs.F; legsB = g.legs.B; armF = g.armF; armB = g.armB; off = g.legs.off; lean = g.lean; fF = g.footAngleF; fB = g.footAngleB; tilt = g.headTilt;
  } else if (pose === "stand") {
    legsF = [[6, -106], [8, 0]]; legsB = [[-6, -106], [-8, 0]]; armF = [[8, -286], [12, -206]]; armB = [[-6, -286], [-8, -206]];
  } else {
    legsF = [[60, -150], [20, -60]]; legsB = [[-40, -140], [-90, -70]]; armF = [[50, -440], [90, -520]]; armB = [[-40, -440], [-70, -530]]; lean = 0;
  }
  const hip: P = [0, -214], sh: P = [0, -368];
  const lw = 15, tw = 20;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s}) translate(0 ${off})`}>
      {/* back arm + back leg */}
      <g transform={`rotate(${lean} 0 -214)`}><Seg pts={[sh, armB[0], armB[1]]} w={lw} c={back} /></g>
      <Seg pts={[hip, legsB[0], legsB[1], footTip(legsB[1], fB)]} w={lw} c={back} />
      {/* front leg */}
      <Seg pts={[hip, legsF[0], legsF[1], footTip(legsF[1], fF)]} w={lw} c={bc} />
      <g transform={`rotate(${lean} 0 -214)`}>
        {/* torso + neck */}
        <Seg pts={[hip, [2, -300], sh, [4, -392]]} w={tw} c={bc} />
        {/* head */}
        <g transform={`rotate(${tilt} 4 -392)`}>
          <circle cx={HEAD_C[0]} cy={HEAD_C[1]} r={HEAD_R} fill={hc} stroke={INK9} strokeWidth={5} />
          <path d={`M${HEAD_C[0] - 30},${HEAD_C[1] - 26} Q${HEAD_C[0] - 4},${HEAD_C[1] - 46} ${HEAD_C[0] + 24},${HEAD_C[1] - 34}`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.35 * (1 - fade)} strokeLinecap="round" />
          {band && <Band fade={fade} fogC={fogC} sway={Math.sin(t * 6.28) * 3} />}
        </g>
        {/* front arm */}
        <Seg pts={[sh, armF[0], armF[1]]} w={lw} c={bc} />
      </g>
    </g>
  );
};

export type CrowdPerson = { x: number; y: number; s: number; t: number; fade: number; hero?: boolean; band: boolean; flip?: boolean };
/** A packed walking crowd: depth rows from yFar to yNear, people shoulder to shoulder (overlapping), each out of step,
 *  smaller and foggier toward the back. bandAt decides who already wears a band (e.g. only past the machine). */
export function crowd(o: { seed: number; rows: number; yFar: number; yNear: number; sFar: number; sNear: number; xL: (y: number) => number; xR: (y: number) => number;
  gap?: number; bandAt?: (x: number, y: number) => boolean; fadeFar?: number; flip?: boolean; skip?: (x: number, y: number) => boolean }): CrowdPerson[] {
  const r = rng(o.seed), out: CrowdPerson[] = [], gap = o.gap ?? 70;
  for (let row = 0; row < o.rows; row++) {
    const u = o.rows === 1 ? 1 : row / (o.rows - 1), y = o.yFar + (o.yNear - o.yFar) * u * u, s = o.sFar + (o.sNear - o.sFar) * u;
    const a = o.xL(y), b = o.xR(y), step = gap * s;
    for (let x = a + r() * step; x < b; x += step * (0.8 + r() * 0.5)) {
      const yy = y + (r() - 0.5) * 14 * s;
      if (o.skip && o.skip(x, yy)) continue;
      out.push({ x, y: yy, s: s * (0.94 + r() * 0.12), t: r(), fade: (o.fadeFar ?? 0.85) * Math.pow(1 - u, 0.7), band: o.bandAt ? o.bandAt(x, yy) : true, flip: o.flip });
    }
  }
  return out.sort((p, q) => p.y - q.y);
}
/** draw a crowd list with cheap contact shadows; t0 moves everyone's walk cycle (pass the scene time) */
export const CrowdView: React.FC<{ people: CrowdPerson[]; t0?: number; fogC?: string; shadow?: number }> = ({ people, t0 = 0, fogC, shadow = 0.45 }) => (
  <g>{people.map((p, i) => <g key={i}>
    {shadow > 0 && <ellipse cx={p.x + 10 * p.s} cy={p.y + 3} rx={70 * p.s} ry={9 * p.s} fill="#000" opacity={shadow * (1 - p.fade)} />}
    <Walker x={p.x} y={p.y} s={p.s} t={p.t + t0} hero={p.hero} band={p.band} fade={p.fade} fogC={fogC} flip={p.flip} />
  </g>)}</g>
);
