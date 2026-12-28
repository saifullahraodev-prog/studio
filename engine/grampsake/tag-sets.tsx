// Grampsake Short #6 "The Luggage Tag": cast, props and sets (a bombed city 1940, the station, a farm in the countryside; Grandpa today).
// No gore, nobody hurt on screen: the bombing is searchlights, fire-glow, far bursts.
import React from "react";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";
import { fontFamily, Glow, SH } from "./kit";
import { Moon, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Searchlights, Shelling, SmokeCols } from "./harmonica-sets";
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
const fr = (x: number) => x - Math.floor(x);

// ---------- cast ----------
export const LAD = K({ hair: "side", hairC: "#6A4A30", scarf: "#8A3A2A", wear: { style: "coat", c: "#8A6A44", inner: "#9A7A54", pants: "#6A6A70", shoe: "#3A2C22", strap: true } });
export const MUM = K({ hair: "bun", hairC: "#7A4A30", wear: { style: "coat", c: "#4E6488", inner: "#5E7498", skirt: "#3E4A66", shoe: "#3A2C22", hat: "kerchief", hatC: "#C0584A" } });
export const HARLOW = K({ hair: "side", hairC: "#5A4A3E", stache: true, wear: { style: "vest", c: "#5A4A3A", inner: "#E6DCC8", pants: "#4A4438", boots: "#3A2C22", belt: "#3A2C22" } });
export const OLD_HARLOW = K({ hair: "side", hairC: "#D8D4CC", stache: true, wear: { style: "vest", c: "#5A4A3A", inner: "#E6DCC8", pants: "#4A4438", boots: "#3A2C22" } });
export const POSTMAN = K({ hair: "side", hairC: "#3A2E26", wear: { style: "uniform", c: "#2E3A5A", inner: "#3E4A6A", pants: "#2E3A5A", shoe: "#1E1A18", hat: "crewcap", hatC: "#2E3A5A" } });
export const TEEN_LAD = K({ hair: "side", hairC: "#6A4A30", wear: { style: "work", c: "#6A7A9A", inner: "#E8E0D0", pants: "#4A4A52", boots: "#3A2C22" } });
export const GROOM_LAD = K({ hair: "side", hairC: "#6A4A30", wear: { style: "suit", c: "#3A3A44", inner: "#F4F1EA", tie: "#8A3A2A", pants: "#3A3A44", shoe: "#1E1A18" } });
export const BRIDE_B = K({ hair: "bun", hairC: "#C8904A", wear: { style: "cardigan", c: "#F4F1EA", inner: "#F4F1EA", skirt: "#F4F1EA", shoe: "#E8E0D0" } });
export const WORKER = K({ hair: "bun", hairC: "#2E2420", glasses: true, wear: { style: "cardigan", c: "#5A7A9A", inner: "#F4F1EA", skirt: "#3A4A5A", shoe: "#2A201A" } });
export const GIRL = K({ hair: "bun", hairC: "#3A2A20", skin: "#C89A70", wear: { style: "sweater", c: "#D87A8A", pants: "#4A5A7A", shoe: "#ECE8DE" } });
export const EVAC_A = K({ hair: "cowlick", hairC: "#C8763A", wear: { style: "coat", c: "#5A6A4A", pants: "#6A6A70", shoe: "#3A2C22" } });
export const EVAC_B = K({ hair: "bun", hairC: "#4A3424", wear: { style: "coat", c: "#9A4A4A", skirt: "#4A4A5A", shoe: "#3A2C22" } });
export const EVAC_C = K({ hair: "side", hairC: "#2E2420", wear: { style: "coat", c: "#4A5A7A", pants: "#5A5A60", shoe: "#3A2C22" } });
// a boy's school cap (head prop, face toward +x) / the farmer's flat cap
export const BOY_CAP = <g strokeLinejoin="round"><path d="M-60 -30 Q -58 -78 0 -80 Q 50 -78 60 -44 Q 0 -50 -60 -30 Z" fill="#4A4A56" stroke={ink} strokeWidth={4} /><path d="M40 -46 Q 80 -44 92 -30 Q 70 -24 46 -34 Z" fill="#3A3A46" stroke={ink} strokeWidth={4} /></g>;
export const CAP = <g strokeLinejoin="round"><path d="M-62 -26 Q -60 -74 0 -76 Q 52 -74 64 -40 L 92 -30 Q 70 -18 50 -30 Q 0 -40 -62 -26 Z" fill="#6A5A4A" stroke={ink} strokeWidth={4} />
  <path d="M-40 -60 Q 0 -70 40 -56" fill="none" stroke="#4E4236" strokeWidth={3} /></g>;

