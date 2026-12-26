// Grampsake Short #2 sets + props: the frozen lake at dusk (1963), the hole in the ice (back / front layers so a body can be IN the
// water), cracks that grow, the view from under the ice, the old skate (hero object), a prone child (the human chain), the counter.
// Rules: docs/grampsake/production-rules.md (sets go in Cam bg, feet / bodies on the ice line G, props obey gravity).
import React from "react";
import type { InkExpr, InkGrip, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, inkAnkles } from "../stick/ink";
import { fc } from "../stick/ink-world";
import { fontFamily, Glow, SH } from "./kit";
import { sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });

// ---------- cast (no red: house rule) ----------
export const TOMMY = K({ hair: "side", hairC: "#6A4A30", wear: { style: "coat", c: "#6E7F5A", inner: "#8A9A70", pants: "#3A4560", shoe: "#3A2C22", hat: "beanie", hatC: "#3F7A4A" } });
export const BILLY = K({ hair: "cowlick", hairC: "#C8763A", wear: { style: "sweater", c: "#C9A24A", check: "#8A6A2A", pants: "#3A4560", shoe: "#3A2C22", hat: "beanie", hatC: "#3E6FA6" } });
export const CHAIN: InkKit[] = [
  K({ hair: "side", hairC: "#4A3424", wear: { style: "puffer", c: "#3F9A8C", pants: "#4A5670", shoe: "#2E2622", hat: "beanie", hatC: "#E9C46A" } }),
  K({ hair: "bun", hairC: "#B98A4A", wear: { style: "coat", c: "#7A5A8A", inner: "#9A7AA8", skirt: "#4A3A5A", shoe: "#2E2622", hat: "beanie", hatC: "#F2ECE0" } }),
  K({ hair: "cowlick", hairC: "#2A2020", wear: { style: "puffer", c: "#E08A3A", pants: "#36507A", shoe: "#2E2622", hat: "beanie", hatC: "#2E4E7A" } }),
  K({ hair: "side", hairC: "#C8A060", wear: { style: "sweater", c: "#5A7A3A", check: "#3E5A28", pants: "#4A4A52", shoe: "#2E2622", hat: "beanie", hatC: "#C9A24A" } }),
  K({ hair: "bun", hairC: "#4A3424", wear: { style: "coat", c: "#3A4A6A", inner: "#5A6A8A", skirt: "#2E3A52", shoe: "#2E2622", hat: "beanie", hatC: "#8FB8D8" } }),
  K({ hair: "cowlick", hairC: "#7A5A3A", wear: { style: "puffer", c: "#D8C27A", pants: "#4A5670", shoe: "#2E2622", hat: "beanie", hatC: "#5A3A6A" } }),
  K({ hair: "side", hairC: "#2A2020", wear: { style: "sweater", c: "#8A6446", check: "#6A4A30", pants: "#36507A", shoe: "#2E2622", hat: "beanie", hatC: "#3F9A8C" } }),
  K({ hair: "bun", hairC: "#C8763A", wear: { style: "puffer", c: "#8FB8D8", pants: "#4A4A52", shoe: "#2E2622", hat: "beanie", hatC: "#7A5A8A" } }),
];
export const GRANDPA_BILLY = K({ hair: "none", hairC: "#ECE7DD", stache: true, wear: { style: "cardigan", c: "#4F7A5A", inner: "#EFE8D8", pants: "#4B4A52", shoe: "#3A2C22" } });
// old Billy's head (head space, face toward +x): a white fringe round the back of a bald crown, a tuft over the ear,
// forehead lines, an age spot and a little crown shine
export const OLD_HEAD = <g strokeLinejoin="round" strokeLinecap="round">
  <path d="M-60 -22 Q -72 4 -60 30 Q -54 40 -44 42 Q -46 30 -40 26 Q -50 18 -46 6 Q -54 -6 -50 -22 Z" fill="#F1EDE4" stroke={INKC.ink} strokeWidth={3.6} />
  <path d="M-30 -30 Q -40 -22 -36 -10 Q -28 -16 -22 -14 Q -28 -22 -24 -30 Z" fill="#F1EDE4" stroke={INKC.ink} strokeWidth={3} />
  <path d="M-2 -47 Q 16 -53 36 -46 M 4 -38 Q 18 -43 32 -38" fill="none" stroke={INKC.ink} strokeWidth={2.4} opacity={0.42} />
  <ellipse cx={-20} cy={-46} rx={6} ry={4.5} fill="#C9B596" opacity={0.75} />
  <path d="M-36 -52 Q -22 -60 -8 -58" fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.55} />
