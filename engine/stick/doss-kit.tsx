// Short #28 (Desmond Doss, Okinawa 1945): cast + props + the cliff, for the Ink stickman (rig v17) in the bright layered world.
// Clothes follow WWII US Army field uniforms (olive HBT jacket and trousers, brown boots, M1 helmet), drawn simply, not copied from photos.
// Red is ONLY the medic's cross on Doss's helmet and the SAVED counter. Wounds are shown with white bandages, never blood.
import React from "react";
import { shadeOf } from "./char";
import type { InkKit } from "./ink";
import { INKC } from "./ink";
import { fly } from "./motion";

const ink = INKC.ink, sn = Math.sin;
export const RED = "#E0392B";
const OD = "#7B7D4E", OD2 = "#6F6C48", BOOT = "#6B4A2E";
const GIW = (o: Record<string, unknown> = {}) => ({ style: "work" as const, c: OD, inner: "#8E9060", pants: OD2, boots: BOOT, ...o });
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
// Doss: medic's helmet with the cross, suspender webbing for his two aid pouches
export const DOSS = K({ hair: "side", hairC: "#4A3424", wear: GIW({ strap: true, hat: "medic", hatC: "#5F6A3C" }) });
export const DOSS_CAMP = K({ hair: "side", hairC: "#4A3424", wear: GIW() });
export const GLOVER_CAMP = K({ hair: "side", hairC: "#7A5A3A", wear: GIW({ c: "#8A7E56", inner: "#A39668", pants: "#7A7050", boots: "#4A3424" }) });
export const GLOVER = K({ hair: "side", hairC: "#7A5A3A", wear: GIW({ c: "#8A7E56", inner: "#A39668", pants: "#7A7050", boots: "#4A3424", hat: "capt", hatC: "#5A6438" }) });
export const SARGE = K({ hair: "none", stache: true, hairC: "#3A2A20", wear: GIW({ c: "#8A8656", inner: "#A39F70", hat: "helmet", hatC: "#6A7244" }) });
// the two men who threw shoes in the barracks (the bully comes back rescued in shot 11)
export const BULLY = K({ hair: "side", hairC: "#2A211B", wear: GIW({ c: "#858752", inner: "#9A9C66" }) });
export const BULLY2 = K({ hair: "side", hairC: "#B98A4A", wear: GIW({ c: "#7F8150", inner: "#949660" }) });
export const BULLY_HELMET = K({ hair: "side", hairC: "#2A211B", wear: GIW({ c: "#858752", inner: "#9A9C66", hat: "helmet" }) });
export const GI = (n: number) => K({ hair: "side", hairC: ["#2A211B", "#6A4A30", "#B98A4A", "#3A2A20"][n % 4], skin: n % 3 === 2 ? "#9A6A48" : undefined, wear: GIW({ c: shadeOf(OD, 0.94 + (n % 3) * 0.05), hat: "helmet", hatC: shadeOf("#5F6A3C", 0.95 + (n % 2) * 0.08) }) });
// v5 (owner: "the 75 saved all look the same"): a varied soldier. helmet 0 = on, 1 = bare head, 2 = pushed back / off (drawn by the shot);
// four skin tones, five hair colours, three hair styles, a few moustaches, shirt-sleeve or jacket colours, darker or paler cloth
const SKINS = [undefined, "#E8C9A8", "#C08A5E", "#9A6A48", "#6E4A32"], HAIRC = ["#2A211B", "#6A4A30", "#B98A4A", "#3A2A20", "#8A3A22", "#151210"];
export const GIX = (n: number, helmet: boolean) => { const h = (n * 2654435761) >>> 0, r = (k: number) => (h >>> k) % 997;
  return K({ hair: (["side", "cowlick", "none", "side", "cowlick"] as const)[r(3) % 5], hairC: HAIRC[r(7) % HAIRC.length], skin: SKINS[r(11) % SKINS.length], stache: r(13) % 7 === 0,
    wear: GIW({ c: shadeOf(r(17) % 4 === 0 ? "#8E8A5E" : OD, 0.86 + (r(19) % 5) * 0.05), inner: shadeOf("#8E9060", 0.9 + (r(23) % 3) * 0.06), pants: shadeOf(OD2, 0.88 + (r(5) % 4) * 0.05),
      boots: r(9) % 3 === 0 ? "#4A3424" : BOOT, ...(helmet ? { hat: "helmet", hatC: shadeOf("#5F6A3C", 0.88 + (r(29) % 4) * 0.06) } : {}) }) }); };

