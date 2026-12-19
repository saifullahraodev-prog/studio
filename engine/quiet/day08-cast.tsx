// Day 8 ("ONE MORE") cast. He is the only WHITE figure and the only bare head on the battlefield, so he is found at once.
// Everyone else is a step of gray; the enemy is a near-black shape in smoke (no face, flag or nationality).
// Head details (moustache, bruises, captain's bars) use <OnHead>, which follows the Stick's lean + tilt.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, Bubble, H, W } from "./kit";
import { ink, Contact } from "./day01-sets";
import { Stick, StickProps } from "./day01-cast";
import { BLOOD, BloodHand, HEAD_WRAP, HELMET, LegEnd, LimbWrap, MedicBag, Muzzle, RifleH, ShellBurst } from "./day08-props";
import { BaseLight8, F_BASE, F_FIELD, FieldLight8, SetBattlefield, SetCliffBottom } from "./day08-sets";
import { HeroRimLight, WallCastShadow } from "./lighting";

type P = [number, number]; type Arm = [P, P]; type Look = StickProps["look"];
export type Legs = { F: Arm; B: Arm; off: number };

/* ---------- looks ---------- */
export const DOSS: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#b4b9bd", bottom: "#8f9499", shoe: "#4a4f54" };
export const DOSS_CIVIL: Look = { ...DOSS, top: "#f1f3f4", bottom: "#70757a", shoe: "#5c6166" };
const sol = (skin: string, top: string, bottom: string, hair = "#4b5156"): Look => ({ skin, hair, style: "bald", top, bottom, shoe: "#2f3337" });
export const SOLDIERS: Look[] = [sol("#a4aaaf", "#6e747a", "#565b61"), sol("#969ca2", "#656b71", "#4e5358"), sol("#b2b7bb", "#757b81", "#5c6167")];
export const BIG8: Look = { ...sol("#8f959b", "#5f656b", "#494e53"), hair: "#2a2e33", style: "short" };      // the one with the moustache: beats him, later saved by him
export const THIN8: Look = { ...SOLDIERS[0], hair: "#3a3f44", style: "messy" };
export const SHORT8: Look = { ...SOLDIERS[1], hair: "#5c6166", style: "short" };
export const CAPTAIN: Look = { ...sol("#c6cacd", "#7f858a", "#666b71", "#5c6368") };
export const OFFICER: Look = { skin: "#bcc1c5", hair: "#5c6166", style: "short", top: "#5c6268", bottom: "#4a4f54", shoe: "#2a2e33" };
export const ENEMY: Look = { skin: "#17191b", hair: "#17191b", style: "bald", top: "#17191b", bottom: "#17191b", shoe: "#17191b" };
export const BIG_S = 1.1, THIN_S = 1.03, SHORT_S = 0.94;