</g>;
export const PROLONE = 345; // how far ahead of a prone child's feet its hands reach (body units): the chain spacing

// ---------- the old skate (hero object): 1960s leather boot, criss-cross laces, heel, steel blade on two posts.
// Origin = the top of the boot collar (where a hand holds it hanging); the toe points +x. HEEL = where a hand grips it to hold it out.
export const SKATE_HEEL: V2 = [-30, 104];
export const Skate: React.FC<{ s?: number; rust?: number; lace?: number; r?: number; wet?: number }> = ({ s = 1, rust = 1, lace = 0, r = 0, wet = 0 }) => {
  const old = rust > 0.5, boot = old ? "#6E4E36" : "#3E2E24", hi = old ? "#8E6A4C" : "#5E4838", sole = old ? "#3A2A20" : "#1E1612", steel = old ? "#A8998A" : "#DCE2EA";
  return <g transform={`rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* boot: tall collar, rounded toe, thick sole + heel */}
    <path d="M-30 0 Q -2 -6 26 0 L 30 62 Q 62 70 90 88 Q 106 100 102 116 L 100 122 L -36 122 Q -42 60 -30 0 Z" fill={boot} stroke={ink} strokeWidth={5} />
    <path d="M2 -12 Q 14 -18 24 -10 L 26 4 L 2 4 Z" fill={hi} stroke={ink} strokeWidth={4} />
    <path d="M-26 6 Q 0 2 24 6" fill="none" stroke={hi} strokeWidth={4} />
    <path d="M-24 40 Q -26 80 -20 112" fill="none" stroke={hi} strokeWidth={4} opacity={0.6} />
    <path d="M-38 116 H 101 V 126 H -38 Z" fill={sole} stroke={ink} strokeWidth={4} />
    {/* laces: eyelets up the front, criss-cross */}
    {[12, 26, 40, 54].map((y, i) => <g key={y}><circle cx={6} cy={y} r={2.4} fill="#E9DFC8" /><circle cx={26 + i * 0.5} cy={y + 2} r={2.4} fill="#E9DFC8" />
      <path d={`M6 ${y} L ${26 + i * 0.5} ${y + 16} M ${26 + i * 0.5} ${y + 2} L 6 ${y + 14}`} stroke="#E9DFC8" strokeWidth={2.2} opacity={0.9} /></g>)}
    <path d={`M14 4 Q ${18 + lace * 8} 40 ${10 + lace * 22} 84`} fill="none" stroke={ink} strokeWidth={5} /><path d={`M14 4 Q ${18 + lace * 8} 40 ${10 + lace * 22} 84`} fill="none" stroke="#E9DFC8" strokeWidth={2.4} />
    {/* two posts + the blade, curved up at the toe */}
    <path d="M-24 126 L -20 142 H -6 L -2 126 M 64 126 L 66 142 H 80 L 84 126" fill={steel} stroke={ink} strokeWidth={4} />
    <path d="M-44 146 H 104 Q 118 146 116 132" fill="none" stroke={ink} strokeWidth={10} /><path d="M-44 146 H 104 Q 118 146 116 132" fill="none" stroke={steel} strokeWidth={5} />
    {old && [[-30, 146], [12, 147], [50, 146], [90, 146]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6 + (i % 2)} fill="#9A5A2E" opacity={0.85} />)}
    {wet > 0 && <path d="M-30 30 Q -32 70 -28 104 M 40 90 Q 60 96 80 104" fill="none" stroke="#DDEBFA" strokeWidth={3} opacity={0.6 * wet} />}
  </g>; };
// the blade under one of the rig's shoes, in the shoe's own space (ankle point = origin; the shoe runs x -9..23)
export const BladeArt: React.FC = () => <g strokeLinejoin="round" strokeLinecap="round">
  <path d="M-4 6 V 13 M 17 6 V 13" stroke={ink} strokeWidth={4} /><path d="M-11 14.5 H 22 Q 27 14.5 26.5 9.5" fill="none" stroke={ink} strokeWidth={5} /><path d="M-11 14.5 H 22 Q 27 14.5 26.5 9.5" fill="none" stroke="#DCE2EA" strokeWidth={2.2} /></g>;

// skate blades under a standing figure's shoes (world space): x, y = the figure's ground point, s = its scale
export const Blades: React.FC<{ x: number; y: number; s: number; pose: InkPose; flip?: boolean; only?: "R" | "L" }> = ({ x, y, s, pose, flip, only }) => {
  const [aL, aR] = inkAnkles(pose), f = flip ? -1 : 1;
  return <g>{([["L", aL], ["R", aR]] as [string, V2][]).filter(([k]) => !only || only === k).map(([k, a]) => { const bx = x + f * a[0] * s, by = y + a[1] * s;
    return <g key={k} transform={`translate(${bx} ${by}) scale(${f * s} ${s})`}><BladeArt /></g>; })}</g>; };

// a child lying flat on the ice, head toward +x (the hole), arms reaching ahead, toes dug in. (x, y) = where the FEET are on the ice line.
// reach 0..1 (hands at the chest -> fully ahead), up = head lifted to look ahead (deg), crawl = arms working, skates = blades on the boots
// fall 0..1 = standing on skates -> diving flat (the body pivots on the feet), 1 = lying. flip = head toward -x.
export const Prone: React.FC<{ id: string; x: number; y: number; s: number; t: number; kit: InkKit; keys: [number, InkExpr][]; reach?: number; up?: number; ph?: number;
  crawl?: number; talk?: number; look?: V2; gripR?: InkGrip; gripL?: InkGrip; skates?: "both" | "L" | "none"; heave?: number; hold?: React.ReactNode; fall?: number; flip?: boolean; armsUp?: boolean }> =
  ({ id, x, y, s, t, kit, keys, reach = 1, up = 65, ph = 0, crawl = 0, talk = 0, look = [6, -2], gripR = "fist", gripL = "fist", skates = "both", heave = 0, hold, fall = 1, flip, armsUp }) => {
  const c1 = crawl * sn(t * 0.2 + ph), c2 = crawl * sn(t * 0.2 + ph + 2.4), br = 2 * sn(t * 0.09 + ph), e = sm(0, 1, fall), f = flip ? -1 : 1;
  // feet: toes dug into the ice (the shoe points down from the ankle); hands: reach ahead, passing UNDER the lifted head (never across the face)
  const lyR: V2 = [14 + 8 * c1, -175 - (PROLONE - 175) * reach + 14 * c1 + heave * 24], lyL: V2 = [6 + 8 * c2, -172 - (PROLONE - 180) * reach + 14 * c2 + heave * 24];
  const L = (a: V2, b: V2): V2 => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
  const pose: InkPose = { lean: (armsUp ? 0 : (1 - e) * 14) + e * (-2 + br * 0.3 - heave * 3), tilt: -up * e + 4 * sn(t * 0.05 + ph), hipY: (1 - e) * 4, hipX: 0,
    footR: L([16, 0], [0, heave * 8]), footL: L([-14, 0], [6, -4 + heave * 6]), tR: armsUp ? lyR : L([96, -230], lyR), tL: armsUp ? lyL : L([80, -214], lyL) };
  const [aL, aR] = inkAnkles(pose);
  const blade = (a: V2, k: string) => <g key={k} transform={`translate(${f * a[0] * s} ${a[1] * s}) scale(${f * s} ${s})`}><BladeArt /></g>;
  return <g transform={`translate(${x} ${y - 40 * s * e}) rotate(${f * 90 * e})`}>
    <Ink id={id} x={0} y={0} s={s} t={t} kit={kit} flip={flip} pose={pose} {...fc(t, keys, ph)} talk={talk} look={look} gripR={gripR} gripL={gripL} shadow={false} wind={0} hold={hold} />
    {skates !== "none" && blade(aL, "l")}{skates === "both" && blade(aR, "r")}
  </g>; };
// world point of a prone child's right hand (to hang things from it / chain the next child to it)
export const proneHand = (x: number, y: number, s: number, reach = 1, flip?: boolean): V2 => [x + (flip ? -1 : 1) * (175 + (PROLONE - 175) * reach) * s, y - 26 * s];

// ---------- the frozen lake at dusk ----------
const Pines: React.FC<{ y: number; x0: number; x1: number; h: number; c: string; seed?: number }> = ({ y, x0, x1, h, c, seed = 1 }) => <g fill={c}>
  {Array.from({ length: Math.ceil((x1 - x0) / (h * 0.32)) }).map((_, i) => { const x = x0 + i * h * 0.32 + ((i * 37 * seed) % 23), hh = h * (0.7 + ((i * 53 * seed) % 40) / 100);
    return <path key={i} d={`M${x - hh * 0.2} ${y} L${x} ${y - hh} L${x + hh * 0.2} ${y} Z`} />; })}</g>;
export const Lake: React.FC<{ G: number; t: number; x0?: number; x1?: number; dusk?: number }> = ({ G, t, x0 = -1600, x1 = 4200, dusk = 1 }) => { const H = G - 330;
  return <g>
    <defs>
      <linearGradient id="lksky" x1="0" x2="0" gradientUnits="userSpaceOnUse" y1={H - 1500} y2={H}>
        <stop offset="0" stopColor="#1C2550" /><stop offset="0.5" stopColor="#4E4A7E" /><stop offset="0.8" stopColor="#B4708A" /><stop offset="1" stopColor="#F2A866" /></linearGradient>
      <linearGradient id="lkice" x1="0" x2="0" gradientUnits="userSpaceOnUse" y1={H} y2={G + 900}>
        <stop offset="0" stopColor="#D6B8C0" /><stop offset="0.25" stopColor="#B9C2D8" /><stop offset="0.6" stopColor="#9FB2CE" /><stop offset="1" stopColor="#7E96B8" /></linearGradient>
    </defs>
    <rect x={x0} y={H - 1500} width={x1 - x0} height={1502} fill="url(#lksky)" />
    {/* low sun + its glow */}
    <g transform={`translate(${900} ${H - 70})`} opacity={dusk}><Glow id="lksun" r={900} c="#F2A866" o={0.6} /><circle r={70} fill="#FFD9A0" /><circle r={70} fill="none" stroke="#FFE8C4" strokeWidth={6} opacity={0.6} /></g>
    {/* far shore: two rows of pines, snowy bank */}
    <Pines y={H + 4} x0={x0} x1={x1} h={150} c="#3A3A5E" seed={3} /><Pines y={H + 10} x0={x0 + 40} x1={x1} h={110} c="#2A2C4A" seed={7} />
    <path d={`M${x0} ${H + 6} Q ${x0 + 900} ${H - 10} ${x1} ${H + 8} V ${H + 24} H ${x0} Z`} fill="#D9D0DE" />
    {/* the ice */}
    <rect x={x0} y={H + 20} width={x1 - x0} height={G + 1400 - H} fill="url(#lkice)" />
    <path d={`M${x0} ${H + 60} Q 1200 ${H + 40} ${x1} ${H + 70}`} stroke="#F6D4B0" strokeWidth={22} opacity={0.35} fill="none" />
    {Array.from({ length: 26 }).map((_, i) => { const y = H + 50 + ((i * 97) % (G + 700 - H)), x = x0 + ((i * 613) % (x1 - x0)), l = 160 + (i % 5) * 90;
      return <path key={i} d={`M${x} ${y} Q ${x + l / 2} ${y - 4} ${x + l} ${y + 2}`} stroke="#FFFFFF" strokeWidth={3 + (i % 3)} opacity={0.18} fill="none" />; })}
    {/* old skate tracks curling over the ice */}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x0 + 300 + i * 700} ${G + 120 + (i % 3) * 90} q 200 -60 420 10 t 380 -20`} stroke="#FFFFFF" strokeWidth={2.4} opacity={0.3} fill="none" />)}
  </g>; };

