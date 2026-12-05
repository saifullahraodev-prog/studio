// Stickbelievable Short #7 props: Edouard Benedictus and safety glass (1903 -> today).
// CONSISTENCY RULES (owner 2026-12-05: "objects are a bit irregular, the consistency is not perfect"):
//  1. one design per object, drawn ONCE here and reused in every shot (same proportions, colours, crack pattern seed);
//  2. scale s = the scale of the characters next to it (a flask at s is always the same size against a man at s);
//  3. outlines are screen-constant: lw(s) keeps a 5 px line whether the object is small in a wide shot or huge in a close-up;
//  4. one palette (below); glass is always GLASS with white glints, the celluloid always AMBER.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { CrackWeb, GLASS, GLASS_D, Shatter } from "./fx";
import { fontFamily } from "../shipguy/scenes";

export const AMBER = "#E9B949", WOOD = "#7A5236", WOOD_D = "#563A26", BRASS = "#C9A24A", WALL = "#6E7B6C", RED = "#C8402E", PAPERC = "#F4EEDF";
export const LW = 5;
export const lw = (s: number) => LW / s; // stroke width inside a scale(s) group that lands at LW screen px
const Tx: React.FC<{ x: number; y: number; size: number; c?: string; w?: number; a?: "start" | "middle" | "end"; children: React.ReactNode; ls?: number }> = ({ x, y, size, c = INK, w = 800, a = "middle", children, ls = 0 }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={w} fontSize={size} fill={c} textAnchor={a} letterSpacing={ls}>{children}</text>;

// ---------- THE FLASK (hero object). Origin = bottom centre; 128 tall at s = 1 ----------
export const FLASK_D = "M-15 -120 L -15 -80 L -52 -14 Q -56 0 -40 0 L 40 0 Q 56 0 52 -14 L 15 -80 L 15 -120 Z";
export const Flask: React.FC<{ x: number; y: number; s: number; id: string; rot?: number; crack?: number; liquid?: number; film?: number; seed?: number; cx?: number; cy?: number; sq?: number; label?: boolean; shine?: number }> =
  ({ x, y, s, id, rot = 0, crack = 0, liquid = 0, film = 0, seed = 7, cx = 14, cy = -26, sq = 0, label = true, shine = 0 }) => {
  const L = lw(s), sy = 1 - sq * 0.16, sx = 1 + sq * 0.12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy})`}>
      <defs><clipPath id={`${id}-c`}><path d={FLASK_D} /></clipPath></defs>
      <path d={FLASK_D} fill={GLASS} opacity={0.55} />
      {liquid > 0 && <g clipPath={`url(#${id}-c)`}><rect x={-60} y={-liquid * 92} width={120} height={120} fill={AMBER} opacity={0.85} />
        <path d={`M-60 ${-liquid * 92} H 60`} stroke="#FFF3C8" strokeWidth={L * 1.2} opacity={0.8} /></g>}
      {film > 0 && <g clipPath={`url(#${id}-c)`} opacity={film}><path d={FLASK_D} fill={AMBER} opacity={0.22} /><path d={FLASK_D} fill="none" stroke={AMBER} strokeWidth={L * 3.2} opacity={0.9} /></g>}
      {label && <g><rect x={-25} y={-52} width={50} height={22} rx={2} fill={PAPERC} stroke={INK} strokeWidth={L * 0.6} /><Tx x={0} y={-37.5} size={8.4} w={800}>CELLULOID</Tx></g>}
      <CrackWeb x={cx} y={cy} r={70} k={crack} seed={seed} lw={L * 0.62} clip={`${id}-c`} />
      <path d="M-7 -114 V -82 L -38 -24" fill="none" stroke="#fff" strokeWidth={L * 1.1} strokeLinecap="round" opacity={0.75} />
      <path d="M36 -16 L 44 -12" fill="none" stroke="#fff" strokeWidth={L} strokeLinecap="round" opacity={0.6} />
      {shine > 0 && shine < 1 && <g clipPath={`url(#${id}-c)`}><path d={`M${-90 + shine * 180} -130 l 30 0 l -40 140 l -30 0 Z`} fill="#fff" opacity={0.6} /></g>}
      <path d={FLASK_D} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <rect x={-20} y={-127} width={40} height={9} rx={4} fill={GLASS} stroke={INK} strokeWidth={L} />
    </g>
  );
};

