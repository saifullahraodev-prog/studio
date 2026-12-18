// Stickbelievable Short #19 kit: Violet Jessop, "Miss Unsinkable". Three Olympic-class sister liners (Olympic, Titanic, and the
// hospital ship Britannic in white with a green band and red crosses), the cruiser HMS Hawke with its ram bow, an iceberg, a wooden
// lifeboat (drawn in two parts so sitters sit INSIDE it), animated sea (back + front crest), night / dawn skies, underwater view,
// spinning propellers, a sea mine, a swaddled baby, a stewardess's tray, a toothbrush, the DISASTERS counter and a brass nameplate.
// Everything moves on its own (swell, smoke, twinkle, spin); knocked-loose things use fly() from motion.tsx.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { spr } from "./motion";
import { mixC, Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos;
export const BUFF = "#D49A45", HULL = "#23252B", WHITE = "#F3F0E6", RED_HULL = "#8E3328", GREY = "#7D868E";

// ---------- skies ----------
export const NightSky: React.FC<{ id: string; t: number; moon?: [number, number] }> = ({ id, t, moon = [820, 300] }) => <g>
  <defs><linearGradient id={`${id}-g`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#070D22" /><stop offset="0.7" stopColor="#142650" /><stop offset="1" stopColor="#27406E" /></linearGradient>
    <radialGradient id={`${id}-m`}><stop offset="0" stopColor="#FFF6D8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF6D8" stopOpacity={0} /></radialGradient></defs>
  <rect x={-900} y={-900} width={2900} height={3800} fill={`url(#${id}-g)`} />
  {Array.from({ length: 70 }).map((_, i) => { const x = -300 + rnd(i * 1.7) * 1700, y = -400 + rnd(i * 2.9) * 1500, r = 1.5 + rnd(i * 4.1) * 3;
    return <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.45 + 0.5 * (0.5 + 0.5 * sn(t * (0.05 + rnd(i) * 0.08) + i))} />; })}
  <circle cx={moon[0]} cy={moon[1]} r={170} fill={`url(#${id}-m)`} />
  <circle cx={moon[0]} cy={moon[1]} r={46} fill="#F6EFD8" stroke={INK} strokeWidth={4} /><circle cx={moon[0] + 12} cy={moon[1] - 8} r={9} fill="#E2D9BE" /><circle cx={moon[0] - 14} cy={moon[1] + 12} r={6} fill="#E2D9BE" />
</g>;
export const DaySky: React.FC<{ id: string; dawn?: number; war?: number }> = ({ id, dawn = 0, war = 0 }) => <g>
  <defs><linearGradient id={`${id}-g`} x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stopColor={mixC(mixC("#79A9D4", "#6E7FA8", dawn), "#8C99A4", war)} /><stop offset="0.65" stopColor={mixC(mixC("#BCD7EA", "#F2B58E", dawn), "#C2C6C4", war)} /><stop offset="1" stopColor={mixC(mixC("#E6EEF0", "#FBD9A8", dawn), "#DAD8CE", war)} /></linearGradient></defs>
  <rect x={-900} y={-900} width={2900} height={3800} fill={`url(#${id}-g)`} />
</g>;
export const Clouds2: React.FC<{ t: number; y: number; n?: number; c?: string; op?: number; seed?: number; speed?: number }> = ({ t, y, n = 6, c = "#FFFFFF", op = 0.85, seed = 1, speed = 0.3 }) => <g opacity={op}>
  {Array.from({ length: n }).map((_, i) => { const W = 2400, x = -700 + ((rnd(i * 3.1 + seed) * W + t * speed * (0.5 + rnd(i * 1.3))) % W), yy = y + rnd(i * 2.2 + seed) * 300, r = 50 + rnd(i * 5.3) * 60;
    return <g key={i} fill={c}><ellipse cx={x} cy={yy} rx={r * 2.2} ry={r * 0.6} /><circle cx={x - r * 0.5} cy={yy - r * 0.3} r={r * 0.6} /><circle cx={x + r * 0.4} cy={yy - r * 0.45} r={r * 0.75} /></g>; })}
</g>;

// ---------- sea. Sea = the water body from the horizon down, with moving swell lines. SeaFront = a wavy crest strip drawn IN FRONT of
// a hull / lifeboat at its waterline (so boats sit in the water, not on it). ----------
const crest = (x0: number, x1: number, y: number, t: number, amp: number, ph = 0) => {
  let d = `M${x0} ${y}`; for (let x = x0; x <= x1; x += 40) d += ` L ${x} ${(y + amp * sn(x * 0.012 + t * 0.09 + ph) + amp * 0.5 * sn(x * 0.031 - t * 0.13 + ph * 2)).toFixed(1)}`; return d; };
export const Sea: React.FC<{ y: number; t: number; night?: number; id: string; dawn?: number }> = ({ y, t, night = 0, id, dawn = 0 }) => {
  const top = mixC(mixC("#6E9FC2", "#2A3E62", night), "#C79A86", dawn * 0.5), deep = mixC(mixC("#2E5F86", "#0E1A33", night), "#5A5470", dawn * 0.4);
  return <g>
    <defs><linearGradient id={`${id}-s`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={deep} /></linearGradient></defs>
    <rect x={-900} y={y} width={2900} height={2400} fill={`url(#${id}-s)`} />
    <path d={`M-900 ${y} H 2000`} stroke={mixC("#E8F1F6", "#5A6E92", night)} strokeWidth={4} opacity={0.6} />
    {Array.from({ length: 9 }).map((_, i) => { const yy = y + 40 + i * i * 22, a = 3 + i * 2;
      return <path key={i} d={crest(-900, 2000, yy, t * (0.6 + i * 0.1), a, i * 1.7)} fill="none" stroke={mixC("#D6E6F0", "#4E6690", night)} strokeWidth={2 + i * 0.7} opacity={0.35 + i * 0.04} />; })}
  </g>;
};
export const SeaFront: React.FC<{ y: number; t: number; night?: number; x0?: number; x1?: number; amp?: number; h?: number; ph?: number }> = ({ y, t, night = 0, x0 = -900, x1 = 2000, amp = 10, h = 900, ph = 0 }) => {
  const c = mixC("#4F85AE", "#1A2A4A", night), d = crest(x0, x1, y, t, amp, ph);
  return <g><path d={`${d} L ${x1} ${y + h} L ${x0} ${y + h} Z`} fill={c} opacity={0.96} />
    <path d={d} fill="none" stroke={mixC("#EAF4FA", "#7C93BC", night)} strokeWidth={5} strokeLinecap="round" opacity={0.85} /></g>;
};
export const Underwater: React.FC<{ id: string; t: number }> = ({ id, t }) => <g>
  <defs><linearGradient id={`${id}-u`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3E86A8" /><stop offset="1" stopColor="#0B2A44" /></linearGradient></defs>
  <rect x={-900} y={-900} width={2900} height={3800} fill={`url(#${id}-u)`} />
  {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${100 + i * 180 + 30 * sn(t * 0.02 + i)} -300 L ${40 + i * 200} 2200 L ${140 + i * 200} 2200 Z`} fill="#BFE8FF" opacity={0.05 + 0.03 * sn(t * 0.05 + i * 2)} />)}
</g>;
export const Bubbles: React.FC<{ x: number; y: number; t: number; n?: number; k?: number; h?: number; seed?: number }> = ({ x, y, t, n = 10, k = 1, h = 500, seed = 1 }) => k <= 0 ? null : <g opacity={k}>
  {Array.from({ length: n }).map((_, i) => { const q = (t * 0.02 + rnd(i * 1.9 + seed)) % 1, bx = x + (rnd(i * 3.7 + seed) - 0.5) * 120 + 12 * sn(t * 0.2 + i), r = 4 + rnd(i * 2.3) * 10;
    return <circle key={i} cx={bx} cy={y - q * h} r={r} fill="none" stroke="#E6F7FF" strokeWidth={3} opacity={1 - q} />; })}
</g>;
// splash crown: k 0..1 over its life
export const Splash: React.FC<{ x: number; y: number; k: number; s?: number; night?: number }> = ({ x, y, k, s = 1, night = 0 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({ length: 12 }).map((_, i) => { const a = (-160 + i * (140 / 11)) * Math.PI / 180, v = 260 + rnd(i * 3.3) * 160, px = cs(a) * v * k, py = sn(a) * v * k + 520 * k * k;
    return <circle key={i} cx={px} cy={py} r={(14 + rnd(i) * 10) * (1 - k * 0.6)} fill={mixC("#EAF6FF", "#9FB6D8", night)} stroke={INK} strokeWidth={3} />; })}
  <ellipse cx={0} cy={0} rx={60 + 160 * k} ry={14 + 26 * k} fill="none" stroke={mixC("#FFFFFF", "#A9BEDE", night)} strokeWidth={8 * (1 - k)} />
</g>;

// ---------- ships (side view, facing +x, origin = waterline centre). kind: olympic | titanic | britannic | carpathia ----------
export type ShipKind = "olympic" | "titanic" | "britannic" | "carpathia";
export const Liner: React.FC<{ x: number; y: number; s: number; t: number; kind: ShipKind; rot?: number; lit?: number; smoke?: number; flip?: boolean; id: string }> =
  ({ x, y, s, t, kind, rot = 0, lit = 0, smoke = 1, flip, id }) => {
  const brit = kind === "britannic", carp = kind === "carpathia", hull = brit ? "#F6F4EC" : HULL, nF = carp ? 1 : 4;
  const fx = carp ? [40] : [-330, -150, 30, 210], top = brit || carp ? "#1E1E1E" : "#1E1E1E";
  const win = lit > 0 ? mixC("#3A3A3A", "#FFE08A", lit) : "#3A4048";
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    {/* smoke drifting astern */}
    {smoke > 0 && fx.slice(0, carp ? 1 : 3).map((f, j) => Array.from({ length: 5 }).map((_, i) => { const q = ((t * 0.012 + i / 5 + j * 0.13) % 1);
      return <circle key={`${j}${i}`} cx={f - 40 - q * 420} cy={-420 - q * 140 + 10 * sn(t * 0.05 + i)} r={30 + q * 70} fill={lit > 0 ? "#4A4E5A" : "#5A5A5E"} opacity={smoke * (1 - q) * 0.55} />; }))}
    {/* masts + rigging */}
    {/* (owner fix 2026-12-18: the old straight top wire joined the two masts into a box outline; now thin tapered masts, faint stays, no top wire) */}
    <path d="M-620 -168 L -572 -505 M-572 -505 L -520 -262 M 735 -168 L 566 -515 M 566 -515 L 470 -300" stroke="#8C8A84" strokeWidth={2.5} opacity={0.6} fill="none" />
    <path d="M-582 -150 L -575 -505 L -569 -505 L -560 -150 Z" fill="#B49C72" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M554 -150 L 562 -515 L 570 -515 L 580 -150 Z" fill="#B49C72" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M550 -420 H 582 L 578 -400 H 554 Z" fill="#B49C72" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    {/* hull: below waterline red */}
    <path d="M-700 0 L -690 60 Q -690 80 -660 80 H 640 Q 690 70 700 0 Z" fill={RED_HULL} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-705 -150 L -700 0 H 700 L 735 -168 Q 720 -160 600 -156 Z" fill={hull} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-702 -136 H 600 L 728 -150" stroke={brit ? "#E6E0CE" : "#E8E3D6"} strokeWidth={5} fill="none" />
    {brit && <><path d="M-700 -66 H 712" stroke="#3B8A55" strokeWidth={16} /><g>{[-450, -40, 380].map((cx) => <g key={cx} transform={`translate(${cx} -96)`}><rect x={-34} y={-11} width={68} height={22} fill="#C8302A" /><rect x={-11} y={-34} width={22} height={68} fill="#C8302A" /></g>)}</g></>}
    {/* portholes */}
    {[-104, -46].map((py, r) => Array.from({ length: 26 }).map((_, i) => { const px = -640 + i * 50; if (brit && r === 0 && [-450, -40, 380].some((c) => Math.abs(px - c) < 50)) return null;
      return <circle key={`${r}${i}`} cx={px} cy={py + (brit && r === 1 ? -6 : 0)} r={7} fill={rnd(i * 7 + r) < 0.7 ? win : "#3A4048"} />; }))}
    {/* superstructure */}
    <path d="M-520 -150 V -214 H 470 V -150 Z" fill={WHITE} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-430 -214 V -262 H 380 V -214 Z" fill={WHITE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 34 }).map((_, i) => <rect key={i} x={-500 + i * 28} y={-198} width={14} height={18} rx={2} fill={win} />)}
    <rect x={330} y={-300} width={90} height={40} fill={WHITE} stroke={INK} strokeWidth={5} /><rect x={340} y={-292} width={70} height={14} fill={win} />
    {/* lifeboats along the boat deck */}
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-410 + i * 100} y={-284} width={64} height={20} rx={9} fill={WHITE} stroke={INK} strokeWidth={4} />)}
    {/* funnels (raked aft) */}
    {fx.map((f, i) => <g key={i}><path d={`M${f - 32} -262 L ${f - 58} -470 H ${f + 6} L ${f + 32} -262 Z`} fill={brit ? BUFF : BUFF} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${f - 52} -428 L ${f - 58} -470 H ${f + 6} L ${f + 11} -428 Z`} fill={top} />
      {brit && <g transform={`translate(${f - 26} -350)`}><rect x={-16} y={-5} width={32} height={10} fill="#C8302A" /><rect x={-5} y={-16} width={10} height={32} fill="#C8302A" /></g>}</g>)}
    {nF === 4 && <path d="M-700 -150 Q -720 -120 -705 -40" stroke={INK} strokeWidth={4} fill="none" />}
  </g>;
};
// HMS Hawke (1891 cruiser): low grey hull with a ram bow below the waterline, two funnels, two masts. Facing +x.
export const Warship: React.FC<{ x: number; y: number; s: number; t: number; rot?: number; flip?: boolean; dent?: number }> = ({ x, y, s, t, rot = 0, flip, dent = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    {[0, 1].map((j) => Array.from({ length: 4 }).map((_, i) => { const q = ((t * 0.015 + i / 4 + j * 0.2) % 1);
      return <circle key={`${j}${i}`} cx={-20 + j * 120 - 40 - q * 300} cy={-250 - q * 90} r={20 + q * 50} fill="#4A4A4E" opacity={(1 - q) * 0.5} />; }))}
    <path d="M-330 -60 L -320 -190 M 230 -60 L 224 -210" stroke={INK} strokeWidth={5} />
    <path d="M-360 0 L -352 -70 H 300 Q 340 -70 352 -30 L 400 40 L 340 30 L 320 0 Z" fill={GREY} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {dent > 0 && <path d={`M 352 -30 L ${370 - 30 * dent} ${-10} L 400 40`} fill="#5E666C" stroke={INK} strokeWidth={5} />}
    <path d="M-250 -70 V -112 H 160 V -70 Z" fill="#8F979E" stroke={INK} strokeWidth={6} />
    {[-60, 60].map((f) => <g key={f}><rect x={f - 26} y={-200} width={52} height={90} fill="#5E666C" stroke={INK} strokeWidth={6} /><rect x={f - 26} y={-200} width={52} height={16} fill="#1E1E1E" /></g>)}
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-300 + i * 60} cy={-40} r={6} fill="#3A4048" />)}
    <rect x={180} y={-120} width={60} height={14} fill="#5E666C" stroke={INK} strokeWidth={4} /><path d="M240 -113 H 300" stroke={INK} strokeWidth={8} />
  </g>);
