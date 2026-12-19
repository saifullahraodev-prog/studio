// Vehicles, side view, drawn to real proportions (owner 2026-12-14: "make car designs more accurate").
// Geometry is in centimetres of the real car (wheelbase, overhangs, wheel size, roof height from reference side views of
// typical cars of the period), drawn at 2 px per cm times s, so a car stands about as tall as a v11 character's shoulders.
// Origin = ground, midway between the wheels; the car faces +x. Draw order for people inside:
//   <Car part="back"/> (cabin interior), the occupants, <Car part="front"/> (body, glass, wheels).
// `dist` (px travelled) turns the wheels; `t` + `moving` bounce the body on its springs; `tilt` rotates the car about its
// contact point (slopes, a twisting bridge deck). No badges or logos.
import React from "react";
import { INK, shadeOf } from "./char";
import { mixC, ContactShadow } from "./saccharin-kit";

export type CarKind = "sedan38" | "hatch89" | "truck38" | "army32";
type Spec = { wb: number; r: number; body: string; win: string; pillars: number[]; doors: number[]; hood?: string; fenders?: string[];
  board?: [number, number, number]; lights: { head: [number, number, number]; tail: [number, number, number] }; bumpers: [number, number, number, number][];
  grille?: [number, number, number, number]; c: string; whitewall?: boolean; under: [number, number] };

// ---- 1938 two-door-plus sedan (generic late-1930s American car: separate fenders, running boards, fastback) ----
const SEDAN38: Spec = {
  wb: 290, r: 36, c: "#2F3A4A", whitewall: true, under: [-262, 222],
  body: "M200 -46 L 212 -60 C 219 -82 217 -104 205 -113 L 66 -124 L 34 -160 Q 16 -172 -26 -173 L -132 -171 C -196 -166 -244 -132 -262 -84 L -266 -48 Z",
  win: "M54 -126 L 30 -158 Q 14 -165 -22 -165 L -128 -163 C -168 -159 -195 -142 -206 -126 Z",
  pillars: [-44], doors: [56, -44, -150],
  hood: "M200 -108 L 70 -120",
  fenders: [
    "M99 -36 C 104 -84 130 -100 162 -100 C 198 -100 224 -84 230 -42 L 191 -42 A 46 46 0 0 0 99 -36 Z",
    "M-232 -40 C -226 -80 -196 -96 -150 -96 C -118 -96 -98 -82 -92 -40 L -99 -40 A 46 46 0 0 0 -191 -40 Z",
  ],
  board: [-99, 99, -40],
  lights: { head: [188, -104, 13], tail: [-250, -92, 7] },
  bumpers: [[210, -52, 30, 12], [-282, -52, 26, 12]],
  grille: [204, -108, 14, 52],
};
// ---- 1989 three-door hatchback (low wedge nose, raked screen, sloping hatch, wheel arches cut into the body) ----
const HATCH89: Spec = {
  wb: 260, r: 30, c: "#A3322C", under: [-218, 222],
  body: "M222 -32 L 228 -54 Q 230 -62 221 -65 L 62 -89 L -18 -128 Q -38 -133 -70 -133 L -140 -129 Q -176 -118 -206 -92 L -216 -88 L -219 -32 L -172 -32 A 42 42 0 0 1 -88 -32 L 88 -32 A 42 42 0 0 1 172 -32 Z",
  win: "M50 -91 L -16 -123 Q -36 -127 -66 -127 L -136 -124 Q -165 -115 -188 -96 Z",
  pillars: [-62], doors: [56, -60],
  lights: { head: [210, -64, 0], tail: [-214, -80, 0] },
  bumpers: [[200, -46, 30, 16], [-226, -46, 26, 16]],
};
// ---- 1938 delivery truck (cab + box body) ----
const TRUCK38: Spec = {
  wb: 340, r: 38, c: "#4A5A3A", whitewall: false, under: [-300, 226],
  body: "M210 -46 L 220 -60 C 226 -84 222 -106 212 -112 L 110 -122 L 92 -170 Q 80 -186 50 -186 L 30 -186 L 30 -230 L -310 -230 L -310 -48 Z",
  win: "M100 -126 L 86 -166 Q 76 -178 54 -178 L 40 -178 L 40 -126 Z",
  pillars: [], doors: [104, 34],
  hood: "M210 -108 L 112 -118",
  fenders: [
    "M124 -36 C 128 -86 150 -102 178 -102 C 206 -102 226 -86 232 -42 L 216 -42 A 48 48 0 0 0 122 -36 Z",
    "M-262 -40 C -256 -84 -226 -100 -176 -100 C -140 -100 -120 -86 -116 -40 L -122 -40 A 48 48 0 0 0 -218 -40 Z",
  ],
  board: [-122, 122, -40],
  lights: { head: [200, -104, 13], tail: [-304, -70, 7] },
  bumpers: [[218, -52, 24, 12], [-322, -52, 20, 12]],
  grille: [212, -110, 12, 54],
};
// ---- 1930s army truck (Short #21): cab + open low-sided tray, so the people and gun standing in the back show above the side ----
const ARMY32: Spec = { ...TRUCK38, c: "#6A6A44",
  body: "M210 -46 L 220 -60 C 226 -84 222 -106 212 -112 L 110 -122 L 92 -170 Q 80 -186 50 -186 L 30 -186 L 30 -112 Q -140 -116 -306 -112 Q -312 -80 -310 -48 Z" };
