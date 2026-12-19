// Day 8 ("ONE MORE") background sets. 1080x1920, empty of people, gray world: the only colour in this short is RED blood
// (never in the sets). Light is near-neutral. Scale: a person at s = 1 is ~490 px tall (~1.75 m), so 1 m ~ 280 px.
// Each set = <SetX/> (under the figures) + <XLight8/> (over them), one motivated source per set:
//   battlefield = a burning glow behind the smoke, low right      cliff top = the same glow from the left, pale sky right
//   cliff bottom = pale dawn sky, up right                        barracks = moonlight from a window behind the camera, landing on the wall
//   sign-up = the desk lamp                                       yard = low sun, up left
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, Past, rng, W, H } from "./kit";
import { Baseboard, Floor, Light, Vignette, ink } from "./day01-sets";
import { Smoke as FireSmoke } from "./day05-sets";
import { MotivatedLight } from "./lighting";

type P = { f?: number; id?: string };
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const FIRE = "#f3dcc0", DAWN = "#dfe8f2", MOON = "#c3d4ee", LAMP = "#ffe0b0", SUN = "#fff0d6";

/* ---------- shared pieces ---------- */
/** the Day 5 smoke, almost colourless: only the blood may be coloured here */
const Smoke: React.FC<React.ComponentProps<typeof FireSmoke>> = (p) => <g style={{ filter: "saturate(0.18)" }}><FireSmoke {...p} /></g>;
/** a shell-broken tree trunk: base at (x, y) */
const Stump: React.FC<{ x: number; y: number; h: number; w?: number; c?: string; lean?: number; o?: number }> = ({ x, y, h, w = 54, c = "#2a2e32", lean = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean})`} opacity={o}>
    <path d={`M${-w * 0.7},6 Q${-w * 0.45},-30 ${-w * 0.4},${-h * 0.5} L${-w * 0.42},${-h + 30} L${-w * 0.2},${-h - 16} L${-w * 0.06},${-h + 24} L${w * 0.12},${-h - 44} L${w * 0.24},${-h + 12} L${w * 0.4},${-h + 4} L${w * 0.42},${-h * 0.5} Q${w * 0.5},-30 ${w * 0.8},6 Z`} fill={c} {...ink(5)} />
    <path d={`M${-w * 0.12},${-h * 0.85} L${-w * 0.16},${-h * 0.3} M${w * 0.16},${-h * 0.7} L${w * 0.14},${-h * 0.2}`} stroke="#14171a" strokeWidth={3} fill="none" opacity={0.7} />
    {h > 240 && <path d={`M${w * 0.4},${-h * 0.66} L${w * 1.5},${-h * 0.86} L${w * 1.35},${-h * 0.79} L${w * 0.42},${-h * 0.54} Z`} fill={c} {...ink(4)} />}
  </g>
);
const Sandbags: React.FC<{ x: number; y: number; rows?: number; n?: number }> = ({ x, y, rows = 3, n = 4 }) => (
  <g>{Array.from({ length: rows }).map((_, r) => Array.from({ length: n - r }).map((__, i) => (
    <g key={`${r}-${i}`} transform={`translate(${x + i * 118 + r * 59} ${y - r * 48})`}>
      <path d="M8,0 Q-8,-24 8,-48 Q60,-58 112,-48 Q128,-24 112,0 Q60,8 8,0 Z" fill={r % 2 ? "#6c7073" : "#63676b"} {...ink(4)} />
      <path d="M20,-40 Q60,-48 100,-40" stroke="#8b8f92" strokeWidth={3} fill="none" opacity={0.6} /></g>)))}</g>
);
const Wire: React.FC<{ x0: number; x1: number; y: number; n?: number }> = ({ x0, x1, y, n = 3 }) => {
  const posts = Array.from({ length: n }, (_, i) => x0 + ((x1 - x0) * i) / (n - 1));
  return (
    <g>
      {posts.map((x, i) => <g key={i}><path d={`M${x - 46},${y} L${x + 34},${y - 170} M${x + 46},${y} L${x - 34},${y - 170}`} stroke="#121416" strokeWidth={15} strokeLinecap="round" /><path d={`M${x - 46},${y} L${x + 34},${y - 170} M${x + 46},${y} L${x - 34},${y - 170}`} stroke="#4a4e52" strokeWidth={8} strokeLinecap="round" /></g>)}
      {[0, 1, 2].map((k) => { const yy = y - 150 + k * 42; return <path key={k} d={posts.slice(1).map((x, i) => `M${posts[i]},${yy} Q${(posts[i] + x) / 2},${yy + 34} ${x},${yy}`).join(" ")} stroke="#1a1d20" strokeWidth={4} fill="none" />; })}
      {posts.slice(1).map((x, i) => [0, 1, 2].map((k) => Array.from({ length: 4 }).map((_, j) => { const u = (j + 0.5) / 4, yy = y - 150 + k * 42 + 68 * u * (1 - u); const xx = posts[i] + (x - posts[i]) * u; return <path key={`${i}${k}${j}`} d={`M${xx - 8},${yy - 8} l16,16 m0,-16 l-16,16`} stroke="#1a1d20" strokeWidth={3} />; })))}
    </g>
  );
};
const Rubble: React.FC<{ seed: number; y0: number; y1: number; n: number; x0?: number; x1?: number }> = ({ seed, y0, y1, n, x0 = 0, x1 = W }) => {
  const r = rng(seed);
  const rocks = Array.from({ length: n }, () => ({ x: x0 + r() * (x1 - x0), y: y0 + r() * (y1 - y0), k: r(), g: r() })).sort((a, b) => a.y - b.y);
  return <g>{rocks.map((q, i) => { const s = (10 + q.k * 26) * (0.6 + 0.7 * (q.y - y0) / (y1 - y0)); return <path key={i} d={`M${q.x - s},${q.y} L${q.x - s * 0.6},${q.y - s * 0.7} L${q.x + s * 0.2},${q.y - s * 0.9} L${q.x + s},${q.y - s * 0.2} L${q.x + s * 0.8},${q.y + 4} Z`} fill={q.g < 0.5 ? "#4b4f53" : "#5c6064"} {...ink(3)} />; })}</g>;
};
const Crater: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g><ellipse cx={x} cy={y} rx={w} ry={w * 0.2} fill="#5a5e62" {...ink(4)} /><ellipse cx={x} cy={y + w * 0.03} rx={w * 0.84} ry={w * 0.14} fill="#1f2225" /><path d={`M${x - w * 0.7},${y + w * 0.08} Q${x},${y + w * 0.2} ${x + w * 0.7},${y + w * 0.08}`} stroke="#3a3e42" strokeWidth={6} fill="none" /></g>
);
/** a layered rock mass inside the clip path d */
const Rock: React.FC<{ id: string; d: string; seed: number; x0: number; x1: number; y0: number; y1: number; lit: "l" | "r" }> = ({ id, d, seed, x0, x1, y0, y1, lit }) => {
  const r = rng(seed), w = x1 - x0;
  return (
    <g>
      <defs><clipPath id={`${id}cp`}><path d={d} /></clipPath><Grad id={`${id}g`} x2={1} y2={0} stops={lit === "l" ? [[0, "#6a6e73"], [1, "#33373b"]] : [[0, "#2c3034"], [1, "#6e7378"]]} /></defs>
      <path d={d} fill={`url(#${id}g)`} {...ink(6)} />
      <g clipPath={`url(#${id}cp)`}>
        {/* big broken slabs: a lit face, a dark underside */}
        {Array.from({ length: Math.round(((y1 - y0) * w) / 26000) }).map((_, i) => { const x = x0 + r() * w, y = y0 + r() * (y1 - y0), sw = 70 + r() * 150, sh = 50 + r() * 110, j = () => (r() - 0.5) * 34;
          const pts: [number, number][] = [[x, y + j()], [x + sw * 0.45, y - sh * 0.2 + j()], [x + sw, y + j()], [x + sw * 0.92 + j(), y + sh], [x + sw * 0.4, y + sh * 1.15 + j()], [x - 12 + j(), y + sh * 0.8]];
          return <g key={i}><path d={`M${pts.map((q) => q.join(",")).join(" L")} Z`} fill={r() < 0.5 ? "#8b9095" : "#25292d"} opacity={0.2} /><path d={`M${pts[3].join(",")} L${pts[4].join(",")} L${pts[5].join(",")}`} stroke="#1a1d20" strokeWidth={5} strokeLinejoin="round" fill="none" opacity={0.6} /></g>; })}
        {/* long cracks running down */}
        {Array.from({ length: 7 }).map((_, i) => { let x = x0 + w * (0.08 + 0.13 * i) + r() * 30, y = y0 + r() * (y1 - y0) * 0.7; let d = `M${x},${y}`; for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 60; y += 30 + r() * 60; d += ` L${x},${y}`; } return <path key={`c${i}`} d={d} stroke="#15181a" strokeWidth={4} fill="none" strokeLinejoin="round" opacity={0.7} />; })}
      </g>
    </g>
  );
};
const Ash: React.FC<{ f: number; n?: number }> = ({ f, n = 46 }) => { const r = rng(404); return <g>{Array.from({ length: n }).map((_, i) => { const x0 = r() * W, y0 = r() * H, v = 1 + r() * 2, s = 2 + r() * 4; return <ellipse key={i} cx={(x0 + f * v * 0.8 + 20 * Math.sin(f * 0.04 + i)) % W} cy={(y0 + f * v) % H} rx={s} ry={s * 0.6} fill="#d6d9dc" opacity={0.18 + 0.25 * r()} />; })}</g>; };
const Sky: React.FC<{ id: string; a: string; b: string; c: string }> = ({ id, a, b, c }) => <g><defs><Grad id={`${id}sk`} stops={[[0, a], [0.45, b], [0.8, c]]} /></defs><rect width={W} height={H} fill={`url(#${id}sk)`} /></g>;

