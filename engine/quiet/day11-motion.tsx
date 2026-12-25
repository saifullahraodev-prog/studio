// Day 11 ("COME HOME") motion tests, silent, 30 fps timing (rendered at 60). f = frame in 30 fps units, t = seconds.
//   1 letter   five pinned in the crater; side-on he takes out the envelope, the photo, then her line (camera pushes in, no POV)
//   2 lockin   in the crater: photo into the chest pocket, magazine slap, bolt, a nod, he climbs out
//   3 charge   the field: run + fire on the beat, into cover at the tank, two shots, *click*, an enemy, the rifle butt
//   4 grenade  sprint to the sandbags under the tower (teammate's rounds hit the tower), pin, throw, the tower blows
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, BOLD } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { runCycle, runStride } from "./day04-cast";
import { Tracer, ShellBurst, HELMET, BLOOD } from "./day08-props";
import { Stick } from "./day01-cast";
import { SetHook, HookLight11, HOOK_GUN, NestWall, NEST_X, Tank, SetCrater, CraterLight11, Truck, MGTower, muzzleOf, SetFieldCharge, FieldLight11, Flames, Tracers, groundAt, TOWER_X, BAGS_X, CRATER_X, TANK_X, FIRE11 } from "./day11-sets";
import { Envelope, Letter, Ultrasound, Rifle11, Magazine, Grenade, GrenadePin } from "./day11-props";
import { EndingShot } from "./day11-end";
import { FlashShot, FLASH_S } from "./day11-flash";
import { Hero11, Mate11, Enemy11, CROUCH, KNEEL, AIM_F, AIM_B, THROW_F, THROW_B, RifleReversed, type Face11 } from "./day11-cast";

type P = [number, number]; type Arm = [P, P]; type Legs = { F: [P, P]; B: [P, P]; off: number }; type Cam = { s: number; cx: number; cy: number };
const INK = "#121416";
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const io = (v: number) => { const k = c01(v); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const seg = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const la = (a: Arm, b: Arm, k: number): Arm => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const ll = (a: Legs, b: Legs, k: number): Legs => ({ F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
const rot = (v: P, deg: number): P => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const lc = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
const flash = (t: number, at: number, d = 0.09) => (t >= at && t < at + d ? 1 - (t - at) / d : 0);
const shake = (t: number, at: number, a: number, d = 0.45): P => { const k = t >= at ? Math.max(0, 1 - (t - at) / d) : 0; return [a * k * Math.sin(t * 93), a * k * Math.cos(t * 71)]; };
/** an elbow for a hand: halfway from the shoulder, pushed down/out */
const arm = (hand: P, sh: P = [8, -372], bend = 34): Arm => { const m = lp(sh, hand, 0.5), d = [hand[0] - sh[0], hand[1] - sh[1]], n = Math.hypot(d[0], d[1]) || 1; return [[m[0] + (d[1] / n) * bend * -1 * -1, m[1] + Math.abs(d[0] / n) * bend], hand]; };
const STAND: Legs = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const WIDE: Legs = { F: [[40, -106], [62, 4]], B: [[-30, -106], [-50, 4]], off: 8 };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">{children}</svg></AbsoluteFill>;
const NIGHT = { rim: "#ffae6a", shade: "#1d2c4a" };
const Lit: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <Lit10 id={id} dir={[1, -0.5]} {...NIGHT} u={1 / s} rimS={0.4} shadeO={0.35} bloom={0.14}>{children}</Lit10>;
const Contact: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 110, o = 0.45 }) => <ellipse cx={x} cy={y + 4} rx={w} ry={w * 0.14} fill="#07080a" opacity={o} />;

/* ================= 1 · the letter: pinned in the crater, all side-on (crater screen units) ================= */
/** crater floor height under x (screen units), for feet */
/* the shell hole as a clean side cut-through: ground surface at PIT_G, a bowl ~1.9 m deep; they are all down inside it */
const PIT_G = 1180, PIT_C = 540, PIT_R = 480, PIT_D = 520;
const crY = (x: number) => { const u = (x - PIT_C) / PIT_R; return Math.abs(u) >= 1 ? PIT_G + 6 * Math.sin(x * 0.02) : PIT_G + PIT_D * Math.sqrt(1 - u ** 4); };
const PitSection: React.FC<{ f: number; id: string }> = ({ f, id }) => {
  const xs = Array.from({ length: 97 }, (_, i) => PIT_C - PIT_R + (i / 96) * PIT_R * 2);
  const bowl = xs.map((x, i) => `${i ? "L" : "M"}${x.toFixed(1)},${crY(x).toFixed(1)}`).join(" ");
  const cut = `M-600,${PIT_G} L${PIT_C - PIT_R},${PIT_G} ${bowl.replace(/^M/, "L")} L${PIT_C + PIT_R},${PIT_G} L1700,${PIT_G} L1700,2700 L-600,2700 Z`;
  const inside = `M${PIT_C - PIT_R},${PIT_G} ${bowl.replace(/^M/, "L")} L${PIT_C + PIT_R},${PIT_G} Z`;
  const tower: P = [1010, PIT_G - 110], gun = muzzleOf(tower[0], tower[1], 0.13, [60, PIT_G - 20]);
  return (
    <g>
      <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b12" /><stop offset="0.55" stopColor="#1a2333" /><stop offset="0.8" stopColor="#4a3c3c" /></linearGradient>
        <linearGradient id={`${id}in`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a5c62" /><stop offset="1" stopColor="#2e3035" /></linearGradient>
        <linearGradient id={`${id}cut`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c2f33" /><stop offset="1" stopColor="#141618" /></linearGradient>
        <filter id={`${id}mud`} x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={8} /><feDiffuseLighting surfaceScale={6} lightingColor="#ffffff"><feDistantLight azimuth={45} elevation={38} /></feDiffuseLighting></filter></defs>
      <rect x={-600} y={-900} width={2300} height={PIT_G + 900} fill={`url(#${id}sk)`} />
      {/* the far field: fires and smoke on the horizon, a burning truck, the MG tower that has them pinned */}
      <Light id={`${id}h1`} x={880} y={PIT_G - 120} rx={560} ry={240} c={FIRE11} o={0.7} /><Light id={`${id}h2`} x={60} y={PIT_G - 110} rx={420} ry={180} c={FIRE11} o={0.45} />
      <path d={`M-600,${PIT_G - 90} Q-100,${PIT_G - 140} 400,${PIT_G - 100} Q800,${PIT_G - 70} 1200,${PIT_G - 120} L1700,${PIT_G - 100} L1700,${PIT_G + 4} L-600,${PIT_G + 4} Z`} fill="#22262e" />
      <Truck x={780} y={PIT_G - 84} s={0.1} burnt /><Flames x={800} y={PIT_G - 110} w={60} h={56} f={f} seed={7} />
      <MGTower x={tower[0]} y={tower[1]} s={0.13} f={f} aim={[60, PIT_G - 20]} />
      <Tracers a={gun} b={[60, PIT_G - 20]} f={f} n={5} w={4} seed={4} />
      {/* the ground cut away to show the hole: its far wall (lit by the fires), the earth in section, a thick edge */}
      <path d={inside} fill={`url(#${id}in)`} /><path d={inside} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.35} />
      <path d={cut} fill={`url(#${id}cut)`} {...ink(6)} /><path d={cut} filter={`url(#${id}mud)`} style={{ mixBlendMode: "overlay" }} opacity={0.25} />
      {[[60, 1], [990, -1]].map(([x, d], i) => <g key={i}><path d={`M${x - 60 * d},${PIT_G - 2} q${30 * d},-26 ${70 * d},-8 q${20 * d},-22 ${56 * d},-2`} fill="#3a3d42" {...ink(4)} /></g>)}
      <ellipse cx={PIT_C} cy={PIT_G + PIT_D - 4} rx={200} ry={20} fill="#2a3442" stroke="#121416" strokeWidth={3} /><path d={`M${PIT_C - 150},${PIT_G + PIT_D - 8} L${PIT_C + 90},${PIT_G + PIT_D - 10}`} stroke="#9fb0c6" strokeWidth={3} opacity={0.35} />
    </g>
  );
};
const HERO_AT: P = [790, crY(790) - 4], MATE_AT: P = [610, crY(610) - 4], S1 = 1.1;
const HITS = [0.35, 1.25, 2.1, 3.3, 4.9, 6.6, 8.4];                                 // rounds and dirt slamming the lip above them
// all OUTSIDE the hole: on the ground just past each rim, or out on the field behind it
const HIT_X = [20, 1060, 300, 1040, 30, 700, 1050], HIT_Y = [PIT_G, PIT_G, PIT_G - 80, PIT_G, PIT_G, PIT_G - 90, PIT_G], HIT_S = [0.85, 0.85, 0.45, 0.85, 0.85, 0.42, 0.85];
// the hook's extra hits (t < 0): rim blasts both sides, dirt raining into the hole, one far shell
/** the blast reaching the lens: a white-orange flash, then clods of dirt hitting the glass and sliding off */
const LensHit: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0 || t > 1.6) return null;
  const fl = t < 0.06 ? t / 0.06 : Math.max(0, 1 - (t - 0.06) / 0.3);
  return (
    <g>
      <rect width={W} height={H} fill="#fff1d6" opacity={0.9 * fl} /><rect width={W} height={H} fill="#ff9a3c" opacity={0.25 * Math.max(0, 1 - t / 0.8)} style={{ mixBlendMode: "screen" }} />
      {Array.from({ length: 16 }).map((_, k) => {
        const hit = 0.05 + 0.04 * (k % 5), u = t - hit; if (u < 0) return null;
        const x = 60 + ((k * 263) % 960), y0 = 80 + ((k * 397) % 1500), r = 26 + ((k * 53) % 46), slide = 120 * u * u, o = Math.max(0, 1 - Math.max(0, u - 0.6) / 0.9);
        return <g key={k} opacity={o * 0.85}><ellipse cx={x} cy={y0 + slide} rx={r} ry={r * 0.8} fill="#3b2f26" /><ellipse cx={x} cy={y0 + slide * 0.5 - r * 0.2} rx={r * 0.55} ry={r * 0.4 + slide * 0.25} fill="#3b2f26" opacity={0.22} /></g>;
      })}
    </g>
  );
};
const HOOK_BLAST = -2.05;   // hook v2 (owner: 'not exciting enough'): tight on his face, a shell hits the ground right above him
const HOOK_HITS = [HOOK_BLAST, -1.15, -0.55], HOOK_X = [860, 30, 1050], HOOK_Y = [PIT_G, PIT_G, PIT_G], HOOK_S = [1.25, 0.8, 0.6];   // hook = 2.75 s
const HITS_P = [...HOOK_HITS, ...HITS], HIT_XP = [...HOOK_X, ...HIT_X], HIT_YP = [...HOOK_Y, ...HIT_Y], HIT_SP = [...HOOK_S, ...HIT_S];
const HEAD_F: Arm = [[66, -404], [52, -478]], HEAD_B: Arm = [[30, -410], [-12, -486]];  // hands pressed on the helmet
const HOLD_ENV_F: Arm = [[30, -306], [52, -330]], HOLD_ENV_B: Arm = [[40, -314], [64, -336]];
/* the other three in the hole: one wounded (holding his arm), one praying, one curled under his helmet. They barely move. */
const sol = (skin: string, top: string, bottom: string) => ({ skin, hair: "#545b52", style: "bald" as const, top, bottom, shoe: "#2c2f31" });
const WOUNDED = sol("#c9ced2", "#7a8073", "#646a5f"), PRAYING = sol("#dfe3e6", "#848a7c", "#6b7166"), CURLED = sol("#aeb3b8", "#727868", "#5d6258");
const Extras: React.FC<{ t: number; flinch: number; camS: number }> = ({ t, flinch, camS }) => {
  const br = Math.sin(t * 2.2) * 2;
  const at = (x: number, dy = 0): P => [x, crY(x) - 4 + dy];
  const W1 = at(320, 6), P1 = at(460), C1 = at(205);
  const sc = (q: P, el: React.ReactNode) => <g transform={`translate(${q[0]} ${q[1]}) scale(${S1}) translate(${-q[0]} ${-q[1]})`}>{el}</g>;
  return (
    <g>
      <Contact x={W1[0] + 30} y={W1[1]} w={140 * S1} /><Contact x={P1[0]} y={P1[1]} w={120 * S1} /><Contact x={C1[0]} y={C1[1]} w={120 * S1} />
      <Lit id="p1x1" s={camS / S1}>{sc(W1, <Stick x={W1[0]} y={W1[1]} look={WOUNDED} hairD={HELMET} legs="sit" eye="shut" brow={1} tilt={10 + 4 * flinch} lean={-6 + br}
        armB={[[-6, -300], [-10, -226]]} armF={[[44, -300], [-4, -286]]} holdM={<g><ellipse cx={-8} cy={-262} rx={12} ry={20} fill={BLOOD} stroke={INK} strokeWidth={2} /><path d="M-14,-248 q-3,10 0,16" stroke={BLOOD} strokeWidth={4} strokeLinecap="round" /></g>} />)}</Lit>
      <Lit id="p1x2" s={camS / S1}>{sc(P1, <Stick x={P1[0]} y={P1[1]} look={PRAYING} hairD={HELMET} legsCustom={KNEEL as never} eye="shut" brow={1} tilt={22 + br} lean={10 + 3 * flinch}
        armF={[[30, -300], [40, -344]]} armB={[[24, -304], [36, -340]]} />)}</Lit>
      <Lit id="p1x3" s={camS / S1}>{sc(C1, <Stick x={C1[0]} y={C1[1]} look={CURLED} hairD={HELMET} flip legsCustom={CROUCH as never} eye="shut" brow={1} tilt={20 + 6 * flinch} lean={18 + 5 * flinch}
        armF={HEAD_F} armB={HEAD_B} />)}</Lit>
    </g>
  );
};
const LetterShot: React.FC<{ f: number; pre?: number }> = ({ f: fIn, pre = 0 }) => {
  // pre > 0: the hook (owner chose B 2026-12-25). Same shot, run 'pre' seconds BEFORE part 1: t < 0, he stays head-down, rim blasts.
  const t = fIn / 30 - pre, f = pre > 0 ? fIn : fIn + 83;   // f only drives fire/tracer loops; kept continuous across the cut
  // him: 0 head down under his hands · 2.4 hands down · 2.8 into the chest pocket · 3.2 the envelope out · 3.6 held, he reads the
  // front · 4.55 tears the flap · 4.9 the photo slides out into his palm · 7.0 the letter out, held up close · ends 10.2
  const flinch = Math.max(0, ...HITS_P.map((h) => (t >= h && t < h + 0.35 ? 1 - (t - h) / 0.35 : 0)));
  const lower = io(seg(t, 2.4, 2.8)), reach = io(seg(t, 2.8, 3.1)), pullOut = io(seg(t, 3.2, 3.6)), hold = io(seg(t, 3.6, 3.95));
  const pocket: P = [22, -350];
  const photoOut = io(seg(t, 4.9, 5.5)), letterUp = io(seg(t, 6.9, 7.5));
  const PHOTO_H: P = [60, -352], LETTER_F: P = [74, -346], LETTER_B: P = [50, -348];
  let fH: P = t < 2.8 ? lp(HEAD_F[1], [40, -300], lower) : t < 3.2 ? lp([40, -300], pocket, reach) : t < 3.6 ? lp(pocket, [44, -322], pullOut) : lp([44, -322], HOLD_ENV_F[1], hold);
  if (t >= 4.9) fH = lp(HOLD_ENV_F[1], PHOTO_H, photoOut);
  if (t >= 6.9) fH = lp(PHOTO_H, LETTER_F, letterUp);
  const tear = io(seg(t, 4.55, 4.8)), back = io(seg(t, 4.85, 5.1));
  let bH: P = t < 2.8 ? lp(HEAD_B[1], [20, -250], lower) : t < 3.6 ? [20, -250] : t < 4.55 ? lp([20, -250], HOLD_ENV_B[1], hold) : lp(lp(HOLD_ENV_B[1], [74, -356], tear), [40, -300], back);
  if (t >= 6.4) bH = lp([40, -300], LETTER_B, io(seg(t, 6.4, 7.5)));
  const tw = (k: number): P => [3 * Math.sin(t * 23 + k) + 2 * Math.sin(t * 37 + 2 * k), 3 * Math.sin(t * 19 + 3 * k)];
  const shakeH = (a: Arm, k: number): Arm => [a[0], add(a[1], tw(k))];
  const aF: Arm = t < 2.4 ? shakeH(HEAD_F, 1) : shakeH(arm(fH, [10, -372], 30), 1), aB: Arm = t < 2.4 ? shakeH(HEAD_B, 2) : shakeH(arm(bH, [0, -372], 34), 2);
  const envAt: P = t < 3.6 ? fH : lp(fH, [58, -338], hold);
  // what is in his hands: envelope (3.2-4.9) -> photo in the front hand, envelope in the back hand (4.9-6.9) -> the letter (6.9-)
  const photoAt: P = lp(add(HOLD_ENV_B[1], [-2, -20]), PHOTO_H, photoOut);
  const holdF = t < 3.2 ? undefined : t < 4.9 ? <Envelope x={envAt[0]} y={envAt[1]} s={1.15} r={-3} open={t > 4.72 ? 1 : 0} peek={t > 4.75} />
    : t < 6.9 ? <Ultrasound x={photoAt[0]} y={photoAt[1] - 6} s={1.1} r={lerp(-6, -12, photoOut)} />
    : <Letter x={lerp(LETTER_F[0], 62, 1) - 4} y={lerp(-330, -352, letterUp)} s={1.12} r={-4} />;
  const holdB = t >= 4.9 && t < 6.8 ? <Envelope x={bH[0] - 2} y={bH[1] + 4} s={1.15} r={-20} open={1} peek={false} /> : undefined;
  const breath = Math.sin(t * 5.2) * (t < 2.4 ? 2.5 : 1.2);
  const tilt = lerp(16, 6, lower) + (t > 3.9 ? 5 : 0) + breath + 5 * flinch * (t < 2.4 ? 1 : 0.4), lean = lerp(14, -4, lower) + breath * 0.6 + 4 * flinch * (t < 2.4 ? 1 : 0.3);
  const face: Face11 = t < 2.4 ? "fear" : t < 3.9 ? "locked" : "read";
  const eye = t < 2.4 ? "shut" as const : undefined;
  // camera: wide on all five, in on him for the envelope, close on his face + hands for the photo, closest for her line
  const W0: Cam = { s: 1.02, cx: 540, cy: 1330 }, PRE: Cam = { s: 0.86, cx: 540, cy: 1180 }, C1: Cam = { s: 2.2, cx: HERO_AT[0] + 40, cy: HERO_AT[1] - 260 };
  const heroPt = (v: P): P => [HERO_AT[0] + v[0] * S1, HERO_AT[1] + v[1] * S1];
  const C2: Cam = { s: 4.6, cx: heroPt([46, -396])[0], cy: heroPt([46, -396])[1] }, C3: Cam = { s: 5.2, cx: heroPt([56, -366])[0], cy: heroPt([56, -366])[1] };
  // CE: close on the envelope while he reads the front, so "From your wife" reads clearly (owner 2026-12-25)
  const CE: Cam = { s: 6.0, cx: heroPt([38, -292])[0], cy: heroPt([38, -292])[1] };
  const CF: Cam = { s: 4.2, cx: heroPt([30, -400])[0], cy: heroPt([30, -400])[1] };
  const cam = lc(lc(lc(lc(lc(lc(CF, PRE, io(seg(t, HOOK_BLAST + 0.05, HOOK_BLAST + 0.6))), W0, io(seg(t, HOOK_BLAST + 0.6, -0.1))), C1, io(seg(t, 2.3, 3.5))), CE, io(seg(t, 3.5, 3.95))), C2, io(seg(t, 4.5, 5.3))), C3, io(seg(t, 7.0, 8.0)));
  const sk = add(HITS_P.reduce<P>((acc, h) => add(acc, shake(t, h, 10, 0.3)), [0, 0]), shake(t, HOOK_BLAST, 46, 0.7));
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><PitSection f={f} id="p1" />
      <g transform={`translate(985 ${crY(985) + 10}) rotate(-64)`}><Rifle11 x={0} y={0} /></g>
      <Extras t={t} flinch={flinch} camS={cam.s} />
      <Contact x={MATE_AT[0] + 20} y={MATE_AT[1]} w={120 * S1} /><Contact x={HERO_AT[0] + 20} y={HERO_AT[1]} w={120 * S1} />
      <Lit id="p1m" s={cam.s / S1}><g transform={`translate(${MATE_AT[0]} ${MATE_AT[1]}) scale(${S1}) translate(${-MATE_AT[0]} ${-MATE_AT[1]})`}>
        <Mate11 x={MATE_AT[0]} y={MATE_AT[1]} face="fear" eye="shut" t={t} legsCustom={CROUCH} lean={16 + 6 * flinch} tilt={18 + 6 * flinch} armF={[[60, -300], [80, -330]]} armB={[[40, -312], [100, -350]]}
          holdF={<Rifle11 x={80} y={-330} r={-72} />} />
      </g></Lit>
      <Lit id="p1h" s={cam.s / S1}><g transform={`translate(${HERO_AT[0]} ${HERO_AT[1]}) scale(${S1}) translate(${-HERO_AT[0]} ${-HERO_AT[1]})`}>
        <Hero11 x={HERO_AT[0]} y={HERO_AT[1]} face={face} eye={eye} t={t} legsCustom={CROUCH} lean={lean} tilt={tilt} armF={aF} armB={aB} holdF={holdF} holdB={holdB} />
      </g></Lit>
      {HITS_P.map((h, i) => t > h && t < h + 0.5 ? <Light key={`l${i}`} id={`p1bl${i}`} x={HIT_XP[i]} y={HIT_YP[i] - 60} rx={520} ry={420} c={FIRE11} o={0.8 * (1 - (t - h) / 0.5)} /> : null)}
      {HITS_P.map((h, i) => <g key={i}><ShellBurst x={HIT_XP[i]} y={HIT_YP[i]} t={t - h} s={HIT_SP[i]} seed={10 + i} />
        {t > h && t < h + 1.2 && Array.from({ length: 7 }).map((_, k) => { const u = t - h, x0 = HIT_XP[i] + (k - 3) * 40; if (HIT_SP[i] < 0.5) return null; const dir = HIT_XP[i] < PIT_C ? 1 : -1, cx = x0 + dir * (180 + 30 * k) * u, cy = PIT_G - 60 - 380 * u + 1100 * u * u + k * 6; if (cy > crY(cx) - 6) return null; return <circle key={k} cx={cx} cy={cy} r={5 + (k % 3) * 3} fill="#3e4045" stroke={INK} strokeWidth={2} />; })}</g>)}
    </SideCam><CraterLight11 f={f} /></g>{pre > 0 && <LensHit t={t - HOOK_BLAST} />}</Svg>
  );
};

