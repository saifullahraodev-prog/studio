// Grampsake Short #7 "The Victory Cup": cast, props and sets (winter 1944: a won field, the victory camp, the stream, the bomber).
// No flags, no insignia, no country names anywhere (soldiers or the bomber). Rifles only ever lean on things, never aimed.
import React from "react";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";
import { Glow, SH } from "./kit";
import { Moon, sm, Snowfall } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { SARGE as SARGE5, PAL, RUNNER, Rifle, Sandbags, SmokeCols } from "./harmonica-sets";
const ink = INKC.ink, sn = Math.sin;
const fr = (x: number) => x - Math.floor(x);
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });

// ---------- cast ----------
export const EDDIE = K({ hair: "side", hairC: "#5A3A24", scarf: "#C9A24A", wear: { style: "coat", c: "#6E7244", inner: "#7E824E", pants: "#5E5C3E", boots: "#4A3424", strap: true, hat: "helmet", hatC: "#5F6A3C" } });
export const TOMMY = K({ hair: "side", hairC: "#C0763A", scarf: "#5A7A9A", wear: { style: "coat", c: "#74784A", inner: "#84885A", pants: "#5E5C3E", boots: "#3A2C22", strap: true, hat: "helmet", hatC: "#66703F" } });
export const SARGE = SARGE5;
export const MATE_A = PAL, MATE_B = RUNNER;
export const MATE_C = K({ hair: "side", hairC: "#2E2420", stache: true, scarf: "#7A6A5A", wear: { style: "coat", c: "#6A6E42", inner: "#7A7E4E", pants: "#5A583C", boots: "#3A2C22", hat: "helmet", hatC: "#5A643A" } });
// the same men with their helmets off (the party)
export const bare = (k: InkKit): InkKit => ({ ...k, wear: k.wear ? { ...k.wear, hat: undefined } : undefined });

// ---------- props ----------
// the tin cup (~46 x 50 at s = 1, origin = centre of the cup body). star = scratched star on the front, dent = the crushed rim (after)
export const TinCup: React.FC<{ s?: number; star?: boolean; dent?: number; fill?: number; glint?: number; soot?: number; handle?: boolean }> = ({ s = 1, star = true, dent = 0, fill = 0, glint = -1, soot = 0, handle = true }) => {
  const d = dent, top = -25, bot = 25;
  return <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <defs><linearGradient id="tcup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7E8894" /><stop offset="0.35" stopColor="#D4DAE2" /><stop offset="0.6" stopColor="#A9B2BC" /><stop offset="1" stopColor="#6E7884" /></linearGradient><clipPath id={`tcupc${Math.round(d * 100)}`}><path d={`M${-23 + 6 * d} ${top + 4 * d} Q ${-14} ${top + 10 * d} ${-4 + 2 * d} ${top + 2 * d} L 23 ${top} L 20 ${bot} Q 0 ${bot + 4} -20 ${bot} Z`} /></clipPath></defs>
    {/* handle */}
    {handle && <><path d="M21 -14 Q 40 -14 40 2 Q 40 16 21 14" fill="none" stroke={ink} strokeWidth={9} /><path d="M21 -14 Q 40 -14 40 2 Q 40 16 21 14" fill="none" stroke="#9AA4AE" strokeWidth={4.5} /></>}
    {/* body (the dent pushes the left of the rim in) */}
    <path d={`M${-23 + 6 * d} ${top + 4 * d} Q ${-14} ${top + 10 * d} ${-4 + 2 * d} ${top + 2 * d} L 23 ${top} L 20 ${bot} Q 0 ${bot + 4} -20 ${bot} Z`} fill="url(#tcup)" stroke={ink} strokeWidth={3.6} />
    <ellipse cx={0} cy={top} rx={23} ry={5} fill="#5A626C" stroke={ink} strokeWidth={3} opacity={d > 0 ? 0.0 : 1} />
    {d > 0 && <path d={`M${-23 + 6 * d} ${top + 4 * d} Q ${-14} ${top + 10 * d} ${-4 + 2 * d} ${top + 2 * d} L 23 ${top}`} fill="none" stroke="#3A4048" strokeWidth={4} />}
    {fill > 0 && d === 0 && <ellipse cx={0} cy={top + 1} rx={19} ry={3.4} fill="#C88A3A" opacity={sm(0, 0.3, fill)} />}
    <path d={`M${-16 + 4 * d} ${top + 8} Q -18 0 -15 ${bot - 4}`} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.55} />
    <path d={`M-21 ${bot - 7} Q 0 ${bot - 3} 21 ${bot - 7}`} fill="none" stroke="#5A626C" strokeWidth={2} opacity={0.7} />
    {d > 0 && <path d="M-12 -12 L -4 2 M -8 -18 L 2 -6" stroke="#4A525C" strokeWidth={2} opacity={0.8} />}
    {star && <path d="M4 -10 L 6.6 -2.4 L 14.6 -2.4 L 8.2 2.4 L 10.6 10 L 4 5.4 L -2.6 10 L -0.2 2.4 L -6.6 -2.4 L 1.4 -2.4 Z" fill="none" stroke="#4A525C" strokeWidth={1.8} />}
    {soot > 0 && <g fill="#1E1C1C" opacity={0.55 * soot}><ellipse cx={-6} cy={12} rx={12} ry={7} /><ellipse cx={12} cy={-6} rx={7} ry={5} /></g>}
    {glint >= 0 && glint <= 1 && <g clipPath={`url(#tcupc${Math.round(d * 100)})`}><rect x={-30 + 60 * glint} y={top - 6} width={7} height={58} fill="#FFFFFF" opacity={0.6} transform="skewX(-16)" /></g>}
  </g>; };
