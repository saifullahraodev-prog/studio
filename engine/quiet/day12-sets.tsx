// Day 12 ("KEPT ME HUMAN") background sets. 1080x1920, empty of people. Scale as Day 11: a person at s = 1 is ~490 px
// (~1.75 m), so 1 m ~ 280 px. Props at real size: a door 0.9 x 2.1 m, a desk 1.2 x 0.75 m, a pencil 19 cm (~53 px).
//   1  Corridor  ONE long side-on world (0..CORR_W, floor line F12): a night club's back corridor. Dark plum walls,
//                pink + cyan neon strips, doors (one is the side door the guards burst out of), a desk with a pencil
//                cup, and a rainy window at the far right end (the runner's dead end). SideCam over world units.
//   2  Hospital  the flashback: a warm, soft hospital room (bed side-on, head at left; monitor; window light; flowers).
// Red never appears in the sets: it is kept for blood and the puppy's collar.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { SideCam } from "./day10-sets";

type P = { f?: number; id?: string };
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const Blur: React.FC<{ id: string; s: number }> = ({ id, s }) => <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={s} /></filter>;

export const PINK12 = "#ff4fa8", CYAN12 = "#4fd8ff";
export const CORR_W = 4300, F12 = 1500, CEIL12 = F12 - 960;
export const DOORS12 = [520, 1580, 2380];                 // door centres; 2380 = the side door the five guards burst out of
export const DESK12 = 3020, DESK_TOP12 = F12 - 210;          // desk centre x, desk top (0.75 m)
export const PENCIL12: [number, number] = [DESK12 + 120, DESK_TOP12 - 4];   // where the loose pencil lies on the desk
export const WIN12 = 3880;                                  // the rainy window (centre) at the dead end
export const END12 = 4150;                                  // the end wall

/** a neon tube: a bright core, a soft glow */
const Neon: React.FC<{ id: string; x1: number; y1: number; x2: number; y2: number; c: string; f: number; flick?: number }> = ({ id, x1, y1, x2, y2, c, f, flick = 0 }) => {
  const on = flick ? (Math.sin(f * 0.9 + flick * 7) > 0.93 || ((f + flick * 13) % 97) < 3 ? 0.35 : 1) : 1;
  return (
    <g opacity={on}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={46} opacity={0.35} filter={`url(#${id}nb)`} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={14} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth={4} opacity={0.8} strokeLinecap="round" />
    </g>
  );
};

const Door: React.FC<{ x: number; id: string; open?: number; glow?: string }> = ({ x, id, open = 0, glow = "#8fb6ff" }) => {
  const w = 260, h = 590, L = x - w / 2, T = F12 - h;
  return (
    <g>
      <rect x={L - 18} y={T - 18} width={w + 36} height={h + 18} fill="#15131b" {...ink(4)} />
      {open > 0 && <rect x={L} y={T} width={w} height={h} fill="#e9e2ff" opacity={0.9} />}
      <g transform={`translate(${L} 0) scale(${1 - open * 0.82} 1) translate(${-L} 0)`}>
        <rect x={L} y={T} width={w} height={h} fill={`url(#${id}dr)`} {...ink(4)} />
        <circle cx={x} cy={T + 120} r={34} fill={glow} opacity={0.55} {...ink(3)} />
        <rect x={L + w - 50} y={T + 300} width={30} height={10} rx={5} fill="#8b8696" {...ink(2)} />
        <rect x={L + 30} y={T + 440} width={w - 60} height={110} fill="none" stroke="#2a2733" strokeWidth={4} />
      </g>
    </g>
  );
};

/** small abstract gig posters (no words) */
const Poster: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const c = [["#3a2f52", PINK12], ["#1f3a48", CYAN12], ["#41324a", "#f2d27a"]][k % 3];
  return <g transform={`translate(${x} ${y}) rotate(${(k % 2 ? 2 : -3)})`}><rect x={-70} y={-100} width={140} height={200} fill={c[0]} {...ink(3)} />
    <circle cx={0} cy={-20} r={42} fill="none" stroke={c[1]} strokeWidth={8} opacity={0.85} /><rect x={-48} y={50} width={96} height={10} fill={c[1]} opacity={0.6} /><rect x={-34} y={70} width={68} height={7} fill={c[1]} opacity={0.4} /></g>;
};

