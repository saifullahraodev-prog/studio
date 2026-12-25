// Check sheets + motion test for the Ink stickman (rig v17). Not used in videos. Render: bash tools/ink-sheets.sh
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fontFamily } from "../shipguy/scenes";
import { ST } from "./benz";
import { POSE, Stick } from "./char";
import { FACES, Ink, INKC, InkExpr, InkGrip, InkHand, InkHead, InkKit, InkPose, faceAt, inkStand } from "./ink";
import { NAKATSU } from "./kingfisher-props";
import { act, blend, crouch, ant, gait, land, say, smooth, stand } from "./motion";

const { ink, scarf } = INKC;
const T: React.FC<{ x: number; y: number; s?: number; c?: string; a?: "start" | "middle"; children: React.ReactNode }> = ({ x, y, s = 34, c = ink, a = "middle", children }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={s} fill={c} textAnchor={a} letterSpacing={0.5}>{children}</text>;
const Page: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = "#F4F1EA" }) => <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1920 1080"><rect width={1920} height={1080} fill={bg} />{children}</svg></AbsoluteFill>;
const Line: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = 40, x1 = 1880 }) => <path d={`M${x0} ${y} H${x1}`} stroke={ink} strokeWidth={4} strokeLinecap="round" />;

const Lantern = <g><path d="M13 -13 V 12" stroke="#7A4E2A" strokeWidth={8} strokeLinecap="round" /></g>;
// a walking stick / bat style handle along y through the grip (x = 13)
const Hammer = <g transform="translate(13 0)"><path d="M0 26 V -58" stroke={ink} strokeWidth={12} strokeLinecap="round" /><path d="M0 26 V -58" stroke="#C08A4E" strokeWidth={6.5} strokeLinecap="round" /><rect x={-24} y={-78} width={48} height={24} rx={5} fill="#8E969E" stroke={ink} strokeWidth={4.5} /><path d="M-17 -72 h30" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} /></g>;
const BulbP = <g transform="translate(26 -9) rotate(90)"><path d="M-7 -2 h14 v-10 h-14 Z" fill="#9AA0A6" stroke={ink} strokeWidth={3.5} strokeLinejoin="round" /><path d="M-8 -12 C -11 -22 -21 -26 -21 -40 A 21 21 0 0 1 21 -40 C 21 -26 11 -22 8 -12 Z" fill="#FFE68A" stroke={ink} strokeWidth={4} /><path d="M-10 -46 q 3 -8 11 -9" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>;

export const InkCompare: React.FC = () => <Page>
  <rect x={1290} width={630} height={1080} fill="#FFFDF7" />
  <T x={320} y={92}>FIRST STICKMAN</T><T x={960} y={92}>NOW</T><T x={1605} y={92} s={40} c={scarf}>NEW</T>
  <Line y={960} />
  <Stick trait="scarf" pose={{ ...POSE.stand, armL: [-20, 14], armR: [22, 30] }} expr="happy" id="c0" x={330} y={960} s={1.95} t={20} />
  {ST({ t: 20, x: 960, y: 960, s: 1.95, id: "c1", kit: NAKATSU, expr: "happy", pose: stand(20, 0.2, { armR: [40, 60] }), gr: "open" })}
  <Ink id="c2" x={1600} y={960} s={2.0} t={20} pose={inkStand(20, 0.2, { armL: [-34, 62], armR: [44, 72], tilt: 2 })} face="happy" gripR="open" wind={0.35} />
</Page>;

