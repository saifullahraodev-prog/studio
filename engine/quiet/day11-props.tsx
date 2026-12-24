// Day 11 ("COME HOME") props for parts 1-6. Real scale: 1 m ~ 280 px at s = 1 (a person ~490 px). Origins noted per prop.
// Colour: the letter is warm cream paper (the one soft warm thing he holds); the ultrasound is black and gray; red only for blood.
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { BOLD, rng } from "./kit";
import { ink } from "./day01-sets";
import { Stick } from "./day01-cast";
import { HELMET, RifleH, Muzzle, ShellBurst } from "./day08-props";
import { MGTower } from "./day11-sets";

export const { fontFamily: HAND } = loadCaveat("normal", { weights: ["600"], subsets: ["latin"] });
type P = [number, number]; type Look = React.ComponentProps<typeof Stick>["look"];
const INK = "#121416", PAPER = "#f3ead8", PAPER_D = "#d9ccb2", PEN = "#2b3a5c";
export const LETTER_LINE = "You're going to be a dad.";

/* ---------- the envelope (~16 x 11 cm = 45 x 31 px) ---------- */
/** origin = its centre. open 0..1 = the flap torn open (and the photo's corner showing at 1) */
export const Envelope: React.FC<{ x?: number; y?: number; r?: number; s?: number; open?: number; worn?: boolean; peek?: boolean }> = ({ x = 0, y = 0, r = 0, s = 1, open = 0, worn, peek = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-23} y={-15.5} width={46} height={31} rx={1.5} fill={worn ? "#e2d6bd" : PAPER} {...ink(1.6)} />
    {open < 0.5 ? <path d="M-23,-15.5 L0,2 L23,-15.5" fill="none" stroke={PAPER_D} strokeWidth={1.4} />
      : <g><path d="M-23,-15.5 L-14,-17 L-8,-15 L-2,-18 L5,-15.5 L12,-17.5 L23,-15.5" fill="none" stroke={INK} strokeWidth={1.2} />{peek && <rect x={-17} y={-21} width={22} height={14} fill="#16181b" stroke="#e8e8e8" strokeWidth={1.4} transform="rotate(-8)" />}</g>}
    <path d="M-23,15.5 L-4,0 M23,15.5 L4,0" stroke={PAPER_D} strokeWidth={1} />
    {/* her writing on the front + a stamp */}
    <text x={-2} y={7} textAnchor="middle" fontFamily={HAND} fontWeight={600} fontSize={6.4} fill={PEN} transform="rotate(-3)">From your wife</text>
    <rect x={13} y={-12} width={7} height={8} fill="#9aa3ad" stroke="#59616a" strokeWidth={0.6} />
    {worn && <g stroke="#b9ab90" strokeWidth={0.8} fill="none"><path d="M-23,0 L23,1" /><path d="M-2,-15.5 L-1,15.5" /></g>}
  </g>
);
/* ---------- the letter (A5-ish sheet ~15 x 21 cm = 42 x 59 px) ---------- */
/** origin = its centre. Shown big in the insert shot; `line` = 0..1 how much of the key line is visible (writes on). */
export const Letter: React.FC<{ x?: number; y?: number; r?: number; s?: number; line?: number }> = ({ x = 0, y = 0, r = 0, s = 1, line = 1 }) => {
  const scrib = (y0: number, w: number) => `M-17,${y0} q2,-1.2 4,0 t4,0 t4,0 t4,0 t4,0 t4,0 t4,0`.slice(0, 8 + Math.round(w * 40));
  const n = Math.round(LETTER_LINE.length * Math.max(0, Math.min(1, line)));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-21,-29.5 L21,-29.5 L21,29.5 L-21,29.5 Z" fill={PAPER} {...ink(1.4)} />
      <path d="M-21,-10 L21,-10.6 M-21,10 L21,9.4" stroke={PAPER_D} strokeWidth={0.7} />
      {/* faint ruled lines and a few lines of her writing above the key line */}
      {[-24, -20.5, -17, -13.5].map((yy, i) => <path key={yy} d={scrib(yy, [1, 0.85, 0.95, 0.6][i])} stroke={PEN} strokeWidth={0.65} fill="none" opacity={0.75} />)}
      <text x={0} y={2} textAnchor="middle" fontFamily={HAND} fontWeight={600} fontSize={4.9} fill={PEN}>{LETTER_LINE.slice(0, n)}</text>
      {[13, 17.5].map((yy) => <path key={yy} d={scrib(yy, 0.7)} stroke={PEN} strokeWidth={0.65} fill="none" opacity={0.75} />)}
      <path d="M6,24 q2,-3 4,0 q2,3 4,0" stroke={PEN} strokeWidth={0.7} fill="none" opacity={0.75} />
    </g>
  );
};
/* ---------- the ultrasound print (~9 x 7 cm = 25 x 20 px) ---------- */
/** origin = its centre. worn = creased and bent from 7 months in his chest pocket */
export const Ultrasound: React.FC<{ x?: number; y?: number; r?: number; s?: number; worn?: boolean }> = ({ x = 0, y = 0, r = 0, s = 1, worn }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-12.5} y={-10} width={25} height={20} rx={0.8} fill={worn ? "#ece9e2" : "#f7f7f5"} {...ink(1)} />
    <rect x={-11} y={-8.5} width={22} height={15} fill="#0c0d0f" />
    {/* the scan fan, the soft gray womb, and the tiny curled baby (head, body, a little arm) */}
    <path d="M0,-8 L-9.5,4.5 Q0,8 9.5,4.5 Z" fill="#25272b" />
    <ellipse cx={0.5} cy={0} rx={6.2} ry={4.3} fill="#4a4d52" />
    <ellipse cx={0.5} cy={0.2} rx={4.4} ry={3} fill="#111214" />
    <circle cx={-1.6} cy={-0.6} r={1.6} fill="#c9ccd0" /><path d="M-0.4,0.4 Q2,-0.6 3.2,0.9 Q2.6,2.4 0.2,2 Z" fill="#b5b9be" /><path d="M0.4,1 L1.2,2.1" stroke="#c9ccd0" strokeWidth={0.5} />
    <path d="M-10,-7.2 L-7,-7.2 M7,-7.2 L10,-7.2" stroke="#7d8288" strokeWidth={0.4} />
    <rect x={-11} y={7.2} width={8} height={1.2} fill="#c3c6ca" /><rect x={4} y={7.2} width={7} height={1.2} fill="#c3c6ca" />
    {worn && <g stroke="#9a9a96" strokeWidth={0.5} fill="none" opacity={0.85}><path d="M-12.5,1 L12.5,-0.5" /><path d="M1,-10 L-0.5,10" /><path d="M8,-10 L12.5,-6" /></g>}
  </g>
);

