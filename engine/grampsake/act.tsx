// Grampsake acting kit (2026-12-31): the v2.1-v2.4 Tin Knight helpers, shared so every new Short starts with them.
// Breath + weight shift on every body, eyes that keep re-fixing, hands that drift but never slide on a contact, steady travel,
// the finish lighting on every figure (finish.tsx). Rules: docs/grampsake/production-rules.md.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink as Ink0, InkHand } from "../stick/ink";
import { gait, stand } from "../stick/motion";
import { dr as dr0, face } from "./life";
import { Cam as Cam0, cl, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Lit } from "./finish";

const sn = Math.sin;
export const fr = (x: number) => x - Math.floor(x);
export const hashS = (id: string) => { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000; return h / 97; };
// travel that starts from rest and then keeps a steady speed
export const go2 = (a: number, b: number, u: number, p = 0.25) => { const x = cl((u - a) / (b - a)), v = 1 / (1 - p / 2); return x < p ? (v * x * x) / (2 * p) : v * (x - p / 2); };
export const lin = (u: number) => cl(u);
export const pop = (u: number, at: number) => (u >= at ? Math.exp(-(u - at) * 30) : 0);
export const L2 = (a: V2, b: V2, k: number): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// world point -> hand target in body space (x, y = the character's feet, s = scale)
export const bt = (x: number, y: number, s: number, w: V2, flip?: boolean): V2 => [((flip ? -1 : 1) * (w[0] - x)) / s - 6, (w[1] - y) / s + 4];
export type Grip = "rest" | "open" | "fist" | "pinch" | "hold" | "point" | "thumb" | "none";

export const inkStand = (t: number, ph = 0, base: InkPose = {}): InkPose => { const br = 2.6 * sn(t * 0.034 + ph * 2.1);
  return stand(t, ph, { ...base, hipY: (base.hipY ?? 0) + 3 + br, tilt: (base.tilt ?? 0) - 0.8 * br }, 1.9, 0.62) as InkPose; };
export const SEAT = (t: number, o: InkPose = {}): InkPose => ({ ...inkStand(t, 0.4, { lean: 10, tilt: 4, hipY: -43, ...o }), footR: [78, 0], footL: [64, -2], tR: [84, -116], tL: [74, -110], ...o });
export const KNEEL = (t: number, ph = 0, o: InkPose = {}): InkPose => ({ ...inkStand(t, ph, { lean: 8, hipY: -78, ...o }), footR: [74, 0], footL: [-34, -2], ...o });
export const dr = (p: V2, t: number, ph = 0, a = 6): V2 => dr0(p, t, ph, Math.max(a, 5) * 1.4);
export const eyes = (l: V2, t: number, ph = 0): V2 => { const n = Math.floor(t / 97 + ph), f = t / 97 + ph - n, j = sm(0, 0.08, f), r = (k: number) => fr(Math.sin(k * 12.9898 + ph * 78.233) * 43758.5453) - 0.5;
  const a: V2 = [r(n) * 3, r(n + 0.5) * 2], b: V2 = [r(n + 1) * 3, r(n + 1.5) * 2]; return [l[0] + a[0] + (b[0] - a[0]) * j + 0.8 * sn(t * 0.05 + ph), l[1] + a[1] + (b[1] - a[1]) * j]; };
export const Cam: typeof Cam0 = (p) => <Cam0 ease={0.3} hand={1.5} {...p} />;
export const run = (dist: number, s: number): InkPose => gait(Math.abs(dist) / s, { run: true }) as InkPose;
export const walk = (dist: number, s: number): InkPose => gait(Math.abs(dist) / s, {}) as InkPose;
// every figure is lit by the shot's key light
export const Ink: typeof Ink0 = (p) => <Lit id={`l${p.id}`}><Ink0 {...p} /></Lit>;

export type ManP = { id: string; x: number; y: number; s?: number; t: number; kit: InkKit; keys: [number, InkExpr][]; ph?: number; flip?: boolean; pose?: InkPose; tR?: V2; tL?: V2; gripR?: Grip; gripL?: Grip;
  look?: V2; hold?: React.ReactNode; mid?: React.ReactNode; talk?: number; blink?: number; headProp?: React.ReactNode; shadow?: boolean };
export const Man: React.FC<ManP> = ({ id, x, y, s = 1.3, t, kit, keys, ph = 0, flip, pose, tR, tL, gripR = "rest", gripL = "rest", look = [6, 0], hold, mid, talk = 0, blink = 0, headProp, shadow }) => {
  const P = pose ?? inkStand(t, ph, { lean: 3 });
  return <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...P, tR: tR ?? P.tR ?? dr([30, -150], t, ph, 3), tL: tL ?? P.tL ?? dr([14, -144], t, ph + 1, 3) }} {...face(t, keys, ph)} look={eyes(look, t, ph + hashS(id))}
    gripR={gripR} gripL={gripL} hold={hold} mid={mid} talk={talk} blink={blink} headProp={headProp} shadow={shadow} />; };

// close-up arm from off screen (wrist w, fingers along angle a) + a hand drawn at w
export const ArmIn: React.FC<{ w: V2; a: number; c: string; k?: number }> = ({ w, a, c, k = 6 }) => { const r = (a * Math.PI) / 180, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux, hw = 7.2 * k, L = 2000;
  const p = (dx: number, dy: number) => `${w[0] + dx} ${w[1] + dy}`;
  return <g strokeLinejoin="round"><path d={`M${p(-ux * 10 + px * hw, -uy * 10 + py * hw)} L ${p(-ux * L + px * hw * 1.5, -uy * L + py * hw * 1.5)} L ${p(-ux * L - px * hw * 1.5, -uy * L - py * hw * 1.5)} L ${p(-ux * 10 - px * hw, -uy * 10 - py * hw)} Z`} fill={c} stroke="#121416" strokeWidth={6} />
    <path d={`M${p(-ux * 70 + px * hw * 1.05, -uy * 70 + py * hw * 1.05)} L ${p(-ux * 70 - px * hw * 1.05, -uy * 70 - py * hw * 1.05)}`} stroke="#121416" strokeWidth={4} opacity={0.5} /></g>; };
export const HandAt: React.FC<{ w: V2; a: number; k?: number; grip?: Grip; part?: "all" | "back" | "front"; flipY?: boolean }> = ({ w, a, k = 6, grip = "hold", part = "all", flipY }) =>
  <g transform={`translate(${w[0]} ${w[1]}) rotate(${a}) scale(${k} ${flipY ? -k : k})`}><InkHand grip={grip} part={part} /></g>;
// slow push-in + handheld drift for close-ups drawn without a Cam
export const Push: React.FC<{ t: number; u: number; z0?: number; z1?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ t, u, z0 = 1, z1 = 1.08, cx = 540, cy = 1080, children }) => {
  const z = z0 + (z1 - z0) * sm(0, 1, u), dx = 6 * sn(t * 0.031) + 3 * sn(t * 0.071), dy = 5 * sn(t * 0.027 + 1) + 2 * sn(t * 0.083);
  return <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>; };
