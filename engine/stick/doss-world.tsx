// War-story world for Short #28 (owner 2026-12-25: "change the tone of the video to war story"): overcast camp, lamp-lit barracks at night,
// a canvas command tent, and the escarpment under smoke from day through dusk and night to dawn. Every set looks different.
// Red stays on the medic cross and the counter only: fire glow is orange, flares are white-yellow, tracers pale yellow.
import React from "react";
import { Lyr } from "./cine";
import { INKC } from "./ink";
import { Smoke } from "./doss-kit";

type V2 = [number, number];
const ink = INKC.ink, sn = Math.sin;
export const SKY = { camp: ["#8C979E", "#BFC2BC", "#E0D9CA"], war: ["#5A5552", "#A08A72", "#D8B98C"], dusk: ["#36314A", "#8A5A50", "#D88A50"], night: ["#0A0F1E", "#18213C", "#2C3554"], dawn: ["#5C6680", "#B39690", "#E4C6A6"] } as const;
export type SkyK = keyof typeof SKY;
const HAZE: Record<SkyK, string> = { camp: "#C4C8C2", war: "#B09C82", dusk: "#8E6458", night: "#28304C", dawn: "#C2A89C" };
const RIDGE: Record<SkyK, [string, string]> = { camp: ["#8E9C9A", "#6F8270"], war: ["#7E7266", "#5E5A48"], dusk: ["#5E4A56", "#463C40"], night: ["#1E2438", "#151A28"], dawn: ["#7E7A88", "#5E6268"] };
export const WFar: React.FC<{ id: string; k: SkyK; z?: number; children: React.ReactNode }> = ({ id, k, z = 0.8, children }) => <Lyr id={id} z={z} haze={HAZE[k]} hz={0.35}>{children}</Lyr>;
export const WMid: React.FC<{ id: string; k: SkyK; children: React.ReactNode }> = ({ id, k, children }) => <Lyr id={id} z={0.32} haze={HAZE[k]} hz={0.45}>{children}</Lyr>;
export const WNear: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => <Lyr id={id} z={-1.7}>{children}</Lyr>;

// sky with a pale sun (or moon) behind smoke, low smoke banks
export const Sky2: React.FC<{ k: SkyK; id: string; t: number; sun?: V2; o?: number }> = ({ k, id, t, sun = [820, 420], o = 1 }) => { const c = SKY[k], night = k === "night";
  return <g opacity={o}><defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.6" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient>
    <radialGradient id={`${id}s`}><stop offset="0" stopColor={night ? "#E8ECF4" : "#FFF1D0"} stopOpacity={0.9} /><stop offset="0.25" stopColor={night ? "#C8D0E4" : "#FFD9A0"} stopOpacity={0.35} /><stop offset="1" stopColor="#FFD9A0" stopOpacity={0} /></radialGradient></defs>
    <rect x={-900} y={-700} width={2900} height={3400} fill={`url(#${id}g)`} />
    <circle cx={sun[0]} cy={sun[1]} r={night ? 300 : 520} fill={`url(#${id}s)`} /><circle cx={sun[0]} cy={sun[1]} r={night ? 34 : 46} fill={night ? "#E6EAF2" : "#FFE9C0"} opacity={0.85} />
    {k !== "camp" && <><Smoke x={-500} y={sun[1] + 120} k={2.6} t={t * 0.6} o={0.45} c={night ? "#262C40" : "#8A7E72"} /><Smoke x={600} y={sun[1] - 160} k={2.2} t={t * 0.4} o={0.4} c={night ? "#20263A" : "#9A8C7C"} /></>}
    {k === "camp" && [[-300, 300], [300, 200], [900, 330], [1400, 240]].map(([x, y], i) => <ellipse key={i} cx={x + t * 0.3} cy={y} rx={320} ry={70} fill="#E4E4DE" opacity={0.7} />)}</g>; };
export const Ridge: React.FC<{ k: SkyK; y: number }> = ({ k, y }) => <g>
  {[-1080, 0, 1080].map((o) => <g key={o} transform={`translate(${o} 0)`}><path d={`M-2 ${y} V${y - 150} L160 ${y - 250} L310 ${y - 190} L520 ${y - 300} L700 ${y - 200} L900 ${y - 260} L1082 ${y - 160} V${y} Z`} fill={RIDGE[k][0]} />
    <path d={`M-2 ${y} V${y - 80} Q 200 ${y - 150} 420 ${y - 90} T 820 ${y - 110} T 1082 ${y - 80} V${y} Z`} fill={RIDGE[k][1]} /></g>)}</g>;
