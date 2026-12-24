// Day 11 ("COME HOME") cast for parts 1-6. Stick figures in the channel's line style, a person ~490 px at s = 1.
//   HERO11  white bald hero, gray-green uniform, helmet, the photo in his chest pocket after the letter
//   MATE11  his teammate: a gray face, a darker uniform, a helmet with a net cover + chin strap (reads as "the other one")
//   ENEMY11 the enemy: charcoal uniform, a different helmet (round with a low ridge and a short brim), the face in shadow,
//           no flags or badges. They drop or get knocked down; no gore.
// Faces: the kit's eyes + brows, plus mouths and sweat drawn here on the head (head frame: eyes ~(24,-444) and (44,-442)).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Stick, type Eye } from "./day01-cast";
import { OnHead, HOLD_F, HOLD_B } from "./day08-cast";
import { HELMET } from "./day08-props";
import { runCycle } from "./day04-cast";
import { Lit10 } from "./day10-keys";
import { Rifle11, Grenade, Letter, Ultrasound, PocketPhoto } from "./day11-props";

type P = [number, number]; type Arm = [P, P]; type Look = React.ComponentProps<typeof Stick>["look"];
const INK = "#121416";
export const HERO11: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#8d9287", bottom: "#71766e", shoe: "#3e4143" };
export const MATE11: Look = { skin: "#b9bec3", hair: "#565d55", style: "bald", top: "#6f7568", bottom: "#5c6157", shoe: "#2f3235" };
export const ENEMY11: Look = { skin: "#3a3d41", hair: "#222427", style: "bald", top: "#2e3134", bottom: "#26292c", shoe: "#16181a" };
export const HELMET_HERO = "#5f6559", HELMET_MATE = "#4f5548";
/** the enemy helmet: a round dome with a low ridge and a short flat brim all round */
export const HELMET_EN = "M-50,-462 C-56,-516 -24,-536 8,-536 C44,-536 62,-516 58,-468 L72,-464 Q74,-456 64,-454 L-62,-454 Q-70,-456 -64,-464 Z M-30,-532 Q8,-546 44,-528 L40,-522 Q8,-536 -26,-524 Z";

/* ---------- faces ---------- */
export type Face11 = "fear" | "read" | "locked" | "shout" | "calm" | "pain";
const FACE: Record<Face11, { eye: Eye; brow: number }> = { fear: { eye: "wide", brow: 1 }, read: { eye: "down", brow: 0.6 }, locked: { eye: "open", brow: -1 }, shout: { eye: "open", brow: -1 }, calm: { eye: "open", brow: 0 }, pain: { eye: "shut", brow: 1 } };
/** mouth + sweat on the head; t drives the sweat drops (seconds) */
export const FaceBits: React.FC<{ face: Face11; t?: number }> = ({ face, t = 0 }) => (
  <g>
    {face === "fear" && <ellipse cx={33} cy={-420} rx={5} ry={6.5} fill="#2a2d31" stroke={INK} strokeWidth={2.4} />}
    {face === "read" && <path d="M26,-421 Q33,-419 40,-421" stroke={INK} strokeWidth={3.2} fill="none" strokeLinecap="round" />}
    {face === "locked" && <path d="M25,-420 L41,-421" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />}
    {face === "shout" && <path d="M24,-424 Q33,-426 42,-424 Q41,-408 33,-407 Q25,-408 24,-424 Z" fill="#2a2d31" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />}
    {face === "calm" && <path d="M26,-421 Q33,-417 40,-421" stroke={INK} strokeWidth={3.2} fill="none" strokeLinecap="round" />}
    {face === "pain" && <path d="M24,-418 Q30,-424 34,-419 Q38,-424 43,-418" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />}
    {(face === "fear" || face === "locked") && [0, 1].map((k) => { const u = ((t * 0.6 + k * 0.5) % 1); return <path key={k} d={`M${-8 + k * 58},${-462 + u * 34} q4,6 0,9 q-4,-3 0,-9 Z`} fill="#cfe4f7" stroke={INK} strokeWidth={1.4} opacity={1 - u} />; })}
  </g>
);

