// Day 11 ("COME HOME") motion tests, silent, 30 fps timing (rendered at 60). f = frame in 30 fps units, t = seconds.
//   1 letter   five pinned in the crater; side-on he takes out the envelope, the photo, then her line (camera pushes in, no POV)
//   2 lockin   in the crater: photo into the chest pocket, magazine slap, bolt, a nod, he climbs out
//   3 charge   the field: run + fire on the beat, into cover at the tank, two shots, *click*, an enemy, the rifle butt
//   4 grenade  sprint to the sandbags under the tower (teammate's rounds hit the tower), pin, throw, the tower blows
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { runCycle, runStride } from "./day04-cast";
import { Tracer, ShellBurst, HELMET, BLOOD } from "./day08-props";
import { Stick } from "./day01-cast";
import { Sandbags, SetCrater, CraterLight11, Truck, MGTower, muzzleOf, SetFieldCharge, FieldLight11, Flames, Tracers, groundAt, TOWER_X, BAGS_X, CRATER_X, TANK_X, FIRE11 } from "./day11-sets";
import { Envelope, Letter, Ultrasound, Rifle11, Magazine, Grenade, GrenadePin } from "./day11-props";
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
const LetterShot: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  // him: 0 head down under his hands · 2.4 hands down · 2.8 into the chest pocket · 3.2 the envelope out · 3.6 held, he reads the
  // front · 4.55 tears the flap · 4.9 the photo slides out into his palm · 7.0 the letter out, held up close · ends 10.2
  const flinch = Math.max(0, ...HITS.map((h) => (t >= h && t < h + 0.35 ? 1 - (t - h) / 0.35 : 0)));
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
  const W0: Cam = { s: 1.02, cx: 540, cy: 1330 }, C1: Cam = { s: 2.2, cx: HERO_AT[0] + 40, cy: HERO_AT[1] - 260 };
  const heroPt = (v: P): P => [HERO_AT[0] + v[0] * S1, HERO_AT[1] + v[1] * S1];
  const C2: Cam = { s: 4.6, cx: heroPt([46, -396])[0], cy: heroPt([46, -396])[1] }, C3: Cam = { s: 5.2, cx: heroPt([56, -366])[0], cy: heroPt([56, -366])[1] };
  // CE: close on the envelope while he reads the front, so "From your wife" reads clearly (owner 2026-12-25)
  const CE: Cam = { s: 6.0, cx: heroPt([38, -292])[0], cy: heroPt([38, -292])[1] };
  const cam = lc(lc(lc(lc(W0, C1, io(seg(t, 2.3, 3.5))), CE, io(seg(t, 3.5, 3.95))), C2, io(seg(t, 4.5, 5.3))), C3, io(seg(t, 7.0, 8.0)));
  const sk = HITS.reduce<P>((acc, h) => add(acc, shake(t, h, 10, 0.3)), [0, 0]);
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
      {HITS.map((h, i) => t > h && t < h + 0.5 ? <Light key={`l${i}`} id={`p1bl${i}`} x={HIT_X[i]} y={HIT_Y[i] - 60} rx={520} ry={420} c={FIRE11} o={0.8 * (1 - (t - h) / 0.5)} /> : null)}
      {HITS.map((h, i) => <g key={i}><ShellBurst x={HIT_X[i]} y={HIT_Y[i]} t={t - h} s={HIT_S[i]} seed={10 + i} />
        {t > h && t < h + 1.2 && Array.from({ length: 7 }).map((_, k) => { const u = t - h, x0 = HIT_X[i] + (k - 3) * 40; if (HIT_S[i] < 0.5) return null; const dir = HIT_X[i] < PIT_C ? 1 : -1, cx = x0 + dir * (180 + 30 * k) * u, cy = PIT_G - 60 - 380 * u + 1100 * u * u + k * 6; if (cy > crY(cx) - 6) return null; return <circle key={k} cx={cx} cy={cy} r={5 + (k % 3) * 3} fill="#3e4045" stroke={INK} strokeWidth={2} />; })}</g>)}
    </SideCam><CraterLight11 f={f} /></g></Svg>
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
const TOWER_AIMPT: P = [TOWER_X - 150, groundAt(TOWER_X) - 1270];
const aimDeg = (x: number, y: number, hand: P) => (Math.atan2(TOWER_AIMPT[1] - (y + hand[1]), TOWER_AIMPT[0] - (x + hand[0])) * 180) / Math.PI;
/** his rifle with its own shot: the tracer rides the barrel line (drawn in the rifle's frame) */
const Gun: React.FC<{ at: P; r: number; fire: number; shotK: number; empty?: boolean }> = ({ at, r, fire, shotK, empty }) => (
  <g><Rifle11 x={at[0]} y={at[1]} r={r} fire={fire} empty={empty} mag={!empty} />
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${r})`}><Tracer a={[214, -13]} b={[3400, -13]} k={shotK} len={0.1} /></g></g>
);
/* the enemy line behind the sandbag wall (owner: "add more enemies"): A + B fire from behind the tall middle, C at the low left
   end vaults it and rushes him. A drops to his second shot from the tank. */
const EA_X = 3530, EB_X = 3700, EC_X = 3330;
const BAG_Y = groundAt(BAGS_X) + 6, HALF_E = { F: [[70, -170], [40, -50]], B: [[50, -168], [10, -48]], off: 50 };
const eMuzzle = (x: number): P => [x - 272, groundAt(x) - 296];
const SHOTS_RUN = [0.12, 0.59, 1.06], SHOTS_COVER = [2.55, 3.02], CLICK = 3.5;
const shotK = (t: number, list: number[]) => { for (const a of list) if (t >= a && t < a + 0.32) return (t - a) / 0.32 + 0.02; return 0; };
const fireK = (t: number, list: number[]) => Math.max(0, ...list.map((a) => flash(t, a, 0.08)));
const Charge: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const X0 = 520, XC = 1030, st = runStride(0.85), V = 330;
  const runT = Math.min(t, 1.55), x = t < 1.55 ? X0 + V * runT : lerp(X0 + V * 1.55, XC, io(seg(t, 1.55, 1.95)));
  const stepOut = io(seg(t, 3.85, 4.15)), hx = x + 130 * stepOut, hy = groundAt(hx);
  const running = t < 1.75, rc = runCycle(((X0 + V * runT) - X0) / st, 0.85);
  const legs = running ? ll(rc.legs as Legs, WIDE, sm(seg(t, 1.45, 1.75))) : t < 3.85 ? WIDE : ll(WIDE, { F: [[60, -110], [96, 4]], B: [[-36, -100], [-70, 4]], off: 14 }, stepOut);
  const lean = running ? lerp(rc.lean, 14, sm(seg(t, 1.45, 1.75))) : t < 3.85 ? 14 : lerp(14, 22, stepOut);
  // arms: rifle at the shoulder while running; on the tank deck it is raised; then reversed for the butt
  const deck = io(seg(t, 1.7, 2.1)), hand: P = lp([64, -318], [70, -392], deck);
  const aimAt: P = [EA_X - 20, groundAt(EA_X) - 330];
  const r = t < 1.7 ? aimDeg(hx, hy, hand) - lean * 0.6 : (Math.atan2(aimAt[1] - (hy + hand[1]), aimAt[0] - (hx + hand[0])) * 180) / Math.PI - lean * 0.3;
  const aF: Arm = la(AIM_F, [[44, -360], [70, -392]], deck), aB: Arm = la(AIM_B, [[60, -380], [140, -410]], deck);
  const empty = t >= CLICK;
  const flip = t >= 3.85;                                                            // he spins the rifle round
  const jab = t < 4.1 ? 0 : t < 4.22 ? seg(t, 4.1, 4.22) : 1 - 0.6 * seg(t, 4.3, 4.7);
  const buttF: Arm = [[50, -300], [lerp(60, 120, jab), -330]], buttB: Arm = [[20, -310], [lerp(-10, 40, jab), -320]];
  // the enemy: runs in from the right on the near side of the tank, takes the butt at 4.22, goes down backwards
  const vault = seg(t, 2.6, 2.85), rushK = seg(t, 2.85, 4.15);
  const ex = t < 2.6 ? EC_X : t < 2.85 ? lerp(EC_X, 3120, vault) : t < 4.15 ? lerp(3120, hx + 230, rushK) : hx + 230 + 120 * sm(seg(t, 4.22, 4.7));
  const hop = t < 2.6 ? 0 : t < 2.85 ? 170 * Math.sin(Math.PI * vault) * 0.9 + 0 : ex > 2700 && ex < 3120 ? 60 * Math.sin(Math.PI * (3120 - ex) / 420) : 0;
  const ey = (t < 2.6 ? BAG_Y + 2 : groundAt(ex)) - hop;
  const crouchC = t < 2.6;
  const erc = runCycle(Math.max(0, t - 2.85) * 2.6, 0.85), fall = sm(seg(t, 4.22, 4.75)) * 86;
  const eAim = t < 4.22;
  // the tower gun follows him; once he is in cover it chews the tank
  const towerAim: P = t < 1.75 ? [hx - 60, hy - 30] : [TANK_X - 300, groundAt(TANK_X) - 420];
  const camX = lerp(hx + 200, hx + 230, deck), cam0: Cam = { s: 0.92, cx: lerp(camX, Math.max(camX, 1300), sm(seg(t, 3.2, 3.9))), cy: 1230 };
  const WIDEC: Cam = { s: 0.33, cx: 2400, cy: 1150 };
  const cam = lc(cam0, WIDEC, io(seg(t, 1.85, 2.3)) * (1 - io(seg(t, 3.15, 3.6))));
  const aDown = sm(seg(t, 3.1, 3.5));   // A is hit by his 2nd shot
  const eFire = (k: number, x0: number) => (t > 1.9 && t < 3.7 ? Math.max(0, ...[0, 0.42, 0.84, 1.26].map((d) => flash(t, x0 + d, 0.08))) : 0) * k;
  const sk = add(shake(t, 4.22, 22, 0.4), add(shake(t, SHOTS_COVER[0], 4, 0.15), shake(t, SHOTS_COVER[1], 4, 0.15)));
  const face: Face11 = t < 3.5 || t > 3.85 ? "shout" : "locked";
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><SetFieldCharge f={f} id="c3" aim={towerAim} />
      {t > 2.0 && t < 3.6 && <Tracers a={[TOWER_X - 400, groundAt(TOWER_X) - 1300]} b={[TANK_X - 500, groundAt(TANK_X) - 400]} f={f} n={3} w={7} seed={21} hit="metal" />}
      {/* the enemy line behind the wall; the bags are drawn again on top so they stand BEHIND them */}
      <Light id="c3bg" x={3560} y={1150} rx={620} ry={300} c={FIRE11} o={0.55} />
      <Lit id="c3l" s={cam.s}>
        {[{ x: EB_X, d: 2.05, down: 0 }, { x: EA_X, d: 1.92, down: aDown }].map(({ x, d, down }) => { const gy = groundAt(x); const fk = down > 0 ? 0 : eFire(1, d); return (
          <g key={x} transform={`translate(0 ${down * 220}) rotate(${down * 40} ${x} ${gy})`}>
            <Enemy11 x={x} y={gy} flip lean={-4 + 3 * fk} legsCustom={HALF_E as never} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-3} fire={fk} />} /></g>); })}
        {crouchC && <Enemy11 x={EC_X} y={BAG_Y + 2} flip lean={10} legsCustom={HALF_E as never} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-3} />} />}
      </Lit>
      <Sandbags x={BAGS_X - 300} y={BAG_Y} rows={5} n={7} s={1.05} />
      {t > 1.9 && t < 3.7 && <><Tracers a={eMuzzle(EB_X)} b={[1300, groundAt(1300) - 420]} f={f} n={3} w={6} seed={31} hit="metal" />{aDown === 0 && <Tracers a={eMuzzle(EA_X)} b={[1180, groundAt(1180) - 380]} f={f + 7} n={3} w={6} seed={37} hit="metal" />}</>}
      {t > 3.1 && t < 3.6 && <g opacity={1 - seg(t, 3.1, 3.6)}><circle cx={EA_X - 10} cy={groundAt(EA_X) - 360} r={40 + 50 * seg(t, 3.1, 3.6)} fill="#5a5c60" /></g>}
      <Contact x={hx + 20} y={hy} />{!crouchC && hop < 10 && <Contact x={ex - 20} y={ey} o={0.4} />}
      {/* the enemy */}
      {!crouchC && <Lit id="c3e" s={cam.s}><g transform={`rotate(${fall} ${ex} ${ey})`}>
        <Enemy11 x={ex} y={ey} flip lean={fall > 0 ? 0 : erc.lean} legsCustom={(fall > 0 ? STAND : erc.legs) as never} footRoll={fall === 0}
          armF={eAim ? AIM_F : [[20, -330], [50, -400]]} armB={eAim ? AIM_B : [[-20, -340], [-60, -400]]} holdF={eAim ? <Rifle11 x={64} y={-318} r={-7} /> : undefined} />
      </g>{t > 4.6 && <g opacity={0.6 * (1 - seg(t, 4.6, 5.4))}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={ex + 160 + k * 70} cy={ey - 20 - 60 * seg(t, 4.6, 5.4) - k * 6} r={30 + 40 * seg(t, 4.6, 5.4)} fill="#4a4c50" />)}</g>}</Lit>}
      {/* him */}
      <Lit id="c3h" s={cam.s}>
        <Hero11 x={hx} y={hy} face={face} t={t} photo lean={lean} legsCustom={legs as never} footRoll={running}
          armF={flip ? buttF : aF} armB={flip ? buttB : aB}
          holdF={flip ? <RifleReversed x={buttF[1][0]} y={buttF[1][1]} r={-4} /> : <Gun at={hand} r={r} fire={fireK(t, [...SHOTS_RUN, ...SHOTS_COVER])} shotK={shotK(t, [...SHOTS_RUN, ...SHOTS_COVER])} empty={empty} />} />
      </Lit>
      {t > 4.22 && t < 4.5 && <g opacity={1 - seg(t, 4.22, 4.5)}>{[0, 1, 2, 3, 4].map((k) => { const a = -80 + k * 40; const p0 = add([hx + 250, hy - 330], rot([60, 0], a)), p1 = add([hx + 250, hy - 330], rot([120, 0], a)); return <path key={k} d={`M${p0[0]},${p0[1]} L${p1[0]},${p1[1]}`} stroke="#fff3c8" strokeWidth={10} strokeLinecap="round" />; })}</g>}
    </SideCam><FieldLight11 f={f} />
      {t >= CLICK && t < CLICK + 0.35 && <text x={420} y={760} fontFamily="Inter" fontWeight={800} fontSize={64} fill="#ffffff" opacity={1 - seg(t, CLICK, CLICK + 0.35)} transform={`rotate(-8 420 760)`}>click</text>}
    </g></Svg>
  );
};

/* ================= 4 · the grenade (field world, SideCam) ================= */
const PLATFORM: P = [TOWER_X - 60, groundAt(TOWER_X) - 1170];
const GrenadeShot: React.FC<{ f: number }> = ({ f }) => {
  // owner v2 notes: show the teammate covering him; every round hits something; real cover (a tall wall); a real overarm
  // throw with a short believable lob; a grenade-sized blast; the rifleman shoots at HIM, ducks clearly, is knocked flat
  const t = f / 30, st = runStride(0.9), V = 520, X0 = 2700, XB = 3040;
  const runEnd = (XB - X0) / V;                                                   // ~0.65 s
  const x = t < runEnd ? X0 + V * t : XB, y = groundAt(x);
  const rc = runCycle((Math.min(t, runEnd) * V) / st, 0.9);
  // the wall he hides behind: 8 rows of bags, a flat face at WALL_X
  const WALL_X = 3150, WALL_B = groundAt(WALL_X) + 6, WALL_T = WALL_B - 8 * 48 * 1.05;
  // body: kneel tight to the wall · rise to a half crouch to throw (1.95-2.3) · follow through · drop back down (2.9-3.2)
  const down = sm(seg(t, runEnd - 0.05, runEnd + 0.25)), up = io(seg(t, 1.95, 2.3)), back = io(seg(t, 2.9, 3.2));
  const HALF: Legs = { F: [[70, -170], [40, -50]], B: [[50, -168], [10, -48]], off: 50 };
  const legs = t < runEnd ? (rc.legs as Legs) : t < 1.95 ? ll(STAND, KNEEL as Legs, down) : t < 2.9 ? ll(KNEEL as Legs, HALF, up) : ll(HALF, KNEEL as Legs, back);
  const cock = io(seg(t, 2.05, 2.45)), whip = io(seg(t, 2.45, 2.62)), thru = io(seg(t, 2.62, 2.85));
  const lean = t < runEnd ? rc.lean : t < 2.05 ? 22 * down : t < 2.45 ? lerp(22, -14, cock) : t < 2.62 ? lerp(-14, 18, whip) : t < 2.9 ? lerp(18, 26, thru) : lerp(26, 22, back);
  const tilt = t > 2.4 && t < 3.0 ? -8 * Math.sin(Math.PI * seg(t, 2.4, 3.0)) : 0;
  // hands: pin pull at the chest (1.2-1.6), then wind up behind the head, whip over the top, follow through down and across
  const pull = io(seg(t, 1.2, 1.6));
  const chestF: P = [52, -300], chestB: P = [40, -296];
  const WIND: Arm = [[-30, -340], [-70, -400]], TOP: Arm = [[40, -400], [90, -450]], THRU: Arm = [[70, -330], [130, -250]];
  const aF: Arm = t < runEnd ? rc.armF : t < 2.05 ? arm(chestF) : t < 2.45 ? la(arm(chestF), WIND, cock) : t < 2.62 ? la(WIND, TOP, whip) : t < 2.9 ? la(TOP, THRU, thru) : la(THRU, arm([60, -300]), back);
  const aB: Arm = t < runEnd ? rc.armB : t < 1.2 ? arm(chestB) : t < 2.05 ? arm(lp(chestB, [-40, -250], pull)) : t < 2.62 ? la(arm([-40, -250]), [[60, -330], [120, -380]], cock) : la([[60, -330], [120, -380]], arm([40, -280]), thru);
  const released = t >= 2.58;
  // the lob: from his hand over the wall onto the platform, apex a little above it (0.6 s), a small bounce, then the fuse
  const h0: P = [x + (90 + lean) * 1, y - 450 + 50], LAND = 3.2, gk = seg(t, 2.58, LAND);
  const gp: P = t < LAND ? [lerp(h0[0], PLATFORM[0], gk), lerp(h0[1], PLATFORM[1] - 20, gk) - 320 * 4 * gk * (1 - gk)] : [PLATFORM[0] + 30 * seg(t, LAND, LAND + 0.15), PLATFORM[1] - 20 - 30 * Math.sin(Math.PI * seg(t, LAND, LAND + 0.15))];
  const BOOM = 3.55, boomT = t - BOOM, ruined = t >= BOOM + 0.03;
  // the rifleman (B) in his dug-in spot behind the wall: shoots at HIM while he runs, then at the teammate; looks up at the
  // grenade (2.75), drops with his arms over his helmet (2.95), the blast knocks him flat behind the wall
  const bx = EB_X, by = groundAt(EB_X) + 10;
  const bShots = [0.05, 0.3, 0.55, 1.0, 1.4, 1.8, 2.2];
  const bFire = t < 2.65 ? Math.max(0, ...bShots.map((d) => flash(t, d, 0.08))) : 0;
  const look = io(seg(t, 2.65, 2.85)), duck = io(seg(t, 2.92, 3.12)), knock = sm(seg(t, BOOM + 0.02, BOOM + 0.45));
  const bLegs = ll(HALF_E as Legs, CROUCH as Legs, duck);
  const bLean = lerp(lerp(-4 + 3 * bFire, -22, look), 34, duck);
  const bArmF: Arm = duck > 0.2 ? [[20, -370], [0, -440]] : AIM_F, bArmB: Arm = duck > 0.2 ? [[-10, -380], [-20, -440]] : AIM_B;
  const jolt = Math.sin(Math.PI * seg(t, BOOM, BOOM + 0.3));   // the blast jerks him up into view, then he drops
  const bDown = 110 * duck + 30 * knock - 150 * jolt;
  // the teammate: kneels at the tank's front corner, firing at the rifleman; his rounds chew the bags in front of him
  const mxT = 2560, myT = groundAt(mxT), mShots = [0.0, 0.22, 0.44, 0.66, 0.88, 1.1, 1.32, 1.54, 1.76, 1.98];
  const mFire = Math.max(0, ...mShots.map((d) => flash(t, d, 0.07)));
  const mMuzzle: P = [mxT + 270, myT - 231], bagHit: P = [bx - 90, WALL_T + 8];
  // where every stream lands: the rifleman's at his feet, then the tank; the tower's at his feet, then the wall above him
  const bMuzzle: P = [bx - 270, by - 281 - 50];
  const bTarget: P = t < runEnd + 0.1 ? [x - 30 + 60 * Math.sin(t * 9), groundAt(x) + 4] : [2650, groundAt(2650) - 260];
  const towerAim: P = t < runEnd ? [x - 120, y + 6] : [WALL_X + 40, WALL_T + 6];
  // camera: two-shot of the teammate covering him as he goes · in on him at the wall · up with the grenade to the tower
  const camA: Cam = { s: 0.56, cx: lerp(2950, 3250, io(seg(t, 0, 1.2))), cy: 1150 };
  const camT: Cam = { s: 0.82, cx: XB + 260, cy: 1230 };   // in close for the pin + the throw
  const cam = lc(lc(camA, camT, io(seg(t, 0.9, 1.5))), { s: 0.4, cx: 3560, cy: 980 }, io(seg(t, 2.62, 3.3)));
  const sk = add(shake(t, BOOM, 18, 0.5), shake(t, runEnd + 0.1, 4, 0.2));
  const face: Face11 = "locked";
  const Wall = () => <g>{Array.from({ length: 8 }).map((_, r) => <Sandbags key={r} x={WALL_X + (r % 2 ? 31 : 0)} y={WALL_B - r * 48 * 1.05} rows={1} n={6} s={1.05} />)}</g>;
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><SetFieldCharge f={f} id="c4" aim={ruined ? [TOWER_X + 120, groundAt(TOWER_X) + 600] : towerAim} guns={t < BOOM} />
      <Light id="c4bg" x={3600} y={1100} rx={620} ry={300} c={FIRE11} o={0.5} />
      {/* the rifleman, behind the wall */}
      <defs><clipPath id="c4bc"><rect x={WALL_X - 400} y={-3000} width={2000} height={3000 + WALL_B - 10} /></clipPath></defs>
      <Lit id="c4b1" s={cam.s}><g clipPath="url(#c4bc)"><g transform={`translate(0 ${bDown}) rotate(${-60 * knock} ${bx} ${by})`}>
        <Enemy11 x={bx} y={by} flip lean={bLean} legsCustom={bLegs as never} armF={bArmF} armB={bArmB} holdF={duck > 0.2 ? undefined : <Rifle11 x={64} y={-318} r={-3 - 30 * look} fire={bFire} />} /></g></g></Lit>
      <Wall />
      {/* every stream ends on something */}
      {t < 2.65 && <Tracers a={bMuzzle} b={bTarget} f={f} n={3} w={6} seed={41} hit={t < runEnd + 0.1 ? "dirt" : "metal"} />}
      {t < 2.1 && <Tracers a={mMuzzle} b={bagHit} f={f + 5} n={4} w={6} seed={43} hit="dirt" />}
      {/* the teammate at the tank's front */}
      <Contact x={mxT + 20} y={myT} o={0.4} />
      <Lit id="c4m" s={cam.s}><Mate11 x={mxT} y={myT} face="shout" t={t} lean={6 - 4 * mFire} legsCustom={KNEEL as never} armF={AIM_F} armB={AIM_B} holdF={<Rifle11 x={64} y={-318} r={-9} fire={mFire} />} /></Lit>
      {/* him */}
      <Contact x={x + 20} y={y} o={0.45} />
      <Lit id="c4h" s={cam.s}>
        <Hero11 x={x} y={y} face={face} t={t} photo lean={lean} tilt={tilt} legsCustom={legs as never} footRoll={t < runEnd} armF={aF} armB={aB}
          holdF={!released && t > runEnd ? <Grenade x={aF[1][0]} y={aF[1][1] - 6} s={1} pin={t < 1.4} /> : undefined}
          holdB={t >= 1.4 && t < 2.4 ? <GrenadePin x={aB[1][0] - 4} y={aB[1][1] - 6} /> : undefined} />
      </Lit>
      {released && t < BOOM && <g>
        {t < LAND && [0.04, 0.08, 0.12].map((d, k) => { const kk = Math.max(0, gk - d); const q: P = [lerp(h0[0], PLATFORM[0], kk), lerp(h0[1], PLATFORM[1] - 20, kk) - 320 * 4 * kk * (1 - kk)]; return <circle key={k} cx={q[0]} cy={q[1]} r={14 - k * 3} fill="#c9cbb8" opacity={0.25 - k * 0.07} />; })}
        <Grenade x={gp[0]} y={gp[1]} s={1.5} r={gk * 720} pin={false} lever={seg(t, 2.6, 2.9)} /></g>}
      {/* a grenade-sized blast in the MG nest: a hard short flash, a dark puff, splinters and a sandbag or two */}
      {boomT > 0 && <g>
        <ShellBurst x={PLATFORM[0]} y={PLATFORM[1] + 30} t={boomT * 0.9} s={1.25} seed={9} />
        {[[-1, 0.7, 70], [1, 0.9, 60], [-0.5, 1.1, 50], [0.6, 0.6, 80]].map(([dx, v, w], i) => { const tt = boomT; const px = PLATFORM[0] + dx * 520 * tt, py = PLATFORM[1] - 900 * v * tt + 1800 * tt * tt; return py < groundAt(px) ? <rect key={i} x={px - w / 2} y={py - 6} width={w} height={12} rx={3} fill="#4a3a2a" stroke="#141414" strokeWidth={3} transform={`rotate(${tt * (300 + i * 140)} ${px} ${py})`} /> : null; })}
        {boomT > 0.15 && <Flames x={PLATFORM[0] + 10} y={PLATFORM[1] + 40} w={220} h={150 * sm((boomT - 0.15) / 0.6)} f={f} seed={5} />}
        {boomT > 0.3 && <g opacity={0.6 * sm((boomT - 0.3) / 0.8)}>{[0, 1, 2].map((k) => <circle key={k} cx={PLATFORM[0] + 20 + k * 30} cy={PLATFORM[1] - 120 - k * 110 - 140 * (boomT - 0.3)} r={70 + k * 30 + 30 * (boomT - 0.3)} fill="#2c2e33" />)}</g>}
        <Light id="c4b" x={PLATFORM[0]} y={PLATFORM[1]} rx={900} ry={800} c={FIRE11} o={0.7 * Math.exp(-boomT * 4) + 0.15} />
        {knock > 0 && knock < 1 && <circle cx={bx - 60} cy={WALL_T - 10} r={40 + 80 * knock} fill="#5a5c60" opacity={0.5 * (1 - knock)} />}
      </g>}
    </SideCam><FieldLight11 f={f} />
      {boomT > 0 && boomT < 0.12 && <rect width={W} height={H} fill="#fff1d0" opacity={0.35 * (1 - boomT / 0.12)} />}
    </g></Svg>
  );
};

export const D11M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "letter", frames: 306, el: LetterShot },
  { id: "lockin", frames: 171, el: LockIn },
  { id: "charge", frames: 165, el: Charge },
  { id: "grenade", frames: 165, el: GrenadeShot },
];
export const Day11Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2; const M = D11M[i]; return <M.el f={f} />; };
// keep the unused-import checker quiet for helpers kept for the storyboard
void CRATER_X;
