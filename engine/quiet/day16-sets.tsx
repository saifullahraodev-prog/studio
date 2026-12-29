// Day 16 ("I WON'T LET GO") background sets, empty of people. Scale: a person at s = 1 is ~490 px (~1.75 m), 1 m ~ 280 px.
// Bright, warm, lived-in colours (owner: no dull colours). RED is NEVER used in the sets: it is kept for the bike's grips.
// Each set has ONE motivated light: the low afternoon sun (park), morning sun (school, lawn), overcast sky (bus stop),
// a dusk window + one bulb (garage), the kitchen window, hospital strip lights, the rehab room's big windows.
//   1  Park16      ONE long side-on world (SideCam, world units, G16 = path level): sky, sun low on the left, far hills,
//                  a tree line, big trees, lamp posts, benches, the path, grass in front, leaves drifting.
//   2  School16    (screen) a brick primary school, the open iron gate, the path to the doors, morning sun.
//   3  Car16       (screen) looking in through the windscreen: dashboard, the wheel (left), two seats, road behind.
//   4  Lawn16      (screen) graduation lawn: columned hall, bunting, rows of empty folding chairs, big blue sky.
//   5  BusStop16   (screen) side-on street on a grey morning: shelter, kerb, a city bus with its door open (`bus` 0..1).
//   6  Garage16    (screen) pegboard + tools, shelves, workbench, a dusk window, one bulb, the empty wall hook.
//   7  Kitchen16   (screen) old Dad's kitchen in the morning: counter + sink under the window, a plant, the clock,
//                  a small table by the window, checker floor.
//   8  Corridor16  ONE long side-on world (SideCam, G16C = floor level): hospital corridor, doors, handrail, strip lights.
//   9  Rehab16     (screen) rehab room: big windows, wall bars, mirror, blue mats, the parallel bars side-on.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink, Floor, Baseboard, Contact } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { SideCam } from "./day10-sets";
import { Stick } from "./day01-cast";
import { Dad16, Son16, DAD16, SONTEEN16 } from "./day16-cast";
import { StickFront } from "./front";
type Look16 = React.ComponentProps<typeof StickFront>["lk"];
import { Pigeon16, Duck16, Dog16, Cat16, Flock16, PerchBird16, Squirrel16, Butterfly16, Fish16, Bin16, Planter16, PottedPlant16, Bike16, StreetLamp16, ShadeBox } from "./day16-life";

type P = { f?: number; id?: string };
type Pt = [number, number];
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const blob = (r: () => number, rx: number, ry: number, n = 9, j = 0.25) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)} `}Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }).join(" ") + " Z";
};
export const SUN16 = "#ffcf8a", MORN16 = "#fff0cc", SKY16 = "#cfe3f5", HOSP16 = "#eaf6ff";
const LEAF = ["#e9a93a", "#d98a2b", "#f1c25a", "#c9a03c"];
const sn16 = Math.sin;

/** a round-crowned tree (side view); `k` = size */
const Tree16: React.FC<{ x: number; y: number; k?: number; seed: number; c?: [string, string] }> = ({ x, y, k = 1, seed, c = ["#4f8f45", "#6fae55"] }) => {
  const r = rng(seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-22,0 L-14,-330 Q-40,-380 -70,-400 M-14,-300 L14,-300 M14,-330 L22,0 Z" fill="#6b4a30" />
      <path d="M-24,0 Q-16,-200 -14,-330 L14,-330 Q16,-200 24,0 Z" fill="#6b4a30" {...ink(4)} />
      {[[-110, -470, 160], [100, -480, 170], [0, -600, 190], [-40, -420, 140], [70, -410, 130]].map(([cx, cy, rr], i) => (
        <path key={i} transform={`translate(${cx} ${cy})`} d={blob(r, rr, rr * 0.9)} fill={i % 2 ? c[1] : c[0]} {...ink(5)} />
      ))}
      <path transform="translate(-60 -640)" d={blob(r, 90, 60)} fill="#fff" opacity={0.12} />
    </g>
  );
};
const Lamp16: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><rect x={x - 9} y={y - 820} width={18} height={820} fill="#2f3b44" {...ink(3)} /><rect x={x - 22} y={y - 30} width={44} height={30} rx={6} fill="#2f3b44" {...ink(3)} />
    <path d={`M${x - 46},${y - 820} L${x + 46},${y - 820} L${x + 30},${y - 880} L${x - 30},${y - 880} Z`} fill="#2f3b44" {...ink(3)} /><rect x={x - 32} y={y - 822} width={64} height={18} fill="#fff6dd" opacity={0.7} /></g>
);
const Bench16: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    {[-150, 130].map((dx) => <rect key={dx} x={dx} y={-120} width={20} height={120} fill="#2f3b44" {...ink(3)} />)}
    <rect x={-180} y={-138} width={360} height={24} rx={6} fill="#a8794b" {...ink(3)} />
    {[0, 1].map((k) => <rect key={k} x={-180} y={-250 + k * 52} width={360} height={30} rx={6} fill="#b8895a" {...ink(3)} />)}
    {[-150, 130].map((dx) => <rect key={`b${dx}`} x={dx} y={-260} width={20} height={130} fill="#2f3b44" {...ink(3)} />)}
  </g>
);

/* ================= 1) PARK (side-on world) ================= */
export const G16 = 1500;                                   // the path surface (feet and wheels touch here)
export const PARK_X0 = -1500, PARK_X1 = 7500;
export const SetPark16: React.FC<P> = ({ f = 0, id = "pk16" }) => {
  const r = rng(161), X0 = -4000, X1 = 10000;
  const hill = (y: number, a: number, w: number, ph: number) => { let d = `M${X0},${y + 800}`; for (let x = X0; x <= X1; x += 200) d += ` L${x},${(y + Math.sin(x / w + ph) * a + Math.sin(x / (w * 0.37) + ph * 2) * a * 0.3).toFixed(1)}`; return d + ` L${X1},${y + 800} Z`; };
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#4f9fe0"], [0.5, "#8cc4ee"], [0.82, "#ffd9a0"], [1, "#ffc983"]]} /><Grad id={`${id}g`} stops={[[0, "#86bd5a"], [1, "#5f9a3f"]]} />
        <radialGradient id={`${id}sun`}><stop offset="0" stopColor="#fff8e6" /><stop offset="0.25" stopColor="#ffe9b8" stopOpacity={0.9} /><stop offset="1" stopColor="#ffd08a" stopOpacity={0} /></radialGradient></defs>
      <rect x={X0} y={-3000} width={X1 - X0} height={G16 + 3000} fill={`url(#${id}sk)`} />
      <circle cx={250} cy={1000} r={520} fill={`url(#${id}sun)`} /><circle cx={250} cy={1000} r={64} fill="#fffbef" />
      {/* soft clouds */}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} transform={`translate(${X0 + 600 + i * 1500 + r() * 400 + f * 0.15} ${200 + r() * 400})`} d={blob(r, 220 + r() * 120, 60 + r() * 30, 10, 0.2)} fill="#fff" opacity={0.7} />)}
      {/* far hills + a hazy town */}
      <path d={hill(1150, 40, 900, 0.3)} fill="#a9c9a2" />
      {Array.from({ length: 26 }).map((_, i) => { const x = X0 + 300 + i * 540 + r() * 200, h = 60 + r() * 120; return <rect key={i} x={x} y={1190 - h} width={50 + r() * 60} height={h} fill="#9fb8b8" opacity={0.6} />; })}
      <path d={hill(1250, 30, 600, 1.4)} fill="#8db97f" />
      {/* the tree line */}
      {Array.from({ length: 40 }).map((_, i) => <path key={i} transform={`translate(${X0 + i * 360 + r() * 120} ${1290})`} d={blob(r, 140 + r() * 60, 90 + r() * 40)} fill={i % 2 ? "#5d9a52" : "#6aa65b"} />)}
      <rect x={X0} y={1300} width={X1 - X0} height={G16 - 1300} fill="#94c766" />
      {/* big trees, lamps, benches behind the path */}
      {Array.from({ length: 12 }).map((_, i) => <Tree16 key={i} x={PARK_X0 + 200 + i * 780 + r() * 200} y={G16 - 70} k={0.75 + r() * 0.4} seed={170 + i} c={i % 3 ? ["#4f8f45", "#6fae55"] : ["#5a9a3e", "#8cbf4f"]} />)}
      {Array.from({ length: 7 }).map((_, i) => <Lamp16 key={i} x={PARK_X0 + 650 + i * 1400} y={G16 - 60} />)}
      {[600, 3300, 6100].map((x) => <Bench16 key={x} x={x} y={G16 - 62} />)}
      {/* the duck pond behind the path (reeds, lily pads, three ducks bobbing) */}
      <ellipse cx={4800} cy={1380} rx={620} ry={60} fill="#5fa6c8" {...ink(4)} /><ellipse cx={4700} cy={1372} rx={420} ry={26} fill="#8fc8e2" opacity={0.6} />
      {[[4300, 1385], [5250, 1390], [5000, 1360]].map(([x, y], i) => <ellipse key={`lp${i}`} cx={x} cy={y} rx={34} ry={9} fill="#6fae55" {...ink(2)} />)}
      {Array.from({ length: 14 }).map((_, i) => <path key={`rd${i}`} d={`M${4200 + (i % 7) * 18 + (i > 6 ? 1060 : 0)},1400 q${(i % 3) * 4 - 4},-60 ${(i % 3) * 8 - 6},-110`} stroke="#5f8f3a" strokeWidth={6} fill="none" />)}
      <Duck16 x={4600} y={1378} f={f} s={0.8} /><Duck16 x={4760} y={1386} f={f} s={0.7} ph={2} drake={false} /><Duck16 x={5060} y={1372} f={f} s={0.75} ph={4} flip />
      {/* the path: a warm gravel band, a lighter worn middle, a kerb of grass edges */}
      <rect x={X0} y={G16 - 70} width={X1 - X0} height={140} fill="#e3cc9a" />
      <rect x={X0} y={G16 - 20} width={X1 - X0} height={40} fill="#ecd9ae" />
      <rect x={X0} y={G16 - 72} width={X1 - X0} height={6} fill="#6f9a45" opacity={0.6} />
      {Array.from({ length: 160 }).map((_, i) => <circle key={i} cx={X0 + r() * (X1 - X0)} cy={G16 - 60 + r() * 120} r={2 + r() * 3} fill="#b99d6b" opacity={0.6} />)}
      {/* grass in front: tufts and small white/yellow flowers */}
      <rect x={X0} y={G16 + 70} width={X1 - X0} height={1500} fill={`url(#${id}g)`} />
      {Array.from({ length: 220 }).map((_, i) => { const x = X0 + r() * (X1 - X0), y = G16 + 90 + r() * 700; return <path key={i} d={`M${x},${y} l-8,-26 M${x},${y} l2,-32 M${x},${y} l10,-24`} stroke="#4f8a35" strokeWidth={4} strokeLinecap="round" />; })}
      {Array.from({ length: 70 }).map((_, i) => <circle key={`f${i}`} cx={X0 + r() * (X1 - X0)} cy={G16 + 110 + r() * 600} r={6} fill={i % 2 ? "#fff8e8" : "#f4d35e"} />)}
      {/* life: birds over the trees, butterflies at the flowers, pigeons on the path, the dog by the bench, a squirrel */}
      <Flock16 x={1200} y={500} f={f} n={5} v={2.4} span={5200} /><Flock16 x={4200} y={380} f={f + 600} n={4} v={1.8} span={5200} s={0.8} />
      {[[380, G16 + 4, 0, false], [470, G16 + 10, 1, true], [1500, G16 + 2, 2, false], [2550, G16 + 8, 3, true], [2620, G16 + 2, 4, false], [4950, G16 + 6, 5, true], [6300, G16 + 4, 6, false]].map(([x, y, ph, fl], i) =>
        <Pigeon16 key={`pg${i}`} x={x as number} y={y as number} f={f} ph={ph as number} flip={fl as boolean} s={0.9} />)}
      <Dog16 x={3420} y={G16 + 130} f={f} s={0.85} c="#d9a35e" /><Dog16 x={5600} y={G16 + 120} f={f + 40} s={0.7} c="#f1e6d2" flip />
      {[[1300, G16 + 230, "#f4d35e", 0], [1420, G16 + 300, "#b48ad8", 2], [4100, G16 + 260, "#7fb8e8", 4], [700, G16 + 330, "#fff8e8", 6]].map(([x, y, c, ph], i) =>
        <Butterfly16 key={`bf${i}`} x={x as number} y={y as number} f={f} c={c as string} ph={ph as number} s={0.9} />)}
      {[1700, 2900, 5200].map((x, i) => <Bin16 key={`bn${i}`} x={x} y={G16 - 62} id={`${id}bn${i}`} s={0.8} />)}
      {[[200, G16 + 260], [2200, G16 + 300], [4600, G16 + 260], [6800, G16 + 280]].map(([x, y], i) => <Planter16 key={`pl${i}`} x={x} y={y} w={300} id={`${id}pl${i}`} f={f} />)}
      <Tree16 x={2050} y={G16 - 70} k={1.05} seed={199} /><Squirrel16 x={2050} y={G16 - 260} f={f} s={0.9} />
      {/* leaves drifting across (autumn afternoon) */}
      {Array.from({ length: 34 }).map((_, i) => { const x0 = X0 + r() * (X1 - X0), y0 = 300 + r() * 1100, sp = 0.6 + r(); const x = x0 + ((f * 2.2 * sp) % 1400), y = y0 + ((f * 1.3 * sp) % 400) + Math.sin(f * 0.08 + i) * 20;
        return <ellipse key={`l${i}`} cx={x} cy={y} rx={11} ry={6} transform={`rotate(${(f * 4 * sp + i * 40) % 360} ${x} ${y})`} fill={LEAF[i % 4]} />; })}
    </g>
  );
};
/** the sun is low on the left: warm wash from the upper left, a cooler shade at the lower right */
export const ParkLight16: React.FC<{ f?: number }> = () => (
  <g><defs><linearGradient id="pk16lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={SUN16} stopOpacity={0.16} /><stop offset="0.55" stopColor={SUN16} stopOpacity={0.03} /><stop offset="1" stopColor="#3a4a7a" stopOpacity={0.12} /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#pk16lt)" style={{ mixBlendMode: "screen" }} /><Vignette id="pk16v" v={0.28} /></g>
);
export const PK16_WIDE = { s: 0.62, cx: 900, cy: 1180 }, PK16_MED = { s: 1.0, cx: 900, cy: 1250 }, PK16_CU = { s: 2.2, cx: 1250, cy: 1330 };

