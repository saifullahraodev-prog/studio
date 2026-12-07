// Stickbelievable Short #9 props: Wilson Greatbatch and the implantable pacemaker (1956 -> today).
// Same professional-look rules as goodyear-kit: base colour + ONE material gradient (Mat), one shadow side, one white highlight,
// a contact shadow on the ground, the screen-constant 5 px ink outline (lw), one design per object reused in every shot.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { lw, WOOD, WOOD_D, BRASS, PAPERC, RED } from "./benedictus-kit";
import { ContactShadow, IRON, IRON_L, KIT_FLOOR, Mat, mixC, Tx } from "./goodyear-kit";

export { WOOD, WOOD_D, BRASS, PAPERC, RED, KIT_FLOOR, mixC, Tx, ContactShadow, IRON, IRON_L, Mat };
export const BROWN = "#7A4520", BLACK = "#1E1C1C", ORANGE = "#F08A24", GREEN = "#2FA04E", GOLD = "#C9A23A", RES_BODY = "#E2CB98",
  PHOSPHOR = "#7CFFB0", CRT = "#0C241D", PANEL = "#6E7B70", EPOXY = "#E3B65E", MINT = "#BCD6C8", HEART = "#D9394A", STEEL = "#C9CDD2",
  BARN = "#8A5A3C", SHEET = "#F3F1EA", GOWN = "#A9C6DA";
export const OK_BANDS = [BROWN, BLACK, ORANGE], WRONG_BANDS = [BROWN, BLACK, GREEN];

// heartbeat pulse 0..1 (1 right on the beat, decays) for glows and pumping
export const beatK = (t: number, period: number, ofs = 0) => { const p = (((t - ofs) % period) + period) % period; return Math.exp(-p / 4); };

// ---------- THE RESISTOR (hero object). Origin = centre; body 120 x 40, leads 260 end to end at s = 1 ----------
// bands = 3 colour bands (+ gold tolerance band); ring = index of a band to circle in red
const RB = "M-60 -14 Q -60 -20 -52 -20 L -40 -20 Q -34 -14 -28 -14 L 28 -14 Q 34 -20 40 -20 L 52 -20 Q 60 -20 60 -14 L 60 14 Q 60 20 52 20 L 40 20 Q 34 14 28 14 L -28 14 Q -34 20 -40 20 L -52 20 Q -60 20 -60 14 Z";
export const Resistor: React.FC<{ x: number; y: number; s: number; id: string; bands: string[]; rot?: number; ring?: number; leads?: number }> = ({ x, y, s, id, bands, rot = 0, ring = -1, leads = 1 }) => {
  const L = lw(s), bx = [-50, -24, -6];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M${-130 * leads} 0 H ${130 * leads}`} stroke={INK} strokeWidth={L + 5} strokeLinecap="round" />
      <path d={`M${-130 * leads} 0 H ${130 * leads}`} stroke={STEEL} strokeWidth={5} strokeLinecap="round" />
      <Mat id={`${id}-b`} c={RES_BODY} v hi={1.3} lo={0.7} />
      <path d={RB} fill={`url(#${id}-b)`} />
      {bands.map((c, i) => <rect key={i} x={bx[i]} y={i === 0 ? -20 : -14} width={11} height={i === 0 ? 40 : 28} fill={c} />)}
      <rect x={34} y={-19} width={9} height={38} fill={GOLD} />
      <path d="M-50 -10 H 44" stroke="#fff" strokeWidth={4} opacity={0.45} strokeLinecap="round" />
      <path d={RB} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      {ring >= 0 && <circle cx={bx[ring] + 5} cy={0} r={34} fill="none" stroke={RED} strokeWidth={L * 1.2} />}
    </g>
  );
};

