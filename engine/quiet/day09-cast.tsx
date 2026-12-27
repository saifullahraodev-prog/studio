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

const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("")}`;
};
/** the red blindfold: a band round the head at eye level, knot + two tails at the back */
export const Band: React.FC<{ fade?: number; fogC?: string; sway?: number }> = ({ fade = 0, fogC = "#2a3037", sway = 0 }) => {
  // the band melts into the fog exactly like the body (no bright red left floating on faded / far figures)
  const c = mix(RED9, fogC, fade), dark = mix("#a81c1c", fogC, fade), vis = 1 - Math.min(1, Math.max(0, (fade - 0.55) / 0.3));
  const [cx, cy] = HEAD_C, hw = HEAD_R * 1.05;                       // ribbon spans headRadius * 2.1, no wider
  if (vis <= 0) return null;
  return (
    <g opacity={vis}>
      {/* tails behind the head */}
      <path d={`M${cx - HEAD_R + 4},${cy - 4} q${-26},${8 + sway} ${-44},${30 + sway * 2} l${10},${6} q${16},${-18} ${36},${-26} Z`} fill={dark} stroke={INK9} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${cx - HEAD_R + 4},${cy - 2} q${-30},${0 + sway} ${-52},${14 + sway} l${4},${10} q${22},${-6} ${48},${-14} Z`} fill={c} stroke={INK9} strokeWidth={3} strokeLinejoin="round" />
      {/* the band itself, clipped to the head circle */}
      <defs><clipPath id={`hb${Math.round(cx)}`}><circle cx={cx} cy={cy} r={HEAD_R + 1} /></clipPath></defs>
      <g clipPath={`url(#hb${Math.round(cx)})`}>
        <path d={`M${cx - hw},${cy - 18} Q${cx},${cy - 26} ${cx + hw},${cy - 20} L${cx + hw},${cy + 8} Q${cx},${cy + 2} ${cx - hw},${cy + 10} Z`} fill={c} />
        <path d={`M${cx - HEAD_R},${cy - 10} Q${cx},${cy - 18} ${cx + HEAD_R},${cy - 12}`} stroke="#ff9a9a" strokeWidth={4} fill="none" opacity={0.6 * (1 - fade)} />
        <path d={`M${cx - hw},${cy + 10} Q${cx},${cy + 2} ${cx + hw},${cy + 8}`} stroke={INK9} strokeWidth={3} fill="none" />
        <path d={`M${cx - hw},${cy - 18} Q${cx},${cy - 26} ${cx + hw},${cy - 20}`} stroke={INK9} strokeWidth={3} fill="none" />
      </g>
      <circle cx={cx - HEAD_R + 6} cy={cy - 4} r={7} fill={dark} stroke={INK9} strokeWidth={2.5} />
    </g>
  );
};