export const CAR_SPECS: Record<CarKind, Spec> = { sedan38: SEDAN38, hatch89: HATCH89, truck38: TRUCK38, army32: ARMY32 };
// world position of a point of the car (cm coordinates) for a car drawn at (x, y, s): e.g. where a driver's head goes
export const carPt = (x: number, y: number, s: number, cx: number, cy: number): [number, number] => [x + cx * 2 * s, y + cy * 2 * s];

const Wheel: React.FC<{ x: number; r: number; spin: number; ww?: boolean; id: string }> = ({ x, r, spin, ww, id }) => (
  <g transform={`translate(${x} ${-r})`}>
    <defs><radialGradient id={`${id}-rim`} cx="0.4" cy="0.35"><stop offset="0" stopColor="#F4F6F8" /><stop offset="0.6" stopColor="#B8C0C8" /><stop offset="1" stopColor="#7A828A" /></radialGradient></defs>
    <circle r={r} fill="#1B1B1D" stroke={INK} strokeWidth={2.6} />
    <circle r={r - 4} fill="none" stroke="#2C2C30" strokeWidth={2} />
    {ww && <circle r={r * 0.74} fill="none" stroke="#EDEAE2" strokeWidth={r * 0.16} />}
    <circle r={r * 0.56} fill={`url(#${id}-rim)`} stroke={INK} strokeWidth={1.8} />
    <g transform={`rotate(${spin})`}>
      {Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`rotate(${i * 72})`}><circle cx={0} cy={-r * 0.38} r={r * 0.07} fill="#6A7078" /></g>)}
      <path d={`M${-r * 0.5} 0 A ${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.2} ${-r * 0.46}`} fill="none" stroke="#fff" strokeWidth={2} opacity={0.75} />
    </g>
    <circle r={r * 0.18} fill="#D8DDE2" stroke={INK} strokeWidth={1.4} />
    <path d={`M${-r * 0.82} ${-r * 0.35} A ${r * 0.9} ${r * 0.9} 0 0 1 ${-r * 0.2} ${-r * 0.88}`} fill="none" stroke="#fff" strokeWidth={2.2} opacity={0.22} />
  </g>
);

