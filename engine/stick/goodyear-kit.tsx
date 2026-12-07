// Stickbelievable Short #8 props: Charles Goodyear and vulcanized rubber (1830s -> today).
// PROFESSIONAL-LOOK RULES (owner 2026-12-06: "objects more good looking and professional"). Every object is built the same way:
//  1. base colour + ONE material gradient (cast iron, china, rubber, brass, wood) lit from the upper left;
//  2. ONE shadow side (shadeOf the base) on the right, ONE white highlight line on the left;
//  3. a soft contact shadow where it touches the ground;
//  4. screen-constant 5 px ink outline (lw(s)), one design per object, reused in every shot (consistency rules of Short #7).
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { lw, WOOD, WOOD_D, BRASS, PAPERC } from "./benedictus-kit";
import { Boil, CrackWeb } from "./fx";
import { fontFamily } from "../shipguy/scenes";

export const IRON = "#34302F", IRON_L = "#5A5452", EMBER = "#E8501E", HOT = "#FFB347", RAW = "#D9A35A", CURED = "#3B302B", CHINA = "#F7F4EC",
  COBALT = "#2F5597", SULFUR = "#E8CC3A", PLASTER = "#D9C9A6", BRICK = "#9A4A36", TIRE = "#26272B", GOO = "#C9A060";
export { WOOD, WOOD_D, BRASS };
// mix two hex colours
export const mixC = (a: string, b: string, k: number) => { const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, "0")).join(""); };
const Tx: React.FC<{ x: number; y: number; size: number; c?: string; w?: number; a?: "start" | "middle" | "end"; children: React.ReactNode; ls?: number; rot?: number }> = ({ x, y, size, c = INK, w = 800, a = "middle", children, ls = 0, rot = 0 }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={w} fontSize={size} fill={c} textAnchor={a} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>;
// a horizontal material gradient (light upper-left -> base -> shadow right)
export const Mat: React.FC<{ id: string; c: string; hi?: number; lo?: number; v?: boolean }> = ({ id, c, hi = 1.22, lo = 0.7, v }) => (
  <defs><linearGradient id={id} x1="0" y1="0" x2={v ? 0 : 1} y2={v ? 1 : 0.25}>
    <stop offset="0" stopColor={mixC(c, "#FFFFFF", hi - 1)} /><stop offset="0.45" stopColor={c} /><stop offset="1" stopColor={shadeOf(c, lo)} /></linearGradient></defs>
);
export const ContactShadow: React.FC<{ x: number; y: number; rx: number; op?: number; id: string }> = ({ x, y, rx, op = 0.32, id }) => (
  <g><defs><radialGradient id={`cs-${id}`}><stop offset="0" stopColor="#000" stopOpacity={op} /><stop offset="0.65" stopColor="#000" stopOpacity={op * 0.4} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.13} fill={`url(#cs-${id})`} /></g>
);

// ---------- THE STOVE (hero object). Cast-iron pot-belly stove. Origin = bottom centre; plate top at y - STOVE_TOP*s ----------
export const STOVE_TOP = 330, STOVE_HALF = 150;
export const Stove: React.FC<{ x: number; y: number; s: number; t: number; heat?: number; fire?: number; id: string; pipe?: boolean; damper?: number }> = ({ x, y, s, t, heat = 0.6, fire = 0.7, id, pipe = true, damper = 0 }) => {
  const L = lw(s), fl = fire * (0.8 + 0.2 * Math.sin(t * 0.9) * Math.sin(t * 0.37 + 1));
  const belly = "M-110 -80 C -152 -140 -152 -250 -108 -300 L 108 -300 C 152 -250 152 -140 110 -80 Z";
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={190 * s} id={`${id}-sh`} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <Mat id={`${id}-ir`} c={IRON} hi={1.3} lo={0.62} />
        <radialGradient id={`${id}-fire`} cx="50%" cy="70%" r="70%"><stop offset="0" stopColor="#FFF3C4" /><stop offset="0.35" stopColor={HOT} /><stop offset="0.75" stopColor={EMBER} /><stop offset="1" stopColor="#5A1A0A" /></radialGradient>
        {pipe && <g><rect x={-112} y={-1500} width={46} height={1180} fill={`url(#${id}-ir)`} stroke={INK} strokeWidth={L} />
          {[-1300, -900, -560].map((yy) => <rect key={yy} x={-118} y={yy} width={58} height={16} rx={4} fill={IRON_L} stroke={INK} strokeWidth={L} />)}
          <path d="M-100 -1490 V -340" stroke="#fff" strokeWidth={4} opacity={0.18} /></g>}
        {[-92, 92].map((lx) => <path key={lx} d={`M${lx - 16} -46 L ${lx + 16} -46 L ${lx + 22 * Math.sign(lx)} 0 L ${lx - 6 * Math.sign(lx)} 0 Z`} fill={IRON} stroke={INK} strokeWidth={L} strokeLinejoin="round" />)}
        <rect x={-128} y={-86} width={256} height={44} rx={10} fill={`url(#${id}-ir)`} stroke={INK} strokeWidth={L} />
        <path d={belly} fill={`url(#${id}-ir)`} />
        <path d={belly} fill={EMBER} opacity={heat * 0.22} />
        {[-250, -190, -130].map((yy) => <path key={yy} d={`M${-138 + Math.abs(yy + 190) * 0.12} ${yy} Q 0 ${yy + 14} ${138 - Math.abs(yy + 190) * 0.12} ${yy}`} fill="none" stroke={shadeOf(IRON, 0.6)} strokeWidth={6} opacity={0.8} />)}
        <path d="M-118 -110 C -140 -160 -140 -240 -104 -282" fill="none" stroke="#fff" strokeWidth={6} opacity={0.22} strokeLinecap="round" />
        <path d={belly} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        {/* fire door */}
        <rect x={-54} y={-236} width={108} height={104} rx={14} fill={`url(#${id}-fire)`} opacity={0.35 + 0.65 * fl} />
        <rect x={-54} y={-236} width={108} height={104} rx={14} fill="none" stroke={INK} strokeWidth={L} />
        {[-27, 0, 27].map((gx) => <path key={gx} d={`M${gx} -232 V -136`} stroke={IRON} strokeWidth={8} />)}
        <g transform={`translate(54 -184) rotate(${-damper * 70})`}><rect x={0} y={-10} width={30} height={20} rx={6} fill={BRASS} stroke={INK} strokeWidth={L} /></g>
        <path d="M-150 -300 H 150 L 140 -334 H -140 Z" fill={mixC(IRON_L, "#C8401E", heat * 0.75)} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        <ellipse cx={20} cy={-330} rx={92} ry={9} fill={HOT} opacity={heat * 0.55} />
        <ellipse cx={20} cy={-330} rx={52} ry={5} fill="#FFF1C9" opacity={heat * 0.5} />
        <path d="M-136 -324 H 60" stroke="#fff" strokeWidth={4} opacity={0.25} strokeLinecap="round" />
      </g>
    </g>
  );
};
// fire glow cast on the floor/wall around the stove
export const StoveGlow: React.FC<{ x: number; y: number; r: number; t: number; amt: number; id: string }> = ({ x, y, r, t, amt, id }) => (
  <g style={{ mixBlendMode: "screen" }}><defs><radialGradient id={`sg-${id}`}><stop offset="0" stopColor="#FF9A3C" stopOpacity={0.55} /><stop offset="1" stopColor="#FF9A3C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r * (1 + 0.04 * Math.sin(t * 0.8))} fill={`url(#sg-${id})`} opacity={amt} /></g>
);

