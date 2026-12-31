// Grampsake Short #9 "The Storm Lantern": cast, props and sets (1962 winter flood at dusk/night/dawn; today's room by the river).
// Real scale: M = 297 px per metre for adults at s 1.3 (a person is ~1.75 m = 520 px). Ground (the street under the water) at G.
// Water is drawn twice: <Water> behind (the surface + deep colour) and <WaterFront> in front, so boats and people sit IN it.
import React from "react";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";
import { Glow, GRANDPA, KID, SH } from "./kit";
import { cl, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
const fr = (x: number) => x - Math.floor(x);
const rnd = (i: number) => fr(Math.sin(i * 12.9898) * 43758.5453);
export const M = 297;

// ---------- cast (Ink rig v17, full realistic clothes) ----------
export const TOM = K({ hair: "side", hairC: "#2E2218", wear: { style: "coat", c: "#C9A03A", inner: "#6A5A4A", pants: "#3A3A44", boots: "#1E2226", belt: "#5A4A2A" } });
export const ROSIE = K({ hair: "bun", hairC: "#6A3A22", wear: { style: "coat", c: "#7A3A48", inner: "#E8DCC8", skirt: "#4A4A60", boots: "#2A2224" } });
export const TEACHER = K({ hair: "bun", hairC: "#3A2A22", glasses: true, wear: { style: "cardigan", c: "#5A6A7A", inner: "#F0E8DA", skirt: "#3A3A4A", shoe: "#2A2224" } });
export const KIDS: InkKit[] = [
  K({ hair: "cowlick", hairC: "#4A3424", wear: { style: "puffer", c: "#3F6FA8", pants: "#3A3A48", shoe: "#2A2224", hat: "beanie", hatC: "#B84A3A" } }),
  K({ hair: "bun", hairC: "#C9A060", wear: { style: "coat", c: "#C86A4A", inner: "#F2E8D8", skirt: "#3A4A5A", shoe: "#2A2224" } }),
  K({ hair: "cowlick", hairC: "#2A2020", wear: { style: "sweater", c: "#5A8A5A", check: "#3E6A3E", pants: "#4A4438", shoe: "#2A2224" } }),
  K({ hair: "bun", hairC: "#4A2A1A", wear: { style: "puffer", c: "#D8B04A", skirt: "#5A3A4A", shoe: "#2A2224", hat: "beanie", hatC: "#3A5A8A" } }),
  K({ hair: "side", hairC: "#8A5A30", wear: { style: "coat", c: "#4A5A6A", inner: "#E0D8C8", pants: "#3A3A40", shoe: "#2A2224" } }),
  K({ hair: "cowlick", hairC: "#6A4A2A", wear: { style: "sweater", c: "#9A4A5A", check: "#7A3A48", pants: "#3A3A48", shoe: "#2A2224" } }),
  K({ hair: "bun", hairC: "#2A1E18", wear: { style: "cardigan", c: "#6A8AA8", inner: "#F2ECE0", skirt: "#4A4A5A", shoe: "#2A2224" } }),
  K({ hair: "cowlick", hairC: "#B07A40", wear: { style: "puffer", c: "#5A4A7A", pants: "#3A3A48", shoe: "#2A2224", hat: "beanie", hatC: "#E0C26A" } }),
];
export const KIDS_S = [0.82, 0.9, 0.86, 0.78, 0.94, 0.84, 0.9, 0.8];
export const OLD_TOM = GRANDPA, BOY = KID;
export const VILLAGER: InkKit = K({ hair: "side", hairC: "#3A2A20", wear: { style: "coat", c: "#3A4048", inner: "#5A5A60", pants: "#2E2E34", boots: "#1A1A1E", hat: "bucket", hatC: "#2E3438" } });

// ---------- sky, rain ----------
export const StormSky: React.FC<{ id: string; t: number; G: number; k?: number; dawn?: number }> = ({ id, t, G, k = 1, dawn = 0 }) => <g>
  <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn ? "#2A3450" : "#070C18"} /><stop offset="0.6" stopColor={dawn ? "#6A6A86" : "#1A2438"} /><stop offset="1" stopColor={dawn ? "#E8A87A" : "#34425A"} /></linearGradient></defs>
  <rect x={-1500} y={-1500} width={5000} height={G + 1500} fill={`url(#${id}sk)`} />
  {Array.from({ length: 7 }).map((_, i) => { const y = -300 + i * 150, x = (((t * (0.6 + i * 0.15) + i * 400) % 3600) - 1500);
    return <g key={i} opacity={(0.28 + 0.06 * i) * k} fill={dawn ? "#8A8AA6" : "#2A3448"}><ellipse cx={x} cy={y} rx={520} ry={70} /><ellipse cx={x + 300} cy={y + 30} rx={380} ry={60} /><ellipse cx={x - 2400} cy={y + 20} rx={500} ry={64} /></g>; })}
  {dawn > 0 && <g opacity={dawn}><circle cx={1500} cy={G - 120} r={160} fill="#FFD8A0" opacity={0.5} /><circle cx={1500} cy={G - 120} r={70} fill="#FFE8C0" /></g>}