/* ---------- 1) the battlefield on top of the cliff ---------- */
export const F_FIELD = 1560;
export const SetBattlefield: React.FC<P> = ({ f = 0, id = "bf" }) => (
  <g>
    <Sky id={id} a="#1b1e22" b="#43484d" c="#8a8c8c" />
    <Light id={`${id}glow`} x={800} y={1230} rx={760} ry={420} c={FIRE} o={0.6} />
    <Smoke f={f} x={210} y={1290} id={`${id}s1`} s={2.6} o={0.5} seed={3} /><Smoke f={f + 40} x={930} y={1270} id={`${id}s2`} s={3} o={0.55} seed={8} />
    <path d={`M-20,1330 L120,1250 L260,1290 L430,1200 L600,1262 L760,1216 L930,1290 L1100,1240 L1100,1500 L-20,1500 Z`} fill="#4c5054" />
    <Stump x={150} y={1300} h={190} w={30} c="#3a3e42" lean={-6} /><Stump x={520} y={1272} h={240} w={32} c="#3a3e42" lean={4} /><Stump x={880} y={1290} h={170} w={28} c="#3a3e42" lean={9} />
    <path d={`M-20,1440 Q180,1380 400,1418 Q640,1456 820,1400 Q980,1370 1100,1410 L1100,${H} L-20,${H} Z`} fill="#3f4347" {...ink(5)} />
    <Wire x0={600} x1={1060} y={1470} n={3} />
    <Stump x={90} y={1500} h={470} w={74} lean={-4} />
    <defs><Grad id={`${id}gr`} stops={[[0, "#565a5e"], [1, "#2b2e31"]]} /></defs>
    <path d={`M-20,1500 Q250,1476 540,1500 Q840,1522 1100,1492 L1100,${H} L-20,${H} Z`} fill={`url(#${id}gr)`} {...ink(5)} />
    <Crater x={800} y={1690} w={210} /><Crater x={200} y={1800} w={170} />
    <Rubble seed={21} y0={1530} y1={1900} n={46} />
    <Ash f={f} /><Vignette id={id} v={0.6} />
  </g>
);
export const FieldLight8: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <MotivatedLight id="bf8" x={860} y={1250} color={FIRE} core={0.01} pool={620} intensity={0.5} flicker={0.5 + 0.3 * Math.sin(f * 0.31) + 0.2 * Math.sin(f * 0.83)} />
);

