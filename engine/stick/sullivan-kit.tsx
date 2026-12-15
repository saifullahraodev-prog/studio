// Stickbelievable Short #17 kit: Roy Sullivan, the ranger struck by lightning seven times (Shenandoah National Park, Virginia).
// Everything moves: clouds roll, rain falls, pines sway, bolts flicker (strike -> dark -> re-strike -> fade, like real
// return strokes), fires lick, water ripples, the bear walks. Time t is in 30-fps units (fractional at 60 fps).
import React from "react";
import { INK } from "./char";
import { rnd } from "./morgan";
import { Lyr } from "./cine";
import { Clouds, Fire, Water } from "./world";
import { SteamRise } from "./fx";
import { mixC } from "./goodyear-kit";

const sn = Math.sin, cs = Math.cos;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const FAR = 2.4, NEAR = -0.7;

// ---------- Blue Ridge mountains: sky + rolling clouds far, two ridge lines, a near ridge with pines; storm 0 (sunny) .. 1 ----------
const ridgePath = (y: number, amp: number, seed: number, x0 = -700, x1 = 1800) => {
  let d = `M${x0} ${y + 900}`;
  for (let x = x0; x <= x1; x += 40) d += ` L ${x} ${(y - amp * (0.55 + 0.3 * sn(x * 0.004 + seed) + 0.15 * sn(x * 0.011 + seed * 2.3))).toFixed(1)}`;
  return d + ` L ${x1} ${y + 900} Z`;
};
export const Ridges: React.FC<{ id: string; t: number; hz: number; storm?: number; rain?: number }> = ({ id, t, hz, storm = 0 }) => {
  const sky0 = mixC("#6FA6D6", "#262E3C", storm), sky1 = mixC("#DCEBF2", "#5E6878", storm), haze = mixC("#DCEBF2", "#6E7888", storm);
  return <>
    <Lyr id={`${id}-sky`} z={FAR} haze={haze}>
      <defs><linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky0} /><stop offset="1" stopColor={sky1} /></linearGradient></defs>
      <rect x={-700} y={-700} width={2500} height={hz + 900} fill={`url(#${id}-sk)`} />
      <Clouds t={t} y0={hz - 1100} y1={hz - 420} n={10} speed={0.6 + 2.6 * storm} c={mixC("#FFFFFF", "#4A5262", storm)} op={0.85} seed={7} s={1.4} />
    </Lyr>
    <Lyr id={`${id}-r1`} z={1.6} haze={haze}>
      <path d={ridgePath(hz - 40, 260, 1)} fill={mixC("#8FAAC6", "#4A5468", storm)} />
    </Lyr>
    <Lyr id={`${id}-r2`} z={1.0} haze={haze}>
      <path d={ridgePath(hz + 40, 200, 4)} fill={mixC("#5E7E8E", "#3A4452", storm)} />
      {Array.from({ length: 34 }).map((_, i) => { const x = -650 + i * 72 + rnd(i * 5) * 30, y = hz + 30 - 200 * (0.55 + 0.3 * sn(x * 0.004 + 4) + 0.15 * sn(x * 0.011 + 9.2)) + 20;
        return <path key={i} d={`M${x} ${y} l 16 -52 l 16 52 Z`} fill={mixC("#3E5E52", "#2C3640", storm)} />; })}
    </Lyr>
  </>;
};
// a pine that sways with the wind (pivot at the root)
export const Pine: React.FC<{ x: number; y: number; s: number; t: number; wind?: number; c?: string; ph?: number }> = ({ x, y, s, t, wind = 0.3, c = "#2F5A3E", ph = 0 }) => {
  const sw = wind * (3 * sn(t * 0.09 + ph) + 1.2 * sn(t * 0.23 + ph * 2));
  const dark = mixC(c, "#000000", 0.25), lite = mixC(c, "#FFFFFF", 0.18);
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw})`}>
    <rect x={-12} y={-70} width={24} height={70} fill="#5A3E2A" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => { const w = 120 - i * 24, yb = -50 - i * 62, h = 110;
      return <g key={i} transform={`rotate(${sw * i * 0.5} 0 ${yb})`}><path d={`M${-w} ${yb} Q 0 ${yb - 18} ${w} ${yb} L 0 ${yb - h} Z`} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${-w * 0.2} ${yb - h * 0.75} L ${-w * 0.7} ${yb - 4}`} stroke={lite} strokeWidth={5} opacity={0.5} />
        <path d={`M${w * 0.15} ${yb - 6} Q ${w * 0.5} ${yb - 10} ${w * 0.9} ${yb - 2}`} stroke={dark} strokeWidth={6} fill="none" opacity={0.6} /></g>; })}
  </g>;
};
// grassy ground band with tufts, from y down
export const Ground: React.FC<{ id: string; y: number; c?: string; storm?: number }> = ({ id, y, c = "#6E9A4E", storm = 0 }) => {
  const g = mixC(c, "#34443A", storm * 0.6);
  return <g>
    <defs><linearGradient id={`${id}-gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixC(g, "#FFFFFF", 0.12)} /><stop offset="0.3" stopColor={g} /><stop offset="1" stopColor={mixC(g, "#000000", 0.35)} /></linearGradient></defs>
    <path d={`M-700 ${y} Q -200 ${y - 30} 300 ${y - 6} Q 800 ${y + 20} 1800 ${y - 20} V ${y + 1400} H -700 Z`} fill={`url(#${id}-gr)`} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 46 }).map((_, i) => { const x = -660 + i * 54 + rnd(i) * 24, yy = y + 14 + rnd(i * 3) * 40; return <path key={i} d={`M${x} ${yy} q 4 -18 10 -24 M${x + 8} ${yy} q 2 -14 -4 -20`} stroke={mixC(g, "#FFFFFF", 0.3)} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
  </g>;
};

// ---------- lightning ----------
// q = time since the strike (30-fps units). Real strikes flicker: main stroke, a dark gap, a return stroke, then fade.
export const boltVis = (q: number) => (q < 0 || q > 13 ? 0 : q < 2.2 ? 1 : q < 3.2 ? 0.12 : q < 6 ? 1 : Math.max(0, 1 - (q - 6) / 7));
export const Bolt: React.FC<{ x0: number; y0: number; x1: number; y1: number; q: number; seed?: number; w?: number }> = ({ x0, y0, x1, y1, q, seed = 1, w = 1 }) => {
  const v = boltVis(q); if (v <= 0) return null;
  const N = 13, pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) { const f = i / N, j = i > 0 && i < N ? 1 : 0; pts.push([lerp(x0, x1, f) + j * (rnd(seed * 31 + i) - 0.5) * 120 * w, lerp(y0, y1, f) + j * (rnd(seed * 17 + i) - 0.5) * 40]); }
  const br = (from: number, dir: number, s2: number) => { const [bx, by] = pts[from]; let d = `M${bx} ${by}`, x = bx, y = by;
    for (let i = 1; i <= 4; i++) { x += dir * (40 + rnd(s2 + i) * 50) * w; y += 50 + rnd(s2 * 3 + i) * 40; d += ` L ${x} ${y}`; } return d; };
  const main = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ");
  const all = [main, br(3, -1, seed + 5), br(6, 1, seed + 9), br(9, -1, seed + 13)];
  return <g opacity={v} strokeLinejoin="round" strokeLinecap="round" fill="none">
    {all.map((d, i) => <g key={i} opacity={i ? 0.65 : 1}>
      <path d={d} stroke="#9CC4FF" strokeWidth={(i ? 22 : 46) * w} opacity={0.28} />
      <path d={d} stroke="#DDEBFF" strokeWidth={(i ? 9 : 18) * w} opacity={0.8} />
      <path d={d} stroke="#FFFFFF" strokeWidth={(i ? 4 : 8) * w} /></g>)}
    <circle cx={x1} cy={y1} r={90 * w} fill="#FFFFFF" opacity={0.5 * v} />
  </g>;
};
// the sky lights up with the strike (draw above everything in the shot)
// short and not a white-out: bright on the stroke, a dip, a dimmer return stroke, gone by ~0.3 s
export const Flash: React.FC<{ q: number; max?: number }> = ({ q, max = 0.42 }) => {
  const v = (q < 0 || q > 9 ? 0 : q < 2 ? 1 : q < 3 ? 0.1 : q < 4.5 ? 0.6 : 0.6 * (1 - (q - 4.5) / 4.5)) * max; return v <= 0 ? null : <rect x={-900} y={-900} width={2900} height={3800} fill="#EEF4FF" opacity={v} style={{ mixBlendMode: "screen" }} />;
};
// burning hair: a small fire on the head that flares with the strike and dies into smoke
export const HairFire: React.FC<{ x: number; y: number; s: number; t: number; k: number; id: string }> = ({ x, y, s, t, k, id }) => <g>
  {k > 0.02 && <Fire x={x} y={y} s={0.42 * s * Math.min(1, k * 1.3)} t={t * 1.6} id={id} w={0.6} />}
  <SteamRise x={x} y={y - 10 * s} t={t} amt={k > 0.02 ? Math.max(0, Math.min(1, 1.4 - Math.abs(k - 0.4) * 1.6)) * 0.8 : 0} h={300 * s} w={50 * s} n={7} color="#6A6A70" speed={0.02} id={`${id}-sm`} />
</g>;

// ---------- props ----------
// fire lookout tower: four splayed wooden legs, cross braces, a zig-zag stair, a glass cab on top; burn 0..1 sets the cab ablaze
export const FireTower: React.FC<{ x: number; y: number; s: number; t: number; burn?: number; id: string }> = ({ x, y, s, t, burn = 0, id }) => {
  const H = 720, wb = 180, wt = 90, wood = "#8A6440";
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * wb} 0 L ${sd * wt} ${-H}`} stroke={wood} strokeWidth={18} />)}
    {[-0.5, 0.5].map((sd) => <path key={sd} d={`M${sd * wb} 0 L ${sd * wt} ${-H}`} stroke={mixC(wood, "#000000", 0.3)} strokeWidth={12} />)}
    {[0, 1, 2, 3].map((i) => { const ya = -i * (H / 4), yb = -(i + 1) * (H / 4), wa = lerp(wb, wt, i / 4), wbb = lerp(wb, wt, (i + 1) / 4);
      return <g key={i} stroke={wood} strokeWidth={8}><path d={`M${-wa} ${ya} L ${wbb} ${yb} M${wa} ${ya} L ${-wbb} ${yb}`} /><path d={`M${-wbb} ${yb} H ${wbb}`} strokeWidth={12} /></g>; })}
    {Array.from({ length: 8 }).map((_, i) => { const y0 = -i * (H / 8), w = lerp(wb, wt, i / 8) * 0.6; return <path key={i} d={`M${i % 2 ? w : -w} ${y0} L ${i % 2 ? -w : w} ${y0 - H / 8}`} stroke="#B08A5E" strokeWidth={7} />; })}
    <rect x={-120} y={-H - 170} width={240} height={170} fill="#6A4A30" stroke={INK} strokeWidth={6} />
    <rect x={-104} y={-H - 156} width={208} height={90} fill={burn > 0.2 ? "#FFB347" : "#BFD8E6"} stroke={INK} strokeWidth={4} />
    {[-52, 0, 52].map((wx) => <path key={wx} d={`M${wx} ${-H - 156} V ${-H - 66}`} stroke={INK} strokeWidth={4} />)}
    <path d={`M-150 ${-H - 168} L 0 ${-H - 250} L 150 ${-H - 168} Z`} fill="#4A3A2E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M-130 ${-H} H 130`} stroke={INK} strokeWidth={10} />
    {burn > 0 && <Fire x={0} y={-H - 60} s={0.9 * burn} t={t} id={`${id}-f`} w={1.1} />}
    {burn > 0 && <SteamRise x={0} y={-H - 220} t={t} amt={burn} h={700} w={180} n={9} color="#3E3A3A" speed={0.014} id={`${id}-s`} />}
  </g>;
};
// a metal water can with a handle (labelled); pour 0..1 tips it and lets water run out of the spout
export const WaterCan: React.FC<{ s?: number; pour?: number; t?: number }> = ({ s = 1, pour = 0, t = 0 }) => (
  <g transform={`scale(${s}) rotate(${-110 * pour})`}>
    <path d="M-34 -6 Q -40 -86 -30 -96 H 30 Q 40 -86 34 -6 Z" fill="#9AA6AE" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-22 -96 Q 0 -140 22 -96" fill="none" stroke={INK} strokeWidth={7} />
    <path d="M30 -84 L 58 -104 L 64 -96 L 34 -70" fill="#8A969E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-26} y={-66} width={52} height={26} rx={4} fill="#F2EFE6" stroke={INK} strokeWidth={3} />
    <text x={0} y={-47} fontSize={14} fontWeight={700} textAnchor="middle" fill="#2E5A8A" fontFamily="Arial">WATER</text>
    <path d="M-24 -88 Q -28 -40 -24 -14" stroke="#fff" strokeWidth={6} opacity={0.35} fill="none" strokeLinecap="round" />
    {pour > 0.4 && Array.from({ length: 9 }).map((_, i) => { const q = (t * 0.12 + i / 9) % 1; return <circle key={i} cx={64 + q * 30 + sn(i * 3) * 6} cy={-98 + q * q * 160} r={7 - q * 3} fill="#8EC8F0" stroke="#3E7AAA" strokeWidth={2} opacity={(pour - 0.4) * 1.6} />; })}
  </g>
);
// fishing rod held in the hand: butt at the hand, rod up and forward, the line drops to (lx, ly) in the hand's frame; bend 0..1
export const Rod: React.FC<{ len?: number; ang?: number; bend?: number; lx: number; ly: number; t: number }> = ({ len = 300, ang = 50, bend = 0, lx, ly, t }) => {
  const a = (ang * Math.PI) / 180, tx = len * sn(a) + bend * 40, ty = -len * cs(a) + bend * 80, mx = tx * 0.5, my = ty * 0.5 - 10 + bend * 30;
  return <g>
    <path d={`M0 0 Q ${mx} ${my} ${tx} ${ty}`} stroke="#4A3626" strokeWidth={7} fill="none" strokeLinecap="round" />
    <rect x={-6} y={-30} width={12} height={36} rx={4} fill="#2A2A2A" transform={`rotate(${ang})`} />
    <path d={`M${tx} ${ty} Q ${(tx + lx) / 2 + 10 * sn(t * 0.1)} ${(ty + ly) / 2 + (1 - bend) * 40} ${lx} ${ly}`} stroke="#EDEDED" strokeWidth={2.5} fill="none" opacity={0.9} />
  </g>;
};
// a brook trout (side view, facing +x), wiggling
export const Trout: React.FC<{ x: number; y: number; s: number; t: number; rot?: number }> = ({ x, y, s, t, rot = 0 }) => {
  const w = 10 * sn(t * 0.9);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M-70 0 Q -40 -30 20 -24 Q 60 -18 72 0 Q 60 18 20 22 Q -40 28 -70 0 Z`} fill="#7A8A5A" stroke={INK} strokeWidth={4} />
    <path d={`M-30 6 Q 20 18 66 4`} fill="none" stroke="#E87A5A" strokeWidth={6} opacity={0.8} />
    <path d={`M-68 0 L -104 ${-24 + w} L -98 0 L -104 ${24 + w} Z`} fill="#6A7A4A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[[-30, -8], [-10, -12], [10, -6], [-18, 2], [30, -10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.5} fill="#F2D27A" />)}
    <circle cx={50} cy={-6} r={5} fill="#fff" stroke={INK} strokeWidth={2} /><circle cx={51} cy={-6} r={2.2} fill={INK} />
  </g>;
};
// a broken-off branch with a few leaves (held like a bat)
export const Branch: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    <path d="M0 10 L 0 -230" stroke="#6A4A2E" strokeWidth={14} strokeLinecap="round" />
    <path d="M0 -120 L 40 -170 M0 -180 L -34 -220" stroke="#6A4A2E" strokeWidth={8} strokeLinecap="round" />
    {[[40, -176], [-36, -226], [6, -238], [50, -160]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={18} ry={10} fill="#5E8A3E" stroke={INK} strokeWidth={3} transform={`rotate(${i * 40 - 30} ${x} ${y})`} />)}
  </g>
);
// log cabin ranger station / house (front view), with a porch light window
export const Cabin: React.FC<{ x: number; y: number; s: number; sign?: string; lit?: number }> = ({ x, y, s, sign, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-300} width={520} height={300} fill="#8A5E3A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-260 ${-20 - i * 42} H 260`} stroke="#6A4428" strokeWidth={6} />)}
    <path d="M-310 -290 L 0 -470 L 310 -290 Z" fill="#4A3A34" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-60} y={-190} width={120} height={190} fill="#5A3A22" stroke={INK} strokeWidth={5} />
    <circle cx={40} cy={-90} r={7} fill="#D9B44A" />
    {[-180, 180].map((wx) => <g key={wx}><rect x={wx - 50} y={-230} width={100} height={90} fill={mixC("#BFD8E6", "#FFC870", lit)} stroke={INK} strokeWidth={5} /><path d={`M${wx} -230 V -140 M${wx - 50} -185 H ${wx + 50}`} stroke={INK} strokeWidth={4} /></g>)}
    {sign && <g><rect x={-170} y={-290} width={340} height={56} rx={6} fill="#6A4A2E" stroke={INK} strokeWidth={4} />
      <text x={0} y={-251} fontSize={30} fontWeight={700} textAnchor="middle" fill="#F2E2B8" fontFamily="Arial">{sign}</text></g>}
  </g>
);
// a rolling gravel road band (side view) whose dashes move with the camera speed v (px per unit)
export const Road: React.FC<{ y: number; t: number; v?: number }> = ({ y, t, v = 0 }) => (
  <g>
    <rect x={-700} y={y} width={2600} height={120} fill="#6E6A62" stroke={INK} strokeWidth={5} />
    <rect x={-700} y={y} width={2600} height={16} fill="#8A867C" />
    {Array.from({ length: 30 }).map((_, i) => { const x = ((i * 110 - t * v) % 3300 + 3300) % 3300 - 700; return <rect key={i} x={x} y={y + 54} width={60} height={10} fill="#E9D27A" opacity={0.8} />; })}
  </g>
);

