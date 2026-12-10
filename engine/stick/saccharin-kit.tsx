// Stickbelievable Short #12 props: Constantin Fahlberg and saccharin (Ira Remsen's lab, Johns Hopkins, Baltimore, 1878).
// Owner 2026-12-10: "upgrade the quality of characters and objects". Kit rules v2 (this file onward):
// - every object has volume: one material gradient (light from upper left), a darker side plane, a soft inner shadow and a hard
//   specular highlight (glass, porcelain, brass, varnish), plus a contact shadow where it touches a surface;
// - glass is see-through: pale fill at low opacity, a bright rim ellipse, a long specular streak and a darker edge on the shadow side;
// - liquids have a meniscus and a lighter surface ellipse; wood has grain; paper has a soft edge shadow;
// - outline 5 px on screen (lw), thinner 2-3 px detail lines inside.
// Period references: 1870s chemistry benches (wooden benches with cupboards, gas taps, Bunsen burners, brown reagent bottles with paper
// labels, porcelain evaporating dishes, Griffin beakers with a pouring lip), a Victorian dining room (patterned wallpaper, wainscot,
// candlesticks), the German saccharin works near Magdeburg (brick factory hall, tall chimney).
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { lw, WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat } from "./benz-kit";

export { WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat, lw };
export const CRUST = "#D98F45", CRUST_L = "#F2C27A", CRUMB = "#F7EAD0", PORCELAIN = "#F6F3EC", BROWNGLASS = "#6A3A1C",
  TILE = "#E6E1D3", WALLPAPER = "#6E3B3B", WAINSCOT = "#4A2E22", CLOTH = "#F4F0E6", PINK = "#F08DB4", SUGAR = "#FBFAF6", TAR = "#1C1A1A";

const Spec: React.FC<{ d: string; w: number; op?: number }> = ({ d, w, op = 0.85 }) => <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={w} strokeLinecap="round" opacity={op} />;