/* ---------- 2) the cliff edge: ground on the left, the drop on the right, the stump the rope is tied to ---------- */
export const F_EDGE = 1180, EDGE_X = 690, ANCHOR_X = 170;                 // ground line, the lip of the cliff, the rope stump
export const SetCliffTop: React.FC<P> = ({ f = 0, id = "ct" }) => (
  <g>
    <Sky id={id} a="#22262a" b="#5d6368" c="#a4a9ad" />
    <Light id={`${id}glow`} x={60} y={900} rx={620} ry={420} c={FIRE} o={0.5} />
    <Smoke f={f} x={60} y={1060} id={`${id}s1`} s={2.6} o={0.5} seed={5} />
    {/* far below: hills, haze */}
    <path d={`M600,1560 L760,1500 L900,1540 L1100,1470 L1100,${H} L600,${H} Z`} fill="#878d92" /><path d={`M600,1700 L820,1640 L1100,1690 L1100,${H} L600,${H} Z`} fill="#70767b" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${760 + i * 38},${1745 + (i % 3) * 22} l9,-20 l9,20 Z`} fill="#555b60" />)}
    <defs><Grad id={`${id}hz`} stops={[[0, "#b4babf", 0], [0.4, "#b4babf", 0.35], [1, "#b4babf", 0.15]]} /></defs><rect x={600} y={1300} width={500} height={620} fill={`url(#${id}hz)`} />
    <Stump x={430} y={F_EDGE + 8} h={270} w={40} c="#3a3e42" lean={5} o={0.8} />
    <Rock id={`${id}rk`} seed={13} lit="r" x0={-20} x1={EDGE_X + 40} y0={F_EDGE} y1={H} d={`M-20,${F_EDGE - 6} L210,${F_EDGE - 4} L430,${F_EDGE + 2} L${EDGE_X - 20},${F_EDGE} L${EDGE_X},${F_EDGE + 26} L${EDGE_X - 34},${F_EDGE + 150} L${EDGE_X + 6},${F_EDGE + 290} L${EDGE_X - 46},${F_EDGE + 450} L${EDGE_X - 14},${F_EDGE + 610} L${EDGE_X - 60},${H + 20} L-20,${H + 20} Z`} />
    <path d={`M-20,${F_EDGE - 8} L210,${F_EDGE - 6} L430,${F_EDGE} L${EDGE_X - 18},${F_EDGE - 2} L${EDGE_X - 4},${F_EDGE + 22} Q560,${F_EDGE + 44} 400,${F_EDGE + 30} Q200,${F_EDGE + 56} -20,${F_EDGE + 36} Z`} fill="#4a4e52" {...ink(4)} />
    <Rubble seed={31} y0={F_EDGE - 2} y1={F_EDGE + 24} n={14} x1={620} />
    <Stump x={ANCHOR_X} y={F_EDGE + 8} h={230} w={84} />
    <Ash f={f} n={34} /><Vignette id={id} v={0.5} />
  </g>
);
export const EdgeLight8: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><MotivatedLight id="ct8" x={-20} y={940} color={FIRE} core={0.01} pool={560} intensity={0.5} flicker={0.5 + 0.5 * Math.sin(f * 0.3)} /><MotivatedLight id="ct8b" x={1010} y={1080} color={DAWN} core={0.01} pool={420} intensity={0.35} /></g>
);