// orange glow of fires behind a ridge line, embers rising, ash falling
export const FireGlow: React.FC<{ x: number; y: number; w?: number; t: number; o?: number }> = ({ x, y, w = 700, t, o = 1 }) => <g opacity={o}>
  <defs><radialGradient id="fglow"><stop offset="0" stopColor="#FFB45A" stopOpacity={0.75} /><stop offset="0.5" stopColor="#E8762E" stopOpacity={0.3} /><stop offset="1" stopColor="#E8762E" stopOpacity={0} /></radialGradient></defs>
  <ellipse cx={x} cy={y} rx={w * (1 + 0.04 * sn(t * 0.2))} ry={w * 0.45} fill="url(#fglow)" /></g>;
export const Embers: React.FC<{ t: number; n?: number; x0?: number; y0?: number; c?: string }> = ({ t, n = 26, x0 = -100, y0 = 1900, c = "#FFB04A" }) => <g>{Array.from({ length: n }).map((_, i) => { const p = ((t * (1.4 + (i % 5) * 0.3) + i * 97) % 1500), x = x0 + ((i * 211) % 1300) + 30 * sn(t * 0.05 + i);
  return <circle key={i} cx={x} cy={y0 - p} r={2.5 + (i % 3)} fill={c} opacity={0.85 * (1 - p / 1500)} />; })}</g>;
export const Ash: React.FC<{ t: number; n?: number }> = ({ t, n = 30 }) => <g>{Array.from({ length: n }).map((_, i) => { const p = (t * (1 + (i % 4) * 0.3) + i * 131) % 2200;
  return <circle key={i} cx={-100 + ((i * 173) % 1300) + 40 * sn(t * 0.03 + i)} cy={-200 + p} r={2 + (i % 3)} fill="#D8D2C8" opacity={0.55} />; })}</g>;
// tracer rounds: short pale streaks crossing the sky
export const Tracers: React.FC<{ t: number; y?: number; n?: number }> = ({ t, y = 700, n = 5 }) => <g strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const p = ((t * 26 + i * 380) % 2200) - 600, yy = y + (i % 3) * 90 - p * 0.12;
  return <path key={i} d={`M${p} ${yy} l 120 -14`} stroke="#FFF2B0" strokeWidth={5} opacity={0.85} />; })}</g>;
// a parachute flare drifting down: lights the night
export const Flare: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => { const yy = y + t * 1.2, xx = x + 20 * sn(t * 0.04);
  return <g><circle cx={xx} cy={yy} r={420} fill="#F6F0D8" opacity={0.12} /><circle cx={xx} cy={yy} r={160} fill="#FFF6D8" opacity={0.25} /><circle cx={xx} cy={yy} r={14} fill="#FFFBEA" /><path d={`M${xx} ${yy - 14} L${xx - 30} ${yy - 80} M${xx} ${yy - 14} L${xx + 30} ${yy - 80}`} stroke="#E8E2CC" strokeWidth={2} opacity={0.6} /><path d={`M${xx - 34} ${yy - 80} Q ${xx} ${yy - 110} ${xx + 34} ${yy - 80} Z`} fill="#E8E2CC" opacity={0.7} /></g>; };
// darken the whole picture for night (multiply), with an optional pool of light
export const NightVeil: React.FC<{ k?: number; light?: V2; r?: number; id: string; c?: string }> = ({ k = 1, light, r = 600, id, c = "#3C4870" }) => <g pointerEvents="none">
  <defs><radialGradient id={`${id}nl`}><stop offset="0" stopColor="#fff" stopOpacity={1} /><stop offset="0.5" stopColor="#fff" stopOpacity={0.6} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <mask id={`${id}nm`}><rect x={-900} y={-700} width={2900} height={3400} fill="#fff" />{light && <circle cx={light[0]} cy={light[1]} r={r} fill={`url(#${id}nl)`} opacity={0.85} style={{ mixBlendMode: "normal" }} />}</mask></defs>
  <rect x={-900} y={-700} width={2900} height={3400} fill={c} opacity={0.62 * k} style={{ mixBlendMode: "multiply" }} />
  {light && <circle cx={light[0]} cy={light[1]} r={r} fill="#FFB866" opacity={0.18 * k} style={{ mixBlendMode: "screen" }} />}</g>;