/* ================= 2) SCHOOL GATE (screen) ================= */
export const F_SC16 = 1560;
export const SetSchool16: React.FC<P> = ({ f = 0, id = "sc16" }) => {
  const r = rng(162);
  return (
    <g>
      <defs><Grad id={`${id}s`} stops={[[0, "#7dbbe8"], [1, "#d7ecf8"]]} /><Grad id={`${id}p`} stops={[[0, "#c9c2b4"], [1, "#a8a094"]]} /></defs>
      <rect width={W} height={F_SC16} fill={`url(#${id}s)`} />
      {/* the school: warm brick, white-framed windows, a clock, the doors at the end of the path */}
      <rect x={-20} y={420} width={1120} height={F_SC16 - 420 - 120} fill="#c9734f" {...ink(5)} />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={-20} y1={450 + i * 34} x2={1100} y2={450 + i * 34} stroke="#ad5f40" strokeWidth={2} opacity={0.5} />)}
      <path d="M-40,420 L540,250 L1120,420 Z" fill="#5b6f86" {...ink(5)} />
      <circle cx={540} cy={360} r={52} fill="#fff8ea" {...ink(4)} /><path d="M540,360 L540,326 M540,360 L564,372" stroke="#121416" strokeWidth={5} strokeLinecap="round" />
      {[[80, 520], [300, 520], [700, 520], [920, 520], [80, 840], [920, 840]].map(([x, y], i) => (
        <g key={i}><rect x={x} y={y} width={150} height={190} fill="#9fd0ef" stroke="#f5f1e6" strokeWidth={14} /><path d={`M${x + 75},${y} L${x + 75},${y + 190} M${x},${y + 95} L${x + 150},${y + 95}`} stroke="#f5f1e6" strokeWidth={7} />
          <path d={`M${x + 10},${y + 160} L${x + 60},${y + 20}`} stroke="#fff" strokeWidth={10} opacity={0.35} /></g>))}
      {/* paper cut-outs in two windows (kids' art: suns + stars, no red) */}
      {[[105, 545], [945, 865]].map(([x, y], i) => <g key={i}><circle cx={x + 30} cy={y + 30} r={18} fill="#f4d35e" /><path d={`M${x + 80},${y + 40} l8,18 l20,2 l-15,13 l5,20 l-18,-10 l-18,10 l5,-20 l-15,-13 l20,-2 Z`} fill="#7fc8a9" /></g>)}
      <rect x={400} y={780} width={280} height={F_SC16 - 120 - 780} fill="#3f6fa8" {...ink(5)} /><line x1={540} y1={780} x2={540} y2={F_SC16 - 120} stroke="#121416" strokeWidth={5} />
      <rect x={380} y={750} width={320} height={36} fill="#f5f1e6" {...ink(4)} />
      <text x={540} y={470} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={44} fill="#fff8ea" stroke="#5a2f1f" strokeWidth={6} paintOrder="stroke">MAPLE PRIMARY</text>
      {/* the yard + the path to the door */}
      <rect y={F_SC16 - 120} width={W} height={120} fill="#b9b1a2" />
      <path d={`M440,${F_SC16 - 120} L640,${F_SC16 - 120} L760,${F_SC16} L320,${F_SC16} Z`} fill="#d9cfbd" />
      {/* hopscotch on the yard (chalk) */}
      {[0, 1, 2].map((k) => <rect key={k} x={760 + k * 46} y={F_SC16 - 90} width={44} height={40} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />)}
      <Tree16 x={120} y={F_SC16 - 110} k={0.7} seed={163} />
      {/* pavement in front of the railings */}
      <rect y={F_SC16} width={W} height={H - F_SC16} fill={`url(#${id}p)`} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 140 - 40} y1={F_SC16} x2={i * 170 - 200} y2={H} stroke="#8d8578" strokeWidth={3} opacity={0.6} />)}
      <rect y={F_SC16} width={W} height={10} fill="#8d8578" />
      {/* green iron railings, the gate swung open in the middle */}
      {Array.from({ length: 26 }).map((_, i) => { const x = 10 + i * 42; return x > 330 && x < 750 ? null : <g key={i}><rect x={x} y={F_SC16 - 250} width={10} height={250} fill="#2f5a46" /><path d={`M${x - 6},${F_SC16 - 250} L${x + 5},${F_SC16 - 278} L${x + 16},${F_SC16 - 250} Z`} fill="#2f5a46" /></g>; })}
      <rect x={0} y={F_SC16 - 230} width={340} height={12} fill="#2f5a46" /><rect x={740} y={F_SC16 - 230} width={340} height={12} fill="#2f5a46" /><rect x={0} y={F_SC16 - 60} width={340} height={12} fill="#2f5a46" /><rect x={740} y={F_SC16 - 60} width={340} height={12} fill="#2f5a46" />
      {[330, 740].map((x) => <rect key={x} x={x - 10} y={F_SC16 - 300} width={30} height={300} fill="#24473a" {...ink(3)} />)}
      <g transform={`translate(745 ${F_SC16}) skewY(-14) scale(0.45 1)`}>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 50} y={-250} width={12} height={250} fill="#2f5a46" />)}<rect x={0} y={-230} width={400} height={12} fill="#2f5a46" /><rect x={0} y={-60} width={400} height={12} fill="#2f5a46" /></g>
      <Flock16 x={540} y={150} f={f} n={5} v={2} span={2400} s={0.8} />
      {[[140, 386, 0], [250, 354, 2], [820, 354, 1], [930, 386, 3]].map(([x, y, ph], i) => <PerchBird16 key={`rb${i}`} x={x} y={y} f={f} ph={ph} s={0.9} c={i % 2 ? "#8d96a3" : "#7d8794"} flip={i > 1} />)}
      {[[860, F_SC16 - 104, 0], [930, F_SC16 - 100, 3]].map(([x, y, ph], i) => <Pigeon16 key={`yp${i}`} x={x} y={y} f={f} ph={ph} s={0.55} flip={i === 1} />)}
      {/* bike rack with two kids' bikes in the yard (blue + green, never red) */}
      <rect x={150} y={F_SC16 - 190} width={200} height={10} fill="#8d959c" /><Bike16 x={200} y={F_SC16 - 110} s={0.42} c="#3f8fd6" /><Bike16 x={290} y={F_SC16 - 110} s={0.42} c="#5fae6a" flip />
      <Cat16 x={335} y={F_SC16 - 300} f={f} s={0.55} c="#3a3f45" />
      <Bin16 x={960} y={F_SC16 + 40} id={`${id}bn`} s={0.75} c="#3f6fa8" />
      <Planter16 x={160} y={F_SC16 + 60} w={260} id={`${id}pl`} f={f} />
      <Light id={`${id}sun`} x={860} y={300} rx={800} ry={700} c={MORN16} o={0.35} />
    </g>
  );
};
export const SchoolLight16: React.FC = () => (
  <g><MotivatedLight id="sc16m" x={980} y={120} color={MORN16} core={0.01} pool={900} intensity={0.45} /><Vignette id="sc16v" v={0.3} /></g>
);