// ---------- props ----------
// M1 rifle, side view, pointing +x, the grip (just behind the trigger) at 0,0
export const Rifle: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M40 -6 H300 V3 H40 Z" fill="#3A3D44" stroke={ink} strokeWidth={4} /><path d="M286 -12 h8 v7 h-8 Z" fill="#3A3D44" stroke={ink} strokeWidth={3} />
  <path d="M-150 -4 L-40 -10 L-8 -10 L10 -14 H230 L236 -6 V6 L60 8 Q 20 10 -2 16 L-28 30 Q -40 18 -60 14 L-150 26 Q -160 12 -150 -4 Z" fill="#9A6236" stroke={ink} strokeWidth={4.5} />
  <path d="M-140 4 L-60 0 M30 -6 H220" stroke="#C98F52" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
  <path d="M-6 -14 H70 V-24 H-6 Z" fill="#3A3D44" stroke={ink} strokeWidth={3.6} /><path d="M2 8 Q 6 22 16 18" fill="none" stroke={ink} strokeWidth={3.6} />
  <path d="M-110 -2 Q -60 30 30 8" fill="none" stroke="#5E4A30" strokeWidth={3} opacity={0.8} /></g>;
// a GI boot, flying through the barracks
export const Boot: React.FC = () => <g strokeLinejoin="round"><path d="M-18 -40 H6 V-6 Q 30 -4 34 8 V14 H-20 Z" fill={BOOT} stroke={ink} strokeWidth={4} /><path d="M-20 14 H34" stroke={ink} strokeWidth={6} strokeLinecap="round" /><path d="M-14 -30 h18 M-14 -20 h18" stroke="#D8C9A6" strokeWidth={2.4} /></g>;
export const BandageRoll: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><ellipse rx={11} ry={13} fill="#FBFAF5" stroke={ink} strokeWidth={3.4} /><ellipse rx={4} ry={5} fill="#D6D0C2" stroke={ink} strokeWidth={2} /></g>;
// rope: an outlined tan cord with a twist pattern
export const Rope: React.FC<{ d: string; w?: number; o?: number }> = ({ d, w = 9, o = 1 }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
  <path d={d} stroke={ink} strokeWidth={w + 5} /><path d={d} stroke="#D9BC80" strokeWidth={w} /><path d={d} stroke="#A9884E" strokeWidth={w * 0.5} strokeDasharray={`${w * 0.5} ${w * 0.9}`} /></g>;
export const Coil: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 4} cy={i * 3} rx={34} ry={22} fill="none" stroke={ink} strokeWidth={13} />)}{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 4} cy={i * 3} rx={34} ry={22} fill="none" stroke="#D9BC80" strokeWidth={8} />)}</g>;
// the double-bowline sling: two loops a wounded man sits in, legs through, chest held (x,y = where the rope meets the knot)
export const Sling: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <Rope d="M0 0 Q -30 60 -18 120 Q 10 150 30 120 Q 34 60 0 0" w={7} /><Rope d="M0 0 Q 30 70 60 150 Q 90 180 110 150 Q 90 70 0 0" w={7} /><circle r={9} fill="#D9BC80" stroke={ink} strokeWidth={4} /></g>;
export const Stump: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-44 0 L-36 -70 Q 0 -80 36 -70 L46 0 Q 60 10 70 8 H-70 Q -56 10 -44 0 Z" fill="#7A5230" stroke={ink} strokeWidth={5} /><ellipse cx={0} cy={-72} rx={37} ry={11} fill="#C99A62" stroke={ink} strokeWidth={4.5} /><ellipse cx={0} cy={-72} rx={18} ry={5} fill="none" stroke="#8A6236" strokeWidth={2.4} /><path d="M-20 -54 V-14 M14 -58 V-20" stroke={ink} strokeWidth={2.4} opacity={0.4} /></g>;
// stretcher (litter) seen from the side
export const Litter: React.FC<{ w?: number }> = ({ w = 300 }) => <g><path d={`M-20 0 H${w + 20}`} stroke={ink} strokeWidth={14} strokeLinecap="round" /><path d={`M-20 0 H${w + 20}`} stroke="#9A7A4A" strokeWidth={8} strokeLinecap="round" /><path d={`M0 -2 H${w} V-12 H0 Z`} fill="#C2B48A" stroke={ink} strokeWidth={3.4} />{[10, w - 10].map((x) => <path key={x} d={`M${x} 0 v14`} stroke={ink} strokeWidth={6} />)}</g>;
// a wooden bunk bed, side view (x = left post, y = floor)
export const Bunk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 520 }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
  {[0, w].map((p) => <path key={p} d={`M${p} 0 V-560`} stroke={ink} strokeWidth={22} strokeLinecap="round" />)}{[0, w].map((p) => <path key={p} d={`M${p} 0 V-560`} stroke="#9A6A42" strokeWidth={13} strokeLinecap="round" />)}
  {[-150, -430].map((h) => <g key={h}><rect x={-6} y={h - 34} width={w + 12} height={34} fill="#9A6A42" stroke={ink} strokeWidth={5} /><path d={`M8 ${h - 34} Q ${w * 0.3} ${h - 66} ${w - 8} ${h - 40} V${h - 34} H8 Z`} fill="#8C8E62" stroke={ink} strokeWidth={4} /><path d={`M${w - 110} ${h - 52} q 40 -26 90 -8 l 4 14 h -94 Z`} fill="#FBFAF5" stroke={ink} strokeWidth={4} /></g>)}</g>;
