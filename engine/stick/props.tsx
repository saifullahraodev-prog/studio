// Stickbelievable props kit (owner 2026-12-03: "improve the objects: proper art"). Every prop is toon shaded the same way
// (base, shadow side, one white highlight, single ink weight) and drawn so it reads in close-ups as well as wide shots.
// Origins are documented per prop; s = scale.
import React from "react";
import { INK, PAPER, shadeOf } from "./char";
import { Toon } from "./coover";
import { O, rnd, T } from "./morgan";

export const MONO = "'Courier New', Courier, monospace";
const D = Math.PI / 180;

// typed text (typewriter face)
export const TypeT: React.FC<{ x: number; y: number; size: number; color?: string; anchor?: "start" | "middle" | "end"; children: React.ReactNode; op?: number }> =
  ({ x, y, size, color = "#202020", anchor = "start", children, op = 1 }) =>
    <text x={x} y={y} fontFamily={MONO} fontWeight={700} fontSize={size} fill={color} textAnchor={anchor} opacity={op}>{children}</text>;

// 1950s electric typewriter, three-quarter front view. Origin = bottom centre. `press` = which key is down (-1 none),
// `car` = carriage offset (px), `paper` = rendered on the paper above the platen.
export const Typewriter: React.FC<{ x: number; y: number; s?: number; id: string; press?: number; car?: number; color?: string; paper?: React.ReactNode; strike?: number }> =
  ({ x, y, s = 1, id, press = -1, car = 0, color = "#5D6B73", paper, strike = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={330} ry={26} fill="#000" opacity={0.22} />
    {/* paper + carriage slide together */}
    <g transform={`translate(${car} 0)`}>
      {paper && <g>{paper}</g>}
      <rect x={-300} y={-262} width={600} height={46} rx={22} fill="#2B2E31" {...O(6)} />
      <rect x={-280} y={-256} width={560} height={12} rx={6} fill="#ffffff" opacity={0.12} />
      {[-318, 318].map((k) => <g key={k}><rect x={k - 18} y={-270} width={36} height={62} rx={12} fill="#3A3E42" {...O(5)} /><rect x={k - 12} y={-262} width={8} height={44} rx={4} fill="#fff" opacity={0.2} /></g>)}
      <path d="M-330 -248 L -400 -300 L -392 -312 L -318 -262" fill="#C9CDD0" {...O(5)} />
      <rect x={-200} y={-220} width={400} height={16} fill="#BFC4C8" {...O(4)} />
    </g>
    {/* type basket + striking bar */}
    <path d="M-150 -196 Q 0 -150 150 -196 L 120 -168 Q 0 -138 -120 -168 Z" fill="#1E1E1E" />
    {strike > 0 && <path d={`M0 -150 L ${Math.sin(strike * 3) * 10} ${-150 - 46 * strike}`} stroke="#9AA0A6" strokeWidth={8} strokeLinecap="round" />}
    {/* body */}
    <Toon id={`tw-${id}`} d="M-300 0 L -262 -176 Q -254 -200 -224 -200 L 224 -200 Q 254 -200 262 -176 L 300 0 Z" fill={color} hi="M-226 -186 H 140" off={[16, 10]} />
    <path d="M-120 -194 H 120 L 104 -176 H -104 Z" fill={shadeOf(color, 0.6)} {...O(4)} />
    <rect x={-60} y={-116} width={120} height={22} rx={6} fill="#D8D2C2" {...O(3)} />
    <T x={0} y={-99} size={16} w={800} color="#3A3E42">ELECTRIC</T>
    {/* keys: 4 rows in perspective */}
    {[0, 1, 2, 3].map((r) => {
      const n = 11 - r, yy = -24 - r * 26, sp = 46 - r * 3.2, kr = 15 - r * 1.2;
      return Array.from({ length: n }).map((_, i) => {
        const kx = (i - (n - 1) / 2) * sp, idx = r * 12 + i, dn = idx === press ? 6 : 0;
        return <g key={`${r}-${i}`}><rect x={kx - 2} y={yy - 2} width={4} height={14} fill="#2B2E31" />
          <circle cx={kx} cy={yy + dn} r={kr} fill={idx === press ? "#E9E2CF" : "#F3EDDD"} {...O(3.5)} />
          <circle cx={kx - kr * 0.3} cy={yy + dn - kr * 0.35} r={kr * 0.3} fill="#fff" opacity={0.7} /></g>;
      });
    })}
    <rect x={-150} y={-14} width={300} height={14} rx={7} fill="#F3EDDD" {...O(3.5)} />
  </g>
);

// a typed sheet in a typewriter (or on a desk). Origin = bottom centre of the sheet. lines: typed strings, cursor shows after the last.
export const Sheet: React.FC<{ w: number; h: number; lines: (string | React.ReactNode)[]; size?: number; lead?: number; x0?: number; y0?: number; fill?: string; rot?: number; x?: number; y?: number }> =
  ({ w, h, lines, size = 26, lead = 1.5, x0 = 40, y0 = 70, fill = "#FBF8F1", rot = 0, x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 10} y={-h + 12} width={w} height={h} fill="#000" opacity={0.15} />
    <rect x={-w / 2} y={-h} width={w} height={h} fill={fill} {...O(4)} />
    <path d={`M${w / 2 - 40} ${-h} L ${w / 2} ${-h + 40}`} stroke="#E7E0CF" strokeWidth={4} />
    {lines.map((l, i) => typeof l === "string"
      ? <TypeT key={i} x={-w / 2 + x0} y={-h + y0 + i * size * lead} size={size}>{l}</TypeT>
      : <g key={i} transform={`translate(${-w / 2 + x0} ${-h + y0 + i * size * lead})`}>{l}</g>)}
  </g>
);

// nail-polish style bottle. Origin = bottom centre. label text, fill level 0..1, cap on/off
export const Bottle: React.FC<{ x: number; y: number; s?: number; id: string; label?: string; fill?: number; cap?: boolean; liquid?: string; labelC?: string; rot?: number }> =
  ({ x, y, s = 1, id, label, fill = 1, cap = true, liquid = "#FBFBF6", labelC = "#2F7F86", rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={56} ry={10} fill="#000" opacity={0.2} />
    <defs><clipPath id={`bt-${id}`}><path d="M-48 0 Q -54 -60 -44 -96 Q -40 -110 -22 -112 L 22 -112 Q 40 -110 44 -96 Q 54 -60 48 0 Z" /></clipPath></defs>
    <path d="M-48 0 Q -54 -60 -44 -96 Q -40 -110 -22 -112 L 22 -112 Q 40 -110 44 -96 Q 54 -60 48 0 Z" fill="#DCE7EC" opacity={0.85} />
    <g clipPath={`url(#bt-${id})`}>
      <rect x={-60} y={-112 * fill} width={120} height={120} fill={liquid} />
      <rect x={-60} y={-112 * fill} width={120} height={10} fill={shadeOf(liquid, 0.9)} />
      <rect x={18} y={-120} width={40} height={130} fill="#000" opacity={0.08} />
    </g>
    {label && <g><rect x={-38} y={-78} width={76} height={46} rx={6} fill={labelC} {...O(3)} />
      {label.split(" ").map((wd, i, a) => <T key={i} x={0} y={-58 + i * 16 - (a.length - 1) * 4} size={13} w={900} color={PAPER}>{wd}</T>)}</g>}
    <path d="M-48 0 Q -54 -60 -44 -96 Q -40 -110 -22 -112 L 22 -112 Q 40 -110 44 -96 Q 54 -60 48 0 Z" fill="none" {...O(5)} />
    <path d="M-34 -90 Q -40 -50 -36 -14" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
    <rect x={-18} y={-124} width={36} height={14} fill="#C9CDD0" {...O(4)} />
    {cap && <g><Toon id={`bc-${id}`} d="M-18 -122 L -14 -216 Q 0 -224 14 -216 L 18 -122 Z" fill="#232323" off={[6, 0]} k={0.6} />
      <path d="M-6 -206 V -134" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" /></g>}
  </g>
);
// the cap brush on its own (held). Origin = where the fingers hold it (middle of the cap); tip points down (+y)
export const CapBrush: React.FC<{ s?: number; rot?: number; wet?: string }> = ({ s = 1, rot = 0, wet = "#FBFBF6" }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <Toon id="cbrush" d="M-14 -50 L -18 44 L 18 44 L 14 -50 Q 0 -58 -14 -50 Z" fill="#232323" off={[6, 0]} k={0.6} />
    <rect x={-3} y={44} width={6} height={56} fill="#BFC4C8" {...O(2.5)} />
    <path d="M-8 98 Q -10 120 0 132 Q 10 120 8 98 Z" fill={wet} {...O(3)} />
  </g>
);

// an artist's paint brush (held). Origin = grip; bristles point down (+y)
export const PaintBrush: React.FC<{ s?: number; rot?: number; paint?: string }> = ({ s = 1, rot = 0, paint = "#FBFBF6" }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-7} y={-130} width={14} height={150} rx={7} fill="#B5562E" {...O(3.5)} />
    <rect x={-9} y={18} width={18} height={30} fill="#C9CDD0" {...O(3.5)} />
    <path d="M-10 46 Q -12 80 0 96 Q 12 80 10 46 Z" fill={paint} {...O(3.5)} />
  </g>
);

// 1950s kitchen blender. Origin = bottom centre. spin = time (for the swirl), level 0..1, colour of the contents
export const Blender: React.FC<{ x: number; y: number; s?: number; id: string; spin?: number; on?: boolean; level?: number; content?: string; tilt?: number }> =
  ({ x, y, s = 1, id, spin = 0, on, level = 0.6, content = "#FBFBF6", tilt = 0 }) => {
  const sh = on ? Math.sin(spin * 2.1) * 2.5 : 0;
  return (
    <g transform={`translate(${x + sh} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={130} ry={18} fill="#000" opacity={0.22} />
      <Toon id={`bl-${id}`} d="M-110 0 L -90 -150 Q -86 -170 -64 -170 L 64 -170 Q 86 -170 90 -150 L 110 0 Z" fill="#7FC7B0" hi="M-80 -150 H 40" off={[14, 0]} />
      <rect x={-70} y={-112} width={140} height={40} rx={10} fill="#E9E5DA" {...O(4)} />
      {[-40, 0, 40].map((k, i) => <rect key={k} x={k - 14} y={-104 + (on && i === 2 ? 4 : 0)} width={28} height={24} rx={6} fill={i === 2 && on ? "#D7263D" : "#C9CDD0"} {...O(3)} />)}
      <g transform={`translate(0 -170) rotate(${tilt})`}>
        <defs><clipPath id={`bj-${id}`}><path d="M-80 0 L -110 -300 L 110 -300 L 80 0 Z" /></clipPath></defs>
        <path d="M-80 0 L -110 -300 L 110 -300 L 80 0 Z" fill="#DCE7EC" opacity={0.55} />
        <g clipPath={`url(#bj-${id})`}>
          <g transform={`rotate(${-tilt} 0 -150)`}>
            <rect x={-200} y={-300 * level} width={400} height={400} fill={content} />
            {on && Array.from({ length: 5 }).map((_, i) => { const a = spin * 0.9 + i * 1.3; return <ellipse key={i} cx={Math.sin(a) * 50} cy={-40 - i * 40 * level} rx={70} ry={14} fill="none" stroke={shadeOf(content, 0.85)} strokeWidth={6} opacity={0.7} transform={`rotate(${Math.sin(a) * 14} 0 ${-40 - i * 40 * level})`} />; })}
            {on && <path d={`M-90 ${-300 * level} Q -40 ${-300 * level - 30} 0 ${-300 * level + 10} Q 40 ${-300 * level - 30} 90 ${-300 * level}`} fill={content} {...O(4)} />}
          </g>
        </g>
        <path d="M-80 0 L -110 -300 L 110 -300 L 80 0 Z" fill="none" {...O(6)} />
        <path d="M-70 -30 L -94 -270" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        <path d="M110 -290 Q 150 -280 146 -230 Q 140 -190 100 -180" fill="none" {...O(7)} />
        <rect x={-120} y={-322} width={240} height={30} rx={10} fill="#2B2E31" {...O(5)} />
        <rect x={-24} y={-346} width={48} height={26} rx={8} fill="#2B2E31" {...O(4)} />
      </g>
      {on && [0, 1, 2].map((i) => <path key={i} d={`M${-150 - i * 16} ${-260 + i * 70} q -20 10 0 20`} fill="none" {...O(5)} opacity={0.7} />)}
      {on && [0, 1, 2].map((i) => <path key={`r${i}`} d={`M${150 + i * 16} ${-260 + i * 70} q 20 10 0 20`} fill="none" {...O(5)} opacity={0.7} />)}
    </g>
  );
};

// office desk, front view. Origin = top-left corner of the desk top; w = width
export const Desk: React.FC<{ x: number; y: number; w: number; h?: number; id: string; wood?: string }> = ({ x, y, w, h = 420, id, wood = "#7A5236" }) => (
  <g transform={`translate(${x} ${y})`}>
    <Toon id={`dk-${id}`} d={`M-20 0 H ${w + 20} V 34 H -20 Z`} fill={shadeOf(wood, 1.1)} hi={`M0 8 H ${w * 0.7}`} off={[0, 8]} />
    <Toon id={`df-${id}`} d={`M0 34 H ${w} V ${h} H 0 Z`} fill={wood} off={[10, 0]} />
    {[0, 1, 2].map((i) => <g key={i}><rect x={w - 230} y={60 + i * 110} width={200} height={90} rx={6} fill={shadeOf(wood, 1.05)} {...O(4)} />
      <rect x={w - 160} y={96 + i * 110} width={60} height={14} rx={7} fill="#D9B44A" {...O(3)} /></g>)}
    <path d={`M30 60 V ${h - 30}`} stroke="#000" strokeWidth={4} opacity={0.12} />
  </g>
);

// crumpled paper ball. Origin = centre
export const Crumple: React.FC<{ x: number; y: number; r?: number; rot?: number; seed?: number }> = ({ x, y, r = 34, rot = 0, seed = 1 }) => {
  const pts = Array.from({ length: 11 }).map((_, i) => { const a = (i / 11) * 360 * D, rr = r * (0.78 + rnd(seed * 7 + i) * 0.3); return `${Math.cos(a) * rr} ${Math.sin(a) * rr}`; });
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M${pts.join(" L")} Z`} fill="#F4EFE2" {...O(4)} />
    <path d={`M${-r * 0.5} ${-r * 0.2} L ${r * 0.1} ${r * 0.1} L ${r * 0.4} ${-r * 0.4} M${-r * 0.2} ${r * 0.5} L 0 ${r * 0.1}`} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
    <path d={`M${-r * 0.6} ${r * 0.2} Q 0 ${r * 0.9} ${r * 0.6} ${r * 0.3}`} fill="none" stroke="#000" strokeWidth={6} opacity={0.1} />
  </g>;
};
// wire waste bin with n crumpled balls (overflowing above ~6). Origin = bottom centre
export const Bin: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.2} />
    {Array.from({ length: Math.floor(n) }).map((_, i) => <Crumple key={i} x={-60 + (i % 4) * 40 + (Math.floor(i / 4) % 2) * 20} y={-150 - Math.floor(i / 4) * 44 + (i < 4 ? 60 : 0)} r={34} rot={i * 47} seed={i + 2} />)}
    <path d="M-100 -200 L -76 0 L 76 0 L 100 -200 Z" fill="#8A9096" opacity={0.25} />
    {Array.from({ length: 9 }).map((_, i) => { const k = i / 8; return <path key={i} d={`M${-100 + 200 * k} -200 L ${-76 + 152 * k} 0`} stroke="#5B6168" strokeWidth={4} />; })}
    {[-150, -100, -50].map((yy) => <path key={yy} d={`M${-100 + (yy + 200) * 0.12} ${yy} H ${100 - (yy + 200) * 0.12}`} stroke="#5B6168" strokeWidth={4} />)}
    <path d="M-100 -200 L -76 0 L 76 0 L 100 -200 Z" fill="none" {...O(5)} />
    <ellipse cx={0} cy={-200} rx={100} ry={12} fill="none" {...O(5)} />
  </g>
);

// wall clock. Origin = centre. hours as a float (hands move with it)
export const Clock: React.FC<{ x: number; y: number; r?: number; h: number }> = ({ x, y, r = 90, h }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 14} fill="#7A5236" {...O(5)} />
    <circle r={r} fill="#FBF8F1" {...O(4)} />
    {Array.from({ length: 12 }).map((_, i) => { const a = i * 30 * D; return <line key={i} x1={Math.sin(a) * r * 0.8} y1={-Math.cos(a) * r * 0.8} x2={Math.sin(a) * r * 0.92} y2={-Math.cos(a) * r * 0.92} stroke={INK} strokeWidth={i % 3 ? 3 : 6} />; })}
    <line x1={0} y1={0} x2={Math.sin(h * 30 * D) * r * 0.5} y2={-Math.cos(h * 30 * D) * r * 0.5} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(h * 360 * D) * r * 0.78} y2={-Math.cos(h * 360 * D) * r * 0.78} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <circle r={8} fill="#D7263D" {...O(3)} />
    <path d={`M${-r * 0.6} ${-r * 0.5} Q ${-r * 0.2} ${-r * 0.85} ${r * 0.2} ${-r * 0.8}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
  </g>
);

// tear-off wall calendar showing a year; flip 0..1 = page in flight
export const Calendar: React.FC<{ x: number; y: number; s?: number; year: number | string; next?: number | string; flip?: number }> = ({ x, y, s = 1, year, next, flip = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-10} width={240} height={290} rx={8} fill="#F5EEDC" {...O(5)} />
    <rect x={-120} y={-10} width={240} height={60} rx={8} fill="#D7263D" {...O(5)} />
    {[-70, 0, 70].map((k) => <circle key={k} cx={k} cy={-10} r={9} fill="#9AA0A6" {...O(3)} />)}
    <T x={0} y={190} size={92} w={900}>{flip > 0.5 && next !== undefined ? next : year}</T>
    {flip > 0 && flip < 1 && <g transform={`translate(0 50) rotate(${-flip * 40}) translate(${-flip * 300} ${-flip * 220})`} opacity={1 - flip}>
      <rect x={-120} y={0} width={240} height={230} fill="#F5EEDC" {...O(5)} /><T x={0} y={140} size={92} w={900}>{year}</T></g>}
  </g>
);

// cardboard box with office things in it. Origin = bottom centre
export const Box: React.FC<{ x: number; y: number; s?: number; id: string }> = ({ x, y, s = 1, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 -150 Q -40 -230 -10 -260 M-10 -150 Q 10 -220 40 -240 M10 -150 Q 0 -200 -40 -220" fill="none" stroke="#3F7A3A" strokeWidth={10} strokeLinecap="round" />
    {[[-10, -260], [40, -240], [-40, -220]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={22} ry={12} fill="#5FA052" {...O(3)} transform={`rotate(${-30 + i * 30} ${a} ${b})`} />)}
    <rect x={40} y={-210} width={70} height={90} fill="#C9A24A" {...O(4)} transform="rotate(12 75 -165)" />
    <Toon id={`bx-${id}`} d="M-110 0 L -120 -150 L 120 -150 L 110 0 Z" fill="#C99A62" off={[12, 0]} hi="M-100 -136 H 60" />
    <path d="M-120 -150 L -150 -190 L 90 -190 L 120 -150" fill="#B88A55" {...O(5)} />
    <rect x={-40} y={-110} width={80} height={28} rx={4} fill="none" stroke={INK} strokeWidth={3} opacity={0.4} />
  </g>
);

// a drawn hand for close-ups (ink, like the stick limbs): rounded palm + capsule fingers. Origin = wrist; points along +x.
export const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; grip?: "point" | "pinch" | "open" | "fist"; c?: string; arm?: number }> =
  ({ x, y, s = 1, rot = 0, grip = "pinch", c = INK, arm = 400 }) => {
  const C = (x1: number, y1: number, x2: number, y2: number, w = 27) => <path d={`M${x1} ${y1} L ${x2} ${y2}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const curl = (ys: number[]) => ys.map((yy, i) => <g key={i}>{C(84, yy, 112, yy + 4)}</g>);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M${-arm} 0 L 10 0`} stroke={c} strokeWidth={46} strokeLinecap="round" />
      <rect x={-8} y={-46} width={104} height={92} rx={40} fill={c} />
      {grip === "point" && <g>{C(84, -30, 176, -34)}{curl([-4, 18, 36])}{C(40, -40, 84, -66)}</g>}
      {grip === "pinch" && <g>{C(84, -30, 150, -14)}{C(40, -42, 140, -30, 25)}{curl([0, 20, 36])}</g>}
      {grip === "open" && <g>{C(84, -33, 172, -46)}{C(86, -11, 182, -14)}{C(86, 11, 178, 16)}{C(84, 32, 160, 46)}{C(40, -40, 92, -92)}</g>}
      {grip === "fist" && <g>{curl([-30, -10, 10, 30])}{C(30, -40, 96, -40, 25)}</g>}
      <path d="M6 -30 Q 40 -44 76 -34" fill="none" stroke="#fff" strokeWidth={5} opacity={0.18} strokeLinecap="round" />
    </g>
  );
};

// conveyor belt with bottles moving along it (perspective by scale s). Origin = left end, belt top
export const Conveyor: React.FC<{ x: number; y: number; w: number; s?: number; t: number; speed?: number; label?: string; id: string; gap?: number }> =
  ({ x, y, w, s = 1, t, speed = 3, label = "LIQUID PAPER", id, gap = 130 }) => {
  const n = Math.ceil(w / gap) + 2, off = (t * speed) % gap;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => { const bx = i * gap + off - gap; return bx > -40 && bx < w + 40 ? <Bottle key={i} x={bx} y={0} s={0.8} id={`${id}${i}`} label={label} labelC="#2F7F86" /> : null; })}
      <Toon id={`cv-${id}`} d={`M-30 0 H ${w + 30} V 40 H -30 Z`} fill="#4B5257" off={[0, 10]} hi={`M0 8 H ${w}`} />
      {Array.from({ length: Math.floor(w / 60) + 1 }).map((_, i) => <circle key={i} cx={i * 60 + (off * 0.46) % 60} cy={20} r={8} fill="#9AA0A6" {...O(2)} />)}
      {[40, w - 40].map((lx) => <rect key={lx} x={lx - 14} y={40} width={28} height={260} fill="#3A3E42" {...O(4)} />)}
    </g>
  );
};

