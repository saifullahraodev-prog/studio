// The Ship Guy: scene templates for "Napoleon Surrendered to THIS Ship" (HMS Bellerophon 1815, video #6).
// Same rules as templates3/5: full 1920x1080 frame from (t, d, p, w), frame-driven only. Age-of-sail kit = sail.tsx.
// The Ship Guy appears INSIDE the story as a time-traveller (orange vest, hard hat). Quiet beats (crowd calm, farewell,
// candle) have no gags. Captions are drawn by Video.tsx at the top (keep y < 150 free of important art).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H, Sea, Sky, Smoke, Flames, Boom } from "./art";
import { FACES, IDLE, POSES, breathe, walk } from "./guy";
import type { Pose, Outfit } from "./guy";
import { fontFamily, ramp, Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, T3, clamp01, pop, txt } from "./templates3";
import { NightSky, rnd } from "./templates5";
import { Flag, GOLD, Mini, OCHRE, RowBoat, SAIL, SailShip, SternView, TopBoat, TopShip, WOOD, WOOD_D } from "./sail";

const YEL = "#ffd23f", RED = "#e8352b", PAPER = "#f3f1ea", PARCH = "#efe2bf", PARCH_D = "#d9c697", SEA_OLD = "#a9c4c6";
const O = (w = 4) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const Sc: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => <AbsoluteFill style={bg ? { background: bg } : undefined}><Svg>{children}</Svg></AbsoluteFill>;
const ease = (k: number) => k * k * (3 - 2 * k);
const NAPHAND: Pose = { ...IDLE, armR: [-8, -118], armL: [10, 6] }; // hand tucked in the waistcoat

/** a person: Ship Guy act `a` in an outfit */
const Per: React.FC<{ o?: Outfit; a?: string; x: number; y: number; s?: number; t: number; id: string; flip?: boolean; w?: number[][]; pose?: Pose; face?: any; extra?: any }> = ({ o = "ship", a = "talk", x, y, s = 0.5, t, id, flip, w, pose, face, extra }) => (
  <Actor a={a} t={t} x={x} y={y} s={s} flip={flip} w={w} id={id} outfit={o} over={{ ...(pose ? { pose: breathe(pose, t, id.length) } : {}), ...(face ? { face } : {}), ...(extra ?? {}) }} />
);
const Nap: React.FC<{ x: number; y: number; s?: number; t: number; id?: string; flip?: boolean; a?: string; pose?: Pose; face?: any; extra?: any; w?: number[][] }> = ({ id = "nap", pose, a, face, ...r }) =>
  <Per o="napoleon" a={a ?? "talk"} id={id} pose={a ? pose : pose ?? NAPHAND} face={face ?? (a ? undefined : FACES.confident)} {...r} />;

// ------------------------------------------------------------------ backgrounds
const SeaBG: React.FC<{ t: number; mood?: "day" | "dusk" | "night" | "grey"; hz?: number }> = ({ t, mood = "day", hz = 640 }) => (
  <g>{mood === "night" ? <NightSky t={t} /> : <Sky mood={mood} horizon={hz} />}<Sea mood={mood} t={t} horizon={hz} /></g>
);
const Paper: React.FC = () => (
  <g><rect width={W} height={H} fill={PAPER} />{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 30) * H} r={30 + rnd(i + 5) * 70} fill="#e9e5d8" opacity={0.6} />)}</g>
);
/** French port town on the left/right edge (Rochefort): quay, houses, church, a fort tower */
const Town: React.FC<{ x: number; y: number; s?: number; night?: boolean; flip?: boolean }> = ({ x, y, s = 1, night, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-40} y={-30} width={760} height={80} fill={night ? "#2a2f3a" : "#c9bda0"} {...O(4)} />
    {Array.from({ length: 9 }).map((_, i) => {
      const hx = i * 80, hh = 120 + rnd(i) * 90;
      return <g key={i}>
        <rect x={hx} y={-30 - hh} width={74} height={hh} fill={night ? "#323a4a" : ["#e8dcc0", "#d9c9a6", "#efe6d0"][i % 3]} {...O(3)} />
        <path d={`M${hx - 6} ${-30 - hh} L ${hx + 37} ${-30 - hh - 40} L ${hx + 80} ${-30 - hh} Z`} fill={night ? "#262c38" : "#b5523a"} {...O(3)} />
        {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={hx + 12 + c * 30} y={-30 - hh + 20 + r * 44} width={18} height={24} fill={night ? (rnd(i * 4 + r * 2 + c) > 0.45 ? "#ffd27a" : "#1c2230") : "#6f8796"} {...O(1.5)} />))}
      </g>;
    })}
    <rect x={720} y={-330} width={70} height={300} fill={night ? "#2c3341" : "#d9cfb8"} {...O(3)} />
    <path d="M712 -330 L 755 -430 L 798 -330 Z" fill={night ? "#262c38" : "#7d8a96"} {...O(3)} />
  </g>
);
/** ship's deck seen from inboard: sky, rail, deck planks, a mast, a cannon */
const Deck: React.FC<{ t: number; mood?: "day" | "dusk" | "night" | "grey"; mast?: boolean; cannon?: boolean; sea?: boolean }> = ({ t, mood = "day", mast = true, cannon = true, sea = true }) => (
  <g>
    <SeaBG t={t} mood={mood} hz={560} />
    {!sea && <rect y={0} width={W} height={H} fill="#cfdde6" />}
    <rect x={0} y={600} width={W} height={150} fill="#5b4630" {...O(4)} />
    <rect x={0} y={590} width={W} height={22} fill="#7a5c3c" {...O(4)} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 170 + 30} y={612} width={8} height={138} fill="#4a3826" />)}
    <path d="M0 750 L 1920 750 L 1920 1080 L 0 1080 Z" fill="#c8a679" />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={760 + i * 34 + i * i * 1.2} x2={W} y2={760 + i * 34 + i * i * 1.2} stroke="#a8875e" strokeWidth={3} />)}
    <line x1={0} y1={750} x2={W} y2={750} {...O(5)} />
    {mast && <g><rect x={1540} y={0} width={70} height={760} fill={WOOD} {...O(4)} /><rect x={1546} y={0} width={14} height={760} fill="#fff" opacity={0.15} />
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((j) => <line key={`${sd}${j}`} x1={1575 + sd * (90 + j * 40)} y1={600} x2={1575 + sd * 20} y2={0} stroke={INK} strokeWidth={3} opacity={0.6} />))}</g>}
    {cannon && <g transform="translate(260 760)"><rect x={-90} y={-70} width={190} height={50} rx={22} fill="#2a2a2e" {...O(4)} /><rect x={-70} y={-30} width={150} height={30} fill="#6a4a2a" {...O(3)} /><circle cx={-40} cy={4} r={20} fill="#4a3420" {...O(3)} /><circle cx={50} cy={4} r={20} fill="#4a3420" {...O(3)} /></g>}
  </g>
);
/** the great cabin: panels, stern windows over the sea, a lantern */
const Cabin: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <g>
    <rect width={W} height={H} fill="#7a5532" />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={60 + i * 230} y={560} width={190} height={280} rx={8} fill="#8a6440" {...O(3)} />)}
    <rect x={0} y={90} width={W} height={420} fill="#5b3d22" {...O(4)} />
    {Array.from({ length: 7 }).map((_, i) => <g key={i}>
      <rect x={110 + i * 250} y={130} width={200} height={330} fill={night ? "#1d3157" : "#9cc3dc"} {...O(4)} />
      {!night && <rect x={110 + i * 250} y={330} width={200} height={130} fill="#3f86b0" />}
      {night && <circle cx={210 + i * 250} cy={200} r={3} fill="#fff" />}
      <line x1={210 + i * 250} y1={130} x2={210 + i * 250} y2={460} stroke={INK} strokeWidth={4} /><line x1={110 + i * 250} y1={295} x2={310 + i * 250} y2={295} stroke={INK} strokeWidth={4} />
    </g>)}
    <rect y={860} width={W} height={220} fill="#5b3d22" />
    <g transform={`translate(960 70) rotate(${Math.sin(t * 0.05) * 4})`}><line x1={0} y1={0} x2={0} y2={60} {...O(3)} /><rect x={-24} y={60} width={48} height={60} rx={8} fill="#ffd27a" {...O(4)} /><circle cx={0} cy={90} r={70} fill="#ffd27a" opacity={0.18} /></g>
  </g>
);
const Chalk: React.FC<{ x?: number; y?: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x = 260, y = 170, w = 1400, h = 760, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={16} fill="#2f4a3a" stroke="#8a5a32" strokeWidth={22} />
    <rect x={x} y={y} width={w} height={h} rx={16} fill="none" {...O(5)} />
    <g transform={`translate(${x} ${y})`}>{children}</g>
  </g>
);
const ChalkTxt: React.FC<{ x: number; y: number; size: number; children: React.ReactNode; o?: number; color?: string }> = ({ x, y, size, children, o = 1, color = "#f2f2ea" }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} fill={color} opacity={o} textAnchor="middle">{children}</text>;
const BigX: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => (
  <g opacity={k > 0 ? 1 : 0}>
    <path d={`M${x - r} ${y - r} L ${x - r + 2 * r * clamp01(k * 2)} ${y - r + 2 * r * clamp01(k * 2)}`} stroke={RED} strokeWidth={26} strokeLinecap="round" />
    <path d={`M${x + r} ${y - r} L ${x + r - 2 * r * clamp01(k * 2 - 1)} ${y - r + 2 * r * clamp01(k * 2 - 1)}`} stroke={RED} strokeWidth={26} strokeLinecap="round" />
  </g>
);
const Barrel: React.FC<{ x: number; y: number; s?: number; tubes?: boolean; lid?: number; hat?: boolean; t?: number }> = ({ x, y, s = 1, tubes, lid = 0, hat, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {tubes && [-30, 30].map((dx, i) => <path key={i} d={`M${dx} -300 q ${dx * 0.4} -120 ${dx * 1.6} -200`} stroke="#9aa3ab" strokeWidth={14} fill="none" />)}
    <path d="M-120 -300 Q -150 -150 -120 0 L 120 0 Q 150 -150 120 -300 Z" fill="#a8743f" {...O(5)} />
    {[-70, -20, 30, 80].map((dx) => <path key={dx} d={`M${dx} -298 Q ${dx * 1.12} -150 ${dx} -2`} stroke="#8a5a30" strokeWidth={3} fill="none" />)}
    {[-260, -150, -40].map((yy) => <path key={yy} d={`M-136 ${yy} Q 0 ${yy + 14} 136 ${yy}`} stroke="#4a4a50" strokeWidth={14} fill="none" />)}
    {hat && lid > 0.3 && <path d={`M-90 -318 Q -40 ${-372 - 6 * Math.sin(t * 0.2)} 0 -386 Q 40 -372 90 -318 Q 0 -336 -90 -318 Z`} fill="#17171b" {...O(4)} />}
    <g transform={`translate(0 -300) rotate(${-lid * 70} 120 0) translate(0 ${-lid * 30})`}><ellipse cx={0} cy={0} rx={122} ry={22} fill="#8a5a30" {...O(4)} /></g>
  </g>
);
// ------------------------------------------------------------------ old-style Atlantic map
type LL = [number, number];
const pj = ([lon, lat]: LL): [number, number] => [(lon + 100) * 13.7, (65 - lat) * 9.8];
const pl = (pts: LL[]) => pts.map((q) => pj(q).join(",")).join(" ");
const NAM: LL[] = [[-100, 66], [-80, 63], [-65, 60], [-56, 52], [-60, 47], [-66, 44], [-70, 42], [-74, 40], [-76, 37], [-76, 35], [-80, 32], [-81, 30], [-80, 26], [-81, 25], [-83, 29], [-90, 30], [-97, 27], [-97, 22], [-92, 19], [-87, 21], [-88, 16], [-83, 10], [-79, 9], [-77, 8], [-80, 7], [-85, 10], [-100, 17]];
const SAM: LL[] = [[-77, 8], [-72, 12], [-63, 10], [-55, 6], [-50, 1], [-44, -2], [-35, -6], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-63, -41], [-65, -46], [-75, -46], [-73, -36], [-71, -25], [-70, -18], [-76, -14], [-81, -6], [-80, -1], [-78, 2]];
const EUR: LL[] = [[-10, 36], [-9, 43], [-2, 43.5], [-1.2, 46], [-4.5, 48.4], [-1.5, 49.7], [2, 51], [4, 51.6], [5, 53], [8.5, 53.6], [8.5, 57], [5, 58.5], [5, 62], [14, 67], [42, 67], [42, 36], [30, 36], [26, 38], [23, 36.5], [20, 39], [18, 40], [16, 40], [12, 44], [8, 44], [3, 42.5], [-2, 36.7], [-6, 36.2]];
const UK: LL[] = [[-5.7, 50], [1.5, 51], [1.7, 52.8], [0, 53.5], [-1.6, 55.5], [-3, 58.6], [-5, 58.5], [-6, 56.5], [-4.8, 54.8], [-3, 54], [-4.5, 53.3], [-5.2, 51.7], [-3, 51.4]];
const IRL: LL[] = [[-6, 52], [-6, 54.5], [-8, 55.2], [-10, 54], [-10, 51.6]];
const AFR: LL[] = [[-6, 35.8], [-10, 30], [-17, 21], [-17, 15], [-15, 11], [-8, 4.5], [0, 5.5], [8, 4.5], [9.5, 3], [9, -1], [12, -5], [13, -12], [12, -17], [15, -27], [18, -34.5], [20, -35], [26, -34], [31, -29.5], [35, -24], [40, -15], [42, -10], [42, 36], [32, 31], [25, 31.7], [20, 30.5], [15, 32], [11, 33.5], [10, 37], [3, 36.8], [0, 35.8]];
const GRL: LL[] = [[-56, 66], [-38, 66], [-40, 61], [-44, 60], [-50, 62]];
export const PLACES: Record<string, LL> = { rochefort: [-0.96, 45.94], plymouth: [-4.14, 50.37], helena: [-5.7, -15.95], newyork: [-74, 40.7], nile: [30.1, 31.3], trafalgar: [-6.2, 36.2], june: [-15, 47], waterloo: [4.4, 50.7], angola: [12.5, -15.9] };
const OldMap: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect width={W} height={H} fill={SEA_OLD} />
    {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${(i * 211) % 1900} ${(i * 397) % 1060} q 14 -6 28 0 t 28 0`} stroke="#8fb0b3" strokeWidth={3} fill="none" />)}
    {[NAM, SAM, EUR, AFR, GRL, UK, IRL].map((pp, i) => <polygon key={i} points={pl(pp)} fill={PARCH} stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
    {[NAM, SAM, EUR, AFR].map((pp, i) => <polygon key={`s${i}`} points={pl(pp)} fill="none" stroke={PARCH_D} strokeWidth={22} strokeLinejoin="round" opacity={0.5} transform="translate(0 0)" />)}
    {/* compass rose */}
    <g transform="translate(1050 760)" opacity={0.85}>
      <circle r={70} fill="none" stroke="#5b4a30" strokeWidth={3} />
      {[0, 90, 180, 270].map((a) => <path key={a} d="M0 -80 L 12 0 L 0 14 L -12 0 Z" fill={a === 0 ? "#b8432f" : "#5b4a30"} transform={`rotate(${a})`} />)}
      <text y={-92} textAnchor="middle" fontFamily="Georgia, serif" fontSize={30} fill="#5b4a30">N</text>
    </g>
    <rect x={8} y={8} width={W - 16} height={H - 16} fill="none" stroke="#5b4a30" strokeWidth={10} />
    {children}
  </g>
);
const Dot: React.FC<{ at: LL; label?: string; k?: number; dx?: number; dy?: number; color?: string }> = ({ at, label, k = 1, dx = 0, dy = -30, color = RED }) => {
  const [x, y] = pj(at);
  return <g opacity={k}><circle cx={x} cy={y} r={14} fill={color} {...O(4)} />{label && <T3 x={x + dx} y={y + dy} size={40}>{label}</T3>}</g>;
};
const MapRoute: React.FC<{ pts: LL[]; k: number; color?: string; ship?: boolean }> = ({ pts, k, color = RED, ship = true }) => {
  const P = pts.map(pj);
  const segs = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1]));
  const tot = segs.reduce((a, b) => a + b, 0);
  let left = tot * clamp01(k), acc: [number, number][] = [P[0]];
  for (let i = 0; i < segs.length && left > 0; i++) {
    const f = Math.min(1, left / segs[i]);
    acc.push([P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]);
    left -= segs[i];
  }
  const last = acc[acc.length - 1];
  return <g>
    <polyline points={acc.map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={9} strokeDasharray="22 14" strokeLinecap="round" />
    {ship && k > 0.02 && <g transform={`translate(${last[0]} ${last[1] - 6})`}><path d="M-22 0 L 22 0 L 14 12 L -14 12 Z" fill={WOOD} {...O(3)} /><path d="M0 0 V -40 M0 -36 Q 18 -24 0 -6" fill={SAIL} {...O(3)} /></g>}
  </g>;
};

// ================================================================== templates
const Port1815T: Tpl = ({ t, d, p, w }) => {
  const st = p.state ?? "night", night = st === "night" || st === "window";
  if (st === "window") return (
    <Sc bg="#14213a">
      <rect width={W} height={H} fill="#2a2f3a" />
      <rect x={560} y={140} width={800} height={760} fill="#0d1a33" {...O(8)} />
      <g><NightSky t={t} /></g>
      <rect x={0} y={0} width={560} height={H} fill="#3a3326" /><rect x={1360} y={0} width={560} height={H} fill="#3a3326" /><rect x={0} y={0} width={W} height={140} fill="#3a3326" /><rect x={0} y={900} width={W} height={180} fill="#3a3326" />
      <rect x={560} y={140} width={800} height={760} fill="none" {...O(10)} /><line x1={960} y1={140} x2={960} y2={900} {...O(8)} /><line x1={560} y1={520} x2={1360} y2={520} {...O(8)} />
      <g transform="translate(1180 660)"><SailShip w={240} t={t} kind="74" sails="furled" night /></g>
      <g transform="translate(330 900)"><rect x={-40} y={-120} width={30} height={60} fill="#f4f1e8" {...O(3)} /><path d={`M-25 -122 q ${Math.sin(t * 0.3) * 6} -20 0 -36 q ${-Math.sin(t * 0.3) * 6} 14 0 36`} fill="#ffd27a" /><circle cx={-25} cy={-140} r={90} fill="#ffd27a" opacity={0.16} /></g>
      <Nap x={760} y={1090} s={0.9} t={t} face={{ eyes: "half", brows: "worried", mouth: "flat", lookX: 0.6 }} />
    </Sc>
  );
  const blockK = st === "block" ? ease(clamp01((t - 4) / (d * 0.7))) : 1;
  return (
    <Sc>
      <SeaBG t={t} mood={night ? "night" : "day"} hz={700} />
      <Town x={-60} y={720} s={0.9} night={night} />
      {night && <g transform="translate(1350 700)"><SailShip w={420} t={t} kind="74" sails="furled" night /></g>}
      {(st === "day" || st === "frigates") && <g>
        <g transform={`translate(${st === "frigates" ? 720 : 1000} 760)`}><SailShip w={480} t={t} kind="frigate" flag="fr" sails="furled" /></g>
        {st === "frigates" && <g transform="translate(1230 820)"><SailShip w={480} t={t} kind="frigate" flag="fr" sails="furled" /></g>}
        {st === "frigates" && [0, 1, 2].map((i) => <Per key={i} o="tar" a="talk" x={300 + i * 110} y={1000} s={0.24} t={t + i * 9} id={`ld${i}`} pose={{ ...IDLE, armL: [60, 80], armR: [60, 80] }} extra={{ prop: "none" }} />)}
        {st === "frigates" && [0, 1, 2].map((i) => <rect key={`tr${i}`} x={282 + i * 110} y={830} width={44} height={30} fill="#7a5032" {...O(3)} />)}
      </g>}
      {(st === "block" || st === "patrol") && <g>
        <g transform={`translate(${2000 - 760 * blockK} 760)`}><SailShip w={560} t={t} kind="74" sails={st === "block" ? "full" : "furled"} /></g>
        {st === "block" && <path d="M1100 1000 L 1900 1000" stroke={RED} strokeWidth={10} strokeDasharray="30 18" opacity={blockK} />}
        {st === "patrol" && [0, 1].map((i) => <g key={i} transform={`translate(${720 + i * 430 + Math.sin(t * 0.02 + i) * 40} ${900 + i * 40})`}><SailShip w={300} t={t} kind="brig" /></g>)}
      </g>}
      {st === "night" && <g opacity={0.9}><rect x={258} y={420} width={30} height={40} fill="#ffd27a" /><circle cx={273} cy={440} r={50} fill="#ffd27a" opacity={0.2} />
        <path d="M262 452 q 10 -30 20 0" fill="#17171b" /><path d="M252 436 Q 273 418 294 436 Q 273 430 252 436 Z" fill="#17171b" /></g>}
    </Sc>
  );
};

const BarrelT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "hold";
  if (st === "cross") return (
    <Sc><Paper /><Chalk>
      <g transform="translate(700 700) scale(0.9)"><Barrel x={0} y={0} tubes /></g>
      <ChalkTxt x={700} y={140} size={90}>THE BARREL PLAN</ChalkTxt>
      <BigX x={700} y={430} r={260} k={ramp(t, 8, 26)} />
    </Chalk></Sc>
  );
  if (st === "danish") return (
    <Sc><SeaBG t={t} mood="dusk" hz={700} /><Town x={-120} y={720} s={0.8} />
      <g transform={`translate(${860 + Math.sin(t * 0.03) * 10} 790)`}><SailShip w={620} t={t} kind="sloop" flag="dk" sails="furled" /></g>
    </Sc>
  );
  if (st === "search") return (
    <Sc bg="#1a140f">
      <rect width={W} height={H} fill="#2a2018" />
      <path d="M760 0 L 1160 0 L 1260 1080 L 660 1080 Z" fill="#ffd27a" opacity={0.12} />
      <rect x={780} y={0} width={360} height={60} fill="#7a5c3c" {...O(4)} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={860 + i * 50} y1={60} x2={840 + i * 50} y2={420} stroke={WOOD_D} strokeWidth={10} />)}
      {[0, 1].map((i) => <Per key={i} o="tar" a="look" x={820 + i * 300} y={560 + i * 30 + Math.max(0, 40 - t) * 4} s={0.42} t={t + i * 11} id={`sr${i}`} flip={i === 1} />)}
      {[0, 1].map((i) => <g key={`l${i}`} transform={`translate(${880 + i * 200} ${400 + Math.sin(t * 0.1 + i) * 8})`}><rect x={-20} y={0} width={40} height={50} rx={6} fill="#ffd27a" {...O(3)} /><circle cx={0} cy={25} r={90} fill="#ffd27a" opacity={0.15} /></g>)}
      <Barrel x={1500} y={1020} s={0.7} tubes />
    </Sc>
  );
  // hold / tubes / ballast / prep / lid: the hold cut-away
  const lidK = st === "lid" ? ease(clamp01((t - 6) / 14)) * (t > d * 0.75 ? 1 - ease(clamp01((t - d * 0.75) / 10)) : 1) : 0;
  return (
    <Sc bg="#3a2c20">
      <rect width={W} height={H} fill="#4a3826" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 240 - 40} 0 Q ${i * 240 + 30} 540 ${i * 240 - 40} 1080`} stroke="#3a2a1a" strokeWidth={34} fill="none" />)}
      <rect x={0} y={0} width={W} height={130} fill="#6a5034" {...O(4)} />
      <rect x={720} y={0} width={480} height={130} fill="#9cc3dc" {...O(4)} />
      {(st === "ballast" || st === "tubes" || st === "lid") && Array.from({ length: 60 }).map((_, i) => <ellipse key={i} cx={rnd(i) * W} cy={930 + rnd(i + 7) * 150} rx={40 + rnd(i + 2) * 30} ry={22 + rnd(i + 4) * 12} fill={["#8a8a84", "#a3a39b", "#77776f"][i % 3]} {...O(3)} />)}
      {st !== "ballast" && [[260, 980], [420, 1000], [1580, 990], [1720, 980]].map(([x, y], i) => <rect key={i} x={x - 70} y={y - 140} width={140} height={140} fill="#9a6a3a" {...O(4)} />)}
      <path d="M340 160 Q 360 500 330 830" stroke="#c9b48a" strokeWidth={10} fill="none" />
      <Barrel x={960} y={st === "ballast" ? 1000 : 960} s={st === "hold" ? 1 : 1.1} tubes={st !== "hold" && st !== "prep"} lid={lidK} hat={st === "lid"} t={t} />
      {st === "tubes" && <path d="M960 380 L 960 120" stroke="#9aa3ab" strokeWidth={0} />}
      {st === "prep" && [0, 1].map((i) => <Per key={i} o="tar" a="push" x={600 + i * 760} y={1000} s={0.42} t={t} id={`pp${i}`} flip={i === 1} />)}
      {st === "prep" && t > d * 0.55 && <T3 x={960} y={300} size={90} color={YEL} s={pop(t, d * 0.55)}>TOO RISKY</T3>}
      {st === "tubes" && <g><Per a="talk" x={1420} y={1010} s={0.6} t={t} id="knock" flip pose={{ ...IDLE, armR: [70 + Math.abs(Math.sin(t * 0.5)) * 20, 60] }} face={{ eyes: "dot", brows: "up", mouth: "o", lookX: -0.6 }} />
        {t % 20 < 8 && <T3 x={1180} y={560} size={56} color={YEL}>KNOCK KNOCK</T3>}
        {t > d * 0.5 && <T3 x={1460} y={360} size={72} s={pop(t, d * 0.5)}>"HELLO?"</T3>}</g>}
      {st === "lid" && <Per a="look" x={1400} y={1010} s={0.6} t={t} id="lifter" flip pose={{ ...IDLE, armR: [100, 30 - lidK * 40] }} face={lidK > 0.5 ? FACES.amazed : FACES.talk} />}
    </Sc>
  );
};

