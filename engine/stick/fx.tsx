// Stickbelievable FX kit (Short #7, owner 2026-12-05: "make the effects more perfect, like something bursting or cracking or
// spilling"). Every effect is a pure function of time/progress (deterministic, frame-exact), and line weights are screen
// pixels (they do NOT grow with the object), so cracks, shards and drops look the same in every shot.
//  - crackGeo(seed): one shared crack pattern (rays from the impact + ring cracks). CrackWeb draws it growing; Shatter
//    flies the SAME cells apart (so a pane that cracks and then breaks keeps its pattern).
//  - Spill (stream + drops + spreading puddle), Splash (crown of drops), DustPuff, ImpactFlash, Glints, GasCloud, Splat.
import React from "react";
import { INK, Tube } from "./char";
import { rnd } from "./morgan";

type P = [number, number];
const cl = (x: number) => Math.max(0, Math.min(1, x));
const eo = (x: number) => 1 - Math.pow(1 - cl(x), 3); // ease-out cubic: fast start, soft landing
export const GLASS = "#CFE7EE", GLASS_D = "#8FB8C4", GLINT = "#FFFFFF";

// ---------- one crack pattern ----------
// radii are fractions of 1 (scale with r); cells = the pieces between neighbouring rays and rings
export type CrackG = { rays: P[][]; rings: { i: number; j: number; a: P; m: P; b: P; on: boolean }[]; cells: P[][]; n: number };
export const crackGeo = (seed: number, n = 11, ringR = [0.22, 0.48, 0.8], outer = 1.35): CrackG => {
  const ang = Array.from({ length: n }).map((_, i) => (i / n) * Math.PI * 2 + (rnd(seed * 13 + i) - 0.5) * 0.45);
  const radii = [0, ...ringR, outer];
  const pts: P[][] = ang.map((a, i) => radii.map((r, j) => { const aa = a + (j ? (rnd(seed * 7 + i * 5 + j) - 0.5) * 0.16 : 0), rr = r * (j && j < radii.length - 1 ? 0.85 + rnd(seed + i * 3 + j * 11) * 0.3 : 1);
    return [Math.cos(aa) * rr, Math.sin(aa) * rr] as P; }));
  const rings: CrackG["rings"] = [];
  for (let j = 1; j < radii.length - 1; j++) for (let i = 0; i < n; i++) {
    const a = pts[i][j], b = pts[(i + 1) % n][j], mm: P = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = 1 + (rnd(seed * 3 + i + j * 17) - 0.3) * 0.14;
    rings.push({ i, j, a, b, m: [mm[0] * k, mm[1] * k], on: rnd(seed * 5 + i * 7 + j) > 0.22 });
  }
  const cells: P[][] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < radii.length - 1; j++) {
    const i2 = (i + 1) % n; cells.push(j === 0 ? [pts[i][0], pts[i][1], pts[i2][1]] : [pts[i][j], pts[i][j + 1], pts[i2][j + 1], pts[i2][j]]);
  }
  return { rays: pts, rings, cells, n };
};
const pathOf = (ps: P[], r: number, cx: number, cy: number) => "M" + ps.map((p) => `${(cx + p[0] * r).toFixed(1)} ${(cy + p[1] * r).toFixed(1)}`).join(" L");

