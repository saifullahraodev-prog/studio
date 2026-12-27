// Grampsake Short #5 "The Harmonica": cast, props and sets (a frozen front line, winter 1944; Grandpa's living room today).
// No flags, no insignia, no country names: "our line" (olive) and "their line" (grey-blue). Rifles only ever lean on sandbags.
import React from "react";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";
import { fontFamily, Glow, SH } from "./kit";
import { Moon, sm, Snowfall } from "./watch-sets";
import type { V2 } from "./watch-sets";
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });

// ---------- cast ----------
export const TOM = K({ hair: "side", hairC: "#4A3424", scarf: "#8C8F96", wear: { style: "coat", c: "#6E7244", inner: "#7E824E", pants: "#5E5C3E", boots: "#4A3424", strap: true, hat: "helmet", hatC: "#5F6A3C" } });
export const EMIL = K({ hair: "side", hairC: "#C9A060", glasses: true, scarf: "#9A4A3A", wear: { style: "coat", c: "#5A6678", inner: "#6A7688", pants: "#4A5262", boots: "#2E2A28", strap: true, hat: "helmet", hatC: "#4E5866" } });
export const PAL = K({ hair: "side", hairC: "#B98A4A", scarf: "#6A5A4A", wear: { style: "coat", c: "#74784A", inner: "#84885A", pants: "#5E5C3E", boots: "#4A3424", hat: "helmet", hatC: "#66703F" } });
export const SARGE = K({ hair: "side", hairC: "#5A4A3A", stache: true, scarf: "#5A5048", wear: { style: "coat", c: "#62663E", inner: "#72764A", pants: "#55533A", boots: "#3A2C22", strap: true, hat: "helmet", hatC: "#58623A" } });
export const RUNNER = K({ hair: "side", hairC: "#2E2420", wear: { style: "work", c: "#7B7D4E", inner: "#8E9060", pants: "#6F6C48", boots: "#6B4A2E", strap: true, hat: "helmet", hatC: "#5F6A3C" } });
export const THEM = K({ hair: "side", hairC: "#6A5040", scarf: "#5A4A44", wear: { style: "coat", c: "#56627A", inner: "#66728A", pants: "#4A5262", boots: "#2E2A28", hat: "helmet", hatC: "#4E5866" } });
export const OLD_EMIL = K({ hair: "side", hairC: "#ECE8E0", glasses: true, scarf: "#9A4A3A", wear: { style: "coat", c: "#2E3440", inner: "#3E4450", pants: "#2E3440", shoe: "#1E1A18" } });
export const YOUNG_TOM = K({ hair: "side", hairC: "#4A3424", wear: { style: "suit", c: "#5A4A3A", inner: "#F4F1EA", tie: "#8A3A2A", pants: "#5A4A3A", shoe: "#2A201A" } });
export const YOUNG_EMIL = K({ hair: "side", hairC: "#C9A060", glasses: true, wear: { style: "suit", c: "#3A4660", inner: "#F4F1EA", tie: "#9A4A3A", pants: "#3A4660", shoe: "#1E1A18" } });
export const WIFE_T = K({ hair: "bun", hairC: "#8A5A3A", wear: { style: "cardigan", c: "#C9A24A", inner: "#F4F1EA", skirt: "#5A6A8A", shoe: "#3A2C22" } });
export const WIFE_E = K({ hair: "bun", hairC: "#D8B070", wear: { style: "cardigan", c: "#7A9A8A", inner: "#F4F1EA", skirt: "#6A4A5A", shoe: "#3A2C22" } });
export const CHILD_A = K({ hair: "cowlick", hairC: "#4A3424", wear: { style: "sweater", c: "#C8503A", pants: "#36507A", shoe: "#ECE8DE" } });
export const CHILD_B = K({ hair: "side", hairC: "#C9A060", wear: { style: "sweater", c: "#4E8A5A", pants: "#4A4A52", shoe: "#ECE8DE" } });