// ---------- props ----------
// the brown luggage label on its string (~120 x 70 at s 1, hole at the left). k: 0 = "No. 72", 1 = crossed out + BILLY HARLOW written
export const Tag: React.FC<{ s?: number; k?: number; rot?: number; string?: boolean; worn?: boolean }> = ({ s = 1, k = 0, rot = 0, string = true, worn }) => <g transform={`rotate(${rot}) scale(${s})`} strokeLinejoin="round">
  {string && <path d="M-62 0 q -20 -30 -6 -60" fill="none" stroke="#E8E0C8" strokeWidth={3} />}
  <path d="M-58 -34 H 58 V 34 H -58 L -70 22 V -22 Z" fill={worn ? "#B89464" : "#C8A070"} stroke={ink} strokeWidth={3.5} />
  <circle cx={-52} cy={0} r={6} fill="#E8D8B8" stroke={ink} strokeWidth={2.5} />
  {worn && <path d="M-40 -30 q 20 6 40 -2 M 20 28 q 14 -6 30 2" stroke="#9A7848" strokeWidth={2} fill="none" />}
  <text x={6} y={-6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={k > 0 ? 18 : 30} fill="#3A2A1A" opacity={k > 0 ? 0.7 : 1}>No. 72</text>
  {k > 0 && <path d={`M-24 -14 L ${-24 + 64 * Math.min(1, k * 2)} -12`} stroke="#2A1A10" strokeWidth={3} />}
  {k > 0.5 && <text x={6} y={22} textAnchor="middle" fontFamily="'Segoe Script','Comic Sans MS',cursive" fontWeight={700} fontSize={17} fill="#2A1A10"
>{"Billy Harlow".slice(0, Math.round(12 * Math.min(1, (k - 0.5) * 2)))}</text>}
  {k === 0 && <text x={6} y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={12} fill="#5A4A3A">LONDON</text>}
</g>;
// the gas-mask box on its cord (worn on the shoulder)
export const MaskBox: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-26} y={-24} width={52} height={48} rx={4} fill="#B89A6A" stroke={ink} strokeWidth={3.5} /><path d="M-26 -8 H 26" stroke="#8A7048" strokeWidth={2} /></g>;
export const Suitcase: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><rect x={-70} y={-90} width={140} height={90} rx={8} fill="#7A4A30" stroke={ink} strokeWidth={4} /><path d="M-24 -90 q 24 -26 48 0" fill="none" stroke={ink} strokeWidth={6} /><path d="M-70 -50 H 70" stroke="#5A3420" strokeWidth={3} /><rect x={-50} y={-94} width={12} height={10} fill="#C8A040" /><rect x={38} y={-94} width={12} height={10} fill="#C8A040" /></g>;
export const Plate: React.FC<{ food?: "full" | "bread"; s?: number }> = ({ food = "full", s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <ellipse rx={80} ry={20} fill="#F4F1EA" stroke={ink} strokeWidth={4} /><ellipse rx={56} ry={12} fill="#E4DED0" />
  {food === "full" ? <g><ellipse cx={-14} cy={-8} rx={26} ry={12} fill="#C8A060" stroke={ink} strokeWidth={3} /><ellipse cx={22} cy={-6} rx={18} ry={9} fill="#8AA04A" stroke={ink} strokeWidth={3} /></g>
    : <g><path d="M-50 -6 Q -50 -40 -10 -40 Q 30 -40 30 -6 Z" fill="#D8A060" stroke={ink} strokeWidth={3.5} /><path d="M-40 -16 q 30 -10 60 0" stroke="#B07A40" strokeWidth={2.5} fill="none" />
      <circle cx={48} cy={-18} r={20} fill="#D8443A" stroke={ink} strokeWidth={3.5} /><path d="M48 -38 q 2 -8 8 -10" stroke="#5A3A20" strokeWidth={3} fill="none" /><path d="M52 -44 q 10 -8 16 0 q -8 6 -16 0" fill="#6AA04A" stroke={ink} strokeWidth={2} /></g>}</g>;
export const Pail: React.FC<{ s?: number; milk?: number }> = ({ s = 1, milk = 0.5 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-46 -80 L -38 0 H 38 L 46 -80 Z" fill="#AEB6C0" stroke={ink} strokeWidth={4} /><ellipse cy={-80} rx={46} ry={10} fill="#8A929C" stroke={ink} strokeWidth={4} />
  {milk > 0 && <ellipse cy={-80 + 10 * (1 - milk)} rx={40 - 4 * (1 - milk)} ry={7} fill="#FBFAF4" />}<path d="M-46 -80 Q 0 -150 46 -80" fill="none" stroke="#6A727C" strokeWidth={3} /></g>;
// a brown-and-white cow, side view, facing left; (0,0) = ground under her middle
export const Cow: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => { const tail = 14 * sn(t * 0.08), chew = 3 * sn(t * 0.3);
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-150, -110, 110, 150].map((lx, i) => <path key={i} d={`M${lx} -170 V -8`} stroke={ink} strokeWidth={26} />)}{[-150, -110, 110, 150].map((lx, i) => <path key={`b${i}`} d={`M${lx} -170 V -8`} stroke="#F2EEE6" strokeWidth={18} />)}
    <path d="M-200 -330 Q -210 -170 -150 -160 H 170 Q 220 -170 210 -320 Q 190 -380 0 -380 Q -170 -382 -200 -330 Z" fill="#F2EEE6" stroke={ink} strokeWidth={6} />
    <path d="M-60 -376 Q -20 -300 40 -330 Q 70 -370 30 -380 Z M 120 -360 Q 160 -280 205 -300 V -340 Q 170 -372 120 -360 Z M -180 -260 Q -120 -230 -110 -290 Q -150 -320 -195 -300 Z" fill="#8A5A3A" />
    <ellipse cx={20} cy={-150} rx={34} ry={20} fill="#F0B0B0" stroke={ink} strokeWidth={4} />{[-2, 20, 42].map((dx) => <path key={dx} d={`M${dx} -136 v 14`} stroke="#E09090" strokeWidth={8} />)}
    <g transform={`translate(-210 ${-320 + chew})`}><path d="M0 0 Q -70 -10 -90 40 Q -96 90 -50 96 Q 0 100 10 50 Z" fill="#F2EEE6" stroke={ink} strokeWidth={6} /><path d="M-30 -10 Q -60 -40 -40 -50 M 0 -6 Q 10 -40 30 -40" stroke="#C8B89A" strokeWidth={8} fill="none" />
      <ellipse cx={-56} cy={84} rx={30} ry={18} fill="#E8B0A0" stroke={ink} strokeWidth={4} /><circle cx={-44} cy={24} r={7} fill={ink} /><path d="M-10 4 L 30 -16 L 20 10 Z" fill="#8A5A3A" stroke={ink} strokeWidth={4} /></g>
    <path d={`M210 -320 Q ${250 + tail} -250 ${236 + tail} -170`} fill="none" stroke={ink} strokeWidth={6} /><path d={`M${236 + tail} -170 l -8 30 l 16 0 Z`} fill="#8A5A3A" stroke={ink} strokeWidth={3} />
  </g>; };
export const Stool: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth={5}><rect x={-60} y={-80} width={120} height={20} rx={6} fill="#8A6038" /><path d="M-44 -60 L -54 0 M 44 -60 L 54 0 M 0 -60 V 0" stroke="#6A4628" strokeWidth={10} /></g>;
// a child's shoe with a new sole, and the cobbler's hammer
export const Shoe: React.FC<{ s?: number; sole?: number }> = ({ s = 1, sole = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-70 0 Q -74 -50 -40 -56 Q -10 -60 0 -40 Q 30 -20 70 -16 Q 80 -8 74 0 Z" fill="#5A3A26" stroke={ink} strokeWidth={4} /><path d="M-44 -50 Q -30 -30 -6 -38" stroke="#E8E0C8" strokeWidth={3} fill="none" />
  <rect x={-72} y={0} width={148 * sole} height={10} fill="#8A6A48" stroke={ink} strokeWidth={3} /></g>;
export const Hammer: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><rect x={-6} y={-10} width={12} height={110} rx={4} fill="#A07A4A" stroke={ink} strokeWidth={3} /><rect x={-30} y={-28} width={60} height={22} rx={3} fill="#5A5E66" stroke={ink} strokeWidth={3} /></g>;
// a glass oil lamp (hand-held: hold at the ring; (0,0) = the handle)
export const OilLamp: React.FC<{ s?: number; t: number; id: string; o?: number }> = ({ s = 1, t, id, o = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <g transform="translate(0 -70)"><Glow id={id} r={620} c={SH.lamp} o={(0.75 + 0.06 * sn(t * 0.5)) * o} /></g>
  <path d="M-8 0 Q 0 -14 8 0" fill="none" stroke={ink} strokeWidth={4} /><path d="M-30 10 H 30 L 24 40 H -24 Z" fill="#B88A3A" stroke={ink} strokeWidth={3.5} />
  <path d="M-20 10 Q -34 -40 -12 -100 H 12 Q 34 -40 20 10 Z" fill="#FFF2C8" opacity={0.75} stroke={ink} strokeWidth={3} />
  <path d={`M0 -30 q ${-8 + 2 * sn(t * 0.7)} -18 0 -34 q ${8 + 2 * sn(t * 0.9)} 16 0 34`} fill="#FFB040" stroke="#E07020" strokeWidth={2} /></g>;
export const Letter: React.FC<{ s?: number; open?: number; text?: string }> = ({ s = 1, open = 0, text }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  {open < 0.5 ? <g><rect x={-90} y={-56} width={180} height={112} fill="#F2EADA" stroke={ink} strokeWidth={4} /><path d="M-90 -56 L 0 6 L 90 -56" fill="none" stroke="#C8B898" strokeWidth={3} /><rect x={50} y={-48} width={30} height={36} fill="#C8503A" stroke={ink} strokeWidth={2} /></g>
    : <g><rect x={-110} y={-140} width={220} height={280} fill="#F6F0E0" stroke={ink} strokeWidth={4} />{[-100, -76, -52, -28, -4, 20, 44].map((y) => <path key={y} d={`M-84 ${y} H ${y > 30 ? 20 : 84}`} stroke="#8A8AA0" strokeWidth={4} opacity={0.7} />)}
      {text && <text x={0} y={100} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#3A3A4A">{text}</text>}</g>}</g>;
export const Bicycle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
  <circle cx={-110} cy={-80} r={78} strokeWidth={8} /><circle cx={110} cy={-80} r={78} strokeWidth={8} /><path d="M-110 -80 L -20 -80 L 50 -190 L -60 -190 Z M 50 -190 L 110 -80 M -60 -190 L -70 -220 M 40 -210 L 70 -230" stroke="#2E3A5A" strokeWidth={10} />
  <rect x={60} y={-250} width={90} height={60} fill="#7A5A3A" stroke={ink} strokeWidth={4} /></g>;
// a horse (side view, facing right) pulling a cart; (0,0) = ground under the horse
export const HorseCart: React.FC<{ x: number; y: number; t: number; s?: number; children?: React.ReactNode; reins?: V2 }> = ({ x, y, t, s = 1, children, reins = [-365, -475] }) => {
  const ph = t * 0.16, bob = 5 * Math.abs(sn(ph)), wr = t * 2.2, hd = 8 * sn(ph * 2);
  // walking legs: upper joint, knee/hock, hoof; k swings the leg
  const leg = (lx: number, top: number, k: number, hind: boolean, far: boolean, key: number) => { const kx = lx + (hind ? -18 : 10) + 18 * k, hx = lx + 34 * k, lift = Math.max(0, k) * 22;
    const c = far ? "#6E4526" : "#8A5A34";
    return <g key={key}><path d={`M${lx} ${top} Q ${lx + 6} ${(top - 130) / 2} ${kx} -120 L ${hx} ${-14 - lift}`} fill="none" stroke={ink} strokeWidth={30} /><path d={`M${lx} ${top} Q ${lx + 6} ${(top - 130) / 2} ${kx} -120 L ${hx} ${-14 - lift}`} fill="none" stroke={c} strokeWidth={21} />
      <path d={`M${hx - 15} ${-22 - lift} h 32 l 4 22 h -40 Z`} transform={`translate(0 ${0})`} fill="#2A201A" stroke={ink} strokeWidth={4} /></g>; };
  const sw = sn(ph);
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* far legs */}
    {leg(150, -250, -sw, false, true, 0)}{leg(-130, -260, sw, true, true, 1)}
    {/* the cart: plank box on a big iron-tyred wheel, a bench across it */}
    <g transform="translate(-560 0)">
      <rect x={-250} y={-290} width={470} height={130} rx={6} fill="#9A6A3A" stroke={ink} strokeWidth={6} />
      {[-250, -205, -160].map((yy) => <path key={yy} d={`M-244 ${yy} H 214`} stroke="#6E4626" strokeWidth={4} />)}
      {[-160, 0, 150].map((xx) => <path key={xx} d={`M${xx} -288 V -162`} stroke="#6E4626" strokeWidth={6} />)}
      <rect x={190} y={-340} width={34} height={180} rx={4} fill="#8A5A30" stroke={ink} strokeWidth={5} />
      <rect x={-200} y={-318} width={330} height={26} rx={5} fill="#7A4E2A" stroke={ink} strokeWidth={5} />
      <path d="M-180 -292 V -250 M 110 -292 V -250" stroke="#5A3A20" strokeWidth={10} />
      {children}
      <g transform="translate(-40 -125)"><circle r={125} fill="none" stroke={ink} strokeWidth={22} /><circle r={125} fill="none" stroke="#4A4A4E" strokeWidth={12} /><circle r={112} fill="none" stroke="#7A5232" strokeWidth={8} />
        {Array.from({ length: 10 }).map((_, i) => { const an = (i * 36 + wr) * Math.PI / 180; return <path key={i} d={`M${18 * Math.cos(an)} ${18 * Math.sin(an)} L ${110 * Math.cos(an)} ${110 * Math.sin(an)}`} stroke="#7A5232" strokeWidth={9} />; })}
        <circle r={24} fill="#5A3A22" stroke={ink} strokeWidth={5} /><circle r={8} fill="#3A3A3E" /></g>
    </g>
    {/* the horse */}
    <g transform={`translate(0 ${-bob})`}>
      <path d={`M-205 -330 Q -262 ${-300 + 6 * sw} ${-246 + 10 * sw} -180`} fill="none" stroke={ink} strokeWidth={34} /><path d={`M-205 -330 Q -262 ${-300 + 6 * sw} ${-246 + 10 * sw} -180`} fill="none" stroke="#3A2418" strokeWidth={24} />
      <path d="M-210 -300 Q -214 -392 -120 -398 Q 10 -380 130 -405 Q 205 -405 220 -322 Q 222 -252 172 -236 L -150 -236 Q -212 -240 -210 -300 Z" fill="#8A5A34" stroke={ink} strokeWidth={6} />
      <g transform={`rotate(${hd} 190 -390)`}>
        <path d="M118 -398 Q 170 -472 226 -548 L 292 -522 Q 262 -440 218 -322 Z" fill="#8A5A34" stroke={ink} strokeWidth={6} />
        <path d="M226 -552 Q 250 -590 284 -576 L 362 -486 Q 372 -458 344 -452 Q 322 -450 292 -470 L 246 -500 Z" fill="#8A5A34" stroke={ink} strokeWidth={6} />
        <path d="M238 -566 l 4 -42 l 22 32 Z" fill="#7A4E2C" stroke={ink} strokeWidth={5} />
        <path d="M122 -404 Q 176 -486 232 -560" fill="none" stroke="#2E1C12" strokeWidth={22} />
        <circle cx={272} cy={-528} r={7} fill={ink} /><circle cx={346} cy={-470} r={4} fill={ink} />
        {/* bridle */}
        <path d="M262 -560 L 300 -470 M 252 -520 L 340 -500" stroke="#2A1A10" strokeWidth={7} fill="none" /><circle cx={330} cy={-468} r={7} fill="#C8B070" stroke={ink} strokeWidth={3} />
        {/* collar */}
        <path d="M168 -462 Q 248 -440 236 -330" fill="none" stroke={ink} strokeWidth={34} /><path d="M168 -462 Q 248 -440 236 -330" fill="none" stroke="#3A2418" strokeWidth={24} /><path d="M176 -450 Q 236 -432 228 -350" fill="none" stroke="#C8A060" strokeWidth={5} />
      </g>
      {/* saddle pad + belly band */}
      <path d="M-40 -398 Q 20 -406 70 -400 L 66 -372 Q 16 -376 -36 -370 Z" fill="#3A2418" stroke={ink} strokeWidth={4} /><path d="M20 -380 V -238" stroke="#3A2418" strokeWidth={14} />
    </g>
    {/* near legs in front of the body */}
    {leg(176, -250, sw, false, false, 2)}{leg(-150, -260, -sw, true, false, 3)}
    {/* shaft along the near flank to the collar, and the reins from the bit back to the driver's hands */}
    <path d={`M-340 -230 L 210 ${-356 - bob}`} stroke={ink} strokeWidth={18} /><path d={`M-340 -230 L 210 ${-356 - bob}`} stroke="#9A6A3A" strokeWidth={11} />
    <path d={`M${reins[0]} ${reins[1]} Q -40 ${-372 - bob + 10 * sw} ${330} ${-470 - bob}`} fill="none" stroke="#2A1A10" strokeWidth={6} />
  </g>; };
export const Lamb: React.FC<{ x: number; y: number; t: number; s?: number; flip?: boolean }> = ({ x, y, t, s = 1, flip }) => { const wag = 10 * sn(t * 0.5);
  return <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-50, -24, 34, 58].map((lx, i) => <path key={i} d={`M${lx} -60 V 0`} stroke="#3A3030" strokeWidth={12} />)}
    <path d={`M80 -110 q ${20 + wag} -6 ${24 + wag} 10`} stroke="#F4F1EA" strokeWidth={16} /><path d={`M80 -110 q ${20 + wag} -6 ${24 + wag} 10`} stroke={ink} strokeWidth={3} fill="none" />
    <path d="M-80 -90 Q -90 -150 -40 -150 Q -10 -170 20 -150 Q 60 -164 84 -130 Q 100 -90 70 -66 Q 30 -50 -10 -60 Q -60 -50 -80 -90 Z" fill="#F7F4EC" stroke={ink} strokeWidth={5} />
    <g transform="translate(-90 -140) rotate(-10)"><ellipse rx={36} ry={30} fill="#3A3030" stroke={ink} strokeWidth={4} /><ellipse cx={-10} cy={-30} rx={22} ry={14} fill="#F7F4EC" stroke={ink} strokeWidth={3} /><circle cx={-12} cy={-2} r={5} fill="#fff" /><path d="M24 -20 l 26 -6 l -8 16 Z" fill="#3A3030" stroke={ink} strokeWidth={3} /></g></g>; };
// a milk bottle with a teat (hand-held: (0,0) = the grip)
export const Bottle: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><rect x={-24} y={-40} width={48} height={80} rx={12} fill="#F4F6F8" stroke={ink} strokeWidth={3.5} opacity={0.95} /><rect x={-20} y={-6} width={40} height={42} rx={10} fill="#FBFAF4" /><path d="M-12 -40 Q -12 -72 0 -74 Q 12 -72 12 -40" fill="#C8784A" stroke={ink} strokeWidth={3} /></g>;
// the big amber DAYS counter
export const DaysCounter: React.FC<{ n: number; pop?: number; o?: number; x?: number; y?: number }> = ({ n, pop = 0, o = 1, x = 840, y = 470 }) => n <= 0 ? null : <g opacity={o} transform={`translate(${x} ${y}) scale(${1 + 0.28 * pop})`}>
  <text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={SH.amber} stroke="#0B1528" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke fill">{n}</text>
  <text x={0} y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} letterSpacing={10} fill="#FFFFFF" stroke="#0B1528" strokeWidth={8} strokeLinejoin="round" paintOrder="stroke fill">{n === 1 ? "DAY" : "DAYS"}</text></g>;
export const Rain: React.FC<{ t: number; n?: number; k?: number }> = ({ t, n = 90, k = 1 }) => <g opacity={0.55}>{Array.from({ length: n }).map((_, i) => { const x = ((i * 137) % 1500) - 200, y = ((t * (26 + (i % 5) * 4) * k + i * 211) % 2200) - 200;
  return <path key={i} d={`M${x} ${y} l -10 46`} stroke="#DCE6F0" strokeWidth={3} />; })}</g>;
export const Steam: React.FC<{ x: number; y: number; t: number; s?: number; o?: number }> = ({ x, y, t, s = 1, o = 1 }) => <g opacity={o}>{Array.from({ length: 8 }).map((_, i) => { const q = fr(i / 8 + t / 300);
  return <circle key={i} cx={x + 140 * q * s + 30 * sn(q * 5 + i)} cy={y - 420 * q * s} r={(60 + 140 * q) * s} fill="#F2F2F4" opacity={0.75 * (1 - q)} />; })}</g>;
export const Dust: React.FC<{ t: number; k: number; y0?: number }> = ({ t, k, y0 = 300 }) => k <= 0 ? null : <g>{Array.from({ length: 40 }).map((_, i) => { const x = (i * 271) % 1080, y = y0 + ((t * (2 + (i % 3)) + i * 97) % 1400);
  return <circle key={i} cx={x + 6 * sn(t * 0.05 + i)} cy={y} r={2 + (i % 3)} fill="#E8D8B8" opacity={0.6 * k} />; })}</g>;

// ---------- sets (each: world x -300..1400, ground at G) ----------
// 1940 city at night seen through a kitchen window; the room dark, the table where they hide
export const CityRoom: React.FC<{ G: number; t: number; id: string }> = ({ G, t, id }) => <g strokeLinejoin="round">
  <rect x={-900} y={-600} width={3100} height={G + 600} fill="#2A2E44" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-900 + i * 110} -600 V ${G}`} stroke="#323650" strokeWidth={8} />)}
  <svg x={180} y={260} width={720} height={720} viewBox="180 260 720 720" overflow="hidden">
    <defs><linearGradient id={`${id}cs`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1226" /><stop offset="0.7" stopColor="#3A2A3A" /><stop offset="1" stopColor="#B8583A" /></linearGradient></defs>
    <rect x={180} y={260} width={720} height={720} fill={`url(#${id}cs)`} /><Searchlights t={t} y={980} />
    <SmokeCols t={t} y={900} id={id} xs={[300, 780]} h={500} c="#1A1A24" />
    <path d="M180 980 V 820 H 240 V 760 H 300 V 840 H 360 V 700 L 400 660 L 440 700 V 820 H 520 V 780 H 600 V 860 H 660 V 720 H 700 V 690 H 720 V 720 H 760 V 820 H 840 V 760 H 900 V 980 Z" fill="#14141E" />
    {[[260, 800], [420, 740], [560, 820], [740, 760], [820, 840]].map(([wx, wy], i) => <rect key={i} x={wx} y={wy} width={14} height={18} fill="#FFB050" opacity={0.4 + 0.3 * sn(t * 0.2 + i)} />)}
    <Shelling t={t} y={900} id={`${id}sh`} n={3} x0={260} x1={820} /></svg>
  <rect x={180} y={260} width={720} height={720} fill="none" stroke="#4A4040" strokeWidth={22} /><path d="M540 260 V 980 M 180 620 H 900" stroke="#4A4040" strokeWidth={12} />
  <path d="M190 270 L 890 970 M 890 270 L 190 970" stroke="#E8E0C8" strokeWidth={10} opacity={0.5} />{/* tape across the glass */}
  <rect x={-900} y={G} width={3100} height={900} fill="#3A3436" />
  {/* the table */}
  <rect x={120} y={G - 400} width={760} height={34} fill="#6A4A30" stroke={ink} strokeWidth={6} />  {[150, 820].map((lx) => <rect key={lx} x={lx} y={G - 366} width={30} height={366} fill="#5A3E28" stroke={ink} strokeWidth={5} />)}
  <rect x={160} y={G - 440} width={60} height={40} fill="#C8A070" stroke={ink} strokeWidth={4} />
</g>;
// the station platform: brick wall, a clock, the steam train on the left
export const Station: React.FC<{ G: number; t: number; id: string }> = ({ G, t, id }) => <g strokeLinejoin="round">
  <rect x={-900} y={-600} width={3100} height={G + 600} fill="#B86A4A" />{Array.from({ length: 60 }).map((_, i) => <path key={i} d={`M-900 ${-600 + i * 46} H 2200`} stroke="#A05A3E" strokeWidth={4} />)}
  <rect x={-900} y={-600} width={3100} height={400} fill="#5A6A7A" /><path d="M-900 -200 H 2200" stroke={ink} strokeWidth={6} />
  {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={-300 + i * 340} y={-200} width={26} height={G + 200} fill="#3A4A3A" stroke={ink} strokeWidth={4} /></g>)}
  <g transform="translate(700 200)"><circle r={90} fill="#F4F1EA" stroke={ink} strokeWidth={8} /><path d="M0 0 V -60 M 0 0 L 40 20" stroke={ink} strokeWidth={8} strokeLinecap="round" /><path d="M0 -90 V -140" stroke={ink} strokeWidth={8} /></g>
  <rect x={420} y={520} width={420} height={110} fill="#2E3A5A" stroke={ink} strokeWidth={6} /><text x={630} y={592} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#F4F1EA">TRAINS</text>
  {/* the train on the left */}
  <rect x={-900} y={G - 760} width={1000} height={700} rx={20} fill="#2E4A3A" stroke={ink} strokeWidth={8} />
  {[-760, -480, -200].map((wx) => <rect key={wx} x={wx} y={G - 680} width={200} height={200} rx={16} fill="#E8D8A8" stroke={ink} strokeWidth={6} />)}
  <rect x={-900} y={G - 120} width={1000} height={60} fill="#1E2A22" />
  <Steam x={-100} y={G - 400} t={t} s={1.2} o={0.9} />
  <rect x={-900} y={G} width={3100} height={900} fill="#8A8A86" /><rect x={-900} y={G} width={3100} height={18} fill="#E8D040" />
</g>;
// the train window from inside: the platform slides away to the right (sl = 0..1)
export const TrainWin: React.FC<{ t: number; sl: number; children?: React.ReactNode }> = ({ t, sl, children }) => <g strokeLinejoin="round">
  <rect x={-900} y={-600} width={3100} height={3200} fill="#2E4A3A" />
  <svg x={160} y={420} width={760} height={760} viewBox="160 420 760 760" overflow="hidden">
    <rect x={160} y={420} width={760} height={760} fill="#B8C8D8" />
    <g transform={`translate(${-500 * sl} 0)`}><rect x={-600} y={420} width={2400} height={760} fill="#B86A4A" />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M-600 ${440 + i * 40} H 1800`} stroke="#A05A3E" strokeWidth={3} />)}
      <rect x={-600} y={1060} width={2400} height={120} fill="#8A8A86" /><rect x={-600} y={1060} width={2400} height={12} fill="#E8D040" />{children}</g>
    <Steam x={200} y={640} t={t} s={0.8} o={0.35} /></svg>
  <rect x={160} y={420} width={760} height={760} rx={30} fill="none" stroke="#1E3026" strokeWidth={40} /><rect x={160} y={420} width={760} height={760} rx={30} fill="none" stroke={ink} strokeWidth={6} />
  <rect x={-900} y={1240} width={3100} height={900} fill="#5A3A2A" /><rect x={-900} y={1230} width={3100} height={30} fill="#7A5A3A" stroke={ink} strokeWidth={4} />
</g>;
// the farmyard: grey stone farmhouse, barn, fence, mud and puddles; rain optional; day/dusk/rain/sun
type Sky = "rain" | "sun" | "dusk" | "morning";
const SKY: Record<Sky, [string, string]> = { rain: ["#6A7684", "#A8B2BC"], sun: ["#8CC4EA", "#E0F0F6"], dusk: ["#E0906A", "#F4D0A0"], morning: ["#A8B4C0", "#E8E4D8"] };
export const Farm: React.FC<{ G: number; t: number; id: string; sky?: Sky; rain?: number; gate?: boolean }> = ({ G, t, id, sky = "sun", rain = 0, gate }) => { const c = SKY[sky];
  return <g strokeLinejoin="round">
    <defs><linearGradient id={`${id}fs`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect x={-900} y={-900} width={3100} height={G + 900} fill={`url(#${id}fs)`} />
    {sky === "sun" && <g transform="translate(860 240)"><Glow id={`${id}su`} r={500} c="#FFF2C0" o={0.6} /></g>}
    <path d={`M-900 ${G - 420} Q -200 ${G - 560} 400 ${G - 460} T 2200 ${G - 480} V ${G} H -900 Z`} fill={sky === "rain" ? "#6A8A6A" : sky === "dusk" ? "#8A9A5A" : "#7AAA5A"} />
    <path d={`M-900 ${G - 330} Q 0 ${G - 420} 700 ${G - 340} T 2200 ${G - 360} V ${G} H -900 Z`} fill={sky === "rain" ? "#5A7A5A" : "#6A9A4A"} />
    {/* the farmhouse */}
    <g transform={`translate(560 ${G - 260})`}><rect x={-260} y={-440} width={520} height={440} fill="#9A948A" stroke={ink} strokeWidth={6} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-260 ${-400 + i * 48} H 260`} stroke="#8A847A" strokeWidth={3} />)}
      <path d="M-300 -440 L 0 -640 L 300 -440 Z" fill="#5A4A44" stroke={ink} strokeWidth={6} /><rect x={140} y={-640} width={50} height={120} fill="#7A6A60" stroke={ink} strokeWidth={5} />
      {[[-170, -340], [100, -340]].map(([wx, wy], i) => <rect key={i} x={wx} y={wy} width={90} height={100} fill={sky === "dusk" ? "#FFC070" : "#3A4A5A"} stroke={ink} strokeWidth={5} />)}
      <rect x={-50} y={-190} width={100} height={190} fill="#4A3A2A" stroke={ink} strokeWidth={5} /></g>
    {/* the barn on the left */}
    <g transform={`translate(-60 ${G - 240})`}><rect x={-240} y={-360} width={420} height={360} fill="#8A3A2A" stroke={ink} strokeWidth={6} /><path d="M-270 -360 L -30 -520 L 210 -360 Z" fill="#5A3A30" stroke={ink} strokeWidth={6} />
      <rect x={-110} y={-240} width={160} height={240} fill="#5A2A1E" stroke={ink} strokeWidth={5} /><path d="M-110 -240 L 50 0 M 50 -240 L -110 0" stroke="#7A3A2A" strokeWidth={6} /></g>
    {/* fence */}
    <g stroke="#7A5A3A" strokeWidth={12}>{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-300 + i * 180} ${G - 120} V ${G - 260}`} />)}<path d={`M-300 ${G - 230} H 1400 M -300 ${G - 170} H 1400`} /></g>
    {gate && <g transform={`translate(380 ${G - 120})`} stroke="#6A4A2A" strokeWidth={10}><path d="M0 0 V -170 H 220 V 0 M 0 -170 L 220 0 M 0 -85 H 220" fill="none" /></g>}
    <rect x={-900} y={G - 120} width={3100} height={1100} fill={sky === "rain" ? "#6A5A44" : "#8A7A54"} />
    {[[140, G + 60, 160], [760, G + 140, 200], [420, G + 300, 120]].map(([px, py, w], i) => <ellipse key={i} cx={px} cy={py} rx={w} ry={22} fill={sky === "rain" ? "#8A98A8" : "#A0905E"} opacity={0.8} />)}
    {rain > 0 && <Rain t={t} k={rain} />}</g>; };
// a bare small bedroom with an iron bed (Bed from plane-sets is drawn by the shot) and a window
export const Room: React.FC<{ G: number; t: number; night?: number; id: string; view?: React.ReactNode; letters?: number }> = ({ G, t, night = 0, id, view, letters = 0 }) => <g strokeLinejoin="round">
  <rect x={-900} y={-600} width={3100} height={G + 600} fill={night ? "#3A3E58" : "#D8C8A8"} />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-900 + i * 110} -600 V ${G}`} stroke={night ? "#42466A" : "#CBB896"} strokeWidth={6} />)}
  <svg x={560} y={360} width={340} height={420} viewBox="560 360 340 420" overflow="hidden"><rect x={560} y={360} width={340} height={420} fill={night ? "#0C1428" : "#B8D4E8"} />
    {night ? <g><Moon x={820} y={440} r={30} /><path d="M560 780 V 700 Q 640 660 720 690 T 900 680 V 780 Z" fill="#1A2234" />{view}</g> : <g><path d="M560 780 V 690 Q 660 650 760 680 T 900 670 V 780 Z" fill="#7AAA5A" />{view}</g>}</svg>
  <rect x={560} y={360} width={340} height={420} fill="none" stroke="#F2EEE4" strokeWidth={16} /><rect x={560} y={360} width={340} height={420} fill="none" stroke={ink} strokeWidth={4} /><path d="M730 360 V 780 M 560 570 H 900" stroke="#F2EEE4" strokeWidth={10} />
  {letters > 0 && Array.from({ length: Math.min(8, letters) }).map((_, i) => <g key={i} transform={`translate(${-150 + (i % 4) * 150} ${300 + Math.floor(i / 4) * 210}) rotate(${(i * 37) % 11 - 5})`}><rect x={-56} y={-74} width={112} height={148} fill={i === Math.min(8, letters) - 1 ? "#E8DCC0" : "#F6F0E0"} stroke={ink} strokeWidth={3.5} />
    {[-50, -34, -18, -2, 14].map((y) => <path key={y} d={`M-40 ${y} H 40`} stroke="#8A8AA0" strokeWidth={3} opacity={0.7} />)}<circle cx={0} cy={-70} r={6} fill="#C8503A" stroke={ink} strokeWidth={2} /></g>)}
  <rect x={-900} y={G} width={3100} height={900} fill={night ? "#2A2630" : "#9A7A54"} />{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${-900 + i * 140} ${G} L ${-1100 + i * 170} ${G + 700}`} stroke="#000" strokeWidth={3} opacity={0.15} />)}
  <path d={`M-900 ${G} H 2200`} stroke={ink} strokeWidth={5} />
  {night > 0 && <rect x={-900} y={-600} width={3100} height={3200} fill="#0A1030" opacity={0.25 * night} />}
