// Day 13 ("ADVANCE", rifle era) cast + props. Stick figures in the channel's line style, a person ~490 px at s = 1 (1 m ~ 280 px).
//   CMD13    the commander: our white head, older, a scar across the left cheek, grey stubble, an officer's peaked cap,
//            a long dark-olive greatcoat (belted, brass buttons). Pistol. Our own character (no anime look).
//   SOLDIERS our men: olive uniforms + the Day 8 helmet, rifles. KID13 = the young one (afraid in the hook/speech).
//   ENEMY13  charcoal uniforms, the round enemy helmet, a GAS MASK (two round lenses + filter can): faceless, no markings.
//   Flag13   plain red cloth on a pole, no symbol (the key colour prop). Red only on the flag and blood.
// Head frame (Stick): head circle (4,-440) r 46, eyes ~(24,-444) and (44,-442), mouth ~(33,-420); facing right.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Stick, type Eye } from "./day01-cast";
import { OnHead, HOLD_F, HOLD_B, Dirt } from "./day08-cast";
import { HELMET } from "./day08-props";
import { runCycle } from "./day04-cast";
import { Lit10 } from "./day10-keys";
import { Rifle11, Grenade } from "./day11-props";
import { HELMET_EN, KNEEL } from "./day11-cast";
import { Pistol12, Stubble } from "./day12-cast";

type P = [number, number]; type Arm = [P, P]; type Look = React.ComponentProps<typeof Stick>["look"];
type Legs = React.ComponentProps<typeof Stick>["legsCustom"];
const INK = "#121416";
export const FLAG_RED = "#d92a2a", BLOOD13 = "#c41e24";
export const CMD13: Look = { skin: "#ffffff", hair: "#3e4436", style: "bald", top: "#4f5744", bottom: "#454c3b", shoe: "#1f211c" };
const COAT_SKIRT = "#4a5240";
export const SOL13: Look[] = [
  { skin: "#e9ecee", hair: "#59604e", style: "bald", top: "#7c8470", bottom: "#666d5c", shoe: "#2f3235" },
  { skin: "#c9ced2", hair: "#4f5546", style: "bald", top: "#6f7764", bottom: "#5c6252", shoe: "#2a2d30" },
  { skin: "#b6bbc0", hair: "#555c4b", style: "bald", top: "#737b67", bottom: "#60675a", shoe: "#2c2f32" },
];
export const KID13: Look = { skin: "#f4f6f7", hair: "#5e6553", style: "bald", top: "#828a75", bottom: "#6b7261", shoe: "#33363a" };
export const ENEMY13: Look = { skin: "#34373b", hair: "#222427", style: "bald", top: "#2b2e31", bottom: "#24272a", shoe: "#141618" };

/** an officer's peaked cap: tall crown tipped back a little, a dark band; the visor + badge are drawn on the head */
const CAP13 = "M-50,-470 C-62,-492 -54,-518 -10,-526 C34,-532 70,-522 70,-502 C70,-492 62,-484 58,-478 L58,-466 L-46,-466 Z";
const CapBits: React.FC = () => (
  <g>
    <path d="M-46,-482 L58,-482 L58,-466 L-46,-466 Z" fill="#23261f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M30,-468 Q62,-474 84,-466 Q68,-458 30,-460 Z" fill="#141512" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M36,-465 Q58,-468 74,-465" stroke="#5a5f66" strokeWidth={2} fill="none" opacity={0.7} />
    <ellipse cx={30} cy={-498} rx={8} ry={10} fill="#d9b44a" stroke={INK} strokeWidth={2.2} /><ellipse cx={30} cy={-498} rx={3.5} ry={4.5} fill="#a8832a" />
  </g>
);
/** the old scar: a pale line from under the left eye across the cheek, with stitch ticks */
const Scar: React.FC = () => (
  <g strokeLinecap="round">
    <path d="M-2,-446 Q2,-434 8,-424" stroke="#d48f8f" strokeWidth={3.6} fill="none" />
    <path d="M-3,-438 L5,-440 M2,-430 L9,-432" stroke="#c07a7a" strokeWidth={1.8} />
  </g>
);

