// Day 8 ("ONE MORE") scenes, 60 fps. Scene 1 (0-4 s): he runs with the others, a shell drops a man behind him, "MEDIC!",
// he skids, turns and runs back alone against the stream. Freeze, grey, white flash into the flashback.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BOLD, Bubble, H, Past, W } from "./kit";
import { Stick } from "./day01-cast";
import { runCycle, runStride } from "./day04-cast";
import { KNEEL2, mixLegs, prone } from "./crawl";
import { Contact } from "./day01-sets";
import { BLOOD, ChestLoop, HEAD_WRAP, LegEnd, HELMET, LimbWrap, RifleH, Rope, RopeHitch, ShellBurst, SignForm, Tracer } from "./day08-props";
import { BIG8, BIG_S, CAPTAIN, CaptainDown, DOSS, DOSS_CIVIL, HOLD_B, HOLD_F, Legs, Lit8, Medic, OFFICER, OnHead, SHORT8, SOLDIERS, Soldier, THIN8 } from "./day08-cast";
import { ANCHOR_X, BarracksLight8, BaseLight8, F_BASE, DrillLight8, EDGE_X, EdgeLight8, F_BARR, F_DRILL, F_EDGE, F_FIELD, F_SIGN, FieldLight8, SetBarracks, SetBattlefield, SetCliffBottom, SetCliffTop, SetDrill, SetSignup, SignLight8 } from "./day08-sets";
import { Body, callHand, Camera8, DirtRain, DragTest, Faller, fallenBack, FireTest, Fist, Flash, hits, reach, RopeTest, Spurt, stand, toWorld } from "./day08-motion";
import { Counter8, Dutch, FlatR, OFF_CAP, SIT } from "./day08-board";

type P = [number, number]; type Arm = [P, P];
const c01 = (v: number) => Math.max(0, Math.min(1, v)), sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); }, lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const la = (a: Arm, b: Arm, k: number): Arm => [[lerp(a[0][0], b[0][0], k), lerp(a[0][1], b[0][1], k)], [lerp(a[1][0], b[1][0], k), lerp(a[1][1], b[1][1], k)]];
const F = F_FIELD + 84;

/** a soldier running to the right with his rifle; feet locked to the ground covered */
const Runner8: React.FC<{ t: number; x0: number; v: number; y: number; s: number; look: typeof SOLDIERS[0]; id: string; ph?: number; duck?: number; dark?: boolean }> = ({ t, x0, v, y, s, look, id, ph = 0, duck = 0, dark }) => {
  const x = x0 + v * t; if (x < -260 || x > 1340) return null;
  const r = runCycle((v * t) / (runStride(0.7) * s) + ph, 0.7), el = <Soldier x={x} y={y} s={s} look={look} lean={r.lean + 10 + 14 * duck} tilt={-8 + 10 * duck} brow={-0.4} legsCustom={r.legs} footRoll armF={HOLD_F} armB={HOLD_B} />;
  return dark ? <g style={{ filter: "brightness(0.35) blur(7px)" }}>{el}</g> : <Lit8 rig="field" id={id} feet={[x, y]} bloom={0.1}>{el}</Lit8>;
};

const out = (v: number) => 1 - Math.pow(1 - c01(v), 3);
/** quick damped recoil after t0 */
const kick = (t: number, t0: number, a: number, k = 7, w = 16) => t < t0 ? 0 : a * Math.exp(-(t - t0) * k) * Math.cos((t - t0) * w);
const ik = (p: P, side: 1 | -1 = 1) => reach({ x: 0, y: 0 }, p, side);
/** one step: the body goes x0 -> x1 in [a, a + d], back foot first then front foot, feet stay planted otherwise */
const stepTo = (b: Omit<Body, "x" | "off">, x0: number, x1: number, t: number, a: number, d: number, sp = 24) => {
  const k = sm((t - a) / d), x = lerp(x0, x1, k), m = (b.flip ? -1 : 1) * sp * (b.s ?? 1), kB = sm((t - a) / (d * 0.55)), kF = sm((t - a - d * 0.45) / (d * 0.55));
  const fB: P = [lerp(x0, x1, kB) - m, b.y - 26 * Math.sin(Math.PI * kB)], fF: P = [lerp(x0, x1, kF) + m, b.y - 26 * Math.sin(Math.PI * kF)];
  const far = Math.min(150, Math.max(Math.abs(fB[0] - x), Math.abs(fF[0] - x)) / (b.s ?? 1)), off = 214 - Math.sqrt(214 * 214 - far * far), body: Body = { ...b, x, off };
  return { x, body, legs: stand(body, fF, fB) };
};

/* ---------- the moment the flashback interrupts: shared by the end of scene 1 and the start of scene 3 ---------- */
const MAN = { x0: 752, y: F - 12, s: 0.96, hit: 0.62, ph: 0.3 }, HX = 372, HY = F + 8, HS = 1.04;
const SKID: Legs = { F: [[62, -140], [94, -38]], B: [[34, -118], [-28, -32]], off: 34 };
/** frozen with fear: hands half up, everything shakes */
const fear = (t: number) => { const sh = Math.sin(t * 47) + 0.6 * Math.sin(t * 71), br = Math.sin(t * 14); return { lean: -9 + 0.5 * sh + 0.9 * br, tilt: 3 + 0.7 * sh, x: HX + 0.5 * sh, armF: reach({ x: 0, y: 0 }, [60 + 1.8 * sh, -336 + 1.6 * Math.sin(t * 53) + 2 * br], 1), armB: reach({ x: 0, y: 0 }, [44 - 1.6 * sh, -312 + 1.6 * Math.sin(t * 61)], 1) }; };
const FEAR_LEGS = () => stepTo({ y: HY, s: HS, lean: -9 }, HX, HX, 9, 0, 1, 30).legs;
const faceOf = (b: Body): P => toWorld(b, [14, -438]);
/** fear in the eyes: they grow and shine, and one drop of sweat runs down (sweat 0..1). Drawn on the head. */
const FearFace: React.FC<{ b: Body; tilt: number; k: number; sweat: number }> = ({ b, tilt, k, sweat }) => k <= 0 ? null : <OnHead x={b.x} y={b.y} s={b.s} flip={b.flip} lean={b.lean} off={b.off} tilt={tilt}><g opacity={c01(k * 3)}>
  <ellipse cx={24} cy={-443} rx={lerp(5, 8, k)} ry={lerp(8, 12.5, k)} fill="#121416" /><ellipse cx={44} cy={-441} rx={lerp(4, 5.4, k)} ry={lerp(8, 11.5, k)} fill="#121416" /><circle cx={26.5} cy={-448} r={2.9 * k} fill="#fff" /><circle cx={45.4} cy={-446} r={2.2 * k} fill="#fff" /></g>
  {sweat > 0 && sweat < 1 && (() => { const y = -468 + 46 * sweat; return <path d={`M-6,${y - 10} Q1,${y + 2} -6,${y + 5} Q-13,${y + 2} -6,${y - 10} Z`} fill="#cfe4f5" stroke="#121416" strokeWidth={2} opacity={c01(sweat * 8) * c01((1 - sweat) * 8)} />; })()}</OnHead>;
/** everything but his face sinks into the dark */
const Tunnel: React.FC<{ k: number; id: string }> = ({ k, id }) => k <= 0 ? null : <g opacity={k}><defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={540} cy={960} r={1080}><stop offset="0.3" stopColor="#07090b" stopOpacity={0} /><stop offset="0.62" stopColor="#07090b" stopOpacity={0.5} /><stop offset="1" stopColor="#07090b" stopOpacity={0.94} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>;