/* ---------- a figure: look + helmet + face + optional pocket photo ---------- */
type FigP = { x: number; y: number; s?: number; flip?: boolean; lean?: number; tilt?: number; face?: Face11; t?: number; armF?: Arm; armB?: Arm; holdF?: React.ReactNode; holdB?: React.ReactNode; legsCustom?: React.ComponentProps<typeof Stick>["legsCustom"]; legs?: React.ComponentProps<typeof Stick>["legs"]; photo?: boolean; footRoll?: boolean; holdM?: React.ReactNode; eye?: Eye };
const Fig: React.FC<FigP & { look: Look; helmet: string; helmetC: string; net?: boolean; faceless?: boolean }> = ({ look, helmet, helmetC, net, faceless, face = "calm", t = 0, photo, ...p }) => {
  const f = FACE[face], off = (p.legsCustom as { off?: number } | undefined)?.off ?? 0;
  return (
    <g>
      <Stick {...p} look={{ ...look, hair: helmetC }} hairD={helmet} eye={faceless ? "none" : (p.eye ?? f.eye)} brow={faceless ? undefined : f.brow} holdM={<g>{p.holdM}{photo && <PocketPhoto />}</g>} />
      <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={off}>
        {net && <g stroke="#3a3f37" strokeWidth={2} opacity={0.8}>{[-30, -10, 10, 30].map((xx) => <path key={xx} d={`M${xx},-516 L${xx + 14},-446`} />)}<path d="M-50,-470 Q8,-490 62,-470 M-56,-490 Q8,-510 56,-492" fill="none" /></g>}
        {net && <path d="M-40,-438 Q-6,-392 40,-396" stroke="#2a2d29" strokeWidth={4} fill="none" />}
        {faceless ? <g fill="#9aa1a8" opacity={0.55}><circle cx={24} cy={-444} r={3.2} /><circle cx={44} cy={-442} r={3.2} /></g> : <FaceBits face={face} t={t} />}
      </OnHead>
    </g>
  );
};
export const Hero11: React.FC<FigP> = (p) => <Fig {...p} look={HERO11} helmet={HELMET} helmetC={HELMET_HERO} />;
export const Mate11: React.FC<FigP> = (p) => <Fig {...p} look={MATE11} helmet={HELMET} helmetC={HELMET_MATE} net />;
export const Enemy11: React.FC<FigP> = (p) => <Fig {...p} look={ENEMY11} helmet={HELMET_EN} helmetC="#26292c" faceless />;

/* ---------- poses (arms are Stick's [elbow, hand], body frame, facing right) ---------- */
export const AIM_F: Arm = HOLD_F, AIM_B: Arm = HOLD_B;                                  // rifle at the shoulder
export const READ_F: Arm = [[30, -306], [52, -330]], READ_B: Arm = [[40, -314], [64, -336]];      // letter held in both hands
export const BUTT_F: Arm = [[44, -296], [70, -326]], BUTT_B: Arm = [[10, -300], [-34, -318]];      // rifle-butt jab: rifle reversed, butt forward
export const THROW_F: Arm = [[-10, -330], [-30, -420]], THROW_B: Arm = [[40, -300], [70, -300]]; // grenade cocked back
/** crouched low against a slope: knees up, sitting back */
// (leg points are in the standing body frame, before the hip drops by `off`; feet land on the ground at y = -off)
export const CROUCH: NonNullable<FigP["legsCustom"]> = { F: [[96, -190], [44, -92]], B: [[84, -184], [22, -94]], off: 96 };
export const KNEEL: NonNullable<FigP["legsCustom"]> = { F: [[96, -196], [72, -100]], B: [[-30, -104], [-122, -96]], off: 100 };

