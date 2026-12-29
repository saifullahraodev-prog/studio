// Day 16 set dressing that makes the world feel alive (owner 2026-12-28: "add animals, more objects, more natural").
// Animals idle on their own clock f (30 fps units): pigeons peck, ducks bob, the dog's tail wags, birds flap, a cat breathes,
// a squirrel flicks its tail, butterflies flutter, fish swim. Objects get a body colour, a darker shade side and a soft
// highlight, and a contact shadow where they touch the ground (owner: "make objects more natural").
// No red anywhere (kept for the bike's grips).
import React from "react";
import { ink, Contact } from "./day01-sets";

const INK = "#121416";
const sn = (x: number) => Math.sin(x);

/** soft form light on any box-like object: highlight top-left, shade bottom-right */
export const ShadeBox: React.FC<{ x: number; y: number; w: number; h: number; rx?: number; id: string; k?: number }> = ({ x, y, w, h, rx = 0, id, k = 1 }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.22 * k} /><stop offset="0.45" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.22 * k} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={`url(#${id})`} /></g>
);

/** a pigeon on the ground, pecking now and then (s ~1 = 0.3 m long at person scale 1) */
export const Pigeon16: React.FC<{ x: number; y: number; f: number; s?: number; flip?: boolean; ph?: number }> = ({ x, y, f, s = 1, flip, ph = 0 }) => {
  const u = ((f + ph * 37) % 70) / 70, peck = u > 0.78 ? Math.sin(((u - 0.78) / 0.22) * Math.PI) : 0, step = Math.floor((f + ph * 37) / 70) % 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={0} rx={26} ry={5} fill="#000" opacity={0.18} />
      <path d={`M-6,-4 L-8,0 M6,-4 L${4 + step * 4},0`} stroke="#d88a6a" strokeWidth={3} strokeLinecap="round" />
      <path d="M-34,-26 Q-10,-50 18,-34 Q26,-20 10,-8 Q-14,-2 -34,-26 Z" fill="#8d96a3" {...ink(3)} />
      <path d="M-34,-26 L-50,-22 L-36,-18 Z" fill="#5f6874" {...ink(2)} />
      <path d="M-20,-30 Q-4,-38 8,-26" stroke="#5f6874" strokeWidth={4} fill="none" />
      <g transform={`rotate(${peck * 55} 12 -30)`}>
        <path d="M8,-32 Q14,-50 26,-48 Q34,-44 30,-34 Q22,-28 8,-32 Z" fill="#7d8794" {...ink(3)} />
        <path d="M14,-34 Q22,-30 28,-36" stroke="#6fb59a" strokeWidth={4} fill="none" />
        <circle cx={26} cy={-43} r={2.6} fill={INK} /><path d="M32,-42 L40,-40 L32,-38 Z" fill="#e8c9a0" />
      </g>
    </g>
  );
};
/** a duck floating (side), bobbing on the water */
export const Duck16: React.FC<{ x: number; y: number; f: number; s?: number; flip?: boolean; ph?: number; drake?: boolean }> = ({ x, y, f, s = 1, flip, ph = 0, drake = true }) => {
  const b = sn(f * 0.09 + ph) * 3, r = sn(f * 0.07 + ph) * 3;
  return (
    <g transform={`translate(${x} ${y + b}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-46,-4 Q-50,-34 -10,-36 Q30,-36 40,-12 Q30,4 -46,-4 Z" fill={drake ? "#c9b58f" : "#b99568"} {...ink(3)} />
      <path d="M-30,-22 Q-6,-32 16,-20" stroke={drake ? "#8f7f60" : "#8a6a46"} strokeWidth={5} fill="none" />
      <path d="M22,-24 Q18,-58 36,-62 Q52,-62 50,-46 Q48,-34 36,-28 Z" fill={drake ? "#3f8f5a" : "#b99568"} {...ink(3)} />
      <circle cx={42} cy={-50} r={2.8} fill={INK} /><path d="M50,-50 L66,-46 L50,-42 Z" fill="#f2b33d" {...ink(2)} />
      {drake && <path d="M26,-30 Q34,-26 42,-30" stroke="#fff" strokeWidth={3} fill="none" />}
      <path d="M-60,0 Q0,6 50,0" stroke="#fff" strokeWidth={3} opacity={0.6} fill="none" />
    </g>
  );
};
/** a dog sitting (side), tail wagging, ears twitch; `c` coat colour */
export const Dog16: React.FC<{ x: number; y: number; f: number; s?: number; flip?: boolean; c?: string }> = ({ x, y, f, s = 1, flip, c = "#d9a35e" }) => {
  const wag = sn(f * 0.5) * 22, ear = sn(f * 0.05) > 0.95 ? 10 : 0, br = 1 + sn(f * 0.12) * 0.015;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Contact x={0} y={0} w={170} o={0.4} />
      <g transform={`rotate(${wag} -52 -48)`}><path d="M-52,-48 Q-96,-60 -100,-104" stroke={INK} strokeWidth={22} strokeLinecap="round" fill="none" /><path d="M-52,-48 Q-96,-60 -100,-104" stroke={c} strokeWidth={15} strokeLinecap="round" fill="none" /></g>
      <g transform={`scale(1 ${br})`}>
        <path d="M-60,0 Q-74,-60 -40,-100 Q-6,-130 26,-104 Q40,-70 30,0 Z" fill={c} {...ink(4)} />
        <path d="M-10,-100 Q0,-50 8,0" stroke="#000" strokeWidth={10} opacity={0.1} fill="none" />
        <path d="M2,0 L6,-60 M24,0 L26,-60" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M2,0 L6,-60 M24,0 L26,-60" stroke={c} strokeWidth={11} strokeLinecap="round" />
        <path d="M4,-110 Q6,-160 46,-162 Q86,-160 92,-130 Q96,-108 70,-104 Q30,-96 4,-110 Z" fill={c} {...ink(4)} />
        <ellipse cx={92} cy={-132} rx={9} ry={7} fill={INK} /><circle cx={58} cy={-140} r={5} fill={INK} /><circle cx={60} cy={-142} r={1.6} fill="#fff" />
        <path d="M64,-114 Q76,-108 86,-114" stroke={INK} strokeWidth={3} fill="none" />
        <g transform={`rotate(${-ear} 26 -156)`}><path d="M20,-156 Q4,-170 2,-128 Q14,-126 32,-150 Z" fill="#a8743e" {...ink(3)} /></g>
        <path d="M8,-108 Q30,-96 50,-104" stroke="#3f7fc8" strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
/** a cat: sitting (tail curls, slow blink) or curled up asleep (breathing) */
export const Cat16: React.FC<{ x: number; y: number; f: number; s?: number; flip?: boolean; c?: string; sleep?: boolean }> = ({ x, y, f, s = 1, flip, c = "#e0a35a", sleep }) => {
  const tail = sn(f * 0.06) * 14, blink = (f % 150) < 5, br = 1 + sn(f * 0.1) * 0.03;
  if (sleep) return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * br})`}>
      <Contact x={0} y={0} w={150} o={0.35} />
      <path d="M-70,0 Q-76,-56 -10,-60 Q60,-62 70,-14 Q72,0 -70,0 Z" fill={c} {...ink(4)} />
      <path d="M-40,-40 Q-30,-30 -20,-40 M-6,-48 Q4,-38 14,-48 M24,-44 Q32,-34 40,-42" stroke="#b97a3a" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M40,-4 Q70,-30 46,-50 Q26,-58 22,-30 Q24,-8 40,-4 Z" fill={c} {...ink(3)} />
      <path d="M30,-50 L26,-70 L42,-56 Z M46,-50 L56,-66 L58,-46 Z" fill={c} {...ink(3)} />
      <path d="M32,-34 q5,4 10,0 M44,-32 q4,4 8,0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M-70,-6 Q-40,10 20,-2" stroke={c} strokeWidth={14} strokeLinecap="round" fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Contact x={0} y={0} w={120} o={0.35} />
      <g transform={`rotate(${tail} -30 -10)`}><path d="M-30,-10 Q-80,-10 -70,-60" stroke={INK} strokeWidth={18} strokeLinecap="round" fill="none" /><path d="M-30,-10 Q-80,-10 -70,-60" stroke={c} strokeWidth={11} strokeLinecap="round" fill="none" /></g>
      <path d="M-40,0 Q-50,-80 0,-96 Q40,-90 36,0 Z" fill={c} {...ink(4)} />
      <path d="M-20,-60 q12,8 24,0 M-24,-36 q14,8 28,0" stroke="#b97a3a" strokeWidth={6} fill="none" />
      <path d="M-26,-100 Q-30,-150 6,-152 Q40,-150 36,-112 Q30,-94 -6,-94 Q-24,-96 -26,-100 Z" fill={c} {...ink(4)} />
      <path d="M-22,-136 L-24,-172 L0,-148 Z M14,-148 L36,-170 L34,-130 Z" fill={c} {...ink(3)} />
      {blink ? <path d="M-8,-128 q6,3 12,0 M14,-128 q6,3 12,0" stroke={INK} strokeWidth={3} fill="none" /> : <g><ellipse cx={-2} cy={-128} rx={5} ry={7} fill="#6fae55" /><ellipse cx={20} cy={-128} rx={5} ry={7} fill="#6fae55" /><path d="M-2,-133 L-2,-123 M20,-133 L20,-123" stroke={INK} strokeWidth={2.4} /></g>}
      <path d="M6,-116 l4,4 l4,-4 Z" fill="#e8a0a0" /><path d="M-30,-114 L-10,-112 M-30,-106 L-10,-108 M30,-114 L50,-116 M30,-108 L50,-106" stroke={INK} strokeWidth={1.5} />
    </g>
  );
};
/** a small bird flying (side "m" shape that flaps) */
export const Bird16: React.FC<{ x: number; y: number; f: number; s?: number; ph?: number; c?: string }> = ({ x, y, f, s = 1, ph = 0, c = "#3a4450" }) => {
  const w = sn(f * 0.6 + ph) * 18;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-30,${-w} Q-14,${-10 - w * 0.4} 0,0 Q14,${-10 - w * 0.4} 30,${-w}`} stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />;
};
/** a little flock crossing the sky: n birds, travelling with f */
export const Flock16: React.FC<{ x: number; y: number; f: number; n?: number; v?: number; s?: number; span?: number }> = ({ x, y, f, n = 5, v = 2.2, s = 1, span = 2600 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const xi = x + ((f * v + i * 70) % span) - span / 2 + i * 40, yi = y + Math.abs(i - (n - 1) / 2) * 34 + sn(f * 0.05 + i) * 8; return <Bird16 key={i} x={xi} y={yi} f={f} s={s * (0.8 + (i % 3) * 0.12)} ph={i * 1.3} />; })}</g>
);
/** a bird perched on a ledge / roof ridge / feeder, hops its head */
export const PerchBird16: React.FC<{ x: number; y: number; f: number; s?: number; flip?: boolean; c?: string; ph?: number }> = ({ x, y, f, s = 1, flip, c = "#6b8fb8", ph = 0 }) => {
  const look = (Math.floor((f + ph * 41) / 45) % 3) - 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-4,0 L-6,-8 M4,0 L4,-8" stroke="#8a6a46" strokeWidth={2.5} />
      <path d="M-24,-14 Q-16,-36 8,-34 Q22,-26 14,-12 Q-2,-4 -24,-14 Z" fill={c} {...ink(2.5)} />
      <path d="M-24,-16 L-38,-10 L-24,-10 Z" fill={c} {...ink(2)} />
      <g transform={`rotate(${look * 14} 8 -34)`}><circle cx={10} cy={-38} r={11} fill={c} {...ink(2.5)} /><circle cx={14} cy={-40} r={2.2} fill={INK} /><path d="M20,-39 L28,-37 L20,-35 Z" fill="#e8b85a" /></g>
      <path d="M-6,-22 Q4,-14 14,-20" stroke="#fff" strokeWidth={3} opacity={0.5} fill="none" />
    </g>
  );
};
/** a squirrel on a tree trunk (side), tail flicks */
export const Squirrel16: React.FC<{ x: number; y: number; f: number; s?: number; flip?: boolean }> = ({ x, y, f, s = 1, flip }) => {
  const fl = sn(f * 0.25) > 0.8 ? 12 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g transform={`rotate(${fl} -10 10)`}><path d="M-10,10 Q-60,20 -56,-40 Q-50,-80 -20,-70 Q-40,-40 -10,-4 Z" fill="#b9753a" {...ink(3)} /></g>
      <path d="M-16,20 Q-24,-20 4,-30 Q24,-30 20,0 Q14,24 -16,20 Z" fill="#c9854a" {...ink(3)} />
      <circle cx={14} cy={-34} r={14} fill="#c9854a" {...ink(3)} /><path d="M8,-46 L10,-58 L18,-46 Z" fill="#c9854a" {...ink(2)} />
      <circle cx={20} cy={-36} r={2.4} fill={INK} /><path d="M2,-4 Q10,-2 14,-10" stroke="#f1dcc0" strokeWidth={6} fill="none" />
    </g>
  );
};
/** a butterfly fluttering along a small loop */
export const Butterfly16: React.FC<{ x: number; y: number; f: number; s?: number; c?: string; ph?: number }> = ({ x, y, f, s = 1, c = "#f4d35e", ph = 0 }) => {
  const k = Math.abs(sn(f * 0.7 + ph)), px = x + sn(f * 0.03 + ph) * 80, py = y + sn(f * 0.05 + ph * 2) * 40;
  return (
    <g transform={`translate(${px} ${py}) scale(${s})`}>
      <ellipse cx={-10 * k} cy={-8} rx={12 * k + 2} ry={14} fill={c} {...ink(2)} /><ellipse cx={10 * k} cy={-8} rx={12 * k + 2} ry={14} fill={c} {...ink(2)} />
      <ellipse cx={-8 * k} cy={10} rx={8 * k + 1} ry={9} fill={c} {...ink(2)} /><ellipse cx={8 * k} cy={10} rx={8 * k + 1} ry={9} fill={c} {...ink(2)} />
      <rect x={-2} y={-14} width={4} height={30} rx={2} fill={INK} />
    </g>
  );
};
/** a goldfish (orange-gold, not red) swimming in a tank: tx0..tx1 lane */
export const Fish16: React.FC<{ x0: number; x1: number; y: number; f: number; s?: number; ph?: number; c?: string }> = ({ x0, x1, y, f, s = 1, ph = 0, c = "#f2a23a" }) => {
  const span = x1 - x0, u = ((f * 1.2 + ph * 97) % (span * 2)), dir = u < span ? 1 : -1, x = dir > 0 ? x0 + u : x1 - (u - span), w = sn(f * 0.4 + ph) * 8;
  return (
    <g transform={`translate(${x} ${y + sn(f * 0.05 + ph) * 10}) scale(${dir * s} ${s})`}>
      <path d={`M-20,0 L-34,${-12 + w} L-34,${12 + w} Z`} fill={c} {...ink(2)} />
      <ellipse cx={0} cy={0} rx={22} ry={13} fill={c} {...ink(2)} /><circle cx={10} cy={-3} r={2.4} fill={INK} />
    </g>
  );
};

/* ---------------- objects (natural: body + shade + highlight + contact shadow) ---------------- */
export const Bin16: React.FC<{ x: number; y: number; s?: number; c?: string; id: string }> = ({ x, y, s = 1, c = "#4f7f5f", id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Contact x={0} y={0} w={130} o={0.4} />
    <path d="M-50,-170 L50,-170 L42,0 L-42,0 Z" fill={c} {...ink(4)} /><ShadeBox x={-50} y={-170} w={100} h={170} id={id} />
    <rect x={-58} y={-186} width={116} height={20} rx={8} fill="#3f6a4f" {...ink(3)} />{[-24, 0, 24].map((dx) => <line key={dx} x1={dx} y1={-150} x2={dx * 0.9} y2={-20} stroke="#3f6a4f" strokeWidth={4} />)}</g>
);
export const Planter16: React.FC<{ x: number; y: number; w?: number; id: string; f?: number; flowers?: string[] }> = ({ x, y, w = 260, id, f = 0, flowers = ["#f4d35e", "#fff8e8", "#b48ad8", "#7fb8e8"] }) => (
  <g transform={`translate(${x} ${y})`}><Contact x={0} y={0} w={w + 30} o={0.35} />
    {Array.from({ length: Math.round(w / 34) }).map((_, i) => { const px = -w / 2 + 20 + i * 34, sw = sn(f * 0.05 + i) * 3; return <g key={i}><path d={`M${px},-60 Q${px + sw},-90 ${px + sw * 2},-110`} stroke="#4f8a35" strokeWidth={5} fill="none" /><circle cx={px + sw * 2} cy={-114} r={12} fill={flowers[i % flowers.length]} {...ink(2)} /><circle cx={px + sw * 2} cy={-114} r={4} fill="#e8a83e" /></g>; })}
    <path d={`M${-w / 2},-70 L${w / 2},-70 L${w / 2 - 16},0 L${-w / 2 + 16},0 Z`} fill="#b9825a" {...ink(4)} /><ShadeBox x={-w / 2} y={-70} w={w} h={70} id={id} /></g>
);
export const PottedPlant16: React.FC<{ x: number; y: number; s?: number; id: string; f?: number }> = ({ x, y, s = 1, id, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Contact x={0} y={0} w={120} o={0.4} />
    {[-50, -28, -8, 12, 32, 52].map((a, i) => <path key={i} d={`M0,-90 Q${a * 0.6 + sn(f * 0.04 + i) * 2},${-170 - (i % 2) * 40} ${a * 1.5},${-220 - (i % 3) * 30}`} stroke={i % 2 ? "#4f8f45" : "#6fae55"} strokeWidth={16} fill="none" strokeLinecap="round" />)}
    <path d="M-50,-100 L50,-100 L38,0 L-38,0 Z" fill="#d08a5a" {...ink(4)} /><ShadeBox x={-50} y={-100} w={100} h={100} id={id} /><rect x={-56} y={-110} width={112} height={18} rx={6} fill="#b9764a" {...ink(3)} /></g>
);
export const Bike16: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = "#3f8fd6", flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Contact x={0} y={0} w={320} o={0.3} />
    {[-110, 110].map((cx) => <g key={cx}><circle cx={cx} cy={-70} r={66} fill="none" stroke={INK} strokeWidth={12} /><circle cx={cx} cy={-70} r={66} fill="none" stroke="#3a3f45" strokeWidth={7} /><circle cx={cx} cy={-70} r={8} fill="#9aa3aa" /></g>)}
    <path d="M-110,-70 L-30,-70 L40,-150 L-50,-150 Z M-30,-70 L-60,-170 M40,-150 L110,-70 M40,-150 L50,-190" stroke={c} strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-80,-176 L-36,-176" stroke="#2a2f35" strokeWidth={14} strokeLinecap="round" /><path d="M36,-196 L70,-192" stroke="#2a2f35" strokeWidth={10} strokeLinecap="round" /></g>
);
export const StreetLamp16: React.FC<{ x: number; y: number; h?: number; on?: boolean }> = ({ x, y, h = 900, on }) => (
  <g><Contact x={x} y={y} w={90} o={0.4} /><rect x={x - 10} y={y - h} width={20} height={h} fill="#3a4550" {...ink(3)} /><path d={`M${x},${y - h} Q${x + 10},${y - h - 60} ${x + 90},${y - h - 50}`} stroke="#3a4550" strokeWidth={14} fill="none" />
    <path d={`M${x + 60},${y - h - 56} L${x + 130},${y - h - 56} L${x + 116},${y - h - 30} L${x + 74},${y - h - 30} Z`} fill="#3a4550" {...ink(3)} /><ellipse cx={x + 95} cy={y - h - 28} rx={20} ry={7} fill={on ? "#fff3cf" : "#e8eef2"} /></g>
);
