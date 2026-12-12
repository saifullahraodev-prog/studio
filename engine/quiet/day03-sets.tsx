// Day 3 ("OVERNIGHT") background sets, in the Day 1/2 look: gradient walls, ink outlines,
// perspective floors, warm light pools, vignette. 1080x1920, empty of people.
// Accent colour for this episode: ORANGE only (the awning, the MY SHOP note). Everything else stays gray.
// Reused from Day 1: SetRainStreet (rain=false) for the night walk home (DAY 180).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, rng, W, H } from "./kit";
import { Baseboard, Bed, Contact, Floor, INKC, Light, NightCity, SetRainStreet, Vignette, WARM, ink } from "./day01-sets";

export const ORANGE = "#f0892e", ORANGE2 = "#ffb066", ORANGE_D = "#b85f17";

const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const Rain: React.FC<{ f: number; F: number; n?: number; o?: number; seed?: number }> = ({ f, F, n = 150, o = 0.35, seed = 91 }) => {
  const r = rng(seed);
  const drops = Array.from({ length: n }, () => ({ x: r() * (W + 300), y: r() * H, l: 40 + r() * 60 }));
  return (
    <g>
      <g stroke="#cdd6e0" strokeWidth={3} opacity={o}>{drops.map((q, i) => { const y = (q.y + f * 42) % H; const x = q.x - (y / H) * 240; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + q.l} />; })}</g>
      {Array.from({ length: 10 }).map((_, i) => { const k = ((f + i * 9) % 30) / 30; const rr = rng(i * 7 + seed); const x = rr() * W, y = F + 30 + rr() * 280; return <ellipse key={i} cx={x} cy={y} rx={6 + k * 22} ry={2 + k * 5} fill="none" stroke="#cdd6e0" strokeWidth={2} opacity={0.4 * (1 - k)} />; })}
    </g>
  );
};
/** The scalloped shop awning. Origin = top-left; painted orange or still bare gray. */
export const Awning: React.FC<{ x: number; y: number; w: number; painted?: number }> = ({ x, y, w, painted = 1 }) => {
  const n = Math.round(w / 70), sw = w / n;
  const col = (i: number) => (painted > (i + 0.5) / n ? (i % 2 ? ORANGE2 : ORANGE) : i % 2 ? "#7a8086" : "#6b7178");
  const top = (k: number) => x + 20 + (w - 40) * k, bot = (k: number) => x + w * k;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => <path key={i} d={`M${top(i / n)},${y} L${top((i + 1) / n)},${y} L${bot((i + 1) / n)},${y + 96} L${bot(i / n)},${y + 96} Z`} fill={col(i)} />)}
      <path d={`M${x + 20},${y} L${x + w - 20},${y} L${x + w},${y + 96} L${x},${y + 96} Z`} fill="none" {...ink(5)} />
      {Array.from({ length: n }).map((_, i) => <path key={`s${i}`} d={`M${x + i * sw},${y + 96} q${sw / 2},${34} ${sw},0`} fill={col(i)} {...ink(4)} />)}
      <rect x={x} y={y + 90} width={w} height={8} fill="#000" opacity={0.18} />
    </g>
  );
};
/** Orange sticky note "MY SHOP". Origin = centre. */
export const MyShopNote: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-46} y={-44} width={92} height={88} fill={ORANGE} {...ink(3)} />
    <path d="M-46,-44 L46,-44 L46,-30 L-46,-30 Z" fill={ORANGE_D} opacity={0.35} />
    <text x={0} y={-2} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill={INKC}>MY</text>
    <text x={0} y={26} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill={INKC}>SHOP</text>
  </g>
);
const Loaves: React.FC<{ x: number; y: number; n: number; gap?: number; s?: number }> = ({ x, y, n, gap = 62, s = 1 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${x + i * gap} ${y}) scale(${s})`}>
    <path d="M-28,0 C-30,-26 30,-26 28,0 Z" fill="#c79a62" {...ink(3)} />
    <path d="M-12,-16 l6,8 M2,-18 l6,8 M14,-14 l5,7" stroke="#8a6438" strokeWidth={3} strokeLinecap="round" />
  </g>)}</g>
);

/* ---------- 1) Street + the bakery front. mode: now (busy, open) / empty (for rent) / night ---------- */
export const F_BAK = 1600;
export const SetBakeryStreet: React.FC<{ f?: number; id?: string; mode?: "now" | "empty" | "night"; painted?: number; card?: boolean }> = ({ f = 0, id = "bk", mode = "now", painted, card = true }) => {
  const F = F_BAK, empty = mode === "empty", night = mode === "night";
  const pnt = painted ?? (empty ? 0 : 1);
  return (
    <g>
      <defs>
        <Grad id={`${id}sk`} stops={night ? [[0, "#0e1217"], [1, "#1f262e"]] : [[0, "#8796a6"], [0.7, "#c9d0d6"], [1, "#dfe3e6"]]} />
        <Grad id={`${id}fc`} stops={[[0, "#525960"], [1, "#454b51"]]} />
      </defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {night ? <NightCity x={0} y={260} w={W} h={400} seed={5} lit={0.12} /> : <g opacity={0.5}>{[[0, 300, 150], [150, 220, 120], [880, 260, 200]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={400} fill="#9aa5b0" />)}</g>}
      {/* left neighbour */}
      <rect x={-20} y={420} width={300} height={F - 420} fill="#3e444a" {...ink(5)} />
      {[520, 760, 1000].map((y, i) => <rect key={i} x={60} y={y} width={150} height={170} fill={night ? (i === 1 ? "#5a4a33" : "#14181c") : "#6c7a88"} {...ink(4)} />)}
      <rect x={-20} y={1240} width={300} height={F - 1240} fill="#353a40" {...ink(4)} />
      {/* bakery building */}
      <rect x={280} y={250} width={820} height={F - 250} fill={`url(#${id}fc)`} {...ink(5)} />
      {Array.from({ length: 34 }).map((_, i) => <line key={i} x1={280} y1={280 + i * 34} x2={1100} y2={280 + i * 34} stroke="#3f454b" strokeWidth={2} opacity={0.5} />)}
      {[[360, 340], [620, 340], [880, 340]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={150} height={190} fill={night ? (i === 2 ? "#5a4a33" : "#14181c") : "#7d8b98"} {...ink(4)} /><line x1={x + 75} y1={y} x2={x + 75} y2={y + 190} stroke="#3f454b" strokeWidth={6} /><rect x={x - 10} y={y + 190} width={170} height={14} fill="#6b7178" {...ink(3)} /></g>)}
      {/* shop sign */}
      <rect x={360} y={620} width={660} height={110} rx={8} fill="#2a2f34" {...ink(5)} />
      {!empty && <text x={690} y={697} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={64} letterSpacing={10} fill="#f2e6d0">BAKERY</text>}
      {/* awning */}
      <Awning x={330} y={780} w={720} painted={pnt} />
      {/* shop window */}
      <rect x={360} y={960} width={440} height={470} fill={empty ? "#2f3439" : "#e9d2a8"} {...ink(5)} />
      {!empty && <g>
        <Light id={`${id}in`} x={580} y={1180} rx={360} ry={300} c="#fff3dc" o={0.55} />
        {[1080, 1210, 1340].map((y, i) => <g key={i}><rect x={380} y={y} width={400} height={12} fill="#8a6a4a" /><Loaves x={420} y={y} n={6} gap={64} s={0.9} /></g>)}
      </g>}
      {empty && <g>
        <rect x={376} y={976} width={408} height={438} fill="#cfc6b4" opacity={0.55} />
        <path d="M400,1000 L760,1380 M520,990 L780,1260" stroke="#fff" strokeWidth={6} opacity={0.25} />
        {card && <g transform="translate(580 1190) rotate(-3)"><rect x={-120} y={-60} width={240} height={120} fill="#e8ecf0" {...ink(4)} /><text x={0} y={-8} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={40} fill={INKC}>FOR</text><text x={0} y={36} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={40} fill={INKC}>RENT</text></g>}
      </g>}
      <line x1={580} y1={960} x2={580} y2={1430} stroke="#2a2f34" strokeWidth={10} />
      <rect x={344} y={1430} width={472} height={F - 1430} fill="#353a40" {...ink(4)} />
      {/* door */}
      <rect x={840} y={960} width={190} height={F - 960} fill="#3a3f45" {...ink(5)} />
      <rect x={862} y={984} width={146} height={300} fill={empty ? "#2a2f34" : "#e9d2a8"} {...ink(3)} />
      {!empty && <g><Light id={`${id}dr`} x={935} y={1130} rx={120} ry={170} c="#fff3dc" o={0.5} /><rect x={890} y={1050} width={90} height={40} rx={6} fill="#2a2f34" /><text x={935} y={1079} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#f2e6d0">OPEN</text></g>}
      <circle cx={1010} cy={1320} r={9} fill="#9aa0a6" {...ink(3)} />
      {/* warm spill on the pavement */}
      {!empty && <path d={`M360,${F} L1030,${F} L1140,${F + 260} L260,${F + 260} Z`} fill={WARM} opacity={night ? 0.16 : 0.08} />}
      {/* pavement, curb, road */}
      <Floor id={id} F={F} vp={[540, 900]} c1={night ? "#262b31" : "#6b7178"} c2={night ? "#1d2126" : "#5c6268"} seam={night ? "#14181c" : "#4f555b"} n={12} />
      <rect x={0} y={1800} width={W} height={20} fill={night ? "#3a4047" : "#8a9096"} {...ink(4)} />
      <rect x={0} y={1820} width={W} height={H - 1820} fill={night ? "#121518" : "#3a3f45"} />
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={i * 260 + 40} y={1880} width={140} height={10} fill="#d8dcdf" opacity={0.5} />)}
      {/* street lamp, left */}
      <rect x={150} y={720} width={18} height={1800 - 720} fill="#3a4047" {...ink(4)} /><path d="M120,710 L198,710 L184,740 L134,740 Z" fill="#4a5057" {...ink(4)} />
      {night && <Light id={`${id}lp`} x={159} y={780} rx={260} ry={260} o={0.42} />}
      <Contact x={159} y={1800} w={80} />
      {!night && <Light id={`${id}sun`} x={200} y={300} rx={900} ry={900} c="#fff6e4" o={0.22} />}
      {night && <rect width={W} height={H} fill="#0a0d12" opacity={0.25} />}
      <Vignette id={id} v={night ? 0.62 : 0.42} />
    </g>
  );
};