// ---------- THE BLOB (hero object). Rubber lump. Origin = bottom centre; 76 wide x 44 tall at s = 1 ----------
// melt 0..1 slumps and spreads; cure 0..1 = vulcanised (darker, firm, crisp edge); poke 0..1 = a dent pressed in the top (px = dent x, -1..1);
// wob = jiggle amount; stretch = pulled up into a peak
export const BLOB_W = 76, BLOB_H = 44;
export const blobPath = (melt: number, poke: number, px: number, wob: number, t: number, stretch = 0) => {
  const W = (BLOB_W / 2) * (1 + melt * 0.9), H = BLOB_H * (1 - melt * 0.62) * (1 + stretch * 0.9), N = 22;
  const pts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const th = Math.PI - (i / N) * Math.PI, c = Math.cos(th), sn = Math.sin(th);
    let xx = W * c * (1 + 0.06 * sn), yy = -H * Math.pow(sn, 0.75 + melt * 0.6) * (1 - 0.35 * stretch * (1 - Math.exp(-Math.pow(c * 3, 2))));
    yy += Math.sin(t * 0.8 + i * 0.9) * wob * 3 * sn;
    yy += poke * H * 0.5 * Math.exp(-Math.pow((xx / W - px) / 0.22, 2));
    pts.push(`${xx.toFixed(1)} ${yy.toFixed(1)}`);
  }
  return `M${-W} 0 L ${pts.join(" L ")} L ${W} 0 Q 0 ${6 + melt * 4} ${-W} 0 Z`;
};
export const Blob: React.FC<{ x: number; y: number; s: number; id: string; t?: number; melt?: number; cure?: number; poke?: number; px?: number; wob?: number; rot?: number; stretch?: number; sq?: number }> =
  ({ x, y, s, id, t = 0, melt = 0, cure = 0, poke = 0, px = 0, wob = 0, rot = 0, stretch = 0, sq = 0 }) => {
  const c = mixC(RAW, CURED, cure), d = blobPath(melt, poke, px, wob, t, stretch), L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (1 + sq * 0.25)} ${s * (1 - sq * 0.3)})`}>
      <defs><radialGradient id={`${id}-g`} cx="35%" cy="25%" r="85%"><stop offset="0" stopColor={mixC(c, "#FFFFFF", 0.35 - cure * 0.2)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={shadeOf(c, 0.62)} /></radialGradient>
        <clipPath id={`${id}-c`}><path d={d} /></clipPath></defs>
      <path d={d} fill={`url(#${id}-g)`} />
      <g clipPath={`url(#${id}-c)`}>
        {/* crisp cured crust: a darker rim at the base, fine speckle */}
        <ellipse cx={0} cy={4} rx={BLOB_W * 0.7} ry={10 + cure * 6} fill={shadeOf(c, 0.6)} opacity={0.5 + cure * 0.4} />
        {cure > 0.05 && Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={(rnd(i + 3) - 0.5) * BLOB_W * 0.8} cy={-rnd(i + 9) * BLOB_H * 0.7} r={1.6} fill="#000" opacity={cure * 0.35} />)}
      </g>
      <path d={`M${-BLOB_W * 0.28} ${-BLOB_H * (0.55 - melt * 0.3)} Q ${-BLOB_W * 0.12} ${-BLOB_H * (0.82 - melt * 0.45) * (1 + stretch * 0.6)} ${BLOB_W * 0.06} ${-BLOB_H * (0.8 - melt * 0.45) * (1 + stretch * 0.6)}`} fill="none" stroke="#fff" strokeWidth={6 / s * 0.6} opacity={0.55 - cure * 0.25} strokeLinecap="round" />
      <path d={d} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    </g>
  );
};