/* ================= 3) CAR (screen): close on the windscreen of the family car driving towards us ================= */
// True scale (owner 2026-12-28: "make it realistic, both sitting on the car seats naturally"): people at CAR_S16 = 1.7, so the
// cabin (~1.4 m wide) fills the frame. Layers: SetCar16 (sky, roadside, rear window, back seat, front seats) -> CarCrew16
// (both seated FACING us, belts on, the driver's hands at ten-to-two) -> CarFront16 (the wheel + the driver's hands over it,
// dashboard, pillars, mirror, glass reflections, bonnet).
export const CAR_S16 = 1.7;
export const SEAT16 = { L: 330, R: 750, headY: 720 };            // seat centres (screen x) + where the heads sit
export const WHEEL16: Pt = [330, 1010]; const WR = { rx: 122, ry: 98 };   // the wheel, tilted towards the driver
const footY = SEAT16.headY + 440 * CAR_S16;                       // StickFront's origin for a seated person here
/** a point on the wheel rim at clock angle a (0 = 12 o'clock, 90 = 3 o'clock), in screen units */
export const rim16 = (a: number): Pt => [WHEEL16[0] + Math.sin((a * Math.PI) / 180) * WR.rx, WHEEL16[1] - Math.cos((a * Math.PI) / 180) * WR.ry];
const toBody = (sx: number, p: Pt): Pt => [(p[0] - sx) / CAR_S16, (p[1] - footY) / CAR_S16];
/** an arm (front view) from the shoulder to a screen point: the elbow bows outwards and down */
const armTo = (sx: number, side: -1 | 1, p: Pt): [Pt, Pt] => { const h = toBody(sx, p), sh: Pt = [40 * side, -368]; const m: Pt = [(sh[0] + h[0]) / 2 + 26 * side, (sh[1] + h[1]) / 2 + 16]; return [m, h]; };
const SEATED_LEGS: { legL: [Pt, Pt]; legR: [Pt, Pt] } = { legL: [[-30, -150], [-34, -60]], legR: [[30, -150], [34, -60]] };
export type CarHands16 = { teenL: Pt; teenR: Pt; dadL: Pt; dadR: Pt };
export const CAR_HANDS16: CarHands16 = { teenL: rim16(-62), teenR: rim16(62), dadL: [SEAT16.R - 60, 1100], dadR: [SEAT16.R + 64, 1104] };
/** the driving-lesson grip: Dad's near hand on the wheel at 3 o'clock (the shot lerps from this to CAR_HANDS16) */
export const CAR_HANDS_LESSON16: CarHands16 = { ...CAR_HANDS16, dadL: rim16(96) };
const Seat16: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <path d={`M${x - 150},1120 L${x - 140},${SEAT16.headY + 110} Q${x},${SEAT16.headY + 80} ${x + 140},${SEAT16.headY + 110} L${x + 150},1120 Z`} fill="#6f7a86" {...ink(5)} />
    <path d={`M${x - 150},1120 L${x - 140},${SEAT16.headY + 110} L${x - 104},${SEAT16.headY + 120} L${x - 112},1120 Z M${x + 150},1120 L${x + 140},${SEAT16.headY + 110} L${x + 104},${SEAT16.headY + 120} L${x + 112},1120 Z`} fill="#5d6772" />
    {[0, 1, 2].map((k) => <line key={k} x1={x - 96} y1={SEAT16.headY + 190 + k * 70} x2={x + 96} y2={SEAT16.headY + 190 + k * 70} stroke="#5d6772" strokeWidth={5} />)}
    <rect x={x - 26} y={SEAT16.headY + 20} width={12} height={70} fill="#4a525c" /><rect x={x + 14} y={SEAT16.headY + 20} width={12} height={70} fill="#4a525c" />
    <rect x={x - 100} y={SEAT16.headY - 110} width={200} height={140} rx={50} fill="#7b8692" {...ink(5)} /><rect x={x - 80} y={SEAT16.headY - 96} width={70} height={30} rx={14} fill="#fff" opacity={0.12} />
  </g>
);
export const SetCar16: React.FC<P> = ({ f = 0, id = "car16" }) => {
  const r = rng(164), roll = (f * 14) % 1200;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#5fa9e6"], [1, "#cfe8f8"]]} /><Grad id={`${id}hl`} stops={[[0, "#8a939c"], [1, "#6c757e"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* roadside above the roof: trees and lamps sliding outwards as we drive at the camera */}
      {Array.from({ length: 6 }).map((_, i) => { const u = ((i * 200 + roll) % 1200) / 1200, side = i % 2 ? 1 : -1, x = 540 + side * (260 + u * 700), k = 0.35 + u * 0.9;
        return i % 3 === 2 ? <StreetLamp16 key={i} x={x} y={520 + u * 160} h={520 * k} /> : <Tree16 key={i} x={x} y={560 + u * 140} k={k} seed={180 + i} />; })}
      <path d="M0,300 Q540,350 1080,300" stroke="#2a2f35" strokeWidth={3} fill="none" /><PerchBird16 x={180} y={316} f={f} s={0.9} ph={2} /><PerchBird16 x={900} y={318} f={f} s={0.85} flip ph={5} c="#8a96a3" />
      {/* inside: the headliner, the rear window (the road running away behind), the back seat, the two front seats */}
      <path d="M150,440 L930,440 L1110,1100 L-30,1100 Z" fill={`url(#${id}hl)`} />
      <path d="M300,560 L780,560 L820,740 L260,740 Z" fill="#a9d4ee" {...ink(4)} />
      <path d="M260,690 L820,690 L820,740 L260,740 Z" fill="#8fc46a" /><path d="M520,690 L560,690 L620,740 L460,740 Z" fill="#6f7780" />
      <rect x={240} y={740} width={600} height={260} rx={30} fill="#59636e" {...ink(4)} />
      <Seat16 x={SEAT16.L} /><Seat16 x={SEAT16.R} />
    </g>
  );
};
/** both of them seated, facing us, belts on. `hands` lets a shot move the hands (the driving lesson: Dad lets go). */
export const CarCrew16: React.FC<{ hands?: CarHands16; teen?: Look16; dad?: Look16; dadLook?: number }> = ({ hands = CAR_HANDS16, teen = SONTEEN16, dad = DAD16 }) => {
  const one = (sx: number, lk: Look16, L: Pt, R: Pt, belt: -1 | 1) => (
    <g>
      <StickFront x={sx} y={footY} s={CAR_S16} lk={lk} off={0} shL={[-40, -368]} shR={[40, -368]} armL={armTo(sx, -1, L)} armR={armTo(sx, 1, R)} {...SEATED_LEGS} look={0} squint={0} crossed={false} toeDown={0} brow={0.5} />
      {/* the seat belt: from the door-side shoulder across the chest to the inner hip */}
      <path d={`M${sx + belt * 46 * CAR_S16},${footY - 378 * CAR_S16} L${sx - belt * 30 * CAR_S16},${footY - 220 * CAR_S16}`} stroke="#121416" strokeWidth={30} strokeLinecap="round" />
      <path d={`M${sx + belt * 46 * CAR_S16},${footY - 378 * CAR_S16} L${sx - belt * 30 * CAR_S16},${footY - 220 * CAR_S16}`} stroke="#3a4048" strokeWidth={22} strokeLinecap="round" />
      <rect x={sx + belt * 50 * CAR_S16 - 12} y={footY - 392 * CAR_S16} width={24} height={28} rx={5} fill="#9aa3aa" {...ink(2)} />
    </g>
  );
  return <g>{one(SEAT16.L, teen, hands.teenL, hands.teenR, -1)}{one(SEAT16.R, dad, hands.dadL, hands.dadR, 1)}</g>;
};
export const CarFront16: React.FC<P & { hands?: CarHands16; teen?: Look16 }> = ({ id = "car16f", hands = CAR_HANDS16, teen = SONTEEN16 }) => (
  <g>
    <defs><Grad id={`${id}bd`} stops={[[0, "#4aa0c8"], [1, "#2a6f96"]]} /><Grad id={`${id}gl`} stops={[[0, "#fff", 0.22], [0.45, "#fff", 0.03], [1, "#fff", 0]]} x2={1} y2={1} /><Grad id={`${id}ds`} stops={[[0, "#3a4450"], [1, "#262d35"]]} /></defs>
    {/* the dashboard: a soft curved top, the instrument hood in front of the driver, the centre screen, vents */}
    <path d="M-40,1090 L-40,1060 Q540,990 1120,1060 L1120,1090 Z" fill={`url(#${id}ds)`} {...ink(5)} />
    <path d="M-40,1060 Q540,990 1120,1060" stroke="#4a5662" strokeWidth={8} fill="none" />
    <path d={`M${WHEEL16[0] - 120},1062 Q${WHEEL16[0]},1018 ${WHEEL16[0] + 120},1062 Z`} fill="#2a323b" {...ink(3)} />
    <rect x={470} y={1010} width={140} height={44} rx={8} fill="#1a2027" {...ink(3)} /><rect x={480} y={1016} width={120} height={32} rx={5} fill="#5fb8de" opacity={0.75} />
    {[680, 900].map((x) => <rect key={x} x={x} y={1048} width={60} height={18} rx={6} fill="#1f262e" />)}
    {/* the steering wheel (column + rim) with the driver's hands gripping it on top */}
    <rect x={WHEEL16[0] - 22} y={WHEEL16[1] + 20} width={44} height={110} fill="#20262d" />
    <ellipse cx={WHEEL16[0]} cy={WHEEL16[1]} rx={WR.rx} ry={WR.ry} fill="none" stroke="#14181d" strokeWidth={30} />
    <ellipse cx={WHEEL16[0]} cy={WHEEL16[1]} rx={WR.rx} ry={WR.ry} fill="none" stroke="#353f49" strokeWidth={19} />
    <path d={`M${WHEEL16[0] - WR.rx + 8},${WHEEL16[1] + 10} Q${WHEEL16[0]},${WHEEL16[1] + 34} ${WHEEL16[0] + WR.rx - 8},${WHEEL16[1] + 10} M${WHEEL16[0]},${WHEEL16[1] + 26} L${WHEEL16[0]},${WHEEL16[1] + WR.ry - 6}`} stroke="#353f49" strokeWidth={18} fill="none" strokeLinecap="round" />
    <ellipse cx={WHEEL16[0]} cy={WHEEL16[1] + 22} rx={40} ry={30} fill="#262e37" {...ink(3)} />
    <path d={`M${WHEEL16[0] - 150},1090 Q${WHEEL16[0]},1062 ${WHEEL16[0] + 150},1090 Z`} fill="#262d35" />
    {[hands.teenL, hands.teenR].map((h, i) => <g key={i}><circle cx={h[0]} cy={h[1]} r={12 * CAR_S16} fill="#ffffff" stroke="#121416" strokeWidth={5.4} /><path d={`M${h[0] - 10},${h[1] - 4} q10,6 20,0`} stroke="#c9ced4" strokeWidth={4} fill="none" /></g>)}
    {/* the rear-view mirror */}
    <rect x={536} y={440} width={8} height={40} fill="#20262d" /><rect x={450} y={476} width={180} height={56} rx={14} fill="#2a323b" {...ink(4)} /><rect x={462} y={486} width={156} height={36} rx={8} fill="#a9d4ee" opacity={0.8} />
    {/* the glass sheen over everyone inside, the windscreen frame + thick A-pillars, the roof edge */}
    <path d="M150,440 L930,440 L1110,1090 L-30,1090 Z" fill={`url(#${id}gl)`} />
    <path d="M200,450 L360,450 L150,1080 L30,1080 Z" fill="#fff" opacity={0.08} /><path d="M700,450 L760,450 L560,1080 L500,1080 Z" fill="#fff" opacity={0.06} />
    <path d="M90,420 L150,440 L-30,1090 L-200,1090 L-200,420 Z" fill={`url(#${id}bd)`} {...ink(6)} />
    <path d="M990,420 L930,440 L1110,1090 L1280,1090 L1280,420 Z" fill={`url(#${id}bd)`} {...ink(6)} />
    <path d="M60,360 Q540,320 1020,360 L990,440 Q540,410 90,440 Z" fill={`url(#${id}bd)`} {...ink(6)} />
    <path d="M150,440 L930,440 L1110,1090 L-30,1090 Z" fill="none" stroke="#121416" strokeWidth={8} strokeLinejoin="round" />
    <path d="M120,1078 L470,1050 M610,1050 L960,1078" stroke="#14181d" strokeWidth={10} strokeLinecap="round" />
    {/* the bonnet (short: we're close), headlights at the corners, the grille, bumper, plate, the road */}
    <path d="M-60,1090 Q540,1060 1140,1090 L1140,1560 L-60,1560 Z" fill={`url(#${id}bd)`} {...ink(6)} />
    <path d="M60,1110 Q540,1086 1020,1110 L1000,1220 Q540,1196 80,1220 Z" fill="#cfe8f8" opacity={0.25} /><path d="M220,1240 Q540,1220 860,1240 L920,1520 L160,1520 Z" fill="#fff" opacity={0.06} /><path d="M540,1080 L540,1550" stroke="#2a6f96" strokeWidth={6} />
    {[[90, 1600], [990, 1600]].map(([x, y]) => <g key={x}><path d={`M${x - 150},${y - 40} Q${x},${y - 80} ${x + 150},${y - 40} L${x + 130},${y + 30} Q${x},${y + 50} ${x - 130},${y + 30} Z`} fill="#f5f1e0" {...ink(4)} /><ellipse cx={x} cy={y - 14} rx={60} ry={20} fill="#fff" opacity={0.9} /></g>)}
    <path d="M-60,1560 L1140,1560 L1140,1700 L-60,1700 Z" fill="#2a6f96" {...ink(6)} />
    <rect x={330} y={1580} width={420} height={90} rx={18} fill="#1f262e" {...ink(4)} />{[0, 1, 2, 3, 4].map((k) => <line key={k} x1={360 + k * 90} y1={1590} x2={360 + k * 90} y2={1660} stroke="#3a4550" strokeWidth={7} />)}
    <rect x={-60} y={1700} width={1200} height={90} rx={24} fill="#3a4550" {...ink(5)} />
    <rect x={420} y={1712} width={240} height={60} rx={8} fill="#f5f1e6" {...ink(3)} /><text x={540} y={1754} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={34} fill="#1f262e">MLR 016</text>
    <rect y={1790} width={W} height={130} fill="#6f7780" /><rect y={1790} width={W} height={60} fill="#000" opacity={0.35} />
  </g>
);
/** the standard framing: a touch closer, so the windscreen + both of them fill the picture and the bonnet is a band */
export const CAR16_CAM = { s: 1.12, cx: 540, cy: 1000 };
export const CarLight16: React.FC = () => (<g><MotivatedLight id="car16m" x={700} y={200} color={MORN16} core={0.01} pool={900} intensity={0.3} /><Vignette id="car16v" v={0.3} /></g>);

