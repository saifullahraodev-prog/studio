// Character rig v16 "grounded human" (owner 2026-12-24, GLOBAL rules, playbook 4f). Replaces the chibi stick bodies for every new Short.
// - About 1:6.8 heads tall: real neck, sloped shoulders, tapered ribcage and waist, defined hips, thigh -> calf -> ankle taper.
// - Anatomical hands: palm, four two-joint tapered fingers with knuckle creases, an opposable two-joint thumb, grips that wrap the prop
//   (the prop is drawn between the palm layer and the finger layer), a smooth wrist out of the sleeve cuff.
// - Clothes: shirt with collar, placket, tucked hem folds and a belt; sleeves and trousers with elbow / knee tension creases.
// - Face: egg-shaped 3/4 head, eyes + lids + brows + mouth set together per expression, a small nose, head tilt per expression,
//   automatic blinks and glances; glasses sit on the nose bridge with a temple arm back to the (hair-covered) ear.
// - Motion: hips first (pelvis leads, chest follows 3 frames later), the spine flexes (upper spine bends more than the pelvis), arms trail
//   in arcs, the head stays steady and tracks instead of tilting with the body. Feet are planted by two-bone IK.
// Same Pose / Kit / Grip / Expr types and the same ST() call as the older rigs (positions in old poses are scaled by K).
import React from "react";
import type { Expr, FaceFx, Grip, Kit, Pose } from "./char";
import { HatArt, INK, shadeOf } from "./char";