// a crack web growing from (x, y): k 0..1 (rays shoot out first, then the rings snap in). lw = line weight in px.
// clip = id of a clipPath to keep the cracks inside the object (flask, pane)
export const CrackWeb: React.FC<{ x: number; y: number; r: number; k: number; seed?: number; rot?: number; lw?: number; clip?: string; dark?: string; sy?: number }> =
  ({ x, y, r, k, seed = 1, rot = 0, lw = 3.2, clip, dark = "#23343A", sy = 1 }) => {
  if (k <= 0) return null;
  const g = crackGeo(seed);
  const tf = `rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(1 ${sy}) translate(${-x} ${-y})`;
  const line = (d: string, f: number, key: string, w = lw) => f <= 0 ? null : <g key={key}>
    <path d={d} pathLength={1} strokeDasharray={`${f} 2`} fill="none" stroke={dark} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
    <path d={d} pathLength={1} strokeDasharray={`${f} 2`} fill="none" stroke={GLINT} strokeWidth={w * 0.55} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} transform={`translate(${lw * 0.55} ${lw * 0.45})`} /></g>;
  return (
    <g clipPath={clip ? `url(#${clip})` : undefined}>
      <g transform={tf}>
        {/* crushed spot at the impact */}
        <circle cx={x} cy={y} r={r * 0.07 * eo(k * 4)} fill="#fff" opacity={0.75} />
        {g.rays.map((ray, i) => line(pathOf(ray, r, x, y), eo(k * 1.7 - rnd(seed + i) * 0.35), `r${i}`))}
        {g.rings.filter((q) => q.on).map((q, n) => line(pathOf([q.a, q.m, q.b], r, x, y), cl((k - 0.32 - q.j * 0.13 - rnd(seed + n * 3) * 0.1) / 0.22), `g${n}`, lw * 0.85))}
      </g>
    </g>
  );
};

