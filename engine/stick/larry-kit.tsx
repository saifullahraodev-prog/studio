// Stickbelievable Short #18 kit: Larry Walters' 1982 lawn-chair flight. Aluminium lawn chair with webbing, 42 pale weather
// balloons on strings (bob in the wind, pop into flying shreds), water-jug ballast, airliner, Jeep, power poles + wires,
// LA ranch houses, palms, high-altitude sky, altitude readout, eye chart, plan board, pellet gun, museum case.
// Everything moves on its own (bobbing, swaying, drifting); knocked-loose things use fly() from motion.tsx.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { fly, spr } from "./motion";
import { mixC, Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos, D = Math.PI / 180;
export const ALU = "#C9CED3", ALU_D = "#8E959C", WEB_A = "#3E8A5A", WEB_B = "#F1ECDD";

// ---------- lawn chair (side view, facing +x). Origin = middle of the seat where the sitter's hip rests. ----------
// part "back" = backrest + far legs (drawn behind the sitter), "front" = armrests + near legs (in front), "all" = both
export const Chair: React.FC<{ x: number; y: number; s: number; part?: "back" | "front" | "all"; rot?: number; fold?: number }> = ({ x, y, s, part = "all", rot = 0 }) => {
  const tube = (d: string, w = 9, c = ALU) => <g><path d={d} fill="none" stroke={INK} strokeWidth={w + 7} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>;
  const webs = (x0: number, y0: number, x1: number, y1: number, n: number, w: number) => Array.from({ length: n }).map((_, i) => {
    const k = (i + 0.5) / n, px = x0 + (x1 - x0) * k, py = y0 + (y1 - y0) * k, a = Math.atan2(y1 - y0, x1 - x0) / D;
    return <rect key={i} x={px - w / 2} y={py - 9} width={w} height={18} rx={3} fill={i % 2 ? WEB_B : WEB_A} stroke={INK} strokeWidth={3} transform={`rotate(${a + 90} ${px} ${py})`} />; });
  const back = <g>
    {tube("M-46 4 L -66 104", 8, ALU_D)}{tube("M40 4 L 58 104", 8, ALU_D)}
    {tube("M-54 6 L -86 -150", 10)}
    {webs(-58, -14, -84, -140, 6, 30)}
    {webs(-50, 4, 52, 4, 5, 20)}
    {tube("M-56 6 L 52 6", 10)}
  </g>;
  const front = <g>
    {tube("M-60 -62 L 50 -62 Q 60 -62 56 -48 L 46 4", 10)}
    {tube("M-44 6 L -62 106 M 46 6 L 64 106", 10)}
    {tube("M-60 104 L -40 104 M 50 104 L 72 104", 8, ALU_D)}
    <path d="M-50 -66 L 40 -66" stroke="#fff" strokeWidth={3} opacity={0.6} strokeLinecap="round" />
  </g>;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{part !== "front" && back}{part !== "back" && front}</g>;
};

// ---------- 8-ft weather balloons, a cluster tied to the chair ----------
// balloon centres: a loose dome above the gather point, deterministic per index
export const balloonAt = (i: number, n = 42): [number, number, number] => {
  const ring = i < 14 ? 0 : i < 28 ? 1 : 2, k = i % 14, a = ((k + ring * 0.5) / 14) * 2 * Math.PI;
  const rx = [300, 220, 120][ring], ry = [90, 70, 40][ring];
  return [cs(a) * rx + (rnd(i * 3.1) - 0.5) * 50, -560 - ring * 150 - sn(a) * ry + (rnd(i * 1.7) - 0.5) * 60, 66 + rnd(i * 2.3) * 16];
};
const BAL = ["#F4EFE2", "#EDE4D0", "#F7F3EA", "#E6DCC6"];
// n = balloons tied so far (0..42); grow = per-balloon spring-in time (t units) when tying; pops = [index, time];
// wind = how hard they lean; gather = where all strings meet above the chair
export const Balloons: React.FC<{ t: number; s?: number; n?: number; born?: (i: number) => number; pops?: [number, number][]; wind?: number; id: string; front?: boolean }> =
  ({ t, s = 1, n = 42, born, pops = [], wind = 0, id, front }) => {
  const G: [number, number] = [0, -300];
  const list = Array.from({ length: n }).map((_, i) => i).filter((i) => (front ? i % 3 === 0 : i % 3 !== 0));
  return <g transform={`scale(${s})`}>
    {list.map((i) => {
      const [bx0, by0, r] = balloonAt(i), b0 = born ? born(i) : -1e9, g = born ? Math.min(1.05, spr(t, b0)) : 1;
      if (g <= 0.01) return null;
      const pop = pops.find((p) => p[0] === i);
      const bob = sn(t * 0.05 + i * 1.3) * 10 + wind * 40, bx = (bx0 + bob) * g, by = G[1] + (by0 - G[1] + sn(t * 0.043 + i) * 8) * g;
      if (pop && t >= pop[1]) { // burst: a few rubber shreds thrown out, falling, plus a short star
        const q = t - pop[1];
        return <g key={i}>{q < 3 && <path d={Array.from({ length: 12 }).map((_, k) => { const a = k * 30 * D, rr = k % 2 ? r * 0.5 : r * (1.1 + q * 0.25); return `${k ? "L" : "M"}${bx + cs(a) * rr} ${by + sn(a) * rr}`; }).join(" ") + "Z"} fill="#FFF6D0" stroke={INK} strokeWidth={4} opacity={1 - q / 3} />}
          {[0, 1, 2, 3, 4].map((k) => { const [x, y, ro] = fly(t, pop[1], [bx, by], [cs(k * 72 * D + i) * 7, sn(k * 72 * D + i) * 6 - 3], { g: 0.6, spin: 20 + k * 9, drag: 0.95 });
            return q < 40 ? <path key={k} d="M-10 -5 Q 0 -12 10 -4 Q 4 4 -8 6 Z" transform={`translate(${x} ${y}) rotate(${ro})`} fill={BAL[i % 4]} stroke={INK} strokeWidth={3} opacity={1 - q / 40} /> : null; })}
          {q < 60 && <path d={`M${G[0]} ${G[1]} Q ${(G[0] + bx) / 2 + 20} ${(G[1] + by) / 2 + 60 + q * 2} ${bx * 0.6} ${by * 0.4 + q * 3}`} fill="none" stroke="#EDEDED" strokeWidth={2.5} opacity={0.8 - q / 80} />}</g>;
      }
      const c = BAL[i % 4], sh = shadeOf(c, 0.82);
      return <g key={i}>
        <path d={`M${G[0]} ${G[1]} Q ${(G[0] + bx) / 2 + 10 * sn(t * 0.07 + i)} ${(G[1] + by) / 2} ${bx} ${by + r * 0.98}`} fill="none" stroke="#F4F4F0" strokeWidth={2.4} opacity={0.85} />
        <g transform={`translate(${bx} ${by}) scale(${g})`}>
          <ellipse cx={0} cy={0} rx={r} ry={r * 1.06} fill={c} stroke={INK} strokeWidth={4.5} />
          <ellipse cx={r * 0.25} cy={r * 0.3} rx={r * 0.72} ry={r * 0.7} fill={sh} opacity={0.45} />
          <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.28} ry={r * 0.18} fill="#fff" opacity={0.75} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.4})`} />
          <path d={`M-6 ${r * 1.02} L 0 ${r * 1.12} L 6 ${r * 1.02} Z`} fill={sh} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g></g>;
    })}
  </g>;
};
// the four tether lines from the chair corners up to the gather point
export const Lines: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke="#EEEEE8" strokeWidth={2.6} fill="none" opacity={0.95}>
  <path d="M-86 -150 L 0 -300 M 54 -62 L 0 -300 M -60 -62 L 0 -300" /></g>;
// water-jug ballast hanging under the seat, swinging a little behind the chair's motion
export const Jugs: React.FC<{ t: number; s?: number; n?: number; sw?: number }> = ({ t, s = 1, n = 4, sw = 0 }) => <g transform={`scale(${s})`}>
  {Array.from({ length: n }).map((_, i) => { const x = -54 + i * 34, a = sn(t * 0.09 + i * 0.8) * 5 + sw;
    return <g key={i} transform={`translate(${x} 8) rotate(${a})`}><path d="M0 0 V 40" stroke="#DDD" strokeWidth={2.5} />
      <path d="M-13 44 Q -14 40 -6 38 H 6 Q 14 40 13 44 V 74 Q 13 80 6 80 H -6 Q -13 80 -13 74 Z" fill="#E4EEF2" stroke={INK} strokeWidth={3.5} />
      <rect x={-5} y={33} width={10} height={6} fill="#C8402E" stroke={INK} strokeWidth={2} /><rect x={-10} y={56} width={20} height={20} rx={3} fill="#9CC7E0" opacity={0.6} /></g>; })}
</g>;

// ---------- sky + world ----------
// high-altitude sky: deep blue top, pale horizon, sun glare; alt 0..1 makes it bluer and the horizon lower
export const HighSky: React.FC<{ id: string; alt?: number; t: number }> = ({ id, alt = 1, t }) => <g>
  <defs><linearGradient id={`${id}-g`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mixC("#7FB0DA", "#2C5C9A", alt)} /><stop offset="0.6" stopColor={mixC("#BFD9EC", "#7FA9D2", alt)} /><stop offset="1" stopColor={mixC("#E8F0F2", "#CFE0EC", alt)} /></linearGradient>
    <radialGradient id={`${id}-sun`}><stop offset="0" stopColor="#FFF8E2" stopOpacity={0.9} /><stop offset="1" stopColor="#FFF8E2" stopOpacity={0} /></radialGradient></defs>
  <rect x={-900} y={-900} width={2900} height={3800} fill={`url(#${id}-g)`} />
  <circle cx={880 + sn(t * 0.01) * 4} cy={260} r={260} fill={`url(#${id}-sun)`} />
</g>;
// a cloud deck seen from above (soft rolls drifting)
export const CloudDeck: React.FC<{ t: number; y: number; s?: number; op?: number; speed?: number; seed?: number }> = ({ t, y, s = 1, op = 0.95, speed = 0.5, seed = 2 }) => <g opacity={op}>
  {Array.from({ length: 14 }).map((_, i) => { const W = 2600, x = -800 + ((rnd(i * 2.1 + seed) * W + t * speed * (0.6 + rnd(i))) % W), yy = y + rnd(i * 3.3 + seed) * 140 * s, r = (90 + rnd(i * 5.1) * 90) * s;
    return <g key={i}><ellipse cx={x} cy={yy + r * 0.3} rx={r * 1.9} ry={r * 0.55} fill="#E4ECF2" /><circle cx={x - r * 0.6} cy={yy} r={r * 0.62} fill="#FBFDFF" /><circle cx={x + r * 0.3} cy={yy - r * 0.2} r={r * 0.78} fill="#FFFFFF" /><circle cx={x + r * 1.1} cy={yy + r * 0.05} r={r * 0.55} fill="#F6F9FC" /></g>; })}
  <rect x={-900} y={y + 150 * s} width={2900} height={2000} fill="#E8EFF4" />
</g>;
// LA from very high up: a hazy grid of streets far below (alt 0..1 shrinks it into haze)
export const CityFar: React.FC<{ y: number; k: number }> = ({ y, k }) => <g opacity={1 - k * 0.6}>
  <rect x={-900} y={y} width={2900} height={1600} fill={mixC("#B7B29A", "#C9D4DC", k)} />
  {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-900 + i * 100 * (1 - k * 0.6)} ${y} V ${y + 1600}`} stroke={mixC("#9A947C", "#BCC8D0", k)} strokeWidth={3} />)}
  {Array.from({ length: 16 }).map((_, i) => <path key={`h${i}`} d={`M-900 ${y + i * 90 * (1 - k * 0.6)} H 2000`} stroke={mixC("#9A947C", "#BCC8D0", k)} strokeWidth={3} />)}
</g>;
export const Palm: React.FC<{ x: number; y: number; s: number; t: number; ph?: number }> = ({ x, y, s, t, ph = 0 }) => {
  const sw = 4 * sn(t * 0.05 + ph) + 1.5 * sn(t * 0.13 + ph);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 0 Q ${-20 + sw} -260 ${10 + sw * 2} -520`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M0 0 Q ${-20 + sw} -260 ${10 + sw * 2} -520`} fill="none" stroke="#8A6A4A" strokeWidth={22} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${-20 + 4 * k} ${-60 - k * 75} q 14 6 26 0`} fill="none" stroke="#6A4E34" strokeWidth={4} />)}
    <g transform={`translate(${10 + sw * 2} -520)`}>{[-150, -110, -60, -20, 20, 60, 110, 160].map((a, k) => { const r = a + sw * 1.5 + 4 * sn(t * 0.09 + k + ph);
      return <path key={k} d={`M0 0 Q ${cs((r - 90) * D) * 90} ${sn((r - 90) * D) * 90 - 40} ${cs((r - 90) * D) * 190} ${sn((r - 90) * D) * 190 + 30}`} fill="none" stroke="#2F6A3E" strokeWidth={22} strokeLinecap="round" />; })}</g>
  </g>;
};
// 1980s LA ranch house (front view). lit 0..1 = window lamps on
export const House: React.FC<{ x: number; y: number; s: number; c?: string; lit?: number; tv?: number; t?: number }> = ({ x, y, s, c = "#E8D7B8", lit = 0, tv = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-240} y={-190} width={480} height={190} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M-280 -186 L 0 -300 L 280 -186 Z" fill="#8A4A3A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-150, 150].map((wx, i) => <g key={wx}><rect x={wx - 56} y={-150} width={112} height={80} fill={mixC("#6E7E8E", "#FFD27A", i === 0 ? lit : Math.max(lit, tv * (0.6 + 0.4 * sn(t * 1.3))))} stroke={INK} strokeWidth={5} />
      <path d={`M${wx} -150 V -70`} stroke={INK} strokeWidth={4} />{(i === 0 ? lit : Math.max(lit, tv)) > 0.05 && <rect x={wx - 80} y={-170} width={160} height={120} fill="#FFD27A" opacity={0.18 * (i === 0 ? lit : Math.max(lit, tv))} />}</g>)}
    <rect x={-36} y={-130} width={72} height={130} fill="#6A4A34" stroke={INK} strokeWidth={5} /><circle cx={22} cy={-62} r={6} fill="#D9B44A" />
    <path d="M-240 -12 H 240" stroke={shadeOf(c, 0.8)} strokeWidth={8} />
  </g>
);
export const Fence: React.FC<{ y: number; x0?: number; x1?: number; c?: string }> = ({ y, x0 = -300, x1 = 1400, c = "#C9A97A" }) => <g>
  <rect x={x0} y={y - 150} width={x1 - x0} height={18} fill={shadeOf(c, 0.85)} stroke={INK} strokeWidth={4} />
  {Array.from({ length: Math.ceil((x1 - x0) / 46) }).map((_, i) => <path key={i} d={`M${x0 + i * 46} ${y} V ${y - 176} l 18 -14 l 18 14 V ${y} Z`} fill={i % 2 ? c : shadeOf(c, 0.94)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}
</g>;
// open-top 4x4 (generic, side view, facing +x). Origin = ground under the middle.
export const Jeep: React.FC<{ x: number; y: number; s: number; c?: string; t?: number }> = ({ x, y, s, c = "#B39A62", t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-230 -70 L -230 -170 L 60 -170 L 120 -130 L 230 -126 L 236 -70 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-150 -170 V -260 H 20 V -170" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d="M60 -170 L 40 -240" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <rect x={-262} y={-170} width={34} height={86} rx={14} fill="#2A2A2A" stroke={INK} strokeWidth={4} />
    <path d="M-220 -120 H 220" stroke={shadeOf(c, 0.75)} strokeWidth={6} /><rect x={196} y={-122} width={34} height={20} rx={4} fill="#FFF3C4" stroke={INK} strokeWidth={3} />
    {[-140, 150].map((wx) => <g key={wx} transform={`translate(${wx} -48)`}><circle r={48} fill="#262422" stroke={INK} strokeWidth={5} /><circle r={22} fill="#9A9A92" stroke={INK} strokeWidth={4} />
      <path d={`M${cs(t * 0.0) * 18} 0 L ${-18} 0`} stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
// a wooden power pole with a crossarm (origin = ground). The wire heights are at y - 520 (+-110 across the arm)
export const Pole: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-14 0 L -10 -600 H 10 L 14 0 Z" fill="#6A4A2E" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <rect x={-130} y={-540} width={260} height={22} fill="#5A3E26" stroke={INK} strokeWidth={4} />
  {[-110, 0, 110].map((ix) => <rect key={ix} x={ix - 8} y={-560} width={16} height={22} rx={4} fill="#5E8A7A" stroke={INK} strokeWidth={3} />)}
  <rect x={26} y={-470} width={46} height={64} rx={8} fill="#9A9EA2" stroke={INK} strokeWidth={4} />
</g>;
// sagging wire between two points; bounce = extra sag (a spring after something lands on it)
export const Wire: React.FC<{ a: [number, number]; b: [number, number]; sag?: number; w?: number; hit?: number; hitX?: number }> = ({ a, b, sag = 40, w = 4, hit = 0, hitX = 0.5 }) => {
  const mx = a[0] + (b[0] - a[0]) * hitX, my = a[1] + (b[1] - a[1]) * hitX + sag + hit;
  return <path d={`M${a[0]} ${a[1]} Q ${mx} ${my + sag * 0.6} ${b[0]} ${b[1]}`} fill="none" stroke="#2A2622" strokeWidth={w} strokeLinecap="round" />;
};

// ---------- airliner (generic, no real livery), side view facing +x; origin = fuselage centre ----------
export const Airliner: React.FC<{ x: number; y: number; s: number; t: number; hole?: boolean; flip?: boolean }> = ({ x, y, s, t, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M-560 -10 L -660 -200 L -590 -200 L -470 -60 Z" fill="#E9EEF2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-640 -180 L -600 -180 L -520 -86" fill="none" stroke="#2E5A8A" strokeWidth={16} />
    <path d="M-600 -60 Q -620 0 -600 50 L 420 60 Q 560 56 600 20 Q 620 0 600 -24 Q 560 -60 440 -66 Z" fill="#F4F6F8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-590 6 L 590 12" stroke="#2E5A8A" strokeWidth={14} /><path d="M-590 24 L 560 28" stroke="#C8402E" strokeWidth={6} />
    {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={-480 + i * 40} y={-30} width={16} height={20} rx={7} fill="#3A4A5A" />)}
    <path d="M500 -46 Q 540 -48 566 -30 L 520 -22 Z" fill="#3A4A5A" stroke={INK} strokeWidth={4} />
    <path d="M-120 20 L -330 150 L -250 150 L 40 24 Z" fill="#DCE2E8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-210} y={60} width={150} height={56} rx={26} fill="#C8CED4" stroke={INK} strokeWidth={6} /><ellipse cx={-62} cy={88} rx={10} ry={26} fill="#3A3A3A" />
    <path d="M-600 -40 Q -540 -50 -480 -54" stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
    {(t * 0.6) % 2 < 0.25 && <circle cx={-640} cy={-196} r={12} fill="#FF4040" />}
  </g>
);
// big altitude readout (screen space)
export const AltTag: React.FC<{ x: number; y: number; ft: number; k: number; cold?: number }> = ({ x, y, ft, k, cold = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-250} y={-70} width={500} height={130} rx={24} fill={INK} opacity={0.82} />
    <Tx x={0} y={-24} size={30} w={460} c={mixC("#9FD1F0", "#DDF3FF", cold)}>ALTITUDE</Tx>
    <Tx x={0} y={42} size={66} w={460} c="#FFFFFF">{`${Math.round(ft / 100) * 100 >= 1000 ? Math.floor(ft / 1000) + "," + String(Math.round(ft % 1000 / 100) * 100).padStart(3, "0") : Math.round(ft)} FT`}</Tx>
  </g>
);
// pellet gun (air rifle): grip at the origin, barrel along +x, stock back along -x
export const PelletGun: React.FC<{ s?: number; flash?: number }> = ({ s = 1, flash = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-80 -2 L -10 -8 L -4 8 L -70 22 Q -86 22 -88 10 Z" fill="#7A4E2E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <rect x={-12} y={-12} width={170} height={13} rx={4} fill="#3A3A3E" stroke={INK} strokeWidth={4} /><rect x={30} y={1} width={80} height={9} rx={3} fill="#2A2A2E" stroke={INK} strokeWidth={3} />
  <path d="M-6 4 Q 0 18 8 8" fill="none" stroke={INK} strokeWidth={3} />
  {flash > 0 && <path d={`M160 -6 l ${30 * flash} -12 l -6 12 l ${34 * flash} 4 l -32 6 l 8 12 Z`} fill="#FFE27A" stroke="#E09A2A" strokeWidth={3} />}
</g>;
export const Sandwich: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-40 4 L 40 4 L 0 -40 Z" fill="#E8C98A" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-34 -2 L 34 -2" stroke="#6AA04A" strokeWidth={6} /><path d="M-30 -8 L 30 -8" stroke="#C85A4A" strokeWidth={5} /></g>;
export const ChutePack: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <rect x={-38} y={-46} width={76} height={92} rx={14} fill="#6A7A4A" stroke={INK} strokeWidth={5} /><path d="M-38 -10 H 38 M0 -46 V 46" stroke={INK} strokeWidth={3} opacity={0.5} />
  <rect x={-12} y={-6} width={24} height={14} rx={3} fill="#C9CED3" stroke={INK} strokeWidth={3} /></g>;
export const Radio: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <g transform={`scale(${s})`}>
  <path d={`M18 -30 L ${30 + sn(t * 0.2) * 3} -110`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
  <rect x={-34} y={-30} width={68} height={56} rx={8} fill="#2E2E34" stroke={INK} strokeWidth={4} /><rect x={-24} y={-20} width={30} height={14} rx={3} fill="#9FE09A" />
  <circle cx={20} cy={8} r={8} fill="#9A9A92" stroke={INK} strokeWidth={3} /></g>;
// eye chart; blur 0..1 (how badly he sees it)
export const EyeChart: React.FC<{ x: number; y: number; s: number; blur: number; id: string }> = ({ x, y, s, blur, id }) => {
  const rows = [["E"], ["F", "P"], ["T", "O", "Z"], ["L", "P", "E", "D"], ["P", "E", "C", "F", "D"], ["E", "D", "F", "C", "Z", "P"]];
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><filter id={`${id}-b`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={blur * 6} /></filter></defs>
    <rect x={-170} y={-260} width={340} height={520} rx={10} fill="#FBF8EE" stroke={INK} strokeWidth={6} />
    <g filter={blur > 0.02 ? `url(#${id}-b)` : undefined}>{rows.map((r, i) => { const sz = [110, 74, 56, 42, 32, 24][i], yy = -170 + [0, 120, 205, 270, 322, 362][i];
      return r.map((ch, j) => <text key={`${i}${j}`} x={(j - (r.length - 1) / 2) * sz * 1.05} y={yy + sz * 0.35} fontSize={sz} fontWeight={800} textAnchor="middle" fill={INK} fontFamily="Arial">{ch}</text>); })}</g>
    <path d="M-150 -230 H 150" stroke="#C8402E" strokeWidth={4} opacity={0.5} />
  </g>;
};
// museum glass case on a plinth, with a label card; children = what's inside (origin = floor of the case)
export const Case: React.FC<{ x: number; y: number; s: number; label: string[]; children?: React.ReactNode; t: number }> = ({ x, y, s, label, children, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={0} width={600} height={260} fill="#E9E2D2" stroke={INK} strokeWidth={6} /><rect x={-300} y={0} width={600} height={30} fill="#D8CFBE" stroke={INK} strokeWidth={5} />
    {children}
    <rect x={-290} y={-560} width={580} height={560} fill="#DDEEF6" opacity={0.18} stroke={INK} strokeWidth={5} />
    <path d={`M${-250 + ((t * 2) % 200)} -540 l 80 0 l -200 520 l -80 0 Z`} fill="#fff" opacity={0.22} />
    <path d="M200 -540 l 30 0 l -120 520 l -30 0 Z" fill="#fff" opacity={0.18} />
    <g transform="translate(130 130) rotate(-3)"><rect x={-150} y={-50} width={300} height={100} rx={6} fill="#FBF8EE" stroke={INK} strokeWidth={4} />
      {label.map((l, i) => <Tx key={i} x={0} y={-18 + i * 30} size={i ? 17 : 24} w={280} c={i ? "#5A5A5A" : INK}>{l}</Tx>)}</g>
  </g>
);
