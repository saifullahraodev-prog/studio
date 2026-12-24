// Short #27 (Shinkansen kingfisher nose): PATCH test sheet (owner GLOBAL PATCH RULES 2026-12-24, playbook 4f).
// The v15 character stays exactly the same; only the defects are fixed: hands + cuffs, mouth/face sync, feet + shadows, follow-through.
import React from "react";
import { Glove14, INK } from "./char";
import type { Grip, Kit } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { act, gait, say, stand } from "./motion";
import { fontFamily } from "../shipguy/scenes";

const V15 = { soft: true, body: "v15" as const, face: "v12" as const, shoe: "#1E1E22" };
export const NAKATSU: Kit = { ...V15, skin: "#E9BE98", shirt: "#F3F1EA", sleeve: "#F3F1EA", cuffs: "#F3F1EA", pants: "#2E3A52", tie: "#3A4E7A",
  hair: "side", hairC: "#22201E", glasses: true };
export const ENGINEER: Kit = { ...V15, skin: "#DDAE86", shirt: "#F3F1EA", sleeve: "#F3F1EA", cuffs: "#F3F1EA", pants: "#3C3A36", tie: "#8A2E2E",
  hair: "crew", hairC: "#2A2622" };

const PAPER = <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />;
const Lbl: React.FC<{ x: number; y: number; s?: number; c?: string; children: string }> = ({ x, y, s = 40, c = INK, children }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={s} textAnchor="middle" fill={c}>{children}</text>;
// the little white train-nose model Nakatsu holds
export const NoseModel: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform={`scale(${k})`}>
  <path d="M-30 -8 L 14 -8 Q 34 -7 48 0 Q 34 7 14 8 L -30 8 Z" fill="#F4F4F0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
  <path d="M-30 1 H 30" stroke="#3A6EA8" strokeWidth={3} /><path d="M14 -4.6 Q 24 -5.6 32 -2.4" stroke="#2A3A52" strokeWidth={3} strokeLinecap="round" fill="none" /></g>;
const Rod = () => <rect x={-4} y={-46} width={9} height={92} rx={4} fill="#C9A15A" stroke={INK} strokeWidth={2.5} transform="translate(25 0)" />;

// 1. hands: the same glove, fixed. Thumbs-up points to the sky at any arm angle; the pinch tips meet; fingers wrap in front of a held rod
const P1: ShotFn = () => {
  const G: [Grip, number, React.ReactNode?][] = [["rest", -30], ["open", -30], ["point", -30], ["fist", -30], ["hold", -30, <rect key="r" x={19} y={-30} width={6} height={60} rx={2.6} fill="#C9A15A" stroke={INK} strokeWidth={1.4} transform="rotate(12 22 0)" />], ["pinch", -30]];
  const glove = (g: Grip, ang: number, x: number, y: number, prop?: React.ReactNode, sc = 5.2) => <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    <path d="M-150 -14 L -36 -12 L -36 12 L -150 14 Z" fill="#F3F1EA" stroke={INK} strokeWidth={5} transform="scale(1 1.6)" />
    <g transform={`scale(${sc})`}>{prop ? <><Glove14 grip={g} c="#E9BE98" th={-1} sw={3.4} part="back" up={-90 - ang} />{prop}
      <Glove14 grip={g} c="#E9BE98" th={-1} sw={3.4} part="front" up={-90 - ang} /></> : <Glove14 grip={g} c="#E9BE98" th={-1} sw={3.4} up={-90 - ang} />}</g></g>;
  return <g>{PAPER}<Lbl x={540} y={120} s={56}>HANDS (same style, fixed)</Lbl>
    {G.map(([g, a, pr], i) => { const x = 230 + (i % 2) * 470, y = 330 + Math.floor(i / 2) * 400; return <g key={g}>{glove(g, a, x, y, pr)}<Lbl x={x} y={y + 160} s={34}>{g.toUpperCase()}</Lbl></g>; })}
    <Lbl x={540} y={1560} s={40} c="#B8322A">THUMBS-UP AT 3 ARM ANGLES</Lbl>
    {[-70, -20, 25].map((a, i) => <g key={i}>{glove("thumb", a, 210 + i * 330, 1820, undefined, 4.4)}</g>)}
  </g>;
};

// 2. grips on the body: the fingers close around the props (pinch on the nose model, hold on a rod, thumbs-up, fist)
const P2: ShotFn = ({ t }) => {
  const A = (tt: number) => stand(tt, 0.3, { armR: [-62, -70], armL: [8, 8] });
  const B = (tt: number) => stand(tt, 0.5, { armR: [-40, -96], armL: [8, 8] });
  const C = (tt: number) => stand(tt, 0.7, { armR: [-30, -40], armL: [8, 8] });
  const E = (tt: number) => stand(tt, 0.9, { armR: [-70, -60], armL: [10, 10] });
  return <g>{PAPER}<Lbl x={540} y={120} s={56}>GRIPS ON THE BODY</Lbl>
    {ST({ t, x: 290, y: 980, s: 1.25, id: "g1", kit: NAKATSU, expr: "curious", look: 4, pose: A(t), motion: A, gr: "pinch", hold: <g transform="translate(40 14) rotate(-20)"><NoseModel k={0.9} /></g>, holdAt: "hand" })}
    {ST({ t, x: 790, y: 980, s: 1.25, id: "g2", kit: NAKATSU, expr: "proud", pose: B(t), motion: B, gr: "thumb" })}
    {ST({ t, x: 290, y: 1860, s: 1.25, id: "g3", kit: ENGINEER, expr: "focused", pose: C(t), motion: C, gr: "hold", hold: <g transform="rotate(0)"><Rod /></g>, holdAt: "hand" })}
    {ST({ t, x: 790, y: 1860, s: 1.25, id: "g4", kit: ENGINEER, expr: "determined", pose: E(t), motion: E, gr: "fist" })}
    <Lbl x={290} y={1040} s={32}>PINCH: NOSE MODEL</Lbl><Lbl x={790} y={1040} s={32}>THUMBS-UP</Lbl>
    <Lbl x={290} y={1920} s={32}>HOLD: FINGERS WRAP</Lbl><Lbl x={790} y={1920} s={32}>FIST</Lbl>
  </g>;
};

// 3. face sync: one spoken phrase. Blink on the first word, brows lift + head nods on open syllables, mouth shut between words
const TALK = say(10, 120);
const P3: ShotFn = () => <g>{PAPER}<Lbl x={540} y={120} s={56}>MOUTH + FACE SYNC</Lbl>
  <Lbl x={540} y={180} s={30}>one spoken line, frames 9 to 40 (blink starts the phrase)</Lbl>
  {[9, 11, 15, 19, 24, 27, 31, 40].map((f, i) => { const x = 165 + (i % 4) * 250, y = 1000 + Math.floor(i / 4) * 880, v = TALK(f);
    const M = (tt: number) => stand(tt, 0.3, { armL: [10, 10], armR: [-10, 10] });
    return <g key={i}><Lbl x={x} y={y - 560} s={30} c={v < 0.06 ? INK : "#B8322A"}>{`f${f} ${v < 0.06 ? "shut" : "open"}`}</Lbl>
      {ST({ t: f, x, y, s: 1.15, id: "sp", kit: NAKATSU, expr: "happy", pose: M(f), motion: M, talk: TALK })}</g>; })}
</g>;

// 4. feet: a walk where the body moves exactly as far as the planted foot pushes (no sliding); the shadow stays under the feet
const SC = 0.85, X0 = 120, SPD = 4.2;
const P4: ShotFn = () => <g>{PAPER}<Lbl x={540} y={120} s={56}>FEET LOCKED</Lbl>
  <Lbl x={540} y={180} s={30}>walk: frames 0, 40, 80, 120, 160 at their real positions</Lbl>
  <path d="M0 1000 H 1080" stroke={INK} strokeWidth={3} opacity={0.3} />
  {[0, 40, 80, 120, 160].map((f, i) => { const d = f * SPD, W = (tt: number) => gait(tt * SPD);
    return <g key={i} opacity={i === 4 ? 1 : 0.45}>{ST({ t: f, x: X0 + d * SC, y: 1000, s: SC, id: "wk", kit: ENGINEER, expr: "calm", pose: W(f), motion: (tt) => W(tt) })}</g>; })}
  <Lbl x={540} y={1080} s={30}>a planted shoe stays on the same spot in every frame</Lbl>
  <Lbl x={540} y={1300} s={40} c="#B8322A">JUMP: SHADOW STAYS ON THE GROUND</Lbl>
  <path d="M0 1880 H 1080" stroke={INK} strokeWidth={3} opacity={0.3} />
  {[0, 1, 2].map((i) => { const lift = [0, 60, 120][i], J = stand(0, 0.2, { hipY: lift, armL: [-50, -30], armR: [50, 30] });
    return <g key={i}>{ST({ t: 20, x: 220 + i * 320, y: 1880, s: 0.85, id: `j${i}`, kit: NAKATSU, expr: i ? "aha" : "calm", pose: { ...J, footL: [-24, -lift], footR: [24, -lift] } })}</g>; })}
</g>;

// 5. movement: anticipation -> action -> follow-through for an "aha!" point; arms trail in arcs, the body does not tilt as one block
const AHA = (tt: number) => act(stand(tt, 0.3, { armR: [-14, 10], armL: [8, 8] }), stand(tt, 0.3, { armR: [-172, -8], armL: [24, 30], lean: -4 }), tt, 14, 0.38);
const P5: ShotFn = () => <g>{PAPER}<Lbl x={540} y={120} s={56}>ANTICIPATION + LAG</Lbl>
  <Lbl x={540} y={180} s={30}>"aha!" point: frames 9, 12, 16, 19, 23, 34</Lbl>
  {[9, 12, 16, 19, 23, 34].map((f, i) => { const x = 200 + (i % 3) * 340, y = 1000 + Math.floor(i / 3) * 900;
    return <g key={i}>{ST({ t: f, x, y, s: 1.0, id: "ah", kit: NAKATSU, expr: f < 14 ? "curious" : "aha", pose: AHA(f), motion: AHA, gr: "point", gl: "rest" })}
      <Lbl x={x} y={y + 70} s={30}>{`f${f} ${f < 14 ? "wind-up" : f < 24 ? "action (arm arcs)" : "settle"}`}</Lbl></g>; })}
</g>;
export const KINGFISHER_PROPS: { fn: ShotFn }[] = [{ fn: P1 }, { fn: P2 }, { fn: P3 }, { fn: P4 }, { fn: P5 }];