// cracks spreading from (x, y) over the ice; k 0..1 = how far they have run
export const Cracks: React.FC<{ x: number; y: number; k: number; len?: number; seed?: number; s?: number }> = ({ x, y, k, len = 300, seed = 1, s = 1 }) => k <= 0 ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round">
  {Array.from({ length: 7 }).map((_, i) => { const a = (i / 7) * Math.PI * 2 + seed, l = len * (0.6 + ((i * 41 * seed) % 40) / 100) * k, sy = 0.32;
    const p1 = [x + Math.cos(a) * l * 0.4, y + Math.sin(a) * l * 0.4 * sy], p2 = [x + Math.cos(a + 0.25) * l * 0.7, y + Math.sin(a + 0.25) * l * 0.7 * sy], p3 = [x + Math.cos(a - 0.1) * l, y + Math.sin(a - 0.1) * l * sy];
    const d = `M${x} ${y} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} L${p3[0]} ${p3[1]}`;
    return <g key={i}><path d={d} stroke="#FFFFFF" strokeWidth={6 * s} opacity={0.6} /><path d={d} stroke="#2E4466" strokeWidth={2.6 * s} /></g>; })}</g>;

// the hole in the ice: back half (dark water behind a body) ...
export const HoleBack: React.FC<{ x: number; y: number; w: number; t: number }> = ({ x, y, w, t }) => <g>
  <ellipse cx={x} cy={y} rx={w + 10} ry={w * 0.3 + 6} fill="#E6EEF8" stroke={ink} strokeWidth={4} />
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.3} fill="#0E1A30" />
  <path d={`M${x - w * 0.6} ${y - w * 0.12} Q ${x} ${y - w * 0.2 + 4 * sn(t * 0.1)} ${x + w * 0.6} ${y - w * 0.12}`} stroke="#4A6A9A" strokeWidth={4} fill="none" opacity={0.6} /></g>;
