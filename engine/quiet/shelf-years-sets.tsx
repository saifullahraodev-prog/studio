// SHELVED 2026-12-14 (owner: story not dramatic enough). Saved for a later video; Day 5 "SCARS" reuses some of these.
// "YEARS" (grandchild -> grandpa) background sets, in the Day 1-4 look: gradient skies/walls, ink outlines,
// perspective floors, soft light pools, vignette. 1080x1920, empty of people.
// Accent colour for this episode: MUSTARD only (the lunch tin, his wife's scarf: both props). Sets stay gray.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, rng, W, H } from "./kit";
import { Baseboard, Contact, Floor, INKC, Light, NightCity, Vignette, WARM, ink } from "./day01-sets";
import { SetRunStreet } from "./day04-sets";

export const MUSTARD = "#e0a83a", MUSTARD2 = "#f2c869", MUSTARD_D = "#a87a22";

type Pt = [number, number];
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
export const Rain5: React.FC<{ f: number; F: number; n?: number; o?: number; seed?: number }> = ({ f, F, n = 150, o = 0.35, seed = 91 }) => {
  const r = rng(seed);
  const drops = Array.from({ length: n }, () => ({ x: r() * (W + 300), y: r() * H, l: 40 + r() * 60 }));
  return (
    <g>
      <g stroke="#cdd6e0" strokeWidth={3} opacity={o}>{drops.map((q, i) => { const y = (q.y + f * 42) % H; const x = q.x - (y / H) * 240; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + q.l} />; })}</g>
      {Array.from({ length: 10 }).map((_, i) => { const k = ((f + i * 9) % 30) / 30; const rr = rng(i * 7 + seed); const x = rr() * W, y = F + 30 + rr() * 220; return <ellipse key={i} cx={x} cy={y} rx={6 + k * 22} ry={2 + k * 5} fill="none" stroke="#cdd6e0" strokeWidth={2} opacity={0.4 * (1 - k)} />; })}
    </g>
  );
};
/** Brick texture inside a rectangle. */
export const Bricks: React.FC<{ x: number; y: number; w: number; h: number; c: string; m: string; bw?: number; bh?: number }> = ({ x, y, w, h, c, m, bw = 72, bh = 30 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} {...ink(5)} />
    {Array.from({ length: Math.floor(h / bh) }).map((_, j) => <line key={j} x1={x} y1={y + (j + 1) * bh} x2={x + w} y2={y + (j + 1) * bh} stroke={m} strokeWidth={3} />)}
    {Array.from({ length: Math.floor(h / bh) }).map((_, j) => Array.from({ length: Math.ceil(w / bw) }).map((__, i) => { const bx = x + i * bw + (j % 2) * (bw / 2); return bx > x && bx < x + w ? <line key={`${j}-${i}`} x1={bx} y1={y + j * bh} x2={bx} y2={y + (j + 1) * bh} stroke={m} strokeWidth={3} /> : null; }))}
  </g>
);

/* ---------- 1) The living room, now (hook, empty-chair flash, baby photo, reply) ---------- */
export const F_LIV = 1660;
export const ARM_X = 300, ARM_SEAT = 1360;      // armchair (faces right), seat height
export const SOFA_X = 680, SOFA_SEAT = 1420;    // sofa along the back, teen sits on the floor in front of it
export const PHOTO: Pt = [800, 760];             // the frame where the baby photo hangs (photo itself is a prop)
export const SetLivingNow: React.FC<{ f?: number; id?: string; lamp?: number }> = ({ f = 0, id = "lv5", lamp = 1 }) => {
  const F = F_LIV;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#2c2a28"], [0.6, "#3a3734"], [1, "#34312e"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={0} width={20} height={F} fill="#fff" opacity={0.02} />)}
      {/* dado rail */}
      <rect y={F - 560} width={W} height={12} fill="#4a4642" {...ink(3)} />
      {/* night window with curtains */}
      <rect x={430} y={440} width={260} height={340} fill="#10151b" />
      <NightCity x={430} y={620} w={260} h={160} seed={33} lit={0.12} />
      <rect x={430} y={440} width={260} height={340} fill="none" stroke="#5a5550" strokeWidth={14} /><line x1={560} y1={440} x2={560} y2={780} stroke="#5a5550" strokeWidth={8} />
      <path d="M400,420 L470,420 Q450,620 480,800 L400,800 Z" fill="#55504a" {...ink(4)} />
      <path d="M720,420 L650,420 Q670,620 640,800 L720,800 Z" fill="#55504a" {...ink(4)} />
      <rect x={380} y={408} width={360} height={16} rx={8} fill="#6b655e" {...ink(3)} />
      {/* picture frames: an old wedding frame + the frame for the baby photo (prop) */}
      <rect x={110} y={600} width={170} height={210} rx={4} fill="#6b5a44" {...ink(4)} /><rect x={128} y={618} width={134} height={174} fill="#8a8580" />
      <rect x={PHOTO[0] - 90} y={PHOTO[1] - 110} width={180} height={220} rx={4} fill="#6b5a44" {...ink(4)} />
      <rect x={PHOTO[0] - 72} y={PHOTO[1] - 92} width={144} height={184} fill="#8a8580" />
      {/* wall clock */}
      <g transform="translate(940 560)"><circle r={56} fill="#d8d4cc" {...ink(5)} /><line x1={0} y1={0} x2={18} y2={-30} stroke={INKC} strokeWidth={7} strokeLinecap="round" /><line x1={0} y1={0} x2={-6} y2={40} stroke={INKC} strokeWidth={5} strokeLinecap="round" /></g>
      {/* sofa along the back wall (right) */}
      <g>
        <rect x={SOFA_X - 40} y={SOFA_SEAT - 230} width={520} height={210} rx={34} fill="#4f5358" {...ink(5)} />
        <rect x={SOFA_X - 40} y={SOFA_SEAT - 20} width={520} height={F - SOFA_SEAT} rx={20} fill="#5c6166" {...ink(5)} />
        <rect x={SOFA_X - 70} y={SOFA_SEAT - 110} width={70} height={F - SOFA_SEAT + 90} rx={26} fill="#555a5f" {...ink(5)} />
        {[SOFA_X + 30, SOFA_X + 420].map((x) => <rect key={x} x={x} y={F - 4} width={16} height={18} fill="#1e1c1a" />)}
      </g>
      {/* armchair (faces right), side table beside it (the lunch tin is a prop) */}
      <g>
        <rect x={ARM_X - 170} y={ARM_SEAT - 330} width={90} height={F - ARM_SEAT + 330 - 20} rx={36} fill="#5d4e44" {...ink(5)} />
        <rect x={ARM_X - 160} y={ARM_SEAT - 10} width={300} height={F - ARM_SEAT - 10} rx={22} fill="#6b5a4e" {...ink(5)} />
        <rect x={ARM_X - 160} y={ARM_SEAT - 20} width={290} height={38} rx={16} fill="#7a685a" {...ink(4)} />
        <rect x={ARM_X + 90} y={ARM_SEAT - 90} width={60} height={F - ARM_SEAT + 70} rx={24} fill="#64544a" {...ink(5)} />
        {[ARM_X - 140, ARM_X + 120].map((x) => <rect key={x} x={x} y={F - 22} width={16} height={22} fill="#1e1c1a" />)}
        <Contact x={ARM_X} y={F} w={340} />
      </g>
      <g>
        <rect x={ARM_X + 176} y={F - 300} width={14} height={300} fill="#3a2e26" /><rect x={ARM_X + 246} y={F - 300} width={14} height={300} fill="#3a2e26" />
        <rect x={ARM_X + 160} y={F - 318} width={116} height={22} rx={4} fill="#5a4636" {...ink(4)} />
      </g>
      {/* floor lamp behind the armchair */}
      <rect x={70} y={860} width={12} height={F - 860} fill="#2a2622" {...ink(3)} />
      <path d={`M10,870 L142,870 L116,780 L36,780 Z`} fill="#d8c08a" {...ink(4)} />
      {lamp > 0 && <Light id={`${id}lp`} x={90} y={900} rx={700} ry={760} c={WARM} o={0.42 * lamp} />}
      <Baseboard F={F} c="#2a2724" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#4a3e34" c2="#3a302a" seam="#2a221c" />
      {/* rug */}
      <ellipse cx={560} cy={F + 120} rx={470} ry={70} fill="#5a4c40" opacity={0.8} {...ink(4)} />
      <ellipse cx={560} cy={F + 120} rx={420} ry={52} fill="none" stroke="#7a6a56" strokeWidth={5} opacity={0.6} />
      <Vignette id={id} v={0.62} />
    </g>
  );
};

