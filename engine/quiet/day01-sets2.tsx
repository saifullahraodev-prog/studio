// Day 1 · script v3 · extra sets and props for the new struggle shots.
// Same rules as day01-sets.tsx: sets are empty 1080x1920 plates; props are single items, origin = bottom centre.
import React from "react";
import { BOLD, rng, W, H } from "./kit";
import { Baseboard, Floor, INKC, Light, NightCity, Vignette, WARM, ink } from "./day01-sets";

/* ================= shared ================= */
/** Falling rain + splashes on the ground line G. */
export const Rain: React.FC<{ f: number; G: number; n?: number; o?: number }> = ({ f, G, n = 140, o = 0.35 }) => {
  const r = rng(91);
  const drops = Array.from({ length: n }, () => ({ x: r() * (W + 300), y: r() * H, l: 40 + r() * 60 }));
  return (
    <g>
      <g stroke="#cdd6e0" strokeWidth={3} opacity={o}>{drops.map((q, i) => { const y = (q.y + f * 42) % H; const x = q.x - (y / H) * 260; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + q.l} />; })}</g>
      {Array.from({ length: 10 }).map((_, i) => { const k = ((f + i * 9) % 30) / 30; const rr = rng(i * 7 + 3); const x = rr() * W, y = G + 10 + rr() * 100; return <ellipse key={`s${i}`} cx={x} cy={y} rx={6 + k * 22} ry={2 + k * 5} fill="none" stroke="#cdd6e0" strokeWidth={2} opacity={0.4 * (1 - k)} />; })}
    </g>
  );
};

/* ================= sets ================= */
/** AGE 22 · inside the night bus: windows with passing city lights, poles, seats. */
export const SetBus: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "nb" }) => {
  const F = 1780;
  const r = rng(12);
  const lights = Array.from({ length: 14 }, () => ({ x: r() * 1600, y: 640 + r() * 360, rr: 8 + r() * 22, c: r() < 0.6 ? WARM : "#cfe0f0" }));
  return (
    <g>
      <rect width={W} height={H} fill="#1b1f24" />
      {/* ceiling + light strip */}
      <rect width={W} height={330} fill="#15181c" />
      <rect y={300} width={W} height={26} fill="#d9e6f0" opacity={0.75} />
      <Light id={`${id}c`} x={540} y={360} rx={700} ry={260} c="#d9e6f0" o={0.25} />
      {/* window band */}
      <rect y={560} width={W} height={500} fill="#0c1016" />
      <NightCity x={0} y={780} w={W} h={280} seed={7 + Math.floor(f / 400)} lit={0.18} />
      {lights.map((L, i) => { const x = ((L.x - f * 14) % 1600 + 1600) % 1600 - 260; return <g key={i}><circle cx={x} cy={L.y} r={L.rr} fill={L.c} opacity={0.55} /><rect x={x} y={L.y - 3} width={120} height={6} fill={L.c} opacity={0.18} /></g>; })}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-60 + i * 380} y={560} width={24} height={500} fill="#3a3f45" {...ink(4)} />)}
      <rect y={548} width={W} height={20} fill="#3a3f45" {...ink(4)} /><rect y={1052} width={W} height={28} fill="#3a3f45" {...ink(4)} />
      {/* lower wall panel */}
      <rect y={1080} width={W} height={F - 1080} fill="#2a2f35" />
      <rect y={1240} width={W} height={10} fill="#353b42" />
      {/* handrail + poles */}
      <rect y={420} width={W} height={14} rx={7} fill="#9aa0a6" {...ink(3)} />
      {[150, 930].map((x, i) => <rect key={i} x={x} y={430} width={16} height={F - 430} rx={8} fill="#c9a640" {...ink(3)} />)}
      {/* stop sign strip */}
      <rect x={380} y={372} width={320} height={46} rx={8} fill="#0b0c0e" {...ink(3)} />
      <text x={540} y={406} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={28} fill="#ff7a5a">NIGHT LINE 42</text>
      <rect y={F} width={W} height={H - F} fill="#24282d" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={F + 20 + i * 24} x2={W} y2={F + 20 + i * 24} stroke="#1b1f23" strokeWidth={4} />)}
      <Vignette id={id} v={0.55} />
    </g>
  );
};
/** A forward-facing bus seat seen from the side. Origin = floor under the seat front. Faces right. */
export const BusSeat: React.FC<{ x: number; y: number; seat: number }> = ({ x, y, seat }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-seat - 300} width={50} height={330} rx={18} fill="#3d5a73" {...ink(5)} />
    <rect x={-150} y={-seat} width={230} height={40} rx={14} fill="#3d5a73" {...ink(5)} />
    <rect x={-60} y={-seat + 40} width={20} height={seat - 40} fill="#4a5057" {...ink(3)} />
    <rect x={-110} y={-20} width={120} height={20} rx={6} fill="#4a5057" {...ink(3)} />
  </g>
);