/* ================= 2 · lock in + climb out (crater, screen units) ================= */
const PORT_R = -50;                                    // rifle across the chest, muzzle up-right
const GRIP: P = [60, -305];
const onRifle = (v: P): P => add(GRIP, rot(v, PORT_R));
/** part 2, same cut-through pit as part 1: letter into the pocket, rifle off the wall, magazine, bolt; his teammate grabs his
 *  arm to stop him; he pulls free and climbs out over the right rim. Hero local frame = Stick units (x S1 on screen). */
const RIFLE_WALL: P = [985, crY(985) + 10], RIFLE_WALL_R = -64;
const HITS2 = [0.5, 1.7, 3.1, 4.4], HIT2_X = [1050, 30, 1060, 20];
const LockIn: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const pocket: P = [22, -350];
  // where he is: scoots right to the rifle (0.7-1.2), crouched; rises a little (2.6), then climbs (3.8-)
  const scoot = io(seg(t, 0.7, 1.2)), hx0 = lerp(HERO_AT[0], 870, scoot);
  // the climb out (owner: make it natural). The hole is ~1.4 m deep at the wall, so he STEPS up and over, using his hands on the rim:
  // A walk to the wall, hands onto the rim · B lift the front foot onto the wall · C push up, back foot onto the wall
  // · C2 front foot onto the ground past the rim, back foot onto the rim edge · D up into a crouch, rifle off his back · E run
  const cA = io(seg(t, 3.75, 4.05)), cB = io(seg(t, 4.05, 4.4)), cC = io(seg(t, 4.4, 4.75)), cC2 = io(seg(t, 4.75, 5.05)), cD = io(seg(t, 5.05, 5.3)), runT = Math.max(0, t - 5.3);
  const climbing = t >= 3.75;
  const R1: P = [1018, PIT_G - 2], R2: P = [1040, PIT_G - 2];
  const xA = lerp(870, 930, cA), pA: P = [xA, crY(xA) - 4], pC: P = [955, 1340], pC2: P = [1050, PIT_G - 4], pD: P = [1075, PIT_G - 4];
  const cpos: P = t < 4.4 ? pA : t < 4.75 ? lp(pA, pC, cC) : t < 5.05 ? lp(pC, pC2, cC2) : t < 5.3 ? lp(pC2, pD, cD) : [pD[0] + 620 * runT, PIT_G - 4];
  // the feet in the world: W1 a step on the wall, W2 the back foot's step, then the ground and the rim
  const floorF: P = [950, crY(950)], floorB: P = [915, crY(915)], W1: P = [990, crY(990) + 2], W2: P = [1010, 1290], GF: P = [1085, PIT_G], RIM: P = [1030, PIT_G];
  const arc = (a: P, b: P, k: number, h = 40): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - h * Math.sin(Math.PI * k)];
  const footFW: P = t < 4.05 ? floorF : t < 4.4 ? arc(floorF, W1, cB, 60) : t < 4.75 ? W1 : arc(W1, GF, cC2, 50);
  const footBW: P = t < 4.4 ? floorB : t < 4.75 ? arc(floorB, W2, cC, 40) : arc(W2, RIM, cC2, 30);
  const hx = climbing ? cpos[0] : hx0, hy = climbing ? cpos[1] : crY(hx0) - 4;
  const toLocal = (w: P): P => [(w[0] - hx) / S1, (w[1] - hy) / S1];
  // hands
  const stow = io(seg(t, 0.1, 0.6)), grabbed = t >= 1.25, toPort = io(seg(t, 1.25, 1.6));
  const wallGrip = toLocal(add(RIFLE_WALL, rot([60, 0], RIFLE_WALL_R)));
  let fH: P = lp([74, -346], pocket, stow);
  if (t >= 0.6) fH = lp(pocket, wallGrip, io(seg(t, 0.75, 1.2)));
  if (grabbed) fH = lp(wallGrip, GRIP, toPort);
  const magD = t < 1.95 ? 70 : t < 2.05 ? lerp(70, 0, seg(t, 1.95, 2.05)) : 0, seated = t >= 2.05;
  const magAt = add(onRifle([29, 0]), rot([0, magD], PORT_R));
  const rest: P = [30, -236], bolt0 = onRifle([-10, -36]), boltBack = add(bolt0, rot([-22, 0], PORT_R)), guard = onRifle([100, -10]);
  const bH: P = t < 1.6 ? lp([50, -348], rest, io(seg(t, 0.1, 0.6))) : t < 1.95 ? lp(rest, add(magAt, rot([0, 30], PORT_R)), io(seg(t, 1.6, 1.9))) : t < 2.15 ? add(magAt, rot([0, 30], PORT_R))
    : t < 2.3 ? lp(add(magAt, rot([0, 30], PORT_R)), bolt0, io(seg(t, 2.15, 2.3))) : t < 2.45 ? lp(bolt0, boltBack, seg(t, 2.3, 2.38)) : t < 2.6 ? lp(boltBack, bolt0, seg(t, 2.48, 2.54)) : lp(bolt0, guard, io(seg(t, 2.6, 2.85)));
  const boltOpen = t > 2.36 && t < 2.52;
  // body: crouched; leans to the rifle; rises to go (2.6); the grab holds him back (2.95-3.6), he jerks free (3.6)
  const rise = io(seg(t, 2.6, 3.0)), free = io(seg(t, 3.55, 3.75));
  const half: Legs = { F: [[70, -170], [40, -50]], B: [[50, -168], [10, -48]], off: 50 };
  const TUCK: Legs = { F: [[44, -192], [52, -100]], B: [[20, -180], [30, -70]], off: 0 };        // knees up, toes on the wall face
  const MANTLE: Legs = { F: [[96, -196], [72, -100]], B: [[-30, -120], [-46, 20]], off: 100 };      // front knee on the ground, back leg still down in the hole
  const rc = runCycle((runT * 620) / runStride(0.85), 0.85);
  const base = ll(CROUCH as Legs, half, rise);
  const ik = (footW: P, fwd = 1): [P, P] => {      // a knee for a foot placed in the world (hip at (0,-214), thigh/shin ~110 each)
    const hip: P = [0, -214], ft: P = [(footW[0] - hx) / S1, (footW[1] - hy) / S1], d: P = [ft[0] - hip[0], ft[1] - hip[1]];
    let len = Math.hypot(d[0], d[1]); const u: P = [d[0] / (len || 1), d[1] / (len || 1)]; len = Math.min(len, 216);
    const f2: P = [hip[0] + u[0] * len, hip[1] + u[1] * len], m = lp(hip, f2, 0.5), b = Math.sqrt(Math.max(0, 110 * 110 - (len / 2) ** 2));
    return [[m[0] + u[1] * b * fwd, m[1] - u[0] * b * fwd], f2];                                    // knee bends forward
  };
  const legs = !climbing ? base : t < 4.05 ? ll(base, STAND, cA) : t < 5.3 ? { F: ik(footFW), B: ik(footBW), off: 0 } : ll(half, rc.legs as Legs, sm(runT / 0.15));
  const held = t >= 2.95 && t < 3.6;
  const lean0 = lerp(-6, 18, scoot) * (1 - toPort) - 6 * toPort + 16 * rise - (held ? 8 : 0) + 10 * free;
  const lean = !climbing ? lean0 : t < 4.05 ? lerp(lean0, 4, cA) : t < 4.4 ? lerp(4, 6, cB) : t < 4.75 ? lerp(6, 8, cC) : t < 5.05 ? lerp(8, 26, cC2) : t < 5.3 ? lerp(26, 18, cD) : rc.lean + 8;
  const tilt = held ? -14 * sm(seg(t, 2.95, 3.15)) : !climbing && t > 3.6 ? -14 * (1 - free) : t < 4.1 && climbing ? -12 * cA : 0;
  // arms on the climb: hands on the rim, then planted ahead on the ground, then back on the rifle
  const L = (w: P): P => [(w[0] - hx) / S1, (w[1] - hy) / S1];
  const cF: P = !climbing ? fH : t < 4.05 ? lp(GRIP, L(R1), cA) : t < 4.75 ? L(R1) : t < 5.05 ? lp(L(R1), [70, -300], cC2) : t < 5.3 ? lp([70, -300], GRIP, cD) : GRIP;
  const cB2: P = !climbing ? bH : t < 4.05 ? lp(guard, L(R2), cA) : t < 4.75 ? L(R2) : t < 5.05 ? lp(L(R2), [40, -290], cC2) : t < 5.3 ? lp([40, -290], guard, cD) : guard;
  const sling = !climbing ? 0 : t < 5.05 ? io(seg(t, 3.75, 3.95)) : 1 - cD;   // rifle across his back while he climbs
  const face: Face11 = "locked";
  const tw = (k: number): P => [2 * Math.sin(t * 23 + k), 2 * Math.sin(t * 19 + 2 * k)];
  // teammate: lunges right (2.6-2.95) and grabs his arm; shakes his head; his hand drops when he pulls free
  const lunge = io(seg(t, 2.6, 2.95)), mx = lerp(MATE_AT[0], 660, lunge), my = crY(mx) - 4;
  const heroArmW: P = [hx + 30 * S1, hy - 320 * S1];
  const mGrab: P = [(heroArmW[0] - mx) / S1 - 85, (heroArmW[1] - my) / S1 - 130];   // (offset: his lean carries the hand down)
  const mHand: P = t < 2.6 ? [80, -330] : t < 3.6 ? lp([80, -330], mGrab, io(seg(t, 2.6, 2.95))) : lp(lp([80, -330], mGrab, 1), [90, -300], io(seg(t, 3.6, 3.9)));
  const mLean = lerp(16, 24, lunge), mShL = add([0, -214], rot([6, -96], mLean)), mSh: P = [mx + mShL[0] * S1, my + mShL[1] * S1];
  const mShake = held ? 7 * Math.sin((t - 2.95) * 22) : 0;
  const flinch = Math.max(0, ...HITS2.map((h) => (t >= h && t < h + 0.35 ? 1 - (t - h) / 0.35 : 0)));
  // camera: on him (pocket), wider for the rifle + reload, both of them for the grab, then follows him up and out
  const heroPt2 = (v: P): P => [hx + v[0] * S1, hy + v[1] * S1];
  const C0: Cam = { s: 3.0, cx: heroPt2([40, -330])[0], cy: heroPt2([40, -330])[1] };
  const CR: Cam = { s: 2.3, cx: 900, cy: 1420 }, CG: Cam = { s: 1.9, cx: 820, cy: 1400 }, CU: Cam = { s: 1.7, cx: 960, cy: 1290 }, CO: Cam = { s: 1.45, cx: 1100, cy: 1170 };
  const cam = lc(lc(lc(lc(C0, CR, io(seg(t, 0.6, 1.3))), CG, io(seg(t, 2.6, 3.0))), CU, io(seg(t, 3.6, 4.2))), CO, io(seg(t, 4.6, 5.4)));
  const sk = HITS2.reduce<P>((acc, h) => add(acc, shake(t, h, 10, 0.3)), [0, 0]);
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><PitSection f={f + 300} id="p2" />
      {!grabbed && <g transform={`translate(${RIFLE_WALL[0]} ${RIFLE_WALL[1]}) rotate(${RIFLE_WALL_R})`}><Rifle11 x={0} y={0} /></g>}
      <Extras t={t + 10} flinch={flinch} camS={cam.s} />
      <Contact x={mx + 20} y={my} w={120 * S1} />{(!climbing || t > 5.0 || t < 4.4) && <Contact x={hx + 20} y={hy} w={120 * S1} o={0.45} />}
      {!(t > 2.6 && t < 3.75) && <>
      <Lit id="p2m" s={cam.s / S1}><g transform={`translate(${mx} ${my}) scale(${S1}) translate(${-mx} ${-my})`}>
        <Mate11 x={mx} y={my} face={t > 2.6 ? "shout" : "fear"} eye={t < 2.6 ? "shut" : undefined} t={t} legsCustom={(lunge > 0 ? ll(CROUCH as Legs, KNEEL as Legs, lunge) : CROUCH) as never}
          lean={lerp(16 + 6 * flinch, 24, lunge)} tilt={lerp(18, 4, lunge) + mShake} armF={arm(mHand, [10, -372], 30)} armB={[[40, -312], [100, -350]]} holdB={<Rifle11 x={100} y={-350} r={-72} />} />
      </g></Lit>
      </>}
      <Lit id="p2h" s={cam.s / S1}><g transform={`translate(${hx} ${hy}) scale(${S1}) translate(${-hx} ${-hy})`}>
        <Hero11 x={hx} y={hy} face={face} t={t} lean={lean} tilt={tilt} photo={t >= 0.6} legsCustom={legs as never} footRoll={runT > 0}
          armF={arm(add(cF, tw(1)), [10, -372], 30)} armB={arm(add(cB2, tw(2)), [0, -372], 34)}
          holdF={t < 0.6 ? <Letter x={fH[0]} y={fH[1] - 4} s={lerp(1.12, 0.45, stow)} r={-4} /> : undefined}
          holdM={grabbed ? <g><Rifle11 x={lerp(lerp(wallGrip[0], GRIP[0], toPort), -40, sling)} y={lerp(lerp(wallGrip[1], GRIP[1], toPort), -250, sling)} r={lerp(lerp(RIFLE_WALL_R, PORT_R, toPort), -145, sling)} mag={seated} empty={boltOpen} />{!seated && t > 1.6 && <Magazine x={magAt[0]} y={magAt[1]} r={PORT_R} />}</g> : undefined} />
      </g></Lit>
      {/* the teammate's hand gripping his arm, drawn over him so the grab reads */}
      {t > 2.6 && t < 3.75 && <>
      <Lit id="p2m" s={cam.s / S1}><g transform={`translate(${mx} ${my}) scale(${S1}) translate(${-mx} ${-my})`}>
        <Mate11 x={mx} y={my} face={t > 2.6 ? "shout" : "fear"} eye={t < 2.6 ? "shut" : undefined} t={t} legsCustom={(lunge > 0 ? ll(CROUCH as Legs, KNEEL as Legs, lunge) : CROUCH) as never}
          lean={lerp(16 + 6 * flinch, 24, lunge)} tilt={lerp(18, 4, lunge) + mShake} armF={arm(mHand, [10, -372], 30)} armB={[[40, -312], [100, -350]]} holdB={<Rifle11 x={100} y={-350} r={-72} />} />
      </g></Lit>
      </>}
      {HITS2.map((h, i) => t > h && t < h + 0.5 ? <Light key={`l${i}`} id={`p2bl${i}`} x={HIT2_X[i]} y={PIT_G - 60} rx={520} ry={420} c={FIRE11} o={0.8 * (1 - (t - h) / 0.5)} /> : null)}
      {HITS2.map((h, i) => <ShellBurst key={i} x={HIT2_X[i]} y={PIT_G} t={t - h} s={0.85} seed={30 + i} />)}
    </SideCam><CraterLight11 f={f} /></g></Svg>
  );
};