/* ================= 4) GRADUATION LAWN (screen) ================= */
export const F_LW16 = 1460;
export const SetLawn16: React.FC<P> = ({ f = 0, id = "lw16" }) => {
  const r = rng(165);
  return (
    <g>
      <defs><Grad id={`${id}s`} stops={[[0, "#4fa3e6"], [1, "#bfe2f8"]]} /><Grad id={`${id}g`} stops={[[0, "#7fc15a"], [1, "#4f9a3c"]]} /></defs>
      <rect width={W} height={F_LW16} fill={`url(#${id}s)`} />
      {Array.from({ length: 4 }).map((_, i) => <path key={i} transform={`translate(${150 + i * 280 + f * 0.3} ${180 + r() * 200})`} d={blob(r, 140, 46, 10, 0.2)} fill="#fff" opacity={0.85} />)}
      {/* the hall: steps, six columns, a pediment */}
      <rect x={120} y={1060} width={840} height={240} fill="#efe6d2" {...ink(5)} />
      <path d="M90,700 L540,540 L990,700 Z" fill="#f5eedd" {...ink(5)} /><rect x={110} y={700} width={860} height={50} fill="#e6dcc4" {...ink(5)} />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={160 + i * 148} y={750} width={64} height={330} fill="#fbf6ea" {...ink(4)} />{[0, 1, 2].map((k) => <line key={k} x1={174 + i * 148 + k * 18} y1={760} x2={174 + i * 148 + k * 18} y2={1070} stroke="#d9cfb8" strokeWidth={4} />)}</g>)}
      <rect x={430} y={880} width={220} height={200} fill="#5a4630" {...ink(4)} />
      {[0, 1, 2].map((k) => <rect key={k} x={100 - k * 30} y={1300 + k * 40} width={880 + k * 60} height={40} fill="#e6dcc4" {...ink(3)} />)}
      {/* bunting between two poles, school blue + gold (no red) */}
      {[40, 1040].map((x) => <rect key={x} x={x - 8} y={560} width={16} height={F_LW16 - 560} fill="#6b5a44" {...ink(3)} />)}
      <path d="M40,600 Q540,760 1040,600" stroke="#5a5040" strokeWidth={4} fill="none" />
      {Array.from({ length: 18 }).map((_, i) => { const u = (i + 0.5) / 18, x = 40 + u * 1000, y = 600 + 160 * 4 * u * (1 - u) * 1.0; return <path key={i} d={`M${x - 22},${y} L${x + 22},${y} L${x},${y + 46} Z`} fill={i % 2 ? "#2f6fb8" : "#f2c230"} {...ink(2)} />; })}
      <rect x={250} y={600} width={580} height={70} rx={12} fill="#2f6fb8" {...ink(4)} />
      <text x={540} y={650} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={42} fill="#fff8ea">CLASS OF 2014</text>
      {/* the lawn + rows of empty white folding chairs (no people: just the two of them in the shot) */}
      <rect y={F_LW16} width={W} height={H - F_LW16} fill={`url(#${id}g)`} />
      {Array.from({ length: 3 }).map((_, row) => Array.from({ length: 9 }).map((_, i) => { const s = 0.5 + row * 0.18, x = 70 + i * 120 + row * 30, y = F_LW16 + 40 + row * 70;
        return <g key={`${row}${i}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-40} y={-140} width={80} height={14} fill="#fbf8f0" {...ink(3)} /><rect x={-40} y={-70} width={80} height={12} fill="#fbf8f0" {...ink(3)} /><path d="M-36,-140 L-36,0 M36,-140 L36,0 M-36,-60 L30,0 M36,-60 L-30,0" stroke="#e8e3d6" strokeWidth={6} /></g>; }))}
      {Array.from({ length: 160 }).map((_, i) => { const x = r() * W, y = F_LW16 + 300 + r() * 400; return <path key={`t${i}`} d={`M${x},${y} l-6,-20 M${x},${y} l2,-24 M${x},${y} l8,-18`} stroke="#3f8030" strokeWidth={3} strokeLinecap="round" />; })}
      {/* balloon bunches tied to both poles (blue, gold, white) */}
      {[40, 1040].map((px, j) => <g key={j}>{[[-50, -150, "#2f6fb8"], [10, -190, "#f2c230"], [60, -140, "#fbf8f0"], [-10, -110, "#7fb8e8"]].map(([dx, dy, c], i) => {
        const bx = px + (dx as number) * (j ? -1 : 1) + sn16(f * 0.04 + i) * 6, by = 560 + (dy as number) + sn16(f * 0.05 + i * 2) * 5;
        return <g key={i}><path d={`M${px},560 Q${(px + bx) / 2 + 10},${(560 + by) / 2} ${bx},${by + 50}`} stroke="#5a5040" strokeWidth={2} fill="none" /><ellipse cx={bx} cy={by} rx={44} ry={54} fill={c as string} {...ink(3)} /><ellipse cx={bx - 14} cy={by - 18} rx={10} ry={16} fill="#fff" opacity={0.5} /></g>; })}</g>)}
      <Flock16 x={540} y={320} f={f} n={4} v={1.6} span={2400} s={0.8} />
      {[[300, 1290, 0], [780, 1290, 2]].map(([x, y, ph], i) => <Planter16 key={`lp${i}`} x={x} y={y} w={180} id={`${id}lp${i}`} f={f + ph * 10} />)}
      {[[180, F_LW16 + 400, 0, false], [950, F_LW16 + 360, 2, true], [880, F_LW16 + 420, 4, false]].map(([x, y, ph, fl], i) => <Pigeon16 key={`lg${i}`} x={x as number} y={y as number} f={f} ph={ph as number} flip={fl as boolean} s={0.9} />)}
      <Butterfly16 x={200} y={F_LW16 + 200} f={f} c="#f4d35e" /><Butterfly16 x={860} y={F_LW16 + 160} f={f} c="#b48ad8" ph={3} />
      <Light id={`${id}sun`} x={900} y={200} rx={900} ry={800} c={MORN16} o={0.3} />
    </g>
  );
};
export const LawnLight16: React.FC = () => (<g><MotivatedLight id="lw16m" x={950} y={100} color={MORN16} core={0.01} pool={900} intensity={0.4} /><Vignette id="lw16v" v={0.25} /></g>);

/* ================= 5) BUS STOP (screen, side-on, grey morning) ================= */
export const F_BS16 = 1600;
export const SetBusStop16: React.FC<P & { bus?: number }> = ({ f = 0, id = "bs16", bus = 1 }) => {
  const r = rng(166), bx = 480 + (1 - bus) * 1400;   // the bus pulls in from the right
  return (
    <g>
      <defs><Grad id={`${id}s`} stops={[[0, "#aab8c6"], [1, "#d9dfe4"]]} /></defs>
      <rect width={W} height={F_BS16} fill={`url(#${id}s)`} />
      {/* buildings across the road */}
      {[[0, 520, 300, "#b9a48f"], [280, 380, 260, "#8fa3b3"], [520, 600, 280, "#c7b9a0"], [780, 450, 320, "#9aa7a0"]].map(([x, y, w, c], i) => (
        <g key={i}><rect x={x as number} y={y as number} width={w as number} height={F_BS16 - 300 - (y as number)} fill={c as string} {...ink(4)} />
          {Array.from({ length: 12 }).map((_, k) => <rect key={k} x={(x as number) + 30 + (k % 3) * ((w as number) / 3.2)} y={(y as number) + 40 + Math.floor(k / 3) * 120} width={50} height={70} fill="#e8eef2" opacity={0.75} {...ink(2)} />)}</g>))}
      <rect y={F_BS16 - 300} width={W} height={300} fill="#8c949b" />
      <rect y={F_BS16 - 300} width={W} height={16} fill="#6f777e" />
      {/* the far kerb line + lane marks */}
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 220 + 40} y={F_BS16 - 150} width={120} height={12} fill="#f1efe6" />)}
      {/* the bus (side), door open near the shelter */}
      <g transform={`translate(${bx} ${F_BS16 - 40})`}>
        <rect x={0} y={-680} width={1500} height={600} rx={50} fill="#2f8f8a" {...ink(6)} />
        <rect x={0} y={-200} width={1500} height={40} fill="#226d69" />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={260 + i * 200} y={-620} width={170} height={220} rx={16} fill="#cfe6ee" {...ink(4)} />)}
        <path d="M30,-620 L200,-620 L200,-90 L30,-90 Z" fill="#1d2a30" {...ink(4)} />
        <path d="M30,-620 L70,-620 L70,-90 L30,-90 Z" fill="#cfe6ee" opacity={0.5} />
        <rect x={1050} y={-760} width={300} height={80} rx={12} fill="#1d2a30" {...ink(4)} /><text x={1200} y={-706} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={40} fill="#f4d35e">CITY 42</text>
        {[350, 1200].map((x) => <g key={x}><circle cx={x} cy={-80} r={92} fill="#1d2226" {...ink(4)} /><circle cx={x} cy={-80} r={40} fill="#8a9298" /></g>)}
      </g>
      {/* the pavement + kerb */}
      <rect y={F_BS16 - 40} width={W} height={40} fill="#a7a59c" />
      <rect y={F_BS16} width={W} height={H - F_BS16} fill="#c4c0b4" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 150} y1={F_BS16} x2={i * 180 - 120} y2={H} stroke="#a7a398" strokeWidth={3} />)}
      {/* the shelter (left): a roof, glass panels, a bench, a timetable */}
      <rect x={20} y={F_BS16 - 640} width={20} height={640} fill="#3c464e" /><rect x={420} y={F_BS16 - 640} width={20} height={640} fill="#3c464e" />
      <rect x={0} y={F_BS16 - 680} width={470} height={50} rx={8} fill="#3c464e" {...ink(4)} />
      <rect x={40} y={F_BS16 - 620} width={380} height={420} fill="#d9eef5" opacity={0.35} stroke="#3c464e" strokeWidth={6} />
      <rect x={80} y={F_BS16 - 600} width={110} height={150} fill="#f5f1e6" {...ink(3)} />{[0, 1, 2, 3].map((k) => <rect key={k} x={92} y={F_BS16 - 585 + k * 32} width={86} height={10} fill="#9aa3aa" />)}
      <rect x={60} y={F_BS16 - 200} width={340} height={22} rx={6} fill="#7a8a96" {...ink(3)} /><rect x={90} y={F_BS16 - 180} width={14} height={180} fill="#3c464e" /><rect x={360} y={F_BS16 - 180} width={14} height={180} fill="#3c464e" />
      <StreetLamp16 x={1000} y={F_BS16} h={1100} />
      <g><rect x={860} y={F_BS16 - 40} width={110} height={14} fill="#6f6a60" /><Tree16 x={915} y={F_BS16 - 30} k={0.55} seed={177} /></g>
      <Bin16 x={470} y={F_BS16 + 30} id={`${id}bn`} s={0.7} c="#5a646e" />
      <g transform={`translate(640 ${F_BS16 + 20})`}><Contact x={0} y={0} w={120} o={0.4} /><rect x={-50} y={-150} width={100} height={150} rx={8} fill="#3f8f5a" {...ink(4)} /><ShadeBox x={-50} y={-150} w={100} h={150} id={`${id}nb`} /><rect x={-38} y={-130} width={76} height={50} fill="#e8eef2" {...ink(2)} /></g>
      {[[720, F_BS16 + 120, 0, false], [790, F_BS16 + 140, 2, true], [880, F_BS16 + 110, 4, false], [180, F_BS16 + 200, 1, true]].map(([x, y, ph, fl], i) => <Pigeon16 key={`bp${i}`} x={x as number} y={y as number} f={f} ph={ph as number} flip={fl as boolean} s={1} />)}
      <Cat16 x={330} y={510} f={f} s={0.5} c="#f1e6d2" />
      <rect x={500} y={F_BS16 - 560} width={12} height={560} fill="#3c464e" /><circle cx={506} cy={F_BS16 - 580} r={36} fill="#f4d35e" {...ink(3)} /><text x={506} y={F_BS16 - 568} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={34} fill="#1d2a30">B</text>
    </g>
  );
};
export const BusLight16: React.FC = () => (<g><rect width={W} height={H} fill="#5d6f86" opacity={0.08} style={{ mixBlendMode: "multiply" }} /><MotivatedLight id="bs16m" x={540} y={-100} color="#e9eef4" core={0.01} pool={1100} intensity={0.3} /><Vignette id="bs16v" v={0.35} /></g>);