const RowoutT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "dawn";
  const k = ease(clamp01(t / d));
  if (st === "end") return (
    <Sc><SeaBG t={t} mood="dusk" hz={600} />
      <circle cx={1500} cy={560} r={120} fill="#ffcf7a" opacity={0.9} />
      <RowBoat x={1450 - k * 60} y={690} s={0.35} n={3} t={t} hats={["bicorne", "round", "round"]} />
      <g transform="translate(-60 1180)"><rect x={0} y={-260} width={1200} height={300} fill="#5b4630" {...O(4)} /><rect x={0} y={-276} width={1200} height={24} fill="#7a5c3c" {...O(4)} /></g>
      <Per a="fold" x={760} y={980} s={0.55} t={t} id="deckguy" face={{ eyes: "half", brows: "none", mouth: "smile", lookX: 0.7 }} />
    </Sc>
  );
  if (st === "brig") return (
    <Sc><SeaBG t={t} mood="dusk" hz={620} /><Town x={-200} y={660} s={0.7} />
      <g transform="translate(640 820)"><SailShip w={760} t={t} kind="brig" flag="white" sails="furled" /></g>
      <Nap x={1020 - (1 - ease(clamp01(t / 20))) * 200} y={700} s={0.36} t={t} />
      <RowBoat x={760} y={860} s={0.6} n={3} t={t} hats={["round", "round", "round"]} />
    </Sc>
  );
  if (st === "brigsail") return (
    <Sc><SeaBG t={t} mood="dusk" hz={620} />
      <g transform={`translate(${200 + k * 500} 820)`}><SailShip w={600} t={t} kind="brig" flag="white" /></g>
      <g transform="translate(1500 640)"><SailShip w={420} t={t} kind="74" sails="furled" /></g>
    </Sc>
  );
  const dawn = st === "dawn";
  return (
    <Sc><SeaBG t={t} mood={dawn ? "dusk" : "day"} hz={600} />
      {dawn && <circle cx={420} cy={600} r={110} fill="#ffcf7a" opacity={0.85} />}
      <g transform={`translate(${st === "envoys" ? 760 : 1060} 640)`}><SailShip w={st === "envoys" ? 900 : 760} t={t} kind="74" sails="furled" /></g>
      {st !== "envoys" && <Town x={-500} y={620} s={0.55} />}
      <g transform={`translate(${st === "envoys" ? 760 : 120 + k * 720} ${st === "envoys" ? 760 : 860 - k * 120})`}>
        <RowBoat x={0} y={0} s={st === "envoys" ? 0.8 : 1.1 - k * 0.4} n={st === "dawn" ? 4 : 3} t={t} hats={dawn ? ["round", "bicorne", "round", "round"] : ["round", "bicorne", "bicorne"]} />
        {st !== "dawn" && <g><line x1={0} y1={-40} x2={0} y2={-170} stroke={WOOD_D} strokeWidth={6} /><Flag kind="white" x={2} y={-170} w={70} h={46} t={t} dir={1} /></g>}
      </g>
      {st === "envoys" && t > d * 0.4 && [0, 1].map((i) => <Mini key={i} x={800 + i * 50} y={600 - ease(clamp01((t - d * 0.4 - i * 6) / 20)) * 140} s={1.4} hat="bicorne" coat="#2b3a6a" t={t} />)}
    </Sc>
  );
};

