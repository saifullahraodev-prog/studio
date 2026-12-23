// Day 10 ("LAST THOUGHT") cast. Owner 2026-12-23: better character quality, her hair more natural, SMILES (this video only).
// The shared Stick (day01-cast) is NOT changed: Day 10 adds layers in the Stick's own head frame
// (translate(x y) scale(±s s) rotate(lean 0 -214) rotate(tilt 4 -400); head = circle (4, -440) r 46, face looks to +x):
//   HairBack10  long layered hair BEHIND the head and shoulders (drape bends it toward the ground when she lies down)
//   HAIR_TOP10  the crown + side-swept bangs (passed to Stick as hairD, so it sits over the head)
//   Face10      smile / soft / flat mouth, blush, lashes, strand lines: drawn over the Stick's eyes
// Person10 = back hair + Stick + face, all in one call with the same pose props.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Stick } from "./day01-cast";
const INKC = "#121416";
import { RibbonBow, Flower } from "./day10-props";

type P = [number, number]; type SP = React.ComponentProps<typeof Stick>; type Look = SP["look"];
export const HERO10: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#9a9f92", bottom: "#7c8178", shoe: "#4a4d4f" };   // owner 2026-12-24: army uniform from the start (a soldier on leave)
export const HER10: Look = { skin: "#f7e4d4", hair: "#7b4b35", style: "bald", top: "#fbf6ef", bottom: "#f0d9c8", shoe: "#a8665b" };
export const SOLDIER10: Look = { skin: "#c9ccd0", hair: "#6c7074", style: "bald", top: "#7a7f76", bottom: "#62675f", shoe: "#3a3d3f" };
/** the hero on the battlefield: same white skin, now in a muddy gray-olive uniform */
export const HERO10N: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#8d9287", bottom: "#71766e", shoe: "#3e4143" };
export const SKIRT10 = "#d98fa2", HAIR10 = "#7b4b35", HAIR10_HI = "#a8714f", HAIR10_D = "#55311f";

/** crown + side-swept bangs: one soft shape over the top of the head, bangs sweeping toward the face (+x) */
export const HAIR_TOP10 = "M-44,-420 C-58,-470 -22,-500 12,-495 C42,-491 58,-472 55,-449 C47,-461 35,-466 22,-462 C10,-471 -6,-469 -16,-459 C-25,-448 -31,-432 -36,-414 Z";
const head = (s: number, flip: boolean | undefined, x: number, y: number, lean: number, tilt: number, off = 0) => `translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(0 ${off}) rotate(${lean} 0 -214) rotate(${tilt} 4 -400)`;