// a wooden army barracks (training camp), front view, wider than the frame
export const Barracks: React.FC<{ y: number }> = ({ y }) => <g strokeLinejoin="round">
  <path d={`M-900 ${y} V${y - 330} L-200 ${y - 470} L1400 ${y - 470} L2000 ${y - 330} V${y} Z`} fill="#E9DDBF" stroke={ink} strokeWidth={6} />
  <path d={`M-900 ${y - 330} L-200 ${y - 470} H1400 L2000 ${y - 330} Z`} fill="#6E7A5A" stroke={ink} strokeWidth={6} />
  {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M-900 ${y - 300 + i * 14} H2000`} stroke="#CDBF9C" strokeWidth={3} />).filter((_, i) => i % 2 === 0)}
  {[-500, -140, 220, 580, 940, 1300].map((x) => <g key={x}><rect x={x} y={y - 290} width={170} height={150} fill="#9FD3F0" stroke={ink} strokeWidth={6} /><path d={`M${x + 85} ${y - 290} V${y - 140} M${x} ${y - 215} H${x + 170}`} stroke="#fff" strokeWidth={6} /></g>)}</g>;
// a flagpole (no flag colours: a plain olive pennant)
export const Pole: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g><path d={`M${x} ${y} V${y - 820}`} stroke={ink} strokeWidth={11} /><path d={`M${x} ${y} V${y - 820}`} stroke="#D7D2C6" strokeWidth={5} /><path d={`M${x + 4} ${y - 810} Q ${x + 80} ${y - 790 + 10 * sn(t * 0.12)} ${x + 150} ${y - 780} Q ${x + 80} ${y - 740 + 8 * sn(t * 0.12 + 1)} ${x + 4} ${y - 730} Z`} fill="#6E7A5A" stroke={ink} strokeWidth={4} /></g>;

// ---------- battle ----------
// a drifting cloud of smoke; puffs swell and rise slowly
export const Smoke: React.FC<{ x: number; y: number; k?: number; t: number; c?: string; o?: number; n?: number }> = ({ x, y, k = 1, t, c = "#D9D4CB", o = 0.9, n = 6 }) => <g transform={`translate(${x + t * 0.5} ${y}) scale(${k})`} opacity={o} filter="url(#wb18)">
  {Array.from({ length: n }).map((_, i) => { const a = (i * 137) % 360, r = 70 + ((i * 53) % 60), px = Math.cos((a * Math.PI) / 180) * 90 + 6 * sn(t * 0.03 + i), py = Math.sin((a * Math.PI) / 180) * 40 - ((t * 0.4 + i * 30) % 120) * 0.3;
    return <g key={i}><circle cx={px} cy={py} r={r * (1 + 0.04 * sn(t * 0.05 + i))} fill={c} /><circle cx={px - r * 0.25} cy={py - r * 0.3} r={r * 0.55} fill="#fff" opacity={0.18} /></g>; })}</g>;
// a shell burst far off: a white-yellow flash, then a grey puff that grows; clods of earth fly out (no fire red)
export const Blast: React.FC<{ x: number; y: number; t: number; t0: number; s?: number }> = ({ x, y, t, t0, s = 1 }) => { const q = t - t0; if (q < 0 || q > 90) return null;
  const f = Math.max(0, 1 - q / 7), p = Math.min(1, q / 22);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={60 + 260 * p} fill="#CFC9BF" opacity={0.85 * (1 - q / 90)} /><circle cx={-40} cy={-60 * p} r={40 + 170 * p} fill="#E4DFD6" opacity={0.8 * (1 - q / 90)} />
    {f > 0 && <><circle r={150 * (1 - f * 0.4)} fill="#FFE9A6" opacity={f} /><circle r={80} fill="#FFFBEA" opacity={f} /></>}
    {Array.from({ length: 7 }).map((_, i) => { const c = fly(t, t0, [0, 0], [((i * 41) % 15) - 7, -9 - ((i * 29) % 8)], { g: 0.6 }); return q < 60 && <rect key={i} x={c[0] - 9} y={c[1] - 7} width={18} height={14} rx={4} transform={`rotate(${c[2] + i * 30} ${c[0]} ${c[1]})`} fill="#6B5236" stroke={ink} strokeWidth={3} />; })}</g>; };
// the escarpment, side view: a rock wall whose face runs from (fx, top) down to (fx2, bottom); rock mass on the right (mirror with flip)
export const Cliff: React.FC<{ fx: number; top: number; bottom: number; lean?: number; net?: boolean; t?: number; c?: string; c2?: string }> = ({ fx, top, bottom, lean = 40, net, t = 0, c = "#B9A07A", c2 = "#8E7656" }) => {
  const h = bottom - top, X = (v: number) => fx + lean * v, face = Array.from({ length: 9 }).map((_, i) => { const v = i / 8; return `${X(v) + (i % 2 ? -14 : 10) + (i % 3) * 6} ${top + h * v}`; }).join(" L");
  return <g strokeLinejoin="round">
    <path d={`M${fx - 30} ${top} L${face} L${X(1) - 20} ${bottom + 60} H2400 V${top - 40} Q 1400 ${top - 60} ${fx + 120} ${top - 30} Z`} fill={c} stroke={ink} strokeWidth={7} />
    {[0.18, 0.37, 0.58, 0.78].map((v, i) => <path key={v} d={`M${X(v) + 4} ${top + h * v} Q ${X(v) + 200} ${top + h * v - 30 + i * 6} ${X(v) + 520} ${top + h * v - 8}`} fill="none" stroke={c2} strokeWidth={7} strokeLinecap="round" />)}
    <path d={`M${fx - 4} ${top + 6} L${X(0.4) + 20} ${top + h * 0.4} L${X(0.7) + 30} ${top + h * 0.7} L${X(1) + 30} ${bottom} H${X(1) + 110} L${X(0.6) + 90} ${top + h * 0.5} L${fx + 80} ${top + 10} Z`} fill={ink} opacity={0.16} />
    {[[0.25, 160], [0.5, 330], [0.66, 120], [0.88, 260]].map(([v, dx], i) => <path key={i} d={`M${X(v) + dx} ${top + h * v} l 50 -18 l 40 26 l -60 14 Z`} fill="#A08A66" stroke={ink} strokeWidth={4} />)}
    <path d={`M${fx - 40} ${top} Q ${fx + 300} ${top - 40} 2400 ${top - 50}`} fill="none" stroke="#8A7A4A" strokeWidth={16} strokeLinecap="round" />
    {net && <g opacity={0.95}>{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${fx - 34 + i * 2} ${top + 10} Q ${X(0.5) - 34 + 4 * sn(t * 0.05 + i)} ${top + h * 0.5} ${X(1) - 30} ${bottom}`} fill="none" stroke="#3A3428" strokeWidth={5} transform={`translate(${-i * 22} 0)`} />)}
      {Array.from({ length: 14 }).map((_, i) => { const v = (i + 0.5) / 14; return <path key={i} d={`M${X(v) - 34} ${top + h * v} h -100`} stroke="#3A3428" strokeWidth={4.5} />; })}</g>}</g>;
};