// ---------- china teacup (blue band) + saucer. Origin = bottom centre of the saucer; cup 60 wide at s = 1 ----------
export const Teacup: React.FC<{ x: number; y: number; s: number; id: string; goo?: number; rot?: number; saucer?: boolean }> = ({ x, y, s, id, goo = 0, rot = 0, saucer = true }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Mat id={`${id}-ch`} c={CHINA} hi={1.05} lo={0.8} />
      {saucer && <><ellipse cx={0} cy={-4} rx={48} ry={9} fill={`url(#${id}-ch)`} stroke={INK} strokeWidth={L} /><ellipse cx={0} cy={-6} rx={30} ry={5} fill={shadeOf(CHINA, 0.88)} /></>}
      <path d="M30 -38 C 52 -40 52 -14 26 -16" fill="none" stroke={INK} strokeWidth={L + 9} strokeLinecap="round" />
      <path d="M30 -38 C 52 -40 52 -14 26 -16" fill="none" stroke={CHINA} strokeWidth={9} strokeLinecap="round" />
      <path d="M-32 -50 L 32 -50 Q 30 -14 14 -8 L -14 -8 Q -30 -14 -32 -50 Z" fill={`url(#${id}-ch)`} />
      <path d="M-31 -40 L 31 -40 L 30.5 -34 L -30.5 -34 Z" fill={COBALT} />
      {[-18, 0, 18].map((cx) => <circle key={cx} cx={cx} cy={-24} r={4} fill="none" stroke={COBALT} strokeWidth={2.5} />)}
      <path d="M-24 -44 Q -24 -22 -12 -12" fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} strokeLinecap="round" />
      <path d="M-32 -50 L 32 -50 Q 30 -14 14 -8 L -14 -8 Q -30 -14 -32 -50 Z" fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <ellipse cx={0} cy={-50} rx={32} ry={7} fill={goo > 0 ? mixC(CHINA, GOO, goo) : shadeOf(CHINA, 0.85)} stroke={INK} strokeWidth={L} />
      {goo > 0.3 && <path d={`M-14 -51 Q 0 ${-62 - goo * 8} 14 -51`} fill={GOO} stroke={INK} strokeWidth={L * 0.8} />}
    </g>
  );
};

