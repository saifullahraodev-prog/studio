// Day 18 ("NOT ONE ARROW") cast. GREEN only on the village scarf (Scarf18). Side view = Stick (faces +x); front view = StickFront.
//   OLD18      the old man: the plain white hero, grey sides + a short grey beard, an oatmeal tunic, brown trousers, sandals,
//              light leather armour (until he drops it). OLDYOUNG18 = the flashback (dark hair + dark beard, no armour).
//   BOY18      about 13 (s 0.8): a too-big iron helmet that slips, the big round shield, a ragged tunic, the green scarf.
//   GENERAL18  s 1.08: dark armour, a tall crested helmet with a crimson plume, a crimson cape, a moustache, a cruel brow.
//   ARCHER18   the young archer, about 20 (s 0.98): dark leather, hood down, quiver, the green scarf. ARCHERKID18 = him at 8 (s 0.55).
//   Army rows: ArcherSil18 / ArmyRow18 = real men, each with his own face, headgear, beard and clothes (enemy archers / village
//   folk with farm weapons); they still only move as rows (draw, drop bows, kneel), gold rim from the dawn.
// Poses: drawPose (side, bow draw 0..1 with the string hand at the nock), openFront (front view, arms open wide, chin up).
import React from "react";
import { Stick } from "./day01-cast";
import { StickFront } from "./front";
import { OnHead, OnBody, Stache } from "./day08-cast";
import { reach, stand, toWorld, type Body } from "./day08-motion";
import { MouthSide16, type Mouth16 } from "./day16-cast";
import { rng } from "./kit";
import { Longbow18, Quiver18, Scarf18, Shield18, SCARF18, LEATHER18 } from "./day18-props";

type Pt = [number, number];
type Look = React.ComponentProps<typeof Stick>["look"];
type SP = Omit<React.ComponentProps<typeof Stick>, "look">;
const INK = "#121416";
export const OLD18: Look = { skin: "#ffffff", hair: "#d5d8dc", style: "grey", top: "#e8dcc0", bottom: "#7a5f44", shoe: "#8a5a34" };
export const OLDYOUNG18: Look = { skin: "#ffffff", hair: "#3a2a20", style: "grey", top: "#e8dcc0", bottom: "#7a5f44", shoe: "#8a5a34" };
export const BOY18: Look = { skin: "#ffffff", hair: "#5a3a22", style: "bald", top: "#b9a27a", bottom: "#6b5a48", shoe: "#6b4a30" };
export const GENERAL18: Look = { skin: "#ffffff", hair: "#1d1f22", style: "bald", top: "#3a3f48", bottom: "#2a2d33", shoe: "#1d1f22" };
export const ARCHER18: Look = { skin: "#ffffff", hair: "#3a2a20", style: "bald", top: "#5a4c40", bottom: "#3a352f", shoe: "#2e2620" };
export const ARCHERKID18: Look = { skin: "#ffffff", hair: "#3a2a20", style: "bald", top: "#c9a46a", bottom: "#7a5f44", shoe: "#6b4a30" };
export const CRIMSON18 = "#a81e2a";
export const S_BOY18 = 0.8, S_GEN18 = 1.08, S_ARCH18 = 0.98, S_KID18 = 0.55;
const offOf = (p: SP) => (p.legsCustom as { off?: number } | undefined)?.off ?? (p.legs === "sit" ? 105 : 0);