const sit: InkPose = { hipY: -62, lean: 4, footL: [66, -7], footR: [80, -7], tL: [58, -118], tR: [52, -114] };
export const InkPoses: React.FC = () => {
  const cell = (i: number) => 175 + (i % 5) * 392, gy = (i: number) => (i < 5 ? 470 : 1000), s = 1.0;
  const C: [string, React.ReactNode][] = [
    ["WALK", <Ink id="p0" x={0} y={0} s={s} t={12} pose={gait(30)} face="calm" wind={0.45} look={[7, 0]} />],
    ["RUN", <Ink id="p1" x={0} y={0} s={s} t={30} pose={gait(64, { run: true })} face="determined" wind={0.95} gripR="fist" gripL="fist" look={[8, 0]} />],
    ["SIT", <g><g stroke={ink} strokeWidth={5} strokeLinejoin="round"><rect x={-56} y={-90} width={96} height={12} rx={4} fill="#C08A4E" /><path d="M-46 -78 V0 M30 -78 V0" strokeWidth={9} strokeLinecap="round" /></g><Ink id="p2" x={0} y={0} s={s} t={8} pose={sit} face="curious" wind={0} shadow={false} /></g>],
    ["HOLD A TOOL", <Ink id="p3" x={0} y={0} s={s} t={14} pose={inkStand(14, 0.3, { armR: [58, 52], armL: [-22, 12], lean: -2 })} face="smug" gripR="hold" hold={Hammer} wind={0.15} />],
    ["IDEA!", <Ink id="p4" x={0} y={0} s={s} t={22} pose={inkStand(22, 0.4, { armR: [128, 26], armL: [-30, 84] })} face="aha" gripR="pinch" gripL="fist" hold={BulbP} wind={0.2} look={[6, -6]} />],
    ["PULL", <Ink id="p5" x={0} y={0} s={s} t={10} pose={{ lean: -24, hipY: -20, hipX: -22, footL: [-16, -7], footR: [62, -7], ftR: -10, tL: [84, -170], tR: [44, -160], wrL: 0, wrR: 0 }} face="furious" gripR="hold" gripL="hold" wind={0.1}
      mid={<g><path d="M20 -146 L 196 -188 M20 -146 Q -4 -138 -2 -60" fill="none" stroke={ink} strokeWidth={12} strokeLinecap="round" /><path d="M20 -146 L 196 -188 M20 -146 Q -4 -138 -2 -60" fill="none" stroke="#D9B26F" strokeWidth={7} strokeLinecap="round" /><path d="M28 -148 L 188 -186" stroke={ink} strokeWidth={1.8} strokeDasharray="5 8" opacity={0.5} /></g>} />],
    ["JUMP", <Ink id="p6" x={0} y={-42} s={s} air={42} t={16} pose={{ lean: 5, tilt: -4, hipY: 0, legL: [-26, -56], legR: [46, -70], armL: [-116, -30], armR: [112, 38] }} face="laugh" gripR="open" gripL="open" wind={0.6} />],
    ["HANDS ON HEAD", <Ink id="p7" x={0} y={0} s={s} t={18} pose={{ ...inkStand(18, 0.7, { lean: -3, hipY: -6 }), hR: [-54, -18], hL: [66, -12] }} face="scared" gripR="open" gripL="open" wind={0.1} />],
    ["POINT", <Ink id="p8" x={0} y={0} s={s} t={9} pose={inkStand(9, 0.1, { armR: [92, 2], armL: [-34, 100], lean: 4 })} face="angry" gripR="point" gripL="fist" wind={0.2} look={[9, 0]} />],
    ["SAD WALK", <Ink id="p9" x={0} y={0} s={s} t={40} pose={{ ...gait(118, { arms: 0.35, lean: 11 }), tilt: 14 }} face="sad" wind={0.05} look={[4, 6]} />],
  ];
  return <Page><Line y={470} /><Line y={1000} />{C.map(([n, g], i) => <g key={n}><g transform={`translate(${cell(i)} ${gy(i)})`}>{g}</g><T x={cell(i)} y={gy(i) + 40} s={24}>{n}</T></g>)}</Page>;
};

const CAST: [string, InkKit, InkExpr][] = [["ENGINEER", { scarf: null, hair: "side", glasses: true, tie: "#2F6DB5" }, "curious"], ["PILOT", { scarf: null, hat: "pilot", stache: true, hairC: "#8C8984", tie: "#1F2A44" }, "calm"],
  ["GRANDMA", { scarf: "#2F8F83", hair: "bun", hairC: "#A7A39B", skirt: "#2F8F83" }, "happy"], ["SCIENTIST", { scarf: null, skin: "#8A5A3C", hair: "side", tie: "#F2A007" }, "aha"]];