/* ---------- faces ---------- */
export type Face13 = "calm" | "stern" | "shout" | "roar" | "pain" | "proud" | "fear" | "charge";
const FACE: Record<Face13, { eye: Eye; brow: number }> = {
  calm: { eye: "open", brow: 0 }, stern: { eye: "open", brow: -0.8 }, shout: { eye: "open", brow: -1.1 }, roar: { eye: "wide", brow: -1.4 },
  pain: { eye: "shut", brow: 1 }, proud: { eye: "soft", brow: 0.2 }, fear: { eye: "wide", brow: 1.2 }, charge: { eye: "open", brow: -1 },
};
const Mouth: React.FC<{ face: Face13 }> = ({ face }) => (
  <g stroke={INK} fill="none" strokeLinecap="round" strokeLinejoin="round" clipPath="url(#d13head)">
    <defs><clipPath id="d13head"><circle cx={4} cy={-440} r={44} /></clipPath></defs>
    {face === "calm" && <path d="M25,-420 L41,-421" strokeWidth={3.6} />}
    {face === "stern" && <path d="M24,-418 Q33,-422 42,-418" strokeWidth={3.6} />}
    {(face === "shout" || face === "charge") && <path d="M14,-428 Q25,-431 37,-428 Q35,-411 25,-410 Q15,-411 14,-428 Z" fill="#2a2d31" strokeWidth={2.6} />}
    {face === "roar" && <g><path d="M8,-432 Q24,-437 41,-431 Q37,-407 24,-405 Q11,-407 8,-432 Z" fill="#2a2d31" strokeWidth={2.8} /><path d="M12,-429 Q24,-433 38,-428 L37,-424 Q24,-428 13,-425 Z" fill="#f3f4f5" stroke="none" /></g>}
    {face === "pain" && <path d="M24,-418 Q30,-425 34,-419 Q38,-425 43,-418" strokeWidth={3} />}
    {face === "proud" && <path d="M26,-422 Q33,-415 41,-421" strokeWidth={3.2} />}
    {face === "fear" && <ellipse cx={33} cy={-419} rx={5} ry={6.5} fill="#2a2d31" strokeWidth={2.4} />}
  </g>
);
/** blood from a cut on the brow down the side of the face (after the explosion), + soot */
const Wound: React.FC<{ o: number }> = ({ o }) => o > 0 ? (
  <g opacity={o}>
    <path d="M-4,-462 Q-8,-448 -18,-438 Q-28,-426 -26,-408" stroke={BLOOD13} strokeWidth={4.2} fill="none" strokeLinecap="round" />
    <path d="M-10,-468 q8,-6 16,0 q-6,7 -16,0 Z" fill={BLOOD13} stroke={INK} strokeWidth={1.6} />
    <g fill="#3b3f44" opacity={0.18}><ellipse cx={-22} cy={-424} rx={12} ry={8} /><ellipse cx={30} cy={-402} rx={10} ry={5} /></g>
  </g>
) : null;

type FigP = { x: number; y: number; s?: number; flip?: boolean; lean?: number; tilt?: number; face?: Face13; armF?: Arm; armB?: Arm; holdF?: React.ReactNode; holdB?: React.ReactNode; holdM?: React.ReactNode; legsCustom?: Legs; footRoll?: boolean; eye?: Eye; blood?: number; dirt?: number; t?: number };
const offOf = (p: FigP) => (p.legsCustom as { off?: number } | undefined)?.off ?? 0;
/** a red splash (a hit) on the body */
export const Hit13: React.FC<{ o?: number; at?: P }> = ({ o = 1, at = [10, -330] }) => o > 0 ? <g opacity={o}><path d={`M${at[0] - 10},${at[1] - 6} q8,-12 18,-2 q10,8 2,16 q-10,8 -18,0 q-8,-6 -2,-14 Z`} fill={BLOOD13} stroke={INK} strokeWidth={2} /><circle cx={at[0] + 16} cy={at[1] + 14} r={3.5} fill={BLOOD13} /></g> : null;