/* ================= 3 · the charge (field world, SideCam) ================= */
const TOWER_AIMPT: P = [4350 - 150 * 0.72, groundAt(4350) - 6 - 1270 * 0.72];   // the farther tower of parts 4-5
const aimDeg = (x: number, y: number, hand: P) => (Math.atan2(TOWER_AIMPT[1] - (y + hand[1]), TOWER_AIMPT[0] - (x + hand[0])) * 180) / Math.PI;
/** his rifle with its own shot: the tracer rides the barrel line (drawn in the rifle's frame) */
const Gun: React.FC<{ at: P; r: number; fire: number; shotK: number; empty?: boolean }> = ({ at, r, fire, shotK, empty }) => (
  <g><Rifle11 x={at[0]} y={at[1]} r={r} fire={fire} empty={empty} mag={!empty} />
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${r})`}><Tracer a={[214, -13]} b={[3400, -13]} k={shotK} len={0.1} /></g></g>
);
/* the enemy line behind the sandbag wall (owner: "add more enemies"): A + B fire from behind the tall middle, C at the low left
   end vaults it and rushes him. A drops to his second shot from the tank. */
const EA_X = 3530, EB_X = 3860, EC_X = 3330;
const BAG_Y = groundAt(NEST_X) + 6, HALF_E = { F: [[70, -170], [40, -50]], B: [[50, -168], [10, -48]], off: 50 };
const eMuzzle = (x: number): P => [x - 272, groundAt(x) - 296];
const SHOTS_RUN = [0.12, 0.59, 1.06], SHOTS_COVER = [2.55, 3.02], CLICK = 3.5;
const shotK = (t: number, list: number[]) => { for (const a of list) if (t >= a && t < a + 0.32) return (t - a) / 0.32 + 0.02; return 0; };
const fireK = (t: number, list: number[]) => Math.max(0, ...list.map((a) => flash(t, a, 0.08)));
const Charge: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const X0 = 520, XC = 1085, st = runStride(0.85), V = 330;   // XC: pressed against the tank's rear plate
  const runT = Math.min(t, 1.55), x = t < 1.55 ? X0 + V * runT : lerp(X0 + V * 1.55, XC, io(seg(t, 1.55, 1.95)));
  const stepOut = io(seg(t, 3.85, 4.15)), hx = x + 130 * stepOut, hy = groundAt(hx) + 45 * stepOut;   // steps out into the near lane
  const running = t < 1.75, rc = runCycle(((X0 + V * runT) - X0) / st, 0.85);
  // owner: "behind the tank but still in the open" -> in cover he is LOW and tight to the hull (the tank hides most of him);
  // he rises only to fire over the deck (2 shots), ducks, rises once more (click), drops back down, then steps out to meet the rush
  const LOWK: Legs = { F: [[96, -226], [72, -130]], B: [[-30, -134], [-122, -126]], off: 130 };   // a low kneel, head under the deck line
  const FIRE: Legs = { F: [[60, -200], [50, -20]], B: [[40, -196], [10, -20]], off: 20 };          // half-up: head + rifle over the deck
  const cover = io(seg(t, 1.5, 1.95));
  const upK = Math.max(io(seg(t, 2.32, 2.48)) * (1 - io(seg(t, 3.1, 3.26))), io(seg(t, 3.3, 3.44)) * (1 - io(seg(t, 3.62, 3.8))));
  const legs = running ? ll(rc.legs as Legs, LOWK, sm(seg(t, 1.45, 1.75))) : t < 3.85 ? ll(LOWK, FIRE, upK) : ll(LOWK, { F: [[60, -110], [96, 4]], B: [[-36, -100], [-70, 4]], off: 14 }, stepOut);
  const lean = running ? lerp(rc.lean, 12, sm(seg(t, 1.45, 1.75))) : t < 3.85 ? lerp(12, 4, upK) : lerp(12, 22, stepOut);
  // arms: rifle at the shoulder while running; on the tank deck it is raised; then reversed for the butt
  const deck = running ? 0 : upK, PORT: P = [58, -322], hand: P = t < 1.5 ? [64, -318] : lp(lp([64, -318], PORT, cover), [70, -400], deck);
  const aimAt: P = [EA_X - 20, groundAt(EA_X) - 330];
  const rAim = (Math.atan2(aimAt[1] - (hy + hand[1]), aimAt[0] - (hx + hand[0])) * 180) / Math.PI - lean * 0.3;
  const r = t < 1.5 ? aimDeg(hx, hy, hand) - lean * 0.6 : lerp(lerp(aimDeg(hx, hy, hand) - lean * 0.6, -62, cover), rAim, deck);   // held upright in cover
  const aCov: Arm = arm(PORT), bCov: Arm = arm([30, -296]);
  const aF: Arm = la(la(AIM_F, aCov, cover), [[44, -364], [70, -400]], deck), aB: Arm = la(la(AIM_B, bCov, cover), [[60, -384], [140, -414]], deck);
  const empty = t >= CLICK;
  const flip = t >= 3.85;                                                            // he spins the rifle round
  const jab = t < 4.1 ? 0 : t < 4.22 ? seg(t, 4.1, 4.22) : 1 - 0.6 * seg(t, 4.3, 4.7);
  const buttF: Arm = [[50, -300], [lerp(60, 120, jab), -330]], buttB: Arm = [[20, -310], [lerp(-10, 40, jab), -320]];
  // the enemy: runs in from the right on the near side of the tank, takes the butt at 4.22, goes down backwards
  const vault = seg(t, 2.6, 2.85), rushK = seg(t, 2.85, 4.15);
  const ex = t < 2.6 ? EC_X : t < 2.85 ? lerp(EC_X, 3120, vault) : t < 4.15 ? lerp(3120, hx + 230, rushK) : hx + 230 + 120 * sm(seg(t, 4.22, 4.7));
  const hop = t < 2.6 ? 0 : t < 2.85 ? 440 * Math.sin(Math.PI * vault) : ex > 2700 && ex < 3120 ? 60 * Math.sin(Math.PI * (3120 - ex) / 420) : 0;
  const ey = (t < 2.6 ? groundAt(EC_X) : groundAt(ex)) - hop + 45 * sm(seg(t, 3.0, 3.6));   // comes round in the near lane
  const crouchC = t < 2.6;
  const erc = runCycle(Math.max(0, t - 2.85) * 2.6, 0.85), fall = sm(seg(t, 4.22, 4.75)) * 86;
  const eAim = t < 4.22;
  // the tower gun follows him; once he is in cover it chews the tank
  const towerAim: P = t < 1.75 ? [hx - 60, hy - 30] : [1190 + 60 * Math.sin(t * 3), groundAt(1190) - 372];   // chews the deck edge right over his head
  const camX = lerp(hx + 200, hx + 230, deck), cam0: Cam = { s: 0.92, cx: lerp(camX, Math.max(camX, 1300), sm(seg(t, 3.2, 3.9))), cy: 1230 };
  const WIDEC: Cam = { s: 0.3, cx: 2680, cy: 1300 };   // the whole line, tank to the (farther) tower
  const cam = lc(cam0, WIDEC, io(seg(t, 1.85, 2.3)) * (1 - io(seg(t, 3.15, 3.6))));
  const aDown = sm(seg(t, 3.1, 3.5));   // A is hit by his 2nd shot
  const eFire = (k: number, x0: number) => (t > 1.9 && t < 3.7 ? Math.max(0, ...[0, 0.42, 0.84, 1.26].map((d) => flash(t, x0 + d, 0.08))) : 0) * k;
  const sk = add(shake(t, 4.22, 22, 0.4), add(shake(t, SHOTS_COVER[0], 4, 0.15), shake(t, SHOTS_COVER[1], 4, 0.15)));
  const face: Face11 = t < 3.5 || t > 3.85 ? "shout" : "locked";
  // him, as an element: drawn BEHIND the tank while in cover (the hull hides him), in front once he steps out
  const heroEl = (
      <Lit id="c3h" s={cam.s}>
        <Hero11 x={hx} y={hy} face={face} t={t} photo lean={lean} legsCustom={legs as never} footRoll={running}
          armF={flip ? buttF : aF} armB={flip ? buttB : aB}
          holdF={flip ? <RifleReversed x={buttF[1][0]} y={buttF[1][1]} r={-4} /> : <Gun at={hand} r={r} fire={fireK(t, [...SHOTS_RUN, ...SHOTS_COVER])} shotK={shotK(t, [...SHOTS_RUN, ...SHOTS_COVER])} empty={empty} />} />
      </Lit>
  );
  return (
    <Svg><FxDefs /><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><SetFieldCharge f={f} id="c3" noTower noTracers noTank />
      <TowerAt f={f} t={t} c={0} aim={towerAim} boomT={0} />
      <Tracers a={muzzleOf(TX4, TB4[1], TS4, towerAim)} b={towerAim} f={f} n={6} w={7} seed={9} />
      {t > 2.0 && t < 3.6 && <Tracers a={muzzleOf(TX4, TB4[1], TS4, [TANK_X - 500, groundAt(TANK_X) - 400])} b={[TANK_X - 500, groundAt(TANK_X) - 400]} f={f} n={3} w={7} seed={21} hit="metal" />}
      {/* the enemy line behind the wall; the bags are drawn again on top so they stand BEHIND them */}
      <Light id="c3bg" x={3560} y={1150} rx={620} ry={300} c={FIRE11} o={0.55} />
      <Lit id="c3l" s={cam.s}>
        {[{ x: EB_X, d: 2.05, down: 0 }, { x: EA_X, d: 1.92, down: aDown }].map(({ x, d, down }) => { const gy = groundAt(x); const fk = down > 0 ? 0 : eFire(1, d); return (
          <g key={x} transform={`translate(0 ${down * 220}) rotate(${down * 40} ${x} ${gy})`}>
            <Enemy11 x={x} y={gy} flip lean={-4 + 3 * fk} legsCustom={HALF_E as never} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-3} fire={fk} />} /></g>); })}
        {crouchC && <Enemy11 x={EC_X} y={groundAt(EC_X)} flip lean={10} legsCustom={HALF_E as never} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-3} />} />}
      </Lit>
      <NestWall y={BAG_Y} />
      {t > 1.9 && t < 3.7 && <><Tracers a={eMuzzle(EB_X)} b={[1300, groundAt(1300) - 420]} f={f} n={3} w={6} seed={31} hit="metal" />{aDown === 0 && <Tracers a={eMuzzle(EA_X)} b={[1180, groundAt(1180) - 380]} f={f + 7} n={3} w={6} seed={37} hit="metal" />}</>}
      {t > 3.1 && t < 3.6 && <g opacity={1 - seg(t, 3.1, 3.6)}><circle cx={EA_X - 10} cy={groundAt(EA_X) - 360} r={40 + 50 * seg(t, 3.1, 3.6)} fill="#5a5c60" /></g>}
      {!flip && heroEl}
      <LitA id="c3tk" s={cam.s}><Tank x={TANK_X} y={groundAt(TANK_X) + 10} s={0.82} f={f} /></LitA>
      <Contact x={hx + 20} y={hy} />{!crouchC && hop < 10 && <Contact x={ex - 20} y={ey} o={0.4} />}
      {/* the enemy */}
      {!crouchC && <Lit id="c3e" s={cam.s}><g transform={`rotate(${fall} ${ex} ${ey})`}>
        <Enemy11 x={ex} y={ey} flip lean={fall > 0 ? 0 : erc.lean} legsCustom={(fall > 0 ? STAND : erc.legs) as never} footRoll={fall === 0}
          armF={eAim ? AIM_F : [[20, -330], [50, -400]]} armB={eAim ? AIM_B : [[-20, -340], [-60, -400]]} holdF={eAim ? <Rifle11 x={64} y={-318} r={-7} /> : undefined} />
      </g>{t > 4.6 && <g opacity={0.6 * (1 - seg(t, 4.6, 5.4))}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={ex + 160 + k * 70} cy={ey - 20 - 60 * seg(t, 4.6, 5.4) - k * 6} r={30 + 40 * seg(t, 4.6, 5.4)} fill="#4a4c50" />)}</g>}</Lit>}
      {flip && heroEl}
      {t > 4.22 && t < 4.5 && <g opacity={1 - seg(t, 4.22, 4.5)}>{[0, 1, 2, 3, 4].map((k) => { const a = -80 + k * 40; const p0 = add([hx + 250, hy - 330], rot([60, 0], a)), p1 = add([hx + 250, hy - 330], rot([120, 0], a)); return <path key={k} d={`M${p0[0]},${p0[1]} L${p1[0]},${p1[1]}`} stroke="#fff3c8" strokeWidth={10} strokeLinecap="round" />; })}</g>}
    </SideCam><FieldLight11 f={f} />
      {t >= CLICK && t < CLICK + 0.35 && <text x={420} y={760} fontFamily="Inter" fontWeight={800} fontSize={64} fill="#ffffff" opacity={1 - seg(t, CLICK, CLICK + 0.35)} transform={`rotate(-8 420 760)`}>click</text>}
    </g></Svg>
  );
};

/* ================= 4 · the grenade (field world, SideCam) ================= */
const PLATFORM: P = [TOWER_X - 60, groundAt(TOWER_X) - 1170];
/* ===== part-4 fx (owner pass 2026-12-25): tapered shots + 2-frame blooms, impacts AT the hit point, layered fire ===== */
const hr = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
type Hit = "dirt" | "metal" | "bag";
type ShotT = { t0: number; a: P; b: P; hit: Hit; w: number };
const TRAV = 0.09;
/** amber rim from the burning horizon / the blast (light from the right, a little above) */
const LitA: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <Lit10 id={id} dir={[1, -0.35]} rim="#ffb066" shade={NIGHT.shade} u={1 / s} rimS={0.75} shadeO={0.4} bloom={0.18}>{children}</Lit10>;
const Bloom: React.FC<{ x: number; y: number; k: number; r: number }> = ({ x, y, k, r }) => (
  <g style={{ mixBlendMode: "screen" }}><circle cx={x} cy={y} r={r} fill="url(#c4bl)" opacity={k} /><circle cx={x} cy={y} r={r * 0.28} fill="#fff8e0" opacity={k} /></g>
);
const Impact: React.FC<{ x: number; y: number; t: number; hit: Hit; seed: number; w: number; dx: number; dy: number }> = ({ x, y, t, hit, seed, w, dx, dy }) => {
  if (t > 0.55) return hit === "bag" ? <ellipse cx={x} cy={y} rx={w * 0.9} ry={w * 0.6} fill="#2a2b2d" opacity={0.55} /> : null;
  const back = Math.atan2(-dy, -dx), fl = Math.max(0, 1 - t / 0.05), sp = Math.max(0, 1 - t / 0.16);
  const chipC = hit === "bag" ? "#8d877a" : "#4a4038";
  return <g>
    {hit !== "dirt" && sp > 0 && [0, 1, 2, 3, 4].map((k) => { const a = back + (hr(seed + k) - 0.5) * 1.6 - 0.35, l = w * (4 + 7 * hr(seed + k + 9)) * (0.4 + sp); const d0 = w * 1.2 + (1 - sp) * w * 6;
      return <path key={k} d={`M${x + Math.cos(a) * d0},${y + Math.sin(a) * d0} L${x + Math.cos(a) * (d0 + l)},${y + Math.sin(a) * (d0 + l)}`} stroke={hit === "metal" ? "#ffe3a0" : "#ffd08a"} strokeWidth={w * 0.4} strokeLinecap="round" opacity={sp} />; })}
    {hit !== "metal" && [0, 1, 2, 3, 4].map((k) => { const a = back + (hr(seed + k + 3) - 0.5) * 1.4 - 0.5, v = 260 + 260 * hr(seed + k + 5);
      const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 1500 * t * t, s2 = w * (0.5 + 0.6 * hr(seed + k + 7));
      return <rect key={k} x={px - s2} y={py - s2 * 0.7} width={s2 * 2} height={s2 * 1.4} fill={chipC} stroke="#141414" strokeWidth={1.5} opacity={1 - t / 0.55} transform={`rotate(${t * 900 + k * 40} ${px} ${py})`} />; })}
    {hit !== "metal" && <circle cx={x - dx * w * 2} cy={y - w * 2 - 30 * t} r={w * (1.4 + 7 * t)} fill="#6d6b66" opacity={0.5 * (1 - t / 0.55)} />}
    {fl > 0 && <circle cx={x} cy={y} r={w * 1.8} fill="#ffd27a" opacity={fl} />}
  </g>;
};
const ShotFx: React.FC<{ s: ShotT; t: number }> = ({ s, t }) => {
  const dt = t - s.t0; if (dt < 0 || dt > TRAV + 0.6) return null;
  const L = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) || 1, ux = (s.b[0] - s.a[0]) / L, uy = (s.b[1] - s.a[1]) / L, w = s.w;
  const u = Math.min(1, dt / TRAV), ut = Math.min(1, Math.max(0, dt / TRAV - 0.45));
  const hd = lp(s.a, s.b, u), tl = lp(s.a, s.b, ut);
  const poly = (k: number) => `${tl[0]},${tl[1]} ${hd[0] - uy * w * k},${hd[1] + ux * w * k} ${hd[0] + ux * w * 2 * k},${hd[1] + uy * w * 2 * k} ${hd[0] + uy * w * k},${hd[1] - ux * w * k}`;
  return <g>
    {dt < 0.07 && <Bloom x={s.a[0]} y={s.a[1]} k={1 - dt / 0.07} r={w * 10} />}
    {ut < 1 && <g><polygon points={poly(1.5)} fill="#ff9a3a" opacity={0.45} /><polygon points={poly(0.55)} fill="#fff4c8" /></g>}
    {dt >= TRAV && <Impact x={s.b[0]} y={s.b[1]} t={dt - TRAV} hit={s.hit} seed={Math.round(s.t0 * 1000)} w={w} dx={ux} dy={uy} />}
  </g>;
};
/** layered fire (back red, orange, yellow core) with per-tongue flicker, rising embers and dark billowing smoke */
const FireL: React.FC<{ x: number; y: number; w: number; h: number; t: number; o?: number }> = ({ x, y, w, h, t, o = 1 }) => {
  const tongue = (i: number, n: number, k: number, c: string, op: number) => {
    const cx = x - w / 2 + ((i + 0.5) / n) * w, ww = (w / n) * 0.9 * k + 6, fl = 0.75 + 0.25 * Math.sin(t * 11 + i * 1.7) + 0.12 * Math.sin(t * 23 + i * 3.1);
    const hh = h * k * (0.55 + 0.45 * hr(i * 7 + n)) * fl, sw = 14 * Math.sin(t * 7 + i);
    return <path key={`${n}-${i}`} d={`M${cx - ww},${y} Q${cx - ww * 0.7},${y - hh * 0.55} ${cx + sw},${y - hh} Q${cx + ww * 0.7},${y - hh * 0.55} ${cx + ww},${y} Z`} fill={c} opacity={op} />;
  };
  return <g opacity={o} style={{ willChange: "transform" }}>
    {Array.from({ length: 7 }, (_, i) => tongue(i, 7, 1, "#a8301a", 0.85))}
    {Array.from({ length: 6 }, (_, i) => tongue(i, 6, 0.72, "#ff7a1e", 0.95))}
    {Array.from({ length: 5 }, (_, i) => tongue(i, 5, 0.42, "#ffd45a", 1))}
  </g>;
};
const Embers: React.FC<{ x: number; y: number; t: number; o: number }> = ({ x, y, t, o }) => <g style={{ mixBlendMode: "screen", willChange: "transform" }}>{Array.from({ length: 22 }, (_, i) => {
  const ph = (t * (0.55 + 0.4 * hr(i)) + hr(i + 40)) % 1, px = x + (hr(i + 9) - 0.5) * 220 + ph * 160 * (0.4 + hr(i + 3)) + 18 * Math.sin(t * 5 + i), py = y - ph * 620;
  return <circle key={i} cx={px} cy={py} r={4 + 6 * hr(i + 21) * (1 - ph)} fill={i % 3 ? "#ffb347" : "#ffe08a"} opacity={o * (1 - ph) * Math.min(1, ph * 8)} />; })}</g>;
const SmokePlume: React.FC<{ x: number; y: number; t: number; o: number }> = ({ x, y, t, o }) => <g filter="url(#c4sm)" style={{ willChange: "transform" }}>{Array.from({ length: 9 }, (_, i) => {
  const ph = (t * 0.32 + i / 9) % 1, px = x + ph * 300 + 40 * Math.sin(t * 0.9 + i), py = y - 80 - ph * 1100, r = 70 + ph * 260;
  return <circle key={i} cx={px} cy={py} r={r} fill={i % 2 ? "#2e2a28" : "#3d3633"} opacity={o * 0.85 * (1 - ph) * Math.min(1, ph * 6)} />; })}</g>;

/* the watchtower for parts 4-5: further back (smaller, hazed, set a little up the mound), so sightlines and the lob read */
const TX4 = 4350, TS4 = 0.72, TB4: P = [TX4, groundAt(TX4) - 6], PLAT4: P = [TX4 - 60 * TS4, TB4[1] - 1170 * TS4];
/** where a tower point ends up after the collapse transform (shear about the base, then rotate about the base) */
const towerXf = (p: P, rotD: number, skD: number): P => { const r: P = [p[0] - TB4[0], p[1] - TB4[1]]; const sh: P = [r[0] + r[1] * Math.tan((skD * Math.PI) / 180), r[1]]; return add(TB4, rot(sh, rotD)); };
/** the collapse after the blast (seconds after BOOM): legs buckle + shear (0-0.5), then it topples left onto the wall end */
const C_FALL = 1.35;
const collapseAt = (c: number) => {
  if (c <= 0) return { rotD: 0, skD: 0 };
  const A = sm(seg(c, 0.05, 0.5)), u = seg(c, 0.5, C_FALL), after = c - C_FALL;
  const bounce = after > 0 ? 2.5 * Math.sin(after * 18) * Math.exp(-after * 6) : 0;
  return { rotD: -5 * A - 59 * u * u + bounce, skD: -7 * A * (1 - 0.5 * u) };
};
/** the hazed tower drawn through the collapse transform; fire + embers + smoke ride the (rotated) deck but burn upward */
const TowerAt: React.FC<{ f: number; t: number; c: number; aim?: P; boomT: number }> = ({ f, t, c, aim, boomT }) => {
  const { rotD, skD } = collapseAt(c), deck = towerXf(PLAT4, rotD, skD);
  return <g>
    <g filter="url(#c4hz)" style={{ willChange: "transform" }} transform={`translate(${TB4[0]} ${TB4[1]}) rotate(${rotD}) skewX(${skD}) translate(${-TB4[0]} ${-TB4[1]})`}>
      <MGTower x={TX4} y={TB4[1]} s={TS4} f={f} aim={boomT > 0 ? [TX4 + 120, TB4[1] + 600] : aim} firing={false} /></g>
    {boomT > 0 && <g>
      <SmokePlume x={deck[0]} y={deck[1]} t={boomT} o={sm(boomT / 1.0)} />
      {boomT > 0.12 && <FireL x={deck[0] + 6} y={deck[1] + 30} w={190} h={150 * sm((boomT - 0.12) / 0.7) * (c > 0.5 && c < C_FALL ? 0.6 : 1)} t={t} />}
      {boomT > 0.25 && <Embers x={deck[0]} y={deck[1] + 10} t={t} o={sm((boomT - 0.25) / 0.6)} />}
      <Light id="c4b" x={deck[0]} y={deck[1]} rx={760} ry={680} c={FIRE11} o={0.7 * Math.exp(-boomT * 4) + 0.18 + 0.04 * Math.sin(t * 13)} />
    </g>}
  </g>;
};
/** shared defs for parts 4-5 */
const FxDefs: React.FC = () => <defs>
  <radialGradient id="c4bl"><stop offset="0" stopColor="#fff2c0" stopOpacity={0.95} /><stop offset="0.35" stopColor="#ffb04a" stopOpacity={0.6} /><stop offset="1" stopColor="#ff7a1e" stopOpacity={0} /></radialGradient>
  <filter id="c4soft" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={3} /></filter>
  <filter id="c4sm" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={22} /></filter>
  <filter id="c4tw" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={6} /></filter>
  {/* atmospheric haze: a little blur + 25% toward the night air */}
  <filter id="c4hz" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={2.2} /><feColorMatrix type="matrix" values="0.78 0 0 0 0.04  0 0.78 0 0 0.05  0 0 0.78 0 0.07  0 0 0 1 0" /></filter>
  {/* one ground grain for the whole tank-wall-tower span */}
  <filter id="c4grain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="linear" slope={0.16} /></feComponentTransfer></filter>
</defs>;
/** aim a right-facing rifle (grip at hand) at a target: returns rotation + muzzle */
const aimR = (hand: P, tg: P) => { const r = (Math.atan2(tg[1] - hand[1], tg[0] - hand[0]) * 180) / Math.PI; return { r, mz: add(hand, rot([206, -13], r)) }; };
/** an ejected brass case: up and back, tumbling, a little bounce where it lands */
const Casing: React.FC<{ at: P; t: number; gy: number; k: number }> = ({ at, t, gy, k }) => {
  if (t < 0 || t > 0.9) return null;
  const vx = -90 - 60 * hr(k), vy = -300 - 120 * hr(k + 1); let px = at[0] + vx * t, py = at[1] + vy * t + 1400 * t * t;
  if (py > gy) { py = gy - 4 * Math.abs(Math.sin(t * 30)) * Math.max(0, 1 - t); px = Math.min(px, at[0] + vx * 0.5); }
  return <rect x={px - 6} y={py - 2.5} width={12} height={5} rx={2} fill="#d8a64a" stroke="#3a2a10" strokeWidth={1.2} opacity={1 - t / 0.9} transform={`rotate(${t * 1100 + k * 30} ${px} ${py})`} />;
};

const GrenadeShot: React.FC<{ f: number }> = ({ f }) => {
  // owner passes: covering teammate (now braced on the tank's front plate, aimed 3-round bursts) · longer dash · real wall ·
  // hidden in cover · tower pushed back + hazed so the lob reads · the blast buckles the tower and it topples onto the wall
  // end, striking the last rifleman as he flees to its base · planks, dust plume, flash/shake/pulse · rim light, one grain
  const t = f / 30, st = runStride(0.9), V = 440, X0 = 2360, XB = 2960, GO = 0.6;
  const runEnd = GO + (XB - X0) / V;
  const running = t >= GO && t < runEnd;
  const xAt = (tt: number) => (tt < GO ? X0 : tt < runEnd ? X0 + V * (tt - GO) : XB);
  const x = xAt(t), y = groundAt(x);
  const rc = runCycle((Math.max(0, Math.min(t, runEnd) - GO) * V) / st, 0.9);
  const S = runEnd - 0.65, T = t - S;
  const WALL_X = NEST_X, WALL_B = groundAt(NEST_X) + 6, WALL_T = WALL_B - 8 * 50, WALL_T6 = WALL_B - 352;
  const HALF: Legs = { F: [[70, -170], [40, -50]], B: [[50, -168], [10, -48]], off: 50 };
  const down = sm(seg(T, 0.6, 0.9)), up = io(seg(T, 1.95, 2.3)), back = io(seg(T, 2.9, 3.2));
  const LOWK: Legs = { F: [[96, -206], [72, -110]], B: [[-30, -114], [-122, -106]], off: 110 };   // low: only his helmet shows over the deck
  const legs = t < GO ? LOWK : running ? ll(LOWK, rc.legs as Legs, sm(seg(t, GO, GO + 0.2))) : T < 1.95 ? ll(STAND, KNEEL as Legs, down) : T < 2.9 ? ll(KNEEL as Legs, HALF, up) : ll(HALF, KNEEL as Legs, back);
  const cock = io(seg(T, 2.05, 2.45)), whip = io(seg(T, 2.45, 2.62)), thru = io(seg(T, 2.62, 2.85));
  const lean = t < GO ? 10 : running ? rc.lean + 6 : T < 2.05 ? 34 * down : T < 2.45 ? lerp(34, -18, cock) : T < 2.62 ? lerp(-18, 18, whip) : T < 2.9 ? lerp(18, 26, thru) : lerp(26, 34, back);
  const tilt = T > 2.4 && T < 3.0 ? -8 * Math.sin(Math.PI * seg(T, 2.4, 3.0)) : 0;
  const pull = io(seg(T, 1.2, 1.6));
  const chestF: P = [52, -300], chestB: P = [40, -296];
  const WIND: Arm = [[-30, -340], [-74, -404]], TOP: Arm = [[40, -404], [92, -462]], THRU: Arm = [[70, -330], [130, -250]];
  const aF: Arm = t < GO ? arm([60, -300]) : running ? rc.armF : T < 2.05 ? arm(chestF) : T < 2.45 ? la(arm(chestF), WIND, cock) : T < 2.62 ? la(WIND, TOP, whip) : T < 2.9 ? la(TOP, THRU, thru) : la(THRU, arm([60, -300]), back);
  const aB: Arm = t < GO ? arm([40, -290]) : running ? rc.armB : T < 1.2 ? arm(chestB) : T < 2.05 ? arm(lp(chestB, [-40, -250], pull)) : T < 2.62 ? la(arm([-40, -250]), [[60, -330], [120, -380]], cock) : la([[60, -330], [120, -380]], arm([40, -280]), thru);
  const released = T >= 2.58;
  // the lob to the farther deck: ~5 m out and ~3 m up, apex ~1 m over the rail, 0.62 s in the air
  const h0: P = [x + 92 + lean, y - 420], LAND = 3.2, gk = seg(T, 2.58, LAND);
  const arcAt = (k: number): P => [lerp(h0[0], PLAT4[0], k), lerp(h0[1], PLAT4[1] - 16, k) - 360 * 4 * k * (1 - k)];
  const gp: P = T < LAND ? arcAt(gk) : [PLAT4[0] + 22 * seg(T, LAND, LAND + 0.15), PLAT4[1] - 16 - 22 * Math.sin(Math.PI * seg(T, LAND, LAND + 0.15))];
  const BOOM = 3.55, boomT = T - BOOM, tBoom = S + BOOM, IMPACT = BOOM + C_FALL, impT = T - IMPACT, tImp = S + IMPACT;
  // ---- shooters ----
  const mxT = 2570, myT = groundAt(mxT);                                          // behind the hull's front slope, firing over it
  const bx0 = EB_X, by = groundAt(EB_X) + 10;
  const shotsT: ShotT[] = [], shotsB: ShotT[] = [], shotsM: ShotT[] = [];
  const tmz = (aim: P) => muzzleOf(TX4, TB4[1], TS4, aim);
  const towerTgt = (t0: number, k: number): { b: P; hit: Hit } => t0 < GO ? { b: [TANK_X + 560 + (hr(k) - 0.5) * 200, groundAt(TANK_X) - 300 + (hr(k + 1) - 0.5) * 80], hit: "metal" }
    : t0 < runEnd ? { b: [xAt(t0) - 70 + (hr(k) - 0.5) * 160, groundAt(xAt(t0)) + 4], hit: "dirt" } : { b: [WALL_X + 40 + hr(k) * 140, WALL_T6 + 10 + hr(k + 1) * 26], hit: "bag" };
  for (let k = 0, t0 = 0.02; t0 < tBoom; k++, t0 += 0.11) { const g = towerTgt(t0, k); shotsT.push({ t0, a: tmz(g.b), b: g.b, hit: g.hit, w: 6 }); }
  const bHand: P = [bx0 - 64, by - 268];
  const bR = (tg: P) => (Math.atan2(tg[1] - bHand[1], -(tg[0] - bHand[0])) * 180) / Math.PI;
  const bMz = (tg: P): P => { const R = rot([206, -13], bR(tg)); return [bHand[0] - R[0], bHand[1] + R[1]]; };
  const bTgt = (t0: number, k: number): { b: P; hit: Hit } => t0 < GO ? { b: [TANK_X + 640, groundAt(TANK_X) - 330 + hr(k) * 60], hit: "metal" }
    : t0 < runEnd ? { b: [xAt(t0) - 30 + (hr(k) - 0.5) * 120, groundAt(xAt(t0)) + 4], hit: "dirt" } : { b: [TANK_X + 660 + hr(k) * 60, groundAt(TANK_X) - 250 - hr(k + 2) * 90], hit: "metal" };
  for (let k = 0, t0 = 0.15; t0 < S + 2.65; k++, t0 += 0.36) { const g = bTgt(t0, k + 50); shotsB.push({ t0, a: bMz(g.b), b: g.b, hit: g.hit, w: 6 }); }
  // the teammate: 3-round bursts, angled up at the enemy line (wall top by the rifleman, the deck, the ground in front)
  const FIRE_M: Legs = { F: [[60, -200], [50, -20]], B: [[40, -196], [10, -20]], off: 20 };
  const mHand: P = [mxT + 64, myT - 298];
  for (let b = 0; b * 0.55 < runEnd + 0.5; b++) for (let j = 0; j < 3; j++) {
    const t0 = 0.05 + b * 0.55 + j * 0.09, k = b * 3 + j;
    const tg: P = b % 3 === 1 ? [PLAT4[0] - 60 + hr(k + 80) * 120, PLAT4[1] + 30 + hr(k + 81) * 30] : b % 3 === 2 ? [3700 + hr(k + 84) * 160, groundAt(3700) + 2] : [bx0 - 170 + hr(k + 82) * 90, WALL_T + 12 + hr(k + 83) * 30];
    shotsM.push({ t0, a: aimR(mHand, tg).mz, b: tg, hit: b % 3 === 2 ? "dirt" : "bag", w: 6 });
  }
  const lastShot = (list: ShotT[]) => { let l: ShotT | undefined; for (const s of list) if (s.t0 <= t) l = s; return l; };
  const recoil = (list: ShotT[]) => { const l = lastShot(list); return l ? Math.exp(-(t - l.t0) * 24) : 0; };
  const mRk = recoil(shotsM), bRk = T < 2.7 ? recoil(shotsB) : 0;
  const mCur = lastShot(shotsM), mAim = aimR(mHand, mCur ? mCur.b : [bx0, WALL_T]).r;
  const curB = lastShot(shotsB), bAimR = curB ? bR(curB.b) : -3;
  const towerAim: P = (lastShot(shotsT) ?? shotsT[0]).b;
  const tankJ = [...shotsT, ...shotsB].filter((s) => s.hit === "metal").reduce((acc, s) => acc + (t > s.t0 + TRAV && t < s.t0 + TRAV + 0.12 ? (1 - (t - s.t0 - TRAV) / 0.12) : 0), 0);
  // ---- the rifleman: shoots at him · looks up · ducks · the blast: he bolts for the tower base, looks back up at it
  //      coming down, and the falling deck strikes him (no gore: dust, a plank across him) ----
  const look = io(seg(T, 2.65, 2.85)), duck = io(seg(T, 2.92, 3.12)) * (1 - sm(seg(T, BOOM + 0.1, BOOM + 0.35)));
  const flee = seg(T, BOOM + 0.2, IMPACT), fleeing = T >= BOOM + 0.2 && T < IMPACT, struck = io(seg(T, IMPACT - 0.04, IMPACT + 0.25));
  const bx = bx0 + 240 * io(flee) + 30 * struck, brc = runCycle(flee * 3.2, 0.85);
  const LIE: Legs = { F: [[14, -112], [28, 0]], B: [[-12, -110], [-26, 0]], off: 0 };
  const bLegs = struck > 0 ? ll(brc.legs as Legs, LIE, struck) : fleeing ? (brc.legs as Legs) : ll(HALF_E as Legs, CROUCH as Legs, duck);
  const bFlip = !(fleeing || struck > 0);
  const lookBack = fleeing ? sm(seg(T, IMPACT - 0.55, IMPACT - 0.2)) : 0;
  const bLean = struck > 0 ? 0 : fleeing ? lerp(brc.lean + 10, -16, lookBack) : lerp(lerp(-4 + 3 * bRk, -22, look), 34, duck);
  const bArmF: Arm = struck > 0 ? [[40, -400], [70, -480]] : fleeing ? (lookBack > 0.4 ? [[20, -380], [10, -450]] : brc.armF) : duck > 0.2 ? [[20, -370], [0, -440]] : AIM_F;
  const bArmB: Arm = struck > 0 ? [[-24, -300], [-30, -224]] : fleeing ? (lookBack > 0.4 ? [[-10, -380], [-20, -440]] : brc.armB) : duck > 0.2 ? [[-10, -380], [-20, -440]] : AIM_B;
  const bDown = 110 * duck, bRot = 84 * struck;                                    // struck from above-behind: down forward (to the right)
  // falling timber: shed from the tower as it goes over; one plank lands across him
  const planks = [0.45, 0.6, 0.75, 0.9, 1.0].map((fr, k) => {
    const c0 = 0.55 + k * 0.12, rel0 = collapseAt(c0), p0 = towerXf([TX4 - 40 + k * 20, TB4[1] - 1250 * TS4 * fr], rel0.rotD, rel0.skD);
    const dt = Math.max(0, boomT - c0), gy = groundAt(p0[0]) - 8; let py = p0[1] + 1500 * dt * dt; const land = py >= gy; if (land) py = gy;
    const px = k === 2 ? lerp(p0[0], bx + 140, Math.min(1, dt / Math.sqrt(Math.max(1, gy - p0[1]) / 1500))) : p0[0] - 90 * dt * (k % 2 ? 1 : -1);
    return { on: boomT > c0, px, py, rr: land ? 4 + k * 3 : dt * (360 + k * 80), w: 110 + k * 12 };
  });
  // ---- camera: two-shot on the tank, easing back cleanly into the dash · in for the pin + throw · up with the lob · wide
  //      for the collapse · slow push to the end; pulses on the blast and on the impact ----
  const camM: Cam = { s: 0.85, cx: 2560, cy: 1230 };
  const camRun: Cam = { s: 0.6, cx: lerp(2760, 3180, io(seg(t, GO, runEnd))), cy: 1170 };
  const camT: Cam = { s: 0.82, cx: XB + 280, cy: 1230 }, camUp: Cam = { s: 0.36, cx: 3760, cy: 1010 }, camC: Cam = { s: 0.44, cx: 3990, cy: 1060 }, camE: Cam = { s: 0.52, cx: 4030, cy: 1140 };
  const cam0 = lc(lc(lc(lc(lc(camM, camRun, io(seg(t, GO - 0.2, GO + 1.0))), camT, io(seg(T, 0.9, 1.5))), camUp, io(seg(T, 2.62, 3.3))), camC, io(seg(T, BOOM + 0.15, BOOM + 0.8))), camE, io(seg(T, IMPACT + 0.1, IMPACT + 1.2)));
  const drift = io(seg(T, IMPACT + 0.1, IMPACT + 1.35));
  const cam: Cam = { s: cam0.s * (1 + 0.04 * drift), cx: cam0.cx + 40 * drift, cy: cam0.cy };
  const camFar: Cam = { s: lerp(cam.s, 0.5, 0.2), cx: 3000 + (cam.cx - 3000) * 0.88, cy: 1100 + (cam.cy - 1100) * 0.9 };
  const pulse = (boomT > 0 ? 0.035 * Math.exp(-boomT * 7) : 0) + (impT > 0 ? 0.03 * Math.exp(-impT * 7) : 0);
  const nearHits = shotsT.filter((s) => s.t0 > runEnd - 0.1).reduce<P>((acc, s) => add(acc, shake(t, s.t0 + TRAV, 2.5, 0.1)), [0, 0]);
  const sk = add(add(add(shake(t, tBoom, 18, 0.5), shake(t, runEnd, 4, 0.2)), shake(t, tImp, 26, 0.6)), nearHits);
  const wvk = { willChange: "transform" } as const;
  return (
    <Svg><FxDefs /><defs><clipPath id="c4bc"><rect x={NEST_X - 400} y={-3000} width={3000} height={3000 + WALL_B - 10} /></clipPath></defs>
      <g style={wvk} transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(${1.04 + pulse}) translate(-540 -960)`}>
      {/* (a) far plane: parallax, softer, darker */}
      <g style={wvk}><SideCam {...camFar}><g filter="url(#c4soft)"><SetFieldCharge f={f} id="c4f" layer="far" /></g></SideCam></g>
      <rect width={W} height={H} fill="#070b12" opacity={0.28} />
      <SideCam {...cam}>
        <TowerAt f={f} t={t} c={boomT} aim={towerAim} boomT={boomT} />
        {/* (b) midground: ground (+ one grain over the whole span), wire, the wall and its soft shadow */}
        <SetFieldCharge f={f} id="c4" layer="near" noTank noTower noTracers />
        <path d={`M${WALL_X},${WALL_B} L${WALL_X + 744},${WALL_B} L${WALL_X + 640},${WALL_B + 70} L${WALL_X - 170},${WALL_B + 70} Z`} fill="#06070a" opacity={0.38} filter="url(#c4tw)" />
        <Light id="c4bg" x={3700} y={1100} rx={620} ry={300} c={FIRE11} o={0.5} />
        <LitA id="c4b1" s={cam.s}><g clipPath="url(#c4bc)"><g style={wvk} transform={`translate(0 ${bDown}) rotate(${bRot} ${bx} ${by})`}>
          <Enemy11 x={bx} y={by} flip={bFlip} lean={bLean} legsCustom={bLegs as never} footRoll={fleeing} armF={bArmF} armB={bArmB} holdF={duck > 0.2 || boomT > 0 ? undefined : <Rifle11 x={64 - 8 * bRk} y={-318} r={(1 - look) * bAimR - 30 * look - 3 * bRk} />} /></g></g></LitA>
        {boomT > 0.1 && <Rifle11 x={bx0 + 60} y={by - 8} r={-6} />}
        <NestWall y={WALL_B} />
        {/* falling timber + the dust plume where the tower comes down on the wall end */}
        {planks.map((pk, k) => pk.on && <rect key={k} x={pk.px - pk.w / 2} y={pk.py - 9} width={pk.w} height={18} rx={4} fill="#4a3a2a" stroke="#141414" strokeWidth={3} transform={`rotate(${pk.rr} ${pk.px} ${pk.py})`} style={wvk} />)}
        {impT > 0 && <g filter="url(#c4sm)" opacity={0.85 * (1 - seg(impT, 0.6, 2.2))}>{Array.from({ length: 8 }, (_, k) => {
          const px = 3880 + k * 70 + 60 * impT * (k % 2 ? 1 : -0.5), py = groundAt(3900 + k * 60) - 40 - 160 * Math.min(1, impT) * (0.4 + hr(k)), r = 60 + 150 * Math.min(1, impT * 1.4) * (0.6 + hr(k + 3));
          return <circle key={k} cx={px} cy={py} r={r} fill={k % 2 ? "#5d5a55" : "#4a4844"} />; })}</g>}
        <Contact x={mxT + 10} y={myT} o={0.45} />
        <LitA id="c4m" s={cam.s}><g style={wvk}><Mate11 x={mxT} y={myT} face="shout" t={t} lean={-4 - 4 * mRk - 10 * Math.sin(Math.PI * seg(t, 0.95, 1.45))} legsCustom={FIRE_M as never} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64 - 10 * mRk} y={-318 + 2 * mRk} r={mAim - 3 * mRk} />} /></g></LitA>
        {shotsM.map((s, k) => <Casing key={`c${k}`} at={[mxT + 70, myT - 410]} t={t - s.t0} gy={myT - 4} k={k} />)}
        <Contact x={x + 20} y={y} o={0.45} />
        <LitA id="c4h" s={cam.s}><g style={wvk}>
          <Hero11 x={x} y={y} face="locked" t={t} photo lean={lean} tilt={tilt} legsCustom={legs as never} footRoll={running} armF={aF} armB={aB}
            holdF={!released && t >= runEnd ? <Grenade x={aF[1][0]} y={aF[1][1] - 6} s={1} pin={T < 1.4} /> : undefined}
            holdB={T >= 1.4 && T < 2.4 ? <GrenadePin x={aB[1][0] - 4} y={aB[1][1] - 6} /> : undefined} /></g>
        </LitA>
        {/* (c) the tank, drawn over both men: they are in cover behind its hull */}
        <LitA id="c4tk" s={cam.s}><g style={wvk} transform={`translate(${2.5 * tankJ * Math.sin(t * 90)} 0)`}><Tank x={TANK_X} y={groundAt(TANK_X) + 10} s={0.82} f={f} /></g></LitA>
        {[...shotsT, ...shotsB, ...shotsM].map((s, k) => <ShotFx key={k} s={s} t={t} />)}
        {released && T < BOOM && <g style={wvk}>
          {T < LAND && [0.04, 0.08, 0.12].map((d, k) => { const q = arcAt(Math.max(0, gk - d)); return <circle key={k} cx={q[0]} cy={q[1]} r={14 - k * 3} fill="#c9cbb8" opacity={0.25 - k * 0.07} />; })}
          <Grenade x={gp[0]} y={gp[1]} s={1.5} r={gk * 720} pin={false} lever={seg(T, 2.6, 2.9)} /></g>}
        {boomT > 0 && <ShellBurst x={PLAT4[0]} y={PLAT4[1] + 24} t={boomT * 0.9} s={1.0} seed={9} />}
      </SideCam><FieldLight11 f={f} />
      <Vignette id="c4fv" v={0.42} />
      {boomT > 0 && boomT < 0.12 && <rect width={W} height={H} fill="#fff1d0" opacity={0.35 * (1 - boomT / 0.12)} />}
      {impT > 0 && impT < 0.1 && <rect width={W} height={H} fill="#d8cbb0" opacity={0.18 * (1 - impT / 0.1)} />}
    </g></Svg>
  );
};

