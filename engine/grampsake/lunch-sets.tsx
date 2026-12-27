// Grampsake Short #4 "Two Sandwiches": cast, sets and props (a 1952 village classroom, the school steps, Grandpa's kitchen today).
// Classroom layout (wide shots share it): floor G = 1500; pupils sit facing right (+x) at desks; Benny's desk x = 180, Walt's x = 520,
// a third pupil x = 860; chalkboard on the back wall x 60..640; tall windows x 720..1000; stove x 1120; door x 1250..1470.
import React from "react";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";
import { fontFamily, Glow, SH } from "./kit";
import { sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });

// ---------- cast ----------
export const WALT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "sweater", c: "#8C8F96", check: "#6E7178", pants: "#5A4E44", shoe: "#3A2C22" } }); // thin, a patched grey sweater
export const BENNY = K({ hair: "side", hairC: "#2E2420", glasses: true, wear: { style: "vest", c: "#4E7A5A", sleeve: "#F2EEE4", check: "#3E6A4A", pants: "#4A4A52", shoe: "#2A221C" } });
export const PUPIL_A = K({ hair: "bun", hairC: "#B8743A", wear: { style: "cardigan", c: "#C9A24A", inner: "#F4F1EA", skirt: "#5A6A8A", shoe: "#3A2C22" } });
export const PUPIL_B = K({ hair: "cowlick", hairC: "#3A2A22", wear: { style: "shirt", c: "#DCE4EC", pants: "#4A5670", shoe: "#3A2C22", belt: "#5A4030" } });
export const TEEN_WALT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "shirt", c: "#DCE4EC", short: true, pants: "#4A5670", shoe: "#3A2C22" } });
export const TEEN_BENNY = K({ hair: "side", hairC: "#2E2420", glasses: true, wear: { style: "shirt", c: "#C9A24A", short: true, pants: "#5A4E44", shoe: "#3A2C22" } });
export const SUIT_WALT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "suit", c: "#2E3440", inner: "#F4F1EA", tie: "#C9A24A", pants: "#2E3440", shoe: "#1E1A18" } });
export const SUIT_BENNY = K({ hair: "side", hairC: "#2E2420", glasses: true, wear: { style: "suit", c: "#4A4A52", inner: "#F4F1EA", tie: "#4E7A5A", pants: "#4A4A52", shoe: "#1E1A18" } });
export const BRIDE = K({ hair: "bun", hairC: "#8A5A3A", wear: { style: "shirt", c: "#F4F1EA", skirt: "#F4F1EA", shoe: "#E9E2D2" } });
export const WORK_WALT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "work", c: "#4E6E94", inner: "#6A8AB0", pants: "#3A4560", boots: "#3A2C22" } });
export const WORK_BENNY = K({ hair: "side", hairC: "#2E2420", glasses: true, wear: { style: "work", c: "#6E7F5A", inner: "#8A9A70", pants: "#4A4A52", boots: "#3A2C22" } });
export const OLD_BENNY = K({ hair: "side", hairC: "#D8D4CC", glasses: true, wear: { style: "cardigan", c: "#B8925A", inner: "#EFE8D8", pants: "#4B4A52", shoe: "#3A2C22" } });
export const NEW_KID = K({ hair: "side", hairC: "#2A211B", skin: "#C08A60", wear: { style: "puffer", c: "#7A8A9A", pants: "#36507A", shoe: "#ECE8DE" } });
export const TEACHER = K({ hair: "bun", hairC: "#5A4030", glasses: true, wear: { style: "cardigan", c: "#6A5A7A", inner: "#F2ECE0", skirt: "#4A4A5A", shoe: "#3A2C22" } });
// head props (head space: centre 0,0, radius 64, face toward +x)
export const FLAT_CAP = <g strokeLinejoin="round"><path d="M-62 -26 Q -60 -74 0 -76 Q 52 -74 64 -40 L 92 -30 Q 70 -18 50 -30 Q 0 -40 -62 -26 Z" fill="#6A5A4A" stroke={ink} strokeWidth={4} />
  <path d="M-40 -60 Q 0 -70 40 -56" fill="none" stroke="#4E4236" strokeWidth={3} /></g>;
export const AGE_LINES = <g fill="none" stroke={ink} strokeLinecap="round" opacity={0.4} strokeWidth={2.4}><path d="M-2 -46 Q 16 -52 34 -45 M 4 -37 Q 18 -42 30 -37" /></g>;
export const PATCH = <g />; // (the sweater patch is drawn as a prop on the elbow in close shots)