</g>;
// the 1940 farm kitchen: a stone hearth with a fire, a table
export const Hearth: React.FC<{ G: number; t: number; id: string; night?: boolean }> = ({ G, t, id, night }) => <g strokeLinejoin="round">
  <rect x={-900} y={-600} width={3100} height={G + 600} fill={night ? "#5A4A44" : "#C8B08A"} />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-900 + i * 110} -600 V ${G}`} stroke={night ? "#524440" : "#BCA47E"} strokeWidth={6} />)}
  <rect x={-900} y={160} width={3100} height={36} fill="#6A4A30" stroke={ink} strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={-120 + i * 110} cy={150} rx={30} ry={10} fill="#E8E0D0" stroke={ink} strokeWidth={3} />)}
  <g transform={`translate(880 ${G})`}><rect x={-260} y={-640} width={520} height={640} fill="#9A948A" stroke={ink} strokeWidth={6} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-260 ${-600 + i * 90} H 260`} stroke="#8A847A" strokeWidth={4} />)}
    <rect x={-160} y={-360} width={320} height={360} fill="#2A1A14" stroke={ink} strokeWidth={6} /><rect x={-300} y={-680} width={600} height={50} fill="#6A4A30" stroke={ink} strokeWidth={5} />
    <g transform="translate(0 -60)"><Glow id={`${id}fi`} r={700} c="#FF9A40" o={0.75 + 0.1 * sn(t * 0.4)} /></g>
    {[[-60, 1], [0, 1.3], [60, 0.9]].map(([fx, k], i) => <path key={i} d={`M${fx - 40} -20 Q ${fx - 30 + 8 * sn(t * 0.5 + i)} ${-120 * (k as number)} ${fx} ${-170 * (k as number) - 14 * sn(t * 0.6 + i)} Q ${fx + 30} ${-100 * (k as number)} ${fx + 40} -20 Z`} fill={i === 1 ? "#FFD060" : "#FF8A30"} stroke="#D05A20" strokeWidth={3} />)}
    <path d="M-100 -20 L 100 -40 M -90 -40 L 90 -14" stroke="#3A2418" strokeWidth={22} strokeLinecap="round" /></g>
  <rect x={-900} y={G} width={3100} height={900} fill="#7A6A5A" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-900 + i * 240} ${G} V ${G + 900}`} stroke="#6A5A4A" strokeWidth={6} />)}
  <path d={`M-900 ${G} H 2200`} stroke={ink} strokeWidth={5} />
</g>;
export const Table: React.FC<{ x: number; G: number; w?: number; h?: number }> = ({ x, G, w = 560, h = 330 }) => <g strokeLinejoin="round"><rect x={x - w / 2} y={G - h} width={w} height={30} fill="#8A6038" stroke={ink} strokeWidth={5} />
  {[x - w / 2 + 20, x + w / 2 - 50].map((lx) => <rect key={lx} x={lx} y={G - h + 30} width={30} height={h - 30} fill="#6A4628" stroke={ink} strokeWidth={4} />)}</g>;
// the barn inside: planks, hay, a lamp-lit doorway
export const Barn: React.FC<{ G: number; t: number; id: string }> = ({ G, t, id }) => <g strokeLinejoin="round">
  <rect x={-900} y={-600} width={3100} height={G + 600} fill="#7A4A30" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-900 + i * 100} -600 V ${G}`} stroke="#6A3E26" strokeWidth={8} />)}
  <path d="M-900 200 H 2200 M -900 230 H 2200" stroke="#5A3420" strokeWidth={14} /><g transform="translate(900 420)"><Glow id={`${id}bl`} r={800} c="#FFE0A0" o={0.5} /></g>
  <rect x={760} y={260} width={300} height={360} fill="#FFE8B0" stroke={ink} strokeWidth={6} /><path d="M760 440 H 1060 M 910 260 V 620" stroke="#7A4A30" strokeWidth={10} />
  <rect x={-900} y={G} width={3100} height={900} fill="#C8A060" />{Array.from({ length: 50 }).map((_, i) => <path key={i} d={`M${(i * 173) % 2200 - 600} ${G + ((i * 61) % 300)} l ${30 + (i % 3) * 10} -12`} stroke="#E8C880" strokeWidth={4} />)}
  <path d={`M-900 ${G} H 2200`} stroke={ink} strokeWidth={5} /></g>;
