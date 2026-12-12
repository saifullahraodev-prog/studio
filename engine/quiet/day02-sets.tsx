// Day 2 (Younger -> Older Brother) background sets, built in Day 1's look:
// gradient wall, ink outlines, perspective floor, warm light pools, vignette. 1080x1920, empty of people.
// Reused from Day 1: SetKitchen (shots 4, 7, 8, 10), SetRainStreet (shot 6).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, rng, W, H } from "./kit";
import { Baseboard, Floor, INKC, Light, NightCity, SetKitchen, SetRainStreet, Vignette, WARM, ink } from "./day01-sets";

const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const Stripes: React.FC<{ F: number; o?: number; step?: number }> = ({ F, o = 0.03, step = 50 }) => (
  <g>{Array.from({ length: Math.ceil(W / step) }).map((_, i) => <rect key={i} x={i * step} y={0} width={2} height={F} fill="#fff" opacity={o} />)}</g>
);
const Frame: React.FC<{ x: number; y: number; w: number; h: number; c?: string; inner?: React.ReactNode }> = ({ x, y, w, h, c = "#5c6268", inner }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#20252a" {...ink(4)} /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill={c} />{inner}</g>
);

/* ---------- NOW: younger brother's bedroom, late afternoon (warm low sun) ---------- */
export const F_TEEN = 1650;
export const SetTeenRoom: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "tr" }) => {
  const F = F_TEEN;
  return (
    <g>
      <defs>
        <Grad id={`${id}w`} stops={[[0, "#232a31"], [0.6, "#323a42"], [1, "#2b3239"]]} />
        <Grad id={`${id}sky`} stops={[[0, "#3a4a63"], [0.55, "#9a7a6a"], [1, "#e0a070"]]} />
      </defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      <Stripes F={F} />
      {/* doorway, left, hallway lit */}
      <rect x={40} y={640} width={320} height={F - 640} fill="#4a4f55" /><rect x={40} y={640} width={320} height={F - 640} fill={WARM} opacity={0.12} />
      <rect x={24} y={624} width={352} height={18} fill="#5c6268" {...ink(4)} /><rect x={24} y={624} width={18} height={F - 624} fill="#5c6268" {...ink(4)} /><rect x={358} y={624} width={18} height={F - 624} fill="#5c6268" {...ink(4)} />
      <path d={`M376,642 L432,620 L432,${F + 12} L376,${F}`} fill="#3f454b" {...ink(4)} /><circle cx={420} cy={1160} r={7} fill="#9aa0a6" />
      {/* window, right: sunset sky + skyline */}
      <rect x={660} y={440} width={330} height={430} fill={`url(#${id}sky)`} />
      <circle cx={760} cy={760} r={46} fill="#ffd9a0" opacity={0.9} />
      <NightCity x={660} y={700} w={330} h={170} seed={8} lit={0.08} />
      <rect x={660} y={440} width={330} height={430} fill="none" stroke="#5c6268" strokeWidth={16} /><line x1={825} y1={440} x2={825} y2={870} stroke="#5c6268" strokeWidth={10} />
      <rect x={644} y={870} width={362} height={20} fill="#6b7178" {...ink(4)} />
      {/* sun patch on the wall and floor */}
      <path d={`M660,890 L990,890 L760,${F} L420,${F} Z`} fill="#ffcf8a" opacity={0.06} />
      <path d={`M470,${F + 40} L830,${F + 40} L900,${F + 200} L470,${F + 200} Z`} fill="#ffcf8a" opacity={0.07} />
      {/* pennant + posters */}
      <path d="M470,560 L610,600 L470,640 Z" fill="#6b7a88" {...ink(4)} /><line x1={470} y1={540} x2={470} y2={660} stroke="#3a3f45" strokeWidth={6} />
      <text x={482} y={606} fontFamily={BOLD} fontWeight={800} fontSize={20} fill="#e8ecf0">CITY U</text>
      <Frame x={450} y={720} w={170} h={230} c="#3f4a56" inner={<g><circle cx={535} cy={820} r={44} fill="#a77d5c" {...ink(3)} /><path d="M491,820 L579,820 M535,776 L535,864" stroke={INKC} strokeWidth={3} /></g>} />
      {/* shelf with trophy + books */}
      <rect x={450} y={1040} width={170} height={14} fill="#5c6268" {...ink(4)} />
      <path d="M480,1040 L480,1010 L470,990 L500,990 L490,1010 L490,1040 Z" fill="#b8a070" {...ink(3)} />
      {[[520, 44, "#5a6470"], [540, 56, "#6b5a5a"], [562, 50, "#4f5a64"], [584, 40, "#6b7178"]].map(([x, h, c], i) => <rect key={i} x={x as number} y={1040 - (h as number)} width={18} height={h as number} fill={c as string} {...ink(3)} />)}
      <Light id={`${id}p`} x={760} y={1250} rx={520} ry={520} c="#ffcf8a" o={0.18} />
      <Baseboard F={F} c="#30353a" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#3e3532" c2="#2e2926" seam="#211d1b" />
      <path d={`M240,${F + 140} L900,${F + 140} L1000,${F + 270} L150,${F + 270} Z`} fill="#3b4250" {...ink(4)} />
      <Vignette id={id} v={0.55} />
    </g>
  );
};