// lab glassware for the shelves (same glass style): kind 0 jar, 1 bottle, 2 beaker, 3 round flask
export const Glassware: React.FC<{ x: number; y: number; s: number; kind: number; c?: string }> = ({ x, y, s, kind, c = "#9CC59A" }) => {
  const L = lw(s);
  const d = ["M-26 -70 H 26 V -6 Q 26 0 20 0 H -20 Q -26 0 -26 -6 Z", "M-8 -96 V -76 Q -26 -70 -26 -52 V -4 Q -26 0 -20 0 H 20 Q 26 0 26 -4 V -52 Q 26 -70 8 -76 V -96 Z",
    "M-30 -64 L -26 -4 Q -26 0 -20 0 H 20 Q 26 0 26 -4 L 30 -64 Z", "M-8 -100 V -70 Q -40 -62 -40 -32 Q -40 0 0 0 Q 40 0 40 -32 Q 40 -62 8 -70 V -100 Z"][kind % 4];
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={d} fill={GLASS} opacity={0.5} /><g opacity={0.8}><path d={d} fill={c} transform="scale(1 0.55)" /></g>
    <path d={d} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    <path d={kind % 4 === 1 ? "M-16 -60 V -14" : "M-14 -54 V -14"} stroke="#fff" strokeWidth={L} strokeLinecap="round" opacity={0.7} />
    {kind % 4 === 0 && <rect x={-30} y={-80} width={60} height={12} rx={4} fill={WOOD_D} stroke={INK} strokeWidth={L} />}
  </g>;
};

// wall shelf with brackets; children drawn standing on it (y = shelf top)
export const Shelf: React.FC<{ x: number; y: number; w: number; s: number; children?: React.ReactNode }> = ({ x, y, w, s, children }) => {
  const L = lw(s) * s; // already in world units
  return <g>
    {children}
    <rect x={x} y={y} width={w} height={22 * s} rx={3} fill={WOOD} stroke={INK} strokeWidth={L} />
    <path d={`M${x + 4 * s} ${y + 6 * s} H ${x + w - 4 * s}`} stroke="#fff" strokeWidth={3} opacity={0.2} />
    {[0.12, 0.88].map((k) => <path key={k} d={`M${x + w * k} ${y + 22 * s} v ${46 * s} l ${28 * s} ${-46 * s} Z`} fill={WOOD_D} stroke={INK} strokeWidth={L} strokeLinejoin="round" />)}
  </g>;
};

// wooden step ladder: foot at (x, y), height h (world px), leaning by lean degrees
export const Ladder: React.FC<{ x: number; y: number; h: number; s: number; lean?: number }> = ({ x, y, h, s, lean = 8 }) => {
  const w = 120 * s, n = Math.floor(h / (70 * s));
  return <g transform={`translate(${x} ${y}) rotate(${lean})`}>
    {[0, w].map((xx) => <rect key={xx} x={xx - 9 * s} y={-h} width={18 * s} height={h} rx={5} fill={WOOD} stroke={INK} strokeWidth={LW} />)}
    {Array.from({ length: n }).map((_, i) => <rect key={i} x={0} y={-(i + 1) * 70 * s} width={w} height={14 * s} rx={4} fill={shadeOf(WOOD, 1.08)} stroke={INK} strokeWidth={LW} />)}
  </g>;
};