export const Commander13: React.FC<FigP> = ({ face = "calm", blood = 0, dirt = 0, ...p }) => {
  const f = FACE[face];
  return (
    <g>
      <Stick {...p} look={CMD13} hairD={CAP13} skirt={offOf(p) > 40 ? undefined : COAT_SKIRT} eye={p.eye ?? f.eye} brow={f.brow}
        holdM={<g>{/* greatcoat: wide lapels, a belt, two rows of brass buttons, the collar up */}
          <path d="M-18,-388 L4,-350 L-4,-388 Z M26,-388 L12,-350 L20,-388 Z" fill="#3c4234" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M-24,-262 L26,-262 L26,-248 L-24,-248 Z" fill="#2a2d24" stroke={INK} strokeWidth={2.2} /><rect x={-2} y={-264} width={14} height={18} rx={2} fill="#c9a640" stroke={INK} strokeWidth={1.8} />
          {[-336, -306, -280].map((yy) => <g key={yy}><circle cx={0} cy={yy} r={3.6} fill="#d9b44a" stroke={INK} strokeWidth={1.4} /><circle cx={18} cy={yy} r={3.6} fill="#d9b44a" stroke={INK} strokeWidth={1.4} /></g>)}
          <path d="M-22,-384 L-34,-404 L-10,-394 Z M28,-384 L38,-404 L18,-394 Z" fill="#454c3b" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
          {offOf(p) > 40 && <path d="M-24,-248 L26,-248 Q34,-200 30,-150 Q-8,-138 -58,-146 Q-46,-200 -24,-248 Z" fill={COAT_SKIRT} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />}
          <Hit13 o={blood} at={[-4, -318]} />{p.holdM}</g>} />
      <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
        <Stubble /><Scar /><Mouth face={face} /><CapBits /><Wound o={blood} />{dirt > 0 && <Dirt o={dirt} />}
      </OnHead>
    </g>
  );
};

/** our soldiers: helmet with a chin strap; v = 0..2 picks the look, kid = the young one */
export const Soldier13: React.FC<FigP & { v?: number; kid?: boolean }> = ({ face = "calm", blood = 0, dirt = 0, v = 0, kid, ...p }) => {
  const f = FACE[face], look = kid ? KID13 : SOL13[v % 3];
  return (
    <g>
      <Stick {...p} look={{ ...look, hair: look.hair }} hairD={HELMET} eye={p.eye ?? f.eye} brow={f.brow}
        holdM={<g><path d="M-22,-300 L24,-300 L24,-290 L-22,-290 Z" fill="#4e5344" stroke={INK} strokeWidth={2} /><Hit13 o={blood} at={[-4, -318]} />{p.holdM}</g>} />
      <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}>
        <path d="M-44,-438 Q-12,-394 34,-400" stroke="#2f322a" strokeWidth={3.6} fill="none" />
        <Mouth face={face} />{dirt > 0 && <Dirt o={dirt} />}
        {kid && face === "fear" && [0, 1].map((k) => { const u = (((p.t ?? 0) * 0.6 + k * 0.5) % 1); return <path key={k} d={`M${-8 + k * 58},${-462 + u * 34} q4,6 0,9 q-4,-3 0,-9 Z`} fill="#cfe4f7" stroke={INK} strokeWidth={1.4} opacity={1 - u} />; })}
      </OnHead>
    </g>
  );
};

/** the gas mask, on the head frame: a rubber face plate, two round lenses with a glint, a filter can at the mouth */
const GasMask: React.FC<{ glint?: number }> = ({ glint = 0.6 }) => (
  <g>
    <path d="M-6,-470 C16,-480 50,-474 52,-450 C54,-424 46,-404 30,-398 C14,-394 0,-404 -6,-418 Z" fill="#1d1f21" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
    {[[20, -448, 10], [43, -446, 9]].map(([cx, cy, r], k) => <g key={k}><circle cx={cx} cy={cy} r={r + 3} fill="#3c4045" stroke={INK} strokeWidth={2} /><circle cx={cx} cy={cy} r={r} fill="#7d8a93" /><path d={`M${cx - r * 0.5},${cy - r * 0.4} q${r * 0.3},${-r * 0.4} ${r * 0.7},${-r * 0.3}`} stroke="#e6f2f8" strokeWidth={2.4} fill="none" opacity={glint} strokeLinecap="round" /></g>)}
    <path d="M28,-420 L50,-412 L50,-396 L30,-400 Z" fill="#2e3236" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    <ellipse cx={52} cy={-404} rx={7} ry={11} fill="#3a3e43" stroke={INK} strokeWidth={2.2} />
    {[-408, -402, -396].map((yy) => <path key={yy} d={`M48,${yy} L56,${yy}`} stroke="#1a1c1e" strokeWidth={1.6} />)}
    <path d="M-6,-436 Q-24,-436 -40,-444" stroke="#1d1f21" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);
export const Enemy13: React.FC<FigP & { glint?: number }> = ({ blood = 0, glint, ...p }) => (
  <g>
    <Stick {...p} look={ENEMY13} hairD={HELMET_EN} eye="none" holdM={<g><Hit13 o={blood} at={[-4, -318]} />{p.holdM}</g>} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={offOf(p)}><GasMask glint={glint} /></OnHead>
  </g>
);