// ---------- props ----------
// a sandwich half-wrapped in brown paper (the sandwich shows above the paper), tied with string (~120 x 70 at s = 1, centre 0,0).
// word = pencil on the paper; half = a torn half; smile = a little drawn smile; tie = string colour
export const Parcel: React.FC<{ s?: number; word?: string; half?: boolean; smile?: boolean; tie?: string; reveal?: number }> = ({ s = 1, word, half, smile, tie = "#F4ECDA", reveal = 1 }) => { const w = half ? 70 : 120;
  return <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <g transform="translate(0 -14)"><Bread w={w - 6} half={half} /></g>
    <path d={`M${-w / 2} -4 L ${-w / 2 + 12} 2 L ${-w / 2 + 24} -5 L ${-w / 2 + 38} 2 L ${-w / 2 + 52} -5 ${half ? "" : `L ${-w / 2 + 66} 2 L ${-w / 2 + 80} -5 L ${-w / 2 + 94} 2 L ${-w / 2 + 108} -5 `}L ${w / 2} 0 V 30 Q ${w / 2} 36 ${w / 2 - 8} 36 H ${-w / 2 + 8} Q ${-w / 2} 36 ${-w / 2} 30 Z`} fill="#D2A66C" stroke={INKC.ink} strokeWidth={4} />
    <path d={`M${-w / 2 + 8} 12 L ${-w / 2 + 20} 30 M ${w / 2 - 8} 12 L ${w / 2 - 20} 30`} stroke="#AE8450" strokeWidth={2.4} fill="none" />
    <path d={`M${-w / 2 + 2} 16 H ${w / 2 - 2}`} stroke={tie} strokeWidth={4.5} /><path d={`M${-w / 2 + 2} 16 H ${w / 2 - 2}`} stroke={INKC.ink} strokeWidth={1} opacity={0.3} />
    <path d="M-2 16 q -14 -14 -18 -2 q 4 8 18 2 q 14 -14 18 -2 q -4 8 -18 2 M -2 16 l -8 14 M 2 16 l 8 14" stroke={tie} strokeWidth={3.5} fill="none" />
    {word && <text x={half ? 0 : -w / 2 + 26} y={31} fontFamily={fontFamily} fontWeight={800} fontSize={half ? 13 : 14} fill="#3A2A1A" textAnchor="middle">{word.slice(0, Math.ceil(word.length * reveal))}</text>}
    {smile && <path d={`M${w / 2 - 34} 26 q 9 7 18 0`} stroke="#3A2A1A" strokeWidth={2.4} fill="none" />}
  </g>; };
// a sandwich seen from the side, bright and clear: top slice, lettuce, tomato, cheese, bottom slice (half = torn right edge)
export const Bread: React.FC<{ w?: number; s?: number; half?: boolean; lift?: number; bite?: string }> = ({ w = 106, s = 1, half, lift = 0, bite }) => { const W = half ? w * 0.58 : w, L = -W / 2, R = W / 2;
  const edge = (y0: number, y1: number) => half ? Array.from({ length: 4 }).map((_, i) => `L ${R + (i % 2 ? -4 : 4)} ${y0 + ((y1 - y0) * (i + 1)) / 4}`).join(" ") : `Q ${R + 4} ${(y0 + y1) / 2} ${R} ${y1}`;
  return <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round" mask={bite ? `url(#${bite})` : undefined}>
    {bite && <defs><mask id={bite} maskUnits="userSpaceOnUse" x={L - 20} y={-50} width={W + 40} height={100}><rect x={L - 20} y={-50} width={W + 40} height={100} fill="#fff" />
      {[-14, 4, 22].map((dx, i) => <circle key={i} cx={dx} cy={-32 + (i === 1 ? 4 : 0)} r={13} fill="#000" />)}</mask></defs>}
    <path d={`M${L + 2} 10 H ${R - 2} ${edge(10, 26)} H ${L + 6} Q ${L - 2} 18 ${L + 2} 10 Z`} fill="#F0CF8E" stroke={INKC.ink} strokeWidth={4} />
    <path d={`M${L} 4 H ${R} V 12 H ${L} Z`} fill="#FFD23A" stroke={INKC.ink} strokeWidth={3} /><path d={`M${L + 14} 12 q 4 10 8 0 M ${R - 26} 12 q 3 7 6 0`} fill="#FFD23A" stroke={INKC.ink} strokeWidth={2.5} />
    <path d={`M${L + 4} -2 H ${R - 4} V 5 H ${L + 4} Z`} fill="#E8443A" stroke={INKC.ink} strokeWidth={3} />
    <path d={`M${L - 4} -4 ${Array.from({ length: Math.round(W / 12) }).map((_, i) => `q 6 ${i % 2 ? 8 : -2} 12 0`).join(" ")} L ${R + 4} 2 H ${L - 4} Z`} fill="#5CC45A" stroke={INKC.ink} strokeWidth={3} />
    <g transform={`translate(0 ${-lift})`}><path d={`M${L} -4 Q ${L} -26 ${L + 14} -28 H ${R - 14} Q ${R} -26 ${R} -4 Z`} fill="#F0CF8E" stroke={INKC.ink} strokeWidth={4} />
    <path d={`M${L + 4} -8 Q ${L + 4} -22 ${L + 16} -24 H ${R - 16} Q ${R - 4} -22 ${R - 4} -8`} fill="none" stroke="#C88A44" strokeWidth={4} opacity={0.7} />
    <path d={`M${L + 16} -18 H ${L + 30} M ${L + 40} -20 H ${L + 50}`} stroke="#FFF4D8" strokeWidth={3} opacity={0.8} /></g>
  </g>; };