const Seg: React.FC<{ pts: P[]; w: number; c: string; ink?: number; ic?: string }> = ({ pts, w, c, ink = 6, ic = INK9 }) => {
  const d = `M${pts.map((p) => p.join(",")).join(" L")}`;
  return <g><path d={d} stroke={ic} strokeWidth={w + ink} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
const footTip = (ankle: P, deg: number): P => { const a = (deg * Math.PI) / 180; return [ankle[0] + Math.cos(a) * 26, ankle[1] + Math.sin(a) * 26]; };

export type Pose9 = { legsF: [P, P]; legsB: [P, P]; armF: [P, P]; armB: [P, P]; off: number; lean: number; fF: number; fB: number; tilt: number; tx: number };
export type WalkerProps = {
  x: number; y: number; s?: number; t?: number; flip?: boolean;
  hero?: boolean; band?: boolean; body?: string; head?: string;
  /** fog: 0 = full colour, 1 = melted into the fog colour */ fade?: number; fogC?: string;
  /** "fall" = arms flung up, knees bent (rotate the whole figure with rot) */ pose?: "walk" | "stand" | "fall"; rot?: number;
  /** walk only: add the foot-locked travel to x (the figure moves forward, feet never slide) */ travel?: boolean;
  /** 0..1: blend the walk pose into a standing pose (stopping) */ still?: number;
  /** arm overrides in torso units (shoulder at 0,-368), applied after the pose; k = how much of the override */ armF?: [P, P]; armB?: [P, P]; armK?: number; armBK?: number;
  /** dot eye: 0 = none (blindfolded look), 1 = dot, >1 = wide */ eyes?: number;
  /** 0..1: band pushed up onto the forehead */ bandUp?: number;
  /** 0..1 white sweep (gray -> white from the head down); sweepUp = from the feet up (back to gray uses it with the colours swapped) */ whiteK?: number; sweepUp?: boolean;
  /** extra lean (deg, + = forward) and a fine tremble amount */ leanAdd?: number; tremble?: number;
  /** depth attenuation of the ink outline: 0 = full ink, 1 = outline melted into the fog */ inkFade?: number;
  /** head glance: headAdd = extra head tilt (deg, - = looks up); headTurn 0..1 = turns to look back over the shoulder */ headAdd?: number; headTurn?: number;
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const la = (a: [P, P], b: [P, P], k: number): [P, P] => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
export const STAND: Pose9 = { legsF: [[6, -106], [8, 0]], legsB: [[-6, -106], [-8, 0]], armF: [[8, -286], [12, -206]], armB: [[-6, -286], [-8, -206]], off: 0, lean: 2, fF: 0, fB: 0, tilt: 0, tx: 0 };
const FALL: Pose9 = { legsF: [[60, -150], [20, -60]], legsB: [[-40, -140], [-90, -70]], armF: [[50, -440], [90, -520]], armB: [[-40, -440], [-70, -530]], off: 0, lean: 0, fF: 0, fB: 0, tilt: 0, tx: 0 };
/** the pose a Walker draws (exported so scenes can find where a hand or the head is) */
export function poseOf(p: WalkerProps): Pose9 {
  const { t = 0, pose = "walk", still = 0 } = p;
  let q: Pose9;
  if (pose === "walk") {
    const g = walkGait(t, { stride: 0.8, lean: 5, armSwing: 0.8 });
    q = { legsF: g.legs.F, legsB: g.legs.B, armF: g.armF, armB: g.armB, off: g.legs.off, lean: g.lean, fF: g.footAngleF, fB: g.footAngleB, tilt: g.headTilt, tx: p.travel ? g.x : 0 };
    if (still > 0) q = { ...q, legsF: la(q.legsF, STAND.legsF, still), legsB: la(q.legsB, STAND.legsB, still), armF: la(q.armF, STAND.armF, still), armB: la(q.armB, STAND.armB, still),
      off: lerp(q.off, 0, still), lean: lerp(q.lean, STAND.lean, still), fF: lerp(q.fF, 0, still), fB: lerp(q.fB, 0, still), tilt: lerp(q.tilt, 0, still) };
  } else q = { ...(pose === "stand" ? STAND : FALL) };
  if (p.armF) q.armF = la(q.armF, p.armF, p.armK ?? 1);
  if (p.armB) q.armB = la(q.armB, p.armB, p.armBK ?? p.armK ?? 1);
  q.lean += (p.leanAdd ?? 0) + (p.tremble ? p.tremble * Math.sin(t * 90) : 0);
  q.tilt -= p.headAdd ?? 0;
  return q;
}
/** a torso-space point (shoulder 0,-368; head centre 6,-432) -> world */
export function toWorld9(p: WalkerProps, pt: P, q = poseOf(p)): P {
  const s = p.s ?? 1, a = (q.lean * Math.PI) / 180, dx = pt[0], dy = pt[1] + 214;
  const lx = dx * Math.cos(a) - dy * Math.sin(a) + q.tx, ly = dx * Math.sin(a) + dy * Math.cos(a) - 214 + q.off;
  const r = ((p.rot ?? 0) * Math.PI) / 180, X = (p.flip ? -s : s) * lx, Y = s * ly;
  return [p.x + X * Math.cos(r) - Y * Math.sin(r), p.y + X * Math.sin(r) + Y * Math.cos(r)];
}
/** two-bone arm (84 + 80) from the shoulder to a torso-space target; elbow down/out (side 1) */
export function ik9(target: P, side: 1 | -1 = 1): [P, P] {
  const sh: P = [0, -368], dx = target[0] - sh[0], dy = target[1] - sh[1], D = Math.hypot(dx, dy) || 1, d = Math.min(D, 162), ux = dx / D, uy = dy / D;
  const a1 = 84, a2 = 80, along = (a1 * a1 - a2 * a2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a1 * a1 - along * along));
  return [[sh[0] + ux * along + uy * h * side, sh[1] + uy * along - ux * h * side], [sh[0] + ux * d, sh[1] + uy * d]];
}
/** a world point -> torso space of a standing figure (no rot) */
export function toTorso9(p: WalkerProps, w: P, q = poseOf(p)): P {
  const s = p.s ?? 1, lx = (w[0] - p.x) / (p.flip ? -s : s) - q.tx, ly = (w[1] - p.y) / s - q.off + 214, a = (-q.lean * Math.PI) / 180;
  return [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a) - 214];
}