/* ---------- head details ---------- */
type At = { x: number; y: number; s?: number; flip?: boolean; lean?: number; tilt?: number; off?: number };
export const OnBody: React.FC<At & { children: React.ReactNode }> = ({ x, y, s = 1, flip, lean = 0, off = 0, children }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(0 ${off}) rotate(${lean} 0 -214)`}>{children}</g>;
export const OnHead: React.FC<At & { children: React.ReactNode }> = (p) => <OnBody {...p}><g transform={`rotate(${p.tilt ?? 0} 4 -400)`}>{p.children}</g></OnBody>;
export const Stache: React.FC = () => <path d="M20,-424 Q30,-434 37,-427 Q44,-433 51,-423 Q44,-417 37,-421 Q29,-415 20,-424 Z" fill="#1d2023" stroke="#121416" strokeWidth={2.5} strokeLinejoin="round" />;
/** the morning after: a dark swelling round one eye, a cut with a little red, a mark on the jaw */
export const Bruises: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}><ellipse cx={24} cy={-441} rx={14} ry={13} fill="#a3a8b0" /><path d="M16,-444 L32,-444" stroke="#121416" strokeWidth={4.5} strokeLinecap="round" /><path d="M10,-464 L24,-470" stroke={BLOOD} strokeWidth={5} strokeLinecap="round" /><ellipse cx={8} cy={-412} rx={9} ry={6} fill="#8a909a" opacity={0.6} /><path d="M38,-420 q6,4 10,1" stroke={BLOOD} strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
/** two captain's bars on the helmet front */
export const Bars: React.FC = () => <g transform="rotate(8 34 -490)">{[22, 34].map((x) => <rect key={x} x={x} y={-499} width={7} height={19} rx={1.5} fill="#f1f3f4" stroke="#121416" strokeWidth={2.5} />)}</g>;
/** mud and soot smears for the battlefield */
export const Dirt: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={0.5 * o} stroke="#767c82" strokeLinecap="round" fill="none"><path d="M-28,-440 L-12,-452 M-22,-430 L-8,-440" strokeWidth={5} /><path d="M6,-408 L20,-412" strokeWidth={6} /><path d="M-4,-474 l0.1,0 M-16,-418 l0.1,0 M30,-416 l0.1,0" strokeWidth={5} /></g>;

/* ---------- figures ---------- */
type Fig = Omit<StickProps, "look"> & { look?: Look };
export const Medic: React.FC<Fig & { bag?: boolean; swing?: number; blood?: number; dirt?: number; bruised?: number; f?: number }> = ({ bag = true, swing = 0, blood = 0, dirt = 0, bruised = 0, f = 0, look = DOSS, ...p }) => {
  const at: At = { x: p.x, y: p.y, s: p.s, flip: p.flip, lean: p.lean, tilt: p.tilt, off: p.legsCustom?.off ?? 0 };
  const aF: Arm = p.armF ?? [[6, -290], [8, -212]], aB: Arm = p.armB ?? [[-6, -290], [-4, -212]];
  return <g><Stick {...p} armF={aF} armB={aB} look={look} holdB={<>{p.holdB}{blood > 0 && <BloodHand x={aB[1][0]} y={aB[1][1]} k={blood * 0.9} f={f + 11} />}</>} holdM={<>{bag && <MedicBag swing={swing} flip={p.flip} />}{p.holdM}</>} />
    {dirt > 0 && <OnHead {...at}><Dirt o={dirt} /></OnHead>}{bruised > 0 && <OnHead {...at}><Bruises o={bruised} /></OnHead>}
    {blood > 0 && <OnBody {...at}><BloodHand x={aF[1][0]} y={aF[1][1]} k={blood} f={f} /></OnBody>}</g>;
};
export const HOLD_F: Arm = [[34, -300], [64, -318]], HOLD_B: Arm = [[46, -312], [132, -330]];
export const Soldier: React.FC<Fig & { look: Look; rifle?: boolean; stache?: boolean; bars?: boolean; helmet?: boolean }> = ({ rifle = true, stache, bars, helmet = true, ...p }) => {
  const at: At = { x: p.x, y: p.y, s: p.s, flip: p.flip, lean: p.lean, tilt: p.tilt, off: p.legsCustom?.off ?? 0 };
  const look = helmet ? { ...p.look, hair: p.look === CAPTAIN ? "#5c6368" : "#4b5156" } : p.look;
  return <g><Stick armF={rifle ? HOLD_F : undefined} armB={rifle ? HOLD_B : undefined} holdF={rifle ? <RifleH x={64} y={-318} r={-7} /> : undefined} hairD={helmet ? HELMET : undefined} {...p} look={look} />{(stache || bars) && <OnHead {...at}>{stache && <Stache />}{bars && <Bars />}</OnHead>}</g>;
};
/** the captain sitting on the ground, one leg ending at the knee (covered and bandaged). (x, y) = ground under the hip. */
export const SIT_OFF = 190;
export const CaptainDown: React.FC<Omit<Fig, "look">> = (p) => {
  const leg: Arm = [[60, -300], [100, -SIT_OFF]], s = p.s ?? 1;
  return <g><Soldier {...p} look={CAPTAIN} bars rifle={false} legsCustom={{ F: leg, B: leg, off: SIT_OFF }} />
    <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s}) translate(0 ${SIT_OFF})`}><LegEnd a={[2, -210]} b={[90, -203]} col={CAPTAIN.bottom} /></g></g>;
};