/* ---------- cast sheet ---------- */
export const D11CS_W = 2600, D11CS_H = 1560;
const NIGHT11 = { rim: "#ffae6a", shade: "#1d2c4a" };
const Lab: React.FC<{ x: number; t: string }> = ({ x, t }) => <text x={x} y={1500} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">{t}</text>;
/** the rifle reversed for the butt strike: butt forward (right), muzzle back over his shoulder */
export const RifleReversed: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(-1 1)`}><Rifle11 x={0} y={0} mag={false} empty /></g>;
const Head: React.FC<{ x: number; y: number; name: string; id: string; children: React.ReactNode }> = ({ x, y, name, id, children }) => (
  <g transform={`translate(${x} ${y})`}><defs><clipPath id={`hc${id}`}><rect width={300} height={330} rx={16} /></clipPath></defs><rect width={300} height={330} rx={16} fill="#2f3747" />
    <g clipPath={`url(#hc${id})`}><g transform="translate(110 1195) scale(2.3)">{children}</g></g>
    <text x={150} y={372} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#dfe2e4">{name}</text></g>
);
export const Day11CastSheet: React.FC = () => {
  const F = 1380, r = runCycle(0.15, 0.8), re = runCycle(0.6, 0.85);
  const L = (id: string, el: React.ReactNode) => <Lit10 id={id} dir={[1, -0.5]} {...NIGHT11} u={1} rimS={0.35} shadeO={0.35} bloom={0.12}>{el}</Lit10>;
  const X = (i: number) => 150 + i * 238;
  return (
    <AbsoluteFill style={{ background: "#232833" }}><svg viewBox={`0 0 ${D11CS_W} ${D11CS_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      <defs><linearGradient id="csbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#151b26" /><stop offset="1" stopColor="#3a3f4a" /></linearGradient></defs>
      <rect width={D11CS_W} height={F} fill="url(#csbg)" /><rect y={F} width={D11CS_W} height={D11CS_H - F} fill="#2c2f34" />
      <text x={40} y={58} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1f3f4">Day 11 · COME HOME · cast (top: faces, close · bottom: real size)</text>
      {(["fear", "read", "locked", "shout"] as Face11[]).map((fc, i) => <Head key={fc} x={40 + i * 330} y={90} id={`h${i}`} name={["Afraid", "Reading", "Locked in", "Charging"][i]}>{L(`hf${i}`, <Hero11 x={0} y={0} face={fc} t={0.4} />)}</Head>)}
      <Head x={1360} y={90} id="hm" name="Teammate">{L("hfm", <Mate11 x={0} y={0} face="calm" />)}</Head>
      <Head x={1690} y={90} id="he" name="Enemy">{L("hfe", <Enemy11 x={0} y={0} />)}</Head>
      <Head x={2020} y={90} id="hp" name="The photo">{L("hfp", <Hero11 x={0} y={0} face="read" armF={[[30, -300], [56, -326]]} armB={[[40, -310], [58, -328]]} holdF={<Ultrasound x={58} y={-334} s={1} r={-8} />} />)}</Head>
      {/* bottom: real size */}
      {[
        ["In the crater", L("b0", <Hero11 x={X(0)} y={F} legsCustom={CROUCH} lean={-8} face="fear" t={0.2} />)],
        ["Reading", L("b1", <Hero11 x={X(1)} y={F} legsCustom={KNEEL} face="read" armF={READ_F} armB={READ_B} holdF={<Letter x={58} y={-338} s={1} />} />)],
        ["Run + fire", L("b2", <Hero11 x={X(2)} y={F} face="shout" photo lean={r.lean} legsCustom={r.legs} footRoll armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-7} fire={1} />} />)],
        ["Empty: click", L("b3", <Hero11 x={X(3)} y={F} face="locked" photo armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-7} empty mag={false} />} />)],
        ["Rifle butt", L("b4", <Hero11 x={X(4)} y={F} face="shout" photo lean={12} armF={BUTT_F} armB={BUTT_B} holdF={<RifleReversed x={70} y={-326} r={4} />} />)],
        ["Throw", L("b5", <Hero11 x={X(5)} y={F} face="locked" photo lean={-8} armF={THROW_F} armB={THROW_B} holdF={<Grenade x={-30} y={-428} s={1} pin={false} />} />)],
        ["Teammate", L("b6", <Mate11 x={X(6) + 40} y={F} face="calm" />)],
        ["Covering fire", L("b7", <Mate11 x={X(7) + 10} y={F} legsCustom={KNEEL} face="shout" armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-7} fire={1} />} />)],
        ["Enemy", L("b8", <Enemy11 x={X(8) + 120} y={F} flip armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} />)],
        ["Enemy charging", L("b9", <Enemy11 x={X(9) + 160} y={F} flip lean={re.lean} legsCustom={re.legs} footRoll armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} />)],
      ].map(([name, el], i) => <g key={i}>{el}<text x={X(i) + [0, 0, 30, 30, 20, 0, 40, 30, 100, 140][i]} y={1460} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">{name as string}</text></g>)}
    </svg></AbsoluteFill>
  );
};