/** AGE 27 · empty rainy road at night: hills, far streetlights, guardrail, wet asphalt. */
export const SetRoad: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "rd" }) => {
  const G = 1800;
  return (
    <g>
      <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0e12" /><stop offset="1" stopColor="#1f262e" /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <path d="M0,1180 C200,1080 380,1140 560,1090 C760,1030 900,1120 1080,1070 L1080,1460 L0,1460 Z" fill="#161b21" />
      <NightCity x={600} y={1150} w={480} h={220} seed={4} lit={0.12} />
      {[0, 1, 2, 3, 4].map((i) => { const x = 90 + i * 240, h = 520 - i * 40; return <g key={i}><rect x={x} y={1460 - h} width={10} height={h} fill="#2a3038" /><ellipse cx={x + 5} cy={1460 - h} rx={22} ry={8} fill={WARM} opacity={0.8} /><Light id={`${id}l${i}`} x={x + 5} y={1460 - h + 40} rx={120} ry={140} o={0.22} /></g>; })}
      {/* guardrail */}
      <rect y={1440} width={W} height={20} fill="#5c6268" {...ink(3)} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 120 + 20} y={1460} width={12} height={60} fill="#4a5057" />)}
      {/* road */}
      <rect y={1520} width={W} height={H - 1520} fill="#23282e" />
      <rect y={1520} width={W} height={12} fill="#3a4047" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 220 - 40} y={1640} width={130} height={10} fill="#8c8a6a" opacity={0.55} />)}
      {Array.from({ length: 8 }).map((_, i) => <rect key={`r${i}`} x={60 + i * 130} y={G + 30 + (i % 3) * 30} width={70} height={5} rx={2} fill={WARM} opacity={0.18} />)}
      <Vignette id={id} v={0.6} />
    </g>
  );
};