// ---------- THE LAB (one room, used in every lab shot). Floor at y = 1720. Hero shelf top at y = 640, hero spot x = 300 ----------
export const LAB_FLOOR = 1720, SHELF_Y = 640, HERO_X = 300;
export const EiffelSil: React.FC<{ x: number; y: number; h: number; c: string }> = ({ x, y, h, c }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 400})`} fill={c}>
    <path d="M-6 -400 L 6 -400 L 14 -300 L 30 -200 L 48 -110 L 90 0 L 56 0 Q 0 -70 -56 0 L -90 0 L -48 -110 L -30 -200 L -14 -300 Z" />
    <rect x={-40} y={-206} width={80} height={10} /><rect x={-60} y={-116} width={120} height={12} />
  </g>
);
export const LabRoom: React.FC<{ t: number; id: string; hero?: boolean; heroCrack?: number; win?: "dawn" | "day" | "night" }> = ({ t, id, hero = false, heroCrack = 0, win = "day" }) => {
  const sky = { dawn: ["#F2B48A", "#F7D9B0"], day: ["#A9C9DD", "#E3EDEF"], night: ["#1D2B4A", "#34466B"] }[win];
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={2800} fill={WALL} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-300 + i * 160} -400 V 1250`} stroke={shadeOf(WALL, 0.9)} strokeWidth={6} />)}
      {/* window: Paris roofs + the tower */}
      <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
      <rect x={600} y={360} width={400} height={640} fill={`url(#${id}-sky)`} />
      <EiffelSil x={860} y={900} h={430} c={win === "night" ? "#0E1626" : "#7F8FA3"} />
      <path d="M600 1000 V 900 L 640 870 L 700 870 L 720 900 V 850 H 760 V 905 L 800 880 L 880 880 L 920 910 V 870 H 950 V 920 L 1000 900 V 1000 Z" fill={win === "night" ? "#0B1220" : "#5E6B7A"} />
      <rect x={600} y={360} width={400} height={640} fill="none" stroke={WOOD_D} strokeWidth={22} />
      <path d="M800 360 V 1000 M 600 660 H 1000" stroke={WOOD_D} strokeWidth={14} />
      <rect x={580} y={995} width={440} height={30} fill={WOOD} stroke={INK} strokeWidth={LW} />
      {/* gas lamp */}
      <g transform="translate(480 520)"><path d="M0 0 H -40 V 30" fill="none" stroke={BRASS} strokeWidth={8} /><path d="M-60 30 H -20 L -26 80 H -54 Z" fill="#FFF0C0" stroke={INK} strokeWidth={LW} /></g>
      {/* shelves left */}
      <Shelf x={60} y={SHELF_Y} w={460} s={1}>
        <Glassware x={130} y={SHELF_Y} s={1} kind={0} c="#B98A5A" /><Glassware x={220} y={SHELF_Y} s={1} kind={1} c="#8FB58C" />
        {hero && <Flask x={HERO_X + 40} y={SHELF_Y} s={1} id={`${id}-hf`} crack={heroCrack} />}<Glassware x={430} y={SHELF_Y} s={1} kind={3} c="#C96F6F" />
      </Shelf>
      <Shelf x={60} y={SHELF_Y + 240} w={460} s={1}>
        <Glassware x={120} y={SHELF_Y + 240} s={1} kind={2} c="#9CB8D8" /><Glassware x={210} y={SHELF_Y + 240} s={1} kind={0} c="#D9C27A" /><Glassware x={300} y={SHELF_Y + 240} s={1} kind={1} c="#B98A5A" /><Glassware x={400} y={SHELF_Y + 240} s={1} kind={2} c="#8FB58C" />
      </Shelf>
      {/* wainscot + floor */}
      <rect x={-400} y={1250} width={1900} height={470} fill={WOOD_D} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-340 + i * 200} y={1290} width={160} height={380} rx={6} fill="none" stroke={shadeOf(WOOD_D, 0.8)} strokeWidth={6} />)}
      <rect x={-400} y={LAB_FLOOR} width={1900} height={800} fill="#4A3324" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400 ${LAB_FLOOR + 40 + i * i * 22} H 1500`} stroke="#3A281C" strokeWidth={5} />)}
      <path d={`M-400 ${LAB_FLOOR} H 1500`} stroke={INK} strokeWidth={LW} />
      {/* bench under the window */}
      <g transform="translate(560 1420)"><rect x={0} y={0} width={500} height={34} fill={WOOD} stroke={INK} strokeWidth={LW} />
        <rect x={20} y={34} width={30} height={266} fill={WOOD_D} stroke={INK} strokeWidth={LW} /><rect x={450} y={34} width={30} height={266} fill={WOOD_D} stroke={INK} strokeWidth={LW} />
        <Glassware x={110} y={0} s={1} kind={2} c="#E9B949" /><Glassware x={210} y={0} s={1} kind={3} c="#9CB8D8" />
        <g transform="translate(360 0)"><rect x={-40} y={-10} width={80} height={10} fill={INK} /><path d="M0 -10 V -230 M0 -170 H 50" stroke={INK} strokeWidth={8} /><circle cx={50} cy={-150} r={20} fill="none" stroke={INK} strokeWidth={6} /></g></g>
      <ellipse cx={440} cy={580} rx={190} ry={150} fill="#FFE7A8" opacity={0.12 + 0.02 * Math.sin(t * 0.2)} />
    </g>
  );
};

// ---------- the artist + the composer ----------
export const Easel: React.FC<{ x: number; y: number; s: number; paint?: number }> = ({ x, y, s, paint = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 L -10 -420 M70 0 L 10 -420 M0 -420 L 0 20" stroke={WOOD} strokeWidth={14} strokeLinecap="round" />
    <rect x={-120} y={-400} width={240} height={190} fill="#FBF6EA" stroke={INK} strokeWidth={lw(s)} />
    {/* an Art Deco pattern (he became a famous Art Deco designer): fans and sunrays */}
    <g opacity={paint}><rect x={-110} y={-390} width={220} height={170} fill="#1F4E5A" />
      {[-1, 0, 1].map((k) => <g key={k} transform={`translate(${k * 74} -220)`}>{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M0 0 L ${Math.cos(Math.PI + (i + 0.5) * (Math.PI / 5)) * 40} ${Math.sin(Math.PI + (i + 0.5) * (Math.PI / 5)) * 40}`} stroke={i % 2 ? BRASS : "#E9C9A0"} strokeWidth={6} />)}
        <circle r={12} fill={BRASS} /></g>)}
      <path d="M-110 -330 Q -60 -380 0 -330 Q 60 -280 110 -330" fill="none" stroke="#E07A5F" strokeWidth={8} /></g>
    <rect x={-130} y={-212} width={260} height={16} fill={WOOD_D} stroke={INK} strokeWidth={lw(s)} />
  </g>
);
export const Piano: React.FC<{ x: number; y: number; s: number; press?: number }> = ({ x, y, s, press = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-430} width={460} height={430} rx={10} fill="#2B1E18" stroke={INK} strokeWidth={lw(s)} />
    <rect x={-210} y={-410} width={420} height={150} rx={6} fill="#3A2A20" /><path d="M-180 -330 Q 0 -380 180 -330" fill="none" stroke={BRASS} strokeWidth={5} />
    <rect x={-250} y={-250} width={500} height={60} fill="#FBF6EA" stroke={INK} strokeWidth={lw(s)} />
    {Array.from({ length: 21 }).map((_, i) => <rect key={i} x={-250 + i * (500 / 21)} y={-250} width={500 / 21} height={60} fill={i === press ? "#D8CFB8" : "none"} stroke={INK} strokeWidth={2} />)}
    {Array.from({ length: 21 }).map((_, i) => [1, 2, 4, 5, 6].includes(i % 7) ? <rect key={`b${i}`} x={-250 + i * (500 / 21) - 7} y={-250} width={14} height={34} fill={INK} /> : null)}
    <rect x={-250} y={-190} width={500} height={24} fill="#2B1E18" stroke={INK} strokeWidth={lw(s)} />
    {[-200, 200].map((xx) => <rect key={xx} x={xx - 14} y={-166} width={28} height={166} fill="#2B1E18" stroke={INK} strokeWidth={lw(s)} />)}
  </g>
);