export const Desk12: React.FC<{ pencil?: boolean }> = ({ pencil = true }) => {
  const x = DESK12, T = DESK_TOP12;
  return (
    <g>
      <ellipse cx={x} cy={F12 + 4} rx={200} ry={14} fill="#000" opacity={0.35} />
      <rect x={x - 168} y={T} width={336} height={22} rx={4} fill="#3a3340" {...ink(4)} />
      {[-150, 136].map((d) => <rect key={d} x={x + d} y={T + 22} width={14} height={F12 - T - 22} fill="#2a2530" {...ink(3)} />)}
      <rect x={x - 150} y={T + 22} width={150} height={90} fill="#302a36" {...ink(3)} />
      {/* a lamp, a ledger, the pencil cup (9 cm), one loose pencil (19 cm) */}
      <path d={`M${x - 120},${T} L${x - 108},${T - 70} L${x - 140},${T - 112} M${x - 160},${T - 102} L${x - 112},${T - 130} L${x - 96},${T - 100} Z`} fill="#4a4452" {...ink(3)} />
      <rect x={x - 70} y={T - 10} width={90} height={10} fill="#d9d3c6" {...ink(2)} />
      <rect x={x + 40} y={T - 27} width={22} height={27} rx={3} fill="#5b5566" {...ink(2)} />
      {[[-4, -46], [6, -50], [14, -42]].map(([dx, h], k) => <line key={k} x1={x + 51 + dx * 0.3} y1={T - 26} x2={x + 51 + dx} y2={T - 26 + h * 0.5} stroke={k === 1 ? "#d9b54a" : "#cfa640"} strokeWidth={4} strokeLinecap="round" />)}
      {pencil && <Pencil12 x={PENCIL12[0]} y={PENCIL12[1]} r={-4} />}
    </g>
  );
};
/** a 19 cm yellow pencil (about 53 px at s 1), drawn from its tip at (x,y) back along +x when r = 0 */
export const Pencil12: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 L9,-2.6 L9,2.6 Z" fill="#e8d3b0" stroke="#121416" strokeWidth={1.2} /><path d="M0,0 L3,-0.9 L3,0.9 Z" fill="#2a2a2a" />
    <rect x={9} y={-2.6} width={38} height={5.2} fill="#e3b53a" stroke="#121416" strokeWidth={1.2} />
    <rect x={47} y={-2.6} width={3.5} height={5.2} fill="#b9b9b9" stroke="#121416" strokeWidth={1} /><rect x={50.5} y={-2.6} width={3} height={5.2} rx={1.4} fill="#e79aa0" stroke="#121416" strokeWidth={1} />
  </g>
);