export const Iceberg: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-260 0 L -200 -150 L -140 -120 L -80 -330 L -10 -250 L 40 -380 L 120 -200 L 190 -230 L 260 0 Z" fill="#F4FAFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M-80 -330 L -40 -120 L -140 -120 Z M40 -380 L 60 -120 L 120 -200 Z M190 -230 L 170 -60 L 260 0 Z" fill="#CFE6F4" />
  <path d="M-260 0 L -320 160 L 300 180 L 260 0 Z" fill="#9FC8DE" opacity={0.55} />
</g>;

// ---------- lifeboat (side view, facing +x). Origin = middle of the gunwale (top edge). part "back" behind sitters, "front" in front ----------
export const Lifeboat: React.FC<{ x: number; y: number; s: number; part?: "back" | "front" | "all"; rot?: number; num?: string }> = ({ x, y, s, part = "all", rot = 0, num }) => {
  const back = <path d="M-190 0 L 190 0 L 170 -14 H -170 Z" fill="#8A5A30" stroke={INK} strokeWidth={6} strokeLinejoin="round" />;
  const front = <g>
    <path d="M-200 -6 Q -196 60 -130 84 H 130 Q 196 60 210 -10 Z" fill={WHITE} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-196 6 H 202" stroke="#A06A3A" strokeWidth={12} />{[-120, -40, 40, 120].map((k) => <path key={k} d={`M${k} 18 V 74`} stroke="#D8D2C2" strokeWidth={4} />)}
    {num && <Tx x={150} y={52} size={30} w={60} c={INK}>{num}</Tx>}
  </g>;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{part !== "front" && back}{part !== "back" && front}</g>;
};
// propeller seen from astern (3 bronze blades), angle a in degrees
export const Propeller: React.FC<{ x: number; y: number; s: number; a: number; blur?: number }> = ({ x, y, s, a, blur = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {blur > 0 && <circle r={190} fill="#C9A04A" opacity={0.18 * blur} />}
  {[0, 120, 240].map((b) => <g key={b} transform={`rotate(${a + b})`}><path d="M0 0 Q 70 -40 160 -30 Q 190 0 150 30 Q 70 34 0 0 Z" fill="#C9A04A" stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={1 - 0.4 * blur} /></g>)}
  <circle r={34} fill="#A8822F" stroke={INK} strokeWidth={6} /><circle r={10} fill={INK} />
</g>;
export const Mine: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => <g transform={`translate(${x} ${y + 6 * sn(t * 0.05)}) scale(${s})`}>
  <path d="M0 40 Q 14 200 -6 420" stroke="#3A3A36" strokeWidth={5} fill="none" strokeDasharray="10 6" />
  {Array.from({ length: 7 }).map((_, i) => { const a = (-180 + i * 30) * Math.PI / 180; return <g key={i}><path d={`M${cs(a) * 38} ${sn(a) * 38} L ${cs(a) * 60} ${sn(a) * 60}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle cx={cs(a) * 62} cy={sn(a) * 62} r={7} fill="#5A5A52" stroke={INK} strokeWidth={3} /></g>; })}
  <circle r={44} fill="#3E443A" stroke={INK} strokeWidth={7} /><circle cx={-14} cy={-14} r={10} fill="#6E7666" />
</g>;

// ---------- held props (origin = the grip) ----------
export const Baby: React.FC<{ s?: number; t?: number; cry?: number }> = ({ s = 1, t = 0, cry = 0 }) => <g transform={`scale(${s}) rotate(${4 * sn(t * 0.15)})`}>
  <ellipse cx={0} cy={0} rx={48} ry={30} fill="#FBF7EE" stroke={INK} strokeWidth={5} />
  <path d="M-40 -6 Q 0 20 40 -6" stroke="#E4DCCB" strokeWidth={5} fill="none" />
  <circle cx={30} cy={-20} r={20} fill="#F2D2B6" stroke={INK} strokeWidth={4} />
  <path d={`M24 -24 h 4 M34 -24 h 4`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
  {cry > 0 ? <ellipse cx={32} cy={-12} rx={4} ry={4 * cry} fill={INK} /> : <path d="M28 -13 q 4 3 8 0" stroke={INK} strokeWidth={2.5} fill="none" />}
  <path d="M10 -34 Q 30 -48 52 -30" fill="#FBF7EE" stroke={INK} strokeWidth={4} />
</g>;
export const Tray: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-80 -8 H 80" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M-78 -8 H 78" stroke="#D8DCE0" strokeWidth={7} strokeLinecap="round" />
  <path d="M-40 -14 h 40 l -6 -28 h -28 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M0 -34 q 14 4 0 14" stroke={INK} strokeWidth={4} fill="none" />
  <path d="M20 -14 h 44 l -4 -12 h -36 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M30 -30 q 8 -14 16 0" stroke="#C8B48A" strokeWidth={4} fill="none" />
</g>;
export const Toothbrush: React.FC<{ s?: number; shine?: number }> = ({ s = 1, shine = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-6} y={-110} width={14} height={120} rx={6} fill="#E8D8B8" stroke={INK} strokeWidth={4} />
  <rect x={-10} y={-150} width={22} height={44} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M12 ${-146 + i * 9} h 10`} stroke="#9FC8DE" strokeWidth={4} />)}
  {shine > 0 && <g opacity={shine}>{[0, 45, 90, 135].map((a) => <path key={a} d="M0 -60 V -90" transform={`rotate(${a} 4 -130) translate(4 -60)`} stroke="#FFF3A0" strokeWidth={6} strokeLinecap="round" />)}</g>}
</g>;

// ---------- interiors / decks ----------
export const Corridor: React.FC<{ t: number; y?: number }> = ({ t, y = 1720 }) => <g>
  <rect x={-900} y={-900} width={2900} height={3800} fill="#EFE5CF" />
  <rect x={-900} y={y - 600} width={2900} height={600} fill="#8A5A36" /><path d={`M-900 ${y - 600} H 2000`} stroke="#5E3A20" strokeWidth={10} />
  {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-900 + i * 260 + 30} y={y - 560} width={200} height={520} rx={8} fill="none" stroke="#6E4528" strokeWidth={6} />)}
  {Array.from({ length: 7 }).map((_, i) => { const px = -500 + i * 420; return <g key={i}><circle cx={px} cy={y - 820} r={62} fill="#7FB0D0" stroke="#B8902E" strokeWidth={14} /><path d={`M${px - 62} ${y - 812 + 4 * sn(t * 0.05)} Q ${px} ${y - 826} ${px + 62} ${y - 812}`} stroke="#E0F0FA" strokeWidth={5} fill="none" /></g>; })}
  {Array.from({ length: 6 }).map((_, i) => { const lx = -300 + i * 420; return <g key={i}><path d={`M${lx} ${y - 1180} V ${y - 1100}`} stroke="#B8902E" strokeWidth={6} /><ellipse cx={lx} cy={y - 1086} rx={30} ry={18} fill="#FFE9A8" stroke="#B8902E" strokeWidth={5} /><circle cx={lx} cy={y - 1080} r={120} fill="#FFE9A8" opacity={0.15} /></g>; })}
  <rect x={-900} y={y} width={2900} height={900} fill="#8A2E2E" /><path d={`M-900 ${y + 30} H 2000 M-900 ${y + 120} H 2000`} stroke="#C9A24A" strokeWidth={6} />
</g>;
// open wooden deck with a white rail along the back (y = deck line where feet stand)
export const Deck: React.FC<{ y: number; railY?: number; night?: number; x0?: number; x1?: number }> = ({ y, railY = 420, night = 0, x0 = -900, x1 = 2000 }) => <g>
  <rect x={x0} y={y - 40} width={x1 - x0} height={1400} fill={mixC("#C9A877", "#5E5444", night)} />
  {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${x0} ${y - 20 + i * i * 9} H ${x1}`} stroke={mixC("#A88A5E", "#4A4234", night)} strokeWidth={3} />)}
  <path d={`M${x0} ${y - 40 - railY} H ${x1}`} stroke={INK} strokeWidth={16} /><path d={`M${x0} ${y - 40 - railY} H ${x1}`} stroke={mixC("#F4F0E4", "#9AA0AE", night)} strokeWidth={9} />
  <path d={`M${x0} ${y - 40 - railY * 0.5} H ${x1}`} stroke={mixC("#E8E2D2", "#7E8494", night)} strokeWidth={5} />
  {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${x0 + i * 110} ${y - 40} V ${y - 40 - railY}`} stroke={mixC("#E8E2D2", "#7E8494", night)} strokeWidth={8} />)}