/* ---------- AGE 18: graduation day, living room in daylight ---------- */
export const F_HOME = 1640;
export const SetHomeDay: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "hd" }) => {
  const F = F_HOME;
  const flags = "CONGRATS".split("");
  return (
    <g>
      <defs>
        <Grad id={`${id}w`} stops={[[0, "#3a4248"], [0.6, "#4a5259"], [1, "#424950"]]} />
        <Grad id={`${id}sky`} stops={[[0, "#9fb4c8"], [1, "#dfe6ec"]]} />
      </defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      <Stripes F={F} o={0.035} />
      {/* big daylight window, left */}
      <rect x={90} y={520} width={420} height={560} fill={`url(#${id}sky)`} />
      <path d="M150,1080 C150,900 230,860 260,780 C300,860 380,900 380,1080 Z" fill="#6f7f72" opacity={0.7} />
      <rect x={252} y={1000} width={16} height={80} fill="#5a5048" />
      <rect x={90} y={520} width={420} height={560} fill="none" stroke="#e8ecf0" strokeWidth={16} /><line x1={300} y1={520} x2={300} y2={1080} stroke="#e8ecf0" strokeWidth={10} />
      <rect x={74} y={1080} width={452} height={22} fill="#c9cdd1" {...ink(4)} />
      <path d="M60,490 C80,700 60,960 76,1120 L130,1120 C118,960 136,700 116,490 Z" fill="#6b6260" {...ink(4)} />
      <path d="M540,490 C520,700 540,960 524,1120 L470,1120 C482,960 464,700 484,490 Z" fill="#6b6260" {...ink(4)} />
      <rect x={50} y={478} width={500} height={14} rx={7} fill="#3a3f45" {...ink(3)} />
      {/* daylight beam onto the floor */}
      <path d={`M90,1080 L510,1080 L760,${F + 230} L240,${F + 230} Z`} fill="#ffffff" opacity={0.06} />
      {/* CONGRATS bunting */}
      <path d="M560,470 Q790,540 1040,470" fill="none" stroke="#2a2f34" strokeWidth={4} />
      {flags.map((ch, i) => {
        const t = (i + 0.5) / flags.length, x = 560 + t * 480, y = 470 + Math.sin(t * Math.PI) * 52;
        return <g key={i}><path d={`M${x - 26},${y} L${x + 26},${y} L${x},${y + 62} Z`} fill={i % 2 ? "#c9cdd1" : "#8c939a"} {...ink(3)} />
          <text x={x} y={y + 30} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill={INKC}>{ch}</text></g>;
      })}
      {/* family photos */}
      <Frame x={640} y={640} w={150} h={180} c="#6b7178" inner={<g><circle cx={690} cy={710} r={16} fill="#c9cdd1" /><circle cx={740} cy={720} r={13} fill="#c9cdd1" /><rect x={670} y={740} width={90} height={60} rx={20} fill="#8c939a" /></g>} />
      <Frame x={830} y={620} w={180} h={140} c="#6b7178" inner={<g><circle cx={880} cy={690} r={14} fill="#c9cdd1" /><circle cx={920} cy={690} r={14} fill="#c9cdd1" /><circle cx={960} cy={696} r={10} fill="#c9cdd1" /></g>} />
      {/* sideboard */}
      <rect x={640} y={1220} width={400} height={F - 1220} fill="#4a4f55" {...ink(5)} />
      <rect x={628} y={1204} width={424} height={22} fill="#6b7178" {...ink(4)} />
      <line x1={840} y1={1226} x2={840} y2={F} stroke={INKC} strokeWidth={4} />
      <rect x={810} y={1300} width={8} height={40} rx={4} fill="#9aa0a6" /><rect x={862} y={1300} width={8} height={40} rx={4} fill="#9aa0a6" />
      <path d="M700,1204 L700,1130 Q720,1100 740,1130 L740,1204 Z" fill="#8c939a" {...ink(3)} />
      <path d="M720,1110 C700,1060 690,1030 700,1000 M720,1110 C740,1060 760,1040 750,1010" stroke="#6f7f72" strokeWidth={6} fill="none" />
      <Light id={`${id}l`} x={420} y={1300} rx={700} ry={700} c="#ffffff" o={0.1} />
      <Baseboard F={F} c="#353b40" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#57504a" c2="#463f3a" seam="#2f2a26" />
      <Vignette id={id} v={0.45} />
    </g>
  );
};

