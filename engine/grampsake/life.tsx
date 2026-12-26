// Grampsake "life" kit: helpers that keep every character moving naturally (docs/grampsake/production-rules.md).
// Use them in every new Short: nothing is ever a still, mouths move on lines, props hang with gravity.
import React from "react";
import type { InkExpr, InkPose } from "../stick/ink";
import { inkStand } from "../stick/ink";
import { fc } from "../stick/ink-world";
import { sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
const sn = Math.sin;
// face timeline [[frame, expression], ...] with blending + natural blinks
export const face = (t: number, k: [number, InkExpr][], ph = 0) => fc(t, k, ph);
// sitting on a chair / crate (body space: hips at -109 above the floor); pass o to override hands etc.
export const SEAT = (t: number, o: InkPose = {}): InkPose => ({ ...inkStand(t, 0.4, { lean: 10, tilt: 4, hipY: -43, ...o }), footR: [78, 0], footL: [64, -2], tR: [84, -116], tL: [74, -110], ...o });
// name tag fade-in
export const tag = (u: number, a = 0.04) => sm(a, a + 0.08, u);
// drift a hand target a few px (breath + small adjustments)
export const dr = (p: V2, t: number, ph = 0, a = 6): V2 => [p[0] + a * sn(t * 0.045 + ph), p[1] + a * 0.8 * sn(t * 0.061 + ph * 1.7)];
// mouth while a line is on screen between u = a..b (irregular syllables) -> Ink talk={...}
export const tk = (u: number, t: number, a: number, b: number) => sm(a, a + 0.03, u) * (1 - sm(b - 0.03, b, u)) * Math.abs(sn(t * 0.42)) * (0.55 + 0.45 * sn(t * 0.13 + 1));
// a small head nod on speech -> add to pose tilt
export const nod = (u: number, t: number, a: number, b: number, k = 4) => sm(a, a + 0.03, u) * (1 - sm(b - 0.03, b, u)) * k * sn(t * 0.21);
// soft decaying swing (degrees) after a hand moves at frame t0
export const swing = (t: number, t0: number, a = 14) => (t < t0 ? 0 : a * Math.exp(-(t - t0) * 0.04) * sn((t - t0) * 0.16));
// world position of a character's hand target (the fingers): x, y = character position, s = scale
export const handAt = (x: number, y: number, s: number, tR: V2, flip?: boolean): V2 => [x + (flip ? -1 : 1) * (tR[0] + 6) * s, y + (tR[1] - 4) * s];
// a prop that hangs from the fingers in WORLD space, so it always hangs straight down (gravity), never sideways with the wrist
export const Hang: React.FC<{ x: number; y: number; s: number; tR: V2; flip?: boolean; children: React.ReactNode }> = ({ x, y, s, tR, flip, children }) => {
  const [hx, hy] = handAt(x, y, s, tR, flip); return <g transform={`translate(${hx} ${hy})`}>{children}</g>; };
// hand winding a small object held by the other hand at r: circles just below the fingers
export const winder = (t: number, r: V2, sp = 0.5): V2 => [r[0] - 12 + 6 * sn(t * sp), r[1] + 40 + 6 * Math.cos(t * sp)];