</g>;
// rain in world space (it falls across the whole set); k = strength
export const RainW: React.FC<{ t: number; k?: number; n?: number; x0?: number; w?: number; y0?: number; h?: number; c?: string }> = ({ t, k = 1, n = 140, x0 = -800, w = 2800, y0 = -900, h = 3200, c = "#B8C8E0" }) =>
  <g opacity={0.5 * k} stroke={c} strokeWidth={3} strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const sp = 34 + (i % 7) * 4, x = x0 + rnd(i) * w + ((t * sp * 0.22) % 400), y = y0 + ((t * sp + rnd(i + 9) * h) % h);
    return <path key={i} d={`M${x} ${y} l ${-14} ${46 + (i % 3) * 14}`} opacity={0.45 + 0.4 * rnd(i + 3)} />; })}</g>;

// ---------- water ----------
const wave = (x0: number, x1: number, y: number, t: number, a = 10, f = 0.012, sp = 0.05, ph = 0) => { let d = `M${x0} ${y}`; for (let x = x0; x <= x1; x += 40) d += ` L${x} ${(y + a * sn(x * f + t * sp + ph) + a * 0.5 * sn(x * f * 2.3 - t * sp * 1.4 + ph)).toFixed(1)}`; return d; };
export const Water: React.FC<{ id: string; t: number; y: number; x0?: number; x1?: number; dark?: number; light?: string }> = ({ id, t, y, x0 = -1500, x1 = 3500, dark = 1, light }) => <g>
  <defs><linearGradient id={`${id}wa`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={light ?? "#3A5068"} /><stop offset="0.25" stopColor="#22344A" /><stop offset="1" stopColor="#0A1420" /></linearGradient></defs>
  <path d={`${wave(x0, x1, y, t)} L${x1} ${y + 3000} L${x0} ${y + 3000} Z`} fill={`url(#${id}wa)`} opacity={dark} />
  <path d={wave(x0, x1, y, t)} fill="none" stroke="#8AA4C0" strokeWidth={4} opacity={0.5} />
  {Array.from({ length: 26 }).map((_, i) => { const x = x0 + ((i * 197 + t * (1.5 + (i % 4))) % (x1 - x0)), yy = y + 40 + (i % 6) * 70;
    return <path key={i} d={`M${x} ${yy} q 30 -8 60 0`} fill="none" stroke="#7A94B0" strokeWidth={3} opacity={0.22} />; })}
</g>;
// the near water: a translucent band in front, so whatever floats or stands in the water is cut at the surface
export const WaterFront: React.FC<{ t: number; y: number; x0?: number; x1?: number; o?: number }> = ({ t, y, x0 = -1500, x1 = 3500, o = 0.82 }) => <g>
  <path d={`${wave(x0, x1, y + 4, t, 9, 0.014, 0.06, 2)} L${x1} ${y + 3000} L${x0} ${y + 3000} Z`} fill="#1A2C40" opacity={o} />
  <path d={wave(x0, x1, y + 4, t, 9, 0.014, 0.06, 2)} fill="none" stroke="#A8C0D8" strokeWidth={4} opacity={0.55} />
  {Array.from({ length: 30 }).map((_, i) => { const x = x0 + rnd(i * 3) * (x1 - x0), ph = fr(t / 26 + rnd(i));
    return <ellipse key={i} cx={x} cy={y + 14 + rnd(i + 7) * 40} rx={6 + 26 * ph} ry={2 + 6 * ph} fill="none" stroke="#C8D8EA" strokeWidth={2} opacity={0.5 * (1 - ph)} />; })}
</g>;

// ---------- the lantern (hero object). origin = top of the bail (where a hand or hook holds it); hangs below. ~0.36 m tall ----------
export const StormLantern: React.FC<{ s?: number; lit?: number; t?: number; id: string; glow?: number; soot?: number }> = ({ s = 1, lit = 1, t = 0, id, glow = 1, soot = 0 }) => {
  const f = lit * (0.88 + 0.08 * sn(t * 0.9) + 0.05 * sn(t * 2.3)), fx = 1.5 * sn(t * 0.7);
  return <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {lit > 0 && <g transform="translate(0 70)"><Glow id={`${id}g`} r={150} o={0.9 * f * glow} /></g>}
    <path d="M-30 30 Q 0 -6 30 30" fill="none" stroke="#8A6420" strokeWidth={4} />
    <path d="M-34 30 H34 L28 40 H-28 Z" fill="#C9952E" stroke={ink} strokeWidth={3.5} />
    {/* glass globe */}
    <path d="M-26 40 Q -38 70 -24 100 H24 Q 38 70 26 40 Z" fill={lit > 0 ? "#FFE8A8" : "#3A4458"} opacity={lit > 0 ? 0.55 + 0.3 * f : 0.75} stroke={ink} strokeWidth={3} />
    {soot > 0 && <path d="M-26 40 Q -34 58 -30 70 H30 Q 34 58 26 40 Z" fill="#1A1A1E" opacity={0.5 * soot} />}
    {lit > 0 && <g transform={`translate(${fx} 86)`}><path d={`M0 ${-26 * f} Q 9 -8 6 0 Q 0 6 -6 0 Q -9 -8 0 ${-26 * f}`} fill="#FFB040" /><path d={`M0 ${-16 * f} Q 4 -4 3 0 Q 0 3 -3 0 Q -4 -4 0 ${-16 * f}`} fill="#FFF4C8" /></g>}
    <path d="M-30 40 V100 M30 40 V100" stroke="#B0802A" strokeWidth={4} />
    <path d="M-14 42 Q -20 70 -14 96" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.5} />
    <rect x={-34} y={100} width={68} height={22} rx={5} fill="#C9952E" stroke={ink} strokeWidth={3.5} />
    <rect x={-8} y={106} width={16} height={8} rx={2} fill="#8A6420" />
    <path d="M0 -6 V 30" stroke="#8A6420" strokeWidth={3} /><circle cx={0} cy={-8} r={5} fill="none" stroke="#8A6420" strokeWidth={3} />
  </g>; };