/* ---------- 2) Her studio flat at night: bed, one bulb, tiny kitchen, oven, fridge with the MY SHOP note ---------- */
export const F_FLAT = 1660;
export const SetStudioFlat: React.FC<{ f?: number; id?: string; note?: boolean; oven?: number }> = ({ f = 0, id = "sf", note = true, oven = 1 }) => {
  const F = F_FLAT;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#16191c"], [0.6, "#262a2e"], [1, "#22262a"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* peeling wallpaper stripes */}
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={0} width={2} height={F} fill="#fff" opacity={0.025} />)}
      {/* window, left */}
      <rect x={70} y={560} width={300} height={360} fill="#10151b" />
      <NightCity x={70} y={720} w={300} h={200} seed={41} lit={0.12} />
      <circle cx={140} cy={640} r={18} fill="#e8ecf0" opacity={0.75} />
      <rect x={70} y={560} width={300} height={360} fill="none" stroke="#4a5057" strokeWidth={14} /><line x1={220} y1={560} x2={220} y2={920} stroke="#4a5057" strokeWidth={8} />
      <rect x={56} y={920} width={328} height={18} fill="#5c6268" {...ink(4)} />
      {/* bed, left (low) */}
      <g opacity={0.95}><Bed x={250} y={F} w={380} /></g>
      {/* kitchen run, right: shelf, counter, oven, fridge */}
      <rect x={500} y={860} width={340} height={14} fill="#4a5057" {...ink(3)} />
      {[[530, 40, "#8c939a"], [580, 56, "#6b7178"], [640, 34, "#9aa0a6"]].map(([x, h, c], i) => <rect key={i} x={x as number} y={860 - (h as number)} width={36} height={h as number} rx={6} fill={c as string} {...ink(3)} />)}
      <path d="M700,860 L700,790 Q730,770 770,790 L800,860 Z" fill="#cfc6b4" {...ink(3)} /><text x={750} y={838} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={18} fill={INKC}>FLOUR</text>
      <rect x={480} y={1300} width={380} height={F - 1300} fill="#3a3f45" {...ink(5)} />
      <rect x={470} y={1284} width={400} height={22} fill="#7a7f85" {...ink(4)} />
      {/* oven */}
      <rect x={500} y={1330} width={240} height={290} rx={6} fill="#2e3237" {...ink(4)} />
      <rect x={520} y={1350} width={200} height={20} rx={4} fill="#1c1f22" />
      <rect x={530} y={1400} width={180} height={150} rx={10} fill="#141618" {...ink(3)} />
      {oven > 0 && <g><rect x={540} y={1410} width={160} height={130} rx={8} fill={WARM} opacity={0.65 * oven} /><Light id={`${id}ov`} x={620} y={1480} rx={300} ry={220} o={0.3 * oven} /></g>}
      <rect x={760} y={1330} width={90} height={290} rx={6} fill="#454a50" {...ink(3)} />
      {/* fridge */}
      <rect x={880} y={900} width={200} height={F - 900} rx={12} fill="#5c6268" {...ink(5)} />
      <line x1={880} y1={1160} x2={1080} y2={1160} stroke={INKC} strokeWidth={4} />
      <rect x={900} y={1000} width={10} height={90} rx={5} fill="#9aa0a6" /><rect x={900} y={1200} width={10} height={120} rx={5} fill="#9aa0a6" />
      {note && <MyShopNote x={990} y={1040} s={0.9} r={-5} />}
      {/* one bulb */}
      <line x1={680} y1={0} x2={680} y2={720} stroke="#0e1012" strokeWidth={4} />
      <circle cx={680} cy={740} r={22} fill="#fff3dc" {...ink(3)} />
      <Light id={`${id}b`} x={680} y={1100} rx={560} ry={760} o={0.3 + Math.sin(f * 0.21) * 0.006} />
      <Baseboard F={F} c="#2a2e32" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#2f2c2a" c2="#242220" seam="#1a1816" />
      <Vignette id={id} v={0.64} />
    </g>
  );
};