/* ================= 5 · the assault run: he sprints for the downed tower; his teammate, advancing from the tank, drops
   three enemies in his path (owner brief 2026-12-25). Near lane (+NL) passes in front of the wall end. ================= */
const NL = 160;   // the near lane: clearly in front of the wall, between it and the camera
const knockAt = (t: number, th: number) => { const k = seg(t, th, th + 0.55); return { k, rotD: 88 * k ** 1.6, dx: 80 * sm(k), lift: -34 * Math.sin(Math.PI * Math.min(1, k * 1.3)) * (k < 0.77 ? 1 : 0), landed: k >= 1 }; };
const Assault: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const fin = collapseAt(9);                                                        // the tower, already down
  // him: up from the wall (0.2-0.5), sprint in the near lane, down at the wreck (3.5)
  const HX0 = 2960, HXE = 4250, HV = 430, HGO = 0.5, hEnd = HGO + (HXE - HX0) / HV;
  const hRun = t >= HGO && t < hEnd, hx = t < HGO ? HX0 : t < hEnd ? HX0 + HV * (t - HGO) : HXE;
  const lane = NL * sm(seg(t, HGO, HGO + 0.4)), hy = groundAt(hx) + lane;
  const hrc = runCycle((Math.max(0, Math.min(t, hEnd) - HGO) * HV) / runStride(0.9), 0.9);
  const hLegs = t < 0.2 ? (KNEEL as Legs) : t < HGO ? ll(KNEEL as Legs, STAND, sm(seg(t, 0.2, 0.5))) : hRun ? ll(STAND, hrc.legs as Legs, sm(seg(t, HGO, HGO + 0.12))) : ll(hrc.legs as Legs, KNEEL as Legs, sm(seg(t, hEnd, hEnd + 0.3)));
  const hLean = hRun ? hrc.lean + 8 : t < HGO ? lerp(30, 12, seg(t, 0.2, 0.5)) : lerp(18, 12, seg(t, hEnd, hEnd + 0.3));
  // the teammate: off the tank (0.1-0.35), jogs in the middle lane (0.35-1.3), kneels (1.3-1.55), then shoots
  const MX0 = 2730, MXE = 3060, mGo = 0.35, mEnd = mGo + (MXE - MX0) / 270, mRun = t >= mGo && t < mEnd;
  const mx = t < mGo ? MX0 : t < mEnd ? MX0 + 270 * (t - mGo) : MXE, mLane = (NL * 0.8) * sm(seg(t, mGo, mGo + 0.4)), my = groundAt(mx) + mLane;
  const mrc = runCycle((Math.max(0, Math.min(t, mEnd) - mGo) * 270) / runStride(0.7), 0.7);
  const mLegs = t < mGo ? (KNEEL as Legs) : mRun ? ll(KNEEL as Legs, mrc.legs as Legs, sm(seg(t, mGo, mGo + 0.15))) : ll(mrc.legs as Legs, KNEEL as Legs, sm(seg(t, mEnd, mEnd + 0.25)));
  // three enemies on the far side of the wreck (middle lane, facing left): a runner, one rising from the timber, a second runner
  const EN = [
    { id: 1, x0: 5000, v: 360, tIn: 0.9, th: 2.0, rise: false },
    { id: 2, x0: 4470, v: 0, tIn: 1.55, th: 2.75, rise: true },
    { id: 3, x0: 5150, v: 360, tIn: 2.4, th: 3.5, rise: false },
  ];
  const enX = (e: typeof EN[number], tt: number) => e.x0 - e.v * Math.max(0, Math.min(tt, e.th) - e.tIn);
  // his bursts: two that miss (dirt / timber sparks), the third drops the man
  const mHand = (tt: number): P => [mxAt(tt) + 64, groundAt(mxAt(tt)) + mLaneAt(tt) - 218];
  function mxAt(tt: number) { return tt < mGo ? MX0 : tt < mEnd ? MX0 + 270 * (tt - mGo) : MXE; }
  function mLaneAt(tt: number) { return (NL * 0.8) * sm(seg(tt, mGo, mGo + 0.4)); }
  const shots: (ShotT & { hitE?: number })[] = [];
  EN.forEach((e, n) => [-0.2, -0.1, 0].forEach((d, j) => {
    const t0 = e.th + d - TRAV, ex = enX(e, e.th), ey = groundAt(ex);
    const tg: P = j === 2 ? [ex - 10, ey - 300] : j === 0 ? [ex - 120 + 50 * hr(n), ey + 2] : [ex + 60, ey - 160 - 60 * hr(n + 4)];
    shots.push({ t0, a: aimR(mHand(t0), tg).mz, b: tg, hit: j === 2 ? "dirt" : j === 0 ? "dirt" : "metal", w: 6, hitE: j === 2 ? n : undefined });
  }));
  // a couple of covering rounds into the timber while he jogs
  [0.5, 0.62, 1.05].forEach((t0, k) => { const tg: P = [4380 + 80 * k, groundAt(4380) - 120 - 40 * k]; shots.push({ t0, a: aimR(mHand(t0), tg).mz, b: tg, hit: "metal", w: 6 }); });
  shots.sort((a, b) => a.t0 - b.t0);
  const lastM = shots.filter((s) => s.t0 <= t).pop(), mRk = lastM ? Math.exp(-(t - lastM.t0) * 24) : 0;
  const nextM = shots.find((s) => s.t0 > t - 0.05) ?? shots[shots.length - 1];
  const mAimNow = aimR(mHand(t), (lastM && t - lastM.t0 < 0.2 ? lastM : nextM).b).r;
  // the second enemy gets one round off at him before he is dropped (it kicks dirt behind his heels)
  const e2 = EN[1], e2Hand: P = [e2.x0 - 64, groundAt(e2.x0) - 268];
  const e2Shot: ShotT = (() => { const tg: P = [HX0 + HV * (2.35 - HGO) - 140, groundAt(HX0 + HV * (2.35 - HGO)) + NL + 4]; const r = (Math.atan2(tg[1] - e2Hand[1], -(tg[0] - e2Hand[0])) * 180) / Math.PI, R = rot([206, -13], r); return { t0: 2.35, a: [e2Hand[0] - R[0], e2Hand[1] + R[1]], b: tg, hit: "dirt", w: 6 }; })();
  const e2R = (Math.atan2(e2Shot.b[1] - e2Hand[1], -(e2Shot.b[0] - e2Hand[0])) * 180) / Math.PI;
  // camera: one wide tracking frame that holds both men and the three enemies, small kicks on each drop, a slow push at the end
  const cam: Cam = { s: 0.46 * (1 + 0.05 * io(seg(t, 3.8, 6.0))), cx: lerp(3560, 4120, io(seg(t, 0.3, 3.9))), cy: 1150 };
  const camFar: Cam = { s: lerp(cam.s, 0.5, 0.2), cx: 3000 + (cam.cx - 3000) * 0.88, cy: 1100 + (cam.cy - 1100) * 0.9 };
  const sk = EN.reduce<P>((acc, e) => add(acc, shake(t, e.th, 7, 0.25)), [0, 0]);
  const deck = towerXf(PLAT4, fin.rotD, fin.skD);
  const wvk = { willChange: "transform" } as const;
  return (
    <Svg><FxDefs /><g style={wvk} transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}>
      <g style={wvk}><SideCam {...camFar}><g filter="url(#c4soft)"><SetFieldCharge f={f} id="c5f" layer="far" /></g></SideCam></g>
      <rect width={W} height={H} fill="#070b12" opacity={0.28} />
      <SideCam {...cam}>
        {/* the downed tower across the wall end, still burning */}
        <g filter="url(#c4hz)" transform={`translate(${TB4[0]} ${TB4[1]}) rotate(${fin.rotD}) skewX(${fin.skD}) translate(${-TB4[0]} ${-TB4[1]})`}><MGTower x={TX4} y={TB4[1]} s={TS4} f={f} aim={[TX4 + 120, TB4[1] + 600]} firing={false} /></g>
        <SetFieldCharge f={f} id="c5" layer="near" noTank noTower noTracers />
        <SmokePlume x={deck[0]} y={deck[1]} t={t + 3} o={0.9} /><FireL x={deck[0] + 6} y={deck[1] + 30} w={190} h={150} t={t} /><Embers x={deck[0]} y={deck[1] + 10} t={t} o={1} />
        <Light id="c5d" x={deck[0]} y={deck[1]} rx={760} ry={680} c={FIRE11} o={0.24 + 0.04 * Math.sin(t * 13)} />
        <path d={`M${NEST_X},${groundAt(NEST_X) + 6} L${NEST_X + 744},${groundAt(NEST_X) + 6} L${NEST_X + 640},${groundAt(NEST_X) + 76} L${NEST_X - 170},${groundAt(NEST_X) + 76} Z`} fill="#06070a" opacity={0.38} filter="url(#c4tw)" />
        <NestWall y={groundAt(NEST_X) + 6} />
        {/* timber the tower shed, the rifleman under it (still), his rifle */}
        {[[3990, 8], [4120, -6], [4260, 14]].map(([px, rr], k) => <rect key={k} x={px - 60} y={groundAt(px) - 20} width={120 + k * 10} height={18} rx={4} fill="#4a3a2a" stroke="#141414" strokeWidth={3} transform={`rotate(${rr} ${px} ${groundAt(px) - 11})`} />)}
        {/* the enemies */}
        {EN.map((e, n) => { if (t < e.tIn) return null; const ex = enX(e, t), ey = groundAt(ex), kb = knockAt(t, e.th), hit = t >= e.th;
          const erc = runCycle(Math.max(0, t - e.tIn) * 2.6, 0.85);
          const riseK = e.rise ? sm(seg(t, e.tIn, e.tIn + 0.4)) : 1;
          const legs: Legs = hit ? ll(e.rise ? (HALF_E as Legs) : (erc.legs as Legs), { F: [[14, -112], [28, 0]], B: [[-12, -110], [-26, 0]], off: 0 }, kb.k) : e.rise ? ll(CROUCH as Legs, HALF_E as Legs, riseK) : (erc.legs as Legs);
          const e2Rk = e.id === 2 ? flash(t, 2.35, 0.12) : 0;
          return <g key={n}>
            <Contact x={ex - 20 + kb.dx} y={ey} o={0.4} />
            <LitA id={`c5e${n}`} s={cam.s}><g style={wvk} transform={`translate(${kb.dx} ${kb.lift + (e.rise ? 120 * (1 - riseK) : 0)}) rotate(${kb.rotD} ${ex} ${ey})`}>
              <Enemy11 x={ex} y={ey} flip lean={hit ? -10 * (1 - kb.k) : e.rise ? -4 + 3 * e2Rk : erc.lean} legsCustom={legs as never} footRoll={!hit && !e.rise}
                armF={hit ? la(AIM_F, [[30, -420], [60, -500]], kb.k) : AIM_F} armB={hit ? la(AIM_B, [[-20, -300], [-30, -220]], kb.k) : AIM_B}
                holdF={hit && kb.k > 0.25 ? undefined : <Rifle11 x={64 - 8 * e2Rk} y={-318} r={e.id === 2 ? e2R : -6} />} /></g></LitA>
            {hit && kb.k > 0.25 && <Rifle11 x={ex - 120 + 60 * sm(kb.k)} y={ey - 10 - 80 * Math.sin(Math.PI * Math.min(1, kb.k * 1.4))} r={lerp(-30, 184, sm(kb.k))} />}   {/* tumbles once and lands flat */}
            {t >= e.th && t < e.th + 0.3 && <circle cx={ex - 10} cy={ey - 300} r={14 + 60 * seg(t, e.th, e.th + 0.3)} fill="#6d6b66" opacity={0.6 * (1 - seg(t, e.th, e.th + 0.3))} />}
            {kb.landed && t < e.th + 1.3 && <g opacity={0.55 * (1 - seg(t, e.th + 0.55, e.th + 1.3))}>{[0, 1, 2].map((k) => <circle key={k} cx={ex + 40 + kb.dx + k * 110} cy={ey - 16 - 30 * seg(t, e.th + 0.55, e.th + 1.3)} r={26 + 34 * seg(t, e.th + 0.55, e.th + 1.3)} fill="#55575b" />)}</g>}
          </g>; })}
        {/* the tank, the teammate, him */}
        <LitA id="c5tk" s={cam.s}><Tank x={TANK_X} y={groundAt(TANK_X) + 10} s={0.82} f={f} /></LitA>
        <Contact x={mx + 10} y={my} o={0.45} />
        <LitA id="c5m" s={cam.s}><g style={wvk}><Mate11 x={mx} y={my} face="shout" t={t} lean={mRun ? mrc.lean + 4 : -4 - 4 * mRk} legsCustom={mLegs as never} footRoll={mRun}
          armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64 - 10 * mRk} y={-318 + 2 * mRk} r={mRun ? -6 : mAimNow - 3 * mRk} />} /></g></LitA>
        {shots.map((s, k) => <Casing key={`c${k}`} at={[mxAt(s.t0) + 70, groundAt(mxAt(s.t0)) + mLaneAt(s.t0) - 330]} t={t - s.t0} gy={groundAt(mxAt(s.t0)) + mLaneAt(s.t0) - 4} k={k} />)}
        {[...shots, e2Shot].map((s, k) => <ShotFx key={k} s={s} t={t} />)}
        <Contact x={hx + 20} y={hy} o={0.45} />
        <LitA id="c5h" s={cam.s}><g style={wvk}><Hero11 x={hx} y={hy} face="locked" t={t} photo lean={hLean} legsCustom={hLegs as never} footRoll={hRun}
          armF={arm([70, -322])} armB={arm([36, -300])} holdF={<Rifle11 x={70} y={-322} r={hRun ? -34 : -18} />} /></g></LitA>
      </SideCam><FieldLight11 f={f} />
      <Vignette id="c5v" v={0.42} />
    </g></Svg>
  );
};