// a struck match (origin = where the fingers pinch it), flame k 0..1
export const Match: React.FC<{ k?: number; t?: number; a?: number }> = ({ k = 1, t = 0, a = -60 }) => <g transform={`rotate(${a})`}>
  <path d="M0 0 H52" stroke="#E8D8B0" strokeWidth={5} strokeLinecap="round" /><circle cx={54} cy={0} r={5} fill="#7A2A20" />
  {k > 0 && <g transform={`translate(58 0) rotate(${-a - 90})`}><Glow id="mtg" r={60} o={0.7 * k} /><path d={`M0 0 Q ${-8 * k} ${-12 * k} 0 ${-(26 + 3 * sn(t)) * k} Q ${8 * k} ${-12 * k} 0 0`} fill="#FFB040" /></g>}</g>;

// ---------- the rowing boat. origin = waterline at the middle; dir 1 = bow to the right. 4 m long ----------
export const BOAT_L = 4 * M * 0.62;   // drawn a little shorter than 4 m so it fits the frame with people (2.5 m)
export const boatGeo = (x: number, y: number, dir = 1, s = 1) => ({ seat: [x - dir * 30 * s, y - 70 * s] as V2, floor: y - 18 * s, lock: [x - dir * 4 * s, y - 128 * s] as V2, bow: [x + dir * BOAT_L * 0.5 * s, y - 120 * s] as V2, stern: [x - dir * BOAT_L * 0.5 * s, y - 110 * s] as V2 });
export const Boat: React.FC<{ x: number; y: number; dir?: number; s?: number; rock?: number; id: string; back?: boolean }> = ({ x, y, dir = 1, s = 1, rock = 0, id, back }) => { const L = BOAT_L / 2;
  return <g transform={`translate(${x} ${y}) rotate(${rock}) scale(${dir * s} ${s})`} strokeLinejoin="round">
    {back ? <path d={`M${-L} -110 Q 0 -96 ${L} -122`} fill="none" stroke="#5A3A22" strokeWidth={10} />
      : <><defs><linearGradient id={`${id}hl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9A6A3E" /><stop offset="1" stopColor="#5A3A22" /></linearGradient></defs>
        <path d={`M${-L} -110 Q 0 -92 ${L} -122 Q ${L - 40} -20 ${L - 160} 30 Q 0 50 ${-L + 90} 30 Q ${-L + 10} -10 ${-L} -110 Z`} fill={`url(#${id}hl)`} stroke={ink} strokeWidth={6} />
        {[-60, -20].map((dy, i) => <path key={i} d={`M${-L + 30} ${dy} Q 0 ${dy + 18} ${L - 70} ${dy - 10}`} fill="none" stroke="#4A2E1A" strokeWidth={4} opacity={0.7} />)}
        <path d={`M${-L} -110 Q 0 -92 ${L} -122`} fill="none" stroke="#C8A070" strokeWidth={6} />
        <path d={`M${L - 4} -120 Q ${L - 26} -40 ${L - 120} 24`} fill="none" stroke="#3A2414" strokeWidth={5} />
        <text x={-80} y={-36} fontFamily="Georgia, serif" fontSize={28} fill="#E8D8B8" opacity={0.7} transform={dir < 0 ? "scale(-1 1) translate(160 0)" : undefined}>FERRY</text>
        <circle cx={-4} cy={-128} r={8} fill="#8A8A90" stroke={ink} strokeWidth={3} /></>}
  </g>; };
// an oar through the rowlock: the handle at h (in the rower's hands), pivot p; the blade beyond p (length L past the pivot)
export const Oar: React.FC<{ h: V2; p: V2; L?: number; s?: number }> = ({ h, p, L = 520, s = 1 }) => { const dx = p[0] - h[0], dy = p[1] - h[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
  const b: V2 = [p[0] + ux * L * s, p[1] + uy * L * s], a = (Math.atan2(uy, ux) * 180) / Math.PI;
  return <g strokeLinecap="round"><path d={`M${h[0] - ux * 20 * s} ${h[1] - uy * 20 * s} L${b[0]} ${b[1]}`} stroke={ink} strokeWidth={14 * s} /><path d={`M${h[0] - ux * 20 * s} ${h[1] - uy * 20 * s} L${b[0]} ${b[1]}`} stroke="#C8A070" strokeWidth={8 * s} />
    <g transform={`translate(${b[0]} ${b[1]}) rotate(${a})`}><path d={`M-10 -16 Q 80 -26 120 -10 Q 124 0 120 10 Q 80 26 -10 16 Z`} transform={`scale(${s})`} fill="#B08858" stroke={ink} strokeWidth={4} /></g></g>; };

// ---------- the cottage (long side to the camera). x = left wall, 5 m long, eaves 2.6 m, ridge 3.7 m ----------
export const HOUSE_W = 5 * M;
export const houseGeo = (x: number, G: number) => ({ eave: G - 2.6 * M, ridge: G - 3.7 * M, chim: [x + HOUSE_W * 0.72, G - 3.7 * M] as V2, hook: [x + HOUSE_W * 0.14, G - 2.6 * M + 18] as V2, gutterX: [x - 30, x + HOUSE_W + 30] as V2 });
export const House: React.FC<{ x: number; G: number; id: string; t: number; lamp?: boolean; dawn?: number }> = ({ x, G, id, t, lamp = false, dawn = 0 }) => { const g = houseGeo(x, G), W = HOUSE_W;
  return <g strokeLinejoin="round">
    <defs><linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn ? "#B8A890" : "#6A6458"} /><stop offset="1" stopColor={dawn ? "#8A7A66" : "#3E3A36"} /></linearGradient>
      <linearGradient id={`${id}roof`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dawn ? "#6A5048" : "#3A2E2C"} /><stop offset="1" stopColor={dawn ? "#4A3834" : "#24201E"} /></linearGradient></defs>
    <rect x={x} y={g.eave} width={W} height={G - g.eave} fill={`url(#${id}wall)`} stroke={ink} strokeWidth={7} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${x} ${g.eave + 50 + i * 56} H ${x + W}`} stroke="#000" strokeWidth={2} opacity={0.12} />)}
    {/* windows (upper parts) + door */}
    {[x + 200, x + W - 520].map((wx, i) => <g key={i}><rect x={wx} y={G - 1.9 * M} width={300} height={260} fill={lamp ? "#E8B868" : "#1A2230"} stroke={ink} strokeWidth={6} /><path d={`M${wx + 150} ${G - 1.9 * M} V ${G - 1.9 * M + 260} M${wx} ${G - 1.9 * M + 130} H ${wx + 300}`} stroke="#3A3430" strokeWidth={8} /></g>)}
    <rect x={x + W * 0.48} y={G - 2.05 * M} width={230} height={2.05 * M} fill="#4A3424" stroke={ink} strokeWidth={6} />
    {/* roof: the near slope seen from the side, eave -> ridge */}
    <path d={`M${x - 40} ${g.eave} L ${x + 60} ${g.ridge} H ${x + W - 60} L ${x + W + 40} ${g.eave} Z`} fill={`url(#${id}roof)`} stroke={ink} strokeWidth={7} />
    {Array.from({ length: 6 }).map((_, i) => { const yy = g.ridge + ((i + 1) * (g.eave - g.ridge)) / 7, k = (yy - g.ridge) / (g.eave - g.ridge); return <path key={i} d={`M${x + 60 - 100 * k} ${yy} H ${x + W - 60 + 100 * k}`} stroke="#000" strokeWidth={3} opacity={0.35} />; })}
    {/* chimney on the ridge */}
    <rect x={g.chim[0] - 60} y={g.ridge - 0.75 * M} width={120} height={0.75 * M + 30} fill="#5A3A30" stroke={ink} strokeWidth={6} />
    <rect x={g.chim[0] - 72} y={g.ridge - 0.75 * M - 22} width={144} height={26} fill="#4A3028" stroke={ink} strokeWidth={5} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${g.chim[0] - 60} ${g.ridge - 0.75 * M + 20 + i * 40} H ${g.chim[0] + 60}`} stroke="#000" strokeWidth={2} opacity={0.2} />)}
    {/* the fascia board: a real ledge at the roof edge (people sit on it) */}
    <rect x={x - 40} y={g.eave - 16} width={W + 80} height={22} fill="#4A3A30" stroke={ink} strokeWidth={5} /><path d={`M${x - 36} ${g.eave - 12} H ${x + W + 36}`} stroke="#8A7060" strokeWidth={3} opacity={0.6} />
    {/* gutter along the eave */}
    <path d={`M${g.gutterX[0]} ${g.eave + 6} H ${g.gutterX[1]}`} stroke={ink} strokeWidth={16} strokeLinecap="round" /><path d={`M${g.gutterX[0]} ${g.eave + 4} H ${g.gutterX[1]}`} stroke="#6A7078" strokeWidth={8} strokeLinecap="round" />
    {/* the lantern hook under the eave */}
    <path d={`M${g.hook[0]} ${g.eave + 8} v 14 q 0 10 10 10`} fill="none" stroke={ink} strokeWidth={5} />
  </g>; };

// ---------- the schoolhouse downstream (low on the bank): x = left wall. dip 0..1 = how far the water has risen up its walls ----------
export const School: React.FC<{ x: number; G: number; id: string; t: number; faces?: number; s?: number; inside?: (x: number, y: number, w: number) => React.ReactNode }> = ({ x, G, id, t, faces = 1, s = 1, inside }) => { const W = 6 * M * s, H = 2.8 * M * s, e = G - H;
  return <g strokeLinejoin="round">
    <rect x={x} y={e} width={W} height={H} fill="#7A5040" stroke={ink} strokeWidth={7} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${x} ${e + 40 + i * 60 * s} H ${x + W}`} stroke="#000" strokeWidth={2} opacity={0.14} />)}
    <path d={`M${x - 50} ${e} L ${x + W / 2} ${e - 1.4 * M * s} L ${x + W + 50} ${e} Z`} fill="#3A3434" stroke={ink} strokeWidth={7} />
    {/* bell turret */}
    <g transform={`translate(${x + W / 2} ${e - 1.4 * M * s})`}><rect x={-60 * s} y={-150 * s} width={120 * s} height={150 * s} fill="#E8E0D0" stroke={ink} strokeWidth={6} /><path d={`M${-80 * s} ${-150 * s} L 0 ${-250 * s} L ${80 * s} ${-150 * s} Z`} fill="#3A3434" stroke={ink} strokeWidth={6} />
      <path d={`M${-24 * s} ${-60 * s} Q 0 ${-130 * s} ${24 * s} ${-60 * s} Z`} fill="#C9952E" stroke={ink} strokeWidth={4} transform={`rotate(${10 * sn(t * 0.25)} 0 ${-120 * s})`} /></g>
    <defs>{[0, 1].map((i) => <clipPath key={i} id={`${id}wc${i}`}><rect x={x + W * (i ? 0.56 : 0.14)} y={G - 2.1 * M * s} width={W * 0.3} height={1.3 * M * s} /></clipPath>)}</defs>
    {[x + W * 0.14, x + W * 0.56].map((wx, i) => <g key={i}><rect x={wx} y={G - 2.1 * M * s} width={W * 0.3} height={1.3 * M * s} fill="#E8B868" stroke={ink} strokeWidth={6} />
      {inside && <g clipPath={`url(#${id}wc${i})`}>{inside(wx, G - 2.1 * M * s, W * 0.3)}</g>}
      {faces > 0 && Array.from({ length: 3 }).map((_, j) => <g key={j} transform={`translate(${wx + W * 0.06 + j * W * 0.09} ${G - 1.45 * M * s + 6 * sn(t * 0.2 + j + i)})`} opacity={faces}>
        <circle r={34 * s} fill={INKC.paper} stroke={ink} strokeWidth={4} /><circle cx={-10 * s} cy={-4 * s} r={4 * s} fill={ink} /><circle cx={10 * s} cy={-4 * s} r={4 * s} fill={ink} /><path d={`M${-8 * s} ${14 * s} Q 0 ${8 * s} ${8 * s} ${14 * s}`} fill="none" stroke={ink} strokeWidth={3} /></g>)}
      <path d={`M${wx + W * 0.15} ${G - 2.1 * M * s} V ${G - 0.8 * M * s} M${wx} ${G - 1.45 * M * s} H ${wx + W * 0.3}`} stroke="#4A3024" strokeWidth={7} /></g>)}
    <g transform={`translate(${x + W / 2} ${e + 40 * s})`}><rect x={-110 * s} y={-24 * s} width={220 * s} height={48 * s} fill="#E8E0D0" stroke={ink} strokeWidth={4} /><text y={10 * s} textAnchor="middle" fontFamily="Georgia, serif" fontSize={28 * s} fill="#3A2A20">SCHOOL</text></g>
  </g>; };