/* ---------- 3) Roadside spot where she sells from a folding table: day or rain ---------- */
export const F_ROAD = 1560;
export const SetRoadside: React.FC<{ f?: number; id?: string; rain?: boolean }> = ({ f = 0, id = "rd", rain = false }) => {
  const F = F_ROAD;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={rain ? [[0, "#2a3038"], [1, "#4a525a"]] : [[0, "#9aa7b4"], [1, "#d5dade"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <g opacity={rain ? 0.6 : 0.45}>{[[0, 600, 220, 460], [230, 520, 180, 540], [420, 640, 260, 420], [700, 480, 200, 580], [910, 580, 200, 480]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={rain ? "#3a4047" : "#8a96a2"} />{Array.from({ length: 6 }).map((_, j) => <rect key={j} x={x + 24 + (j % 2) * (w / 2 - 10)} y={y + 30 + Math.floor(j / 2) * 90} width={40} height={50} fill={rain ? "#2a3038" : "#a9b4be"} />)}</g>)}</g>
      {/* concrete wall with old posters */}
      <rect x={0} y={1080} width={W} height={F - 1080} fill={rain ? "#3e444a" : "#6b7178"} {...ink(5)} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 200 + 80} y1={1080} x2={i * 200 + 80} y2={F} stroke={rain ? "#33383d" : "#5c6268"} strokeWidth={4} />)}
      <rect x={-10} y={1064} width={W + 20} height={22} fill={rain ? "#4a5057" : "#8a9096"} {...ink(4)} />
      {[[120, 1160, -4, "#9aa0a6"], [610, 1140, 3, "#8c939a"], [860, 1180, -2, "#a9aeb3"]].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect width={150} height={200} fill={c as string} opacity={rain ? 0.5 : 0.8} {...ink(3)} /><rect x={20} y={24} width={110} height={14} fill="#5c6268" /><rect x={20} y={52} width={80} height={10} fill="#5c6268" /></g>)}
      {/* bare tree, right */}
      <path d="M930,1560 L940,880 M940,1100 L860,980 M940,1000 L1010,900 M940,1180 L1030,1090" stroke={rain ? "#22272c" : "#4a4440"} strokeWidth={18} strokeLinecap="round" fill="none" />
      <ellipse cx={940} cy={860} rx={150} ry={110} fill={rain ? "#2e3539" : "#7d8a80"} opacity={0.85} {...ink(4)} />
      {/* pavement, curb, road */}
      <Floor id={id} F={F} vp={[540, 900]} c1={rain ? "#2a3038" : "#7a8086"} c2={rain ? "#21262c" : "#6b7178"} seam={rain ? "#181c20" : "#5c6268"} n={12} />
      <rect x={0} y={1790} width={W} height={20} fill={rain ? "#3a4047" : "#9aa0a6"} {...ink(4)} />
      <rect x={0} y={1810} width={W} height={H - 1810} fill={rain ? "#15181c" : "#3a3f45"} />
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={i * 260 + 100} y={1870} width={140} height={10} fill="#d8dcdf" opacity={0.45} />)}
      {rain && <g><path d={`M0,${F + 40} L${W},${F + 40} L${W},${F + 220} L0,${F + 260} Z`} fill="#8fa3b3" opacity={0.06} /><Rain f={f} F={F} /></g>}
      {!rain && <Light id={`${id}sun`} x={300} y={400} rx={900} ry={900} c="#fff6e4" o={0.2} />}
      <Vignette id={id} v={rain ? 0.62 : 0.45} />
    </g>
  );
};