/* ---------- AGE 19: auto garage, daytime (cool tube light, roll-up door) ---------- */
export const F_GAR = 1600;
export const SetGarage: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "gg" }) => {
  const F = F_GAR, r = rng(77);
  return (
    <g>
      <defs>
        <Grad id={`${id}w`} stops={[[0, "#262b30"], [0.6, "#343a40"], [1, "#2c3136"]]} />
        <Grad id={`${id}fl`} stops={[[0, "#3a3e42"], [1, "#2a2d30"]]} />
      </defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* block wall */}
      {Array.from({ length: 22 }).map((_, i) => Array.from({ length: 6 }).map((__, j) => <rect key={`${i}-${j}`} x={j * 190 - (i % 2) * 95} y={i * 72} width={186} height={68} fill="#fff" opacity={0.025} />))}
      {/* pegboard with tools, left */}
      <rect x={70} y={560} width={420} height={470} fill="#5a5048" {...ink(5)} />
      {Array.from({ length: 9 }).map((_, i) => Array.from({ length: 8 }).map((__, j) => <circle key={`${i}-${j}`} cx={100 + i * 46} cy={590 + j * 56} r={4} fill="#3a332e" />))}
      <path d="M130,620 L130,800 M112,620 C112,600 148,600 148,620 L140,640 L120,640 Z" stroke="#c9cdd1" strokeWidth={14} strokeLinecap="round" fill="#c9cdd1" />
      <path d="M220,640 L220,860" stroke="#8c6a4a" strokeWidth={16} strokeLinecap="round" /><rect x={196} y={620} width={48} height={30} rx={4} fill="#9aa0a6" {...ink(3)} />
      <path d="M300,620 L440,620 L440,660 L320,700 Z" fill="#9aa0a6" {...ink(3)} /><rect x={430} y={610} width={30} height={60} rx={6} fill="#6b4a3a" {...ink(3)} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${290 + i * 34},760 L${290 + i * 34},${880 + i * 18}`} stroke="#c9cdd1" strokeWidth={10} strokeLinecap="round" />)}
      <circle cx={140} cy={930} r={44} fill="none" stroke="#2a2f34" strokeWidth={16} />
      {/* workbench */}
      <rect x={60} y={1260} width={460} height={24} fill="#6b5a4a" {...ink(4)} />
      <rect x={80} y={1284} width={24} height={F - 1284} fill="#4a3f36" {...ink(3)} /><rect x={476} y={1284} width={24} height={F - 1284} fill="#4a3f36" {...ink(3)} />
      <rect x={140} y={1200} width={120} height={60} rx={6} fill="#8c2f2f" {...ink(3)} /><rect x={160} y={1186} width={80} height={16} rx={4} fill="#5a1f1f" />
      <rect x={340} y={1220} width={40} height={40} fill="#9aa0a6" {...ink(3)} />
      {/* roll-up door, right, half open: daylight below */}
      <rect x={600} y={480} width={460} height={F - 480} fill="#d9dee3" />
      <path d={`M600,${F} L1060,${F} L1060,${F - 60} L600,${F - 30} Z`} fill="#9aa4ad" opacity={0.6} />
      <rect x={600} y={480} width={460} height={620} fill="#4a5057" {...ink(5)} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={600} y1={480 + i * 52} x2={1060} y2={480 + i * 52} stroke="#2f3439" strokeWidth={4} />)}
      <rect x={800} y={1080} width={60} height={14} rx={6} fill="#9aa0a6" />
      <rect x={584} y={466} width={18} height={F - 466} fill="#3a3f45" {...ink(4)} /><rect x={1058} y={466} width={18} height={F - 466} fill="#3a3f45" {...ink(4)} />
      {/* tyre stack */}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={560} cy={F - 40 - i * 60} rx={70} ry={30} fill="#1c1f22" {...ink(4)} />)}
      {/* fluorescent tubes */}
      {[300, 820].map((x, i) => <g key={i}><line x1={x} y1={0} x2={x} y2={250} stroke="#0e1012" strokeWidth={4} /><rect x={x - 130} y={250} width={260} height={22} rx={10} fill="#eef3f6" {...ink(3)} /></g>)}
      <Light id={`${id}l1`} x={300} y={700} rx={520} ry={700} c="#dfe9f0" o={0.14} />
      <Light id={`${id}l2`} x={820} y={700} rx={520} ry={700} c="#dfe9f0" o={0.12} />
      {/* concrete floor with joints + oil stains */}
      <rect y={F} width={W} height={H - F} fill={`url(#${id}fl)`} />
      {[-600, -100, 400, 900, 1400].map((x, i) => <line key={i} x1={540 + (x - 540) * 0.3} y1={F} x2={x} y2={H} stroke="#1f2225" strokeWidth={3} opacity={0.8} />)}
      <line x1={0} y1={F + 150} x2={W} y2={F + 150} stroke="#1f2225" strokeWidth={3} opacity={0.6} />
      {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={200 + r() * 700} cy={F + 60 + r() * 220} rx={40 + r() * 60} ry={10 + r() * 14} fill="#15171a" opacity={0.5} />)}
      <rect y={F} width={W} height={36} fill="#000" opacity={0.25} />
      <Vignette id={id} v={0.55} />
    </g>
  );
};