// ---------- props ----------
// the harmonica, side view (~64 x 18 at s = 1, centre 0,0): chrome covers, a wooden comb with holes; names = scratched TOM · EMIL
export const Harmonica: React.FC<{ s?: number; names?: boolean; glint?: number; dent?: boolean; comb?: string }> = ({ s = 1, names, glint = -1, dent = true, comb = "#B07A44" }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <defs><linearGradient id="hcov" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F6FA" /><stop offset="0.45" stopColor="#B8C0CC" /><stop offset="1" stopColor="#8A94A2" /></linearGradient></defs>
  <rect x={-32} y={-3} width={64} height={6} fill={comb} stroke={ink} strokeWidth={1.6} />
  {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-29 + i * 6} y={-2} width={3} height={4} fill="#2A1A10" />)}
  <path d={`M-33 -3 V -9 Q -33 -11 -31 -11 H 31 Q 33 -11 33 -9 V -3 Z`} fill="url(#hcov)" stroke={ink} strokeWidth={1.6} />
  <path d={`M-33 3 V 9 Q -33 11 -31 11 H 31 Q 33 11 33 9 V 3 Z`} fill="url(#hcov)" stroke={ink} strokeWidth={1.6} />
  {dent && <path d="M14 -10 q 3 2 6 0" stroke="#6A7280" strokeWidth={1} fill="none" />}
  {names && <text x={0} y={8.6} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={5.2} fill="#4A5260" letterSpacing={0.6} opacity={0.85}>TOM · EMIL</text>}
  {glint >= 0 && glint <= 1 && <rect x={-36 + 72 * glint} y={-11} width={6} height={22} fill="#FFFFFF" opacity={0.65} transform={`skewX(-20)`} />}
</g>;
// musical notes drifting from a point (k = 0..1 through the phrase, dir = drift direction, far = small + faded)
export const Notes: React.FC<{ x: number; y: number; k: number; dir?: number; s?: number; c?: string; n?: number }> = ({ x, y, k, dir = 1, s = 1, c = "#FFF6D8", n = 3 }) => k <= 0 || k >= 1 ? null : <g>
  {Array.from({ length: n }).map((_, i) => { const q = k * 1.3 - i * 0.15; if (q <= 0 || q >= 1) return null; const px = x + dir * (40 + 180 * q) * s, py = y - (30 + 160 * q) * s + 14 * sn(q * 9 + i);
    return <text key={i} x={px} y={py} fontSize={64 * s} fontFamily="serif" fill={c} stroke="#0B1528" strokeWidth={4 * s} paintOrder="stroke fill" opacity={Math.min(1, (1 - q) * 2.2)} textAnchor="middle">{i % 2 ? "♫" : "♪"}</text>; })}</g>;
// a rifle leaning (bottom at b, top at a); never aimed
export const Rifle: React.FC<{ a: V2; b: V2 }> = ({ a, b }) => { const dx = a[0] - b[0], dy = a[1] - b[1], L = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return <g transform={`translate(${b[0]} ${b[1]}) rotate(${ang})`} strokeLinejoin="round"><path d={`M0 -10 L ${L * 0.36} -7 L ${L * 0.42} -4 L ${L * 0.42} 4 L 0 12 Z`} fill="#7A5434" stroke={ink} strokeWidth={4} />
    <rect x={L * 0.4} y={-5} width={L * 0.6} height={8} fill="#3A3A40" stroke={ink} strokeWidth={3} /><path d={`M${L * 0.5} 4 q 8 10 18 0`} fill="none" stroke={ink} strokeWidth={3} /><path d={`M${L * 0.12} 10 L ${L * 0.7} 4`} stroke="#5A4434" strokeWidth={3} /></g>; };