// the dented tin lunch box (open 0..1 lid lifts; empty)
export const LunchTin: React.FC<{ s?: number; open?: number }> = ({ s = 1, open = 0 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-80 -40 H 80 V 40 Q 80 48 72 48 H -72 Q -80 48 -80 40 Z" fill="#8A9AA8" stroke={ink} strokeWidth={5} />
  <path d="M-60 -20 Q -40 -10 -50 10 M 40 0 q 10 8 22 2" stroke="#6E7E8C" strokeWidth={3} fill="none" />
  {open > 0 && <rect x={-72} y={-36} width={144} height={22} fill="#3A4048" opacity={0.85} />}
  <g transform={`translate(80 -40) rotate(${-110 * open}) translate(-80 40)`}><path d="M-84 -40 H 84 V -54 Q 84 -62 76 -62 H -76 Q -84 -62 -84 -54 Z" fill="#9AAAB8" stroke={ink} strokeWidth={5} />
    <path d="M-20 -62 Q 0 -84 20 -62" fill="none" stroke={ink} strokeWidth={5} /><path d="M-50 -56 q 12 4 24 0" stroke="#7A8A98" strokeWidth={3} fill="none" /></g>
</g>;
// a pupil's bench (seat top at G - 100 s, hips of SEAT sit on it)
export const Bench: React.FC<{ x: number; G: number; s?: number; modern?: boolean }> = ({ x, G, s = 1, modern }) => <g transform={`translate(${x} ${G}) scale(${s})`} strokeLinejoin="round">
  {modern ? <g><rect x={-58} y={-108} width={104} height={16} rx={6} fill="#4E7AB0" stroke={ink} strokeWidth={4} /><path d="M-48 -92 V 0 M 36 -92 V 0" stroke="#9AA4B0" strokeWidth={7} /><path d="M-56 -108 Q -64 -200 -46 -214" stroke="#4E7AB0" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
    : <g><rect x={-66} y={-108} width={118} height={16} fill="#8A6446" stroke={ink} strokeWidth={4} /><path d="M-56 -92 V 0 M 42 -92 V 0" stroke="#6A4A30" strokeWidth={9} /></g>}
</g>;
// the pupil's lift-lid desk in front of a seated pupil at x (facing right). open 0..1 lifts the lid (hinged at the back).
// inside: what lies in the desk (drawn in the open box). Desk top at G - 132 s, front edge x + 40 s, back edge x + 230 s.
export const DESK_TOP = 132;
export const Desk: React.FC<{ x: number; G: number; s?: number; open?: number; inside?: React.ReactNode; modern?: boolean; top?: React.ReactNode }> = ({ x, G, s = 1, open = 0, inside, modern, top }) => {
  const wood = modern ? "#D8DCE2" : "#9A7048", dark = modern ? "#AEB6C0" : "#7A5434", leg = modern ? "#9AA4B0" : "#6A4A30";
  return <g transform={`translate(${x} ${G}) scale(${s})`} strokeLinejoin="round">
    <path d={`M60 -${DESK_TOP - 6} V 0 M 214 -${DESK_TOP - 6} V 0`} stroke={leg} strokeWidth={10} />
    <path d={`M40 -${DESK_TOP} H 230 V -${DESK_TOP - 52} H 40 Z`} fill={dark} stroke={ink} strokeWidth={5} />
    {open > 0 && <g><path d={`M48 -${DESK_TOP - 4} H 222 V -${DESK_TOP - 46} H 48 Z`} fill="#2E2218" opacity={0.85} />{inside}</g>}
    {!modern && <circle cx={196} cy={-DESK_TOP + 2} r={7} fill="#3A3A4A" stroke={ink} strokeWidth={2} />}
    <g transform={`translate(230 -${DESK_TOP}) rotate(${78 * open})`}><path d="M0 -10 H -194 V 0 H 0 Z" fill={wood} stroke={ink} strokeWidth={5} />
      {!modern && <path d="M-30 -5 H -170" stroke={dark} strokeWidth={2} opacity={0.6} />}</g>
    {open === 0 && top}
  </g>; };
// the big amber counter (LUNCHES)
export const LunchCounter: React.FC<{ n: number; pop?: number; o?: number; x?: number; y?: number }> = ({ n, pop = 0, o = 1, x = 840, y = 470 }) => n <= 0 ? null : <g opacity={o} transform={`translate(${x} ${y}) scale(${1 + 0.28 * pop})`}>
  <text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={SH.amber} stroke="#0B1528" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke fill">{n}</text>
  <text x={0} y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} letterSpacing={10} fill="#FFFFFF" stroke="#0B1528" strokeWidth={8} strokeLinejoin="round" paintOrder="stroke fill">{n === 1 ? "LUNCH" : "LUNCHES"}</text></g>;
// a walking stick from the hand a to the floor b
export const Cane: React.FC<{ a: V2; b: V2 }> = ({ a, b }) => <g strokeLinecap="round"><path d={`M${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={ink} strokeWidth={13} /><path d={`M${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke="#6A4A30" strokeWidth={7} />
  <path d={`M${a[0] - 4} ${a[1]} q 14 -26 34 -6`} stroke={ink} strokeWidth={13} fill="none" /><path d={`M${a[0] - 4} ${a[1]} q 14 -26 34 -6`} stroke="#6A4A30" strokeWidth={7} fill="none" /></g>;
// a teacher's hand bell
export const HandBell: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><rect x={-7} y={-70} width={14} height={40} rx={5} fill="#6A4A30" stroke={ink} strokeWidth={4} />
  <path d="M-30 20 Q -30 -34 0 -34 Q 30 -34 30 20 L 36 28 H -36 Z" fill="#D9A84A" stroke={ink} strokeWidth={4} /><circle cx={0} cy={32} r={7} fill="#B8863A" stroke={ink} strokeWidth={3} /></g>;

// ---------- sets ----------
type Weather = "sun" | "rain" | "snow" | "dawn" | "dusk";
const Window: React.FC<{ x: number; y: number; w: number; h: number; t: number; weather: Weather; modern?: boolean }> = ({ x, y, w, h, t, weather, modern }) => {
  const sky = { sun: ["#9CC8EA", "#D8ECF6"], rain: ["#6A7A8A", "#9AA8B4"], snow: ["#B8C4D0", "#E4EAF0"], dawn: ["#E8B07A", "#F6DCB0"], dusk: ["#C89A7A", "#E8C8A0"] }[weather];
  const id = `w${weather}${x}`;
  return <g strokeLinejoin="round">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient>
      <clipPath id={`${id}c`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
    <g clipPath={`url(#${id}c)`}>
      <path d={`M${x - 20} ${y + h * 0.78} Q ${x + w * 0.3} ${y + h * 0.66} ${x + w * 0.6} ${y + h * 0.74} T ${x + w + 30} ${y + h * 0.7} V ${y + h} H ${x - 20} Z`} fill={weather === "snow" ? "#F2F5F8" : modern ? "#8AB07A" : "#7A9A6A"} />
      <g transform={`translate(${x + w * 0.7} ${y + h * 0.7})`}><path d="M0 0 V -120" stroke="#5A4434" strokeWidth={12} />{weather !== "snow" && <circle cx={0} cy={-150} r={70} fill={weather === "rain" ? "#5A7A5A" : "#6A9A5A"} stroke={ink} strokeWidth={4} />}</g>
      {weather === "rain" && Array.from({ length: 26 }).map((_, i) => { const xx = x + ((i * 97) % w), yy = y + ((t * (14 + (i % 4) * 3) + i * 151) % (h + 60)) - 30; return <path key={i} d={`M${xx} ${yy} l -5 30`} stroke="#E4ECF6" strokeWidth={3} opacity={0.8} strokeLinecap="round" />; })}
      {weather === "snow" && Array.from({ length: 30 }).map((_, i) => { const xx = x + ((i * 89 + 20 * sn(t * 0.03 + i)) % w), yy = y + ((t * (2 + (i % 3)) + i * 131) % (h + 40)) - 20; return <circle key={i} cx={xx} cy={yy} r={4 + (i % 3)} fill="#FFFFFF" />; })}
    </g>
    {weather === "rain" && Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${x + 20 + i * (w / 9)} ${y + ((t * 3 + i * 70) % h)} q 3 20 0 40`} stroke="#E4ECF6" strokeWidth={4} fill="none" opacity={0.55} />)}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={modern ? "#E8ECF0" : "#F2EEE4"} strokeWidth={16} /><rect x={x} y={y} width={w} height={h} fill="none" stroke={ink} strokeWidth={4} />
    <path d={`M${x + w / 2} ${y} V ${y + h} M ${x} ${y + h / 2} H ${x + w}`} stroke={modern ? "#E8ECF0" : "#F2EEE4"} strokeWidth={10} />
    {weather === "snow" && <path d={`M${x} ${y + h} q ${w / 2} -18 ${w} 0`} fill="#FFFFFF" stroke={ink} strokeWidth={3} />}
    <rect x={x - 20} y={y + h} width={w + 40} height={18} fill={modern ? "#E8ECF0" : "#D8C8A8"} stroke={ink} strokeWidth={4} />
  </g>; };
export const Classroom: React.FC<{ G: number; t: number; weather?: Weather; board?: string; boardK?: number; light?: number; stove?: number; modern?: boolean; empty?: boolean }> = ({ G, t, weather = "sun", board = "", boardK = 1, light = 1, stove = 0, modern, empty }) => {
  const wall = modern ? "#EEF4F8" : "#F4DFA8", low = modern ? "#A8C8E8" : "#B57A4C";
  return <g strokeLinejoin="round">
    <rect x={-700} y={-600} width={2900} height={G + 600} fill={wall} /><rect x={-700} y={G - 330} width={2900} height={330} fill={low} />
    {!modern && Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-700 + i * 100} ${G - 330} V ${G}`} stroke="#6A4A30" strokeWidth={3} opacity={0.5} />)}
    <path d={`M-700 ${G - 330} H 2200`} stroke={ink} strokeWidth={4} opacity={0.6} />
    {/* board */}
    <rect x={60} y={540} width={580} height={360} fill={modern ? "#F8FAFC" : "#2E4A3E"} stroke={modern ? "#9AA4B0" : "#8A6446"} strokeWidth={18} />
    <rect x={60} y={540} width={580} height={360} fill="none" stroke={ink} strokeWidth={4} />
    {!modern && <path d="M80 880 q 80 -10 160 0 M 300 600 q 40 -8 90 4" stroke="#FFFFFF" strokeWidth={3} opacity={0.12} fill="none" />}
    {board && <text x={100} y={740} fontFamily={fontFamily} fontWeight={700} fontSize={46} fill={modern ? "#2E4A7A" : "#F2F0E8"} opacity={0.92} letterSpacing={2}>{board.slice(0, Math.ceil(board.length * boardK))}</text>}
    <rect x={70} y={900} width={560} height={14} fill={modern ? "#C8D0D8" : "#6A4A30"} stroke={ink} strokeWidth={3} />
    {/* clock */}
    <g transform="translate(690 420)"><circle r={48} fill="#F8F4EA" stroke={ink} strokeWidth={5} /><path d={`M0 0 V -32 M 0 0 L ${24 * Math.sin(t * 0.002)} ${-24 * Math.cos(t * 0.002) + 8}`} stroke={ink} strokeWidth={4} strokeLinecap="round" /></g>
    <Window x={760} y={470} w={260} h={560} t={t} weather={weather} modern={modern} />
    {/* stove (1952) or a radiator */}
    {!modern ? <g transform={`translate(1160 ${G})`}><path d="M-10 -300 V -1100" stroke="#3A3A40" strokeWidth={22} /><path d="M-80 -300 Q -100 -150 -70 0 H 70 Q 100 -150 80 -300 Z" fill="#3A3A42" stroke={ink} strokeWidth={6} />
      <rect x={-36} y={-180} width={72} height={50} rx={6} fill={stove > 0 ? "#E8963A" : "#2A2A30"} stroke={ink} strokeWidth={4} />{stove > 0 && <g transform="translate(0 -155)"><Glow id="stv" r={300} c="#F0A050" o={0.5 * stove * (1 + 0.06 * sn(t * 0.3))} /></g>}</g>
      : <rect x={1080} y={G - 260} width={180} height={120} rx={8} fill="#F2F4F6" stroke={ink} strokeWidth={4} />}
    {/* coat rack */}
    {!modern && <g transform={`translate(-220 ${G})`}><path d="M0 0 V -720" stroke="#5A4030" strokeWidth={14} /><path d="M-60 -700 H 60" stroke="#5A4030" strokeWidth={10} />
      <path d="M-50 -690 Q -80 -560 -40 -440 H 10 Q 0 -580 -30 -690 Z" fill="#5A6A7A" stroke={ink} strokeWidth={4} /><path d="M30 -690 Q 60 -560 34 -470 H -6 Q 4 -600 20 -690 Z" fill="#8A5A4A" stroke={ink} strokeWidth={4} /></g>}
    {/* door */}
    <rect x={1300} y={G - 680} width={240} height={680} fill={modern ? "#8AA0B8" : "#6A4A30"} stroke={ink} strokeWidth={6} /><rect x={1330} y={G - 640} width={180} height={200} fill="#CFE3F2" stroke={ink} strokeWidth={4} />
    <circle cx={1510} cy={G - 330} r={10} fill="#D9A84A" stroke={ink} strokeWidth={3} />
    {/* floor */}
    <rect x={-700} y={G} width={2900} height={900} fill={modern ? "#D8D0C4" : "#C08C58"} />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-700 + i * 110} ${G} L ${-900 + i * 140} ${G + 700}`} stroke="#000" strokeWidth={3} opacity={0.1} />)}
    <path d={`M-700 ${G} H 2200`} stroke={ink} strokeWidth={5} />
    {/* window light on the floor */}
    <path d={`M760 ${G} L 1020 ${G} L 1180 ${G + 260} L 820 ${G + 260} Z`} fill={weather === "dawn" ? "#FFD8A0" : "#FFF6DC"} opacity={0.18 * light} />
    {weather === "dawn" && <g transform="translate(890 760)"><Glow id="dawnw" r={700} c="#FFC98A" o={0.45} /></g>}
    {empty && Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={780 + ((i * 53 + t * 0.4) % 260)} cy={600 + ((i * 97 + t * 0.2) % 600)} r={2.5} fill="#FFF6DC" opacity={0.5} />)}
  </g>; };
// the school front in the sun: brick, a door at the top of three stone steps (step tops at G - 70, G - 140, G - 210)
export const SchoolSteps: React.FC<{ G: number; t: number }> = ({ G, t }) => <g strokeLinejoin="round">
  <defs><linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CC0E8" /><stop offset="1" stopColor="#DCEEF8" /></linearGradient></defs>
  <rect x={-700} y={-700} width={2900} height={G + 700} fill="url(#ssky)" />
  <rect x={-200} y={180} width={1500} height={G - 180} fill="#B0644A" stroke={ink} strokeWidth={6} />
  {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M-200 ${220 + i * 44} H 1300`} stroke="#8E4E3A" strokeWidth={3} opacity={0.5} />)}
  <rect x={-220} y={150} width={1540} height={50} fill="#D8C8A8" stroke={ink} strokeWidth={5} />
  <text x={550} y={186} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#5A4A3A" letterSpacing={6}>MILL ROAD SCHOOL · 1952</text>
  {[[0, 320], [1060, 320]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={180} height={300} fill="#CFE3F2" stroke="#F2EEE4" strokeWidth={14} /><rect x={x} y={y} width={180} height={300} fill="none" stroke={ink} strokeWidth={4} /><path d={`M${x + 90} ${y} V ${y + 300} M ${x} ${y + 150} H ${x + 180}`} stroke="#F2EEE4" strokeWidth={8} /></g>)}
  <rect x={380} y={G - 760} width={340} height={550} fill="#5A3E2A" stroke={ink} strokeWidth={6} /><path d={`M550 ${G - 760} V ${G - 210}`} stroke={ink} strokeWidth={4} />
  {[0, 1, 2].map((i) => <rect key={i} x={260 - i * 90} y={G - 210 + i * 70} width={580 + i * 180} height={70} fill={["#C8C0B0", "#BCB4A4", "#B0A898"][i]} stroke={ink} strokeWidth={5} />)}
  <rect x={-700} y={G} width={2900} height={900} fill="#8AAA6A" /><path d={`M-700 ${G} H 2200`} stroke={ink} strokeWidth={5} />
  <g transform={`translate(1380 ${G})`}><path d="M0 0 V -520" stroke="#5A4434" strokeWidth={30} /><circle cx={0} cy={-620} r={200} fill="#6A9A5A" stroke={ink} strokeWidth={5} /><circle cx={-130} cy={-520} r={120} fill="#7AAA6A" stroke={ink} strokeWidth={5} /></g>
  {Array.from({ length: 3 }).map((_, i) => { const x = ((t * (3 + i) + i * 400) % 1800) - 300, y = 300 + 60 * i + 20 * sn(t * 0.1 + i);
    return <path key={i} d={`M${x} ${y} q 10 -10 20 0 q 10 -10 20 0`} stroke={ink} strokeWidth={3.5} fill="none" />; })}