/* ================= 6) GARAGE (screen) ================= */
export const F_GA16 = 1560;
export const HOOK16: Pt = [640, 900];       // the empty wall hook the little bike will hang from
export const BULB_GA16: Pt = [380, 300];
export const SetGarage16: React.FC<P & { can?: boolean }> = ({ f = 0, id = "ga16", can = true }) => {
  const r = rng(167);
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#5f6a78"], [1, "#7d8796"]]} /><Grad id={`${id}win`} stops={[[0, "#f6a65e"], [0.6, "#ffd28c"], [1, "#ffe7b8"]]} /></defs>
      <rect width={W} height={F_GA16} fill={`url(#${id}w)`} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 130} y1={0} x2={i * 130} y2={F_GA16} stroke="#55606d" strokeWidth={3} opacity={0.5} />)}
      {/* the dusk window (right): low orange sun outside, a fence, a tree */}
      <rect x={760} y={360} width={260} height={300} fill={`url(#${id}win)`} />
      <path d="M760,600 L1020,600 L1020,660 L760,660 Z" fill="#9a6a4a" opacity={0.7} />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={770 + i * 44} y={570} width={24} height={90} fill="#8a5c3e" opacity={0.7} />)}
      <rect x={760} y={360} width={260} height={300} fill="none" stroke="#d8d2c4" strokeWidth={16} /><path d="M890,360 L890,660 M760,510 L1020,510" stroke="#d8d2c4" strokeWidth={9} />
      {/* pegboard with tool silhouettes */}
      <rect x={60} y={480} width={480} height={420} fill="#c7a77a" {...ink(4)} />
      {Array.from({ length: 12 }).map((_, i) => Array.from({ length: 10 }).map((_, k) => <circle key={`${i}${k}`} cx={84 + i * 38} cy={500 + k * 40} r={4} fill="#8f7550" />))}
      <path d="M110,540 L110,700 M90,540 L130,540" stroke="#3b434c" strokeWidth={14} strokeLinecap="round" />
      <path d="M200,540 L200,720 M180,520 Q200,500 220,520 L220,560 L180,560 Z" stroke="#3b434c" strokeWidth={10} fill="#3b434c" strokeLinecap="round" />
      <circle cx={320} cy={600} r={60} fill="none" stroke="#5a7d6a" strokeWidth={16} />
      <path d="M420,530 L470,700 M470,530 L420,700" stroke="#3b434c" strokeWidth={10} strokeLinecap="round" />
      <rect x={110} y={770} width={380} height={30} rx={6} fill="#3b434c" />{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={124 + k * 60} y={800} width={18} height={60} fill="#5a646e" />)}
      {/* the wall hook (empty), a pale patch where something hung for years */}
      <rect x={HOOK16[0] - 90} y={HOOK16[1] - 20} width={180} height={300} rx={20} fill="#8a94a2" opacity={0.35} />
      <rect x={HOOK16[0] - 18} y={HOOK16[1] - 26} width={36} height={22} rx={4} fill="#3b434c" {...ink(2)} /><path d={`M${HOOK16[0]},${HOOK16[1] - 6} L${HOOK16[0]},${HOOK16[1] + 30} Q${HOOK16[0]},${HOOK16[1] + 56} ${HOOK16[0] + 24},${HOOK16[1] + 44}`} stroke="#3b434c" strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* shelves with boxes + paint cans (left wall top), the workbench (bottom) */}
      <rect x={40} y={250} width={520} height={18} fill="#8a6a46" {...ink(3)} /><rect x={40} y={380} width={520} height={18} fill="#8a6a46" {...ink(3)} />
      {[[60, 150, 130, 100, "#d6b98a"], [210, 170, 110, 80, "#c9a97a"], [340, 140, 160, 110, "#e0c59a"], [70, 300, 60, 80, "#6b9bc2"], [150, 310, 60, 70, "#7fbf8f"], [240, 290, 140, 90, "#d6b98a"], [420, 300, 70, 80, "#e8c35a"]].map(([x, y, w, h, c], i) => <rect key={i} x={x as number} y={y as number} width={w as number} height={h as number} fill={c as string} {...ink(3)} />)}
      <rect x={20} y={1180} width={620} height={40} fill="#8a6a46" {...ink(4)} /><rect x={40} y={1220} width={24} height={F_GA16 - 1220} fill="#6b5236" /><rect x={596} y={1220} width={24} height={F_GA16 - 1220} fill="#6b5236" />
      <rect x={70} y={1110} width={120} height={70} fill="#5a7d6a" {...ink(3)} /><rect x={420} y={1130} width={60} height={50} rx={8} fill="#c9a97a" {...ink(3)} />
      <rect x={60} y={1380} width={560} height={16} fill="#6b5236" />
      <Cat16 x={260} y={1180} f={f} s={0.75} c="#9aa3aa" sleep />
      <g>{[0, 1].map((k) => <path key={k} d={`M${880 + k * 90},${F_GA16} L${940 + k * 90},${760}`} stroke="#c9a06a" strokeWidth={16} strokeLinecap="round" />)}{Array.from({ length: 8 }).map((_, i) => <path key={`r${i}`} d={`M${886 + i * 7.5},${F_GA16 - 40 - i * 100} L${976 + i * 7.5},${F_GA16 - 40 - i * 100}`} stroke="#b08a5a" strokeWidth={10} />)}</g>
      <path d="M1080,0 L960,0 Q1040,40 1080,120 M1080,40 Q1030,30 1000,0 M1080,80 Q1020,50 980,0" stroke="#e8eef2" strokeWidth={2} fill="none" opacity={0.6} />
      <g><circle cx={720} cy={900} r={70} fill="none" stroke="#5fae6a" strokeWidth={18} /><circle cx={720} cy={900} r={46} fill="none" stroke="#4f9a5a" strokeWidth={16} /><rect x={710} y={820} width={20} height={20} fill="#3b434c" /></g>
      {/* (the floor objects are drawn after the floor below) */}
      {/* concrete floor */}
      <rect y={F_GA16} width={W} height={H - F_GA16} fill="#8f949a" />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={F_GA16 + 60 + i * 80} x2={W} y2={F_GA16 + 60 + i * 80} stroke="#7d8288" strokeWidth={3} opacity={0.5} />)}
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={r() * W} cy={F_GA16 + 50 + r() * 300} rx={40 + r() * 60} ry={8 + r() * 10} fill="#6f747a" opacity={0.25} />)}
      <rect y={F_GA16} width={W} height={30} fill="#000" opacity={0.2} />
      <g transform={`translate(160 ${F_GA16 + 120})`}><Contact x={0} y={0} w={220} o={0.45} /><rect x={-100} y={-110} width={200} height={110} rx={10} fill="#3f6fa8" {...ink(4)} /><ShadeBox x={-100} y={-110} w={200} h={110} rx={10} id={`${id}tb`} /><path d="M-50,-110 Q0,-160 50,-110" stroke="#2a3440" strokeWidth={12} fill="none" /><rect x={-100} y={-70} width={200} height={10} fill="#2f5a8a" /></g>
      {can && <g transform={`translate(520 ${F_GA16 + 140})`}><Contact x={0} y={0} w={180} o={0.45} /><path d="M-60,0 L-50,-120 L50,-120 L60,0 Z" fill="#5fae6a" {...ink(4)} /><ShadeBox x={-60} y={-120} w={120} h={120} id={`${id}wc`} /><path d="M50,-100 L130,-170 L140,-160" stroke="#121416" strokeWidth={18} strokeLinecap="round" fill="none" /><path d="M50,-100 L130,-170" stroke="#5fae6a" strokeWidth={10} strokeLinecap="round" /><path d="M-40,-120 Q0,-190 40,-120" stroke="#3f8a4a" strokeWidth={10} fill="none" /></g>}
      {/* the bulb on its cord */}
      <line x1={BULB_GA16[0]} y1={-10} x2={BULB_GA16[0]} y2={BULB_GA16[1] - 20} stroke="#0c0d0f" strokeWidth={5} />
      <circle cx={BULB_GA16[0]} cy={BULB_GA16[1]} r={24} fill="#fff4dc" /><rect x={BULB_GA16[0] - 12} y={BULB_GA16[1] - 36} width={24} height={16} fill="#3b434c" />
      {/* dust motes in the window light */}
      {Array.from({ length: 30 }).map((_, i) => <circle key={`d${i}`} cx={700 + r() * 300 + Math.sin(f * 0.03 + i) * 14} cy={400 + r() * 900 + Math.cos(f * 0.025 + i) * 12} r={2 + r() * 2} fill="#ffe7b8" opacity={0.5} />)}
    </g>
  );
};
export const GarageLight16: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g><MotivatedLight id="ga16b" x={BULB_GA16[0]} y={BULB_GA16[1]} color="#ffd9a0" core={22} pool={700} intensity={0.6 * (1 - 0.01 * Math.sin(f * 0.2))} />
    <MotivatedLight id="ga16w" x={890} y={510} color="#ffb870" core={0.01} pool={600} intensity={0.45} /><Vignette id="ga16v" v={0.45} /></g>
);