// ---------- glass for tests: a pane in a wooden stand. Origin = pane centre ----------
// laminated: the cracks stay; plain: tau > 0 flies the same pieces apart
export const Pane: React.FC<{ x: number; y: number; w: number; h: number; id: string; crack?: number; tau?: number; seed?: number; ix?: number; iy?: number; laminated?: boolean; stand?: boolean }> =
  ({ x, y, w, h, id, crack = 0, tau = 0, seed = 3, ix = 0, iy = 0, laminated = true, stand = true }) => {
  const box: [number, number, number, number] = [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
  return (
    <g>
      <defs><clipPath id={`${id}-pc`}><rect x={box[0]} y={box[1]} width={w} height={h} /></clipPath></defs>
      {stand && <g><rect x={x - w / 2 - 34} y={box[1] - 20} width={24} height={h + 120} rx={5} fill={WOOD} stroke={INK} strokeWidth={LW} /><rect x={x + w / 2 + 10} y={box[1] - 20} width={24} height={h + 120} rx={5} fill={WOOD} stroke={INK} strokeWidth={LW} />
        <rect x={x - w / 2 - 60} y={box[3] + 90} width={w + 120} height={26} rx={6} fill={WOOD_D} stroke={INK} strokeWidth={LW} /></g>}
      {tau <= 0 ? <g>
        <rect x={box[0]} y={box[1]} width={w} height={h} fill={GLASS} opacity={0.5} />
        {laminated && <rect x={box[0]} y={box[1]} width={w} height={h} fill={AMBER} opacity={0.12} />}
        <CrackWeb x={x + ix} y={y + iy} r={Math.max(w, h) * 0.62} k={crack} seed={seed} clip={`${id}-pc`} />
        <path d={`M${box[0] + 30} ${box[1] + 40} L ${box[0] + 90} ${box[1] + 20} M${box[0] + 30} ${box[1] + 90} L ${box[0] + 150} ${box[1] + 30}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        <rect x={box[0]} y={box[1]} width={w} height={h} fill="none" stroke={INK} strokeWidth={LW} />
      </g> : <Shatter x={x + ix} y={y + iy} r={Math.max(w, h) * 0.62} tau={tau} seed={seed} box={box} />}
      {stand && <g>{[box[0] - 22, box[2] + 22].map((xx) => <rect key={xx} x={xx - 12} y={box[1] - 6} width={24} height={h + 12} fill="none" />)}</g>}
    </g>
  );
};

// exploded glass / celluloid / glass sandwich (3/4 view). k = 0 apart, 1 pressed together. Origin = centre of the middle sheet
export const LayerStack: React.FC<{ x: number; y: number; s: number; k: number; labels?: number }> = ({ x, y, s, k, labels = 0 }) => {
  const gap = (1 - k) * 120 + 14;
  const sheet = (dy: number, c: string, op: number, key: string, txt: string) => <g key={key} transform={`translate(0 ${dy})`}>
    <path d="M-220 0 L 60 -90 L 240 -10 L -40 80 Z" fill={c} opacity={op} stroke={INK} strokeWidth={lw(s)} strokeLinejoin="round" />
    <path d="M-40 80 L 240 -10 L 240 2 L -40 92 L -220 12 L -220 0" fill={shadeOf(c === GLASS ? GLASS_D : c, 0.9)} opacity={op} stroke={INK} strokeWidth={lw(s)} strokeLinejoin="round" />
    <path d="M-150 0 L 20 -56" stroke="#fff" strokeWidth={lw(s) * 1.4} strokeLinecap="round" opacity={0.7} />
    {labels > 0 && <g opacity={labels}><path d="M240 -4 H 300" stroke={INK} strokeWidth={lw(s) * 0.8} /><Tx x={310} y={6} size={30} a="start" w={900} c={INK}>{txt}</Tx></g>}
  </g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{sheet(gap, GLASS, 0.75, "b", "GLASS")}{sheet(0, AMBER, 0.85, "m", "PLASTIC")}{sheet(-gap, GLASS, 0.75, "t", "GLASS")}</g>;
};

// screw press: the top plate comes down with k (0 up, 1 pressed), the wheel turns
export const Press: React.FC<{ x: number; y: number; s: number; k: number; children?: React.ReactNode }> = ({ x, y, s, k, children }) => {
  const py = -300 + k * 150, L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-20} width={600} height={40} rx={6} fill="#4A4F57" stroke={INK} strokeWidth={L} />
    {[-270, 270].map((xx) => <rect key={xx} x={xx - 20} y={-560} width={40} height={560} fill="#5A616B" stroke={INK} strokeWidth={L} />)}
    <rect x={-300} y={-600} width={600} height={60} rx={8} fill="#4A4F57" stroke={INK} strokeWidth={L} />
    <rect x={-12} y={-560} width={24} height={py + 560} fill="#8A8F96" stroke={INK} strokeWidth={L} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-12 ${-540 + i * 26 + (k * 40) % 26} L 12 ${-530 + i * 26 + (k * 40) % 26}`} stroke={INK} strokeWidth={L * 0.6} opacity={0.6} />)}
    <g transform={`translate(0 -640) scale(${Math.cos(k * 12)} 1)`}><ellipse rx={140} ry={20} fill="none" stroke={BRASS} strokeWidth={14} /><path d="M-140 0 H 140" stroke={BRASS} strokeWidth={10} /></g>
    <rect x={-6} y={-650} width={12} height={60} fill={BRASS} stroke={INK} strokeWidth={L} />
    {children}
    <rect x={-240} y={py} width={480} height={40} rx={6} fill="#6A717B" stroke={INK} strokeWidth={L} />
  </g>;
};

// hammer held in a hand: origin = grip, head points along +x then up (rot to swing)
export const Hammer: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}><rect x={-14} y={-150} width={20} height={190} rx={8} fill={WOOD} stroke={INK} strokeWidth={LW / s} />
    <rect x={-50} y={-190} width={100} height={48} rx={8} fill="#5A616B" stroke={INK} strokeWidth={LW / s} /><path d="M-40 -180 H 30" stroke="#fff" strokeWidth={5} opacity={0.35} strokeLinecap="round" /></g>
);