/* ---------- 2) Street with the school (left) and the factory gate (right). mode 1961 morning / closed (1979 rain) ---------- */
export const F_FAC = 1640;
export const SCHOOL_GATE_X = 200, FAC_GATE_X = 800;  // gate centres
export const SetFactoryStreet: React.FC<{ f?: number; id?: string; mode?: "open" | "closed" }> = ({ f = 0, id = "fs", mode = "open" }) => {
  const F = F_FAC, closed = mode === "closed";
  const sky: [number, string][] = closed ? [[0, "#262c33"], [1, "#454c54"]] : [[0, "#8f9aa6"], [0.7, "#d2d4d4"], [1, "#e2ddd6"]];
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={sky} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* factory chimney + sheds behind the wall */}
      <rect x={830} y={260} width={90} height={900} fill={closed ? "#3a3f45" : "#6b6f73"} {...ink(5)} />
      {[330, 420].map((y) => <rect key={y} x={826} y={y} width={98} height={14} fill={closed ? "#2e3338" : "#5a5e62"} />)}
      {!closed && Array.from({ length: 6 }).map((_, i) => { const k = ((f * 0.6 + i * 22) % 130) / 130; return <circle key={i} cx={875 + k * 160 + Math.sin(i * 2 + f * 0.03) * 20} cy={240 - k * 300} r={40 + k * 70} fill="#c9c6c0" opacity={0.55 * (1 - k)} />; })}
      <path d="M560,1100 L560,900 L700,820 L840,900 L840,1100 Z" fill={closed ? "#30353a" : "#62666a"} {...ink(5)} />
      <path d="M860,1100 L860,960 L1000,880 L1120,960 L1120,1100 Z" fill={closed ? "#2c3136" : "#5a5e62"} {...ink(5)} />
      {/* school building (left) */}
      <rect x={-20} y={760} width={440} height={F - 760} fill={closed ? "#3e444a" : "#8a8580"} {...ink(5)} />
      <path d="M-40,770 L200,600 L440,770 Z" fill={closed ? "#33383d" : "#6f6a65"} {...ink(5)} />
      <rect x={170} y={520} width={60} height={110} fill={closed ? "#33383d" : "#6f6a65"} {...ink(4)} />
      <path d="M160,525 L200,480 L240,525 Z" fill={closed ? "#2a2e32" : "#5a5550"} {...ink(4)} />
      <circle cx={200} cy={570} r={14} fill={closed ? "#555" : "#c9b26a"} {...ink(3)} />
      {[40, 280].map((x) => [840, 1040].map((y) => <rect key={`${x}${y}`} x={x} y={y} width={100} height={130} fill={closed ? "#1d2126" : "#5f6c78"} {...ink(3)} />))}
      <rect x={70} y={790} width={260} height={46} rx={6} fill={closed ? "#2a2e32" : "#d8d2c6"} {...ink(3)} />
      <text x={200} y={826} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={34} letterSpacing={6} fill={INKC}>SCHOOL</text>
      {/* school railings + open gate */}
      <g stroke={INKC} strokeWidth={6}>{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-10 + i * 22} y1={F - 200} x2={-10 + i * 22} y2={F} />)}{Array.from({ length: 6 }).map((_, i) => <line key={`b${i}`} x1={300 + i * 22} y1={F - 200} x2={300 + i * 22} y2={F} />)}</g>
      <line x1={-20} y1={F - 180} x2={110} y2={F - 180} stroke={INKC} strokeWidth={6} /><line x1={290} y1={F - 180} x2={420} y2={F - 180} stroke={INKC} strokeWidth={6} />
      {[110, 290].map((x) => <rect key={x} x={x - 14} y={F - 250} width={28} height={250} fill="#6b6f73" {...ink(4)} />)}
      {/* factory brick wall (right) with the big iron gate */}
      <Bricks x={430} y={1120} w={680} h={F - 1120} c={closed ? "#4a4440" : "#7a6e66"} m={closed ? "#3a3532" : "#655b54"} />
      <rect x={FAC_GATE_X - 180} y={1040} width={360} height={F - 1040} fill={closed ? "#2a2e32" : "#3c4146"} />
      {[FAC_GATE_X - 200, FAC_GATE_X + 200].map((x) => <rect key={x} x={x - 26} y={1000} width={52} height={F - 1000} fill={closed ? "#3a3f45" : "#6b6f73"} {...ink(5)} />)}
      <rect x={FAC_GATE_X - 230} y={980} width={460} height={60} rx={6} fill={closed ? "#30353a" : "#55595d"} {...ink(5)} />
      <text x={FAC_GATE_X} y={1024} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={34} letterSpacing={8} fill={closed ? "#6b7076" : "#e2ddd6"}>WORKS</text>
      {/* gate bars: open = swung back (thin slivers at the posts); closed = shut across */}
      {closed
        ? <g stroke="#1e2226" strokeWidth={8}>{Array.from({ length: 15 }).map((_, i) => <line key={i} x1={FAC_GATE_X - 168 + i * 24} y1={1060} x2={FAC_GATE_X - 168 + i * 24} y2={F} />)}<line x1={FAC_GATE_X - 174} y1={1180} x2={FAC_GATE_X + 174} y2={1180} strokeWidth={10} /><line x1={FAC_GATE_X - 174} y1={1500} x2={FAC_GATE_X + 174} y2={1500} strokeWidth={10} /><line x1={FAC_GATE_X} y1={1060} x2={FAC_GATE_X} y2={F} strokeWidth={14} /></g>
        : <g stroke="#2a2e32" strokeWidth={7}>{[0, 1, 2].map((i) => <line key={i} x1={FAC_GATE_X - 168 + i * 14} y1={1060} x2={FAC_GATE_X - 168 + i * 14} y2={F} />)}{[0, 1, 2].map((i) => <line key={`r${i}`} x1={FAC_GATE_X + 168 - i * 14} y1={1060} x2={FAC_GATE_X + 168 - i * 14} y2={F} />)}</g>}
      {/* pavement */}
      <Floor id={id} F={F} vp={[540, 900]} c1={closed ? "#2a3038" : "#8a8680"} c2={closed ? "#21262c" : "#7a7670"} seam={closed ? "#181c20" : "#66625c"} n={12} />
      <rect x={0} y={1800} width={W} height={20} fill={closed ? "#3a4047" : "#a09a92"} {...ink(4)} />
      <rect x={0} y={1820} width={W} height={H - 1820} fill={closed ? "#15181c" : "#4a4744"} />
      {closed && <g><path d={`M0,${F + 40} L${W},${F + 40} L${W},${F + 160} L0,${F + 160} Z`} fill="#8fa3b3" opacity={0.06} /><Rain5 f={f} F={F} /></g>}
      {!closed && <Light id={`${id}sun`} x={180} y={300} rx={900} ry={900} c="#fff3dc" o={0.24} />}
      {closed && <rect width={W} height={H} fill="#0a0d12" opacity={0.15} />}
      <Vignette id={id} v={closed ? 0.62 : 0.42} />
    </g>
  );
};