export const InkFaces: React.FC = () => {
  const E = Object.keys(FACES) as InkExpr[], G: InkGrip[] = ["rest", "open", "point", "fist", "thumb", "pinch", "hold"];
  return <Page>
    {E.map((e, i) => { const x = 110 + (i % 7) * 172, y = i < 7 ? 130 : 370; return <g key={e}><g transform={`translate(${x} ${y}) rotate(${FACES[e].tilt * 0.7})`}><InkHead face={FACES[e]} id={`f${i}`} /></g><T x={x} y={y + 108} s={22}>{e.toUpperCase()}</T></g>; })}
    <path d="M1300 40 V1040 M40 520 H1300" stroke={ink} strokeWidth={3} opacity={0.2} />
    {G.map((g, i) => <g key={g}><g transform={`translate(${78 + i * 176} 620) scale(2.7)`}>{g === "hold" ? <><path d="M-14 0 H0" stroke={ink} strokeWidth={8} strokeLinecap="round" /><InkHand grip="hold" part="back" />{Lantern}<InkHand grip="hold" part="front" /></> : <><path d="M-14 0 H0" stroke={ink} strokeWidth={8} strokeLinecap="round" /><InkHand grip={g} /></>}</g><T x={110 + i * 176} y={705} s={22}>{g.toUpperCase()}</T></g>)}
    <Line y={1010} x0={40} x1={1260} />
    {Array.from({ length: 7 }).map((_, i) => <Ink key={i} id="wk" x={110 + i * 176} y={1010} s={0.7} t={i * 5} pose={gait(i * 29)} face="calm" wind={0.4} look={[7, 0]} />)}
    
    {CAST.map(([n, k, e], i) => { const x = 1460 + (i % 2) * 300, y = i < 2 ? 470 : 980; return <g key={n}><Line y={y} x0={x - 120} x1={x + 120} /><Ink id={`k${i}`} x={x} y={y} s={1.0} t={i * 9} kit={k} pose={inkStand(i * 9, i, i === 1 ? { armL: [-26, 90], armR: [-10, 10] } : i === 3 ? { armR: [118, 30], armL: [-12, 14] } : { armR: [40, 80], armL: [-14, 12] })} face={e} gripR={i === 3 ? "point" : i === 1 ? "rest" : "open"} gripL={i === 1 ? "fist" : "rest"} /><T x={x} y={y + 36} s={22}>{n}</T></g>; })}
  </Page>;
};

