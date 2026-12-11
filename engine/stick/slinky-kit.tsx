// Stickbelievable Short #13 props: Richard & Betty James and the Slinky (Philadelphia, 1943-1945; Hollidaysburg, 1960-1998).
// Kit rules v2 (see saccharin-kit.tsx): material gradient, shadow side, hard highlight, contact shadow, 5 px outline.
// The hero object is the spring itself: rings drawn perpendicular to a curved axis, dark "blue-black" steel with a bright
// highlight on every coil (the 1945 Slinky: 98 coils of blue-black Swedish steel, 2.5 in tall; we draw ~46 rings).
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { lw, WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat } from "./saccharin-kit";

export { WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat, lw };
export const STEEL = "#6E7884", STEEL_L = "#DDE4EA", STEEL_D = "#3A424C", NAVY = "#3E4A5A", GIMBEL = "#7A1E2A";
type P = [number, number];
const D = Math.PI / 180;

// ---------- the Slinky ----------
// axis = quadratic curve from `a` (the end on the ground) to the free end `b`, bowed upward by `bulge` px.
const curve = (a: P, b: P, bulge: number) => {
  const m: P = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  let nx = dy / L, ny = -dx / L; if (ny > 0) { nx = -nx; ny = -ny; }
  const c: P = [m[0] + nx * bulge, m[1] + ny * bulge];
  return (s: number): [P, number] => { const p: P = [(1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * c[0] + s * s * b[0], (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * c[1] + s * s * b[1]];
    const tx = 2 * (1 - s) * (c[0] - a[0]) + 2 * s * (b[0] - c[0]), ty = 2 * (1 - s) * (c[1] - a[1]) + 2 * s * (b[1] - c[1]);
    return [p, Math.atan2(ty, tx) / D]; };
};
export const Coil: React.FC<{ a: P; b: P; bulge?: number; r?: number; n?: number; id: string; s?: number }> = ({ a, b, bulge = 0, r = 34, n = 24, id, s = 1 }) => {
  const f = curve(a, b, bulge);
  const rings = Array.from({ length: n }).map((_, i) => f(i / (n - 1)));
  const w = Math.max(3, r * 0.1), circ = Math.PI * 2 * r;
  // back halves first (darker), then front halves with a bright highlight: reads as a see-through metal coil, not a tube
  const half = (p: P, ang: number, front: boolean) => { const rx = r * 0.32, sg = front ? 1 : 0;
    return `M${p[0]} ${p[1] - r} A ${rx} ${r} 0 0 ${sg} ${p[0]} ${p[1] + r}`; };
  return (
    <g>
      {rings.map(([p, ang], i) => <g key={`b${i}`} transform={`rotate(${ang} ${p[0]} ${p[1]})`}>
        <path d={half(p, ang, false)} fill="none" stroke="#2A2E34" strokeWidth={w + 3} /><path d={half(p, ang, false)} fill="none" stroke="#7E8892" strokeWidth={w} /></g>)}
      {rings.map(([p, ang], i) => <g key={`f${i}`} transform={`rotate(${ang} ${p[0]} ${p[1]})`}>
        <path d={half(p, ang, true)} fill="none" stroke="#2A2E34" strokeWidth={w + 3} /><path d={half(p, ang, true)} fill="none" stroke="#C3CCD5" strokeWidth={w} />
        <path d={half(p, ang, true)} fill="none" stroke="#FFFFFF" strokeWidth={w * 0.45} strokeDasharray={`${circ * 0.1} ${circ}`} strokeDashoffset={-circ * 0.06} strokeLinecap="round" opacity={0.9} /></g>)}
    </g>
  );
};
// one walking step from `a` (higher) to `b` (lower). k in 0..2: 0..1 the free end goes up and over from the stack on a down to b,
// 1..2 the back end peels off a and lands on top of the new stack at b.
export const SlinkyWalk: React.FC<{ a: P; b: P; k: number; id: string; stack?: number; r?: number; s?: number }> = ({ a, b, k, id, stack = 90, r = 34, s = 1 }) => {
  const kk = Math.max(0, Math.min(2, k));
  const dA = Math.atan2(b[1] - a[1], b[0] - a[0]), dB = Math.atan2(a[1] - b[1], a[0] - b[0]), dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let base: P, free: P, q: number;
  if (kk <= 1) { q = kk; base = a; const th = -90 * D + (dA + 90 * D) * q, rr = stack + (dist - stack) * q; free = [a[0] + Math.cos(th) * rr, a[1] + Math.sin(th) * rr]; }
  else { q = kk - 1; base = b; const th = dB + (-90 * D - dB) * q, rr = dist + (stack - dist) * q; free = [b[0] + Math.cos(th) * rr, b[1] + Math.sin(th) * rr]; }
  const len = Math.hypot(free[0] - base[0], free[1] - base[1]);
  const bulge = len * (0.18 + 0.42 * Math.sin(Math.PI * q));
  return <g><ContactShadow x={base[0]} y={base[1] + 4} rx={r * 1.6} id={`${id}-cs`} op={0.4} /><Coil a={base} b={free} bulge={bulge} r={r} id={id} s={s} /></g>;
};
// a Slinky standing still as a compressed stack (origin = bottom centre): a silver cylinder with ring lines and the hole on top
export const SlinkyStack: React.FC<{ x: number; y: number; h?: number; r?: number; id: string; s?: number; tilt?: number }> = ({ x, y, h = 70, r = 34, id, tilt = 0 }) => {
  const ry = r * 0.32, n = Math.max(5, Math.round(h / 7));
  return (
    <g>
      <ContactShadow x={x} y={y + 4} rx={r * 1.5} id={`${id}-cs`} op={0.4} />
      <g transform={`rotate(${tilt} ${x} ${y})`}>
        <defs><linearGradient id={`${id}-sg`} x1="0" x2="1"><stop offset="0" stopColor="#6E7884" /><stop offset="0.35" stopColor="#E8EEF2" /><stop offset="0.55" stopColor="#B8C2CC" /><stop offset="1" stopColor="#5A646E" /></linearGradient></defs>
        <path d={`M${x - r} ${y - h} V ${y} A ${r} ${ry} 0 0 0 ${x + r} ${y} V ${y - h} Z`} fill={`url(#${id}-sg)`} stroke="#22262C" strokeWidth={4} strokeLinejoin="round" />
        {Array.from({ length: n }).map((_, i) => { const yy = y - h + (i + 0.5) * (h / n); return <path key={i} d={`M${x - r} ${yy} A ${r} ${ry} 0 0 0 ${x + r} ${yy}`} fill="none" stroke="#3A424C" strokeWidth={2.2} opacity={0.75} />; })}
        <ellipse cx={x} cy={y - h} rx={r} ry={ry} fill="#C9D2DA" stroke="#22262C" strokeWidth={4} />
        <ellipse cx={x} cy={y - h} rx={r * 0.62} ry={ry * 0.62} fill="#3A3A3E" stroke="#22262C" strokeWidth={2.5} />
        <path d={`M${x - r * 0.8} ${y - h - ry * 0.4} A ${r} ${ry} 0 0 1 ${x - r * 0.1} ${y - h - ry * 0.95}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} strokeLinecap="round" />
      </g>
    </g>
  );
};
// a Slinky tumbling across a floor, end over end (k grows 0..n steps; one step = `step` px to the right)
export const SlinkyTumble: React.FC<{ x: number; y: number; k: number; step?: number; id: string; r?: number; s?: number }> = ({ x, y, k, step = 150, id, r = 34, s = 1 }) => {
  const i = Math.floor(k / 2), f = k - i * 2;
  return <SlinkyWalk a={[x + i * step, y]} b={[x + (i + 1) * step, y]} k={f} id={id} stack={80} r={r} s={s} />;
};

// ---------- stairs (origin = top of the top step's front edge; steps go down to the right) ----------
export const STEP_W = 170, STEP_H = 95;
export const stepTop = (x: number, y: number, i: number): P => [x + i * STEP_W + STEP_W * 0.45, y + i * STEP_H];
export const Stairs: React.FC<{ x: number; y: number; n: number; id: string; c?: string; carpet?: string }> = ({ x, y, n, id, c = "#8A5A3A", carpet }) => (
  <g>
    <Mat id={`${id}-st`} c={c} v hi={1.25} lo={0.8} />
    {Array.from({ length: n }).map((_, i) => { const sx = x - STEP_W * 0.2 + i * STEP_W, sy = y + i * STEP_H;
      return <g key={i}>
        <rect x={sx} y={sy} width={2000} height={STEP_H} fill={shadeOf(c, 0.72)} stroke={INK} strokeWidth={5} />
        <rect x={sx - 14} y={sy - 18} width={2000} height={24} rx={6} fill={`url(#${id}-st)`} stroke={INK} strokeWidth={5} />
        {carpet && <rect x={sx + 40} y={sy - 16} width={2000} height={STEP_H + 10} fill={carpet} opacity={0.9} />}
        <path d={`M${sx - 6} ${sy - 12} H ${sx + 2000}`} stroke="#fff" strokeWidth={4} opacity={0.25} />
      </g>; })}
  </g>
);

// ---------- 1943: the engineer's bench (a gimballed ship's instrument on test springs) ----------
export const Instrument: React.FC<{ x: number; y: number; s: number; id: string; t?: number; rock?: number }> = ({ x, y, s, id, t = 0, rock = 1 }) => {
  const L = lw(s), a = Math.sin(t * 0.18) * 8 * rock;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ContactShadow x={0} y={4} rx={190} id={`${id}-is`} op={0.35} />
      <Mat id={`${id}-ib`} c={BRASS} hi={1.4} lo={0.6} />
      <rect x={-170} y={-30} width={340} height={30} rx={6} fill={WOOD_D} stroke={INK} strokeWidth={L} />
      {[-150, 150].map((px) => <g key={px}><rect x={px - 10} y={-300} width={20} height={270} fill={`url(#${id}-ib)`} stroke={INK} strokeWidth={L * 0.8} /></g>)}
      {[-1, 1].map((sd) => <g key={sd}>{Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={sd * 112} cy={-250 + i * 9} rx={14} ry={4} fill="none" stroke={STEEL_D} strokeWidth={3} />)}</g>)}
      <g transform={`translate(0 -170) rotate(${a})`}>
        <ellipse cx={0} cy={0} rx={100} ry={100} fill="none" stroke={INK} strokeWidth={L * 3.2} /><ellipse cx={0} cy={0} rx={100} ry={100} fill="none" stroke={`url(#${id}-ib)`} strokeWidth={L * 1.8} />
        <g transform={`rotate(${-a * 1.6})`}><circle r={70} fill="#F4EEDF" stroke={INK} strokeWidth={L} /><circle r={58} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 -58 V -48`} transform={`rotate(${i * 30})`} stroke={INK} strokeWidth={3} />)}
          <path d="M0 -44 L 8 0 L 0 44 L -8 0 Z" fill={RED} stroke={INK} strokeWidth={2.5} /><circle r={7} fill={BRASS} stroke={INK} strokeWidth={2} />
          <path d="M-46 -40 Q -20 -60 12 -60" fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" /></g>
      </g>
      <path d="M-112 -210 L -100 -170 M112 -210 L 100 -170" stroke={STEEL_D} strokeWidth={5} />
    </g>
  );
};
export const Shipyard: React.FC<{ id: string; t?: number }> = ({ id, t = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#C9D3DA" />
    <rect x={-300} y={900} width={1700} height={700} fill="#7E8C96" />
    <path d="M-100 900 L 60 780 H 840 L 900 700 H 1000 L 1040 780 H 1200 L 1300 900 Z" fill={NAVY} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={380} y={620} width={160} height={160} fill={shadeOf(NAVY, 1.2)} stroke={INK} strokeWidth={5} /><rect x={430} y={520} width={50} height={100} fill={NAVY} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 360} 0 V 760 M${200 + i * 360} 40 H ${420 + i * 360}`} stroke="#4A4A52" strokeWidth={14} />)}
    {Array.from({ length: 5 }).map((_, i) => { const k = (t * 0.01 + i / 5) % 1; return <circle key={i} cx={470 + k * 200} cy={500 - k * 400} r={30 + k * 60} fill="#E9EDF0" opacity={(1 - k) * 0.5} />; })}
  </g>
);
export const Workroom: React.FC<{ id: string; t?: number }> = ({ id, t = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#B9B3A3" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-300 + i * 150} -300 V 2300`} stroke="#ADA696" strokeWidth={6} />)}
    <g transform="translate(560 -40)"><rect x={0} y={0} width={460} height={620} fill="#C9D3DA" stroke={INK} strokeWidth={6} />
      <svg x={0} y={0} width={460} height={620} viewBox="-300 300 1700 1300"><Shipyard id={`${id}-sy`} t={t} /></svg>
      <path d="M230 0 V 620 M0 310 H 460" stroke={WOOD_D} strokeWidth={16} /><rect x={-20} y={606} width={500} height={30} fill={WOOD} stroke={INK} strokeWidth={5} /></g>
    {/* shelf with springs and tins */}
    <rect x={-300} y={420} width={760} height={26} fill={WOOD} stroke={INK} strokeWidth={5} />
    {[-160, 0, 160, 300].map((sx, i) => <g key={i}>{i % 2 ? <rect x={sx - 50} y={330} width={100} height={90} rx={8} fill={["#5A6A4A", "#7A3A2A"][i % 2]} stroke={INK} strokeWidth={5} />
      : <SlinkyStack x={sx} y={420} h={50} r={26} id={`${id}-sh${i}`} />}</g>)}
    {/* blueprint on the wall */}
    <g transform="translate(-120 620) rotate(-3)"><rect x={0} y={0} width={420} height={300} fill="#2E5A8A" stroke={INK} strokeWidth={5} />
      <circle cx={210} cy={150} r={90} fill="none" stroke="#DDE8F4" strokeWidth={4} /><path d="M60 150 H 360 M210 40 V 260" stroke="#DDE8F4" strokeWidth={3} strokeDasharray="10 8" />
      {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={100} cy={70 + i * 20} rx={26} ry={7} fill="none" stroke="#DDE8F4" strokeWidth={3} />)}</g>
  </g>
);
export const Floor: React.FC<{ y: number; id: string; c?: string }> = ({ y, id, c = "#9A7250" }) => (
  <g>
    <Mat id={`${id}-fl`} c={c} v hi={1.15} lo={0.75} />
    <rect x={-300} y={y} width={1700} height={1400} fill={`url(#${id}-fl)`} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-300 ${y + 10 + i * i * 12} H 1400`} stroke={shadeOf(c, 0.75)} strokeWidth={4} />)}
    <path d={`M-300 ${y} H 1400`} stroke={INK} strokeWidth={6} />
  </g>
);
export const Bench2: React.FC<{ top: number; id: string; x0?: number; x1?: number }> = ({ top, id, x0 = -300, x1 = 1400 }) => (
  <g>
    <Mat id={`${id}-bt`} c="#7A5A3A" v hi={1.25} lo={0.75} />
    <rect x={x0} y={top} width={x1 - x0} height={40} fill={`url(#${id}-bt)`} stroke={INK} strokeWidth={6} />
    <path d={`M${x0} ${top + 8} H ${x1}`} stroke="#fff" strokeWidth={4} opacity={0.22} />
    <rect x={x0} y={top + 40} width={x1 - x0} height={1400} fill="#5E4630" />
    <rect x={x0} y={top + 40} width={x1 - x0} height={36} fill="#000" opacity={0.25} />
  </g>
);

// ---------- 1944: the dictionary ----------
export const Dictionary: React.FC<{ x: number; y: number; s: number; id: string; k?: number; rot?: number }> = ({ x, y, s, id, k = 1, rot = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-330 40 Q 0 70 330 40 V 70 Q 0 100 -330 70 Z" fill="#5A2E22" stroke={INK} strokeWidth={L} />
      <Mat id={`${id}-dp`} c="#F2EAD6" hi={1.04} lo={0.88} />
      <path d="M0 -10 Q -160 -50 -320 -20 V 50 Q -160 20 0 60 Z" fill={`url(#${id}-dp)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M0 -10 Q 160 -50 320 -20 V 50 Q 160 20 0 60 Z" fill={`url(#${id}-dp)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <g transform="translate(0 -300)">
        <path d="M0 0 Q -160 -40 -320 -10 V 300 Q -160 270 0 310 Z" fill="#F6EFDC" stroke={INK} strokeWidth={L} />
        <path d="M0 0 Q 160 -40 320 -10 V 300 Q 160 270 0 310 Z" fill="#F6EFDC" stroke={INK} strokeWidth={L} />
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-290 ${30 + i * 36} H ${-40 - (i % 3) * 30}`} stroke={INK} strokeWidth={6} opacity={0.15} />)}
        {Array.from({ length: 7 }).map((_, i) => i === 3 ? null : <path key={i} d={`M40 ${30 + i * 36} H ${290 - (i % 2) * 40}`} stroke={INK} strokeWidth={6} opacity={0.15} />)}
        <g opacity={k}><rect x={34} y={122} width={262} height={42} rx={6} fill="#FFE27A" opacity={0.8} />
          <Tx x={44} y={152} size={30} w={900} a="start">slink·y</Tx><Tx x={170} y={152} size={20} w={500} a="start">(adj.) smooth, sinuous</Tx></g>
        <Tx x={-160} y={290} size={18} w={700}>SLINK</Tx><Tx x={160} y={290} size={18} w={700}>SLIP</Tx>
      </g>
    </g>
  );
};
// ---------- 1945: Gimbels toy counter, the ramp demo, the till ----------
export const StoreWall: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9D9B8" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-280 + i * 200} y={-300} width={34} height={2600} fill="#D9C7A0" />)}
    <rect x={-300} y={880} width={1700} height={120} fill={GIMBEL} stroke={INK} strokeWidth={6} />
    <Tx x={540} y={970} size={84} w={900} c="#F4E4C0" ls={14}>GIMBELS</Tx>
    {Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`translate(${-200 + i * 220} 1030)`}><path d="M0 0 V 40" stroke={BRASS} strokeWidth={5} /><circle cx={0} cy={60} r={26} fill="#FFF2C8" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={60} r={70} fill="#FFE9A8" opacity={0.25} /></g>)}
    {[[-120, 1180, "#C8402E"], [120, 1220, "#3E6B8A"], [980, 1180, "#5A8A3E"], [1180, 1220, "#C9A24A"]].map(([bx, by, c], i) => <g key={i} transform={`translate(${bx} ${by})`}>
      <rect x={-70} y={0} width={140} height={110} rx={6} fill={c as string} stroke={INK} strokeWidth={5} /><path d="M-70 40 H 70 M0 0 V 110" stroke="#F4E4C0" strokeWidth={10} /></g>)}
  </g>
);
export const Counter: React.FC<{ top: number; id: string; x0?: number; x1?: number }> = ({ top, id, x0 = -300, x1 = 1400 }) => (
  <g>
    <Mat id={`${id}-ct`} c="#6E3A2A" v hi={1.3} lo={0.75} />
    <rect x={x0} y={top} width={x1 - x0} height={44} fill={`url(#${id}-ct)`} stroke={INK} strokeWidth={6} />
    <path d={`M${x0} ${top + 8} H ${x1}`} stroke="#fff" strokeWidth={5} opacity={0.3} />
    <rect x={x0} y={top + 44} width={x1 - x0} height={1400} fill="#5A2E22" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={x0 + 60 + i * 300} y={top + 90} width={240} height={420} rx={8} fill="#BFD6DE" opacity={0.35} stroke={INK} strokeWidth={5} />)}
  </g>
);
export const PriceCard: React.FC<{ x: number; y: number; s: number; text: string; id: string; rot?: number }> = ({ x, y, s, text, id, rot = -6 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 V 70" stroke={INK} strokeWidth={L} /><rect x={-90} y={-110} width={180} height={110} rx={8} fill={PAPERC} stroke={INK} strokeWidth={L} />
    <rect x={-80} y={-100} width={160} height={90} rx={4} fill="none" stroke={RED} strokeWidth={3} /><Tx x={0} y={-36} size={56} w={900} c={RED}>{text}</Tx></g>;
};
export const Ramp: React.FC<{ x0: number; y0: number; x1: number; y1: number; id: string; steps?: number }> = ({ x0, y0, x1, y1, id, steps = 5 }) => {
  const sx = (x1 - x0) / steps, sy = (y1 - y0) / steps;
  return (
    <g>
      <Mat id={`${id}-rp`} c="#D9B07A" v hi={1.2} lo={0.8} />
      <path d={`M${x0 - 40} ${y0} ${Array.from({ length: steps }).map((_, i) => `H ${x0 + (i + 1) * sx} V ${y0 + (i + 1) * sy}`).join(" ")} H ${x1 + 60} V ${y1 + 100} H ${x0 - 40} Z`} fill={`url(#${id}-rp)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({ length: steps }).map((_, i) => <path key={i} d={`M${x0 + i * sx - (i ? 0 : 40)} ${y0 + i * sy + 6} H ${x0 + (i + 1) * sx}`} stroke="#fff" strokeWidth={5} opacity={0.35} />)}
    </g>
  );
};
export const Till: React.FC<{ x: number; y: number; s: number; id: string; open?: number }> = ({ x, y, s, id, open = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={200} id={`${id}-ts`} op={0.35} />
    <Mat id={`${id}-tm`} c={BRASS} hi={1.45} lo={0.6} />
    <rect x={-170} y={-60 + open * 0} width={340} height={60} fill={WOOD_D} stroke={INK} strokeWidth={L} />
    <rect x={-150} y={-36} width={300} height={40} fill="#3A2A1E" stroke={INK} strokeWidth={L * 0.6} transform={`translate(0 ${open * 46})`} />
    <path d="M-150 -60 L -130 -300 H 130 L 150 -60 Z" fill={`url(#${id}-tm)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => <circle key={`${r}${c}`} cx={-96 + c * 48} cy={-110 - r * 46} r={16} fill="#F4EEDF" stroke={INK} strokeWidth={3} />))}
    <rect x={-100} y={-380} width={200} height={80} rx={6} fill={`url(#${id}-tm)`} stroke={INK} strokeWidth={L} /><rect x={-80} y={-366} width={160} height={52} fill="#1E1E1E" />
    <Tx x={0} y={-326} size={40} w={900} c="#FFF2C0">$1.00</Tx>
  </g>;
};
// ---------- 1960: the suitcase, the bills, the factory ----------
export const Suitcase: React.FC<{ x: number; y: number; s: number; id: string; rot?: number }> = ({ x, y, s, id, rot = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Mat id={`${id}-sc`} c="#8A5A3A" hi={1.25} lo={0.7} />
    <path d="M-40 -150 V -180 Q -40 -196 -24 -196 H 24 Q 40 -196 40 -180 V -150" fill="none" stroke={INK} strokeWidth={L * 2.4} /><path d="M-40 -150 V -180 Q -40 -196 -24 -196 H 24 Q 40 -196 40 -180 V -150" fill="none" stroke="#3A2A1E" strokeWidth={L * 1.2} />
    <rect x={-150} y={-150} width={300} height={170} rx={14} fill={`url(#${id}-sc)`} stroke={INK} strokeWidth={L} />
    {[-110, 110].map((bx) => <rect key={bx} x={bx - 14} y={-150} width={28} height={170} fill="#5A3A22" stroke={INK} strokeWidth={L * 0.5} />)}
    <rect x={-60} y={-90} width={120} height={56} rx={4} fill={PAPERC} stroke={INK} strokeWidth={L * 0.6} /><Tx x={0} y={-52} size={28} w={900}>BOLIVIA</Tx>
  </g>;
};
export const Bills: React.FC<{ x: number; y: number; s: number; id: string; n?: number }> = ({ x, y, s, id, n = 6 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${(rnd(i) - 0.5) * 60} ${-i * 22}) rotate(${(rnd(i + 3) - 0.5) * 20})`}>
      <rect x={-120} y={-80} width={240} height={160} fill="#F6EFDD" stroke={INK} strokeWidth={L * 0.7} />
      {[0, 1, 2].map((j) => <path key={j} d={`M-90 ${-40 + j * 26} H ${60 - j * 20}`} stroke={INK} strokeWidth={5} opacity={0.18} />)}
      {i === n - 1 && <g transform="rotate(-12)"><rect x={-100} y={-6} width={200} height={56} fill="none" stroke={RED} strokeWidth={7} /><Tx x={0} y={36} size={34} w={900} c={RED}>PAST DUE</Tx></g>}</g>)}
  </g>;
};
export const JamesFactory: React.FC<{ x: number; y: number; s: number; id: string; t?: number }> = ({ x, y, s, id, t = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-br`} c="#A8573E" v hi={1.15} lo={0.8} />
    <rect x={430} y={-640} width={70} height={300} fill="#7A3A2A" stroke={INK} strokeWidth={L} />
    {Array.from({ length: 5 }).map((_, i) => { const k = (t * 0.012 + i / 5) % 1; return <circle key={i} cx={465 + k * 120} cy={-660 - k * 360} r={26 + k * 50} fill="#D9D4CC" opacity={(1 - k) * 0.6} />; })}
    <rect x={0} y={-400} width={620} height={400} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
    <path d="M-20 -400 L 310 -520 L 640 -400 Z" fill="#6A3A2A" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    <rect x={90} y={-370} width={440} height={70} fill={PAPERC} stroke={INK} strokeWidth={L * 0.7} /><Tx x={310} y={-322} size={38} w={900}>JAMES INDUSTRIES</Tx>
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={50 + i * 140} y={-260} width={100} height={150} rx={50} fill="#F4DFA0" stroke={INK} strokeWidth={L * 0.7} /><path d={`M${100 + i * 140} -260 V -110 M${50 + i * 140} -180 H ${150 + i * 140}`} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={250} y={-90} width={120} height={90} fill="#5A3A22" stroke={INK} strokeWidth={L * 0.7} />
  </g>;
};
export const Ledger: React.FC<{ x: number; y: number; s: number; id: string; k?: number }> = ({ x, y, s, id, k = 1 }) => {
  const L = lw(s);
  const pts = [[-200, 120], [-120, 90], [-40, 100], [40, 30], [120, -20], [200, -90]].map(([px, py], i) => [px, 120 + (py - 120) * Math.min(1, Math.max(0, k * 6 - i))]);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-270} y={-200} width={540} height={400} fill="#F6EFDD" stroke={INK} strokeWidth={L} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-240 ${-150 + i * 40} H 240`} stroke="#9FB6D0" strokeWidth={2} />)}
    <Tx x={0} y={-160} size={30} w={900}>JAMES INDUSTRIES</Tx>
    <path d={`M${pts.map((p) => p.join(" ")).join(" L")}`} fill="none" stroke="#2E7A3E" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </g>;
};