/* ---------- 4) The shop inside: empty (just rented) or done (DAY 1,460) ---------- */
export const F_SHOP = 1640;
export const SetShopInside: React.FC<{ f?: number; id?: string; done?: boolean; note?: boolean }> = ({ f = 0, id = "si", done = false, note }) => {
  const F = F_SHOP, showNote = note ?? done;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={done ? [[0, "#3a3532"], [0.6, "#4a4440"], [1, "#433d39"]] : [[0, "#2e3236"], [0.6, "#3c4146"], [1, "#363b40"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* big front window, left: daylight street */}
      <rect x={40} y={520} width={360} height={820} fill="#c9d0d6" />
      <rect x={40} y={1040} width={360} height={300} fill="#9aa5b0" opacity={0.6} />
      <rect x={40} y={520} width={360} height={820} fill="none" stroke="#5c6268" strokeWidth={16} /><line x1={220} y1={520} x2={220} y2={1340} stroke="#5c6268" strokeWidth={10} />
      <path d={`M400,560 L700,${F} L400,${F} Z`} fill="#fff6e4" opacity={0.05} />
      {!done && <g>
        {/* bare walls: old marks, a loose wire, dust */}
        <rect x={560} y={760} width={240} height={140} fill="#000" opacity={0.08} /><rect x={830} y={980} width={180} height={300} fill="#000" opacity={0.06} />
        <path d="M700,0 L700,420 Q690,470 720,500" fill="none" stroke="#0e1012" strokeWidth={4} /><circle cx={720} cy={510} r={14} fill="#9aa0a6" {...ink(3)} />
        {Array.from({ length: 30 }).map((_, i) => { const r = rng(i + 5); return <circle key={i} cx={420 + r() * 620} cy={300 + r() * 1200} r={2} fill="#fff" opacity={0.12 + 0.06 * Math.sin(f * 0.1 + i)} />; })}
        <Light id={`${id}d`} x={300} y={1200} rx={560} ry={560} c="#fff6e4" o={0.16} />
      </g>}
      {done && <g>
        {/* bread shelves on the back wall */}
        <rect x={470} y={600} width={560} height={720} fill="#3a322c" {...ink(5)} />
        {[780, 960, 1140, 1300].map((y, i) => <g key={i}><rect x={480} y={y} width={540} height={14} fill="#8a6a4a" {...ink(3)} /><Loaves x={530} y={y} n={8} gap={64} s={0.95} /></g>)}
        {/* menu board */}
        <rect x={500} y={380} width={500} height={170} rx={8} fill="#1f2326" {...ink(5)} />
        {[0, 1, 2].map((i) => <g key={i}><rect x={530} y={410 + i * 44} width={260} height={16} rx={6} fill="#d8dcdf" opacity={0.6} /><rect x={900} y={410 + i * 44} width={70} height={16} rx={6} fill="#d8dcdf" opacity={0.6} /></g>)}
        {/* pendant lamps */}
        {[560, 820].map((x, i) => <g key={i}><line x1={x} y1={0} x2={x} y2={250} stroke="#0e1012" strokeWidth={4} /><path d={`M${x - 50},310 L${x + 50},310 L${x + 26},250 L${x - 26},250 Z`} fill="#5c6268" {...ink(4)} /><ellipse cx={x} cy={310} rx={50} ry={8} fill={WARM} /><Light id={`${id}p${i}`} x={x} y={900} rx={420} ry={700} o={0.22} /></g>)}
      </g>}
      {showNote && <MyShopNote x={1040} y={1000} s={0.7} r={4} />}
      <Baseboard F={F} c={done ? "#352f2b" : "#2c3034"} />
      <Floor id={id} F={F} vp={[540, 900]} c1={done ? "#4a3f36" : "#3a3734"} c2={done ? "#3a312a" : "#2e2c2a"} seam={done ? "#2a231e" : "#222020"} />
      <Vignette id={id} v={0.5} />
    </g>
  );
};
/** Shop counter with a glass bread case. Origin = top-front-centre. */
export const ShopCounter: React.FC<{ x?: number; y?: number; w?: number; h?: number }> = ({ x = 540, y = 1440, w = 1000, h = 480 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={h} fill="#5a4a3e" {...ink(5)} />
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-w / 2 + (i + 1) * w / 7} y1={20} x2={-w / 2 + (i + 1) * w / 7} y2={h} stroke="#4a3d33" strokeWidth={4} />)}
    <rect x={-w / 2 - 14} y={-24} width={w + 28} height={28} rx={6} fill="#c9cdd1" {...ink(4)} />
  </g>
);