// ---------- a wooden box of tiny parts (mostly brown-black-orange, a few brown-black-green). Origin = bottom centre; 560 x 170 ----------
export const PartsBox: React.FC<{ x: number; y: number; s: number; id: string; gone?: number; label?: string }> = ({ x, y, s, id, gone = -1, label = "RESISTORS" }) => {
  const L = lw(s);
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={300 * s} id={`${id}-sh`} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <Mat id={`${id}-w`} c={WOOD} hi={1.25} lo={0.68} />
        <path d="M-280 -170 L -250 -230 L 250 -230 L 280 -170 Z" fill={shadeOf(WOOD, 0.45)} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        {Array.from({ length: 26 }).map((_, i) => i === gone ? null : <Resistor key={i} x={-230 + rnd(i + 3) * 460} y={-200 + rnd(i + 7) * 34} s={0.42} id={`${id}-r${i}`}
          bands={i % 7 === 3 ? WRONG_BANDS : OK_BANDS} rot={(rnd(i + 11) - 0.5) * 160} />)}
        <rect x={-280} y={-170} width={560} height={170} rx={10} fill={`url(#${id}-w)`} stroke={INK} strokeWidth={L} />
        {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M-270 ${-140 + i * 36} H 270`} stroke={WOOD_D} strokeWidth={3} opacity={0.35} />)}
        <path d="M-266 -156 H 200" stroke="#fff" strokeWidth={5} opacity={0.25} strokeLinecap="round" />
        <rect x={-110} y={-120} width={220} height={60} rx={6} fill={PAPERC} stroke={INK} strokeWidth={L * 0.8} />
        <Tx x={0} y={-79} size={label.length > 9 ? 26 : 32} ls={2}>{label}</Tx>
      </g>
    </g>
  );
};

// ---------- the phosphor trace (scope + monitors). mode: flat | pulse (Greatbatch's blip: a narrow spike once per period) | ekg | erratic ----------
export type TraceMode = "flat" | "pulse" | "ekg" | "erratic";
const ekgY = (p: number) => {
  if (p > 0.1 && p < 0.2) return -0.15 * Math.sin(((p - 0.1) / 0.1) * Math.PI);
  if (p >= 0.3 && p < 0.32) return (0.15 * (p - 0.3)) / 0.02;
  if (p >= 0.32 && p < 0.35) return 0.15 - (1.15 * (p - 0.32)) / 0.03;
  if (p >= 0.35 && p < 0.38) return -1 + (1.3 * (p - 0.35)) / 0.03;
  if (p >= 0.38 && p < 0.4) return 0.3 - (0.3 * (p - 0.38)) / 0.02;
  if (p > 0.5 && p < 0.66) return -0.25 * Math.sin(((p - 0.5) / 0.16) * Math.PI);
  return 0;
};
export const traceY = (mode: TraceMode, tau: number, period: number) => {
  if (mode === "flat") return Math.sin(tau * 1.7) * 0.02 + Math.sin(tau * 4.1) * 0.015;
  if (mode === "ekg") return ekgY((((tau / period) % 1) + 1) % 1);
  if (mode === "erratic") { const k = Math.floor(tau / period), ph = tau / period - k; return rnd(k * 3 + 1) < 0.45 ? Math.sin(tau * 0.9) * 0.04 : ekgY(Math.min(1, ph * (0.6 + rnd(k) * 0.8))) * (0.5 + rnd(k + 5) * 0.7); }
  const p = ((tau % period) + period) % period; return p < 0.7 ? -1 : 0;
};
export const Trace: React.FC<{ x: number; y: number; w: number; h: number; t: number; mode: TraceMode; period?: number; color?: string; width?: number; win?: number }> =
  ({ x, y, w, h, t, mode, period = 30, color = PHOSPHOR, width = 6, win = 75 }) => {
  const t0 = t - win; let d = "";
  if (mode === "pulse") {
    d = "M0 0";
    for (let k = Math.ceil(t0 / period); k * period <= t; k++) { const px = ((k * period - t0) / win) * w; d += ` L ${px.toFixed(1)} 0 L ${px.toFixed(1)} ${-h} L ${(px + w * 0.014).toFixed(1)} ${-h} L ${(px + w * 0.014).toFixed(1)} 0`; }
    d += ` L ${w} 0`;
  } else {
    const N = 170;
    for (let i = 0; i <= N; i++) { const tau = t0 + (i * win) / N; d += `${i ? " L " : "M"}${((i / N) * w).toFixed(1)} ${(traceY(mode, tau, period) * h).toFixed(1)}`; }
  }
  const hy = traceY(mode, t, period) * h;
  return (
    <g transform={`translate(${x - w / 2} ${y})`}>
      <path d={d} fill="none" stroke={color} strokeWidth={width * 3.2} opacity={0.16} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={w} cy={hy} r={width * 1.5} fill="#EFFFF6" />
    </g>
  );
};

// ---------- 1950s oscilloscope (hero object). Origin = bottom centre; 420 x 360 at s = 1. on = trace brightness ----------
export const Scope: React.FC<{ x: number; y: number; s: number; t: number; id: string; mode?: TraceMode; period?: number; on?: number; label?: string }> =
  ({ x, y, s, t, id, mode = "flat", period = 30, on = 1, label = "OSCILLOSCOPE" }) => {
  const L = lw(s), g = mode === "pulse" || mode === "ekg" ? beatK(t, period) : 0;
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={240 * s} id={`${id}-sh`} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <Mat id={`${id}-p`} c={PANEL} hi={1.28} lo={0.66} />
        <defs><radialGradient id={`${id}-gl`} cx="50%" cy="50%" r="60%"><stop offset="0" stopColor={PHOSPHOR} stopOpacity={0.16 + g * 0.22} /><stop offset="1" stopColor={PHOSPHOR} stopOpacity={0} /></radialGradient></defs>
        {[-170, 170].map((fx) => <rect key={fx} x={fx - 22} y={-12} width={44} height={14} rx={5} fill={IRON} stroke={INK} strokeWidth={L} />)}
        <rect x={-210} y={-360} width={420} height={352} rx={24} fill={`url(#${id}-p)`} stroke={INK} strokeWidth={L} />
        <path d="M-192 -330 V -40" stroke="#fff" strokeWidth={5} opacity={0.2} strokeLinecap="round" />
        <circle cx={-50} cy={-196} r={130} fill={IRON} stroke={INK} strokeWidth={L} />
        <circle cx={-50} cy={-196} r={110} fill={CRT} />
        <clipPath id={`${id}-c`}><circle cx={-50} cy={-196} r={108} /></clipPath>
        <g clipPath={`url(#${id}-c)`}>
          {[-2, -1, 0, 1, 2].map((i) => <g key={i}><path d={`M${-50 + i * 44} -310 V -80`} stroke={PHOSPHOR} strokeWidth={2} opacity={0.14} /><path d={`M-170 ${-196 + i * 44} H 70`} stroke={PHOSPHOR} strokeWidth={2} opacity={0.14} /></g>)}
          {on > 0 && <g opacity={on}><Trace x={-50} y={-170} w={214} h={74} t={t} mode={mode} period={period} width={5} /></g>}
          <circle cx={-50} cy={-196} r={110} fill={`url(#${id}-gl)`} />
        </g>
        <path d="M-136 -262 Q -104 -300 -48 -304" stroke="#fff" strokeWidth={8} opacity={0.3} fill="none" strokeLinecap="round" />
        {[-290, -205, -120].map((ky, i) => <g key={ky} transform={`translate(140 ${ky})`}>
          <circle r={30} fill={IRON_L} stroke={INK} strokeWidth={L} /><circle r={18} fill={IRON} /><path d={`M0 0 L ${Math.cos(i * 1.7) * 22} ${Math.sin(i * 1.7) * 22}`} stroke="#F4EEDF" strokeWidth={5} strokeLinecap="round" /></g>)}
        <circle cx={140} cy={-58} r={11} fill={on > 0 ? "#FF6A4A" : "#5A2A22"} stroke={INK} strokeWidth={L * 0.8} />
        <rect x={-150} y={-56} width={200} height={30} rx={5} fill={BRASS} stroke={INK} strokeWidth={L * 0.8} />
        <Tx x={-50} y={-33} size={19} ls={2}>{label}</Tx>
      </g>
    </g>
  );
};

// ---------- THE PACEMAKER (hero object): an amber epoxy puck with the batteries and transistors showing through.
// Origin = centre; 140 x 120 at s = 1. glow = beat flash 0..1; leads = the two wires out of the bottom right ----------
export const Pacer: React.FC<{ x: number; y: number; s: number; id: string; glow?: number; leads?: number; rot?: number }> = ({ x, y, s, id, glow = 0, leads = 1, rot = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {leads > 0 && [0, 1].map((k) => { const d = `M${40 + k * 16} 40 C ${110 + k * 10} 90 ${40 + k * 30} ${150 * leads} ${120 + k * 26} ${200 * leads}`;
        return <g key={k}><path d={d} fill="none" stroke={INK} strokeWidth={L + 9} strokeLinecap="round" /><path d={d} fill="none" stroke={k ? "#D8D2C4" : "#B9B2A2"} strokeWidth={9} strokeLinecap="round" /></g>; })}
      <defs><radialGradient id={`${id}-e`} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor={mixC(EPOXY, "#FFFFFF", 0.4)} /><stop offset="0.55" stopColor={EPOXY} /><stop offset="1" stopColor={shadeOf(EPOXY, 0.66)} /></radialGradient></defs>
      <rect x={-70} y={-60} width={140} height={120} rx={46} fill={`url(#${id}-e)`} />
      {Array.from({ length: 10 }).map((_, i) => <g key={i}><circle cx={-48 + (i % 5) * 24} cy={i < 5 ? -26 : -2} r={10} fill={STEEL} stroke={shadeOf(EPOXY, 0.55)} strokeWidth={2.5} /><circle cx={-51 + (i % 5) * 24} cy={i < 5 ? -29 : -5} r={3} fill="#fff" opacity={0.8} /></g>)}
      {[-26, 12].map((tx) => <g key={tx}><rect x={tx} y={18} width={16} height={16} rx={4} fill={IRON} /><path d={`M${tx + 3} 34 v 8 M${tx + 8} 34 v 8 M${tx + 13} 34 v 8`} stroke="#B87333" strokeWidth={2} /></g>)}
      <path d="M-44 14 Q -10 4 26 14 M -40 44 Q 0 50 40 44" fill="none" stroke="#B87333" strokeWidth={3} />
      <rect x={-70} y={-60} width={140} height={120} rx={46} fill="#FFF3C8" opacity={glow * 0.45} />
      <path d="M-56 -36 Q -62 0 -50 32" fill="none" stroke="#fff" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
      <rect x={-70} y={-60} width={140} height={120} rx={46} fill="none" stroke={INK} strokeWidth={L} />
    </g>
  );
};

// ---------- 1950s pacemaker that lived OUTSIDE the body: a radio-sized box on a wheeled cart, plugged into the wall.
// Origin = bottom centre (wheels); 340 wide, 640 tall at s = 1 ----------
export const ExtPacer: React.FC<{ x: number; y: number; s: number; t: number; id: string; period?: number }> = ({ x, y, s, t, id, period = 30 }) => {
  const L = lw(s), b = beatK(t, period);
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={210 * s} id={`${id}-sh`} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <Mat id={`${id}-m`} c="#8E8A7E" hi={1.28} lo={0.66} />
        <Mat id={`${id}-st`} c={STEEL} hi={1.2} lo={0.7} />
        {[-140, 140].map((lx) => <g key={lx}><rect x={lx - 9} y={-400} width={18} height={360} fill={`url(#${id}-st)`} stroke={INK} strokeWidth={L} />
          <circle cx={lx} cy={-26} r={26} fill={IRON} stroke={INK} strokeWidth={L} /><circle cx={lx} cy={-26} r={9} fill={STEEL} /></g>)}
        <rect x={-170} y={-150} width={340} height={22} rx={6} fill={`url(#${id}-st)`} stroke={INK} strokeWidth={L} />
        <rect x={-170} y={-410} width={340} height={22} rx={6} fill={`url(#${id}-st)`} stroke={INK} strokeWidth={L} />
        <rect x={-160} y={-640} width={320} height={232} rx={18} fill={`url(#${id}-m)`} stroke={INK} strokeWidth={L} />
        <path d="M-80 -640 Q -80 -690 0 -690 Q 80 -690 80 -640" fill="none" stroke={INK} strokeWidth={L + 12} /><path d="M-80 -640 Q -80 -690 0 -690 Q 80 -690 80 -640" fill="none" stroke={IRON_L} strokeWidth={12} />
        <rect x={-134} y={-614} width={150} height={96} rx={8} fill="#F4EEDF" stroke={INK} strokeWidth={L} />
        <path d="M-118 -530 A 64 64 0 0 1 0 -530" fill="none" stroke={INK} strokeWidth={3} />
        <path d={`M-59 -526 L ${-59 + Math.cos(-Math.PI * (0.25 + 0.5 * b)) * 70} ${-526 + Math.sin(-Math.PI * (0.25 + 0.5 * b)) * 70}`} stroke={RED} strokeWidth={5} strokeLinecap="round" />
        {[[80, -580], [80, -480]].map(([kx, ky], i) => <g key={i} transform={`translate(${kx} ${ky})`}><circle r={34} fill={IRON_L} stroke={INK} strokeWidth={L} /><circle r={20} fill={IRON} /><path d="M0 0 L 0 -26" stroke="#F4EEDF" strokeWidth={5} strokeLinecap="round" /></g>)}
        <circle cx={-110} cy={-450} r={14} fill={mixC("#5A2A22", "#FF6A4A", b)} stroke={INK} strokeWidth={L * 0.8} />
        <rect x={-80} y={-466} width={84} height={30} rx={4} fill={BRASS} stroke={INK} strokeWidth={L * 0.7} />
        <path d="M-146 -620 V -430" stroke="#fff" strokeWidth={5} opacity={0.22} strokeLinecap="round" />
      </g>
    </g>
  );
};
// a wall socket with a plug in it. Origin = centre of the plate
export const Outlet: React.FC<{ x: number; y: number; s: number; plugged?: boolean }> = ({ x, y, s, plugged = true }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-40} y={-60} width={80} height={120} rx={10} fill="#EEE6D4" stroke={INK} strokeWidth={L} />
      {plugged ? <g><rect x={-28} y={-30} width={56} height={52} rx={10} fill={IRON} stroke={INK} strokeWidth={L} /><path d="M0 22 V 80" stroke={INK} strokeWidth={L + 10} /><path d="M0 22 V 80" stroke={IRON} strokeWidth={10} /></g>
        : <g><rect x={-14} y={-20} width={7} height={20} fill={INK} /><rect x={8} y={-20} width={7} height={20} fill={INK} /></g>}
    </g>
  );
};