/* ---------- rifle states (Day 8 rifle, 1.1 m, pointing right, origin = the grip) ---------- */
/** fire = muzzle flash + a brass case flying out; empty = bolt locked back, a puff of nothing (for the *click*) */
export const Rifle11: React.FC<{ x?: number; y?: number; r?: number; s?: number; fire?: number; empty?: boolean; mag?: boolean }> = ({ x = 0, y = 0, r = 0, s = 1, fire = 0, empty, mag = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {mag && <path d="M18,-9 L40,-9 L44,22 Q36,30 26,26 Z" fill="#2c3034" {...ink(3)} />}
    <RifleH />
    {empty && <g><rect x={6} y={-30} width={22} height={9} rx={2} fill="#1c1f22" {...ink(2)} /><path d="M-4,-32 L-18,-42" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>}
    {fire > 0 && <g><Muzzle x={206} y={-13} r={0} k={fire} s={0.9} /><g transform={`translate(${30 + 22 * fire} ${-34 - 30 * fire}) rotate(${fire * 300})`}><rect x={-4} y={-2} width={9} height={4} rx={1} fill="#d6a640" stroke={INK} strokeWidth={1} /></g></g>}
  </g>
);
/** a spare magazine, ~20 cm. Origin = its top centre */
export const Magazine: React.FC<{ x?: number; y?: number; r?: number; s?: number }> = ({ x = 0, y = 0, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-11,0 L11,0 L15,52 Q4,60 -7,56 Z" fill="#2c3034" {...ink(3)} /><path d="M-7,4 L7,4" stroke="#d6a640" strokeWidth={4} /><path d="M-6,20 L9,20 M-5,34 L11,34" stroke="#454a4f" strokeWidth={2} /></g>
);
/* ---------- the grenade (~13 cm = 36 px tall) ---------- */
/** origin = its centre. pin = still in; lever = the spoon flies off (0..1) once thrown */
export const Grenade: React.FC<{ x?: number; y?: number; r?: number; s?: number; pin?: boolean; lever?: number }> = ({ x = 0, y = 0, r = 0, s = 1, pin = true, lever = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={12} ry={15} fill="#4c5446" {...ink(2.6)} />
    {[-6, 0, 6, 12].map((yy) => <path key={yy} d={`M-11,${yy + 1} Q0,${yy + 4} 11,${yy + 1}`} stroke="#2d3329" strokeWidth={1.6} fill="none" />)}
    <path d="M-4,-11 L4,-11" stroke="#2d3329" strokeWidth={1.6} /><path d="M0,-11 L0,15" stroke="#2d3329" strokeWidth={1.4} opacity={0.6} />
    <rect x={-5} y={-17} width={10} height={7} rx={1.5} fill="#5d6157" {...ink(2)} />
    <g transform={`translate(${lever * 26} ${-lever * 34}) rotate(${lever * 220} 4 -15)`}><path d="M4,-17 Q14,-16 13,0 L10,0 Q11,-12 3,-13 Z" fill="#6a6e64" {...ink(1.6)} /></g>
    {pin && <g><circle cx={-10} cy={-15} r={5} fill="none" stroke={INK} strokeWidth={3} /><circle cx={-10} cy={-15} r={5} fill="none" stroke="#b9bcbf" strokeWidth={1.6} /></g>}
  </g>
);
/** the pin + ring pulled out, in his fingers. origin = the ring centre */
export const GrenadePin: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={5} fill="none" stroke={INK} strokeWidth={3} /><circle r={5} fill="none" stroke="#b9bcbf" strokeWidth={1.6} /><path d="M4,3 L12,10" stroke={INK} strokeWidth={2.6} /><path d="M4,3 L12,10" stroke="#b9bcbf" strokeWidth={1.2} /></g>
);
/** the photo tucked in his chest pocket, a corner showing. Origin = the Stick frame (put inside holdM) */
export const PocketPhoto: React.FC<{ show?: number }> = ({ show = 1 }) => (
  <g><path d="M8,-352 L30,-352 L30,-330 Q19,-326 8,-330 Z" fill="#555b52" {...ink(2.4)} /><path d="M8,-352 L30,-352 L30,-344 L8,-344 Z" fill="#4a4f47" {...ink(1.6)} />
    {show > 0 && <g transform={`translate(19 ${-352 - 5 * show}) rotate(-6)`}><rect x={-7} y={-3} width={14} height={8} fill="#f2f2ef" stroke={INK} strokeWidth={1} /><rect x={-6} y={-2} width={12} height={4} fill="#0c0d0f" /></g>}</g>
);

/* ---------- board ---------- */
export const D11PB_W = 2400, D11PB_H = 1600;
const HERO11: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#8d9287", bottom: "#71766e", shoe: "#3e4143" };
const Cell: React.FC<{ x: number; y: number; w?: number; name: string; bg?: string; children: React.ReactNode }> = ({ x, y, w = 370, name, bg = "#5a5f64", children }) => <g transform={`translate(${x} ${y})`}><svg width={w} height={400}><rect width={w} height={400} rx={14} fill={bg} />{children}</svg><text x={w / 2} y={436} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">{name}</text></g>;
export const Day11PropsBoard: React.FC = () => {
  const F = 1440;
  return (
    <AbsoluteFill style={{ background: "#33373b" }}><svg viewBox={`0 0 ${D11PB_W} ${D11PB_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      <text x={40} y={58} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1f3f4">Day 11 · COME HOME · props (top: each one, enlarged · bottom: real size, in his hands)</text>
      <Cell x={40} y={90} name="Envelope: sealed · opened"><Envelope x={105} y={200} s={3.4} r={-6} /><Envelope x={275} y={210} s={3.4} r={5} open={1} /></Cell>
      <Cell x={430} y={90} name="Her letter (the key line)" bg="#4a4e53"><Letter x={185} y={200} s={6.2} r={-3} /></Cell>
      <Cell x={820} y={90} name="Ultrasound: new · worn" bg="#4a4e53"><Ultrasound x={105} y={200} s={5.8} r={-5} /><Ultrasound x={272} y={205} s={5.8} r={6} worn /></Cell>
      <Cell x={1210} y={90} name="Rifle: firing · empty"><Rifle11 x={130} y={140} s={0.95} fire={1} /><Rifle11 x={130} y={300} s={0.95} empty mag={false} /><Magazine x={300} y={330} r={70} s={1} /></Cell>
      <Cell x={1600} y={90} name="Grenade: pin in · pin out"><Grenade x={110} y={210} s={4.2} /><Grenade x={270} y={230} s={4.2} pin={false} lever={0.6} /><GrenadePin x={250} y={95} s={3} /></Cell>
      <Cell x={1990} y={90} name="MG tower: firing · destroyed" bg="#2f3540"><MGTower x={100} y={385} s={0.2} f={31} aim={[-200, 420]} /><MGTower x={280} y={385} s={0.2} ruined /><ShellBurst x={280} y={385} t={0.45} s={0.3} seed={3} /></Cell>
      {/* bottom: real size at s = 1 */}
      <rect x={40} y={590} width={2320} height={900} rx={14} fill="#5a5f64" /><rect x={40} y={F} width={2320} height={50} fill="#43474c" />
      <g><Stick x={260} y={F} look={HERO11} hairD={HELMET} armF={[[30, -306], [52, -330]]} armB={[[40, -314], [64, -336]]} holdF={<Letter x={58} y={-338} s={1} />} eye="open" brow={0.6} holdM={<PocketPhoto show={0} />} />
        <text x={260} y={1530} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Reading the letter</text></g>
      <g><Stick x={640} y={F} look={HERO11} hairD={HELMET} armF={[[30, -300], [56, -326]]} armB={[[40, -310], [58, -328]]} holdF={<Ultrasound x={58} y={-334} s={1} r={-8} />} eye="open" holdM={<PocketPhoto show={0} />} />
        <text x={640} y={1530} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">The photo in his palm</text></g>
      <g><Stick x={1040} y={F} look={HERO11} hairD={HELMET} armF={[[34, -300], [64, -318]]} armB={[[46, -312], [132, -330]]} holdF={<Rifle11 x={64} y={-318} r={-7} fire={1} />} brow={-0.6} holdM={<PocketPhoto />} />
        <text x={1080} y={1530} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Firing (photo in his pocket)</text></g>
      <g><Stick x={1520} y={F} look={HERO11} hairD={HELMET} armF={[[-10, -330], [-30, -420]]} armB={[[40, -300], [60, -280]]} holdF={<Grenade x={-30} y={-428} s={1} pin={false} />} brow={-0.6} holdM={<PocketPhoto />} />
        <text x={1520} y={1530} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Grenade, about to throw</text></g>
      <g><MGTower x={2140} y={F} s={0.5} f={31} aim={[1830, F - 300]} /><text x={2050} y={1530} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Tower vs a man (~3.9 m platform)</text>
        <Stick x={1860} y={F} look={HERO11} hairD={HELMET} s={0.5} /></g>
    </svg></AbsoluteFill>
  );
};