// the same pattern breaking apart: pieces fly out from the impact (speed by distance), spin, fall with gravity and fade.
// tau = frames since the break (0 = still whole). box = [x0, y0, x1, y1]: pieces are clamped inside the pane outline.
export const Shatter: React.FC<{ x: number; y: number; r: number; tau: number; seed?: number; box?: [number, number, number, number]; power?: number; g?: number; fill?: string; lw?: number; dir?: P; life?: number }> =
  ({ x, y, r, tau, seed = 1, box, power = 1, g = 0.9, fill = GLASS, lw = 3, dir = [0, 0], life = 34 }) => {
  const geo = crackGeo(seed);
  const T = Math.max(0, tau);
  return (
    <g>
      {geo.cells.map((c, i) => {
        let pts = c.map((p): P => [x + p[0] * r, y + p[1] * r]);
        if (box) pts = pts.map((p): P => [Math.max(box[0], Math.min(box[2], p[0])), Math.max(box[1], Math.min(box[3], p[1]))]);
        const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
        const area = Math.abs(pts.reduce((a, p, k) => { const q = pts[(k + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
        if (area < 30) return null;
        const vx = ((cx - x) / r) * 9 * power * (0.6 + rnd(seed + i) * 0.8) + dir[0], vy = ((cy - y) / r) * 7 * power * (0.6 + rnd(seed + i + 9) * 0.8) - 4 * power + dir[1];
        const ox = vx * T, oy = vy * T + 0.5 * g * T * T, spin = (rnd(seed + i * 3) - 0.5) * 22 * power * T, op = T > life ? 0 : 1 - Math.pow(T / life, 3);
        if (op <= 0) return null;
        const d = "M" + pts.map((p) => `${(p[0] - cx).toFixed(1)} ${(p[1] - cy).toFixed(1)}`).join(" L") + " Z";
        const lit = 0.45 + 0.55 * Math.abs(Math.sin(spin * 0.05 + i));
        return <g key={i} transform={`translate(${cx + ox} ${cy + oy}) rotate(${spin})`} opacity={op}>
          <path d={d} fill={fill} opacity={0.6 + 0.3 * lit} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
          <path d={d} fill="none" stroke={GLINT} strokeWidth={lw * 0.8} strokeDasharray="14 40" opacity={lit} transform="scale(0.8)" />
        </g>;
      })}
      {/* glitter: tiny bright splinters */}
      {T > 0 && Array.from({ length: 26 }).map((_, i) => { const a = rnd(seed * 9 + i) * Math.PI * 2, v = (6 + rnd(seed + i * 5) * 14) * power;
        const px = x + Math.cos(a) * v * T + dir[0] * T, py = y + Math.sin(a) * v * T * 0.8 - 3 * T + 0.5 * g * T * T, op = cl(1 - T / (life * 0.8));
        return op > 0 ? <path key={`s${i}`} d={`M${px} ${py - 7} L ${px + 4} ${py} L ${px} ${py + 7} L ${px - 4} ${py} Z`} fill="#fff" stroke={INK} strokeWidth={1.5} opacity={op} transform={`rotate(${T * 20 + i * 40} ${px} ${py})`} /> : null; })}
    </g>
  );
};

// white impact ring + speed lines at the moment of a hit (k = 0..1 over ~10 frames)
export const ImpactFlash: React.FC<{ x: number; y: number; k: number; r?: number; color?: string; n?: number }> = ({ x, y, k, r = 160, color = "#FFFFFF", n = 14 }) => {
  if (k <= 0 || k >= 1) return null;
  const e = eo(k);
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <circle cx={x} cy={y} r={r * (0.3 + e)} fill="none" stroke={color} strokeWidth={26 * (1 - k)} opacity={0.9 * (1 - k)} />
      <circle cx={x} cy={y} r={r * 0.45 * (1 - k)} fill={color} opacity={0.8 * (1 - k)} />
      {Array.from({ length: n }).map((_, i) => { const a = (i / n) * Math.PI * 2 + rnd(i) * 0.3, r0 = r * (0.5 + e * 0.9), r1 = r0 + r * (0.5 + rnd(i + 4) * 0.5) * (1 - k);
        return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={color} strokeWidth={9 * (1 - k)} strokeLinecap="round" opacity={0.9} />; })}
    </g>
  );
};

// a puff of dust / steam: k = life 0..1; puffs roll outward and up, then thin out
export const DustPuff: React.FC<{ x: number; y: number; k: number; s?: number; n?: number; color?: string; seed?: number; spread?: number; rise?: number }> =
  ({ x, y, k, s = 1, n = 9, color = "#D9D2C3", seed = 3, spread = 1, rise = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  const e = eo(k);
  return (
    <g>{Array.from({ length: n }).map((_, i) => { const a = Math.PI + (i / (n - 1)) * Math.PI, d = (60 + rnd(seed + i) * 120) * e * s * spread;
      const cx = x + Math.cos(a) * d * 1.6, cy = y + Math.sin(a) * d * 0.5 * rise - e * 30 * s * rise, rr = (26 + rnd(seed + i * 2) * 30) * s * (0.5 + e);
      return <g key={i} opacity={(1 - k) * 0.85}><circle cx={cx} cy={cy} r={rr} fill={color} stroke={INK} strokeWidth={3} strokeOpacity={0.35} /><circle cx={cx - rr * 0.25} cy={cy - rr * 0.3} r={rr * 0.5} fill="#fff" opacity={0.25} /></g>; })}</g>
  );
};

// pouring / spilling liquid. From the lip (x, y) with sideways speed vx (+ right), falling to toY; amt = 0..1 how much has come
// out (the stream head travels down first, then the puddle spreads). stop = 0..1 the stream thins and breaks into drops.
export const Spill: React.FC<{ x: number; y: number; toY: number; t: number; amt: number; stop?: number; vx?: number; color?: string; w?: number; puddle?: number; id: string; splash?: boolean }> =
  ({ x, y, toY, t, amt, stop = 0, vx = 60, color = "#E9C46A", w = 26, puddle = 260, id, splash = true }) => {
  if (amt <= 0) return null;
  const H = toY - y, fall = cl(amt * 3), N = 18;
  const at = (s: number): P => [x + vx * s + Math.sin(t * 0.7 + s * 6) * 3 * s, y + H * s * s * 0.15 + H * s * 0.85];
  const s0 = cl(stop * 1.2), s1 = fall;
  const pts = s1 > s0 ? Array.from({ length: N + 1 }).map((_, i) => at(s0 + (s1 - s0) * (i / N))) : [];
  const pk = cl((amt - 0.3) / 0.7), pr = puddle * eo(pk), end = at(1);
  const wob = (a: number) => 1 + 0.08 * Math.sin(a * 5 + 1) + 0.06 * Math.sin(a * 3 + t * 0.05);
  const lobe = Array.from({ length: 28 }).map((_, i) => { const a = (i / 28) * Math.PI * 2; return `${(end[0] + Math.cos(a) * pr * wob(a)).toFixed(1)} ${(end[1] + Math.sin(a) * pr * 0.24 * wob(a)).toFixed(1)}`; });
  return (
    <g>
      {pr > 4 && <g><path d={`M${lobe.join(" L")} Z`} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={end[0] - pr * 0.25} cy={end[1] - pr * 0.05} rx={pr * 0.35} ry={pr * 0.06} fill="#fff" opacity={0.45} /></g>}
      {pts.length > 1 && <g><Tube pts={pts} w={(s) => (w + 8) * (1 - stop * 0.7) * (0.75 + 0.25 * s)} fill={INK} /><Tube pts={pts} w={(s) => w * (1 - stop * 0.7) * (0.75 + 0.25 * s)} fill={color} />
        <path d={"M" + pts.slice(1, -2).map((p) => `${(p[0] - w * 0.18).toFixed(1)} ${p[1].toFixed(1)}`).join(" L")} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" /></g>}
      {/* falling drops when the stream breaks up */}
      {stop > 0 && Array.from({ length: 5 }).map((_, i) => { const s = cl(stop * 1.2 - i * 0.12); if (s <= 0 || s >= 1) return null; const p = at(s);
        return <ellipse key={i} cx={p[0]} cy={p[1]} rx={w * 0.32} ry={w * 0.45} fill={color} stroke={INK} strokeWidth={3} />; })}
      {splash && fall >= 1 && stop < 0.9 && <Splash x={end[0]} y={end[1]} t={t} color={color} s={w / 26} id={id} />}
    </g>
  );
};

// a continuous crown of drops where a stream lands (loops every 14 frames per drop)
export const Splash: React.FC<{ x: number; y: number; t: number; color?: string; s?: number; id: string; n?: number }> = ({ x, y, t, color = "#E9C46A", s = 1, n = 7 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const ph = ((t + i * 5.3) % 14) / 14, a = Math.PI + (0.15 + (i / (n - 1)) * 0.7) * Math.PI, v = (40 + rnd(i) * 40) * s;
    const px = x + Math.cos(a) * v * ph * 1.4, py = y + Math.sin(a) * v * ph * 1.6 + 70 * s * ph * ph;
    return <circle key={i} cx={px} cy={py} r={(7 - ph * 4) * s} fill={color} stroke={INK} strokeWidth={2.5} opacity={1 - ph * 0.6} />; })}</g>
);

// a one-shot burst of drops (paint flick, a splash when something lands in liquid): k = 0..1
export const Splat: React.FC<{ x: number; y: number; k: number; color: string; s?: number; seed?: number; stain?: boolean }> = ({ x, y, k, color, s = 1, seed = 5, stain = true }) => {
  if (k <= 0) return null;
  const e = eo(k);
  const blob = Array.from({ length: 22 }).map((_, i) => { const a = (i / 22) * Math.PI * 2, r = (i % 2 ? 34 : 50 + rnd(seed + i) * 30) * s * eo(k * 3); return `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; });
  return (
    <g>
      {stain && <path d={`M${blob.join(" L")} Z`} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {Array.from({ length: 9 }).map((_, i) => { const a = rnd(seed * 3 + i) * Math.PI * 2, d = (70 + rnd(seed + i * 7) * 120) * s * e;
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d + 40 * s * k * k} r={(6 + rnd(seed + i) * 10) * s * (1 - k * 0.4)} fill={color} stroke={INK} strokeWidth={2.5} />; })}
    </g>
  );
};

// glints: four-point sparkles that twinkle (t) at fixed spots
export const Glints: React.FC<{ t: number; pts: P[]; s?: number; color?: string }> = ({ t, pts, s = 1, color = "#FFFFFF" }) => (
  <g>{pts.map(([x, y], i) => { const k = Math.max(0, Math.sin(t * 0.22 + i * 2.1)); if (k < 0.05) return null; const r = 26 * s * k;
    return <path key={i} d={`M${x} ${y - r} Q ${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y} Q ${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r} Q ${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y} Q ${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r} Z`} fill={color} stroke={INK} strokeWidth={2} opacity={0.95} />; })}</g>
);

// a sweeping light streak across glass (shine pass): k 0..1 moves it left -> right through the clip
export const ShineSweep: React.FC<{ clip: string; x0: number; x1: number; y0: number; y1: number; k: number; w?: number }> = ({ clip, x0, x1, y0, y1, k, w = 90 }) => {
  if (k <= 0 || k >= 1) return null;
  const x = x0 + (x1 - x0 + w * 2) * k - w;
  return <g clipPath={`url(#${clip})`}><path d={`M${x} ${y0} L ${x + w} ${y0} L ${x + w - 160} ${y1} L ${x - 160} ${y1} Z`} fill="#fff" opacity={0.55} /><path d={`M${x + w + 30} ${y0} L ${x + w + 52} ${y0} L ${x + w - 108} ${y1} L ${x + w - 130} ${y1} Z`} fill="#fff" opacity={0.4} /></g>;
};

// rolling poison-gas bank (WWI): drifts right with t, cover = 0..1 how far it has rolled in from the left
export const GasCloud: React.FC<{ t: number; cover: number; y: number; h?: number; seed?: number }> = ({ t, cover, y, h = 520, seed = 4 }) => (
  <g>{[0, 1, 2].map((L) => <g key={L} opacity={0.55 + L * 0.15}>{Array.from({ length: 12 }).map((_, i) => {
    const x = -300 + cover * 1500 - i * 130 + Math.sin(t * 0.03 + i + L) * 30, yy = y - rnd(seed + i + L * 20) * h * (0.4 + L * 0.2) + Math.cos(t * 0.04 + i) * 14;
    const r = (90 + rnd(seed + i * 3 + L) * 90) * (1 - L * 0.15);
    return <circle key={i} cx={x} cy={yy} r={r} fill={["#B9C48A", "#A9B778", "#C9D19A"][L]} />; })}</g>)}</g>
);

// a falling object's speed streaks (vertical, behind it)
export const FallStreaks: React.FC<{ x: number; y: number; k: number; w?: number; len?: number }> = ({ x, y, k, w = 120, len = 260 }) =>
  k <= 0 ? null : <g opacity={0.6 * k}>{Array.from({ length: 6 }).map((_, i) => { const xx = x - w / 2 + (i / 5) * w + Math.sin(i * 2.4) * 10, l = len * (0.5 + rnd(i) * 0.5);
    return <line key={i} x1={xx} y1={y - 40 - l} x2={xx} y2={y - 40 - l * 0.2} stroke="#fff" strokeWidth={6} strokeLinecap="round" />; })}</g>;

// ================= Short #8 (heat + goo): steam, sizzle, drips, shimmer, bubbles, stretchy strands, sparks =================
// rising steam / smoke: puffs loop up from (x, y), grow and fade; amt = 0..1 strength (0 = none). Continuous in t.
export const SteamRise: React.FC<{ x: number; y: number; t: number; amt: number; h?: number; w?: number; n?: number; color?: string; seed?: number; speed?: number; id: string }> =
  ({ x, y, t, amt, h = 520, w = 90, n = 9, color = "#F4F1EA", seed = 1, speed = 0.012, id }) => {
  if (amt <= 0.01) return null;
  return (
    <g>
      <defs><radialGradient id={`stm-${id}`}><stop offset="0" stopColor={color} stopOpacity={0.9} /><stop offset="0.6" stopColor={color} stopOpacity={0.45} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
      {Array.from({ length: n }).map((_, i) => {
        const q = (t * speed * (0.8 + rnd(seed + i) * 0.5) + i / n) % 1, sway = Math.sin(q * 5 + i * 1.7 + t * 0.03) * w * 0.5 * q;
        const r = (30 + rnd(seed + i * 3) * 30) * (0.6 + q * 2.2);
        return <circle key={i} cx={x + (rnd(seed + i * 7) - 0.5) * w + sway} cy={y - q * h} r={r} fill={`url(#stm-${id})`} opacity={amt * Math.sin(Math.min(1, q * 1.25) * Math.PI) * 0.85} />;
      })}
    </g>
  );
};
// hot-pan sizzle: tiny bubbles pop and spit droplets around a contact line (x0..x1 at y); amt = 0..1
export const Sizzle: React.FC<{ x0: number; x1: number; y: number; t: number; amt: number; n?: number; seed?: number; color?: string }> = ({ x0, x1, y, t, amt, n = 16, seed = 2, color = "#FFF6E0" }) => {
  if (amt <= 0.01) return null;
  return (
    <g>{Array.from({ length: n }).map((_, i) => {
      const per = 7 + rnd(seed + i) * 9, q = ((t + rnd(seed + i * 5) * per) % per) / per, bx = x0 + (x1 - x0) * rnd(seed + i * 3 + Math.floor((t + rnd(seed + i * 5) * per) / per));
      if (q < 0.55) { const r = (3 + 7 * q) * amt; return <circle key={i} cx={bx} cy={y - r} r={r} fill={color} stroke={INK} strokeWidth={2.5} opacity={0.9} />; }
      const k = (q - 0.55) / 0.45, a = -Math.PI / 2 + (rnd(seed + i * 9) - 0.5) * 2.2, d = 18 + 60 * k;
      return <circle key={i} cx={bx + Math.cos(a) * d} cy={y + Math.sin(a) * d + 90 * k * k} r={3.5 * (1 - k) * amt} fill={color} opacity={1 - k} />;
    })}</g>
  );
};
// heat shimmer: wavy transparent lines rising above a hot surface
export const Shimmer: React.FC<{ x: number; y: number; w: number; h: number; t: number; amt: number }> = ({ x, y, w, h, t, amt }) => {
  if (amt <= 0.01) return null;
  return <g opacity={amt * 0.16}>{Array.from({ length: 7 }).map((_, i) => { const xx = x - w / 2 + (w * (i + 0.5)) / 7, ph = t * 0.25 + i * 1.3;
    const d = Array.from({ length: 13 }).map((_, k) => { const yy = y - (h * k) / 12; return `${k ? "L" : "M"}${(xx + Math.sin(ph + k * 0.9) * 10 * (k / 12)).toFixed(1)} ${yy.toFixed(1)}`; }).join(" ");
    return <path key={i} d={d} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.6 * (1 - Math.abs(((t * 0.02 + i / 7) % 1) - 0.5))} />; })}</g>;
};
// melting drips hanging from an edge: each drip stretches down to len*grow, its bulb swells, then (fall=true) the bulb drops away and a new one forms
export const Drips: React.FC<{ pts: [number, number][]; t: number; grow: number; len?: number; color: string; w?: number; fall?: boolean; seed?: number }> =
  ({ pts, t, grow, len = 110, color, w = 18, fall = true, seed = 4 }) => {
  if (grow <= 0.01) return null;
  return (
    <g>{pts.map(([x, y], i) => {
      const L = len * grow * (0.6 + rnd(seed + i) * 0.7), per = 40 + rnd(seed + i * 3) * 30, q = fall ? ((t + rnd(seed + i * 7) * per) % per) / per : 1;
      const tip = y + L * (0.55 + 0.45 * Math.min(1, q * 1.4)), bw = w * (0.7 + 0.5 * Math.min(1, q * 1.3)) * Math.min(1, grow * 1.5);
      const drop = fall && q > 0.8 ? (q - 0.8) / 0.2 : -1;
      const strand = `M${x - w * 0.55} ${y} Q ${x - w * 0.25} ${(y + tip) / 2} ${x - bw * 0.5} ${tip} A ${bw * 0.5} ${bw * 0.55} 0 1 0 ${x + bw * 0.5} ${tip} Q ${x + w * 0.25} ${(y + tip) / 2} ${x + w * 0.55} ${y} Z`;
      return <g key={i}>
        <path d={strand} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${x - w * 0.15} ${y + 6} Q ${x - w * 0.12} ${(y + tip) / 2} ${x - bw * 0.2} ${tip - 2}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.4} strokeLinecap="round" />
        {drop >= 0 && <circle cx={x} cy={tip + 20 + drop * drop * 260} r={bw * 0.42} fill={color} stroke={INK} strokeWidth={3.5} opacity={1 - drop * 0.3} />}
      </g>; })}</g>
  );
};
// bubbles rising in a liquid surface and popping (pot of goo): within an ellipse (cx, cy, rx); amt = boil strength
export const Boil: React.FC<{ cx: number; cy: number; rx: number; t: number; amt: number; color: string; n?: number; seed?: number }> = ({ cx, cy, rx, t, amt, color, n = 9, seed = 6 }) => {
  if (amt <= 0.01) return null;
  return (
    <g>{Array.from({ length: n }).map((_, i) => {
      const per = 14 + rnd(seed + i) * 14, ph = (t + rnd(seed + i * 4) * per) / per, q = ph % 1, cyc = Math.floor(ph);
      const bx = cx + (rnd(seed + i * 11 + cyc) - 0.5) * rx * 1.6, r = (8 + rnd(seed + i * 2) * 16) * amt;
      if (q < 0.75) { const k = q / 0.75; return <g key={i}><ellipse cx={bx} cy={cy - r * k * 0.8} rx={r * (0.4 + 0.6 * k)} ry={r * (0.35 + 0.6 * k)} fill={color} stroke={INK} strokeWidth={3.5} />
        <circle cx={bx - r * 0.3 * k} cy={cy - r * k * 0.8 - r * 0.3 * k} r={r * 0.22 * k} fill="#fff" opacity={0.6} /></g>; }
      const k = (q - 0.75) / 0.25;
      return <g key={i} opacity={1 - k}>{[0, 1, 2, 3, 4].map((j) => { const a = -Math.PI / 2 + (j - 2) * 0.55; return <circle key={j} cx={bx + Math.cos(a) * r * (0.6 + k * 1.6)} cy={cy - r * 0.6 + Math.sin(a) * r * (0.6 + k * 1.6) + k * k * 30} r={4 * (1 - k * 0.5)} fill={color} stroke={INK} strokeWidth={2} />; })}</g>;
    })}</g>
  );
};
// a stretchy strand between two points that sags (sag px) and thins as it stretches; snap 0..1 = it breaks and the halves recoil
export const Strand: React.FC<{ a: [number, number]; b: [number, number]; w: number; sag: number; color: string; snap?: number }> = ({ a, b, w, sag, color, snap = 0 }) => {
  const N = 18, len = Math.hypot(b[0] - a[0], b[1] - a[1]), thin = Math.max(0.25, Math.min(1, 160 / Math.max(1, len)));
  const at = (s: number): [number, number] => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s + Math.sin(s * Math.PI) * sag];
  const wid = (s: number) => w * (0.45 + 0.55 * thin) * (1 - 0.55 * Math.sin(s * Math.PI) * (1 - thin * 0.5));
  if (snap <= 0) return <g><Tube pts={Array.from({ length: N + 1 }).map((_, i) => at(i / N))} w={(s) => wid(s) + 8} fill={INK} /><Tube pts={Array.from({ length: N + 1 }).map((_, i) => at(i / N))} w={wid} fill={color} /></g>;
  const r = eo(snap), half = (s0: number, s1: number) => Array.from({ length: 10 }).map((_, i) => at(s0 + (s1 - s0) * (i / 9)));
  const L = half(0, 0.5 - 0.48 * r), R = half(0.5 + 0.48 * r, 1);
  return <g>{[L, R].map((p, k) => <g key={k}><Tube pts={p} w={(s) => wid(s) * (1 + r * 0.4) + 8} fill={INK} /><Tube pts={p} w={(s) => wid(s) * (1 + r * 0.4)} fill={color} /></g>)}</g>;
};
// sparks: hot specks fly out of (x, y) and arc down (k = life 0..1)
export const Sparks: React.FC<{ x: number; y: number; k: number; n?: number; s?: number; seed?: number; color?: string; up?: number }> = ({ x, y, k, n = 14, s = 1, seed = 8, color = "#FFC94A", up = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  return <g>{Array.from({ length: n }).map((_, i) => { const a = -Math.PI / 2 + (rnd(seed + i) - 0.5) * 2.6, v = (180 + rnd(seed + i * 3) * 260) * s;
    const px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k * up + 420 * s * k * k, tx = px - Math.cos(a) * 30 * s, ty = py - (Math.sin(a) * v * up + 840 * s * k) * 0.06;
    return <line key={i} x1={px} y1={py} x2={tx} y2={ty} stroke={color} strokeWidth={6 * s * (1 - k)} strokeLinecap="round" />; })}</g>;
};
