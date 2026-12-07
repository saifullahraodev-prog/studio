// The Ship Guy #10 (Zheng He): ship kit. Side views, bow to the RIGHT, origin = middle of the waterline, hull length 1000 units
// for both ships (scale them at the call site so they compare honestly: e.g. 19 m caravel vs 70 m / 130 m treasure ship).
// Same rules as ships10: the ship sits IN the sea (clipped at the waterline), calm motion (tiny slow bob), soft reflection.
import React from "react";
import { INK } from "./art";

const sail = (x: number, top: number, bot: number, w: number, c: string, battens = 7, furl = 0) => {
  // a Chinese battened lug sail: a tall panel stiffened by bamboo battens; furl 0..1 folds it down like a fan
  const h = (bot - top) * (1 - furl * 0.85), t = bot - h;
  return (
    <g>
      <path d={`M${x - w * 0.42} ${t} Q ${x} ${t - 18} ${x + w * 0.58} ${t + 10} L ${x + w * 0.6} ${bot} Q ${x} ${bot + 10} ${x - w * 0.4} ${bot} Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: battens }).map((_, i) => { const y = t + ((i + 1) / (battens + 1)) * h; return <path key={i} d={`M${x - w * 0.41} ${y} Q ${x} ${y + 8} ${x + w * 0.59} ${y}`} stroke="#3a2a1a" strokeWidth={4} fill="none" opacity={0.75} />; })}
    </g>
  );
};

/** Ming treasure ship (baochuan): long, broad hull with a high square stern castle, a raised square bow with a painted eye,
 * a huge stern rudder, five to nine masts of battened lug sails (staggered), pennants. furl = sails lowered. */
export const TreasureShip: React.FC<{ t: number; masts?: number; furl?: number; sailC?: string; seed?: number; crew?: boolean; wake?: boolean; sea?: string }> = ({ t, masts = 7, furl = 0, sailC = "#b8573a", seed = 0, crew = true, wake = true }) => {
  const bob = Math.sin(t * 0.03 + seed) * 1.5, roll = Math.sin(t * 0.02 + seed) * 0.15;
  const id = `ts${seed}`;
  const hull = "M-500 -230 L -430 -230 Q -300 -150 0 -140 Q 330 -146 440 -200 L 520 -210 L 500 -100 Q 470 20 380 34 Q 0 60 -400 34 Q -480 10 -500 -60 Z";
  const xs = Array.from({ length: masts }, (_, i) => -380 + (i / Math.max(1, masts - 1)) * 800);
  const hts = xs.map((_, i) => (i === Math.floor(masts / 2) ? 1 : 0.6 + 0.35 * Math.sin((i / Math.max(1, masts - 1)) * Math.PI)));
  return (
    <g transform={`translate(0 ${bob}) rotate(${roll})`}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a3a24" /><stop offset="0.5" stopColor="#4a2a1c" /><stop offset="1" stopColor="#2a1a12" /></linearGradient>
        <clipPath id={`${id}c`}><rect x={-800} y={-1400} width={1600} height={1414} /></clipPath>
      </defs>
      <path d={hull} transform="translate(0 28) scale(1 -0.3)" fill="#2a1a12" opacity={0.18} />
      <g clipPath={`url(#${id}c)`}>
        {/* masts and sails (behind the bulwark) */}
        {xs.map((x, i) => { const top = -150 - 620 * hts[i]; return <g key={i}><line x1={x} y1={-140} x2={x} y2={top - 20} stroke="#4a3220" strokeWidth={9} />{sail(x, top, -190, 150 + hts[i] * 60, sailC, 7, furl)}<path d={`M${x} ${top - 20} l ${30 + Math.sin(t * 0.2 + i) * 8} 8 l -${30 + Math.sin(t * 0.2 + i) * 8} 10 Z`} fill={i % 2 ? "#e0b13a" : "#c8302a"} stroke={INK} strokeWidth={2} /></g>; })}
        {/* hull */}
        <path d={hull} fill={`url(#${id}g)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {[0.3, 0.5, 0.7].map((k, i) => <path key={i} d={`M-490 ${-200 + k * 230} Q 0 ${-120 + k * 170} 500 ${-180 + k * 220}`} stroke="#000" strokeWidth={3} fill="none" opacity={0.25} />)}
        <path d="M-430 -226 Q -300 -146 0 -136 Q 330 -142 440 -196" stroke="#e0b13a" strokeWidth={6} fill="none" />
        <path d="M-420 -200 Q -300 -128 0 -118 Q 330 -124 440 -174" stroke="#c8302a" strokeWidth={10} fill="none" />
        {/* stern castle with windows; bow with the painted eye */}
        <rect x={-500} y={-300} width={150} height={72} fill="#6a3424" stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((i) => <rect key={i} x={-486 + i * 46} y={-286} width={30} height={30} fill="#f0c860" opacity={0.8} stroke={INK} strokeWidth={3} />)}
        <path d="M-510 -300 L -340 -300 L -330 -316 L -520 -316 Z" fill="#3a1e14" stroke={INK} strokeWidth={4} />
        <g transform="translate(470 -150)"><ellipse rx={26} ry={18} fill="#f4efe2" stroke={INK} strokeWidth={4} /><circle r={10} fill={INK} /></g>
        {/* deck houses */}
        <rect x={-120} y={-176} width={160} height={40} fill="#6a3424" stroke={INK} strokeWidth={4} />
        <path d="M-130 -176 L 50 -176 L 30 -192 L -110 -192 Z" fill="#3a1e14" stroke={INK} strokeWidth={3} />
        {crew && [-260, -60, 120, 300].map((x, i) => <g key={i}><circle cx={x} cy={-162} r={11} fill="#efe9dc" stroke={INK} strokeWidth={2.5} /><path d={`M${x - 10} ${-154} L ${x - 8} ${-140} L ${x + 8} ${-140} L ${x + 10} ${-154} Z`} fill={i % 2 ? "#3a4a6a" : "#8a2a24"} /></g>)}
        {/* the giant stern rudder */}
        <path d="M-500 -120 L -560 -110 L -570 60 L -500 50 Z" fill="#4a2a1c" stroke={INK} strokeWidth={5} />
      </g>
      {/* waterline foam + wake */}
      <path d={`M-620 14 ${Array.from({ length: 16 }).map((_, i) => `Q ${-580 + i * 78} ${11 + Math.sin(t * 0.04 + i) * 2} ${-542 + i * 78} 14`).join(" ")}`} stroke="#e8f6fc" strokeWidth={4} fill="none" opacity={0.75} />
      {wake && <g><path d="M500 14 Q 550 0 600 14 Q 550 8 500 14 Z" fill="#e8f6fc" opacity={0.8} /><path d="M-560 20 Q -760 28 -960 20" stroke="#e8f6fc" strokeWidth={5} opacity={0.4} fill="none" /></g>}
    </g>
  );
};

/** Columbus's Santa María (a nao): high fore- and stern-castles, three masts, square sails, red cross on the mainsail */
export const Caravel: React.FC<{ t: number; seed?: number; wake?: boolean }> = ({ t, seed = 0, wake = true }) => {
  const bob = Math.sin(t * 0.04 + seed) * 4, roll = Math.sin(t * 0.03 + seed) * 0.8; // small ship: it moves more
  const id = `cv${seed}`;
  const hull = "M-500 -300 L -330 -300 L -300 -220 Q 0 -200 300 -220 L 380 -280 L 520 -280 L 470 -120 Q 420 30 300 40 Q 0 60 -330 40 Q -470 20 -500 -100 Z";
  const sq = (x: number, top: number, w: number, h: number, cross = false) => (
    <g>
      <line x1={x - w / 2 - 20} y1={top} x2={x + w / 2 + 20} y2={top} stroke="#4a3220" strokeWidth={8} />
      <path d={`M${x - w / 2} ${top} Q ${x} ${top + h * 0.55 + Math.sin(t * 0.1) * 6} ${x + w / 2} ${top} L ${x + w / 2 - 10} ${top + h} Q ${x} ${top + h + 30} ${x - w / 2 + 10} ${top + h} Z`} fill="#f2ead6" stroke={INK} strokeWidth={5} />
      {cross && <path d={`M${x} ${top + 30} L ${x} ${top + h - 10} M${x - w * 0.25} ${top + h * 0.45} L ${x + w * 0.25} ${top + h * 0.45}`} stroke="#c8302a" strokeWidth={22} />}
    </g>
  );
  return (
    <g transform={`translate(0 ${bob}) rotate(${roll})`}>
      <defs><clipPath id={`${id}c`}><rect x={-800} y={-1600} width={1600} height={1614} /></clipPath></defs>
      <path d={hull} transform="translate(0 28) scale(1 -0.3)" fill="#2a1a12" opacity={0.18} />
      <g clipPath={`url(#${id}c)`}>
        <line x1={-280} y1={-220} x2={-280} y2={-820} stroke="#4a3220" strokeWidth={10} />
        <line x1={20} y1={-210} x2={20} y2={-1150} stroke="#4a3220" strokeWidth={14} />
        <line x1={320} y1={-260} x2={330} y2={-760} stroke="#4a3220" strokeWidth={10} />
        <line x1={480} y1={-270} x2={700} y2={-470} stroke="#4a3220" strokeWidth={8} />
        {sq(20, -1080, 380, 420, true)}{sq(20, -620, 300, 260)}{sq(325, -720, 240, 330)}
        <path d="M-280 -800 L -200 -440 L -360 -440 Z" fill="#f2ead6" stroke={INK} strokeWidth={5} />
        <path d={hull} fill="#6a4426" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {[0.35, 0.6].map((k, i) => <path key={i} d={`M-500 ${-240 + k * 260} Q 0 ${-150 + k * 200} 480 ${-220 + k * 250}`} stroke="#000" strokeWidth={3} fill="none" opacity={0.3} />)}
        <path d="M-500 -300 L -330 -300 M380 -280 L 520 -280" stroke="#c8a060" strokeWidth={6} />
      </g>
      <path d={`M-560 14 ${Array.from({ length: 14 }).map((_, i) => `Q ${-520 + i * 80} ${11 + Math.sin(t * 0.05 + i) * 2} ${-480 + i * 80} 14`).join(" ")}`} stroke="#e8f6fc" strokeWidth={4} fill="none" opacity={0.75} />
      {wake && <path d="M-500 20 Q -700 28 -900 20" stroke="#e8f6fc" strokeWidth={5} opacity={0.4} fill="none" />}
    </g>
  );
};