// ---------- the bread roll (hero object). Origin = bottom centre, 300 wide. bite = 0..2 bites taken from the right end ----------
export const Roll: React.FC<{ x: number; y: number; s: number; id: string; bite?: number; rot?: number; sparkle?: number; t?: number }> = ({ x, y, s, id, bite = 0, rot = 0, sparkle = 0, t = 0 }) => {
  const L = lw(s);
  const body = "M-150 -6 C -160 -70 -110 -150 0 -158 C 110 -150 160 -70 150 -6 Q 0 14 -150 -6 Z";
  const bites = [[150, -86, 62], [110, -150, 48]].slice(0, Math.ceil(bite)).map(([bx, by, r], i) => ({ bx, by, r: r * Math.min(1, bite - i) }));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <radialGradient id={`${id}-cr`} cx="0.38" cy="0.22" r="0.85"><stop offset="0" stopColor={CRUST_L} /><stop offset="0.55" stopColor={CRUST} /><stop offset="1" stopColor="#9A5524" /></radialGradient>
        <clipPath id={`${id}-in`}><path d={body} transform="translate(0 -4) scale(0.88)" /></clipPath>
        <mask id={`${id}-m`}><rect x={-200} y={-220} width={400} height={260} fill="#fff" />{bites.map((b, i) => <circle key={i} cx={b.bx} cy={b.by} r={b.r} fill="#000" />)}</mask>
      </defs>
      {/* crumb seen through the bite */}
      <g clipPath={`url(#${id}-in)`}>{bites.map((b, i) => <g key={i}><circle cx={b.bx} cy={b.by} r={b.r} fill={CRUMB} />
        {Array.from({ length: 9 }).map((_, k) => <ellipse key={k} cx={b.bx - b.r * 0.6 + rnd(k + i * 9) * b.r * 0.9} cy={b.by - b.r * 0.6 + rnd(k + 3 + i) * b.r * 1.2} rx={3 + rnd(k) * 4} ry={2 + rnd(k + 1) * 3} fill="#E2CDA4" />)}
        <circle cx={b.bx} cy={b.by} r={b.r} fill="none" stroke="#C9A06A" strokeWidth={6} opacity={0.6} /></g>)}</g>
      <g mask={`url(#${id}-m)`}>
        <path d={body} fill={`url(#${id}-cr)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        {/* the three score cuts, opened up and paler inside */}
        {[-70, 0, 70].map((cx, i) => <g key={i} transform={`translate(${cx} ${-96 + Math.abs(cx) * 0.25}) rotate(-28)`}>
          <path d="M-34 0 Q 0 -16 34 0 Q 0 12 -34 0 Z" fill="#F0CF92" stroke={shadeOf(CRUST, 0.6)} strokeWidth={3} />
          <path d="M-26 -2 Q 0 -12 26 -2" fill="none" stroke="#FFF1D2" strokeWidth={4} strokeLinecap="round" opacity={0.8} /></g>)}
        <path d="M-150 -6 Q 0 14 150 -6 Q 140 -30 120 -26 Q 0 -10 -120 -26 Q -140 -30 -150 -6 Z" fill="#000" opacity={0.16} />
        {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={-110 + rnd(i) * 200} cy={-130 + rnd(i + 5) * 70} r={1.8 + rnd(i + 2) * 1.6} fill="#FFF8E8" opacity={0.8} />)}
        <Spec d="M-110 -100 Q -80 -140 -20 -148" w={9} op={0.45} />
      </g>
      {sparkle > 0 && [[-60, -200, 0], [90, -190, 1], [170, -120, 2], [-170, -110, 3]].map(([sx, sy, i]) => { const k = sparkle * (0.6 + 0.4 * Math.sin(t * 0.35 + i * 1.9));
        return <path key={i} d={`M${sx} ${sy - 22 * k} Q ${sx + 3} ${sy - 3} ${sx + 22 * k} ${sy} Q ${sx + 3} ${sy + 3} ${sx} ${sy + 22 * k} Q ${sx - 3} ${sy + 3} ${sx - 22 * k} ${sy} Q ${sx - 3} ${sy - 3} ${sx} ${sy - 22 * k} Z`} fill="#FFE68A" stroke={INK} strokeWidth={3} />; })}
    </g>
  );
};

// ---------- glassware (origin = bottom centre). c = liquid colour, level 0..1, glow = the sweet one lights up ----------
const glassBits = (id: string, L: number, d: string, inner: string, level: number, c: string, top: number, h: number, w: number) => (
  <g>
    <defs><clipPath id={`${id}-gc`}><path d={inner} /></clipPath>
      <linearGradient id={`${id}-lq`} x1="0" x2="1"><stop offset="0" stopColor={mixC(c, "#fff", 0.25)} /><stop offset="0.6" stopColor={c} /><stop offset="1" stopColor={shadeOf(c, 0.6)} /></linearGradient></defs>
    <path d={d} fill="#E9F4F6" opacity={0.28} />
    {level > 0 && <g clipPath={`url(#${id}-gc)`}><rect x={-w} y={-h * level} width={w * 2} height={h * level + 4} fill={`url(#${id}-lq)`} opacity={0.92} />
      <ellipse cx={0} cy={-h * level} rx={w} ry={w * 0.16} fill={mixC(c, "#fff", 0.45)} /></g>}
    <path d={d} fill="none" stroke="#7FA6B2" strokeWidth={L * 1.8} opacity={0.35} strokeLinejoin="round" />
    <path d={d} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    <ellipse cx={0} cy={top} rx={w * 0.92} ry={w * 0.16} fill="none" stroke="#FFFFFF" strokeWidth={L * 0.7} opacity={0.75} />
  </g>
);
export const Beaker: React.FC<{ x: number; y: number; s: number; id: string; c?: string; level?: number; glow?: number; rot?: number; marks?: boolean }> = ({ x, y, s, id, c = "#E9D8A6", level = 0.4, glow = 0, rot = 0, marks = true }) => {
  const L = lw(s), w = 62, h = 170;
  const d = `M${-w} ${-h} Q ${-w - 14} ${-h - 14} ${-w - 22} ${-h - 10} L ${-w} ${-h + 6} V -10 Q ${-w} 0 ${-w + 10} 0 H ${w - 10} Q ${w} 0 ${w} -10 V ${-h} Z`;
  const inner = `M${-w + 4} ${-h} V -12 Q ${-w + 4} -4 ${-w + 12} -4 H ${w - 12} Q ${w - 4} -4 ${w - 4} -12 V ${-h} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {glow > 0 && <g opacity={glow}><defs><radialGradient id={`${id}-gw`}><stop offset="0" stopColor="#FFF2B0" stopOpacity={0.95} /><stop offset="1" stopColor="#FFD86A" stopOpacity={0} /></radialGradient></defs>
        <circle cx={0} cy={-h * 0.45} r={190} fill={`url(#${id}-gw)`} /></g>}
      <ContactShadow x={0} y={2} rx={w + 26} id={`${id}-bs`} op={0.35} />
      {glassBits(id, L, d, inner, level, c, -h, h, w)}
      {marks && [0.3, 0.5, 0.7].map((k) => <path key={k} d={`M${w - 30} ${-h * k} H ${w - 8}`} stroke={INK} strokeWidth={2.5} opacity={0.55} />)}
      <Spec d={`M${-w + 16} ${-h + 20} V -26`} w={9} op={0.7} /><Spec d={`M${-w + 32} ${-h + 30} V ${-h + 70}`} w={4} op={0.5} />
    </g>
  );
};
export const Flask: React.FC<{ x: number; y: number; s: number; id: string; c?: string; level?: number; rot?: number }> = ({ x, y, s, id, c = "#9FC7A0", level = 0.35, rot = 0 }) => {
  const L = lw(s), w = 80, h = 210;
  const d = `M-20 ${-h} H 20 V ${-h + 70} L ${w} -12 Q ${w + 4} 0 ${w - 10} 0 H ${-w + 10} Q ${-w - 4} 0 ${-w} -12 L -20 ${-h + 70} Z`;
  const inner = `M-16 ${-h} H 16 V ${-h + 72} L ${w - 5} -12 Q ${w - 4} -4 ${w - 14} -4 H ${-w + 14} Q ${-w + 4} -4 ${-w + 5} -12 L -16 ${-h + 72} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ContactShadow x={0} y={2} rx={w + 26} id={`${id}-fs`} op={0.35} />
      {glassBits(id, L, d, inner, level, c, -h, h, w)}
      <rect x={-24} y={-h - 8} width={48} height={14} rx={6} fill="#E9F4F6" opacity={0.5} stroke={INK} strokeWidth={L * 0.8} />
      <Spec d={`M-8 ${-h + 14} V ${-h + 60} L ${-w + 26} -28`} w={8} op={0.7} />
    </g>
  );
};
export const Vial: React.FC<{ x: number; y: number; s: number; id: string; c?: string; level?: number; rot?: number }> = ({ x, y, s, id, c = "#C9B8E0", level = 0.5, rot = 0 }) => {
  const L = lw(s), w = 22, h = 150;
  const d = `M${-w} ${-h} V -22 A ${w} ${w} 0 0 0 ${w} -22 V ${-h} Z`, inner = `M${-w + 4} ${-h} V -22 A ${w - 4} ${w - 4} 0 0 0 ${w - 4} -22 V ${-h} Z`;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{glassBits(id, L, d, inner, level, c, -h, h, w)}<Spec d={`M${-w + 7} ${-h + 14} V -30`} w={5} op={0.7} /></g>;
};
// porcelain evaporating dish with a crust of white crystals (the source of the sweetness: an over-boiled dish)
export const Dish: React.FC<{ x: number; y: number; s: number; id: string; crystals?: number; glow?: number }> = ({ x, y, s, id, crystals = 1, glow = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <g opacity={glow}><defs><radialGradient id={`${id}-gw`}><stop offset="0" stopColor="#FFF2B0" stopOpacity={0.95} /><stop offset="1" stopColor="#FFD86A" stopOpacity={0} /></radialGradient></defs><circle cx={0} cy={-60} r={210} fill={`url(#${id}-gw)`} /></g>}
      <ContactShadow x={0} y={2} rx={130} id={`${id}-ds`} op={0.35} />
      <Mat id={`${id}-pm`} c={PORCELAIN} lo={0.78} />
      <path d="M-120 -70 Q -110 0 0 0 Q 110 0 120 -70 Z" fill={`url(#${id}-pm)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <ellipse cx={0} cy={-70} rx={120} ry={22} fill="#D9D3C6" stroke={INK} strokeWidth={L} />
      <path d="M-120 -70 L -146 -78 Q -140 -64 -118 -62" fill={PORCELAIN} stroke={INK} strokeWidth={L * 0.8} strokeLinejoin="round" />
      {crystals > 0 && <g opacity={crystals}><ellipse cx={0} cy={-66} rx={96} ry={14} fill="#FFFFFF" />
        {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={-86 + rnd(i) * 170} y={-74 + rnd(i + 7) * 12} width={5 + rnd(i + 2) * 6} height={4 + rnd(i + 3) * 5} transform={`rotate(${rnd(i + 4) * 90} ${-86 + rnd(i) * 170} ${-74 + rnd(i + 7) * 12})`} fill="#F4F8FF" stroke="#AFC0D0" strokeWidth={1.4} />)}</g>}
      <Spec d="M-92 -50 Q -70 -18 -30 -12" w={7} op={0.6} />
    </g>
  );
};
export const Bottle: React.FC<{ x: number; y: number; s: number; id: string; label?: string; c?: string }> = ({ x, y, s, id, label, c = BROWNGLASS }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ContactShadow x={0} y={2} rx={70} id={`${id}-bs`} op={0.3} />
      <Mat id={`${id}-bm`} c={c} hi={1.5} lo={0.55} />
      <path d="M-50 0 V -150 Q -50 -176 -22 -184 V -214 H 22 V -184 Q 50 -176 50 -150 V 0 Z" fill={`url(#${id}-bm)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M-26 -214 Q -30 -246 0 -248 Q 30 -246 26 -214 Z" fill={mixC(c, "#ffffff", 0.3)} stroke={INK} strokeWidth={L * 0.8} />
      {label && <g><rect x={-40} y={-120} width={80} height={60} rx={4} fill={PAPERC} stroke={INK} strokeWidth={L * 0.6} /><rect x={-34} y={-114} width={68} height={48} fill="none" stroke={RED} strokeWidth={2} />
        <Tx x={0} y={-82} size={label.length > 6 ? 11 : 15} w={900}>{label}</Tx></g>}
      <Spec d="M-36 -150 V -20" w={7} op={0.45} /><Spec d="M-12 -200 V -186" w={4} op={0.5} />
    </g>
  );
};
export const Bunsen: React.FC<{ x: number; y: number; s: number; id: string; flame?: number; t?: number }> = ({ x, y, s, id, flame = 1, t = 0 }) => {
  const L = lw(s), f = 1 + Math.sin(t * 0.9) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ContactShadow x={0} y={2} rx={70} id={`${id}-us`} op={0.35} />
      <Mat id={`${id}-br`} c={BRASS} hi={1.4} lo={0.6} />
      <path d="M-56 0 Q -56 -24 -30 -26 H 30 Q 56 -24 56 0 Z" fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
      <rect x={-14} y={-170} width={28} height={146} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
      <rect x={-18} y={-80} width={36} height={22} rx={4} fill={shadeOf(BRASS, 0.8)} stroke={INK} strokeWidth={L * 0.8} />
      <path d="M14 -40 H 70" stroke={INK} strokeWidth={L * 3} /><path d="M14 -40 H 70" stroke="#7A4A3A" strokeWidth={L * 1.8} />
      <Spec d="M-6 -160 V -90" w={5} op={0.55} />
      {flame > 0 && <g transform={`translate(0 -170) scale(${flame * f})`}>
        <path d="M-16 0 Q -20 -60 0 -110 Q 20 -60 16 0 Z" fill="#7FB2FF" opacity={0.55} /><path d="M-9 0 Q -10 -36 0 -64 Q 10 -36 9 0 Z" fill="#3F6FE0" opacity={0.85} /></g>}
    </g>
  );
};
export const CoalTar: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ContactShadow x={0} y={2} rx={90} id={`${id}-ts`} op={0.35} />
      <path d="M-70 0 V -150 Q -70 -164 -56 -164 H 56 Q 70 -164 70 -150 V 0 Z" fill="#E9F4F6" opacity={0.3} />
      <path d="M-66 -4 V -110 Q -30 -122 0 -112 Q 30 -102 66 -114 V -4 Z" fill={TAR} />
      <path d="M-50 -112 Q -20 -118 10 -110" stroke="#6A6A70" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-70 0 V -150 Q -70 -164 -56 -164 H 56 Q 70 -164 70 -150 V 0 Z" fill="none" stroke={INK} strokeWidth={L} />
      <rect x={-74} y={-182} width={148} height={22} rx={6} fill={WOOD} stroke={INK} strokeWidth={L * 0.8} />
      <rect x={-46} y={-80} width={92} height={46} rx={3} fill={PAPERC} stroke={INK} strokeWidth={L * 0.6} /><Tx x={0} y={-50} size={17} w={900}>COAL TAR</Tx>
      <Spec d="M-56 -146 V -12" w={8} op={0.5} />
    </g>
  );
};

