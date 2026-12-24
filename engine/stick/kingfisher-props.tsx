// Short #27 (Shinkansen kingfisher nose) + character art v15 test sheet (owner 2026-12-24: "upgrade in character design and movements
// and their expressions"). v15 = v14 drawing + 5 new thinking faces (curious, puzzled, aha, proud, focused), living eyes (small quick
// glances), two new hands (pinch, thumbs-up), follow-through (head + arms trail the body's lean, then settle).
import React from "react";
import { Glove14, Head, INK } from "./char";
import type { Expr, Grip, Kit } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { act, stand } from "./motion";
import { fontFamily } from "../shipguy/scenes";

const V15 = { soft: true, body: "v15" as const, face: "v12" as const, shoe: "#1E1E22" };
export const NAKATSU: Kit = { ...V15, skin: "#E9BE98", shirt: "#F3F1EA", sleeve: "#F3F1EA", cuffs: "#F3F1EA", pants: "#2E3A52", tie: "#3A4E7A",
  hair: "side", hairC: "#22201E", glasses: true };
const NAKATSU14: Kit = { ...NAKATSU, body: "v14" };
export const ENGINEER: Kit = { ...V15, skin: "#DDAE86", shirt: "#F3F1EA", sleeve: "#F3F1EA", cuffs: "#F3F1EA", pants: "#3C3A36", tie: "#8A2E2E",
  hair: "crew", hairC: "#2A2622" };