const BelloT: Tpl = ({ t, d, p }) => {
  const v = p.view ?? "side";
  const k = ease(clamp01(t / d));
  const guy = p.guy;
  if (v === "name") return (
    <Sc><SeaBG t={t} mood="day" hz={760} /><g transform={`translate(960 ${1060}) scale(${1 + k * 0.08})`}><SternView w={760} name="BELLEROPHON" t={t} /></g></Sc>
  );
  if (v === "scars") return (
    <Sc><SeaBG t={t} mood="grey" hz={500} />
      <g transform="translate(-800 1060) scale(2.6)"><SailShip w={1000} t={t} kind="74" sails="furled" damage={0.9} /></g>
      {[[520, 640], [860, 700], [1240, 650]].map(([x, y], i) => <g key={i} opacity={ramp(t, 4 + i * 5, 10 + i * 5)}><circle cx={x} cy={y} r={70} fill="none" stroke={YEL} strokeWidth={10} strokeDasharray="20 12" /></g>)}
      <Per a="amazed" x={1650} y={1060} s={0.6} t={t} id="jaw" face={FACES.amazed} />
    </Sc>
  );
  if (v === "launch") return (
    <Sc><Sky mood="day" horizon={760} /><rect y={760} width={W} height={320} fill="#7d9a6a" />
      <path d="M0 760 L 1920 760" {...O(4)} /><rect x={1100} y={760} width={820} height={320} fill="#4f9fc4" />
      <g transform={`translate(${200 + k * 380} ${880 + k * 30}) rotate(${-3 + k * 3})`}><SailShip w={1000} t={t} kind="74" sails="none" flag="uk" /></g>
      <path d="M100 930 L 1300 990" stroke={WOOD_D} strokeWidth={30} />
      {[0, 1, 2, 3].map((i) => <Mini key={i} x={160 + i * 60} y={1060} s={2} hat={["top", "bonnet", "top", "round"][i] as any} coat={["#3a4a66", "#6a3b3b", "#4a5a3a", "#2a2a33"][i]} t={t} wave seed={i} />)}
      <Per a="cheer" x={560} y={1070} s={0.42} t={t} id="cheer" />
    </Sc>
  );
  if (v === "guns" || v === "crew") {
    const nOpen = v === "guns" ? Math.floor(clamp01(t / (d * 0.7)) * 28) : 28;
    return (
      <Sc><SeaBG t={t} mood="day" hz={640} />
        <g transform="translate(160 820)"><SailShip w={1500} t={t} kind="74" guns={nOpen > 0} faces={v === "crew" ? 0.8 : 0} sails="furled" /></g>
        {v === "guns" && <T3 x={1600} y={300} size={160} color={YEL}>{Math.min(74, Math.round(clamp01(t / (d * 0.8)) * 74))}</T3>}
        {v === "crew" && <g>{Array.from({ length: 40 }).map((_, i) => <Mini key={i} x={300 + rnd(i) * 1250} y={600 - rnd(i + 3) * 30} s={0.9} hat="round" coat="#2a3a5c" t={t} seed={i} />)}
          <T3 x={1600} y={300} size={140} color={YEL}>{`~${Math.round(clamp01(t / (d * 0.8)) * 600)}`}</T3></g>}
      </Sc>
    );
  }
  if (v === "paint") return (
    <Sc><SeaBG t={t} mood="day" hz={520} />
      <g transform="translate(-300 1180) scale(2)"><SailShip w={1000} t={t} kind="74" sails="none" /></g>
      <rect x={380} y={560} width={980} height={130} rx={8} fill="#7a5c3c" {...O(5)} />
      <defs><clipPath id="brpaint"><rect x={380} y={540} width={980 * clamp01(t / (d * 0.8))} height={160} /></clipPath></defs>
      <text x={400} y={655} fontFamily="Georgia, serif" fontWeight={700} fontSize={92} fill="#f4f1e8" letterSpacing={4} clipPath="url(#brpaint)">BILLY RUFFIAN</text>
      <Per o="tar" a="talk" x={400 + clamp01(t / (d * 0.8)) * 900} y={1000} s={0.5} t={t} id="painter" pose={{ ...IDLE, armR: [120, -20] }} />
    </Sc>
  );
  if (v === "calendar") return (
    <Sc><SeaBG t={t} mood="day" hz={640} />
      <g transform={`translate(${200 + k * 160} 820)`}><SailShip w={1100} t={t} kind="74" /></g>
      <g transform="translate(1560 300)"><rect x={-140} y={-110} width={280} height={240} rx={12} fill="#fff" {...O(5)} /><rect x={-140} y={-110} width={280} height={60} rx={12} fill={RED} {...O(5)} />
        <T3 x={0} y={-62} size={40}>JULY · AUG</T3><text x={0} y={90} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={110} fill={INK}>{15 + Math.floor(k * 23) > 31 ? 15 + Math.floor(k * 23) - 31 : 15 + Math.floor(k * 23)}</text></g>
    </Sc>
  );
  if (v === "old") return (
    <Sc><SeaBG t={t} mood="grey" hz={640} />
      <g transform="translate(60 830)"><SailShip w={840} t={t} kind="74" sails="furled" damage={0.4} /></g>
      <g transform="translate(1000 830)"><SailShip w={860} t={t} kind="74" flag="uk" /></g>
      <T3 x={480} y={330} size={70} color={YEL} s={pop(t, 6)}>CREAK…</T3>
      <rect x={430} y={700 + Math.max(0, t - 20) * 6} width={60} height={20} fill="#3a332c" transform={`rotate(${t * 2} 460 710)`} opacity={t > 20 ? 1 : 0} />
    </Sc>
  );
  if (v === "dock") return (
    <Sc><Sky mood="grey" horizon={700} /><Sea mood="grey" t={t} horizon={700} />
      <rect x={0} y={840} width={W} height={240} fill="#8a7a62" {...O(4)} />
      <g transform="translate(300 860)"><SailShip w={1200} t={t} kind="74" sails="none" flag="none" /></g>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={340 + i * 320} y={840} width={26} height={240} fill="#5b4630" {...O(3)} />)}
    </Sc>
  );
  if (v === "sunset" || v === "sunset2") return (
    <Sc><SeaBG t={t} mood="dusk" hz={640} />
      <circle cx={v === "sunset" ? 1400 : 600} cy={600} r={150} fill="#ffb35c" opacity={0.95} />
      <g transform={`translate(${v === "sunset" ? 260 + k * 200 : 700 - k * 120} 800)`}><SailShip w={900} t={t} kind="74" /></g>
    </Sc>
  );
  // side
  return (
    <Sc><SeaBG t={t} mood="day" hz={640} />
      <g transform={`translate(${200 + k * 180} 830)`}><SailShip w={1200} t={t} kind="74" /></g>
      {guy && null}
    </Sc>
  );
};

const Map1815T: Tpl = ({ t, d, p }) => {
  const m = p.mode ?? "battles";
  const k = ease(clamp01((t - 4) / Math.max(10, d - 14)));
  if (m === "devon") {
    // schematic Devon coast close-up
    return (
      <Sc bg={SEA_OLD}>
        <rect width={W} height={H} fill={SEA_OLD} />
        <path d="M0 0 H 1920 V 380 Q 1700 420 1540 520 Q 1460 600 1400 560 Q 1330 520 1260 600 Q 1120 700 980 640 Q 860 590 760 660 Q 640 760 520 700 Q 380 640 260 700 Q 120 760 0 720 Z" fill={PARCH} {...O(6)} />
        <T3 x={900} y={300} size={90} color="#5b4a30">DEVON</T3>
        <g><circle cx={1420} cy={570} r={16} fill={RED} {...O(4)} /><T3 x={1460} y={680} size={50}>BRIXHAM</T3></g>
        <g><circle cx={760} cy={660} r={16} fill={RED} {...O(4)} /><T3 x={760} y={770} size={56}>PLYMOUTH</T3></g>
        <path d={`M1420 600 Q ${1420 - 330 * k} ${760} ${1420 - 640 * k} ${700 - 30 * k}`} stroke={RED} strokeWidth={9} strokeDasharray="22 14" fill="none" />
        <g transform={`translate(${1420 - 640 * k} ${700 - 30 * k})`}><path d="M-22 0 L 22 0 L 14 12 L -14 12 Z" fill={WOOD} {...O(3)} /><path d="M0 0 V -40 M0 -36 Q 18 -24 0 -6" fill={SAIL} {...O(3)} /></g>
        <rect x={8} y={8} width={W - 16} height={H - 16} fill="none" stroke="#5b4a30" strokeWidth={10} />
      </Sc>
    );
  }
  if (m === "helena" || m === "helenazoom") {
    const zoom = m === "helena" ? 3.4 - 1.4 * k : 2;
    const [hx, hy] = pj(PLACES.helena);
    return (
      <Sc><g transform={`translate(960 560) scale(${zoom}) translate(${-hx} ${-hy})`}>
        <OldMap>
          <g transform={`translate(${hx} ${hy})`}><path d="M-10 -6 Q 0 -12 10 -5 Q 12 6 0 8 Q -12 6 -10 -6 Z" fill="#7d9a6a" {...O(2)} /></g>
          {m === "helenazoom" && <g>
            <line x1={hx} y1={hy} x2={pj(PLACES.angola)[0] * k + hx * (1 - k)} y2={hy} stroke={RED} strokeWidth={6} strokeDasharray="16 10" />
            <line x1={hx} y1={hy} x2={hx - (hx - pj([-35, -10])[0]) * k} y2={hy - (hy - pj([-35, -10])[1]) * k} stroke={RED} strokeWidth={6} strokeDasharray="16 10" opacity={0.7} />
            <T3 x={(hx + pj(PLACES.angola)[0]) / 2} y={hy - 30} size={40} o={ramp(t, d * 0.5, d * 0.6)}>~1,950 KM</T3>
          </g>}
        </OldMap>
      </g>
      {m === "helena" && <g><circle cx={960} cy={560} r={30 + 10 * Math.sin(t * 0.2)} fill="none" stroke={YEL} strokeWidth={8} /><T3 x={960} y={680} size={60} color={YEL} o={ramp(t, d * 0.5, d * 0.6)}>ST HELENA</T3></g>}
      </Sc>
    );
  }
  if (m === "america") return (
    <Sc><OldMap>
      <Dot at={PLACES.rochefort} label="ROCHEFORT" dx={90} dy={-30} />
      <MapRoute pts={[PLACES.rochefort, [-20, 44], [-50, 40], PLACES.newyork]} k={k} />
      <Dot at={PLACES.newyork} label="AMERICA" k={ramp(t, d * 0.6, d * 0.75)} dx={-40} dy={-40} />
      <g transform={`translate(${pj(PLACES.rochefort)[0] + 60} ${pj(PLACES.rochefort)[1] + 150})`} opacity={ramp(t, 2, 8)}><rect x={-34} y={-30} width={68} height={50} rx={8} fill="#7a5032" {...O(4)} /><path d="M-14 -30 v -12 h 28 v 12" fill="none" {...O(4)} /></g>
    </OldMap></Sc>
  );
  // battles
  const marks: [LL, string][] = [[PLACES.june, "1794"], [PLACES.nile, "1798"], [PLACES.trafalgar, "1805"]];
  return (
    <Sc><g transform="translate(-2250 -60) scale(2.2)"><OldMap>
      {marks.map(([ll, y], i) => {
        const [x, yy] = pj(ll), s = pop(t, 6 + i * 12);
        return <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}><Boom x={0} y={0} r={34} p={0.5} seed={i} /><circle r={14} fill={RED} {...O(3)} /><T3 x={0} y={-40} size={34}>{y}</T3></g>;
      })}
    </OldMap></g></Sc>
  );
};

const NileT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "anchor";
  const k = clamp01(t / d);
  if (st === "egypt") return (
    <Sc><NightSky t={t} />
      <rect y={760} width={W} height={320} fill="#c9a86a" {...O(4)} />
      <rect y={620} width={W} height={140} fill="#122843" />
      <circle cx={1400} cy={600} r={60 + Math.sin(t * 0.3) * 10} fill="#ffcf7a" /><circle cx={1400} cy={600} r={260} fill="#ff9a3c" opacity={0.25} />
      <path d="M200 760 L 360 560 L 520 760 Z" fill="#d9b87a" {...O(4)} />
      <Nap a="look" x={760} y={1010} s={0.6} t={t} face={{ eyes: "wide", brows: "worried", mouth: "o", lookX: 0.8, lookY: -0.3 }} />
      <T3 x={760} y={300} size={60} color={YEL}>EGYPT · 1798</T3>
    </Sc>
  );
  const blast = st === "blast";
  const fall = st === "masts" ? [clamp01((t - 6) / 16), clamp01((t - 16) / 16), clamp01((t - 26) / 16)] : st === "drift" || blast ? [1, 1, 1] : [];
  return (
    <Sc>
      <NightSky t={t} />
      <Sea mood="night" t={t} horizon={700} />
      {/* L'Orient */}
      {!blast && <g transform={`translate(${st === "drift" ? 980 : 780} 820)`}><SailShip w={st === "size" ? 1100 : 980} t={t} kind="120" flag="fr" sails="furled" guns night /></g>}
      {/* Bellerophon */}
      {!blast && <g transform={`translate(${st === "drift" ? 40 - k * 200 : st === "size" ? 0 : 60} ${st === "size" ? 900 : 860})`}><SailShip w={st === "size" ? 520 : 680} t={t} kind="74" sails="furled" guns flag="uk" fall={fall} damage={st === "drift" ? 1 : st === "masts" ? 0.6 : 0.2} night /></g>}
      {/* cannon flashes */}
      {(st === "anchor" || st === "masts") && Array.from({ length: 6 }).map((_, i) => {
        const on = Math.floor((t + i * 7) / 5) % 4 === 0;
        return on ? <circle key={i} cx={640 + i * 50} cy={760 - (i % 2) * 60} r={40} fill="#ffcf7a" opacity={0.9} /> : null;
      })}
      {(st === "drift" || st === "masts") && <Flames x={400} y={700} width={180} height={120} t={t} />}
      {st !== "blast" && <Smoke x={760} y={620} t={t} size={1.3} />}
      {st === "size" && <T3 x={1400} y={260} size={150} color={YEL}>{Math.round(clamp01(t / (d * 0.7)) * 120)}</T3>}
      {blast && <g>
        <rect width={W} height={H} fill="#ffcf7a" opacity={Math.max(0, 0.9 - (t - 10) * 0.05) * (t > 10 ? 1 : 0)} />
        <g transform="translate(1250 700)"><Boom x={0} y={0} r={300} p={clamp01((t - 10) / 30)} seed={3} /></g>
        <g transform="translate(-80 900)"><SailShip w={420} t={t} kind="74" sails="none" fall={[1, 1, 1]} damage={1} night /></g>
      </g>}
    </Sc>
  );
};