// ... and front half: water in front of the body + the ice below the line, so whatever is in the hole is cut at the water line
export const HoleFront: React.FC<{ x: number; y: number; w: number; t: number; splash?: number }> = ({ x, y, w, t, splash = 0 }) => <g>
  <path d={`M${x - w - 22} ${y} H ${x + w + 22} V ${y + 700} H ${x - w - 22} Z`} fill="url(#lkice)" />
  <path d={`M${x - w} ${y} A ${w} ${w * 0.3} 0 0 0 ${x + w} ${y} Z`} fill="#17284A" />
  <path d={`M${x - w * 0.8} ${y + w * 0.08} Q ${x} ${y + w * 0.14 + 5 * sn(t * 0.13)} ${x + w * 0.8} ${y + w * 0.08}`} stroke="#6A8AB8" strokeWidth={4} fill="none" opacity={0.7} />
  <path d={`M${x - w - 10} ${y} A ${w + 10} ${w * 0.3 + 6} 0 0 0 ${x + w + 10} ${y}`} fill="none" stroke="#E6EEF8" strokeWidth={14} /><path d={`M${x - w - 17} ${y} A ${w + 17} ${w * 0.3 + 12} 0 0 0 ${x + w + 17} ${y}`} fill="none" stroke={ink} strokeWidth={4} />
  {splash > 0 && Array.from({ length: 12 }).map((_, i) => { const a = -Math.PI * (0.1 + 0.8 * (i / 11)), r = w * (0.5 + splash * 1.4), py = y + Math.sin(a) * r * (1.2 - splash) + splash * splash * 260;
    return <circle key={i} cx={x + Math.cos(a) * r} cy={py} r={(10 - (i % 3) * 2) * (1 - splash * 0.6)} fill="#CFE0F4" stroke={ink} strokeWidth={2.5} opacity={1 - splash} />; })}</g>;