/* ---------- 3) Night train platform (1970). The train itself is a prop that slides along the track. ---------- */
export const F_PLAT = 1700;           // where people stand
export const TRACK_Y = 1450;          // bottom of the train
export const SetPlatform: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "pl" }) => {
  const F = F_PLAT;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#0e1217"], [1, "#262d36"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <NightCity x={0} y={760} w={W} h={360} seed={44} lit={0.08} />
      {/* station roof canopy + columns */}
      <rect x={-20} y={300} width={W + 40} height={70} fill="#2e343a" {...ink(5)} />
      <path d={`M-20,370 L${W + 20},370 L${W + 20},400 L-20,400 Z`} fill="#22272c" />
      {[150, 930].map((x) => <g key={x}><rect x={x - 16} y={400} width={32} height={F - 400} fill="#3a4047" {...ink(4)} /><Contact x={x} y={F} w={70} /></g>)}
      {/* hanging lamps */}
      {[360, 720].map((x, i) => <g key={x}><line x1={x} y1={400} x2={x} y2={520} stroke="#111" strokeWidth={4} /><path d={`M${x - 40},560 L${x + 40},560 L${x + 22},520 L${x - 22},520 Z`} fill="#4a5057" {...ink(3)} /><ellipse cx={x} cy={562} rx={26} ry={6} fill="#fff3dc" /><Light id={`${id}l${i}`} x={x} y={900} rx={420} ry={720} c="#fff3dc" o={0.24} /></g>)}
      {/* station clock + sign */}
      <g transform="translate(540 470)"><circle r={44} fill="#dfe3e6" {...ink(5)} /><line x1={0} y1={0} x2={0} y2={-30} stroke={INKC} strokeWidth={6} strokeLinecap="round" /><line x1={0} y1={0} x2={22} y2={10} stroke={INKC} strokeWidth={5} strokeLinecap="round" /></g>
      <rect x={760} y={640} width={260} height={64} rx={6} fill="#dfe3e6" {...ink(4)} />
      <text x={890} y={684} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={30} letterSpacing={4} fill={INKC}>PLATFORM 2</text>
      {/* track bed behind the platform */}
      <rect y={TRACK_Y - 20} width={W} height={50} fill="#1a1d20" />
      <rect y={TRACK_Y - 8} width={W} height={8} fill="#6b7178" />
      {/* platform */}
      <rect y={TRACK_Y + 20} width={W} height={H - TRACK_Y - 20} fill="#5a6066" />
      <rect y={TRACK_Y + 20} width={W} height={26} fill="#d8c86a" opacity={0.8} {...ink(3)} />
      <Floor id={id} F={TRACK_Y + 46} vp={[540, 900]} c1="#5a6066" c2="#4a5056" seam="#3a4046" n={14} />
      {/* bench */}
      <g transform={`translate(110 ${F + 40})`}><rect x={-90} y={-90} width={180} height={16} fill="#6b5a4a" {...ink(3)} /><rect x={-90} y={-140} width={180} height={14} fill="#6b5a4a" {...ink(3)} /><rect x={-76} y={-74} width={12} height={74} fill="#2a2e32" /><rect x={64} y={-74} width={12} height={74} fill="#2a2e32" /></g>
      <Vignette id={id} v={0.66} />
    </g>
  );
};

/* ---------- 4) His small house at night in the rain (1979). door 0 shut .. 1 open (warm light spills out) ---------- */
export const F_DOOR = 1640;
export const DOOR_X = 640;            // door centre
export const SetHouseDoor: React.FC<{ f?: number; id?: string; door?: number; rain?: boolean }> = ({ f = 0, id = "hd5", door = 0, rain = true }) => {
  const F = F_DOOR, dw = 220, dh = 440;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#14181d"], [1, "#2a3038"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* house front */}
      <path d={`M120,860 L540,600 L960,860 Z`} fill="#2a2e33" {...ink(6)} />
      <Bricks x={140} y={860} w={800} h={F - 860} c="#4a4440" m="#3a3532" />
      {/* lit window (left) */}
      <rect x={220} y={1000} width={220} height={220} fill="#e8c27a" {...ink(5)} />
      <line x1={330} y1={1000} x2={330} y2={1220} stroke={INKC} strokeWidth={8} /><line x1={220} y1={1110} x2={440} y2={1110} stroke={INKC} strokeWidth={8} />
      <Light id={`${id}w`} x={330} y={1110} rx={300} ry={300} c={WARM} o={0.35} />
      {/* door opening + the door swinging inward */}
      <rect x={DOOR_X - dw / 2} y={F - dh} width={dw} height={dh} fill="#f3d08a" />
      {door > 0 && <Light id={`${id}d`} x={DOOR_X} y={F - 100} rx={360 * door} ry={300} c={WARM} o={0.5 * door} />}
      <rect x={DOOR_X - dw / 2} y={F - dh} width={dw * (1 - door * 0.82)} height={dh} fill="#3a3f45" {...ink(5)} />
      {door < 0.6 && <circle cx={DOOR_X - dw / 2 + dw * (1 - door * 0.82) - 26} cy={F - dh / 2} r={10} fill="#c9cdd1" {...ink(3)} />}
      <rect x={DOOR_X - dw / 2 - 16} y={F - dh - 16} width={dw + 32} height={dh + 16} fill="none" stroke="#5a5550" strokeWidth={14} />
      <rect x={DOOR_X - dw / 2 - 40} y={F - 6} width={dw + 80} height={24} fill="#5a5550" {...ink(4)} />
      {/* porch lamp */}
      <rect x={DOOR_X + dw / 2 + 30} y={F - dh - 10} width={26} height={40} rx={6} fill="#e8c27a" {...ink(3)} />
      <Light id={`${id}p`} x={DOOR_X + dw / 2 + 43} y={F - dh + 20} rx={260} ry={320} c={WARM} o={0.22} />
      <Floor id={id} F={F} vp={[540, 900]} c1="#2a3038" c2="#21262c" seam="#181c20" n={12} />
      {rain && <Rain5 f={f} F={F} />}
      <rect width={W} height={H} fill="#0a0d12" opacity={0.12} />
      <Vignette id={id} v={0.62} />
    </g>
  );
};