/* ---------------- 1) the club's back corridor ---------------- */
export const SetCorridor12: React.FC<P & { sideOpen?: number; pencil?: boolean }> = ({ f = 0, id = "c12", sideOpen = 0, pencil = true }) => {
  const r = rng(12);
  const rain = Array.from({ length: 34 }, () => [r(), r(), 0.6 + r() * 0.8]);
  const wx = WIN12 - 200, wy = F12 - 760, ww = 400, wh = 400;
  return (
    <g>
      <defs>
        <Grad id={`${id}w`} stops={[[0, "#1a1722"], [0.55, "#241f2e"], [1, "#2b2535"]]} />
        <Grad id={`${id}fl`} stops={[[0, "#1d1a22"], [1, "#0f0d12"]]} />
        <Grad id={`${id}dr`} stops={[[0, "#2e2a37"], [1, "#23202b"]]} />
        <Grad id={`${id}sky`} stops={[[0, "#0e1626"], [1, "#1e2a44"]]} />
        <Blur id={`${id}nb`} s={14} /><Blur id={`${id}rb`} s={10} /><Blur id={`${id}cb`} s={6} />
      </defs>
      <rect x={-400} y={-400} width={CORR_W + 800} height={F12 + 400} fill={`url(#${id}w)`} />
      {/* ceiling band + its lip */}
      <rect x={-400} y={-400} width={CORR_W + 800} height={CEIL12 + 400} fill="#0d0c11" />
      <rect x={-400} y={CEIL12} width={CORR_W + 800} height={24} fill="#16141b" {...ink(3)} />
      {/* wall panels + a dado rail */}
      {Array.from({ length: 16 }).map((_, k) => <line key={k} x1={k * 300} y1={CEIL12 + 24} x2={k * 300} y2={F12} stroke="#14121a" strokeWidth={4} />)}
      <rect x={-400} y={F12 - 330} width={CORR_W + 800} height={12} fill="#2f2a3a" {...ink(2)} />
      <rect x={-400} y={F12 - 318} width={CORR_W + 800} height={318} fill="#1c1923" opacity={0.6} />
      {/* posters between the doors */}
      {[880, 1270, 2000, 2780, 3420].map((x, k) => <Poster key={x} x={x} y={F12 - 560} k={k} />)}
      {/* the doors; the side door can burst open */}
      {DOORS12.map((x, k) => <Door key={x} x={x} id={id} open={x === 2380 ? sideOpen : 0} glow={k % 2 ? "#ff9ad0" : "#8fd6ff"} />)}
      {/* the dead end: the window, rain, the city far below */}
      <rect x={END12} y={CEIL12} width={400} height={F12 - CEIL12} fill="#121018" />
      <rect x={END12 - 6} y={CEIL12} width={12} height={F12 - CEIL12} fill="#0b0a0f" />
      <rect x={wx} y={wy} width={ww} height={wh} fill={`url(#${id}sky)`} />
      {Array.from({ length: 12 }).map((_, k) => { const bx = wx + 10 + k * 34, bh = 70 + ((k * 53) % 120); return <rect key={k} x={bx} y={wy + wh - bh} width={28} height={bh} fill="#0a0f1a" />; })}
      {Array.from({ length: 22 }).map((_, k) => <circle key={k} cx={wx + 20 + ((k * 71) % 360)} cy={wy + wh - 30 - ((k * 37) % 120)} r={5} fill={k % 3 ? "#f2d27a" : "#9fd8ff"} opacity={0.5} filter={`url(#${id}cb)`} />)}
      {rain.map(([a, b, v], k) => { const x = wx + a * ww, y = wy + ((b * wh + f * 9 * v) % wh); return <line key={k} x1={x} y1={y} x2={x - 3} y2={Math.min(wy + wh, y + 26)} stroke="#cfe2ff" strokeWidth={2} opacity={0.35} />; })}
      <rect x={wx} y={wy} width={ww} height={wh} fill="none" stroke="#3a3446" strokeWidth={18} /><rect x={wx} y={wy} width={ww} height={wh} fill="none" {...ink(4)} />
      <line x1={WIN12} y1={wy} x2={WIN12} y2={wy + wh} stroke="#3a3446" strokeWidth={10} />
      <rect x={wx - 24} y={wy + wh} width={ww + 48} height={18} fill="#2f2a3a" {...ink(3)} />
      {/* a green exit sign over the end (no words, the running-man pictogram is a plain block) */}
      <rect x={WIN12 - 60} y={CEIL12 + 50} width={120} height={46} rx={6} fill="#1d5a3a" {...ink(3)} /><rect x={WIN12 - 44} y={CEIL12 + 62} width={88} height={22} rx={3} fill="#6ff0a8" opacity={0.85} />
      {/* neon: pink and cyan strips under the ceiling, one flickers */}
      {Array.from({ length: 7 }).map((_, k) => <Neon key={k} id={id} f={f} x1={60 + k * 600} y1={CEIL12 + 70} x2={60 + k * 600 + 420} y2={CEIL12 + 70} c={k % 2 ? CYAN12 : PINK12} flick={k === 4 ? 3 : 0} />)}
      <Neon id={id} f={f} x1={1075} y1={F12 - 820} x2={1075} y2={F12 - 620} c={CYAN12} />
      <Neon id={id} f={f} x1={2620} y1={F12 - 820} x2={2620} y2={F12 - 620} c={PINK12} flick={5} />
      {/* the floor: dark gloss, the neon smeared in it */}
      <rect x={-400} y={F12} width={CORR_W + 800} height={H} fill={`url(#${id}fl)`} />
      <rect x={-400} y={F12} width={CORR_W + 800} height={8} fill="#2c2735" />
      {Array.from({ length: 7 }).map((_, k) => <rect key={k} x={60 + k * 600} y={F12 + 40} width={420} height={70} fill={k % 2 ? CYAN12 : PINK12} opacity={0.13} filter={`url(#${id}rb)`} />)}
      {Array.from({ length: 30 }).map((_, k) => <line key={k} x1={k * 150} y1={F12 + 8} x2={k * 150 - 260} y2={F12 + 420} stroke="#0a090d" strokeWidth={3} opacity={0.6} />)}
      <Desk12 pencil={pencil} />
    </g>
  );
};
/** the corridor's light: neon washes on the people layer, haze, a cold vignette */
export const CorridorLight12: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#2a1a3a" opacity={0.18} style={{ mixBlendMode: "multiply" }} />
    <Light id="c12h" x={W * 0.5 + 40 * Math.sin(f * 0.01)} y={H * 0.45} rx={900} ry={700} c="#b9a2ff" o={0.08} />
    <Vignette id="c12v" v={0.7} />
  </g>
);
/** neon rim colours for the cast in the corridor */
export const RIM12 = { rim: "#ff7fc2", shade: "#1a1424" }, RIM12C = { rim: "#7fe0ff", shade: "#141a24" };