</g>;
// davit (curved crane arm) holding a lifeboat rope; foot at (x, y), tip above the water side
export const Davit: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
  <path d="M0 0 V -260 Q 0 -330 70 -330 H 90" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M0 0 V -260 Q 0 -330 70 -330 H 90" fill="none" stroke="#E8E4D8" strokeWidth={12} strokeLinecap="round" />
</g>;

// ---------- overlays ----------
export const Tally: React.FC<{ x: number; y: number; n: number; k: number; t: number; t0?: number }> = ({ x, y, n, k, t, t0 = -1e3 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-230} y={-56} width={460} height={112} rx={16} fill="#1E2430" stroke="#F4F0E4" strokeWidth={6} />
    <Tx x={-50} y={16} size={46} w={300} c="#F4F0E4">DISASTERS:</Tx>
    <g transform={`translate(160 0) scale(${1 + 0.5 * Math.max(0, 1 - Math.abs(spr(t, t0) - 1) * 3) * (t > t0 ? 1 : 0)})`}><Tx x={0} y={24} size={78} w={100} c="#FFD23F">{String(n)}</Tx></g>
  </g>);
export const Plate: React.FC<{ x: number; y: number; k: number; text: string; sub?: string }> = ({ x, y, k, text, sub }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-400} y={-90} width={800} height={180} rx={24} fill="#C9A04A" stroke={INK} strokeWidth={8} />
    <rect x={-376} y={-66} width={752} height={132} rx={14} fill="none" stroke="#8A6A22" strokeWidth={5} />
    {[-360, 360].map((cx) => <circle key={cx} cx={cx} cy={0} r={10} fill="#8A6A22" />)}
    <Tx x={0} y={sub ? 6 : 24} size={72} w={680} c="#3A2A0E">{text}</Tx>
    {sub && <Tx x={0} y={52} size={30} w={640} c="#5A4416">{sub}</Tx>}
  </g>);
// 3-ship summary card
export const ShipCard: React.FC<{ x: number; y: number; k: number; t: number; kind: ShipKind; name: string; year: string; id: string }> = ({ x, y, k, t, kind, name, year, id }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-160} y={-230} width={320} height={460} rx={16} fill="#FBF8EE" stroke={INK} strokeWidth={7} />
    <rect x={-140} y={-210} width={280} height={250} fill={kind === "britannic" ? "#BFD8E8" : "#9EC2DC"} />
    <g><clipPath id={`${id}-c`}><rect x={-140} y={-210} width={280} height={250} /></clipPath>
      <g clipPath={`url(#${id}-c)`}><Liner x={0} y={0} s={0.18} t={t} kind={kind} id={`${id}l`} smoke={0.6} /><rect x={-140} y={0} width={280} height={40} fill="#4F85AE" /></g></g>
    <Tx x={0} y={110} size={44} w={290} c={INK}>{name}</Tx>
    <Tx x={0} y={170} size={40} w={200} c="#C8402E">{year}</Tx>
  </g>);
export const shade = shadeOf;