/* ================= 7) KITCHEN, old Dad's (screen) ================= */
export const F_KI16 = 1560;
export const COUNTER16 = 1230;              // counter top height (screen y)
export const TABLE16: Pt = [800, 1700];     // the small table by the window (front legs on the floor), top at y - 210
/** the kitchen door frame on the left with the son's pencil height marks (age 3 ... 18): `marks` = how many are drawn so far */
export const MARKS16 = [[3, 1560 - 260], [5, 1560 - 330], [7, 1560 - 380], [10, 1560 - 430], [13, 1560 - 470], [15, 1560 - 500], [18, 1560 - 512]] as const;
export const SetKitchen16: React.FC<P & { marks?: number; cat?: boolean }> = ({ f = 0, id = "ki16", marks = 7, cat = true }) => {
  const r = rng(168), sec = (f / 30) % 60;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#f3e3b8"], [1, "#ecd49c"]]} /><Grad id={`${id}win`} stops={[[0, "#9fd3f2"], [1, "#e6f4fb"]]} /></defs>
      <rect width={W} height={F_KI16} fill={`url(#${id}w)`} />
      {/* upper cabinets (sage green), the window over the sink */}
      {[[150, 130], [700, 340]].map(([x, w], i) => <g key={i}><rect x={x} y={300} width={w} height={360} fill="#8fb29a" {...ink(5)} />{Array.from({ length: Math.round(w / 170) }).map((_, k) => <g key={k}><rect x={x + 16 + k * 170} y={320} width={140} height={320} rx={6} fill="#9fc0a9" {...ink(3)} /><circle cx={x + 136 + k * 170} cy={600} r={8} fill="#d9c27a" /></g>)}</g>)}
      <rect x={300} y={360} width={360} height={440} fill={`url(#${id}win)`} />
      <path d="M300,700 Q400,640 480,670 Q560,700 660,660 L660,800 L300,800 Z" fill="#a9d68a" />
      <Tree16 x={590} y={780} k={0.42} seed={169} />
      <rect x={300} y={360} width={360} height={440} fill="none" stroke="#fbf8f0" strokeWidth={18} /><path d="M480,360 L480,800 M300,580 L660,580" stroke="#fbf8f0" strokeWidth={10} />
      <rect x={280} y={800} width={400} height={26} fill="#fbf8f0" {...ink(4)} />
      {/* a plant + a little radio on the sill */}
      <path d="M340,800 L350,750 L400,750 L410,800 Z" fill="#c98a5a" {...ink(3)} />{[-30, -10, 12, 30].map((a, i) => <path key={i} d={`M375,750 Q${375 + a},${690 - i * 6} ${375 + a * 1.6},${670 - i * 10}`} stroke="#4f8f45" strokeWidth={10} fill="none" strokeLinecap="round" />)}
      <rect x={560} y={740} width={90} height={60} rx={10} fill="#6b9bc2" {...ink(3)} /><circle cx={590} cy={770} r={14} fill="#3b4a58" /><line x1={630} y1={740} x2={650} y2={700} stroke="#3b4a58" strokeWidth={4} />
      {/* tiled backsplash, the counter, cupboards, the sink */}
      <rect x={0} y={830} width={W} height={COUNTER16 - 830} fill="#f7f4ec" />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={i * 90} y1={830} x2={i * 90} y2={COUNTER16} stroke="#d9d4c6" strokeWidth={3} />)}
      {Array.from({ length: 5 }).map((_, i) => <line key={`h${i}`} x1={0} y1={830 + i * 90} x2={W} y2={830 + i * 90} stroke="#d9d4c6" strokeWidth={3} />)}
      <rect x={0} y={COUNTER16} width={W} height={34} fill="#c9a77a" {...ink(4)} />
      <rect x={0} y={COUNTER16 + 34} width={W} height={F_KI16 - COUNTER16 - 34} fill="#8fb29a" {...ink(4)} />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={20 + i * 178} y={COUNTER16 + 54} width={160} height={F_KI16 - COUNTER16 - 90} rx={6} fill="#9fc0a9" {...ink(3)} /><rect x={80 + i * 178} y={COUNTER16 + 76} width={40} height={10} rx={4} fill="#d9c27a" /></g>)}
      <rect x={360} y={COUNTER16 - 8} width={240} height={14} rx={6} fill="#b9c1c8" {...ink(3)} /><path d={`M480,${COUNTER16 - 8} L480,1120 Q480,1090 520,1090 L540,1090`} stroke="#9aa3aa" strokeWidth={14} fill="none" strokeLinecap="round" />
      {/* the kettle + a bread bin on the counter */}
      <path d={`M140,${COUNTER16} Q130,${COUNTER16 - 120} 200,${COUNTER16 - 130} Q270,${COUNTER16 - 120} 260,${COUNTER16} Z`} fill="#e8eef2" {...ink(4)} /><path d={`M150,${COUNTER16 - 90} Q120,${COUNTER16 - 120} 160,${COUNTER16 - 150}`} stroke="#121416" strokeWidth={6} fill="none" />
      <rect x={780} y={COUNTER16 - 110} width={180} height={110} rx={20} fill="#e0b25a" {...ink(4)} />
      {/* the wall clock (it ticks: the second hand moves) */}
      <circle cx={880} cy={160} r={80} fill="#fbf8f0" {...ink(5)} />{Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={880 + Math.sin(a) * 64} y1={160 - Math.cos(a) * 64} x2={880 + Math.sin(a) * 72} y2={160 - Math.cos(a) * 72} stroke="#121416" strokeWidth={4} />; })}
      <path d="M880,160 L880,112 M880,160 L912,176" stroke="#121416" strokeWidth={7} strokeLinecap="round" /><line x1={880} y1={160} x2={880 + Math.sin(Math.floor(sec) / 60 * Math.PI * 2) * 66} y2={160 - Math.cos(Math.floor(sec) / 60 * Math.PI * 2) * 66} stroke="#5a7d6a" strokeWidth={3} />
      {/* the door frame (left) with the pencil height marks */}
      <rect x={0} y={260} width={110} height={F_KI16 - 260} fill="#fbf8f0" {...ink(4)} /><rect x={0} y={280} width={84} height={F_KI16 - 280} fill="#d9c9a3" /><ShadeBox x={0} y={260} w={110} h={F_KI16 - 260} id={`${id}df`} k={0.7} />
      {MARKS16.slice(0, marks).map(([age, y], i) => <g key={i}><line x1={80} y1={y} x2={110} y2={y} stroke="#3a3f45" strokeWidth={4} /><text x={74} y={y + 8} textAnchor="end" fontFamily="Patrick Hand, Comic Sans MS, cursive" fontSize={26} fill="#3a3f45">{age}</text></g>)}
      {/* toaster, dish rack with plates, a fruit bowl (green apples, bananas, oranges), a fishbowl, a bird at the feeder */}
      <g transform={`translate(670 ${COUNTER16})`}><rect x={-60} y={-80} width={120} height={80} rx={22} fill="#c9d1d8" {...ink(4)} /><ShadeBox x={-60} y={-80} w={120} h={80} rx={22} id={`${id}ts`} /><rect x={-34} y={-90} width={24} height={14} rx={4} fill="#3a3f45" /><rect x={10} y={-90} width={24} height={14} rx={4} fill="#3a3f45" /></g>
      <g transform={`translate(1000 ${COUNTER16})`}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={-40 + k * 18} cy={-60} rx={8} ry={52} fill="#fbf8f0" {...ink(2)} />)}<rect x={-80} y={-20} width={120} height={20} rx={4} fill="#9aa3aa" {...ink(2)} /></g>
      <g transform={`translate(${TABLE16[0] - 80} ${TABLE16[1] - 230})`}><path d="M-80,0 Q0,40 80,0 Z" fill="#e8eef2" {...ink(3)} />{[[-40, -14, "#9fd06a"], [-6, -22, "#f2a23a"], [30, -14, "#9fd06a"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={22} fill={c as string} {...ink(2)} />)}<path d="M-30,-30 Q10,-70 50,-34" stroke="#f4d35e" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(${TABLE16[0] + 110} ${TABLE16[1] - 230})`}><ellipse cx={0} cy={-56} rx={56} ry={58} fill="#cfe9f5" opacity={0.8} {...ink(3)} /><ellipse cx={0} cy={-40} rx={50} ry={34} fill="#8fc8e2" opacity={0.7} /><Fish16 x0={-24} x1={24} y={-44} f={f} s={0.6} /><ellipse cx={0} cy={-110} rx={36} ry={8} fill="none" stroke="#121416" strokeWidth={3} /></g>
      <line x1={620} y1={360} x2={620} y2={470} stroke="#6b4a30" strokeWidth={3} /><path d="M596,470 L644,470 L636,500 L604,500 Z" fill="#c98a5a" {...ink(2)} /><PerchBird16 x={624} y={470} f={f} s={0.8} c="#6b8fb8" />
      {/* checker floor */}
      <Floor id={id} F={F_KI16} vp={[540, 1000]} c1="#e8e2d2" c2="#d6ceb9" seam="#b9b09a" n={12} />
      <Baseboard F={F_KI16} c="#7f9f8a" />
      {cat && <Cat16 x={TABLE16[0] - 260} y={F_KI16 + 170} f={f} s={0.8} c="#e0a35a" />}

      {/* the small table by the window (two chairs would come with the cast) */}
      <rect x={TABLE16[0] - 220} y={TABLE16[1] - 230} width={440} height={30} rx={6} fill="#b8895a" {...ink(4)} />
      {[-200, 180].map((dx) => <rect key={dx} x={TABLE16[0] + dx} y={TABLE16[1] - 200} width={20} height={200} fill="#8a6440" {...ink(3)} />)}
      <Contact x={TABLE16[0]} y={TABLE16[1]} w={460} o={0.35} />
      <Light id={`${id}l`} x={480} y={600} rx={700} ry={900} c={MORN16} o={0.35} />
    </g>
  );
};
export const KitchenLight16: React.FC = () => (<g><MotivatedLight id="ki16m" x={480} y={580} color={MORN16} core={0.01} pool={900} intensity={0.45} /><Vignette id="ki16v" v={0.3} /></g>);

/* ================= 8) HOSPITAL CORRIDOR (side-on world) ================= */
export const G16C = 1500;
export const SetCorridor16: React.FC<P> = ({ f = 0, id = "co16" }) => {
  const r = rng(170), X0 = -3000, X1 = 9000;
  return (
    <g>
      <defs><Grad id={`${id}fl`} stops={[[0, "#a9bcb9"], [1, "#7f9693"]]} /></defs>
      {/* ceiling, upper wall (white), lower wall (mint), the handrail */}
      <rect x={X0} y={-2000} width={X1 - X0} height={2400} fill="#eef3f2" />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={X0 + i * 420} y={330} width={260} height={30} rx={6} fill="#fffdf2" opacity={0.95} />)}
      <rect x={X0} y={360} width={X1 - X0} height={20} fill="#d5dedc" />
      <rect x={X0} y={380} width={X1 - X0} height={G16C - 380} fill="#e4ebe6" />
      <rect x={X0} y={1100} width={X1 - X0} height={G16C - 1100} fill="#6fb3a2" />
      <rect x={X0} y={1090} width={X1 - X0} height={20} fill="#7fb8a8" />
      <rect x={X0} y={1040} width={X1 - X0} height={18} rx={9} fill="#dfe6e8" {...ink(3)} />
      {Array.from({ length: 40 }).map((_, i) => <rect key={`b${i}`} x={X0 + i * 300} y={1058} width={10} height={36} fill="#b9c4c8" />)}
      {/* doors every 900 with a small window + a number, a sign, a chair by one door */}
      {Array.from({ length: 13 }).map((_, i) => { const x = X0 + 400 + i * 900;
        return <g key={i}><rect x={x} y={640} width={250} height={G16C - 640} fill="#8fb4d4" {...ink(5)} /><rect x={x + 60} y={720} width={130} height={170} fill="#e8f3fa" {...ink(3)} /><rect x={x + 200} y={1080} width={30} height={14} rx={4} fill="#7a8a96" />
          <rect x={x + 70} y={580} width={110} height={44} rx={6} fill="#3f6fa8" /><text x={x + 125} y={614} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={30} fill="#fff">{200 + i * 2}</text></g>; })}
      {Array.from({ length: 6 }).map((_, i) => <g key={`s${i}`}><rect x={X0 + 900 + i * 1800} y={470} width={260} height={60} rx={8} fill="#2f8f8a" /><text x={X0 + 1030 + i * 1800} y={512} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={30} fill="#fff">{["WARD B", "X-RAY", "WARD C", "REHAB", "WARD D", "EXIT"][i]}</text></g>)}
      {/* life: an aquarium on a cabinet, plants, a row of chairs, a water cooler, a wheelchair, a notice board */}
      <g transform="translate(2650 1500)"><Contact x={0} y={0} w={420} o={0.4} /><rect x={-200} y={-300} width={400} height={300} fill="#8a6a46" {...ink(4)} /><ShadeBox x={-200} y={-300} w={400} h={300} id={`${id}ac`} />
        <rect x={-190} y={-560} width={380} height={260} fill="#7fc4e2" opacity={0.85} {...ink(4)} /><rect x={-190} y={-340} width={380} height={40} fill="#e3cc9a" />
        {[-120, -40, 60, 140].map((x, i) => <path key={i} d={`M${x},-340 Q${x + sn16(f * 0.06 + i) * 12},-400 ${x - 6},-460`} stroke="#4f8f45" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        <Fish16 x0={-150} x1={150} y={-460} f={f} s={1} /><Fish16 x0={-150} x1={150} y={-400} f={f} s={0.8} ph={2} c="#f4d35e" /><Fish16 x0={-150} x1={150} y={-500} f={f} s={0.7} ph={5} c="#7fb8e8" />
        {Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={-160 + i * 6} cy={-360 - ((f * 2 + i * 40) % 200)} r={5} fill="none" stroke="#fff" strokeWidth={2} />)}</g>
      {[300, 2000, 4100, 5900].map((x, i) => <PottedPlant16 key={i} x={x} y={1500} id={`${id}pp${i}`} f={f} s={1.1} />)}
      {Array.from({ length: 3 }).map((_, i) => <g key={`ch${i}`} transform={`translate(${3300 + i * 130} 1500)`}><Contact x={0} y={0} w={110} o={0.35} /><rect x={-50} y={-130} width={100} height={20} rx={6} fill="#3f8f8a" {...ink(3)} /><rect x={-46} y={-250} width={20} height={130} rx={6} fill="#3f8f8a" {...ink(3)} /><path d="M-40,-110 L-40,0 M40,-110 L40,0" stroke="#7a8a96" strokeWidth={8} /></g>)}
      <g transform="translate(4600 1500)"><Contact x={0} y={0} w={120} o={0.4} /><rect x={-44} y={-280} width={88} height={280} rx={10} fill="#e8eef2" {...ink(4)} /><ShadeBox x={-44} y={-280} w={88} h={280} rx={10} id={`${id}wc`} /><rect x={-36} y={-420} width={72} height={140} rx={30} fill="#9fd3f2" opacity={0.85} {...ink(3)} /><rect x={-10} y={-230} width={20} height={16} fill="#3f6fa8" /></g>
      <g transform="translate(1500 1500)"><Contact x={0} y={0} w={280} o={0.4} /><circle cx={-60} cy={-90} r={90} fill="none" stroke="#3a4550" strokeWidth={12} /><circle cx={80} cy={-40} r={40} fill="none" stroke="#3a4550" strokeWidth={10} /><path d="M-100,-150 L60,-150 L80,-40 M-60,-150 L-90,-300 L-60,-300 M60,-150 L60,-260" stroke="#7a8a96" strokeWidth={12} fill="none" strokeLinecap="round" /><rect x={-100} y={-170} width={170} height={26} rx={8} fill="#3f6fa8" {...ink(3)} /><rect x={-96} y={-300} width={30} height={140} rx={8} fill="#3f6fa8" {...ink(3)} /></g>
      <g transform="translate(5200 900)"><rect x={-180} y={-160} width={360} height={240} fill="#c9a06a" {...ink(4)} />{[[-140, -130, "#fbf8f0"], [-20, -140, "#f4d35e"], [80, -120, "#cfe9f5"], [-110, -20, "#cfe9f5"], [30, -10, "#fbf8f0"]].map(([x, y, c], i) => <rect key={i} x={x as number} y={y as number} width={90} height={80} fill={c as string} transform={`rotate(${(i % 2 ? 3 : -4)} ${x} ${y})`} {...ink(2)} />)}</g>
      {/* polished floor with a long reflection of the lights */}
      <rect x={X0} y={G16C} width={X1 - X0} height={1400} fill={`url(#${id}fl)`} />
      {Array.from({ length: 30 }).map((_, i) => <rect key={`r${i}`} x={X0 + i * 420} y={G16C + 60} width={260} height={14} rx={6} fill="#fff" opacity={0.35} />)}
      {Array.from({ length: 40 }).map((_, i) => <line key={`t${i}`} x1={X0 + i * 300} y1={G16C} x2={X0 + i * 300 - 120} y2={G16C + 900} stroke="#9fb1b0" strokeWidth={3} opacity={0.5} />)}
      <rect x={X0} y={G16C} width={X1 - X0} height={24} fill="#000" opacity={0.12} />
    </g>
  );
};
export const CorridorLight16: React.FC = () => (<g><MotivatedLight id="co16m" x={540} y={200} color={HOSP16} core={0.01} pool={1000} intensity={0.2} /><Vignette id="co16v" v={0.35} /></g>);
export const CO16_WIDE = { s: 0.55, cx: 1200, cy: 1150 };

