// Day 15 ("TWO DOG TAGS") props + cast. Stick figures in the channel's line style, a person ~490 px at s = 1 (1 m ~ 280 px).
//   Grandpa15   now: white head, a thin grey fringe, round glasses, grey stubble, a warm brown cardigan over a pale shirt, TWO tags
//               on one ball chain round his neck (one wound with the red thread).
//   Kid15       about 8 (s ~0.72): white head, a small brown tuft, blue pyjamas, socks.
//   YoungG15    Grandpa at nineteen: the plain white hero in an olive uniform + helmet, his own tag on his chest.
//   Tommy15     the same age, a light-grey head (the side cast), olive, his tag with the RED THREAD on his chest.
// Props (drawn in their own units, scale to fit): DogTag15 (100 units = 50 mm), TagPair15 (two tags on a ball chain),
// Cup15 / Teapot15 (side view), all in ink outline + flat colour with one soft highlight.
import React from "react";
import { BOLD, MONO } from "./kit";
import { Stick } from "./day01-cast";
import { OnHead } from "./day08-cast";
import { Stubble } from "./day12-cast";
import { Soldier13, type Face13 } from "./day13-cast";

type P = [number, number]; type Arm = [P, P];
type Look = React.ComponentProps<typeof Stick>["look"]; type Legs = React.ComponentProps<typeof Stick>["legsCustom"];
const INK = "#121416";
export const THREAD = "#e0262f", STEEL = "#c3cad1", STEEL_D = "#8b949c", TEA = "#9a5a2a";

/* ================= props ================= */
/** one dog tag: rounded plate with the side notch and the chain hole on the left; stamped lines. (x, y) = the hole.
 *  name/num = the stamped text, thread = the red thread wound round it (0..1 = how much shows), r = rotation, s = scale */