const TrafalgarT: Tpl = ({ t }) => (
  <Sc><Deck t={t} mood="grey" cannon />
    <Smoke x={600} y={500} t={t} size={1.6} /><Smoke x={1300} y={460} t={t + 40} size={1.4} />
    <g transform={`translate(960 ${900}) rotate(-12)`}><path d="M-150 0 Q -100 -40 -40 -110 Q 0 -150 40 -110 Q 100 -40 150 0 Q 0 -30 -150 0 Z" fill="#17171b" {...O(5)} /><path d="M-150 0 Q -100 -40 -40 -110 Q 0 -150 40 -110 Q 100 -40 150 0" stroke={GOLD} strokeWidth={6} fill="none" /></g>
  </Sc>
);

const WaterlooT: Tpl = ({ t, d, p }) => {
  if (p.step === "crown") {
    const k = ease(clamp01((t - 6) / 20));
    return (
      <Sc><Paper />
        <rect x={360} y={640} width={1200} height={50} fill="#8a5a32" {...O(5)} /><rect x={420} y={690} width={40} height={300} fill="#6a4224" {...O(4)} /><rect x={1460} y={690} width={40} height={300} fill="#6a4224" {...O(4)} />
        <g transform={`translate(${960 + k * 700} ${560 + k * 400 - Math.sin(k * Math.PI) * 120}) rotate(${k * 160})`}>
          <path d="M-110 70 L -130 -50 L -60 10 L 0 -80 L 60 10 L 130 -50 L 110 70 Z" fill={GOLD} {...O(6)} />
          {[-70, 0, 70].map((x) => <circle key={x} cx={x} cy={30} r={14} fill={RED} {...O(3)} />)}
        </g>
        <T3 x={960} y={330} size={90} color={YEL} s={pop(t, 16)}>2ND TIME</T3>
      </Sc>
    );
  }
  // arrow breaks against the allied line
  const k = ease(clamp01((t - 4) / (d * 0.5)));
  const br = clamp01((t - d * 0.55) / 12);
  return (
    <Sc><rect width={W} height={H} fill="#a9b98a" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 4) * H} r={40 + rnd(i + 9) * 60} fill="#97a877" opacity={0.6} />)}
      <path d="M1250 150 L 1250 950" stroke="#c0392b" strokeWidth={60} strokeDasharray="70 20" />
      <T3 x={1440} y={560} size={56}>WELLINGTON</T3>
      <T3 x={1440} y={630} size={46}>+ BLÜCHER</T3>
      <g transform={`translate(${200 + k * 840} 540)`} opacity={1 - br * 0.3}>
        <path d={`M-200 -60 L 0 -60 L 0 -130 L 140 0 L 0 130 L 0 60 L -200 60 Z`} fill={FR_BLUE()} {...O(6)} transform={br > 0 ? `rotate(${br * 25} 0 0)` : undefined} />
        {br > 0 && <path d="M60 -80 L 20 0 L 70 80" stroke={PAPER} strokeWidth={18} fill="none" />}
      </g>
      <T3 x={700} y={900} size={70}>NAPOLEON</T3>
      {br > 0.5 && <T3 x={960} y={330} size={110} color={RED} s={pop(t, d * 0.55 + 6)}>DEFEAT</T3>}
    </Sc>
  );
};
function FR_BLUE() { return "#2b4aa0"; }

const NapT: Tpl = ({ t, d, p, w }) => {
  if (p.bg === "window") return (
    <Sc><rect width={W} height={H} fill="#3a3326" />
      <rect x={1100} y={160} width={600} height={620} fill="#9cc3dc" {...O(8)} /><rect x={1100} y={560} width={600} height={220} fill="#3f86b0" />
      <g transform="translate(1500 640)"><SailShip w={160} t={t} kind="74" sails="furled" /></g>
      <line x1={1400} y1={160} x2={1400} y2={780} {...O(6)} /><line x1={1100} y1={470} x2={1700} y2={470} {...O(6)} />
      <Nap x={760} y={1060} s={0.85} t={t} w={w} face={{ eyes: "half", brows: "one", mouth: "flat", lookX: 0.7 }} />
      <T3 x={760} y={300} size={90} color={YEL} s={pop(t, 8)}>PLAN D?</T3>
    </Sc>
  );
  // suitcase
  return (
    <Sc><Paper />
      <Nap x={960} y={1040} s={0.9} t={t} w={w} a="hold" pose={{ ...IDLE, armL: [20, 10] }} face={FACES.confident} />
      <g transform="translate(760 900)"><rect x={-70} y={-60} width={140} height={100} rx={12} fill="#7a5032" {...O(5)} /><path d="M-26 -60 v -20 h 52 v 20" fill="none" {...O(5)} /><rect x={-70} y={-20} width={140} height={10} fill="#5a3a22" /></g>
      <g transform="translate(1440 480)" opacity={ramp(t, 6, 14)}><rect x={-180} y={-70} width={360} height={140} rx={20} fill="#fff" {...O(5)} /><text x={0} y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={64} fill={INK}>→ USA</text></g>
    </Sc>
  );
};

const MaitlandT: Tpl = ({ t, d, p, w }) => {
  const a = p.act ?? "scope";
  if (a === "listen" || a === "no") return (
    <Sc><Cabin t={t} />
      <rect x={420} y={760} width={1080} height={40} fill="#5b3d22" {...O(4)} />
      <Per o="rn" a={a === "no" ? "talk" : "talk"} x={600} y={1080} s={0.8} t={t} id="mait" w={w} face={a === "no" ? { eyes: "half", brows: "angry", mouth: "flat" } : { eyes: "dot", brows: "one", mouth: "flat" }}
        extra={a === "no" ? { rot: Math.sin(t * 0.5) * 4 } : {}} />
      {[0, 1].map((i) => <Per key={i} o="gent" a="talk" x={1240 + i * 240} y={1080} s={0.7} t={t + i * 5} id={`env${i}`} flip w={i === 0 ? w : undefined} />)}
      {a === "no" && <T3 x={600} y={300} size={130} color={RED} s={pop(t, 4)}>NO.</T3>}
      {a === "listen" && <T3 x={1360} y={300} size={70} color={YEL} s={pop(t, 6)}>→ AMERICA?</T3>}
    </Sc>
  );
  if (a === "north") return (
    <Sc><Cabin t={t} />
      <rect x={760} y={640} width={900} height={420} fill={PARCH} {...O(5)} />
      <g transform="translate(760 640) scale(0.47) translate(-150 -260)"><OldMap><Dot at={PLACES.plymouth} label="ENGLAND" dy={-40} /><Dot at={PLACES.rochefort} /><MapRoute pts={[PLACES.rochefort, [-6, 48], PLACES.plymouth]} k={ramp(t, 6, d - 6)} /></OldMap></g>
      <Per o="rn" a="point" x={460} y={1080} s={0.8} t={t} id="mait" w={w} />
    </Sc>
  );
  // scope / point: on the quarterdeck
  return (
    <Sc><Deck t={t} mood="day" cannon={false} />
      <g transform="translate(-200 560)"><Town x={0} y={0} s={0.4} /></g>
      <Per o="rn" a={a === "point" ? "point" : "talk"} x={720} y={1040} s={0.75} t={t} id="mait" w={w} pose={a === "scope" ? { ...IDLE, armR: [60, 110], armL: [40, 120] } : undefined} />
      {a === "scope" && <g transform="translate(720 1040) scale(0.75)"><path d="M40 -520 L 260 -560" stroke="#b8862f" strokeWidth={34} strokeLinecap="round" /><path d="M40 -520 L 260 -560" {...O(4)} fill="none" /></g>}
      {p.guy === "scope" && <g><Per a="talk" x={1180} y={1040} s={0.45} t={t} id="sgscope" pose={{ ...IDLE, armR: [60, 110] }} face={{ eyes: "dot", brows: "one", mouth: "flat", lookX: -0.6 }} />
        <g transform="translate(1180 1040) scale(0.45)"><path d="M-20 -520 L -140 -546" stroke="#b8862f" strokeWidth={22} strokeLinecap="round" /></g></g>}
      {a === "point" && <T3 x={1300} y={420} size={70} color={YEL} s={pop(t, 8)}>NOBODY GETS OUT</T3>}
    </Sc>
  );
};

const PlansT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "table";
  if (st === "table") return (
    <Sc><Cabin t={t} night />
      <rect x={300} y={760} width={1320} height={60} fill="#5b3d22" {...O(4)} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={420 + i * 280} y={720 + (i % 2) * 10} width={200} height={50} fill={PARCH} {...O(3)} transform={`rotate(${(i - 1.5) * 4} ${520 + i * 280} 745)`} />)}
      {[0, 1, 2].map((i) => <Per key={i} o={i === 1 ? "napoleon" : "gent"} a="talk" x={520 + i * 440} y={1100} s={0.62} t={t + i * 7} id={`pl${i}`} flip={i === 2}
        pose={i === 1 ? NAPHAND : undefined} face={i === 1 ? FACES.thinking : undefined} />)}
      {[600, 1300].map((x, i) => <g key={i}><rect x={x - 10} y={690} width={20} height={70} fill="#f4f1e8" {...O(2)} /><path d={`M${x} 688 q 8 -16 0 -28 q -8 12 0 28`} fill="#ffd27a" /></g>)}
    </Sc>
  );
  if (st === "savary") return (
    <Sc><Cabin t={t} />
      <Per o="gent" a="shrug" x={620} y={1080} s={0.8} t={t} id="savary" face={{ eyes: "half", brows: "worried", mouth: "wavy" }} />
      <Per o="rn" a="talk" x={1300} y={1080} s={0.8} t={t} id="mait" flip face={{ eyes: "wide", brows: "up", mouth: "o" }} />
      <g transform="translate(960 380)" opacity={ramp(t, 6, 12)}><rect x={-260} y={-90} width={520} height={180} rx={30} fill="#fff" {...O(5)} /><text x={0} y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={64} fill={INK}>"…it was real."</text></g>
      <T3 x={620} y={180} size={50} color={YEL}>GEN. SAVARY</T3>
    </Sc>
  );
  const n = Number(st);
  return (
    <Sc><Paper /><Chalk>
      <ChalkTxt x={700} y={110} size={80} color={YEL}>{["", "PLAN A", "PLAN B", "PLAN C"][n]}</ChalkTxt>
      {n === 1 && <g>
        <path d="M120 600 Q 700 520 1260 600" stroke="#f2f2ea" strokeWidth={6} fill="none" strokeDasharray="20 16" />
        <g transform={`translate(${200 + clamp01(t / d) * 900} 560)`}><path d="M-60 0 L 60 0 L 40 20 L -40 20 Z" fill="none" stroke="#f2f2ea" strokeWidth={6} /><path d="M0 0 V -90 M0 -80 Q 40 -50 0 -14" stroke="#f2f2ea" strokeWidth={6} fill="none" /></g>
        {[400, 1000].map((x) => <g key={x}><circle cx={x} cy={380} r={40} fill="none" stroke="#f08a8a" strokeWidth={6} /><ChalkTxt x={x} y={300} size={40} color="#f08a8a">BRITISH</ChalkTxt></g>)}
        <ChalkTxt x={700} y={700} size={50}>AT NIGHT 🌙</ChalkTxt>
      </g>}
      {n === 2 && <g>
        <path d="M100 640 Q 400 460 700 520 T 1300 420" stroke="#f2f2ea" strokeWidth={6} fill="none" strokeDasharray="20 16" />
        <g transform={`translate(${200 + clamp01(t / d) * 800} ${560 - clamp01(t / d) * 80})`}><path d="M-40 0 L 40 0 L 26 14 L -26 14 Z" fill="none" stroke="#f2f2ea" strokeWidth={6} /><path d="M0 0 V -60 L 30 -10 Z" fill="none" stroke="#f2f2ea" strokeWidth={5} /></g>
        <ChalkTxt x={700} y={700} size={50}>SMALL + FAST</ChalkTxt>
      </g>}
      {n === 3 && <g transform="translate(700 690) scale(1.3)"><g opacity={0.9}><Barrel x={0} y={0} tubes /></g></g>}
      {n === 3 && <ChalkTxt x={700} y={300} size={160} color={YEL} o={ramp(t, 4, 8)}>?!</ChalkTxt>}
    </Chalk></Sc>
  );
};