// muddy, shell-torn ground
export const Mud: React.FC<{ g: number; t: number; edge?: number; c?: string }> = ({ g, t, edge, c = "#7A6A4E" }) => <g>
  <path d={`M-900 ${g} Q 540 ${g - 30} ${edge ?? 2000} ${g} ${edge ? `L${edge + 40} 2700` : "V2700"} H-900 Z`} fill={c} stroke={ink} strokeWidth={6} strokeLinejoin="round" />
  {edge && <path d={`M${edge} ${g} L${edge + 40} 2700 H${edge - 160} Z`} fill="#000" opacity={0.18} />}
  {[[160, 70, 120], [720, 170, 90], [420, 340, 160]].map(([x, y, r]) => <g key={x}><ellipse cx={x} cy={g + y} rx={r} ry={r * 0.22} fill="#5A4C36" stroke={ink} strokeWidth={4} /><ellipse cx={x} cy={g + y + 6} rx={r * 0.7} ry={r * 0.12} fill="#3E3424" /></g>)}
  {[[60, 30], [560, 110], [900, 60], [300, 240]].map(([x, y], i) => <path key={i} d={`M${x} ${g + y} l 30 -10 l 24 14 l -40 8 Z`} fill="#9A8A6A" stroke={ink} strokeWidth={3} />)}
  <g fill="none" stroke="#5E5A3A" strokeWidth={5} strokeLinecap="round">{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-400 + i * 220 + 3 * sn(t * 0.06 + i)} ${g + 30 + (i % 3) * 50} q -6 -16 -12 -24 M${-388 + i * 220} ${g + 30 + (i % 3) * 50} q 2 -20 4 -30`} />)}</g></g>;
// barbed wire on crossed stakes
export const Wire: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 500 }) => <g transform={`translate(${x} ${y})`}>{[0, w / 2, w].map((p) => <path key={p} d={`M${p - 30} 0 L${p + 30} -90 M${p + 30} 0 L${p - 30} -90`} stroke="#4A3A2A" strokeWidth={9} strokeLinecap="round" />)}
  <path d={`M-20 -60 ${Array.from({ length: 10 }).map((_, i) => `q ${w / 20} -18 ${w / 10} 0`).join(" ")}`} fill="none" stroke="#3A3530" strokeWidth={3.5} />
  <path d={`M-20 -30 ${Array.from({ length: 10 }).map((_, i) => `q ${w / 20} 14 ${w / 10} 0`).join(" ")}`} fill="none" stroke="#3A3530" strokeWidth={3.5} /></g>;
// night barracks: dark plank walls, a hanging lamp, its warm pool of light
export const Barracks2: React.FC<{ id: string; t: number; floor?: number; lamp?: V2; children?: React.ReactNode }> = ({ id, t, floor = 1640, lamp = [560, 760], children }) => <g>
  <Lyr id={`${id}w`} z={0.45} haze="#2A2A34" hz={0.3}><rect x={-900} y={-700} width={2900} height={3400} fill="#4A4038" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-900 + i * 100} -700 V${floor}`} stroke="#3A322C" strokeWidth={6} />)}
    <rect x={720} y={760} width={260} height={300} fill="#1C2438" stroke="#2A2420" strokeWidth={16} /><path d="M850 760 V1060 M720 900 H980" stroke="#2A2420" strokeWidth={9} /><circle cx={900} cy={830} r={10} fill="#E6EAF2" opacity={0.8} />{children}</Lyr>
  <path d={`M-900 ${floor} H2000 V2700 H-900 Z`} fill="#5A4636" /><path d={`M-900 ${floor} H2000`} stroke={ink} strokeWidth={7} />{[80, 190, 330, 500].map((y) => <path key={y} d={`M-900 ${floor + y} H2000`} stroke="#463628" strokeWidth={5} />)}
  <path d={`M${lamp[0]} -100 V${lamp[1] - 40}`} stroke={ink} strokeWidth={4} /><path d={`M${lamp[0] - 26} ${lamp[1] - 40} h52 l 10 50 h-72 Z`} fill="#3A3A34" stroke={ink} strokeWidth={4} strokeLinejoin="round" /><circle cx={lamp[0]} cy={lamp[1] + 18} r={14 + sn(t * 0.3)} fill="#FFE2A0" /></g>;
// the captain's canvas tent, inside: sloped canvas walls, centre pole, the open flap bright with daylight
export const Tent: React.FC<{ id: string; t: number; floor?: number; flap?: number }> = ({ id, t, floor = 1640, flap = 80 }) => <g>
  <Lyr id={`${id}w`} z={0.45} haze="#C9B48A" hz={0.3}><rect x={-900} y={-700} width={2900} height={3400} fill="#B9A274" />
    <path d={`M-900 300 L540 -60 L2000 300 V${floor} H-900 Z`} fill="#C9B386" stroke={ink} strokeWidth={6} />{[-400, 0, 400, 800, 1200].map((x) => <path key={x} d={`M${x} ${floor} L${540 + (x - 540) * 0.25} 40`} stroke="#A8925E" strokeWidth={6} />)}
    <path d={`M${flap - 140} ${floor} L${flap - 60} 760 L${flap + 60} 760 L${flap + 140} ${floor} Z`} fill="#EEE6CC" stroke={ink} strokeWidth={6} /><path d={`M${flap - 60} 760 Q ${flap - 160} 1100 ${flap - 200} ${floor} M${flap + 60} 760 Q ${flap + 160} 1100 ${flap + 200} ${floor}`} fill="none" stroke="#A8925E" strokeWidth={14} />
    <path d={`M540 -60 V${floor}`} stroke={ink} strokeWidth={26} /><path d={`M540 -60 V${floor}`} stroke="#8A6236" strokeWidth={16} /></Lyr>
  <path d={`M-900 ${floor} H2000 V2700 H-900 Z`} fill="#8A7650" /><path d={`M-900 ${floor} H2000`} stroke={ink} strokeWidth={7} /><path d={`M${flap - 160} ${floor} L${flap - 400} 2700 H${flap + 400} L${flap + 160} ${floor} Z`} fill="#FFF1CC" opacity={0.25} /></g>;
