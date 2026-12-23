// Day 10 ("LAST THOUGHT") TOP-DOWN lying shot (owner 2026-12-23: "instead of side by side angle do a top one with both
// laying"; this is where the transition happens). Seen from straight above, a body lying on its back shows its FRONT, so
// the cast is drawn front-on here, in the cast's own units (head r 46, ink 3.2, limbs 14 wide) and scaled up.
//   TopGarden  both lie in the meadow: her head on his shoulder, her arm over his chest, his arm under her
//   TopNight   the same frame on the battlefield: she is gone, his arm lies open on the mud, ribbon on the other wrist
import React from "react";
import { rng, W, H } from "./kit";
import { Vignette } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { RibbonBow, Flower } from "./day10-props";
import { HER10, HERO10, HERO10N, HAIR10, SKIRT10 } from "./day10-cast";
import { AshFall10 } from "./day10-sets";
import { Lit10, SUNSET, NIGHT } from "./day10-keys";

type P = [number, number]; type Look = typeof HERO10;
const INK = "#121416", HAIR_HI = "#a8714f";
const limb = (pts: P[], c: string, w = 14, k = "") => (
  <g key={k}><polyline points={pts.map((p) => p.join(",")).join(" ")} stroke={INK} strokeWidth={w + 6.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <polyline points={pts.map((p) => p.join(",")).join(" ")} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);
const hand = (p: P, c: string) => <circle cx={p[0]} cy={p[1]} r={11} fill={c} stroke={INK} strokeWidth={3.2} />;
const shoe = (p: P, a: number, c: string) => <ellipse cx={p[0]} cy={p[1]} rx={12} ry={17} fill={c} stroke={INK} strokeWidth={3.2} transform={`rotate(${a} ${p[0]} ${p[1]})`} />;
export type Face = "smile" | "flat" | "dead"; export type Eyes = "happy" | "soft" | "open" | "shut" | "dead";
const FaceTop: React.FC<{ eyes: Eyes; mouth: Face; blush?: boolean; dirt?: boolean; tear?: number }> = ({ eyes, mouth, blush, dirt, tear = 0 }) => (
  <g>
    {tear > 0 && (() => { const k = Math.min(1, tear), x = -16 - 30 * k, y = 8 + 26 * k * k; return <g opacity={tear > 1.6 ? Math.max(0, 2.2 - tear) / 0.6 : 1}><path d={`M-16,8 Q${-16 - 18 * k},${8 + 6 * k} ${x},${y}`} stroke="#bfe0ff" strokeWidth={2.4} fill="none" opacity={0.6} strokeLinecap="round" /><path d={`M${x},${y - 7} Q${x + 5},${y + 1} ${x},${y + 4} Q${x - 5},${y + 1} ${x},${y - 7} Z`} fill="#bfe0ff" stroke={INK} strokeWidth={1.6} /></g>; })()}
    {dirt && <g fill="#5b4f45"><ellipse cx={-26} cy={10} rx={10} ry={6} opacity={0.5} /><ellipse cx={18} cy={-26} rx={7} ry={4} opacity={0.45} /><circle cx={30} cy={20} r={3} opacity={0.6} /></g>}
    {eyes === "happy" && <g stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round"><path d="M-23,2 q8,-9 16,0" /><path d="M7,2 q8,-9 16,0" /></g>}
    {eyes === "shut" && <g stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round"><path d="M-22,0 q7,5 14,0" /><path d="M8,0 q7,5 14,0" /></g>}
    {(eyes === "soft" || eyes === "open") && <g fill={INK}><ellipse cx={-14} cy={eyes === "soft" ? 2 : -1} rx={4.6} ry={eyes === "soft" ? 5.5 : 6.8} /><ellipse cx={14} cy={eyes === "soft" ? 2 : -1} rx={4.6} ry={eyes === "soft" ? 5.5 : 6.8} /></g>}
    {eyes === "dead" && <g>
      <ellipse cx={-14} cy={2} rx={11} ry={10} fill="#8b95a3" opacity={0.28} /><ellipse cx={14} cy={2} rx={11} ry={10} fill="#8b95a3" opacity={0.28} />
      <ellipse cx={-14} cy={0} rx={5} ry={6.4} fill="#2a2e34" /><ellipse cx={14} cy={0} rx={5} ry={6.4} fill="#2a2e34" /></g>}
    {blush && <g><ellipse cx={-26} cy={14} rx={7} ry={4} fill="#f08f9f" opacity={0.55} /><ellipse cx={26} cy={14} rx={7} ry={4} fill="#f08f9f" opacity={0.55} /></g>}
    {mouth === "dead" ? <path d="M-7,21 L7,21" stroke={INK} strokeWidth={3} strokeLinecap="round" /> : mouth === "smile" ? <path d="M-11,16 Q0,25 11,16" stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" /> : <path d="M-8,19 L8,19" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />}
  </g>
);
/** him, on his back, head at (0,0). armL / armR = [elbow, hand] in his own frame (screen-left / screen-right) */
export const HimTop: React.FC<{ look?: Look; armL: [P, P]; armR: [P, P]; eyes: Eyes; mouth: Face; dirt?: boolean; wound?: number; ribbonMud?: number; headTurn?: number; ribbon?: boolean; tear?: number }> = ({ look = HERO10, armL, armR, eyes, mouth, dirt, wound = 0, ribbonMud = 0, headTurn = 0, ribbon = true, tear = 0 }) => (
  <g>
    {limb([[-14, 196], [-19, 300], [-22, 392]], look.bottom, 20, "l")}{limb([[14, 196], [19, 300], [22, 392]], look.bottom, 20, "r")}
    {shoe([-26, 404], -16, look.shoe)}{shoe([26, 404], 16, look.shoe)}
    {limb([[-28, 58], ...armR.map(() => [0, 0] as P).slice(0, 0), armL[0], armL[1]], look.top, 14, "al")}{hand(armL[1], look.skin)}
    {limb([[28, 58], armR[0], armR[1]], look.top, 14, "ar")}{hand(armR[1], look.skin)}
    <path d="M-30,44 L30,44 Q34,120 28,200 L-28,200 Q-34,120 -30,44 Z" fill={look.top} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
    {wound > 0 && <g opacity={wound}><path d="M-6,92 C10,80 30,92 26,112 C22,132 2,138 -10,126 C-22,114 -20,98 -6,92 Z" fill="#c4161f" /><circle cx={6} cy={108} r={7} fill="#7d0b11" /></g>}
    <g transform={`rotate(${headTurn})`}><circle cx={0} cy={0} r={46} fill={look.skin} stroke={INK} strokeWidth={4.8} /><FaceTop eyes={eyes} mouth={mouth} dirt={dirt} tear={tear} /></g>
    {ribbon && <g transform={`translate(${armL[1][0] * 0.82 + (-28) * 0.18} ${armL[1][1] * 0.82 + 58 * 0.18}) rotate(${Math.atan2(armL[1][1] - armL[0][1], armL[1][0] - armL[0][0]) * 57.3 - 90})`}><RibbonBow x={0} y={0} r={0} s={1} mud={ribbonMud} /></g>}
  </g>
);
/** hair fanned out on the grass around her head (drawn behind the head) */
const HairFan: React.FC<{ t: number }> = ({ t }) => {
  const pts: P[] = []; for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, side = Math.max(0, Math.cos(a - 0.5)), r = 62 + 46 * side + 7 * Math.sin(4 * a + 0.6 + 0.2 * Math.sin(t * 1.3)) + (Math.sin(a) > 0.55 ? 30 * Math.sin(a) : 0); pts.push([Math.cos(a) * r + 10, Math.sin(a) * r * 1.05 + 4]); }
  const n = pts.length, mid = (i: number) => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
  const d = `M${mid(0).join(",")} ` + pts.map((_, i) => `Q${pts[(i + 1) % n].join(",")} ${mid(i + 1).join(",")}`).join(" ") + " Z";
  return <g><path d={d} fill={HAIR10} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-60, -25, 15, 50, 160, 200].map((a, i) => { const r = (a * Math.PI) / 180; return <path key={i} d={`M${Math.cos(r) * 48},${Math.sin(r) * 48 - 10} Q${Math.cos(r + 0.15) * 62},${Math.sin(r + 0.15) * 62 - 10} ${Math.cos(r + 0.05) * 76},${Math.sin(r + 0.05) * 76 - 10}`} stroke={HAIR_HI} strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.75} />; })}</g>;
};
export const HerTop: React.FC<{ t: number; armL: [P, P]; armR: [P, P]; eyes?: Eyes }> = ({ t, armL, armR, eyes = "happy" }) => (
  <g>
    <HairFan t={t} />
    {limb([[-11, 320], [-14, 392]], HER10.skin, 13, "l")}{limb([[11, 320], [14, 392]], HER10.skin, 13, "r")}
    {shoe([-17, 402], -14, HER10.shoe)}{shoe([17, 402], 14, HER10.shoe)}
    <path d="M-30,166 L30,166 L54,330 Q0,344 -54,330 Z" fill={SKIRT10} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
    {limb([[28, 58], armR[0], armR[1]], HER10.top, 14, "ar")}{hand(armR[1], HER10.skin)}
    <path d="M-28,44 L28,44 Q31,110 28,178 L-28,178 Q-31,110 -28,44 Z" fill={HER10.top} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
    {limb([[-28, 58], armL[0], armL[1]], HER10.top, 14, "al")}{hand(armL[1], HER10.skin)}
    <circle cx={0} cy={0} r={46} fill={HER10.skin} stroke={INK} strokeWidth={4.8} />
    <path d="M-46,-4 C-52,-42 -22,-56 2,-55 C30,-54 52,-38 47,-2 C40,-20 30,-29 16,-30 C6,-21 -10,-20 -22,-26 C-32,-19 -40,-12 -46,-4 Z" fill={HAIR10} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <FaceTop eyes={eyes} mouth="smile" blush />
  </g>
);
/** soft shadow of whatever is inside, cast down-right onto the ground */
const Drop: React.FC<{ id: string; dx?: number; dy?: number; o?: number; children: React.ReactNode }> = ({ id, dx = 16, dy = 22, o = 0.32, children }) => (
  <g><defs><filter id={`dr-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feOffset in="SourceAlpha" dx={dx} dy={dy} /><feGaussianBlur stdDeviation={9} /><feComponentTransfer><feFuncA type="linear" slope={o} /></feComponentTransfer></filter></defs>
    <g filter={`url(#dr-${id})`}>{children}</g>{children}</g>
);

/* ---------- the ground, seen from above ---------- */
const Meadow: React.FC<{ id: string; f: number }> = ({ id, f }) => {
  const r = rng(404);
  const tufts = Array.from({ length: 1300 }).map(() => [r() * 1300 - 110, r() * 2200 - 140, r() * 360, 10 + r() * 16, r()] as const);
  const flowers = Array.from({ length: 140 }).map(() => [r() * 1300 - 110, r() * 2200 - 140, 6 + r() * 8, Math.floor(r() * 3)] as const);
  const petals = Array.from({ length: 50 }).map(() => [r() * 1200 - 60, r() * 2100 - 90, r() * 360] as const);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}g`} cx="0.42" cy="0.4" r="0.8"><stop offset="0" stopColor="#8cc15f" /><stop offset="0.6" stopColor="#5f9c48" /><stop offset="1" stopColor="#3f7535" /></radialGradient>
        <filter id={`${id}t`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={3} seed={8} /><feDiffuseLighting lightingColor="#ffffff" surfaceScale={3}><feDistantLight azimuth={225} elevation={55} /></feDiffuseLighting></filter>
      </defs>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${id}g)`} />
      <rect x={-200} y={-200} width={W + 400} height={H + 400} filter={`url(#${id}t)`} opacity={0.22} style={{ mixBlendMode: "multiply" }} />
      <ellipse cx={520} cy={860} rx={380} ry={560} fill="#a9d27a" opacity={0.25} />
      {tufts.map(([x, y, a, l, c], i) => <path key={i} d={`M${x},${y} l${l * Math.sin((a * Math.PI) / 180)},${-l * Math.cos((a * Math.PI) / 180)}`} stroke={c < 0.5 ? "#3f7a34" : c < 0.85 ? "#7fb85a" : "#a8d884"} strokeWidth={3} strokeLinecap="round" />)}
      {flowers.map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-s * 0.7} rx={s * 0.42} ry={s * 0.62} fill={["#fff7f2", "#f6b9c8", "#ffd75e"][c]} stroke="#7a5a4a" strokeWidth={1.2} transform={`rotate(${a})`} />)}<circle r={s * 0.32} fill={c === 2 ? "#e39a3a" : "#ffd75e"} /></g>)}
      {petals.map(([x, y, a], i) => <ellipse key={i} cx={x + Math.sin(f * 0.02 + i) * 6} cy={y + ((f * 0.4 + i * 37) % 30)} rx={9} ry={5} fill="#f6b9c8" opacity={0.85} transform={`rotate(${a + f * 0.3} ${x} ${y})`} />)}
    </g>
  );
};
const Mud: React.FC<{ id: string; f: number }> = ({ id, f }) => {
  const r = rng(505);
  const X0 = -1800, X1 = 2900, Y0 = -1600, Y1 = 3600, rx = () => X0 + r() * (X1 - X0), ry = () => Y0 + r() * (Y1 - Y0);
  const clods = Array.from({ length: 2400 }).map(() => [rx(), ry(), 3 + r() * 9, r()] as const);
  const craters = [[150, 300, 150], [880, 1500, 190], [180, 1650, 120], [930, 380, 110], ...Array.from({ length: 22 }).map(() => [rx(), ry(), 110 + r() * 160])];
  const sticks = Array.from({ length: 40 }).map(() => [rx(), ry(), r() * 180]);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}g`} cx="0.45" cy="0.42" r="0.8"><stop offset="0" stopColor="#3b3e46" /><stop offset="1" stopColor="#1b1d23" /></radialGradient>
        <filter id={`${id}c`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={10} /></filter>
        <filter id={`${id}t`} filterUnits="userSpaceOnUse" x={-1800} y={-1600} width={4700} height={5200}><feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves={4} seed={3} /><feDiffuseLighting lightingColor="#ffffff" surfaceScale={5}><feDistantLight azimuth={45} elevation={40} /></feDiffuseLighting></filter>
      </defs>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="#2a2d34" /><rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${id}g)`} />
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} filter={`url(#${id}t)`} opacity={0.4} style={{ mixBlendMode: "multiply" }} />
      {craters.map(([x, y, s], i) => { const q = rng(77 + i); const pp = Array.from({ length: 14 }).map((_, k) => { const a = (k / 14) * Math.PI * 2, rr = s * (0.75 + 0.35 * q()); return [x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8]; }); const dd = "M" + pp.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" L") + " Z";
        return <g key={i}><path d={dd} fill="#15171c" opacity={0.75} filter={`url(#${id}c)`} /><path d={dd} fill="none" stroke="#5a5d64" strokeWidth={6} opacity={0.35} transform={`translate(-6 -6)`} filter={`url(#${id}c)`} /></g>; })}
      {clods.map(([x, y, s, c], i) => <ellipse key={i} cx={x} cy={y} rx={s} ry={s * 0.75} fill={c < 0.5 ? "#2a2c32" : "#4b4d54"} stroke="#121318" strokeWidth={1.5} />)}
      {[[700, 260, 30], [260, 1180, -20], [820, 1080, 70], ...sticks].map(([x, y, a], i) => <rect key={i} x={x} y={y} width={120} height={12} rx={4} fill="#3a2e26" stroke="#121318" strokeWidth={2} transform={`rotate(${a} ${x} ${y})`} />)}
      <AshFall10 f={f} n={70} />
    </g>
  );
};