// ---------- the church hill (dry ground, people with torches) ----------
export const Hill: React.FC<{ id: string; G: number; x: number; t: number; dawn?: number }> = ({ id, G, x, t, dawn = 0 }) => <g strokeLinejoin="round">
  <path d={`M${x - 900} ${G + 40} Q ${x - 300} ${G - 260} ${x + 200} ${G - 420} Q ${x + 700} ${G - 520} ${x + 1600} ${G - 500} V ${G + 2000} H ${x - 900} Z`} fill={dawn ? "#4A5A3A" : "#1E2A22"} stroke={ink} strokeWidth={7} />
  <g transform={`translate(${x + 520} ${G - 480})`}><rect x={-160} y={-360} width={320} height={360} fill={dawn ? "#C8BCA8" : "#4A4A50"} stroke={ink} strokeWidth={6} />
    <path d="M-190 -360 L 0 -560 L 190 -360 Z" fill="#2E2E34" stroke={ink} strokeWidth={6} /><rect x={-40} y={-160} width={80} height={160} fill={dawn ? "#6A4A30" : "#E8B868"} stroke={ink} strokeWidth={5} />
    <path d="M0 -560 V -660 M-30 -620 H 30" stroke={ink} strokeWidth={8} /><rect x={-110} y={-300} width={60} height={90} fill={dawn ? "#8A9AAA" : "#E8B868"} stroke={ink} strokeWidth={4} /><rect x={50} y={-300} width={60} height={90} fill={dawn ? "#8A9AAA" : "#E8B868"} stroke={ink} strokeWidth={4} /></g>