/* ---------- AGE 24: hallway outside a closed bedroom door, warm light leaking ---------- */
export const F_HALL = 1640;
export const SetHallway: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "hw" }) => {
  const F = F_HALL;
  const dx = 340, dw = 380, dy = 600; // door
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#15181b"], [0.6, "#22272c"], [1, "#1d2125"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      <Stripes F={F} o={0.025} />
      {/* side walls in perspective */}
      <path d={`M0,0 L150,260 L150,${F - 40} L0,${F + 80} Z`} fill="#121518" />
      <path d={`M${W},0 L930,260 L930,${F - 40} L${W},${F + 80} Z`} fill="#121518" />
      {/* closed door with light leaking at the edges */}
      <Light id={`${id}g`} x={dx + dw / 2} y={dy + 520} rx={330} ry={640} o={0.35} />
      <rect x={dx - 10} y={dy - 10} width={dw + 20} height={F - dy + 10} fill="#ffd9a0" opacity={0.85} />
      <rect x={dx + 14} y={dy + 12} width={dw - 28} height={F - dy - 30} fill="#3a3f45" {...ink(4)} />
      <rect x={dx + 50} y={dy + 60} width={dw - 100} height={330} rx={6} fill="none" stroke="#2a2f34" strokeWidth={6} />
      <rect x={dx + 50} y={dy + 470} width={dw - 100} height={420} rx={6} fill="none" stroke="#2a2f34" strokeWidth={6} />
      <circle cx={dx + dw - 50} cy={1150} r={14} fill="#c9cdd1" {...ink(3)} />
      <rect x={dx - 30} y={dy - 30} width={dw + 60} height={26} fill="#4a4f55" {...ink(4)} />
      <rect x={dx - 30} y={dy - 30} width={26} height={F - dy + 30} fill="#4a4f55" {...ink(4)} /><rect x={dx + dw + 4} y={dy - 30} width={26} height={F - dy + 30} fill="#4a4f55" {...ink(4)} />
      {/* the light strip under the door, spilling onto the floor */}
      <rect x={dx} y={F - 16} width={dw} height={16} fill="#fff0d0" />
      <path d={`M${dx},${F} L${dx + dw},${F} L${dx + dw + 160},${F + 200} L${dx - 160},${F + 200} Z`} fill={WARM} opacity={0.3} />
      {/* framed photo + a coat hook on the wall */}
      <Frame x={170} y={760} w={130} h={160} c="#4a5057" inner={<g><circle cx={220} cy={820} r={14} fill="#8c939a" /><circle cx={252} cy={830} r={11} fill="#8c939a" /></g>} />
      <rect x={790} y={820} width={110} height={10} fill="#5c6268" /><path d="M810,830 C790,900 790,980 800,1040 L860,1040 C870,980 870,900 845,830 Z" fill="#3f454b" {...ink(3)} />
      <Light id={`${id}d`} x={dx + dw / 2} y={F + 60} rx={560} ry={460} o={0.32} />
      <Baseboard F={F} c="#1c2024" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#2a2522" c2="#1f1b19" seam="#141210" n={12} />
      {/* door bottom over the baseboard, the bright gap under it, and the spill across the floor */}
      <rect x={dx - 4} y={F - 34} width={dw + 8} height={34} fill="#ffd9a0" opacity={0.85} />
      <rect x={dx + 14} y={F - 34} width={dw - 28} height={20} fill="#3a3f45" />
      <rect x={dx + 14} y={F - 14} width={dw - 28} height={14} fill="#fff0d0" />
      <path d={`M${dx + 14},${F} L${dx + dw - 14},${F} L${dx + dw + 150},${F + 230} L${dx - 150},${F + 230} Z`} fill={WARM} opacity={0.22} />
      <Light id={`${id}s`} x={dx + dw / 2} y={F + 40} rx={300} ry={120} o={0.4} />
      {/* runner rug */}
      <path d={`M400,${F + 60} L680,${F + 60} L820,${H} L260,${H} Z`} fill="#33393f" {...ink(4)} />
      <path d={`M420,${F + 80} L660,${F + 80} L790,${H} L290,${H} Z`} fill="none" stroke="#4a5260" strokeWidth={4} />
      <Vignette id={id} v={0.72} />
    </g>
  );
};

