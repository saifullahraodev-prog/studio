// Stickbelievable Short #6 props (Josephine Cochrane): heirloom china, the copper dishwasher with its wheel of wire slots,
// the shed, rooms of the 1880s, the 1893 World's Fair, 1950s and modern kitchens.
import React from "react";
import { INK, shadeOf } from "./char";
import { Glow } from "./cine";
import { O, rnd, T } from "./morgan";

export const GOLD = "#C9A24A", COBALT = "#2F4F8F", WATER = "#8CC8E8", RED = "#C8402E";

// heirloom china plate, face-on (tilt < 1 = seen at an angle). chip 0..1 = notch bitten out of the rim + hairline cracks
export const Plate: React.FC<{ x: number; y: number; r: number; tilt?: number; rot?: number; chip?: number; id: string; shine?: number }> = ({ x, y, r, tilt = 1, rot = 0, chip = 0, id, shine = 0 }) => {
  const sw = Math.max(2.5, r * 0.022), m = `pm-${id}`;
  const na = (-38 * Math.PI) / 180, nx = Math.cos(na) * r, ny = Math.sin(na) * r;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${tilt})`}>
      {chip > 0 && <defs><mask id={m} maskUnits="userSpaceOnUse" x={-r * 1.3} y={-r * 1.3} width={r * 2.6} height={r * 2.6}><rect x={-r * 1.3} y={-r * 1.3} width={r * 2.6} height={r * 2.6} fill="#fff" />
        <path d={`M${nx * 1.12} ${ny * 1.12} L ${nx * (1 - 0.16 * chip) - r * 0.08} ${ny * (1 - 0.16 * chip) - r * 0.02} L ${nx * (1 - 0.1 * chip) + r * 0.02} ${ny * (1 - 0.1 * chip) + r * 0.1} L ${nx * 1.1 + r * 0.12} ${ny * 1.1 + r * 0.14} Z`} fill="#000" /></mask></defs>}
      <ellipse cx={r * 0.04} cy={r * 0.08} rx={r} ry={r} fill="#000" opacity={0.18} />
      <g mask={chip > 0 ? `url(#${m})` : undefined}>
        <circle r={r} fill="#FBFAF5" stroke={INK} strokeWidth={sw} />
        <circle r={r * 0.93} fill="none" stroke={GOLD} strokeWidth={r * 0.035} />
        <circle r={r * 0.8} fill="none" stroke={COBALT} strokeWidth={r * 0.12} strokeDasharray={`${r * 0.16} ${r * 0.07}`} />
        {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * r * 0.8} cy={Math.sin(a) * r * 0.8} r={r * 0.028} fill="#FBFAF5" />; })}
        <circle r={r * 0.6} fill="#F4F2EB" stroke="#D8D2C4" strokeWidth={sw * 0.8} />
        {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={0} cy={-r * 0.13} rx={r * 0.055} ry={r * 0.13} fill={COBALT} opacity={0.9} transform={`rotate(${i * 60})`} />)}
        <circle r={r * 0.05} fill={GOLD} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${r * 0.3} 0 q ${r * 0.08} ${-r * 0.1} ${r * 0.16} 0`} fill="none" stroke={COBALT} strokeWidth={sw * 0.7} opacity={0.6} transform={`rotate(${i * 90 + 45})`} />)}
        <path d={`M${-r * 0.7} ${-r * 0.42} A ${r * 0.82} ${r * 0.82} 0 0 1 ${-r * 0.1} ${-r * 0.8}`} fill="none" stroke="#fff" strokeWidth={r * 0.05} strokeLinecap="round" opacity={0.85} />
        {shine > 0 && <g><defs><clipPath id={`pc-${id}`}><circle r={r} /></clipPath></defs><path clipPath={`url(#pc-${id})`} d={`M${-r} ${r * (1.6 - shine * 3.2)} L ${r} ${r * (0.6 - shine * 3.2)}`} stroke="#fff" strokeWidth={r * 0.18} opacity={0.6} strokeLinecap="round" /></g>}
      </g>
      {chip > 0 && <path d={`M${nx * 0.86} ${ny * 0.86} l ${-r * 0.12} ${r * 0.05} l ${-r * 0.05} ${r * 0.1} M ${nx * 0.88} ${ny * 0.88} l ${-r * 0.03} ${r * 0.16}`} fill="none" stroke={INK} strokeWidth={sw * 0.7} opacity={0.75 * chip} strokeLinecap="round" />}
    </g>
  );
};
// a flying shard of china
export const Shard: React.FC<{ x: number; y: number; s: number; rot: number }> = ({ x, y, s, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M0 0 L 34 -8 L 26 20 Z" fill="#FBFAF5" {...O(3)} /><path d="M2 -1 L 32 -7" stroke={GOLD} strokeWidth={5} /></g>
);
// teacup on its saucer (side view). Origin = saucer centre
export const Cup: React.FC<{ x: number; y: number; s?: number; steam?: number; t?: number }> = ({ x, y, s = 1, steam = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={90} ry={20} fill="#FBFAF5" {...O(4)} /><ellipse cx={0} cy={-3} rx={74} ry={13} fill="none" stroke={GOLD} strokeWidth={3} />
    <path d="M52 -70 Q 100 -76 92 -44 Q 84 -20 48 -24" fill="none" stroke={INK} strokeWidth={14} /><path d="M52 -70 Q 100 -76 92 -44 Q 84 -20 48 -24" fill="none" stroke="#FBFAF5" strokeWidth={7} />
    <path d="M-62 -92 L 62 -92 Q 58 -14 0 -8 Q -58 -14 -62 -92 Z" fill="#FBFAF5" {...O(4)} />
    <path d="M-58 -66 Q 0 -54 58 -66" fill="none" stroke={COBALT} strokeWidth={11} strokeDasharray="14 6" />
    <ellipse cx={0} cy={-92} rx={62} ry={11} fill="#F0ECE2" {...O(4)} /><ellipse cx={0} cy={-92} rx={62} ry={11} fill="none" stroke={GOLD} strokeWidth={3} />
    <path d="M-44 -80 Q -46 -40 -26 -20" fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} strokeLinecap="round" />
    {steam > 0 && [0, 1, 2].map((i) => { const k = (t * 0.03 + i / 3) % 1; return <path key={i} d={`M${-20 + i * 20} ${-110 - k * 90} q 12 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={6} opacity={steam * (1 - k) * 0.8} strokeLinecap="round" />; })}
  </g>
);
// stack of plates, seen from the side. Origin = bottom centre
export const PlateStack: React.FC<{ x: number; y: number; n: number; s?: number; wob?: number; t?: number }> = ({ x, y, n, s = 1, wob = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => { const o = Math.sin(t * 0.4 + i * 0.7) * wob * i * 0.6; return <g key={i} transform={`translate(${o} ${-i * 15})`}>
      <ellipse cx={0} cy={0} rx={100} ry={16} fill="#FBFAF5" {...O(3.5)} /><path d="M-96 -2 Q 0 14 96 -2" fill="none" stroke={COBALT} strokeWidth={5} strokeDasharray="10 5" /><path d="M-99 -4 Q 0 12 99 -4" fill="none" stroke={GOLD} strokeWidth={2} /></g>; })}
  </g>
);
// the wheel of wire slots with plates standing in it (3/4 view, depth-sorted). spin in degrees. Origin = wheel centre
export const WheelRack: React.FC<{ x: number; y: number; rx: number; ry: number; spin: number; n?: number; load?: number; wet?: number }> = ({ x, y, rx, ry, spin, n = 12, load = 1, wet = 0 }) => {
  const pr = rx * 0.34;
  const items = Array.from({ length: n }).map((_, i) => { const a = ((spin + (i * 360) / n) * Math.PI) / 180; return { i, sx: Math.cos(a), sy: Math.sin(a) }; }).sort((p, q) => p.sy - q.sy);
  const plate = (it: { i: number; sx: number; sy: number }) => {
    const px = it.sx * rx * 0.78, py = it.sy * ry * 0.78, w = Math.max(0.14, Math.abs(it.sx)) * pr, has = it.i < Math.round(n * load);
    return <g key={it.i}>
      <path d={`M${px - w - 6} ${py} V ${py - pr * 1.6} M ${px + w + 6} ${py} V ${py - pr * 1.6}`} stroke="#8A8F94" strokeWidth={4} />
      {has && <g><ellipse cx={px} cy={py - pr} rx={w} ry={pr} fill="#FBFAF5" {...O(3)} /><ellipse cx={px} cy={py - pr} rx={w * 0.8} ry={pr * 0.8} fill="none" stroke={COBALT} strokeWidth={Math.max(2, w * 0.18)} strokeDasharray="8 4" />
        <ellipse cx={px} cy={py - pr} rx={w * 0.93} ry={pr * 0.93} fill="none" stroke={GOLD} strokeWidth={2} />
        {wet > 0 && <ellipse cx={px - w * 0.3} cy={py - pr * 1.3} rx={w * 0.2} ry={pr * 0.2} fill="#fff" opacity={wet * 0.8} />}</g>}
      <path d={`M${px - w - 6} ${py - pr * 1.6} Q ${px} ${py - pr * 1.9} ${px + w + 6} ${py - pr * 1.6}`} fill="none" stroke="#9EA4A8" strokeWidth={4} />
    </g>;
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke="#5C6468" strokeWidth={12} />
      {Array.from({ length: 6 }).map((_, i) => { const a = ((spin + i * 60) * Math.PI) / 180; return <line key={i} x1={0} y1={0} x2={Math.cos(a) * rx} y2={Math.sin(a) * ry} stroke="#6E777C" strokeWidth={6} />; })}
      <ellipse cx={0} cy={0} rx={rx * 0.78} ry={ry * 0.78} fill="none" stroke="#9EA4A8" strokeWidth={4} strokeDasharray="6 8" />
      {items.filter((it) => it.sy < 0).map(plate)}
      <circle r={16} fill="#3A4044" {...O(4)} />
      {items.filter((it) => it.sy >= 0).map(plate)}
      <path d={`M${-rx} 0 A ${rx} ${ry} 0 0 0 ${rx} 0`} fill="none" stroke="#C9D0D3" strokeWidth={5} />
    </g>
  );
};
// Cochrane's machine: a wheel of wire slots lying flat inside a copper boiler; a motor turns it while hot soapy water sprays up.
// xray 0..1 cuts the front open to show the inside. Origin = floor centre
export const Washer: React.FC<{ x: number; y: number; s?: number; t: number; spin: number; spray?: number; xray?: number; id: string; lid?: number; steam?: number; motor?: boolean }> =
  ({ x, y, s = 1, t, spin, spray = 0, xray = 0, id, lid = 1, steam = 0, motor = true }) => {
  const W = 210, top = -470, bot = -90;
  const body = `M${-W} ${top} V ${bot} A ${W} 50 0 0 0 ${W} ${bot} V ${top} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`wc-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A4322" /><stop offset="0.28" stopColor="#E7A36A" /><stop offset="0.45" stopColor="#F2C08E" /><stop offset="0.62" stopColor="#C47A42" /><stop offset="1" stopColor="#6A381C" /></linearGradient>
        <linearGradient id={`wi-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2420" /><stop offset="1" stopColor="#4A3A30" /></linearGradient>
        <clipPath id={`wx-${id}`}><path d={body} /></clipPath>
        <radialGradient id={`ws-${id}`}><stop offset="0" stopColor="#000" stopOpacity={0.35} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={W * 1.7} ry={40} fill={`url(#ws-${id})`} />
      {[-150, -60, 60, 150].map((lx, i) => <path key={i} d={`M${lx} ${bot + 20} L ${lx * 1.12} 0`} stroke={INK} strokeWidth={22} strokeLinecap="round" />)}
      {[-150, -60, 60, 150].map((lx, i) => <path key={`b${i}`} d={`M${lx} ${bot + 20} L ${lx * 1.12} 0`} stroke="#3A4044" strokeWidth={12} strokeLinecap="round" />)}
      <path d={`M${W - 20} ${bot - 20} H ${W + 70} V ${bot + 40}`} fill="none" stroke={INK} strokeWidth={24} strokeLinejoin="round" /><path d={`M${W - 20} ${bot - 20} H ${W + 70} V ${bot + 40}`} fill="none" stroke={`url(#wc-${id})`} strokeWidth={14} strokeLinejoin="round" />
      <path d={body} fill={`url(#wc-${id})`} {...O(7)} />
      {xray > 0 && <g clipPath={`url(#wx-${id})`} opacity={xray}>
        <rect x={-W} y={top} width={2 * W} height={bot - top + 60} fill={`url(#wi-${id})`} />
        <ellipse cx={0} cy={bot - 20} rx={W - 20} ry={36} fill={WATER} opacity={0.5} />
        {spray > 0 && Array.from({ length: 9 }).map((_, i) => { const jx = -160 + i * 40, h = 230 + Math.sin(t * 0.9 + i * 1.3) * 30;
          return <g key={i}><path d={`M${jx} ${bot - 20} Q ${jx + Math.sin(i) * 20} ${bot - 20 - h * 0.6} ${jx + Math.sin(i) * 30} ${bot - 20 - h}`} fill="none" stroke={WATER} strokeWidth={10} strokeDasharray="18 14" strokeDashoffset={-t * 9} opacity={0.9 * spray} strokeLinecap="round" />
            <circle cx={jx + Math.sin(i) * 30} cy={bot - 20 - h - ((t * 5 + i * 13) % 40)} r={7} fill="#fff" opacity={0.7 * spray} /></g>; })}
        <WheelRack x={0} y={-300} rx={W - 30} ry={46} spin={spin} wet={spray} />
        {spray > 0 && Array.from({ length: 14 }).map((_, i) => { const k = (t * 0.02 + rnd(i)) % 1; return <circle key={`bb${i}`} cx={-170 + rnd(i + 9) * 340} cy={bot - 30 - k * 360} r={6 + rnd(i + 3) * 10} fill="none" stroke="#fff" strokeWidth={3} opacity={(1 - k) * spray} />; })}
      </g>}
      {[top + 30, bot - 40].map((by, i) => <g key={i} opacity={i === 0 || xray < 0.5 ? 1 : 0.4}><path d={`M${-W} ${by} Q 0 ${by + 44} ${W} ${by}`} fill="none" stroke="#6A381C" strokeWidth={14} />
        {Array.from({ length: 9 }).map((_, k) => { const xx = -W + 25 + k * 45; return <circle key={k} cx={xx} cy={by + 44 * (1 - Math.pow(xx / W, 2)) * 0.5} r={5} fill="#F2C08E" stroke="#6A381C" strokeWidth={2} />; })}</g>)}
      <path d={`M${-W + 36} ${top + 60} V ${bot - 60}`} stroke="#FFE2C2" strokeWidth={14} opacity={0.4 * (1 - xray)} strokeLinecap="round" />
      {xray > 0 && <path d={body} fill="none" stroke={INK} strokeWidth={7} />}
      <ellipse cx={0} cy={top} rx={W} ry={50} fill="#3A2A20" {...O(7)} />
      <ellipse cx={0} cy={top} rx={W - 16} ry={38} fill="none" stroke="#E7A36A" strokeWidth={8} />
      {lid > 0 && <g transform={`translate(0 ${-(1 - lid) * 200}) rotate(${(1 - lid) * -30})`} opacity={lid}>
        <path d={`M${-W - 6} ${top} Q ${-W} ${top - 120} 0 ${top - 130} Q ${W} ${top - 120} ${W + 6} ${top} Q 0 ${top + 50} ${-W - 6} ${top} Z`} fill={`url(#wc-${id})`} {...O(7)} />
        <path d={`M${-W + 50} ${top - 50} Q -40 ${top - 116} 40 ${top - 118}`} fill="none" stroke="#FFE2C2" strokeWidth={10} opacity={0.45} strokeLinecap="round" />
        <rect x={-12} y={top - 210} width={24} height={86} fill="#5C6468" {...O(5)} />
        <g transform={`translate(0 ${top - 200}) scale(${Math.cos((spin * Math.PI) / 180)} 1)`}><rect x={0} y={-10} width={110} height={20} rx={8} fill="#3A4044" {...O(4)} /><rect x={96} y={-46} width={22} height={50} rx={8} fill="#7A5236" {...O(4)} /></g>
      </g>}
      {motor && <g>
        <path d={`M${-W - 10} ${top + 80} L ${-W - 150} ${-70}`} stroke={INK} strokeWidth={10} /><path d={`M${-W - 10} ${top + 130} L ${-W - 150} ${-10}`} stroke={INK} strokeWidth={10} />
        <rect x={-W - 250} y={-110} width={190} height={110} rx={14} fill="#3E4A57" {...O(6)} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-W - 230 + k * 40} y={-96} width={22} height={80} rx={6} fill="#2E3842" />)}
        <g transform={`translate(${-W - 150} -40) rotate(${spin * 3})`}><circle r={46} fill="#9EA4A8" {...O(5)} />{[0, 60, 120].map((a) => <line key={a} x1={-40} y1={0} x2={40} y2={0} stroke={INK} strokeWidth={6} transform={`rotate(${a})`} />)}<circle r={10} fill={INK} /></g>
      </g>}
      {steam > 0 && [0, 1, 2, 3].map((i) => { const k = (t * 0.025 + i / 4) % 1; return <circle key={i} cx={-60 + i * 40 + Math.sin(t * 0.1 + i) * 30} cy={top - 140 - k * 380} r={40 + k * 70} fill="#fff" opacity={steam * (1 - k) * 0.5} />; })}
    </g>
  );
};
// ---------- rooms ----------
export const Planks: React.FC<{ c?: string; y0?: number; y1?: number }> = ({ c = "#7A5236", y0 = -300, y1 = 2300 }) => (
  <g>{Array.from({ length: 14 }).map((_, i) => <g key={i}><rect x={-300 + i * 130} y={y0} width={130} height={y1 - y0} fill={shadeOf(c, 0.86 + rnd(i) * 0.24)} />
    <line x1={-300 + i * 130} y1={y0} x2={-300 + i * 130} y2={y1} stroke={INK} strokeWidth={5} opacity={0.5} />
    <circle cx={-240 + i * 130} cy={300 + rnd(i + 4) * 900} r={8} fill={INK} opacity={0.3} /></g>)}</g>
);
export const Shed: React.FC<{ t: number; id: string; dusk?: number }> = ({ t, id, dusk = 1 }) => (
  <g>
    <Planks c="#6E4A30" />
    <rect x={120} y={330} width={330} height={380} fill="#F4A261" {...O(8)} /><rect x={120} y={330} width={330} height={380} fill="#5B4B8A" opacity={0.55 * dusk} />
    <path d="M285 330 V 710 M120 520 H 450" stroke="#4A3220" strokeWidth={16} />
    <rect x={560} y={420} width={520} height={20} fill="#4A3220" {...O(4)} />
    <path d="M600 420 l 0 -120 l 100 0 l 0 120 M 760 420 l 30 -150 l 20 0 l -10 150" fill="none" stroke="#3A4044" strokeWidth={12} strokeLinecap="round" />
    <circle cx={900} cy={360} r={52} fill="none" stroke="#5C6468" strokeWidth={14} /><rect x={980} y={300} width={70} height={120} fill="#8A6A48" {...O(5)} />
    <rect x={-300} y={1460} width={1700} height={900} fill="#4A3220" />
    <Glow id={`sh-${id}`} x={760} y={640} r={560} color="#FFC870" op={0.5 + Math.sin(t * 0.3) * 0.04} />
    <g transform={`translate(760 ${560 + Math.sin(t * 0.08) * 4})`}><path d="M0 -320 V -60" stroke={INK} strokeWidth={5} /><rect x={-30} y={-60} width={60} height={90} rx={10} fill="#FFE6A8" {...O(6)} /><path d="M-36 -60 H 36 M -36 30 H 36" stroke={INK} strokeWidth={10} /></g>
  </g>
);
export const Bench: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g><rect x={x} y={y} width={w} height={44} fill="#8A6A48" {...O(6)} /><rect x={x + 30} y={y + 44} width={30} height={400} fill="#5A3E2A" {...O(5)} /><rect x={x + w - 60} y={y + 44} width={30} height={400} fill="#5A3E2A" {...O(5)} />
    <path d={`M${x + 10} ${y + 12} H ${x + w - 10}`} stroke="#fff" strokeWidth={5} opacity={0.2} /></g>
);
const Flame: React.FC<{ x: number; y: number; t: number; i: number }> = ({ x, y, t, i }) => <path d={`M${x} ${y - 26 + Math.sin(t * 0.5 + i) * 2} q 8 14 0 22 q -8 -8 0 -22 Z`} fill="#FFD36A" />;
export const Dining: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#2F4A3E" />
    {Array.from({ length: 70 }).map((_, i) => <path key={i} d={`M${-200 + (i % 10) * 160 + (Math.floor(i / 10) % 2) * 80} ${120 + Math.floor(i / 10) * 180} q 20 -30 0 -60 q -20 30 0 60 Z`} fill="#3E5E4E" />)}
    <rect x={-300} y={1150} width={1700} height={30} fill="#5A3E2A" /><rect x={-300} y={1180} width={1700} height={1200} fill="#6A4A32" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-280 + i * 200} y={1220} width={160} height={260} rx={6} fill="none" stroke="#4A3220" strokeWidth={6} />)}
    <rect x={380} y={300} width={320} height={420} fill={GOLD} {...O(8)} /><rect x={410} y={330} width={260} height={360} fill="#8A9E8A" />
    <path d="M410 600 Q 470 520 540 600 Q 600 500 670 560 V 690 H 410 Z" fill="#5E7A5E" />
    <g transform="translate(540 120)"><path d="M0 -300 V 0" stroke={INK} strokeWidth={6} /><path d="M-200 40 Q 0 100 200 40" fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
      {[-200, -100, 0, 100, 200].map((cx, i) => <g key={i}><rect x={cx - 8} y={i === 2 ? 50 : 20} width={16} height={40} fill="#FBF6EA" stroke={INK} strokeWidth={3} /><Flame x={cx} y={i === 2 ? 50 : 20} t={t} i={i} /></g>)}</g>
    <Glow id={`dg-${id}`} x={540} y={160} r={620} color="#FFC870" op={0.55} />
  </g>
);
export const Table: React.FC<{ y: number; t: number; id: string }> = ({ y, t, id }) => (
  <g>
    <path d={`M-200 ${y} L 1280 ${y} L 1400 ${y + 500} L -320 ${y + 500} Z`} fill="#F6F2E8" {...O(7)} />
    <path d={`M-320 ${y + 500} L 1400 ${y + 500} L 1400 ${y + 560} L -320 ${y + 560} Z`} fill="#E3DCCB" {...O(6)} />
    {[150, 540, 930].map((px, i) => <Plate key={i} x={px} y={y + 220} r={110} tilt={0.32} id={`tp-${id}${i}`} />)}
    {[345, 735].map((cx, i) => <g key={i} transform={`translate(${cx} ${y + 150})`}><path d="M0 0 V -150 M -70 -150 H 70 M -70 -150 V -190 M 70 -150 V -190 M0 -150 V -200" stroke={GOLD} strokeWidth={12} strokeLinecap="round" fill="none" />
      {[-70, 0, 70].map((o, k) => <g key={o}><rect x={o - 7} y={o === 0 ? -250 : -240} width={14} height={50} fill="#FBF6EA" stroke={INK} strokeWidth={3} /><Flame x={o} y={o === 0 ? -250 : -240} t={t} i={k} /></g>)}
      <Glow id={`cg-${id}${i}`} x={0} y={-260} r={200} color="#FFD38A" op={0.6} /></g>)}
  </g>
);
export const Kettle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q -70 -90 0 -96 Q 70 -90 60 0 Z" fill="#5C6468" {...O(5)} /><path d="M55 -50 L 100 -80" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M-40 -96 Q 0 -150 40 -96" fill="none" stroke={INK} strokeWidth={8} /></g>
);
export const Kitchen: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#B8A88E" />
    {Array.from({ length: 120 }).map((_, i) => <rect key={i} x={-300 + (i % 12) * 140 + (Math.floor(i / 12) % 2) * 70} y={-200 + Math.floor(i / 12) * 70} width={134} height={64} fill={shadeOf("#A8705A", 0.85 + rnd(i) * 0.25)} />)}
    <rect x={-300} y={1300} width={1700} height={1000} fill="#5A4436" />
    <rect x={60} y={300} width={500} height={24} fill="#5A3E2A" {...O(4)} /><rect x={60} y={500} width={500} height={24} fill="#5A3E2A" {...O(4)} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><Plate x={110 + i * 100} y={240} r={52} id={`kp-${id}${i}`} /><Cup x={110 + i * 100} y={498} s={0.45} /></g>)}
    <g transform="translate(860 1300)"><rect x={-140} y={-420} width={280} height={420} fill="#2E2A28" {...O(7)} /><rect x={-110} y={-260} width={220} height={150} rx={10} fill="#1A1614" {...O(5)} />
      <rect x={-100} y={-250} width={200} height={130} rx={8} fill="#FF8A3A" opacity={0.35 + Math.sin(t * 0.4) * 0.08} /><rect x={-60} y={-640} width={70} height={220} fill="#2E2A28" {...O(6)} /><Kettle x={60} y={-420} /></g>
    <Glow id={`kg-${id}`} x={860} y={1100} r={500} color="#FF9A4A" op={0.35} />
  </g>
);
// wooden wash tub with soapy water. Origin = floor centre
export const Tub: React.FC<{ x: number; y: number; s?: number; t: number; foam?: number }> = ({ x, y, s = 1, t, foam = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-220 -300 L -190 0 H 190 L 220 -300 Z" fill="#9A7048" {...O(7)} />
    {[-140, -60, 20, 100].map((o) => <path key={o} d={`M${o + 20} -300 L ${o + 16} 0`} stroke="#7A5236" strokeWidth={5} />)}
    {[-250, -90].map((o) => <path key={o} d={`M${-220 - (o + 300) * 0.1} ${o} L ${220 + (o + 300) * 0.1} ${o}`} stroke="#5C6468" strokeWidth={18} />)}
    <ellipse cx={0} cy={-300} rx={222} ry={48} fill="#6A4A32" {...O(7)} /><ellipse cx={0} cy={-296} rx={200} ry={38} fill={WATER} />
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-170 + i * 30} cy={-310 - Math.abs(Math.sin(i * 1.7 + t * 0.15)) * 26 * foam} r={20 + rnd(i) * 14} fill="#fff" stroke="#C9D8E2" strokeWidth={3} opacity={foam} />)}
  </g>
);
export const RainWin: React.FC<{ t: number }> = ({ t }) => <g>{Array.from({ length: 40 }).map((_, i) => { const x = rnd(i) * 360, y = (t * 26 + rnd(i + 7) * 520) % 520; return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 40} stroke="#BFD4EA" strokeWidth={3} opacity={0.6} />; })}</g>;
export const Doc: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} fill="#000" opacity={0.2} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#F6EEDB" {...O(4)} />{children}</g>
);
export const Rosette: React.FC<{ x: number; y: number; s: number; text?: string }> = ({ x, y, s, text = "PRIZE" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={s > 0 ? 1 : 0}>
    <path d="M-40 40 L -70 200 L -36 176 L -16 214 L 0 60 Z M40 40 L 70 200 L 36 176 L 16 214 L 0 60 Z" fill="#2F5E8A" {...O(5)} />
    {Array.from({ length: 18 }).map((_, i) => <ellipse key={i} cx={0} cy={-86} rx={22} ry={40} fill={i % 2 ? "#3F78B0" : "#2F5E8A"} transform={`rotate(${i * 20})`} {...O(3)} />)}
    <circle r={78} fill="#F2C94C" {...O(6)} /><circle r={62} fill="none" stroke={GOLD} strokeWidth={5} />
    <T x={0} y={14} size={36} w={900} color={INK}>{text}</T><T x={0} y={-26} size={22} w={800} color={INK}>1893</T>
  </g>
);
// the 1893 fair: the first Ferris wheel (it opened there) and the White City palaces on the lagoon
export const City: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <g transform="translate(830 820)">
      {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i / 18) * Math.PI * 2 + t * 0.004) * 360} y2={Math.sin((i / 18) * Math.PI * 2 + t * 0.004) * 360} stroke="#6E6152" strokeWidth={4} />)}
      <circle r={360} fill="none" stroke="#5A4F43" strokeWidth={14} /><circle r={330} fill="none" stroke="#5A4F43" strokeWidth={6} />
      {Array.from({ length: 18 }).map((_, i) => { const a = (i / 18) * Math.PI * 2 + t * 0.004; return <rect key={i} x={Math.cos(a) * 360 - 20} y={Math.sin(a) * 360} width={40} height={30} rx={6} fill={i % 3 ? RED : "#E2B33C"} {...O(3)} />; })}
      <path d="M-200 520 L 0 0 L 200 520" fill="none" stroke="#5A4F43" strokeWidth={22} /><circle r={30} fill="#5A4F43" />
    </g>
    <g transform="translate(0 1050)">
      <rect x={-200} y={-180} width={1100} height={260} fill="#F4F0E6" {...O(5)} />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={-180 + i * 50} y={-160} width={20} height={220} fill="#E2DCCC" />)}
      <path d="M-210 -180 H 910 L 880 -220 H -180 Z" fill="#EAE4D6" {...O(5)} />
      <rect x={180} y={-300} width={260} height={130} fill="#F4F0E6" {...O(5)} /><path d="M160 -300 Q 310 -520 460 -300 Z" fill="#E9E4D6" {...O(5)} /><path d="M310 -480 V -560" stroke={INK} strokeWidth={6} />
      <path d="M312 -560 L 370 -540 L 312 -522 Z" fill={RED} {...O(3)} />
      {[-120, 60, 560, 760].map((fx, i) => <g key={i}><path d={`M${fx} -220 V -320`} stroke={INK} strokeWidth={5} /><path d={`M${fx} -320 L ${fx + 50 + Math.sin(t * 0.3 + i) * 6} -306 L ${fx} -292 Z`} fill={i % 2 ? "#2F5E8A" : RED} {...O(3)} /></g>)}
      <rect x={-300} y={80} width={1700} height={140} fill="#7FA9C4" /><path d="M-300 100 H 1400" stroke="#fff" strokeWidth={6} opacity={0.5} />
    </g>
  </g>
);
export const Crowd: React.FC<{ y: number; t: number; n?: number; s?: number; seed?: number }> = ({ y, t, n = 18, s = 1, seed = 1 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const x = ((((rnd(i + seed) * 1400 + t * (rnd(i + 3) - 0.5) * 3) % 1400) + 1400) % 1400) - 160, h = 1 + rnd(i + 5) * 0.2, c = ["#3E4A57", "#6E2F45", "#3F6E73", "#5A4A3A", "#2E3238"][i % 5];
    return <g key={i} transform={`translate(${x} ${y + rnd(i + 8) * 40}) scale(${s * h})`}><path d="M-22 0 L -16 -90 Q 0 -100 16 -90 L 22 0 Z" fill={c} {...O(3)} /><circle cx={0} cy={-118} r={26} fill="#FBF8F1" {...O(3)} />
      {i % 3 === 0 && <g><ellipse cx={0} cy={-140} rx={34} ry={8} fill={INK} /><rect x={-18} y={-170} width={36} height={30} rx={6} fill={INK} /></g>}</g>; })}</g>
);
export const House: React.FC<{ x: number; y: number; on: number; s?: number; c?: string }> = ({ x, y, on, s = 1, c = "#E9DCC6" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-80} width={120} height={80} fill={c} {...O(4)} /><path d="M-74 -78 L 0 -136 L 74 -78 Z" fill="#8A4A3A" {...O(4)} />
    <rect x={-40} y={-60} width={30} height={28} fill={on > 0 ? "#FFE08A" : "#4A5468"} {...O(3)} /><rect x={12} y={-60} width={30} height={28} fill={on > 0 ? "#FFE08A" : "#4A5468"} {...O(3)} />
    {on > 0 && <circle cx={0} cy={-46} r={70} fill="#FFE08A" opacity={0.25 * on} />}
  </g>
);
export const Kitchen50: React.FC<{ t: number; id: string }> = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#F3E9C8" />
    {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={-300 + (i % 10) * 170} y={1300 + Math.floor(i / 10) * 170} width={170} height={170} fill={(i + Math.floor(i / 10)) % 2 ? "#F7F2E6" : RED} />)}
    <rect x={-300} y={250} width={1700} height={340} fill="#8FCFC0" {...O(6)} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={-120 + i * 240} y1={250} x2={-120 + i * 240} y2={590} stroke={INK} strokeWidth={5} />)}
    <rect x={-300} y={900} width={1700} height={420} fill="#8FCFC0" {...O(6)} /><rect x={-300} y={870} width={1700} height={40} fill="#F7F2E6" {...O(5)} />
    <rect x={560} y={640} width={360} height={220} fill="#BFE3F2" {...O(7)} /><path d="M740 640 V 860 M 560 750 H 920" stroke={INK} strokeWidth={8} />
  </g>
);
export const DW50: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-420} width={300} height={420} rx={20} fill="#F7F7F2" {...O(7)} /><rect x={-150} y={-420} width={300} height={70} rx={20} fill="#E3E3DC" {...O(6)} />
    {[-90, -30, 30].map((o) => <circle key={o} cx={o} cy={-385} r={14} fill={RED} {...O(3)} />)}<rect x={60} y={-398} width={60} height={26} rx={6} fill="#BFE3F2" {...O(3)} />
    <rect x={-100} y={-320} width={200} height={20} rx={10} fill="#C9D0D3" {...O(4)} /><path d="M-130 -200 H 130" stroke="#E3E3DC" strokeWidth={8} />
    <path d="M-120 -330 Q 0 -340 120 -330" fill="none" stroke="#fff" strokeWidth={10} opacity={0.6} />
  </g>
);
// modern open dishwasher: a rack of the same blue-and-gold china (the loop pushes into one plate). Origin = floor centre
export const DWModern: React.FC<{ x: number; y: number; id: string }> = ({ x, y, id }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><linearGradient id={`ss-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8C9499" /><stop offset="0.4" stopColor="#D9DEE0" /><stop offset="1" stopColor="#9AA2A6" /></linearGradient></defs>
    <rect x={-360} y={-760} width={720} height={760} fill="#2A2E33" {...O(8)} />
    <rect x={-330} y={-730} width={660} height={500} fill="#3A4046" />
    {[0, 1, 2, 3, 4, 5].map((i) => <Plate key={i} x={-250 + i * 100} y={-470} r={150} id={`dm-${id}${i}`} />)}
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-320 + i * 50} y1={-640} x2={-320 + i * 50} y2={-300} stroke="#C9D0D3" strokeWidth={5} />)}
    <rect x={-340} y={-320} width={680} height={20} rx={8} fill="#C9D0D3" {...O(4)} />
    <path d="M-360 0 L -420 260 H 420 L 360 0 Z" fill={`url(#ss-${id})`} {...O(8)} />
    <rect x={-120} y={140} width={240} height={26} rx={12} fill="#5C6468" {...O(4)} />
  </g>
);
