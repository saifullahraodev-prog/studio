// Stickbelievable Short #10: Bertha Benz takes the first long-distance drive (Mannheim -> Pforzheim, August 1888). Vertical 1080x1920.
// Owner 2026-12-08: more professional art: char v9 (front + back shoulder, 4-finger hands, rim light, cast shadows), accurate car and
// buildings (benz-kit), light per beat, foreground blur, focus pulls. Hands rule: one hand each side of the body unless both hands do
// one job (steering, pushing, carrying) -> `both`.
// Loop: "...because a mother took the car without asking. / Before sunrise, a mother rolls her husband's car out of the workshop..."
import { Human } from "./human";
import React from "react";
import { CheckCtx, Grip, INK, Kit, LightCtx, Pose, Stick } from "./char";
import { Glow, Light, Lyr, Rays, Screen, Sky } from "./cine";
import { cl, ez, P, lerpP, popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { DustPuff, ImpactFlash, Sparks, SteamRise } from "./fx";
import { Newspaper } from "./benedictus-kit";
import { Bucket, CAR, Carboy, Cobbles, CobblerBench, Country, GasLamp, HalfTimber, Ligroin, Motorwagen, Patent, PharmacyFront, PLASTER, RoadMap, Road, RouteSign,
  Signpost, TeleKey, Townhouse, TOWNS, Well, Workshop, BrakeBlock, BRASS, COPPER, IRON, IRON_L, Mat, mixC, PAPERC, RED, Tx, WOOD, WOOD_D, ContactShadow, BENZ_GREEN } from "./benz-kit";
import { shadeOf } from "./char";
import type { Cam } from "./ShortVideo";

export type ShotFn = React.FC<{ t: number; d: number }>;
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const kk = (u: number, a: number, b: number) => ez((u - a) / (b - a));
export const cutOf = (u: number, cuts: number[]) => { let i = 0; cuts.forEach((c) => { if (u >= c) i++; }); return i; };
export const spr = (q: number) => (q <= 0 ? 0 : 1 - Math.exp(-5 * q) * Math.cos(9 * q));

// ---------- cast (char v9) ----------
const V9 = { soft: true, body: "v9" as const, shoe: "#2A221E" };
export const BERTHA: Kit = { ...V9, gown: "#4E3A5A", shirt: "#4E3A5A", sleeve: "#4E3A5A", puff: true, lace: true, hair: "bun", hairC: "#4A3022", lips: true, lashes: true, hat: "victorian" };
export const BERTHA_NOPIN: Kit = { ...BERTHA, hatpin: -1 };
export const KARL: Kit = { ...V9, coat: "suit", shirt: "#3A3F4A", sleeve: "#3A3F4A", pants: "#3A3F4A", tie: "#1E1E1E", hair: "side", hairC: "#3A2A1E", beard: "#4A3426", stache: true };
export const KARL_WORK: Kit = { ...KARL, coat: undefined, shirt: "#E9E4D8", sleeve: "#E9E4D8", apron: "#6A4A32", tie: undefined };
export const EUGEN: Kit = { ...V9, shirt: "#5A6A7E", sleeve: "#5A6A7E", pants: "#4A4238", knee: "#3A3634", hat: "flat", hair: "crew", hairC: "#5A3A26" };
export const RICHARD: Kit = { ...V9, shirt: "#8A5A3E", sleeve: "#8A5A3E", pants: "#5A5248", knee: "#2E2C2C", hair: "side", hairC: "#6A4A30" };
export const PHARMA: Kit = { ...V9, coat: "lab", shirt: "#F1EFE8", sleeve: "#F1EFE8", pants: "#4A4E56", tie: "#2F4A6E", hair: "bald", stache: true, glasses: true };
export const COBBLER: Kit = { ...V9, shirt: "#CFC6B2", sleeve: "#CFC6B2", pants: "#4A4238", apron: "#5A3A26", hair: "bald", stache: true };
export const CLERK: Kit = { ...V9, coat: "suit", shirt: "#2E3B55", sleeve: "#2E3B55", pants: "#2E3B55", tie: "#8A2A2A", hat: "driver", stache: true };
export const MAN = (c: string, hat: "bowler" | "top" | "none" = "bowler"): Kit => ({ ...V9, coat: "suit", shirt: c, sleeve: c, pants: c, tie: "#2A2A2A", hat, stache: hat !== "none" });
export const LADY = (c: string): Kit => ({ ...V9, gown: c, shirt: c, sleeve: c, puff: true, hair: "bun", hairC: "#3A2A20", lips: true, lashes: true, hat: "victorian" });

export const ST = (o: { kit: Kit; t: number; x: number; y: number; s: number; id: string; pose?: Partial<Pose> | Pose; expr?: any; fx?: any[]; look?: number; hold?: React.ReactNode; holdL?: React.ReactNode;
  flip?: boolean; talk?: number | ((tt: number) => number); shadow?: boolean; gr?: Grip; gl?: Grip; both?: boolean;
  motion?: (tt: number) => Partial<Pose>; path?: (tt: number) => [number, number]; holdAt?: "fixed" | "hand" | "hang"; holdLAt?: "fixed" | "hand" | "hang"; blink?: boolean; mo?: number; browY?: number; headProp?: React.ReactNode; armsFront?: boolean }) =>
  o.kit.body === "v16" ? <Human pose={P(o.pose ?? {})} expr={o.expr ?? "calm"} fx={o.fx} id={o.id} x={o.x} y={o.y} s={o.s} t={o.t} kit={o.kit} look={o.look} hold={o.hold} holdL={o.holdL}
    flip={o.flip} talk={typeof o.talk === "function" ? o.talk(o.t) : o.talk} shadow={o.shadow} gripR={o.gr} gripL={o.gl} motion={o.motion ? (tt: number) => P(o.motion!(tt)) : undefined} path={o.path} holdAt={o.holdAt} holdLAt={o.holdLAt} blink={o.blink} /> :
  <Stick trait="none" pose={P(o.pose ?? {})} expr={o.expr ?? "calm"} fx={o.fx} id={o.id} x={o.x} y={o.y} s={o.s} t={o.t} kit={o.kit} look={o.look} hold={o.hold} holdL={o.holdL}
    flip={o.flip} talk={o.talk} shadow={o.shadow} gripR={o.gr} gripL={o.gl} both={o.both}
    motion={o.motion ? (tt: number) => P(o.motion!(tt)) : undefined} path={o.path} holdAt={o.holdAt} holdLAt={o.holdLAt} blink={o.blink} mo={o.mo} browY={o.browY} headProp={o.headProp} armsFront={o.armsFront} />;
// v9 poses: far arm (L) angled forward (+), near arm (R) angled back (-) -> one hand on each side of the body
export const REST: Partial<Pose> = { armL: [14, 8], armR: [-16, -6] };
export const WAVE: Partial<Pose> = { armL: [16, 6], armR: [-150, -30] };
export const SHH: Partial<Pose> = { armL: [12, 10], armR: [128, 112] };
export const AKIMBO: Partial<Pose> = { armL: [30, -100], armR: [-40, 100] };
export const SHRUG: Partial<Pose> = { armL: [70, -120], armR: [-70, 120], tilt: 8 };
export const PUSH: Partial<Pose> = { lean: 28, armL: [70, 20], armR: [80, 10], legL: [-30, 10], legR: [26, -30] };
export const SIT: Partial<Pose> = { hipY: -40, legL: [70, -80], legR: [80, -86], armL: [30, -30], armR: [-10, 20] };
export const STEER: Partial<Pose> = { hipY: -40, legL: [70, -80], legR: [80, -86], armL: [50, 40], armR: [60, 50] };

// scene light presets for the v9 rim light + cast shadow
export const LT: Record<string, { dir: number; rim: string; op: number; long: number }> = {
  dawn: { dir: 1, rim: "#FFC48A", op: 0.7, long: 0.9 }, morning: { dir: 1, rim: "#FFE7B8", op: 0.55, long: 0.6 }, noon: { dir: -1, rim: "#FFF4D6", op: 0.4, long: 0.2 },
  dusk: { dir: -1, rim: "#FF9E6A", op: 0.75, long: 1 }, night: { dir: 1, rim: "#FFD27A", op: 0.65, long: 0.4 }, inside: { dir: -1, rim: "#FFD9A0", op: 0.5, long: 0.3 },
};
export const Lit: React.FC<{ l: keyof typeof LT; children: React.ReactNode }> = ({ l, children }) => <LightCtx.Provider value={LT[l]}>{children}</LightCtx.Provider>;

// ---------- LINEUP (design check) ----------
export const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    {[BERTHA, KARL, EUGEN, RICHARD].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 760, s: i > 1 ? 0.8 : 0.95, id: `ln${i}`, kit: k, expr: ["determined", "calm", "happy", "laugh"][i], pose: [REST, AKIMBO, WAVE, SHH][i], gr: i === 2 ? "open" : undefined })}</g>)}
    {[PHARMA, COBBLER, CLERK, KARL_WORK].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 1280, s: 0.9, id: `lm${i}`, kit: k, expr: ["happy", "calm", "sly", "worried"][i], pose: ([REST, SHRUG, REST, { armL: [60, 40], armR: [-20, 100] }] as Partial<Pose>[])[i], gr: (["point", "fist", "hold", "open"] as Grip[])[i] })}</g>)}
    <Motorwagen x={180} y={1760} s={1.1} id="lnc" t={t} dist={t * 6} lamps={1} />
    <g transform="translate(60 1900) scale(0.5)"><Townhouse x={0} y={0} w={700} floors={3} id="lnth" c={PLASTER[1]} side={1} /></g>
    <g transform="translate(560 1900) scale(0.5)"><HalfTimber x={0} y={0} w={560} id="lnht" /></g>
  </CheckCtx.Provider></Lit>
);