// ---------- iron cooking pot with bubbling goo. Origin = bottom centre; 150 wide at s = 1 ----------
export const Pot: React.FC<{ x: number; y: number; s: number; t: number; id: string; boil?: number; goo?: string }> = ({ x, y, s, t, id, boil = 0.6, goo = GOO }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mat id={`${id}-ir`} c={IRON} hi={1.35} lo={0.6} />
      <path d="M-86 -118 Q -100 -126 -92 -100 M 86 -118 Q 100 -126 92 -100" fill="none" stroke={INK} strokeWidth={L + 4} strokeLinecap="round" />
      <path d="M-78 -112 Q -84 -10 -40 -2 L 40 -2 Q 84 -10 78 -112 Z" fill={`url(#${id}-ir)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M-66 -96 Q -70 -30 -40 -16" fill="none" stroke="#fff" strokeWidth={5} opacity={0.22} strokeLinecap="round" />
      <ellipse cx={0} cy={-112} rx={78} ry={14} fill={goo} stroke={INK} strokeWidth={L} />
      <ellipse cx={-10} cy={-114} rx={44} ry={5} fill="#fff" opacity={0.2} />
      <g transform="translate(0 -112) scale(1 0.55)"><Boil cx={0} cy={0} rx={60} t={t} amt={boil} color={goo} n={6} seed={id.length} /></g>
    </g>
  );
};
// wooden spoon in a hand (origin = grip; points up-right at rot 0), optional goo on the bowl
export const Spoon: React.FC<{ s?: number; rot?: number; goo?: string; blob?: React.ReactNode }> = ({ s = 1, rot = 0, goo, blob }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-6 30 L 6 30 L 5 -110 L -5 -110 Z" fill={WOOD} stroke={INK} strokeWidth={lw(s)} strokeLinejoin="round" />
    <ellipse cx={0} cy={-136} rx={20} ry={30} fill={WOOD} stroke={INK} strokeWidth={lw(s)} />
    <ellipse cx={-5} cy={-142} rx={8} ry={16} fill="#fff" opacity={0.18} />
    {goo && <ellipse cx={0} cy={-140} rx={16} ry={22} fill={goo} stroke={INK} strokeWidth={lw(s) * 0.8} />}
    {blob && <g transform="translate(0 -150)">{blob}</g>}
  </g>
);
// labelled powder jar. Origin = bottom centre; 70 wide x 100 tall at s = 1
export const Jar: React.FC<{ x: number; y: number; s: number; label: string; powder: string; id: string; rot?: number }> = ({ x, y, s, label, powder, id, rot = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Mat id={`${id}-gl`} c="#D8E4DF" hi={1.1} lo={0.82} />
      <path d="M-35 -88 L 35 -88 L 35 -6 Q 35 0 28 0 L -28 0 Q -35 0 -35 -6 Z" fill={`url(#${id}-gl)`} />
      <path d="M-35 -60 L 35 -60 L 35 -6 Q 35 0 28 0 L -28 0 Q -35 0 -35 -6 Z" fill={powder} />
      <rect x={-30} y={-74} width={60} height={30} rx={3} fill={PAPERC} stroke={INK} strokeWidth={L * 0.7} />
      <Tx x={0} y={-53} size={label.length > 6 ? 12 : 15}>{label}</Tx>
      <rect x={-38} y={-104} width={76} height={18} rx={5} fill={WOOD} stroke={INK} strokeWidth={L} />
      <path d="M-26 -82 V -10" stroke="#fff" strokeWidth={5} opacity={0.45} strokeLinecap="round" />
      <path d="M-35 -88 L 35 -88 L 35 -6 Q 35 0 28 0 L -28 0 Q -35 0 -35 -6 Z" fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    </g>
  );
};

// ---------- rubber goods of the 1830s ----------
// rubber boot. Origin = bottom centre; 130 tall at s = 1. melt slumps it into a puddle; frost = icy; crack = crack web 0..1
export const Boot: React.FC<{ x: number; y: number; s: number; id: string; melt?: number; frost?: number; crack?: number; c?: string; flip?: boolean }> = ({ x, y, s, id, melt = 0, frost = 0, crack = 0, c = "#3E3A36", flip }) => {
  const L = lw(s), m = melt, sx = 1 + m * 0.5, sy = 1 - m * 0.72, lean = m * 18;
  const d = "M-30 -130 L 22 -130 L 22 -40 Q 24 -26 50 -20 Q 66 -14 64 0 L -32 0 Q -36 -20 -30 -40 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {m > 0 && <ellipse cx={8} cy={-2} rx={50 + m * 70} ry={6 + m * 8} fill={shadeOf(c, 0.9)} stroke={INK} strokeWidth={L} />}
      <g transform={`skewX(${lean}) scale(${sx} ${sy})`}>
        <Mat id={`${id}-rb`} c={c} hi={1.45} lo={0.65} />
        <path d={d} fill={`url(#${id}-rb)`} />
        <path d="M-32 -10 L 64 -10 L 64 0 L -32 0 Z" fill={shadeOf(c, 0.6)} />
        <path d="M-22 -120 Q -26 -70 -20 -40" fill="none" stroke="#fff" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
        {frost > 0 && <path d={d} fill="#DCEBF5" opacity={frost * 0.55} />}
        {frost > 0 && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-26 + rnd(i) * 70} cy={-rnd(i + 5) * 125} r={2.5} fill="#fff" opacity={frost} />)}
        <path d={d} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        {crack > 0 && <g clipPath={undefined}><CrackWeb x={-4} y={-78} r={60} k={crack} seed={11} lw={3.5 / s} dark="#1A1A1A" /></g>}
      </g>
    </g>
  );
};
// rubber raincoat on a stand + rubber mailbag (shop display)
export const Coat: React.FC<{ x: number; y: number; s: number; id: string; melt?: number }> = ({ x, y, s, id, melt = 0 }) => {
  const L = lw(s), c = "#4F5A4A";
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 - melt * 0.3)})`}>
      <Mat id={`${id}-ct`} c={c} hi={1.35} lo={0.65} />
      <path d="M0 -330 V -300 M -10 -330 Q 0 -345 10 -330" fill="none" stroke={INK} strokeWidth={L} />
      <path d="M-58 -296 Q 0 -310 58 -296 L 80 -40 Q 0 -20 -80 -40 Z" fill={`url(#${id}-ct)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M0 -300 L 0 -30" stroke={INK} strokeWidth={L * 0.8} />
      {[-240, -180, -120].map((yy) => <circle key={yy} cx={-10} cy={yy} r={5} fill={BRASS} stroke={INK} strokeWidth={L * 0.6} />)}
      <path d="M-48 -280 L -64 -60" stroke="#fff" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
      <path d="M-6 -22 V 0 M -40 0 H 40" stroke={WOOD_D} strokeWidth={10} />
    </g>
  );
};
export const MailBag: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s), c = "#6B5A3E";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mat id={`${id}-mb`} c={c} hi={1.35} lo={0.65} />
      <path d="M-50 -150 Q -70 -60 -56 -6 Q 0 8 56 -6 Q 70 -60 50 -150 Q 0 -160 -50 -150 Z" fill={`url(#${id}-mb)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M-50 -150 Q 0 -120 50 -150" fill="none" stroke={INK} strokeWidth={L} />
      <rect x={-28} y={-100} width={56} height={34} rx={4} fill={PAPERC} stroke={INK} strokeWidth={L * 0.7} />
      <Tx x={0} y={-77} size={17}>U.S.MAIL</Tx>
      <path d="M-44 -130 Q -58 -70 -48 -20" fill="none" stroke="#fff" strokeWidth={5} opacity={0.28} strokeLinecap="round" />
    </g>
  );
};
// rubber ball (squash 0..1 on landing). Origin = centre
export const Ball: React.FC<{ x: number; y: number; r: number; id: string; squash?: number; rot?: number; c?: string }> = ({ x, y, r, id, squash = 0, rot = 0, c = "#C8402E" }) => (
  <g transform={`translate(${x} ${y + r * squash * 0.3}) scale(${1 + squash * 0.3} ${1 - squash * 0.3}) rotate(${rot})`}>
    <defs><radialGradient id={`${id}-b`} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor={mixC(c, "#FFFFFF", 0.45)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={shadeOf(c, 0.55)} /></radialGradient></defs>
    <circle r={r} fill={`url(#${id}-b)`} />
    <path d={`M${-r} 0 Q 0 ${r * 0.5} ${r} 0`} fill="none" stroke="#F4E6C8" strokeWidth={r * 0.16} />
    <circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.16} fill="#fff" opacity={0.7} />
    <circle r={r} fill="none" stroke={INK} strokeWidth={5} />
  </g>
);
// coiled garden hose with brass nozzle. Origin = bottom centre; s = 1 -> 200 wide
export const Hose: React.FC<{ x: number; y: number; s: number; spray?: number; t?: number }> = ({ x, y, s, spray = 0, t = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-30 - i * 16} rx={96 - i * 6} ry={28} fill="none" stroke={INK} strokeWidth={22 + L} />)}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-30 - i * 16} rx={96 - i * 6} ry={28} fill="none" stroke="#3F6E4A" strokeWidth={22} />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-80 + i * 6} ${-44 - i * 16} Q 0 ${-62 - i * 16} ${70 - i * 6} ${-46 - i * 16}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.25} />)}
      <path d="M78 -86 Q 130 -110 150 -150" fill="none" stroke={INK} strokeWidth={22 + L} strokeLinecap="round" />
      <path d="M78 -86 Q 130 -110 150 -150" fill="none" stroke="#3F6E4A" strokeWidth={22} strokeLinecap="round" />
      <g transform="translate(150 -150) rotate(-55)"><rect x={-10} y={-8} width={46} height={16} rx={4} fill={BRASS} stroke={INK} strokeWidth={L} /></g>
      {spray > 0 && Array.from({ length: 14 }).map((_, i) => { const q = ((t * 0.08 + i / 14) % 1), a = -1.05 + (rnd(i) - 0.5) * 0.25, v = 360 * q;
        return <circle key={i} cx={176 + Math.cos(a) * v} cy={-186 + Math.sin(a) * v + 260 * q * q} r={6 * (1 - q * 0.5)} fill="#9ED3F0" stroke={INK} strokeWidth={2} opacity={spray * (1 - q)} />; })}
    </g>
  );
};
// a modern tyre (side view). Origin = centre; r = outer radius; rot = degrees of roll
export const Tire: React.FC<{ x: number; y: number; r: number; id: string; rot?: number; brand?: string }> = ({ x, y, r, id, rot = 0, brand }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><radialGradient id={`${id}-t`} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#4A4B52" /><stop offset="0.7" stopColor={TIRE} /><stop offset="1" stopColor="#141518" /></radialGradient>
      <radialGradient id={`${id}-h`} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#E9EBEE" /><stop offset="1" stopColor="#8A8F97" /></radialGradient></defs>
    <circle r={r} fill={`url(#${id}-t)`} stroke={INK} strokeWidth={5} />
    <g transform={`rotate(${rot})`}>
      {Array.from({ length: 36 }).map((_, i) => <rect key={i} x={-r * 0.05} y={-r - 2} width={r * 0.1} height={r * 0.12} rx={2} fill="#121316" transform={`rotate(${i * 10})`} />)}
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${-r * 0.18} L ${r * 0.08} ${-r * 0.52} L ${-r * 0.08} ${-r * 0.52} Z`} fill="#7A7F87" transform={`rotate(${i * 60})`} />)}
      {brand && <path id={`${id}-arc`} d={`M${-r * 0.78} 0 A ${r * 0.78} ${r * 0.78} 0 0 1 ${r * 0.78} 0`} fill="none" />}
      {brand && <text fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.13} fill="#9A9DA3" letterSpacing={r * 0.02}><textPath href={`#${id}-arc`} startOffset="50%" textAnchor="middle">{brand}</textPath></text>}
    </g>
    <circle r={r * 0.62} fill="none" stroke="#3A3B40" strokeWidth={r * 0.05} />
    <circle r={r * 0.55} fill={`url(#${id}-h)`} stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${rot})`}>{Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={0} cy={-r * 0.32} r={r * 0.06} fill="#6A6F77" stroke={INK} strokeWidth={2.5} transform={`rotate(${i * 72})`} />)}</g>
    <circle r={r * 0.16} fill="#B7BBC2" stroke={INK} strokeWidth={4} />
    <path d={`M${-r * 0.72} ${-r * 0.5} A ${r * 0.88} ${r * 0.88} 0 0 1 ${-r * 0.1} ${-r * 0.88}`} fill="none" stroke="#fff" strokeWidth={r * 0.03} opacity={0.22} strokeLinecap="round" />
  </g>
);

// ---------- rooms + places ----------
export const KIT_FLOOR = 1720;
// the Goodyear kitchen (1830s): plaster wall, beams, window, a shelf of teacups (always), table + chair (gone after "sells the furniture")
// furn 1..0 (0 = sold), win = "day" | "snow" | "night"
export const Kitchen: React.FC<{ t: number; id: string; furn?: number; win?: "day" | "snow" | "night"; cups?: number }> = ({ t, id, furn = 1, win = "day", cups = 5 }) => {
  const sky = { day: ["#A9C9DD", "#E3EDEF"], snow: ["#9FB0C0", "#DDE5EC"], night: ["#1D2B4A", "#34466B"] }[win];
  return (
    <g>
      <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={mixC(PLASTER, "#FFFFFF", 0.15)} /><stop offset="1" stopColor={shadeOf(PLASTER, 0.82)} /></linearGradient>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
      <rect x={-400} y={-400} width={1900} height={2800} fill={`url(#${id}-w)`} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={-200 + rnd(i + 40) * 1400} r={3 + rnd(i + 80) * 5} fill={shadeOf(PLASTER, 0.88)} opacity={0.5} />)}
      {[-100, 260].map((yy) => <g key={yy}><rect x={-400} y={yy} width={1900} height={56} fill={WOOD_D} stroke={INK} strokeWidth={5} /><path d={`M-400 ${yy + 10} H 1500`} stroke="#fff" strokeWidth={4} opacity={0.12} /></g>)}
      {/* window */}
      <rect x={640} y={520} width={330} height={440} fill={`url(#${id}-sky)`} />
      {win === "snow" && Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={650 + rnd(i) * 310} cy={530 + ((rnd(i + 3) * 420 + t * (1.2 + rnd(i) * 1.5)) % 420)} r={3 + rnd(i + 7) * 3} fill="#fff" opacity={0.9} />)}
      {win !== "night" && <path d="M640 960 V 860 Q 720 820 800 870 Q 880 830 970 860 V 960 Z" fill={win === "snow" ? "#F2F5F8" : "#8FA98A"} />}
      <rect x={640} y={520} width={330} height={440} fill="none" stroke={WOOD_D} strokeWidth={20} />
      <path d="M805 520 V 960 M 640 740 H 970" stroke={WOOD_D} strokeWidth={12} />
      <rect x={620} y={955} width={370} height={28} fill={WOOD} stroke={INK} strokeWidth={5} />
      {/* shelf of teacups (the ones he keeps) */}
      <g><rect x={40} y={760} width={480} height={26} fill={WOOD} stroke={INK} strokeWidth={5} /><path d="M80 786 l 30 50 v -50 M 480 786 l -30 50 v -50" fill={WOOD_D} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {Array.from({ length: cups }).map((_, i) => <Teacup key={i} x={100 + i * 88} y={760} s={0.85} id={`${id}-cup${i}`} />)}</g>
      {/* wainscot + plank floor */}
      <rect x={-400} y={1330} width={1900} height={390} fill={WOOD_D} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-360 + i * 200} y={1360} width={160} height={330} rx={6} fill="none" stroke={shadeOf(WOOD_D, 0.8)} strokeWidth={6} />)}
      <rect x={-400} y={1320} width={1900} height={16} fill={WOOD} stroke={INK} strokeWidth={4} />
      <defs><linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3E2A" /><stop offset="1" stopColor="#3A281B" /></linearGradient></defs>
      <rect x={-400} y={KIT_FLOOR} width={1900} height={800} fill={`url(#${id}-fl)`} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400 ${KIT_FLOOR + 40 + i * i * 22} H 1500`} stroke="#2E2016" strokeWidth={5} />)}
      <path d={`M-400 ${KIT_FLOOR} H 1500`} stroke={INK} strokeWidth={5} />
      {furn > 0 && <g opacity={furn}><Chair x={160} y={KIT_FLOOR} s={1} /><KTable x={330} y={KIT_FLOOR} s={1} /></g>}
    </g>
  );
};
export const Chair: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-40 0 V -150 M 40 0 V -150 M -40 -300 V -150" stroke={INK} strokeWidth={14 + L} strokeLinecap="round" />
      <path d="M-40 0 V -150 M 40 0 V -150 M -40 -300 V -150" stroke={WOOD} strokeWidth={14} strokeLinecap="round" />
      {[-280, -240, -200].map((yy) => <rect key={yy} x={-46} y={yy} width={10} height={20} fill={WOOD_D} />)}
      <rect x={-56} y={-160} width={116} height={20} rx={4} fill={WOOD} stroke={INK} strokeWidth={L} />
      <path d="M-50 -156 H 40" stroke="#fff" strokeWidth={3} opacity={0.25} />
    </g>
  );
};
export const KTable: React.FC<{ x: number; y: number; s: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s, rot = 0, children }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[-120, 110].map((lx) => <rect key={lx} x={lx} y={-210} width={18} height={210} fill={WOOD_D} stroke={INK} strokeWidth={L} />)}
      <rect x={-150} y={-236} width={300} height={30} rx={4} fill={WOOD} stroke={INK} strokeWidth={L} />
      <path d="M-140 -228 H 120" stroke="#fff" strokeWidth={4} opacity={0.22} />
      <g transform="translate(0 -236)">{children}</g>
    </g>
  );
};
export const Books: React.FC<{ x: number; y: number; s: number; n?: number; rot?: number }> = ({ x, y, s, n = 4, rot = 0 }) => {
  const C = ["#8A3B32", "#2F5597", "#4E6B3A", "#7A5A2A", "#5A3F6B"];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => { const w = 150 - (i % 2) * 16, yy = -28 * (i + 1), ox = (rnd(i + 2) - 0.5) * 18;
        return <g key={i}><rect x={-w / 2 + ox} y={yy} width={w} height={26} rx={4} fill={C[i % 5]} stroke={INK} strokeWidth={lw(s)} />
          <rect x={w / 2 + ox - 14} y={yy + 3} width={8} height={20} fill={PAPERC} /><path d={`M${-w / 2 + ox + 8} ${yy + 6} H ${w / 2 + ox - 24}`} stroke="#fff" strokeWidth={3} opacity={0.3} /></g>; })}
    </g>
  );
};
// stone cell wall (background) and the bars (foreground, drop 0..1 = slammed down from above)
export const CellWall: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#6F6A63" />
    {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 9 }).map((_, c) => <rect key={`${r}-${c}`} x={-380 + c * 210 + (r % 2) * 105} y={-380 + r * 150} width={200} height={140} rx={14} fill={mixC("#7C766E", "#5E5953", rnd(r * 9 + c))} stroke="#47433E" strokeWidth={6} />))}
    <rect x={720} y={420} width={200} height={180} fill="#C9D7E3" stroke={INK} strokeWidth={5} />
    {[760, 800, 840, 880].map((bx) => <path key={bx} d={`M${bx} 420 V 600`} stroke={IRON} strokeWidth={12} />)}
    <path d="M720 420 L 1100 1500 L 1300 1500 L 920 420 Z" fill="#FFF4D6" opacity={0.12} />
    <rect x={-400} y={KIT_FLOOR} width={1900} height={800} fill="#4E4A45" /><path d={`M-400 ${KIT_FLOOR} H 1500`} stroke={INK} strokeWidth={5} />
    <rect x={60} y={1600} width={360} height={60} rx={8} fill={WOOD_D} stroke={INK} strokeWidth={5} /><rect x={80} y={1660} width={24} height={60} fill={WOOD_D} stroke={INK} strokeWidth={4} /><rect x={376} y={1660} width={24} height={60} fill={WOOD_D} stroke={INK} strokeWidth={4} />
  </g>
);
export const Bars: React.FC<{ drop: number; id: string; x0?: number; x1?: number }> = ({ drop, id, x0 = -200, x1 = 1300 }) => {
  const y = -2100 * (1 - drop), n = Math.round((x1 - x0) / 150);
  return (
    <g transform={`translate(0 ${y})`}>
      <Mat id={`${id}-b`} c={IRON} hi={1.6} lo={0.55} />
      {Array.from({ length: n + 1 }).map((_, i) => <g key={i}><rect x={x0 + i * 150 - 16} y={-300} width={32} height={2500} fill={`url(#${id}-b)`} stroke={INK} strokeWidth={5} />
        <path d={`M${x0 + i * 150 - 8} -300 V 2200`} stroke="#fff" strokeWidth={4} opacity={0.25} /></g>)}
      {[300, 1500].map((yy) => <rect key={yy} x={x0 - 40} y={yy} width={x1 - x0 + 80} height={40} fill={IRON} stroke={INK} strokeWidth={5} />)}
    </g>
  );
};
// pawnbroker: counter + the three golden balls sign
export const PawnShop: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#5E4A3A" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-300 + i * 160} -400 V 1400`} stroke="#54412F" strokeWidth={8} />)}
    {[0, 1, 2, 3].map((r) => <rect key={r} x={560} y={300 + r * 240} width={520} height={20} fill={WOOD} stroke={INK} strokeWidth={5} />)}
    {[[600, 300, "#B59A5A"], [700, 300, "#7E8A96"], [860, 540, "#8A6A4A"], [640, 780, "#A07A5A"], [900, 780, "#6A7A5A"], [760, 1020, "#9A8A7A"]].map(([bx, by, c], i) =>
      <rect key={i} x={bx as number} y={(by as number) - 90 - (i % 2) * 20} width={80} height={90 + (i % 2) * 20} rx={8} fill={c as string} stroke={INK} strokeWidth={5} />)}
    <g transform={`translate(300 260) rotate(${Math.sin(t * 0.05) * 3})`}>
      <path d="M0 -200 V 0 M -80 0 H 80" stroke={BRASS} strokeWidth={10} />
      {[[-60, 70], [60, 70], [0, 160]].map(([bx, by], i) => <g key={i}><path d={`M${bx} 0 V ${by - 40}`} stroke={BRASS} strokeWidth={5} /><circle cx={bx} cy={by} r={44} fill="#E2B84A" stroke={INK} strokeWidth={5} /><circle cx={bx - 14} cy={by - 14} r={12} fill="#fff" opacity={0.5} /></g>)}
    </g>
    <rect x={-400} y={1380} width={1900} height={60} fill={WOOD} stroke={INK} strokeWidth={5} /><path d="M-400 1392 H 1500" stroke="#fff" strokeWidth={4} opacity={0.2} />
    <rect x={-400} y={1440} width={1900} height={1200} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    <Tx x={300} y={560} size={70} c="#F4E6C8" ls={6}>PAWN</Tx>
  </g>
);
// 1830s shop front (sign text, a display window with children drawn inside). Origin = bottom-left of the facade at street level
export const ShopFront: React.FC<{ x: number; y: number; w: number; sign: string; c?: string; id: string; children?: React.ReactNode; closed?: boolean }> = ({ x, y, w, sign, c = "#6E4A3A", id, children, closed }) => (
  <g transform={`translate(${x} ${y})`}>
    <Mat id={`${id}-f`} c={c} hi={1.2} lo={0.75} v />
    <rect x={0} y={-1300} width={w} height={1300} fill={`url(#${id}-f)`} stroke={INK} strokeWidth={5} />
    {[0, 1].map((k) => <rect key={k} x={60 + k * (w - 240)} y={-1220} width={120} height={180} fill="#3E4E5E" stroke={INK} strokeWidth={5} />)}
    <rect x={20} y={-960} width={w - 40} height={120} rx={6} fill={PAPERC} stroke={INK} strokeWidth={5} />
    <Tx x={w / 2} y={-878} size={Math.min(64, (w - 80) / (sign.length * 0.62))} ls={3}>{sign}</Tx>
    <path d={`M10 -830 H ${w - 10} L ${w - 30} -740 H 30 Z`} fill="#B0453A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: Math.floor(w / 60) }).map((_, i) => <path key={i} d={`M${40 + i * 60} -830 L ${46 + i * 60} -740`} stroke="#F4E6C8" strokeWidth={18} opacity={0.8} />)}
    <rect x={40} y={-700} width={w * 0.58} height={560} fill="#D7E4EA" stroke={INK} strokeWidth={5} />
    <g>{children}</g>
    <path d={`M${60} -680 L ${60 + w * 0.2} -680 L 60 -460 Z`} fill="#fff" opacity={0.25} />
    <rect x={w * 0.66} y={-700} width={w * 0.28} height={700} fill={shadeOf(c, 0.6)} stroke={INK} strokeWidth={5} />
    <circle cx={w * 0.66 + 30} cy={-340} r={9} fill={BRASS} stroke={INK} strokeWidth={4} />
    {closed && <g transform={`translate(${w * 0.8} -480) rotate(-6)`}><path d="M-60 -60 L 0 -110 L 60 -60" fill="none" stroke={INK} strokeWidth={4} /><rect x={-80} y={-60} width={160} height={70} rx={6} fill={PAPERC} stroke={INK} strokeWidth={5} /><Tx x={0} y={-12} size={34} c="#B0453A">CLOSED</Tx></g>}
    <rect x={0} y={-140} width={w * 0.66} height={140} fill={shadeOf(c, 0.75)} stroke={INK} strokeWidth={5} />
  </g>
);
// brick factory (Akron 1898) with a sign that drops in (sign 0..1), chimney smoke drawn by the shot
export const Factory: React.FC<{ x: number; y: number; s: number; sign: number; id: string; text: string; sub?: string }> = ({ x, y, s, sign, id, text, sub }) => {
  const sy = -1200 * Math.pow(1 - sign, 2) + (sign >= 1 ? 0 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mat id={`${id}-br`} c={BRICK} hi={1.25} lo={0.7} v />
      {[[-380, -900], [300, -1000]].map(([cx, top], i) => <g key={i}><rect x={cx} y={top} width={80} height={-top} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={5} /><rect x={cx - 10} y={top} width={100} height={30} fill={shadeOf(BRICK, 0.7)} stroke={INK} strokeWidth={5} /></g>)}
      <path d="M-480 0 V -520 L -320 -620 L -160 -520 L 0 -620 L 160 -520 L 320 -620 L 480 -520 V 0 Z" fill={`url(#${id}-br)`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 10 }).map((_, r) => <path key={r} d={`M-480 ${-40 - r * 48} H 480`} stroke={shadeOf(BRICK, 0.8)} strokeWidth={3} opacity={0.6} />)}
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={-430 + i * 150} y={-420} width={90} height={150} rx={40} fill="#F2D58A" stroke={INK} strokeWidth={5} /><path d={`M${-385 + i * 150} -420 V -270`} stroke={INK} strokeWidth={4} /></g>)}
      <rect x={-90} y={-220} width={180} height={220} fill={WOOD_D} stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 ${sy})`}>
        <path d="M-300 -720 V -640 M 300 -720 V -640" stroke={INK} strokeWidth={6} />
        <rect x={-420} y={-860} width={840} height={150} rx={10} fill={PAPERC} stroke={INK} strokeWidth={6} />
        <Tx x={0} y={sub ? -790 : -765} size={text.length > 18 ? 50 : 62} ls={3}>{text}</Tx>
        {sub && <Tx x={0} y={-735} size={34} c="#8A3B32" ls={4}>{sub}</Tx>}
      </g>
    </g>
  );
};
// headstone in wet grass. Origin = bottom centre
export const Headstone: React.FC<{ x: number; y: number; s: number; id: string; wet?: number }> = ({ x, y, s, id, wet = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-st`} c="#8E8C86" hi={1.25} lo={0.68} />
    <ContactShadow x={10} y={0} rx={240} op={0.4} id={`${id}-sh`} />
    <path d="M-170 0 V -380 Q -170 -540 0 -540 Q 170 -540 170 -380 V 0 Z" fill={`url(#${id}-st)`} stroke={INK} strokeWidth={lw(s)} />
    <path d="M-150 -40 V -380 Q -150 -510 -20 -520" fill="none" stroke="#fff" strokeWidth={6} opacity={0.2} />
    <Tx x={0} y={-410} size={34} c="#3E3C38" ls={2}>CHARLES</Tx>
    <Tx x={0} y={-362} size={34} c="#3E3C38" ls={2}>GOODYEAR</Tx>
    <Tx x={0} y={-300} size={30} c="#3E3C38" w={700}>1800 – 1860</Tx>
    {wet > 0 && Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-140 + rnd(i) * 280} ${-480 + rnd(i + 4) * 300} v ${20 + rnd(i + 9) * 40}`} stroke="#fff" strokeWidth={3} opacity={0.25 * wet} />)}
    {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${-230 + i * 18} 0 l ${4 + rnd(i) * 8} ${-30 - rnd(i + 3) * 30} l 6 ${30 + rnd(i + 3) * 30}`} fill="#4E6B3A" stroke={INK} strokeWidth={3} strokeLinejoin="round" />)}
  </g>
);
// anvil. Origin = bottom centre
export const Anvil: React.FC<{ x: number; y: number; s: number; id: string; glow?: number }> = ({ x, y, s, id, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-an`} c={IRON} hi={1.5} lo={0.6} />
    <path d="M-70 0 L -50 -60 L -30 -60 L -30 -110 L -160 -110 Q -170 -150 -120 -160 L 130 -160 L 150 -130 L 40 -110 L 40 -60 L 60 -60 L 80 0 Z" fill={`url(#${id}-an)`} stroke={INK} strokeWidth={lw(s)} strokeLinejoin="round" />
    <path d="M-120 -152 H 120" stroke="#fff" strokeWidth={5} opacity={0.3} />
    {glow > 0 && <rect x={-40} y={-176} width={90} height={18} rx={8} fill={HOT} stroke={INK} strokeWidth={lw(s) * 0.8} opacity={glow} />}
  </g>
);
// a coin (spin 0..1 turns it edge-on; flat = lying on the ground)
export const Coin: React.FC<{ x: number; y: number; r: number; spin?: number; flat?: number; rot?: number }> = ({ x, y, r, spin = 0, flat = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(0.12, Math.abs(Math.cos(spin * Math.PI)))} ${1 - flat * 0.75})`}>
    <circle r={r} fill="#D9A93A" stroke={INK} strokeWidth={5} /><circle r={r * 0.72} fill="none" stroke="#A97E22" strokeWidth={4} />
    <text y={r * 0.3} fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.9} fill="#A97E22" textAnchor="middle">¢</text>
    <circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.15} fill="#fff" opacity={0.6} />
  </g>
);
// debt slip / IOU paper
export const IOU: React.FC<{ x: number; y: number; s: number; rot?: number; amt?: string }> = ({ x, y, s, rot = 0, amt = "$" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-55} width={180} height={110} rx={4} fill={PAPERC} stroke={INK} strokeWidth={lw(s)} />
    <Tx x={-70} y={-18} size={30} a="start" c="#8A3B32">I.O.U.</Tx>
    <Tx x={70} y={36} size={30} a="end">{amt}</Tx>
    <path d="M-70 8 H 20" stroke={INK} strokeWidth={3} opacity={0.4} />
  </g>
);
export { Tx };
