// Day 5 ("SCARS", grandchild -> grandpa) background sets, in the Day 1-4 look: gradient skies/walls, ink outlines,
// perspective floors, soft light pools, vignette. 1080x1920, empty of people.
// Accent colour for this episode: FIRE ORANGE only (far fires, the factory fire, the scar's glow). Sets stay gray.
// Reuses some shelved "YEARS" sets (engine/quiet/shelf-years-sets.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, rng, W, H } from "./kit";
import { Baseboard, Contact, Floor, INKC, Light, NightCity, Vignette, WARM, ink } from "./day01-sets";
import { SetRunStreet } from "./day04-sets";
import { Bricks, Rain5, SetFactoryStreet, SetHouseBuild, SetLivingNow } from "./shelf-years-sets";

export const FIRE = "#ff7a2e", FIRE2 = "#ffb066", FIRE_D = "#c4501a";
export { SetLivingNow, SetHouseBuild };

type Pt = [number, number];
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
/** Billowing smoke column rising from (x, y). */
export const Smoke: React.FC<{ f: number; x: number; y: number; s?: number; n?: number; c?: string; o?: number; drift?: number }> = ({ f, x, y, s = 1, n = 9, c = "#3a3d40", o = 0.8, drift = 120 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const k = ((f * 0.5 + i * (140 / n)) % 140) / 140; return <circle key={i} cx={x + k * drift * s + Math.sin(i * 1.7 + f * 0.04) * 24 * s} cy={y - k * 700 * s} r={(50 + k * 150) * s} fill={c} opacity={o * (1 - k * 0.8)} />; })}</g>
);
/** Flickering flame tongues, base at (x, y). */
export const Flames: React.FC<{ f: number; x: number; y: number; w: number; h: number; seed?: number }> = ({ f, x, y, w, h, seed = 5 }) => {
  const r = rng(seed); const n = Math.max(3, Math.round(w / 40));
  return (
    <g>{Array.from({ length: n }).map((_, i) => { const ph = r() * 6, hh = h * (0.55 + 0.45 * Math.abs(Math.sin(f * 0.35 + ph))); const cx = x - w / 2 + (i + 0.5) * (w / n); return (
      <g key={i}><path d={`M${cx - 26},${y} Q${cx - 30},${y - hh * 0.5} ${cx + Math.sin(f * 0.3 + ph) * 12},${y - hh} Q${cx + 30},${y - hh * 0.5} ${cx + 26},${y} Z`} fill={FIRE} opacity={0.85} />
        <path d={`M${cx - 12},${y} Q${cx - 14},${y - hh * 0.3} ${cx},${y - hh * 0.55} Q${cx + 14},${y - hh * 0.3} ${cx + 12},${y} Z`} fill={FIRE2} /></g>); })}</g>
  );
};
/** Water surface band with moving ripples. Everything below `y` is water. Draw it again IN FRONT of waders. */
export const Water: React.FC<{ f: number; y: number; c?: string; c2?: string; o?: number; x0?: number; x1?: number }> = ({ f, y, c = "#2a3a48", c2 = "#1a2630", o = 1, x0 = 0, x1 = W }) => (
  <g opacity={o}>
    <rect x={x0} y={y} width={x1 - x0} height={H - y} fill={c2} />
    <rect x={x0} y={y} width={x1 - x0} height={70} fill={c} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${x0 + ((i * 150 + f * 3) % (x1 - x0 + 200)) - 100},${y + 18 + (i % 3) * 26} q30,-10 60,0 t60,0`} stroke="#6f8494" strokeWidth={4} fill="none" opacity={0.7} />)}
    <rect x={x0} y={y - 3} width={x1 - x0} height={6} fill="#8fa3b3" opacity={0.6} />
  </g>
);

/* ---------- 1) The river at night, 1956: village burning far away ---------- */
export const RIVER_Y = 1260;          // water surface (waders' bodies cross it)
export const BANK_Y = 1760;           // near bank ground (where they crawl out)
export const SetRiver: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "rv" }) => {
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#080b10"], [0.65, "#1a1e26"], [0.82, "#4a2a1c"], [1, "#2a1a14"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* the far village on fire */}
      <Light id={`${id}gl`} x={620} y={1060} rx={700} ry={300} c={FIRE} o={0.45 + 0.08 * Math.sin(f * 0.3)} />
      <Smoke f={f} x={520} y={1040} s={0.7} c="#2a2220" o={0.7} />
      <Smoke f={f + 40} x={760} y={1050} s={0.55} c="#2a2220" o={0.6} />
      {[[380, 60, 70], [460, 80, 90], [560, 70, 60], [640, 90, 80], [740, 60, 70], [820, 70, 60]].map(([x, w, h], i) => <path key={i} d={`M${x},1110 L${x},${1110 - h} L${x + w / 2},${1110 - h - 40} L${x + w},${1110 - h} L${x + w},1110 Z`} fill="#140e0c" />)}
      <Flames f={f} x={470} y={1110} w={110} h={70} seed={3} /><Flames f={f + 7} x={680} y={1110} w={140} h={90} seed={9} />
      {/* far bank */}
      <path d={`M0,1140 Q300,1100 540,1120 T1080,1110 L1080,${RIVER_Y} L0,${RIVER_Y} Z`} fill="#141a16" />
      {/* the river */}
      <Water f={f} y={RIVER_Y} c="#22303c" c2="#141c24" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${((i * 230 - f * 2) % 1300) + 1100 - 1300},${1400 + i * 50} q40,-14 80,0 t80,0`} stroke="#4a6070" strokeWidth={4} fill="none" opacity={0.6} />)}
      {/* the orange glow reflected on the water: broken horizontal streaks */}
      {Array.from({ length: 9 }).map((_, i) => { const y = RIVER_Y + 20 + i * 34, w = 300 - i * 22 + 30 * Math.sin(f * 0.3 + i); return <rect key={i} x={620 - w / 2 + Math.sin(f * 0.2 + i * 2) * 20} y={y} width={w} height={8} rx={4} fill={FIRE} opacity={0.32 - i * 0.03} />; })}
      {/* near bank: mud + reeds */}
      <path d={`M-20,${BANK_Y - 30} Q300,${BANK_Y - 70} 640,${BANK_Y - 20} T1100,${BANK_Y - 10} L1100,${H} L-20,${H} Z`} fill="#2a2620" {...ink(5)} />
      {Array.from({ length: 22 }).map((_, i) => { const r = rng(i + 300); const x = r() * W, y = BANK_Y - 20 + r() * 40, h = 80 + r() * 120; return <path key={i} d={`M${x},${y} Q${x + 8},${y - h / 2} ${x + (r() - 0.5) * 40},${y - h}`} stroke="#3a3a2c" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      <circle cx={180} cy={300} r={36} fill="#c8ccd0" opacity={0.6} />
      <Vignette id={id} v={0.66} />
    </g>
  );
};

/* ---------- 2) The factory on fire, 1971 (the YEARS gate set, with smoke + fire) ---------- */
export const F_FAC5 = 1640, FAC_GATE5 = 800;
export const SetFactoryFire: React.FC<{ f?: number; id?: string; fire?: number }> = ({ f = 0, id = "ff", fire = 1 }) => (
  <g>
    <SetFactoryStreet f={f} id={id} mode="open" />
    <rect width={W} height={H} fill="#1a1412" opacity={0.45} />
    {/* fire glow inside the gate + over the wall */}
    <rect x={FAC_GATE5 - 170} y={1060} width={340} height={F_FAC5 - 1060} fill={FIRE_D} opacity={0.55 * fire} />
    <Flames f={f} x={FAC_GATE5} y={F_FAC5 - 40} w={300} h={260 * fire} seed={4} />
    <Flames f={f + 5} x={700} y={1120} w={220} h={140 * fire} seed={8} />
    <Flames f={f + 9} x={980} y={1100} w={200} h={160 * fire} seed={12} />
    <Light id={`${id}fg`} x={FAC_GATE5} y={1300} rx={620} ry={520} c={FIRE} o={(0.38 + 0.08 * Math.sin(f * 0.4)) * fire} />
    <Smoke f={f} x={700} y={1100} s={1.1} c="#2a2a2c" o={0.85} drift={200} />
    <Smoke f={f + 30} x={980} y={1080} s={1} c="#323234" o={0.8} drift={160} />
    <Smoke f={f + 60} x={875} y={260} s={0.9} c="#2a2a2c" o={0.75} drift={240} />
    {/* fire alarm bell on the gate post */}
    <g transform={`translate(${FAC_GATE5 + 200} 1080)`}><circle r={30} fill="#c9a640" {...ink(4)} /><circle r={8} fill={INKC} /></g>
    <Vignette id={`${id}v`} v={0.5} />
  </g>
);

/* ---------- 3) Inside his little house at night, 1979, flooding. water 0 dry .. 1 waist-deep ---------- */
export const F_FROOM = 1660;
export const floodY = (water: number) => F_FROOM - 40 - water * 520;
export const SetFloodRoom: React.FC<{ f?: number; id?: string; water?: number }> = ({ f = 0, id = "fr", water = 0.5 }) => {
  const F = F_FROOM, wy = floodY(water);
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#2e3034"], [1, "#3a3c40"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* window with rain */}
      <rect x={120} y={560} width={280} height={320} fill="#0e1318" {...ink(5)} />
      <g stroke="#9fb0c0" strokeWidth={3} opacity={0.4}>{Array.from({ length: 14 }).map((_, i) => { const y = 560 + ((i * 47 + f * 30) % 320); return <line key={i} x1={130 + i * 19} y1={y} x2={124 + i * 19} y2={Math.min(880, y + 40)} />; })}</g>
      <line x1={260} y1={560} x2={260} y2={880} stroke={INKC} strokeWidth={8} /><line x1={120} y1={720} x2={400} y2={720} stroke={INKC} strokeWidth={8} />
      {/* a wall photo (the one he later finds in the mud) */}
      <rect x={500} y={640} width={150} height={120} rx={4} fill="#6b5a44" {...ink(4)} /><rect x={514} y={654} width={122} height={92} fill="#8a8580" />
      {/* bare bulb, flickering */}
      <line x1={560} y1={0} x2={560} y2={360} stroke="#111" strokeWidth={4} />
      <circle cx={560} cy={380} r={22} fill="#f3e2b0" opacity={0.6 + 0.4 * (Math.sin(f * 1.3) > -0.7 ? 1 : 0)} {...ink(3)} />
      <Light id={`${id}b`} x={560} y={700} rx={600} ry={700} c={WARM} o={0.25 * (Math.sin(f * 1.3) > -0.7 ? 1 : 0.3)} />
      {/* cot (left) + table */}
      <g transform={`translate(260 ${F})`}><rect x={-120} y={-260} width={240} height={14} fill="#6b5644" {...ink(3)} />{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-110 + i * 31} y1={-380} x2={-110 + i * 31} y2={-246} stroke="#6b5644" strokeWidth={6} />)}<rect x={-120} y={-390} width={240} height={14} fill="#6b5644" {...ink(3)} />{[-112, 108].map((x) => <rect key={x} x={x} y={-246} width={12} height={246} fill="#4a3a2e" />)}</g>
      <rect x={560} y={F - 280} width={260} height={22} fill="#5a4636" {...ink(4)} />
      {[580, 790].map((x) => <rect key={x} x={x} y={F - 258} width={14} height={258} fill="#3e3028" />)}
      {/* front door (right) with water spraying through the gaps */}
      <rect x={860} y={F - 620} width={220} height={620} fill="#3e3630" {...ink(6)} />
      <circle cx={880} cy={F - 320} r={10} fill="#9aa0a6" {...ink(3)} />
      {Array.from({ length: 6 }).map((_, i) => { const k = ((f * 0.9 + i * 8) % 40) / 40; return <path key={i} d={`M860,${F - 20 - i * 14} q${-60 - k * 120},${-10} ${-120 - k * 200},${30 + k * 40}`} stroke="#8fa3b3" strokeWidth={6} fill="none" opacity={0.7 * (1 - k)} />; })}
      <Baseboard F={F} c="#262829" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#3a3632" c2="#2e2b28" seam="#201e1c" />
      {/* rising water (draw Water again in front of people) */}
      {water > 0 && <Water f={f} y={wy} c="#3a4a58" c2="#26323c" o={0.92} />}
      {water > 0.2 && <g transform={`translate(380 ${wy + 6}) rotate(${Math.sin(f * 0.1) * 8})`}><rect x={-40} y={-10} width={80} height={20} rx={4} fill="#7a6a56" {...ink(3)} /></g>}
      <Vignette id={id} v={0.66} />
    </g>
  );
};