export const DogTag15: React.FC<{ x?: number; y?: number; r?: number; s?: number; name?: string; num?: string; thread?: number; id: string; turn?: number }> = ({ x = 0, y = 0, r = 0, s = 1, name = "", num = "", thread = 0, id, turn = 1 }) => {
  // turn: 1 = face on, toward 0 = seen edge-on (squashes across its width), negative = the back
  const sx = Math.max(0.06, Math.abs(turn));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <defs><linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef1f4" /><stop offset="0.45" stopColor={STEEL} /><stop offset="1" stopColor={STEEL_D} /></linearGradient></defs>
      <g transform={`scale(${sx} 1)`}>
        {/* plate (hole at the origin, tag hangs DOWN from it: long axis vertical) */}
        <path d="M-27,6 Q-29,0 -22,-2 L22,-2 Q29,0 27,6 L27,92 Q27,100 19,100 L-19,100 Q-27,100 -27,92 L-27,52 Q-21,48 -21,42 Q-21,36 -27,32 Z" fill={`url(#${id}m)`} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
        <path d="M-21,10 L21,10 L21,90 L-21,90 Z" fill="none" stroke="#ffffff" strokeWidth={2} opacity={0.35} />
        <circle cx={0} cy={6} r={4.5} fill="#2a2d31" stroke={INK} strokeWidth={1.6} />
        {turn > 0 && <g fontFamily={MONO} fontWeight={600} fill="#4d545b" textAnchor="middle">
          <text x={3} y={34} fontSize={10.5} textLength={name ? 40 : undefined} lengthAdjust="spacingAndGlyphs">{name}</text>
          <text x={3} y={52} fontSize={9.5} textLength={num ? 38 : undefined} lengthAdjust="spacingAndGlyphs">{num}</text>
          <text x={0} y={68} fontSize={10} letterSpacing={0.5}>T42 A</text>
          <text x={0} y={84} fontSize={10} letterSpacing={0.5}>P</text>
        </g>}
        {/* a glint along the top edge */}
        <path d="M-18,4 Q0,1 18,4" stroke="#ffffff" strokeWidth={3} opacity={0.75} strokeLinecap="round" fill="none" />
        {thread > 0 && <g opacity={thread}>
          {[16, 92].map((yy, i) => <path key={i} d={`M-30,${yy + 6} L30,${yy - 6}`} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />)}
          {[16, 92].map((yy, i) => <path key={`c${i}`} d={`M-30,${yy + 6} L30,${yy - 6}`} stroke={THREAD} strokeWidth={5} strokeLinecap="round" />)}
          <path d="M28,86 q16,6 12,22 q-3,10 8,16" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M28,86 q16,6 12,22 q-3,10 8,16" stroke={THREAD} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        </g>}
      </g>
    </g>
  );
};
/** a ball chain between two points, sagging; d = bead spacing */
export const BallChain15: React.FC<{ a: P; b: P; sag?: number; d?: number; r?: number }> = ({ a, b, sag = 0, d = 9, r = 3.2 }) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / d));
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag;
  const at = (u: number): P => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * mx + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * my + u * u * b[1]];
  return <g>{Array.from({ length: n + 1 }, (_, i) => { const p = at(i / n); return <circle key={i} cx={p[0]} cy={p[1]} r={r} fill="#d2d8dd" stroke={INK} strokeWidth={1.3} />; })}</g>;
};
/** both tags hanging from one point (the ring under the hand / the chain's low point). a1/a2 = swing angles (deg) */
export const TagPair15: React.FC<{ x: number; y: number; s?: number; a1?: number; a2?: number; id: string; turn1?: number; turn2?: number }> = ({ x, y, s = 1, a1 = 0, a2 = 0, id, turn1 = 1, turn2 = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* the short drop chains to each tag */}
    <BallChain15 a={[0, 0]} b={[-14 + Math.sin((a1 * Math.PI) / 180) * 30, 26]} d={7} r={2.6} />
    <BallChain15 a={[0, 0]} b={[14 + Math.sin((a2 * Math.PI) / 180) * 30, 30]} d={7} r={2.6} />
    <DogTag15 id={`${id}a`} x={-14 + Math.sin((a1 * Math.PI) / 180) * 30} y={26} r={-a1 * 0.9 + 6} name="R. HAYES" num="31 204 776" turn={turn1} />
    <DogTag15 id={`${id}b`} x={14 + Math.sin((a2 * Math.PI) / 180) * 30} y={30} r={-a2 * 0.9 - 6} name="T. MILLER" num="31 198 042" thread={1} turn={turn2} />
  </g>
);
/** a teacup on a saucer, side view; origin = saucer bottom centre. fill 0..1 = tea level, steam 0..1, t = time (s) for the steam */
export const Cup15: React.FC<{ x: number; y: number; s?: number; fill?: number; steam?: number; t?: number; id: string }> = ({ x, y, s = 1, fill = 0, steam = 0, t = 0, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={`${id}c`}><path d="M-34,-62 L34,-62 Q32,-14 18,-8 L-18,-8 Q-32,-14 -34,-62 Z" /></clipPath></defs>
    <ellipse cx={0} cy={-3} rx={52} ry={7} fill="#f3efe6" stroke={INK} strokeWidth={3} />
    <path d="M30,-50 C54,-50 54,-22 26,-22" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d="M30,-50 C54,-50 54,-22 26,-22" fill="none" stroke="#f3efe6" strokeWidth={4.5} strokeLinecap="round" />
    <path d="M-34,-62 L34,-62 Q32,-14 18,-8 L-18,-8 Q-32,-14 -34,-62 Z" fill="#f3efe6" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
    {/* a thin blue band (the only pattern) */}
    <path d="M-33,-52 L33,-52" stroke="#5c86b8" strokeWidth={4} clipPath={`url(#${id}c)`} />
    <path d="M-24,-56 Q-26,-30 -14,-14" stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />
    {/* the tea surface seen just over the rim */}
    {fill > 0 && <ellipse cx={0} cy={-62} rx={33} ry={5 * fill} fill={TEA} stroke={INK} strokeWidth={1.6} />}
    <ellipse cx={0} cy={-62} rx={34} ry={4} fill="none" stroke={INK} strokeWidth={2.4} />
    {steam > 0 && [-12, 6, 18].map((dx, i) => { const ph = (t * 0.7 + i * 0.33) % 1; return <path key={i} d={`M${dx},${-70 - ph * 30} c-10,-16 10,-26 0,-44 c-8,-14 6,-22 2,-34`} stroke="#ffffff" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={steam * 0.55 * Math.sin(ph * Math.PI)} />; })}
  </g>
);
/** a brown betty teapot, side view, spout to the right; origin = base centre. tilt (deg, +) pours forward. pour 0..1 = the stream */
export const Teapot15: React.FC<{ x: number; y: number; s?: number; tilt?: number; pour?: number; to?: P }> = ({ x, y, s = 1, tilt = 0, pour = 0, to }) => {
  const sp: P = [98, -96];
  const a = (tilt * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
  const spW: P = [x + s * (sp[0] * c - sp[1] * sn), y + s * (sp[0] * sn + sp[1] * c)];
  return (
    <g>
      {pour > 0 && to && <path d={`M${spW[0]},${spW[1]} Q${spW[0] + 16 * s},${(spW[1] + to[1]) / 2} ${to[0]},${to[1]}`} stroke="#6a3a18" strokeWidth={9 * s * pour} fill="none" strokeLinecap="round" opacity={0.95} />}
      <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
        <path d="M54,-56 Q80,-62 98,-96 L104,-92 Q92,-50 62,-34 Z" fill="#7a3f1e" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M-58,-72 C-96,-74 -96,-26 -56,-30" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <path d="M-58,-72 C-96,-74 -96,-26 -56,-30" fill="none" stroke="#7a3f1e" strokeWidth={6.5} strokeLinecap="round" />
        <path d="M-64,-8 C-80,-44 -70,-92 -30,-102 L30,-102 C70,-92 80,-44 64,-8 Q60,0 50,0 L-50,0 Q-60,0 -64,-8 Z" fill="#8a4a24" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
        <path d="M-34,-104 Q0,-118 34,-104 Z" fill="#7a3f1e" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><circle cx={0} cy={-116} r={8} fill="#7a3f1e" stroke={INK} strokeWidth={2.6} />
        <path d="M-46,-80 Q-58,-50 -48,-20" stroke="#c98a5a" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** where the spout tip is (world), for aiming the stream */
export const spoutAt15 = (x: number, y: number, s: number, tilt: number): P => { const a = (tilt * Math.PI) / 180; return [x + s * (98 * Math.cos(a) + 96 * Math.sin(a)), y + s * (98 * Math.sin(a) - 96 * Math.cos(a))]; };

/* ================= cast ================= */
export const GRANDPA15: Look = { skin: "#ffffff", hair: "#d5d8dc", style: "grey", top: "#8a5a3c", bottom: "#4a4f5c", shoe: "#2a221d" };
export const KID15: Look = { skin: "#ffffff", hair: "#6a4330", style: "short", top: "#4f86d0", bottom: "#3f6db8", shoe: "#e9e4da" };
type FigP = { x: number; y: number; s?: number; flip?: boolean; lean?: number; tilt?: number; armF?: Arm; armB?: Arm; holdF?: React.ReactNode; holdB?: React.ReactNode; holdM?: React.ReactNode;
  legs?: "stand" | "walk" | "sit" | "lounge"; legsCustom?: Legs; eye?: React.ComponentProps<typeof Stick>["eye"]; brow?: number; tear?: number; pin?: "F" | "B" | "FB" };
const offOf = (p: FigP) => (p.legsCustom as { off?: number } | undefined)?.off ?? (p.legs === "sit" ? 105 : 0);
/** the chain + two tags resting on the chest (body frame). out = false hides them (when they are in his hand) */
const ChestTags: React.FC<{ id: string; one?: boolean; thread?: boolean }> = ({ id, one, thread }) => (
  <g>
    <path d="M-16,-386 Q-6,-332 6,-326 Q18,-332 26,-386" fill="none" stroke="#d2d8dd" strokeWidth={2.4} strokeDasharray="2.4 2" />
    <DogTag15 id={`${id}1`} x={one ? 6 : 2} y={-328} s={0.16} r={4} thread={one && thread ? 1 : 0} />
    {!one && <DogTag15 id={`${id}2`} x={10} y={-326} s={0.16} r={-8} thread={1} />}
  </g>
);
export const Grandpa15: React.FC<FigP & { tags?: boolean; id: string; mouth?: "flat" | "sad" | "soft" }> = ({ tags = true, id, mouth = "flat", ...p }) => (
  <g>
    <Stick {...p} look={GRANDPA15} cardigan glasses eye={p.eye ?? "soft"} brow={p.brow ?? 0.4}
      holdM={<g>{tags && <ChestTags id={`${id}t`} />}{p.holdM}</g>} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
      <Stubble />
      <g stroke={INK} fill="none" strokeLinecap="round" strokeWidth={3.4}>
        {mouth === "flat" && <path d="M26,-418 L40,-419" />}
        {mouth === "sad" && <path d="M25,-415 Q33,-421 41,-416" />}
        {mouth === "soft" && <path d="M26,-420 Q33,-415 40,-420" />}
      </g>
      {/* grey brows over the glasses */}
      <path d="M14,-462 Q24,-466 32,-462 M38,-461 Q46,-464 54,-459" stroke="#b9bdc2" strokeWidth={4} fill="none" strokeLinecap="round" />
    </OnHead>
  </g>
);
export const Kid15: React.FC<FigP & { mouth?: "o" | "flat" | "ask" }> = ({ mouth = "ask", ...p }) => (
  <g>
    <Stick {...p} s={p.s ?? 0.72} look={KID15} eye={p.eye ?? "open"} brow={p.brow ?? 0.6}
      holdM={<g>{/* pyjama buttons + collar */}<path d="M-14,-386 L6,-370 L24,-386" fill="none" stroke="#2f5a9a" strokeWidth={3} />{[-350, -320, -290].map((yy) => <circle key={yy} cx={6} cy={yy} r={3} fill="#e9e4da" stroke={INK} strokeWidth={1.2} />)}{p.holdM}</g>} />
    <OnHead x={p.x} y={p.y} s={p.s ?? 0.72} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
      <g stroke={INK} strokeLinecap="round" strokeWidth={3.2}>
        {mouth === "o" && <ellipse cx={33} cy={-418} rx={4.5} ry={6} fill="#2a2d31" />}
        {mouth === "ask" && <path d="M27,-418 Q33,-422 39,-417" fill="none" />}
        {mouth === "flat" && <path d="M27,-418 L39,-418" fill="none" />}
      </g>
    </OnHead>
  </g>
);
/** the soldiers: Day 13 bodies, colour-lifted; young Grandpa = the white "kid" look, Tommy = the grey side cast.
 *  tag = his own tag on his chest (Tommy's carries the red thread; `tagGone` once he has given it away) */
export const YoungG15: React.FC<FigP & { face?: Face13; id: string; blood?: number; dirt?: number; t?: number }> = ({ id, ...p }) => (
  <g style={{ filter: "saturate(1.45) brightness(1.06)" }}>
    <Soldier13 {...(p as React.ComponentProps<typeof Soldier13>)} kid holdM={<g><ChestTags id={`${id}t`} one />{p.holdM}</g>} />
  </g>
);
export const Tommy15: React.FC<FigP & { face?: Face13; id: string; blood?: number; dirt?: number; tagGone?: boolean }> = ({ id, tagGone, ...p }) => (
  <g style={{ filter: "saturate(1.45) brightness(1.06)" }}>
    <Soldier13 {...(p as React.ComponentProps<typeof Soldier13>)} v={1} holdM={<g>{!tagGone && <ChestTags id={`${id}t`} one thread />}{p.holdM}</g>} />
  </g>
);

/* ================= bubble ================= */
/** a speech bubble that pops in with a spring (k 0..1 = its pop), tail toward (tx, ty); lines centred */
export const Say15: React.FC<{ x: number; y: number; w: number; lines: string[]; tail: P; k?: number; fs?: number; shout?: boolean }> = ({ x, y, w, lines, tail, k = 1, fs = 54, shout }) => {
  if (k <= 0.001) return null;
  const h = lines.length * fs * 1.2 + 64, cx = x + w / 2, cy = y + h / 2, bx = Math.min(Math.max(tail[0], x + 70), x + w - 70);
  const sc = 0.6 + 0.4 * k, o = Math.min(1, k * 1.6);
  return (
    <g opacity={o} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
      <rect x={x + 8} y={y + 12} width={w} height={h} rx={38} fill="#000" opacity={0.28} />
      <path d={`M${bx - 34},${y + h - 6} L${tail[0]},${tail[1]} L${bx + 26},${y + h - 6} Z`} fill="#fffdf7" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx={38} fill={shout ? "#fff4e0" : "#fffdf7"} stroke={INK} strokeWidth={6} />
      <rect x={bx - 30} y={y + h - 12} width={52} height={14} fill={shout ? "#fff4e0" : "#fffdf7"} />
      {lines.map((tx, i) => <text key={i} x={cx} y={y + 30 + fs + i * fs * 1.2 - 6} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={fs} fill={INK} letterSpacing={0.5}>{tx}</text>)}
    </g>
  );
};