// 8 s motion test, 60 fps: walks in, stops, notices something, jumps with joy, talks, then runs off
export const INK_TEST_FRAMES = 480;
const S = 1.75, BASE = 330, V = 3.3, RUN0 = 186, JUMP = 118, J = 20;
// The stop: the left foot has just landed (T0, D0). It stays nailed to the ground while the body rolls over it (STOP units, braking), and
// the right foot takes one last lifted step into the stance. The run starts the same way: the left foot is the push-off foot (R0 = the
// run phase whose planted foot is exactly where he already stands).
const D0 = 176 * 1.1, T0 = D0 / V, FX = (0.31 - 0.1) * 176 - 9, STX = 24 * 0.62, STOP = FX + STX, T1 = T0 + (2 * STOP) / V, R0 = 220 * (0.18 + (STX - 9) / 220);
export const inkTestAt = (t: number): { X: number; pose: InkPose; air: number } => {
  const still = (tt: number): InkPose => inkStand(tt, 0.3, { armL: [-14, 16], armR: [12, 20] });
  const q = Math.max(0, Math.min(1, (t - T0) / (T1 - T0))), roll = STOP * (1 - (1 - q) * (1 - q)), dW = t < T0 ? V * t : D0 + roll;
  const dR = t < RUN0 ? 0 : (() => { const u = t - RUN0; return u < 14 ? (13 * u * u) / 28 : 13 * (u - 7); })();
  const run0 = RUN0, jump = JUMP, u = t - jump, air = u > 0 && u < J ? 4 * 74 * (u / J) * (1 - u / J) : 0, X = BASE + (dW + dR) * S;
  let pose: InkPose = t < T0 ? gait(dW) : still(t);
  if (t >= T0 && t < T1) { const g = gait(D0), k = smooth(q * 1.05), n = blend(g, still(t), smooth(q)) as InkPose, st = smooth(Math.min(1, q / 0.72)), r0 = g.footR![0];
    pose = { ...n, footL: [FX - roll, -7], ftL: 0, footR: [r0 + (STX - r0) * st, g.footR![1] * (1 - st) - 7 * st - 16 * Math.sin(Math.PI * st)], ftR: (g.ftR ?? 0) * (1 - k), lean: (n.lean ?? 0) - 5 * Math.sin(Math.PI * q) }; }
  if (t >= 84 && t < 108) pose = act(still(t), { ...still(t), lean: -7, tilt: -4, armR: [70, 86], armL: [-62, -40] }, t, 88) as InkPose;
  if (t >= 104 && t < 150) { const cr = t < jump ? smooth((t - 107) / 9) : 0, la = land(t, jump + J), up: InkPose = { ...still(t), armL: [-118, -28], armR: [114, 36], footL: [-STX - 6 * Math.sin(Math.PI * Math.min(1, Math.max(0, u / J))), -7 - 26 * Math.sin(Math.PI * Math.min(1, Math.max(0, u / J)))], footR: [STX + 12 * Math.sin(Math.PI * Math.min(1, Math.max(0, u / J))), -7 - 14 * Math.sin(Math.PI * Math.min(1, Math.max(0, u / J)))], ftL: 24 * smooth(u / 5) * (1 - smooth((u - 15) / 5)), ftR: 18 * smooth(u / 5) * (1 - smooth((u - 15) / 5)) };
    const st = t < 107 ? blend(act(still(t), { ...still(t), lean: -7, tilt: -4, armR: [70, 86], armL: [-62, -40] }, t, 88), still(t), smooth((t - 104) / 8)) : blend({ ...still(t), lean: -7 * (1 - smooth((t - 107) / 6)), armR: [70 - 58 * smooth((t - 104) / 8), 86 - 66 * smooth((t - 104) / 8)], armL: [-62 + 48 * smooth((t - 104) / 8), -40 + 56 * smooth((t - 104) / 8)] }, up, smooth((t - jump + 4) / 7) * (1 - smooth((t - jump - J - 2) / 9)));
    pose = crouch(st, cr * 1.15 * (1 - smooth(u / 4)) + Math.max(0, la) * 0.9) as InkPose; }
  if (t >= 150 && t < run0) pose = act(still(t), { ...still(t), armR: [52 + 8 * Math.sin(t * 0.3), 70 + 12 * Math.sin(t * 0.3 - 0.8)] }, t, 152) as InkPose;
  if (t >= run0 - 12) { const k = ant(t, run0, 9), from = crouch({ ...still(t), armR: [52 - 40 * smooth((t - run0 + 12) / 9), 70], lean: -6 * k }, k * 0.6), g = gait(dR + R0, { run: true });
    pose = blend(from, g, smooth((t - run0) / 7)) as InkPose; if (t >= run0) { pose.footL = g.footL; pose.ftL = g.ftL; } }
  return { X, pose, air };
};
export const InkTest: React.FC = () => {
  const t = useCurrentFrame() / 2, run0 = RUN0, { X, pose, air } = inkTestAt(t), X1 = BASE + (D0 + STOP) * S;
  const F = faceAt(t, [[0, "calm"], [89, "shocked"], [106, "happy"], [116, "laugh"], [146, "happy"], [174, "determined"]]);
  const cam = t < run0 ? 0 : Math.max(0, X - X1 - 260) * 0.35, sp = t < T0 ? 1 : t < run0 ? Math.max(0, 1 - (t - T0) / 24) : Math.min(2.2, (t - run0) / 7), bl = [40, 100, 160].some((b) => t > b && t < b + 4) ? 1 : 0;
  const talk = say(152, 176)(t);
  return <Page bg="#BFE3F5">
    <g transform={`translate(${-cam * 0.3} 0)`}><circle cx={1500} cy={210} r={80} fill="#FFE07A" /><path d="M-100 760 Q 400 520 900 740 T 2400 700 V1080 H-100 Z" fill="#A9D68A" /></g>
    <rect y={860} width={1920} height={220} fill="#86C267" /><path d="M0 860 H1920" stroke={ink} strokeWidth={5} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 190 - cam} ${900 + (i % 3) * 46} h 44`} stroke="#5E9C45" strokeWidth={6} strokeLinecap="round" />)}
    <Ink id="ts" x={X - cam} y={868 - air * S} s={S} t={t} air={air} pose={pose} face={F.face} blink={Math.max(F.blink, bl)} talk={talk} wind={0.1 + 0.42 * sp + (air > 0 ? 0.3 : 0)} look={t > 84 && t < 112 ? [9, -3] : [6, 0]} gripR={t > 86 && t < 146 ? "open" : t > run0 - 4 ? "fist" : t > 152 ? "open" : "rest"} gripL={t > 86 && t < 146 ? "open" : t > run0 - 4 ? "fist" : "rest"} />
  </Page>;
};
