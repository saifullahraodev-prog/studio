// Day 8 ("ONE MORE") scenes, 60 fps. Scene 1 (0-4 s): he runs with the others, a shell drops a man behind him, "MEDIC!",
// he skids, turns and runs back alone against the stream. Freeze, grey, white flash into the flashback.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bubble, H, Past, W } from "./kit";
import { Stick } from "./day01-cast";
import { runCycle, runStride } from "./day04-cast";
import { mixLegs } from "./crawl";
import { BLOOD, HELMET, RifleH, ShellBurst, SignForm, Tracer } from "./day08-props";
import { BIG8, DOSS, DOSS_CIVIL, HOLD_B, HOLD_F, Legs, Lit8, Medic, OFFICER, SHORT8, SOLDIERS, Soldier, THIN8 } from "./day08-cast";
import { BarracksLight8, DrillLight8, F_BARR, F_DRILL, F_FIELD, F_SIGN, FieldLight8, SetBarracks, SetBattlefield, SetDrill, SetSignup, SignLight8 } from "./day08-sets";
import { Body, Camera8, DirtRain, Faller, Flash, hits, reach, Spurt, stand, toWorld } from "./day08-motion";
import { Dutch, FlatR, OFF_CAP } from "./day08-board";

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

/* ---------- scene 1 ---------- */
export const D8S1_FRAMES = 240;
const T_HIT = 0.3, T_STOP = 1.12, T_TURN = 1.74, T_GO = 2.42, T_FRZ = 3.3, V1 = 520, V2 = 640, HS = 1.04;
const SKID: Legs = { F: [[62, -140], [94, -38]], B: [[34, -118], [-28, -32]], off: 34 }, READY: Legs = { F: [[46, -124], [50, -18]], B: [[-6, -108], [-62, -20]], off: 18 };
const back = (t: number) => { const u = Math.max(0, t - T_GO); return V2 * (u - 0.2 * (1 - Math.exp(-u / 0.2))); };
const heroX = (t: number) => 230 + V1 * Math.min(t, T_STOP) + (t > T_STOP ? 78 * (1 - Math.exp(-(t - T_STOP) * 6.6)) : 0) - back(t);
export const Day08Scene1: React.FC = () => {
  const f0 = useCurrentFrame(), t0 = f0 / 60, t = Math.min(t0, T_FRZ), f = t * 60, stride = runStride(0.9) * HS, x = heroX(t);
  const u = t - T_STOP, skid = sm(u / 0.16), ready = sm((t - T_TURN + 0.18) / 0.26), go = sm((t - T_GO) / 0.2);
  const r1 = runCycle((V1 * Math.min(t, T_STOP) + 60 * c01(u / 0.16)) / stride, 0.9), r2 = runCycle(back(t) / stride + 0.36, 0.9);
  const legs = mixLegs(mixLegs(mixLegs(r1.legs, SKID, skid), READY, ready), r2.legs, go);
  const breath = Math.sin(t * 13) * (1 - go) * skid;
  const lean = lerp(lerp(lerp(r1.lean + 10, -15, skid), 6, ready), r2.lean + 13, go) + breath * 0.8, tilt = lerp(lerp(lerp(-10, 14, skid), -4, ready), -12, go);
  const aF = la(la(la(r1.armF, [[58, -340], [118, -384]], skid), [[30, -296], [62, -236]], ready), r2.armF, go), aB = la(la(la(r1.armB, [[-52, -330], [-104, -372]], skid), [[-22, -294], [-8, -222]], ready), r2.armB, go);
  // the turn: he narrows and opens the other way in 0.16 s, head first
  const q = sm((t - T_TURN) / 0.16), flip = q > 0.5, nx = t > T_TURN && q < 1 ? Math.max(0.66, Math.abs(1 - 2 * q)) : 1;
  const wide = t > T_STOP - 0.04;
  const shake = hits(t, [[T_HIT, 20], [1.5, 15], [2.14, 28], [3.06, 12]], 5) + (t < T_STOP || t > T_GO ? 3 : 0);
  const cx = lerp(x + 25 + 60 * sm((t - 0.35) / 0.5), x - 95, sm((t - 1.55) / 0.75)), z = 1.75 + 0.14 * sm((t - T_STOP) / 0.5) - 0.16 * sm((t - T_GO) / 0.7) + (t0 > T_FRZ ? 0.09 * (1 - Math.exp(-(t0 - T_FRZ) * 5)) : 0);
  const g = sm((t0 - T_FRZ) / 0.07), man = t > 1.6;
  const world = <Dutch d={lerp(-4, 3.5, sm((t - 1.6) / 0.9))}><Camera8 x={cx} y={1338} z={z} shake={t0 > T_FRZ ? 0 : shake} f={f}><SetBattlefield f={f} id="s1" />
    <ShellBurst x={130} y={F_FIELD - 16} t={t - T_HIT + 0.04} s={1.35} seed={5} /><ShellBurst x={1030} y={F_FIELD - 30} t={t - 1.5} s={1.1} seed={9} /><ShellBurst x={935} y={F_FIELD + 6} t={t - 2.14} s={1.5} seed={6} /><ShellBurst x={200} y={F_FIELD - 50} t={t - 3.06} s={0.95} seed={11} />
    {([[0.06, 1270, 1300], [0.55, 1210, 1250], [0.9, 1330, 1290], [1.3, 1240, 1280], [1.95, 1300, 1262], [2.35, 1220, 1260], [2.7, 1340, 1310], [3.0, 1250, 1230]] as const).map(([a, y0, y1]) => <Tracer key={a} a={[1180, y0]} b={[-200, y1]} k={(t - a) / 0.17} />)}
    <Runner8 id="r1" t={t} x0={490} v={480} y={F - 58} s={0.88} look={SOLDIERS[0]} ph={0.2} duck={sm((t - 1.5) / 0.1)} /><Runner8 id="r3" t={t} x0={-640} v={420} y={F - 66} s={0.86} look={SOLDIERS[2]} ph={0.6} /><Runner8 id="r4" t={t} x0={-1560} v={440} y={F - 46} s={0.9} look={SOLDIERS[1]} ph={0.1} />
    {!man && <Faller id="fall" t={t} x0={62} y={F - 26} s={0.96} hit={T_HIT} ph={0.3} kind="front" look={SOLDIERS[1]} />}
    {man && (() => { const w = Math.sin(t * 5), s = 0.96; return <Lit8 rig="field" id="man" feet={[200, F]} shadow={0.2} bloom={0.12}><FlatR x={-185} y={F + 4} s={s}><Stick x={0} y={0} look={SOLDIERS[1]} hairD={HELMET} eye="wide" brow={1} tilt={14} armF={[[70 + 3 * w, -402 + 4 * w], [136, -446 + 14 * w]]} /><ellipse cx={8} cy={-140} rx={9} ry={22} fill={BLOOD} /></FlatR></Lit8>; })()}
    <Lit8 rig="field" id="h" feet={[x, F + 4]} bloom={0.36}><g transform={`translate(${x} 0) scale(${nx} 1) translate(${-x} 0)`}><Medic x={x} y={F + 4} s={HS} flip={flip} lean={lean} tilt={tilt} brow={wide ? 1 : 0.6} eye={wide ? "wide" : "open"} dirt={0.4} swing={-lean + 8 + (go > 0 || u < 0 ? 15 : 22 * Math.exp(-Math.max(0, u) * 3)) * Math.sin(t * 13)} legsCustom={legs} footRoll={u < 0 || go > 0.5} footAngleF={u < 0 || go > 0.5 ? undefined : -8 * skid * (1 - ready)} footAngleB={u < 0 || go > 0.5 ? undefined : 14 * skid} armF={aF} armB={aB} /></g></Lit8>
    {u > 0 && u < 0.7 && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={x + 70 - i * 46 - 60 * u} cy={F + 14 - 60 * u - i * 4} rx={26 + 70 * u} ry={14 + 40 * u} fill="#8b8f92" opacity={0.55 * (1 - u / 0.7)} style={{ filter: "blur(9px)" }} />)}
    <Spurt x={700} y={F + 30} u={t - 0.95} /><Spurt x={760} y={F + 26} u={t - 2.02} /><Spurt x={600} y={F + 34} u={t - 2.78} />
    <DirtRain u={t - T_HIT} x0={80} x1={760} y={F + 10} seed={5} n={40} /><DirtRain u={t - 2.14} x0={520} x1={1080} y={F + 10} seed={8} n={50} />
    <Runner8 id="fg" t={t - 1.0} x0={-560} v={900} y={F + 250} s={1.5} look={SOLDIERS[0]} dark /><FieldLight8 f={f} /></Camera8></Dutch>;
  return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    {g > 0 ? <g><defs><filter id="s1g" colorInterpolationFilters="sRGB"><feColorMatrix type="saturate" values={String(lerp(1, 0.06, g))} /><feComponentTransfer><feFuncR type="linear" slope={lerp(1, 0.86, g)} intercept={0.02 * g} /><feFuncG type="linear" slope={lerp(1, 0.92, g)} intercept={0.03 * g} /><feFuncB type="linear" slope={1} intercept={0.07 * g} /></feComponentTransfer></filter></defs><g filter="url(#s1g)">{world}</g></g> : world}
    <Flash u={t0 - T_HIT} o={0.6} /><Flash u={t0 - 1.5} o={0.2} /><Flash u={t0 - 2.14} o={0.5} /><Flash u={t0 - T_FRZ} o={0.55} />
    {t0 > 0.98 && t0 < T_FRZ && (() => { const k = c01((t0 - 0.98) / 0.1), p = 0.7 + 0.3 * k + 0.07 * Math.sin(Math.PI * k), j = 5 * Math.exp(-(t0 - 0.98) * 4) * Math.sin(f * 2.7); return <g transform={`translate(${50 + j} 640) scale(${p}) translate(-50 -640)`} opacity={k}><Bubble x={50} y={330} w={460} lines={["MEDIC!"]} tail={[40, 660]} fs={96} /></g>; })()}
    {t0 > 3.72 && <rect width={W} height={H} fill="#ffffff" opacity={sm((t0 - 3.72) / 0.24)} />}
  </svg></AbsoluteFill>;
};

/* ---------- scene 2: the flashback (4-15 s of the film), five cuts ---------- */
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
  const F = F_BARR + 64, k = sm((t - 0.1) / 0.85), wince = Math.sin(Math.PI * c01((t - 0.5) / 0.5)), lean = lerp(36, 42, k) - 3 * wince, b: Body = { x: 420, y: F, lean }, hx = lerp(560, 636, k), o = 1 - 0.85 * k;
  return <Camera8 x={545 + 12 * t} y={1322} z={2.5 + 0.12 * t} f={f}><Past id="s2f"><SetBarracks f={f} id="s2fs" /><rect x={-50} y={-50} width={1200} height={2050} fill="#dfe8f2" opacity={0.2} style={{ mixBlendMode: "screen" }} /><BarracksLight8 />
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