// dirt and sweat on a face (head space of the Ink head; look = the head's look, so the tear sits under the eye)
export const Grime: React.FC<{ k?: number; sweat?: number; tear?: number; look?: V2; band?: boolean }> = ({ k = 1, sweat = 0, tear = 0, look = [4, 1], band }) => { const tx = 7.5 + look[0] * 0.7, ty = -2 + look[1] * 0.6;
  return <g>{k > 0 && <g fill="#4A3A28" opacity={0.26 * k}><ellipse cx={-34} cy={22} rx={14} ry={8} /><ellipse cx={42} cy={30} rx={10} ry={6} /><ellipse cx={-10} cy={40} rx={8} ry={4} /><ellipse cx={22} cy={-30} rx={9} ry={5} /></g>}
    {sweat > 0 && <path d={`M${-44} ${-18 + 6 * sweat} q -6 10 0 14 q 6 -4 0 -14 Z`} fill="#CFE6F4" stroke={ink} strokeWidth={2} opacity={sweat} />}
    {tear > 0 && <path d={`M${tx - 22} ${ty + 12 + 14 * tear} q -5 9 0 12 q 5 -3 0 -12 Z`} fill="#CFE6F4" stroke={ink} strokeWidth={2} opacity={Math.min(1, tear * 2)} />}
    {band && <g><path d="M-62 -20 Q 0 -6 62 -24 L60 -8 Q 0 8 -62 -4 Z" fill="#FBFAF5" stroke={ink} strokeWidth={3} /><path d="M-40 -10 L-30 -16 M10 -4 L20 -10" stroke="#C9C2B2" strokeWidth={2} /></g>}</g>; };
// a small open Bible held in both hands, warm in the lamplight
export const Bible: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-46 -6 L0 4 L46 -6 L46 26 L0 36 L-46 26 Z" fill="#3A2A20" stroke={ink} strokeWidth={4} />
  <path d="M-42 -10 Q -20 -14 0 0 Q 20 -14 42 -10 L42 20 Q 20 16 0 30 Q -20 16 -42 20 Z" fill="#F4ECD8" stroke={ink} strokeWidth={3.4} /><path d="M-34 -2 h24 M-34 6 h22 M-34 14 h20 M10 -2 h24 M12 6 h22 M14 14 h20" stroke="#9A8E7A" strokeWidth={2} /></g>;
export const Lantern: React.FC<{ t: number }> = ({ t }) => <g><circle cx={0} cy={-40} r={200} fill="#FFC070" opacity={0.18 + 0.02 * sn(t * 0.4)} /><path d="M-20 0 h40 l -4 -60 h-32 Z" fill="#3A3530" stroke={ink} strokeWidth={4} strokeLinejoin="round" /><rect x={-14} y={-56} width={28} height={44} fill="#FFD890" opacity={0.95} /><path d="M-10 -60 Q 0 -80 10 -60" fill="none" stroke={ink} strokeWidth={4} /></g>;
export const Crate: React.FC<{ w?: number; h?: number }> = ({ w = 220, h = 150 }) => <g><rect x={-w / 2} y={-h} width={w} height={h} fill="#7A5A3A" stroke={ink} strokeWidth={6} /><path d={`M${-w / 2} ${-h} L${w / 2} 0 M${-w / 2} 0 L${w / 2} ${-h}`} stroke="#5E4428" strokeWidth={8} /><rect x={-w / 2} y={-h} width={w} height={h} fill="none" stroke={ink} strokeWidth={6} /></g>;
export const Poncho: React.FC<{ w?: number }> = ({ w = 520 }) => <path d={`M0 0 Q ${w * 0.5} 14 ${w} 0 L${w + 20} 22 Q ${w * 0.5} 40 -14 24 Z`} fill="#55603A" stroke={ink} strokeWidth={5} strokeLinejoin="round" />;