// a board with a name in paint (held up over the sandbags)
export const NameBoard: React.FC<{ word: string; s?: number }> = ({ word, s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-6 30 V 120" stroke="#6A4A30" strokeWidth={12} /><rect x={-90} y={-36} width={180} height={70} fill="#A87A4C" stroke={ink} strokeWidth={5} />
  <path d="M-84 -10 H 84 M -84 12 H 84" stroke="#8A6038" strokeWidth={2} opacity={0.6} />
  <text x={0} y={18} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#F4F1EA" stroke="#3A2A1A" strokeWidth={3} paintOrder="stroke fill">{word}</text></g>;
// the orders paper (unfolding k 0..1)
export const Orders: React.FC<{ k?: number; s?: number }> = ({ k = 1, s = 1 }) => <g transform={`scale(${s}) scale(1 ${0.2 + 0.8 * k})`} strokeLinejoin="round">
  <rect x={-150} y={-100} width={300} height={200} fill="#EFE6CE" stroke={ink} strokeWidth={5} /><path d="M-150 0 H 150" stroke="#C8BC9C" strokeWidth={2} />
  {[-60, -40, 50, 70].map((y) => <path key={y} d={`M-120 ${y} H ${y > 0 ? 60 : 110}`} stroke="#B8AC8C" strokeWidth={5} />)}
  <text x={0} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={33} fill="#8A2A20">ATTACK AT DAWN.</text></g>;
// a sergeant's whistle on its cord (in the hand)
export const Whistle: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-14 -6 H 10 Q 18 -6 18 2 Q 18 10 10 10 H -14 Z" fill="#C8CCD4" stroke={ink} strokeWidth={3} /><rect x={-22} y={-5} width={10} height={6} fill="#AEB4BE" stroke={ink} strokeWidth={2.5} /><path d="M18 4 Q 40 40 20 70" fill="none" stroke="#5A4A3A" strokeWidth={2.5} /></g>;
// a candle stub in a tin on the sandbags (glow)
export const Candle: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g transform="translate(0 -40)"><Glow id={`cdl${x}`} r={260} c="#FFC070" o={0.55 + 0.08 * sn(t * 0.7)} /></g>
  <rect x={-22} y={-14} width={44} height={16} rx={3} fill="#8A94A2" stroke={ink} strokeWidth={3} /><rect x={-8} y={-38} width={16} height={26} fill="#F4EEDC" stroke={ink} strokeWidth={3} />
  <path d={`M0 -40 q ${-6 + 2 * sn(t * 0.9)} -12 0 -24 q ${6 + 2 * sn(t * 1.1)} 12 0 24`} fill="#FFB040" stroke="#E07020" strokeWidth={2} /></g>;
// the big amber SONGS counter (red = the threat)
export const SongCounter: React.FC<{ n: number; pop?: number; o?: number; red?: boolean; x?: number; y?: number }> = ({ n, pop = 0, o = 1, red, x = 840, y = 470 }) => n <= 0 ? null : <g opacity={o} transform={`translate(${x} ${y}) scale(${1 + 0.28 * pop})`}>
  <text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={red ? "#E8453A" : SH.amber} stroke="#0B1528" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke fill">{n}</text>
  <text x={0} y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} letterSpacing={10} fill="#FFFFFF" stroke="#0B1528" strokeWidth={8} strokeLinejoin="round" paintOrder="stroke fill">{n === 1 ? "SONG" : "SONGS"}</text></g>;
// a trench ladder leaning on the front wall
export const Ladder: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => <g strokeLinecap="round"><path d={`M${x} ${y} L ${x + 50} ${y - h} M ${x + 90} ${y} L ${x + 140} ${y - h}`} stroke="#6A4A30" strokeWidth={12} />
  {Array.from({ length: Math.floor(h / 90) }).map((_, i) => { const k = (i + 0.6) / (h / 90); return <path key={i} d={`M${x + 50 * k} ${y - h * k} H ${x + 90 + 50 * k}`} stroke="#7A5A3A" strokeWidth={9} />; })}</g>;


// ---------- war effects (no gore, nobody aims): distant shelling, flares, smoke, ruins, debris ----------
export type War = "night" | "after" | "none";
const fr = (x: number) => x - Math.floor(x);
// distant artillery bursts along the horizon y: a flash, a glowing dome, a dark smoke puff rising
export const Shelling: React.FC<{ t: number; y: number; id: string; n?: number; k?: number; x0?: number; x1?: number }> = ({ t, y, id, n = 5, k = 1, x0 = -100, x1 = 1180 }) => <g>
  {Array.from({ length: n }).map((_, i) => { const P = 70 + i * 19, q = fr((t + i * 37 + 11) / P), x = x0 + ((i * 0.618 + 0.13) % 1) * (x1 - x0), f = Math.exp(-q * 6), sz = 1.3 + 0.8 * fr(i * 0.37);
    return <g key={i} transform={`translate(${x} ${y}) scale(${sz})`}>
      <g opacity={k}><Glow id={`${id}sh${i}`} r={320 + 200 * f} c="#FF6A20" o={0.4 + 0.6 * f} /></g>
      {q < 0.4 && <g opacity={(1 - q / 0.4) * k}><circle cx={0} cy={-60 - 200 * q} r={30 + 40 * q} fill="#2A221E" /><circle cx={-30} cy={-30 - 120 * q} r={24 + 30 * q} fill="#2A221E" /><circle cx={34} cy={-40 - 150 * q} r={20 + 30 * q} fill="#2A221E" /></g>}
      {f > 0.2 && <g opacity={f * k}><path d={`M-90 0 Q -80 -${110 * f} 0 -${140 * f} Q 80 -${110 * f} 90 0 Z`} fill="#FF9A3A" /><path d={`M-50 0 Q -40 -${70 * f} 0 -${90 * f} Q 40 -${70 * f} 50 0 Z`} fill="#FFF0B0" /></g>}
      <g opacity={(1 - q) * 0.85 * k}><circle cx={-10 + 20 * q} cy={-40 - 160 * q} r={30 + 70 * q} fill="#2A2A30" /><circle cx={30 + 30 * q} cy={-70 - 180 * q} r={20 + 55 * q} fill="#3A3A42" />
        <circle cx={-40} cy={-30 - 120 * q} r={18 + 40 * q} fill="#34343C" /></g>
      {/* dirt thrown up */}
      {q < 0.3 && Array.from({ length: 6 }).map((_, j) => { const a = -Math.PI * (0.15 + 0.7 * j / 5), r = 40 + 260 * q; return <circle key={j} cx={Math.cos(a) * r} cy={Math.sin(a) * r + 400 * q * q} r={6} fill="#2A2420" opacity={(1 - q / 0.3) * k} />; })}
    </g>; })}</g>;
// tall smoke columns from things burning far away (fire glow at the base)
export const SmokeCols: React.FC<{ t: number; y: number; id: string; xs: number[]; fire?: number; c?: string; h?: number }> = ({ t, y, id, xs, fire = 1, c = "#3A3A44", h = 700 }) => <g>
  {xs.map((x, i) => <g key={i}>{fire > 0 && <g transform={`translate(${x} ${y})`}><Glow id={`${id}fc${i}`} r={200} c="#FF6A20" o={(0.6 + 0.2 * sn(t * 0.3 + i)) * fire} /></g>}
    {Array.from({ length: 9 }).map((_, j) => { const q = fr(j / 9 + t / 600 + i * 0.3), r = 30 + 110 * q;
      return <circle key={j} cx={x + 160 * q * q + 20 * sn(q * 6 + i)} cy={y - 20 - h * q} r={r} fill={c} opacity={0.55 * (1 - q) + 0.1} />; })}
    {fire > 0 && <path d={`M${x - 30} ${y} q 10 -${50 + 14 * sn(t * 0.5 + i)} 30 -${70 + 10 * sn(t * 0.4)} q 20 30 30 70 Z`} fill="#FFB040" opacity={0.9 * fire} />}</g>)}</g>;
// a parachute flare drifting down: a hard white light over the snow
export const FlareLight: React.FC<{ x: number; y: number; t: number; id: string; k?: number }> = ({ x, y, t, id, k = 1 }) => { const fx = x + 30 * sn(t * 0.02), fy = y + t * 0.5;
  return <g opacity={k}><rect x={-900} y={-900} width={2900} height={3800} fill="#E8F0D8" opacity={0.1} /><g transform={`translate(${fx} ${fy})`}><Glow id={`${id}fl`} r={1100} c="#EAF6C8" o={0.55} />
    <path d="M-40 -90 Q 0 -130 40 -90" fill="#D8D8D0" stroke={ink} strokeWidth={3} /><path d="M-40 -90 L 0 -6 L 40 -90" stroke="#BBB" strokeWidth={1.5} fill="none" /><circle r={13} fill="#FFFFF4" />
    <path d="M0 6 q -12 60 6 140" stroke="#C8C8C8" strokeWidth={10} opacity={0.35} fill="none" /></g></g>; };
// sweeping searchlight beams from behind the far line
export const Searchlights: React.FC<{ t: number; y: number }> = ({ t, y }) => <g style={{ mixBlendMode: "screen" }}>
  {[[160, 0], [920, 2]].map(([x, ph], i) => { const a = -90 + 34 * sn(t * 0.012 + ph); return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 -6 L 1800 -110 L 1800 110 L 0 6 Z" fill="#DCE8FF" opacity={0.12} /><path d="M0 -3 L 1800 -40 L 1800 40 L 0 3 Z" fill="#EEF4FF" opacity={0.1} /></g>; })}</g>;
// a shelled farmhouse on the horizon: broken walls, a bare roof frame, fire inside
export const Ruin: React.FC<{ x: number; y: number; s?: number; t: number; fire?: number; c?: string }> = ({ x, y, s = 1, t, fire = 1, c = "#1E2434" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-120 0 V -110 L -90 -130 L -70 -100 L -40 -170 L 0 -200 L 20 -150 L 50 -160 L 70 -110 L 110 -90 L 120 0 Z" fill={c} />
  <path d="M-40 -170 L 30 -240 M 0 -200 L 60 -250 M 30 -240 L 90 -200 M -20 -200 L 70 -205" stroke={c} strokeWidth={10} strokeLinecap="round" />
  {[[-70, -70], [10, -90], [70, -60]].map(([wx, wy], i) => <rect key={i} x={wx - 14} y={wy - 20} width={28} height={36} fill="#FF9A40" opacity={fire * (0.6 + 0.3 * sn(t * 0.4 + i * 2))} />)}
  <path d="M-140 0 L -110 -16 L -90 0 M 120 0 L 150 -20 L 170 0" fill={c} /></g>;
// a shell crater in the snow (scorched rim, frozen mud), optionally still smoking
export const Crater: React.FC<{ x: number; y: number; s?: number; t: number; smoke?: number }> = ({ x, y, s = 1, t, smoke = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-210 6 L -170 -10 L -150 -30 L -100 -24 L -70 -44 L -20 -30 L 30 -46 L 70 -28 L 120 -38 L 160 -16 L 214 -4 L 170 14 L 190 30 L 120 34 L 60 50 L -10 40 L -70 52 L -120 34 L -180 32 Z" fill="#6A5E54" opacity={0.85} />
  <path d="M-130 4 Q -120 -22 -60 -22 Q 0 -30 70 -20 Q 130 -16 134 4 Q 120 26 40 28 Q -40 32 -100 22 Z" fill="#2E2622" />
  <path d="M-90 6 Q -40 -8 40 -4 Q 90 0 96 10" fill="none" stroke="#4A3E36" strokeWidth={6} />
  {[-160, -80, 90, 170].map((dx, i) => <circle key={i} cx={dx} cy={-14 + (i % 2) * 22} r={10 + (i % 3) * 5} fill="#4A403A" />)}
  {smoke > 0 && Array.from({ length: 4 }).map((_, j) => { const q = fr(j / 4 + t / 240); return <circle key={j} cx={20 * sn(q * 5 + j)} cy={-20 - 260 * q} r={24 + 50 * q} fill="#6A6A72" opacity={smoke * 0.45 * (1 - q)} />; })}</g>;
// a broken cart wheel, half in the snow
export const Wheel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(-12)`} fill="none" stroke="#2E2420" strokeLinecap="round">
  <path d="M-70 0 A 70 70 0 1 1 50 50" strokeWidth={12} />{[0, 45, 90, 135, 200].map((a) => <path key={a} d={`M0 0 L ${70 * Math.cos((a * Math.PI) / 180)} ${-70 * Math.sin((a * Math.PI) / 180)}`} strokeWidth={7} />)}<circle r={12} fill="#2E2420" /></g>;
// low smoke haze drifting across the field
export const Haze: React.FC<{ t: number; y: number; o?: number; c?: string }> = ({ t, y, o = 1, c = "#8A8C96" }) => <g opacity={o}>
  {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={((i * 260 + t * (0.6 + 0.1 * i)) % 1900) - 400} cy={y + (i % 3) * 40} rx={340} ry={46} fill={c} opacity={0.22} />)}</g>;
// trench litter in front of the sandbags: an empty ammo crate, spent casings, a split board, a coil of wire
export const Debris: React.FC<{ y: number }> = ({ y }) => <g strokeLinejoin="round">
  <g transform={`translate(860 ${y + 70}) rotate(-8)`}><rect x={-80} y={-50} width={160} height={70} fill="#6A5434" stroke={ink} strokeWidth={5} /><path d="M-80 -24 H 80" stroke={ink} strokeWidth={3} /><path d="M-60 -50 L -40 -66 H 60 L 80 -50" fill="#7A6444" stroke={ink} strokeWidth={4} /></g>
  {[[140, 110, 20], [190, 124, -30], [230, 104, 60], [700, 140, 10]].map(([x, yy, a], i) => <g key={i} transform={`translate(${x} ${y + yy}) rotate(${a})`}><rect x={-14} y={-5} width={28} height={10} rx={3} fill="#C8A040" stroke={ink} strokeWidth={2.5} /></g>)}
  <path d={`M380 ${y + 120} L 560 ${y + 90} M 470 ${y + 104} l 20 -18`} stroke="#5A4430" strokeWidth={16} strokeLinecap="round" />
  <g fill="none" stroke="#4A4A50" strokeWidth={3}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-20 + i * 30} cy={y + 60} rx={40} ry={26} />)}</g></g>;

// ---------- sets ----------
type Sky = "night" | "storm" | "moon" | "dawn";
const SKY: Record<Sky, [string, string, string]> = { night: ["#081124", "#1A2C4E", "#34507E"], storm: ["#1A2232", "#3A4660", "#6A7A92"], moon: ["#0B1730", "#203A66", "#4A6A9E"], dawn: ["#5A6A82", "#9AA6B8", "#D8C8B8"] };
// a line of sandbags along y (w wide), snow on top
export const Sandbags: React.FC<{ x0: number; x1: number; y: number; s?: number; c?: string }> = ({ x0, x1, y, s = 1, c = "#8A8A6A" }) => { const bw = 120 * s, n = Math.ceil((x1 - x0) / (bw * 0.9));
  return <g strokeLinejoin="round">{[0, 1].map((row) => Array.from({ length: n + row }).map((_, i) => { const x = x0 + i * bw * 0.9 - row * bw * 0.45, yy = y - row * 40 * s;
    return <g key={`${row}-${i}`} transform={`translate(${x} ${yy}) scale(${s})`}><rect x={-60} y={-24} width={120} height={46} rx={20} fill={c} stroke={ink} strokeWidth={5} /><path d="M-30 -20 v40 M30 -20 v40" stroke={ink} strokeWidth={3} opacity={0.35} /><path d="M-56 -18 Q 0 -38 56 -18" fill="none" stroke="#EEF3FA" strokeWidth={9} /></g>; }))}</g>; };
// the front seen from our trench: the dark sky, the far line of THEIR sandbags (y = farY), the white field, OUR sandbags at the bottom (nearY)
export const Field: React.FC<{ t: number; sky?: Sky; farY?: number; nearY?: number; near?: boolean; snow?: number; id: string; heads?: number; children?: React.ReactNode; war?: War; flare?: number; lights?: boolean }> = ({ t, sky = "night", farY = 900, nearY = 1560, near = true, snow = 1, id, war, flare = 0, lights, heads = 0, children }) => {
  const c = SKY[sky], W: War = war ?? (sky === "dawn" ? "after" : "night");
  return <g>
    <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.6" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
    <rect x={-900} y={-900} width={2900} height={farY + 900} fill={`url(#${id}sk)`} />
    {sky !== "storm" && sky !== "dawn" && Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 7919) % 1600 - 260} cy={(i * 3571) % 700} r={1.4 + (i % 3)} fill="#fff" opacity={0.25 + (i % 4) * 0.12} />)}
    {sky === "moon" ? <Moon x={540} y={420} r={150} /> : sky === "night" ? <Moon x={830} y={300} r={46} /> : null}
    {sky === "dawn" && <g transform={`translate(760 ${farY - 40})`}><Glow id={`${id}dg`} r={900} c="#FFD8A8" o={0.55} /></g>}
    {lights && <Searchlights t={t} y={farY - 20} />}
    {W === "night" && <rect x={-900} y={farY - 260} width={2900} height={260} fill="#FF7A3A" opacity={0.16} />}
    {W === "night" && <g><path d={`M-200 ${farY - 200} Q 540 ${farY - 300} 1300 ${farY - 200}`} stroke="#FF3A2A" strokeWidth={3} strokeDasharray="14 40" strokeDashoffset={-t * 6} fill="none" opacity={0.45} />
      <SmokeCols t={t} y={farY - 30} id={id} xs={[-60, 1060]} h={500} c="#1A1E2A" /><Ruin x={980} y={farY - 24} s={0.8} t={t} /><Shelling t={t} y={farY - 30} id={id} k={sky === "storm" ? 0.6 : 1} /></g>}
    {W === "after" && <g><SmokeCols t={t} y={farY - 30} id={id} xs={[-40, 300, 1080]} fire={0.5} c="#5A5A66" h={800} /><Ruin x={940} y={farY - 24} s={0.8} t={t} fire={0.35} c="#4A4C58" /></g>}
    {/* far tree line, burnt stumps */}
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-200 + i * 130 + (i % 3) * 20} ${farY - 30} v ${-60 - (i % 4) * 30} l 6 -10`} stroke={sky === "dawn" ? "#5A5A66" : "#1E2A40"} strokeWidth={10 - (i % 3) * 2} strokeLinecap="round" />)}
    <path d={`M-900 ${farY - 20} Q 540 ${farY - 50} 2000 ${farY - 20} V ${farY + 1600} H -900 Z`} fill={sky === "dawn" ? "#E4E6EA" : "#B8C6DC"} />
    <Sandbags x0={-200} x1={1300} y={farY} s={0.42} c={sky === "dawn" ? "#7A8090" : "#5A6478"} />
    {heads > 0 && Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`translate(${30 + i * 170} ${farY - 26 - 18 * heads})`} opacity={sm(0, 0.3, heads)}><path d="M-16 6 Q -16 -14 0 -14 Q 16 -14 16 6 Z" fill="#4E5866" stroke={ink} strokeWidth={2.5} /></g>)}
    {/* the field between: snow drifts, craters, wire posts */}
    {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={(i * 377) % 1300 - 100} cy={farY + 120 + ((i * 211) % 420)} rx={60 + (i % 3) * 40} ry={10 + (i % 3) * 5} fill="#FFFFFF" opacity={0.35} />)}
    {[[180, farY + 200], [880, farY + 300]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={90} ry={18} fill="#8A98B0" opacity={0.6} /><ellipse cx={x} cy={y - 4} rx={70} ry={10} fill="#6A7890" opacity={0.6} /></g>)}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-40 + i * 230} ${farY + 80 + (i % 2) * 30} v -50`} stroke="#3A3A44" strokeWidth={6} />)}
    <path d={`M-40 ${farY + 50} ${Array.from({ length: 6 }).map((_, i) => `Q ${75 + i * 230} ${farY + 70 + (i % 2) * 30} ${190 + i * 230} ${farY + 50 + ((i + 1) % 2) * 30}`).join(" ")}`} fill="none" stroke="#3A3A44" strokeWidth={2.5} opacity={0.7} />
    {W !== "none" && <g><Crater x={920} y={farY + 230} s={0.7} t={t} smoke={W === "after" ? 1 : 0.6} /><Crater x={90} y={farY + 380} s={0.9} t={t} smoke={0.4} /><Wheel x={120} y={farY + 150} s={0.6} />
      <Haze t={t} y={farY + 40} o={W === "after" ? 1.2 : 0.7} c={W === "after" ? "#9A9CA6" : "#5A6478"} /></g>}
    {flare > 0 && <FlareLight x={420} y={160} t={t} id={id} k={flare} />}
    {children}
    {near && <g><rect x={-900} y={nearY - 10} width={2900} height={900} fill="#6A6650" /><Sandbags x0={-120} x1={1300} y={nearY} s={1} /></g>}
    <Snowfall t={t} n={sky === "storm" ? 150 : 70} k={(sky === "storm" ? 3 : 1) * snow} />
    {sky === "storm" && Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${((t * 30 + i * 300) % 2200) - 600} ${200 + i * 200} l 300 40`} stroke="#FFFFFF" strokeWidth={3} opacity={0.25} />)}
  </g>; };
// a close shot of one trench: sky + the far field behind, the man stands in the trench (feet below the frame), sandbags in front at lipY
export const TrenchBack: React.FC<{ t: number; sky?: Sky; id: string; lipY?: number; flare?: number; war?: War }> = ({ t, sky = "night", id, lipY = 1380, flare = 0, war }) => <g>
  <Field t={t} sky={sky} farY={lipY - 330} near={false} id={id} snow={0} flare={flare} war={war} />
  <rect x={-900} y={lipY - 200} width={2900} height={1400} fill="#4A4636" /><path d={`M-900 ${lipY - 200} H 2000`} stroke="#3A3628" strokeWidth={6} />
  {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-200 + i * 120} ${lipY - 200} V ${lipY + 600}`} stroke="#5A5440" strokeWidth={10} opacity={0.5} />)}
</g>;
export const TrenchFront: React.FC<{ t: number; lipY?: number; snow?: number }> = ({ t, lipY = 1380, snow = 1 }) => <g>
  <rect x={-900} y={lipY + 20} width={2900} height={900} fill="#5E5A46" /><Sandbags x0={-160} x1={1300} y={lipY} s={1.15} /><Debris y={lipY} />
  {snow > 0 && <Snowfall t={t} n={60} k={snow} />}</g>;
export { sm };
