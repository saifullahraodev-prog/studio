// Day 5 ("SCARS") cast on Day 1's Stick figure.
// Grandpa = the white hero at four ages (boy 1956, young worker 1971, father 1979-95, old man now). His LEFT/front hand
// carries the burn from 1971 on (scar prop on Stick). Everyone else is gray.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Look, walk } from "./people";
import { Stick } from "./day01-cast";
import { runCycle } from "./day04-cast";
import { Newborn, Bundle, Bouquet, FamilyPhoto, HandSmoke, Phone, Umbrella } from "./day05-props";

type Pt = [number, number];
type Arm = [Pt, Pt];
const HERO = { skin: "#ffffff", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" };
/** Grandpa at four ages. */
export const GP_BOY: Look = { ...HERO, hair: "#8c939a", style: "messy" };                       // 1956, age 10 (draw at s ~0.68)
export const GP_YOUNG: Look = { ...HERO, hair: "#8c939a", style: "short", bottom: "#d4d8dc" };   // 1971, worker (cap)
export const GP_FATHER: Look = { ...HERO, hair: "#9aa0a6", style: "short" };                     // 1979-1995
export const GP_OLD: Look = { ...HERO, hair: "#d4d8dc", style: "grey", top: "#e8eaec" };         // now (cardigan, glasses)
/** The gray world. */
export const TEEN: Look = { skin: "#b0b5ba", hair: "#3a3f45", style: "messy", top: "#5c6268", bottom: "#3f454b", shoe: "#8d939a" };
export const MOTHER56: Look = { skin: "#a9aeb3", hair: "#4a4f55", style: "short", top: "#6b7178", bottom: "#4a4f55", shoe: "#5c6268" };
export const WIFE: Look = { skin: "#b8bdc2", hair: "#4a4f55", style: "short", top: "#7a828a", bottom: "#5c6268", shoe: "#6b7178" };
export const WIFE_OLD: Look = { ...WIFE, hair: "#c4c9ce" };
export const DAUGHTER: Look = { skin: "#b8bdc2", hair: "#3a3f45", style: "short", top: "#c9cdd1", bottom: "#c9cdd1", shoe: "#c9cdd1" };
export const KIDGIRL: Look = { skin: "#b8bdc2", hair: "#3a3f45", style: "short", top: "#8d939a", bottom: "#6b7178", shoe: "#7a8086" };
export const FRIEND: Look = { skin: "#9aa0a6", hair: "#3a3f45", style: "short", top: "#5c6268", bottom: "#3f454b", shoe: "#6b7178" };
export const WORKERS: Look[] = [
  { skin: "#a3a9ae", hair: "#4a4f55", style: "short", top: "#6b7178", bottom: "#3f454b", shoe: "#5c6268" },
  { skin: "#9aa0a6", hair: "#6b7178", style: "messy", top: "#5c6268", bottom: "#33383d", shoe: "#6b7178" },
  { skin: "#8f969c", hair: "#3a3f45", style: "short", top: "#4a5057", bottom: "#33383d", shoe: "#5c6268" },
];
/** Long hair path for the women (behind the head, to the shoulders). */
export const HAIR_LONG = "M-44,-436 C-48,-482 -12,-494 18,-488 C40,-484 52,-470 50,-458 C34,-468 12,-470 -2,-464 C-18,-456 -28,-440 -30,-410 C-32,-392 -36,-380 -44,-372 C-52,-392 -50,-414 -44,-436 Z";

/** Old Grandpa: cardigan, glasses, a slight stoop. Pass Stick pose props. */
export const Grandpa: React.FC<Omit<React.ComponentProps<typeof Stick>, "look"> & { stoop?: number }> = ({ stoop = 6, lean = 0, ...p }) => (
  <Stick look={GP_OLD} cardigan glasses scar={1} lean={lean + stoop} {...p} />
);

/* ---------- poses ---------- */
const CARRY_SHOULDER: { armF: Arm; armB: Arm } = { armF: [[30, -350], [40, -420]], armB: [[-20, -360], [-10, -430]] };
const HOLD_UP: { armF: Arm; armB: Arm } = { armF: [[40, -420], [56, -500]], armB: [[20, -424], [36, -504]] };
const HUG: { armF: Arm; armB: Arm } = { armF: [[56, -330], [96, -350]], armB: [[50, -338], [92, -362]] };
const LOOK_HAND: Arm = [[46, -320], [72, -380]];
/** Sitting on the floor, knees up: hips on the ground, feet flat in front. */
export const SITFLOOR = { B: [[70, -300], [136, -190]] as [Pt, Pt], F: [[82, -304], [150, -192]] as [Pt, Pt], off: 190 };

/** Fireman's carry: the friend lies across the carrier's shoulders, belly on the shoulder, head and arms hanging down
 *  behind, legs hanging down in front. Draw it as the carrier's holdB (carrier local units): it sits behind his head
 *  and his front arm, which hooks over the friend's legs (use CARRY_ARM). */
export const FriendCarry: React.FC<{ droop?: number; ph?: number }> = ({ droop = 1, ph }) => {
  // ph = the carrier's walk phase: the limp arms swing a beat behind each step (pendulum), the head nods after them,
  // the lower legs bounce on the footfall. No ph = still (cast sheet).
  const on = ph !== undefined, w = on ? ph! * Math.PI * 2 : 0;
  const swA = on ? 22 * Math.sin(w - 0.9) : 0, swB = on ? 18 * Math.sin(w - 1.3) : 0;     // arm swing (local units, along the drop)
  const nod = on ? 5 * Math.sin(w - 1.6) : 0, kick = on ? 6 * Math.abs(Math.sin(w * 0.5)) : 0;
  return (
    <g transform="translate(-6 -404) rotate(-90)">
      <Stick x={0} y={214} look={FRIEND} eye="shut" lean={-38 * droop} tilt={-30 * droop + nod} footRoll
        legsCustom={{ F: [[6, -104], [-92 - kick, -96 + kick]], B: [[-2, -110], [-100 - kick * 0.7, -106 + kick * 0.7]], off: 0 }}
        armF={[[-70, -400 + swA * 0.4], [-140, -436 + swA]]} armB={[[-74, -392 + swB * 0.4], [-146, -420 + swB]]} />
    </g>
  );
};
/** The carrier's front arm hooked over the friend's thighs, hand holding them on. */
export const CARRY_ARM: [[number, number], [number, number]] = [[62, -352], [86, -414]];

/* ---------- cast sheet ---------- */
export const D5CS_W = 2780, D5CS_H = 1820;
export const Day05CastSheet: React.FC = () => {
  const cell = (col: number, row: number, label: string, el: React.ReactNode, sub?: string) => {
    const x = 30 + col * 340, y = 90 + row * 880;
    return (
      <g key={`${col}-${row}`}>
        <rect x={x} y={y} width={310} height={700} rx={16} fill="#2a2e33" />
        <g transform={`translate(${x + 155} ${y + 650})`}>{el}</g>
        <text x={x + 155} y={y + 744} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ddd">{label}</text>
        {sub && <text x={x + 155} y={y + 776} textAnchor="middle" fontFamily={BOLD} fontWeight={600} fontSize={19} fill="#999">{sub}</text>}
      </g>
    );
  };
  const w = walk(1.1, 1.0);
  const r = runCycle(0.3, 0.9);
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D5CS_W} ${D5CS_H}`} width="100%" height="100%">
        <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 5 · SCARS · Step 3 · the cast (Grandpa = white hero at 4 ages · everyone else gray)</text>
        {/* row 1: Grandpa through the years */}
        {cell(0, 0, "NOW · Grandpa", <Grandpa x={-30} y={0} s={1.15} eye="soft" brow={0.4} />, "cardigan, glasses, scarred hand")}
        {cell(1, 0, "NOW · sits on the floor", <Grandpa x={-90} y={0} s={1.05} stoop={4} legsCustom={SITFLOOR} eye="soft" armF={[[50, -300], [96, -250]]} />, "the reply")}
        {cell(2, 0, "1956 · the boy (10)", <g><Stick x={-20} y={0} s={0.72} look={GP_BOY} eye="wide" brow={1} armF={[[50, -320], [100, -300]]} /></g>, "grabs his mother in the river")}
        {cell(3, 0, "1971 · young worker", <Stick x={-10} y={0} s={1.15} look={GP_YOUNG} cap legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} brow={-1} />, "runs back into the fire")}
        {cell(4, 0, "1971 · carries his friend", <Stick x={0} y={0} s={1.0} look={GP_YOUNG} cap lean={14} eye="down" brow={1} legsCustom={w.legs} armF={CARRY_ARM} armB={[[-6, -330], [10, -280]]} holdB={<FriendCarry />} />, "over his shoulder")}
        {cell(5, 0, "1971 · the burn", <g><Stick x={-20} y={0} s={1.1} look={GP_YOUNG} cap lean={20} eye="wide" brow={1} armF={LOOK_HAND} scar={2} holdF={<HandSmoke x={LOOK_HAND[1][0]} y={LOOK_HAND[1][1] - 12} s={0.45} f={12} />} /></g>, "looks at his smoking hand")}
        {cell(6, 0, "1979 · father, flood", <Stick x={-20} y={0} s={1.15} look={GP_FATHER} eye="wide" brow={1} scar={1} {...HOLD_UP} holdF={<Newborn x={50} y={-530} s={0.42} />} />, "lifts the baby above the water")}
        {cell(7, 0, "1980 · bandaged hand", <Stick x={-10} y={0} s={1.15} look={GP_FATHER} eye="down" brow={0.6} wrap armF={[[20, -300], [30, -226]]} />, "work queue in the snow")}
        {/* row 2: the gray world */}
        {cell(0, 1, "the teen (now)", <Stick x={-80} y={0} s={1.15} look={TEEN} hood legsCustom={SITFLOOR} eye="down" brow={1} armF={[[50, -300], [90, -250]]} holdF={<Phone x={96} y={-262} s={0.5} r={-20} />} />, "\"YOUR LIFE WAS EASY.\"")}
        {cell(1, 1, "1956 · his mother", <Stick x={-10} y={0} s={1.1} look={MOTHER56} shawl="#5c6268" skirt="#5c6268" eye="soft" brow={1} armB={[[-20, -300], [-30, -230]]} holdB={<Bundle x={-34} y={-200} s={0.55} />} />, "shawl, the bundle")}
        {cell(2, 1, "mother + boy · the hug", <g><Stick x={40} y={0} s={1.05} flip look={MOTHER56} shawl="#5c6268" skirt="#5c6268" eye="shut" brow={1} lean={-10} {...HUG} /><Stick x={-40} y={0} s={0.72} look={GP_BOY} eye="soft" tilt={-8} /></g>, "on the far bank")}
        {cell(3, 1, "1971 · his friend", <Stick x={-10} y={0} s={1.15} look={FRIEND} cap eye="soft" />, "the man he carries out")}
        {cell(4, 1, "1979 · his wife", <Stick x={-10} y={0} s={1.15} look={WIFE} hairD={HAIR_LONG} skirt="#6b7178" eye="soft" brow={1} />, "flood · roof")}
        {cell(5, 1, "1995 · daughter, bride", <g><Stick x={40} y={0} s={1.0} look={DAUGHTER} hairD={HAIR_LONG} veil skirt="#d8dcdf" eye="soft" holdF={<Bouquet x={28} y={-220} s={0.7} />} armF={[[40, -300], [26, -226]]} /><Stick x={-60} y={0} s={1.05} look={GP_FATHER} eye="soft" brow={1} armF={[[40, -300], [80, -270]]} scar={1} /></g>, "he walks her down the aisle")}
        {cell(6, 1, "2009 · alone at the grave", <Stick x={-20} y={0} s={1.15} look={{ ...GP_OLD, top: "#3a3f45", bottom: "#2a2e33", shoe: "#2a2e33" }} eye="down" brow={1} lean={8} armF={[[30, -300], [20, -340]]} holdF={<Umbrella x={20} y={-340} s={0.55} />} />, "black coat, umbrella")}
        {cell(7, 1, "workers · extras", <g>{WORKERS.map((L, i) => <Stick key={i} x={-80 + i * 80} y={0} s={0.8} look={L} cap={i !== 1} dim={0.92} eye={i === 1 ? "soft" : "open"} flip={i === 2} />)}</g>, "fire, queue, gate")}
      </svg>
    </AbsoluteFill>
  );
};
/** Faces close: the expressions that carry the story. */
export const D5CF_W = 1960, D5CF_H = 460;
export const Day05CastFaces: React.FC = () => {
  const face = (i: number, label: string, el: React.ReactNode) => (
    <g key={i}>
      <rect x={20 + i * 320} y={20} width={300} height={360} rx={14} fill="#2a2e33" />
      <svg x={20 + i * 320} y={20} width={300} height={360} viewBox="-150 -560 300 360">{el}</svg>
      <text x={170 + i * 320} y={420} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ddd">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D5CF_W} ${D5CF_H}`} width="100%" height="100%">
        {face(0, "Grandpa · hears it", <Grandpa x={-20} y={0} eye="soft" brow={0.4} stoop={0} />)}
        {face(1, "Grandpa · gentle", <Grandpa x={-20} y={0} eye="shut" stoop={0} />)}
        {face(2, "teen · hurt", <Stick x={-20} y={0} look={TEEN} hood eye="down" brow={1} tear={0.4} />)}
        {face(3, "teen · sees the scar", <Stick x={-20} y={0} look={TEEN} hood eye="wide" brow={1} />)}
        {face(4, "1971 · resolve", <Stick x={-20} y={0} look={GP_YOUNG} cap brow={-1} />)}
        {face(5, "1979 · dawn, the photo", <Stick x={-20} y={0} look={GP_FATHER} eye="down" brow={1} tear={0.5} />)}
      </svg>
    </AbsoluteFill>
  );
};
export const _d5c = { FamilyPhoto, KIDGIRL, WIFE_OLD };