// ---------- a cartoon heart (friendly, not anatomical). Origin = centre; 200 wide at s = 1. beat = pump 0..1 ----------
const HP = "M0 92 C -36 62 -104 18 -104 -36 C -104 -78 -70 -100 -38 -100 C -16 -100 -4 -88 0 -72 C 4 -88 16 -100 38 -100 C 70 -100 104 -78 104 -36 C 104 18 36 62 0 92 Z";
export const Heart: React.FC<{ x: number; y: number; s: number; id: string; beat?: number; c?: string; rot?: number }> = ({ x, y, s, id, beat = 0, c = HEART, rot = 0 }) => {
  const L = lw(s), k = 1 + beat * 0.14;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * k} ${s * (1 + beat * 0.1)})`}>
      <defs><radialGradient id={`${id}-h`} cx="34%" cy="28%" r="85%"><stop offset="0" stopColor={mixC(c, "#FFFFFF", 0.42)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={shadeOf(c, 0.58)} /></radialGradient></defs>
      {[[-30, -150], [26, -140]].map(([vx, vy], i) => <g key={i}><path d={`M${vx} -80 V ${vy}`} stroke={INK} strokeWidth={L + 30} strokeLinecap="round" /><path d={`M${vx} -80 V ${vy}`} stroke={i ? "#4F7BC0" : shadeOf(c, 0.85)} strokeWidth={30} strokeLinecap="round" /></g>)}
      <path d={HP} fill={`url(#${id}-h)`} />
      <path d="M-70 -56 Q -66 -82 -40 -84" fill="none" stroke="#fff" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
      <path d={HP} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    </g>
  );
};