// the cellar: stone vault, a hanging lamp
export const Cellar: React.FC<{ G: number; t: number; id: string; shake?: number }> = ({ G, t, id, shake = 0 }) => <g strokeLinejoin="round" transform={`translate(${3 * shake * sn(t * 2.1)} ${2 * shake * sn(t * 2.7)})`}>
  <rect x={-900} y={-600} width={3100} height={G + 600} fill="#3E3834" />{Array.from({ length: 16 }).map((_, r) => Array.from({ length: 14 }).map((_, c) => <rect key={`${r}-${c}`} x={-300 + c * 130 + (r % 2) * 65} y={-200 + r * 100} width={124} height={94} rx={14} fill="#4E4640" stroke="#2E2824" strokeWidth={4} />))}
  <path d="M-900 -100 Q 540 -500 2000 -100 V -600 H -900 Z" fill="#2A2420" />
  {[[120, G - 120], [940, G - 160]].map(([bx, by], i) => <g key={i}><rect x={bx - 70} y={by - 70} width={140} height={70} fill="#6A5038" stroke={ink} strokeWidth={4} /><rect x={bx - 60} y={by - 150} width={120} height={80} fill="#7A5A3A" stroke={ink} strokeWidth={4} /></g>)}
  <rect x={-900} y={G} width={3100} height={900} fill="#2E2A26" /><path d={`M-900 ${G} H 2200`} stroke={ink} strokeWidth={5} /></g>;