// broken ice: slabs tipping into the hole as it opens (k 0..1), then small chunks bobbing on the water
export const IceChunks: React.FC<{ x: number; y: number; w: number; t: number; k: number }> = ({ x, y, w, t, k }) => k <= 0 ? null : <g strokeLinejoin="round">
  {[[-0.55, 0.05, 34, 1], [0.1, -0.12, 40, 2], [0.5, 0.06, 30, 3], [-0.2, 0.15, 26, 4], [0.7, -0.05, 22, 5]].map(([fx, fy, r, i]) => {
    const tip = Math.min(1, k * 1.4), cx = x + fx * w + 6 * sn(t * 0.05 + i), cy = y + fy * w * 0.3 + 3 * sn(t * 0.07 + i * 2) + 8 * (1 - tip);
    return <g key={i} transform={`translate(${cx} ${cy}) rotate(${(1 - tip) * 30 * (i % 2 ? 1 : -1) + 4 * sn(t * 0.04 + i)}) scale(1 ${0.45 + 0.55 * (1 - tip)})`} opacity={0.95}>
      <path d={`M${-r} 0 L ${-r * 0.4} ${-r * 0.5} L ${r * 0.6} ${-r * 0.4} L ${r} ${r * 0.1} L ${r * 0.2} ${r * 0.45} L ${-r * 0.7} ${r * 0.35} Z`} fill="#E6EEF8" stroke={INKC.ink} strokeWidth={3} />
      <path d={`M${-r * 0.5} ${-r * 0.15} L ${r * 0.4} ${-r * 0.2}`} stroke="#FFFFFF" strokeWidth={3} /></g>; })}</g>;