// ---------- a friendly dog (side view, facing right). Origin = bottom centre (paws); about 420 long, 400 tall at s = 1 ----------
export const Dog: React.FC<{ x: number; y: number; s: number; id: string; t?: number; wag?: number; c?: string; look?: number; tongue?: boolean }> = ({ x, y, s, id, t = 0, wag = 1, c = "#C68A4E", look = 0, tongue = true }) => {
  const L = lw(s), tw = Math.sin(t * 0.9) * 30 * wag, br = Math.sin(t * 0.25) * 3, dk = shadeOf(c, 0.72), lt = mixC(c, "#FFFFFF", 0.38);
  const leg = (lx: number, f: string) => <rect x={lx - 18} y={-170} width={36} height={172} rx={17} fill={f} stroke={INK} strokeWidth={L} />;
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={230 * s} id={`${id}-sh`} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <Mat id={`${id}-f`} c={c} v hi={1.25} lo={0.72} />
        <g transform={`translate(-150 -236) rotate(${-34 + tw})`}><path d="M0 0 Q -30 -60 -10 -124" fill="none" stroke={INK} strokeWidth={L + 26} strokeLinecap="round" /><path d="M0 0 Q -30 -60 -10 -124" fill="none" stroke={c} strokeWidth={26} strokeLinecap="round" /></g>
        {leg(-120, dk)}{leg(70, dk)}
        <ellipse cx={-10} cy={-214 + br} rx={170} ry={86} fill={`url(#${id}-f)`} />
        <ellipse cx={10} cy={-172 + br} rx={116} ry={30} fill={lt} opacity={0.75} />
        <path d="M-150 -250 Q -60 -300 60 -284" fill="none" stroke="#fff" strokeWidth={7} opacity={0.3} strokeLinecap="round" />
        <ellipse cx={-10} cy={-214 + br} rx={170} ry={86} fill="none" stroke={INK} strokeWidth={L} />
        {leg(-80, c)}{leg(110, c)}
        <path d="M100 -270 Q 130 -300 150 -250" fill="none" stroke={RED} strokeWidth={22} /><circle cx={132} cy={-246} r={13} fill={GOLD} stroke={INK} strokeWidth={L * 0.7} />
        <g transform={`translate(168 ${-318 + br})`}>
          <circle r={80} fill={`url(#${id}-f)`} stroke={INK} strokeWidth={L} />
          <ellipse cx={66} cy={26} rx={54} ry={36} fill={lt} stroke={INK} strokeWidth={L} />
          <ellipse cx={112} cy={10} rx={17} ry={13} fill={INK} /><ellipse cx={107} cy={5} rx={5} ry={3} fill="#fff" opacity={0.7} />
          <path d="M70 46 Q 92 58 112 40" fill="none" stroke={INK} strokeWidth={L * 0.8} strokeLinecap="round" />
          {tongue && <path d="M84 50 Q 86 84 100 80 Q 108 70 102 50 Z" fill="#E8707A" stroke={INK} strokeWidth={L * 0.7} />}
          <ellipse cx={20} cy={-16} rx={22} ry={27} fill="#fff" stroke={INK} strokeWidth={L * 0.8} />
          <circle cx={26 + look * 4} cy={-12} r={8} fill={INK} />
          <path d="M2 -52 Q 22 -62 40 -50" fill="none" stroke={INK} strokeWidth={L * 0.8} strokeLinecap="round" />
          <path d={`M-40 -50 Q -96 ${-30 + Math.sin(t * 0.3) * 4} -78 50 Q -52 40 -26 -20 Z`} fill={dk} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        </g>
      </g>
    </g>
  );
};