/* ---------------- 2) the hospital room (the flashback), warm ---------------- */
export const F_HR12 = 1600, BED12 = 1600 - 190;    // floor, mattress top (0.68 m: real hospital-bed height, owner rule: real scale)
export const SetHospital12: React.FC<P & { flat?: number }> = ({ f = 0, id = "h12", flat = 0 }) => {
  const F = F_HR12;
  const beat = (i: number) => { const ph = (i + Math.floor(f / 2)) % 16; return flat > 0.5 ? 0 : ph === 7 ? -34 : ph === 8 ? 18 : 0; };
  return (
    <g>
      <defs>
        <Grad id={`${id}w`} stops={[[0, "#e8dcc8"], [1, "#d8c8ae"]]} />
        <Grad id={`${id}fl`} stops={[[0, "#c2ae92"], [1, "#a8937a"]]} />
        <Grad id={`${id}sky`} stops={[[0, "#fff4de"], [1, "#ffd8a6"]]} />
        <Grad id={`${id}sh`} x2={1} y2={1} stops={[[0, "#fff2d0", 0.6], [1, "#fff2d0", 0]]} />
      </defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      <rect y={F - 300} width={W} height={300} fill="#cdbb9f" /><rect y={F - 306} width={W} height={12} fill="#b9a68a" {...ink(2)} />
      {/* the window: soft late sun, sheer curtains */}
      <rect x={600} y={420} width={380} height={460} fill={`url(#${id}sky)`} />
      <ellipse cx={820} cy={840} rx={190} ry={90} fill="#d9d9b0" opacity={0.6} />
      <rect x={600} y={420} width={380} height={460} fill="none" stroke="#f4ecdc" strokeWidth={16} /><rect x={600} y={420} width={380} height={460} fill="none" {...ink(4)} />
      <line x1={790} y1={420} x2={790} y2={880} stroke="#f4ecdc" strokeWidth={10} />
      <path d="M560,390 Q600,640 570,900 L640,900 Q650,640 630,390 Z" fill="#f6efe4" opacity={0.85} {...ink(3)} />
      <path d="M1020,390 Q980,640 1010,900 L940,900 Q930,640 950,390 Z" fill="#f6efe4" opacity={0.85} {...ink(3)} />
      <path d={`M600,420 L980,420 L760,${F + 200} L160,${F + 200} Z`} fill={`url(#${id}sh)`} opacity={0.6} />
      {/* the monitor on its arm (left of the bed's head) */}
      <g transform="translate(150 820)">
        <rect x={-6} y={80} width={12} height={F - 900} fill="#a59a8c" />
        <rect x={-96} y={-70} width={192} height={140} rx={12} fill="#5a5450" {...ink(4)} /><rect x={-80} y={-56} width={160} height={108} rx={4} fill="#20302a" />
        <polyline points={Array.from({ length: 32 }).map((_, i) => `${-76 + i * 4.8},${-2 + beat(i)}`).join(" ")} fill="none" stroke={flat > 0.5 ? "#ffb38a" : "#9ff0b8"} strokeWidth={3} />
        <circle cx={62} cy={-40} r={6} fill={flat > 0.5 ? "#ff8a5c" : "#9ff0b8"} />
      </g>
      {/* an IV stand */}
      <g><line x1={250} y1={560} x2={250} y2={F} stroke="#9a9086" strokeWidth={8} /><path d="M210,580 L290,580" stroke="#9a9086" strokeWidth={6} />
        <rect x={232} y={584} width={36} height={64} rx={10} fill="#eef4f6" opacity={0.85} {...ink(3)} /><path d="M250,648 Q262,820 330,1120" stroke="#cfd8dc" strokeWidth={3} fill="none" /></g>
      {/* the bed, side-on, head at left; a soft blanket */}
      <rect x={290} y={BED12 - 230} width={30} height={F - BED12 + 230} rx={10} fill="#d8cfc2" {...ink(4)} />
      <rect x={300} y={BED12} width={560} height={70} rx={16} fill="#f4efe6" {...ink(4)} />
      <rect x={300} y={BED12 + 70} width={560} height={36} fill="#b8aa98" {...ink(3)} />
      {[330, 820].map((x) => <rect key={x} x={x} y={BED12 + 106} width={14} height={F - BED12 - 106} fill="#8e8478" />)}
      <rect x={842} y={BED12 - 110} width={24} height={F - BED12 + 110} rx={8} fill="#d8cfc2" {...ink(4)} />
      <path d={`M360,${BED12 - 70} Q330,${BED12 - 10} 380,${BED12 + 4} L420,${BED12 + 4} Q440,${BED12 - 60} 400,${BED12 - 96} Z`} fill="#fbf8f2" {...ink(3)} />
      {/* a side table with flowers (right) */}
      <g transform={`translate(960 ${F})`}><rect x={-70} y={-330} width={140} height={330} rx={6} fill="#b39b80" {...ink(4)} /><rect x={-58} y={-300} width={116} height={20} rx={4} fill="#9e8870" />
        <rect x={-20} y={-410} width={40} height={80} rx={12} fill="#eef3f4" opacity={0.85} {...ink(3)} />
        {[[-30, -470, "#f4c2c9"], [0, -500, "#f7e2a6"], [28, -468, "#f4c2c9"], [-8, -455, "#fff1f0"]].map(([x, y, c], k) => <g key={k}><path d={`M0,-410 Q${(x as number) * 0.5},${((y as number) - 410) / 2 - 220} ${x},${y}`} stroke="#7d9a68" strokeWidth={4} fill="none" /><circle cx={x as number} cy={y as number} r={18} fill={c as string} {...ink(3)} /></g>)}
      </g>
      <rect y={F} width={W} height={H - F} fill={`url(#${id}fl)`} />
      {Array.from({ length: 8 }).map((_, k) => <line key={k} x1={-60 + k * 170} y1={F} x2={-300 + k * 230} y2={H} stroke="#8f7b64" strokeWidth={3} opacity={0.5} />)}
      <Light id={`${id}l`} x={760} y={760} rx={720} ry={760} c="#ffe2b0" o={0.35} />
    </g>
  );
};
/** the flashback look: a warm wash + a pale dreamy edge */
export const HospLook12: React.FC = () => (
  <g><defs><radialGradient id="hl12" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#fff6e6" stopOpacity={0} /><stop offset="1" stopColor="#fff6e6" stopOpacity={0.75} /></radialGradient></defs>
    <rect width={W} height={H} fill="#ffcf8a" opacity={0.1} /><rect width={W} height={H} fill="url(#hl12)" /></g>
);