// water rings on the surface after something goes under
export const Rings: React.FC<{ x: number; y: number; w: number; k: number }> = ({ x, y, w, k }) => <g fill="none">{[0, 0.33, 0.66].map((o) => { const q = (k + o) % 1;
  return <ellipse key={o} cx={x} cy={y} rx={w * 0.2 + w * 0.7 * q} ry={(w * 0.2 + w * 0.7 * q) * 0.3} stroke="#7A9AC8" strokeWidth={4} opacity={0.8 * (1 - q)} />; })}</g>;

// ---------- under the ice: the ice ceiling with the bright hole, light shafts, black water ----------
export const Under: React.FC<{ t: number; hx: number; top?: number }> = ({ t, hx, top = 380 }) => <g>
  <defs><linearGradient id="uwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E3A5E" /><stop offset="0.45" stopColor="#0C1C34" /><stop offset="1" stopColor="#03070F" /></linearGradient>
    <linearGradient id="uwray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE0FF" stopOpacity={0.45} /><stop offset="1" stopColor="#BFE0FF" stopOpacity={0} /></linearGradient></defs>
  <rect x={-400} y={-400} width={1900} height={2800} fill="url(#uwg)" />
  {/* the underside of the ice */}
  <path d={`M-400 -400 H1500 V ${top} Q 1100 ${top + 30} 800 ${top + 10} Q 400 ${top - 10} 0 ${top + 24} Q -200 ${top + 30} -400 ${top + 10} Z`} fill="#5A7CA6" />
  <path d={`M-400 ${top + 10} Q -200 ${top + 30} 0 ${top + 24} Q 400 ${top - 10} 800 ${top + 10} Q 1100 ${top + 30} 1500 ${top}`} fill="none" stroke="#9EC2E8" strokeWidth={8} opacity={0.6} />
  {/* the hole: bright */}
  <ellipse cx={hx} cy={top + 6} rx={190} ry={36} fill="#DDEFFF" /><g transform={`translate(${hx} ${top + 10})`}><Glow id="uwh" r={420} c="#BFE0FF" o={0.7} /></g>
  {[-1, -0.4, 0.3, 0.9].map((k, i) => <path key={i} d={`M${hx + k * 150} ${top + 20} L${hx + k * 150 + (k - 0.2) * 260 + 30 * sn(t * 0.02 + i)} 2000 L${hx + k * 150 + (k - 0.2) * 260 + 140 + 30 * sn(t * 0.02 + i)} 2000 L${hx + k * 150 + 60} ${top + 20} Z`} fill="url(#uwray)" opacity={0.5 + 0.2 * sn(t * 0.05 + i * 2)} />)}
  {/* drifting specks */}
  {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={((i * 271 + t * (0.3 + (i % 3) * 0.2)) % 1300) - 100} cy={top + 80 + ((i * 167 - t * 0.4) % 1500 + 1500) % 1500} r={1.5 + (i % 3)} fill="#9EC2E8" opacity={0.25} />)}