/* ---------- light on figures ---------- */
export type Rig8 = { key: P; color: string };
export const RIG8 = { field: { key: [860, 1250], color: "#ffe9cd" }, edge: { key: [-20, 940], color: "#ffe9cd" }, base: { key: [980, 860], color: "#e6effa" }, drill: { key: [110, 560], color: "#fff0d6" }, sign: { key: [898, 1294], color: "#ffe0b0" }, barr: { key: [715, 1010], color: "#c3d4ee" } } satisfies Record<string, Rig8>;
/** shadow falling AWAY from the light + rim on the lit side + bloom. feet = ground point. */
export const Lit8: React.FC<{ rig: keyof typeof RIG8; id: string; feet: P; rim?: number; bloom?: number; shadow?: number; children: React.ReactNode }> = ({ rig, id, feet, rim = 0.5, bloom = 0.45, shadow = 0.42, children }) => {
  const R = RIG8[rig];
  return <g>
    {shadow > 0 && <><Contact x={feet[0]} y={feet[1] + 2} w={120} o={0.4} /><WallCastShadow id={`s${id}`} render={() => children} light={[2 * feet[0] - R.key[0], R.key[1]]} anchor={feet} mode="floor" distance={0} opacity={shadow} blur={6} /></>}
    <HeroRimLight id={`r${id}`} color={R.color} dir={[R.key[0] - feet[0], R.key[1] - (feet[1] - 300)]} strength={rim} width={5} ink={4}>{children}</HeroRimLight>
    {bloom > 0 && <><defs><filter id={`b${id}`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation={9} result="a" /><feGaussianBlur in="SourceGraphic" stdDeviation={26} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="a" /></feMerge></filter></defs><g style={{ mixBlendMode: "screen" }} opacity={bloom} filter={`url(#b${id})`}>{children}</g></>}
  </g>;
};

/* ---------- sheet ---------- */
export const D8CS_W = 2480, D8CS_H = 1560;
const Name: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <text x={x} y={y} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#e3e6e8">{t}</text>;
export const Day08CastSheet: React.FC = () => {
  const A = 690, B = 1440;
  return <AbsoluteFill style={{ background: "#33373b" }}><svg viewBox={`0 0 ${D8CS_W} ${D8CS_H}`} width="100%" height="100%">
    <text x={40} y={58} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1f3f4">Day 8 · ONE MORE · cast</text>
    {[A, B].map((F) => <g key={F}><rect x={30} y={F - 590} width={2420} height={640} rx={14} fill="#63686d" /><rect x={30} y={F} width={2420} height={50} fill="#4a4f54" /></g>)}
    <Medic x={150} y={A} look={DOSS_CIVIL} bag={false} brow={0.2} /><Name x={150} y={A + 90} t="HIM · signs up" />
    <Medic x={430} y={A} bag={false} brow={0.7} eye="down" bruised={1} /><Name x={430} y={A + 90} t="after the beating" />
    <Medic x={730} y={A} brow={0.3} /><Name x={710} y={A + 90} t="the medic" />
    <Medic x={1010} y={A} brow={0.9} dirt={1} blood={1} f={14} armF={[[44, -292], [86, -316]]} armB={[[30, -306], [104, -350]]} tilt={6} /><Name x={1020} y={A + 90} t="at the end: dirt, blood" />
    <Soldier x={1370} y={A} look={BIG8} s={BIG_S} helmet={false} rifle={false} stache brow={-0.9} armF={[[34, -306], [58, -356]]} armB={[[40, -316], [76, -366]]} /><Name x={1370} y={A + 90} t="BIG (moustache)" />
    <Soldier x={1620} y={A} look={THIN8} s={THIN_S} helmet={false} rifle={false} brow={-0.7} /><Name x={1620} y={A + 90} t="THIN" />
    <Soldier x={1850} y={A} look={SHORT8} s={SHORT_S} helmet={false} rifle={false} brow={-0.7} /><Name x={1850} y={A + 90} t="SHORT" />
    <Stick x={2180} y={A} look={OFFICER} hairD="M-48,-456 L-26,-500 Q10,-512 56,-480 L52,-460 Q4,-470 -48,-456 Z" brow={-0.4} armF={[[40, -300], [88, -318]]} armB={[[46, -340], [84, -404]]} holdM={<g transform="translate(96 -322) rotate(-90)"><RifleH /></g>} /><Name x={2190} y={A + 90} t="OFFICER · offers the rifle" />
    <Soldier x={150} y={B} look={SOLDIERS[0]} /><Soldier x={470} y={B} look={SOLDIERS[1]} s={1.04} /><Name x={330} y={B + 90} t="SOLDIERS" />
    <Soldier x={830} y={B} look={BIG8} s={BIG_S} stache /><Name x={860} y={B + 90} t="BIG, same man, in battle" />
    <g transform={`translate(1530 ${B - 22}) rotate(-90)`}><Stick x={0} y={0} look={{ ...SOLDIERS[2], hair: "#eceff1" }} hairD={HEAD_WRAP} eye="shut" brow={0.8} /><LimbWrap a={[5, -168]} b={[5, -112]} /></g><Name x={1290} y={B + 90} t="WOUNDED" />
    <Soldier x={1650} y={B} look={CAPTAIN} bars rifle={false} brow={-0.3} /><Name x={1650} y={B + 90} t="CAPTAIN, before" />
    <CaptainDown x={1840} y={B} brow={0.8} lean={-12} armF={[[-30, -290], [-62, -206]]} armB={[[30, -300], [62, -250]]} /><Name x={1890} y={B + 90} t="CAPTAIN, after" />
    <g opacity={0.92}><defs><filter id="enb"><feGaussianBlur stdDeviation={2.6} /></filter></defs><g filter="url(#enb)"><g style={{ filter: "brightness(0.3)" }}><Soldier x={2150} y={B} look={ENEMY} helmet={false} /></g></g><ellipse cx={2150} cy={B - 50} rx={150} ry={40} fill="#85898c" opacity={0.6} style={{ filter: "blur(22px)" }} /><Muzzle x={2352} y={B - 336} r={-7} s={0.9} /></g><Name x={2200} y={B + 90} t="ENEMY · a shape in smoke" />
  </svg></AbsoluteFill>;
};

/** look tests inside the sets: 0 = battlefield, 1 = the bottom of the cliff */
export const Day08LitTest: React.FC<{ i: number }> = ({ i }) => {
  const F = F_FIELD + 70, G = F_BASE + 80;
  const run: Legs = { F: [[62, -150], [78, -42]], B: [[-34, -112], [-104, -60]], off: 0 }, step: Legs = { F: [[40, -116], [70, 0]], B: [[-30, -112], [-66, -8]], off: 0 };
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    {i === 0 ? <g><SetBattlefield f={30} id="lt0" /><ShellBurst x={930} y={F_FIELD - 40} t={0.3} s={0.9} />
      <Lit8 rig="field" id="a" feet={[150, F - 60]} bloom={0.15}><Soldier x={150} y={F - 60} look={SOLDIERS[1]} s={0.92} lean={14} tilt={-8} legsCustom={step} /></Lit8>
      <Lit8 rig="field" id="b" feet={[800, F - 50]} bloom={0.15}><Soldier x={800} y={F - 50} look={BIG8} s={0.98} stache lean={12} tilt={-8} legsCustom={step} /></Lit8>
      <Lit8 rig="field" id="h" feet={[470, F + 80]} bloom={0.42}><Medic x={470} y={F + 80} s={1.08} lean={14} tilt={-6} brow={0.7} eye="wide" swing={18} dirt={0.8} legsCustom={{ F: [[44, -118], [58, 0]], B: [[-30, -112], [-70, -10]], off: 0 }} armF={[[40, -300], [84, -342]]} armB={[[-44, -300], [-66, -236]]} /></Lit8>
      <FieldLight8 f={30} /><Bubble x={60} y={880} w={330} lines={["MEDIC!"]} tail={[190, 1090]} fs={64} /></g>
      : <g><SetCliffBottom f={30} id="lt1" />
        <Lit8 rig="base" id="c" feet={[430, G]} bloom={0.2}><CaptainDown x={430} y={G} brow={0.9} tilt={-6} lean={14} armF={[[64, -304], [137, -306]]} armB={[[70, -328], [136, -322]]} /></Lit8>
        <Lit8 rig="base" id="h" feet={[740, G + 8]} bloom={0.42}><Medic x={740} y={G + 8} flip brow={1} eye="soft" tilt={-4} lean={14} dirt={1} blood={0.85} f={20} legsCustom={{ F: [[60, -300], [100, -SIT_OFF]], B: [[48, -304], [78, -SIT_OFF]], off: SIT_OFF }} armF={[[66, -302], [140, -304]]} armB={[[70, -330], [134, -324]]} /></Lit8>
        <BaseLight8 /></g>}
  </svg></AbsoluteFill>;
};