/* ---------- AGE 24: pawn shop (back wall). PawnCounter is drawn separately in front of people ---------- */
export const F_PAWN = 1560;
export const SetPawnShop: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "pw" }) => {
  const F = F_PAWN;
  const neon = 0.85 + Math.sin(f * 0.9) * 0.04 + (f % 47 === 0 ? -0.3 : 0);
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#1d1f22"], [0.6, "#2a2d31"], [1, "#25282b"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      <Stripes F={F} o={0.02} />
      {/* PAWN neon */}
      <rect x={300} y={330} width={480} height={150} rx={20} fill="#17191c" {...ink(5)} />
      <text x={540} y={440} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={104} fill="#ffb85c" opacity={neon} letterSpacing={14}>PAWN</text>
      <Light id={`${id}n`} x={540} y={410} rx={420} ry={220} c="#ffb85c" o={0.22 * neon} />
      {/* guitars hanging, left */}
      {[0, 1, 2].map((i) => {
        const x = 110 + i * 120;
        return <g key={i}><line x1={x} y1={560} x2={x} y2={600} stroke="#0e1012" strokeWidth={4} />
          <rect x={x - 7} y={600} width={14} height={170} fill="#4a3f36" {...ink(3)} />
          <path d={`M${x},760 C${x - 60},760 ${x - 66},850 ${x - 40},880 C${x - 70},930 ${x - 50},1010 ${x},1010 C${x + 50},1010 ${x + 70},930 ${x + 40},880 C${x + 66},850 ${x + 60},760 ${x},760 Z`} fill={["#8c6a4a", "#6b5a5a", "#a77d5c"][i]} {...ink(4)} />
          <circle cx={x} cy={890} r={16} fill="#1c1f22" /></g>;
      })}
      {/* shelves: TVs, radios, boxes, right */}
      {[700, 900].map((y, i) => <rect key={i} x={640} y={y} width={400} height={16} fill="#5c6268" {...ink(4)} />)}
      <rect x={660} y={580} width={150} height={120} rx={10} fill="#3a3f45" {...ink(4)} /><rect x={676} y={596} width={118} height={88} rx={6} fill="#1c2228" />
      <rect x={840} y={630} width={120} height={70} rx={8} fill="#6b7178" {...ink(4)} /><circle cx={870} cy={665} r={18} fill="#3a3f45" />
      <rect x={980} y={640} width={50} height={60} fill="#8c939a" {...ink(3)} />
      <rect x={660} y={800} width={90} height={100} fill="#7d848c" {...ink(3)} /><rect x={770} y={830} width={130} height={70} fill="#5a6470" {...ink(3)} />
      <circle cx={960} cy={860} r={40} fill="#4a4f55" {...ink(4)} /><circle cx={960} cy={860} r={14} fill="#2a2f34" />
      {/* barred window + WE BUY GOLD sign */}
      <rect x={400} y={600} width={200} height={300} fill="#121820" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={420 + i * 40} y1={600} x2={420 + i * 40} y2={900} stroke="#5c6268" strokeWidth={8} />)}
      <rect x={400} y={600} width={200} height={300} fill="none" stroke="#5c6268" strokeWidth={12} />
      <rect x={390} y={940} width={220} height={84} fill="#dfe3e6" {...ink(4)} />
      <text x={500} y={976} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={28} fill={INKC}>WE BUY</text>
      <text x={500} y={1010} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={28} fill="#a0782c">GOLD</text>
      {/* hanging lamp */}
      <Light id={`${id}l`} x={540} y={1400} rx={600} ry={520} o={0.3} />
      <Baseboard F={F} c="#1c1f22" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#2f2b28" c2="#24211f" seam="#181614" n={14} />
      <Vignette id={id} v={0.6} />
    </g>
  );
};
/** Glass display counter (watches, rings inside). Origin = top-front-centre of the counter top. */
export const PawnCounter: React.FC<{ x?: number; y?: number; w?: number; h?: number }> = ({ x = 540, y = 1520, w = 1000, h = 420 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={h} fill="#2a3036" {...ink(5)} />
    <rect x={-w / 2 + 24} y={24} width={w - 48} height={150} fill="#8fa3b3" opacity={0.25} {...ink(3)} />
    {Array.from({ length: 9 }).map((_, i) => <g key={i}><circle cx={-w / 2 + 90 + i * 100} cy={110} r={22} fill="none" stroke="#d9c690" strokeWidth={6} /><rect x={-w / 2 + 84 + i * 100} y={70} width={12} height={18} fill="#d9c690" /></g>)}
    <path d={`M${-w / 2 + 40},40 L${-w / 2 + 200},40 L${-w / 2 + 120},170 L${-w / 2 + 40},170 Z`} fill="#fff" opacity={0.08} />
    <rect x={-w / 2 - 12} y={-22} width={w + 24} height={26} rx={6} fill="#6b7178" {...ink(4)} />
    <rect x={-w / 2 - 12} y={-22} width={w + 24} height={6} rx={3} fill="#fff" opacity={0.15} />
  </g>
);

/* ---------- AGE 24: bank, teller windows. BankCounter is drawn separately in front of people ---------- */
export const F_BANK = 1560;
export const SetBank: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "bk" }) => {
  const F = F_BANK;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#2c3236"], [0.6, "#3c4348"], [1, "#353b40"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* stone panels */}
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 180 + 4} y={0} width={172} height={F} fill="#fff" opacity={i % 2 ? 0.02 : 0.035} />)}
      {/* BANK sign + clock */}
      <rect x={290} y={300} width={500} height={110} rx={8} fill="#1f2428" {...ink(5)} />
      <text x={540} y={380} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={64} fill="#dfe3e6" letterSpacing={18}>BANK</text>
      <g transform="translate(900 360)"><circle r={50} fill="#dfe3e6" {...ink(5)} /><line x1={0} y1={0} x2={-20} y2={-26} stroke={INKC} strokeWidth={6} strokeLinecap="round" /><line x1={0} y1={0} x2={30} y2={6} stroke={INKC} strokeWidth={4} strokeLinecap="round" /></g>
      {/* teller windows: glass panes with frames + numbers */}
      {[0, 1, 2].map((i) => {
        const x = 60 + i * 340;
        return <g key={i}>
          <rect x={x} y={560} width={300} height={700} fill="#24292e" {...ink(5)} />
          <rect x={x + 20} y={600} width={260} height={620} fill="#8fa3b3" opacity={0.18} />
          <path d={`M${x + 40},620 L${x + 130},620 L${x + 60},900 L${x + 40},900 Z`} fill="#fff" opacity={0.06} />
          <rect x={x + 110} y={520} width={80} height={44} rx={6} fill="#ffcf8a" {...ink(3)} />
          <text x={x + 150} y={552} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={30} fill={INKC}>{i + 1}</text>
        </g>;
      })}
      {/* ceiling lights */}
      {[200, 540, 880].map((x, i) => <g key={i}><rect x={x - 70} y={150} width={140} height={16} rx={6} fill="#eef3f6" {...ink(3)} /><Light id={`${id}c${i}`} x={x} y={700} rx={300} ry={600} c="#eef3f6" o={0.1} /></g>)}
      <Baseboard F={F} c="#2a2f34" />
      {/* polished tile floor */}
      <rect y={F} width={W} height={H - F} fill="#3a4045" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i * 160 - 640) * 0.3} y1={F} x2={i * 160 - 100} y2={H} stroke="#2a2f34" strokeWidth={3} />)}
      {[0.12, 0.3, 0.6].map((k, i) => <line key={`h${i}`} x1={0} y1={F + (H - F) * k} x2={W} y2={F + (H - F) * k} stroke="#2a2f34" strokeWidth={3} />)}
      <path d={`M380,${F} L700,${F} L800,${H} L280,${H} Z`} fill="#fff" opacity={0.04} />
      <rect y={F} width={W} height={36} fill="#000" opacity={0.25} />
      <Vignette id={id} v={0.5} />
    </g>
  );
};
/** Teller counter front (marble look) with a slip tray. Origin = top-front-centre. */
export const BankCounter: React.FC<{ x?: number; y?: number; w?: number; h?: number }> = ({ x = 540, y = 1500, w = 1100, h = 440 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={h} fill="#5a6168" {...ink(5)} />
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-w / 2 + 30 + i * (w - 60) / 5} y={40} width={(w - 60) / 5 - 20} height={h - 80} rx={6} fill="none" stroke="#454b51" strokeWidth={5} />)}
    <rect x={-w / 2 - 14} y={-26} width={w + 28} height={30} rx={6} fill="#c9cdd1" {...ink(4)} />
  </g>
);