</g>;
export const Bubbles: React.FC<{ x: number; y: number; t: number; n?: number; k?: number }> = ({ x, y, t, n = 10, k = 1 }) => <g opacity={k}>{Array.from({ length: n }).map((_, i) => {
  const q = ((t * 0.012 + i / n) % 1), bx = x + 30 * sn(i * 2.1 + t * 0.05) + (i % 3 - 1) * 20, by = y - q * 700;
  return <circle key={i} cx={bx} cy={by} r={5 + (i % 4) * 3} fill="none" stroke="#CFE6FF" strokeWidth={3} opacity={0.8 * (1 - q)} />; })}</g>;

// ---------- the counter: big amber number, pops on every new child ----------
export const Counter: React.FC<{ n: number; pop: number; o?: number; x?: number; y?: number }> = ({ n, pop, o = 1, x = 840, y = 520 }) => n <= 0 ? null : <g opacity={o} transform={`translate(${x} ${y}) scale(${1 + 0.28 * pop})`}>
  <text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={230} fill={SH.amber} stroke="#0B1528" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke fill">{n}</text>
  <text x={0} y={62} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={36} letterSpacing={10} fill="#FFFFFF" stroke="#0B1528" strokeWidth={8} strokeLinejoin="round" paintOrder="stroke fill">{n === 1 ? "KID" : "KIDS"}</text></g>;
// which child count shows at time g (seconds into the Short): 1 at 6.6 s, then one per beat from 8.44 s
export const chainN = (g: number) => (g < 6.56 ? 0 : g < 8.44 ? 1 : Math.min(9, 2 + Math.floor((g - 8.44) / 0.46875)));
export const chainPop = (g: number) => { const n = chainN(g); if (n === 0) return 0; const t0 = n === 1 ? 6.56 : 8.44 + (n - 2) * 0.46875; return Math.exp(-(g - t0) * 9); };

// ---------- present-day doorway (left of the Home set) ----------
export const Doorway: React.FC<{ x: number; G: number; open?: number }> = ({ x, G, open = 1 }) => <g>
  <rect x={x - 20} y={G - 640} width={300} height={640} fill="#3A3046" stroke={ink} strokeWidth={6} />
  <rect x={x} y={G - 620} width={260} height={620} fill="#FFC98A" /><g transform={`translate(${x + 130} ${G - 300})`}><Glow id="dorg" r={520} c={SH.lamp} o={0.55 * open} /></g>
  <path d={`M${x} ${G - 620} L${x + 260 * (1 - 0.85 * open)} ${G - 600} V ${G + 10} L${x} ${G}`} fill="#5A4636" stroke={ink} strokeWidth={5} />
</g>;
// a warm old photo frame for the "years later" flashes
export const Photo: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => <g opacity={k}>
  <rect x={-400} y={-400} width={1900} height={2800} fill="#2A2030" />
  <g transform={`translate(540 960) rotate(${-2 + 3 * (1 - k)}) scale(${0.94 + 0.06 * k}) translate(-540 -960)`}>
    <rect x={70} y={420} width={940} height={1080} fill="#F4EFE4" stroke={ink} strokeWidth={6} />
    <svg x={110} y={460} width={860} height={900} viewBox="110 460 860 900"><rect x={110} y={460} width={860} height={900} fill="#E9C99A" />{children}<rect x={110} y={460} width={860} height={900} fill="#C08A50" opacity={0.18} /></svg>
  </g></g>;
export { sm };