/* ---------- the shot ---------- */
const S = 1.75, HIM: P = [430, 560];
/** camera seen from above: the drone sinks slowly and turns a little (same move carries across the cut) */
export const topCam = (t: number) => ({ z: 1 + 0.035 * t, r: -3 + 1.1 * t });
const Cam: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => { const c = topCam(t); return <g transform={`translate(540 960) rotate(${c.r}) scale(${c.z}) translate(-540 -960)`}>{children}</g>; };
const breathe = (t: number, k = 1) => 1 + 0.012 * k * (0.5 - 0.5 * Math.cos((t / 3.4) * Math.PI * 2));

/** t = seconds since the shot began; drop = 0..1 still falling into the grass (seen from above: a touch bigger) */
export const TopGarden: React.FC<{ f: number; t: number; drop?: number }> = ({ f, t, drop = 0 }) => {
  const nuz = 3 * Math.sin(t * 1.4), fl = 10 * Math.sin(t * 2.2);
  const sc = S * (1 + 0.06 * drop), blink = t > 2.2 && t < 2.33;
  return (
    <g>
      <Cam t={t}><Meadow id="tm" f={f} />
        <g transform={`translate(${HIM[0]} ${HIM[1]}) scale(${sc})`}>
          <Drop id="tdg">
            <Lit10 id="tgm" dir={[-1, -1]} {...SUNSET} u={0.5} shadeO={0.28} bloom={0.25}>
              <g transform={`scale(1 ${breathe(t)})`}><HimTop armL={[[-64, 140], [-86, 222]]} armR={[[96, 64], [150, 40]]} eyes={blink ? "shut" : "soft"} mouth="smile" headTurn={8} /></g>
            </Lit10>
            <g transform={`translate(${100 + 0.4 * nuz} ${54}) rotate(${-12 + 0.5 * nuz})`}>
              <Lit10 id="tgw" dir={[-1, -1]} {...SUNSET} u={0.5} shadeO={0.28} bloom={0.25}>
                <g transform={`scale(1 ${breathe(t + 1.1)})`}><HerTop t={t} armL={[[-66, 118], [-104 + 3 * Math.sin(t * 2.2), 140]]} armR={[[40, 140], [46, 220]]} /></g>
              </Lit10>
              <Flower x={-112} y={128} r={-40 + fl} s={0.9} />
            </g>
          </Drop>
        </g>
      </Cam>
      <MotivatedLight id="tgl" x={120} y={140} color="#ffe2a6" core={0.01} pool={1100} intensity={0.55} />
      <Vignette id="tgv" v={0.34} />
    </g>
  );
};
/** the same frame on the battlefield: his arm that held her now lies open on the mud */
const FALLEN_TOP: [number, number, number][] = [[-560, 240, 34], [1520, 760, -52], [-360, 1760, 160], [1340, 2160, 104], [640, 2780, -24], [-980, 1060, 80], [1960, 1500, 200], [260, -760, 122], [-1200, 2500, -140], [2100, -300, 60]];
const SOLDIER_TOP = { skin: "#c9ccd0", hair: "#6c7074", style: "bald", top: "#6f746c", bottom: "#5c6158", shoe: "#34373a" } as typeof HERO10;
const Helmet: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={74} ry={68} fill="#4a4f47" stroke={INK} strokeWidth={5} /><ellipse rx={50} ry={46} fill="#5d6359" /><ellipse cx={-14} cy={-14} rx={18} ry={10} fill="#8d9287" opacity={0.6} /></g>;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const io = (v: number) => { const k = c01(v); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
/** the night camera, T = seconds in the film: hold (13.3-16) · push in on his face (16-19) · rise high (19-25) */
export const nightCam = (T: number) => {
  const t = Math.min(T, 16) - 9, b = topCam(t);
  let z = b.z, r = b.r + 0.6 * Math.max(0, T - 16), fx = 540, fy = 960;
  const k = io((T - 16) / 3); z = lerp(z, 3.3, k); fx = lerp(fx, 440, k); fy = lerp(fy, 600, k);
  const k2 = io((T - 19) / 6); z = lerp(z, 0.4, k2); fx = lerp(fx, 520, k2); fy = lerp(fy, 980, k2); r += 7 * k2;
  return { z, r, fx, fy, k, k2 };
};
/** pale, cold, drained: the colour grade that tells us he is gone */
export const DeadGrade: React.FC<{ id: string; k?: number; children: React.ReactNode }> = ({ id, k = 1, children }) => (
  <g><defs><filter id={`dg-${id}`} colorInterpolationFilters="sRGB"><feColorMatrix type="saturate" values={`${1 - 0.75 * k}`} />
    <feColorMatrix type="matrix" values={`${1 - 0.14 * k} 0 0 0 0  0 ${1 - 0.08 * k} 0 0 0  0 0 ${1 + 0.02 * k} 0 ${0.03 * k}  0 0 0 1 0`} /></filter></defs>
    <g filter={`url(#dg-${id})`}>{children}</g></g>
);
/** the small things that make the night look expensive: soft rain (matches the sound), splashes, moonlight, low fog, fire flicker, film grain */
export const NightPremium: React.FC<{ id: string; f: number; t: number; ground?: number; top?: boolean }> = ({ id, f, t, ground = 1700, top }) => {
  const r = rng(616), drops = Array.from({ length: 150 }).map(() => [r() * 1400 - 160, r() * H, 0.6 + r() * 0.8, r()] as const);
  const sp = Array.from({ length: 26 }).map(() => [r() * W, top ? r() * H : ground - 80 + r() * 260, r()] as const);
  const flick = 0.5 + 0.5 * Math.sin(t * 6.1) * Math.sin(t * 2.3 + 1) + 0.15 * Math.sin(t * 17);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}moon`} cx="0.12" cy="0.06" r="0.85"><stop offset="0" stopColor="#9fbbe6" stopOpacity={0.36} /><stop offset="0.5" stopColor="#5a77a8" stopOpacity={0.1} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}fire`} cx="0.95" cy="0.98" r="0.7"><stop offset="0" stopColor="#ff8a3d" stopOpacity={0.3 + 0.12 * flick} /><stop offset="1" stopColor="#ff8a3d" stopOpacity={0} /></radialGradient>
        <filter id={`${id}fog`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={50} /></filter>
        <filter id={`${id}gr`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={Math.floor(f) % 97} /><feColorMatrix type="saturate" values="0" /></filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}moon)`} style={{ mixBlendMode: "screen" }} />
      <rect width={W} height={H} fill={`url(#${id}fire)`} style={{ mixBlendMode: "screen" }} />
      <g filter={`url(#${id}fog)`} opacity={0.16}>{[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 420 + t * 22) % 1500) - 200} cy={top ? 500 + i * 520 : ground - 120 + i * 40} rx={420} ry={top ? 160 : 70} fill="#9aa6b8" />)}</g>
      <g stroke="#b9c8dc" strokeLinecap="round">{drops.map(([x0, y0, v, o], i) => { const y = (y0 + f * 26 * v) % (H + 120) - 60, x = x0 + (y - y0) * 0.14; return <line key={i} x1={x} y1={y} x2={x - 6 * v} y2={y - 42 * v} strokeWidth={1.6 + v} opacity={0.12 + 0.18 * o} />; })}</g>
      <g fill="none" stroke="#c9d6e6">{sp.map(([x, y, ph], i) => { const k = ((t * 1.3 + ph) % 1); return <ellipse key={i} cx={x} cy={y} rx={4 + 16 * k} ry={(4 + 16 * k) * (top ? 1 : 0.35)} strokeWidth={1.6} opacity={0.4 * (1 - k)} />; })}</g>
      <rect width={W} height={H} filter={`url(#${id}gr)`} opacity={0.07} style={{ mixBlendMode: "overlay" }} />
    </g>
  );
};
export const HERO10DEAD = { ...HERO10N, skin: "#c6ced8", top: "#7f847c", bottom: "#676b64" };   // pale cold skin, drained uniform (blood stays red)
export const TopNight: React.FC<{ f: number; T: number }> = ({ f, T }) => {
  const t = T - 9, c = nightCam(T), fade = c01((T - 25.2) / 1.8);   // owner: no tear, no blinking, no breathing: he is gone, eyes open
  return (
    <g>
      <g transform={`translate(540 960) rotate(${c.r}) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}><Mud id="tn" f={f} />
        {FALLEN_TOP.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${S})`}>
          <Drop id={`tfd${i}`} o={0.5}><HimTop look={SOLDIER_TOP} ribbon={false} armL={i % 2 ? [[-60, 130], [-70, 214]] : [[-90, 40], [-150, 10]]} armR={i % 3 ? [[64, 140], [84, 220]] : [[90, 60], [140, 110]]} eyes="shut" mouth="flat" headTurn={i * 13 % 40 - 20} /></Drop>
          <g transform="scale(0.57)"><Helmet x={i % 2 ? 220 : -230} y={i % 3 ? -60 : 520} /></g></g>)}
        <defs><filter id="tnb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={6} /></filter></defs><path d={`M${HIM[0] + 20},${HIM[1] + 170} C${HIM[0] + 90},${HIM[1] + 150} ${HIM[0] + 150},${HIM[1] + 210} ${HIM[0] + 128},${HIM[1] + 280} C${HIM[0] + 110},${HIM[1] + 330} ${HIM[0] + 60},${HIM[1] + 316} ${HIM[0] + 40},${HIM[1] + 290} C${HIM[0] + 10},${HIM[1] + 250} ${HIM[0] - 20},${HIM[1] + 200} ${HIM[0] + 20},${HIM[1] + 170} Z`} fill="#6e0b12" opacity={0.85} filter="url(#tnb)" />
        <g transform={`translate(${HIM[0]} ${HIM[1]}) scale(${S})`}>
          <Drop id="tdn" o={0.5}>
            <Lit10 id="tnm" dir={[1, 0.6]} {...NIGHT} u={0.5} shadeO={0.5} bloom={0.15}>
              <HimTop look={HERO10DEAD} armL={[[-64, 140], [-86, 222]]} armR={[[96, 64], [150, 40]]} eyes="dead" mouth="dead" dirt wound={1} ribbonMud={1} headTurn={8} />
            </Lit10>
          </Drop>
        </g>
        {/* the ribbon stays the one warm colour as the camera rises */}
        <circle cx={298} cy={897} r={26} fill="#ff2a35" opacity={0.35 * c.k2} filter="url(#tnb)" />
        <Helmet x={780} y={1240} />
      </g>
      <rect width={W} height={H} fill="#34507a" opacity={0.35} style={{ mixBlendMode: "multiply" }} />
      <defs><filter id="tns" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={60} /></filter></defs>
      <g filter="url(#tns)" opacity={0.15 + 0.35 * c.k2}>{[[200, 400, 380], [880, 900, 420], [300, 1500, 360], [900, 1750, 300]].map(([x, y, s], i) => <ellipse key={i} cx={x + 40 * Math.sin(T * 0.3 + i)} cy={y - 20 * T} rx={s} ry={s * 0.6} fill="#8a8f99" />)}</g>
      <MotivatedLight id="tnl" x={1080} y={1920} color="#ff8a3d" core={0.01} pool={1200} intensity={0.75 + 0.1 * Math.sin(t * 7)} />
      <MotivatedLight id="tnl2" x={0} y={120} color="#ff8a3d" core={0.01} pool={900} intensity={0.45 * c.k2 + 0.05 * Math.sin(T * 5)} />
      <NightPremium id="tnp" f={f} t={T} top />
      <Vignette id="tnv" v={0.6} />
      <rect width={W} height={H} fill="#000" opacity={fade} />
    </g>
  );
};