/* ================= 6 · the fake death (owner 2026-12-25): straight on from the assault. He rises at the wreck, a last shell
   lands beside him: white flash, he is thrown on his back, ringing silence. A little red spreads on his side. Wide, then a
   slow push to his hand: he draws the photo from his pocket, holds it over his chest, the hand falls open and the photo slips
   into the mud. His teammate runs in, drops to his knees, a hand on his chest. Fade to white. ================= */
const rotP = (p: P, deg: number, c: P): P => { const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)]; };
const norm = (v: P): P => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const FakeDeath: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const fin = collapseAt(9), deck = towerXf(PLAT4, fin.rotD, fin.skD);
  const B0 = 0.75;                                                                  // v3 (owner): a late enemy's shot hits him (was a shell)
  const HX = 4250, HY = groundAt(HX) + NL;
  // him: kneeling (end of part 5) -> rises (0.3-0.65) -> thrown on his back (B0..B0+0.45) -> still
  const thr = io(seg(t, B0, B0 + 0.45)), down = t >= B0 + 0.45;
  const rotD = -82 * thr, dx = -70 * sm(seg(t, B0, B0 + 0.5)), lift = 0 * (down ? 0 : 1);   // knocked back by the round, falls on his back
  const LIEH: Legs = { F: [[18, -110], [40, 0]], B: [[-6, -108], [-4, 2]], off: 0 };
  const legs = t < 0.3 ? (KNEEL as Legs) : t < B0 ? ll(KNEEL as Legs, STAND, sm(seg(t, 0.3, 0.65))) : ll(STAND, LIEH, thr);
  // his near arm: rifle grip -> flung -> at his side -> to the pocket -> draws the photo up over his chest -> falls open
  const GRIPF: Arm = arm([70, -322]), FLUNG: Arm = [[30, -420], [56, -500]], SIDE: Arm = [[-4, -300], [-6, -224]];
  const POCK: Arm = [[46, -300], [26, -346]], UP: Arm = [[66, -318], [112, -352]], OPEN: Arm = [[-2, -330], [-14, -392]];
  // owner: "show a little struggle, like he got nuked": a first try that gives out, a slow crawl to the pocket,
  // fumbling at it, a shaking pull, the tremor fading as he looks at it, then the hand falls open
  const HALF: Arm = [[44, -300], [92, -318]];   // the hand lifts off the ground toward the pocket... and gives out
  const try1 = Math.sin(Math.PI * seg(t, 1.9, 2.7)) * (t < 2.3 ? 1 : 1), fall1 = t >= 2.3 && t < 2.7;
  const kP = seg(t, 2.95, 3.7), kU = seg(t, 4.15, 4.9), kO = seg(t, 5.6, 6.1);
  const base: Arm = t < B0 ? GRIPF : t < B0 + 0.5 ? la(GRIPF, FLUNG, sm(seg(t, B0, B0 + 0.25))) : t < 1.9 ? la(FLUNG, SIDE, sm(seg(t, B0 + 0.4, B0 + 0.9)))
    : t < 2.3 ? la(SIDE, HALF, sm(seg(t, 1.9, 2.3))) : t < 2.95 ? la(HALF, SIDE, fall1 ? seg(t, 2.3, 2.45) ** 0.5 : 1)          // gives out, drops back
    : t < 3.7 ? la(SIDE, POCK, sm(kP) * (0.85 + 0.15 * Math.sin(kP * 9))) : t < 4.15 ? POCK : t < 5.6 ? la(POCK, UP, io(kU)) : la(UP, OPEN, io(kO));
  const shakeA = t < 1.9 ? 0 : t < 5.6 ? (t < 4.9 ? 7 : 7 * (1 - seg(t, 4.9, 5.5))) : 0;
  const fumble: P = t >= 3.7 && t < 4.15 ? [6 * Math.sin(t * 31), 10 * Math.abs(Math.sin(t * 17))] : [0, 0];   // tugging at the pocket flap
  const trem: P = add([shakeA * Math.sin(t * 47), shakeA * Math.cos(t * 39)], fumble);
  const armF: Arm = [add(base[0], [trem[0] * 0.4, trem[1] * 0.4]), add(base[1], trem)];
  const strain = Math.max(sm(seg(t, 2.0, 2.2)) * (1 - sm(seg(t, 2.3, 2.5))), sm(seg(t, 3.0, 3.2)) * (1 - sm(seg(t, 4.6, 4.9))));
  const heave = -8 * strain * (0.5 + 0.5 * Math.sin(t * 9)) - 3 * Math.sin(t * 4) * (t > 1.5 && t < 6.2 ? 1 : 0);     // ragged breathing
  const armB: Arm = t < B0 ? arm([36, -300]) : la([[-20, -400], [-50, -480]], [[-10, -300], [-20, -222]], sm(seg(t, B0 + 0.4, B0 + 1.0)));
  const W0: P = [HX + dx, HY + lift + heave], world = (v: P): P => add(W0, rot(v, rotD));
  const photoOut = t >= 4.15;
  // the photo: in his hand (2.95-4.45), then it slips off his open fingers into the mud
  const handW = world(armF[1]);
  const slip = seg(t, 5.85, 6.45), mud: P = [handW[0] + 40, HY + 14];
  const ph: P = t < 5.85 ? add(handW, [6, -6]) : lp(add(world(OPEN[1]), [6, -6]), mud, io(slip));
  const phR = t < 5.85 ? -8 + rotD * 0.1 + trem[0] * 0.6 : lerp(-8 + rotD * 0.1, 14, slip);
  // the rifle flies out of his hands
  const rk = seg(t, B0, B0 + 0.55);
  const rifle = t < B0 ? null : <Rifle11 x={HX + 40 + 130 * rk} y={HY - 330 + 316 * rk - 70 * Math.sin(Math.PI * rk)} r={-18 + 198 * sm(rk)} />;
  // v4 (owner): the shooter is one of the three the teammate dropped in part 5 - wounded on his back, he props himself up
  // (0.2-0.55), aims along his body at the hero, fires (B0); the teammate's burst (1.05-1.23) finishes him, he falls back (1.25-)
  const SXE = 5000 - 360 * 1.1, SYE = groundAt(SXE), EH = 1.25, SROT = 88, SOFF: P = [80, 0];
  const up = sm(seg(t, 0.2, 0.55)) * (1 - sm(seg(t, EH, EH + 0.35)));
  const sW = (v: P, ln: number): P => { const q = rotP(v, ln, [0, -214]); return add(SOFF, rotP([SXE - q[0], SYE + q[1]], SROT, [SXE, SYE])); };
  const sB = (w: P, ln: number): P => { const q = rotP(add(w, [-SOFF[0], -SOFF[1]]), -SROT, [SXE, SYE]); return rotP([SXE - q[0], q[1] - SYE], -ln, [0, -214]); };
  const LIFT = sW([0, -368], 40)[1] < sW([0, -368], -40)[1] ? 40 : -40, sLean = LIFT * up;
  const hitPt: P = [HX + 20, HY - 280], sSh = sW([0, -368], sLean), sDir = norm(add(hitPt, [-sSh[0], -sSh[1]]));
  const sHand: P = add(sSh, [sDir[0] * 95, sDir[1] * 95 + 10]), sElb: P = add(sSh, [sDir[0] * 45, sDir[1] * 45 + 34]);
  const sHand2: P = add(sHand, [sDir[0] * 50, sDir[1] * 50 - 4]), sElb2: P = add(sSh, [sDir[0] * 70, sDir[1] * 70 + 40]);
  const sArmF: Arm = up > 0.05 ? [sB(sElb2, sLean), sB(sHand2, sLean)] : [[30, -420], [60, -500]], sArmB: Arm = up > 0.05 ? [sB(sElb, sLean), sB(sHand, sLean)] : [[-20, -300], [-30, -220]];
  const sAng = (Math.atan2(sDir[1], -sDir[0]) * 180) / Math.PI, lFire = t >= B0 && t < B0 + 0.07 ? 1 : 0;
  const lMz: P = add(sHand, [sDir[0] * 175, sDir[1] * 175]), lx = sSh[0], ly = sSh[1] + 300;
  const MB = [1.05, 1.14, 1.23], mMz: P = [3060 + 150, groundAt(3060) - 305];
  const mFire = MB.some((q) => t >= q && t < q + 0.06) ? 1 : 0;

  // blood: a small patch spreading on his side (no wound shown)
  const bl = sm(seg(t, 1.6, 5.5));
  // the teammate: kneeling by the tank line (end of part 5) -> runs to him (3.2-5.0) -> drops to his knees, hand on his chest
  const MX0 = 3060, MXE = HX + dx - 560, mGo = 4.6, mV = 340, mEnd = mGo + (MXE - MX0) / mV;
  const mRun = t >= mGo && t < mEnd, mx = t < mGo ? MX0 : t < mEnd ? MX0 + mV * (t - mGo) : MXE;
  const mLaneK = sm(seg(t, mGo, mEnd)), my = groundAt(mx) + NL * 0.8 + (HY - 18 - groundAt(MXE) - NL * 0.8) * mLaneK;   // ends just behind him
  const mrc = runCycle((Math.max(0, Math.min(t, mEnd) - mGo) * mV) / runStride(0.9), 0.9);
  const mKn = sm(seg(t, mEnd, mEnd + 0.35));
  const mLegs = t < mGo ? (KNEEL as Legs) : mRun ? ll(KNEEL as Legs, mrc.legs as Legs, sm(seg(t, mGo, mGo + 0.15))) : ll(mrc.legs as Legs, KNEEL as Legs, mKn);
  const mReach = sm(seg(t, mEnd + 0.2, mEnd + 0.7));
  // camera: the wide frame of part 5 -> a slow push to his hand
  const wide: Cam = { s: 0.48, cx: 4200, cy: 1150 }, close: Cam = { s: 1.2, cx: HX + dx - 340, cy: HY - 120 };
  const cam = lc(wide, close, io(seg(t, 1.3, 3.5)));   // close in time to see the struggle
  const camFar: Cam = { s: lerp(cam.s, 0.5, 0.6), cx: 3000 + (cam.cx - 3000) * 0.88, cy: 1100 + (cam.cy - 1100) * 0.9 };
  const sk = add(shake(t, B0, 9, 0.3), shake(t, EH, 4, 0.2));
  const ring = c01(seg(t, B0, B0 + 0.3)) * (1 - 0.4 * seg(t, 6.0, 6.8));        // the ringing silence: the world drains
  const white = sm(seg(t, 7.2, 8.3));
  const EN = [{ x0: 5000, th: 2.0, tIn: 0.9 }, { x0: 4470, th: 2.75, tIn: 99 }, { x0: 5150, th: 3.5, tIn: 2.4 }];
  const wvk = { willChange: "transform" } as const;
  return (
    <Svg><FxDefs /><g style={wvk} transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}>
      <g style={wvk}><SideCam {...camFar}><g filter="url(#c4soft)"><SetFieldCharge f={f} id="c6f" layer="far" /></g></SideCam></g>
      <rect width={W} height={H} fill="#070b12" opacity={0.28} />
      <SideCam {...cam}>
        <g filter="url(#c4hz)" transform={`translate(${TB4[0]} ${TB4[1]}) rotate(${fin.rotD}) skewX(${fin.skD}) translate(${-TB4[0]} ${-TB4[1]})`}><MGTower x={TX4} y={TB4[1]} s={TS4} f={f} aim={[TX4 + 120, TB4[1] + 600]} firing={false} /></g>
        <SetFieldCharge f={f} id="c6" layer="near" noTank noTower noTracers />
        <SmokePlume x={deck[0]} y={deck[1]} t={t + 9} o={0.9} /><FireL x={deck[0] + 6} y={deck[1] + 30} w={190} h={150} t={t} /><Embers x={deck[0]} y={deck[1] + 10} t={t} o={1} />
        <Light id="c6d" x={deck[0]} y={deck[1]} rx={760} ry={680} c={FIRE11} o={0.24 + 0.04 * Math.sin(t * 13)} />
        <NestWall y={groundAt(NEST_X) + 6} />
        {[[3990, 8], [4120, -6], [4260, 14]].map(([px, rr], k) => <rect key={k} x={px - 60} y={groundAt(px) - 20} width={120 + k * 10} height={18} rx={4} fill="#4a3a2a" stroke="#141414" strokeWidth={3} transform={`rotate(${rr} ${px} ${groundAt(px) - 11})`} />)}
        {/* the three enemies, down where part 5 left them */}
        {EN.map((e, n) => { if (n === 0) return null; const ex = n === 1 ? e.x0 : e.x0 - 360 * (e.th - e.tIn), ey = groundAt(ex);
          return <LitA key={n} id={`c6e${n}`} s={cam.s}><g transform={`translate(80 0) rotate(88 ${ex} ${ey})`}><Enemy11 x={ex} y={ey} flip legsCustom={{ F: [[14, -112], [28, 0]], B: [[-12, -110], [-26, 0]], off: 0 } as never} armF={[[30, -420], [60, -500]]} armB={[[-20, -300], [-30, -220]]} /></g></LitA>; })}
        {/* the tank far left, the teammate */}
        <LitA id="c6tk" s={cam.s}><Tank x={TANK_X} y={groundAt(TANK_X) + 10} s={0.82} f={f} /></LitA>
        <Contact x={mx + 10} y={my} o={0.45} />
        <LitA id="c6m" s={cam.s}><g style={wvk}><Mate11 x={mx} y={my} face={t < mGo ? "locked" : t < mEnd ? "shout" : "fear"} t={t} lean={mRun ? mrc.lean + 6 : lerp(-4, 22, mKn)} legsCustom={mLegs as never} footRoll={mRun}
          armF={t < mEnd ? AIM_F : la(AIM_F, [[110, -300], [190, -262]], mReach)} armB={t < mEnd ? AIM_B : la(AIM_B, [[60, -300], [150, -250]], mReach)}
          holdF={t < mEnd + 0.1 ? <Rifle11 x={64} y={-318} r={mRun ? -34 : -6} fire={mFire} /> : undefined} /></g></LitA>
        {t >= mEnd + 0.1 && <Rifle11 x={mx - 60} y={my - 14} r={176} />}
        {/* the shooter: enemy 0, propped up off the ground, firing along his body */}
        <LitA id="c6l" s={cam.s}><g transform={`translate(${SOFF[0]} ${SOFF[1]}) rotate(${SROT} ${SXE} ${SYE})`}><Enemy11 x={SXE} y={SYE} flip lean={sLean} legsCustom={{ F: [[14, -112], [28, 0]], B: [[-12, -110], [-26, 0]], off: 0 } as never} armF={sArmF} armB={sArmB} /></g></LitA>
        {up > 0.05 ? <g transform={`translate(${sHand[0]} ${sHand[1]}) scale(-1 1)`}><Rifle11 x={0} y={0} r={sAng} fire={lFire} /></g> : t > EH ? <Rifle11 x={SXE - 160} y={SYE - 8} r={172} /> : null}
        {t >= B0 && t < B0 + 0.09 && <g><path d={`M${lMz[0]},${lMz[1]} L${hitPt[0]},${hitPt[1]}`} stroke="#ffe7a8" strokeWidth={7} strokeLinecap="round" opacity={0.9} />
          <circle cx={lMz[0]} cy={lMz[1]} r={26} fill="#ffd27a" opacity={0.9} /><Light id="c6mf" x={lMz[0]} y={lMz[1]} rx={420} ry={360} c={FIRE11} o={0.5} /></g>}
        {MB.map((q, k) => t >= q && t < q + 0.08 ? <g key={k}><path d={`M${mMz[0]},${mMz[1]} L${lx - 20},${ly - 300 + 20 * k}`} stroke="#ffe7a8" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          <circle cx={mMz[0]} cy={mMz[1]} r={22} fill="#ffd27a" opacity={0.9} /></g> : null)}
        {t >= EH && t < EH + 0.25 && <g opacity={1 - seg(t, EH, EH + 0.25)}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={lx - 10 + 14 * k} cy={ly - 300 - 10 * k} r={6 + 3 * k} fill="#d8d2c6" />)}</g>}
        {rifle}
        {/* him */}
        <Contact x={HX + dx + (down ? -180 : 20)} y={HY} w={down ? 260 : 110} o={0.45} />
        <LitA id="c6h" s={cam.s}><g style={wvk} transform={`translate(${dx} ${lift + heave}) rotate(${rotD} ${HX} ${HY})`}>
          <Hero11 x={HX} y={HY} face={t < B0 ? "locked" : "pain"} eye={t > 6.3 || strain > 0.7 ? "shut" : t > B0 ? "soft" : undefined} t={t} photo={!photoOut} lean={t < B0 ? 10 : 26 * strain}
            legsCustom={legs as never} armF={armF} armB={armB} holdF={t < B0 ? <Rifle11 x={70} y={-322} r={-18} /> : undefined} />
          {bl > 0 && <g transform={`translate(${HX} ${HY})`}><ellipse cx={12} cy={-262} rx={4 + 22 * bl} ry={3 + 14 * bl} fill={BLOOD} opacity={0.85} /><ellipse cx={8} cy={-258} rx={2 + 10 * bl} ry={2 + 7 * bl} fill="#7d0f15" opacity={0.7} /></g>}
        </g></LitA>
        {photoOut && <Ultrasound x={ph[0]} y={ph[1]} r={phR} s={1.6} />}
        {/* settling dust over him */}
        {t >= B0 && t < B0 + 0.25 && <g opacity={1 - seg(t, B0, B0 + 0.25)}>{[0, 1, 2].map((k) => <circle key={k} cx={hitPt[0] - 20 - 16 * k} cy={hitPt[1] + 6 * k} r={5 + 3 * k} fill={BLOOD} />)}</g>}
      </SideCam><FieldLight11 f={f} />
      <Vignette id="c6v" v={0.42 + 0.2 * ring} />
      {/* ringing silence: colour drains a little */}
      <rect width={W} height={H} fill="#8a8c90" opacity={0.16 * ring} style={{ mixBlendMode: "saturation" }} />
      {white > 0 && <rect width={W} height={H} fill="#ffffff" opacity={white} />}
    </g></Svg>
  );
};