const LetterT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "quill";
  const k = clamp01(t / d);
  const Sheet: React.FC<{ children?: React.ReactNode; x?: number }> = ({ children, x = 960 }) => (
    <g transform={`translate(${x} 580) rotate(-2)`}>
      <rect x={-420} y={-440} width={840} height={880} fill="#f6efd9" {...O(5)} />
      {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M-340 ${-330 + i * 52} q 40 -10 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} stroke="#3a3a6a" strokeWidth={4} fill="none" opacity={st === "quill" ? (i / 13 < k ? 0.8 : 0) : 0.5} />)}
      <text x={300} y={380} textAnchor="end" fontFamily="Georgia, serif" fontStyle="italic" fontSize={56} fill="#3a3a6a" opacity={st === "quill" ? ramp(t, d * 0.8, d) : 0.8}>Napoleon</text>
      {children}
    </g>
  );
  if (st === "quill") return (
    <Sc bg="#3a2c20"><rect width={W} height={H} fill="#4a3826" />
      <circle cx={1650} cy={300} r={260} fill="#ffd27a" opacity={0.15} /><rect x={1630} y={300} width={40} height={140} fill="#f4f1e8" {...O(3)} /><path d={`M1650 298 q ${Math.sin(t * 0.3) * 8} -30 0 -50 q ${-Math.sin(t * 0.3) * 8} 20 0 50`} fill="#ffd27a" />
      <Sheet />
      <g transform={`translate(${620 + (k * 13 % 1) * 600} ${250 + Math.floor(k * 13) * 52}) rotate(-30)`}><path d="M0 0 L 30 -260 Q 60 -320 40 -380 Q 0 -300 -10 -40 Z" fill="#f4f1e8" {...O(3)} /></g>
      <g transform="translate(1600 900)" opacity={ramp(t, d * 0.85, d)}><circle r={50} fill="#b8322a" {...O(4)} /><text y={16} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={50} fill="#7a1a14">N</text></g>
    </Sc>
  );
  if (st === "greek" || st === "greek2") return (
    <Sc><Paper />
      <g transform="translate(460 560) scale(0.8)"><Sheet x={0} /></g>
      <Per o="officer" a={st === "greek2" ? "talk" : "fingerup"} x={1150} y={1040} s={0.7} t={t} id="themi" face={FACES.confident} />
      <g transform="translate(1150 1040) scale(0.7)"><path d="M-120 -560 Q -110 -700 0 -712 Q 110 -700 120 -560 Q 0 -590 -120 -560 Z" fill="#c9a24a" {...O(6)} /><path d="M0 -712 Q 40 -820 140 -800 Q 60 -760 30 -700" fill={RED} {...O(5)} /></g>
      <rect x={1000} y={680} width={300} height={0} />
      {st === "greek2" && <g><Per o="officer" a="wave" x={1650} y={1040} s={0.6} t={t} id="king" flip face={FACES.happy} />
        <g transform="translate(1650 1040) scale(0.6)"><path d="M-70 -600 L -60 -720 L -20 -660 L 0 -740 L 20 -660 L 60 -720 L 70 -600 Z" fill={GOLD} {...O(5)} /></g></g>}
      {st === "greek2" && <T3 x={1150} y={250} size={60} color={YEL}>THEMISTOCLES</T3>}
    </Sc>
  );
  if (st === "law") return (
    <Sc><Paper /><Sheet>
      <rect x={-360} y={-60} width={720} height={110} fill={YEL} opacity={0.5 * ramp(t, 6, 14)} />
      <text x={0} y={18} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={54} fill="#3a3a6a" opacity={ramp(t, 6, 14)}>"…protection of British law"</text>
    </Sheet></Sc>
  );
  // words
  const ws = ["POWERFUL", "CONSTANT", "GENEROUS"];
  return (
    <Sc><Paper />
      <g transform="translate(-300 0)"><Sheet /></g>
      {ws.map((s, i) => <T3 key={s} x={1340} y={360 + i * 170} size={110} color={YEL} s={pop(t, 4 + i * 14)}>{s}</T3>)}
      <Per a="talk" x={1720} y={1060} s={0.45} t={t} id="brow" face={{ eyes: "half", brows: "one", mouth: "smirk", lookX: -0.6 }} />
    </Sc>
  );
};

const RaceT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "split";
  const k = clamp01(t / d);
  if (st === "credit") return (
    <Sc><SeaBG t={t} mood="dusk" hz={620} />
      <g transform="translate(60 860)"><SailShip w={500} t={t} kind="brig" flag="white" /></g>
      <g transform="translate(1260 840)"><SailShip w={620} t={t} kind="74" flag="uk" /></g>
      <g transform={`translate(960 ${420 + Math.sin(t * 0.2) * 14}) scale(${Math.cos(t * 0.15)} 1)`}><circle r={110} fill={GOLD} {...O(6)} /><circle r={80} fill="none" stroke="#b8862f" strokeWidth={6} /><text y={40} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={120} fill={INK}>?</text></g>
    </Sc>
  );
  if (st === "nowind") {
    const flop = ease(clamp01((t - 6) / 14));
    return (
      <Sc><SeaBG t={t} mood="dusk" hz={620} />
        <g transform="translate(260 860)"><SailShip w={900} t={t} kind="brig" flag="white" sails={flop > 0.6 ? "furled" : "full"} /></g>
        <Per a="talk" x={1500} y={1050} s={0.6} t={t} id="blower" flip pose={{ ...IDLE, lean: -10, armL: [20, 10], armR: [20, 10] }} face={{ eyes: "closed", brows: "up", mouth: "o" }} extra={{ blink: true }} />
        {Array.from({ length: 3 }).map((_, i) => <path key={i} d={`M${1360 - ((t * 6 + i * 40) % 160)} ${520 + i * 30} q -30 -10 -60 0`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />)}
        <T3 x={700} y={300} size={90} color={YEL} s={pop(t, 10)}>…NO WIND</T3>
      </Sc>
    );
  }
  if (st === "barge") return (
    <Sc><SeaBG t={t} mood="dusk" hz={600} />
      <g transform="translate(1300 740)"><SailShip w={560} t={t} kind="brig" flag="white" sails="furled" /></g>
      <g transform="translate(-200 700)"><SailShip w={600} t={t} kind="74" sails="furled" /></g>
      <RowBoat x={300 + k * 900} y={900} s={1.4} n={6} t={t * 2} hats={["round", "round", "round", "round", "round", "round"]} />
      <path d={`M${200 + k * 900} 920 l -200 0`} stroke="#fff" strokeWidth={6} opacity={0.7} strokeDasharray="20 20" />
    </Sc>
  );
  // split screen
  return (
    <Sc>
      <g><rect width={W / 2} height={H} fill="#000" /></g>
      <svg x={0} y={0} width={W / 2 - 6} height={H} viewBox={`480 0 960 1080`}><SeaBG t={t} mood="dusk" hz={600} /><g transform={`translate(${600 + k * 60} 820)`}><SailShip w={700} t={t} kind="brig" flag="white" /></g><T3 x={960} y={300} size={60}>NAPOLEON'S BRIG</T3></svg>
      <svg x={W / 2 + 6} y={0} width={W / 2 - 6} height={H} viewBox={`480 0 960 1080`}><SeaBG t={t} mood="dusk" hz={600} /><g transform={`translate(${300 + k * 400} 840)`}><SailShip w={760} t={t} kind="74" flag="white" /></g>
        {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={600 + k * 400 - i * 30} y1={760 + i * 30} x2={420 + k * 400 - i * 30} y2={760 + i * 30} stroke="#fff" strokeWidth={6} opacity={0.6} />)}
        <T3 x={960} y={300} size={60}>THE ADMIRAL</T3></svg>
      <rect x={W / 2 - 6} y={0} width={12} height={H} fill={INK} />
    </Sc>
  );
};

const BoardingT: Tpl = ({ t, d, p, w }) => {
  const st = p.step ?? "climb";
  if (st === "climb") {
    const k = ease(clamp01(t / (d * 0.8)));
    return (
      <Sc><SeaBG t={t} mood="dusk" hz={500} />
        <g transform="translate(-900 1300) scale(2.8)"><SailShip w={1000} t={t} kind="74" sails="furled" /></g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={1000} y={420 + i * 90} width={70} height={18} fill={WOOD} {...O(3)} />)}
        <Nap a="talk" x={1030} y={1060 - k * 560} s={0.55} t={t} pose={{ ...IDLE, armL: [150, 0], armR: [150, 0], legL: [-20, 30], legR: [10, -20] }} />
        <g transform="translate(1600 300)"><circle r={110} fill="#fff" {...O(6)} /><line x1={0} y1={0} x2={0} y2={-80} {...O(8)} /><line x1={0} y1={0} x2={0} y2={70} {...O(8)} /></g>
      </Sc>
    );
  }
  if (st === "rule") return (
    <Sc><Paper />
      <g transform="translate(960 560) rotate(-2)"><rect x={-560} y={-300} width={1120} height={600} rx={20} fill="#fff" {...O(6)} /><rect x={-560} y={-300} width={1120} height={120} rx={20} fill="#1f2c4c" {...O(6)} />
        <T3 x={0} y={-215} size={60}>ROYAL NAVY CUSTOM</T3>
        <text x={0} y={-40} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={64} fill={INK}>NO HONOURS BEFORE</text>
        <text x={0} y={50} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={64} fill={INK}>THE FLAG GOES UP</text>
        <text x={0} y={190} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={110} fill={RED}>8:00 AM</text></g>
      <Flag kind="uk" x={1650} y={260} w={140} h={90} t={t} dir={1} />
    </Sc>
  );
  const crowd = (
    <g>{[0, 1, 2, 3].map((i) => <Per key={i} o="marine" a="talk" x={260 + i * 150} y={1000} s={0.42} t={t + i * 3} id={`mr${i}`} pose={{ ...IDLE, armL: [6, 0], armR: [6, 0] }} face={{ eyes: "dot", brows: "none", mouth: "flat" }} />)}</g>
  );
  if (st === "awkward") return (
    <Sc><Deck t={t} mood="dusk" />
      {crowd}
      {[0, 1].map((i) => <Per key={i} o="rn" a="talk" x={1000 + i * 220} y={1020} s={0.6} t={t} id={`of${i}`} face={{ eyes: "wide", brows: "worried", mouth: "wavy", lookX: i ? -0.5 : 0.5 }} />)}
      <Nap x={1600} y={1020} s={0.6} t={t} flip />
      <T3 x={1110} y={330} size={120} color={YEL} s={pop(t, 6)}>…</T3>
    </Sc>
  );
  if (st === "watch") return (
    <Sc><Deck t={t} mood="dusk" />
      {crowd}
      <Per a="watch" x={1200} y={1030} s={0.6} t={t} id="sgw" w={w} />
      <g transform="translate(1600 300)"><circle r={90} fill="#fff" {...O(6)} /><line x1={0} y1={0} x2={0} y2={-64} {...O(7)} /><line x1={0} y1={0} x2={0} y2={56} {...O(7)} /></g>
    </Sc>
  );
  // bow
  const bowK = Math.sin(clamp01((t - 6) / Math.max(20, d * 0.75)) * Math.PI);
  return (
    <Sc><Deck t={t} mood="dusk" />
      <Nap a="talk" x={760} y={1030} s={0.7} t={t} w={w} pose={{ ...IDLE, lean: bowK * 18, armR: [120 * bowK, 40] }} extra={{ hat: bowK > 0.3 ? { dx: 150, dy: 400, rot: 90 } : undefined }} />
      <Per o="rn" a="talk" x={1300} y={1030} s={0.7} t={t} id="mait" flip pose={{ ...IDLE, lean: bowK * 16 }} />
    </Sc>
  );
};

const MarinesT: Tpl = ({ t, d, p, w }) => {
  const st = p.step ?? "line";
  if (st === "dream") {
    const n = 4 + Math.floor(ease(clamp01(t / (d * 0.8))) * 60);
    return (
      <Sc><rect width={W} height={H} fill="#d9cfb8" />
        {Array.from({ length: n }).map((_, i) => {
          const row = Math.floor(i / 12), col = i % 12;
          const s = 0.22 - row * 0.03;
          return <Per key={i} o="marine" a="talk" x={140 + col * 150 + row * 30} y={1000 - row * 120} s={Math.max(0.08, s)} t={t} id={`dm${i}`} pose={{ ...IDLE, armL: [4, 0], armR: [4, 0] }} face={{ eyes: "dot", brows: "none", mouth: "flat" }} />;
        }).reverse()}
        <Nap x={1650} y={1060} s={0.55} t={t} face={{ eyes: "happy", brows: "up", mouth: "smile" }} />
        <T3 x={960} y={300} size={140} color={YEL}>{Math.round(ease(clamp01(t / (d * 0.8))) * 100000).toLocaleString("en-US")}</T3>
      </Sc>
    );
  }
  if (st === "bayonet" || st === "twist") {
    const tw = st === "twist" ? ease(clamp01((t - 6) / 16)) : 0;
    return (
      <Sc><Paper />
        <g transform="translate(160 600)"><rect x={0} y={-20} width={1300} height={40} rx={10} fill="#6a4224" {...O(5)} /><rect x={900} y={-34} width={400} height={30} fill="#7a7d84" {...O(4)} /></g>
        <g transform={`translate(${1460 + tw * 60} ${600 - tw * 60}) rotate(${tw * 120})`}><rect x={-30} y={-26} width={60} height={52} rx={8} fill="#9aa0a8" {...O(4)} /><path d="M30 -8 L 360 -2 L 30 8 Z" fill="#c9ced3" {...O(4)} /></g>
        {st === "bayonet" && <g transform="translate(1500 600)"><circle r={130} fill="none" stroke={YEL} strokeWidth={10} strokeDasharray="20 12" /></g>}
        {st === "bayonet" && <Nap a="magnify" x={600} y={1060} s={0.55} t={t} />}
        {st === "twist" && <Per a="worried" x={500} y={1060} s={0.55} t={t} id="sgtw" />}
        {st === "twist" && <T3 x={1500} y={300} size={70} color={RED} s={pop(t, 20)}>TWIST… OFF!</T3>}
      </Sc>
    );
  }
  // line / drill
  const drill = st === "drill";
  return (
    <Sc><Deck t={t} mood="day" />
      {Array.from({ length: 6 }).map((_, i) => {
        const isGuy = p.guy === "line" && i === 3;
        const up = drill ? (Math.floor((t + i * 2) / 20) % 2 ? 1 : 0) : 0;
        return isGuy ? <Per key={i} a="salute" x={300 + i * 200} y={1020} s={0.45} t={t} id="sgline" />
          : <g key={i}><Per o="marine" a="talk" x={300 + i * 200} y={1020} s={0.45} t={t + i} id={`ml${i}`} pose={{ ...IDLE, armR: [up ? 160 : 10, 0], armL: [6, 0] }} face={{ eyes: "dot", brows: "none", mouth: "flat" }} />
            <line x1={300 + i * 200 + 40} y1={up ? 500 : 900} x2={300 + i * 200 + 40} y2={up ? 360 : 640} stroke="#6a4224" strokeWidth={10} /></g>;
      })}
      <Nap a={drill ? "point" : "talk"} x={drill ? 1700 : 300 + ((t / d) * 1000)} y={1060} s={0.55} t={t} w={w} pose={drill ? undefined : walk(NAPHAND, t, 0.6)} flip={drill} />
    </Sc>
  );
};