/* ---------- board ---------- */
const SETS: { el: React.FC<{ f?: number; id?: string }>; name: string; front?: React.ReactNode; reuse?: boolean }[] = [
  { el: (p) => <SetBakeryStreet {...p} mode="now" />, name: "OPEN + END · the bakery, now" },
  { el: (p) => <SetBakeryStreet {...p} mode="empty" />, name: "DAY 1,204 · empty, FOR RENT" },
  { el: SetStudioFlat, name: "DAY 1–512 · her studio flat, night" },
  { el: (p) => <SetRoadside {...p} />, name: "DAY 15 · 873 · 990 · roadside table" },
  { el: (p) => <SetRoadside {...p} rain />, name: "DAY 112 · roadside, rain" },
  { el: (p) => <SetRainStreet {...p} rain={false} />, name: "DAY 180 · walk home (Day 1)", reuse: true },
  { el: (p) => <SetShopInside {...p} />, name: "DAY 1,204 · shop inside, empty" },
  { el: (p) => <SetShopInside {...p} done />, name: "DAY 1,300+ · shop inside, done", front: <ShopCounter /> },
];
export const D3SB_W = 2280, D3SB_H = 1640;
export const Day03SetsBoard: React.FC = () => {
  const cw = 380, ch = 676, gx = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D3SB_W} ${D3SB_H}`} width="100%" height="100%">
        <text x={gx} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 3 · OVERNIGHT · Step 1 · background sets (empty, no characters)</text>
        {SETS.map((S, i) => {
          const col = i % 4, row = Math.floor(i / 4);
          const x = gx + col * (cw + 180) + 60, y = 110 + row * (ch + 90);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el f={30} id={`d3b${i}`} />{S.front}</svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke={S.reuse ? "#555" : ORANGE_D} strokeWidth={S.reuse ? 2 : 4} />
              <text x={x} y={y + ch + 40} fontFamily={BOLD} fontWeight={800} fontSize={24} fill={S.reuse ? "#999" : "#ddd"}>{S.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
/** One set at full size (for close-up checks). */
export const Day03SetFull: React.FC<{ i: number }> = ({ i }) => {
  const S = SETS[i];
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S.el f={30} id={`d3f${i}`} />{S.front}</svg></AbsoluteFill>;
};