/* ---------- 5) Docks (1963): crane, ship hull, water, sack pile ---------- */
export const F_DOCK = 1600;
export const SetDocks: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "dk" }) => {
  const F = F_DOCK;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#3a424b"], [1, "#7a838c"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* crane */}
      <g stroke="#2a2f34" strokeWidth={10} fill="none"><path d="M180,1200 L180,320 L860,320" /><path d="M180,420 L300,320 M300,320 L300,420 M300,420 L420,320 M420,320 L420,420 M420,420 L540,320" strokeWidth={6} /><line x1={180} y1={420} x2={860} y2={420} strokeWidth={6} /><line x1={760} y1={420} x2={760} y2={760} strokeWidth={4} /></g>
      <rect x={730} y={760} width={60} height={40} fill="#4a5057" {...ink(3)} />
      {/* ship hull */}
      <path d="M380,1040 L1120,1040 L1120,1240 L460,1240 Z" fill="#3a4047" {...ink(6)} />
      <rect x={620} y={900} width={220} height={140} fill="#4a5057" {...ink(5)} /><rect x={660} y={830} width={50} height={70} fill="#2a2f34" {...ink(4)} />
      {/* water */}
      <rect y={1240} width={W} height={120} fill="#4f5c66" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${((i * 160 + f * 2) % 1240) - 120},${1270 + (i % 3) * 30} q30,-12 60,0 t60,0`} stroke="#7a8a96" strokeWidth={4} fill="none" />)}
      {/* quay edge + bollard */}
      <rect y={1360} width={W} height={40} fill="#6b7076" {...ink(5)} />
      <g transform="translate(940 1360)"><rect x={-26} y={-60} width={52} height={60} rx={10} fill="#2a2f34" {...ink(4)} /><rect x={-36} y={-70} width={72} height={18} rx={8} fill="#2a2f34" {...ink(4)} /></g>
      {/* quay planks */}
      <Floor id={id} F={1400} vp={[540, 900]} c1="#6b6258" c2="#5a5249" seam="#463f37" n={14} />
      {/* sack pile (left) */}
      {[[90, 1560], [230, 1560], [160, 1490], [70, 1430], [210, 1440]].map(([x, y], i) => <g key={i}><path d={`M${x - 80},${y} Q${x - 86},${y - 70} ${x - 60},${y - 80} L${x + 60},${y - 80} Q${x + 86},${y - 70} ${x + 80},${y} Z`} fill={i % 2 ? "#a09684" : "#958b7a"} {...ink(4)} /><line x1={x - 40} y1={y - 40} x2={x + 40} y2={y - 40} stroke="#7a705f" strokeWidth={4} /></g>)}
      <Contact x={160} y={F - 30} w={320} />
      <rect width={W} height={H} fill="#1a2028" opacity={0.1} />
      <Vignette id={id} v={0.55} />
    </g>
  );
};

/* ---------- 6) Registry office steps (1974), daytime ---------- */
export const F_REG = 1560;
export const SetRegistry: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "rg" }) => {
  const F = F_REG;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#9aa5b0"], [1, "#dfe2e3"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* stone building */}
      <rect x={-20} y={420} width={W + 40} height={F - 420} fill="#b4b0a8" {...ink(5)} />
      <path d={`M-20,420 L540,240 L${W + 20},420 Z`} fill="#a19c94" {...ink(5)} />
      <rect x={60} y={460} width={960} height={70} fill="#9a958d" {...ink(4)} />
      <text x={540} y={510} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={40} letterSpacing={10} fill="#4a4642">REGISTRY OFFICE</text>
      {[150, 380, 700, 930].map((x) => <g key={x}><rect x={x - 40} y={560} width={80} height={F - 560 - 150} fill="#c9c5bd" {...ink(5)} />{[0, 1, 2].map((k) => <line key={k} x1={x - 24 + k * 24} y1={580} x2={x - 24 + k * 24} y2={F - 170} stroke="#a8a49c" strokeWidth={4} />)}<rect x={x - 54} y={F - 170} width={108} height={24} fill="#a8a49c" {...ink(4)} /><rect x={x - 54} y={550} width={108} height={22} fill="#a8a49c" {...ink(4)} /></g>)}
      {/* doors */}
      <rect x={440} y={800} width={200} height={F - 800 - 150} fill="#4a4440" {...ink(5)} /><line x1={540} y1={800} x2={540} y2={F - 150} stroke={INKC} strokeWidth={5} />
      {/* steps */}
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-20 + k * 0} y={F - 150 + k * 30} width={W + 40} height={32} fill={k % 2 ? "#a8a49c" : "#b8b4ac"} {...ink(3)} />)}
      <Floor id={id} F={F} vp={[540, 900]} c1="#9a968e" c2="#8a867e" seam="#77736b" n={10} />
      <Light id={`${id}sun`} x={850} y={300} rx={900} ry={900} c="#fff6e4" o={0.28} />
      <Vignette id={id} v={0.4} />
    </g>
  );
};

/* ---------- 7) Watch yard at night (1980): fence, crates, guard hut ---------- */
export const F_YARD = 1620;
export const SetWatchYard: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "wy" }) => {
  const F = F_YARD;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#0a0d11"], [1, "#1c2229"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <circle cx={860} cy={360} r={46} fill="#d8dde2" opacity={0.8} />
      <NightCity x={0} y={900} w={W} h={260} seed={61} lit={0.05} />
      {/* chain-link fence */}
      <rect y={1000} width={W} height={300} fill="#0e1216" opacity={0.4} />
      <g stroke="#4a5057" strokeWidth={2} opacity={0.7}>{Array.from({ length: 40 }).map((_, i) => <line key={i} x1={i * 30 - 300} y1={1300} x2={i * 30} y2={1000} />)}{Array.from({ length: 40 }).map((_, i) => <line key={`b${i}`} x1={i * 30} y1={1300} x2={i * 30 - 300} y2={1000} />)}</g>
      {[60, 400, 740, 1060].map((x) => <rect key={x} x={x - 8} y={980} width={16} height={330} fill="#3a4047" {...ink(3)} />)}
      <line x1={0} y1={990} x2={W} y2={990} stroke="#3a4047" strokeWidth={8} />
      {/* crates */}
      {[[820, F, 220, 180], [940, F - 180, 160, 140], [700, F, 150, 120]].map(([x, y, w, h], i) => <g key={i}><rect x={x - w / 2} y={y - h} width={w} height={h} fill="#3e3a34" {...ink(4)} /><line x1={x - w / 2} y1={y - h} x2={x + w / 2} y2={y} stroke="#2a2622" strokeWidth={5} /><line x1={x + w / 2} y1={y - h} x2={x - w / 2} y2={y} stroke="#2a2622" strokeWidth={5} /></g>)}
      <Contact x={840} y={F} w={420} />
      {/* guard hut (left) with a lit window */}
      <rect x={20} y={1160} width={260} height={F - 1160} fill="#2e3338" {...ink(5)} />
      <path d="M0,1170 L150,1090 L300,1170 Z" fill="#23272b" {...ink(5)} />
      <rect x={70} y={1240} width={150} height={110} fill="#d8b46a" {...ink(4)} />
      <Light id={`${id}h`} x={145} y={1295} rx={260} ry={240} c={WARM} o={0.3} />
      <Floor id={id} F={F} vp={[540, 900]} c1="#2a2e33" c2="#1e2226" seam="#15181b" n={10} />
      <Vignette id={id} v={0.7} />
    </g>
  );
};

/* ---------- 8) Their house being built (1992): field, half-built brick wall (rows = how high) ---------- */
export const F_BUILD = 1600;
export const SetHouseBuild: React.FC<{ f?: number; id?: string; rows?: number }> = ({ f = 0, id = "hb", rows = 14 }) => {
  const F = F_BUILD, bh = 30, wx = 120, ww = 760;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#8c99a6"], [0.7, "#dcd8d0"], [1, "#e8dfd2"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <g opacity={0.5}>{[60, 300, 620, 900].map((x, i) => <circle key={i} cx={x} cy={1180} r={140} fill="#9aa59c" />)}</g>
      <rect y={1200} width={W} height={F - 1200} fill="#8a8f84" />
      {/* scaffold poles + plank */}
      {[wx - 40, wx + ww + 40].map((x) => <rect key={x} x={x - 8} y={900} width={16} height={F - 900} fill="#6b6f73" {...ink(3)} />)}
      <rect x={wx - 60} y={F - rows * bh - 40} width={ww + 120} height={18} fill="#8a7a62" {...ink(3)} />
      {/* the wall, `rows` courses high, with a door gap */}
      <Bricks x={wx} y={F - rows * bh} w={ww} h={rows * bh} c="#9a8a7e" m="#7a6c62" />
      <rect x={wx + 460} y={F - Math.min(rows, 20) * bh} width={150} height={Math.min(rows, 20) * bh} fill="#6a6660" />
      {/* brick stack + cement tub */}
      {Array.from({ length: 5 }).map((_, j) => Array.from({ length: 3 - (j % 2) }).map((__, i) => <rect key={`${j}${i}`} x={920 + i * 52 + (j % 2) * 26} y={F - 24 - j * 24} width={50} height={24} fill="#a8968a" {...ink(3)} />))}
      <path d="M940,1700 L1060,1700 L1040,1760 L960,1760 Z" fill="#5a5e62" {...ink(4)} /><ellipse cx={1000} cy={1700} rx={60} ry={12} fill="#b8b4ac" {...ink(3)} />
      <Floor id={id} F={F} vp={[540, 900]} c1="#8a7e70" c2="#7a6e62" seam="#665c52" n={10} />
      <Light id={`${id}sun`} x={850} y={320} rx={900} ry={900} c="#fff3dc" o={0.26} />
      <Vignette id={id} v={0.42} />
    </g>
  );
};

/* ---------- 9) Hospital corridor at night (2011): perspective corridor, chairs ---------- */
export const F_HOSP = 1640;
export const SetHospital: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "hs" }) => {
  const F = F_HOSP, VP: Pt = [540, 900];
  const flick = 0.85 + 0.15 * (Math.sin(f * 0.9) > 0.92 ? 0 : 1);
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#5a6a66"], [1, "#6e7c78"]]} /></defs>
      <rect width={W} height={H} fill="#4e5c58" />
      {/* side walls in perspective */}
      <polygon points={`0,0 ${VP[0] - 180},${VP[1] - 260} ${VP[0] - 180},${VP[1] + 200} 0,${F}`} fill="#61706c" {...ink(4)} />
      <polygon points={`${W},0 ${VP[0] + 180},${VP[1] - 260} ${VP[0] + 180},${VP[1] + 200} ${W},${F}`} fill="#58665f" {...ink(4)} />
      <rect x={VP[0] - 180} y={VP[1] - 260} width={360} height={460} fill="#6e7c78" {...ink(4)} />
      {/* end door with small windows */}
      <rect x={VP[0] - 90} y={VP[1] - 140} width={180} height={340} fill="#7f8c88" {...ink(4)} /><line x1={VP[0]} y1={VP[1] - 140} x2={VP[0]} y2={VP[1] + 200} stroke={INKC} strokeWidth={4} />
      {[-45, 45].map((dx) => <rect key={dx} x={VP[0] + dx - 26} y={VP[1] - 110} width={52} height={70} fill="#c8d4d0" {...ink(3)} />)}
      {/* side doors */}
      <polygon points={`120,${520} 300,${660} 300,${1300} 120,${1460}`} fill="#4a5652" {...ink(4)} />
      <polygon points={`960,${520} 780,${660} 780,${1300} 960,${1460}`} fill="#4a5652" {...ink(4)} />
      {/* ceiling lights receding */}
      {[0.15, 0.4, 0.62, 0.8].map((t, i) => { const y = 120 + (VP[1] - 260 - 120) * t; const w = 260 * (1 - t * 0.8); return <g key={i}><rect x={VP[0] - w / 2} y={y} width={w} height={18 * (1 - t * 0.6)} fill="#f2f6f4" opacity={flick} /></g>; })}
      <Light id={`${id}c`} x={540} y={600} rx={700} ry={900} c="#eef6f2" o={0.22 * flick} />
      {/* floor */}
      <polygon points={`0,${F} ${VP[0] - 180},${VP[1] + 200} ${VP[0] + 180},${VP[1] + 200} ${W},${F}`} fill="#7a8682" />
      <rect y={F} width={W} height={H - F} fill="#7a8682" />
      {Array.from({ length: 8 }).map((_, i) => { const t = Math.pow(i / 8, 1.6); const y = VP[1] + 200 + (H - VP[1] - 200) * t; return <line key={i} x1={0} y1={y} x2={W} y2={y} stroke="#66726e" strokeWidth={3} />; })}
      {/* row of plastic chairs on the right wall (he waits here) */}
      {[0, 1, 2].map((i) => { const x = 700 + i * 130, y = F + 20 + i * 30, s = 1 + i * 0.12; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-50} y={-150} width={100} height={18} rx={8} fill="#8fa0aa" {...ink(3)} /><rect x={-50} y={-250} width={16} height={110} rx={6} fill="#8fa0aa" {...ink(3)} /><rect x={-40} y={-132} width={8} height={132} fill="#2a2f34" /><rect x={34} y={-132} width={8} height={132} fill="#2a2f34" /></g>; })}
      <Vignette id={id} v={0.6} />
    </g>
  );
};

/* ---------- 10) His childhood home, 1961: bare kitchen-room, door with a nail for the school bag ---------- */
export const F_CHILD = 1660;
export const NAIL: Pt = [760, 1020];             // the nail by the door (the bag is a prop)
export const SetChildHome: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "ch" }) => {
  const F = F_CHILD;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#4a4844"], [1, "#5a5752"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* patched plaster */}
      {[[120, 300, 160, 90], [600, 520, 120, 70], [260, 1100, 140, 80]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill="#625f59" opacity={0.6} />)}
      {/* small window with morning light */}
      <rect x={110} y={560} width={230} height={280} fill="#c9cfd4" {...ink(5)} />
      <line x1={225} y1={560} x2={225} y2={840} stroke={INKC} strokeWidth={8} /><line x1={110} y1={700} x2={340} y2={700} stroke={INKC} strokeWidth={8} />
      <Light id={`${id}win`} x={225} y={900} rx={420} ry={600} c="#fff3dc" o={0.3} />
      {/* stove + shelf with a pot */}
      <rect x={60} y={F - 330} width={260} height={330} fill="#2e3236" {...ink(5)} /><rect x={50} y={F - 346} width={280} height={20} fill="#3a3f45" {...ink(4)} />
      <rect x={110} y={F - 250} width={160} height={110} rx={6} fill="#1e2124" {...ink(3)} />
      <rect x={380} y={880} width={260} height={16} fill="#5a4636" {...ink(3)} />
      <path d="M420,880 L420,830 Q470,810 520,830 L520,880 Z" fill="#6b7076" {...ink(3)} />
      {/* worn table */}
      <rect x={380} y={F - 270} width={300} height={22} fill="#6b5644" {...ink(4)} />
      {[400, 650].map((x) => <rect key={x} x={x} y={F - 248} width={16} height={248} fill="#4a3a2e" />)}
      {/* front door (right) + the nail */}
      <rect x={830} y={F - 640} width={240} height={640} fill="#4f4136" {...ink(6)} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={830 + 60 * (k + 0.5)} y1={F - 630} x2={830 + 60 * (k + 0.5)} y2={F} stroke="#3e3229" strokeWidth={4} />)}
      <circle cx={860} cy={F - 320} r={10} fill="#9aa0a6" {...ink(3)} />
      <circle cx={NAIL[0]} cy={NAIL[1]} r={7} fill="#9aa0a6" {...ink(3)} />
      <Baseboard F={F} c="#3a3834" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#5a4c40" c2="#4a3e34" seam="#3a3028" />
      <Vignette id={id} v={0.55} />
    </g>
  );
};

/* ---------- 11) Inside the night train, 1970: seat + window, platform lights slide past (speed = px per frame) ---------- */
export const F_TRAIN = 1700;
export const TWIN = { x: 140, y: 520, w: 800, h: 520 };   // the window
export const SetTrainInside: React.FC<{ f?: number; id?: string; speed?: number }> = ({ f = 0, id = "ti", speed = 14 }) => {
  const F = F_TRAIN, { x, y, w, h } = TWIN;
  const off = (f * speed) % 420;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#3a3e42"], [1, "#4a4e52"]]} /><clipPath id={`${id}c`}><rect x={x} y={y} width={w} height={h} rx={40} /></clipPath></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* outside: night, platform lamps sliding right-to-left */}
      <g clipPath={`url(#${id}c)`}>
        <rect x={x} y={y} width={w} height={h} fill="#0c1015" />
        <NightCity x={x - 200} y={y + 200} w={w + 400} h={260} seed={47} lit={0.1} />
        {Array.from({ length: 5 }).map((_, i) => { const lx = x + w + 200 - ((i * 420 + off) % (w + 600)); return <g key={i}><rect x={lx - 6} y={y + 60} width={12} height={h} fill="#2a2f34" /><ellipse cx={lx} cy={y + 70} rx={22} ry={8} fill="#fff3dc" /><Light id={`${id}ol${i}`} x={lx} y={y + 120} rx={120} ry={200} c="#fff3dc" o={0.3} /></g>; })}
        <rect x={x} y={y} width={w} height={h} fill="#8fa3b3" opacity={0.08} />
        <path d={`M${x + 80},${y + 40} L${x + 240},${y + h - 40}`} stroke="#fff" strokeWidth={14} opacity={0.06} />
      </g>
      <rect x={x} y={y} width={w} height={h} rx={40} fill="none" stroke="#2a2e32" strokeWidth={22} />
      <rect x={x - 20} y={y + h + 10} width={w + 40} height={22} rx={6} fill="#5a5550" {...ink(4)} />
      {/* luggage rack */}
      <rect x={60} y={360} width={960} height={14} fill="#6b7076" {...ink(3)} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={80 + i * 80} y1={374} x2={80 + i * 80} y2={420} stroke="#6b7076" strokeWidth={4} />)}
      <rect x={60} y={420} width={960} height={10} fill="#6b7076" {...ink(3)} />
      {/* bench seat (he sits facing the window, seen from behind-side) */}
      <rect x={120} y={1300} width={840} height={60} rx={20} fill="#5c4a40" {...ink(5)} />
      <rect x={120} y={1360} width={840} height={F - 1360} fill="#4a3c34" {...ink(5)} />
      <rect x={80} y={1150} width={60} height={F - 1150} rx={20} fill="#55453b" {...ink(4)} />
      <Light id={`${id}c`} x={540} y={300} rx={600} ry={500} c="#fff3dc" o={0.14} />
      <rect y={F} width={W} height={H - F} fill="#2a2724" />
      <Vignette id={id} v={0.62} />
    </g>
  );
};