const CabinT: Tpl = ({ t, p }) => {
  if (p.step === "hats") return (
    <Sc><Deck t={t} mood="dusk" />
      {[0, 1, 2, 3].map((i) => <Per key={i} o="tar" a="talk" x={260 + i * 220} y={1020} s={0.45} t={t} id={`ht${i}`} pose={{ ...IDLE, armR: [150, 20] }} extra={{ hat: { dx: 70, dy: -40, rot: 30 } }} face={{ eyes: "dot", brows: "up", mouth: "flat" }} />)}
      <Nap x={1300 + Math.sin(t * 0.02) * 30} y={1040} s={0.6} t={t} pose={walk(NAPHAND, t, 0.5)} flip />
    </Sc>
  );
  return (
    <Sc><Cabin t={t} night />
      <rect x={160} y={780} width={1600} height={60} fill="#f4f1e8" {...O(4)} />
      <rect x={160} y={840} width={1600} height={20} fill="#5b3d22" />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><ellipse cx={300 + i * 260} cy={790} rx={60} ry={14} fill="#e8e8ee" {...O(2)} /><rect x={350 + i * 260} y={700} width={14} height={80} fill="#f4f1e8" {...O(2)} /><path d={`M357 698 q 6 -14 0 -24 q -6 10 0 24`} transform={`translate(${i * 260} 0)`} fill="#ffd27a" /></g>)}
      {[0, 1, 2, 3, 4].map((i) => i === 2
        ? <Nap key={i} a="talk" x={340 + i * 310} y={1100} s={0.55} t={t} face={FACES.talk} />
        : <Per key={i} o={i % 2 ? "rn" : "gent"} a="talk" x={340 + i * 310} y={1100} s={0.55} t={t + i * 5} id={`dn${i}`} flip={i > 2} />)}
    </Sc>
  );
};

const SternT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "alone";
  const k = clamp01(t / d);
  if (st === "alone") return (
    <Sc><SeaBG t={t} mood="dusk" hz={640} />
      <path d={`M0 ${640 - 30 * (1 - k)} Q 300 ${600 - 40 * (1 - k)} 700 ${640 - 10 * (1 - k)} L 700 640 L 0 640 Z`} fill="#6a7a5a" transform={`translate(0 0) scale(${1 - k * 0.4} 1)`} />
      <g transform="translate(1100 1180)"><rect x={0} y={-330} width={900} height={330} fill="#5b4630" {...O(4)} /><rect x={0} y={-350} width={900} height={26} fill="#7a5c3c" {...O(4)} /></g>
      <Nap x={1300} y={900} s={0.65} t={t} flip face={{ eyes: "half", brows: "worried", mouth: "flat", lookX: 0.6 }} />
    </Sc>
  );
  return (
    <Sc><SeaBG t={t} mood="dusk" hz={640} />
      {st === "fade" && <path d="M0 640 Q 200 626 400 640 Z" fill="#6a7a5a" />}
      <g transform={`translate(${st === "fade" ? 900 : 960} 700) scale(${st === "fade" ? 0.35 : 0.2})`}><SailShip w={1000} t={t} kind="74" sails="furled" /></g>
      {st === "fade" && <Mini x={950} y={600} s={0.5} hat="bicorne" coat="#8a8f86" />}
    </Sc>
  );
};

const DevonT: Tpl = ({ t, d, p }) => {
  const pl = p.place ?? "brixham";
  const Brix = <g>
    <path d="M0 640 Q 300 560 700 600 L 900 640 Z" fill="#7d9a6a" {...O(4)} />
    <path d="M0 640 L 0 420 Q 200 380 420 460 Q 560 520 700 600 Z" fill="#8fae78" {...O(4)} />
    {Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={60 + i * 70} y={560 - (i % 3) * 20 - i * 6} width={56} height={60} fill={["#f2efe6", "#e8dcc0", "#d9e4ec"][i % 3]} {...O(2.5)} /><path d={`M${54 + i * 70} ${560 - (i % 3) * 20 - i * 6} l 34 -26 l 34 26 Z`} fill="#6a6f78" {...O(2.5)} /></g>)}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 140} 650)`}><SailShip w={120} t={t} kind="sloop" flag="none" sails="furled" /></g>)}
  </g>;
  if (pl === "brixham") return (
    <Sc><SeaBG t={t} mood="day" hz={640} />{Brix}
      <g transform={`translate(${1000} 800)`}><SailShip w={760} t={t} kind="74" sails={t > d * 0.5 ? "furled" : "full"} /></g>
      {t > d * 0.5 && <path d="M1400 800 L 1400 900" stroke={INK} strokeWidth={4} strokeDasharray="8 6" />}
    </Sc>
  );
  if (pl === "fruit") return (
    <Sc><SeaBG t={t} mood="day" hz={500} />
      <g transform="translate(-700 1240) scale(2.6)"><SailShip w={1000} t={t} kind="74" sails="furled" /></g>
      <g transform="translate(1300 900)"><RowBoat x={0} y={0} s={2} n={1} t={t} hats={["cap"]} color="#c9a35a" oars={false} />
        {[[-120, -50], [-80, -60], [-40, -52], [60, -56], [100, -50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill={["#e8352b", "#f5a623", "#8fc43a", "#e8352b", "#f5a623"][i]} {...O(3)} />)}
        <path d="M120 -70 q 40 -10 60 10 q -30 6 -60 -10 Z" fill="#e2c46a" {...O(3)} /></g>
    </Sc>
  );
  // whisper
  const zoom = t > d * 0.45;
  const k = clamp01((t - d * 0.6) / (d * 0.4));
  return (
    <Sc><SeaBG t={t} mood="day" hz={520} />
      <g transform="translate(-900 1250) scale(2.8)"><SailShip w={1000} t={t} kind="74" sails="furled" faces={0.9} /></g>
      <Per o="tar" a="talk" x={760} y={880} s={0.55} t={t} id="whisp" pose={{ ...IDLE, armR: [60, 120], lean: 10 }} face={{ eyes: "half", brows: "up", mouth: "smirk", lookX: 0.6 }} />
      <g transform={`translate(${1350 + k * 700} 980)`}><RowBoat x={0} y={0} s={2} n={1} t={t * (1 + k * 3)} hats={["cap"]} color="#c9a35a" /></g>
      {zoom && <g transform={`translate(${1350 + k * 700} 760)`}><circle cx={0} cy={-40} r={60} fill="#fff" opacity={0.0} /><T3 x={0} y={-80} size={90} color={YEL} s={pop(t, d * 0.45)}>!!!</T3></g>}
      {!zoom && <T3 x={1060} y={600} size={50} s={pop(t, 6)}>psst… BONAPARTE</T3>}
    </Sc>
  );
};

// ---- the crowd at Plymouth
const CrowdTop: React.FC<{ t: number; n: number; seed?: number }> = ({ t, n, seed = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#4a8cb0" />
    {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${(i * 173 + t * 0.6) % 2000 - 40} ${(i * 97) % 1080} q 14 -5 28 0`} stroke="#9fd0e6" strokeWidth={3} fill="none" />)}
    {Array.from({ length: n }).map((_, i) => {
      const a = rnd(i + seed) * Math.PI * 2, r = 260 + Math.sqrt(rnd(i + 99 + seed)) * 820;
      const x = 960 + Math.cos(a) * r * 1.2, y = 540 + Math.sin(a) * r * 0.62;
      if (x < -40 || x > W + 40 || y < -30 || y > H + 30) return null;
      if (Math.abs(x - 960) < 420 && Math.abs(y - 540) < 150) return null;
      return <TopBoat key={i} x={x + Math.sin(t * 0.05 + i) * 3} y={y} rot={rnd(i + 7) * 360} seed={i} s={1.3} />;
    })}
    <TopShip x={960} y={540} len={760} />
    {[[330, 300], [1590, 800]].map(([x, y], i) => <TopShip key={i} x={x + Math.sin(t * 0.01 + i) * 60} y={y} len={220} rot={i ? 200 : 20} color="#2a3a5c" />)}
  </g>
);
const CrowdT: Tpl = ({ t, d, p, w }) => {
  const v = p.view ?? "top";
  if (v === "top") {
    const c = p.count === "2";
    const n = Math.round(60 + ease(clamp01(t / (d * 0.85))) * (c ? 900 : 700));
    return (
      <Sc><CrowdTop t={t} n={n} />
        <g transform="translate(1580 920)"><rect x={-250} y={-90} width={500} height={150} rx={18} fill="#fff" {...O(6)} />
          <text x={0} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={100} fill={RED}>{Math.min(1000, Math.round(ease(clamp01(t / (d * 0.85))) * 1000)).toLocaleString("en-US")}{t > d * 0.85 ? "+" : ""}</text>
          <text x={0} y={-56} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={30} fill={INK}>BOATS</text></g>
      </Sc>
    );
  }
  const sideBoats = (n: number, wave = true) => Array.from({ length: n }).map((_, i) => (
    <RowBoat key={i} x={60 + ((i * 263) % 1860)} y={760 + Math.floor(i / 7) * 110 + (i % 3) * 16} s={0.75 + Math.floor(i / 7) * 0.18} n={3 + (i % 3)} t={t} seed={i} wave={wave} />
  ));
  const ship = (sc = 1, x = 520, faces = 0) => <g transform={`translate(${x} 700) scale(${sc})`}><SailShip w={900} t={t} kind="74" sails="furled" faces={faces} /></g>;
  if (v === "hats") return <Sc><SeaBG t={t} mood="day" hz={560} />{ship(1, 520)}{sideBoats(21)}</Sc>;
  if (v === "sign") return (
    <Sc><SeaBG t={t} mood="day" hz={560} />{ship(0.7, 1000)}
      <g transform="translate(560 940)"><RowBoat x={0} y={0} s={2.2} n={2} t={t} hats={["round", "top"]} /></g>
      <g transform={`translate(560 560) rotate(${Math.sin(t * 0.1) * 3})`}><line x1={0} y1={0} x2={0} y2={300} stroke={WOOD_D} strokeWidth={12} /><rect x={-260} y={-120} width={520} height={160} rx={10} fill="#f4ecd2" {...O(6)} />
        <text x={0} y={-50} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={50} fill={INK}>TRIPS TO SEE</text><text x={0} y={16} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={64} fill={RED}>BONEY! 1s 6d</text></g>
    </Sc>
  );
  if (v === "guards") return (
    <Sc><SeaBG t={t} mood="day" hz={600} />{ship(1, 520)}
      {[0, 1].map((i) => <g key={i} transform={`translate(${(i ? 1500 : 100) + Math.sin(t * 0.03 + i * 3) * 120} ${800 + i * 60})`}><SailShip w={360} t={t} kind="frigate" /></g>)}
      {sideBoats(10)}
    </Sc>
  );
  if (v === "boat") return (
    <Sc><SeaBG t={t} mood="day" hz={500} />
      <RowBoat x={960} y={860} s={3.6} n={8} t={t} seed={3} />
    </Sc>
  );
  if (v === "wide") return (
    <Sc><SeaBG t={t} mood="day" hz={600} />{ship(0.8, 640)}
      {Array.from({ length: 80 }).map((_, i) => <RowBoat key={i} x={(i * 97) % 1920} y={660 + Math.floor(i / 16) * 70 + (i % 4) * 10} s={0.35 + Math.floor(i / 16) * 0.12} n={4} t={t} seed={i} wave={i % 3 === 0} />)}
      <Per a="look" x={1700} y={1080} s={0.5} t={t} id="binoc" pose={{ ...IDLE, armL: [140, 160], armR: [140, 160] }} face={FACES.amazed} />
      <g transform="translate(1700 1080) scale(0.5)"><rect x={-90} y={-560} width={80} height={60} rx={16} fill="#2a2a2e" {...O(4)} /><rect x={10} y={-560} width={80} height={60} rx={16} fill="#2a2a2e" {...O(4)} /></g>
      <g transform="translate(960 300)"><rect x={-280} y={-100} width={560} height={160} rx={18} fill="#fff" {...O(6)} /><text x={0} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={110} fill={RED}>{Math.round(ease(clamp01(t / (d * 0.7))) * 8000).toLocaleString("en-US")}</text></g>
    </Sc>
  );
  if (v === "paper") return (
    <Sc><Paper />
      <g transform="translate(960 560) rotate(-3)"><rect x={-480} y={-420} width={960} height={840} fill="#efe8d4" {...O(6)} />
        <text x={0} y={-320} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={56} fill={INK}>THE PLYMOUTH TELEGRAPH</text>
        <line x1={-440} y1={-290} x2={440} y2={-290} {...O(4)} />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-440 + (i % 2) * 460} y={-250 + Math.floor(i / 2) * 60} width={420} height={14} fill="#bfb6a0" />)}
        <rect x={-380} y={140} width={760} height={150} fill={YEL} opacity={0.5 * ramp(t, 6, 12)} />
        <text x={0} y={250} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={110} fill={RED}>10,000 PERSONS</text></g>
    </Sc>
  );
  if (v === "bow" || v === "stern" || v === "cheer") {
    const bowK = v === "cheer" ? Math.sin(clamp01((t - 4) / 20) * Math.PI) : 0;
    return (
      <Sc><SeaBG t={t} mood="day" hz={540} />
        <g transform={v === "stern" ? "translate(560 1100)" : "translate(-500 1260) scale(2.2)"}>{v === "stern" ? <SternView w={760} name="BELLEROPHON" t={t} /> : <SailShip w={1000} t={t} kind="74" sails="furled" />}</g>
        <Nap a={v === "bow" ? "wave" : "talk"} x={v === "stern" ? 640 : 780} y={v === "stern" ? 820 : 930} s={v === "stern" ? 0.3 : 0.5} t={t} w={w}
          pose={v === "cheer" ? { ...IDLE, lean: bowK * 14, armR: [140 * bowK, 30] } : undefined} extra={v === "cheer" && bowK > 0.2 ? { hat: { dx: 150, dy: 60, rot: 40 } } : undefined} face={FACES.happy} />
        {Array.from({ length: 10 }).map((_, i) => <RowBoat key={i} x={(v === "stern" ? 1000 : 900) + (i % 5) * 200} y={930 + Math.floor(i / 5) * 110} s={0.9 + Math.floor(i / 5) * 0.2} n={4} t={t} seed={i} wave={v === "cheer" || i % 2 === 0} />)}
        {v === "cheer" && <T3 x={1400} y={420} size={90} color={YEL} s={pop(t, 10)}>HURRAH!</T3>}
      </Sc>
    );
  }
  if (v === "board") return (
    <Sc><SeaBG t={t} mood="day" hz={520} />
      <g transform="translate(-500 1260) scale(2.2)"><SailShip w={1000} t={t} kind="74" sails="furled" /></g>
      <Per o="tar" a="hold" x={900} y={930} s={0.5} t={t} id="board" pose={{ ...IDLE, armL: [150, 10], armR: [150, 10] }} />
      <g transform={`translate(900 ${330 + Math.sin(t * 0.1) * 6})`}><rect x={-300} y={-110} width={600} height={200} rx={8} fill="#2f3a32" stroke="#8a5a32" strokeWidth={14} />
        <text x={0} y={20} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={68} fill="#f2f2ea">{t < d * 0.5 ? "AT DINNER" : "IN HIS CABIN"}</text></g>
      {Array.from({ length: 6 }).map((_, i) => <RowBoat key={i} x={1300 + (i % 3) * 220} y={950 + Math.floor(i / 3) * 110} s={1} n={4} t={t} seed={i} />)}
      {t > d * 0.75 && <T3 x={1500} y={760} size={70} s={pop(t, d * 0.75)}>AWWW…</T3>}
    </Sc>
  );
  if (v === "crush" || v === "ram") return (
    <Sc><SeaBG t={t} mood="day" hz={560} />
      {Array.from({ length: 24 }).map((_, i) => <RowBoat key={i} x={((i * 157) % 1900)} y={700 + Math.floor(i / 8) * 130 + (i % 2) * 20} s={0.8 + Math.floor(i / 8) * 0.25} n={4} t={t * 1.4} seed={i} />)}
      {v === "ram" && <g transform={`translate(${-300 + clamp01(t / (d * 0.6)) * 1100} 900)`}><RowBoat x={0} y={0} s={2.2} n={6} t={t * 2} hats={["round", "round", "round", "round", "round", "round"]} color="#2a3a5c" /></g>}
      {v === "ram" && t > d * 0.6 && <T3 x={960} y={500} size={100} color={RED} s={pop(t, d * 0.6)}>CRUNCH</T3>}
    </Sc>
  );
  if (v === "calm") {
    const k = clamp01(t / (d * 0.5));
    return (
      <Sc><SeaBG t={t} mood="grey" hz={600} />
        <g transform={`translate(960 860) rotate(${k * 70})`} opacity={1 - clamp01((t - d * 0.5) / 20)}><RowBoat x={0} y={0} s={1.8} n={0} t={0} oars={false} /></g>
        {t > d * 0.5 && [0, 1, 2].map((i) => <ellipse key={i} cx={960} cy={880} rx={80 + ((t - d * 0.5) * 3 + i * 40) % 240} ry={20 + ((t - d * 0.5) + i * 12) % 60} fill="none" stroke="#cfe0e8" strokeWidth={4} opacity={0.6} />)}
      </Sc>
    );
  }
  // dusk
  return (
    <Sc><SeaBG t={t} mood="dusk" hz={600} />
      <g transform="translate(400 760) scale(0.8)"><SailShip w={900} t={t} kind="74" sails="furled" night /></g>
      {Array.from({ length: 8 }).map((_, i) => <RowBoat key={i} x={1000 + i * 110 + t * 1.2} y={720 + (i % 3) * 30} s={0.5} n={3} t={t} seed={i} />)}
      <g transform="translate(1500 600)"><rect x={-160} y={-180} width={320} height={180} fill="#d9cfb8" {...O(4)} /><path d="M-180 -180 L 0 -270 L 180 -180 Z" fill="#9a9a9a" {...O(4)} />{[-100, -30, 40, 110].map((x) => <rect key={x} x={x - 18} y={-140} width={36} height={60} fill="#ffd27a" {...O(2)} />)}<T3 x={0} y={-290} size={40}>GOVERNMENT</T3></g>
    </Sc>
  );
};

