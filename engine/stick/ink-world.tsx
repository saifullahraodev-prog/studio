// Bright, layered world for the Ink stickman (owner approved the look 2026-12-25: "brighter, closer and with more depth").
// Every piece is wider than the frame (x -900..2000) so the camera can move, and everything that grows or floats moves a little.
// Layers: <Far> hazy landmark, plain sharp middle, <Near> big soft objects at the lens. Blur + parallax come from cine.tsx <Lyr>.
import React from "react";
import { shadeOf } from "./char";
import { Lyr } from "./cine";
import { InkHatArt } from "./ink-wear";
import type { InkExpr } from "./ink";
import { faceAt, INKC } from "./ink";

const ink = INKC.ink, sn = Math.sin;
export const Far: React.FC<{ id: string; z?: number; children: React.ReactNode }> = ({ id, z = 0.8, children }) => <Lyr id={id} z={z} haze="#CDEBFF" hz={0.3}>{children}</Lyr>;
export const Mid: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => <Lyr id={id} z={0.32} haze="#DDF3FF" hz={0.4}>{children}</Lyr>;
export const Near: React.FC<{ id: string; z?: number; children: React.ReactNode }> = ({ id, z = -1.7, children }) => <Lyr id={id} z={z}>{children}</Lyr>;

export const WDefs: React.FC = () => <defs>
  <filter id="wb5" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation={5} /></filter>
  <filter id="wb18" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation={18} /></filter>
  <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E9BEA" /><stop offset="0.6" stopColor="#A5DDFB" /><stop offset="1" stopColor="#F2FBFF" /></linearGradient>
  <linearGradient id="wdusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5C6FD0" /><stop offset="0.45" stopColor="#F29A8E" /><stop offset="0.8" stopColor="#FFD58A" /><stop offset="1" stopColor="#FFF0C4" /></linearGradient>
  <linearGradient id="wriver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FE0F2" /><stop offset="0.35" stopColor="#38B3DC" /><stop offset="1" stopColor="#1478B4" /></linearGradient>
  <linearGradient id="wdeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6FDDEB" /><stop offset="1" stopColor="#1787BE" /></linearGradient>
  <linearGradient id="wgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A6E05C" /><stop offset="1" stopColor="#4FA83A" /></linearGradient>
  <linearGradient id="wwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3D2" /><stop offset="1" stopColor="#F3D9A6" /></linearGradient>
  <linearGradient id="wlab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E9FAF6" /><stop offset="1" stopColor="#BFE6E2" /></linearGradient>
  <radialGradient id="wsun"><stop offset="0" stopColor="#FFFBE0" stopOpacity={0.95} /><stop offset="0.35" stopColor="#FFF0B0" stopOpacity={0.5} /><stop offset="1" stopColor="#FFF0B0" stopOpacity={0} /></radialGradient>
  <linearGradient id="wray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6CC" stopOpacity={0.45} /><stop offset="1" stopColor="#FFF6CC" stopOpacity={0} /></linearGradient>
