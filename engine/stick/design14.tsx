// Character art v14 check sheet (owner 2026-12-22: "hands, arms, legs and face perfect and clear and good art").
// Not used in videos. Top: the same scientist in v13 (now) and v14 (new). Then every glove grip in both versions,
// the v14 face in six expressions, three v14 cast members in action poses and the v14 point-of-view arm.
import React from "react";
import { Glove, Glove14, Head, Kit, PovArm } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { stand } from "./motion";
import type { Cam } from "./ShortVideo";
import { PLUNKETT, GREG, WORKER, REBOK } from "./teflon-props";

const to14 = (k: Kit): Kit => ({ ...k, body: "v14" });
const Lbl: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ x, y, s = 44, c = "#1E1E1E", children }) =>
  <text x={x} y={y} fontSize={s} fontFamily="Arial Black, Arial, sans-serif" fontWeight={900} fill={c} textAnchor="middle">{children}</text>;
const GRIPS = ["rest", "open", "fist", "hold", "point"] as const;
const EXPR = ["calm", "happy", "shocked", "determined", "worried", "angry"] as const;

const SHEET: ShotFn = ({ t }) => {
  const holdPose = { ...stand(t, 0.2, {}), armR: [78, 8] as [number, number], armL: [20, 40] as [number, number] };
  return <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />
    <rect x={540} y={40} width={540} height={740} fill="#F6F1E4" />
    <Lbl x={270} y={92}>NOW (v13)</Lbl><Lbl x={810} y={92} c="#B3261E">NEW (v14)</Lbl>
    {ST({ t, x: 230, y: 760, s: 1.38, id: "a13", kit: PLUNKETT, expr: "happy", look: 5, pose: holdPose, gr: "point", gl: "rest" })}
    {ST({ t, x: 770, y: 760, s: 1.38, id: "a14", kit: to14(PLUNKETT), expr: "happy", look: 5, pose: holdPose, gr: "point", gl: "rest" })}
    <Lbl x={540} y={838} s={34}>GLOVES: NOW (top) / NEW (bottom)</Lbl>
    {GRIPS.map((g, i) => <g key={g} transform={`translate(${95 + i * 205} 915)`}><g transform="scale(2.3)"><Glove grip={g} th={-1} s={1.12} sw={3.8} /></g></g>)}
    {GRIPS.map((g, i) => <g key={`n${g}`} transform={`translate(${90 + i * 205} 1040)`}><g transform="scale(2.3)"><Glove14 grip={g} th={-1} s={1.14} sw={3.4} /></g></g>)}
    {EXPR.map((e, i) => <g key={e} transform={`translate(${115 + i * 170} 1250) scale(0.88)`}><Head trait="none" expr={e} id={`h${i}`} look={4} kit={to14(i % 3 === 0 ? PLUNKETT : i % 3 === 1 ? GREG : REBOK)} t={t} /></g>)}
    {ST({ t, x: 150, y: 1880, s: 0.92, id: "w1", kit: to14(GREG), expr: "determined", look: 6, pose: { ...stand(t, 0.1, {}), armR: [70, 40], armL: [12, 10] }, gr: "open", gl: "rest" })}
    {ST({ t, x: 430, y: 1880, s: 0.92, id: "w2", kit: to14(WORKER), expr: "shocked", look: 4, pose: { ...stand(t, 0.5, {}), armR: [-100, -40], armL: [30, 60] }, gr: "point", gl: "open" })}
    {ST({ t, x: 690, y: 1880, s: 0.92, id: "w3", kit: to14(REBOK), expr: "worried", look: 3, pose: { ...stand(t, 0.8, {}), armR: [-124, -36], armL: [122, 38], hipY: 10 }, gr: "open", gl: "open" })}
    <PovArm x0={1180} y0={2000} x={930} y={1560} grip="hold" s={3.2} sleeve="#F3F1EA" />
  </g>;
};
export const DESIGN14_SHOTS: { fn: ShotFn; light?: "day" }[] = [{ fn: SHEET, light: "day" as const }];
export const DESIGN14_CAMS: Cam[] = [{ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr: [[0, 540, 960, 1, 0], [1, 540, 960, 1, 0]] }];
export const DESIGN14_KEYS: string[][] = [[]];