// ---------- hospital bed (1960): draw BedBack, then the patient (sitting up), then BedFront. Origin = bottom centre; 760 wide ----------
export const BedBack: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={420 * s} id={`${id}-sh`} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-380 0 V -560 Q -380 -600 -340 -600 H -250 Q -210 -600 -210 -560 V -330" fill="none" stroke={INK} strokeWidth={L + 18} />
        <path d="M-380 0 V -560 Q -380 -600 -340 -600 H -250 Q -210 -600 -210 -560 V -330" fill="none" stroke={STEEL} strokeWidth={18} />
        {[-330, -260].map((bx) => <path key={bx} d={`M${bx} -330 V -590`} stroke={STEEL} strokeWidth={10} />)}
        <ellipse cx={-250} cy={-360} rx={110} ry={50} fill={SHEET} stroke={INK} strokeWidth={L} />
      </g>
    </g>
  );
};
export const BedFront: React.FC<{ x: number; y: number; s: number; id: string; blanket?: string }> = ({ x, y, s, id, blanket = GOWN }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mat id={`${id}-bl`} c={blanket} v hi={1.2} lo={0.75} />
      <rect x={-380} y={-330} width={760} height={70} rx={20} fill={SHEET} stroke={INK} strokeWidth={L} />
      <path d="M-200 -300 Q -100 -380 60 -360 Q 260 -350 380 -300 V -250 H -200 Z" fill={`url(#${id}-bl)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M-180 -320 Q -60 -366 100 -352" fill="none" stroke="#fff" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
      <path d="M-372 -250 H 372 V -60 Q 300 -40 240 -62 Q 120 -36 0 -60 Q -120 -36 -240 -62 Q -300 -40 -372 -60 Z" fill={shadeOf(SHEET, 0.93)} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      {[-240, 0, 240].map((fx) => <path key={fx} d={`M${fx} -240 V -70`} stroke={shadeOf(SHEET, 0.8)} strokeWidth={5} />)}
      <rect x={-380} y={-260} width={760} height={30} rx={8} fill={STEEL} stroke={INK} strokeWidth={L} />
      {[-360, 360].map((lx) => <g key={lx}><rect x={lx - 10} y={-240} width={20} height={210} fill={STEEL} stroke={INK} strokeWidth={L} /><circle cx={lx} cy={-18} r={18} fill={IRON} stroke={INK} strokeWidth={L} /></g>)}
    </g>
  );
};

// ---------- bowling pin. Origin = bottom centre; 150 tall at s = 1 ----------
const PIN = "M-16 0 Q -32 -30 -28 -62 Q -24 -86 -11 -100 Q -14 -118 -12 -130 Q -10 -150 0 -150 Q 10 -150 12 -130 Q 14 -118 11 -100 Q 24 -86 28 -62 Q 32 -30 16 0 Z";
export const Pin: React.FC<{ x: number; y: number; s: number; id: string; rot?: number }> = ({ x, y, s, id, rot = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Mat id={`${id}-p`} c="#F6F2E8" hi={1.04} lo={0.78} />
      <path d={PIN} fill={`url(#${id}-p)`} />
      <path d="M-12 -112 H 12 M -11 -104 H 11" stroke={RED} strokeWidth={5} />
      <path d="M-18 -70 Q -20 -40 -12 -14" fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} strokeLinecap="round" />
      <path d={PIN} fill="none" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    </g>
  );
};