/* ---------- 4) On the roof in the flood, night rain: roof slope foreground, water all around ---------- */
export const ROOF_Y = 1500;           // ridge height where they sit/stand
export const SetFloodRoof: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "fo" }) => (
  <g>
    <defs><Grad id={`${id}sk`} stops={[[0, "#080b0f"], [1, "#1c232b"]]} /></defs>
    <rect width={W} height={H} fill={`url(#${id}sk)`} />
    {/* drowned town: rooftops poking out */}
    <Water f={f} y={1180} c="#1e2a34" c2="#141c24" />
    {[[60, 1180, 160, 80], [330, 1185, 120, 50], [700, 1182, 180, 90], [940, 1186, 110, 46]].map(([x, y, w, h], i) => <path key={i} d={`M${x},${y} L${x + w / 2},${y - h} L${x + w},${y} Z`} fill="#20262c" {...ink(3)} />)}
    <line x1={520} y1={1180} x2={520} y2={1040} stroke="#2a3036" strokeWidth={10} /><line x1={460} y1={1060} x2={580} y2={1060} stroke="#2a3036" strokeWidth={6} />
    {/* floating debris */}
    {[[200, 1300, 10], [820, 1350, -14], [600, 1420, 6]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + Math.sin(f * 0.05 + i) * 10} ${y + Math.sin(f * 0.08 + i) * 6}) rotate(${r})`}><rect x={-60} y={-10} width={120} height={20} rx={4} fill="#4a4036" {...ink(3)} /></g>)}
    {/* his roof: a gable with a short flat ridge, slopes running down into the water */}
    <path d={`M-60,${ROOF_Y + 420} L300,${ROOF_Y} L780,${ROOF_Y} L1140,${ROOF_Y + 420} Z`} fill="#33302c" {...ink(6)} />
    {Array.from({ length: 7 }).map((_, j) => { const y = ROOF_Y + 60 * (j + 1), d = (y - ROOF_Y) * (360 / 420); return <line key={j} x1={300 - d} y1={y} x2={780 + d} y2={y} stroke="#23201d" strokeWidth={5} />; })}
    {Array.from({ length: 13 }).map((_, i) => <line key={`v${i}`} x1={300 + i * 40} y1={ROOF_Y} x2={-60 + i * 100} y2={ROOF_Y + 420} stroke="#23201d" strokeWidth={3} opacity={0.6} />)}
    <rect x={290} y={ROOF_Y - 16} width={500} height={30} rx={10} fill="#4a4540" {...ink(5)} />
    <rect x={680} y={ROOF_Y - 200} width={80} height={190} fill="#4a4440" {...ink(5)} />
    <Water f={f} y={ROOF_Y + 330} c="#1e2a34" c2="#141c24" o={0.95} />
    <Rain5 f={f} F={ROOF_Y} o={0.42} />
    <Vignette id={id} v={0.7} />
  </g>
);

/* ---------- 5) Dawn after the flood: mud, the stub walls of the house ---------- */
export const F_MUD = 1640;
export const SetMudDawn: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "md" }) => {
  const F = F_MUD;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#5f6a76"], [0.6, "#b8b2aa"], [1, "#d8cbbb"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <Light id={`${id}sn`} x={820} y={1080} rx={800} ry={400} c="#ffe6c8" o={0.4} />
      {/* ruined town far away */}
      <g opacity={0.55}>{[[40, 70], [180, 40], [320, 90], [560, 50], [720, 80], [900, 60]].map(([x, h], i) => <path key={i} d={`M${x},1140 L${x},${1140 - h} L${x + 40},${1140 - h + 30} L${x + 90},${1140 - h - 10} L${x + 110},1140 Z`} fill="#6f6a64" />)}</g>
      <rect y={1140} width={W} height={H - 1140} fill="#5a4e42" />
      {/* puddles reflecting the sky */}
      {[[200, 1300, 180], [760, 1250, 220], [540, 1760, 300], [120, 1820, 140]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={w * 0.12} fill="#a8aaa8" opacity={0.55} />)}
      {/* stub walls of his house, a doorway, a broken fence */}
      <Bricks x={160} y={1360} w={760} h={110} c="#7a6e66" m="#5f554e" />
      <rect x={480} y={1360} width={140} height={110} fill="#5a4e42" />
      <Bricks x={160} y={1240} w={90} h={120} c="#7a6e66" m="#5f554e" />
      <Bricks x={830} y={1280} w={90} h={80} c="#7a6e66" m="#5f554e" />
      {[[980, 1500, 8], [1030, 1490, -20], [60, 1520, 14]].map(([x, y, r], i) => <rect key={i} x={x - 6} y={y - 120} width={12} height={120} fill="#4a4036" transform={`rotate(${r} ${x} ${y})`} {...ink(3)} />)}
      {/* debris */}
      {[[330, 1600, 20], [700, 1560, -30], [880, 1680, 10]].map(([x, y, r], i) => <rect key={i} x={x - 70} y={y - 10} width={140} height={20} rx={4} fill="#4a4036" transform={`rotate(${r} ${x} ${y})`} {...ink(3)} />)}
      <path d={`M0,${F} Q540,${F - 20} ${W},${F}`} stroke="#4a4036" strokeWidth={4} fill="none" opacity={0.6} />
      <Vignette id={id} v={0.45} />
    </g>
  );
};

/* ---------- 6) Church aisle, 1995: pews, arched window ---------- */
export const F_CHURCH = 1700;
export const SetChurch: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "cu" }) => {
  const VP: Pt = [540, 860];
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#5a5650"], [1, "#6e6a64"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}w)`} />
      {/* end wall with arched window + altar */}
      <rect x={VP[0] - 260} y={260} width={520} height={VP[1] + 80 - 260} fill="#7a766e" {...ink(5)} />
      <path d={`M${VP[0] - 110},780 L${VP[0] - 110},460 Q${VP[0]},340 ${VP[0] + 110},460 L${VP[0] + 110},780 Z`} fill="#dcd6c8" {...ink(5)} />
      <line x1={VP[0]} y1={380} x2={VP[0]} y2={780} stroke={INKC} strokeWidth={6} /><line x1={VP[0] - 110} y1={600} x2={VP[0] + 110} y2={600} stroke={INKC} strokeWidth={6} />
      <Light id={`${id}w1`} x={VP[0]} y={700} rx={600} ry={700} c="#fff6e4" o={0.35} />
      <rect x={VP[0] - 150} y={VP[1] - 20} width={300} height={100} fill="#8a847a" {...ink(4)} />
      {/* side walls */}
      <polygon points={`0,0 ${VP[0] - 260},260 ${VP[0] - 260},${VP[1] + 80} 0,${F_CHURCH}`} fill="#625e58" {...ink(4)} />
      <polygon points={`${W},0 ${VP[0] + 260},260 ${VP[0] + 260},${VP[1] + 80} ${W},${F_CHURCH}`} fill="#5a5650" {...ink(4)} />
      {/* floor + aisle runner */}
      <polygon points={`0,${F_CHURCH} ${VP[0] - 260},${VP[1] + 80} ${VP[0] + 260},${VP[1] + 80} ${W},${F_CHURCH}`} fill="#7a746a" />
      <rect y={F_CHURCH} width={W} height={H - F_CHURCH} fill="#7a746a" />
      <polygon points={`${VP[0] - 40},${VP[1] + 80} ${VP[0] + 40},${VP[1] + 80} ${VP[0] + 200},${H} ${VP[0] - 200},${H}`} fill="#8a6a5a" opacity={0.8} />
      {/* pews both sides, receding */}
      {Array.from({ length: 6 }).map((_, i) => { const t = 1 - i / 6; const y = VP[1] + 80 + (H - VP[1] - 80) * Math.pow(1 - t, 1.2) * 0.9 + 40; const s = 0.3 + 0.7 * (1 - t); return [-1, 1].map((side) => { const x0 = VP[0] + side * (60 + 200 * s), x1 = VP[0] + side * (W * 0.8 * s + 200); return <g key={`${i}${side}`}><polygon points={`${x0},${y - 120 * s} ${x1},${y - 120 * s} ${x1},${y} ${x0},${y}`} fill="#4a3e34" {...ink(3)} /><rect x={Math.min(x0, x1)} y={y - 130 * s} width={Math.abs(x1 - x0)} height={14 * s} fill="#5a4c40" /></g>; }); }).reverse()}
      <Vignette id={id} v={0.5} />
    </g>
  );
};

