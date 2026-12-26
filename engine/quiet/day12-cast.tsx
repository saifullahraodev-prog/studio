// Day 12 ("KEPT ME HUMAN") cast + props. Stick figures in the channel's line style, a person ~490 px at s = 1 (1 m ~ 280 px).
//   HERO12   our white-faced hero with the owner's "John Wick look": long dark hair slicked back to the collar, a short dark
//            beard, a black suit, a dark shirt and a black tie. No name, no logo.
//   RUNNER12 the man who killed the dog: a skinny figure in a loud wine suit with a gold chain, slick hair.
//   GUARD12  the club's guards: gray suits, an earpiece wire; all the same so they can be re-used.
//   WIFE12   his wife in the flashback: pale, a hospital gown, a soft head scarf.
//   Props: Pistol12 (~20 cm), Puppy12 (a beagle puppy ~32 cm long, red collar), Collar12 (the red collar on its own),
//          PuppyBox12 (a 40 x 30 cm box with the note "So you won't be alone."). Red only on the collar and blood.
// Head frame (Stick): head circle (4,-440) r 46, eyes ~(24,-444) and (44,-442), mouth ~(33,-420); facing right.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Stick, type Eye } from "./day01-cast";
import { OnHead } from "./day08-cast";
import { runCycle } from "./day04-cast";
import { Lit10 } from "./day10-keys";
import { RIM12, Pencil12 } from "./day12-sets";

type P = [number, number]; type Arm = [P, P]; type Look = React.ComponentProps<typeof Stick>["look"];
const INK = "#121416";
export const COLLAR_RED = "#e3262e", BLOOD12 = "#c41e24";
export const HERO12: Look = { skin: "#ffffff", hair: "#1d1a1f", style: "bald", top: "#1e1f24", bottom: "#191a1e", shoe: "#0d0e10" };
export const RUNNER12: Look = { skin: "#c9ced3", hair: "#2a2320", style: "short", top: "#6e2a3e", bottom: "#5c2333", shoe: "#2a1e1a" };
export const GUARD12: Look = { skin: "#9aa0a6", hair: "#2a2e33", style: "short", top: "#4a4f57", bottom: "#3d4147", shoe: "#1c1e21" };
export const WIFE12: Look = { skin: "#eeebe6", hair: "#6a5648", style: "bald", top: "#cfdde4", bottom: "#c3d3db", shoe: "#d8e2e7" };

/** long hair slicked straight back, falling to the collar behind */
export const HAIR_WICK = "M42,-476 C24,-496 -28,-498 -48,-466 C-60,-440 -60,-404 -52,-374 C-46,-360 -32,-360 -26,-372 C-32,-394 -30,-418 -22,-434 C-12,-452 12,-462 40,-464 Z";
/** a loose strand by the temple */
const STRAND = "M30,-470 C14,-474 -4,-470 -14,-456 C-18,-446 -18,-436 -14,-428";