/* ---------- 3) the bottom of the cliff: the rock face on the left, mud, dawn light from the right ---------- */
export const F_BASE = 1580, FACE_X = 360;
export const SetCliffBottom: React.FC<P> = ({ f = 0, id = "cb" }) => (
  <g>
    <Sky id={id} a="#4a5056" b="#8c9297" c="#c3c8cc" />
    <Light id={`${id}dawn`} x={900} y={760} rx={720} ry={720} c={DAWN} o={0.75} />
    <path d={`M300,1420 L520,1360 L700,1396 L900,1330 L1100,1380 L1100,1620 L300,1620 Z`} fill="#8a9095" /><path d={`M300,1490 L600,1446 L840,1480 L1100,1440 L1100,1640 L300,1640 Z`} fill="#6d7378" />
    <Stump x={980} y={1500} h={200} w={30} c="#50565b" lean={6} />
    <Rock id={`${id}rk`} seed={47} lit="r" x0={-20} x1={FACE_X + 60} y0={-20} y1={F_BASE + 20} d={`M-20,-20 L${FACE_X + 40},-20 L${FACE_X},180 L${FACE_X + 46},400 L${FACE_X - 16},640 L${FACE_X + 30},880 L${FACE_X - 20},1110 L${FACE_X + 18},1340 L${FACE_X + 60},${F_BASE + 20} L-20,${F_BASE + 20} Z`} />
    <defs><Grad id={`${id}gr`} stops={[[0, "#686c70"], [1, "#35383c"]]} /></defs>
    <path d={`M-20,${F_BASE - 24} Q260,${F_BASE - 50} 520,${F_BASE - 24} Q820,${F_BASE - 4} 1100,${F_BASE - 34} L1100,${H} L-20,${H} Z`} fill={`url(#${id}gr)`} {...ink(5)} />
    <Sandbags x={700} y={F_BASE - 6} rows={2} n={3} />
    {[[300, 1720, 170], [760, 1800, 210]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#2f3337" /><ellipse cx={x + w * 0.25} cy={y - 3} rx={w * 0.45} ry={w * 0.045} fill={DAWN} opacity={0.5} /></g>)}
    <Rubble seed={53} y0={F_BASE - 10} y1={1900} n={26} /><Ash f={f} n={20} /><Vignette id={id} v={0.45} />
  </g>
);
export const BaseLight8: React.FC<{ f?: number }> = () => <MotivatedLight id="cb8" x={980} y={860} color={DAWN} core={0.01} pool={700} intensity={0.5} />;

/* ---------- 4) the barracks at night: plank wall, one bed, a big moonlit patch of wall for the shadows ---------- */
export const F_BARR = 1600, BED_X = 250;
const Bed: React.FC<{ x: number }> = ({ x }) => (                          // 1.9 m long, mattress top ~0.5 m
  <g transform={`translate(${x} ${F_BARR})`}>
    <ellipse cx={265} cy={10} rx={300} ry={16} fill="#000" opacity={0.4} />
    {[4, 518].map((px) => <g key={px}><line x1={px} y1={0} x2={px} y2={px < 100 ? -270 : -200} stroke="#121416" strokeWidth={20} strokeLinecap="round" /><line x1={px} y1={0} x2={px} y2={px < 100 ? -270 : -200} stroke="#70757a" strokeWidth={11} strokeLinecap="round" /></g>)}
    <path d="M4,-86 L518,-86" stroke="#121416" strokeWidth={18} /><path d="M4,-86 L518,-86" stroke="#5c6166" strokeWidth={9} />
    <rect x={8} y={-146} width={506} height={54} rx={14} fill="#a6abb0" {...ink(4)} />
    <path d="M170,-152 L514,-152 L518,-64 Q430,-54 340,-62 Q250,-52 170,-62 Z" fill="#565b60" {...ink(4)} /><path d="M170,-152 L230,-152 L230,-60 L170,-62 Z" fill="#8e9398" {...ink(3)} />
    <rect x={16} y={-184} width={130} height={44} rx={20} fill="#d3d7da" {...ink(4)} />
  </g>
);
export const SetBarracks: React.FC<P> = ({ id = "bk" }) => (
  <g>
    <rect width={W} height={F_BARR} fill="#33383e" />
    {Array.from({ length: 13 }).map((_, i) => <g key={i}><rect x={i * 90 - 30} y={300} width={88} height={F_BARR - 300} fill={i % 2 ? "#383d44" : "#343940"} /><line x1={i * 90 - 30} y1={300} x2={i * 90 - 30} y2={F_BARR} stroke="#1f2327" strokeWidth={4} /></g>)}
    <path d={`M0,0 L${W},0 L${W},300 L0,300 Z`} fill="#1b1e22" />{[120, 420, 720, 1020].map((x) => <path key={x} d={`M${x - 26},0 L${x + 26},0 L${x + 20},316 L${x - 20},316 Z`} fill="#2a2e33" {...ink(4)} />)}
    <rect y={296} width={W} height={26} fill="#2a2e33" {...ink(4)} />
    {/* the window is behind the camera: its moonlight lands on this wall, so anyone standing in the room throws a shadow on it */}
    <g transform="translate(-90 0)"><rect x={40} y={F_BARR - 600} width={280} height={600} fill="#24282d" {...ink(5)} /><rect x={58} y={F_BARR - 582} width={244} height={582} fill="#42474d" {...ink(4)} />{[-540, -270].map((y) => <rect key={y} x={88} y={F_BARR + y} width={184} height={220} fill="none" stroke="#2a2e33" strokeWidth={6} />)}<circle cx={276} cy={F_BARR - 285} r={11} fill="#a6abb0" {...ink(3)} /></g>
    <path d="M470,700 L960,790 L960,1330 L470,1240 Z" fill={MOON} opacity={0.26} /><path d="M706,743 L724,747 L724,1287 L706,1283 Z M470,960 L960,1050 L960,1068 L470,978 Z" fill="#33383e" opacity={0.75} />
    {/* pegs with caps and a shelf */}
    <rect x={420} y={560} width={600} height={18} fill="#4a4f55" {...ink(4)} />{[480, 640, 800, 950].map((x, i) => <g key={x}>{i % 2 ? <path d={`M${x - 46},558 Q${x - 44},506 ${x},502 Q${x + 44},506 ${x + 46},558 Z`} fill="#5c6166" {...ink(4)} /> : <rect x={x - 40} y={512} width={80} height={46} rx={4} fill="#70757a" {...ink(4)} />}</g>)}
    <Baseboard F={F_BARR} c="#272b30" /><Floor id={id} F={F_BARR} vp={[540, 900]} c1="#3a3e43" c2="#2a2d31" seam="#1c1f22" n={12} />
    <Bed x={BED_X} />
    {/* his footlocker, in front of the bed end */}
    <g transform="translate(830 1640)"><ellipse cx={105} cy={6} rx={130} ry={10} fill="#000" opacity={0.4} /><rect x={0} y={-116} width={210} height={116} fill="#50555a" {...ink(5)} /><path d="M0,-82 L210,-82" stroke="#121416" strokeWidth={4} /><rect x={92} y={-94} width={26} height={30} fill="#a6abb0" {...ink(3)} /></g>
    <Vignette id={id} v={0.65} />
  </g>
);
export const BarracksLight8: React.FC<{ f?: number }> = () => <MotivatedLight id="bk8w" x={715} y={1010} color={MOON} core={0.01} pool={520} intensity={0.6} />;

/* ---------- 5) the sign-up office: a desk, a lamp, paper and pen, folded uniforms on the shelf ---------- */
export const F_SIGN = 1600, DESK_X = 520;                                  // desk top is 0.75 m high
export const SetSignup: React.FC<P> = ({ id = "sg" }) => (
  <g>
    <defs><Grad id={`${id}w`} stops={[[0, "#4a4f55"], [1, "#747a80"]]} /></defs>
    <rect width={W} height={F_SIGN} fill={`url(#${id}w)`} /><rect y={1160} width={W} height={F_SIGN - 1160} fill="#565b61" /><rect y={1150} width={W} height={18} fill="#3f444a" {...ink(4)} />
    {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={30 + i * 152} y={1200} width={118} height={330} fill="none" stroke="#454a50" strokeWidth={5} />)}
    {/* the wall sign */}
    <g transform="translate(90 520)"><rect width={330} height={440} fill="#d9dde0" {...ink(6)} /><rect x={22} y={22} width={286} height={396} fill="none" stroke="#5c6166" strokeWidth={6} /><g fontFamily={BOLD} fontWeight={800} fill="#2a2e33" textAnchor="middle"><text x={165} y={130} fontSize={62}>SIGN</text><text x={165} y={204} fontSize={62}>UP</text><text x={165} y={278} fontSize={62}>HERE</text></g><path d="M100,346 L212,346 L212,324 L254,362 L212,398 L212,376 L100,376 Z" fill="#2a2e33" /></g>
    {/* shelf of folded uniforms and boots */}
    {[720, 930].map((y, r) => <g key={y}><rect x={560} y={y} width={470} height={20} fill="#3f444a" {...ink(4)} />{[0, 1, 2].map((i) => r === 0 ? <g key={i} transform={`translate(${585 + i * 150} ${y})`}>{[0, 1, 2].map((k) => <rect key={k} x={k * 2} y={-38 - k * 36} width={112 - k * 4} height={36} rx={10} fill={k % 2 ? "#70757a" : "#82878c"} {...ink(4)} />)}</g>
      : <g key={i} transform={`translate(${590 + i * 150} ${y})`}>{[0, 52].map((k) => <path key={k} d={`M${k},0 L${k},-96 L${k + 34},-96 L${k + 36},-38 Q${k + 66},-34 ${k + 64},0 Z`} fill="#33373b" {...ink(4)} />)}</g>)}</g>)}
    <Baseboard F={F_SIGN} c="#33383d" /><Floor id={id} F={F_SIGN} vp={[540, 900]} c1="#6a6f74" c2="#4c5156" seam="#3a3f44" n={12} />
    <g transform={`translate(${DESK_X} ${F_SIGN + 40})`}>
      <ellipse cx={250} cy={8} rx={300} ry={16} fill="#000" opacity={0.4} />
      <rect x={14} y={-196} width={480} height={196} fill="#54595e" {...ink(5)} /><rect x={40} y={-172} width={130} height={148} fill="#4a4f54" {...ink(4)} /><rect x={338} y={-172} width={130} height={148} fill="#4a4f54" {...ink(4)} />
      {[[105, -98], [403, -98]].map(([x, y]) => <rect key={x} x={x - 18} y={y - 5} width={36} height={10} rx={4} fill="#a6abb0" {...ink(3)} />)}
      <rect x={-14} y={-218} width={536} height={26} rx={4} fill="#73787d" {...ink(5)} />
      <path d="M40,-218 L150,-218 L162,-226 L54,-226 Z" fill="#eef0f2" {...ink(3)} /><path d="M120,-230 L176,-250" stroke="#121416" strokeWidth={9} strokeLinecap="round" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={232 + (k % 2) * 5} y={-230 - k * 12} width={100} height={12} fill={k % 2 ? "#cfd3d6" : "#e3e6e8"} {...ink(3)} />)}
      <path d="M440,-218 L440,-330 L404,-380" stroke="#121416" strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M440,-218 L440,-330 L404,-380" stroke="#70757a" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={440} cy={-221} rx={44} ry={9} fill="#3a3f44" {...ink(4)} />
      <ellipse cx={378} cy={-352} rx={34} ry={10} fill="#fff6e2" /><path d="M340,-354 L366,-408 L420,-400 L416,-346 Z" fill="#3a3f44" {...ink(4)} />
    </g>
    <Vignette id={id} v={0.5} />
  </g>
);
export const SignLight8: React.FC<{ f?: number }> = () => <g><MotivatedLight id="sg8" x={DESK_X + 378} y={F_SIGN - 306} color={LAMP} core={16} pool={520} intensity={0.75} ceiling={{ y0: 0, y1: 560, opacity: 0.55 }} /></g>;