</g>;
// Grandpa's kitchen, morning: warm wall, a window, cupboards, a counter along the back wall (top at G - 300); the front door at x -330
export const Kitchen: React.FC<{ G: number; t: number; door?: number; outside?: React.ReactNode }> = ({ G, t, door = 0, outside }) => <g strokeLinejoin="round">
  <rect x={-900} y={-600} width={3100} height={G + 600} fill="#FCE6BC" />
  {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-900 + i * 110} -600 V ${G}`} stroke="#EBCF9C" strokeWidth={6} opacity={0.45} />)}
  {/* window */}
  <defs><linearGradient id="ksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A8D0EE" /><stop offset="1" stopColor="#F2E4C4" /></linearGradient></defs>
  <rect x={600} y={380} width={380} height={440} fill="url(#ksky)" /><path d="M600 720 Q 700 680 800 700 T 980 690 V 820 H 600 Z" fill="#8AAA6A" />
  <rect x={600} y={380} width={380} height={440} fill="none" stroke="#F4EEE2" strokeWidth={18} /><rect x={600} y={380} width={380} height={440} fill="none" stroke={ink} strokeWidth={4} /><path d="M790 380 V 820 M 600 600 H 980" stroke="#F4EEE2" strokeWidth={10} />
  <path d="M590 380 Q 620 560 596 820 H 570 V 380 Z M 990 380 Q 960 560 984 820 H 1010 V 380 Z" fill="#C8785A" stroke={ink} strokeWidth={4} opacity={0.9} />
  <g transform="translate(790 560)"><Glow id="kwin" r={700} c="#FFF2CC" o={0.5} /></g>
  {/* cupboards + counter */}
  <rect x={-120} y={300} width={620} height={300} fill="#5FB4A2" stroke={ink} strokeWidth={6} /><path d="M190 300 V 600" stroke={ink} strokeWidth={4} /><circle cx={170} cy={460} r={8} fill="#D9A84A" stroke={ink} strokeWidth={3} /><circle cx={210} cy={460} r={8} fill="#D9A84A" stroke={ink} strokeWidth={3} />
  <rect x={-160} y={G - 320} width={1360} height={320} fill="#5FB4A2" stroke={ink} strokeWidth={6} /><rect x={-180} y={G - 340} width={1400} height={30} fill="#E8E0D0" stroke={ink} strokeWidth={5} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={-130 + i * 330} y={G - 290} width={290} height={260} fill="none" stroke="#4A9886" strokeWidth={4} />)}
  <g transform={`translate(260 ${G - 340})`}><rect x={-120} y={-14} width={240} height={14} rx={4} fill="#C8A070" stroke={ink} strokeWidth={4} /></g>
  <g transform={`translate(1060 ${G - 340})`}><path d="M-40 0 V -90 Q -40 -110 -20 -110 H 20 Q 40 -110 40 -90 V 0 Z" fill="#F4EEE2" stroke={ink} strokeWidth={4} /><path d="M40 -80 q 26 0 26 26 q 0 26 -26 26" fill="none" stroke={ink} strokeWidth={4} />
    {[0, 1].map((i) => <path key={i} d={`M${-10 + i * 18} ${-120 - ((t * 0.6 + i * 20) % 40)} q 8 -12 0 -24`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.5} />)}</g>
  {/* front door (left) */}
  <rect x={-560} y={G - 700} width={300} height={700} fill="#3A3046" stroke={ink} strokeWidth={6} />
  <svg x={-540} y={G - 680} width={260} height={680} viewBox={`-540 ${G - 680} 260 680`} overflow="hidden"><rect x={-540} y={G - 680} width={260} height={680} fill="#BCE0F4" /><rect x={-540} y={G - 200} width={260} height={200} fill="#8AAA6A" />
    <circle cx={-470} cy={G - 260} r={70} fill="#6A9A5A" stroke={ink} strokeWidth={4} />{outside}</svg>
  <path d={`M-540 ${G - 680} L ${-540 + 260 * (1 - 0.85 * door)} ${G - 660} V ${G + 10} L -540 ${G}`} fill="#7A3E2E" stroke={ink} strokeWidth={5} />
  <rect x={-900} y={G} width={3100} height={900} fill="#DDB27A" />{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${-900 + i * 140} ${G} L ${-1100 + i * 170} ${G + 700}`} stroke="#000" strokeWidth={3} opacity={0.08} />)}
  <path d={`M-900 ${G} H 2200`} stroke={ink} strokeWidth={5} />