/* ---------- faces ---------- */
export type Face12 = "cold" | "calm" | "pain" | "fury" | "soft" | "sneer" | "fear" | "smile";
const FACE: Record<Face12, { eye: Eye; brow: number }> = {
  cold: { eye: "open", brow: -1 }, calm: { eye: "open", brow: 0 }, pain: { eye: "shut", brow: 1 }, fury: { eye: "open", brow: -1.2 },
  soft: { eye: "soft", brow: 0.6 }, sneer: { eye: "soft", brow: -0.4 }, fear: { eye: "wide", brow: 1.2 }, smile: { eye: "soft", brow: 0.3 },
};
const Mouth: React.FC<{ face: Face12; c?: string }> = ({ face, c = INK }) => (
  <g stroke={c} fill="none" strokeLinecap="round">
    {(face === "cold" || face === "calm") && <path d="M25,-420 L41,-421" strokeWidth={3.6} />}
    {face === "pain" && <path d="M24,-418 Q30,-424 34,-419 Q38,-424 43,-418" strokeWidth={3} />}
    {face === "fury" && <path d="M24,-424 Q33,-426 42,-424 Q41,-410 33,-409 Q25,-410 24,-424 Z" fill="#2a2d31" strokeWidth={2.6} />}
    {face === "soft" && <path d="M26,-420 Q33,-423 40,-420" strokeWidth={3.2} />}
    {face === "smile" && <path d="M26,-422 Q33,-414 41,-421" strokeWidth={3.2} />}
    {face === "sneer" && <path d="M24,-418 Q32,-418 36,-422 Q40,-426 44,-426" strokeWidth={3.2} />}
    {face === "fear" && <ellipse cx={33} cy={-419} rx={5} ry={6.5} fill="#2a2d31" strokeWidth={2.4} />}
  </g>
);
/** his beard: short, dark, round the jaw, with a light mouth gap so the expression still reads */
/** stubble: a faint shadow on the jaw, no outline (owner: the beard was too much) */
export const Stubble: React.FC = () => <path d="M-12,-436 C-10,-416 0,-400 12,-395 C24,-391 38,-397 47,-414 C40,-410 34,-409 30,-410 C20,-412 12,-416 6,-422 C0,-428 -6,-436 -8,-440 Z" fill="#6d6873" opacity={0.28} />;
const Beard: React.FC = () => (
  <g>
    {/* a full short beard (owner round 2): sideburn from the hair, down the whole side of the face, round the jaw and chin,
        open under the mouth; the moustache joins it at the mouth corners */}
    <path d="M-22,-452 C-12,-442 -2,-434 8,-430 C14,-428 18,-424 20,-418 C24,-413 30,-411 34,-411 C40,-411 45,-413 49,-417 C52,-414 54,-408 52,-402 C47,-392 34,-386 18,-386 C0,-386 -16,-394 -26,-406 C-30,-420 -30,-438 -22,-452 Z" fill="#2b282e" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    <path d="M19,-421 Q24,-431 33,-428 Q36,-426 38,-428 Q46,-431 51,-420 Q46,-423 38,-423 Q35,-421 32,-423 Q24,-424 19,-421 Z" fill="#2b282e" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    <path d="M-12,-430 L-8,-420 M0,-424 L2,-414 M-16,-414 L-10,-404" stroke="#4a454e" strokeWidth={2} strokeLinecap="round" />
  </g>
);

type FigP = { x: number; y: number; s?: number; flip?: boolean; lean?: number; tilt?: number; face?: Face12; armF?: Arm; armB?: Arm; holdF?: React.ReactNode; holdB?: React.ReactNode; holdM?: React.ReactNode; legsCustom?: React.ComponentProps<typeof Stick>["legsCustom"]; legs?: React.ComponentProps<typeof Stick>["legs"]; footRoll?: boolean; eye?: Eye; dim?: number; blood?: number; tear?: number };
const offOf = (p: FigP) => (p.legsCustom as { off?: number } | undefined)?.off ?? (p.legs === "sit" ? 105 : 0);
/** a small red mark (a hit): a splash on the chest */
export const Hit12: React.FC<{ o?: number; at?: P }> = ({ o = 1, at = [10, -330] }) => o > 0 ? <g opacity={o}><path d={`M${at[0] - 10},${at[1] - 6} q8,-12 18,-2 q10,8 2,16 q-10,8 -18,0 q-8,-6 -2,-14 Z`} fill={BLOOD12} stroke={INK} strokeWidth={2} /><circle cx={at[0] + 16} cy={at[1] + 14} r={3.5} fill={BLOOD12} /></g> : null;