/* ---------------- heads ---------------- */
const SHORTHAIR = "M-42,-428 C-50,-478 -8,-498 26,-492 C46,-488 56,-472 52,-458 C34,-470 12,-472 -2,-466 C-18,-458 -30,-444 -36,-424 Z";
/** short beard round the jaw (side view), open under the mouth; c = grey or dark */
const Beard18: React.FC<{ c: string }> = ({ c }) => (
  <g>
    <path d="M2,-438 C8,-428 14,-424 20,-420 C24,-414 30,-412 34,-412 C40,-412 45,-414 49,-418 C52,-414 53,-406 50,-399 C45,-389 34,-384 22,-385 C8,-386 -4,-394 -8,-408 C-9,-420 -5,-432 2,-438 Z" fill={c} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M19,-421 Q24,-431 33,-428 Q36,-426 38,-428 Q46,-431 51,-420 Q46,-423 38,-423 Q35,-421 32,-423 Q24,-424 19,-421 Z" fill={c} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    <path d="M4,-418 L7,-410 M14,-402 L16,-394" stroke="#121416" strokeWidth={1.6} strokeLinecap="round" opacity={0.3} />
  </g>
);
/** the boy's helmet: too big, an iron bowl with a rim; slip 0..1 tips it down over his eyes */
const BigHelmet: React.FC<{ slip?: number }> = ({ slip = 0 }) => (
  <g transform={`translate(${8 * slip} ${26 * slip}) rotate(${12 * slip} 4 -470)`}>
    <path d="M-62,-468 C-66,-540 -10,-560 30,-552 C70,-544 80,-512 76,-470 Z" fill="#8c969e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-70,-468 L84,-472" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M-70,-468 L84,-472" stroke="#a8b2ba" strokeWidth={8} strokeLinecap="round" />
    <path d="M-32,-536 C-10,-550 22,-548 44,-536" fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} strokeLinecap="round" />
    {[-44, -8, 28, 62].map((x) => <circle key={x} cx={x} cy={-470} r={3} fill="#5a626c" />)}
  </g>
);
/** the general's helmet: dark dome, nose guard, a tall crest with the crimson plume blowing back */
const GenHelmet: React.FC<{ f?: number }> = ({ f = 0 }) => {
  const w = Math.sin(f / 6) * 6;
  return <g>
    <path d={`M-10,-516 C-40,-576 -110,${-576 + w} -150,${-536 + w * 1.4} C-110,${-546 + w} -70,-536 -40,-510 Z`} fill={CRIMSON18} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M-14,-522 C-50,-566 -96,${-564 + w} -128,${-542 + w}`} fill="none" stroke="#e0505a" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
    <path d="M-52,-446 C-58,-512 -4,-532 30,-524 C60,-518 68,-496 64,-478 L-6,-480 L-8,-404 L-30,-398 L-46,-410 Z" fill="#454b55" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-26,-520 C-4,-536 26,-534 46,-518 L44,-506 C22,-520 0,-520 -22,-508 Z" fill="#2a2e34" stroke={INK} strokeWidth={3} />
    <path d="M-6,-480 L66,-478" stroke="#2a2e34" strokeWidth={6} strokeLinecap="round" />
    <path d="M-30,-506 C-10,-520 14,-520 30,-512" fill="none" stroke="#fff" strokeWidth={4} opacity={0.25} strokeLinecap="round" />
  </g>;
};
/** angry brows for the general (on the head frame) */
const CruelBrow: React.FC = () => <path d="M16,-472 L36,-460 M42,-460 L58,-470" stroke={INK} strokeWidth={6} strokeLinecap="round" />;

/* ---------------- worn gear (body frame) ---------------- */
/** leather vest over the tunic, side view (front of the chest is +x) */
const Vest18: React.FC = () => (
  <g><path d="M-24,-378 Q4,-388 30,-376 L32,-262 Q4,-252 -26,-262 Z" fill={LEATHER18} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-22,-340 Q4,-348 30,-338 M-24,-300 Q4,-308 31,-298" fill="none" stroke="#7a4e28" strokeWidth={4} />
    <rect x={-8} y={-392} width={18} height={26} rx={4} fill="#7a4e28" stroke={INK} strokeWidth={2.5} /></g>
);
const GenArmour: React.FC = () => (
  <g><path d="M-26,-382 Q4,-394 34,-380 L34,-250 Q4,-240 -28,-250 Z" fill="#4a505a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-346, -312, -278].map((y) => <path key={y} d={`M-26,${y} Q4,${y - 8} 34,${y + 2}`} fill="none" stroke="#2a2e34" strokeWidth={4} />)}
    <path d="M-20,-370 Q-24,-310 -20,-262" fill="none" stroke="#fff" strokeWidth={4} opacity={0.18} /><circle cx={30} cy={-372} r={14} fill="#5a626c" stroke={INK} strokeWidth={3} /></g>
);
/** the cape: hangs from the shoulders behind the body, blows back (to -x) with the wind */
const Cape18: React.FC<{ f?: number; wind?: number }> = ({ f = 0, wind = 1 }) => {
  const w = Math.sin(f / 7) * 14 * wind, w2 = Math.sin(f / 5 + 1) * 10 * wind;
  return <path d={`M-4,-384 C-40,-360 ${-70 - 30 * wind + w},-250 ${-90 - 50 * wind + w},${-90 + w2} L${-40 - 20 * wind + w2},${-70} C-30,-160 -22,-260 14,-380 Z`} fill={CRIMSON18} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
};

/* ---------------- characters (side view) ---------------- */
type Extra = { mouth?: Mouth16; f?: number };
export const Old18: React.FC<SP & Extra & { young?: boolean; armour?: boolean; scarf?: boolean }> = ({ young, armour = !young, mouth = "flat", f = 0, scarf, ...p }) => (
  <g>
    <Stick {...p} look={young ? OLDYOUNG18 : OLD18} holdM={<g>{armour && <Vest18 />}{p.holdM}</g>} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
      <Beard18 c={young ? "#3a2a20" : "#d0d4d8"} /><MouthSide16 m={mouth} />
      {!young && <path d="M14,-466 Q24,-470 32,-466 M38,-465 Q46,-468 54,-463" stroke="#b9bdc2" strokeWidth={4} fill="none" strokeLinecap="round" />}
    </OnHead>
    {scarf && <OnBody x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} off={offOf(p)}><Scarf18 x={8} y={-386} s={0.8} f={f} /></OnBody>}
  </g>
);
export const Boy18: React.FC<SP & Extra & { slip?: number; shield?: boolean }> = ({ slip = 0, shield = true, mouth = "sad", f = 0, ...p }) => {
  const s = p.s ?? S_BOY18, b: Body = { x: p.x, y: p.y, s, flip: p.flip, lean: p.lean };
  const armF = shield && !p.armF ? reach(b, toWorld(b, [40, -300]), 1) : p.armF;
  return <g>
    <Stick {...p} s={s} look={BOY18} hairD={SHORTHAIR} armF={armF} />
    <OnBody x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} off={offOf(p)}><Scarf18 x={8} y={-388} s={0.75} f={f} /></OnBody>
    <OnHead x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><MouthSide16 m={mouth} /><BigHelmet slip={slip} /></OnHead>
    {shield && <OnBody x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} off={offOf(p)}><Shield18 x={46} y={-290} s={0.9} sq={0.7} /></OnBody>}
  </g>;
};
export const General18: React.FC<SP & Extra> = ({ mouth = "flat", f = 0, ...p }) => {
  const s = p.s ?? S_GEN18;
  return <g>
    <OnBody x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} off={offOf(p)}><Cape18 f={f} /></OnBody>
    <Stick {...p} s={s} look={GENERAL18} brow={p.brow ?? 1} holdM={<g><GenArmour />{p.holdM}</g>} />
    <OnHead x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><Stache /><MouthSide16 m={mouth} /><CruelBrow /><GenHelmet f={f} /></OnHead>
  </g>;
};
export const Archer18: React.FC<SP & Extra & { kid?: boolean; quiver?: boolean; scarf?: boolean }> = ({ kid, quiver = !kid, scarf = true, mouth = "flat", f = 0, ...p }) => {
  const s = p.s ?? (kid ? S_KID18 : S_ARCH18);
  return <g>
    {quiver && <OnBody x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} off={offOf(p)}><Quiver18 x={-34} y={-250} s={0.62} r={-24} n={5} /></OnBody>}
    <Stick {...p} s={s} look={kid ? ARCHERKID18 : ARCHER18} hairD={SHORTHAIR} hood={!kid || undefined} />
    {scarf && <OnBody x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} off={offOf(p)}><Scarf18 x={8} y={-388} s={0.75} f={f} /></OnBody>}
    <OnHead x={p.x} y={p.y} s={s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><MouthSide16 m={mouth} /></OnHead>
  </g>;
};

/* ---------------- poses ---------------- */
/** side-view bow draw: d 0..1. The bow hand reaches forward at shoulder height, the string hand is ON the nock point.
 *  Returns the Stick arms/legs plus where to draw the bow (grip + scale), so the bow and hands always line up. aim = degrees up. */
export const drawPose = (x: number, y: number, s = 1, d: number, o: { aim?: number; flip?: boolean; lean?: number } = {}) => {
  const aim = o.aim ?? 0, lean = o.lean ?? -3, b: Body = { x, y, s, flip: o.flip, lean }, dir = o.flip ? -1 : 1;
  // the bow arm is straight out (the arm's full reach, 157) a little above the shoulder; the string hand comes back to the jaw
  const a = ((aim + 7) * Math.PI) / 180, sh = toWorld(b, [6, -372]);
  const grip: Pt = [sh[0] + dir * Math.cos(a) * 152 * s, sh[1] - Math.sin(a) * 152 * s];
  const anchor = toWorld(b, [30 + 30 * Math.sin((aim * Math.PI) / 180), -402 + 6 * (aim / 40)]);
  const vx = grip[0] - anchor[0], vy = grip[1] - anchor[1], full = Math.hypot(vx, vy), ux = vx / full, uy = vy / full;
  const rest = 26 * s, nd = rest + (full - rest) * Math.max(0, Math.min(1, d));     // grip -> string hand distance
  const nock: Pt = [grip[0] - ux * nd, grip[1] - uy * nd];
  return {
    grip, nock, nockAt: -nd / s, bowR: (Math.atan2(uy, ux) * 180) / Math.PI,
    p: { x, y, s, flip: o.flip, lean, legsCustom: stand(b, [x + dir * 34 * s, y], [x - dir * 40 * s, y]), armF: reach(b, grip, 1), armB: reach(b, nock, -1), pin: "FB" } as SP,
  };
};
/** draw the bow for a drawPose result (the limbs bend with d; the string meets the string hand exactly) */
export const BowFor18: React.FC<{ dp: ReturnType<typeof drawPose>; d: number; s?: number; arrow?: boolean; fire?: boolean; split?: number; f?: number; dark?: boolean }> = ({ dp, d, s = 1, arrow = true, fire, split, f, dark }) => (
  <Longbow18 x={dp.grip[0]} y={dp.grip[1]} s={s} r={dp.bowR} draw={d} nockAt={dp.nockAt} arrow={arrow && !split} fire={fire} split={split} f={f} c={dark ? "#5a3f2a" : undefined} />
);
/** front view standing; open 0..1 spreads the arms wide (chest open), chin = look up 0..1 */
export const openFront = (open: number, chin = 0, walk = -1) => {
  const e = Math.max(0, Math.min(1, open)), L = (a: number, b: number) => a + (b - a) * e;
  const ph = walk < 0 ? 0 : walk, liftL = walk < 0 ? 0 : Math.max(0, Math.sin(Math.PI * ph)) * 40, liftR = walk < 0 ? 0 : Math.max(0, -Math.sin(Math.PI * ph)) * 40;
  return {
    off: 0, look: chin, squint: 0, crossed: false, p: 0, shL: [-40, -368 + 6 * e] as Pt, shR: [40, -368 + 6 * e] as Pt,
    armL: [[L(-48, -118), L(-290, -400)], [L(-46, -196), L(-210, -462)]] as [Pt, Pt],
    armR: [[L(48, 118), L(-290, -400)], [L(46, 196), L(-210, -462)]] as [Pt, Pt],
    legL: [[-24, -108 - liftL * 0.8], [-30, -liftL]] as [Pt, Pt], legR: [[24, -108 - liftR * 0.8], [30, -liftR]] as [Pt, Pt],
  };
};
/** walking AWAY from the camera, seen from behind: one footfall per beat (heel strike ON the beat), feet locked on the
 *  ground where they land, the body travels between them, hips sway over the standing foot, a small dip in double support.
 *  G0 = ground y where he starts (feet together), D = ground y gained per step, sc(y) = his size when his feet stand at y.
 *  Returns the figure's ground point (x, y), size s, body drop off and the two legs (local units, like openFront). */
export const backWalk18 = (t: number, beat: number, x0: number, G0: number, D: number, sc: (y: number) => number) => {
  const T = Math.max(0, t) / beat, n = Math.floor(T), u = T - n;
  const printY = (j: number) => G0 - Math.max(0, j) * D;                 // footprint j (print -1 = the start, feet together)
  const side = (j: number) => (((j % 2) + 2) % 2 === 0 ? -1 : 1);        // even prints = left foot, odd = right
  const sm3 = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };
  const sw = sm3((u - 0.12) / 0.76);                                      // the swing foot travels in the middle of the beat
  const stanceY = printY(n), swingY = printY(n - 1) + (printY(n + 1) - printY(n - 1)) * sw;
  const lift = Math.sin(Math.PI * sw) * 46;                               // heel comes up behind, foot rises on screen
  const gy = (stanceY + swingY) / 2, s = sc(gy), half = 30;
  const sway = side(n) * 13 * Math.sin(Math.PI * Math.min(1, u * 1.15));  // hips over the standing foot
  const bx = x0 + sway * s, off = 10 * (1 - Math.sin(Math.PI * u));        // lowest when both feet are down
  const footW = (sd: number, fy: number, up: number): Pt => [(x0 + sd * half * sc(fy) - bx) / s, (fy - gy) / s - off - up];
  const st = footW(side(n), stanceY, 0), swp = footW(side(n + 1), swingY, lift);
  const leg = (sd: number, f: Pt, bend: number): [Pt, Pt] => [[(sd * 16 + f[0]) / 2 + sd * (3 + 5 * bend), (-214 + f[1]) / 2 - 12 * bend], f];
  const L = side(n) < 0 ? leg(-1, st, 0) : leg(-1, swp, lift / 30), R = side(n) < 0 ? leg(1, swp, lift / 30) : leg(1, st, 0);
  const roll = -side(n) * 2.2 * Math.sin(Math.PI * u);                 // the body rolls over the standing foot
  return { x: bx, y: gy, s, off, legL: L, legR: R, roll };
};
/** the old man from the front (or from behind: back = true hides the face, shows the back of the head) */
export const OldFront18: React.FC<{ x: number; y: number; s?: number; open?: number; chin?: number; back?: boolean; armour?: boolean; scarf?: boolean; f?: number; walk?: number; gait?: { off: number; legL: [Pt, Pt]; legR: [Pt, Pt]; roll?: number } }> = ({ x, y, s = 1, open = 0, chin = 0, back, armour = false, walk = -1, gait }) => {
  const fp = { ...openFront(open, chin, walk), ...(gait ?? {}) }, by = gait ? gait.off : 0, hy = -440 - 4 * chin;
  const roll = gait?.roll ?? 0;
  return <g transform={`rotate(${roll} ${x} ${y})`}>
    <StickFront x={x} y={y} s={s} lk={OLD18} toeDown={0} {...fp} brow={0.2} />
    <g transform={`translate(${x} ${y}) scale(${s}) translate(0 ${by})`}>
      {armour && <path d="M-36,-372 L36,-372 L34,-250 Q0,-240 -34,-250 Z" fill={LEATHER18} stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={0.95} />}
      {back ? <g><circle cx={0} cy={hy} r={46} fill="#ffffff" stroke={INK} strokeWidth={6.4} /><path d={`M-45,${hy - 8} C-30,${hy - 2} 30,${hy - 2} 45,${hy - 8} C46,${hy + 20} 30,${hy + 44} 0,${hy + 46} C-30,${hy + 44} -46,${hy + 20} -45,${hy - 8} Z`} fill="#d5d8dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />{[-24, -8, 8, 24].map((dx) => <path key={dx} d={`M${dx},${hy + 6} l${dx * 0.1},16`} stroke="#a9aeb4" strokeWidth={3} strokeLinecap="round" />)}</g>
        : <g><path d={`M-40,${hy + 6} C-40,${hy + 60} 40,${hy + 60} 40,${hy + 6} C28,${hy + 24} 14,${hy + 26} 0,${hy + 22} C-14,${hy + 26} -28,${hy + 24} -40,${hy + 6} Z`} fill="#d0d4d8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M-12,${hy + 22} Q0,${hy + 28 - 6 * chin} 12,${hy + 22}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>}
    </g>
  </g>;
};

/* ---------------- the armies: real men, every one different ---------------- */
const SIL = "#2c2530";
const IRON = "#7d838c", IROND = "#565b63", LEATH = "#6b4a2e";
// enemy: dark reds, slate, iron, leather (red is theirs); village: oatmeal, rust, brown, faded blue (never green: green = the scarf)
const EN_TOP = ["#6a2329", "#3e414c", "#5a3f2c", "#2f3442", "#7d2b2b", "#4a3a4e", "#54473a", "#38302c"];
const EN_LEG = ["#2a2c33", "#3a2f28", "#25262b", "#45372c"];
const VL_TOP = ["#b8996a", "#8e5a3a", "#cdb98e", "#5f6d86", "#9c6c48", "#d9c9a2", "#7a6248", "#a44f36"];
const VL_LEG = ["#5c4a38", "#6e5a44", "#4a4038", "#7a6a52"];
const HAIR = ["#1d1b1a", "#3a2a20", "#5a3a22", "#8a4a26", "#c9c9c9", "#2a2420"];
type Gear = { head: number; beard: number; hair: string; beardC: string; top: string; leg: string; mail: boolean; tabard: boolean; brow: number; mouth: number; belly: number; quiver: boolean; weapon: number; tall: number };
/** a distinct look per man, from his seed (headgear x beard x clothes x mood never all repeat in a row) */
const gearOf = (seed: number, team: "enemy" | "village", i: number): Gear => {
  const r = rng(seed * 13 + 5), pick = <T,>(a: T[]) => a[Math.floor(r() * a.length) % a.length];
  const hair = pick(HAIR);
  return team === "enemy"
    ? { head: r() > 0.9 ? 4 : [0, 1, 2, 3, 11, 5, 6][(i * 3 + Math.floor(r() * 7)) % 7], beard: Math.floor(r() * 4), hair, beardC: r() > 0.3 ? hair : pick(HAIR), top: pick(EN_TOP), leg: pick(EN_LEG),
      mail: r() > 0.55, tabard: r() > 0.6, brow: 0.6 + r() * 0.4, mouth: Math.floor(r() * 3), belly: r() > 0.8 ? 0.6 : r() * 0.25, quiver: r() > 0.35, weapon: 0, tall: 0.96 + r() * 0.08 }
    : { head: [7, 8, 9, 6, 5, 10][(i * 5 + Math.floor(r() * 6)) % 6], beard: Math.floor(r() * 4), hair, beardC: hair, top: pick(VL_TOP), leg: pick(VL_LEG),
      mail: false, tabard: false, brow: -0.2 - r() * 0.5, mouth: 3 + Math.floor(r() * 2), belly: r() > 0.7 ? 0.7 : r() * 0.3, quiver: false, weapon: 1 + Math.floor(r() * 4), tall: 0.95 + r() * 0.1 };
};
/** limb: ink outline + colour, hand/boot at the end */
const Limb: React.FC<{ pts: Pt[]; c: string; w: number; end?: "hand" | "boot"; ink?: number }> = ({ pts, c, w, end, ink = 7 }) => {
  const s = pts.map((p) => `${p[0]},${p[1]}`).join(" "), e = pts[pts.length - 1];
  return <g>
    <polyline points={s} fill="none" stroke={INK} strokeWidth={w + ink * 2} strokeLinecap="round" strokeLinejoin="round" />
    <polyline points={s} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    {end === "hand" && <circle cx={e[0]} cy={e[1]} r={w * 0.62} fill="#fff" stroke={INK} strokeWidth={ink} />}
    {end === "boot" && <path d={`M${e[0] - 18},${e[1] - 14} L${e[0] + 30},${e[1] - 10} Q${e[0] + 44},${e[1] - 2} ${e[0] + 40},${e[1] + 4} L${e[0] - 20},${e[1] + 4} Z`} fill="#2a221c" stroke={INK} strokeWidth={ink * 0.8} strokeLinejoin="round" />}
  </g>;
};
/** one soldier, side view facing +x (flip = facing -x). Same pose controls as before: d = bow draw, drop = bow falls,
 *  kneel = down on one knee, up = bow raised, aim = degrees. team colours the clothes; seed picks his face + gear. */
export const ArcherSil18: React.FC<{ x: number; y: number; s?: number; flip?: boolean; d?: number; drop?: number; kneel?: number; aim?: number; scarf?: boolean; rim?: string; seed?: number; c?: string; up?: number; team?: "enemy" | "village"; i?: number; shade?: number }> =
  ({ x, y, s = 1, flip, d = 0, drop = 0, kneel = 0, aim = 35, scarf, rim = "#ffd98a", seed = 0, c, up = 1, team = c ? "village" : "enemy", i = 0, shade = 0.18 }) => {
    const g = gearOf(seed, team, i);
    const k = Math.max(0, Math.min(1, kneel)), dr = Math.max(0, Math.min(1, drop));
    const dy = 110 * k, hip: Pt = [0, -214 + dy], sh: Pt = [6 - 10 * k, -372 + dy], head: Pt = [10 - 12 * k, -440 + dy];
    const ru = Math.max(0, Math.min(1, up)) * (1 - dr), a = ((aim * ru) * Math.PI) / 180;
    const low: Pt = [sh[0] + 34, sh[1] + 150], high: Pt = [sh[0] + Math.cos(a) * 157, sh[1] - Math.sin(a) * 157];
    const grip: Pt = [low[0] + (high[0] - low[0]) * ru, low[1] + (high[1] - low[1]) * ru];
    const nockL = (-26 - 34 * d) - 150 * d, nock: Pt = ru < 0.5 ? [sh[0] - 16, sh[1] + 150] : [grip[0] + Math.cos(a) * nockL, grip[1] - Math.sin(a) * nockL];
    const elbow = (p: Pt, out: number): Pt => [(sh[0] + p[0]) / 2 + out * 0.3, (sh[1] + p[1]) / 2 + 26];
    const bowAt: Pt = dr > 0 ? [grip[0] + 40 * dr, grip[1] + (-6 - grip[1]) * dr * dr] : grip;
    const bowR = dr > 0 ? 80 * dr : -aim * ru;
    const knee: Pt = [16 + 94 * k, -112 + 10 * k], foot: Pt = [30 + 74 * k, 0], kneeB: Pt = [-20 + 10 * k, -110 + 106 * k], footB: Pt = [-40 - 84 * k, -4 + 4 * k];
    const hx = head[0], hy = head[1], R = 46, bw = 30 + 26 * g.belly;
    const archer = team === "enemy";
    // the village weapons (held upright in the front hand, or dropped when kneeling)
    const vw = !archer ? g.weapon : 0, wH: Pt = [sh[0] + 52, sh[1] + 110];
    const sc = s * g.tall;
    return <g transform={`translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})`}>
      {/* back leg + back arm (the string arm) */}
      <Limb pts={[hip, kneeB, footB]} c={g.leg} w={26} end="boot" />
      {archer && g.quiver && <g transform={`translate(${sh[0] - 40} ${sh[1] + 20}) rotate(-24)`}><rect x={-16} y={-70} width={32} height={130} rx={8} fill={LEATH} stroke={INK} strokeWidth={6} />
        {[-8, 2, 10].map((fx) => <path key={fx} d={`M${fx},-70 l-6,-34 l6,8 l6,-8 Z`} fill="#d9cdb4" stroke={INK} strokeWidth={3} />)}</g>}
      <Limb pts={[sh, elbow(nock, -20), nock]} c={g.top} w={22} end="hand" />
      {/* body: tunic (+ mail / tabard), belt */}
      <path d={`M${sh[0] - 30},${sh[1] - 8} Q${sh[0]},${sh[1] - 22} ${sh[0] + 30},${sh[1] - 8} Q${sh[0] + 30 + bw - 30},${(sh[1] + hip[1]) / 2} ${hip[0] + 30 + (bw - 30) * 0.6},${hip[1] + 26} L${hip[0] - 32},${hip[1] + 26} Q${sh[0] - 36},${(sh[1] + hip[1]) / 2} ${sh[0] - 30},${sh[1] - 8} Z`} fill={g.top} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {g.mail && <path d={`M${sh[0] - 26},${sh[1] + 4} Q${sh[0]},${sh[1] - 8} ${sh[0] + 26},${sh[1] + 4} L${sh[0] + 22 + (bw - 30) * 0.5},${sh[1] + 90} L${sh[0] - 28},${sh[1] + 90} Z`} fill={IRON} stroke={INK} strokeWidth={5} />}
      {g.mail && [0, 1, 2].map((r) => <path key={r} d={`M${sh[0] - 22},${sh[1] + 24 + r * 22} q12,8 24,0 q12,8 24,0`} fill="none" stroke={IROND} strokeWidth={4} />)}
      {g.tabard && <rect x={sh[0] - 6} y={sh[1] + 6} width={26} height={hip[1] - sh[1] + 10} fill={CRIMSON18} stroke={INK} strokeWidth={4} />}
      <rect x={hip[0] - 32} y={hip[1] - 14} width={66 + (bw - 30) * 0.5} height={16} rx={4} fill="#3a2a1e" stroke={INK} strokeWidth={4} />
      {/* front leg */}
      <Limb pts={[hip, knee, foot]} c={g.leg} w={26} end="boot" />
      {/* head + face */}
      <circle cx={hx} cy={hy} r={R} fill="#fff" stroke={INK} strokeWidth={7} />
      {(g.head === 5 || g.head === 6 || g.head === 9) && <path d={`M${hx - R + 2},${hy + 4} C${hx - R - 4},${hy - 40} ${hx - 10},${hy - R - 14} ${hx + 26},${hy - R + 6} C${hx + 6},${hy - 34} ${hx - 16},${hy - 20} ${hx - 22},${hy + 14} Z`} fill={g.hair} stroke={INK} strokeWidth={5} />}
      {g.beard === 1 && <path d={`M${hx + 4},${hy + 22} Q${hx + 26},${hy + 52} ${hx + 44},${hy + 18} Q${hx + 30},${hy + 30} ${hx + 6},${hy + 18} Z`} fill={g.beardC} stroke={INK} strokeWidth={4} />}
      {g.beard === 2 && <path d={`M${hx - 18},${hy + 12} Q${hx - 6},${hy + 72} ${hx + 30},${hy + 56} Q${hx + 50},${hy + 40} ${hx + 46},${hy + 14} Q${hx + 26},${hy + 30} ${hx + 2},${hy + 20} Z`} fill={g.beardC} stroke={INK} strokeWidth={4} />}
      {g.beard === 3 && <path d={`M${hx + 22},${hy + 14} q12,-6 24,2 q-4,8 -12,6 q-6,-4 -12,-8 Z`} fill={g.beardC} stroke={INK} strokeWidth={3} />}
      <circle cx={hx + 24} cy={hy - 6} r={6.5} fill={INK} />
      <line x1={hx + 12} y1={hy - 22 - 6 * g.brow} x2={hx + 36} y2={hy - 22 + 6 * g.brow} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {g.beard !== 2 && (g.mouth === 0 ? <line x1={hx + 22} y1={hy + 24} x2={hx + 38} y2={hy + 24} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        : g.mouth === 1 ? <path d={`M${hx + 20},${hy + 28} q9,-8 18,0`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        : g.mouth === 2 ? <path d={`M${hx + 20},${hy + 22} l18,4`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        : g.mouth === 3 ? <ellipse cx={hx + 30} cy={hy + 26} rx={6} ry={8} fill={INK} />
        : <path d={`M${hx + 20},${hy + 22} q9,8 18,0`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
      {/* headgear */}
      {g.head === 0 && <g><path d={`M${hx - R - 4},${hy - 4} C${hx - R},${hy - 70} ${hx + R},${hy - 70} ${hx + R + 4},${hy - 4} Z`} fill={IRON} stroke={INK} strokeWidth={6} />
        <path d={`M${hx - R - 18},${hy - 2} L${hx + R + 18},${hy - 2}`} stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d={`M${hx - R - 18},${hy - 2} L${hx + R + 18},${hy - 2}`} stroke={IRON} strokeWidth={6} strokeLinecap="round" /></g>}
      {g.head === 1 && <g><path d={`M${hx - R - 2},${hy - 6} Q${hx - R + 4},${hy - 56} ${hx},${hy - R - 34} Q${hx + R - 4},${hy - 56} ${hx + R + 2},${hy - 6} Z`} fill={IROND} stroke={INK} strokeWidth={6} />
        <rect x={hx + 30} y={hy - 12} width={10} height={34} rx={3} fill={IROND} stroke={INK} strokeWidth={4} /></g>}
      {g.head === 2 && <path d={`M${hx - R - 2},${hy - 8} C${hx - R},${hy - 66} ${hx + R},${hy - 66} ${hx + R + 2},${hy - 8} Q${hx},${hy - 18} ${hx - R - 2},${hy - 8} Z`} fill={LEATH} stroke={INK} strokeWidth={6} />}
      {(g.head === 3 || g.head === 7) && <path d={`M${hx + 26},${hy - R + 2} C${hx - 20},${hy - R - 24} ${hx - R - 20},${hy - 30} ${hx - R - 12},${hy + 40} L${hx - 10},${hy + 52} C${hx - 20},${hy + 10} ${hx - 6},${hy - 30} ${hx + 30},${hy - 30} Z`} fill={g.head === 3 ? g.top : "#8a7458"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
      {g.head === 4 && <g><path d={`M${hx - R - 2},${hy - 6} C${hx - R},${hy - 66} ${hx + R},${hy - 66} ${hx + R + 2},${hy - 6} Z`} fill={IRON} stroke={INK} strokeWidth={6} />
        <path d={`M${hx - 6},${hy - R - 14} C${hx - 40},${hy - R - 60} ${hx - 80},${hy - R - 30} ${hx - 96},${hy - R}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${hx - 6},${hy - R - 14} C${hx - 40},${hy - R - 60} ${hx - 80},${hy - R - 30} ${hx - 96},${hy - R}`} fill="none" stroke={CRIMSON18} strokeWidth={12} strokeLinecap="round" /></g>}
      {g.head === 5 && <g><path d={`M${hx - R + 4},${hy - 20} Q${hx},${hy - 34} ${hx + R - 2},${hy - 22} L${hx + R},${hy - 8} Q${hx},${hy - 20} ${hx - R + 2},${hy - 6} Z`} fill={archer ? CRIMSON18 : "#a44f36"} stroke={INK} strokeWidth={5} />
        <path d={`M${hx - R + 4},${hy - 14} q-24,10 -36,30 q20,-6 30,-14`} fill={archer ? CRIMSON18 : "#a44f36"} stroke={INK} strokeWidth={4} /></g>}
      {g.head === 8 && <g><path d={`M${hx - R - 34},${hy - 20} Q${hx},${hy - 40} ${hx + R + 34},${hy - 20} Q${hx},${hy - 4} ${hx - R - 34},${hy - 20} Z`} fill="#d8bf78" stroke={INK} strokeWidth={5} />
        <path d={`M${hx - 30},${hy - 28} C${hx - 28},${hy - 70} ${hx + 30},${hy - 70} ${hx + 32},${hy - 28} Z`} fill="#d8bf78" stroke={INK} strokeWidth={5} /><rect x={hx - 30} y={hy - 38} width={62} height={10} fill="#8a5a34" /></g>}
      {g.head === 11 && <g><path d={`M${hx - R - 2},${hy - 6} C${hx - R},${hy - 66} ${hx + R},${hy - 66} ${hx + R + 2},${hy - 6} Z`} fill={IROND} stroke={INK} strokeWidth={6} /><path d={`M${hx - 8},${hy - R - 8} L${hx},${hy - R - 40} L${hx + 8},${hy - R - 8} Z`} fill={IROND} stroke={INK} strokeWidth={4} /><path d={`M${hx - R + 6},${hy - 8} L${hx - R + 2},${hy + 30}`} stroke={IROND} strokeWidth={14} strokeLinecap="round" /></g>}
      {g.head === 10 && <path d={`M${hx - R + 2},${hy - 14} C${hx - R},${hy - 60} ${hx + R},${hy - 60} ${hx + R - 2},${hy - 14} Q${hx},${hy - 26} ${hx - R + 2},${hy - 14} Z`} fill="#b8996a" stroke={INK} strokeWidth={5} />}
      {/* rim from the dawn sun on the top edge */}
      <path d={`M${hx - 30},${hy - R - 4} C${hx - 8},${hy - R - 16} ${hx + 20},${hy - R - 12} ${hx + 38},${hy - R + 6}`} fill="none" stroke={rim} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      {scarf && <g transform={`translate(${sh[0] + 8} ${sh[1] - 16})`}><path d="M-28,-8 Q0,8 30,-8 L30,10 Q0,26 -28,10 Z" fill={SCARF18} stroke={INK} strokeWidth={4} /><path d="M-6,10 Q-40,22 -70,32 L-62,46 Q-30,36 4,20 Z" fill={SCARF18} stroke={INK} strokeWidth={4} /></g>}
      {/* the bow (archers) */}
      {archer && <g transform={`translate(${bowAt[0]} ${bowAt[1]}) rotate(${bowR})`}>
        {(() => { const D = dr > 0 || ru < 0.5 ? 0 : d, tipx = -26 - 34 * D, tipy = 225 - 18 * D, nx = tipx - 150 * D;
          return <g><path d={`M${tipx},${-tipy} L${nx},0 L${tipx},${tipy}`} fill="none" stroke="#4a3a2a" strokeWidth={3} />
            <path d={`M${tipx},${-tipy} Q${30 + 8 * D},-120 4,0 Q${30 + 8 * D},120 ${tipx},${tipy}`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
            <path d={`M${tipx},${-tipy} Q${30 + 8 * D},-120 4,0 Q${30 + 8 * D},120 ${tipx},${tipy}`} fill="none" stroke="#8a5a34" strokeWidth={10} strokeLinecap="round" />
            {D > 0.05 && <g><line x1={nx} y1={0} x2={nx + 245} y2={0} stroke={INK} strokeWidth={8} /><path d={`M${nx + 245},-9 l22,9 l-22,9 Z`} fill={IRON} stroke={INK} strokeWidth={3} /></g>}</g>; })()}
      </g>}
      {/* village weapons: pitchfork / spear / axe / club, upright in the hand (dropped when kneeling) */}
      {vw > 0 && <g transform={`translate(${wH[0] + 20 * k} ${wH[1]})`}>
        <line x1={0} y1={90} x2={0} y2={-260} stroke={INK} strokeWidth={16} strokeLinecap="round" /><line x1={0} y1={90} x2={0} y2={-260} stroke="#8a6440" strokeWidth={8} strokeLinecap="round" />
        {vw === 1 && <path d="M-24,-300 L-24,-262 L24,-262 L24,-300 M0,-300 L0,-262" fill="none" stroke={IROND} strokeWidth={7} strokeLinecap="round" />}
        {vw === 2 && <path d="M0,-310 L-12,-262 L12,-262 Z" fill={IRON} stroke={INK} strokeWidth={4} />}
        {vw === 3 && <path d="M2,-250 Q40,-270 44,-226 Q30,-220 2,-222 Z" fill={IRON} stroke={INK} strokeWidth={4} />}
      </g>}
      {vw > 0 && <circle cx={wH[0] + 20 * k} cy={wH[1]} r={14} fill="#fff" stroke={INK} strokeWidth={6} />}
      {/* the front arm (bow hand) on top */}
      {archer ? <Limb pts={[sh, elbow(grip, 30), grip]} c={g.top} w={22} end="hand" /> : <Limb pts={[sh, [sh[0] + 30 + 10 * k, sh[1] + 80], [wH[0] + 20 * k, wH[1]]]} c={g.top} w={22} />}
      {/* backlight: a soft dark wash so they sit in the dawn, top lit by the rim */}
      {shade > 0 && <rect x={-120} y={-560 + dy} width={260} height={580} fill="#2a1a2a" opacity={0} />}
    </g>;
  };
/** a row of archer silhouettes across [x0, x1] on ground y. Per row: d (draw), drop, kneel; each figure gets a little jitter
 *  in time (lag) so the row moves as a ripple, not a robot line. scarfEvery = every n-th archer wears the green scarf. */
export const ArmyRow18: React.FC<{ x0: number; x1: number; y: number; n: number; s: number; seed: number; flip?: boolean; d?: number; drop?: number; kneel?: number; aim?: number; scarfEvery?: number; rim?: string; c?: string; banners?: number; f?: number; up?: number }> =
  ({ x0, x1, y, n, s, seed, flip, d = 0, drop = 0, kneel = 0, aim = 35, up = 1, scarfEvery = 0, rim, c, banners = 0, f = 0 }) => {
    const r = rng(seed), figs = Array.from({ length: n }, (_, i) => ({ x: x0 + ((x1 - x0) * (i + 0.5)) / n + (r() - 0.5) * ((x1 - x0) / n) * 0.6, dy: (r() - 0.5) * 10 * s, k: 0.97 + r() * 0.06, lag: r() }));
    const lagged = (v: number, lag: number) => Math.max(0, Math.min(1, v * 1.15 - lag * 0.15));
    return <g>
      {Array.from({ length: banners }).map((_, i) => { const bx = x0 + ((x1 - x0) * (i + 0.5)) / banners, h = 900 * s, w = Math.sin(f / 8 + i) * 18 * s;
        return <g key={i}><line x1={bx} y1={y} x2={bx} y2={y - h} stroke={c ?? SIL} strokeWidth={10 * s} /><path d={`M${bx},${y - h} q${-120 * s},${w} ${-240 * s},${w * 0.6 + 20 * s} l${10 * s},${110 * s} q${120 * s},${-w * 0.5} ${230 * s},${30 * s} Z`} fill={CRIMSON18} opacity={0.9} /></g>; })}
      {figs.map((g, i) => <ArcherSil18 key={i} x={g.x} y={y + g.dy} s={s * g.k} flip={flip} d={lagged(d, g.lag)} drop={lagged(drop, g.lag)} kneel={lagged(kneel, g.lag)} aim={aim} up={lagged(up, g.lag)} scarf={scarfEvery > 0 && i % scarfEvery === 1} rim={rim} c={c} seed={seed * 100 + i} i={i} />)}
    </g>;
  };