</defs>;
const Cloud: React.FC<{ x: number; y: number; k: number; o?: number }> = ({ x, y, k, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}><path d="M-130 30 Q -150 -10 -100 -20 Q -90 -70 -30 -60 Q 0 -100 50 -66 Q 100 -76 108 -26 Q 150 -16 132 30 Z" fill="#fff" /><path d="M-130 30 Q -10 10 132 30 Q 120 40 0 40 Q -120 42 -130 30 Z" fill="#CFE8F6" /></g>;
export const WSky: React.FC<{ t?: number; sun?: [number, number]; dusk?: boolean }> = ({ t = 0, sun = [900, 180], dusk }) => <g><rect x={-900} y={-700} width={2900} height={3400} fill="#F2FBFF" /><rect x={-900} y={-300} width={2900} height={2400} fill={dusk ? "url(#wdusk)" : "url(#wsky)"} /><rect x={-900} y={-700} width={2900} height={402} fill={dusk ? "#5C6FD0" : "#2E9BEA"} />
  {[[-330, 330, 0.9], [210, 230, 1.15], [760, 430, 0.75], [1330, 250, 1]].map(([x, y, k], i) => <Cloud key={i} x={x + t * 0.35 * k} y={y} k={k} o={dusk ? 0.55 : 0.95} />)}<circle cx={sun[0]} cy={sun[1]} r={620} fill="url(#wsun)" /></g>;
export const WHills: React.FC<{ y: number; dusk?: boolean }> = ({ y, dusk }) => <g>
  {[-1080, 0, 1080].map((o) => <g key={o} transform={`translate(${o} 0)`}><path d={`M-2 ${y} V${y - 210} L170 ${y - 390} L330 ${y - 230} L560 ${y - 470} L790 ${y - 220} L930 ${y - 330} L1082 ${y - 210} V${y} Z`} fill={dusk ? "#B79ACB" : "#9CCBE8"} />
    <path d={`M560 ${y - 470} L486 ${y - 392} L530 ${y - 402} L560 ${y - 372} L600 ${y - 410} L636 ${y - 398} Z M170 ${y - 390} L128 ${y - 343} L166 ${y - 352} L208 ${y - 352} Z`} fill="#fff" opacity={0.9} />
    <path d={`M-2 ${y} V${y - 120} Q 180 ${y - 240} 400 ${y - 130} T 800 ${y - 150} T 1082 ${y - 120} V${y} Z`} fill={dusk ? "#8E9A78" : "#7CC98E"} /></g>)}</g>;
// a round tree; bend = extra lean in degrees (a gust)
export const WTree: React.FC<{ x: number; y: number; k: number; c?: string; t?: number; bend?: number }> = ({ x, y, k, c = "#4FAE4A", t = 0, bend = 0 }) => <g transform={`translate(${x} ${y}) rotate(${0.9 * sn(t * 0.05 + x) + bend}) scale(${k})`}><path d="M-9 4 L-6 -90 H6 L10 4 Z" fill="#8A5E3A" stroke={ink} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-80 -90 Q -110 -150 -56 -180 Q -40 -250 20 -234 Q 82 -232 80 -170 Q 116 -120 70 -88 Q 0 -60 -80 -90 Z" fill={c} stroke={ink} strokeWidth={5} /><path d="M-58 -168 Q -36 -222 14 -218" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><path d="M-70 -98 Q 0 -72 72 -98 Q 60 -128 0 -118 Q -50 -114 -70 -98 Z" fill={ink} opacity={0.13} /></g>;
export const Tufts: React.FC<{ y: number; n?: number; s?: number; c?: string; t?: number }> = ({ y, n = 9, s = 1, c = "#3F9132", t = 0 }) => <g fill="none" stroke={c} strokeWidth={6 * s} strokeLinecap="round">{Array.from({ length: n * 2 }).map((_, i) => { const x = -480 + (i * 1080) / n + (i % 3) * 26, yy = y + (i % 4) * 34 * s, w = 3 * sn(t * 0.07 + i); return <path key={i} d={`M${x} ${yy} q ${-6 * s} ${-16 * s} ${-14 * s + w} ${-26 * s} M${x + 8 * s} ${yy} q 0 ${-20 * s} ${2 + w} ${-34 * s} M${x + 16 * s} ${yy} q ${6 * s} ${-14 * s} ${14 * s + w} ${-24 * s}`} />; })}</g>;
export const Meadow: React.FC<{ y: number }> = ({ y }) => <g><path d={`M-900 ${y} Q 540 ${y - 40} 2000 ${y} V2700 H-900 Z`} fill="url(#wgrass)" stroke={ink} strokeWidth={5} /></g>;
export const LensLeaves: React.FC<{ x: number; y: number; k: number; r?: number; c?: string; t?: number }> = ({ x, y, k, r = 0, c = "#3E9A3A", t = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r + 2.4 * sn(t * 0.045 + x)}) scale(${k})`}>{[-64, -36, -8, 20, 48].map((a, i) => <path key={a} transform={`rotate(${a + 1.5 * sn(t * 0.06 + i)})`} d="M0 0 Q -46 -110 0 -240 Q 46 -110 0 0 Z" fill={i % 2 ? c : shadeOf(c, 1.18)} />)}</g>;
export const LensFlowers: React.FC<{ x: number; y: number; k: number; c?: string; t?: number }> = ({ x, y, k, c = "#FFD23E", t = 0 }) => <g transform={`translate(${x} ${y}) scale(${k})`}>{[[0, 0, 1], [120, 50, 0.8], [-110, 70, 0.75]].map(([a, b, q], i) => <g key={i} transform={`translate(${a + 5 * sn(t * 0.05 + i)} ${b}) scale(${q})`}><path d="M0 0 Q 10 110 -6 360" stroke="#4CA63C" strokeWidth={16} fill="none" />{[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={0} cy={-38} rx={24} ry={36} transform={`rotate(${d})`} fill="#fff" />)}<circle r={22} fill={c} /></g>)}</g>;
export const LensReeds: React.FC<{ x: number; y: number; t: number; n?: number }> = ({ x, y, t, n = 4 }) => <g fill="none" stroke="#7DB63F" strokeWidth={22} strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const w = 10 * sn(t * 0.05 + i); return <path key={i} d={`M${x + i * 46} ${y} Q ${x + 16 + i * 50} ${y - 240} ${x - 30 + i * 74 + w} ${y - 440 + (i % 2) * 90}`} />; })}</g>;
export const Shafts: React.FC<{ x: number; a?: number; t?: number }> = ({ x, a = 24, t = 0 }) => <g transform={`translate(${x} -120) rotate(${a + 0.8 * sn(t * 0.02)})`} filter="url(#wb18)">{[[-300, 120], [-90, 70], [110, 150]].map(([q, w], i) => <path key={q} d={`M${q} 0 h${w} l${w * 0.8} 1900 h${-w * 2.4} Z`} fill="url(#wray)" opacity={0.55 + 0.1 * sn(t * 0.03 + i * 2)} />)}</g>;
export const Shade: React.FC<{ x: number; y: number; rx: number; c?: string; o?: number }> = ({ x, y, rx, c = "#123A16", o = 0.26 }) => <ellipse cx={x} cy={y} rx={Math.max(1, rx)} ry={Math.max(1, rx * 0.13)} fill={c} opacity={o} filter="url(#wb5)" />;
export const Water: React.FC<{ y: number; t: number; n?: number }> = ({ y, t, n = 18 }) => <g><rect x={-900} y={y} width={2900} height={2700 - y} fill="url(#wriver)" /><g stroke="#fff" strokeLinecap="round">{Array.from({ length: n * 2 }).map((_, i) => <path key={i} d={`M${-700 + ((i * 411 + t * 1.3 * (1 + (i % n) * 0.05)) % 2500)} ${y + 34 + (i % n) * 27} h${30 + (i % 4) * 26 + (i % n) * 3}`} strokeWidth={4 + (i % n) * 0.35} opacity={0.65 - (i % n) * 0.02} />)}</g></g>;
// bright room: warm wall, wooden floor, a patch of window light on the floor
export const Room: React.FC<{ id: string; floor?: number; lab?: boolean; children?: React.ReactNode }> = ({ id, floor = 1480, lab, children }) => <g>
  <Lyr id={`${id}w`} z={0.45} haze="#FFF6DC" hz={0.4}><rect x={-900} y={-700} width={2900} height={3400} fill={lab ? "url(#wlab)" : "url(#wwall)"} />{children}</Lyr>
  <path d={`M-900 ${floor} H2000 V2700 H-900 Z`} fill={lab ? "#8CC4C2" : "#D09A5E"} /><path d={`M-900 ${floor} H2000`} stroke={ink} strokeWidth={7} />{[80, 180, 310, 470].map((y) => <path key={y} d={`M-900 ${floor + y} H2000`} stroke={lab ? "#6FACAA" : "#B07A42"} strokeWidth={5} />)}
  <path d={`M-60 ${floor - 40} L470 ${floor - 40} L880 2300 L120 2300 Z`} fill="#FFF6CC" opacity={0.3} filter="url(#wb18)" /></g>;
export const Window: React.FC<{ x: number; y: number; w: number; h: number; id: string; children?: React.ReactNode }> = ({ x, y, w, h, id, children }) => <g><clipPath id={`${id}wn`}><rect x={x} y={y} width={w} height={h} /></clipPath><rect x={x} y={y} width={w} height={h} fill="#8FD3F5" />
  <g clipPath={`url(#${id}wn)`}>{children}</g><path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.42} H${x + w}`} stroke="#fff" strokeWidth={10} /><rect x={x} y={y} width={w} height={h} fill="none" stroke={ink} strokeWidth={22} /><rect x={x} y={y} width={w} height={h} fill="none" stroke="#fff" strokeWidth={10} /></g>;
export const FlyingHat: React.FC<{ x: number; y: number; r: number; s: number; flip?: boolean }> = ({ x, y, r, s, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${r}) translate(0 70)`}><InkHatArt hat="straw" /></g>;

// binoculars in the head frame of the Ink stickman: eyepieces over both eyes, barrels pointing forward, far barrel a little higher
// Binoculars at the eyes with both hands really round the barrels (head space). Near hand: palm under the barrel, thumb along the underside,
// four fingers up the side and over the top. Far hand: its fingertips fold over the far barrel. Use with gripR/gripL "none" and BINO_R / BINO_L wrists.
export const BINO_R: [number, number] = [41, 33], BINO_L: [number, number] = [62, 22];
const finger = (d: string, c: string, w = 5.8) => <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={ink} strokeWidth={w + 4} /><path d={d} stroke={c} strokeWidth={w} /></g>;
const Barrel: React.FC<{ c: string; hi: string }> = ({ c, hi }) => <g><path d="M-6 -11 H26 L36 -14 H72 L78 -17 H90 V17 H78 L72 14 H36 L26 11 H-6 Z" fill={c} stroke={ink} strokeWidth={4} strokeLinejoin="round" /><path d="M77 -15 V15" stroke={ink} strokeWidth={2.6} opacity={0.7} /><path d="M2 -5.5 H26 M40 -8 H70" stroke={hi} strokeWidth={3} strokeLinecap="round" opacity={0.4} />
  <rect x={-19} y={-18} width={16} height={36} rx={7} fill="#15161B" stroke={ink} strokeWidth={3.4} /><ellipse cx={90} cy={0} rx={6} ry={16.6} fill="#7FD0F2" stroke={ink} strokeWidth={3.6} /><path d="M88.5 -8 Q 86.5 -2 88 4" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /></g>;
export const InkBino: React.FC<{ c?: string; far?: string }> = ({ c = "#FBF9F2", far = "#DDD5C6" }) => <g transform="translate(-12 -4)">
  <g transform="translate(13 -17)"><Barrel c="#262A33" hi="#8C93A3" />{[45, 52.5, 60, 67].map((x, i) => finger(`M${x} ${[-16, -17.4, -17.4, -16][i]} L${x} ${[-8, -6.5, -7, -9][i]}`, far, 5))}</g>
  <path d="M30 -17 H46 V0 H30 Z" fill="#1B1D24" stroke={ink} strokeWidth={3.4} strokeLinejoin="round" />
  <Barrel c="#3A3F4A" hi="#C9CFDB" />
  {finger("M46 20 Q 34 21 25 15", c, 6)}
  <path d="M41 14 Q 40 30 47 36 H59 Q 68 30 67 14 Z" fill={c} stroke={ink} strokeWidth={4.4} strokeLinejoin="round" />
  {[43.5, 50.6, 57.8, 64.6].map((x, i) => finger(`M${x} 15 L${x + 0.6} ${[-9, -11.5, -11, -8][i]} Q ${x + 0.8} ${[-14, -16.5, -16, -13][i]} ${x + 2.4} ${[-15.4, -17.8, -17.4, -14.4][i]}`, c, 5))}
  <path d="M42.5 13 H66 Q 66 26 59 32 H48 Q 42 26 42.5 13 Z" fill={c} /></g>;
// ---------- a mountain with tunnels bored INTO it ----------
// Local units: rails at y 0. pr = near edge of the right mouth (it opens to the right), pl = near edge of the left mouth (mirrored).
// The slope carries on past each mouth, the opening shows the lit far wall and rings running back into the dark, and trains are cut by the arch itself.
const MOUTH = "M0 62 V-168 C0 -226 24 -250 58 -250 C94 -250 116 -218 116 -160 V62 Z";
export const TunnelMouth: React.FC<{ id: string }> = ({ id }) => <g>
  <defs><linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0C0D11" /><stop offset="0.5" stopColor="#22242B" /><stop offset="1" stopColor="#6F6D69" /></linearGradient><clipPath id={`${id}o`}><path d={MOUTH} /></clipPath></defs>
  {/* the concrete face, sitting back inside the slope */}
  <path d="M-42 62 L-38 -286 L58 -300 L146 -262 L158 62 Z" fill="#C9C3B6" stroke={ink} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-40 -240 L-24 -242 M-41 -180 H-24 M-41 -120 H-24 M-42 -60 H-24 M142 -200 L150 -198 M142 -130 H153 M142 -62 H156 M-10 -284 V-262 M112 -272 L108 -254" stroke={ink} strokeWidth={2.6} opacity={0.35} />
  <path d={MOUTH} fill="none" stroke={ink} strokeWidth={40} /><path d={MOUTH} fill="none" stroke="#E3DED2" strokeWidth={31} />
  {[-150, -100, -50].map((y) => <path key={y} d={`M-15 ${y} H-2 M118 ${y} H131`} stroke={ink} strokeWidth={2.6} opacity={0.4} />)}{[-52, -26, 0, 26, 52].map((a) => <path key={a} d="M0 -79 V-93" transform={`translate(58 -166) rotate(${a})`} stroke={ink} strokeWidth={2.6} opacity={0.4} />)}
  <path d={MOUTH} fill={`url(#${id}d)`} stroke={ink} strokeWidth={5} />
  <g clipPath={`url(#${id}o)`}>{[0.86, 0.72, 0.58, 0.45].map((k, i) => <g key={k} transform={`translate(${-10 * i - 6} ${-16 * (1 - k)}) scale(${k})`}><path d={MOUTH} fill={["#4E4D4C", "#35363B", "#202228", "#0E0F13"][i]} opacity={0.75} stroke="#0C0D11" strokeWidth={4} /></g>)}
    <path d="M-20 -14 H140 V20 H-20 Z" fill="#54504A" /><path d="M-20 -14 H140" stroke={ink} strokeWidth={3} opacity={0.6} /></g>
  {/* the hillside closes in round the face on both sides and over the top, so the mouth sits inside the mountain */}
  {(() => { const inner = "M-30 92 Q -20 30 -28 0 Q -34 -20 -24 -62 Q -36 -110 -26 -158 Q -36 -206 -24 -246 Q -20 -262 -4 -264 Q 8 -280 28 -276 Q 46 -290 66 -280 Q 92 -284 104 -266 Q 126 -262 134 -238 Q 146 -190 140 -150 Q 152 -100 146 -60 Q 156 -20 150 92";
    return <><path d={`${inner} L212 92 Q 196 -250 150 -300 Q 110 -338 52 -336 Q -20 -334 -52 -296 Q -72 -260 -78 92 Z`} fill="#69BE52" /><path d={inner} fill="none" stroke={ink} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" /><path d="M-40 -270 Q -10 -312 54 -314 Q 112 -312 142 -270" fill="none" stroke="#A5E07F" strokeWidth={6} strokeLinecap="round" opacity={0.8} /></>; })()}</g>;
const Pine: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-4 0 V-14 H4 V0 Z" fill="#7A5230" stroke={ink} strokeWidth={3} /><path d="M0 -92 L18 -58 H10 L26 -34 H15 L32 -10 H-32 L-15 -34 H-26 L-10 -58 H-18 Z" fill="#3B9142" stroke={ink} strokeWidth={4} strokeLinejoin="round" /></g>;
export const InkMountain: React.FC<{ id: string; pl?: number; pr: number; h?: number; ext?: number; section?: React.ReactNode; children?: React.ReactNode }> = ({ id, pl, pr, h = 410, ext = 330, section, children }) => {
  const a = pl ?? pr - 620, w = pr - a, X = (u: number) => a + w * u, H = (v: number) => -h * v;
  const sil = `M${a - 190 - ext} 90 L${a - 150 - ext * 0.6} ${H(0.36)} Q ${a - 150} ${H(0.72)} ${a - 60} ${H(0.84)} L${X(0.12)} ${H(0.86)} L${X(0.3)} ${H(0.97)} L${X(0.44)} ${H(0.93)} L${X(0.56)} ${H(1.04)} L${X(0.72)} ${H(0.94)} L${X(0.86)} ${H(0.9)} L${pr + 70} ${H(0.86)} Q ${pr + 170} ${H(0.72)} ${pr + 160 + ext * 0.55} ${H(0.36)} L${pr + 200 + ext} 90 Z`;
  const past = `${pr} 90 V-168 C${pr} -226 ${pr + 24} -250 ${pr + 58} -250 V-700 H3000 V90 Z`;
  return <g><defs><clipPath id={`${id}s`}><path d={sil} /></clipPath><clipPath id={`${id}t`}><path d={`M${past}`} />{pl !== undefined && <path d={`M${pl} 90 V-168 C${pl} -226 ${pl - 24} -250 ${pl - 58} -250 V-700 H-3000 V90 Z`} />}</clipPath></defs>
    <path d={sil} fill="#5DB24B" stroke={ink} strokeWidth={6} strokeLinejoin="round" />
    <g clipPath={`url(#${id}s)`}>
      {/* rocky top, then folds that run down the slope so it reads as one solid mountain */}
      <path d={`M${X(0.02)} ${H(1.2)} H${X(1.05)} L${X(0.93)} ${H(0.84)} L${X(0.84)} ${H(0.88)} L${X(0.76)} ${H(0.76)} L${X(0.66)} ${H(0.86)} L${X(0.57)} ${H(0.7)} L${X(0.48)} ${H(0.84)} L${X(0.38)} ${H(0.74)} L${X(0.28)} ${H(0.88)} L${X(0.16)} ${H(0.8)} Z`} fill="#A9ADB0" stroke={ink} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${X(0.56)} ${H(1.04)} L${X(0.62)} ${H(0.9)} L${X(0.57)} ${H(0.7)} L${X(0.66)} ${H(0.86)} L${X(0.76)} ${H(0.76)} L${X(0.72)} ${H(0.94)} Z M${X(0.3)} ${H(0.97)} L${X(0.34)} ${H(0.86)} L${X(0.38)} ${H(0.74)} L${X(0.44)} ${H(0.93)} Z`} fill="#7F858B" opacity={0.75} />
      <path d={`M${X(0.57)} ${H(0.7)} Q ${X(0.7)} ${H(0.4)} ${X(0.62)} 90 H${pr + 900} V${H(0.9)} H${X(0.93)} L${X(0.84)} ${H(0.88)} L${X(0.76)} ${H(0.76)} L${X(0.66)} ${H(0.86)} Z`} fill="#3F8F3C" opacity={0.42} />
      <path d={`M${X(0.38)} ${H(0.74)} Q ${X(0.3)} ${H(0.45)} ${X(0.36)} ${H(0.12)} M${X(0.57)} ${H(0.7)} Q ${X(0.68)} ${H(0.42)} ${X(0.63)} ${H(0.1)}`} fill="none" stroke={ink} strokeWidth={4} opacity={0.4} strokeLinecap="round" />
      {!section && <><Pine x={X(0.3)} y={H(0.44)} k={0.62} /><Pine x={X(0.47)} y={H(0.5)} k={0.5} /><Pine x={X(0.4)} y={H(0.24)} k={0.85} /><Pine x={X(0.6)} y={H(0.32)} k={0.72} /><Pine x={X(0.71)} y={H(0.52)} k={0.55} /></>}
    </g>
    <g transform={`translate(${pr} 0)`}><TunnelMouth id={`${id}r`} /></g>{pl !== undefined && <g transform={`translate(${pl} 0) scale(-1 1)`}><TunnelMouth id={`${id}l`} /></g>}
    {section}
    {section ? children : <g clipPath={`url(#${id}t)`}>{children}</g>}</g>;
};
// face timeline + a natural blink every few seconds (never on a shock: eyes fly open instead, and never just after a change)
export const fc = (t: number, keys: [number, InkExpr][], ph = 0) => { const f = faceAt(t, keys), last = keys.filter((k) => t >= k[0]).pop() ?? keys[0], gasp = last[1] === "shocked" || last[1] === "scared", u = (t + ph * 37 + 40) % 97, b = u < 4.5 && !gasp && t - last[0] > 8 ? sn((Math.PI * u) / 4.5) : 0; return { face: f.face, blink: gasp ? 0 : Math.max(f.blink, b) }; };
export const drift = (t: number, ph = 0): [number, number] => [1.6 * sn(t * 0.05 + ph), 0.8 * sn(t * 0.037 + ph * 2)];
// the bird's head + beak outline that is compared with the train nose. x, y = the TIP; s = 1 matches <Kingfisher s={1}>.
// Yellow on a dark edge (red stays on the noise meter only)
export const MatchLine: React.FC<{ x: number; y: number; s: number; r?: number; k: number }> = ({ x, y, s, r = 0, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-101 -4)`} opacity={Math.min(1, k)}>{[[ink, 21], ["#FFD23E", 12]].map(([c, w]) => <path key={c} d="M22 -21 A 30 30 0 1 0 22 21 L 101 4 Z" fill="none" stroke={c as string} strokeWidth={(w as number) / s} strokeDasharray={`${34 / s} ${22 / s}`} strokeLinecap="round" strokeLinejoin="round" />)}</g>;
// one owl flight feather whose front edge really is a comb of small teeth (teeth and vane are one shape)
export const SawFeather: React.FC<{ s?: number }> = ({ s = 1 }) => { const at = (u: number): [number, number] => [-190 * (1 - u) * (1 - u) - 60 * u * (1 - u) + 185 * u * u, -190 * u * (1 - u) - 36 * u * u + 6], n = 19; let d = "M-190 6";
  for (let i = 0; i < n; i++) { const a = at((i + 0.25) / n), b = at((i + 1) / n); d += ` L${a[0] - 7} ${a[1] - 21} L${b[0]} ${b[1]}`; }
  return <g transform={`scale(${s})`}><path d="M-250 26 L-170 6" stroke={ink} strokeWidth={13} strokeLinecap="round" /><path d="M-250 26 L-170 6" stroke="#EBD8B6" strokeWidth={6} strokeLinecap="round" /><path d={`${d} Q 70 58 -190 6 Z`} fill="#A87F52" stroke={ink} strokeWidth={5.5} strokeLinejoin="round" /><path d="M-190 6 Q 10 4 180 -28" fill="none" stroke="#EBD8B6" strokeWidth={5} />{[-110, -50, 10, 70, 120].map((x) => <path key={x} d={`M${x} ${2 - (x + 190) * 0.05} l 26 18`} stroke={ink} strokeWidth={3} opacity={0.4} strokeLinecap="round" />)}</g>; };