// ---------- the bear (side view, facing +x; ground at y) ----------
// walk = stride amount, rear 0..1 = stands up on the hind legs, reach 0..1 = front paw forward, daze = hit (stars, squint)
export const Bear: React.FC<{ x: number; y: number; s: number; t: number; walk?: number; rear?: number; reach?: number; daze?: number; flip?: boolean; id: string }> =
  ({ x, y, s, t, walk = 0, rear = 0, reach = 0, daze = 0, flip, id }) => {
  const fur = "#5A3A24", furD = "#3E2818", furL = "#7A5234", p = t * 0.22, sw = walk * 22, bob = walk * 4 * Math.abs(sn(p));
  const leg = (hx: number, hy: number, a: number, k: number, front?: boolean) => (
    <g transform={`translate(${hx} ${hy}) rotate(${a})`}><rect x={-22} y={-10} width={44} height={96} rx={20} fill={k ? fur : furD} stroke={INK} strokeWidth={5} />
      <ellipse cx={front ? 8 : 4} cy={84} rx={28} ry={14} fill={furD} stroke={INK} strokeWidth={4} /></g>);
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={20} cy={4} rx={190} ry={18} fill="#000" opacity={0.2} />
    <g transform={`translate(0 ${-bob}) rotate(${-58 * rear} -110 -10)`}>
      {leg(-100, -96, -sw * sn(p + 1.2), 0)}{leg(90, -100, sw * sn(p + 0.2) - 80 * reach, 0, true)}
      <defs><radialGradient id={`${id}-b`} cx="0.45" cy="0.3" r="0.8"><stop offset="0" stopColor={furL} /><stop offset="0.6" stopColor={fur} /><stop offset="1" stopColor={furD} /></radialGradient></defs>
      <path d="M-170 -110 Q -176 -200 -80 -206 Q 20 -236 96 -206 Q 150 -186 150 -120 Q 140 -64 60 -70 L -120 -66 Q -172 -70 -170 -110 Z" fill={`url(#${id}-b)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-120 -190 Q -40 -214 40 -206" fill="none" stroke={furL} strokeWidth={8} opacity={0.6} strokeLinecap="round" />
      {leg(-120, -90, sw * sn(p), 1)}{leg(70, -96, -sw * sn(p + 1.6) - 95 * reach, 1, true)}
      <g transform={`translate(160 ${-170 + 4 * sn(t * 0.1)}) rotate(${12 * rear + daze * 10 * sn(t * 0.5)})`}>
        {[[-22, -48], [22, -50]].map(([ex, ey], i) => <g key={i}><circle cx={ex} cy={ey} r={20} fill={fur} stroke={INK} strokeWidth={5} /><circle cx={ex} cy={ey} r={9} fill={furD} /></g>)}
        <circle cx={0} cy={0} r={58} fill={fur} stroke={INK} strokeWidth={6} />
        <ellipse cx={52} cy={14} rx={40} ry={26} fill="#C49A6A" stroke={INK} strokeWidth={5} />
        <ellipse cx={86} cy={6} rx={13} ry={10} fill="#1E1410" />
        <path d="M60 32 Q 74 40 86 30" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        {daze > 0.3 ? <path d="M14 -16 l 14 10 M28 -16 l -14 10" stroke={INK} strokeWidth={5} strokeLinecap="round" /> : <g><circle cx={22} cy={-12} r={9} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={25} cy={-12} r={4.5} fill={INK} /></g>}
        {daze > 0.05 && [0, 1, 2].map((i) => { const a = t * 0.15 + (i * 2 * Math.PI) / 3; return <path key={i} transform={`translate(${cs(a) * 70} ${-80 + sn(a) * 14})`} d="M0 -14 L 4 -4 L 14 -4 L 6 3 L 9 14 L 0 7 L -9 14 L -6 3 L -14 -4 L -4 -4 Z" fill="#F2B705" stroke={INK} strokeWidth={2.5} opacity={daze} />; })}
      </g>
    </g>
  </g>;
};
// mountain pool: flat water band with ripples, reeds and rocks on the bank
export const Pool: React.FC<{ id: string; t: number; y: number; storm?: number }> = ({ id, t, y, storm = 1 }) => (
  <g>
    <Water id={`${id}-w`} t={t} y={y} h={900} x0={-700} x1={1800} c={[mixC("#6E9CB8", "#4E6676", storm), mixC("#1E4A64", "#16263A", storm)]} speed={1.2} rough={0.7 + storm * 0.6} sky={mixC("#DCEBF2", "#6E7888", storm)} />
    {[[-80, y + 10, 70], [960, y + 20, 90]].map(([x, yy, r], i) => <ellipse key={i} cx={x} cy={yy} rx={r} ry={r * 0.5} fill="#6E6E6A" stroke={INK} strokeWidth={4} />)}
  </g>
);
// the strike tally: 7 bolt slots, n lit (pops on with a spring), always in the same screen spot
export const Tally: React.FC<{ n: number; pop?: number; op?: number }> = ({ n, pop = 1, op = 1 }) => (
  <g transform="translate(600 1760)" opacity={op}>
    <rect x={-20} y={-62} width={440} height={92} rx={18} fill={INK} opacity={0.78} />
    {Array.from({ length: 7 }).map((_, i) => { const on = i < n, last = i === n - 1, sc = on ? (last ? pop : 1) : 0.8;
      return <g key={i} transform={`translate(${30 + i * 58} -16) scale(${sc})`}><path d="M6 -34 L -14 4 L 0 4 L -8 34 L 16 -6 L 2 -6 L 12 -34 Z" fill={on ? "#FFD23F" : "#5A5A60"} stroke={on ? "#FFFFFF" : "none"} strokeWidth={2} /></g>; })}
  </g>
);