const PAPER = <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />;
const Lbl: React.FC<{ x: number; y: number; s?: number; c?: string; children: string }> = ({ x, y, s = 40, c = INK, children }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={s} textAnchor="middle" fill={c}>{children}</text>;
const Face: React.FC<{ x: number; y: number; s: number; expr: Expr; kit: Kit; id: string; t: number; look?: number }> = ({ x, y, s, expr, kit, id, t, look = 0 }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`}><Head trait="none" expr={expr} id={id} kit={kit} t={t} look={look} /></g>;

// 1. the v15 thinking faces on Nakatsu (12 faces)
const FACES: Expr[] = ["calm", "curious", "puzzled", "focused", "aha", "proud", "happy", "worried", "shocked", "determined", "laugh", "scared"];
const P1: ShotFn = ({ t }) => <g>{PAPER}<Lbl x={540} y={140} s={64}>v15 FACES</Lbl>
  {FACES.map((e, i) => { const x = 200 + (i % 3) * 340, y = 380 + Math.floor(i / 3) * 430;
    return <g key={e}><Face x={x} y={y} s={1.6} expr={e} kit={NAKATSU} id={`f${i}`} t={t} look={e === "curious" ? 5 : 0} />
      <Lbl x={x} y={y + 190} s={38} c={["curious", "puzzled", "focused", "aha", "proud"].includes(e) ? "#B8322A" : INK}>{e.toUpperCase()}</Lbl></g>; })}
  <Lbl x={540} y={2120} s={30}>red = new in v15</Lbl>
</g>;

// 2. v14 next to v15: what the new faces add (v14 had to use the nearest old face)
const PAIRS: [Expr, Expr, string][] = [["calm", "curious", "wondering"], ["worried", "puzzled", "does not get it"], ["shocked", "aha", "the idea!"], ["happy", "proud", "it worked"]];
const P2: ShotFn = ({ t }) => <g>{PAPER}<Lbl x={540} y={140} s={60}>v14  vs  v15</Lbl>
  {PAIRS.map(([a, b, w], i) => { const y = 420 + i * 450; return <g key={i}>
    <Face x={300} y={y} s={1.7} expr={a} kit={NAKATSU14} id={`a${i}`} t={t} /><Face x={780} y={y} s={1.7} expr={b} kit={NAKATSU} id={`b${i}`} t={t} look={b === "curious" ? 5 : 0} />
    <Lbl x={540} y={y + 205} s={36}>{w}</Lbl></g>; })}
</g>;

// 3. the hands: every grip, v15 adds PINCH and THUMB
const GRIPS: Grip[] = ["rest", "open", "point", "fist", "hold", "pinch", "thumb"];
const P3: ShotFn = () => <g>{PAPER}<Lbl x={540} y={140} s={60}>v15 HANDS</Lbl>
  {GRIPS.map((g, i) => { const x = 220 + (i % 3) * 320, y = 420 + Math.floor(i / 3) * 520;
    return <g key={g}><g transform={`translate(${x - 60} ${y}) rotate(-90)`}><Glove14 grip={g} c="#E9BE98" s={5} sw={3.4} /></g>
      <Lbl x={x} y={y + 160} s={38} c={g === "pinch" || g === "thumb" ? "#B8322A" : INK}>{g.toUpperCase()}</Lbl></g>; })}
</g>;

// 4. follow-through: the same lean done by v14 (stiff, everything moves as one) and v15 (head + arms trail, then settle)
const LEAN = (tt: number) => { const k = Math.max(0, Math.min(1, (tt - 20) / 10)); return { ...stand(tt, 0.3, { armL: [20, 20], armR: [-14, 16] }), lean: 26 * k * k * (3 - 2 * k) }; };
const P4: ShotFn = ({ t }) => <g>{PAPER}<Lbl x={540} y={140} s={56}>FOLLOW-THROUGH</Lbl>
  <Lbl x={540} y={210} s={30}>one lean, frames 20, 24, 28, 40 (top v14, bottom v15)</Lbl>
  {[20, 24, 28, 40].map((f, i) => <g key={i}>
    {ST({ t: f, x: 160 + i * 250, y: 1000, s: 0.62, id: `l14${i}`, kit: NAKATSU14, expr: "curious", pose: LEAN(f) })}
    {ST({ t: f, x: 160 + i * 250, y: 1800, s: 0.62, id: `l15${i}`, kit: NAKATSU, expr: "curious", pose: LEAN(f), motion: LEAN })}
    <Lbl x={160 + i * 250} y={1880} s={30}>{`f${f}`}</Lbl></g>)}
  {t >= 0 && null}
</g>;

// 5. Nakatsu in character: holding the little nose model (pinch), thumbs-up, and the "aha" with a raised finger
const NoseModel: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-60 -16 L 40 -16 Q 70 -14 96 0 Q 70 14 40 16 L -60 16 Z" fill="#F4F4F0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-60 0 H 60" stroke="#3A6EA8" strokeWidth={5} /><path d="M30 -10 Q 50 -12 62 -6" stroke="#2A3A52" strokeWidth={6} strokeLinecap="round" fill="none" />
</g>;
const P5: ShotFn = ({ t }) => {
  const A = (tt: number) => stand(tt, 0.3, { armR: [-40, -70], armL: [16, 20] });
  const B = (tt: number) => stand(tt, 0.3, { armR: [-60, -70], armL: [20, 24] });
  const C = (tt: number) => act(stand(tt, 0.3, { armR: [-20, 10], armL: [16, 20] }), stand(tt, 0.3, { armR: [-150, -10], armL: [16, 20] }), tt, 10, 0.12);
  return <g>{PAPER}<Lbl x={540} y={140} s={56}>NAKATSU (v15)</Lbl>
    {ST({ t, x: 200, y: 1250, s: 1.0, id: "n1", kit: NAKATSU, expr: "curious", look: 5, pose: A(t), motion: A, gr: "pinch", hold: <g transform="translate(18 -4) rotate(-20) scale(0.7)"><NoseModel /></g>, holdAt: "hand" })}
    {ST({ t, x: 560, y: 1250, s: 1.0, id: "n2", kit: NAKATSU, expr: "proud", pose: B(t), motion: B, gr: "thumb" })}
    {ST({ t, x: 900, y: 1250, s: 1.0, id: "n3", kit: NAKATSU, expr: "aha", pose: C(t), motion: C, gr: "point", fx: ["sparkle"] })}
    <Lbl x={200} y={1340} s={34}>PINCH + CURIOUS</Lbl><Lbl x={560} y={1340} s={34}>THUMB + PROUD</Lbl><Lbl x={900} y={1340} s={34}>POINT + AHA</Lbl>
    {ST({ t, x: 330, y: 1760, s: 0.9, id: "e1", kit: ENGINEER, expr: "puzzled", pose: stand(t, 0.3, { armR: [-60, -100] }), gr: "rest" })}
    {ST({ t, x: 760, y: 1760, s: 0.9, id: "e2", kit: ENGINEER, expr: "focused", look: -4, pose: stand(t + 7, 0.3, { armR: [-60, -50], armL: [40, 40] }), gr: "hold" })}
    <Lbl x={330} y={1840} s={34}>PUZZLED</Lbl><Lbl x={760} y={1840} s={34}>FOCUSED</Lbl>
  </g>;
};
export const KINGFISHER_PROPS: { fn: ShotFn }[] = [{ fn: P1 }, { fn: P2 }, { fn: P3 }, { fn: P4 }, { fn: P5 }];