/* ---------- 12) Second-hand shop front, 1966: window display, the bike stand ---------- */
export const F_SHOP5 = 1640;
export const SetSecondHand: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "sh" }) => {
  const F = F_SHOP5;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#8a96a2"], [1, "#d6d6d2"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <rect x={-20} y={380} width={W + 40} height={F - 380} fill="#6f6862" {...ink(5)} />
      {/* sign */}
      <rect x={80} y={480} width={920} height={110} rx={8} fill="#3a3632" {...ink(5)} />
      <text x={540} y={556} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={52} letterSpacing={8} fill="#e8e2d6">BUY · SELL</text>
      {/* awning */}
      <path d="M60,620 L1020,620 L1060,730 L20,730 Z" fill="#8a847c" {...ink(5)} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${60 + i * 120},620 L${20 + i * 130},730 L${150 + i * 130},730 L${180 + i * 120},620 Z`} fill={i % 2 ? "#a8a299" : "#8a847c"} />)}
      {/* shop window with clutter (clock, radio, lamp) */}
      <rect x={80} y={790} width={560} height={560} fill="#2a2e33" {...ink(6)} />
      <rect x={100} y={810} width={520} height={520} fill="#3e444a" />
      <g transform="translate(200 1000)"><circle r={50} fill="#c9c5bd" {...ink(4)} /><line x1={0} y1={0} x2={0} y2={-34} stroke={INKC} strokeWidth={5} /></g>
      <rect x={330} y={1120} width={180} height={110} rx={12} fill="#6b5a44" {...ink(4)} /><circle cx={380} cy={1175} r={30} fill="#3a3632" {...ink(3)} />
      <path d="M520,1230 L560,1080 L600,1230 Z" fill="#a8a299" {...ink(3)} />
      <rect x={100} y={1230} width={520} height={14} fill="#55504a" />
      <path d={`M120,830 L300,1310`} stroke="#fff" strokeWidth={18} opacity={0.08} />
      {/* door */}
      <rect x={720} y={800} width={260} height={F - 800} fill="#3a3632" {...ink(6)} />
      <rect x={750} y={840} width={200} height={300} fill="#5a646e" {...ink(3)} />
      <rect x={770} y={880} width={160} height={50} rx={6} fill="#e8e2d6" {...ink(2)} />
      <text x={850} y={915} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill={INKC}>OPEN</text>
      <circle cx={950} cy={1240} r={12} fill="#c9c5bd" {...ink(3)} />
      <Floor id={id} F={F} vp={[540, 900]} c1="#8a8680" c2="#7a7670" seam="#66625c" n={12} />
      <rect x={0} y={1800} width={W} height={20} fill="#a09a92" {...ink(4)} />
      <rect x={0} y={1820} width={W} height={H - 1820} fill="#4a4744" />
      <Light id={`${id}sun`} x={900} y={260} rx={900} ry={900} c="#fff3dc" o={0.24} />
      <Vignette id={id} v={0.42} />
    </g>
  );
};

/* ---------- 13) SPARE 1968: night classes at the kitchen table (small rented room, desk lamp) ---------- */
export const F_STUDY = 1660;
export const SetNightStudy: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "ns" }) => {
  const F = F_STUDY;
  return (
    <g>
      <rect width={W} height={F} fill="#23262a" />
      {Array.from({ length: 18 }).map((_, i) => <rect key={i} x={i * 60} y={0} width={24} height={F} fill="#fff" opacity={0.018} />)}
      {/* dark window */}
      <rect x={640} y={500} width={300} height={360} fill="#0d1116" />
      <NightCity x={640} y={680} w={300} h={180} seed={29} lit={0.12} />
      <rect x={640} y={500} width={300} height={360} fill="none" stroke="#4a5057" strokeWidth={14} /><line x1={790} y1={500} x2={790} y2={860} stroke="#4a5057" strokeWidth={8} />
      {/* wall calendar */}
      <rect x={160} y={620} width={170} height={210} fill="#d8d2c6" {...ink(4)} /><rect x={160} y={620} width={170} height={44} fill="#8a847c" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={176 + (i % 4) * 38} y={680 + Math.floor(i / 4) * 44} width={26} height={30} fill="#b8b2a6" />)}
      {/* table + lamp */}
      <rect x={160} y={F - 300} width={760} height={24} fill="#5a4636" {...ink(4)} />
      {[180, 880].map((x) => <rect key={x} x={x} y={F - 276} width={18} height={276} fill="#3e3028" />)}
      <g transform={`translate(760 ${F - 300})`}><rect x={-50} y={-14} width={100} height={14} rx={6} fill="#3a3f45" {...ink(3)} /><path d="M0,-14 L-30,-170 L40,-220" fill="none" stroke="#3a3f45" strokeWidth={10} strokeLinecap="round" /><path d="M10,-250 L90,-210 L60,-170 L0,-200 Z" fill="#4a5057" {...ink(3)} /></g>
      <Light id={`${id}l`} x={760} y={F - 320} rx={420} ry={260} c={WARM} o={0.5} />
      {/* stacked books on the table */}
      {[0, 1, 2].map((k) => <rect key={k} x={260 - k * 6} y={F - 324 - k * 24} width={170 + k * 8} height={24} fill={["#6b6f73", "#55595d", "#7a7670"][k]} {...ink(3)} />)}
      <Baseboard F={F} c="#2a2d30" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#3a3632" c2="#2e2b28" seam="#201e1c" />
      <Vignette id={id} v={0.66} />
    </g>
  );
};

/* ---------- 14) SPARE 1990: factory canteen, long tables, serving hatch, steam ---------- */
export const F_CANT = 1660;
export const SetCanteen: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "cn" }) => {
  const F = F_CANT;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#6a7270"], [1, "#7c8482"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* tiled lower wall */}
      <rect y={F - 600} width={W} height={600} fill="#8f9896" />
      {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={i * 60} y1={F - 600} x2={i * 60} y2={F} stroke="#7a8280" strokeWidth={2} />)}
      {Array.from({ length: 10 }).map((_, j) => <line key={j} x1={0} y1={F - 600 + j * 60} x2={W} y2={F - 600 + j * 60} stroke="#7a8280" strokeWidth={2} />)}
      {/* serving hatch */}
      <rect x={120} y={640} width={560} height={300} fill="#3a3f45" {...ink(5)} />
      <rect x={140} y={660} width={520} height={260} fill="#55595d" />
      {Array.from({ length: 4 }).map((_, i) => { const k = ((f * 0.8 + i * 30) % 120) / 120; return <circle key={i} cx={260 + i * 100} cy={880 - k * 200} r={20 + k * 40} fill="#e8ecf0" opacity={0.35 * (1 - k)} />; })}
      <rect x={100} y={940} width={600} height={30} fill="#9aa0a6" {...ink(4)} />
      {/* clock + notice board */}
      <g transform="translate(880 600)"><circle r={54} fill="#dfe3e6" {...ink(5)} /><line x1={0} y1={0} x2={0} y2={-36} stroke={INKC} strokeWidth={6} strokeLinecap="round" /><line x1={0} y1={0} x2={30} y2={0} stroke={INKC} strokeWidth={5} strokeLinecap="round" /></g>
      <rect x={780} y={760} width={220} height={170} fill="#8a7a62" {...ink(4)} />
      {[[800, 780], [880, 790], [830, 850], [920, 840]].map(([x, y], i) => <rect key={i} x={x} y={y} width={60} height={50} fill="#e8e2d6" {...ink(2)} />)}
      {/* long table + benches (seen side-on) */}
      <rect x={60} y={F + 40} width={960} height={26} fill="#a8a49c" {...ink(4)} />
      {[100, 960].map((x) => <rect key={x} x={x} y={F + 66} width={18} height={180} fill="#4a4f55" />)}
      <rect x={80} y={F + 140} width={920} height={20} fill="#6b6f73" {...ink(3)} />
      {/* ceiling lamps */}
      {[300, 780].map((x, i) => <g key={x}><line x1={x} y1={0} x2={x} y2={300} stroke="#222" strokeWidth={4} /><path d={`M${x - 70},340 L${x + 70},340 L${x + 40},300 L${x - 40},300 Z`} fill="#4a5057" {...ink(3)} /><Light id={`${id}l${i}`} x={x} y={800} rx={500} ry={800} c="#f3efe6" o={0.18} /></g>)}
      <Baseboard F={F} c="#55595d" />
      <rect y={F} width={W} height={H - F} fill="#5a5f5c" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#6a6f6c" c2="#5a5f5c" seam="#4a4f4c" n={10} />
      <rect x={60} y={F + 40} width={960} height={26} fill="#a8a49c" {...ink(4)} />
      {[100, 960].map((x) => <rect key={`l${x}`} x={x} y={F + 66} width={18} height={180} fill="#4a4f55" />)}
      <rect x={80} y={F + 150} width={920} height={20} fill="#6b6f73" {...ink(3)} />
      <Vignette id={id} v={0.5} />
    </g>
  );
};

/* ---------- 15) SPARE 2005: last day at work, factory floor, THANK YOU banner ---------- */
export const F_RET = 1640;
export const SetRetirement: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "rt" }) => {
  const F = F_RET;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#4a5056"], [1, "#5e646a"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* high windows */}
      {[60, 400, 740].map((x) => <g key={x}><rect x={x} y={180} width={280} height={300} fill="#a8b4be" {...ink(5)} />{[1, 2].map((k) => <line key={k} x1={x + k * 93} y1={180} x2={x + k * 93} y2={480} stroke={INKC} strokeWidth={6} />)}<line x1={x} y1={330} x2={x + 280} y2={330} stroke={INKC} strokeWidth={6} /></g>)}
      <Light id={`${id}w1`} x={540} y={700} rx={800} ry={700} c="#f3efe6" o={0.2} />
      {/* banner */}
      <path d="M80,600 Q540,680 1000,600 L1000,700 Q540,780 80,700 Z" fill="#dcd6ca" {...ink(5)} />
      <text x={540} y={700} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={62} letterSpacing={10} fill={INKC}>THANK YOU</text>
      {/* machines along the back */}
      {[[60, 1000, 300, 640], [760, 1060, 300, 580]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#3a4047" {...ink(5)} /><rect x={x + 30} y={y + 40} width={w - 60} height={120} fill="#2a2f34" {...ink(3)} /><circle cx={x + w / 2} cy={y + 280} r={60} fill="#55595d" {...ink(4)} /><rect x={x + 30} y={y + 400} width={60} height={30} fill="#c9a640" {...ink(3)} /></g>)}
      {/* small table with a cake stand spot (the cake/gift are props) */}
      <rect x={420} y={F - 230} width={240} height={20} fill="#6b5644" {...ink(4)} />
      {[440, 630].map((x) => <rect key={x} x={x} y={F - 210} width={12} height={210} fill="#4a3a2e" />)}
      <Baseboard F={F} c="#3a3f45" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#5a5f62" c2="#4a4f52" seam="#3a3f42" n={12} />
      <rect y={F + 60} width={W} height={10} fill="#c9a640" opacity={0.35} />
      <Vignette id={id} v={0.5} />
    </g>
  );
};

/* ---------- board ---------- */
const SETS: { el: React.FC<{ f?: number; id?: string }>; name: string }[] = [
  { el: (p) => <SetLivingNow {...p} />, name: "NOW · living room (hook, reply)" },
  { el: (p) => <SetChildHome {...p} />, name: "1961 · his childhood home (NEW)" },
  { el: (p) => <SetFactoryStreet {...p} mode="open" />, name: "1961 · school + factory gate" },
  { el: (p) => <SetPlatform {...p} />, name: "1970 · night train platform" },
  { el: (p) => <SetTrainInside {...p} />, name: "1970 · inside the train (NEW)" },
  { el: (p) => <SetFactoryStreet {...p} mode="closed" />, name: "1979 · gate shut, rain" },
  { el: (p) => <SetHouseDoor {...p} door={0.6} />, name: "1979 · his front door, rain" },
  { el: (p) => <SetDocks {...p} />, name: "1963 · docks" },
  { el: (p) => <SetSecondHand {...p} />, name: "1966 · selling the bike (NEW)" },
  { el: (p) => <SetRegistry {...p} />, name: "1974 · registry steps" },
  { el: (p) => <SetWatchYard {...p} />, name: "1980 · night watch yard" },
  { el: (p) => <SetRunStreet {...p} look="snow" />, name: "1985 · snow street (Day 4 set)" },
  { el: (p) => <SetHouseBuild {...p} />, name: "1992 · building the house" },
  { el: (p) => <SetHospital {...p} />, name: "2011 · hospital corridor" },
  { el: (p) => <SetNightStudy {...p} />, name: "SPARE 1968 · night classes" },
  { el: (p) => <SetCanteen {...p} />, name: "SPARE 1990 · factory canteen" },
  { el: (p) => <SetRetirement {...p} />, name: "SPARE 2005 · last day at work" },
];
export const YSB_W = 2700, YSB_H = 2430;
export const YearsSetsBoard: React.FC = () => {
  const cw = 380, ch = 676, gx = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${YSB_W} ${YSB_H}`} width="100%" height="100%">
        <text x={gx} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">SHELVED · YEARS · background sets (empty, no characters)</text>
        {SETS.map((S, i) => {
          const col = i % 6, row = Math.floor(i / 6);
          const x = gx + col * (cw + 60), y = 110 + row * (ch + 90);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el f={30} id={`d5b${i}`} /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke={MUSTARD_D} strokeWidth={4} />
              <text x={x} y={y + ch + 40} fontFamily={BOLD} fontWeight={800} fontSize={23} fill="#ddd">{S.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
/** One set at full size (for close-up checks). */
export const YearsSetFull: React.FC<{ i: number }> = ({ i }) => {
  const S = SETS[i];
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S.el f={30} id={`d5f${i}`} /></svg></AbsoluteFill>;
};