/** AGE 36 · office building at dusk: lit window grid, glass doors, and stone steps (top step = sitting height). */
export const STEP_TOP = 1572;
export const SetOffice: React.FC<{ f?: number; id?: string; stepEdge?: number }> = ({ id = "of", stepEdge = 560 }) => {
  const G = 1800;
  return (
    <g>
      <rect width={W} height={H} fill="#1a1e23" />
      <rect x={0} y={180} width={W} height={STEP_TOP - 180} fill="#30353b" />
      {Array.from({ length: 5 }).map((_, row) => Array.from({ length: 5 }).map((__, c) => {
        const lit = (row * 3 + c * 7) % 5 !== 0;
        return <g key={`${row}-${c}`}><rect x={40 + c * 210} y={240 + row * 180} width={170} height={130} fill={lit ? "#c7d3de" : "#1b2128"} opacity={lit ? 0.55 : 1} {...ink(3)} />
          {lit && Array.from({ length: 5 }).map((_, k) => <line key={k} x1={40 + c * 210} y1={260 + row * 180 + k * 24} x2={210 + c * 210} y2={260 + row * 180 + k * 24} stroke="#8d9aa8" strokeWidth={3} />)}</g>;
      }))}
      {/* entrance */}
      <rect x={60} y={1150} width={380} height={STEP_TOP - 1150} fill="#9fb0c0" opacity={0.35} {...ink(5)} />
      <line x1={250} y1={1150} x2={250} y2={STEP_TOP} stroke={INKC} strokeWidth={6} />
      <rect x={60} y={1100} width={380} height={44} fill="#3a3f45" {...ink(4)} />
      <text x={250} y={1132} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={28} fill="#c9cdd1" letterSpacing={4}>OFFICE</text>
      <Light id={`${id}d`} x={250} y={1360} rx={300} ry={220} c="#d9e6f0" o={0.22} />
      {/* steps (side profile): landing to stepEdge, lower step 110 further, then sidewalk */}
      <rect x={-20} y={STEP_TOP} width={stepEdge + 20} height={G - STEP_TOP} fill="#555b62" {...ink(5)} />
      <rect x={stepEdge} y={STEP_TOP + 114} width={110} height={G - STEP_TOP - 114} fill="#4d535a" {...ink(5)} />
      <rect x={-20} y={STEP_TOP} width={stepEdge + 20} height={10} fill="#6b7178" />
      <rect y={G} width={W} height={H - G} fill="#2a2f35" />
      <rect y={G} width={W} height={14} fill="#3a4047" />
      <Vignette id={id} v={0.55} />
    </g>
  );
};