export const Car: React.FC<{ x: number; y: number; s: number; id: string; kind?: CarKind; part?: "back" | "front" | "all"; dist?: number; t?: number;
  moving?: boolean; tilt?: number; c?: string; flip?: boolean; lights?: boolean }> =
  ({ x, y, s, id, kind = "sedan38", part = "all", dist = 0, t = 0, moving = false, tilt = 0, c, flip, lights }) => {
  const sp = CAR_SPECS[kind], col = c ?? sp.c, S = 2 * s, hw = sp.wb / 2;
  const spin = (dist / (sp.r * S)) * (180 / Math.PI);
  const bob = moving ? Math.sin(t * 0.55) * 1.2 + Math.sin(t * 1.3) * 0.5 : 0, pitch = moving ? Math.sin(t * 0.37) * 0.35 : 0;
  const tf = `translate(${x} ${y}) rotate(${tilt}) scale(${flip ? -S : S} ${S})`;
  const sw = 2.6; // outline in cm units -> ~5 px at s=1
  if (part === "back") return <g transform={tf}><g transform={`translate(0 ${bob}) rotate(${pitch})`}>
    <path d={sp.win} fill="#2A2724" /><path d={sp.win} fill="#5A6470" opacity={0.25} />
  </g></g>;
  const Body = (
    <g transform={`translate(0 ${bob}) rotate(${pitch})`}>
      <defs>
        <linearGradient id={`${id}-bd`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixC(col, "#FFFFFF", 0.38)} /><stop offset="0.28" stopColor={col} /><stop offset="0.75" stopColor={shadeOf(col, 0.78)} /><stop offset="1" stopColor={shadeOf(col, 0.55)} /></linearGradient>
        <linearGradient id={`${id}-gl`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.5} /><stop offset="0.45" stopColor="#FFFFFF" stopOpacity={0.06} /><stop offset="1" stopColor="#BFD6E6" stopOpacity={0.3} /></linearGradient>
        <linearGradient id={`${id}-ch`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#A9B2BA" /><stop offset="1" stopColor="#E9EDF0" /></linearGradient>
        <clipPath id={`${id}-wc`}><path d={sp.win} /></clipPath>
      </defs>
      {[-hw, hw].map((wx) => <circle key={wx} cx={wx} cy={-sp.r} r={sp.r + 9} fill="#151517" />)}
      <rect x={sp.under[0]} y={-50} width={sp.under[1] - sp.under[0]} height={14} fill="#1E1E20" />
      {/* body with the windows cut out, so whoever sits inside shows through the glass */}
      <path d={`${sp.body} ${sp.win}`} fillRule="evenodd" fill={`url(#${id}-bd)`} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      <g clipPath={`url(#${id}-wc)`}><rect x={-320} y={-200} width={600} height={120} fill={`url(#${id}-gl)`} />
        <path d="M-60 -190 L -120 -100 M -20 -190 L -80 -100" stroke="#fff" strokeWidth={12} opacity={0.16} /></g>
      <path d={sp.win} fill="none" stroke="#1C1C1E" strokeWidth={3.2} strokeLinejoin="round" />
      {sp.pillars.map((px) => <rect key={px} x={px - 4} y={-180} width={8} height={60} fill={shadeOf(col, 0.7)} stroke={INK} strokeWidth={1.4} clipPath={`url(#${id}-wc)`} />)}
      {/* door seams, handles, shoulder highlight, hood line */}
      {sp.doors.map((dx, i) => <path key={i} d={`M${dx} -124 L ${dx - 3} -50`} stroke={shadeOf(col, 0.62)} strokeWidth={1.6} fill="none" />)}
      {sp.doors.length > 1 && <rect x={sp.doors[0] - 30} y={-112} width={18} height={4} rx={2} fill={`url(#${id}-ch)`} stroke={INK} strokeWidth={1} />}
      <path d={kind === "hatch89" ? "M200 -66 L 64 -88" : kind === "truck38" ? "M200 -110 L 112 -118" : "M196 -110 L 68 -121"} stroke="#fff" strokeWidth={3} opacity={0.45} strokeLinecap="round" />
      {sp.hood && <path d={sp.hood} stroke={shadeOf(col, 0.62)} strokeWidth={1.4} fill="none" />}
      {kind === "sedan38" && [0, 1, 2, 3].map((i) => <path key={i} d={`M${150 - i * 14} -96 l 8 0`} stroke={mixC(col, "#fff", 0.5)} strokeWidth={2.5} strokeLinecap="round" />)}
      {kind === "hatch89" && <><path d="M-216 -60 H 222" stroke="#1C1C1E" strokeWidth={5} /><path d="M-216 -62 H 222" stroke="#fff" strokeWidth={1} opacity={0.3} /></>}
      {kind === "army32" && <><path d="M-306 -96 Q -140 -100 26 -96" stroke={shadeOf(col, 0.62)} strokeWidth={1.6} fill="none" />{[-250, -170, -90, -10].map((bx) => <path key={bx} d={`M${bx} -110 L ${bx} -52`} stroke={shadeOf(col, 0.7)} strokeWidth={1.4} />)}</>}
      {kind === "truck38" && <><rect x={-300} y={-222} width={318} height={8} fill={mixC(col, "#fff", 0.25)} /><path d="M-300 -120 H 18" stroke={shadeOf(col, 0.62)} strokeWidth={1.6} /></>}
      {/* separate fenders + running board (1930s) */}
      {sp.fenders?.map((d, i) => <g key={i}><path d={d} fill={`url(#${id}-bd)`} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        <path d={d} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.25} transform="translate(0 2)" /></g>)}
      {sp.board && <rect x={sp.board[0]} y={sp.board[2]} width={sp.board[1] - sp.board[0]} height={7} rx={2} fill="#2A2A2E" stroke={INK} strokeWidth={1.4} />}
      {/* grille, lights, bumpers */}
      {sp.grille && <g><rect x={sp.grille[0]} y={sp.grille[1]} width={sp.grille[2]} height={sp.grille[3]} rx={5} fill="#3A3A3E" stroke={INK} strokeWidth={1.6} />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${sp.grille![0] + 2} ${sp.grille![1] + 5 + i * 8} h ${sp.grille![2] - 4}`} stroke="#D8DDE2" strokeWidth={2} />)}</g>}
      {sp.lights.head[2] > 0
        ? <g><circle cx={sp.lights.head[0]} cy={sp.lights.head[1]} r={sp.lights.head[2]} fill={`url(#${id}-ch)`} stroke={INK} strokeWidth={1.6} />
            <circle cx={sp.lights.head[0] + 2} cy={sp.lights.head[1]} r={sp.lights.head[2] * 0.62} fill={lights ? "#FFF4C8" : "#F4EEDC"} /></g>
        : <rect x={sp.lights.head[0]} y={sp.lights.head[1]} width={14} height={6} rx={2} fill={lights ? "#FFF4C8" : "#E9E4DA"} stroke={INK} strokeWidth={1.2} />}
      {sp.lights.tail[2] > 0 ? <circle cx={sp.lights.tail[0]} cy={sp.lights.tail[1]} r={sp.lights.tail[2]} fill="#C8302A" stroke={INK} strokeWidth={1.4} />
        : <rect x={sp.lights.tail[0]} y={sp.lights.tail[1]} width={8} height={18} rx={2} fill="#C8302A" stroke={INK} strokeWidth={1.2} />}
      {sp.bumpers.map(([bx, by, bw, bh], i) => <rect key={i} x={bx} y={by} width={bw} height={bh} rx={bh / 2} fill={kind === "hatch89" ? "#2A2A2E" : `url(#${id}-ch)`} stroke={INK} strokeWidth={1.6} />)}
    </g>
  );
  return <g>
    {part === "all" && <g transform={tf}><g transform={`translate(0 ${bob}) rotate(${pitch})`}><path d={sp.win} fill="#2A2724" /></g></g>}
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}><ContactShadow x={0} y={2} rx={(sp.under[1] - sp.under[0]) * S * 0.55} id={`${id}-cs`} op={0.45} /></g>
    <g transform={tf}>
      {Body}
      <Wheel x={-hw} r={sp.r} spin={spin} ww={sp.whitewall} id={`${id}-w0`} />
      <Wheel x={hw} r={sp.r} spin={spin} ww={sp.whitewall} id={`${id}-w1`} />
    </g>
  </g>;
};