/* ================= 9) REHAB ROOM (screen, the parallel bars side-on) ================= */
export const F_RH16 = 1560;
export const RAIL16 = { x0: 170, x1: 910, near: 1430, far: 1410, foot: 1700 };   // rails ~ 0.95 m above the walking line (foot)
export const SetRehab16: React.FC<P & { bars?: boolean }> = ({ f = 0, id = "rh16", bars = true }) => {
  const r = rng(171);
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#e8f0f4"], [1, "#dbe7ee"]]} /><Grad id={`${id}win`} stops={[[0, "#8fc8ee"], [1, "#e4f3fb"]]} /><Grad id={`${id}fl`} stops={[[0, "#d9b98a"], [1, "#c49e6c"]]} /></defs>
      <rect width={W} height={F_RH16} fill={`url(#${id}w)`} />
      {/* big windows: daylight, trees outside */}
      {[[120, 420], [600, 420]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={380} height={620} fill={`url(#${id}win)`} />
        <path d={`M${x},${y + 500} Q${x + 120},${y + 440} ${x + 240},${y + 470} Q${x + 320},${y + 490} ${x + 380},${y + 450} L${x + 380},${y + 620} L${x},${y + 620} Z`} fill="#9fd07f" />
        <Tree16 x={x + 120 + i * 120} y={y + 560} k={0.45} seed={172 + i} />
        <rect x={x} y={y} width={380} height={620} fill="none" stroke="#fbfdfe" strokeWidth={18} /><path d={`M${x + 190},${y} L${x + 190},${y + 620}`} stroke="#fbfdfe" strokeWidth={10} /></g>)}
      {/* wall bars (left edge), a mirror (right edge), a poster of stick-figure exercises */}
      <g>{[0, 1].map((k) => <rect key={k} x={-20 + k * 90} y={360} width={18} height={F_RH16 - 360} fill="#c9a06a" {...ink(3)} />)}{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-20} y={400 + i * 80} width={110} height={12} rx={6} fill="#d9b07a" {...ink(2)} />)}</g>
      <rect x={1010} y={500} width={90} height={800} fill="#cfe3ec" {...ink(4)} /><path d="M1030,540 L1080,500 M1030,640 L1090,580" stroke="#fff" strokeWidth={8} opacity={0.6} />
      <rect x={440} y={180} width={200} height={200} rx={8} fill="#fbf8f0" {...ink(4)} />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${480 + k * 60} 330)`}><circle cy={-90} r={14} fill="none" stroke="#3f6fa8" strokeWidth={5} /><path d={`M0,-76 L0,-34 M0,-34 L${-16 + k * 8},0 M0,-34 L${16 - k * 4},0 M0,-64 L${-20 + k * 14},${-44 - k * 12} M0,-64 L20,${-50 + k * 6}`} stroke="#3f6fa8" strokeWidth={5} strokeLinecap="round" /></g>)}
      <Baseboard F={F_RH16} c="#9bb4c2" />
      {/* warm wood floor + blue mats */}
      <rect y={F_RH16} width={W} height={H - F_RH16} fill={`url(#${id}fl)`} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={F_RH16 + 40 + i * 64} x2={W} y2={F_RH16 + 40 + i * 64} stroke="#b08a5a" strokeWidth={3} opacity={0.6} />)}
      <path d={`M120,${F_RH16 + 70} L960,${F_RH16 + 70} L990,${RAIL16.foot + 40} L90,${RAIL16.foot + 40} Z`} fill="#4f8fc8" {...ink(4)} />
      <path d={`M120,${F_RH16 + 70} L960,${F_RH16 + 70} L962,${F_RH16 + 84} L118,${F_RH16 + 84} Z`} fill="#7fb2de" />
      {/* life: a bird outside on the frame, a clock, exercise balls, a dumbbell rack, towels, a plant */}
      <PerchBird16 x={560} y={1040} f={f} s={0.9} c="#6b8fb8" /><PerchBird16 x={760} y={1040} f={f} s={0.8} flip ph={3} c="#8d96a3" />
      <circle cx={870} cy={280} r={62} fill="#fbf8f0" {...ink(4)} /><path d="M870,280 L870,244 M870,280 L896,292" stroke="#121416" strokeWidth={6} strokeLinecap="round" />
      {[[1010, F_RH16 + 10, 90, "#4fb3e8"], [930, F_RH16 + 4, 64, "#f2c230"]].map(([x, y, rr, c], i) => <g key={`eb${i}`}><Contact x={x as number} y={y as number} w={(rr as number) * 2} o={0.4} /><circle cx={x as number} cy={(y as number) - (rr as number)} r={rr as number} fill={c as string} {...ink(4)} /><ellipse cx={(x as number) - (rr as number) * 0.35} cy={(y as number) - (rr as number) * 1.4} rx={(rr as number) * 0.28} ry={(rr as number) * 0.18} fill="#fff" opacity={0.55} /></g>)}
      <g transform={`translate(160 ${F_RH16})`}><Contact x={0} y={0} w={200} o={0.4} /><rect x={-90} y={-160} width={180} height={14} fill="#7a8690" /><rect x={-90} y={-90} width={180} height={14} fill="#7a8690" /><path d="M-80,-146 L-80,0 M80,-146 L80,0" stroke="#5a646e" strokeWidth={10} />
        {[-50, 0, 50].map((dx, i) => <g key={i}><rect x={dx - 22} y={-184} width={44} height={22} rx={6} fill={["#4f8fc8", "#5fae6a", "#f2c230"][i]} {...ink(2)} /><rect x={dx - 22} y={-114} width={44} height={22} rx={6} fill={["#f2c230", "#4f8fc8", "#5fae6a"][i]} {...ink(2)} /></g>)}</g>
      <g transform={`translate(980 ${F_RH16 - 320})`}>{[0, 1, 2].map((k) => <rect key={k} x={-50} y={-k * 26} width={100} height={24} rx={8} fill={["#fbf8f0", "#7fb8e8", "#fbf8f0"][k]} {...ink(2)} />)}</g>
      <PottedPlant16 x={60} y={F_RH16 + 10} id={`${id}pp`} f={f} s={0.9} />
      {bars && <ParallelBars16 layer="far" />}
      <Light id={`${id}l`} x={540} y={800} rx={800} ry={900} c={MORN16} o={0.3} />
    </g>
  );
};
/** the parallel bars: draw layer "far" with the set (behind people) and layer "near" after the people walking between them */
export const ParallelBars16: React.FC<{ layer: "far" | "near" }> = ({ layer }) => {
  const y = layer === "far" ? RAIL16.far : RAIL16.near, footY = layer === "far" ? RAIL16.foot - 40 : RAIL16.foot + 20, c = layer === "far" ? "#a9b4bc" : "#d5dde2";
  return (
    <g>
      {[RAIL16.x0, (RAIL16.x0 + RAIL16.x1) / 2, RAIL16.x1].map((x) => <g key={x}><rect x={x - 12} y={y} width={24} height={footY - y} fill={layer === "far" ? "#7a8690" : "#9aa6ae"} {...ink(3)} /><rect x={x - 40} y={footY - 14} width={80} height={18} rx={6} fill="#5a646e" {...ink(3)} /></g>)}
      <rect x={RAIL16.x0 - 30} y={y - 12} width={RAIL16.x1 - RAIL16.x0 + 60} height={24} rx={12} fill={c} {...ink(4)} />
      <rect x={RAIL16.x0 - 20} y={y - 8} width={RAIL16.x1 - RAIL16.x0 + 40} height={6} rx={3} fill="#fff" opacity={0.5} />
    </g>
  );
};
export const RehabLight16: React.FC = () => (<g><MotivatedLight id="rh16a" x={310} y={700} color={MORN16} core={0.01} pool={700} intensity={0.35} /><MotivatedLight id="rh16b" x={790} y={700} color={MORN16} core={0.01} pool={700} intensity={0.35} /><Vignette id="rh16v" v={0.28} /></g>);