// the lane with hedges (for the cart; scrolls by k)
export const Lane: React.FC<{ G: number; t: number; id: string; k: number }> = ({ G, t, id, k }) => <g strokeLinejoin="round">
  <defs><linearGradient id={`${id}ls`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CC4EA" /><stop offset="1" stopColor="#EAF4F0" /></linearGradient></defs>
  <rect x={-900} y={-900} width={3100} height={G + 900} fill={`url(#${id}ls)`} />{[[200, 300], [720, 200]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx - 40 * k} ${cy})`}><ellipse rx={130} ry={40} fill="#FFFFFF" opacity={0.85} /><ellipse cx={60} cy={-20} rx={80} ry={40} fill="#FFFFFF" opacity={0.85} /></g>)}
  <g transform={`translate(${-300 * k} 0)`}><path d={`M-900 ${G - 520} Q -100 ${G - 640} 600 ${G - 540} T 2400 ${G - 560} V ${G} H -900 Z`} fill="#8ABA6A" />
    {Array.from({ length: 10 }).map((_, i) => <g key={i} transform={`translate(${-500 + i * 300} ${G - 520 - (i % 3) * 20})`}><path d="M0 0 V -80" stroke="#5A4434" strokeWidth={14} /><circle cy={-130} r={70 + (i % 3) * 14} fill="#5A9A4A" stroke={ink} strokeWidth={4} /></g>)}</g>
  <g transform={`translate(${-900 * k} 0)`}>{Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-600 + i * 260} cy={G - 330} rx={170} ry={110} fill="#4E8A3E" stroke={ink} strokeWidth={4} />)}</g>
  <rect x={-900} y={G - 260} width={3100} height={1200} fill="#B8A070" /><path d={`M-900 ${G - 260} H 2200`} stroke={ink} strokeWidth={4} />
  <g transform={`translate(${(-1600 * k) % 400} 0)`}>{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={-600 + i * 400} cy={G + 60 + (i % 2) * 80} rx={40} ry={8} fill="#A08A5A" />)}</g></g>;
export { sm };