// green glass bottle (origin = centre of the body, neck up, ~30 x 110 at s = 1)
export const BottleG: React.FC<{ s?: number; label?: boolean }> = ({ s = 1, label = true }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-15 -20 Q -15 -34 -6 -40 V -62 H 6 V -40 Q 15 -34 15 -20 V 46 Q 15 52 9 52 H -9 Q -15 52 -15 46 Z" fill="#3E7A4A" stroke={ink} strokeWidth={3.6} />
  <rect x={-7} y={-68} width={14} height={8} rx={2} fill="#2E5A38" stroke={ink} strokeWidth={3} />
  {label && <rect x={-13} y={0} width={26} height={24} fill="#E8DCB8" stroke={ink} strokeWidth={2.4} />}
  <path d="M-9 -26 V 40" stroke="#BFE6C4" strokeWidth={3} opacity={0.6} strokeLinecap="round" /></g>;
// a small accordion (origin = centre, ~ (90 + 60 * open) wide). Held at both ends.
export const Accordion: React.FC<{ s?: number; open?: number }> = ({ s = 1, open = 0.5 }) => { const bw = 30 + 50 * open, n = 7;
  return <g transform={`scale(${s})`} strokeLinejoin="round">
    {Array.from({ length: n }).map((_, i) => { const x = -bw / 2 + (i * bw) / (n - 1); return <path key={i} d={`M${x} -40 L ${x + bw / (2 * (n - 1))} -36 L ${x} 40`} fill="none" stroke="#2A1A1A" strokeWidth={3} />; })}
    <rect x={-bw / 2} y={-40} width={bw} height={80} fill="#8A2E2A" opacity={0.85} /><path d={Array.from({ length: n }).map((_, i) => { const x = -bw / 2 + (i * bw) / (n - 1); return `M${x} -40 V 40`; }).join(" ")} stroke="#F2E6CC" strokeWidth={2.5} />
    <rect x={-bw / 2 - 40} y={-46} width={40} height={92} rx={5} fill="#C03A30" stroke={ink} strokeWidth={4} />
    <rect x={bw / 2} y={-46} width={40} height={92} rx={5} fill="#C03A30" stroke={ink} strokeWidth={4} />
    {[-30, -16, -2, 12, 26].map((y) => <rect key={y} x={-bw / 2 - 34} y={y} width={28} height={9} rx={2} fill="#F6F0E0" stroke={ink} strokeWidth={1.6} />)}
    {[-28, -10, 8, 26].map((y) => <circle key={y} cx={bw / 2 + 20} cy={y} r={5} fill="#F6F0E0" stroke={ink} strokeWidth={1.6} />)}</g>; };
// a metal bucket (origin = top of the wire handle, so it hangs from a hand; body 30..100 below)
export const Bucket: React.FC<{ s?: number; water?: number; swingA?: number }> = ({ s = 1, water = 0, swingA = 0 }) => <g transform={`scale(${s}) rotate(${swingA})`} strokeLinejoin="round">
  <path d="M-40 34 Q 0 -20 40 34" fill="none" stroke={ink} strokeWidth={4} />
  <path d="M-44 36 L -36 104 Q 0 112 36 104 L 44 36 Z" fill="#8E98A4" stroke={ink} strokeWidth={4} />
  <ellipse cx={0} cy={36} rx={44} ry={9} fill={water > 0 ? "#3A5A7A" : "#4A525C"} stroke={ink} strokeWidth={3.4} />
  {water > 0 && <ellipse cx={-8} cy={35} rx={16} ry={3} fill="#BFD8F0" opacity={0.6} />}
  <path d="M-30 50 L -26 98" stroke="#DDE4EC" strokeWidth={4} opacity={0.6} strokeLinecap="round" /><path d="M-41 62 H 41 M -38 86 H 38" stroke="#6A7480" strokeWidth={2.5} /></g>;
// a small photo of Tommy's girl (pinched at its edge; ~70 x 90 at s = 1, origin = centre)
export const GirlPhoto: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <rect x={-36} y={-46} width={72} height={92} rx={3} fill="#F2EAD6" stroke={ink} strokeWidth={3} /><rect x={-28} y={-38} width={56} height={64} fill="#B8A88A" />
  <circle cx={0} cy={-14} r={13} fill="#EFE4CE" stroke="#5A4A3A" strokeWidth={2} /><path d="M-15 -16 Q -14 -34 0 -32 Q 14 -34 15 -16 Q 18 -2 10 2 L 10 -14 Q 0 -24 -10 -14 L -10 2 Q -18 -2 -15 -16 Z" fill="#5A3A24" />
  <path d="M-20 26 Q -18 6 0 4 Q 18 6 20 26 Z" fill="#8A5A6A" /><path d="M-5 -10 h3 M 3 -10 h3 M -4 -5 Q 0 -2 4 -5" stroke="#3A2A1A" strokeWidth={1.4} fill="none" /></g>;
// the bomb (origin = centre, nose down at +y; ~46 x 130 at s = 1)
export const Bomb: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-12 -62 L -26 -86 H 26 L 12 -62 Z M -2 -62 V -88" fill="#2A2C30" stroke={ink} strokeWidth={4} />
  <path d="M0 64 Q -24 56 -24 10 V -40 Q -24 -62 0 -64 Q 24 -62 24 -40 V 10 Q 24 56 0 64 Z" fill="#3A3E44" stroke={ink} strokeWidth={4} />
  <path d="M-14 -40 V 30" stroke="#8A94A2" strokeWidth={4} opacity={0.6} strokeLinecap="round" /><path d="M-24 -20 H 24" stroke={ink} strokeWidth={3} /></g>;
// the bomber seen from below (planform; nose toward -y), no markings. doors = bomb-bay doors open 0..1; t spins the propellers
export const Bomber: React.FC<{ s?: number; t: number; doors?: number; rim?: string }> = ({ s = 1, t, doors = 0, rim = "#6A84B0" }) => { const D = "#16181F";
  const eng = (x: number) => <g key={x}><path d={`M${x - 24} -80 Q ${x - 26} -150 ${x} -160 Q ${x + 26} -150 ${x + 24} -80 L ${x + 18} 40 H ${x - 18} Z`} fill={D} stroke={rim} strokeWidth={3} />
    <ellipse cx={x} cy={-166} rx={96} ry={8} fill="#3A4252" opacity={0.42 + 0.12 * Math.sin(t * 2.3 + x)} /><path d={`M${x - 92} -166 H ${x + 92}`} stroke={rim} strokeWidth={2.5} opacity={0.2 + 0.25 * Math.abs(Math.sin(t * 1.7 + x))} />
    <circle cx={x} cy={46} r={7} fill="#FF9A4A" opacity={0.5 + 0.3 * Math.abs(Math.sin(t * 0.9 + x))} /><circle cx={x} cy={-166} r={10} fill="#2A2E38" stroke={rim} strokeWidth={2} /></g>;
  return <g transform={`scale(${s})`} strokeLinejoin="round">
    {/* wings */}
    <path d="M-540 -30 Q -300 -102 -40 -114 L 40 -114 Q 300 -102 540 -30 L 548 12 Q 300 6 40 22 L -40 22 Q -300 6 -548 12 Z" fill={D} stroke={rim} strokeWidth={4} />
    {/* tail plane */}
    <path d="M-200 330 Q -100 300 -30 300 H 30 Q 100 300 200 330 L 196 352 H -196 Z" fill={D} stroke={rim} strokeWidth={4} />
    <path d="M-196 300 V 370 M 196 300 V 370" stroke={rim} strokeWidth={8} />
    {/* fuselage */}
    <path d="M0 -330 Q 44 -320 50 -220 L 46 300 Q 30 370 0 380 Q -30 370 -46 300 L -50 -220 Q -44 -320 0 -330 Z" fill={D} stroke={rim} strokeWidth={4} />
    <path d="M-20 -300 Q 0 -318 20 -300 L 18 -262 H -18 Z" fill="#3A4A6A" stroke={rim} strokeWidth={2} opacity={0.9} />
    {eng(-260)}{eng(260)}
    {/* bomb bay */}
    <rect x={-30} y={-40} width={60} height={200} fill="#05060A" opacity={0.35 + 0.65 * doors} />
    {doors > 0 && <g><path d={`M-30 -40 L ${-30 - 30 * doors} -30 V 150 L -30 160 Z`} fill="#22252E" stroke={rim} strokeWidth={2} /><path d={`M30 -40 L ${30 + 30 * doors} -30 V 150 L 30 160 Z`} fill="#22252E" stroke={rim} strokeWidth={2} /></g>}
  </g>; };
// the bonfire (origin = middle of the base). k = how big the fire is (0 = only the stacked wood), sparks rise; glow lights the camp
export const Bonfire: React.FC<{ t: number; s?: number; k?: number; id: string; glow?: number }> = ({ t, s = 1, k = 1, id, glow = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  {k > 0 && <g transform="translate(0 -120)"><Glow id={`${id}bf`} r={520 + 120 * k} c="#FF8A2A" o={(0.55 + 0.1 * sn(t * 0.5)) * glow * Math.min(1, k)} /></g>}
  {/* stacked logs, teepee */}
  {[[-70, 0, -20, -170], [70, 0, 20, -170], [-30, 0, 10, -190], [40, 0, -10, -180]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b} L ${c} ${d}`} stroke={ink} strokeWidth={24} /><path d={`M${a} ${b} L ${c} ${d}`} stroke={i % 2 ? "#7A5232" : "#6A4428"} strokeWidth={17} /></g>)}
  {[[-110, -4, 110, -10]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b} L ${c} ${d}`} stroke={ink} strokeWidth={26} /><path d={`M${a} ${b} L ${c} ${d}`} stroke="#5A3A22" strokeWidth={19} /></g>)}
  {k > 0 && <g>
    {Array.from({ length: 7 }).map((_, i) => { const x = -70 + i * 23, h = (130 + 60 * sn(i * 1.7)) * k * (0.85 + 0.2 * sn(t * (0.5 + 0.07 * i) + i)), w = 34 - Math.abs(i - 3) * 3;
      return <path key={i} d={`M${x - w} -10 Q ${x - w * 0.8} ${-h * 0.5} ${x + 6 * sn(t * 0.4 + i)} ${-h} Q ${x + w * 0.8} ${-h * 0.5} ${x + w} -10 Z`} fill={i % 2 ? "#FF7A1A" : "#FF9A2A"} />; })}
    {Array.from({ length: 5 }).map((_, i) => { const x = -50 + i * 25, h = (80 + 30 * sn(i * 2.3)) * k * (0.85 + 0.2 * sn(t * 0.7 + i * 2)); return <path key={i} d={`M${x - 16} -14 Q ${x - 12} ${-h * 0.5} ${x + 4 * sn(t * 0.6 + i)} ${-h} Q ${x + 12} ${-h * 0.5} ${x + 16} -14 Z`} fill="#FFD25A" />; })}
    {Array.from({ length: 3 }).map((_, i) => { const x = -26 + i * 26, h = 46 * k; return <path key={i} d={`M${x - 9} -16 Q ${x} ${-h} ${x + 9} -16 Z`} fill="#FFF6C8" />; })}
    {Array.from({ length: 12 }).map((_, i) => { const q = fr(t / (50 + i * 3) + i * 0.37), x = -60 + ((i * 53) % 120) + 30 * sn(q * 6 + i); return <circle key={i} cx={x} cy={-60 - 520 * q * k} r={3.5 * (1 - q) + 1} fill="#FFC05A" opacity={1 - q} />; })}
  </g>}</g>;
// canvas A-frame tent (origin = middle of the base)
export const Tent: React.FC<{ s?: number; c?: string; lit?: number }> = ({ s = 1, c = "#7A7A58", lit = 0 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-170 0 L 0 -200 L 170 0 Z" fill={c} stroke={ink} strokeWidth={6} /><path d="M0 -200 L -40 0 H 40 Z" fill="#3A3A2A" stroke={ink} strokeWidth={4} />
  {lit > 0 && <path d="M0 -150 L -28 0 H 28 Z" fill="#FFB060" opacity={0.6 * lit} />}
  <path d="M0 -200 V -236" stroke={ink} strokeWidth={6} /><path d="M-170 0 L -230 10 M 170 0 L 230 10" stroke="#C8C0A8" strokeWidth={3} />
  <path d="M-110 -70 L -130 0 M 110 -70 L 130 0" stroke="#5A5A40" strokeWidth={3} opacity={0.6} /></g>;
// a wooden ammo crate (origin = middle of the base, ~180 x 100)
export const Crate: React.FC<{ s?: number; w?: number; h?: number }> = ({ s = 1, w = 180, h = 100 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <rect x={-w / 2} y={-h} width={w} height={h} fill="#7A5A34" stroke={ink} strokeWidth={5} /><path d={`M${-w / 2} ${-h / 2} H ${w / 2}`} stroke={ink} strokeWidth={3} />
  <path d={`M${-w / 2 + 14} ${-h + 4} V -4 M ${w / 2 - 14} ${-h + 4} V -4`} stroke="#5A4024" strokeWidth={8} /><rect x={-w / 2 - 4} y={-h - 10} width={w + 8} height={14} fill="#8A6A40" stroke={ink} strokeWidth={4} />
  <path d={`M${-w / 4} ${-h * 0.75} H ${w / 4}`} stroke="#E8DCB8" strokeWidth={6} opacity={0.5} /></g>;
// a log to sit on (origin = middle of the base; top at -96)
export const Log: React.FC<{ s?: number; w?: number }> = ({ s = 1, w = 420 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <rect x={-w / 2} y={-96} width={w} height={92} rx={44} fill="#6A4A2E" stroke={ink} strokeWidth={6} /><ellipse cx={w / 2 - 30} cy={-50} rx={28} ry={42} fill="#C89A64" stroke={ink} strokeWidth={4} />
  <ellipse cx={w / 2 - 30} cy={-50} rx={12} ry={20} fill="none" stroke="#8A6A40" strokeWidth={3} /><path d={`M${-w / 2 + 30} -70 H ${w / 2 - 80} M ${-w / 2 + 60} -36 H ${w / 2 - 110}`} stroke="#4A3220" strokeWidth={3} opacity={0.6} /></g>;
// a tossed helmet (in the air, spinning)
export const Helmet: React.FC<{ s?: number; c?: string; a?: number }> = ({ s = 1, c = "#5F6A3C", a = 0 }) => <g transform={`scale(${s}) rotate(${a})`} strokeLinejoin="round">
  <path d="M-46 0 Q -44 -44 0 -48 Q 44 -44 46 0 Z" fill={c} stroke={ink} strokeWidth={4.5} /><path d="M-58 2 Q 0 -8 58 2 L 54 10 Q 0 0 -54 10 Z" fill="#4E5832" stroke={ink} strokeWidth={4} />
  <path d="M-24 -36 q 10 -6 20 -2" stroke="#7A8650" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
// a lit match (origin = the fingers)
export const Match: React.FC<{ t: number; s?: number; id: string }> = ({ t, s = 1, id }) => <g transform={`scale(${s})`}>
  <path d="M0 0 L 34 -6" stroke="#E8D2A0" strokeWidth={5} strokeLinecap="round" /><circle cx={36} cy={-7} r={5} fill="#8A2A20" />
  <g transform="translate(38 -12)"><Glow id={`${id}m`} r={160} c="#FFB050" o={0.8} /><path d={`M0 4 Q ${-7 + 2 * sn(t * 0.9)} -10 0 -24 Q ${7 + 2 * sn(t)} -10 0 4 Z`} fill="#FFB040" stroke="#E07020" strokeWidth={1.5} /><path d="M0 2 Q -3 -6 0 -12 Q 3 -6 0 2 Z" fill="#FFF4C0" /></g></g>;

// ---------- skies and sets ----------
type Sky = "dawn" | "dusk" | "night";
const SKIES: Record<Sky, [string, string, string]> = { dawn: ["#4A5A7A", "#9AA8C0", "#F0C8A0"], dusk: ["#1A1E44", "#4A3A6A", "#E07A50"], night: ["#060C1E", "#14244A", "#2E4878"] };
const Stars: React.FC<{ n?: number; h?: number; o?: number }> = ({ n = 46, h = 900, o = 1 }) => <g opacity={o}>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(i * 7919) % 1700 - 300} cy={(i * 3571) % h - 400} r={1.4 + (i % 3)} fill="#fff" opacity={0.25 + (i % 4) * 0.15} />)}</g>;
export const SkyBg: React.FC<{ id: string; sky: Sky; y?: number; moon?: V2; stars?: number }> = ({ id, sky, y = 1500, moon, stars = 1 }) => { const c = SKIES[sky];
  return <g><defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.62" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
    <rect x={-1200} y={-1400} width={3500} height={y + 1400} fill={`url(#${id}sk)`} />{sky !== "dawn" && <Stars o={stars * (sky === "dusk" ? 0.5 : 1)} />}{moon && <Moon x={moon[0]} y={moon[1]} r={70} />}</g>; };
// soft clouds band (moonlit edges)
export const Clouds: React.FC<{ t: number; y: number; o?: number; c?: string; lit?: string; n?: number; sp?: number }> = ({ t, y, o = 1, c = "#2A3658", lit = "#8AA0C8", n = 6, sp = 0.4 }) => <g opacity={o}>
  {Array.from({ length: n }).map((_, i) => { const x = ((i * 410 + t * sp * (1 + 0.2 * (i % 3))) % 2200) - 600, yy = y + ((i * 137) % 160);
    return <g key={i} transform={`translate(${x} ${yy}) scale(${1 + (i % 3) * 0.35})`}><path d="M-220 40 Q -230 -10 -160 -20 Q -140 -80 -60 -70 Q -10 -120 70 -80 Q 150 -90 170 -30 Q 240 -20 230 40 Q 120 70 0 56 Q -120 70 -220 40 Z" fill={c} />
      <path d="M-160 -20 Q -140 -80 -60 -70 Q -10 -120 70 -80 Q 150 -90 170 -30" fill="none" stroke={lit} strokeWidth={6} opacity={0.55} /></g>; })}</g>;
// snowy ground from y down, with tracks (night tint unless warm)
export const Snow: React.FC<{ y: number; c?: string; warm?: number; fx?: number }> = ({ y, c = "#B8C6DC", warm = 0, fx = 540 }) => <g>
  <path d={`M-1200 ${y} Q 540 ${y - 20} 2300 ${y} V ${y + 1400} H -1200 Z`} fill={c} />
  {warm > 0 && <ellipse cx={fx} cy={y + 60} rx={900} ry={220} fill="#FF9A4A" opacity={0.3 * warm} />}
  {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={(i * 377) % 1600 - 200} cy={y + 40 + ((i * 211) % 300)} rx={50 + (i % 3) * 40} ry={8 + (i % 3) * 4} fill="#FFFFFF" opacity={0.3} />)}</g>;
// far pine tree line
const TreeLine: React.FC<{ y: number; c?: string }> = ({ y, c = "#14203A" }) => <g fill={c}>{Array.from({ length: 22 }).map((_, i) => { const x = -400 + i * 90 + ((i * 37) % 30), h = 90 + ((i * 53) % 70);
  return <path key={i} d={`M${x - h * 0.3} ${y} L ${x} ${y - h} L ${x + h * 0.3} ${y} Z`} />; })}<rect x={-1200} y={y - 6} width={3500} height={12} /></g>;
// the victory camp, dusk or night: sky, tree line, tents, snow; fire = where the bonfire's warm light pools (the shot draws the fire)
export const Camp: React.FC<{ G: number; t: number; id: string; sky?: Sky; warm?: number; fx?: number; tents?: boolean }> = ({ G, t, id, sky = "night", warm = 1, fx = 540, tents = true }) => <g>
  <SkyBg id={id} sky={sky} y={G - 300} moon={[860, 360]} />
  <Clouds t={t} y={260} o={0.7} sp={0.15} n={4} />
  <TreeLine y={G - 300} />
  <Snow y={G - 310} warm={warm} fx={fx} c={sky === "dusk" ? "#B0B4CC" : "#9AAAC4"} />
  {tents && <g><g transform={`translate(${fx - 520} ${G - 230})`}><Tent s={0.9} lit={warm} /></g><g transform={`translate(${fx + 470} ${G - 250})`}><Tent s={0.8} c="#6E6E50" /></g>
    <g transform={`translate(${fx + 760} ${G - 280})`}><Tent s={0.6} c="#6A6A4C" /></g>
    <Rifle a={[fx - 250, G - 470]} b={[fx - 300, G - 250]} /><Rifle a={[fx - 220, G - 470]} b={[fx - 196, G - 250]} /></g>}
</g>;
// the moonlit stream: water band near the bottom with reeds; far left the camp's warm glow on the horizon (party = 1, gone = 0)
export const Stream: React.FC<{ G: number; t: number; id: string; party?: number; flash?: number }> = ({ G, t, id, party = 1, flash = 0 }) => <g>
  <SkyBg id={id} sky="night" y={G - 360} moon={[820, 330]} />
  <Clouds t={t} y={220} o={0.9} sp={0.25} />
  <TreeLine y={G - 360} c="#101A30" />
  <Snow y={G - 370} c="#8A9ABA" />
  <g transform={`translate(-60 ${G - 380})`}>{party > 0 && <g opacity={party}><Glow id={`${id}cg`} r={380} c="#FF8A2A" o={0.8} /><path d="M-30 0 L -10 -46 L 6 0 Z M 10 0 L 26 -30 L 38 0 Z" fill="#FFB040" />
    {[-150, 110, 180].map((x, i) => <path key={i} d={`M${x - 40} 0 L ${x} -50 L ${x + 40} 0 Z`} fill="#3A3A2A" />)}
    {[-70, -40, 50, 80].map((x, i) => <g key={i} transform={`translate(${x} ${-4 - 4 * Math.abs(sn(t * 0.2 + i))})`}><circle cy={-30} r={6} fill="#1A1A1A" /><path d="M0 -24 V -8 M 0 -8 l -5 8 M 0 -8 l 5 8 M 0 -20 l ${-8 + 4 * sn(t * 0.3 + i)} -10 M 0 -20 l 8 -10" stroke="#1A1A1A" strokeWidth={3} /></g>)}</g>}
    {flash > 0 && <g opacity={flash}><Glow id={`${id}fl`} r={1200} c="#FFF6E0" o={1} /></g>}</g>
  {/* the stream */}
  <path d={`M-1200 ${G + 30} Q 200 ${G - 10} 540 ${G + 20} Q 900 ${G + 50} 2300 ${G + 10} V ${G + 260} Q 600 ${G + 300} -1200 ${G + 250} Z`} fill="#1E3456" />
  {Array.from({ length: 9 }).map((_, i) => { const x = ((i * 260 + t * 1.2) % 1800) - 400; return <path key={i} d={`M${x} ${G + 80 + (i % 3) * 50} h ${60 + (i % 2) * 40}`} stroke="#9AB8E0" strokeWidth={4} opacity={0.5} strokeLinecap="round" />; })}
  <path d={`M780 ${G + 70} h 90 M 760 ${G + 120} h 130 M 790 ${G + 170} h 70`} stroke="#E6ECF6" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
  <path d={`M-1200 ${G + 250} Q 600 ${G + 300} 2300 ${G + 260} V ${G + 1300} H -1200 Z`} fill="#7A8AAA" />
  {Array.from({ length: 16 }).map((_, i) => { const x = -100 + i * 80 + ((i * 29) % 30), h = 70 + ((i * 41) % 60), w = 6 * sn(t * 0.05 + i); return <path key={i} d={`M${x} ${G + 20 + (i % 2) * 6} q ${w} ${-h * 0.6} ${w * 2 + 8} ${-h}`} stroke="#2A3A30" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
</g>;
// after the bomb: grey smoke over the camp, a black crater where the fire was, embers, a flattened tent, helmets and cups in the ash
export const Ash: React.FC<{ G: number; t: number; id: string; cx?: number }> = ({ G, t, id, cx = 560 }) => <g>
  <SkyBg id={id} sky="night" y={G - 300} stars={0.3} />
  <rect x={-1200} y={-1400} width={3500} height={G + 1100} fill="#4A4450" opacity={0.45} />
  <TreeLine y={G - 300} c="#2A2830" />
  <Snow y={G - 310} c="#6A6670" />
  <SmokeCols t={t} y={G - 140} id={id} xs={[cx - 60, cx + 120]} fire={0.35} c="#3A3840" h={1100} />
  <g transform={`translate(${cx + 470} ${G - 230}) rotate(12)`}><path d="M-150 0 L -20 -60 L 160 -10 L 170 0 Z" fill="#3E3E30" stroke={ink} strokeWidth={5} /></g>
  <ellipse cx={cx} cy={G - 120} rx={360} ry={70} fill="#1E1A1A" /><ellipse cx={cx} cy={G - 130} rx={240} ry={36} fill="#0E0C0C" />
  {[[-280, -80, 30], [260, -60, -150], [-140, 40, 200]].map(([dx, dy, a], i) => <g key={i} transform={`translate(${cx + dx} ${G + dy})`}><Helmet s={0.9} a={a} c="#3E4430" /></g>)}
  {[[-60, 90, -70], [190, 30, 100], [330, 120, 160]].map(([dx, dy, a], i) => <g key={i} transform={`translate(${cx + dx} ${G + dy}) rotate(${a})`}><TinCup s={1.1} star={false} soot={1} dent={0.6} /></g>)}
  {Array.from({ length: 14 }).map((_, i) => { const q = fr(t / (90 + i * 5) + i * 0.29), x = cx - 300 + ((i * 97) % 600) + 40 * sn(q * 5 + i); return <circle key={i} cx={x} cy={G - 100 - 700 * q} r={4 * (1 - q) + 1.5} fill="#FF9A3A" opacity={(1 - q) * 0.9} />; })}
  <Snowfall t={t} n={50} k={0.5} o={0.5} />
</g>;
// the won field at dawn (wide): the far hill line where the enemy runs away
export const DawnField: React.FC<{ G: number; t: number; id: string; farY?: number; children?: React.ReactNode }> = ({ G, t, id, farY = 1000, children }) => <g>
  <SkyBg id={id} sky="dawn" y={farY} />
  <g transform={`translate(760 ${farY - 30})`}><Glow id={`${id}sun`} r={900} c="#FFD8A8" o={0.6} /></g>
  <SmokeCols t={t} y={farY - 20} id={id} xs={[-40, 260, 1040]} fire={0.3} c="#6A6A76" h={700} />
  <path d={`M-1200 ${farY} Q 200 ${farY - 90} 540 ${farY - 60} Q 900 ${farY - 30} 2300 ${farY - 10} V ${farY + 1600} H -1200 Z`} fill="#D4D8E0" />
  {children}
  {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-40 + i * 170} ${farY + 120 + (i % 2) * 40} v -50`} stroke="#3A3A44" strokeWidth={6} />)}
  <path d={`M-40 ${farY + 90} ${Array.from({ length: 8 }).map((_, i) => `Q ${45 + i * 170} ${farY + 110 + (i % 2) * 30} ${130 + i * 170} ${farY + 90 + ((i + 1) % 2) * 30}`).join(" ")}`} fill="none" stroke="#3A3A44" strokeWidth={2.5} opacity={0.7} />
  <rect x={-1200} y={G - 20} width={3500} height={900} fill="#6A6650" /><Sandbags x0={-200} x1={1400} y={G} s={1} />
</g>;
export { sm, SH };