type P = [number, number];
const D = Math.PI / 180;
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]], mul = (a: P, k: number): P => [a[0] * k, a[1] * k], sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const lerpP = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const dv = (a: number, L: number): P => [Math.sin(a * D) * L, Math.cos(a * D) * L];          // 0 = straight down, + = toward the front
const up = (a: number): P => [Math.sin(a * D), -Math.cos(a * D)], nrm = (a: number): P => [Math.cos(a * D), Math.sin(a * D)];
const rot = (p: P, a: number): P => { const c = Math.cos(a * D), s = Math.sin(a * D); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
const clampN = (v: number, m: number) => Math.max(-m, Math.min(m, v));
const wrap = (a: number) => ((a + 540) % 360) - 180;
const f1 = (v: number) => v.toFixed(1);
const pt = (p: P) => `${f1(p[0])} ${f1(p[1])}`;
const hashS = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h; };
// smooth closed / open path through points (Catmull-Rom -> cubic Bezier)
const smoothPath = (pts: P[], closed = true) => {
  const n = pts.length, g = (i: number) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${pt(pts[0])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return d + (closed ? " Z" : "");
};
// a tapered tube along points; w = widths per point (outline drawn by the caller as a wider ink tube underneath)
const tube = (pts: P[], w: number[]) => {
  const L: P[] = [], R: P[] = [], n = pts.length - 1;
  pts.forEach((p, i) => { const q = pts[Math.min(i + 1, n)], o = pts[Math.max(i - 1, 0)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l, ny = dx / l, h = w[i] / 2; L.push([p[0] + nx * h, p[1] + ny * h]); R.push([p[0] - nx * h, p[1] - ny * h]); });
  const a = pts[0], b = pts[n], ea = Math.atan2(pts[1][1] - a[1], pts[1][0] - a[0]), eb = Math.atan2(b[1] - pts[n - 1][1], b[0] - pts[n - 1][0]);
  const capA: P = [a[0] - Math.cos(ea) * w[0] * 0.35, a[1] - Math.sin(ea) * w[0] * 0.35], capB: P = [b[0] + Math.cos(eb) * w[n] * 0.35, b[1] + Math.sin(eb) * w[n] * 0.35];
  return smoothPath([capA, ...L, capB, ...R.reverse()]);
};
const Tube2: React.FC<{ pts: P[]; w: number[]; fill: string; o?: number }> = ({ pts, w, fill, o = 3.2 }) =>
  <g><path d={tube(pts, w.map((v) => v + o * 2))} fill={INK} /><path d={tube(pts, w)} fill={fill} /></g>;

// ---------- proportions (body units; standing height ~436, head ~64 tall -> 1 : 6.8) ----------
export const H16 = { THIGH: 106, SHIN: 102, ANK: 13, PEL: 34, LUMB: 56, CHEST: 50, NECK: 18, UPPER: 82, LOWER: 72, K: 1.45 };
const HIP0 = H16.THIGH + H16.SHIN + H16.ANK + 1;

// ---------- anatomical hand. Origin = wrist, +x along the forearm, th = thumb side (+1 / -1). part: "palm" | "fingers" ----------
type Fing = { b: P; a: number; l: [number, number]; c: [number, number]; w: number };
const chain = (f: Fing, th: number) => { const j1 = add(f.b, rot([f.l[0], 0], f.a + th * f.c[0])), tip = add(j1, rot([f.l[1], 0], f.a + th * (f.c[0] + f.c[1]))); return [f.b, j1, tip] as P[]; };
const ik2 = (a: P, t: P, l1: number, l2: number, side: number): P[] => {
  const d0 = Math.hypot(t[0] - a[0], t[1] - a[1]), d = Math.min(d0, l1 + l2 - 0.01), ang = Math.atan2(t[1] - a[1], t[0] - a[0]);
  const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))), j: P = [a[0] + Math.cos(ang + side * al) * l1, a[1] + Math.sin(ang + side * al) * l1];
  const tt: P = [a[0] + Math.cos(ang) * d, a[1] + Math.sin(ang) * d]; return [a, j, tt];
};
export const Hand16: React.FC<{ grip?: Grip; c: string; th?: number; s?: number; part?: "palm" | "fingers" | "all"; upA?: number }> = ({ grip = "rest", c, th = -1, s = 1, part = "all", upA = -90 }) => {
  const o = 1.7, sh = shadeOf(c, 0.84);
  // finger bases on the knuckle line (index next to the thumb side), base angles fan slightly
  const by = [6.4, 2.2, -2.2, -6.0].map((y) => th * y), L: [number, number][] = [[8.5, 7.2], [9.6, 8], [9, 7.4], [7.2, 6]], W = [4.5, 4.6, 4.3, 3.8];
  const fan = grip === "open" ? [12, 4, -4, -13] : [4, 1, -2, -6];
  const C: [number, number][] = grip === "open" ? [[0, 4], [0, 3], [0, 3], [2, 5]] : grip === "point" ? [[0, 4], [96, 104], [98, 106], [100, 106]]
    : grip === "fist" || grip === "thumb" ? [[96, 108], [98, 108], [100, 108], [102, 106]] : grip === "hold" ? [[72, 84], [76, 86], [80, 88], [84, 90]]
    : grip === "pinch" ? [[26, 40], [58, 72], [76, 90], [88, 100]] : [[20, 26], [24, 30], [28, 34], [34, 38]];
  const F: Fing[] = by.map((y, i) => ({ b: [16.5 - Math.abs(i - 1.2) * 0.8, y], a: th * fan[i] * (grip === "open" ? 1 : 0.6), l: L[i], c: C[i], w: W[i] }));
  const fingers = F.map((f) => chain(f, th));
  // thumb: base on the thumb side of the palm; for a pinch the tip is aimed at the index fingertip (two-bone IK) = real opposition
  const tb: P = [4.5, th * 6.8], tl: [number, number] = [9.5, 8.5];
  let T: P[];
  if (grip === "pinch") { const tip = fingers[0][2]; T = ik2(tb, add(tip, [-0.6, -th * 1.2]), tl[0], tl[1], th); }
  else if (grip === "thumb") { T = [tb, add(tb, rot([tl[0], 0], upA)), add(tb, rot([tl[0] + tl[1], 0], upA))]; }
  else { const [a0, cc] = grip === "open" ? [th * 58, [0, 0]] : grip === "fist" || grip === "point" ? [th * 34, [-th * 34, -th * 40]] : grip === "hold" ? [th * 40, [-th * 22, -th * 24]] : [th * 34, [-th * 10, -th * 14]];
    const j = add(tb, rot([tl[0], 0], a0 + cc[0])); T = [tb, j, add(j, rot([tl[1], 0], a0 + cc[0] + cc[1]))]; }
  const seg = (q: P[], w: number, k: string) => <g key={k}>
    <path d={`M${pt(q[0])} L ${pt(q[1])} L ${pt(q[2])}`} fill="none" stroke={INK} strokeWidth={w + o * 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${pt(q[0])} L ${pt(q[1])} L ${pt(q[2])}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    {/* knuckle crease at the middle joint */}
    {(() => { const d = sub(q[2], q[0]), l = Math.hypot(d[0], d[1]) || 1, n: P = [-d[1] / l, d[0] / l]; const a = add(q[1], mul(n, w * 0.32)), b = add(q[1], mul(n, -w * 0.32));
      return <path d={`M${pt(a)} L ${pt(b)}`} stroke={INK} strokeWidth={0.8} opacity={0.45} strokeLinecap="round" />; })()}
  </g>;
  // palm: narrow at the wrist, widest across the knuckles, a thenar (thumb) pad bulge on the thumb side
  const palm = smoothPath([[-1, th * 6.4], [6, th * 9.2], [13, th * 9.3], [17.6, th * 7.6], [18.6, 0], [17.4, -th * 7.8], [10, -th * 8.4], [1, -th * 6.4], [-3, 0]]);
  const fingerOrder = th < 0 ? [3, 2, 1, 0] : [0, 1, 2, 3];   // the far fingers first, so each nearer finger's outline sits on top
  const curled = grip !== "open" && grip !== "rest";
  const palmL = <g key="p"><path d={palm} fill={c} stroke={INK} strokeWidth={o * 1.2} strokeLinejoin="round" />
    <path d={smoothPath([[3, th * 4], [9, th * 7.6], [13, th * 6.2]], false)} fill="none" stroke={sh} strokeWidth={2.4} strokeLinecap="round" />
    <path d={`M5 ${f1(-th * 3.5)} Q 12 ${f1(-th * 4.5)} 16 ${f1(-th * 3)}`} fill="none" stroke="#ffffff" strokeWidth={1.4} opacity={0.5} strokeLinecap="round" /></g>;
  const fingL = <g key="f">{fingerOrder.map((i) => seg(fingers[i], F[i].w, `f${i}`))}
    {curled && <path d={smoothPath(by.map((y) => [17.8, y] as P), false)} fill="none" stroke={INK} strokeWidth={0.9} opacity={0.4} />}</g>;
  const thumbL = seg(T, 5.2, "t");
  const thumbFirst = grip === "hold";                       // around a held object the thumb sits behind it, the fingers wrap in front
  return <g transform={`scale(${s})`}>
    {part !== "fingers" && palmL}{part !== "fingers" && thumbFirst && thumbL}
    {part !== "palm" && fingL}{part !== "palm" && !thumbFirst && thumbL}
  </g>;
};

// ---------- the face (egg-shaped head in 3/4 view, facing +x). Local units: head ~64 tall, centre (0,0) ----------
type Ex = { bN: [number, number]; bF: [number, number]; lid: [number, number]; low: number; open: number; pup: number; mouth: string; tilt: number; closed?: "up" | "down" | "far"; spark?: boolean };
const EX: Record<string, Ex> = {
  // b = [raise, inner-up angle] for the near / far brow; lid = upper lid cover near/far; low = lower lid lift; open = eye size; pup = pupil size
  calm: { bN: [0, 0], bF: [0, 0], lid: [0.15, 0.15], low: 0.05, open: 1, pup: 1, mouth: "soft", tilt: 0 },
  happy: { bN: [2, -2], bF: [2, -2], lid: [0.1, 0.1], low: 0.35, open: 1, pup: 1, mouth: "grin", tilt: -2 },
  laugh: { bN: [3, -2], bF: [3, -2], lid: [0, 0], low: 0, open: 1, pup: 1, mouth: "laugh", tilt: -6, closed: "up" },
  shocked: { bN: [6, 2], bF: [6, 2], lid: [0, 0], low: 0, open: 1.22, pup: 0.72, mouth: "O", tilt: -3 },
  starry: { bN: [5, 1], bF: [5, 1], lid: [0, 0], low: 0.1, open: 1.18, pup: 1, mouth: "grin", tilt: -3, spark: true },
  scared: { bN: [5, 7], bF: [5, 7], lid: [0, 0], low: 0.05, open: 1.2, pup: 0.62, mouth: "wobble", tilt: 4 },
  angry: { bN: [-3, -9], bF: [-3, -9], lid: [0.38, 0.38], low: 0.15, open: 0.95, pup: 0.9, mouth: "growl", tilt: 4 },
  furious: { bN: [-4, -13], bF: [-4, -13], lid: [0.42, 0.42], low: 0.2, open: 1, pup: 0.75, mouth: "shout", tilt: 6 },
  worried: { bN: [2, 9], bF: [2, 9], lid: [0.22, 0.22], low: 0.05, open: 1.02, pup: 0.9, mouth: "wobble", tilt: 3 },
  sad: { bN: [1, 10], bF: [1, 10], lid: [0.45, 0.45], low: 0, open: 0.95, pup: 0.95, mouth: "frown", tilt: 7 },
  sly: { bN: [-1, -3], bF: [4, -1], lid: [0.48, 0.45], low: 0.2, open: 1, pup: 1, mouth: "smirk", tilt: 4 },
  smug: { bN: [-1, -3], bF: [4, -1], lid: [0.5, 0.48], low: 0.25, open: 1, pup: 1, mouth: "smirk", tilt: -5 },
  wink: { bN: [2, -1], bF: [0, -3], lid: [0.1, 0], low: 0.3, open: 1, pup: 1, mouth: "grin", tilt: 4, closed: "far" },
  determined: { bN: [-2, -5], bF: [-2, -5], lid: [0.32, 0.32], low: 0.12, open: 1, pup: 0.92, mouth: "firm", tilt: 2 },
  curious: { bN: [1, 1], bF: [6, 2], lid: [0.05, 0.05], low: 0, open: 1.08, pup: 1, mouth: "o", tilt: 6 },
  puzzled: { bN: [-2, -6], bF: [5, 2], lid: [0.35, 0.08], low: 0.1, open: 1, pup: 0.95, mouth: "side", tilt: -8 },
  aha: { bN: [7, 2], bF: [7, 2], lid: [0, 0], low: 0.15, open: 1.2, pup: 1, mouth: "open", tilt: -4, spark: true },
  proud: { bN: [3, -2], bF: [3, -2], lid: [0, 0], low: 0, open: 1, pup: 1, mouth: "closedSmile", tilt: -7, closed: "up" },
  focused: { bN: [-3, -3], bF: [-3, -3], lid: [0.48, 0.48], low: 0.2, open: 0.95, pup: 0.8, mouth: "press", tilt: 3 },
};
export const exprTilt = (e: Expr) => (EX[e] ?? EX.calm).tilt;
const HEAD_PATH = "M-23 -2 C -25 -24 -10 -33 4 -33 C 19 -33 27 -22 27 -6 C 27 8 23 20 13 28 C 8 32 1 33 -4 31 C -14 27 -21 15 -23 -2 Z";
const EYE_N: P = [4, -3], EYE_F: P = [17.5, -3];
export const Face16: React.FC<{ kit: Kit; expr: Expr; id: string; t: number; look?: number; talk?: number; blink?: boolean; fx?: FaceFx[] }> = ({ kit, expr, id, t, look = 0, talk = 0, blink, fx = [] }) => {
  const e = EX[expr] ?? EX.calm, sk = kit.skin ?? "#E9BE98", hc = kit.hairC ?? "#2A2622", lipC = kit.lips ? "#A8424E" : INK, hid = `h16${id}`;
  // automatic blink (3 frames, every 2.5-4.5 s on the character's own rhythm) + small glances
  const hh = hashS(id), per = 80 + (hh % 55), ph = (t + hh) % per, autoBlink = ph < 3.2;
  const k = Math.floor((t + hh) / 46), fr = (t + hh) / 46 - k, rnd = (n: number) => ((Math.sin(n * 12.9898 + hh) * 43758.5453) % 1 + 1) % 1 * 2.4 - 1.2;
  const dart = ["shocked", "scared", "aha", "starry"].includes(expr) ? 0 : rnd(k - 1) + (rnd(k) - rnd(k - 1)) * Math.min(1, fr * 15);
  const lx = clampN(look * 0.45 + dart, 2.4), raise = talk * 1.8;                // brows lift a touch while talking (they move with the mouth)
  const shut = blink || autoBlink;
  const eye = (c: P, far: boolean) => {
    const rx = (far ? 3.5 : 4.3) * e.open, ry = 5.2 * e.open, closedNow = shut || e.closed === "up" || (e.closed === "far" && far);
    if (closedNow) { const upArc = e.closed === "up" || (e.closed === "far" && far && !shut);
      return <path d={upArc ? `M${c[0] - rx} ${c[1] + 1} Q ${c[0]} ${c[1] - 5} ${c[0] + rx} ${c[1] + 1}` : `M${c[0] - rx} ${c[1]} Q ${c[0]} ${c[1] + 3.2} ${c[0] + rx} ${c[1]}`}
        fill="none" stroke={INK} strokeWidth={1.9} strokeLinecap="round" />; }
    const cid = `${hid}e${far ? 1 : 0}`, top = c[1] - ry, lidY = top + ry * 2 * e.lid[far ? 1 : 0], lowY = c[1] + ry - ry * 2 * e.low;
    const pr = 2.1 * e.pup;
    return <g><defs><clipPath id={cid}><ellipse cx={c[0]} cy={c[1]} rx={rx} ry={ry} /></clipPath></defs>
      <ellipse cx={c[0]} cy={c[1]} rx={rx} ry={ry} fill="#FFFFFF" />
      <g clipPath={`url(#${cid})`}>
        <circle cx={c[0] + lx + (far ? 0.5 : 0)} cy={c[1] + 0.6} r={pr} fill={INK} />
        <circle cx={c[0] + lx + pr * 0.4} cy={c[1] - pr * 0.3} r={Math.max(0.6, pr * 0.34)} fill="#FFFFFF" />
        {e.spark && <circle cx={c[0] + lx - pr * 0.5} cy={c[1] + pr * 0.5} r={0.6} fill="#FFFFFF" />}
        <rect x={c[0] - rx - 1} y={top - 2} width={rx * 2 + 2} height={Math.max(0, lidY - top + 2)} fill={sk} />
        <rect x={c[0] - rx - 1} y={lowY} width={rx * 2 + 2} height={ry * 2} fill={sk} />
      </g>
      <path d={`M${c[0] - rx} ${f1(Math.max(c[1] - ry * 0.2, lidY - 0.2))} Q ${c[0]} ${f1(lidY - 1.6)} ${c[0] + rx} ${f1(Math.max(c[1] - ry * 0.2, lidY - 0.2))}`} fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <ellipse cx={c[0]} cy={c[1]} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={1.1} opacity={0.55} />
      {kit.lashes && <path d={`M${c[0] - rx} ${c[1] - 1} l -2.4 -2 M${c[0] - rx + 1} ${c[1] - 3} l -2 -2.6`} stroke={INK} strokeWidth={1.2} strokeLinecap="round" />}
    </g>;
  };
  const brow = (c: P, b: [number, number], far: boolean) => { const y = c[1] - 9 - b[0] - raise, w = far ? 3.6 : 4.6, inner = far ? -1 : 1;   // inner end points at the nose (+x)
    const a: P = [c[0] - w * inner * -1, y + b[1] * 0.18], z: P = [c[0] + w * inner * -1, y - b[1] * 0.18];
    const p0: P = far ? [c[0] - w, y - b[1] * 0.18] : [c[0] - w, y + b[1] * 0.18], p1: P = far ? [c[0] + w, y + b[1] * 0.18] : [c[0] + w, y - b[1] * 0.18];
    void a; void z; void inner;
    return <path d={`M${pt(p0)} Q ${f1(c[0])} ${f1(y - 1.6)} ${pt(p1)}`} fill="none" stroke={kit.hair === "bald" ? shadeOf(sk, 0.55) : shadeOf(hc, 1.1)} strokeWidth={far ? 2.1 : 2.5} strokeLinecap="round" />; };
  const mx = 12, my = 18, m = talk > 0.06 && !["laugh", "O", "shout"].includes(e.mouth) ? "talk" : e.mouth;
  const mouth = (() => { const L = (d: string, w = 1.7) => <path d={d} fill="none" stroke={lipC} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
    switch (m) {
      case "talk": { const h = 1 + 4.2 * talk; return <path d={`M${mx - 4} ${my} Q ${mx} ${my - 0.8} ${mx + 4} ${my} Q ${mx} ${my + h * 1.6} ${mx - 4} ${my} Z`} fill="#5A1E22" stroke={lipC} strokeWidth={1.1} />; }
      case "grin": return <g><path d={`M${mx - 5.5} ${my - 1} Q ${mx} ${my} ${mx + 5} ${my - 1.6} Q ${mx} ${my + 5.5} ${mx - 5.5} ${my - 1} Z`} fill="#5A1E22" stroke={lipC} strokeWidth={1.1} /><path d={`M${mx - 4.2} ${my - 0.6} Q ${mx} ${my + 0.4} ${mx + 4} ${my - 1}`} stroke="#FFFFFF" strokeWidth={1.2} fill="none" /></g>;
      case "laugh": return <g><path d={`M${mx - 6} ${my - 1.5} Q ${mx} ${my - 0.5} ${mx + 5.5} ${my - 2} Q ${mx} ${my + 8} ${mx - 6} ${my - 1.5} Z`} fill="#5A1E22" stroke={lipC} strokeWidth={1.1} /><ellipse cx={mx} cy={my + 3.6} rx={2.6} ry={1.3} fill="#C8484F" /></g>;
      case "open": return <g><path d={`M${mx - 5} ${my - 1} Q ${mx} ${my - 0.4} ${mx + 5} ${my - 1.4} Q ${mx} ${my + 7} ${mx - 5} ${my - 1} Z`} fill="#5A1E22" stroke={lipC} strokeWidth={1.1} /><ellipse cx={mx} cy={my + 3} rx={2.2} ry={1.1} fill="#C8484F" /></g>;
      case "O": return <ellipse cx={mx} cy={my + 1.5} rx={2.8} ry={3.8} fill="#5A1E22" stroke={lipC} strokeWidth={1.1} />;
      case "o": return <ellipse cx={mx + 1} cy={my + 0.6} rx={1.7} ry={2.1} fill="#5A1E22" stroke={lipC} strokeWidth={1} />;
      case "wobble": return L(`M${mx - 4.5} ${my + 1} q 1.5 -1.4 3 0 q 1.5 1.4 3 0 q 1.5 -1.4 3 0`);
      case "frown": return L(`M${mx - 4} ${my + 2} Q ${mx} ${my - 1.5} ${mx + 4} ${my + 2}`);
      case "growl": return <g><rect x={mx - 4.5} y={my - 1} width={9} height={3.6} rx={1.4} fill="#FFFFFF" stroke={INK} strokeWidth={1.2} /><path d={`M${mx - 4} ${my + 0.8} H ${mx + 4}`} stroke={INK} strokeWidth={0.7} /></g>;
      case "shout": return <g><path d={`M${mx - 6} ${my - 2} L ${mx + 6} ${my - 3} L ${mx + 4} ${my + 6} L ${mx - 4} ${my + 6} Z`} fill="#5A1E22" stroke={INK} strokeWidth={1.2} strokeLinejoin="round" /><path d={`M${mx - 5} ${my - 1.6} L ${mx + 5} ${my - 2.4} L ${mx + 5} ${my - 0.6} L ${mx - 5} ${my + 0.2} Z`} fill="#FFFFFF" /></g>;
      case "smirk": return L(`M${mx - 4} ${my + 0.6} Q ${mx + 1} ${my + 1.8} ${mx + 5} ${my - 1.6}`);
      case "firm": return L(`M${mx - 4} ${my + 0.8} L ${mx + 4} ${my + 0.4}`, 1.9);
      case "side": return L(`M${mx - 3} ${my + 1.2} Q ${mx + 1} ${my - 0.4} ${mx + 5} ${my + 1.6}`);
      case "closedSmile": return L(`M${mx - 4.6} ${my - 0.4} Q ${mx} ${my + 3.4} ${mx + 4.6} ${my - 1.2}`, 1.8);
      case "press": return L(`M${mx - 2.4} ${my + 0.8} Q ${mx + 0.5} ${my + 0.2} ${mx + 3} ${my + 0.9}`, 1.8);
      default: return L(`M${mx - 4} ${my} Q ${mx} ${my + 2.2} ${mx + 4} ${my - 0.4}`);
    } })();
  const hair = (() => { const s = kit.hair ?? "side";
    if (s === "bald") return <path d="M-22 4 C -24 -4 -22 -10 -18 -14 C -20 -6 -18 2 -14 8 Z" fill={hc} stroke={INK} strokeWidth={1.4} />;
    const cap = s === "crew" ? "M19 -24 C 12 -35 -12 -36 -22 -18 C -25 -10 -24 0 -21 6 C -19 -2 -17 -10 -12 -16 C -2 -22 10 -22 19 -24 Z"
      : "M21 -18 C 16 -37 -14 -39 -25 -14 C -27 -4 -25 6 -21 11 C -19 1 -18 -6 -13 -13 C -4 -21 9 -24 21 -18 Z";
    return <g><path d={cap} fill={hc} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {s === "side" && <path d="M20 -18 C 10 -28 -6 -30 -16 -22" fill="none" stroke={shadeOf(hc, 1.9)} strokeWidth={1.6} opacity={0.6} strokeLinecap="round" />}
      {s === "bun" && <circle cx={-20} cy={-24} r={8.5} fill={hc} stroke={INK} strokeWidth={1.6} />}
      {s === "curls" && [[-18, -22], [-8, -30], [4, -31], [14, -26], [-23, -10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill={hc} stroke={INK} strokeWidth={1.3} />)}
      <path d="M-6 -30 C 2 -32 10 -31 15 -27" fill="none" stroke="#FFFFFF" strokeWidth={1.4} opacity={0.25} strokeLinecap="round" /></g>; })();
  return <g>
    <defs><radialGradient id={`${hid}g`} cx="0.68" cy="0.35" r="0.85"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#5A3A22" stopOpacity={0.28} /></radialGradient></defs>
    <path d={HEAD_PATH} fill={sk} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    <path d={HEAD_PATH} fill={`url(#${hid}g)`} />
    <path d="M-4 31 C 4 30 10 26 13 22" fill="none" stroke={shadeOf(sk, 0.78)} strokeWidth={2} opacity={0.6} strokeLinecap="round" />
    {hair}
    {fx.includes("blush") && <><ellipse cx={3} cy={8} rx={4.5} ry={2} fill="#E8798A" opacity={0.5} /><ellipse cx={20} cy={8} rx={3.2} ry={1.8} fill="#E8798A" opacity={0.5} /></>}
    {eye(EYE_N, false)}{eye(EYE_F, true)}
    {brow(EYE_N, e.bN, false)}{brow(EYE_F, e.bF, true)}
    {/* nose: a small bridge-and-tip line on the front edge */}
    <path d="M23.5 0 Q 28.5 7 24.5 10.2 Q 22.5 11 21 9.8" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23.2 9.6 Q 22.6 8.6 23.6 8.2" fill="none" stroke={INK} strokeWidth={0.9} opacity={0.5} />
    {kit.stache && <path d="M7 14.5 Q 12 12 17 14 Q 19.5 15.4 17 16 Q 12 15 7.5 16.2 Q 5.5 15.6 7 14.5 Z" fill={hc} stroke={INK} strokeWidth={1} />}
    {mouth}
    {kit.glasses && <g>{/* rims round each eye, the bridge resting low on the nose, a temple arm back to the ear under the hair */}
      <path d="M-1.5 -4 L -17 -2.5" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
      <ellipse cx={EYE_N[0]} cy={EYE_N[1]} rx={6.6} ry={6.2} fill="#FFFFFF" fillOpacity={0.12} stroke={INK} strokeWidth={1.7} />
      <ellipse cx={EYE_F[0] + 0.5} cy={EYE_F[1]} rx={4.9} ry={6} fill="#FFFFFF" fillOpacity={0.12} stroke={INK} strokeWidth={1.6} />
      <path d={`M${EYE_N[0] + 6.4} -3.2 Q 11.6 -5.2 ${EYE_F[0] - 4.4} -3.4`} fill="none" stroke={INK} strokeWidth={1.5} />
      <path d="M0 -7 L 3 -8.4" stroke="#FFFFFF" strokeWidth={1.1} opacity={0.75} strokeLinecap="round" /></g>}
    {kit.hat && kit.hat !== "none" && <g transform="translate(1 -6) scale(0.4 0.42)"><HatArt hat={kit.hat} lamp={kit.lamp ?? 0} id={hid} /></g>}
    {fx.includes("sweat") && <path d={`M-14 ${-16 + ((t * 0.7) % 10)} q -3.6 6 0 7.4 q 3.6 -1.4 0 -7.4 Z`} fill="#9CD3F0" stroke={INK} strokeWidth={1} />}
    {fx.includes("tears") && [EYE_N, EYE_F].map((c, i) => { const q = (t * 0.06 + i * 0.5) % 1; return <path key={i} d={`M${c[0]} ${c[1] + 5} q -1.2 ${3 + 6 * q} 0 ${6 + 8 * q}`} stroke="#9CD3F0" strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.9} />; })}
    {fx.includes("sparkle") && [[30, -30, 3.5], [-26, -30, 2.6], [34, -8, 2]].map(([x, y, r], i) => { const k2 = 0.7 + 0.3 * Math.sin(t * 0.3 + i * 2);
      return <path key={i} d={`M${x} ${y - r * 2 * k2} L ${x + r * 0.5} ${y - r * 0.5} L ${x + r * 2 * k2} ${y} L ${x + r * 0.5} ${y + r * 0.5} L ${x} ${y + r * 2 * k2} L ${x - r * 0.5} ${y + r * 0.5} L ${x - r * 2 * k2} ${y} L ${x - r * 0.5} ${y - r * 0.5} Z`} fill="#F2C230" stroke={INK} strokeWidth={0.8} />; })}
  </g>;
};

// ---------- the whole person ----------
export type HumanProps = { pose: Pose; expr: Expr; id: string; x: number; y: number; s: number; t?: number; flip?: boolean; look?: number; kit?: Kit; fx?: FaceFx[];
  talk?: number; hold?: React.ReactNode; holdL?: React.ReactNode; gripR?: Grip; gripL?: Grip; shadow?: boolean; motion?: (tt: number) => Pose;
  path?: (tt: number) => [number, number]; holdAt?: "fixed" | "hand" | "hang"; holdLAt?: "fixed" | "hand" | "hang"; blink?: boolean };
export const Human: React.FC<HumanProps> = ({ pose: p0, expr, id, x, y, s, t = 0, flip, look = 0, kit = {}, fx, talk = 0, hold, holdL, gripR = "rest", gripL = "rest",
  shadow = true, motion, path, holdAt = "fixed", holdLAt = "fixed", blink }) => {
  const K = H16.K, hh = hashS(id);
  const at = (tt: number): Pose => (motion ? motion(tt) : p0);
  const p = p0, pPast = motion ? at(t - 3) : p0, pPast2 = motion ? at(t - 5) : p0;
  // hips first: the pelvis uses the pose now, the chest follows 3 frames later, the arms trail 3-5 frames (arcs, not snaps)
  const breathe = Math.sin(t * 0.11 + hh) * 0.012;
  const leanNow = p.lean, leanChest = motion ? leanNow * 0.55 + pPast.lean * 0.45 : leanNow;
  const leanP = leanNow * 0.45, leanC = leanChest, leanN = leanChest * 1.12;                  // spine flex: the upper spine bends more than the pelvis
  const tiltHead = (p.tilt ?? 0) * 0.8 + exprTilt(expr) - leanC * 0.55;                      // the head stays steady (cancels most of the body lean)
  const armLag = (a: [number, number], b: [number, number], c: [number, number]): [number, number] => motion ? [a[0] * 0.6 + b[0] * 0.25 + c[0] * 0.15, a[1] * 0.55 + b[1] * 0.28 + c[1] * 0.17] : a;
  const armL = armLag(p.armL, pPast.armL, pPast2.armL), armR = armLag(p.armR, pPast.armR, pPast2.armR);
  // skeleton
  const hip: P = [(p.hipX ?? 0) * K, -HIP0 - (p.hipY ?? 0) * K];
  const uP = up(leanP), uC = up(leanC), uN = up(leanN), nP = nrm(leanP), nC = nrm(leanC), nN = nrm(leanN);
  const waist = add(hip, mul(uP, H16.PEL)), rib = add(waist, mul(uC, H16.LUMB * (1 + breathe))), neckB = add(rib, mul(uN, H16.CHEST));
  const shL = add(add(neckB, mul(uN, -13)), mul(nN, 13)), shR = add(add(neckB, mul(uN, -13)), mul(nN, -11));
  const neckT = add(neckB, mul(up(leanN * 0.5 + tiltHead * 0.4), H16.NECK));
  const headA = leanN * 0.45 + tiltHead;
  const headC = sub(neckT, rot([-3, 27], headA));
  // legs (two-bone IK to planted ankles, or the angle pose)
  const legIK = (h: P, f: P) => { const dx = f[0] - h[0], dy = f[1] - h[1], d0 = Math.hypot(dx, dy) || 1, dm = H16.THIGH + H16.SHIN - 0.5, d = Math.max(40, Math.min(d0, dm));
    const ff: P = d0 > dm ? add(h, mul([dx, dy], dm / d0)) : f, phi = Math.atan2(dx, dy) / D;
    const al = Math.acos(Math.max(-1, Math.min(1, (H16.THIGH ** 2 + d * d - H16.SHIN ** 2) / (2 * H16.THIGH * d)))) / D;
    return { h, k: add(h, dv(phi + al, H16.THIGH)), f: ff }; };
  const leg = (side: number, a: [number, number], foot?: [number, number], pit?: number) => { const h = add(hip, mul(nP, side * 13));
    const r = foot ? legIK(h, [foot[0] * K, foot[1] * K - 6]) : (() => { const k = add(h, dv(a[0], H16.THIGH)); return { h, k, f: add(k, dv(a[0] + a[1], H16.SHIN)) }; })();
    return { ...r, pit: pit ?? 0 }; };
  const lL = leg(-1, p.legL, p.footL, p.ftL), lR = leg(1, p.legR, p.footR, p.ftR);
  const arm = (a: [number, number], sh: P) => { const e = add(sh, dv(a[0], H16.UPPER)); return { sh, e, w: add(e, dv(a[0] + a[1], H16.LOWER)), bend: a[1] }; };
  const aL = arm(armL, shL), aR = arm(armR, shR);
  // colours
  const sk = kit.skin ?? "#E9BE98", shirt = kit.shirt ?? "#F3F1EA", sleeve = kit.sleeve ?? shirt, pants = kit.pants ?? "#33373F", shoe = kit.shoe ?? "#1E1E22";
  const back = (c: string) => shadeOf(c, 0.8);
  // ---- pieces ----
  const Leg = ({ l, far }: { l: ReturnType<typeof leg>; far: boolean }) => {
    const c0 = kit.dress ? sk : pants, c = far ? back(c0) : c0, m1 = lerpP(l.h, l.k, 0.5), m2 = lerpP(l.k, l.f, 0.5), hem = add(l.f, [0, -4]);
    const kneeBend = Math.abs(wrap(Math.atan2(l.k[0] - l.h[0], l.k[1] - l.h[1]) / D - Math.atan2(l.f[0] - l.k[0], l.f[1] - l.k[1]) / D));
    const pts: P[] = [l.h, m1, l.k, m2, hem], w = kit.dress ? [26, 22, 15, 14, 9] : [34, 29, 23, 21, 20];
    const sa = l.pit + (l.f[1] > -16 ? 0 : clampN((Math.atan2(l.f[0] - l.k[0], l.f[1] - l.k[1]) / D) * 0.5, 30));
    const shoeC = far ? back(shoe) : shoe;
    return <g>
      <Tube2 pts={pts} w={w} fill={c} />
      {/* knee: tension creases on the front, a fold behind when bent; a long press crease down the trouser */}
      {!kit.dress && <path d={smoothPath([lerpP(l.h, l.k, 0.15), m1, lerpP(l.k, l.f, 0.05), m2, lerpP(l.k, l.f, 0.85)].map((q) => add(q, [4, 0])), false)} fill="none" stroke={shadeOf(c, 0.82)} strokeWidth={1.6} opacity={0.7} />}
      {kneeBend > 14 && <g stroke={shadeOf(c, 0.68)} strokeWidth={1.8} fill="none" strokeLinecap="round">
        <path d={`M${pt(add(l.k, [-9, -6]))} Q ${pt(add(l.k, [-4, 1]))} ${pt(add(l.k, [-9, 7]))}`} /><path d={`M${pt(add(l.k, [6, -4]))} q 4 2 3 6`} opacity={0.7} /></g>}
      <g transform={`translate(${pt(l.f)}) rotate(${f1(-sa)})`}>
        <path d="M-9 -6 Q -4 -12 8 -10 Q 26 -8 33 0 Q 36 5 33 8 L -10 8 Q -13 1 -9 -6 Z" fill={shoeC} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-10 8 L 33 8" stroke={shadeOf(shoeC, 0.4)} strokeWidth={3.4} strokeLinecap="round" />
        <path d="M10 -8 Q 18 -6 22 -2" fill="none" stroke="#FFFFFF" strokeWidth={1.6} opacity={0.35} strokeLinecap="round" /></g>
    </g>; };
  const Arm = ({ a, far, grip, prop, mode }: { a: ReturnType<typeof arm>; far: boolean; grip: Grip; prop?: React.ReactNode; mode: string }) => {
    const c = far ? back(sleeve) : sleeve, skin = far ? shadeOf(sk, 0.86) : sk, cuff = lerpP(a.e, a.w, 0.84), m1 = lerpP(a.sh, a.e, 0.5), m2 = lerpP(a.e, cuff, 0.5);
    const ang = Math.atan2(a.w[1] - a.e[1], a.w[0] - a.e[0]) / D, th = far ? 1 : -1, loose = grip === "rest" || grip === "open";
    const wr = loose ? clampN(wrap(90 - ang) * 0.26, 26) : 0, hA = ang + wr;
    const upA = wrap(-90 - hA);
    const inner = (() => { const d = sub(a.w, a.sh), l = Math.hypot(d[0], d[1]) || 1; return mul([-d[1] / l, d[0] / l], Math.sign(a.bend || 1)); })();
    const hand = (part: "palm" | "fingers") => <g transform={`translate(${pt(a.w)}) rotate(${f1(hA)})`}><Hand16 grip={grip} c={skin} th={th} part={part} upA={upA} s={1.05} /></g>;
    const propEl = prop ? <g transform={mode === "hand" ? `translate(${pt(a.w)}) rotate(${f1(hA)})` : `translate(${pt(a.w)})`}>{prop}</g> : null;
    return <g>
      {/* bare wrist out of the cuff: a short tapered skin tube that blends into the hand */}
      <Tube2 pts={[cuff, a.w]} w={[10, 9]} fill={skin} o={1.6} />
      <Tube2 pts={[a.sh, m1, a.e, m2, cuff]} w={[23, 19, 17, 16, 15.5]} fill={c} o={2.6} />
      {/* cuff seam + elbow crease (inside of the bend) + a sleeve fold under the shoulder */}
      {(() => { const d = sub(a.w, a.e), l = Math.hypot(d[0], d[1]) || 1, n: P = [-d[1] / l * 7.8, d[0] / l * 7.8], q = lerpP(a.e, a.w, 0.76);
        return <path d={`M${pt(add(q, n))} L ${pt(sub(q, n))}`} stroke={shadeOf(c, 0.7)} strokeWidth={1.6} strokeLinecap="round" />; })()}
      {Math.abs(a.bend) > 18 && <path d={`M${pt(add(a.e, mul(inner, 5)))} q ${f1(inner[0] * 2 + 3)} ${f1(inner[1] * 2 + 2)} ${f1(inner[0] * 1 + 6)} ${f1(inner[1] * 1 + 5)}`} fill="none" stroke={shadeOf(c, 0.66)} strokeWidth={1.7} strokeLinecap="round" />}
      <path d={smoothPath([lerpP(a.sh, a.e, 0.2), lerpP(a.sh, a.e, 0.55)].map((q) => add(q, [3, 0])), false)} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.25} strokeLinecap="round" />
      {hand("palm")}{propEl}{hand("fingers")}
    </g>; };
  const torso = (() => {
    const at2 = (base: P, u: P, n: P, k: number, w: number): P => add(add(base, mul(u, k)), mul(n, w));
    // shirt silhouette: hips -> waist -> ribcage -> chest -> sloped shoulders -> neck (back side first, then the front)
    const hem = add(hip, mul(uP, 18));
    const pts: P[] = [at2(hem, uP, nP, 0, -30), at2(waist, uP, nP, 0, -25), at2(rib, uC, nC, 0, -29), at2(rib, uC, nC, 30, -31), at2(neckB, uN, nN, -14, -24),
      at2(neckB, uN, nN, -4, -10), at2(neckB, uN, nN, -2, 9), at2(neckB, uN, nN, -12, 26), at2(rib, uC, nC, 32, 34), at2(rib, uC, nC, 6, 31), at2(waist, uP, nP, 0, 27), at2(hem, uP, nP, 0, 31)];
    const pelvisPts: P[] = [at2(hem, uP, nP, 4, -31), at2(hip, uP, nP, 0, -34), at2(hip, uP, nP, -14, -24), at2(hip, uP, nP, -22, 0), at2(hip, uP, nP, -14, 26), at2(hip, uP, nP, 0, 34), at2(hem, uP, nP, 4, 32)];
    const tieTop = at2(neckB, uN, nN, -5, 6), tieMid = at2(rib, uC, nC, 22, 15), tieEnd = at2(waist, uP, nP, 6, 14);
    const placket = [at2(neckB, uN, nN, -8, 7), at2(rib, uC, nC, 20, 14), at2(waist, uP, nP, 2, 13), at2(hem, uP, nP, 2, 12)] as P[];
    return <g>
      {/* trousers seat + belt (shirt tucked in) */}
      {!kit.dress && <path d={smoothPath(pelvisPts)} fill={pants} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      {kit.dress && <path d={smoothPath([at2(waist, uP, nP, 0, -28), at2(hip, uP, nP, -60, -46), at2(hip, uP, nP, -120, -40), at2(hip, uP, nP, -120, 50), at2(hip, uP, nP, -60, 52), at2(waist, uP, nP, 0, 30)])} fill={kit.dress} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      <path d={smoothPath(pts)} fill={shirt} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={smoothPath([at2(rib, uC, nC, 30, -28), at2(rib, uC, nC, 0, -26), at2(waist, uP, nP, 0, -22)], false)} fill="none" stroke={shadeOf(shirt, 0.84)} strokeWidth={6} opacity={0.6} strokeLinecap="round" />
      {/* tension folds from the side of the chest toward the waist, more when the body bends */}
      {[0, 1].map((i) => <path key={i} d={smoothPath([at2(rib, uC, nC, 18 - i * 10, -24 + i * 2), at2(rib, uC, nC, 6 - i * 10, -14 + i * 3), at2(waist, uP, nP, 4 - i * 2, -8)], false)}
        fill="none" stroke={shadeOf(shirt, 0.74)} strokeWidth={1.5} opacity={0.35 + Math.min(0.45, Math.abs(leanC) / 40)} strokeLinecap="round" />)}
      {!kit.tie && <path d={smoothPath(placket, false)} fill="none" stroke={shadeOf(shirt, 0.7)} strokeWidth={1.4} />}
      {!kit.tie && placket.slice(1, 3).map((q, i) => <circle key={i} cx={q[0] + 1.5} cy={q[1]} r={1.3} fill={shadeOf(shirt, 0.6)} />)}
      {/* tucked hem: a band of small folds above the belt */}
      {[-16, -2, 12, 24].map((w, i) => <path key={i} d={`M${pt(at2(hem, uP, nP, 7, w))} q 2 4 0 7`} fill="none" stroke={shadeOf(shirt, 0.72)} strokeWidth={1.3} opacity={0.6} />)}
      {!kit.dress && <path d={smoothPath([at2(hem, uP, nP, 2, -30), at2(hem, uP, nP, 0, 0), at2(hem, uP, nP, 2, 31)], false)} fill="none" stroke={kit.belt ?? "#2A211A"} strokeWidth={6.5} strokeLinecap="round" />}
      {!kit.dress && <rect x={at2(hem, uP, nP, 2, 14)[0] - 3.5} y={at2(hem, uP, nP, 2, 14)[1] - 4} width={7} height={8} rx={1.6} fill="#C9B27A" stroke={INK} strokeWidth={1.2} />}
      {kit.tie && <g><path d={smoothPath([tieTop, tieMid, tieEnd], false)} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <path d={smoothPath([tieTop, tieMid, tieEnd], false)} fill="none" stroke={kit.tie} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${pt(add(tieTop, [-4, -1]))} L ${pt(add(tieTop, [4, -1]))} L ${pt(add(tieTop, [2, 6]))} L ${pt(add(tieTop, [-2, 6]))} Z`} fill={shadeOf(kit.tie, 0.8)} stroke={INK} strokeWidth={1.4} /></g>}
      {/* collar points */}
      <path d={`M${pt(at2(neckB, uN, nN, -3, -9))} L ${pt(at2(neckB, uN, nN, -12, -1))} L ${pt(at2(neckB, uN, nN, -4, 3))} M${pt(at2(neckB, uN, nN, -3, 11))} L ${pt(at2(neckB, uN, nN, -13, 11))} L ${pt(at2(neckB, uN, nN, -4, 4))}`}
        fill={shirt} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </g>; })();
  const neck = <g><Tube2 pts={[add(neckB, mul(uN, -6)), neckT]} w={[17, 15]} fill={sk} o={2.2} />
    <path d={`M${pt(add(neckT, [-6, -1]))} Q ${pt(add(neckT, [2, 3]))} ${pt(add(neckT, [8, -2]))}`} fill="none" stroke={shadeOf(sk, 0.72)} strokeWidth={3} opacity={0.6} strokeLinecap="round" /></g>;
  const pos = path ? path(t) : [0, 0];
  return <g transform={`translate(${x + pos[0]} ${y + pos[1]}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    {shadow && <ellipse cx={(lL.f[0] + lR.f[0]) / 2 + 6} cy={2} rx={Math.max(40, Math.abs(lL.f[0] - lR.f[0]) / 2 + 34)} ry={7} fill="#000" opacity={0.16} />}
    <Arm a={aL} far grip={gripL} prop={holdL} mode={holdLAt} />
    <Leg l={lL} far />
    <Leg l={lR} far={false} />
    {neck}
    {torso}
    <g transform={`translate(${pt(headC)}) rotate(${f1(headA)})`}><Face16 kit={kit} expr={expr} id={id} t={t} look={look} talk={talk} blink={blink} fx={fx} /></g>
    <Arm a={aR} far={false} grip={gripR} prop={hold} mode={holdAt} />
  </g>;
};