</g>;
// a burning torch (held in a hand: origin = the grip)
export const Torch: React.FC<{ t: number; ph?: number; s?: number }> = ({ t, ph = 0, s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M0 40 V -60" stroke="#5A3A22" strokeWidth={10} strokeLinecap="round" /><g transform="translate(0 -64)"><Glow id={`tc${Math.round(ph * 10)}`} r={130} c="#FF9A3A" o={0.7} />
    <path d={`M0 0 Q -18 -20 ${-2 + 4 * sn(t * 0.8 + ph)} ${-56 - 6 * sn(t * 1.1 + ph)} Q 18 -22 0 0`} fill="#FF8A2A" /><path d="M0 0 Q -8 -12 0 -28 Q 8 -12 0 0" fill="#FFE08A" /></g></g>;

// ---------- the bank and the ferry post ----------
export const Bank: React.FC<{ id: string; G: number; x?: number }> = ({ id, G, x = 0 }) => <g strokeLinejoin="round">
  <path d={`M-1500 ${G - 300} H ${x + 500} Q ${x + 640} ${G - 290} ${x + 700} ${G - 200} V ${G + 2000} H -1500 Z`} fill="#2A3226" stroke={ink} strokeWidth={6} />
  {Array.from({ length: 6 }).map((_, i) => <g key={i}><path d={`M${x - 700 + i * 220} ${G - 300} v -190`} stroke="#3A2A1E" strokeWidth={14} strokeLinecap="round" /><path d={`M${x - 700 + i * 220} ${G - 430} h 220 M${x - 700 + i * 220} ${G - 360} h 220`} stroke="#3A2A1E" strokeWidth={8} /></g>)}
  {/* jetty + ferry post with its sign */}
  <rect x={x + 380} y={G - 312} width={520} height={30} fill="#5A4230" stroke={ink} strokeWidth={5} />
  {[x + 420, x + 600, x + 860].map((px, i) => <path key={i} d={`M${px} ${G - 290} V ${G + 200}`} stroke="#3A2A1E" strokeWidth={22} />)}
  <path d={`M${x + 860} ${G - 312} V ${G - 700}`} stroke="#4A3424" strokeWidth={26} strokeLinecap="round" />
  <g transform={`translate(${x + 860} ${G - 640})`}><rect x={-110} y={-44} width={220} height={70} fill="#E8E0D0" stroke={ink} strokeWidth={5} /><text y={6} textAnchor="middle" fontFamily="Georgia, serif" fontSize={40} fill="#2A2018">FERRY</text></g>
</g>;

// ---------- today: Grandpa's room, the window over the river at night in the rain ----------
export const WIN = { x: 520, y: 320, w: 520, h: 600 } as const;   // the window opening; the sill top at y + h
export const TodayRoom: React.FC<{ G: number; t: number; id: string; far?: number; lamp?: number }> = ({ G, t, id, far = 0, lamp = 1 }) => { const { x, y, w, h } = WIN, fx = x + w * 0.7, fy = y + h * 0.58;
  return <g strokeLinejoin="round">
    <defs><linearGradient id={`${id}wl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C2236" /><stop offset="1" stopColor="#2C2A3C" /></linearGradient>
      <linearGradient id={`${id}ns`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1020" /><stop offset="1" stopColor="#1E2C44" /></linearGradient>
      <clipPath id={`${id}cl`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={-800} y={-800} width={2700} height={G + 800} fill={`url(#${id}wl)`} />
    {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${-500 + i * 120} -800 V${G}`} stroke="#FFFFFF" strokeWidth={14} opacity={0.02} />)}
    {/* the view: night sky, the river, the far bank, the far cottage */}
    <g clipPath={`url(#${id}cl)`}>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}ns)`} />
      <path d={`M${x} ${fy + 40} Q ${x + w * 0.4} ${fy + 10} ${x + w} ${fy + 30} V ${fy + 60} H ${x} Z`} fill="#101A26" />
      <rect x={x} y={fy + 50} width={w} height={h} fill="#16243A" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${x + 20 + i * 60} ${fy + 90 + (i % 3) * 40} h 40`} stroke="#3A5070" strokeWidth={3} opacity={0.5} />)}
      <g transform={`translate(${fx} ${fy})`}><path d="M-60 40 V -20 L 0 -60 L 60 -20 V 40 Z" fill="#141C28" stroke="#0A0E16" strokeWidth={3} />
        <rect x={-16} y={-14} width={32} height={30} fill={far > 0 ? "#FFC870" : "#1A2230"} opacity={0.4 + 0.6 * far} />
        {far > 0 && <g transform="translate(0 0)"><Glow id={`${id}fw`} r={120} o={0.8 * far} /></g>}
        {far > 0 && <path d={`M0 ${50} V ${150}`} stroke="#FFC870" strokeWidth={6} opacity={0.35 * far} strokeDasharray="10 14" />}</g>
      <RainW t={t} k={0.8} n={50} x0={x - 100} w={w + 200} y0={y - 100} h={h + 200} c="#8A9AB8" />
    </g>
    {/* drops running down the glass */}
    <g clipPath={`url(#${id}cl)`}>{Array.from({ length: 22 }).map((_, i) => { const dx = x + rnd(i) * w, yy = y + ((t * (0.6 + rnd(i + 4) * 1.2) + rnd(i + 2) * h) % h);
      return <g key={i}><path d={`M${dx} ${yy - 60 * rnd(i + 5)} V ${yy}`} stroke="#A8B8D0" strokeWidth={2} opacity={0.35} /><circle cx={dx} cy={yy} r={4 + 3 * rnd(i + 6)} fill="#C8D8EA" opacity={0.55} /></g>; })}</g>
    {/* frame, muntins, sill */}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#3A3046" strokeWidth={22} /><rect x={x} y={y} width={w} height={h} fill="none" stroke={ink} strokeWidth={5} />
    <path d={`M${x + w / 2} ${y} V ${y + h} M${x} ${y + h / 2} H ${x + w}`} stroke="#3A3046" strokeWidth={14} />
    <rect x={x - 30} y={y + h} width={w + 60} height={30} fill="#4A3A4E" stroke={ink} strokeWidth={5} />
    <path d={`M${x - 10} ${y} Q ${x + 30} ${y + h * 0.5} ${x - 6} ${G - 160} H${x - 46} V${y} Z M${x + w + 10} ${y} Q ${x + w - 30} ${y + h * 0.5} ${x + w + 6} ${G - 160} H${x + w + 46} V${y} Z`} fill="#4A3A56" stroke={ink} strokeWidth={5} opacity={0.95} />
    <rect x={-800} y={G} width={2700} height={1200} fill="#2A2230" /><path d={`M-800 ${G} H1900`} stroke="#3E3246" strokeWidth={8} />
    <ellipse cx={540} cy={G + 90} rx={520} ry={70} fill="#3E2E3A" />
    {/* a small table lamp on the left, dim */}
    <g transform={`translate(140 ${G})`}><path d="M0 0 V -520" stroke={ink} strokeWidth={10} /><ellipse cx={0} cy={0} rx={60} ry={12} fill={ink} />
      <path d="M-70 -520 H70 L44 -610 H-44 Z" fill="#E8C88A" stroke={ink} strokeWidth={6} /><g transform="translate(0 -530)"><Glow id={`${id}lp`} r={560} c={SH.lamp} o={0.32 * lamp} /></g></g>
  </g>; };
export { cl, sm };
