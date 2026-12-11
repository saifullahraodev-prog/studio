// char v11 design check sheet (not used in videos): gloves in every grip, arm poses, beard expressions.
import React from "react";
import { CheckCtx, Glove, Grip, Kit, Pose } from "./char";
import { Lit, ShotFn, ST } from "./benz";
import type { Light } from "./cine";
import type { Cam } from "./ShortVideo";

const V11 = { soft: true, body: "v11" as const, shoe: "#2A221E", cuffs: "#F4F0E6" };
const A: Kit = { ...V11, coat: "suit", shirt: "#5A3E2E", sleeve: "#EDE6D6", pants: "#3E3A38", tie: "#7A2A2A", hair: "side", hairC: "#3A2A20", stache: true };
const B: Kit = { ...V11, coat: "suit", frock: true, shirt: "#2E3340", sleeve: "#2E3340", pants: "#2E3340", tie: "#1E1E1E", hair: "side", hairC: "#4A3A2E", beard: "#5A4636", stache: true };
const GRIPS: Grip[] = ["rest", "open", "fist", "hold", "point"];
const POSES: [Partial<Pose>, Grip, Grip, boolean?][] = [
  [{ armL: [14, 8], armR: [-16, -6] }, "rest", "rest"], [{ armL: [-16, -6], armR: [-150, -30] }, "rest", "open"], [{ armL: [-16, -6], armR: [80, 10] }, "rest", "point"],
  [{ armL: [-16, -6], armR: [40, 110] }, "rest", "hold"], [{ armL: [60, 40], armR: [70, 30] }, "hold", "hold", true], [{ armL: [30, -100], armR: [-40, 100] }, "fist", "fist"],
];
const SHEET: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />
    {GRIPS.map((g, i) => <g key={g} transform={`translate(${70 + i * 200} 180)`}><g transform="scale(4.2)"><Glove grip={g} th={-1} /></g></g>)}
    {GRIPS.map((g, i) => <g key={`b${g}`} transform={`translate(${70 + i * 200} 400)`}><g transform="scale(4.2)"><Glove grip={g} th={1} c="#DDD6C8" /></g></g>)}
    {POSES.map(([p, gl, gr, both], i) => <g key={i}>{ST({ t, x: 120 + (i % 3) * 330, y: 1060 + Math.floor(i / 3) * 520, s: 1.0, id: `ps${i}`, kit: i % 2 ? B : A, pose: p, gl, gr, both, expr: "happy", look: 5 })}</g>)}
    {(["laugh", "shocked", "angry"] as const).map((e, i) => <g key={e}>{ST({ t, x: 180 + i * 360, y: 2190, s: 1.3, id: `bd${i}`, kit: B, expr: e, pose: { armL: [14, 8], armR: [-16, -6] } })}</g>)}
  </CheckCtx.Provider></Lit>
);
export const SHEET_SHOTS: { fn: ShotFn; light?: Light }[] = [{ fn: SHEET, light: "day" }];
export const SHEET_CAMS: Cam[] = [{ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr: [[0, 540, 960, 1, 0], [1, 540, 960, 1, 0]] }];
export const SHEET_KEYS: string[][] = [[]];