/* ---------- 7) Hospital room: bed side-on, window, monitor. day = daylight (2010 newborn) ---------- */
export const F_HROOM = 1660;
export const BED_TOP = 1300;          // mattress top
export const SetHospitalRoom: React.FC<{ f?: number; id?: string; day?: boolean }> = ({ f = 0, id = "hr", day = false }) => {
  const F = F_HROOM;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, day ? "#8a9490" : "#4e5a56"], [1, day ? "#9aa4a0" : "#5e6a66"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* window with blinds */}
      <rect x={600} y={480} width={380} height={420} fill={day ? "#dfe6ea" : "#0e1318"} {...ink(5)} />
      {!day && <NightCity x={600} y={700} w={380} h={200} seed={71} lit={0.1} />}
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={600} y={490 + i * 30} width={380} height={10} fill={day ? "#c9d0d4" : "#3a4248"} opacity={0.85} />)}
      {day && <Light id={`${id}d`} x={790} y={800} rx={600} ry={700} c="#fff6e4" o={0.3} />}
      {/* heart monitor on a stand */}
      <g transform="translate(160 1000)"><rect x={-90} y={-70} width={180} height={130} rx={10} fill="#2a2f34" {...ink(4)} /><rect x={-74} y={-56} width={148} height={100} fill="#0e1a14" />
        <polyline points={Array.from({ length: 30 }).map((_, i) => { const x = -70 + i * 4.8; const ph = (i + f) % 15; return `${x},${ph === 7 ? -40 : ph === 8 ? 20 : -6}`; }).join(" ")} fill="none" stroke="#7fe0a0" strokeWidth={3} />
        <rect x={-6} y={60} width={12} height={600} fill="#6b7076" /></g>
      {/* bed (side-on, head at left) */}
      <rect x={260} y={BED_TOP - 220} width={30} height={F - BED_TOP + 220} rx={10} fill="#9aa0a6" {...ink(4)} />
      <rect x={270} y={BED_TOP} width={560} height={70} rx={14} fill="#e4e8ea" {...ink(4)} />
      <rect x={270} y={BED_TOP + 70} width={560} height={40} fill="#8a9096" {...ink(3)} />
      {[300, 790].map((x) => <rect key={x} x={x} y={BED_TOP + 110} width={14} height={F - BED_TOP - 110} fill="#5a5f64" />)}
      <rect x={810} y={BED_TOP - 120} width={24} height={F - BED_TOP + 120} rx={8} fill="#9aa0a6" {...ink(4)} />
      <ellipse cx={340} cy={BED_TOP - 6} rx={70} ry={26} fill="#f2f4f6" {...ink(3)} />
      {/* visitor chair (right) */}
      <g transform={`translate(940 ${F})`}><rect x={-70} y={-250} width={140} height={22} rx={8} fill="#7a8a94" {...ink(3)} /><rect x={50} y={-420} width={22} height={192} rx={8} fill="#7a8a94" {...ink(3)} />{[-60, 50].map((x) => <rect key={x} x={x} y={-228} width={10} height={228} fill="#2a2f34" />)}</g>
      <Light id={`${id}c`} x={540} y={500} rx={600} ry={700} c="#eef6f2" o={day ? 0.12 : 0.2} />
      <Baseboard F={F} c="#3a4440" />
      <Floor id={id} F={F} vp={[540, 900]} c1={day ? "#8a9692" : "#6a7672"} c2={day ? "#7a8682" : "#5a6662"} seam="#4a5652" n={10} />
      <Vignette id={id} v={day ? 0.4 : 0.6} />
    </g>
  );
};