/* ---------- props ---------- */
/** the red flag on a 2.2 m pole (s 1: pole 616 px), origin = the pole foot. t drives the wave (s), wind 0..1, torn adds rips */
export const Flag13: React.FC<{ x: number; y: number; s?: number; r?: number; t?: number; wind?: number; torn?: boolean; mud?: number; flat?: number; trail?: number }> = ({ x, y, s = 1, r = 0, t = 0, wind = 1, torn, mud = 0, flat = 0, trail = 0 }) => {
  const W = 250, H = 166, top = -616, n = 8;
  const pt = (u: number, v: number): P => {
    const wv = Math.sin(t * 5 - u * 4.2) * 16 * u * wind, sag = (1 - wind) * u * u * 120;
    const cx = 8 + u * W * (0.85 + 0.15 * wind) * (1 - 0.72 * flat) * (1 - 2 * trail);   // trail: the cloth streams back over the pole while it falls; flat: lying on the ground, the cloth pressed down along the pole
    return [cx, top + v * H * (1 + 0.2 * flat) + (wv + sag) * (1 - flat) + Math.sin(t * 3.1 - u * 3) * 4 * u * (1 - flat)];
  };
  const topEdge = Array.from({ length: n + 1 }, (_, i) => pt(i / n, 0)), botEdge = Array.from({ length: n + 1 }, (_, i) => pt(1 - i / n, 1));
  const d = `M${topEdge.map((q) => q.join(",")).join(" L")} L${botEdge.map((q) => q.join(",")).join(" L")} Z`;
  const fold = [0.3, 0.6].map((u) => { const a = pt(u, 0), b = pt(u + 0.04, 1); return `M${a.join(",")} L${b.join(",")}`; }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-5} y={top - 10} width={10} height={626} rx={4} fill="#6b5236" stroke={INK} strokeWidth={2.6} />
      <circle cx={0} cy={top - 14} r={9} fill="#c9a640" stroke={INK} strokeWidth={2.2} />
      <path d={d} fill={FLAG_RED} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={fold} stroke="#9e1c1c" strokeWidth={6} opacity={0.45} fill="none" strokeLinecap="round" />
      {torn && (() => { const a = pt(1, 0.25), b = pt(0.86, 0.4), c = pt(1, 0.55); return <path d={`M${a.join(",")} L${b.join(",")} L${c.join(",")} Z`} fill="#1a1c1e" opacity={0.85} />; })()}
      {mud > 0 && <path d={`M${pt(0.05, 0.6).join(",")} Q${pt(0.4, 1.05).join(",")} ${pt(0.7, 0.9).join(",")} L${pt(0.6, 1).join(",")} L${pt(0.05, 1).join(",")} Z`} fill="#4a3e30" opacity={0.7 * mud} />}
    </g>
  );
};

/* ---------- poses (body frame, facing right) ---------- */
export const RAISE_F: Arm = [[64, -420], [100, -500]];                     // arm straight up, pistol to the sky
export const POINT_F: Arm = [[62, -400], [122, -440]];                    // pistol pointing forward-up: "ADVANCE!"
export const SPEAK_F: Arm = [[46, -332], [84, -360]], SPEAK_B: Arm = [[-10, -300], [-12, -226]];   // speech: one open hand forward
export const PUSHUP_F: Arm = [[54, -250], [88, -200]];                     // pushing himself up off the knee
export const FLAG_F: Arm = [[66, -380], [86, -440]], FLAG_B: Arm = [[56, -310], [82, -340]];        // both hands on the flag pole
export { KNEEL, HOLD_F, HOLD_B };