/* ---------------- board ---------------- */
export const C12_HOOK = { s: 1, cx: 700, cy: 1150 }, C12_DOOR = { s: 1, cx: 2300, cy: 1150 }, C12_DESK = { s: 1.0, cx: 3050, cy: 1150 }, C12_END = { s: 1, cx: 3780, cy: 1150 }, C12_WIDE = { s: 0.5, cx: 2600, cy: 1180 };
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SideCam {...C12_HOOK}><SetCorridor12 {...p} /></SideCam><CorridorLight12 f={p.f} /></g>, name: "1a · Corridor: the hook (doors, neon)" },
  { el: (p) => <g><SideCam {...C12_DOOR}><SetCorridor12 {...p} sideOpen={1} /></SideCam><CorridorLight12 f={p.f} /></g>, name: "1b · Corridor: the side door bursts open" },
  { el: (p) => <g><SideCam {...C12_DESK}><SetCorridor12 {...p} /></SideCam><CorridorLight12 f={p.f} /></g>, name: "1c · Corridor: the desk + pencil" },
  { el: (p) => <g><SideCam {...C12_END}><SetCorridor12 {...p} /></SideCam><CorridorLight12 f={p.f} /></g>, name: "1d · Corridor: the dead end, rainy window" },
  { el: (p) => <g><SideCam {...C12_WIDE}><SetCorridor12 {...p} /></SideCam><CorridorLight12 f={p.f} /></g>, name: "1e · Corridor: the walk away (wide)" },
  { el: (p) => <g><SetHospital12 {...p} /><HospLook12 /></g>, name: "2 · Hospital room (flashback)" },
  { el: () => <g transform="translate(540 960) scale(9) translate(-3140 -1286)"><SetCorridor12 f={30} id="cz" /></g>, name: "zoom: the pencil on the desk (scale check)" },
];
export const Day12Sets: React.FC<{ i: number }> = ({ i }) => { const S = SETS[i]; return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><S.el f={30} id={`d12s${i}`} /></svg></AbsoluteFill>; };
export const DAY12_SET_NAMES = SETS.map((s) => s.name);