/* ---------- 8) Cemetery in the rain, 2009: headstones, fresh grave, bare tree ---------- */
export const F_CEM = 1620;
export const GRAVE_X = 560;
export const SetCemetery: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "cm" }) => {
  const F = F_CEM;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#3a424a"], [1, "#7a828a"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* bare tree */}
      <g stroke="#2a2a2c" strokeLinecap="round" fill="none"><path d="M900,1200 L880,700" strokeWidth={26} /><path d="M884,820 L780,640 M890,760 L1000,600 M840,720 L800,560 M960,660 L1040,560" strokeWidth={12} /></g>
      <rect y={1150} width={W} height={H - 1150} fill="#5a6258" />
      {/* rows of headstones */}
      {[[120, 1200, 0.55], [300, 1210, 0.5], [760, 1205, 0.55], [960, 1215, 0.5], [60, 1330, 0.75], [860, 1340, 0.8], [1020, 1330, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60,0 L-60,-150 Q0,-210 60,-150 L60,0 Z" fill="#8a8e92" {...ink(5)} /><line x1={-30} y1={-110} x2={30} y2={-110} stroke="#6b7076" strokeWidth={6} /></g>)}
      {/* the fresh grave: headstone + mound + flowers */}
      <g transform={`translate(${GRAVE_X} ${F - 150})`}><path d="M-90,0 L-90,-240 Q0,-320 90,-240 L90,0 Z" fill="#9ea2a6" {...ink(6)} /><line x1={-50} y1={-180} x2={50} y2={-180} stroke="#6b7076" strokeWidth={8} /><line x1={-40} y1={-140} x2={40} y2={-140} stroke="#6b7076" strokeWidth={6} /></g>
      <path d={`M${GRAVE_X - 200},${F + 40} Q${GRAVE_X},${F - 120} ${GRAVE_X + 200},${F + 40} Z`} fill="#4a4036" {...ink(5)} />
      {[-40, 0, 40].map((dx) => <g key={dx}><line x1={GRAVE_X + dx} y1={F - 40} x2={GRAVE_X + dx * 1.2} y2={F - 110} stroke="#4a5a44" strokeWidth={5} /><circle cx={GRAVE_X + dx * 1.2} cy={F - 116} r={12} fill="#d8d4cc" {...ink(2)} /></g>)}
      <Floor id={id} F={F + 40} vp={[540, 900]} c1="#4f574e" c2="#454d44" seam="#3a4239" n={8} />
      <Rain5 f={f} F={F} o={0.4} />
      <rect width={W} height={H} fill="#1a2028" opacity={0.12} />
      <Vignette id={id} v={0.55} />
    </g>
  );
};

/* ---------- board ---------- */
const SETS: { el: React.FC<{ f?: number; id?: string }>; name: string }[] = [
  { el: (p) => <SetLivingNow {...p} />, name: "NOW · living room (hook, reply)" },
  { el: (p) => <SetRiver {...p} />, name: "1956 · the river (NEW)" },
  { el: (p) => <SetFactoryFire {...p} />, name: "1971 · factory on fire" },
  { el: (p) => <SetFloodRoom {...p} water={0.45} />, name: "1979 · house flooding (NEW)" },
  { el: (p) => <SetFloodRoof {...p} />, name: "1979 · on the roof (NEW)" },
  { el: (p) => <SetMudDawn {...p} />, name: "1979 · dawn, house gone (NEW)" },
  { el: (p) => <SetRunStreet {...p} look="rain" />, name: "1979 · car street, rain (Day 4)" },
  { el: (p) => <SetRunStreet {...p} look="snow" />, name: "1980 · work queue, snow (Day 4)" },
  { el: (p) => <SetHouseBuild {...p} rows={3} />, name: "1983 · first bricks" },
  { el: (p) => <SetFactoryStreet {...p} mode="closed" />, name: "1988 · second shift, night" },
  { el: (p) => <SetChurch {...p} />, name: "1995 · church aisle (NEW)" },
  { el: (p) => <SetHospitalRoom {...p} />, name: "2008 · hospital room (NEW)" },
  { el: (p) => <SetCemetery {...p} />, name: "2009 · cemetery, rain (NEW)" },
  { el: (p) => <SetHospitalRoom {...p} day />, name: "2010 · newborn (same room, day)" },
];
export const D5SB_W = 3140, D5SB_H = 1660;
export const Day05SetsBoard: React.FC = () => {
  const cw = 380, ch = 676, gx = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D5SB_W} ${D5SB_H}`} width="100%" height="100%">
        <text x={gx} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 5 · SCARS · Step 1 · background sets (empty, no characters)</text>
        {SETS.map((S, i) => {
          const col = i % 7, row = Math.floor(i / 7);
          const x = gx + col * (cw + 60), y = 110 + row * (ch + 90);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el f={30} id={`d5b${i}`} /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke={FIRE_D} strokeWidth={4} />
              <text x={x} y={y + ch + 40} fontFamily={BOLD} fontWeight={800} fontSize={23} fill="#ddd">{S.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
/** One set at full size (for close-up checks). */
export const Day05SetFull: React.FC<{ i: number }> = ({ i }) => {
  const S = SETS[i];
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S.el f={30} id={`d5f${i}`} /></svg></AbsoluteFill>;
};
export const _d5 = { Contact };