/* ---------- board ---------- */
const SETS: { el: React.FC<{ f?: number; id?: string }>; name: string; front?: React.ReactNode; reuse?: boolean }[] = [
  { el: SetTeenRoom, name: "1 · NOW · his room, late sun" },
  { el: SetHomeDay, name: "3 · AGE 18 · graduation day" },
  { el: SetKitchen, name: "4 · 7 · 8 · 10 · kitchen (Day 1)", reuse: true },
  { el: SetGarage, name: "5 · AGE 19 · auto garage" },
  { el: SetRainStreet, name: "6 · AGE 20 · rain street (Day 1)", reuse: true },
  { el: SetHallway, name: "9 · AGE 24 · hallway" },
  { el: SetPawnShop, name: "11 · AGE 24 · pawn shop", front: <PawnCounter /> },
  { el: SetBank, name: "12 · AGE 24 · bank", front: <BankCounter /> },
];
export const D2SB_W = 2280, D2SB_H = 1640;
export const Day02SetsBoard: React.FC = () => {
  const cw = 380, ch = 676, gx = 40, gy = 20;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D2SB_W} ${D2SB_H}`} width="100%" height="100%">
        <text x={gx} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 2 · Step 1 · background sets (empty, no characters)</text>
        {SETS.map((S, i) => {
          const col = i % 5, row = Math.floor(i / 5);
          const x = gx + col * (cw + 72) + (row ? (cw + 72) / 2 : 0), y = 100 + row * (ch + 90) + gy;
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el f={30} id={`d2b${i}`} />{S.front}</svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke={S.reuse ? "#555" : "#8a7a5a"} strokeWidth={S.reuse ? 2 : 4} />
              <text x={x} y={y + ch + 40} fontFamily={BOLD} fontWeight={800} fontSize={24} fill={S.reuse ? "#999" : "#ddd"}>{S.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** One set at full size (for close-up checks). */
export const Day02SetFull: React.FC<{ i: number }> = ({ i }) => {
  const S = SETS[i];
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S.el f={30} id={`d2f${i}`} />{S.front}</svg></AbsoluteFill>;
};