// ---------- the lab (origin = top-left of a 1080 x 1920 frame; bench top at y = top) ----------
export const LabWall: React.FC<{ id: string; night?: number; t?: number }> = ({ id, night = 0, t = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#D8D0BE" />
    {Array.from({ length: 30 }).map((_, j) => Array.from({ length: 14 }).map((_, i) => <rect key={`${i}-${j}`} x={-300 + i * 130 + (j % 2) * 65} y={600 + j * 60} width={126} height={56} fill={TILE} stroke="#C9C1AF" strokeWidth={3} />))}
    <rect x={-300} y={560} width={1700} height={44} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    {/* window */}
    <g transform="translate(620 -80)"><rect x={0} y={0} width={420} height={560} fill={night ? "#1E2C46" : "#BFD8E6"} stroke={INK} strokeWidth={6} />
      {night > 0 && <circle cx={300} cy={120} r={34} fill="#F6EFC8" opacity={0.9} />}
      <path d="M210 0 V 560 M0 280 H 420" stroke={WOOD_D} strokeWidth={18} /><rect x={-20} y={548} width={460} height={30} fill={WOOD} stroke={INK} strokeWidth={5} /></g>
    {/* shelves with bottles */}
    {[200, 420].map((sy, r) => <g key={r}><rect x={-300} y={sy} width={880} height={26} fill={WOOD} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <Bottle key={i} x={-200 + i * 130} y={sy} s={0.62 + rnd(i + r * 7) * 0.12} id={`${id}-sb${r}${i}`} c={[BROWNGLASS, "#3E5A46", "#5A4A6A", BROWNGLASS][(i + r) % 4]} label={["HCl", "NH3", "PCl5", "H2SO4", "ACID", "SALT"][(i + r * 2) % 6]} />)}</g>)}
    {/* gas lamp */}
    <g transform="translate(560 200)"><path d="M0 0 V 60 Q 0 80 20 80" fill="none" stroke={BRASS} strokeWidth={8} /><path d="M10 80 H 50 L 42 150 H 18 Z" fill="#FFF0C0" stroke={INK} strokeWidth={5} opacity={0.95} /></g>
  </g>
);
export const Bench: React.FC<{ top: number; id: string; x0?: number; x1?: number }> = ({ top, id, x0 = -300, x1 = 1400 }) => (
  <g>
    <Mat id={`${id}-bt`} c="#6E4A30" v hi={1.25} lo={0.75} />
    <rect x={x0} y={top} width={x1 - x0} height={46} fill={`url(#${id}-bt)`} stroke={INK} strokeWidth={6} />
    <path d={`M${x0} ${top + 8} H ${x1}`} stroke="#fff" strokeWidth={4} opacity={0.22} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x0 + 80 + i * 260} ${top + 18} q 60 -6 120 2 q 50 6 100 -2`} fill="none" stroke={WOOD_D} strokeWidth={3} opacity={0.55} />)}
    <rect x={x0} y={top + 46} width={x1 - x0} height={1200} fill={WOOD} />
    <rect x={x0} y={top + 46} width={x1 - x0} height={40} fill="#000" opacity={0.25} />
    {Array.from({ length: 7 }).map((_, i) => { const cx = x0 + 40 + i * 250; return <g key={i}><rect x={cx} y={top + 110} width={210} height={380} rx={6} fill={shadeOf(WOOD, 0.92)} stroke={INK} strokeWidth={5} />
      <rect x={cx + 22} y={top + 132} width={166} height={336} rx={4} fill="none" stroke={WOOD_D} strokeWidth={4} /><circle cx={cx + 180} cy={top + 300} r={10} fill={BRASS} stroke={INK} strokeWidth={3} /></g>; })}
  </g>
);
// the wash basin he walks past (porcelain bowl, jug, soap, towel) on a wooden stand. Origin = floor centre
export const Washstand: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ContactShadow x={0} y={4} rx={200} id={`${id}-ws`} op={0.3} />
      <Mat id={`${id}-wd`} c={WOOD} hi={1.25} lo={0.7} />
      <rect x={-170} y={-420} width={340} height={40} fill={`url(#${id}-wd)`} stroke={INK} strokeWidth={L} />
      {[-150, 130].map((lx) => <rect key={lx} x={lx} y={-380} width={22} height={380} fill={WOOD_D} stroke={INK} strokeWidth={L * 0.8} />)}
      <rect x={-150} y={-120} width={300} height={18} fill={WOOD_D} stroke={INK} strokeWidth={L * 0.8} />
      <Mat id={`${id}-pc`} c={PORCELAIN} lo={0.8} />
      <path d="M-140 -420 Q -130 -360 0 -350 Q 130 -360 140 -420 Z" fill={`url(#${id}-pc)`} stroke={INK} strokeWidth={L} />
      <ellipse cx={0} cy={-420} rx={140} ry={20} fill="#BFD6DE" stroke={INK} strokeWidth={L} />
      <g transform="translate(96 -440)"><path d="M-40 0 Q -50 -80 -26 -120 L -34 -150 H 30 L 24 -120 Q 50 -80 40 0 Z" fill={`url(#${id}-pc)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        <path d="M36 -110 Q 70 -100 46 -60" fill="none" stroke={INK} strokeWidth={L * 1.6} /><path d="M36 -110 Q 70 -100 46 -60" fill="none" stroke={PORCELAIN} strokeWidth={L * 0.7} />
        <path d="M-34 -60 H 34" stroke="#3F6FA8" strokeWidth={6} /><Spec d="M-28 -100 Q -34 -60 -26 -14" w={6} op={0.6} /></g>
      <rect x={-112} y={-448} width={66} height={30} rx={12} fill="#F2E4B8" stroke={INK} strokeWidth={L * 0.8} /><Spec d="M-100 -440 H -64" w={4} op={0.6} />
      <path d="M-170 -400 Q -190 -300 -176 -180 H -150 Q -160 -300 -150 -400 Z" fill="#F4F0E6" stroke={INK} strokeWidth={L * 0.8} /><path d="M-170 -230 H -152" stroke={RED} strokeWidth={6} />
    </g>
  );
};

// ---------- dinner (Victorian dining room at night) ----------
export const DiningRoom: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill={WALLPAPER} />
    {Array.from({ length: 14 }).map((_, j) => Array.from({ length: 10 }).map((_, i) => <g key={`${i}-${j}`} transform={`translate(${-260 + i * 170 + (j % 2) * 85} ${-260 + j * 150})`}>
      <path d="M0 -30 Q 20 -10 0 30 Q -20 -10 0 -30 Z M-26 0 Q 0 8 26 0 Q 0 -8 -26 0 Z" fill="#7E4848" /></g>))}
    <rect x={-300} y={1180} width={1700} height={1200} fill={WAINSCOT} /><rect x={-300} y={1160} width={1700} height={30} fill={shadeOf(WAINSCOT, 1.3)} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-260 + i * 240} y={1230} width={200} height={360} rx={6} fill="none" stroke={shadeOf(WAINSCOT, 0.7)} strokeWidth={8} />)}
    <g transform="translate(640 220)"><rect x={0} y={0} width={300} height={400} fill="#14203A" stroke={INK} strokeWidth={6} /><path d="M150 0 V 400 M0 200 H 300" stroke={WOOD_D} strokeWidth={14} />
      <path d="M-50 -30 Q 30 200 -20 460 H -70 V -30 Z M350 -30 Q 270 200 320 460 H 370 V -30 Z" fill="#8A2E34" stroke={INK} strokeWidth={5} /></g>
    <g transform="translate(120 260)"><rect x={0} y={0} width={240} height={300} fill="#C9A24A" stroke={INK} strokeWidth={6} /><rect x={20} y={20} width={200} height={260} fill="#5A6A5A" />
      <path d="M20 220 Q 80 150 130 200 Q 180 120 220 180 V 280 H 20 Z" fill="#3E4E3E" /></g>
  </g>
);
export const Table: React.FC<{ top: number; id: string; x0?: number; x1?: number }> = ({ top, id, x0 = -300, x1 = 1400 }) => (
  <g>
    <Mat id={`${id}-tc`} c={CLOTH} v hi={1.03} lo={0.86} />
    <rect x={x0} y={top} width={x1 - x0} height={1400} fill={`url(#${id}-tc)`} stroke={INK} strokeWidth={6} />
    <rect x={x0} y={top} width={x1 - x0} height={22} fill="#fff" opacity={0.5} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${x0 + 120 + i * 220} ${top + 60} q -10 300 6 700`} fill="none" stroke="#D9D0BE" strokeWidth={5} />)}
  </g>
);
export const Candle: React.FC<{ x: number; y: number; s: number; id: string; t?: number }> = ({ x, y, s, id, t = 0 }) => {
  const L = lw(s), f = 1 + Math.sin(t * 0.7) * 0.08 + Math.sin(t * 1.9) * 0.04;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><radialGradient id={`${id}-cg`}><stop offset="0" stopColor="#FFE2A0" stopOpacity={0.7} /><stop offset="1" stopColor="#FFB050" stopOpacity={0} /></radialGradient></defs>
      <circle cx={0} cy={-300} r={320 * f} fill={`url(#${id}-cg)`} />
      <Mat id={`${id}-cb`} c={BRASS} hi={1.45} lo={0.6} />
      <path d="M-70 0 Q -70 -26 -20 -30 L -12 -150 H 12 L 20 -30 Q 70 -26 70 0 Z" fill={`url(#${id}-cb)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <ellipse cx={0} cy={-150} rx={40} ry={10} fill={`url(#${id}-cb)`} stroke={INK} strokeWidth={L * 0.8} />
      <rect x={-18} y={-290} width={36} height={140} rx={4} fill="#F8F2E0" stroke={INK} strokeWidth={L * 0.8} /><Spec d="M-8 -280 V -170" w={5} op={0.6} />
      <path d={`M0 -290 V -300`} stroke={INK} strokeWidth={3} />
      <g transform={`translate(0 -300) scale(${f})`}><path d="M0 -50 Q 16 -20 10 0 Q 0 8 -10 0 Q -16 -20 0 -50 Z" fill="#FFC85A" /><path d="M0 -30 Q 7 -14 4 -2 Q 0 2 -4 -2 Q -7 -14 0 -30 Z" fill="#FFF6D8" /></g>
    </g>
  );
};
export const Plate: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}><ContactShadow x={0} y={10} rx={200} id={`${id}-ps`} op={0.25} />
    <ellipse cx={0} cy={0} rx={200} ry={50} fill={PORCELAIN} stroke={INK} strokeWidth={L} /><ellipse cx={0} cy={2} rx={140} ry={32} fill="#ECE7DC" stroke="#C9C1AF" strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={178} ry={43} fill="none" stroke="#3F6FA8" strokeWidth={4} opacity={0.7} /><Spec d="M-150 -14 Q -110 -34 -40 -40" w={6} op={0.6} /></g>;
};
export const Cup: React.FC<{ x: number; y: number; s: number; id: string; t?: number; steam?: number }> = ({ x, y, s, id, t = 0, steam = 1 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={6} rx={110} id={`${id}-cs`} op={0.3} />
    <ellipse cx={0} cy={0} rx={110} ry={24} fill={PORCELAIN} stroke={INK} strokeWidth={L} />
    <Mat id={`${id}-cp`} c={PORCELAIN} lo={0.8} />
    <path d="M-66 -120 Q -64 -10 0 -6 Q 64 -10 66 -120 Z" fill={`url(#${id}-cp)`} stroke={INK} strokeWidth={L} />
    <path d="M62 -100 Q 116 -96 104 -56 Q 94 -30 56 -36" fill="none" stroke={INK} strokeWidth={L * 2.4} /><path d="M62 -100 Q 116 -96 104 -56 Q 94 -30 56 -36" fill="none" stroke={PORCELAIN} strokeWidth={L * 1.2} />
    <ellipse cx={0} cy={-120} rx={66} ry={14} fill="#7A4A2A" stroke={INK} strokeWidth={L * 0.8} /><ellipse cx={-14} cy={-122} rx={30} ry={5} fill="#A8784A" />
    <Spec d="M-50 -100 Q -48 -40 -26 -20" w={7} op={0.55} />
    {steam > 0 && [0, 1, 2].map((i) => { const k = (t * 0.02 + i / 3) % 1; return <path key={i} d={`M${-20 + i * 20} ${-140 - k * 120} q 16 -20 0 -40 q -16 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={steam * (1 - k) * 0.6} />; })}
  </g>;
};

// ---------- paperwork ----------
export const Journal: React.FC<{ x: number; y: number; s: number; rot?: number; id: string; k?: number }> = ({ x, y, s, rot = 0, id, k = 1 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-286} y={-386} width={600} height={800} fill="#000" opacity={0.22} />
      <Mat id={`${id}-jp`} c="#F2EAD6" v hi={1.04} lo={0.9} />
      <rect x={-300} y={-400} width={600} height={800} fill={`url(#${id}-jp)`} stroke={INK} strokeWidth={L} />
      <Tx x={0} y={-340} size={22} w={700} ls={3}>JOURNAL OF CHEMISTRY</Tx><path d="M-240 -320 H 240" stroke={INK} strokeWidth={3} />
      <Tx x={0} y={-250} size={30} w={900}>ON THE OXIDATION OF</Tx><Tx x={0} y={-212} size={30} w={900}>ORTHO-TOLUENESULFAMIDE</Tx>
      <g opacity={k}><Tx x={0} y={-140} size={40} w={900} c="#2A3A6A">IRA REMSEN</Tx><Tx x={0} y={-96} size={28} w={700}>AND</Tx><Tx x={0} y={-50} size={40} w={900} c="#2A3A6A">C. FAHLBERG</Tx></g>
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-240 ${10 + i * 40} H ${240 - (i % 3) * 50}`} stroke={INK} strokeWidth={8} opacity={0.15} />)}
      <Tx x={200} y={370} size={30} w={900}>1879</Tx>
    </g>
  );
};
export const Letter: React.FC<{ x: number; y: number; s: number; rot?: number; id: string; k?: number }> = ({ x, y, s, rot = 0, id, k = 1 }) => {
  const L = lw(s), txt = "Fahlberg is a scoundrel.";
  const n = Math.round(txt.length * k);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-266} y={-336} width={540} height={700} fill="#000" opacity={0.22} />
      <Mat id={`${id}-lp`} c="#F6EFDD" v hi={1.03} lo={0.9} />
      <rect x={-280} y={-350} width={540} height={700} fill={`url(#${id}-lp)`} stroke={INK} strokeWidth={L} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-240 ${-250 + i * 50} H 220`} stroke="#9FB6D0" strokeWidth={2} opacity={0.7} />)}
      <Tx x={-230} y={-270} size={30} w={500} a="start" c="#2A3A6A">My dear friend,</Tx>
      {[-200, -150].map((yy, i) => <path key={i} d={`M-230 ${yy} q 40 -12 80 0 t 80 0 t 80 0 t 80 0 t 60 0`} fill="none" stroke="#2A3A6A" strokeWidth={4} opacity={0.6} />)}
      <Tx x={-230} y={-50} size={44} w={800} a="start" c="#2A3A6A">{txt.slice(0, Math.max(0, n))}</Tx>
      {k >= 1 && <path d="M-230 -30 Q 0 -10 240 -34" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />}
      {[60, 110].map((yy, i) => <path key={i} d={`M-230 ${yy} q 40 -12 80 0 t 80 0 t 80 0 t 80 0`} fill="none" stroke="#2A3A6A" strokeWidth={4} opacity={0.6} />)}
      <Tx x={120} y={240} size={40} w={500} c="#2A3A6A">I. Remsen</Tx>
    </g>
  );
};
// the German saccharin works near Magdeburg (1886): brick hall, sawtooth roof, tall chimney
export const Factory: React.FC<{ x: number; y: number; s: number; id: string; t?: number }> = ({ x, y, s, id, t = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mat id={`${id}-fb`} c="#A4503A" hi={1.15} lo={0.72} />
      <rect x={560} y={-1100} width={110} height={1100} fill={`url(#${id}-fb)`} stroke={INK} strokeWidth={L} />
      {[0, 1, 2].map((i) => <rect key={i} x={552} y={-1100 + i * 30} width={126} height={14} fill={shadeOf("#A4503A", 0.7)} stroke={INK} strokeWidth={L * 0.5} />)}
      {Array.from({ length: 6 }).map((_, i) => { const k = (t * 0.012 + i / 6) % 1; return <circle key={i} cx={615 + k * 260 + Math.sin(k * 6 + i) * 30} cy={-1140 - k * 500} r={50 + k * 120} fill="#8A8680" opacity={(1 - k) * 0.55} />; })}
      <rect x={-60} y={-560} width={760} height={560} fill={`url(#${id}-fb)`} stroke={INK} strokeWidth={L} />
      {Array.from({ length: 14 }).map((_, j) => <path key={j} d={`M-60 ${-540 + j * 40} H 700`} stroke={shadeOf("#A4503A", 0.8)} strokeWidth={3} />)}
      <path d={`M-60 -560 ${Array.from({ length: 4 }).map((_, i) => `L ${-60 + i * 190} -700 L ${-60 + i * 190 + 190} -560`).join(" ")}`} fill="#4A4448" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${-60 + i * 190} -700 V -560`} stroke="#9FC0D0" strokeWidth={10} />)}
      {Array.from({ length: 4 }).map((_, i) => <g key={i}><path d={`M${-10 + i * 180} -80 V -360 A 60 60 0 0 1 ${110 + i * 180} -360 V -80 Z`} fill="#2A3240" stroke={INK} strokeWidth={L * 0.8} />
        <path d={`M${50 + i * 180} -410 V -80 M${-10 + i * 180} -250 H ${110 + i * 180}`} stroke="#E9E2D2" strokeWidth={5} /></g>)}
      <rect x={60} y={-520} width={520} height={80} fill="#F2EAD6" stroke={INK} strokeWidth={L * 0.8} /><Tx x={320} y={-466} size={46} w={900} ls={4}>SACCHARIN-FABRIK</Tx>
    </g>
  );
};
export const MoneyBag: React.FC<{ x: number; y: number; s: number; id: string; rot?: number }> = ({ x, y, s, id, rot = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={140} id={`${id}-ms`} op={0.35} />
    <Mat id={`${id}-mb`} c="#C9B48A" hi={1.2} lo={0.7} />
    <path d="M-120 -10 Q -150 -170 -40 -220 L -60 -260 Q 0 -280 60 -260 L 40 -220 Q 150 -170 120 -10 Q 0 20 -120 -10 Z" fill={`url(#${id}-mb)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    <path d="M-48 -224 Q 0 -206 48 -224" fill="none" stroke="#6A4A2A" strokeWidth={L * 1.4} />
    <Tx x={0} y={-80} size={110} w={900} c="#3E6B3E">$</Tx>
    {[[-150, 0], [140, -4], [-100, 10]].map(([cx, cy], i) => <g key={i}><ellipse cx={cx} cy={cy} rx={34} ry={12} fill="#E9C46A" stroke={INK} strokeWidth={L * 0.6} /><ellipse cx={cx - 6} cy={cy - 3} rx={14} ry={4} fill="#FFF2C0" /></g>)}
  </g>;
};
export const SugarCubes: React.FC<{ x: number; y: number; s: number; n: number; id: string }> = ({ x, y, s, n, id }) => {
  const L = lw(s), cols = 10;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => { const c = i % cols, r = Math.floor(i / cols), cx = (c - cols / 2) * 46 + (r % 2) * 10, cy = -r * 40;
      return <g key={i} transform={`translate(${cx} ${cy})`}><path d="M0 -36 L 22 -44 L 44 -36 L 44 0 L 22 6 L 0 0 Z" fill={SUGAR} stroke={INK} strokeWidth={L * 0.5} />
        <path d="M0 -36 L 22 -28 L 44 -36 M22 -28 V 6" fill="none" stroke="#C9C4B8" strokeWidth={2} /><path d="M22 -28 L 44 -36 L 44 0 L 22 6 Z" fill="#000" opacity={0.08} /></g>; })}
  </g>;
};
// modern: café table, a mug of coffee and the little pink sweetener packet (unbranded)
export const Packet: React.FC<{ x: number; y: number; s: number; id: string; rot?: number; torn?: number }> = ({ x, y, s, id, rot = 0, torn = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-96} y={-56} width={200} height={124} rx={8} fill="#000" opacity={0.2} />
    <Mat id={`${id}-pk`} c={PINK} hi={1.2} lo={0.8} />
    <path d={`M-104 -64 H ${104 - torn * 30} L ${104 - torn * 20} -40 L ${104} -30 V 60 H -104 Z`} fill={`url(#${id}-pk)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-104 + i * 18} 60 v -8`} stroke="#fff" strokeWidth={3} opacity={0.7} />)}
    <rect x={-74} y={-30} width={148} height={56} rx={28} fill="#fff" opacity={0.9} /><Tx x={0} y={8} size={26} w={900} c="#C0306A">SWEETENER</Tx>
    <Spec d="M-90 -50 H 40" w={5} op={0.5} />
  </g>;
};
export const Mug: React.FC<{ x: number; y: number; s: number; id: string; t?: number }> = ({ x, y, s, id, t = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={6} rx={130} id={`${id}-mgs`} op={0.32} />
    <Mat id={`${id}-mg`} c="#2E5A6E" hi={1.3} lo={0.65} />
    <path d="M90 -150 Q 160 -150 150 -90 Q 140 -40 86 -50" fill="none" stroke={INK} strokeWidth={L * 3.4} /><path d="M90 -150 Q 160 -150 150 -90 Q 140 -40 86 -50" fill="none" stroke="#2E5A6E" strokeWidth={L * 1.8} />
    <path d="M-96 -200 V -20 Q -96 4 -70 4 H 70 Q 96 4 96 -20 V -200 Z" fill={`url(#${id}-mg)`} stroke={INK} strokeWidth={L} />
    <ellipse cx={0} cy={-200} rx={96} ry={22} fill="#5A3420" stroke={INK} strokeWidth={L * 0.8} /><ellipse cx={-10} cy={-202} rx={60} ry={12} fill="#C99A6A" opacity={0.85} />
    <Spec d="M-76 -180 V -30" w={10} op={0.35} />
    {[0, 1, 2].map((i) => { const k = (t * 0.02 + i / 3) % 1; return <path key={i} d={`M${-30 + i * 30} ${-230 - k * 140} q 18 -24 0 -48 q -18 -24 0 -48`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={(1 - k) * 0.55} />; })}
  </g>;
};
export const Cafe: React.FC<{ id: string; top: number }> = ({ id, top }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9D9C2" />
    <rect x={-300} y={-300} width={1700} height={top + 300} fill="#D4BFA2" />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={-100 + i * 260} cy={300 + (i % 2) * 140} r={120 + (i % 3) * 30} fill={["#FFD38A", "#FFB86A", "#F6E2B8"][i % 3]} opacity={0.35} />)}
    <rect x={-200} y={top - 640} width={560} height={420} fill="#9FC7D9" stroke="#5A4A3A" strokeWidth={14} opacity={0.8} />
    <Mat id={`${id}-ct`} c="#B98A5E" v hi={1.2} lo={0.8} />
    <rect x={-300} y={top} width={1700} height={1400} fill={`url(#${id}-ct)`} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-300 ${top + 40 + i * i * 14} H 1400`} stroke="#A07450" strokeWidth={4} opacity={0.6} />)}
    <path d={`M-300 ${top + 10} H 1400`} stroke="#fff" strokeWidth={6} opacity={0.3} />
  </g>
);