// a newspaper page; picture = whatever is passed as children, drawn in a 560 x 420 box at (-280, -60)
export const Newspaper: React.FC<{ x: number; y: number; s: number; rot?: number; id: string; children?: React.ReactNode }> = ({ x, y, s, rot = 0, id, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-430} width={660} height={900} fill="#EFE7D2" stroke={INK} strokeWidth={lw(s)} />
    <Tx x={0} y={-350} size={64} w={900} ls={2}>PARIS JOURNAL</Tx>
    <path d="M-300 -330 H 300 M-300 -318 H 300" stroke={INK} strokeWidth={3} />
    <Tx x={0} y={-250} size={58} w={900}>MOTOR-CAR SMASH</Tx>
    <Tx x={0} y={-190} size={32} w={700}>TWO LADIES BADLY CUT BY FLYING GLASS</Tx>
    <defs><clipPath id={`${id}-np`}><rect x={-280} y={-150} width={560} height={420} /></clipPath></defs>
    <rect x={-280} y={-150} width={560} height={420} fill="#D9CFB6" />
    <g clipPath={`url(#${id}-np)`}>{children}</g>
    <rect x={-280} y={-150} width={560} height={420} fill="none" stroke={INK} strokeWidth={lw(s)} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-300 + (i % 2) * 320} ${300 + Math.floor(i / 2) * 40} h ${280 - (i % 3) * 30}`} stroke={INK} strokeWidth={8} opacity={0.25} />)}
  </g>
);

// ---------- cars (side view, facing right). Origin = ground under the middle; ----------
const Wheel: React.FC<{ x: number; y: number; r: number; spin: number; spokes?: boolean; s: number }> = ({ x, y, r, spin, spokes = true, s }) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}><circle r={r} fill="#2A2420" stroke={INK} strokeWidth={lw(s)} /><circle r={r * 0.72} fill={spokes ? "#C9A24A" : "#8A8F96"} stroke={INK} strokeWidth={lw(s) * 0.8} />
    {spokes ? Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M0 0 L ${Math.cos(i * 0.628) * r * 0.7} ${Math.sin(i * 0.628) * r * 0.7}`} stroke="#5A3E2A" strokeWidth={4} />) : <circle r={r * 0.3} fill="#5A616B" />}
    <circle r={r * 0.16} fill={INK} /></g>
);
// 1905 open tourer. seats: children drawn BEHIND the body (people from the waist up); the windscreen pane is at local
// x 120..150, y -330..-170 (upright, in a brass frame). crack/tau act on it (tau > 0 = it bursts, pieces fly backwards).
export const CAR05_SCREEN = { x: 132, y: -250, w: 26, h: 170 };
export const Car1905: React.FC<{ x: number; y: number; s: number; spin?: number; crack?: number; tau?: number; children?: React.ReactNode; body?: string; bob?: number }> =
  ({ x, y, s, spin = 0, crack = 0, tau = 0, children, body = "#7A1F2B", bob = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(0 ${bob})`}>
      {children}
      <path d="M-300 -110 Q -310 -200 -250 -210 L -60 -210 Q -40 -250 0 -250 L 40 -250 Q 60 -210 120 -200 L 250 -180 Q 290 -170 290 -120 L 290 -100 L -300 -100 Z" fill={body} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M-280 -190 Q -200 -200 -80 -196" fill="none" stroke="#fff" strokeWidth={L * 1.2} opacity={0.3} strokeLinecap="round" />
      <rect x={150} y={-200} width={120} height={90} rx={10} fill={shadeOf(body, 0.85)} stroke={INK} strokeWidth={L} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${170 + i * 20} -190 V -120`} stroke={INK} strokeWidth={L * 0.6} opacity={0.5} />)}
      <g transform="translate(280 -170)"><circle r={22} fill={BRASS} stroke={INK} strokeWidth={L} /><circle r={13} fill="#FFF3C4" /></g>
      {/* windscreen */}
      <rect x={118} y={-338} width={10} height={176} fill={BRASS} stroke={INK} strokeWidth={L * 0.8} />
      {tau <= 0 ? <g><rect x={122} y={-330} width={26} height={160} fill={GLASS} opacity={0.7} stroke={INK} strokeWidth={L * 0.8} />
        <CrackWeb x={135} y={-270} r={110} k={crack} seed={11} lw={L * 0.6} sy={1} /></g>
        : <Shatter x={135} y={-270} r={110} tau={tau} seed={11} box={[122, -330, 148, -170]} power={1.2} dir={[-6, -2]} lw={L * 0.6} />}
      <path d="M-300 -100 H 290" stroke={INK} strokeWidth={L} />
    </g>
    <path d="M-330 -60 Q -280 -120 -200 -110 M140 -110 Q 220 -120 270 -60" fill="none" stroke={INK} strokeWidth={L * 2.4} strokeLinecap="round" />
    <Wheel x={-210} y={-75} r={75} spin={spin} s={s} /><Wheel x={200} y={-75} r={75} spin={spin} s={s} />
  </g>;
};
// 1930 saloon (closed car with a sloped laminated windscreen that glints)
export const Car1930: React.FC<{ x: number; y: number; s: number; spin?: number; body?: string; glint?: number }> = ({ x, y, s, spin = 0, body = "#2F4F6F", glint = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-320 -90 Q -330 -170 -260 -180 L -180 -190 L -140 -330 L 80 -330 L 140 -200 L 280 -180 Q 330 -170 330 -110 L 330 -90 Z" fill={body} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    <path d="M-120 -310 L 60 -310 L 108 -205 L -150 -205 Z" fill={GLASS} opacity={0.75} stroke={INK} strokeWidth={L} />
    <path d="M-20 -310 V -205" stroke={INK} strokeWidth={L} />
    <path d="M70 -306 L 118 -205" stroke="#fff" strokeWidth={L * 3} opacity={0.35 + glint * 0.6} strokeLinecap="round" />
    <path d="M-300 -150 H 300" stroke={shadeOf(body, 0.7)} strokeWidth={L * 1.5} />
    <g transform="translate(320 -140)"><circle r={20} fill={BRASS} stroke={INK} strokeWidth={L} /><circle r={11} fill="#FFF3C4" /></g>
    <Wheel x={-200} y={-70} r={70} spin={spin} spokes={false} s={s} /><Wheel x={210} y={-70} r={70} spin={spin} spokes={false} s={s} />
  </g>;
};
// a modern car, side view
export const CarModern: React.FC<{ x: number; y: number; s: number; spin?: number; body?: string; flip?: boolean }> = ({ x, y, s, spin = 0, body = "#D7263D", flip }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-330 -70 Q -340 -140 -280 -150 L -170 -160 Q -100 -250 20 -250 Q 110 -250 170 -170 L 290 -150 Q 340 -140 340 -90 L 340 -70 Z" fill={body} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    <path d="M-150 -162 Q -90 -232 10 -232 L 20 -162 Z M40 -162 L 34 -232 Q 110 -230 150 -168 Z" fill="#2A3440" stroke={INK} strokeWidth={L} />
    <path d="M-100 -215 Q -60 -228 -20 -228" stroke="#fff" strokeWidth={L * 1.6} opacity={0.4} strokeLinecap="round" fill="none" />
    <Wheel x={-210} y={-62} r={62} spin={spin} spokes={false} s={s} /><Wheel x={220} y={-62} r={62} spin={spin} spokes={false} s={s} />
  </g>;
};

// ---------- the driver's view through a modern windscreen (full frame). crack k grows from (ix, iy) ----------
export const WINDSHIELD = "M60 360 Q 540 250 1020 360 L 1080 1230 Q 540 1150 0 1230 Z";
export const DriverView: React.FC<{ t: number; id: string; crack?: number; ix?: number; iy?: number; road?: number; truck?: number }> = ({ t, id, crack = 0, ix = 600, iy = 760, road = 0, truck = 1 }) => (
  <g>
    <defs><clipPath id={`${id}-ws`}><path d={WINDSHIELD} /></clipPath><linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FB8D8" /><stop offset="1" stopColor="#E8EEF0" /></linearGradient></defs>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#1E2228" />
    <g clipPath={`url(#${id}-ws)`}>
      <rect x={0} y={200} width={1080} height={1100} fill={`url(#${id}-sk)`} />
      <path d="M0 960 Q 300 900 540 920 Q 800 900 1080 950 V 1300 H 0 Z" fill="#7C9A6A" />
      <path d="M380 1300 L 520 930 L 560 930 L 700 1300 Z" fill="#5A5F66" />
      {Array.from({ length: 5 }).map((_, i) => { const k = ((i / 5 + road) % 1), y0 = 930 + k * k * 380, w = 2 + k * 14; return <rect key={i} x={540 - w / 2} y={y0} width={w} height={10 + k * 40} fill="#F4EEDF" />; })}
      {truck > 0 && <g transform={`translate(540 ${880}) scale(${0.55 * truck})`}><rect x={-160} y={-200} width={320} height={200} fill="#D9D2C3" stroke={INK} strokeWidth={8} /><rect x={-140} y={-170} width={280} height={60} fill="#C8402E" /><circle cx={-110} cy={10} r={30} fill={INK} /><circle cx={110} cy={10} r={30} fill={INK} /></g>}
      <rect x={0} y={200} width={1080} height={1100} fill={GLASS} opacity={0.12} />
      <CrackWeb x={ix} y={iy} r={340} k={crack} seed={21} lw={4} />
      <path d="M140 420 Q 300 380 420 380" stroke="#fff" strokeWidth={14} opacity={0.22} strokeLinecap="round" fill="none" />
    </g>
    <path d={WINDSHIELD} fill="none" stroke="#111" strokeWidth={34} />
    {/* dashboard + wheel */}
    <path d="M-300 1200 Q 540 1110 1380 1200 V 2300 H -300 Z" fill="#2A2E35" />
    <path d="M-300 1200 Q 540 1110 1380 1200" fill="none" stroke="#3E444D" strokeWidth={16} />
    <g transform="translate(330 1560)"><circle r={300} fill="none" stroke="#15181C" strokeWidth={56} /><path d="M-280 40 Q 0 120 280 40 M0 90 V 290" stroke="#15181C" strokeWidth={46} fill="none" /><circle r={70} fill="#2A2E35" stroke="#15181C" strokeWidth={14} /></g>
    <g transform="translate(860 360)"><rect x={-110} y={-30} width={220} height={60} rx={12} fill="#15181C" /><rect x={-100} y={-22} width={200} height={44} rx={8} fill="#5A6E80" /></g>
  </g>
);

// ---------- WWI trench at dusk ----------
export const Trench: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M-400 1050 Q 0 1000 540 1040 Q 1000 1000 1500 1050 V 2400 H -400 Z" fill="#5E5040" />
    {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${-200 + i * 220} ${1040 - (i % 2) * 20})`}><path d="M0 0 V -120 M-10 -60 L 90 -70" stroke="#3A3026" strokeWidth={10} />
      <path d="M0 -100 q 25 -18 50 0 t 50 0 t 50 0 t 50 0" fill="none" stroke="#3A3026" strokeWidth={4} /></g>)}
    {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-300 + i * 120} cy={1300 + (i % 2) * 40} rx={80} ry={40} fill="#9A8A6A" stroke={INK} strokeWidth={LW} />)}
    {Array.from({ length: 14 }).map((_, i) => <ellipse key={`u${i}`} cx={-240 + i * 120} cy={1250} rx={80} ry={40} fill="#A99A78" stroke={INK} strokeWidth={LW} />)}
    <rect x={-400} y={1330} width={1900} height={1100} fill="#4A3E30" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-380 + i * 160} y={1340} width={24} height={700} fill="#5A4A36" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400 ${1700 + i * 26} H 1500`} stroke="#3A3026" strokeWidth={4} opacity={0.5} />)}
  </g>
);