// ---------- small hand props (origin = grip; point up at rot 0, like goodyear's Spoon) ----------
export const Pencil: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-9} y={-150} width={18} height={190} fill="#F2C230" stroke={INK} strokeWidth={lw(s)} />
    <path d="M-9 -150 L 0 -190 L 9 -150 Z" fill="#E8C9A0" stroke={INK} strokeWidth={lw(s)} strokeLinejoin="round" /><path d="M-3 -177 L 0 -190 L 3 -177 Z" fill={INK} />
    <rect x={-10} y={40} width={20} height={16} fill={STEEL} stroke={INK} strokeWidth={lw(s)} /><rect x={-9} y={56} width={18} height={18} rx={6} fill="#E8909A" stroke={INK} strokeWidth={lw(s)} />
    <path d="M-4 -140 V 30" stroke="#fff" strokeWidth={4} opacity={0.4} />
  </g>
);
export const SolderIron: React.FC<{ s?: number; rot?: number; hot?: number }> = ({ s = 1, rot = 0, hot = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-2 -60 L 2 -60 L 1 -170 L -1 -170 Z" stroke={INK} strokeWidth={lw(s) + 6} /><path d="M0 -60 V -170" stroke={mixC(STEEL, "#FF8A3C", hot * 0.6)} strokeWidth={8} strokeLinecap="round" />
    <rect x={-16} y={-70} width={32} height={22} rx={4} fill={STEEL} stroke={INK} strokeWidth={lw(s)} />
    <rect x={-18} y={-50} width={36} height={110} rx={16} fill="#3A2E28" stroke={INK} strokeWidth={lw(s)} />
    <path d="M-8 -40 V 50" stroke="#fff" strokeWidth={4} opacity={0.25} />
    <circle cx={0} cy={-172} r={7} fill="#FFD27A" opacity={hot} />
  </g>
);
// a bundle of banknotes with a paper band
export const Cash: React.FC<{ x: number; y: number; s: number; id: string; text?: string }> = ({ x, y, s, id, text = "$2,000" }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[3, 2, 1, 0].map((i) => <rect key={i} x={-130 + i * 4} y={-80 - i * 10} width={260} height={110} rx={8} fill={i ? "#8FB58A" : "#A9CDA2"} stroke={INK} strokeWidth={L} />)}
      <ellipse cx={-70} cy={-25} rx={28} ry={36} fill="none" stroke="#5E8A58" strokeWidth={4} />
      <rect x={-20} y={-84} width={70} height={118} fill={PAPERC} stroke={INK} strokeWidth={L} />
      <Tx x={15} y={-12} size={28} rot={-90}>{text}</Tx>
    </g>
  );
};

