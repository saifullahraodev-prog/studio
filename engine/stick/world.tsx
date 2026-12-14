// Moving world pieces (owner 2026-12-14: "more moving animations than static images: flowing water, fire burning, cars
// moving, a proper bridge over water"). Everything is a pure function of the frame t, so renders repeat exactly.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { mixC } from "./saccharin-kit";

const TAU = Math.PI * 2;
const sn = Math.sin;

// ---------- water: a band from y to y + h (horizon at the top, near water at the bottom) ----------
// speed: flow to +x (negative = -x); rough 0 calm .. 1 choppy .. 2 storm (whitecaps); c: [far, near] colours
export const Water: React.FC<{ id: string; t: number; y: number; h: number; x0?: number; x1?: number; c?: [string, string]; speed?: number; rough?: number; sky?: string }> =
  ({ id, t, y, h, x0 = -500, x1 = 1600, c = ["#8FB4C8", "#2E5A72"], speed = 1, rough = 0.6, sky = "#DDEBF2" }) => {
  const rows = 16, W = x1 - x0;
  return <g>
    <defs>
      <linearGradient id={`${id}-wg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixC(c[0], sky, 0.35)} /><stop offset="0.25" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
      <clipPath id={`${id}-wc`}><rect x={x0} y={y} width={W} height={h} /></clipPath>
    </defs>
    <rect x={x0} y={y} width={W} height={h} fill={`url(#${id}-wg)`} />
    <g clipPath={`url(#${id}-wc)`}>
      {/* sky reflection band near the horizon */}
      <rect x={x0} y={y} width={W} height={h * 0.08} fill={sky} opacity={0.35} />
      {Array.from({ length: rows }).map((_, r) => {
        const k = (r + 0.5) / rows, yy = y + Math.pow(k, 1.7) * h, a = (1.5 + 9 * k) * (0.5 + rough), lam = 70 + 260 * k;
        const ph = t * 0.06 * speed * (0.6 + k) + r * 1.7, step = 18 + 20 * k;
        const pts: string[] = [];
        for (let x = x0; x <= x1; x += step) pts.push(`${x.toFixed(0)} ${(yy + a * sn((x / lam) * TAU - ph) + a * 0.4 * sn((x / (lam * 0.47)) * TAU - ph * 1.6)).toFixed(1)}`);
        const d = "M" + pts.join(" L");
        return <g key={r}>
          <path d={d} fill="none" stroke={shadeOf(c[1], 0.7)} strokeWidth={1.5 + 4 * k} opacity={0.35} transform={`translate(0 ${2 + 3 * k})`} />
          <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={1 + 2.6 * k} opacity={0.18 + 0.22 * k} strokeDasharray={`${40 + 120 * k} ${30 + 90 * k}`} strokeDashoffset={-t * speed * (2 + 6 * k)} strokeLinecap="round" />
        </g>;
      })}
      {/* sun glints drifting with the flow, twinkling */}
      {Array.from({ length: 40 }).map((_, i) => { const k = rnd(i * 3.1), yy = y + Math.pow(k, 1.7) * h, sx = x0 + ((rnd(i) * W + t * speed * (1 + 5 * k)) % W);
        const tw = 0.5 + 0.5 * sn(t * (0.2 + rnd(i * 7) * 0.3) + i); return <ellipse key={i} cx={sx} cy={yy} rx={4 + 14 * k} ry={1 + 2 * k} fill="#fff" opacity={0.55 * tw * tw} />; })}
      {/* whitecaps in rough water: form, break, fade */}
      {rough > 1.1 && Array.from({ length: 34 }).map((_, i) => { const k = 0.15 + rnd(i * 5.3) * 0.85, yy = y + Math.pow(k, 1.7) * h, life = (t * 0.03 + rnd(i * 9)) % 1;
        const sx = x0 + ((rnd(i * 2) * W + t * speed * (1 + 5 * k)) % W), wdt = (10 + 50 * k) * (0.4 + life), o = Math.sin(life * Math.PI) * Math.min(1, rough - 1.1);
        return <path key={`c${i}`} d={`M${sx - wdt} ${yy} q ${wdt * 0.5} ${-6 * k - 3} ${wdt} 0 q ${wdt * 0.5} ${6 * k + 3} ${wdt} 0`} fill="none" stroke="#fff" strokeWidth={2 + 4 * k} opacity={o * 0.85} strokeLinecap="round" />; })}
    </g>
  </g>;
};
// a splash (k 0..1 over its life) at the water line: tall translucent water tongues that rise and collapse, spray drops
// flying out and falling, a foam ring spreading on the surface
export const Splash: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k * k * k}>
    {Array.from({ length: 7 }).map((_, i) => { const a = (i - 3) / 3, hgt = 460 * Math.sin(Math.min(1, k * 1.4) * Math.PI) * (1 - Math.abs(a) * 0.55) * (0.8 + 0.4 * rnd(i)),
      bx = a * 70 * (0.6 + k), w = 34 * (1 - Math.abs(a) * 0.3), tip = bx + a * 90 * k;
      return <g key={i}>
        <path d={`M${bx - w} 0 Q ${bx - w * 0.8} ${-hgt * 0.55} ${tip} ${-hgt} Q ${bx + w * 0.8} ${-hgt * 0.5} ${bx + w} 0 Z`} fill="#EAF4F8" opacity={0.78} />
        <path d={`M${bx - w * 0.3} 0 Q ${bx - w * 0.2} ${-hgt * 0.5} ${tip} ${-hgt * 0.92}`} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.9} strokeLinecap="round" />
        <path d={`M${bx + w * 0.5} 0 Q ${bx + w * 0.4} ${-hgt * 0.45} ${tip + 4} ${-hgt * 0.85}`} fill="none" stroke="#9EC1D2" strokeWidth={5} opacity={0.6} strokeLinecap="round" /></g>; })}
    {Array.from({ length: 22 }).map((_, i) => { const a = (-90 + (i - 10.5) * 8) * Math.PI / 180, v = 320 + rnd(i) * 260, px = Math.cos(a) * v * k, py = Math.sin(a) * v * k + 700 * k * k;
      return py < 10 ? <ellipse key={`d${i}`} cx={px} cy={py} rx={5 + rnd(i * 3) * 7} ry={7 + rnd(i * 3) * 9} fill="#F4FAFC" opacity={0.9} /> : null; })}
    <ellipse cx={0} cy={0} rx={260 * (0.3 + k)} ry={30 * (0.3 + k)} fill="none" stroke="#fff" strokeWidth={10} opacity={0.8} />
    <ellipse cx={0} cy={0} rx={200 * (0.3 + k)} ry={22 * (0.3 + k)} fill="#EAF4F8" opacity={0.5} />
  </g>
);
// ---------- sky movers ----------
export const Clouds: React.FC<{ t: number; y0: number; y1: number; n?: number; speed?: number; c?: string; op?: number; seed?: number; s?: number }> =
  ({ t, y0, y1, n = 6, speed = 0.4, c = "#FFFFFF", op = 0.85, seed = 1, s = 1 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const W = 2400, k = rnd(i * 4.7 + seed), x = -700 + ((rnd(i + seed) * W + t * speed * (0.5 + k)) % W), yy = y0 + rnd(i * 2.3 + seed) * (y1 - y0), sc = (0.6 + k * 0.8) * s;
    return <g key={i} transform={`translate(${x} ${yy}) scale(${sc})`} opacity={op}>
      <ellipse cx={0} cy={0} rx={150} ry={46} fill={c} /><circle cx={-60} cy={-30} r={52} fill={c} /><circle cx={20} cy={-52} r={70} fill={c} /><circle cx={90} cy={-24} r={46} fill={c} />
      <ellipse cx={0} cy={18} rx={150} ry={20} fill={shadeOf(c.length === 7 ? c : "#FFFFFF", 0.86)} opacity={0.5} /></g>; })}</g>
);
// wind streaks racing across (dir +1 = to +x)
export const Wind: React.FC<{ t: number; n?: number; op?: number; speed?: number; dir?: number; y0?: number; y1?: number; seed?: number }> =
  ({ t, n = 18, op = 0.5, speed = 1, dir = 1, y0 = 0, y1 = 1920, seed = 5 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const W = 2000, L = 120 + rnd(i * 3 + seed) * 220, x = -500 + ((rnd(i + seed) * W + t * 34 * speed * (0.7 + rnd(i * 5))) % W), yy = y0 + rnd(i * 7 + seed) * (y1 - y0) + sn(t * 0.1 + i) * 10;
    const xx = dir > 0 ? x : 1080 - x;
    return <path key={i} d={`M${xx} ${yy} q ${dir * L * 0.5} ${-10} ${dir * L} ${-4}`} fill="none" stroke="#FFFFFF" strokeWidth={3 + rnd(i) * 3} strokeLinecap="round" opacity={op * (0.4 + 0.6 * rnd(i * 11))} />; })}</g>
);
// fire: layered flickering tongues + glow + sparks (origin = base centre)
export const Fire: React.FC<{ x: number; y: number; s: number; t: number; id: string; w?: number }> = ({ x, y, s, t, id, w = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={`${id}-fg`}><stop offset="0" stopColor="#FFB347" stopOpacity={0.55} /><stop offset="1" stopColor="#FF7A1A" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={0} cy={-80} rx={220 * w} ry={200} fill={`url(#${id}-fg)`} opacity={0.8 + 0.2 * sn(t * 0.9)} />
    {[["#D9381E", 1], ["#F7A531", 0.72], ["#FFE7A0", 0.42]].map(([col, k], L) => <g key={L}>
      {Array.from({ length: 5 }).map((_, i) => { const ph = t * (0.35 + i * 0.06) + i * 1.9 + L, hgt = (150 + 70 * sn(ph) + 30 * sn(ph * 2.3)) * (k as number) * (1 - Math.abs(i - 2) * 0.18), bx = (i - 2) * 34 * w * (k as number), sway = 18 * sn(ph * 0.8);
        return <path key={i} d={`M${bx - 34 * (k as number)} 0 Q ${bx - 30 * (k as number)} ${-hgt * 0.5} ${bx + sway} ${-hgt} Q ${bx + 30 * (k as number)} ${-hgt * 0.45} ${bx + 34 * (k as number)} 0 Z`} fill={col as string} opacity={0.92} />; })}</g>)}
    {Array.from({ length: 8 }).map((_, i) => { const life = (t * 0.03 + rnd(i)) % 1; return <circle key={i} cx={(rnd(i * 3) - 0.5) * 120 + sn(t * 0.2 + i) * 20} cy={-60 - life * 260} r={3 + rnd(i) * 3} fill="#FFD27A" opacity={1 - life} />; })}
  </g>
);

// ---------- the suspension bridge, side view (slightly from above, so the deck top shows as a ribbon) ----------
// deck baseline y; main span between towers xa..xb; side spans of length side; motion:
//   gallop = vertical wave amplitude (px, the "Galloping Gertie" bounce), twist = torsional amplitude (px: near edge up,
//   far edge down, node at mid-span, as filmed on 7 Nov 1940), w = speed; broken 0..1 = the middle of the deck falls out.
export type BridgeProps = { id: string; t: number; y: number; xa: number; xb: number; side?: number; towerH?: number; gallop?: number; twist?: number;
  w?: number; broken?: number; far?: number; col?: string; n?: number; girder?: number; waterY?: number };
// collapse timing (in units of `broken`): the middle goes first, the tear spreads outward; pieces fall with gravity
const FALL = 3200;
const goneAt = (b: BridgeProps, x: number) => { const r = Math.abs((x - b.xa) / (b.xb - b.xa) - 0.5); return r < 0.16 ? 0 : r < 0.4 ? (r - 0.16) / 0.24 / 1.6 : Infinity; };
const fallK = (i: number) => 0.6 + 0.4 * rnd(i);
// where and when (in `broken` units) falling deck pieces hit the water: for splashes placed exactly at each impact
export const bridgeImpacts = (b: BridgeProps, waterY: number, every = 6) => {
  const side = b.side ?? 600, xs0 = b.xa - side, xs1 = b.xb + side, N = b.n ?? 72, out: { x: number; at: number }[] = [];
  for (let i = 0; i < N; i += every) { const x = xs0 + ((xs1 - xs0) * (i + 0.5)) / N, g = goneAt(b, x); if (!isFinite(g)) continue;
    out.push({ x, at: g + Math.sqrt(Math.max(0, waterY - b.y) / (FALL * fallK(i))) }); }
  return out;
};
export const deckAt = (b: BridgeProps, x: number) => {
  const { t, y, xa, xb, gallop = 0, twist = 0, w = 1 } = b, L = xb - xa, u = (x - xa) / L;
  const inMain = u >= 0 && u <= 1;
  const g = inMain ? gallop * sn(2 * Math.PI * u) * sn(t * 0.12 * w) + gallop * 0.5 * sn(3 * Math.PI * u - t * 0.09 * w) * sn(Math.PI * u) : 0;
  const tw = inMain ? twist * sn(2 * Math.PI * u) * sn(t * 0.21 * w) : 0;
  return { near: y + g + tw, far: y + g - tw - (b.far ?? 22), mid: y + g - (b.far ?? 22) / 2, roll: Math.atan2(2 * tw, 60) * 180 / Math.PI, g, tw };
};
export const Bridge: React.FC<BridgeProps> = (b) => {
  const { id, t, y, xa, xb, side = 600, towerH = 620, broken = 0, col = "#5E7A6A" } = b, L = xb - xa;
  const xs0 = xa - side, xs1 = xb + side, N = b.n ?? 72, G = b.girder ?? 16;
  const xsAt = (i: number) => xs0 + ((xs1 - xs0) * i) / N;
  const gone = (x: number) => broken > 0 && broken >= goneAt(b, x);
  
  const segs = Array.from({ length: N }).map((_, i) => { const x0 = xsAt(i), x1 = xsAt(i + 1), a = deckAt(b, x0), c = deckAt(b, x1); return { x0, x1, a, c, gone: gone((x0 + x1) / 2) }; });
  const cableY = (x: number, nearSide: boolean) => { const top = y - towerH, d = deckAt(b, x);
    if (x < xa) return top + (y - 40 - top) * Math.pow((xa - x) / side, 0.9) * 0.9 + 0;
    if (x > xb) return top + (y - 40 - top) * Math.pow((x - xb) / side, 0.9) * 0.9;
    const u = (x - xa) / L, sag = 1 - Math.pow(2 * u - 1, 2), dy = nearSide ? d.g + d.tw : d.g - d.tw;
    return top + (y - 34 - top) * sag + dy * 0.85 * sag - (broken > 0 ? broken * 60 * sag : 0); };
  const cable = (nearSide: boolean, off: number) => "M" + Array.from({ length: 61 }).map((_, i) => { const x = xs0 + ((xs1 - xs0) * i) / 60; return `${x.toFixed(0)} ${(cableY(x, nearSide) + off).toFixed(1)}`; }).join(" L");
  const Tower = ({ x }: { x: number }) => <g>
    <rect x={x - 46} y={y + 40} width={92} height={900} fill="#6A6A64" stroke={INK} strokeWidth={5} />
    <path d={`M${x - 46} ${y + 60} h 92`} stroke="#fff" strokeWidth={3} opacity={0.3} />
    {[-1, 1].map((sd) => <rect key={sd} x={x + sd * 22 - 13} y={y - towerH - 20} width={26} height={towerH + 70} fill={col} stroke={INK} strokeWidth={5} />)}
    {Array.from({ length: 4 }).map((_, i) => { const y0 = y - towerH + 30 + i * (towerH / 4.6); return <g key={i}><path d={`M${x - 22} ${y0} L ${x + 22} ${y0 + towerH / 9} M ${x + 22} ${y0} L ${x - 22} ${y0 + towerH / 9}`} stroke={shadeOf(col, 0.75)} strokeWidth={6} /></g>; })}
    <rect x={x - 40} y={y - towerH - 34} width={80} height={22} rx={4} fill={shadeOf(col, 0.8)} stroke={INK} strokeWidth={5} />
    <path d={`M${x - 30} ${y - towerH} V ${y + 30}`} stroke="#fff" strokeWidth={4} opacity={0.25} />
  </g>;
  return <g>
    {/* far cable + hangers (behind the deck) */}
    <path d={cable(false, -10)} fill="none" stroke={shadeOf(col, 0.8)} strokeWidth={7} opacity={0.75} />
    {/* deck: top surface ribbon (road colour where it faces up, girder underside where it flips), then the near girder band */}
    {segs.map((sg, i) => { const up = sg.a.far < sg.a.near; const gb = sg.gone ? broken - goneAt(b, (sg.x0 + sg.x1) / 2) : 0, dy = sg.gone ? gb * gb * FALL * fallK(i) : 0, rot = sg.gone ? gb * (rnd(i * 3) - 0.5) * 120 : 0;
      if (sg.gone && (b.waterY !== undefined ? sg.a.near + dy > b.waterY : broken >= 1)) return null;
      const cx = (sg.x0 + sg.x1) / 2, cy = (sg.a.near + sg.c.near) / 2;
      return <g key={i} transform={sg.gone ? `translate(0 ${dy}) rotate(${rot} ${cx} ${cy})` : undefined} opacity={1}>
        <path d={`M${sg.x0 - 0.6} ${sg.a.far} L ${sg.x1 + 0.6} ${sg.c.far} L ${sg.x1 + 0.6} ${sg.c.near} L ${sg.x0 - 0.6} ${sg.a.near} Z`} fill={up ? "#8A8884" : "#4E4C48"} />
        <path d={`M${sg.x0} ${(sg.a.far + sg.a.near) / 2} L ${sg.x1} ${(sg.c.far + sg.c.near) / 2}`} stroke="#E9E4DA" strokeWidth={2.5} strokeDasharray="10 10" opacity={up ? 0.8 : 0} />
        <path d={`M${sg.x0 - 0.6} ${sg.a.near} L ${sg.x1 + 0.6} ${sg.c.near} L ${sg.x1 + 0.6} ${sg.c.near + G} L ${sg.x0 - 0.6} ${sg.a.near + G} Z`} fill={col} />
        <path d={`M${sg.x0} ${sg.a.near + 1} L ${sg.x1} ${sg.c.near + 1}`} stroke="#fff" strokeWidth={2} opacity={0.35} />
      </g>; })}
    {/* outline of the whole deck (only the parts still standing) */}
    {[0, 1].map((k) => <path key={k} d={segs.map((sg, i) => `${i === 0 || segs[i - 1].gone !== sg.gone ? "M" : "L"}${sg.x0.toFixed(0)} ${(k ? sg.a.near + G : sg.a.far).toFixed(1)} L${sg.x1.toFixed(0)} ${(k ? sg.c.near + G : sg.c.far).toFixed(1)}`).filter((_, i) => !segs[i].gone || broken === 0).join(" ")}
      fill="none" stroke={INK} strokeWidth={4} />)}
    <Tower x={xa} /><Tower x={xb} />
    {/* near cable + hangers */}
    {Array.from({ length: 64 }).map((_, i) => { const x = xs0 + 40 + ((xs1 - xs0 - 80) * i) / 63; if (Math.abs(x - xa) < 40 || Math.abs(x - xb) < 40 || gone(x)) return null; const top = cableY(x, true), bot = deckAt(b, x).near;
      return top < bot - 6 ? <path key={i} d={`M${x} ${top} V ${bot}`} stroke={shadeOf(col, 0.7)} strokeWidth={3} /> : null; })}
    <path d={cable(true, 0)} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
    <path d={cable(true, 0)} fill="none" stroke={col} strokeWidth={6} />
    {/* anchorages at the shore ends */}
    {[xs0, xs1].map((ax) => <rect key={ax} x={ax - 70} y={y - 50} width={140} height={160} fill="#8A8478" stroke={INK} strokeWidth={5} />)}
  </g>;
};

// ---------- the dog: a cocker spaniel head + front paws (for a car window), barking ----------
export const Spaniel: React.FC<{ x: number; y: number; s: number; t: number; bark?: number; flip?: boolean; c?: string }> = ({ x, y, s, t, bark = 0, flip, c = "#C98A4A" }) => {
  const open = bark > 0 ? Math.max(0, sn(t * 0.9)) * bark : 0, ear = sn(t * 0.3) * 4 + open * 6, dk = shadeOf(c, 0.72);
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d={`M-58 ${-20 + 0} C -92 ${-20} -96 ${60 + ear} -70 ${88 + ear} C -50 ${100 + ear} -36 ${60} -40 ${10} Z`} fill={dk} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={0} cy={0} rx={62} ry={58} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-40 -40 Q 0 -66 40 -40" fill="none" stroke="#fff" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
    <ellipse cx={46} cy={22} rx={36} ry={26} fill={mixC(c, "#FFFFFF", 0.25)} stroke={INK} strokeWidth={5} />
    <ellipse cx={74} cy={12} rx={11} ry={9} fill={INK} /><circle cx={77} cy={9} r={3} fill="#fff" />
    <path d={`M50 ${36} Q 62 ${44 + open * 16} 76 ${36}`} fill={open > 0.1 ? INK : "none"} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <circle cx={14} cy={-12} r={11} fill={INK} /><circle cx={17} cy={-15} r={3.5} fill="#fff" />
    <path d={`M10 -30 Q 18 ${-36 - open * 4} 28 -30`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d={`M46 ${-24 + 0} C 70 ${-24} 76 ${40 + ear} 58 ${70 + ear} C 44 ${80 + ear} 32 ${40} 30 ${0} Z`} fill={dk} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={0} />
    {[-20, 30].map((px, i) => <ellipse key={i} cx={px} cy={84} rx={22} ry={14} fill={c} stroke={INK} strokeWidth={5} />)}
  </g>;
};