// ---------- 1930 London: Big Ben + Westminster silhouette ----------
export const Westminster: React.FC<{ c?: string }> = ({ c = "#4A4058" }) => (
  <g fill={c}>
    <path d="M700 1100 V 520 L 740 470 V 380 L 760 330 L 780 380 V 470 L 820 520 V 1100 Z" />
    <circle cx={760} cy={560} r={34} fill="#F7D9A0" stroke={c} strokeWidth={8} />
    <path d="M760 560 V 536 M760 560 L 776 566" stroke={c} strokeWidth={5} />
    <path d="M-300 1100 V 820 H -200 V 760 H -120 V 820 H 0 V 720 L 40 680 L 80 720 V 820 H 200 V 760 H 300 V 820 H 420 V 700 L 460 650 L 500 700 V 820 H 700 V 1100 Z" />
    {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={-280 + i * 44} y={850} width={16} height={60} fill="#F7D9A0" opacity={0.5} />)}
    <rect x={-400} y={1100} width={1900} height={1300} fill="#3A3448" />
  </g>
);
export const Gavel: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}><rect x={-10} y={-20} width={20} height={200} rx={8} fill={WOOD} stroke={INK} strokeWidth={LW / s} />
    <rect x={-70} y={-70} width={140} height={60} rx={14} fill={WOOD_D} stroke={INK} strokeWidth={LW / s} /><rect x={-74} y={-60} width={16} height={40} fill={BRASS} /><rect x={58} y={-60} width={16} height={40} fill={BRASS} /></g>
);