/* ---------- scene 1 (0-4 s): the man in front of him goes down; he freezes, afraid; the camera goes into his face ---------- */
export const D8S1_FRAMES = 240;
export const Day08Scene1: React.FC = () => {
  const f = useCurrentFrame(), t = f / 60, V = 330, TS = 0.74, u = t - TS, stride = runStride(0.75) * HS, x0 = 112;
  const slow = t < 2.35 ? t : 2.35 + (t - 2.35) * 0.35;                                     // the world slows down, he does not
  const xr = x0 + V * Math.min(t, TS) + (u > 0 ? 52 * (1 - Math.exp(-u * 6.4)) : 0), r = runCycle((V * Math.min(t, TS) + 44 * c01(u / 0.16)) / stride, 0.75), skid = sm(u / 0.15), bk = sm((t - 1.28) / 0.34);
  const st = stepTo({ y: HY, s: HS, lean: -9 }, x0 + V * TS + 52, HX, t, 1.24, 0.5, 30), af = sm((t - 1.2) / 0.3), fr = fear(t), x = lerp(xr, st.x + fr.x - HX, bk);
  const legs = mixLegs(mixLegs(r.legs, SKID, skid), st.legs, sm((t - 1.2) / 0.14)), lean = lerp(lerp(r.lean + 10, -15, skid), fr.lean, af), tilt = lerp(lerp(-10, 12, skid), fr.tilt, af);
  const face = faceOf({ x, y: HY, s: HS, lean, off: legs.off }), zk = sm((t - 2.4) / 1.25), z = 1.44 + 0.2 * sm((t - 0.8) / 0.8) + 0.06 * t, zoom = z * Math.pow(6 / z, zk), pan = 1 - Math.pow(1 - zk, 2.2);
  const wide = t > MAN.hit + 0.04, shake = (hits(t, [[0.12, 14], [MAN.hit, 22], [1.75, 14]], 5) + (t < TS ? 3 : 0)) * (1 - zk) + 1.2 * zk;
  const bub = c01((t - 1.36) / 0.1) * (1 - sm((t - 2.75) / 0.25)), bp = 0.72 + 0.28 * c01((t - 1.36) / 0.1) + 0.07 * Math.sin(Math.PI * c01((t - 1.36) / 0.1)), j = 5 * Math.exp(-Math.max(0, t - 1.36) * 4) * Math.sin(f * 2.7);
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Dutch d={lerp(lerp(-4, 3, sm((t - 0.7) / 0.7)), 0, zk)}><Camera8 x={lerp(lerp(440, 520, sm((t - 0.5) / 0.7)), face[0], pan)} y={lerp(1338, face[1], pan)} z={zoom} shake={shake} f={f}><SetBattlefield f={slow * 60} id="s1" />
      <ShellBurst x={210} y={F_FIELD - 20} t={t - 0.12} s={1.2} seed={5} /><ShellBurst x={985} y={F_FIELD - 26} t={t - MAN.hit} s={1.45} seed={6} /><ShellBurst x={140} y={F_FIELD - 40} t={slow - 1.75} s={1} seed={9} />
      {([[0.04, 1270, 1300], [0.3, 1220, 1240], [MAN.hit - 0.08, 1300, 1300], [1.1, 1200, 1230], [1.6, 1190, 1170], [2.1, 1215, 1200]] as const).map(([a, y0, y1], i) => <Tracer key={a} a={[1180, y0]} b={[i === 2 ? 905 : -200, y1]} k={(slow - a) / (i === 2 ? 0.08 : 0.17)} />)}
      <Runner8 id="r1" t={t} x0={420} v={430} y={F - 70} s={0.86} look={SOLDIERS[0]} ph={0.2} duck={sm((t - MAN.hit) / 0.1)} /><Runner8 id="r3" t={t} x0={-330} v={470} y={F - 74} s={0.86} look={SOLDIERS[2]} ph={0.6} duck={0.6} />
      <Faller id="man1" t={t} x0={MAN.x0} y={MAN.y} s={MAN.s} hit={MAN.hit} ph={MAN.ph} kind="back" look={SOLDIERS[1]} call={sm((t - 1.3) / 0.3)} />
      <Lit8 rig="field" id="h" feet={[x, HY]} bloom={0.38}><Medic x={x} y={HY} s={HS} lean={lean} tilt={tilt} brow={wide ? 1 + 0.75 * af : 0.5} eye={wide ? "wide" : "open"} dirt={0.4} swing={-lean + 8 + (u < 0 ? 15 : 22 * Math.exp(-u * 3)) * Math.sin(t * 13)} legsCustom={legs} footRoll={u < 0} footAngleF={u < 0 ? undefined : -8 * skid * (1 - af)} footAngleB={u < 0 ? undefined : 14 * skid * (1 - af)} armF={la(la(r.armF, [[58, -340], [118, -384]], skid), fr.armF, af)} armB={la(la(r.armB, [[-52, -330], [-104, -372]], skid), fr.armB, af)} /><FearFace b={{ x, y: HY, s: HS, lean, off: legs.off }} tilt={tilt} k={af} sweat={(slow - 1.9) / 1.15} /></Lit8>
      {u > 0 && u < 0.7 && [0, 1, 2].map((i) => <ellipse key={i} cx={x + 66 - i * 46 - 60 * u} cy={HY - 4 - 60 * u - i * 4} rx={26 + 70 * u} ry={14 + 40 * u} fill="#8b8f92" opacity={0.5 * (1 - u / 0.7)} style={{ filter: "blur(9px)" }} />)}
      <Spurt x={560} y={F + 34} u={t - 1.0} /><Spurt x={470} y={F + 40} u={t - 2.0} /><DirtRain u={slow - MAN.hit} x0={620} x1={1080} y={F + 10} seed={5} n={50} /><DirtRain u={t - 0.12} x0={60} x1={420} y={F + 10} seed={8} n={30} /><FieldLight8 f={f} /></Camera8></Dutch>
    <Tunnel k={zk} id="s1t" /><Flash u={t - 0.12} o={0.4} /><Flash u={t - MAN.hit} o={0.6} /><Flash u={t - 1.75} o={0.2} />
    {bub > 0 && <g transform={`translate(${720 + j} 930) scale(${bp}) translate(-720 -930)`} opacity={bub}><Bubble x={500} y={610} w={460} lines={["MEDIC!"]} tail={[730, 1030]} fs={96} /></g>}
    {t > 3.7 && <rect width={W} height={H} fill="#ffffff" opacity={sm((t - 3.7) / 0.26)} />}
  </svg></AbsoluteFill>;
};

/* ---------- scene 2: the flashback (4-15 s of the film), five cuts ---------- */
/** the signature as points, so the pen tip sits on the ink */
const SIGP = (() => { let p: P = [-66, 104]; const o: P[] = [p]; for (const s of [[-50, 62, -42, 70, -48, 104], [-34, 78, -26, 84, -24, 102], [-12, 74, 2, 88, -2, 102], [14, 84, 24, 86, 24, 102], [40, 88, 50, 96, 68, 92]]) { const p0 = p; for (let i = 1; i <= 16; i++) { const k = i / 16, j = 1 - k; o.push([j * j * j * p0[0] + 3 * j * j * k * s[0] + 3 * j * k * k * s[2] + k * k * k * s[4], j * j * j * p0[1] + 3 * j * j * k * s[1] + 3 * j * k * k * s[3] + k * k * k * s[5]]); } p = [s[4], s[5]]; } return o; })();
const sigAt = (k: number): P => { let L = 0; const d = SIGP.slice(1).map((p, i) => Math.hypot(p[0] - SIGP[i][0], p[1] - SIGP[i][1])), T = d.reduce((a, b) => a + b, 0) * c01(k); for (let i = 0; i < d.length; i++) { if (L + d[i] >= T) { const q = (T - L) / d[i]; return [lerp(SIGP[i][0], SIGP[i + 1][0], q), lerp(SIGP[i][1], SIGP[i + 1][1], q)]; } L += d[i]; } return SIGP[SIGP.length - 1]; };

