// Day 8 ("ONE MORE") scenes, 60 fps. Scene 1 (0-4 s): he runs with the others, a shell drops a man behind him, "MEDIC!",
// he skids, turns and runs back alone against the stream. Freeze, grey, white flash into the flashback.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bubble, H, W } from "./kit";
import { Stick } from "./day01-cast";
import { runCycle, runStride } from "./day04-cast";
import { mixLegs } from "./crawl";
import { BLOOD, HELMET, ShellBurst, Tracer } from "./day08-props";
import { HOLD_B, HOLD_F, Legs, Lit8, Medic, SOLDIERS, Soldier } from "./day08-cast";
import { F_FIELD, FieldLight8, SetBattlefield } from "./day08-sets";
import { Camera8, DirtRain, Faller, Flash, hits, Spurt } from "./day08-motion";
import { Dutch, FlatR } from "./day08-board";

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