// aerial view of a town's roads full of cars; glints on every windscreen
export const AerialRoads: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#7C9A6A" />
    {[300, 900, 1500].map((y) => <rect key={y} x={-400} y={y} width={1900} height={160} fill="#5A5F66" />)}
    {[250, 800].map((x) => <rect key={x} x={x} y={-400} width={160} height={2800} fill="#5A5F66" />)}
    {[300, 900, 1500].map((y) => <path key={`m${y}`} d={`M-400 ${y + 80} H 1500`} stroke="#F4EEDF" strokeWidth={6} strokeDasharray="40 40" />)}
    {Array.from({ length: 14 }).map((_, i) => <rect key={`h${i}`} x={-300 + (i % 7) * 260} y={i < 7 ? 520 : 1140} width={160} height={200} rx={10} fill={["#C9B79A", "#B98A5A", "#9CB8D8"][i % 3]} stroke={INK} strokeWidth={LW} />)}
    {Array.from({ length: n }).map((_, i) => { const road = i % 5, dir = i % 2 ? 1 : -1, sp = 3 + rnd(i) * 3;
      const vert = road >= 3, base = vert ? [250, 800][road - 3] : [300, 900, 1500][road];
      const pos = ((rnd(i + 3) * 2400 + dir * t * sp) % 2400 + 2400) % 2400 - 400, lane = dir > 0 ? 40 : 120;
      const x = vert ? base + lane : pos, y = vert ? pos : base + lane;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${vert ? 90 : 0})`}><rect x={-44} y={-22} width={88} height={44} rx={12} fill={["#D7263D", "#F2B705", "#2F4F8F", "#F4EEDF", "#3A3A44"][i % 5]} stroke={INK} strokeWidth={4} />
        <rect x={dir > 0 ? 8 : -24} y={-16} width={16} height={32} rx={4} fill="#BFE0EA" /><circle cx={dir > 0 ? 16 : -16} cy={-8} r={4 + 3 * Math.max(0, Math.sin(t * 0.2 + i))} fill="#fff" /></g>; })}
  </g>
);