/* ---------- cast sheet ---------- */
export const D13CS_W = 2600, D13CS_H = 1560;
const FIRE13 = { rim: "#ffae6a", shade: "#1d2738" };
const Head: React.FC<{ x: number; y: number; name: string; id: string; children: React.ReactNode }> = ({ x, y, name, id, children }) => (
  <g transform={`translate(${x} ${y})`}><defs><clipPath id={`hc${id}`}><rect width={280} height={330} rx={16} /></clipPath></defs><rect width={280} height={330} rx={16} fill="#2c3038" />
    <g clipPath={`url(#hc${id})`}><g transform="translate(100 1210) scale(2.3)">{children}</g></g>
    <text x={140} y={372} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={25} fill="#e3e5e8">{name}</text></g>
);
export const Day13CastSheet: React.FC = () => {
  const F = 1380, r = runCycle(0.2, 0.85), r2 = runCycle(0.65, 0.85);
  const L = (id: string, el: React.ReactNode) => <Lit10 id={id} dir={[1, -0.5]} {...FIRE13} u={1} rimS={0.4} shadeO={0.35} bloom={0.14}>{el}</Lit10>;
  const X = (i: number) => 140 + i * 232;
  const faces: [Face13, string, number][] = [["calm", "Speech", 0], ["shout", "ADVANCE!", 0], ["pain", "Hit", 1], ["roar", "GODDAMMIT!", 1], ["proud", "Sunrise", 0.6]];
  return (
    <AbsoluteFill style={{ background: "#1e222a" }}><svg viewBox={`0 0 ${D13CS_W} ${D13CS_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      <defs><linearGradient id="cs13" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141820" /><stop offset="0.7" stopColor="#3a3530" /><stop offset="1" stopColor="#5a4334" /></linearGradient></defs>
      <rect width={D13CS_W} height={F} fill="url(#cs13)" /><rect y={F} width={D13CS_W} height={D13CS_H - F} fill="#2b2620" />
      <text x={40} y={58} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1f3f4">Day 13 · ADVANCE (rifle era) · cast (top: faces, close · bottom: real size)</text>
      {faces.map(([fc, name, b], i) => <Head key={fc} x={40 + i * 300} y={90} id={`h${i}`} name={name}>{L(`hf${i}`, <Commander13 x={0} y={0} face={fc} blood={b} dirt={b > 0 ? 0.8 : 0} />)}</Head>)}
      <Head x={1560} y={90} id="hk" name="Young soldier">{L("hfk", <Soldier13 x={0} y={0} kid face="fear" t={0.3} />)}</Head>
      <Head x={1860} y={90} id="hs" name="Soldier">{L("hfs", <Soldier13 x={0} y={0} v={1} face="charge" />)}</Head>
      <Head x={2160} y={90} id="he" name="Enemy">{L("hfe", <Enemy13 x={0} y={0} />)}</Head>
      {[
        ["Commander", L("b0", <Commander13 x={X(0)} y={F} face="stern" />)],
        ["The speech", L("b1", <Commander13 x={X(1)} y={F} face="calm" armF={SPEAK_F} armB={SPEAK_B} />)],
        ["ADVANCE!", L("b2", <Commander13 x={X(2)} y={F} face="shout" lean={r.lean} legsCustom={r.legs} footRoll armF={POINT_F} holdF={<Pistol12 x={POINT_F[1][0]} y={POINT_F[1][1]} r={-22} />} />)],
        ["Getting up", L("b3", <Commander13 x={X(3)} y={F} face="pain" blood={1} dirt={0.8} legsCustom={KNEEL} lean={14} armF={PUSHUP_F} />)],
        ["GODDAMMIT!", L("b4", <Commander13 x={X(4)} y={F} face="roar" blood={1} dirt={0.8} armF={RAISE_F} holdF={<Pistol12 x={RAISE_F[1][0]} y={RAISE_F[1][1]} r={-70} />} />)],
        ["With the flag", L("b5", <Commander13 x={X(5)} y={F} face="proud" blood={1} dirt={0.6} armF={FLAG_F} armB={FLAG_B} holdB={<Flag13 x={86} y={-60} t={0.6} />} />)],
        ["Young soldier", L("b6", <Soldier13 x={X(6) + 30} y={F} kid face="fear" t={0.3} armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} />)],
        ["Charging", L("b7", <Soldier13 x={X(7) + 20} y={F} v={1} face="charge" lean={r2.lean} legsCustom={r2.legs} footRoll armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} fire={1} />} />)],
        ["Enemy", L("b8", <Enemy13 x={X(8) + 120} y={F} flip armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} />)],
        ["Grenade", L("b9", <Soldier13 x={X(9) + 40} y={F} v={2} face="charge" lean={-8} armF={[[-10, -330], [-30, -420]]} armB={[[40, -300], [70, -300]]} holdF={<Grenade x={-30} y={-428} s={1} pin={false} />} />)],
      ].map(([name, el], i) => <g key={i}>{el}<text x={X(i) + [10, 10, 40, 20, 20, 40, 40, 40, 100, 40][i]} y={1460} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#e3e5e8">{name as string}</text></g>)}
      {/* flag on its own, falling into the mud and planted */}
      <g transform="translate(2460 90)"><rect width={120} height={330} rx={16} fill="#2c3038" /><g transform="translate(20 316) scale(0.5)"><Flag13 x={0} y={0} t={1.2} /></g>
        <text x={60} y={372} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={25} fill="#e3e5e8">Flag</text></g>
    </svg></AbsoluteFill>
  );
};