export const Walker: React.FC<WalkerProps> = (p) => {
  const { x, y, s = 1, t = 0, flip, hero, band = true, body, head, fade = 0, fogC = "#2a3037", rot = 0, eyes = 0, bandUp = 0, whiteK = 0, sweepUp } = p;
  const q = poseOf(p);
  const hip: P = [0, -214], sh: P = [0, -368], lw = 15, tw = 20;
  // looking back: the face side (eye, band knot) swings round the head; never squashed below 0.3 so it reads as a turn, not a sliver
  const ht = p.headTurn ?? 0, hxs = Math.cos(Math.PI * ht), hx = Math.sign(hxs || 1) * Math.max(0.3, Math.abs(hxs));
  const headT = ht > 0.001 ? ` translate(${HEAD_C[0]} 0) scale(${hx} 1) translate(${-HEAD_C[0]} 0)` : "";
  const id = `w${Math.round(x * 7 + y * 3)}`;
  const figure = (bodyC: string, headC: string) => {
    const bc = mix(bodyC, fogC, fade), hc = mix(headC, fogC, fade), back = mix(bc, "#000000", 0.22), ic = mix(INK9, fogC, Math.min(1, p.inkFade ?? 0));
    return (
      <g>
        <g transform={`rotate(${q.lean} 0 -214)`}><Seg pts={[sh, q.armB[0], q.armB[1]]} w={lw} c={back} ic={ic} /></g>
        <Seg pts={[hip, q.legsB[0], q.legsB[1], footTip(q.legsB[1], q.fB)]} w={lw} c={back} ic={ic} />
        <Seg pts={[hip, q.legsF[0], q.legsF[1], footTip(q.legsF[1], q.fF)]} w={lw} c={bc} ic={ic} />
        <g transform={`rotate(${q.lean} 0 -214)`}>
          <Seg pts={[hip, [2, -300], sh, [4, -392]]} w={tw} c={bc} ic={ic} />
          <g transform={`rotate(${q.tilt} 4 -392)`}>
            <circle cx={HEAD_C[0]} cy={HEAD_C[1]} r={HEAD_R} fill={hc} stroke={ic} strokeWidth={5} />
            <path d={`M${HEAD_C[0] - 30},${HEAD_C[1] - 26} Q${HEAD_C[0] - 4},${HEAD_C[1] - 46} ${HEAD_C[0] + 24},${HEAD_C[1] - 34}`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.35 * (1 - fade)} strokeLinecap="round" />
            {eyes > 0 && <ellipse transform={headT.trim() || undefined} cx={HEAD_C[0] + 24} cy={HEAD_C[1] - 4} rx={5 * Math.min(eyes, 1.6)} ry={6.5 * Math.min(eyes, 1.6)} fill={INK9} />}
          </g>
          <Seg pts={[sh, q.armF[0], q.armF[1]]} w={lw} c={bc} ic={ic} />
        </g>
      </g>
    );
  };
  const gray = [body ?? (hero ? HERO_BODY : BODY9), head ?? (hero ? HERO_HEAD : HEAD9)] as const;
  // the sweep line in local units: head top (-480) to the feet (+10)
  const lineY = sweepUp ? 10 - whiteK * 500 : -480 + whiteK * 500;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s}) translate(${q.tx} ${q.off})`}>
      {figure(gray[0], gray[1])}
      {whiteK > 0 && <g>
        <defs><clipPath id={`${id}wc`}><rect x={-300} y={sweepUp ? lineY : -700} width={600} height={sweepUp ? 900 : lineY + 700} /></clipPath></defs>
        <g clipPath={`url(#${id}wc)`}>{figure(HERO_BODY, HERO_HEAD)}</g>
        {whiteK < 1 && <rect x={-120} y={lineY - 6} width={240} height={12} fill="#ffffff" opacity={0.5} style={{ filter: "blur(6px)" }} />}
      </g>}
      {band && <g transform={`rotate(${q.lean} 0 -214) rotate(${q.tilt} 4 -392) translate(0 ${-34 * bandUp}) rotate(${-6 * bandUp} ${HEAD_C[0]} ${HEAD_C[1]})`}><Band fade={fade} fogC={fogC} sway={Math.sin(t * 6.28) * 3} /></g>}
    </g>
  );
};
/** a loose band (in a hand, or falling): a short red ribbon with its knot; (x, y) = the knot */
export const LooseBand: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number }> = ({ x, y, s = 1, r = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M0,0 C${30 + 20 * open},${-10} ${70 + 30 * open},${10 - 10 * open} ${96 + 40 * open},${4} L${96 + 40 * open},${22} C${70},${28} ${30},${14} 0,${16} Z`} fill={RED9} stroke={INK9} strokeWidth={3} strokeLinejoin="round" />
    <path d={`M0,4 q-24,10 -36,34 l10,6 q10,-20 28,-30 Z`} fill="#a81c1c" stroke={INK9} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={0} cy={8} r={8} fill="#a81c1c" stroke={INK9} strokeWidth={2.5} />
  </g>
);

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
export const CrowdView: React.FC<{ people: CrowdPerson[]; t0?: number; fogC?: string; shadow?: number; travel?: boolean }> = ({ people, t0 = 0, fogC, shadow = 0.45, travel }) => (
  <g>{people.map((p, i) => <g key={i}>
    {shadow > 0 && <ellipse cx={(travel ? toWorld9({ x: p.x, y: p.y, s: p.s, t: p.t + t0, travel: true }, [0, 0])[0] : p.x) + 10 * p.s} cy={p.y + 3} rx={70 * p.s} ry={9 * p.s} fill="#000" opacity={shadow * (1 - p.fade)} />}
    <Walker x={p.x} y={p.y} s={p.s} t={p.t + t0} hero={p.hero} band={p.band} fade={p.fade} fogC={fogC} flip={p.flip} travel={travel} />
  </g>)}</g>
);