export const Hero12: React.FC<FigP & { beard?: "full" | "stubble" | "none"; tie?: boolean }> = ({ face = "cold", blood = 0, beard = "full", tie = true, tear = 0, ...p }) => {
  const f = FACE[face], ty = -432 + 18 * tear;
  return (
    <g>
      <Stick {...p} look={HERO12} hairD={HAIR_WICK} eye={p.eye ?? f.eye} brow={f.brow}
        holdM={<g>{/* dark shirt V, black tie, lapels */}
          <path d="M-10,-386 L10,-344 L26,-386 Z" fill="#33343b" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          {tie ? <path d="M9,-380 L6,-366 L12,-310 L18,-366 L14,-380 Z" fill="#08080a" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" /> : <path d="M2,-384 L10,-366 L20,-384" stroke="#eeeef2" strokeWidth={3} fill="none" strokeLinejoin="round" />}
          <path d="M-12,-386 L4,-340 M28,-386 L16,-340" stroke="#2c2d33" strokeWidth={4} strokeLinecap="round" />
          <Hit12 o={blood} at={[-6, -318]} />{p.holdM}</g>} />
      <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
        {beard === "full" ? <Beard /> : beard === "stubble" ? <Stubble /> : null}<Mouth face={face} />
        <path d={STRAND} stroke="#1d1a1f" strokeWidth={5} fill="none" strokeLinecap="round" />
        {tear > 0 && <g opacity={Math.min(1, tear * 4)}><path d={`M44,-434 L44,${ty - 6}`} stroke="#bfe6ff" strokeWidth={3} opacity={0.6} strokeLinecap="round" />
          <path d={`M44,${ty - 9} Q49,${ty} 44,${ty + 4} Q39,${ty} 44,${ty - 9} Z`} fill="#dff3ff" stroke="#7fb8dc" strokeWidth={1.5} /></g>}
      </OnHead>
    </g>
  );
};
export const Runner12: React.FC<FigP> = ({ face = "sneer", blood = 0, ...p }) => {
  const f = FACE[face];
  return (
    <g>
      <Stick {...p} look={RUNNER12} hairD="M-38,-440 C-42,-482 -4,-494 30,-488 C46,-484 54,-474 52,-462 C30,-470 4,-470 -10,-462 C-22,-456 -30,-446 -34,-428 Z" eye={p.eye ?? f.eye} brow={f.brow}
        holdM={<g><path d="M-14,-386 Q6,-346 26,-386" stroke="#e2b84a" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={6} cy={-350} r={6} fill="#e2b84a" stroke={INK} strokeWidth={2} />
          <path d="M-8,-386 L8,-352 L22,-386 Z" fill="#e9dcc0" stroke={INK} strokeWidth={2} /><Hit12 o={blood} at={[-6, -316]} />{p.holdM}</g>} />
      <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><Mouth face={face} /></OnHead>
    </g>
  );
};
export const Guard12: React.FC<FigP> = ({ face = "calm", blood = 0, ...p }) => {
  const f = FACE[face];
  return (
    <g>
      <Stick {...p} look={GUARD12} eye={p.eye ?? f.eye} brow={f.brow}
        holdM={<g><path d="M-8,-386 L8,-350 L22,-386 Z" fill="#e3e6e9" stroke={INK} strokeWidth={2} /><path d="M7,-380 L10,-330" stroke="#1c1e21" strokeWidth={7} strokeLinecap="round" /><Hit12 o={blood} at={[-6, -316]} />{p.holdM}</g>} />
      <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
        <Mouth face={face} /><path d="M-6,-436 q-8,10 -2,18 q6,8 -2,16 q-6,8 0,16" stroke="#e8ecef" strokeWidth={2.4} fill="none" /><circle cx={-6} cy={-436} r={4.5} fill="#1c1e21" />
      </OnHead>
    </g>
  );
};
/** her own hair (owner round 2: natural, complete): volume on top, a soft side part, falling behind to the shoulders */
export const HAIR_WIFE = "M48,-470 C40,-494 8,-502 -18,-497 C-48,-490 -64,-466 -64,-434 C-64,-402 -66,-370 -60,-340 C-56,-326 -44,-322 -38,-332 C-32,-324 -20,-328 -20,-340 C-26,-366 -26,-396 -22,-418 C-16,-442 -2,-456 20,-462 C32,-465 42,-464 48,-470 Z";
const WIFE_LOCK = "M44,-474 C30,-482 8,-478 -4,-462 C-12,-450 -14,-436 -12,-424";
export const Wife12: React.FC<FigP & { hair?: boolean }> = ({ face = "smile", hair = true, ...p }) => {
  const f = FACE[face];
  return (
    <g>
      <Stick {...p} look={hair ? { ...WIFE12, hair: "#6a5648" } : WIFE12} hairD={hair ? HAIR_WIFE : undefined} shawl={hair ? undefined : "#a99cc4"} eye={p.eye ?? f.eye} brow={f.brow} />
      <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><Mouth face={face} /><ellipse cx={46} cy={-428} rx={7} ry={4} fill="#f0b8b8" opacity={0.35} />{hair && <path d={WIFE_LOCK} stroke="#8a7462" strokeWidth={4} fill="none" strokeLinecap="round" />}{hair && <path d="M-40,-470 C-50,-440 -50,-400 -46,-360" stroke="#8a7462" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />}</OnHead>
    </g>
  );
};

/* ---------- props ---------- */
/** a black pistol (~20 cm = 56 px), origin = the grip in the hand, barrel along +x; fire = muzzle flash; open = slide locked back (empty) */
export const Pistol12: React.FC<{ x: number; y: number; r?: number; fire?: number; open?: boolean; s?: number }> = ({ x, y, r = 0, fire = 0, open = false, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {fire > 0 && <g opacity={fire}><path d="M58,-14 L96,-26 L84,-12 L108,-8 L84,-2 L96,10 L58,-4 Z" fill="#fff3c2" stroke="#ffb54a" strokeWidth={3} strokeLinejoin="round" /><circle cx={60} cy={-9} r={16} fill="#ffe08a" opacity={0.6} /></g>}
    <path d="M-10,8 L-4,-6 L8,-6 L12,26 L-2,28 Z" fill="#1b1c1f" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    <rect x={-12 + (open ? -8 : 0)} y={-18} width={70} height={14} rx={3} fill="#24262a" stroke={INK} strokeWidth={2.4} />
    <rect x={-6} y={-6} width={52} height={7} fill="#17181b" stroke={INK} strokeWidth={2} />
    <path d="M10,0 Q14,10 22,6" fill="none" stroke={INK} strokeWidth={2.4} />
    {open && <rect x={46} y={-16} width={12} height={10} fill="#3a3c41" />}
  </g>
);
/** the red collar on its own (with a little gold tag); hang = dangling from a hand at (x,y) */
export const Collar12: React.FC<{ x: number; y: number; s?: number; r?: number; hang?: boolean }> = ({ x, y, s = 1, r = 0, hang = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {hang ? <ellipse cx={0} cy={26} rx={13} ry={26} fill="none" stroke={COLLAR_RED} strokeWidth={7} /> : <ellipse cx={0} cy={0} rx={24} ry={9} fill="none" stroke={COLLAR_RED} strokeWidth={7} />}
    {hang ? <ellipse cx={0} cy={26} rx={13} ry={26} fill="none" stroke={INK} strokeWidth={1.4} /> : null}
    <circle cx={hang ? 0 : 0} cy={hang ? 54 : 9} r={6} fill="#e2b84a" stroke={INK} strokeWidth={2} />
  </g>
);
/** a beagle puppy, side-on facing right, ~32 cm (s 1 = 92 px long); origin = between the paws on the ground.
 *  held = legs hanging (in someone's hands); lick 0..1 = tongue out; tail 0..1 wag phase */
export const Puppy12: React.FC<{ x: number; y: number; s?: number; held?: boolean; lick?: number; tail?: number; flip?: boolean; collar?: boolean }> = ({ x, y, s = 1, held = false, lick = 0, tail = 0, flip = false, collar = true }) => {
  const brown = "#b5773e", white = "#f6f1e8", dark = "#3c2a1e", leg = held ? 14 : 0, wag = Math.sin(tail * Math.PI * 2) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M-44,-40 Q-60,${-62 - wag * 0.4} ${-54 + wag * 0.3},${-78 - wag * 0.2}`} stroke={brown} strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={-54 + wag * 0.3} cy={-78 - wag * 0.2} r={5} fill={white} stroke={INK} strokeWidth={1.8} />
      {[[-30, 0], [-18, 0], [18, 0], [30, 0]].map(([lx], k) => <path key={k} d={`M${lx},-26 L${lx + (held ? (k < 2 ? -6 : 6) : 0)},${-4 + leg}`} stroke={k % 2 ? brown : white} strokeWidth={10} strokeLinecap="round" />)}
      {[[-30], [-18], [18], [30]].map(([lx], k) => <ellipse key={k} cx={lx + (held ? (k < 2 ? -6 : 6) : 0)} cy={-2 + leg} rx={7} ry={4.5} fill={white} stroke={INK} strokeWidth={1.8} />)}
      <ellipse cx={0} cy={-36} rx={46} ry={22} fill={white} stroke={INK} strokeWidth={2.6} />
      <path d="M-34,-50 Q-6,-64 22,-52 Q14,-34 -8,-34 Q-28,-34 -34,-50 Z" fill={brown} />
      <path d="M-20,-46 Q-4,-56 12,-50" stroke={dark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
      {collar && <g><path d="M30,-56 Q38,-38 48,-30" stroke={COLLAR_RED} strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={42} cy={-30} r={4.5} fill="#e2b84a" stroke={INK} strokeWidth={1.6} /></g>}
      <circle cx={48} cy={-62} r={22} fill={brown} stroke={INK} strokeWidth={2.6} />
      <path d="M50,-84 Q46,-62 54,-44 Q64,-56 62,-80 Z" fill={white} />
      <ellipse cx={66} cy={-54} rx={14} ry={10} fill={white} stroke={INK} strokeWidth={2.2} />
      <ellipse cx={77} cy={-58} rx={5} ry={4} fill="#1a1414" />
      {lick > 0 && <path d={`M66,-46 q4,${10 * lick} 10,${12 * lick} q6,-4 2,${-12 * lick}`} fill="#f28aa0" stroke={INK} strokeWidth={1.6} />}
      <circle cx={56} cy={-68} r={3.6} fill="#1a1414" /><circle cx={57} cy={-69.5} r={1.2} fill="#fff" />
      <path d="M38,-78 Q26,-70 28,-46 Q36,-40 42,-52 Q44,-66 38,-78 Z" fill={dark} stroke={INK} strokeWidth={2.2} />
    </g>
  );
};
/** the box she gives him (40 x 30 cm; s 1 = 112 x 84 px), lid open, a small tag note on the front */
export const PuppyBox12: React.FC<{ x: number; y: number; s?: number; note?: number }> = ({ x, y, s = 1, note = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-56,-84 L-74,-110 L-10,-100 L-6,-84 Z M56,-84 L74,-110 L10,-100 L6,-84 Z" fill="#c9a27a" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    <rect x={-56} y={-84} width={112} height={84} rx={4} fill="#d6b48c" stroke={INK} strokeWidth={2.6} />
    <rect x={-56} y={-84} width={112} height={10} fill="#bf996f" />
    {note > 0 && <g opacity={note} transform="rotate(-4)"><rect x={-40} y={-60} width={80} height={36} rx={3} fill="#fbf7ee" stroke={INK} strokeWidth={1.8} />
      <text x={0} y={-45} textAnchor="middle" fontFamily="Segoe Print, Comic Sans MS, cursive" fontSize={11} fill="#3a3a44">So you won't</text>
      <text x={0} y={-31} textAnchor="middle" fontFamily="Segoe Print, Comic Sans MS, cursive" fontSize={11} fill="#3a3a44">be alone. ♥</text></g>}
  </g>
);

/* ---------- poses (body frame, facing right) ---------- */
export const AIM1_F: Arm = [[60, -360], [118, -372]], AIM1_B: Arm = [[54, -350], [112, -366]];   // pistol at arm's length, both hands
export const PUNCH_F: Arm = [[70, -372], [146, -384]], GUARD_B: Arm = [[30, -330], [56, -380]];   // a straight punch, the back hand up
export const STAB_F: Arm = [[56, -300], [96, -250]];                                            // a downward stab (the pencil point down)
export const HOLD_PUP_F: Arm = [[40, -316], [72, -330]], HOLD_PUP_B: Arm = [[30, -306], [50, -322]];

/* ---------- cast sheet ---------- */
export const D12CS_W = 2600, D12CS_H = 1560;
const Head: React.FC<{ x: number; y: number; name: string; id: string; children: React.ReactNode; bg?: string }> = ({ x, y, name, id, children, bg = "#2a2433" }) => (
  <g transform={`translate(${x} ${y})`}><defs><clipPath id={`hc${id}`}><rect width={300} height={330} rx={16} /></clipPath></defs><rect width={300} height={330} rx={16} fill={bg} />
    <g clipPath={`url(#hc${id})`}><g transform="translate(110 1195) scale(2.3)">{children}</g></g>
    <text x={150} y={372} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#e6e2ea">{name}</text></g>
);
const WARM12 = { rim: "#ffd59a", shade: "#6a5a50" };
export const Day12CastSheet: React.FC = () => {
  const F = 1380, r = runCycle(0.2, 0.85);
  const L = (id: string, el: React.ReactNode, warm = false) => <Lit10 id={id} dir={[1, -0.5]} {...(warm ? WARM12 : RIM12)} u={1} rimS={0.4} shadeO={0.35} bloom={0.12}>{el}</Lit10>;
  const X = (i: number) => 150 + i * 250;
  return (
    <AbsoluteFill style={{ background: "#1c1822" }}><svg viewBox={`0 0 ${D12CS_W} ${D12CS_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      <defs><linearGradient id="cs12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15121b" /><stop offset="1" stopColor="#2e2838" /></linearGradient></defs>
      <rect width={D12CS_W} height={F} fill="url(#cs12)" /><rect y={F} width={D12CS_W} height={D12CS_H - F} fill="#141117" />
      <text x={40} y={58} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1eff4">Day 12 · KEPT ME HUMAN · cast (top: faces, close · bottom: real size)</text>
      {(["cold", "fury", "pain", "soft"] as Face12[]).map((fc, i) => <Head key={fc} x={40 + i * 320} y={90} id={`h${i}`} name={["Cold", "Fighting", "Hurt", "With her"][i]}>{L(`hf${i}`, <Hero12 x={0} y={0} face={fc} />)}</Head>)}
      <Head x={1330} y={90} id="hr" name="The runner">{L("hfr", <Runner12 x={0} y={0} face="sneer" />)}</Head>
      <Head x={1650} y={90} id="hg" name="Guard">{L("hfg", <Guard12 x={0} y={0} />)}</Head>
      <Head x={1970} y={90} id="hw" name="His wife" bg="#5a4c44">{L("hfw", <Wife12 x={0} y={0} face="smile" />, true)}</Head>
      <g transform="translate(2290 90)"><rect width={280} height={330} rx={16} fill="#5a4c44" /><g transform="translate(120 250) scale(2.2)"><Puppy12 x={0} y={0} lick={0.6} tail={0.2} /></g>
        <text x={140} y={372} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#e6e2ea">The puppy</text></g>
      {[
        ["Pistol up", L("b0", <Hero12 x={X(0)} y={F} armF={AIM1_F} armB={AIM1_B} holdF={<Pistol12 x={AIM1_F[1][0]} y={AIM1_F[1][1]} fire={1} />} />)],
        ["Punch", L("b1", <Hero12 x={X(1)} y={F} face="fury" lean={8} armF={PUNCH_F} armB={GUARD_B} legsCustom={r.legs} />)],
        ["The pencil", L("b2", <Hero12 x={X(2)} y={F} face="fury" lean={14} armF={STAB_F} armB={GUARD_B} holdF={<Pencil12 x={STAB_F[1][0] + 4} y={STAB_F[1][1] + 36} r={-84} />} />)],
        ["Puppy in hand", L("b3", <Hero12 x={X(3)} y={F} face="soft" armF={HOLD_PUP_F} armB={HOLD_PUP_B} holdF={<Puppy12 x={66} y={-300} held s={1} lick={0.5} />} />)],
        ["Runner", L("b4", <Runner12 x={X(4) + 40} y={F} flip armF={[[30, -330], [60, -380]]} holdF={<Collar12 x={60} y={-380} />} />)],
        ["Runner, scared", L("b5", <Runner12 x={X(5) + 40} y={F} flip face="fear" lean={-10} armF={[[40, -350], [70, -420]]} armB={[[30, -350], [60, -416]]} />)],
        ["Guard", L("b6", <Guard12 x={X(6) + 40} y={F} flip />)],
        ["Guard, swing", L("b7", <Guard12 x={X(7) + 40} y={F} flip face="fury" lean={10} armF={PUNCH_F} armB={GUARD_B} />)],
        ["His wife", L("b8", <Wife12 x={X(8) + 40} y={F} face="smile" />, true)],
      ].map(([name, el], i) => <g key={i}>{el}<text x={X(i) + 20} y={1460} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#e6e2ea">{name as string}</text></g>)}
      {/* props at real size, then 3x */}
      <g transform="translate(2420 1380)"><Pistol12 x={-60} y={-420} /><Collar12 x={30} y={-440} /><PuppyBox12 x={0} y={-220} /><Puppy12 x={-10} y={-20} /></g>
    </svg></AbsoluteFill>
  );
};
export const _d12c = { BOLD };

/** owner change round 1: hero beard options + wife options, side by side */
export const D12CC_W = 1960, D12CC_H = 520;
export const Day12CastCompare: React.FC = () => {
  const L = (id: string, el: React.ReactNode, warm = false) => <Lit10 id={id} dir={[1, -0.5]} {...(warm ? WARM12 : RIM12)} u={1} rimS={0.4} shadeO={0.35} bloom={0.12}>{el}</Lit10>;
  return (
    <AbsoluteFill style={{ background: "#1c1822" }}><svg viewBox={`0 0 ${D12CC_W} ${D12CC_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      <Head x={40} y={40} id="ca" name="Cold">{L("cca", <Hero12 x={0} y={0} face="cold" />)}</Head>
      <Head x={360} y={40} id="cb" name="Fighting">{L("ccb", <Hero12 x={0} y={0} face="fury" />)}</Head>
      <Head x={680} y={40} id="cc" name="With her">{L("ccc", <Hero12 x={0} y={0} face="soft" />)}</Head>
      <Head x={1120} y={40} id="cd" name="Wife: smile" bg="#5a4c44">{L("ccd", <Wife12 x={0} y={0} />, true)}</Head>
      <Head x={1440} y={40} id="ce" name="Wife: weak" bg="#5a4c44">{L("cce", <Wife12 x={0} y={0} face="soft" tilt={-6} />, true)}</Head>
    </svg></AbsoluteFill>
  );
};