const PainterT: Tpl = ({ t, d, p }) => {
  if (p.step === "frame") {
    const k = clamp01((t - d * 0.6) / (d * 0.4));
    return (
      <Sc><rect width={W} height={H} fill="#6a2e2a" />
        <g transform={`translate(${760 - k * 300} 540) scale(${1 - k * 0.3})`}><rect x={-300} y={-420} width={600} height={820} fill={GOLD} {...O(8)} /><rect x={-250} y={-370} width={500} height={720} fill="#6a7b88" />
          <rect x={-250} y={150} width={500} height={200} fill="#4a5a66" /><g transform="translate(0 260)"><rect x={-250} y={-40} width={500} height={40} fill="#5b4630" /></g>
          <Nap x={0} y={240} s={0.85} t={t} />
        </g>
        {k > 0 && <g opacity={k}><path d="M1100 900 Q 1400 700 1700 760" stroke={YEL} strokeWidth={10} strokeDasharray="24 16" fill="none" /><T3 x={1600} y={660} size={70} color={YEL}>→ ITALY</T3></g>}
        {k === 0 && <T3 x={1400} y={300} size={70} color={YEL} s={pop(t, 6)}>A HIT!</T3>}
      </Sc>
    );
  }
  return (
    <Sc><SeaBG t={t} mood="day" hz={500} />
      <g transform="translate(-200 1200) scale(1.7)"><SailShip w={1000} t={t} kind="74" sails="furled" /></g>
      <Nap x={880} y={950} s={0.3} t={t} />
      <g transform="translate(1400 900)"><RowBoat x={0} y={0} s={2.4} n={1} t={t} hats={["top"]} oars={false} /></g>
      <Per o="gent" a="talk" x={1380} y={860} s={0.5} t={t} id="eastlake" pose={{ ...IDLE, armR: [80, 40 + Math.sin(t * 0.6) * 20], armL: [60, 90] }} face={{ eyes: "dot", brows: "one", mouth: "flat", lookX: -0.7 }} />
      <g transform="translate(1250 700) rotate(-8)"><rect x={-90} y={-70} width={180} height={140} fill="#fbf8ee" {...O(4)} /><g opacity={clamp01(t / d)}><circle cx={0} cy={-10} r={22} fill="none" {...O(3)} /><path d="M-40 -24 Q 0 -60 40 -24" {...O(3)} fill="none" /><path d="M-20 14 L -26 60 M20 14 L 26 60" {...O(3)} /></g></g>
    </Sc>
  );
};

const DecisionT: Tpl = ({ t, d, p, w }) => {
  const st = p.step ?? "letter";
  if (st === "letter") return (
    <Sc><Cabin t={t} />
      <Per o="admiral" a="clipboard" x={600} y={1080} s={0.8} t={t} id="keith" w={w} />
      <Nap x={1340} y={1080} s={0.8} t={t} flip face={{ eyes: "dot", brows: "worried", mouth: "flat", lookX: -0.5 }} />
      <T3 x={600} y={260} size={50} color={YEL}>LORD KEITH</T3>
    </Sc>
  );
  const Doc: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
    <g transform="translate(960 560) rotate(-2)"><rect x={-520} y={-420} width={1040} height={840} fill="#f6efd9" {...O(6)} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-440} y={-330 + i * 62} width={i % 3 === 2 ? 500 : 880} height={12} fill="#c9bf9f" />)}{children}</g>
  );
  if (st === "name") return (
    <Sc><Paper /><Doc><g transform={`rotate(-8) scale(${pop(t, 6)})`}><rect x={-400} y={-90} width={800} height={180} rx={12} fill="none" stroke={RED} strokeWidth={14} /><text x={0} y={40} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={110} fill={RED}>SAINT HELENA</text></g></Doc></Sc>
  );
  if (st === "list") return (
    <Sc><Paper />
      {[["3", "OFFICERS", "rn"], ["1", "DOCTOR", "gent"], ["12", "SERVANTS", "tar"]].map(([n, l, o], i) => (
        <g key={l} opacity={ramp(t, 4 + i * 12, 10 + i * 12)}>
          <Per o={o as Outfit} a="talk" x={380 + i * 580} y={900} s={0.5} t={t + i * 9} id={`ls${i}`} />
          <T3 x={380 + i * 580} y={1030} size={60}>{l}</T3>
          <T3 x={380 + i * 580} y={330} size={130} color={YEL}>{n}</T3>
        </g>))}
    </Sc>
  );
  // general
  return (
    <Sc><Paper /><Doc>
      <text x={0} y={-10} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={84} fill="#3a3a6a">General Buonaparte</text>
      <ellipse cx={-150} cy={-36} rx={200} ry={80} fill="none" stroke={RED} strokeWidth={10} opacity={ramp(t, 8, 14)} />
    </Doc></Sc>
  );
};

const CageT: Tpl = ({ t, d, p, w }) => {
  const st = p.step ?? "pace";
  if (st === "legend") return (
    <Sc><rect width={W} height={H} fill="#e8dcc0" />
      {Array.from({ length: 120 }).map((_, i) => <line key={i} x1={rnd(i) * W} y1={rnd(i + 3) * H} x2={rnd(i) * W + 30} y2={rnd(i + 3) * H + 30} stroke="#b9a882" strokeWidth={2} />)}
      <g transform="translate(960 560)">
        <path d="M-260 -360 Q 0 -460 260 -360 L 260 320 L -260 320 Z" fill="none" stroke="#2a2a2e" strokeWidth={12} />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-260 + i * 65} y1={-380 + Math.abs(i - 4) * 10} x2={-260 + i * 65} y2={320} stroke="#2a2a2e" strokeWidth={12} />)}
        <rect x={-300} y={320} width={600} height={40} fill="#2a2a2e" />
        <Per o="officer" a="sad" x={0} y={300} s={0.65} t={t} id="sultan" />
        <g transform="translate(0 300) scale(0.65)"><path d="M-110 -560 Q -120 -720 0 -740 Q 120 -720 110 -560 Q 0 -590 -110 -560 Z" fill="#f4f1e8" {...O(6)} /></g>
      </g>
      <T3 x={960} y={1030} size={50} color="#5b4a30">TAMERLANE'S IRON CAGE (LEGEND)</T3>
    </Sc>
  );
  if (st === "france") return (
    <Sc><Cabin t={t} />
      <rect x={1020} y={560} width={780} height={500} fill={PARCH} {...O(5)} />
      <g transform="translate(1020 560) scale(0.41) translate(-1250 -150)"><OldMap><Dot at={PLACES.rochefort} label="FRANCE" dy={-40} /></OldMap></g>
      <Nap a="point" x={620} y={1080} s={0.8} t={t} w={w} face={{ eyes: "dot", brows: "angry", mouth: "teeth" }} />
    </Sc>
  );
  // pace
  const x = 960 + Math.sin(t * 0.06) * 420;
  return (
    <Sc><Cabin t={t} />
      <Nap a="talk" x={x} y={1080} s={0.8} t={t} w={w} flip={Math.cos(t * 0.06) < 0} pose={walk({ ...IDLE, armL: [30, -100], armR: [30, -100] }, t, 1)} face={{ eyes: "dot", brows: "angry", mouth: "teeth" }} extra={{ emote: "steam", emoteT: t }} />
    </Sc>
  );
};

const LawyerT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "paper";
  const k = clamp01(t / d);
  const Lawyer: React.FC<{ x: number; y: number; s?: number; run?: boolean; flip?: boolean }> = ({ x, y, s = 0.6, run, flip }) => (
    <g>
      <Per o="gent" a="talk" x={x} y={y} s={s} t={t} id={`law${Math.round(x)}`} flip={flip} pose={run ? walk({ ...IDLE, armR: [150, 0] }, t, 2, true) : { ...IDLE, armR: [150 + Math.sin(t * 0.6) * 15, 0] }} face={{ eyes: "wide", brows: "up", mouth: "grin" }} />
      <g transform={`translate(${x + (flip ? -1 : 1) * 95 * s / 0.6} ${y - 560 * s / 0.6})`}><rect x={-40} y={-56} width={80} height={100} fill="#fff" {...O(3)} transform={`rotate(${Math.sin(t * 0.6) * 12})`} />{[0, 1, 2].map((i) => <line key={i} x1={-26} y1={-30 + i * 20} x2={26} y2={-30 + i * 20} stroke="#999" strokeWidth={3} />)}</g>
    </g>
  );
  if (st === "court") return (
    <Sc><rect width={W} height={H} fill="#7a5532" />
      <rect x={0} y={760} width={W} height={320} fill="#5b3d22" />
      <rect x={760} y={420} width={400} height={360} fill="#8a6440" {...O(5)} /><rect x={760} y={420} width={400} height={50} fill="#5b3d22" {...O(4)} />
      <T3 x={960} y={540} size={44}>WITNESS</T3>
      <rect x={1300} y={300} width={500} height={460} fill="#6a4224" {...O(5)} />
      <Per o="gent" a="talk" x={1550} y={700} s={0.4} t={t} id="judge" />
      <g transform="translate(1550 700) scale(0.4)"><path d="M-120 -560 Q -150 -760 0 -770 Q 150 -760 120 -560 L 150 -420 L 90 -440 L 0 -600 L -90 -440 L -150 -420 Z" fill="#f4f1e8" {...O(6)} /></g>
      <T3 x={500} y={300} size={60} color={YEL}>LONDON · KING'S BENCH</T3>
    </Sc>
  );
  if (st === "chase") return (
    <Sc><SeaBG t={t} mood="day" hz={600} />
      {Array.from({ length: 4 }).map((_, i) => <RowBoat key={i} x={200 + i * 480} y={900} s={1.2} n={1} t={t} seed={i} hats={["round"]} />)}
      <Per o="admiral" a="talk" x={((t * 14) % 2200) - 100} y={840 - Math.abs(Math.sin(t * 0.3)) * 120} s={0.45} t={t} id="keithrun" pose={walk({ ...IDLE, armL: [60, 20], armR: [60, 20] }, t, 2, true)} face={{ eyes: "wide", brows: "worried", mouth: "teeth" }} extra={{ emote: "sweat", emoteT: t }} />
      <Lawyer x={((t * 14) % 2200) - 520} y={840 - Math.abs(Math.sin(t * 0.3 + 1)) * 120} s={0.45} run />
    </Sc>
  );
  if (st === "note") return (
    <Sc><Paper />
      <g transform="translate(960 560) rotate(2)"><rect x={-560} y={-300} width={1120} height={600} fill="#f6efd9" {...O(6)} />
        <text x={0} y={-60} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={70} fill="#3a3a6a">"I have been chased all day</text>
        <text x={0} y={40} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={70} fill="#3a3a6a">by a lawyer…"</text>
        <text x={360} y={200} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={60} fill="#3a3a6a">— Keith</text></g>
    </Sc>
  );
  if (st === "anchor") {
    const up = ease(clamp01((t - 4) / (d * 0.8)));
    return (
      <Sc><SeaBG t={t} mood="grey" hz={300} />
        <rect y={300} width={W} height={780} fill="#3f7fa0" />
        <path d={`M1100 0 L 1100 ${880 - up * 600}`} stroke="#4a4a50" strokeWidth={22} strokeDasharray="30 10" />
        <g transform={`translate(1100 ${900 - up * 600})`}><path d="M0 -120 V 80 M-90 40 Q 0 130 90 40 M-60 -100 H 60" stroke="#3a3a40" strokeWidth={30} fill="none" strokeLinecap="round" /></g>
        <T3 x={600} y={500} size={80} color={YEL} s={pop(t, 6)}>ANCHOR UP!</T3>
      </Sc>
    );
  }
  if (st === "sail") return (
    <Sc><SeaBG t={t} mood="grey" hz={620} />
      <g transform={`translate(${700 + k * 500} 820)`}><SailShip w={900} t={t} kind="74" /></g>
      <RowBoat x={260 + k * 200} y={940} s={1} n={2} t={t} hats={["top", "round"]} />
      <Lawyer x={240 + k * 200} y={900} s={0.3} />
    </Sc>
  );
  // paper
  return (
    <Sc><SeaBG t={t} mood="grey" hz={640} />
      <rect y={780} width={W} height={300} fill="#8a7a62" {...O(4)} />
      <Lawyer x={900} y={1040} s={0.7} />
      <g transform="translate(1500 600)"><SailShip w={260} t={t} kind="74" sails="furled" /></g>
    </Sc>
  );
};