/** A1: the hand signs the form (extreme close-up) */
const SignClose: React.FC<{ t: number }> = ({ t }) => {
  const k = 0.5 * sm((t - 0.18) / 0.5) + 0.5 * sm((t - 0.62) / 0.5), s = 3.7, r = -5, lift = sm((t - 1.16) / 0.2), p = sigAt(k), a = (r * Math.PI) / 180;
  const tip: P = [520 + s * (p[0] * Math.cos(a) - p[1] * Math.sin(a)) + 50 * lift, 900 + s * (p[0] * Math.sin(a) + p[1] * Math.cos(a)) - 80 * lift], h: P = [tip[0] + 128, tip[1] + 34], z = 1.06 + 0.1 * t;
  const arm = `M${h[0]},${h[1]} L${h[0] + 620},${h[1] + 760}`;
  return <Past id="s2a"><defs><radialGradient id="s2ag" gradientUnits="userSpaceOnUse" cx={760} cy={620} r={1250}><stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="0.45" stopColor="#fff" stopOpacity={0.12} /><stop offset="1" stopColor="#05070a" stopOpacity={0.72} /></radialGradient><filter id="s2ab" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={20} /></filter></defs>
    <g transform={`translate(540 1150) scale(${z}) translate(-540 -1150)`}><rect x={-100} y={-100} width={1280} height={2120} fill="#565b61" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-100,${60 + i * 240} Q500,${40 + i * 240 + 18 * (i % 3)} 1180,${70 + i * 240}`} stroke="#484d53" strokeWidth={7} fill="none" />)}
      <rect x={130} y={370} width={790} height={1110} rx={8} fill="#000" opacity={0.45} transform="rotate(-5 520 900) translate(-26 34)" filter="url(#s2ab)" /><SignForm x={520} y={900} s={s} r={r} sign={k} />
      <g opacity={0.42} filter="url(#s2ab)" transform={`translate(${-46 - 30 * lift} ${54 + 40 * lift})`}><path d={arm} stroke="#000" strokeWidth={230} strokeLinecap="round" /><circle cx={h[0]} cy={h[1]} r={122} /></g>
      <path d={`M${tip[0]},${tip[1]} L${tip[0] + 250},${tip[1] - 330}`} stroke="#121416" strokeWidth={44} strokeLinecap="round" /><path d={`M${tip[0] + 22},${tip[1] - 29} L${tip[0] + 248},${tip[1] - 327}`} stroke="#3a4046" strokeWidth={28} strokeLinecap="round" />
      <path d={arm} stroke="#121416" strokeWidth={252} strokeLinecap="round" /><path d={arm} stroke="#e2e6e9" strokeWidth={224} strokeLinecap="round" /><circle cx={h[0]} cy={h[1]} r={122} fill="#ffffff" stroke="#121416" strokeWidth={15} /><path d={`M${h[0] - 88},${h[1] - 30} Q${h[0] - 40},${h[1] - 10} ${h[0] - 52},${h[1] + 42}`} stroke="#9aa1a7" strokeWidth={10} fill="none" strokeLinecap="round" />
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#s2ag)" /></g></Past>;
};
/** A2: he finishes, stands up straight, a little proud */
const SignProud: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const F = F_SIGN + 44, k = sm((t - 0.12) / 0.6), lean = lerp(30, -2, k), b: Body = { x: 500, y: F, lean }, hF = reach(b, [lerp(668, 590, k), lerp(1396, 1404, k)], 1), hB = reach(b, [lerp(596, 560, k), lerp(1402, 1402, k)], 1);
  return <Past id="s2b"><Camera8 x={lerp(650, 560, k)} y={lerp(1300, 1250, k)} z={2.35 + 0.14 * t} f={f}><SetSignup f={f} id="s2bs" /><Lit8 rig="sign" id="s2bh" feet={[500, F]} bloom={0.38}><Medic x={500} y={F} look={DOSS_CIVIL} bag={false} lean={lean} tilt={lerp(2, -9, sm((t - 0.3) / 0.6))} eye={t > 0.4 && t < 0.52 ? "shut" : k > 0.5 ? "open" : "soft"} brow={0.2} armF={hF} armB={hB} /></Lit8><SignLight8 /></Camera8></Past>;
};
/** B: the rifle is slammed into his chest. He never lifts his hands. */
const Refuse: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const F = F_DRILL + 60, H1 = 0.26, H2 = 1.5, push = out((t - H1 + 0.09) / 0.11) - 0.42 * sm((t - 1.18) / 0.22) + 0.42 * out((t - H2 + 0.09) / 0.11), dx = lerp(-52, 0, push);
  const o = stepTo({ y: F, flip: true, lean: lerp(2, 12, push), s: 1 }, 742, 690, t, 0.02, 0.26, 30), rec = kick(t, H1, 1) + kick(t, H2, 0.9), hit = sm((t - H1) / 0.09);
  const no = Math.sin(Math.PI * c01((t - 0.62) / 0.5)), hl = -7 * hit - 7 * rec;
  return <g><Past id="s2c"><Dutch d={lerp(1, 3.5, hit)}><Camera8 x={575 - 5 * t} y={1262} z={2.14 + 0.14 * sm((t - H1) / 0.5) + 0.07 * t} shake={hits(t, [[H1, 20], [H2, 15]], 8)} f={f}><SetDrill f={f} id="s2cs" />
    <Lit8 rig="drill" id="s2co" feet={[o.x, F]} bloom={0.12}><Stick x={o.x} y={F} flip look={OFFICER} hairD={OFF_CAP} brow={-1} lean={lerp(2, 12, push)} tilt={4 + 4 * kick(t, 0.9, 1, 5, 14)} legsCustom={o.legs} armF={ik([108 + dx, -322])} armB={ik([102 + dx, -410])} holdM={<g transform={`translate(${116 + dx} -322) rotate(-90)`}><RifleH /></g>} /></Lit8>
    <Lit8 rig="drill" id="s2ch" feet={[490, F]} bloom={0.38}><Medic x={490} y={F} bag={false} lean={hl} tilt={4 - 9 * rec + 7 * no} brow={0.3} eye={t > H1 && t < H1 + 0.16 || no > 0.75 ? "shut" : "open"} armF={ik([6 + 10 * rec, -212])} armB={ik([-6 - 10 * rec, -212])} /></Lit8><DrillLight8 /></Camera8></Dutch></Past>
    {t > 0.42 && (() => { const k = c01((t - 0.42) / 0.12), p = 0.75 + 0.25 * k + 0.05 * Math.sin(Math.PI * k); return <g transform={`translate(330 605) scale(${p}) translate(-330 -605)`} opacity={k}><Bubble x={40} y={280} w={640} lines={["I won't touch", "a gun."]} tail={[330, 600]} fs={80} /></g>; })()}</g>;
};
/** C: they close in, the big one grabs his shirt, then throws him back */
const CloseIn: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const F = F_DRILL + 60, G = 0.52, TH = 1.42, g = out((t - G + 0.1) / 0.12), th = out((t - TH) / 0.2), yank = sm((t - G) / 0.12), tug = kick(t, G, 1) + 0.7 * kick(t, 0.98, 1);
  const a = stepTo({ y: F - 34, s: 0.96, lean: 9 }, 168, 250, t, 0.05, 0.42), b = stepTo({ y: F - 12, s: 0.92, lean: 13 }, 270, 356, t, 0.14, 0.42), c = stepTo({ y: F - 30, s: 0.98, flip: true, lean: 8 }, 940, 862, t, 0.1, 0.42);
  const bl = lerp(lerp(6, 16, g), 22, th) + 3 * tug, big = stepTo({ y: F + 14, s: 1.14, flip: true, lean: bl }, 832, 742, t, 0.02, 0.46, 30);
  const hl = lerp(lerp(-3, 7, yank), -24, th) + 5 * tug, h = stepTo({ y: F + 10, lean: hl }, 545, 480, t, TH + 0.02, 0.36, 20), chest = toWorld(h.body, [20, -338]), grab = reach(big.body, chest, 1), rest = ik([40, -250]), open = ik([150, -352]);
  const fist = la(ik([-18, -232]), ik([-40, -330], -1), sm((t - 0.85) / 0.25));
  return <Past id="s2d"><Dutch d={lerp(-2, -5, sm(t / 1.4))}><Camera8 x={550 - 25 * th} y={1262} z={1.62 + 0.12 * t + 0.16 * yank} shake={hits(t, [[G, 12], [0.98, 7], [TH, 20]], 7)} f={f}><SetDrill f={f} id="s2ds" />
    <Lit8 rig="drill" id="s2d3" feet={[c.x, F - 30]} bloom={0.1}><Soldier x={c.x} y={F - 30} s={0.98} flip look={THIN8} helmet={false} rifle={false} brow={-1} lean={8} legsCustom={c.legs} armF={ik([66, -372 + 5 * Math.sin(t * 9)])} armB={ik([78, -350 - 5 * Math.sin(t * 9)])} /></Lit8>
    <Lit8 rig="drill" id="s2d1" feet={[a.x, F - 34]} bloom={0.1}><Soldier x={a.x} y={F - 34} s={0.96} look={SOLDIERS[0]} helmet={false} rifle={false} brow={-1} lean={9} legsCustom={a.legs} /></Lit8>
    <Lit8 rig="drill" id="s2d2" feet={[b.x, F - 12]} bloom={0.1}><Soldier x={b.x} y={F - 12} s={0.92} look={SHORT8} helmet={false} rifle={false} brow={-1} lean={13} legsCustom={b.legs} /></Lit8>
    <Lit8 rig="drill" id="s2dh" feet={[h.x, F + 10]} bloom={0.42}><Medic x={h.x} y={F + 10} bag={false} eye={t < G || t > TH ? (t > TH ? "shut" : "down") : t < 0.8 ? "wide" : "down"} brow={0.9} tilt={lerp(12, 2, yank) - 8 * tug + 12 * th} lean={hl} legsCustom={h.legs} armF={la(ik([8, -212]), ik([92, -330]), th)} armB={la(ik([-4, -212]), ik([-92, -320], -1), th)} /></Lit8>
    <Lit8 rig="drill" id="s2d4" feet={[big.x, F + 14]} bloom={0.1}><Soldier x={big.x} y={F + 14} s={1.14} flip look={BIG8} stache helmet={false} rifle={false} brow={-1} lean={bl} tilt={6} legsCustom={big.legs} armF={la(la(rest, grab, g), open, th)} armB={fist} /></Lit8><DrillLight8 /></Camera8></Dutch></Past>;
};
/** D: night. The beating is only shadows on the wall; he covers his head. */
const Beating: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const B: [number, number][] = [[0.86, 0], [1.16, 1], [1.46, 2], [1.72, 0], [1.94, 1], [2.14, 2]], rise = sm(t / 0.55), cover = sm((t - 0.58) / 0.18), jolt = B.reduce((s, [h]) => s + kick(t, h, 1, 11, 26), 0);
  /** 0 = fist up, 1 = fist down */
  const blow = (m: number) => B.filter((b) => b[1] === m).reduce((s, [h]) => Math.max(s, t < h - 0.1 || t > h + 0.3 ? 0 : t < h ? sm((t - h + 0.1) / 0.1) : 1 - sm((t - h - 0.06) / 0.24)), 0);
  const k = [blow(0), blow(1), blow(2)], up = (1 - rise) * 330, dn = ik([118, -282]);
  return <Past id="s2e"><Dutch d={lerp(2, 6, sm(t / 2.2))}><Camera8 x={512} y={1225} z={1.6 + 0.075 * t} shake={hits(t, B.map(([h]) => [h, 17] as [number, number]), 9)} f={f}><SetBarracks f={f} id="s2es" /><path d="M250,620 L985,760 L985,1470 L250,1330 Z" fill="#c3d4ee" opacity={0.3} /><BarracksLight8 />
    <defs><clipPath id="s2ew"><path d="M180,500 L1080,500 L1080,1518 L772,1518 L772,1446 L180,1446 Z" /></clipPath><filter id="s2ef"><feColorMatrix type="matrix" values="0 0 0 0 0.02 0 0 0 0 0.025 0 0 0 0 0.035 0 0 0 1 0" /><feGaussianBlur stdDeviation={3.5} /></filter></defs>
    <g clipPath="url(#s2ew)"><g filter="url(#s2ef)" opacity={0.95 * sm(t / 0.2)}>
      <Stick x={335 - up * 0.5} y={1740 + up} s={1.5} look={BIG8} lean={8 + 20 * k[0]} armF={la(la(ik([40, -250]), [[66, -430], [60, -508]], rise), dn, k[0])} armB={[[-56, -330], [-30, -270]]} />
      <Stick x={545} y={1700 + up} s={1.6} look={THIN8} lean={2 + 18 * k[1]} armF={la(la(ik([40, -250]), [[64, -432], [26, -506]], rise), dn, k[1])} armB={la(la(ik([-40, -250], -1), [[-64, -432], [-26, -506]], rise), ik([96, -270]), k[1])} />
      <Stick x={775 + up * 0.5} y={1740 + up} s={1.5} flip look={SHORT8} lean={8 + 20 * k[2]} armF={la(la(ik([40, -250]), [[66, -420], [84, -490]], rise), dn, k[2])} armB={[[-56, -330], [-30, -270]]} /></g></g>
    <Lit8 rig="barr" id="s2eh" feet={[560, 1440]} shadow={0} bloom={0.45}><g transform={`translate(${786 + 7 * jolt} ${1428 - 5 * Math.abs(jolt)}) rotate(${-90 + 1.6 * jolt})`}><Stick x={0} y={0} look={DOSS} eye={t < 0.3 || cover > 0.5 ? "shut" : "wide"} brow={1} tilt={lerp(4, 26, cover) + 5 * jolt} armF={la(ik([30, -250]), [[52, -400], [46, -462]], cover)} armB={la(ik([24, -260]), [[40, -420], [58, -478]], cover)} /></g></Lit8>
    <g transform={`translate(${5 * jolt} ${-4 * Math.abs(jolt)})`}><path d={`M452,1408 Q560,${1380 - 14 * cover} 660,${1398 - 20 * cover} Q740,1392 772,1420 L770,1536 Q680,1546 590,1538 Q500,1548 450,1538 Z`} fill="#565b60" stroke="#121416" strokeWidth={8} strokeLinejoin="round" /><path d="M520,1420 Q540,1470 524,1524 M640,1416 Q628,1470 646,1526" stroke="#3f4449" strokeWidth={5} fill="none" strokeLinecap="round" /></g></Camera8></Dutch></Past>;
};
/** E: morning. Beaten, he still makes his bed. */
const MakeBed: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const F = F_BARR + 64, k = sm((t - 0.1) / 0.85), wince = Math.sin(Math.PI * c01((t - 0.5) / 0.5)), lean = lerp(36, 42, k) - 3 * wince, b: Body = { x: 420, y: F, lean }, hx = lerp(560, 636, k), o = 1 - 0.85 * k, face = faceOf(b), zk = sm((t - 0.8) / 0.7), pk = 1 - Math.pow(1 - zk, 2.2);
  return <Camera8 x={lerp(545 + 12 * t, face[0], pk)} y={lerp(1322, face[1], pk)} z={(2.5 + 0.12 * t) * Math.pow(6 / 2.68, zk)} f={f}><Past id="s2f"><SetBarracks f={f} id="s2fs" /><rect x={-50} y={-50} width={1200} height={2050} fill="#dfe8f2" opacity={0.2} style={{ mixBlendMode: "screen" }} /><BarracksLight8 />
      <path d={`M${hx + 10},1452 Q${hx - 4},1500 ${hx + 6},1534 M${hx + 26},1450 Q${hx + 42},1496 ${hx + 30},1536 M${hx + 52},1452 Q${hx + 64},1490 ${hx + 56},1530`} stroke="#22262b" strokeWidth={4} fill="none" strokeLinecap="round" opacity={o} /></Past>
    <Lit8 rig="barr" id="s2fh" feet={[420, F]} bloom={0.32}><Medic x={420} y={F} bag={false} bruised={1} lean={lean} tilt={-20 + 7 * wince} brow={0.6 + 0.4 * wince} eye={wince > 0.55 ? "shut" : "soft"} armF={reach(b, [hx, 1446], 1)} armB={reach(b, [hx - 36, 1438], 1)} /></Lit8></Camera8>;
};
const CUT2 = [1.4, 2.8, 5.2, 7.1, 9.5, 11];
export const D8S2_FRAMES = 660;
export const Day08Scene2: React.FC = () => {
  const f = useCurrentFrame(), t = (f + 0.001) / 60, i = CUT2.findIndex((c) => t < c), u = t - (i > 0 ? CUT2[i - 1] : 0);
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    {i === 0 ? <SignClose t={u} /> : i === 1 ? <SignProud t={u} f={f} /> : i === 2 ? <Refuse t={u} f={f} /> : i === 3 ? <CloseIn t={u} f={f} /> : i === 4 ? <Beating t={u} f={f} /> : <MakeBed t={u} f={f} />}
    {t < 0.35 && <rect width={W} height={H} fill="#fff" opacity={1 - sm(t / 0.35)} />}
    {i === 4 && u > 2.22 && <rect width={W} height={H} fill="#07090b" opacity={sm((u - 2.22) / 0.12)} />}{i === 5 && u < 0.3 && <rect width={W} height={H} fill="#07090b" opacity={1 - sm(u / 0.3)} />}
    {t > 10.82 && <rect width={W} height={H} fill="#fff6e4" opacity={sm((t - 10.82) / 0.15)} />}
  </svg></AbsoluteFill>;
};

/* ---------- scene 3: back to the war (15-24 s of the film), three shots ---------- */
/** A: back in his face, still afraid. He shuts his eyes once, then goes to the man, under fire, and covers him. */
const GoToHim: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const GO = 0.82, KX = 468, fr = fear(t), man = fallenBack(MAN.x0, MAN.y, MAN.s, MAN.hit, MAN.ph), hand = callHand(man, t + 6), chest = toWorld(man, [16, -322]);
  const hard = sm((t - 0.5) / 0.14), g = c01((t - GO) / 0.46), x = lerp(fr.x, KX, g * g * (3 - 2 * g)), r = runCycle((x - HX) / (runStride(0.9) * HS) + 0.1, 0.9), run = sm((t - GO) / 0.12), kn = sm((t - GO - 0.3) / 0.24), take = sm((t - GO - 0.36) / 0.2), clasp = kick(t, GO + 0.56, 1), cov = sm((t - 2.12) / 0.15), press = sm((t - 1.6) / 0.2);
  const legs = mixLegs(mixLegs(FEAR_LEGS(), r.legs, run), KNEEL2, kn), lean = lerp(lerp(lerp(fr.lean, r.lean + 18, run), 20, kn), 52, cov) + 4 * clasp - 3 * kick(t, 2.2, 1), b: Body = { x, y: HY, s: HS, lean, off: legs.off }, face = faceOf(b);
  const out1 = sm((t - 0.42) / 0.72), z = 6 * Math.pow(1.72 / 6, out1) + 0.06 * t, pan = 1 - Math.pow(out1, 1.5);
  return <g><Dutch d={lerp(0, 5, sm((t - 0.5) / 0.8))}><Camera8 x={lerp(600, face[0], pan)} y={lerp(1385, face[1], pan)} z={z} shake={hits(t, [[0.98, 16], [2.2, 30]], 5) + 1.2 + 1.6 * out1} f={f}><SetBattlefield f={f} id="s3as" />
    <ShellBurst x={960} y={F_FIELD - 30} t={t - 0.98} s={1.3} seed={11} /><ShellBurst x={300} y={F_FIELD - 30} t={t - 2.2} s={1.75} seed={5} />
    {([[0.7, 1150], [0.9, 1330], [1.12, 1180], [1.34, 1390], [1.62, 1170], [1.9, 1290], [2.4, 1160], [2.65, 1240]] as const).map(([a, y]) => <Tracer key={a} a={[1200, y]} b={[-200, y + 20]} k={(t - a) / 0.18} />)}
    <Faller id="s3a2" t={t} x0={-70} y={F - 66} s={0.88} hit={1.2} ph={0.7} kind="front" look={SOLDIERS[2]} />
    <Faller id="man3" t={t + 6} x0={MAN.x0} y={MAN.y} s={MAN.s} hit={MAN.hit} ph={MAN.ph} kind="back" look={SOLDIERS[1]} call={1} />
    <Lit8 rig="field" id="s3ah" feet={[x, HY]} bloom={0.38}><Medic x={x} y={HY} s={HS} lean={lean} tilt={lerp(lerp(fr.tilt, -10, run), 14, kn) + 6 * cov} brow={lerp(1.75, 0.2, hard)} eye={(t > 0.24 && t < 0.52) || cov > 0.4 ? "shut" : hard > 0.5 ? "open" : "wide"} dirt={0.5} blood={0.7 * sm((t - 1.72) / 0.3)} f={f} swing={-lean + 14 * run * (1 - kn) * Math.sin(t * 13) + 10 * clasp} legsCustom={legs} footAngleF={70 * kn} footAngleB={70 * kn} armF={la(la(fr.armF, r.armF, run), reach(b, hand, 1), take)} armB={la(la(la(fr.armB, r.armB, run), reach(b, [hand[0] - 8, hand[1] + 12], 1), take), reach(b, chest, 1), press)} />{t <= 0.24 && <FearFace b={b} tilt={fr.tilt} k={1} sweat={0.62 + 0.4 * t} />}</Lit8>
    <Spurt x={455} y={F + 46} u={t - 0.95} /><Spurt x={640} y={F + 50} u={t - 1.36} /><Spurt x={420} y={F + 44} u={t - 1.85} />
    <DirtRain u={t - 0.98} x0={600} x1={1080} y={F + 20} seed={8} n={40} /><DirtRain u={t - 2.2} x0={120} x1={820} y={F + 20} seed={6} n={60} /><FieldLight8 f={f} /></Camera8></Dutch><Tunnel k={1 - out1} id="s3t" /><Flash u={t - 0.98} o={0.25} /><Flash u={t - 2.2} o={0.65} /></g>;
};
/** a man going down the rope hand over hand */
const Climber: React.FC<{ id: string; t: number; y0: number; look: typeof BIG8 }> = ({ id, t, y0, look }) => {
  const n = t * 1.5, a = Math.sin(n * Math.PI * 2), y = y0 + 118 * (n + 0.06 * Math.sin(n * 4 * Math.PI)), s = 0.96;
  return <Lit8 rig="edge" id={id} feet={[756, y]} shadow={0} bloom={0.12}><Soldier x={756 + 3 * a} y={y} s={s} flip look={look} rifle={false} tilt={-14} brow={0.8} eye="wide" armF={ik([50, -474 + 34 * a])} armB={ik([50, -474 - 34 * a])} legsCustom={{ F: [[46, -150 + 12 * a], [42, -60 + 20 * a]], B: [[36, -118 - 12 * a], [44, -16 - 20 * a]], off: 0 }} /></Lit8>;
};
/** B: everyone climbs down. He has the rope in his hand, looks back, and goes back. */
const Stay: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const F = F_EDGE + 6, LOOK = 0.86, GO = 2.1, lip: P = [EDGE_X + 4, F_EDGE - 4], k: P = [ANCHOR_X + 34, F_EDGE - 70];
  // he turns, shuts his eyes for a breath, then goes down on his knees and takes the raised hand
  const q = sm((t - LOOK) / 0.16), flip = q > 0.5, nx = q > 0 && q < 1 ? Math.max(0.66, Math.abs(1 - 2 * q)) : 1, go = sm((t - GO) / 0.3), take = sm((t - GO - 0.1) / 0.22), clasp = kick(t, GO + 0.32, 1);
  const st = stepTo({ y: F, lean: 12 }, 560, 608, t, 0.0, 0.42, 26), x = st.x - 72 * sm((t - GO + 0.04) / 0.34), br = Math.sin(t * 9) * (1 - go), shut = t > 1.56 && t < 1.88, hard = sm((t - 1.88) / 0.12);
  const lean = lerp(lerp(14, 5, q) + br, 22, go) + 3 * clasp, base: Legs = { F: [[34, -112], [58, 0]], B: [[-12, -108], [-40, 0]], off: 6 }, legs = mixLegs(t < LOOK + 0.08 ? st.legs : mixLegs(st.legs, base, sm((t - LOOK - 0.08) / 0.14)), KNEEL2, go);
  const w = Math.sin(t * 6), wh: P = [122 + 12 * Math.sin(t * 5 + 1) * (1 - take) + 5 * clasp, -450 + 14 * Math.sin(t * 5 + 2) * (1 - take)], wa = ik(wh), hw: P = [-60 - 1.06 * wa[1][1], F + 34 - 24 * 1.06 - 1.06 * wa[1][0]];
  const hb: Body = { x, y: F, lean, off: legs.off }, rope = reach(hb, [EDGE_X + 4, F_EDGE - 70], 1), hold = reach({ ...hb, flip: true }, hw, 1), hold2 = reach({ ...hb, flip: true }, [hw[0] + 14, hw[1] - 14], 1);
  return <Dutch d={lerp(1, -4, sm((t - LOOK) / 0.6))}><Camera8 x={lerp(650, 440, sm((t - LOOK + 0.05) / 0.55)) - 20 * go} y={lerp(1090, 1035, sm((t - LOOK) / 0.6))} z={1.5 + 0.14 * sm((t - LOOK) / 1.2) + 0.03 * t + 0.12 * go} shake={hits(t, [[0.9, 12], [2.2, 12]], 5) + 1.5} f={f}><SetCliffTop f={f} id="s3bs" />
    <ShellBurst x={70} y={F_EDGE - 30} t={t - 0.9} s={1.2} seed={7} /><ShellBurst x={330} y={F_EDGE - 20} t={t - 2.2} s={0.9} seed={9} />{([[0.3, 625], [1.2, 600], [1.75, 640], [2.5, 610]] as const).map(([a, y]) => <Tracer key={a} a={[-200, y]} b={[1250, y - 30]} k={(t - a) / 0.2} />)}
    <RopeHitch x={k[0]} y={k[1]} half={36} /><Rope pts={[k, [420, F_EDGE - 34], lip, [EDGE_X + 16, F_EDGE + 14], [EDGE_X + 18 + 4 * Math.sin(t * 5), 1960]]} />
    <Climber id="s3c1" t={t} y0={1500} look={SOLDIERS[0]} /><Climber id="s3c2" t={t + 0.3} y0={1960} look={SOLDIERS[2]} />
    <Lit8 rig="edge" id="s3w2" feet={[300, F]} shadow={0} bloom={0.1}><FlatR x={-60} y={F - 14} s={0.86}><Stick x={0} y={0} look={SOLDIERS[1]} hairD={HELMET} eye="soft" brow={1} tilt={14 + 3 * w} armF={ik([140 + 10 * w, -420 + 12 * w])} /></FlatR></Lit8>
    <Lit8 rig="edge" id="s3w" feet={[150, F]} shadow={0} bloom={0.14}><FlatR x={-60} y={F + 34} s={1.06}><Stick x={0} y={0} look={{ ...SOLDIERS[2], hair: "#eceff1" }} hairD={HEAD_WRAP} eye="soft" brow={1} tilt={12 - 3 * w} armF={wa} /><LimbWrap a={[6, -330]} b={[6, -276]} w={44} /></FlatR></Lit8>
    <Contact x={x} y={F + 4} w={120} o={0.5} /><Lit8 rig="edge" id="s3bh" feet={[x, F]} shadow={0} bloom={0.42}><g transform={`translate(${x} 0) scale(${nx} 1) translate(${-x} 0)`}><Medic x={x} y={F} flip={flip} dirt={0.7} brow={lerp(1, 0.25, hard)} eye={shut ? "shut" : t < LOOK ? "down" : hard > 0.5 ? "open" : "wide"} tilt={lerp(lerp(14, 8, q), 12, go)} lean={lean} swing={-lean + 14 * clasp} legsCustom={legs} footAngleF={70 * go} footAngleB={70 * go} armF={la(la(ik([20, -214]), rope, sm((t - 0.3) / 0.25)), flip ? la(la(ik([30, -222]), ik([74, -262]), sm((t - 1.05) / 0.3)), hold, take) : rope, q)} armB={la(ik([-10, -214]), hold2, take)} /></g></Lit8><EdgeLight8 f={f} /></Camera8></Dutch>;
};
/** C: the first man goes down. He prays. Counter 1. */
const Prayer: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const k = c01((t - 0.3) / 0.12), p = 0.75 + 0.25 * k + 0.05 * Math.sin(Math.PI * k), c = t - 2.15, pop = c < 0 ? 0 : 1 + 0.45 * Math.exp(-c * 9) * Math.cos(c * 14);
  return <g><Dutch d={3}><Camera8 x={575} y={930} z={2.03 + 0.02 * t} f={f}><RopeTest t={0.1 + 0.655 * t} f={f} bl={0} eye={t < 0.22 || t > 2.5 ? "open" : "shut"} /></Camera8></Dutch>
    {t > 0.3 && <g transform={`translate(330 545) scale(${p}) translate(-330 -545)`} opacity={k}><Bubble x={40} y={240} w={600} lines={["One more, God.", "Just one more."]} tail={[330, 545]} fs={72} /></g>}
    {c > 0 && <g transform={`translate(310 30) translate(540 330) scale(${pop}) translate(-540 -330)`}><Counter8 n={1} s={0.9} o={c01(c / 0.06)} /></g>}</g>;
};
export const D8S3_FRAMES = 563;
export const Day08Scene3: React.FC = () => {
  const f = useCurrentFrame(), t = (f + 0.001) / 60;
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    {t < 2.9 ? <GoToHim t={t} f={f} /> : t < 5.8 ? <Stay t={t - 2.9} f={f} /> : <Prayer t={t - 5.8} f={f} />}
    {t < 0.3 && <rect width={W} height={H} fill="#fff6e4" opacity={1 - sm(t / 0.3)} />}
  </svg></AbsoluteFill>;
};

/* ---------- scene 5: the captain (37-45 s of the film), four shots ---------- */
/** A: "Leave me." He does not answer: he ties the rope round him and pulls. */
const LeaveMe: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const KX = 438, CX = 640, g = c01(t / 0.42), x = lerp(40, KX, 1 - (1 - g) * (1 - g)), r = runCycle((x - 40) / (runStride(0.9) * 1), 0.9), kn = sm((t - 0.2) / 0.26);
  const push = sm((t - 0.62) / 0.16) * (1 - sm((t - 1.5) / 0.3)), tie = sm((t - 1.56) / 0.26), tight = kick(t, 1.98, 1, 8, 18), loop = c01((t - 1.72) / 0.2), pull = sm((t - 2.2) / 0.22);
  const cl = -12 + 16 * push + 5 * tight + 20 * pull, cap: Body = { x: CX - 26 * pull, y: F, flip: true, lean: cl, off: 190 }, lp = toWorld(cap, [30, -332]), lp2 = toWorld(cap, [-18, -326]);
  const lean = lerp(lerp(lerp(r.lean + 18, 12, kn), 23, tie) - 8 * push, -8, pull) - 4 * tight, legs = mixLegs(r.legs, KNEEL2, kn), h: Body = { x, y: F, lean, off: legs.off };
  const chest = toWorld(h, [30, -322]), knee: P = [CX - 66, F - 104], gr0: P = [lerp(lp[0], lp[0] - 74, pull), lerp(lp[1], lp[1] - 22, pull)], grip = toWorld(h, reach(h, gr0, 1)[1]), sh = t > 1.28 && t < 1.5, hard = sm((t - 1.5) / 0.14), br = Math.sin(t * 8);
  return <g><Camera8 x={lerp(500, 520, sm(t / 1.2))} y={1392} z={1.66 + 0.16 * sm((t - 0.5) / 1.4) + 0.05 * t} shake={1 + hits(t, [[2.2, 8]], 6)} f={f}><SetBattlefield f={f} id="s5as" /><ShellBurst x={960} y={F_FIELD - 50} t={t - 0.3} s={0.8} seed={9} /><Tracer a={[1200, 1150]} b={[-200, 1130]} k={(t - 1.1) / 0.2} /><Tracer a={[1200, 1185]} b={[-200, 1160]} k={(t - 2.3) / 0.2} />
    <Lit8 rig="field" id="s5ac" feet={[CX, F]} bloom={0.16}><CaptainDown x={cap.x} y={F} flip eye={t > 1.9 && t < 2.35 ? "wide" : "soft"} brow={1} lean={cl + 0.8 * br} tilt={lerp(6, -6, push) - 6 * tight + 10 * pull} armF={la(ik([40, -250]), reach(cap, chest, 1), push)} armB={ik([-56, -226], -1)} holdM={loop > 0 ? <g opacity={c01(loop * 3)}><ChestLoop blood={0.6} /></g> : undefined} /></Lit8>
    <Lit8 rig="field" id="s5ah" feet={[x, F]} bloom={0.38}><Medic x={x} y={F} dirt={1} blood={1} f={12} brow={lerp(1, 0.3, hard)} eye={sh ? "shut" : pull > 0.3 ? "shut" : t < 0.6 ? "wide" : "open"} lean={lean} tilt={lerp(4, 10, kn) - 6 * push - 10 * pull + 0.8 * br} swing={-lean + 12 * (1 - kn) * Math.sin(t * 13)} legsCustom={legs} footAngleF={70 * kn} footAngleB={70 * kn} armF={la(la(r.armF, reach(h, knee, 1), kn), reach(h, grip, 1), tie)} armB={la(la(r.armB, reach(h, [knee[0] + 14, knee[1] + 16], 1), kn), reach(h, pull > 0 ? [grip[0] + 24, grip[1] + 8] : lp2, 1), tie)} /></Lit8>
    {loop >= 1 && <Rope pts={[lp, [(lp[0] + grip[0]) / 2, (lp[1] + grip[1]) / 2 + 10 * (1 - pull)], grip, [grip[0] - 22, grip[1] + 60], [grip[0] - 6, grip[1] + 130]]} blood={0.8} />}{tie > 0.9 && <Fist p={grip} blood={1} f={f} />}<FieldLight8 f={f} /></Camera8>
    {(() => { const k = c01((t - 0.7) / 0.12), p = 0.75 + 0.25 * k + 0.05 * Math.sin(Math.PI * k); return k > 0 ? <g transform={`translate(770 880) scale(${p}) translate(-770 -880)`} opacity={k * (1 - sm((t - 2.15) / 0.2))}><Bubble x={560} y={540} w={470} lines={["Leave me."]} tail={[800, 845]} fs={80} /></g> : null; })()}</g>;
};
/** C: both go over the edge on one rope and slide */
const Slide8: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const jerk = kick(t, 0.2, 1, 7, 20), y = 1628 + 70 * sm(t / 0.2) + 780 * Math.pow(Math.max(0, t - 0.3) / 0.9, 1.7) + 8 * jerk, sw = 5 * Math.sin(t * 9), rx = EDGE_X + 18, hx = rx + 52 + sw, cx = hx + 78;
  const h: Body = { x: hx, y, flip: true, lean: -4 + 6 * jerk }, c: Body = { x: cx, y: y + 6, flip: true, lean: 4 + 5 * jerk }, leg: Arm = [[24, -110], [10 + sw, -6]], ap: P[] = [[cx - 6, y - 356], [hx + 8, y - 318], [hx - 34, y - 338]], d = `M${ap.map((p) => p.join(",")).join(" L")}`;
  return <g><Dutch d={-4}><Camera8 x={640} y={1180 + 0.62 * (y - 1628)} z={1.5 + 0.1 * t} shake={hits(t, [[0.04, 26], [0.2, 10]], 6) + 5 * sm((t - 0.4) / 0.3)} f={f}><SetCliffTop f={f} id="s5cs" /><ShellBurst x={420} y={F_EDGE - 6} t={t + 0.06} s={1.6} seed={10} /><RopeHitch x={ANCHOR_X + 34} y={F_EDGE - 70} half={36} /><Rope pts={[[ANCHOR_X + 34, F_EDGE - 70], [EDGE_X + 4, F_EDGE - 4], [rx, F_EDGE + 14], [rx + 0.6 * sw, 1960]]} blood={1} u0={0.34} u1={c01(0.4 + 0.5 * (y - 1628) / 700)} />
    <Lit8 rig="edge" id="s5cc" feet={[cx, y]} shadow={0} bloom={0.14}><Soldier x={cx} y={y + 6} flip look={CAPTAIN} bars rifle={false} eye="shut" brow={0.9} lean={c.lean} tilt={4} armF={reach(c, [hx - 24, y - 350], -1)} armB={reach(c, [hx - 20, y - 330], -1)} legsCustom={{ F: leg, B: leg, off: 0 }} footAngleF={24} footAngleB={24} /><g transform={`translate(${cx} ${y + 6}) scale(-1 1)`}><LegEnd a={[-4, -206]} b={[-14, -112]} col={CAPTAIN.bottom} /></g></Lit8>
    <Lit8 rig="edge" id="s5ch" feet={[hx, y]} shadow={0} bloom={0.36}><Medic x={hx} y={y} flip dirt={1} brow={1} eye="shut" lean={h.lean} tilt={-8} bag={false} armF={reach(h, [rx, y - 500], 1)} armB={reach(h, [rx, y - 450], 1)} legsCustom={{ F: [[42, -130], [44, -30]], B: [[30, -112], [44, -8]], off: 0 }} footAngleF={-10} /></Lit8>
    <path d={d} fill="none" stroke="#121416" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={CAPTAIN.top} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /><circle cx={hx - 36} cy={y - 339} r={12} fill={CAPTAIN.skin} stroke="#121416" strokeWidth={3.5} />
    <Fist p={[rx, y - 500]} blood={1} f={6} /><Fist p={[rx, y - 450]} blood={1} f={20} /><DirtRain u={t + 0.2} x0={560} x1={860} y={1900} seed={4} n={40} /><EdgeLight8 f={f} /></Camera8></Dutch><Flash u={t - 0.02} o={0.5} /></g>;
};
/** D: they hit the ground together. Counter 75. */
const Landed: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const G = F_BASE + 92, HIT = 0.26, fall = c01(t / HIT), up = -900 * (1 - fall * fall), v = Math.max(0, t - HIT), b = t > HIT ? 34 * Math.exp(-v * 8) * Math.abs(Math.sin(v * 15)) : 0, rot = 26 * (1 - fall), br = v > 0.35 ? Math.sin(v * 11) : 0, c = t - 0.86, pop = c < 0 ? 0 : 1 + 0.45 * Math.exp(-c * 9) * Math.cos(c * 14), s = 0.98, leg: Arm = [[16, -108], [8, -4]];
  return <g><Dutch d={lerp(-4, 0, sm(v / 0.5))}><Camera8 x={555} y={1500} z={1.5 + 0.1 * t} shake={hits(t, [[HIT, 34]], 6)} f={f}><SetCliffBottom f={f} id="s5ds" />
    <ellipse cx={850} cy={G - 36} rx={250} ry={15} fill="#000" opacity={0.42 * fall} /><ellipse cx={270} cy={G + 28} rx={250} ry={16} fill="#000" opacity={0.45 * fall} />
    <Lit8 rig="base" id="s5dc" feet={[820, G - 44]} shadow={0} bloom={0.16}><g transform={`translate(1072 ${G - 44 - 24 * s + up - b * 0.8}) rotate(${-90 + rot}) scale(${s})`}><Soldier x={0} y={0} look={CAPTAIN} bars rifle={false} eye={v > 0.75 ? "soft" : "shut"} brow={0.9} tilt={-10 + 1.5 * br} armF={ik([lerp(90, 40, fall) + 3 * br, -270])} armB={ik([-8, -214])} legsCustom={{ F: leg, B: leg, off: 0 }} footAngleF={10} footAngleB={10} /><LegEnd a={[2, -206]} b={[8, -112]} col={CAPTAIN.bottom} /></g></Lit8>
    <Lit8 rig="base" id="s5dh" feet={[260, G + 20]} shadow={0} bloom={0.42}><g transform={`translate(36 ${G + 20 - 24 + up - b}) rotate(${90 - rot}) scale(-1 1)`}><Medic x={0} y={0} bag={false} dirt={1} blood={1} f={9} eye={v > 0.5 ? "wide" : "shut"} brow={1} tilt={-10 + 2 * br} armF={la(ik([120, -420]), ik([34 + 4 * br, -280]), sm(v / 0.3))} armB={ik([-10, -230])} legsCustom={{ F: [[26, -112], [6, -10]], B: [[4, -108], [-4, 0]], off: 0 }} /></g></Lit8>
    {v > 0 && v < 1 && [-1, -0.5, 0, 0.5, 1].map((k) => <ellipse key={k} cx={545 + k * (210 + 340 * v)} cy={G + 6 - 70 * v} rx={80 + 130 * v} ry={26 + 60 * v} fill="#8b8f92" opacity={0.6 * (1 - v)} style={{ filter: "blur(16px)" }} />)}<BaseLight8 /></Camera8></Dutch>
    {c > 0 && <g transform={`translate(540 330) scale(${pop}) translate(-540 -330)`}><Counter8 n={75} o={c01(c / 0.06)} /></g>}</g>;
};
/** the middle of "Leave me." runs slower (7 beats instead of 2.6 s) */
const LM = 3.281, warpLM = (t: number) => t - (LM - 2.6) * sm((t - 0.8) / 1.6);
export const D8S5_FRAMES = 521;
export const Day08Scene5: React.FC = () => {
  const f = useCurrentFrame(), t = (f + 0.001) / 60;
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    {t < LM ? <LeaveMe t={warpLM(t)} f={f} /> : t < LM + 2.8 ? <FireTest t={t - LM + 1.1} f={f} /> : t < LM + 3.95 ? <Slide8 t={t - LM - 2.8} f={f} /> : <Landed t={t - LM - 3.95} f={f} />}
  </svg></AbsoluteFill>;
};

/* ---------- scene 6: the ending (45-50.5 s of the film), one slow shot from the hands to the whole crowd ---------- */
const CROWD = [[330, -14, 0, 0.78, 2.15], [845, -10, 1, 0.79, 2.4], [455, -30, 1, 0.76, 2.6], [720, -28, 0, 0.77, 2.78], [590, -34, 2, 0.76, 2.94], [985, 100, 1, 0.98, 3.08], [66, 50, 2, 0.9, 3.2]] as const;
/** a man getting up off the ground at t0 and bowing his head */
const Riser: React.FC<{ id: string; t: number; t0: number; x: number; y: number; s: number; look: typeof BIG8; kind: number; big?: boolean }> = ({ id, t, t0, x, y, s, look, kind, big }) => {
  const k = sm((t - t0) / 0.75), bow = sm((t - t0 - 0.8) / 0.5), flip = x > 540, st = stepTo({ y, s, flip }, x, x, 9, 0, 1, 16).legs, push = Math.sin(Math.PI * c01((t - t0) / 0.75)), kn = sm((t - t0) / 0.36) * (1 - sm((t - t0 - 0.3) / 0.4)), legs = mixLegs(mixLegs(SIT, KNEEL2, sm((t - t0) / 0.34)), st, sm((t - t0 - 0.28) / 0.5)), lean = lerp(16, 0, k) + 16 * push, tilt = lerp(22, big ? 14 : 10, bow) - 14 * k * (1 - bow);
  const wrap = kind === 0, arm = ik([lerp(44, 8, k) + 24 * push, lerp(-262, -212, k)]), p = { x, y, s, flip, lean, tilt, legsCustom: legs, footAngleF: 70 * kn, footAngleB: 70 * kn, armF: arm, armB: ik([lerp(30, -4, k), lerp(-256, -212, k)]), eye: "soft" as const, brow: big ? 0.9 : 0.6 };
  return <Lit8 rig="base" id={id} feet={[x, y]} bloom={0.12} shadow={0.25}>{big ? <Soldier {...p} look={look} stache rifle={false} /> : <g><Stick {...p} look={{ ...look, hair: wrap ? "#eceff1" : "#4b5156" }} hairD={wrap ? HEAD_WRAP : HELMET} />{kind === 1 && k > 0.98 && <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><LimbWrap a={[5, -168]} b={[6, -112]} /></g>}</g>}</Lit8>;
};
export const D8S6_FRAMES = 336;
export const Day08Scene6: React.FC = () => {
  const f = useCurrentFrame(), t = f / 60, G = F_BASE + 80, GH = G + 8, M: P = [585, G - 84];
  const take = sm((t - 0.45) / 0.5), cover = sm((t - 1.05) / 0.45), up = sm((t - 1.35) / 0.5), see = sm((t - 2.7) / 0.5), br = Math.sin(t * 4.2), sh = (1 - cover) * (Math.sin(t * 41) + 0.6 * Math.sin(t * 67));
  const cap: Body = { x: 430, y: G, lean: 14 + 0.5 * br, off: 190 }, h: Body = { x: 740, y: GH, flip: true, lean: 14 + 0.6 * br, off: SIT.off };
  const hp: P = [lerp(622, M[0] + 7, take) + 1.5 * sh, lerp(G - 70, M[1], take) + 1.3 * Math.cos(t * 47) * (1 - cover)], hp2: P = [lerp(652, 640, cover) + 1.5 * sh, G - 62], cp: P = [lerp(486, M[0] - 6, take), lerp(G - 44, M[1] + 8, take)], cp2: P = [lerp(470, M[0] + 8, cover), lerp(G - 70, M[1] - 13, cover)];
  const out1 = sm((t - 0.9) / 0.9), out2 = sm((t - 1.9) / 1.7), z = 3.3 * Math.pow(1.95 / 3.3, out1) * Math.pow(1.04 / 1.95, out2) - 0.004 * t, blur = 6 * (1 - sm((t - 1.5) / 0.9)), txt = sm((t - 3.35) / 0.5), black = sm((t - 4.95) / 0.45);
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Camera8 x={lerp(588, 540, out2)} y={lerp(lerp(G - 110, 1520, out1), 960, out2)} z={z} f={f}><SetCliffBottom f={f} id="s6" />
      <g style={blur > 0.1 ? { filter: `blur(${blur}px) brightness(${1 - 0.05 * blur})` } : undefined}>{CROWD.map(([x, dy, l, s, t0], i) => <Riser key={i} id={`s6m${i}`} t={t} t0={t0} x={x} y={F_BASE + dy} s={s} look={SOLDIERS[l]} kind={i % 3} />)}
      <Riser id="s6big" t={t} t0={3.3} x={205} y={F_BASE + 110} s={1.08} look={BIG8} kind={2} big /></g>
      <Lit8 rig="base" id="s6c" feet={[430, G]} bloom={0.2}><CaptainDown x={430} y={G} brow={0.9} lean={cap.lean} tilt={lerp(10, -6, up) + 0.5 * br} eye="soft" armF={reach(cap, cp, 1)} armB={reach(cap, cp2, -1)} /></Lit8>
      <Lit8 rig="base" id="s6h" feet={[740, GH]} bloom={0.44}><Medic x={740} y={GH} flip brow={1} eye={up < 0.5 ? "down" : "soft"} tilt={lerp(lerp(22, -4, up), -14, see) + 0.6 * br} lean={h.lean} dirt={1} blood={0.95} f={f} legsCustom={SIT} armF={reach(h, hp, 1)} armB={reach(h, hp2, 1)} /></Lit8>
      <Fist p={hp} blood={1} f={f} />{cover > 0.5 && <circle cx={cp2[0]} cy={cp2[1]} r={12} fill={CAPTAIN.skin} stroke="#121416" strokeWidth={3.5} />}<BaseLight8 /></Camera8>
    <rect width={W} height={H} fill="#07090b" opacity={black} />
    <text x={540} y={560 + 14 * (1 - txt)} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={78} fill="#ffffff" stroke="#121416" strokeWidth={12} style={{ paintOrder: "stroke" }} opacity={txt * (1 - sm((t - 5.3) / 0.28))}>He never fired a shot.</text>
  </svg></AbsoluteFill>;
};

/* ---------- scene 4: the rescues (24-37 s of the film), cut to the beat ---------- */
/** seconds per beat: set this from the song. Cuts are counted in beats. */
const BEAT = 0.46875; // ELECTROSOULS, 128 BPM
const CUTS4 = [0, 4, 8, 12, 16, 20, 21, 22, 23, 28], SAVED4 = [3, 9, 20, 41, 60, 63, 67, 71, 74];
/** running with a man over the shoulder */
const Carry8: React.FC<{ t: number; f: number; id: string; look?: typeof BIG8; x0?: number }> = ({ t, f, id, look = SOLDIERS[0], x0 = 250 }) => {
  const V = 330, s = 1, r = runCycle((V * t) / runStride(0.6), 0.6), x = x0 + V * t, b: Body = { x, y: F, s, lean: r.lean + 18, off: r.legs.off + 10 }, sh = toWorld(b, [0, -376]), bob = Math.sin(((V * t) / runStride(0.6)) * 4 * Math.PI), mx = sh[0] - 12, my = sh[1] + 194, mb: Body = { x: mx, y: my, lean: -128 + 3 * bob }, ms = toWorld(mb, [0, -368]);
  const g1: P = [sh[0] + 92, sh[1] + 78], g2: P = [sh[0] + 70, sh[1] + 96];
  return <Camera8 x={x + 50} y={1335} z={1.66 + 0.08 * t} shake={3 + 2 * Math.abs(bob) + hits(t, [[0.55, 20], [1.45, 16]], 5)} f={f}><SetBattlefield f={f} id={`${id}s`} /><ShellBurst x={x0 - 60} y={F_FIELD - 10} t={t - 0.1} s={1.2} seed={7} /><ShellBurst x={x0 + 560} y={F_FIELD - 24} t={t - 0.55} s={1.35} seed={5} /><ShellBurst x={x0 + 120} y={F_FIELD - 20} t={t - 1.45} s={1.2} seed={11} />
    {([[0.1, 1180], [0.45, 1400], [0.8, 1160], [1.2, 1390], [1.6, 1190]] as const).map(([a, y]) => <Tracer key={a} a={[1200, y]} b={[-200, y + 24]} k={(t - a) / 0.16} />)}
    <Lit8 rig="field" id={`${id}h`} feet={[x, F]} bloom={0.36}><Medic x={x} y={F} lean={b.lean} tilt={-16} brow={1} eye={Math.abs(t - 0.62) < 0.1 ? "shut" : "open"} dirt={0.9} blood={0.6} f={f} swing={-(b.lean ?? 0) + 13 * bob} legsCustom={{ ...r.legs, off: r.legs.off + 10 }} footRoll armF={reach(b, g1, 1)} armB={reach(b, g2, 1)} /></Lit8>
    <Lit8 rig="field" id={`${id}m`} feet={[x, F]} shadow={0} bloom={0.12}><Stick x={mx} y={my} look={look} eye="shut" brow={0.8} lean={mb.lean} tilt={-16 - 4 * bob} armF={reach(mb, [ms[0] + 14 - 10 * bob, ms[1] + 152], 1)} armB={reach(mb, [ms[0] + 36 - 12 * bob, ms[1] + 146], 1)} legsCustom={{ F: [[88, -176], [104 + 6 * bob, -72]], B: [[82, -184], [84 + 8 * bob, -80]], off: 0 }} footAngleF={30} footAngleB={30} /></Lit8><Fist p={g1} blood={0.7} f={f} />
    <DirtRain u={t - 0.55} x0={x0 + 260} x1={x0 + 760} y={F + 10} seed={5} n={40} /><FieldLight8 f={f} /></Camera8>;
};
/** the big one from the flashback: he sees who is saving him */
const BigSaved: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const FE = F_EDGE + 6, tug = kick(t, 0.5, 1, 7, 18) + 0.8 * kick(t, 1.0, 1, 7, 18), pat = sm((t - 1.3) / 0.2), look = sm((t - 0.15) / 0.25), br = Math.sin(t * 7), bs = BIG_S * 0.96;
  const big: Body = { x: 330, y: FE, s: bs, lean: -8 + 3 * tug + 0.7 * br, off: 190 }, h: Body = { x: 496, y: FE, flip: true, lean: 18 - 5 * tug + 6 * pat, off: 80 }, loop = toWorld(big, [24, -322]), shd = toWorld(big, [10, -372]);
  return <Dutch d={-3}><Camera8 x={440} y={1010} z={1.8 + 0.12 * t} shake={1.5 + hits(t, [[0.5, 6], [1.0, 6]], 8)} f={f}><SetCliffTop f={f} id="s4ds" /><ShellBurst x={60} y={F_EDGE - 30} t={t - 0.7} s={1.1} seed={7} /><RopeHitch x={ANCHOR_X + 34} y={F_EDGE - 70} half={36} /><Rope pts={[[ANCHOR_X + 34, F_EDGE - 70], [250, F_EDGE - 40], toWorld(big, [-28, -330])]} blood={0.6} u0={0.3} />
    <Contact x={370} y={FE + 4} w={170} o={0.5} /><Lit8 rig="edge" id="s4dg" feet={[330, FE]} shadow={0} bloom={0.14}><Soldier x={330} y={FE} s={bs} look={BIG8} stache rifle={false} eye={look < 0.4 ? "down" : "wide"} brow={1} lean={big.lean} tilt={lerp(16, -6, look)} legsCustom={SIT} armF={[[10, -290], [40, -230]]} armB={[[-30, -290], [-62, -206]]} holdM={<ChestLoop blood={0.7} />} /></Lit8>
    <Contact x={496} y={FE + 4} w={150} o={0.5} /><Lit8 rig="edge" id="s4dh" feet={[496, FE]} shadow={0} bloom={0.4}><Medic x={496} y={FE} flip dirt={1} blood={0.75} f={f} brow={0.5} eye={t > 1.5 && t < 1.62 ? "shut" : "soft"} lean={h.lean} tilt={-6 + 5 * tug} legsCustom={KNEEL2} footAngleF={70} footAngleB={70} armF={la(reach(h, [loop[0] + 10 + 14 * tug, loop[1] + 4], 1), reach(h, shd, 1), pat)} armB={reach(h, [loop[0] + 14 + 14 * tug, loop[1] - 12], 1)} /></Lit8><EdgeLight8 f={f} /></Camera8></Dutch>;
};
/** crawling under fire, a man on a strap behind him */
const Crawl8: React.FC<{ t: number; f: number; id: string }> = ({ t, f, id }) => {
  const n = t / 0.62, D = 78, X = D * (n - 0.1 * Math.sin(2 * Math.PI * n)), x = 470 + X, pr = prone(9999, 0, 10 * Math.sin(Math.PI * 2 * n)), strain = 0.5 + 0.5 * Math.sin(2 * Math.PI * n), lean = 80 - 3 * strain, b: Body = { x, y: F, lean, off: pr.off };
  const hand = (sh: number, base: number): P => { const u = (((n + sh) % 1) + 1) % 1, rel = u < 0.6 ? 40 - D * u : lerp(40 - D * 0.6, 40, sm((u - 0.6) / 0.4)), up = u < 0.6 ? 0 : 30 * Math.sin((Math.PI * (u - 0.6)) / 0.4); return [x + base + rel, F - 12 - up]; };
  const hF = hand(0, 232), hB = hand(0.5, 196), wx = X * 1 - 4 * Math.sin(2 * Math.PI * n + 1);
  return <Dutch d={3}><Camera8 x={570 + X} y={1400} z={1.5 + 0.05 * t} shake={4 + hits(t, [[0.3, 22], [1.3, 18]], 5)} f={f}><SetBattlefield f={f} id={`${id}s`} /><ShellBurst x={930} y={F_FIELD} t={t - 0.3} s={1.35} seed={6} /><ShellBurst x={240} y={F_FIELD - 20} t={t - 1.3} s={1.2} seed={9} />
    {Array.from({ length: 14 }).map((_, i) => <Tracer key={i} a={[1200, 1290 + ((i * 67) % 170)]} b={[-200, 1300 + ((i * 67) % 170)]} k={(t - i * 0.15) / 0.17} />)}
    <path d={`M${x - 10},${F - 40} L${210 + wx},${F - 34}`} stroke="#121416" strokeWidth={13} /><path d={`M${x - 10},${F - 40} L${210 + wx},${F - 34}`} stroke="#8d9297" strokeWidth={7} />
    <Lit8 rig="field" id={`${id}w`} feet={[80 + wx, F]} shadow={0} bloom={0.1}><FlatR x={-230 + wx} y={F + 6}><Stick x={0} y={0} look={SOLDIERS[1]} hairD={HELMET} eye="shut" brow={0.8} tilt={3 * strain} armF={[[16, -300], [22, -240]]} /></FlatR></Lit8>
    <Contact x={x + 40} y={F + 4} w={330} o={0.4} /><Lit8 rig="field" id={`${id}h`} feet={[x, F]} shadow={0} bloom={0.36}><Medic x={x} y={F} lean={lean} tilt={-34 + 8 * strain} brow={1} eye={strain > 0.8 ? "shut" : "open"} dirt={1} blood={0.85} f={f} swing={-60 + 6 * strain} legsCustom={pr} footAngleF={78} footAngleB={78} armF={reach(b, hF, -1)} armB={reach(b, hB, -1)} /></Lit8>
    <Spurt x={820 + X * 0.3} y={F + 30} u={t - 0.5} /><Spurt x={520} y={F + 34} u={t - 0.9} /><Spurt x={760} y={F + 36} u={t - 1.5} /><DirtRain u={t - 0.3} x0={500} x1={1080} y={F + 20} seed={8} n={60} /><FieldLight8 f={f} /></Camera8></Dutch>;
};
const Close: React.FC<{ z: number; x: number; y: number; children: React.ReactNode }> = ({ z, x, y, children }) => <g transform={`translate(540 960) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
export const D8S4_FRAMES = 787;
export const Day08Scene4: React.FC = () => {
  const f = useCurrentFrame(), t = (f + 0.001) / 60, beat = t / BEAT, i = Math.max(0, CUTS4.findIndex((c) => beat < c) - 1), u = t - CUTS4[i] * BEAT, prev = i ? SAVED4[i - 1] : 1;
  const late = i === 8 ? 2 * BEAT : 0, cu = u - late, n = Math.round(lerp(prev, SAVED4[i], c01(cu / 0.28))), pop = 1 + (cu > 0 ? 0.28 * Math.exp(-cu * 9) * Math.cos(cu * 14) : 0), ph = (beat % 1) * BEAT, pulse = 1 + 0.014 * Math.exp(-ph * 9), hands = sm((u - 0.8) / 0.6);
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <g transform={`translate(540 960) scale(${pulse}) translate(-540 -960)`}>
      {i === 0 ? <DragTest t={1.081 + u} f={f} /> : i === 1 ? <Dutch d={-4}><Carry8 id="s4b" t={0.081 + u} f={f} /></Dutch> : i === 2 ? <Camera8 x={640} y={1150} z={1.5 + 0.08 * u} f={f}><RopeTest t={0.5 + u} f={f} bl={0.4} /></Camera8> : i === 3 ? <BigSaved t={u / 0.9375} f={f} /> : i === 4 ? <Crawl8 id="s4e" t={u - 0.169} f={f} />
        : i === 5 ? <Dutch d={5}><Close z={1.35} x={540} y={900}><Carry8 id="s4f" t={0.55 + u} f={f} look={SOLDIERS[1]} x0={160} /></Close></Dutch> : i === 6 ? <Dutch d={-5}><Close z={1.35} x={480} y={1040}><DragTest t={4.0 + u} f={f} blood={0.8} /></Close></Dutch> : i === 7 ? <Close z={1.3} x={640} y={1020}><Crawl8 id="s4g" t={1.28 + u} f={f} /></Close>
        : <Camera8 x={lerp(548, 560, hands)} y={lerp(985, 900, hands)} z={lerp(3.1 + 0.2 * u, 2.15, hands)} shake={hits(u, [[BEAT, 22]], 5)} f={f}><RopeTest t={2.45 - BEAT + u} f={f} bl={lerp(0.6, 1, c01((u - BEAT) / 0.3))} /></Camera8>}
    </g>
    {i > 0 && <Flash u={u} o={i > 4 ? 0.4 : 0.28} />}
    <g transform={`translate(${i === 8 ? 260 : 0} 0) translate(540 330) scale(${pop}) translate(-540 -330)`}><Counter8 n={n} /></g>
  </svg></AbsoluteFill>;
};