/** part 1 with the flashback cut in (owner 2026-12-25): his letter comes up (to 7.4) -> SHE WRITES IT (3.6 s) -> back on him
 *  reading it close (letter time 8.0-9.2; the last second of the old clip dropped to keep the film under 60 s) */
const FL_IN = 7.4, FL_BACK = 8.0, LET_END = 9.0;
export const LETTER2_S = FL_IN + FLASH_S + (LET_END - FL_BACK);
const LetterCut: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30;
  if (T < FL_IN) return <LetterShot f={f} />;
  if (T < FL_IN + FLASH_S) return <FlashShot f={(T - FL_IN) * 30} />;
  const lt = FL_BACK + (T - FL_IN - FLASH_S);
  return <AbsoluteFill><LetterShot f={lt * 30} /><AbsoluteFill style={{ background: "#fff8ec", opacity: Math.max(0, 1 - (T - FL_IN - FLASH_S) / 0.25) * 0.6 }} /></AbsoluteFill>;
};

/* ================= hook options (owner 2026-12-25: "a starting image for all the hooks so I can decide") ================= */
const HookCap: React.FC = () => <text x={540} y={330} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={66} fill="#ffffff" stroke={INK} strokeWidth={9} paintOrder="stroke">Pinned down. No way out.</text>;
/** A: the convoy road under fire, his squad crouched behind the burning lead truck */
const HookA: React.FC<{ f: number }> = ({ f }) => {
  const G = 1590, s = 0.3;
  return (
    <Svg><g transform="translate(330 1500) scale(1.12) translate(-330 -1500)">
      <SetHook f={f} />
      {/* three of them pressed to the near side of the lead truck; one more diving in */}
      <Lit id="hka1" s={1 / s}><Hero11 x={175} y={G} s={s} face="fear" t={1} legsCustom={CROUCH} lean={18} armF={[[66, -404], [52, -478]]} armB={[[30, -410], [-12, -486]]} /></Lit>
      <Lit id="hka2" s={1 / s}><Mate11 x={265} y={G + 6} s={s} face="fear" t={1} legsCustom={CROUCH} lean={24} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-30} />} /></Lit>
      <Lit id="hka3" s={1 / s}><Hero11 x={385} y={G + 4} s={s} face="shout" t={1} legsCustom={KNEEL} lean={10} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-14} />} /></Lit>
      <g transform={`rotate(-58 640 ${G + 30})`}><Lit id="hka4" s={1 / s}><Mate11 x={640} y={G + 30} s={s} face="fear" t={1} armF={[[40, -420], [80, -500]]} armB={[[-10, -420], [-30, -500]]} /></Lit></g>
      {/* a round kicking up the road right beside them, a shell landing behind */}
      <g opacity={0.8}>{[0, 1, 2].map((k) => <circle key={k} cx={470 + k * 16} cy={G + 20 - k * 22} r={10 + k * 7} fill="#6d6a62" />)}</g>
      <ShellBurst x={820} y={1520} t={0.12} s={0.45} seed={4} />
    </g><HookLight11 f={f} /><HookCap /></Svg>
  );
};
/** C: from behind the MG on the tower, looking down the barrel at the trapped convoy */
const HookC: React.FC<{ f: number }> = ({ f }) => (
  <Svg>
    {/* the convoy far below (the hook set, small and hazed) */}
    <g transform="translate(540 1300) scale(1.16) translate(-470 -1380)"><SetHook f={f} /></g>
    {/* we ARE the tower here: hide the set's distant tower and its tracers */}
    <defs><filter id="hkcm2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={18} /></filter></defs>
    <ellipse cx={985} cy={830} rx={150} ry={230} fill="#121824" filter="url(#hkcm2)" />
    <rect width={W} height={H} fill="#0a1020" opacity={0.35} />
    {/* the tower deck right under us: planks, the sandbag rim, the gun and its gunner */}
    <g transform="translate(560 2060) scale(1.5) translate(-560 -2060)">
      <path d="M200,1640 L1180,1600 L1180,2100 L120,2100 Z" fill="#3a3129" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${200 - k * 16},${1660 + k * 90} L1180,${1630 + k * 92}`} stroke="#2a231d" strokeWidth={4} />)}
      {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={240 + k * 150} cy={1622 - k * 4} rx={90} ry={44} fill="#5b5448" stroke={INK} strokeWidth={5} />)}
    </g>
    {/* the gun: a long barrel pointing down-left at the road, the flash at the muzzle */}
    <g>
      <path d="M560,1470 L210,1290" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M560,1470 L210,1290" stroke="#2c3034" strokeWidth={24} strokeLinecap="round" />
      <rect x={520} y={1430} width={190} height={90} rx={12} fill="#2c3034" stroke={INK} strokeWidth={6} transform="rotate(27 615 1475)" />
      <path d="M600,1520 L540,1700 M640,1520 L700,1700" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <circle cx={200} cy={1284} r={46} fill="#ffd27a" opacity={0.9} /><circle cx={200} cy={1284} r={22} fill="#fff6dc" />
      <Light id="hkcm" x={200} y={1284} rx={360} ry={300} c={FIRE11} o={0.45} />
    </g>
    {/* the gunner from behind: back, shoulders, helmet */}
    <g transform="translate(760 1880)">
      <path d="M-170,120 C-180,-40 -120,-150 0,-160 C120,-150 180,-40 170,120 Z" fill="#2e3134" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-210} r={78} fill="#3a3d41" stroke={INK} strokeWidth={6} />
      <path d="M-92,-226 C-96,-320 -40,-336 0,-336 C46,-336 98,-318 92,-226 L112,-218 Q114,-204 100,-202 L-104,-202 Q-118,-204 -112,-218 Z" fill="#222427" stroke={INK} strokeWidth={6} />
      <path d="M-150,-60 L-330,-330" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M-150,-60 L-330,-330" stroke="#2e3134" strokeWidth={34} strokeLinecap="round" />
    </g>
    {/* his rounds raking down onto the road */}
    <Tracers a={[200, 1284]} b={[240, 1440]} f={f} n={3} w={3} seed={3} />
    <Tracers a={[200, 1284]} b={[150, 1500]} f={f + 5} n={3} w={3} seed={7} />
    <FieldLight11 f={f} /><Vignette id="hkcv" v={0.55} /><HookCap />
  </Svg>
);
/** B: straight into the pit (the first frame of the letter clip) */
const HookB: React.FC<{ f: number }> = ({ f }) => { const T = f / 30, c0 = 0.75, ci = Math.min(1, Math.max(0, (T - c0) / 0.14)), capO = ci * (1 - Math.min(1, Math.max(0, (T - 2.35) / 0.4))), cs = 1.45 - 0.45 * (1 - (1 - ci) * (1 - ci));
  return <AbsoluteFill><LetterShot f={f} pre={2.75} /><AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><g opacity={capO} transform={`translate(540 310) scale(${cs}) translate(-540 -310)`}><HookCap /></g></svg></AbsoluteFill></AbsoluteFill>; };

export const D11M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "letter", frames: 306, el: LetterShot },
  { id: "letter2", frames: 414, el: LetterCut },
  { id: "lockin", frames: 171, el: LockIn },
  { id: "charge", frames: 165, el: Charge },
  { id: "grenade", frames: 228, el: GrenadeShot },
  { id: "assault", frames: 150, el: Assault },
  { id: "fakedeath", frames: 249, el: FakeDeath },
  { id: "ending", frames: 324, el: EndingShot },
  { id: "hookA", frames: 1, el: HookA },
  { id: "hookB", frames: 83, el: HookB },
  { id: "hookC", frames: 1, el: HookC },
];
export const Day11Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2; const M = D11M[i]; return <M.el f={f} />; };
// keep the unused-import checker quiet for helpers kept for the storyboard
void CRATER_X;