// ---------- rooms (floor at KIT_FLOOR) ----------
// the 1956 research lab: mint walls, dark wainscot, a snowy window, shelves of instruments, checker lino
export const Lab: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill={MINT} />
    <rect x={-400} y={1200} width={1900} height={520} fill={shadeOf(MINT, 0.78)} /><rect x={-400} y={1190} width={1900} height={16} fill={shadeOf(MINT, 0.62)} stroke={INK} strokeWidth={4} />
    <rect x={600} y={360} width={380} height={520} fill="#C9D7E3" stroke="#E9E4D6" strokeWidth={22} />
    <path d="M790 360 V 880 M 600 620 H 980" stroke="#E9E4D6" strokeWidth={12} />
    <path d="M600 880 V 800 Q 700 760 790 810 Q 890 770 980 800 V 880 Z" fill="#EEF2F6" />
    <path d="M620 380 L 760 380 L 620 560 Z" fill="#fff" opacity={0.3} />
    <rect x={60} y={620} width={440} height={22} fill={WOOD} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <rect key={i} x={90 + i * 140} y={520 + (i % 2) * 20} width={110} height={100 - (i % 2) * 20} rx={8} fill={[PANEL, "#8E8A7E", "#5E6E7E"][i]} stroke={INK} strokeWidth={5} />)}
    {[0, 1, 2].map((i) => <circle key={i} cx={145 + i * 140} cy={568 + (i % 2) * 10} r={22} fill={CRT} stroke={INK} strokeWidth={4} />)}
    <g transform="translate(330 300)"><circle r={70} fill="#F4EEDF" stroke={INK} strokeWidth={6} /><path d={`M0 0 L ${Math.sin(t * 0.01) * 40} ${-Math.cos(t * 0.01) * 40} M0 0 L 0 -55`} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
    <defs><linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A8270" /><stop offset="1" stopColor="#5E5848" /></linearGradient></defs>
    <rect x={-400} y={KIT_FLOOR} width={1900} height={800} fill={`url(#${id}-fl)`} />
    {Array.from({ length: 14 }).map((_, i) => Array.from({ length: 4 }).map((_, r) => (i + r) % 2 ? <rect key={`${i}-${r}`} x={-400 + i * 140 + r * 30} y={KIT_FLOOR + r * r * 40} width={140} height={40 + r * 40} fill="#000" opacity={0.08} /> : null))}
    <path d={`M-400 ${KIT_FLOOR} H 1500`} stroke={INK} strokeWidth={5} />
  </g>
);
// the barn workshop behind his house (Clarence, NY): plank walls, beams, a snowy window, a hanging bulb glow
export const Barn: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill={BARN} />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 120} y={-400} width={116} height={2200} fill={mixC(BARN, "#5A3A26", rnd(i + 2) * 0.5)} />)}
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-400 + i * 120} -400 V 1720`} stroke="#3A2618" strokeWidth={5} />)}
    {[180, 560].map((by) => <rect key={by} x={-400} y={by} width={1900} height={60} fill={WOOD_D} stroke={INK} strokeWidth={5} />)}
    <path d="M-400 240 L 300 900 M 1500 240 L 800 900" stroke={WOOD_D} strokeWidth={50} /><path d="M-400 240 L 300 900 M 1500 240 L 800 900" stroke={INK} strokeWidth={4} opacity={0.4} />
    <rect x={700} y={720} width={260} height={300} fill="#C9D7E3" stroke={WOOD_D} strokeWidth={20} />
    <path d="M830 720 V 1020 M 700 870 H 960" stroke={WOOD_D} strokeWidth={10} />
    <path d="M700 1020 V 960 Q 780 930 830 960 Q 900 930 960 950 V 1020 Z" fill="#EEF2F6" />
    <ellipse cx={420} cy={700} rx={420} ry={380} fill="#FFD98A" opacity={0.12 + 0.02 * Math.sin(t * 0.3)} />
    <defs><linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A4A30" /><stop offset="1" stopColor="#3E2A1A" /></linearGradient></defs>
    <rect x={-400} y={KIT_FLOOR} width={1900} height={800} fill={`url(#${id}-fl)`} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400 ${KIT_FLOOR + 40 + i * i * 22} H 1500`} stroke="#2E2016" strokeWidth={5} />)}
    <path d={`M-400 ${KIT_FLOOR} H 1500`} stroke={INK} strokeWidth={5} />
  </g>
);
// a work bench: top surface at y, legs to the floor (h). Origin = top centre
export const Bench: React.FC<{ x: number; y: number; w: number; h?: number; id: string; c?: string }> = ({ x, y, w, h = 420, id, c = WOOD }) => (
  <g>
    <Mat id={`${id}-bt`} c={c} v hi={1.2} lo={0.7} />
    {[-w / 2 + 40, w / 2 - 40].map((lx) => <rect key={lx} x={x + lx - 18} y={y} width={36} height={h} fill={shadeOf(c, 0.7)} stroke={INK} strokeWidth={5} />)}
    <rect x={x - w / 2 + 40} y={y + h * 0.7} width={w - 80} height={20} fill={shadeOf(c, 0.7)} stroke={INK} strokeWidth={5} />
    <rect x={x - w / 2} y={y} width={w} height={40} rx={6} fill={`url(#${id}-bt)`} stroke={INK} strokeWidth={5} />
    <path d={`M${x - w / 2 + 14} ${y + 10} H ${x + w / 2 - 60}`} stroke="#fff" strokeWidth={5} opacity={0.25} strokeLinecap="round" />
  </g>
);