/* ================= board ================= */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SideCam {...PK16_WIDE}><SetPark16 {...p} /></SideCam><ParkLight16 /></g>, name: "1a · Park path (wide)" },
  { el: (p) => <g><SideCam {...PK16_CU}><SetPark16 {...p} /></SideCam><ParkLight16 /></g>, name: "1b · Park path (close)" },
  { el: (p) => <g><SetSchool16 {...p} /><SchoolLight16 /></g>, name: "2 · School gate" },
  { el: (p) => <g><SideCam {...CAR16_CAM}><SetCar16 {...p} /><CarCrew16 /><CarFront16 {...p} /></SideCam><CarLight16 /></g>, name: "3 · Car (driving towards us)" },
  { el: (p) => <g><SetLawn16 {...p} /><LawnLight16 /></g>, name: "4 · Graduation lawn" },
  { el: (p) => <g><SetBusStop16 {...p} /><BusLight16 /></g>, name: "5 · Bus stop" },
  { el: (p) => <g><SetGarage16 {...p} /><GarageLight16 f={p.f} /></g>, name: "6 · Garage at dusk" },
  { el: (p) => <g><SetKitchen16 {...p} /><KitchenLight16 /></g>, name: "7 · Kitchen (old Dad)" },
  { el: (p) => <g><SideCam {...CO16_WIDE}><SetCorridor16 {...p} /></SideCam><CorridorLight16 /></g>, name: "8 · Hospital corridor" },
  { el: (p) => <g><SetRehab16 {...p} /><ParallelBars16 layer="near" /><RehabLight16 /></g>, name: "9 · Rehab room" },
];
/** scale check: plain stand-ins (not the cast) */
const ScaleIn: React.FC<{ i: number }> = ({ i }) => {
  const dad = (x: number, y: number, old = false, flip = false) => <Dad16 x={x} y={y} old={old} flip={flip} />;
  const son = (x: number, y: number, age: "kid" | "teen" | "adult", flip = false) => <Son16 x={x} y={y} age={age} flip={flip} />;
  if (i === 0) return <SideCam {...PK16_WIDE}>{dad(800, G16)}{son(1000, G16, "kid", true)}</SideCam>;
  if (i === 2) return <g>{dad(420, 1700)}{son(560, 1700, "kid", true)}</g>;
  if (i === 4) return <g>{dad(420, 1760)}{son(640, 1760, "adult", true)}</g>;
  if (i === 5) return <g>{dad(560, 1760)}{son(700, 1760, "adult", true)}</g>;
  if (i === 6) return <g>{dad(760, 1720, true, true)}</g>;
  if (i === 7) return <g>{dad(300, 1760, true)}</g>;
  if (i === 8) return <SideCam {...CO16_WIDE}>{son(1100, G16C, "adult")}</SideCam>;
  if (i === 9) return <g>{dad(420, RAIL16.foot, true)}{son(700, RAIL16.foot, "adult", true)}</g>;
  return null;
};
export const Day16Set: React.FC<{ i: number; scale?: boolean }> = ({ i, scale }) => { const S = SETS[i]; return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><S.el f={30} id={`d16s${i}`} />{scale && <ScaleIn i={i} />}</svg></AbsoluteFill>; };
export const DAY16_SET_N = SETS.length;
export const DAY16_SET_NAMES = SETS.map((s) => s.name);