const FarewellT: Tpl = ({ t, d, p, w }) => {
  const st = p.step ?? "ships";
  const k = clamp01(t / d);
  if (st === "ships" || st === "north") return (
    <Sc><SeaBG t={t} mood="grey" hz={620} />
      <path d="M0 620 Q 300 580 600 600 L 800 620 Z" fill="#6a7a5a" />
      <g transform={`translate(${st === "north" ? 820 : 120} 830)`}><SailShip w={st === "north" ? 1000 : 720} t={t} kind="74" sails={st === "north" ? "full" : "furled"} /></g>
      {st === "ships" && <g transform={`translate(${1960 - k * 820} 820)`}><SailShip w={760} t={t} kind="74" /></g>}
      {st === "north" && <T3 x={500} y={340} size={60} color={YEL}>THE NEW SHIP</T3>}
    </Sc>
  );
  if (st === "wait" || st === "tap" || st === "tea") {
    const sp = st === "wait" ? t * 0.15 : 0;
    return (
      <Sc><Deck t={t} mood="grey" />
        <Per o="admiral" a={st === "tap" ? "watch" : "talk"} x={700} y={1030} s={0.62} t={t} id="cockburn" w={st === "tap" ? w : undefined} face={st === "tea" ? { eyes: "dot", brows: "angry", mouth: "frown" } : undefined}
          pose={st === "tap" ? { ...IDLE, legR: [24 + Math.abs(Math.sin(t * 0.5)) * 18, -20] } : undefined} />
        <Per o="admiral" a="talk" x={1300} y={1030} s={0.62} t={t} id="keith" w={st === "tea" ? w : undefined} flip pose={{ ...IDLE, armR: [26, 98 + (st === "tea" ? Math.max(0, Math.sin(t * 0.08)) * 40 : 0)] }} face={FACES.satisfied} extra={{ prop: "mug" }} />
        {st === "wait" && <g transform="translate(1600 300)"><circle r={110} fill="#fff" {...O(6)} /><line x1={0} y1={0} x2={Math.sin(sp) * 80} y2={-Math.cos(sp) * 80} {...O(8)} /><line x1={0} y1={0} x2={Math.sin(sp / 12) * 55} y2={-Math.cos(sp / 12) * 55} {...O(8)} /></g>}
      </Sc>
    );
  }
  if (st === "arms" || st === "thanks") return (
    <Sc><Deck t={t} mood="grey" cannon={false} />
      {st === "arms" && [0, 1, 2, 3, 4].map((i) => <g key={i}><Per o="marine" a="talk" x={240 + i * 170} y={1020} s={0.42} t={t} id={`pa${i}`} pose={{ ...IDLE, armR: [150, 0], armL: [6, 0] }} face={{ eyes: "dot", brows: "none", mouth: "flat" }} /><line x1={240 + i * 170 + 34} y1={720} x2={240 + i * 170 + 34} y2={420} stroke="#6a4224" strokeWidth={10} /></g>)}
      <Nap a="talk" x={st === "arms" ? 1500 : 760} y={1040} s={st === "arms" ? 0.55 : 0.75} t={t} w={w} flip={st === "arms"} face={{ eyes: "half", brows: "worried", mouth: "flat" }}
        extra={st === "thanks" ? { hat: { dx: 150, dy: 400, rot: 90 } } : undefined} pose={st === "thanks" ? { ...IDLE, armR: [90, 30] } : undefined} />
      {st === "thanks" && <Per o="rn" a="talk" x={1260} y={1040} s={0.75} t={t} id="mait" flip face={{ eyes: "half", brows: "worried", mouth: "flat" }} extra={{ hat: { dx: -150, dy: 400, rot: -90 } }} pose={{ ...IDLE, armL: [90, 30] }} />}
    </Sc>
  );
  if (st === "down") return (
    <Sc><SeaBG t={t} mood="grey" hz={400} />
      <g transform="translate(-1100 1500) scale(3.2)"><SailShip w={1000} t={t} kind="74" sails="none" /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={980} y={360 + i * 90} width={70} height={18} fill={WOOD} {...O(3)} />)}
      <Nap a="talk" x={1010} y={500 + ease(k) * 380} s={0.5} t={t} pose={{ ...IDLE, armL: [150, 0], armR: [150, 0] }} />
      <RowBoat x={1100} y={1010} s={2.4} n={4} t={t} hats={["bicorne", "round", "round", "bicorne"]} oars={false} />
    </Sc>
  );
  if (st === "ports") return (
    <Sc><SeaBG t={t} mood="grey" hz={300} />
      <g transform="translate(-900 1150) scale(3)"><SailShip w={1000} t={t} kind="74" sails="none" faces={1} /></g>
    </Sc>
  );
  if (st === "hat") return (
    <Sc><SeaBG t={t} mood="grey" hz={560} />
      <g transform="translate(-400 800) scale(1)"><SailShip w={1000} t={t} kind="74" sails="furled" faces={1} /></g>
      <RowBoat x={1300 + k * 120} y={940} s={2.6} n={0} t={t} oars={false} />
      <Nap a="talk" x={1300 + k * 120} y={900} s={0.45} t={t} flip pose={{ ...IDLE, armR: [150, 10] }} extra={{ hat: { dx: 96, dy: -150, rot: 20 } }} face={{ eyes: "half", brows: "worried", mouth: "smile" }} />
    </Sc>
  );
  if (st === "voyage") {
    const vk = ease(clamp01((t - 4) / (d * 0.75)));
    return (
      <Sc><OldMap>
        <Dot at={PLACES.plymouth} label="PLYMOUTH" dx={130} dy={-20} />
        <MapRoute pts={[PLACES.plymouth, [-12, 40], [-22, 20], [-18, 0], PLACES.helena]} k={vk} />
        <Dot at={PLACES.helena} label="ST HELENA" k={ramp(t, d * 0.75, d * 0.85)} dx={0} dy={-40} />
        <g transform="translate(1560 900)"><rect x={-220} y={-80} width={440} height={140} rx={16} fill="#fff" {...O(5)} /><text x={0} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={80} fill={RED}>{`${Math.round(vk * 10)} WEEKS`}</text></g>
      </OldMap></Sc>
    );
  }
  // candle
  return (
    <Sc bg="#0d0b0a"><rect width={W} height={H} fill="#0d0b0a" />
      <circle cx={960} cy={520} r={320} fill="#ffd27a" opacity={0.09} />
      <rect x={920} y={560} width={80} height={300} fill="#f4f1e8" {...O(4)} />
      <path d={`M960 556 q ${Math.sin(t * 0.25) * 10} -50 0 -90 q ${-Math.sin(t * 0.25) * 10} 36 0 90`} fill="#ffd27a" />
      <path d="M720 900 Q 960 860 1200 900" stroke="#3a3326" strokeWidth={30} fill="none" />
    </Sc>
  );
};

const HulkT: Tpl = ({ t, d, p }) => {
  const st = p.step ?? "prison";
  const k = clamp01(t / d);
  if (st === "prison") return (
    <Sc><Sky mood="grey" horizon={680} /><Sea mood="grey" t={t} horizon={680} />
      <g transform="translate(260 860)"><SailShip w={1300} t={t} kind="74" hulk /></g>
      <T3 x={1500} y={300} size={60} color={YEL}>FLOATING JAIL</T3>
    </Sc>
  );
  if (st === "paint" || st === "captivity") return (
    <Sc><Sky mood="grey" horizon={760} /><Sea mood="grey" t={t} horizon={760} />
      <g transform="translate(960 1060)"><SternView w={720} name="BELLEROPHON" t={t} paint={st === "paint" ? ease(clamp01((t - 6) / (d * 0.6))) : 1} newName={st === "captivity" ? "CAPTIVITY" : undefined} /></g>
      {st === "paint" && <Per o="tar" a="talk" x={720 + ease(clamp01((t - 6) / (d * 0.6))) * 480} y={1080} s={0.4} t={t} id="hpaint" pose={{ ...IDLE, armR: [120, -10] }} />}
    </Sc>
  );
  if (st === "waterloo") return (
    <Sc><Sky mood="day" horizon={700} /><Sea mood="day" t={t} horizon={700} />
      <g transform="translate(200 860)"><SailShip w={1100} t={t} kind="120" flag="uk" /></g>
      <g transform="translate(1100 520)"><rect x={-300} y={-70} width={600} height={140} rx={10} fill="#1d1a17" {...O(5)} /><text x={0} y={26} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={80} fill={GOLD} letterSpacing={6}>WATERLOO</text></g>
      <Per a="talk" x={1650} y={1070} s={0.55} t={t} id="facepalm" pose={{ ...IDLE, armR: [140, 135], tilt: 10 }} face={{ eyes: "closed", brows: "worried", mouth: "flat" }} extra={{ blink: true, handR: "open" }} />
    </Sc>
  );
  if (st === "breakup") return (
    <Sc><Sky mood="grey" horizon={700} /><rect y={700} width={W} height={380} fill="#8a7a62" />
      <defs><clipPath id="brkup"><rect x={300 + k * 1100} y={0} width={1700} height={1080} /></clipPath></defs>
      <g clipPath="url(#brkup)"><g transform="translate(300 900)"><SailShip w={1300} t={t} kind="74" hulk /></g></g>
      {Array.from({ length: Math.floor(k * 30) }).map((_, i) => <rect key={i} x={300 + rnd(i) * 1100} y={960 + rnd(i + 5) * 80} width={180} height={18} fill="#6a4a2a" {...O(2)} transform={`rotate(${rnd(i + 2) * 20 - 10} ${300 + rnd(i) * 1100} 960)`} />)}
    </Sc>
  );
  if (st === "piece" || st === "head") {
    const Head = <g><path d="M0 -260 Q 140 -250 150 -100 Q 160 40 80 120 L 60 260 L -80 260 L -60 120 Q -150 40 -140 -100 Q -130 -250 0 -260 Z" fill="#e8dcc0" {...O(6)} />
      <path d="M-140 -110 Q -150 -300 0 -300 Q 150 -300 140 -110 Q 120 -220 0 -220 Q -120 -220 -140 -110 Z" fill={GOLD} {...O(5)} />
      <circle cx={-50} cy={-60} r={12} fill={INK} /><circle cx={50} cy={-60} r={12} fill={INK} /><path d="M-40 40 Q 0 60 40 40" {...O(5)} fill="none" /><path d="M0 -40 L -14 10 L 10 10" fill="none" {...O(4)} /></g>;
    if (st === "piece") return (
      <Sc bg="#111"><rect width={W} height={H} fill="#111" />
        <g opacity={1 - clamp01(t / (d * 0.5))}><g transform="translate(300 860)"><SailShip w={1300} t={t} kind="74" sails="none" flag="none" /></g></g>
        <g transform={`translate(960 560) scale(${0.6 + clamp01(t / d) * 0.4})`} opacity={ramp(t, d * 0.3, d * 0.6)}>{Head}</g>
      </Sc>
    );
    return (
      <Sc><rect width={W} height={H} fill="#e9e4da" />
        <rect x={560} y={160} width={800} height={760} fill="#dfe8ec" opacity={0.4} {...O(6)} />
        <rect x={500} y={920} width={920} height={160} fill="#6a5a4a" {...O(5)} />
        <g transform="translate(960 600)">{Head}</g>
        <rect x={1100} y={830} width={220} height={60} fill="#fff" {...O(3)} /><text x={1210} y={870} textAnchor="middle" fontFamily={fontFamily} fontSize={22} fontWeight={700} fill={INK}>HMS BELLEROPHON</text>
        <Per a="look" x={1620} y={1070} s={0.6} t={t} id="look" flip face={{ eyes: "wide", brows: "up", mouth: "o", lookX: -0.6, lookY: -0.6 }} />
      </Sc>
    );
  }
  return <Sc><Paper /></Sc>;
};

const Endcard6: Tpl = ({ t }) => (
  <Sc><SeaBG t={t} mood="dusk" hz={700} />
    <g transform="translate(120 860)"><SailShip w={760} t={t} kind="74" /></g>
    <Per a="wave" x={1420} y={1060} s={0.7} t={t} id="endwave" />
    <g transform="translate(1000 300)"><rect x={-300} y={-80} width={600} height={140} rx={70} fill={RED} {...O(6)} /><text x={0} y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={70} fill="#fff">SUBSCRIBE</text></g>
  </Sc>
);

export const TEMPLATES6: Record<string, Tpl> = {
  port1815: Port1815T, barrel: BarrelT, rowout: RowoutT, bello: BelloT, map1815: Map1815T, nile: NileT, trafalgar: TrafalgarT,
  waterloo: WaterlooT, nap: NapT, maitland: MaitlandT, plans: PlansT, letter: LetterT, race: RaceT, boarding: BoardingT,
  marines: MarinesT, cabin: CabinT, stern: SternT, devon: DevonT, crowd: CrowdT, painter: PainterT, decision: DecisionT,
  cage: CageT, lawyer: LawyerT, farewell: FarewellT, hulk: HulkT, endcard6: Endcard6,
};
