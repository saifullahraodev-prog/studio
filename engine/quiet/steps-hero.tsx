// v0.3 sample: fully dressed, closer versions of shots 1, 2 and 9 (owner: "doesn't look complete").
import React from "react";
import { BOLD, MONO, rng, W, H } from "./kit";
import { Bubble2, Caption, Clock, Fig, Glow, LOOKS, Soft, tone } from "./people";

export const Paper: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-16,-6 C-20,-18 -4,-22 6,-16 C18,-20 22,-4 14,4 C18,16 0,20 -8,12 C-20,14 -22,2 -16,-6 Z" fill="#ece6d8" /><path d="M-8,-8 L6,2 M-2,8 L10,-6" stroke="#b9b1a0" strokeWidth={2} /></g>
);
export const Curtain: React.FC<{ x: number; y: number; h: number; w: number; c: string; flip?: boolean }> = ({ x, y, h, w, c, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d={`M0,0 L${w},0 C${w * 0.7},${h * 0.4} ${w * 0.9},${h * 0.8} ${w * 0.6},${h} L0,${h} Z`} fill={c} />
    {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${w * k * 0.9},0 C${w * k * 0.7},${h * 0.5} ${w * k * 0.8},${h * 0.8} ${w * k * 0.6},${h}`} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={6} />)}
  </g>
);
export const NightWin: React.FC<{ x: number; y: number; w: number; h: number; id: string }> = ({ x, y, w, h, id }) => {
  const r = rng(x * 3 + y);
  return (
    <g>
      <defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1530" /><stop offset="1" stopColor="#2b3d63" /></linearGradient><clipPath id={`${id}c`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        <circle cx={x + w * 0.7} cy={y + h * 0.25} r={26} fill="#f1ead2" />
        {Array.from({ length: 8 }).map((_, i) => { const bh = h * (0.2 + r() * 0.35), bx = x + i * (w / 6) - 10; return <g key={i}><rect x={bx} y={y + h - bh} width={w / 6 + 4} height={bh} fill="#141d36" />{Array.from({ length: 6 }).map((_, j) => <rect key={j} x={bx + 8 + (j % 2) * 18} y={y + h - bh + 12 + Math.floor(j / 2) * 22} width={8} height={10} fill="#f6d68a" opacity={r() > 0.5 ? 0.8 : 0.08} />)}</g>; })}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#e8e2d6" strokeWidth={16} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#e8e2d6" strokeWidth={10} />
      <rect x={x - 24} y={y + h + 4} width={w + 48} height={18} rx={4} fill="#d8d1c3" />
    </g>
  );
};
export const BookRow: React.FC<{ x: number; y: number; n: number; seed: number }> = ({ x, y, n, seed }) => {
  const r = rng(seed); let xx = x;
  const cols = ["#8c3b3b", "#3e5f7a", "#c9a24f", "#5c7a4a", "#6d4a7a", "#d8cdb8", "#a3643e", "#4b6b6b"];
  return <g>{Array.from({ length: n }).map((_, i) => { const w = 16 + r() * 14, h = 70 + r() * 40; const el = <rect key={i} x={xx} y={y - h} width={w} height={h} rx={2} fill={cols[Math.floor(r() * cols.length)]} />; xx += w + 2; return el; })}</g>;
};

/* ---------------- shot 1: 2:14 AM ---------------- */
export const S1b: React.FC = () => {
  const F = 1700, s = 1.9, seat = F - 105 * s;
  return (
    <g>
      <rect width={W} height={H} fill="#1d2436" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={i * 80} y={0} width={40} height={F} fill="#000" opacity={0.035} />)}
      <rect y={F} width={W} height={H - F} fill="#2a2530" />
      <rect y={F - 16} width={W} height={16} fill="#161b29" />
      <NightWin x={110} y={600} w={300} h={380} id="s1bw" />
      <Curtain x={60} y={570} w={110} h={460} c="#3d4763" /><Curtain x={460} y={570} w={110} h={460} c="#3d4763" flip />
      <path d="M150,990 L400,990 L620,1700 L40,1700 Z" fill="#a9bde0" opacity={0.06} />
      {/* posters + shelf */}
      <g transform="rotate(-3 700 690)"><rect x={600} y={570} width={200} height={260} fill="#c96a4a" /><circle cx={700} cy={670} r={54} fill="#f3c454" /><rect x={630} y={760} width={140} height={14} fill="#f6efe2" /><rect x={630} y={786} width={100} height={10} fill="#f6efe2" opacity={0.7} /></g>
      <rect x={830} y={600} width={180} height={230} fill="#4c7a8c" /><path d="M850,800 L900,700 L940,760 L970,720 L990,800 Z" fill="#d9e6e9" />
      <rect x={600} y={920} width={420} height={16} rx={3} fill="#5a4636" />
      <BookRow x={620} y={920} n={9} seed={3} />
      <rect x={880} y={870} width={40} height={50} rx={6} fill="#c9a24f" /><circle cx={960} cy={895} r={24} fill="#6a8a5a" />
      {/* bed */}
      <rect x={0} y={1120} width={60} height={F - 1120} fill="#3b3040" />
      <rect x={0} y={seat - 10} width={700} height={110} rx={24} fill="#384a70" />
      <path d={`M0,${seat - 30} C120,${seat - 70} 240,${seat - 10} 360,${seat - 46} C470,${seat - 80} 560,${seat - 20} 690,${seat - 8} L700,${seat + 40} L0,${seat + 40} Z`} fill="#4a5f8f" />
      <path d={`M120,${seat - 54} C200,${seat - 30} 260,${seat - 26} 330,${seat - 40}`} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={6} />
      <rect x={60} y={seat - 90} width={200} height={70} rx={30} fill="#d5dae6" />
      <rect x={0} y={seat + 90} width={700} height={F - seat - 90} fill="#262230" />
      {/* laptop left open on the bed */}
      <rect x={240} y={seat - 52} width={130} height={8} rx={2} fill="#8d939a" transform={`rotate(-4 300 ${seat - 50})`} />
      <line x1={244} y1={seat - 52} x2={226} y2={seat - 150} stroke="#5d646b" strokeWidth={8} strokeLinecap="round" />
      {/* nightstand */}
      <rect x={830} y={1470} width={230} height={F - 1470} rx={6} fill="#3a3340" />
      <rect x={846} y={1540} width={198} height={6} fill="#000" opacity={0.25} /><circle cx={945} cy={1600} r={8} fill="#8a7a6a" />
      <rect x={850} y={1400} width={130} height={70} rx={8} fill="#121216" />
      <text x={915} y={1450} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={42} fill="#ff5a4a">2:14</text>
      <Glow id="s1bclk" x={915} y={1430} r={110} c="#ff5a4a" o={0.25} />
      <rect x={1000} y={1400} width={40} height={70} rx={6} fill="#a9c4d6" opacity={0.6} />
      <path d="M1040,1460 C1080,1520 820,1560 790,1480" fill="none" stroke="#e8e2d6" strokeWidth={4} />
      {/* floor clutter */}
      <path d="M90,1830 C120,1780 260,1770 320,1820 C340,1860 120,1870 90,1830 Z" fill="#5d6f86" />
      <path d="M200,1800 C240,1790 290,1800 300,1820" fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={5} />
      <ellipse cx={880} cy={1770} rx={50} ry={14} fill="#e6e2da" /><ellipse cx={960} cy={1780} rx={50} ry={14} fill="#d9d4ca" />
      <Fig x={560} y={F} s={s} look={LOOKS.heroHome} legs="sit" lean={22} tilt={16}
        armB={[[66, -256], [56, -326]]} armF={[[70, -250], [62, -334]]}
        holdF={<g><rect x={46} y={-372} width={36} height={56} rx={6} fill="#111" /><rect x={50} y={-367} width={28} height={46} rx={3} fill="#d7ecff" /></g>} />
      <Glow id="s1bph" x={760} y={1220} r={320} c="#bcdcff" o={0.4} />
      <rect width={W} height={H} fill="#0a1020" opacity={0.18} />
      <Caption lines={["STUDY HARD.", "GET A JOB.", "BE HAPPY."]} sub="Nobody said how long each step takes." y={260} fs={74} />
      <Soft id="s1b" v={0.65} />
    </g>
  );
};

/* ---------------- shot 2: STEP 1 study ---------------- */
export const S2b: React.FC = () => {
  const F = 1720, s = 1.9, top = F - 200 * s;
  return (
    <g>
      <rect width={W} height={H} fill="#344a43" />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={0} width={4} height={F} fill="#fff" opacity={0.025} />)}
      <rect y={F} width={W} height={H - F} fill="#5b4636" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={F + 30 + i * i * 6} x2={W} y2={F + 30 + i * i * 6} stroke="#4a382b" strokeWidth={3} />)}
      <rect y={F - 16} width={W} height={16} fill="#283832" />
      {/* corkboard with timetable */}
      <rect x={70} y={540} width={340} height={260} rx={8} fill="#b38b5d" />
      <rect x={90} y={560} width={170} height={150} fill="#f4f0e6" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={90} y1={560 + i * 30} x2={260} y2={560 + i * 30} stroke="#9aa3ab" strokeWidth={2} />)}
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={90 + i * 42} y1={560} x2={90 + i * 42} y2={710} stroke="#9aa3ab" strokeWidth={2} />)}
      {[[280, 570, "#f3d86a"], [330, 600, "#f2a3a3"], [290, 650, "#a8d8b0"], [340, 700, "#f3d86a"], [120, 730, "#a8c8f0"]].map(([x, y, c], i) => <rect key={i} x={x as number} y={y as number} width={56} height={56} fill={c as string} transform={`rotate(${(i % 3) * 4 - 4} ${x} ${y})`} />)}
      {[[150, 560], [300, 572], [350, 604]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#c0392b" />)}
      {/* calendar */}
      <rect x={440} y={580} width={150} height={190} rx={6} fill="#f4f0e6" /><rect x={440} y={580} width={150} height={40} rx={6} fill="#c0392b" />
      {Array.from({ length: 20 }).map((_, i) => { const cx = 456 + (i % 5) * 28, cy = 640 + Math.floor(i / 5) * 30; return i < 13 ? <path key={i} d={`M${cx - 7},${cy - 7} L${cx + 7},${cy + 7} M${cx + 7},${cy - 7} L${cx - 7},${cy + 7}`} stroke="#c0392b" strokeWidth={3} /> : i === 17 ? <circle key={i} cx={cx} cy={cy} r={12} fill="none" stroke="#c0392b" strokeWidth={3} /> : <rect key={i} x={cx - 4} y={cy - 4} width={8} height={8} fill="#c8c2b4" />; })}
      <text x={515} y={610} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={20} fill="#fff">EXAMS</text>
      <NightWin x={640} y={560} w={300} h={330} id="s2bw" />
      {/* shelf */}
      <rect x={620} y={980} width={440} height={16} rx={3} fill="#6b5240" />
      <BookRow x={640} y={980} n={8} seed={8} />
      <path d="M940,980 L950,920 L990,920 L1000,980 Z" fill="#d6b54a" /><circle cx={970} cy={910} r={22} fill="#d6b54a" />
      <Clock x={170} y={960} r={64} h={11} m={40} />
      {/* desk */}
      <rect x={440} y={top} width={680} height={26} rx={4} fill="#8a6446" />
      <rect x={440} y={top + 22} width={680} height={8} fill="#000" opacity={0.15} />
      <rect x={470} y={top + 26} width={20} height={F - top - 26} fill="#6b4c34" />
      <rect x={820} y={top + 26} width={260} height={F - top - 26} fill="#7a5a40" />
      {[0, 1, 2].map((i) => <g key={i}><rect x={836} y={top + 44 + i * 105} width={228} height={90} rx={4} fill="#8a6848" /><rect x={930} y={top + 82 + i * 105} width={40} height={10} rx={5} fill="#c9b08a" /></g>)}
      {/* desk things */}
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={720 + ((i * 13) % 20) - 10} y={top - (i + 1) * 38} width={150 - (i % 3) * 14} height={38} rx={4} fill={["#8c3b3b", "#3e5f7a", "#c9a24f", "#5c7a4a", "#6d4a7a", "#d8cdb8", "#a3643e"][i % 7]} />)}
      <path d={`M520,${top - 2} L700,${top - 2} L696,${top - 10} L524,${top - 12} Z`} fill="#f6f2ea" />
      <line x1={610} y1={top - 12} x2={610} y2={top - 2} stroke="#d8d1c3" strokeWidth={3} />
      <rect x={900} y={top - 70} width={46} height={70} rx={8} fill="#3e5f7a" />
      {[[908, -110], [920, -120], [932, -104]].map(([x, h], i) => <line key={i} x1={x} y1={top - 66} x2={x + (i - 1) * 8} y2={top + h} stroke={["#e0b030", "#c0392b", "#2a2a30"][i]} strokeWidth={6} strokeLinecap="round" />)}
      <rect x={960} y={top - 56} width={46} height={56} rx={6} fill="#e8e2d6" />
      <g transform={`translate(1060 ${top})`}>
        <ellipse cx={0} cy={-5} rx={34} ry={9} fill="#3d3d40" />
        <path d="M0,-8 L-20,-160 L-90,-210" fill="none" stroke="#4a4a50" strokeWidth={9} strokeLinecap="round" />
        <path d="M-90,-240 L-150,-168 L-58,-160 Z" fill="#c9a14a" />
      </g>
      <Glow id="s2blamp" x={940} y={top - 80} r={560} c="#ffc46b" o={0.45} />
      {/* floor */}
      <rect x={150} y={F + 20} width={520} height={60} rx={30} fill="#7a4a4a" opacity={0.7} />
      <path d={`M60,${F} L80,${F - 120} L170,${F - 120} L190,${F} Z`} fill="#4a5560" />
      <Paper x={100} y={F - 130} s={1.2} /><Paper x={220} y={F + 10} r={30} /><Paper x={700} y={F + 40} r={-20} s={1.1} />
      <path d={`M720,${F} C700,${F - 110} 790,${F - 140} 820,${F - 80} L830,${F} Z`} fill="#2f3b55" />
      <rect x={160} y={F - 105 * s} width={1} height={1} fill="none" />
      {/* chair + hero */}
      <g fill="#4a3a30">
        <rect x={280 - 34 * s} y={F - 105 * s} width={150 * s} height={18} rx={6} />
        <rect x={280 - 28 * s} y={F - 105 * s + 10} width={14} height={105 * s - 10} />
        <rect x={280 + 100 * s} y={F - 105 * s + 10} width={14} height={105 * s - 10} />
        <rect x={280 - 44 * s} y={F - 305 * s} width={18} height={200 * s + 12} rx={6} />
      </g>
      <Fig x={280} y={F} s={s} look={LOOKS.heroTeen} legs="sit" lean={12} tilt={14} tie="#2f3b55"
        armB={[[92, -300], [36, -408]]} armF={[[58, -282], [101, -332]]}
        holdF={<line x1={96} y1={-336} x2={126} y2={-366} stroke="#e0b030" strokeWidth={5} strokeLinecap="round" />} />
      <Caption step="STEP 1" lines={["STUDY HARD."]} y={290} fs={76} />
      <Soft id="s2b" v={0.5} />
    </g>
  );
};

/* ---------------- shot 9: Mom calls ---------------- */
export const S9b: React.FC = () => {
  const s = 1.9, seat = 1500, F = seat + 105 * s;
  const r = rng(77);
  return (
    <g>
      <defs><linearGradient id="s9bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1020" /><stop offset="1" stopColor="#1d2638" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s9bsky)" />
      {/* building */}
      <rect x={0} y={300} width={W} height={seat - 300} fill="#2a3242" />
      {Array.from({ length: 2 }).map((_, row) => Array.from({ length: 5 }).map((_, i) => <rect key={`${row}-${i}`} x={40 + i * 210} y={330 + row * 200} width={160} height={150} fill={r() > 0.65 ? "#f0d39a" : "#1a2130"} opacity={0.85} />))}
      <rect x={0} y={720} width={W} height={20} fill="#3a4354" />
      <rect x={60} y={740} width={70} height={seat - 740} fill="#323b4c" /><rect x={950} y={740} width={70} height={seat - 740} fill="#323b4c" />
      {/* lobby */}
      <rect x={200} y={860} width={680} height={seat - 860} fill="#e8c98e" opacity={0.6} />
      <rect x={260} y={1250} width={300} height={140} fill="#6a5640" opacity={0.6} />
      <circle cx={780} cy={1300} r={60} fill="#4a6a4a" opacity={0.7} />
      <rect x={760} y={1340} width={40} height={60} fill="#5a4636" opacity={0.7} />
      {[200, 370, 540, 710, 880].map((x) => <rect key={x} x={x - 6} y={860} width={12} height={seat - 860} fill="#1d2330" />)}
      <rect x={194} y={852} width={692} height={14} fill="#1d2330" />
      <text x={540} y={286} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={40} fill="#c9cfd8" letterSpacing={10}>NORTHGATE</text>
      {/* planters */}
      {[140, 940].map((x) => <g key={x}><rect x={x - 60} y={seat - 110} width={120} height={110} rx={10} fill="#3c4350" /><circle cx={x - 25} cy={seat - 150} r={50} fill="#2f4a3a" /><circle cx={x + 25} cy={seat - 160} r={46} fill="#355440" /><circle cx={x} cy={seat - 200} r={44} fill="#3a5c46" /></g>)}
      {/* steps + street */}
      <rect y={seat} width={W} height={100} fill="#5d626a" /><rect y={seat} width={W} height={8} fill="#80858c" />
      <rect y={seat + 100} width={W} height={100} fill="#50555c" /><rect y={seat + 100} width={W} height={8} fill="#70757c" />
      <rect y={F + 10} width={W} height={H - F} fill="#262a31" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 200 + 40} y={F + 60 + (i % 2) * 40} width={120} height={8} rx={4} fill="#ffd99a" opacity={0.18} />)}
      {/* lamp */}
      <rect x={1010} y={600} width={18} height={F - 600} fill="#1f232a" />
      <path d="M1018,610 C1018,560 960,560 940,590" fill="none" stroke="#1f232a" strokeWidth={12} />
      <path d="M910,590 L970,590 L960,612 L920,612 Z" fill="#2a2e35" /><ellipse cx={940} cy={614} rx={22} ry={6} fill="#ffe2a8" />
      <Glow id="s9bl" x={940} y={900} r={700} rx={520} c="#ffd99a" o={0.3} />
      <path d="M900,620 L700,1900 L1080,1900 L1080,1000 Z" fill="#ffd99a" opacity={0.05} />
      {/* bag + papers */}
      <path d={`M220,${seat} L230,${seat - 100} L360,${seat - 100} L370,${seat} Z`} fill="#2a2420" />
      <path d="M262,1400 C262,1370 328,1370 328,1400" fill="none" stroke="#2a2420" strokeWidth={8} />
      <rect x={250} y={seat - 128} width={80} height={40} fill="#efe8da" transform={`rotate(-8 290 ${seat - 110})`} />
      <rect x={440} y={seat - 12} width={80} height={12} rx={3} fill="#e9e2d2" opacity={0.8} />
      <Fig x={470} y={F} s={s} look={LOOKS.heroWork} legs="sit" lean={12} tilt={10}
        armF={[[44, -318], [8, -428]]} armB={[[44, -270], [100, -232]]}
        holdF={<rect x={-4} y={-460} width={22} height={52} rx={5} fill="#111" />} />
      <Glow id="s9bph" x={500} y={1150} r={140} c="#cfe6ff" o={0.25} />
      <rect width={W} height={H} fill="#060a14" opacity={0.12} />
      <Bubble2 x={110} y={620} w={860} lines={["HAVE YOU EATEN", "TODAY?"]} tail={[500, 1010]} fs={66} />
      <g><rect x={150} y={570} width={150} height={60} rx={30} fill="#3d6b52" /><text x={225} y={612} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={32} fill="#fff" letterSpacing={3}>MOM</text></g>
      <Soft id="s9b" v={0.6} />
    </g>
  );
};
export const _t = tone;