/* ---------- 6) the training yard: huts, a rifle rack, packed dirt, low sun ---------- */
export const F_DRILL = 1560;
const Hut: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => (
  <g transform={`translate(${x} ${y})`}><rect x={0} y={-h} width={w} height={h} fill={c} {...ink(5)} />{Array.from({ length: Math.floor(h / 30) }).map((_, i) => <line key={i} x1={4} y1={-h + 28 + i * 30} x2={w - 4} y2={-h + 28 + i * 30} stroke="#4a4f55" strokeWidth={3} opacity={0.6} />)}
    <path d={`M-30,${-h + 6} L${w * 0.12},${-h - 100} L${w * 0.88},${-h - 100} L${w + 30},${-h + 6} Z`} fill="#4a4f55" {...ink(5)} />
    {[0.14, 0.64].map((k) => <g key={k}><rect x={w * k} y={-h * 0.74} width={w * 0.2} height={h * 0.34} fill="#2e3338" {...ink(4)} /><path d={`M${w * (k + 0.1)},${-h * 0.74} l0,${h * 0.34} M${w * k},${-h * 0.57} l${w * 0.2},0`} stroke="#8e9398" strokeWidth={5} /></g>)}
    <rect x={w * 0.41} y={-h * 0.8} width={w * 0.17} height={h * 0.8} fill="#3a3f45" {...ink(4)} /></g>
);
/** a plain service rifle standing on its stock, ~1.1 m. Origin = the butt. */
export const Rifle: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-5,-190 L-5,-306 L5,-306 L5,-190 Z" fill="#2a2e33" {...ink(4)} /><path d="M-17,0 L17,0 L13,-74 Q11,-92 9,-104 L9,-236 L-8,-236 L-8,-108 Q-12,-92 -14,-74 Z" fill="#6c665f" {...ink(4)} /><path d="M9,-104 Q26,-112 9,-128" stroke="#121416" strokeWidth={5} fill="none" /><rect x={-9} y={-158} width={20} height={32} fill="#33373b" {...ink(3)} />
  </g>
);
export const SetDrill: React.FC<P> = ({ f = 0, id = "dr" }) => (
  <g>
    <Sky id={id} a="#7f868d" b="#b3b9be" c="#d9dcde" /><Light id={`${id}sun`} x={150} y={520} rx={720} ry={620} c={SUN} o={0.85} />
    <g opacity={0.5}>{[[180, 640, 190], [760, 520, 230], [960, 760, 160]].map(([x, y, w], i) => <ellipse key={i} cx={x + Math.sin(f * 0.01 + i) * 14} cy={y} rx={w} ry={26} fill="#e8eaec" />)}</g>
    <path d={`M-20,1330 Q260,1240 560,1300 Q820,1350 1100,1270 L1100,1480 L-20,1480 Z`} fill="#9ba1a6" />
    <Hut x={-330} y={1450} w={640} h={500} c="#8a9095" /><Hut x={390} y={1450} w={800} h={500} c="#7f858a" />
    {/* a bare pole, no flag */}
    <rect x={343} y={560} width={14} height={896} fill="#5c6166" {...ink(4)} /><circle cx={350} cy={554} r={13} fill="#8e9398" {...ink(4)} />
    <defs><Grad id={`${id}gr`} stops={[[0, "#8f9499"], [1, "#5a5f64"]]} /></defs><rect y={1450} width={W} height={H - 1450} fill={`url(#${id}gr)`} /><line x1={0} y1={1450} x2={W} y2={1450} {...ink(5)} />
    {/* the rifle rack, right */}
    <g><ellipse cx={905} cy={F_DRILL + 6} rx={180} ry={14} fill="#000" opacity={0.3} />{[0, 1, 2, 3, 4].map((i) => <Rifle key={i} x={790 + i * 58} y={F_DRILL - 14} r={-3} />)}<rect x={748} y={F_DRILL - 206} width={310} height={18} fill="#54595e" {...ink(4)} /><rect x={748} y={F_DRILL - 18} width={310} height={22} fill="#54595e" {...ink(4)} />{[756, 1036].map((x) => <rect key={x} x={x} y={F_DRILL - 230} width={18} height={236} fill="#63686d" {...ink(4)} />)}</g>
    {Array.from({ length: 30 }).map((_, i) => { const r = rng(i * 17 + 9); return <ellipse key={i} cx={r() * W} cy={1600 + r() * 300} rx={5 + r() * 12} ry={2 + r() * 4} fill="#474b50" opacity={0.6} />; })}
    <Vignette id={id} v={0.4} />
  </g>
);
export const DrillLight8: React.FC<{ f?: number }> = () => <MotivatedLight id="dr8" x={110} y={560} color={SUN} core={0.01} pool={680} intensity={0.45} />;

/* ---------- boards ---------- */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SetBattlefield {...p} /><FieldLight8 f={p.f} /></g>, name: "1 · Battlefield (top)" },
  { el: (p) => <g><SetCliffTop {...p} /><EdgeLight8 f={p.f} /></g>, name: "2 · Cliff edge" },
  { el: (p) => <g><SetCliffBottom {...p} /><BaseLight8 /></g>, name: "3 · Cliff bottom" },
  { el: (p) => <Past id={`${p.id}p`}><SetSignup {...p} /><SignLight8 /></Past>, name: "4 · Flashback: sign-up" },
  { el: (p) => <Past id={`${p.id}p`}><SetDrill {...p} /><DrillLight8 /></Past>, name: "5 · Flashback: training yard" },
  { el: (p) => <Past id={`${p.id}p`}><SetBarracks {...p} /><BarracksLight8 /></Past>, name: "6 · Flashback: barracks" },
];
export const Day08SetFull: React.FC<{ i: number }> = ({ i }) => { const S = SETS[i]; return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S.el f={30} id={`d8f${i}`} /></svg></AbsoluteFill>; };
export const DAY08_SET_NAMES = SETS.map((s) => s.name);