/** long layered hair hanging behind: from the crown down past the shoulders. drape = degrees it swings toward the ground */
export const HairBack10: React.FC<{ drape?: number; sway?: number }> = ({ drape = 0, sway = 0 }) => {
  const w = sway * 8;
  const d = `M-46,-470 C-74,-442 -78,-382 -72,-330 C-68,-300 -62,-280 ${-54 + w},-262 Q${-46 + w},-272 ${-39 + w},-261 Q${-31 + w},-273 ${-23 + w},-265 C-18,-300 -12,-340 -8,-372 C-6,-392 -4,-402 -2,-410 C-20,-424 -34,-448 -46,-470 Z`;
  return (
    <g transform={`rotate(${drape} -40 -470)`}>
      <path d={d} fill={HAIR10} stroke={INKC} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M-58,-430 C-62,-390 -56,-330 ${-44 + w},-290 M-40,-440 C-44,-400 -36,-340 ${-28 + w},-296`} stroke={HAIR10_HI} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.75} />
      <path d={`M-30,-420 C-28,-380 -26,-340 ${-20 + w},-300`} stroke={HAIR10_D} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
export type Mouth = "smile" | "grin" | "soft" | "flat" | "open";
/** face extras in the head frame */
export const Face10: React.FC<{ mouth?: Mouth; blush?: number; lashes?: boolean; strands?: boolean; dirt?: number; happy?: boolean }> = ({ mouth = "soft", blush = 0, lashes, strands, dirt = 0, happy }) => (
  <g>
    {happy && <g stroke={INKC} strokeWidth={4} fill="none" strokeLinecap="round"><path d="M17,-441 q7,-9 14,0" /><path d="M38,-439 q6,-8 12,0" /></g>}
    {dirt > 0 && <g opacity={dirt} fill="#5b4f45"><ellipse cx={-14} cy={-418} rx={11} ry={6} opacity={0.55} transform="rotate(-20 -14 -418)" /><ellipse cx={20} cy={-470} rx={7} ry={4} opacity={0.45} /><circle cx={-22} cy={-452} r={3.5} opacity={0.6} /><circle cx={46} cy={-408} r={2.6} opacity={0.6} /></g>}
    {blush > 0 && <g opacity={blush}><ellipse cx={14} cy={-428} rx={7} ry={4} fill="#f08f9f" opacity={0.55} /><ellipse cx={41} cy={-427} rx={5} ry={3.6} fill="#f08f9f" opacity={0.5} /></g>}
    {lashes && !happy && <g stroke={INKC} strokeWidth={2.2} strokeLinecap="round"><path d="M19,-449 l-6,-3 M49,-447 l6,-3" /></g>}
    {mouth === "smile" && <path d="M22,-421 Q32,-410 42,-421" stroke={INKC} strokeWidth={3.6} fill="none" strokeLinecap="round" />}
    {mouth === "grin" && <path d="M21,-422 Q32,-421 43,-422 Q39,-408 32,-408 Q24,-409 21,-422 Z" fill="#ffffff" stroke={INKC} strokeWidth={3.2} strokeLinejoin="round" />}
    {mouth === "soft" && <path d="M26,-418 Q32,-414 39,-418" stroke={INKC} strokeWidth={3.2} fill="none" strokeLinecap="round" />}
    {mouth === "flat" && <path d="M25,-416 L39,-417" stroke={INKC} strokeWidth={3} fill="none" strokeLinecap="round" />}
    {mouth === "open" && <ellipse cx={32} cy={-415} rx={4.5} ry={5.5} fill={INKC} />}
    {strands && <path d="M6,-470 C14,-464 22,-458 26,-446 M-8,-466 C-2,-458 2,-450 4,-438" stroke={HAIR10_HI} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />}
  </g>
);
export const Person10: React.FC<SP & { hairBack?: boolean; drape?: number; sway?: number; mouth?: Mouth; blush?: number; lashes?: boolean; dirt?: number; happy?: boolean }> = (p) => {
  const { hairBack, drape, sway, mouth, blush, lashes, dirt, happy, ...st } = p;
  const T = head(st.s ?? 1, st.flip, st.x, st.y, st.lean ?? 0, st.tilt ?? 0, (st.legsCustom as { off?: number } | undefined)?.off ?? 0);   // follow the hip bob
  return (
    <g>
      {hairBack && <g transform={T}><HairBack10 drape={drape} sway={sway} /></g>}
      <Stick {...st} eye={happy ? "none" : st.eye} />
      <g transform={T}><Face10 mouth={mouth} blush={blush} lashes={lashes} dirt={dirt} happy={happy} /></g>
    </g>
  );
};

/* ---------- poses ---------- */
export const LYING10: NonNullable<SP["legsCustom"]> = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
/** he lies on his back, head to the right, face up (flip + rotate 90). (x, y) = his feet on the ground line. */
export const HeLies: React.FC<{ x: number; y: number; s?: number; mouth?: Mouth; eye?: SP["eye"]; tilt?: number; mud?: number; holdM?: React.ReactNode; ribbon?: boolean; armF?: [P, P]; look?: Look; dirt?: number; brow?: number }> = ({ x, y, s = 1, mouth = "smile", eye = "soft", tilt = -14, mud = 0, holdM, ribbon = true, armF = [[22, -300], [28, -226]], look = HERO10, dirt = 0, brow }) => (
  <g transform={`translate(${x} ${y - 34 * s}) rotate(90) scale(${s})`}>
    <Person10 x={0} y={0} flip look={look} legsCustom={LYING10} armF={armF} armB={[[-4, -296], [10, -226]]} eye={eye} mouth={mouth} tilt={tilt} holdM={holdM} dirt={dirt} brow={brow} />
    {ribbon && <g transform="scale(-1 1)"><RibbonBow x={armF[1][0]} y={armF[1][1] + 4} r={-80} mud={mud} /></g>}
  </g>
);
/** she lies just behind him (a little higher in frame = a little farther away), head on his shoulder, arm over his chest */
export const SheLies: React.FC<{ x: number; y: number; s?: number; mouth?: Mouth; eye?: SP["eye"]; tilt?: number; armF?: [P, P]; sway?: number }> = ({ x, y, s = 1, mouth = "smile", eye = "shut", tilt = 18, armF = [[-34, -360], [-50, -392]], sway = 0 }) => (
  <g transform={`translate(${x - 70 * s} ${y - 92 * s}) rotate(90) scale(${s})`}>
    <Person10 x={0} y={0} flip look={HER10} hairBack drape={-8} lashes blush={1} skirt={SKIRT10} hairD={HAIR_TOP10} legsCustom={LYING10} eye={eye} happy={eye === "shut"} mouth={mouth} tilt={tilt} sway={sway}
      armF={armF} armB={[[-2, -300], [8, -230]]} />
  </g>
);

/* ---------- cast sheet ---------- */
export const D10CS_W = 2400, D10CS_H = 1500;
const Cell: React.FC<{ x: number; y: number; w: number; h?: number; name: string; bg: string; children: React.ReactNode }> = ({ x, y, w, h = 620, name, bg, children }) => (
  <g transform={`translate(${x} ${y})`}><svg width={w} height={h}><rect width={w} height={h} rx={14} fill={bg} />{children}</svg><text x={w / 2} y={h + 36} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={25} fill="#e8eaec">{name}</text></g>
);
export const Day10CastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#2f3337" }}><svg viewBox={`0 0 ${D10CS_W} ${D10CS_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
    <text x={40} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1f3f4">Day 10 · LAST THOUGHT · cast (smiles only in this video)</text>
    {/* her: full figure, then the face big */}
    <Cell x={40} y={80} w={380} name="Her" bg="#a9c98d"><Person10 x={170} y={590} look={HER10} hairBack lashes blush={1} skirt={SKIRT10} hairD={HAIR_TOP10} eye="soft" mouth="smile" /></Cell>
    <Cell x={440} y={80} w={460} name="Her face: hair, smile, lashes" bg="#a9c98d"><g transform="translate(240 0) scale(2.2)"><Person10 x={0} y={640} look={HER10} hairBack lashes blush={1} skirt={SKIRT10} hairD={HAIR_TOP10} eye="soft" mouth="grin" /></g></Cell>
    <Cell x={920} y={80} w={380} name="Him (garden): smiling" bg="#a9c98d"><Person10 x={170} y={590} look={HERO10} eye="soft" mouth="smile" /></Cell>
    <Cell x={1320} y={80} w={460} name="His face: smile / after the cut" bg="#5a6170"><g transform="translate(110 0) scale(1.8)"><Person10 x={0} y={640} look={HERO10} eye="soft" mouth="grin" /></g><g transform="translate(330 0) scale(1.8)"><Person10 x={0} y={640} look={HERO10} eye="down" brow={0.6} mouth="flat" /></g></Cell>
    <Cell x={1800} y={80} w={560} name="The spin: hand in hand" bg="#a9c98d"><Person10 x={170} y={590} look={HERO10} eye="soft" mouth="grin" armF={[[40, -300], [96, -330]]} /><Person10 x={390} y={590} flip look={HER10} hairBack sway={1} drape={-14} lashes blush={1} skirt={SKIRT10} hairD={HAIR_TOP10} eye="shut" mouth="grin" armF={[[40, -300], [96, -330]]} /></Cell>
    {/* bottom: the lying shot and the same frame after the cut */}
    <Cell x={40} y={780} w={1150} h={620} name="Lying: her head on his shoulder, flower in her hand, ribbon on his wrist" bg="#a9c98d">
      <rect y={500} width={1150} height={120} fill="#5f9c4c" />
      <SheLies x={170} y={500} /><HeLies x={170} y={500} /><Flower x={500} y={436} r={-35} s={1} />
    </Cell>
    <Cell x={1210} y={780} w={1150} h={620} name="After the cut: the same frame, his shoulder empty" bg="#2c3442">
      <rect y={500} width={1150} height={120} fill="#22262e" />
      <HeLies x={170} y={500} mouth="flat" eye="down" tilt={-26} mud={1} />
    </Cell>
  </svg></AbsoluteFill>
);