// a cheque. Origin = centre
export const Cheque: React.FC<{ x: number; y: number; s?: number; rot?: number; payee: string; amount: string; words: string; from?: string }> =
  ({ x, y, s = 1, rot = 0, payee, amount, words, from = "" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-380 + 14} y={-170 + 18} width={760} height={340} rx={10} fill="#000" opacity={0.25} />
    <rect x={-380} y={-170} width={760} height={340} rx={10} fill="#E3EEDC" {...O(5)} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-380 ${-150 + i * 24} Q 0 ${-170 + i * 24} 380 ${-150 + i * 24}`} fill="none" stroke="#B9D0B0" strokeWidth={2} />)}
    <T x={-350} y={-120} size={26} anchor="start" w={900} color="#2F5A3A">{from}</T>
    <T x={350} y={-120} size={22} anchor="end" color="#2F5A3A">1979</T>
    <T x={-350} y={-40} size={22} anchor="start" color="#2F5A3A">PAY TO THE ORDER OF</T>
    <TypeT x={-350} y={6} size={32}>{payee}</TypeT>
    <rect x={120} y={-80} width={240} height={60} rx={6} fill="#F5FAF2" {...O(3)} />
    <TypeT x={240} y={-38} size={30} anchor="middle">{amount}</TypeT>
    <TypeT x={-350} y={70} size={24}>{words}</TypeT>
    <path d="M-350 80 H 350" stroke="#2F5A3A" strokeWidth={2} />
    <path d="M120 140 q 30 -40 60 -6 t 60 -10 t 70 4" fill="none" stroke="#1E3A8A" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// a hanging bare bulb with a warm glow. Origin = ceiling point
export const HangBulb: React.FC<{ x: number; y: number; len?: number; sway?: number }> = ({ x, y, len = 300, sway = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway})`}>
    <path d={`M0 0 V ${len}`} stroke={INK} strokeWidth={4} />
    <rect x={-14} y={len} width={28} height={26} fill="#5B6168" {...O(3)} />
    <circle cx={0} cy={len + 50} r={30} fill="#FFF3C4" {...O(4)} />
    <circle cx={-9} cy={len + 40} r={8} fill="#fff" />
  </g>
);