</g>;
// a photo scene backdrop (inside skate-sets Photo): a wooden dock on a lake / a church door / a factory gate / a park
export const PhotoBg: React.FC<{ kind: "dock" | "church" | "factory" | "park"; G: number }> = ({ kind, G }) => <g strokeLinejoin="round">
  {kind === "dock" && <g><rect x={110} y={460} width={860} height={500} fill="#B8D4E4" /><rect x={110} y={960} width={860} height={420} fill="#6A9AB8" /><path d="M110 960 H 970" stroke="#E8F2F6" strokeWidth={4} />
    <rect x={110} y={G} width={600} height={40} fill="#8A6446" stroke={ink} strokeWidth={4} />{[160, 320, 480, 640].map((x) => <path key={x} d={`M${x} ${G + 40} V ${G + 200}`} stroke="#6A4A30" strokeWidth={14} />)}</g>}
  {kind === "church" && <g><rect x={110} y={460} width={860} height={900} fill="#E4D8C4" /><path d="M330 1360 V 760 Q 540 560 750 760 V 1360" fill="#8A6A4A" stroke={ink} strokeWidth={6} /><rect x={110} y={G} width={860} height={80} fill="#C8B898" /></g>}
  {kind === "factory" && <g><rect x={110} y={460} width={860} height={900} fill="#C8D0D4" /><rect x={160} y={620} width={760} height={640} fill="#8A6A5A" stroke={ink} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={200 + i * 180} y={680} width={120} height={140} fill="#CFE3F2" stroke={ink} strokeWidth={4} />)}<path d="M760 620 V 480 H 820 V 620" fill="#7A5A4A" stroke={ink} strokeWidth={5} /><rect x={110} y={G} width={860} height={80} fill="#9A9A9A" /></g>}
  {kind === "park" && <g><rect x={110} y={460} width={860} height={900} fill="#CFE0C0" /><circle cx={820} cy={760} r={170} fill="#7AAA6A" stroke={ink} strokeWidth={5} /><path d="M820 930 V 1290" stroke="#5A4434" strokeWidth={24} /><rect x={110} y={G} width={860} height={80} fill="#9AB07A" /></g>}
</g>;
// a park bench (seat top at G - 100 s)
export const ParkBench: React.FC<{ x: number; G: number; s?: number; w?: number }> = ({ x, G, s = 1, w = 420 }) => <g transform={`translate(${x} ${G}) scale(${s})`} strokeLinejoin="round">
  <rect x={-w / 2} y={-110} width={w} height={18} fill="#8A6446" stroke={ink} strokeWidth={4} /><rect x={-w / 2} y={-230} width={w} height={16} fill="#8A6446" stroke={ink} strokeWidth={4} /><rect x={-w / 2} y={-190} width={w} height={16} fill="#8A6446" stroke={ink} strokeWidth={4} />
  <path d={`M${-w / 2 + 20} -92 V 0 M ${w / 2 - 20} -92 V 0 M ${-w / 2 + 20} -230 V -110 M ${w / 2 - 20} -230 V -110`} stroke="#3A3A40" strokeWidth={9} /></g>;
export { sm };