/** AGE 38 · small living room late at night: couch, floor lamp, birthday banner, wall clock at 11:40. */
export const SetLiving: React.FC<{ f?: number; id?: string }> = ({ id = "lv" }) => {
  const F = 1660;
  return (
    <g>
      <rect width={W} height={F} fill="#262b30" />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={0} width={20} height={F} fill="#fff" opacity={0.025} />)}
      {/* window */}
      <rect x={640} y={520} width={340} height={380} fill="#121820" />
      <NightCity x={640} y={700} w={340} h={200} seed={17} lit={0.15} />
      <rect x={640} y={520} width={340} height={380} fill="none" stroke="#5c6268" strokeWidth={14} /><line x1={810} y1={520} x2={810} y2={900} stroke="#5c6268" strokeWidth={8} />
      {/* banner */}
      <path d="M120,620 Q540,700 1000,610" fill="none" stroke="#9aa0a6" strokeWidth={4} />
      {"HAPPY BIRTHDAY".split("").map((ch, i) => { const t = i / 13, x = 150 + t * 820, y = 630 + Math.sin(t * Math.PI) * 50; return ch === " " ? null :
        <g key={i}><path d={`M${x - 26},${y} L${x + 26},${y} L${x},${y + 66} Z`} fill={["#c9a640", "#7d97b3", "#b07a7a"][i % 3]} {...ink(3)} /><text x={x} y={y + 34} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#17191c">{ch}</text></g>; })}
      {/* clock 11:40 */}
      <g transform="translate(870 1080)"><circle r={50} fill="#dfe3e6" {...ink(5)} /><line x1={0} y1={0} x2={-10} y2={-30} stroke={INKC} strokeWidth={7} strokeLinecap="round" /><line x1={0} y1={0} x2={-40} y2={22} stroke={INKC} strokeWidth={5} strokeLinecap="round" /></g>
      {/* floor lamp */}
      <rect x={1010} y={1000} width={12} height={F - 1000} fill="#4a5057" {...ink(3)} />
      <path d="M960,1000 L1072,1000 L1048,930 L984,930 Z" fill="#8a7a62" {...ink(4)} />
      <Light id={`${id}l`} x={1016} y={1060} rx={480} ry={520} o={0.35} />
      <Baseboard F={F} c="#30353a" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#3a3230" c2="#2a2624" seam="#1f1b19" />
      <Vignette id={id} v={0.6} />
    </g>
  );
};

/* ================= props ================= */
/** Old car, side view, facing left. Origin = ground under the middle. Hood open, hazards blink. */
export const Car: React.FC<{ x: number; y: number; s?: number; f?: number; hood?: number }> = ({ x, y, s = 1, f = 0, hood = 1 }) => {
  const blink = Math.floor(f / 12) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-310,-70 L-300,-150 Q-296,-170 -270,-172 L-150,-176 L-90,-250 Q-80,-262 -60,-262 L130,-262 Q150,-262 162,-248 L220,-176 L290,-170 Q312,-168 314,-146 L316,-70 Z" fill="#5b6470" {...ink(6)} />
      <path d="M-78,-244 L-20,-244 L-20,-184 L-130,-182 Z" fill="#1c232b" {...ink(4)} />
      <path d="M0,-244 L124,-244 L180,-182 L0,-184 Z" fill="#1c232b" {...ink(4)} />
      <line x1={-10} y1={-262} x2={-10} y2={-80} stroke={INKC} strokeWidth={5} />
      <rect x={-50} y={-150} width={30} height={8} rx={4} fill="#9aa0a6" /><rect x={60} y={-150} width={30} height={8} rx={4} fill="#9aa0a6" />
      {/* open hood */}
      <path d={`M-300,-172 L${-300 + 10 * hood},${-172 - 90 * hood} L-150,-178 Z`} fill="#4d5560" {...ink(5)} />
      <rect x={-322} y={-128} width={24} height={22} rx={6} fill={blink ? "#ffb85c" : "#5a4a3a"} {...ink(3)} />
      <rect x={300} y={-136} width={20} height={28} rx={5} fill={blink ? "#ff6a4a" : "#5a2a2a"} {...ink(3)} />
      {blink && <><circle cx={-310} cy={-117} r={50} fill="#ffb85c" opacity={0.18} /><circle cx={310} cy={-122} r={50} fill="#ff6a4a" opacity={0.18} /></>}
      {/* steam from the engine */}
      {[0, 1, 2].map((i) => { const k = ((f + i * 20) % 60) / 60; return <circle key={i} cx={-250 + k * 30} cy={-190 - k * 120} r={20 + k * 30} fill="#c9cdd1" opacity={0.3 * (1 - k)} />; })}
      {[-190, 190].map((wx, i) => <g key={i} transform={`translate(${wx} -54)`}><circle r={56} fill="#1c1f22" {...ink(5)} /><circle r={24} fill="#7d848c" /><circle r={7} fill="#3a3f45" /></g>)}
    </g>
  );
};
/** College acceptance letter. fold 0..1 folds it in half (top flips down). */
export const Letter: React.FC<{ x?: number; y?: number; s?: number; r?: number; fold?: number }> = ({ x = 0, y = 0, s = 1, r = 0, fold = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * (1 - fold * 0.5)})`}>
    <rect x={-90} y={-240} width={180} height={240} rx={4} fill="#f4f1ea" {...ink(4)} />
    <circle cx={0} cy={-200} r={20} fill="#3e5a7a" {...ink(2)} />
    <text x={0} y={-160} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={18} fill="#3e5a7a">STATE COLLEGE</text>
    <rect x={-66} y={-144} width={132} height={7} fill="#c9cdd1" /><rect x={-66} y={-130} width={110} height={7} fill="#c9cdd1" />
    <rect x={-74} y={-108} width={148} height={46} rx={4} fill="none" stroke="#3f7a4f" strokeWidth={5} />
    <text x={0} y={-74} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={28} fill="#3f7a4f">ACCEPTED</text>
    <rect x={-66} y={-46} width={132} height={7} fill="#c9cdd1" /><rect x={-66} y={-32} width={90} height={7} fill="#c9cdd1" />
    {fold > 0.05 && <rect x={-90} y={-240} width={180} height={120 * fold} fill="#e4e0d6" {...ink(3)} />}
  </g>
);
export const Plate: React.FC<{ x: number; y: number; s?: number; food?: number }> = ({ x, y, s = 1, food = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {food > 0 && <g opacity={food}><path d="M-46,-12 Q-40,-50 -6,-52 Q30,-54 44,-14 Z" fill="#c9a26a" {...ink(3)} /><circle cx={-18} cy={-30} r={9} fill="#7a9a5a" /><circle cx={8} cy={-36} r={8} fill="#b07a5a" /></g>}
    <ellipse cx={0} cy={-8} rx={72} ry={12} fill="#e4e7ea" {...ink(4)} />
  </g>
);
export const Bread: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-40,0 C-46,-30 -20,-40 0,-40 C24,-40 46,-30 40,0 Z" fill="#c99a5a" {...ink(4)} />
    <path d="M-20,-28 l10,10 M0,-32 l10,10 M20,-28 l8,8" stroke="#8a6a3a" strokeWidth={3} strokeLinecap="round" />
  </g>
);
/** Birthday cake with candles burnt out (thin smoke). */
export const Cake: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-4} rx={110} ry={14} fill="#dfe3e6" {...ink(4)} />
    <rect x={-84} y={-100} width={168} height={92} rx={10} fill="#e9dccb" {...ink(5)} />
    <path d="M-84,-80 Q-60,-60 -40,-80 Q-20,-60 0,-80 Q20,-60 40,-80 Q60,-60 84,-80 L84,-92 L-84,-92 Z" fill="#b07a7a" />
    {[-40, 0, 40].map((cx, i) => <g key={i}><rect x={cx - 5} y={-140} width={10} height={40} fill="#7d97b3" {...ink(2)} /><line x1={cx} y1={-140} x2={cx} y2={-148} stroke={INKC} strokeWidth={3} />
      {(() => { const k = ((f + i * 14) % 50) / 50; return <path d={`M${cx},${-150 - k * 30} c-8,-12 8,-22 0,-34`} fill="none" stroke="#c9cdd1" strokeWidth={3} opacity={0.5 * (1 - k)} />; })()}</g>)}
  </g>
);
export const OfficeBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10,-120 C-30,-170 -60,-180 -70,-200 C-40,-196 -20,-176 -6,-150 C0,-190 20,-210 40,-216 C30,-190 16,-160 10,-120 Z" fill="#6a8a5a" {...ink(3)} />
    <rect x={30} y={-170} width={60} height={70} rx={4} fill="#3a3f45" transform="rotate(8 60 -135)" {...ink(3)} />
    <rect x={-80} y={-150} width={70} height={46} fill="#f2f4f6" transform="rotate(-10 -45 -127)" {...ink(3)} />
    <rect x={-100} y={-120} width={200} height={120} rx={4} fill="#a88a64" {...ink(5)} />
    <rect x={-30} y={-90} width={60} height={20} rx={10} fill="#5a4a36" />
  </g>
);
export const Couch: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 640 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-330} width={w} height={150} rx={30} fill="#4f5866" {...ink(5)} />
    <rect x={-w / 2} y={-200} width={w} height={150} rx={20} fill="#5a6372" {...ink(5)} />
    <rect x={-w / 2 - 40} y={-260} width={70} height={210} rx={28} fill="#4f5866" {...ink(5)} />
    <rect x={w / 2 - 30} y={-260} width={70} height={210} rx={28} fill="#4f5866" {...ink(5)} />
    <rect x={-w / 2 + 10} y={-50} width={22} height={50} fill="#2c3035" /><rect x={w / 2 - 32} y={-50} width={22} height={50} fill="#2c3035" />
  </g>
);
export const SideTable: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 220, h = 200 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={22} rx={4} fill="#5a5048" {...ink(5)} />
    <rect x={-w / 2 + 14} y={-h + 22} width={18} height={h - 22} fill="#4a423c" {...ink(3)} /><rect x={w / 2 - 32} y={-h + 22} width={18} height={h - 22} fill="#4a423c" {...ink(3)} />
  </g>
);
