// Day 8 ("ONE MORE") motion tests: 0 run under fire, 1 drag a wounded man, 2 lower him hand over hand, 3 soldiers fall,
// 4 the captain fires while he is dragged. Poses are solved from WORLD targets (feet planted, hands locked to what they hold).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { H, W, rng } from "./kit";
import { Stick } from "./day01-cast";
import { Contact } from "./day01-sets";
import { runCycle, runStride } from "./day04-cast";
import { KNEEL2, mixLegs, prone } from "./crawl";
import { FALL_LAND, legKnee, makeFall } from "./day07-knock";
import { BLOOD, BloodHand, ChestLoop, HEAD_WRAP, HELMET, LegEnd, LimbWrap, Muzzle, RifleH, Rope, RopeHitch, ShellBurst, Tracer } from "./day08-props";
import { BIG8, CAPTAIN, ENEMY, HOLD_B, HOLD_F, Legs, Lit8, Medic, SOLDIERS, Soldier } from "./day08-cast";
import { ANCHOR_X, EDGE_X, EdgeLight8, F_EDGE, F_FIELD, FieldLight8, SetBattlefield, SetCliffTop } from "./day08-sets";

type P = [number, number]; type Arm = [P, P]; type BP = ReturnType<ReturnType<typeof makeFall>>;
export type Body = { x: number; y: number; s?: number; flip?: boolean; lean?: number; off?: number };
const c01 = (v: number) => Math.max(0, Math.min(1, v)), sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); }, lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], la = (a: Arm, b: Arm, k: number): Arm => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const SH: P = [0, -368], HIP: P = [0, -214];
/** torso point -> world, and back (undo scale, flip, hip drop and lean) */
export const toWorld = (b: Body, p: P): P => { const s = b.s ?? 1, a = ((b.lean ?? 0) * Math.PI) / 180, x = p[0], y = p[1] + 214; return [b.x + (b.flip ? -s : s) * (x * Math.cos(a) - y * Math.sin(a)), b.y + s * (x * Math.sin(a) + y * Math.cos(a) - 214 + (b.off ?? 0))]; };
export const toTorso = (b: Body, w: P): P => { const s = b.s ?? 1, a = (-(b.lean ?? 0) * Math.PI) / 180, x = (w[0] - b.x) / (b.flip ? -s : s), y = (w[1] - b.y) / s + 214 - (b.off ?? 0); return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a) - 214]; };
/** arm that reaches a WORLD point: 79 + 79 px bones, elbow on the side named */
export const reach = (b: Body, w: P, side: 1 | -1 = 1): Arm => {
  const t = toTorso(b, w), dx = t[0] - SH[0], dy = t[1] - SH[1], D = Math.hypot(dx, dy) || 1, d = Math.min(D, 157), ux = dx / D, uy = dy / D, h = Math.sqrt(Math.max(0, 79 * 79 - (d * d) / 4));
  return [[SH[0] + (ux * d) / 2 - uy * h * side, SH[1] + (uy * d) / 2 + ux * h * side], [SH[0] + ux * d, SH[1] + uy * d]];
};
/** legs whose ankles stand on WORLD points */
export const stand = (b: Body, F: P, B: P): Legs => { const s = b.s ?? 1, off = b.off ?? 0, L = (w: P): Arm => { const a: P = [(w[0] - b.x) / (b.flip ? -s : s), (w[1] - b.y) / s - off], dx = a[0] - HIP[0], dy = a[1] - HIP[1], D = Math.hypot(dx, dy), k = Math.min(1, 215 / D), q: P = [HIP[0] + dx * k, HIP[1] + dy * k]; return [legKnee(HIP, q), q]; }; return { F: L(F), B: L(B), off }; };
export const Fist: React.FC<{ p: P; s?: number; blood?: number; f?: number }> = ({ p, s = 1, blood = 0, f = 0 }) => <g transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><circle r={11} fill="#fff" stroke="#121416" strokeWidth={6.4} style={{ paintOrder: "stroke" }} /><BloodHand x={0} y={0} k={blood} f={f} /></g>;

/* ---------- camera + blast dressing ---------- */
type Cam8 = { x: number; y: number; z: number; shake?: number; f: number };
/** a moving camera on the 1080x1920 set: centre (x, y) and zoom, kept inside the set; shake in px with a little roll */
export const Camera8: React.FC<Cam8 & { children: React.ReactNode }> = ({ x, y, z, shake = 0, f, children }) => {
  const m = 14 + shake, hw = W / 2 / z + m / z, hh = H / 2 / z + m / z, cx = Math.max(hw, Math.min(W - hw, x)), cy = Math.max(hh, Math.min(H - hh, y));
  return <g transform={`translate(${W / 2 + shake * Math.sin(f * 2.3)} ${H / 2 + shake * Math.cos(f * 1.9)}) rotate(${0.05 * shake * Math.sin(f * 1.3)}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};
export const hits = (t: number, at: [number, number][], k = 5) => at.reduce((a, [t0, p]) => a + (t > t0 ? p * Math.exp(-(t - t0) * k) : 0), 0);
/** screen-wide flash of a blast (drawn outside the camera) */
export const Flash: React.FC<{ u: number; o?: number }> = ({ u, o = 0.7 }) => u < 0 || u > 0.25 ? null : <rect width={W} height={H} fill="#fff6e4" opacity={o * Math.pow(1 - u / 0.25, 2)} />;
/** clods and grit raining down after a blast. x0..x1 = width of the shower, u = seconds since the blast */
export const DirtRain: React.FC<{ u: number; x0: number; x1: number; y: number; seed?: number; n?: number }> = ({ u, x0, x1, y, seed = 3, n = 46 }) => u < 0.2 || u > 2 ? null : <g>{Array.from({ length: n }).map((_, i) => { const r = rng(seed * 100 + i), x = lerp(x0, x1, r()), d = 0.2 + r() * 0.75, q = u - d, k = 2.5 + r() * 7, v = (r() - 0.5) * 60, gy = y + (r() - 0.5) * 60; if (q < 0) return null; const py = gy - 900 + 500 * q + 1300 * q * q, b = py - gy; return b > 60 ? null : <path key={i} transform={`translate(${x + v * q} ${Math.min(py, gy)}) rotate(${i * 50 + 300 * q})`} d={`M${-k},0 L${-k * 0.3},${-k} L${k},${-k * 0.4} L${k * 0.6},${k * 0.7} Z`} fill={i % 3 ? "#3d4145" : "#5b5f63"} stroke="#121416" strokeWidth={1.5} />; })}</g>;
/** a bullet hitting the dirt */
export const Spurt: React.FC<{ x: number; y: number; u: number }> = ({ x, y, u }) => u < 0 || u > 0.45 ? null : <g transform={`translate(${x} ${y})`} opacity={1 - u / 0.45}>{[-28, -12, 4, 19].map((a, i) => { const h = (60 + 26 * (i % 2)) * (1 - Math.exp(-u * 14)); return <path key={a} d={`M-5,0 L${Math.sin((a * Math.PI) / 180) * h},${-Math.cos((a * Math.PI) / 180) * h} L5,0 Z`} fill={i % 2 ? "#74787b" : "#4b4f53"} />; })}</g>;

/* ---------- 0) run under fire: the blast throws him down, he gets up and runs again ---------- */
const RUN_S = 0.96, B1 = 0.5, B2 = 1.2, UP = 2.15;
export const RunTest: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const y = F_FIELD + 84, V = 530, stride = runStride(0.9) * RUN_S, t1 = Math.min(t, B2 + 0.06), u = t - B2 - 0.06, up = t - UP;
  const slide = u > 0 ? 170 * (1 - Math.exp(-u * 5.5)) : 0, again = up > 0 ? V * 0.95 * (up - 0.32 * (1 - Math.exp(-up / 0.32))) : 0, x = -110 + V * t1 + slide + again;
  const r = runCycle((-110 + V * t1 + (u > 0 ? Math.min(slide, 60) : 0) + again) / stride, 0.9);
  const down = sm(u / 0.26) * (1 - sm((up + 0.05) / 0.42)), duck = sm((t - B1) / 0.08) * (1 - sm((t - B1 - 0.28) / 0.25));
  const push = sm((t - UP + 0.35) / 0.35), gasp = down * Math.sin((t - B2) * 11) * 2;
  const legs = mixLegs(r.legs, KNEEL2, down), lean = lerp(r.lean + 8 + 16 * duck, 81 - 20 * push + gasp, down), off = legs.off;
  const b: Body = { x, y, s: RUN_S, lean, off }, gF: P = [x + 196 * RUN_S, y - 11], gB: P = [x + 150 * RUN_S, y - 17];
  const aF = la(la(r.armF, reach(b, toWorld(b, [34, -500]), 1), duck), reach(b, gF, -1), down), aB = la(r.armB, reach(b, gB, -1), down);
  const shake = hits(t, [[B1, 12], [B2, 34]], 4.5), z = 1.5 + 0.28 * sm((t - B2) / 0.7) - 0.2 * sm((t - UP) / 0.8);
  const shots: [number, P, P][] = [[0.1, [1180, 1330], [-200, 1372]], [0.3, [1180, 1250], [-200, 1330]], [0.85, [1180, 1380], [-200, 1340]], [1.7, [1180, 1290], [-200, 1250]], [1.95, [1180, 1340], [-200, 1372]], [2.5, [1180, 1300], [-200, 1260]], [2.75, [1180, 1370], [-200, 1330]]];
  return <g><Camera8 x={x + 90 + 60 * down} y={1345 + 50 * down} z={z} shake={shake} f={f}><SetBattlefield f={f} id="m0" />
    <ShellBurst x={560} y={F_FIELD - 40} t={t - B1} s={0.8} seed={11} /><ShellBurst x={400} y={F_FIELD + 60} t={t - B2} s={1.5} seed={5} />
    {shots.map(([t0, a, q], i) => <Tracer key={i} a={a} b={q} k={(t - t0) / 0.17} />)}
    <Lit8 rig="field" id="m0h" feet={[x, y]} bloom={0.36}><Medic x={x} y={y} s={RUN_S} lean={lean} tilt={lerp(-10 + 16 * duck, 16 - 52 * push, down)} brow={1} eye={(duck > 0.5 || (down > 0.5 && push < 0.4)) ? "shut" : "wide"} dirt={0.4 + 0.6 * sm(u / 0.3)} swing={lerp(-lean + 10 + 16 * Math.sin((4 * Math.PI * x) / stride), -lean + 24 * Math.exp(-Math.max(0, u) * 4) * Math.cos(u * 9), down)} legsCustom={legs} footAngleF={lerp(0, 70, down)} footAngleB={lerp(0, 70, down)} footRoll={down <= 0} armF={aF} armB={aB} /></Lit8>
    <DirtRain u={t - B2} x0={x - 330} x1={x + 420} y={y + 20} seed={4} /><Spurt x={820} y={y + 6} u={t - 1.78} /><Spurt x={900} y={y + 26} u={t - 2.02} />
    <ShellBurst x={1010} y={F_FIELD + 230} t={t - 2.72} s={1.3} seed={8} /><FieldLight8 f={f} /></Camera8><Flash u={t - B1} o={0.25} /><Flash u={t - B2} o={0.85} /><Flash u={t - 2.72} o={0.4} /></g>;
};

/* ---------- walking backward, pulling ---------- */
const STEP_T = 0.62, STEP_L = 72;
/** n = steps so far. Returns how far back the body is, the two ankles (relative to the start) and the heave 0..1 of this step */
const pull = (t: number, c: number) => {
  const n = t / STEP_T, X = -STEP_L * (n - 0.13 * Math.sin(2 * Math.PI * n)), foot = (A: number, sh: number): P => { const m = n - sh, j = Math.floor(m / 2), u = c01((m - 2 * j) / 0.7), e = sm(u); return [A - 2 * STEP_L * (j + e), -26 * Math.sin(Math.PI * u)]; };
  return { X, F: foot(0.65 * STEP_L + c + 0, 0), B: foot(-0.35 * STEP_L + c, 1), heave: 0.5 - 0.5 * Math.cos(2 * Math.PI * n) };
};
const Trail: React.FC<{ x0: number; x1: number; y: number; blood?: number }> = ({ x0, x1, y, blood = 1 }) => x1 - x0 < 4 ? null : <g><path d={`M${x0},${y - 5} L${x1},${y - 8} L${x1 + 24},${y} L${x1},${y + 8} L${x0},${y + 5} Z`} fill="#222528" opacity={0.55} /><g opacity={blood}>{Array.from({ length: Math.floor((x1 - x0) / 24) }).map((_, i) => { const r = rng(900 + i), q = x1 - i * 24; return <ellipse key={i} cx={q} cy={y - 2 + 6 * (r() - 0.5)} rx={9 + 13 * r()} ry={2.5 + 3.5 * r()} fill={BLOOD} opacity={0.92} />; })}</g></g>;

/* ---------- 1) drag: a shell lands, he throws himself over the man, then pulls again ---------- */
const DB = 1.55, DUP = 2.95;
export const DragTest: React.FC<{ t: number; f: number; blood?: number }> = ({ t, f, blood = 0 }) => {
  const s = 0.96, y = F_FIELD + 84, x0 = 600, GO = DUP + 0.5, tp = t < DB ? t : t < GO ? DB : DB + (t - GO), p = pull(tp, 6), c = sm((t - DB) / 0.24) * (1 - sm((t - DUP) / 0.5)), h = p.heave * (1 - c);
  const xw = x0 + p.X * s, x = xw + 104 * s * c, tremble = c * Math.sin(t * 38) * 1.2, mx = xw + (382 - 4 * p.heave * (1 - c)) * s;
  const leanW = 36 - 20 * h, lean = lerp(leanW, 74 + tremble, c), offW = 46 - 8 * h, hb: Body = { x, y, s, lean, off: offW };
  const legsW = stand({ ...hb, x: xw }, [x0 + p.F[0] * s, y + p.F[1] * s], [x0 + p.B[0] * s, y + p.B[1] * s]), legs = mixLegs(legsW, KNEEL2, c), hero: Body = { ...hb, off: legs.off };
  const man: Body = { x: mx, y, s, lean: lerp(-74 + 5 * h, -86, c), off: 194 }, mS = toWorld(man, SH), hS = toWorld({ ...hb, x: xw, lean: leanW }, SH), gx = lerp(mS[0], hS[0], 0.62), gy = lerp(mS[1], hS[1], 0.42), gF: P = [gx, gy + 6], gB: P = [gx + 6, gy - 12];
  const cF: P = [mS[0] + 88 * s, mS[1] - 22 * s], cB: P = [mS[0] + 52 * s, mS[1] - 34 * s], hF = lp(gF, cF, c), hB = lp(gB, cB, c);
  const rest: Arm = [[16, -296], [30, -226]], mF = la(reach(man, gF, -1), rest, c), mB = la(reach(man, gB, -1), rest, c), mLegs: Legs = { F: [[106, -228], [209, -200]], B: [[104, -240], [203, -203]], off: 194 };
  const shake = hits(t, [[DB, 36], [2.2, 16]], 4.5) + 3 * h, z = 1.55 + 0.3 * sm((t - DB) / 0.8) - 0.28 * sm((t - DUP) / 0.9);
  return <g><Camera8 x={lerp(xw + 190, x + 150, c)} y={1350 + 60 * c} z={z} shake={shake} f={f}><SetBattlefield f={f} id="m1" /><Trail x0={mx + 30 * s} x1={x0 + 382 * s + 200} y={y + 2} />
    <ShellBurst x={970} y={F_FIELD + 10} t={t - DB} s={1.55} seed={6} /><ShellBurst x={150} y={F_FIELD - 40} t={t - 2.2} s={0.9} seed={9} />
    {([[0.35, 1330, 1290], [0.9, 1270, 1330], [1.95, 1290, 1260], [2.6, 1330, 1300], [3.9, 1280, 1330]] as const).map(([t0, a, q]) => <Tracer key={t0} a={[1180, a]} b={[-200, q]} k={(t - t0) / 0.17} />)}
    <Lit8 rig="field" id="m1w" feet={[mx - 60, y]} bloom={0.12}><Stick x={mx} y={y} s={s} look={{ ...SOLDIERS[2], hair: "#eceff1" }} hairD={HEAD_WRAP} eye="shut" brow={0.9} lean={man.lean} tilt={-10 + 10 * h} legsCustom={mLegs} footAngleF={-72} footAngleB={-78} armF={mF} armB={mB} /><g transform={`translate(${mx} ${y}) scale(${s}) translate(0 194)`}><LimbWrap a={[48, -221]} b={[98, -227]} /></g></Lit8>
    <Lit8 rig="field" id="m1h" feet={[x, y]} bloom={0.36}><Medic blood={blood} f={f} x={x} y={y} s={s} lean={lean} tilt={lerp(-18 - 10 * h, 22, c)} brow={1} eye={h > 0.5 || c > 0.3 ? "shut" : "open"} dirt={0.7 + 0.3 * c} swing={-lean + 5 * Math.sin(t * 5)} legsCustom={legs} footAngleF={70 * c} footAngleB={70 * c} armF={reach(hero, hF, 1)} armB={reach(hero, hB, 1)} />{c < 0.5 && <Fist p={gB} s={s} blood={blood} f={f} />}{c < 0.5 && <Fist p={gF} s={s} blood={blood} f={f + 9} />}</Lit8>
    <DirtRain u={t - DB} x0={x - 260} x1={x + 560} y={y + 10} seed={7} n={60} /><Spurt x={x0 + 40} y={y + 22} u={t - 2.08} /><FieldLight8 f={f} /></Camera8><Flash u={t - DB} o={0.9} /><Flash u={t - 2.2} o={0.25} /></g>;
};

/* ---------- 2) lowering, hand over hand ---------- */
const CYC = 138, CT = 1.05, HOLD = 0.56, SLIP = 2.45;
export const RopeTest: React.FC<{ t: number; f: number; /** force the blood level (0 = the first, clean rescue) */ bl?: number; eye?: "shut" | "open" }> = ({ t, f, bl, eye }) => {
  const n0 = (q: number) => { const n = q / CT; return n + 0.03 * Math.sin(4 * Math.PI * n); };
  const held = t < SLIP ? t : t < SLIP + 0.75 ? SLIP : t - 0.75, m = n0(held);                       // he stops feeding rope while it slips and while he recovers
  const slip = t < SLIP ? 0 : 120 * (1 - Math.pow(1 - c01((t - SLIP) / 0.26), 2)), ran = CYC * m + slip;
  const jerk = sm((t - SLIP) / 0.12) * (1 - sm((t - SLIP - 0.26) / 0.3)), strain = sm((t - SLIP - 0.26) / 0.2) * (1 - sm((t - SLIP - 0.7) / 0.5));
  const F = F_EDGE + 6, breathe = Math.sin(4 * Math.PI * m);
  const hero: Body = { x: 506, y: F, lean: -17 + 1.5 * breathe + 17 * jerk - 9 * strain, off: 48 + 8 * strain }, legs = stand(hero, [592, F], [462, F]);
  const lip: P = [EDGE_X + 4, F_EDGE - 4], G0: P = [488, F - 232], L = Math.hypot(lip[0] - G0[0], lip[1] - G0[1]), dir: P = [(lip[0] - G0[0]) / L, (lip[1] - G0[1]) / L];
  const hand = (sh: number): P => { const u = (((m + sh) % 1) + 1) % 1, a = u < HOLD ? CYC * u : CYC * HOLD * (1 - sm((u - HOLD) / (1 - HOLD))), up = u < HOLD ? 0 : 22 * Math.sin((Math.PI * (u - HOLD)) / (1 - HOLD)), q = a + 14 * jerk; return [G0[0] + dir[0] * q + dir[1] * up, G0[1] + dir[1] * q - dir[0] * up]; };
  const hF = hand(0), hB = hand(0.5), blood = bl ?? 0.35 + 0.15 * c01(t / SLIP) + 0.5 * sm((t - SLIP) / 0.3);
  const hang: P = [EDGE_X + 18, F_EDGE + 12], loopY = F_EDGE + 90 + ran, sw = 5 * Math.sin(t * 2.1) + 10 * jerk * Math.sin(t * 20), man: Body = { x: hang[0] + 28 + sw, y: loopY + 332 };
  const knot: P = [ANCHOR_X + 34, F_EDGE - 70];
  return <g><SetCliffTop f={f} id="m2" />
    <RopeHitch x={knot[0]} y={knot[1]} half={36} />
    <Rope pts={[knot, [300, F - 108 + 3 * breathe], [400, F - 164 + 2 * breathe], G0]} shift={ran} />
    <Rope pts={[hang, [hang[0] + sw * 0.5, (hang[1] + loopY) / 2], [man.x - 28, loopY]]} shift={ran} blood={blood > 0 ? 0.5 + 0.5 * blood : 0} u1={c01(0.15 + ran / 700)} />
    <Lit8 rig="edge" id="m2w" feet={[man.x, man.y]} bloom={0.15} shadow={0}><g transform={`rotate(${-sw * 0.5} ${man.x - 28} ${loopY})`}><Stick x={man.x} y={man.y} look={{ ...SOLDIERS[1], hair: "#4b5156" }} hairD={HELMET} eye="shut" tilt={14 + 3 * Math.sin(t * 2.1 + 1)} lean={3} holdM={<ChestLoop />} armF={[[12, -292], [20, -216]]} armB={[[2, -290], [6, -212]]} legsCustom={{ F: [[20, -108], [10 + sw, -2]], B: [[-2, -107], [-20 + sw, -1]], off: 0 }} footAngleF={22} footAngleB={26} /></g></Lit8>
    <Contact x={526} y={F + 4} w={150} o={0.5} /><Lit8 rig="edge" id="m2h" feet={[hero.x, F]} bloom={0.42} shadow={0}><Medic x={hero.x} y={F} lean={hero.lean} tilt={4 + 10 * strain - 8 * jerk} brow={1} eye={eye ?? (jerk > 0.3 ? "wide" : strain > 0.4 ? "shut" : "open")} dirt={1} swing={-(hero.lean ?? 0)} legsCustom={legs} armF={reach(hero, hF, 1)} armB={reach(hero, hB, 1)} /></Lit8>
    <Rope pts={[G0, lip, hang]} shift={ran} blood={blood} u0={0.02} u1={1} /><Fist p={hB} blood={blood} f={f + 9} /><Fist p={hF} blood={blood} f={f} />
    <EdgeLight8 f={f} /></g>;
};

/* ---------- 3) soldiers fall ---------- */
/** a body hit from the front while jogging: knees go, then he drops forward onto the ground */
export const makeDrop = (s0: BP) => (u: number): BP => {
  const k = sm(u / 0.36), g0 = c01((u - 0.3) / 0.42), g = g0 * g0, down = prone(9999, 0), v = Math.max(0, u - 0.72);
  const l1 = mixLegs(s0.legs, KNEEL2, k), legs = mixLegs(l1, down, g);
  return { ...s0, legs: { ...legs, off: legs.off - 7 * Math.exp(-v * 9) * Math.abs(Math.sin(v * 22)) * (v > 0 ? 1 : 0) }, lean: lerp(lerp(s0.lean, 16, k), 84, g), tilt: lerp(lerp(s0.tilt, 26, k), -14, g) - 6 * Math.exp(-v * 9) * Math.sin(v * 24) * (v > 0 ? 1 : 0),
    armF: la(la(s0.armF, [[20, -300], [44, -262]], k), [[38, -438], [64, -504]], g), armB: la(la(s0.armB, [[14, -296], [34, -240]], k), [[-30, -300], [-42, -226]], g), footAngleF: lerp(0, 72, k), footAngleB: lerp(0, 72, k), dx: s0.dx + 46 * sm(u / 0.5) + 30 * g, hot: null, stun: 1 };
};
const JOG = 0.3, JV = 250;
const jog = (t: number, ph: number): BP => { const r = runCycle((JV * t) / runStride(JOG) + ph, JOG); return { legs: r.legs, armF: HOLD_F, armB: HOLD_B, lean: r.lean + 7, tilt: -6, footAngleF: 0, footAngleB: 0, dx: 0, hot: null, stun: 0 }; };
const callArm = (t: number): Arm => reach({ x: 0, y: 0 }, [128 + 8 * Math.sin(t * 5), -440 + 12 * Math.sin(t * 5 + 1)], 1);
/** world body of a man thrown on his back (after he lands), and his raised hand */
export const fallenBack = (x0: number, y: number, s: number, hit: number, ph: number): Body => { const p = makeFall(jog(hit, ph))(6); return { x: x0 + JV * s * hit + p.dx * s, y, s, lean: p.lean, off: p.legs.off }; };
export const callHand = (b: Body, t: number): P => toWorld(b, callArm(t)[1]);
export const Faller: React.FC<{ t: number; x0: number; y: number; s: number; hit: number; ph: number; kind: "back" | "front"; look: typeof BIG8; id: string; stache?: boolean; /** seconds after the hit when someone catches him on his knees */ caught?: number; /** 0..1: on his back he lifts a hand and looks for help */ call?: number }> = ({ t, x0, y, s, hit, ph, kind, look, id, stache, caught, call = 0 }) => {
  const alive = t < hit, x = x0 + JV * s * Math.min(t, hit), s0 = jog(Math.min(t, hit), ph), p = alive ? s0 : (kind === "back" ? makeFall(s0) : makeDrop(s0))(Math.min(t - hit, caught ?? 99)), X = x + p.dx * s, u = t - hit;
  const at = toWorld({ x, y, s, lean: s0.lean, off: s0.legs.off }, [64, -318]), gT = 0.5, fl = c01(u / gT), gr: P = [at[0] + (kind === "back" ? 150 : 130) * s * fl, lerp(at[1], y + 14, fl * fl) - 60 * Math.sin(Math.PI * fl)], gRot = lerp(-7 + s0.lean, kind === "back" ? 186 : 4, sm(fl)) + (u > gT ? 5 * Math.exp(-(u - gT) * 9) * Math.sin((u - gT) * 24) : 0);
  const chest = toWorld({ x: X, y, s, lean: p.lean, off: p.legs.off }, [18, -330]);
  const body = <Soldier x={X} y={y} s={s} look={look} stache={stache} rifle={alive} {...(alive ? {} : { armF: la(p.armF, callArm(t), call), armB: p.armB })} legsCustom={p.legs} lean={p.lean} tilt={p.tilt} {...(alive ? { footRoll: true } : { footAngleF: p.footAngleF, footAngleB: p.footAngleB })} eye={alive ? "open" : call > 0.5 ? "soft" : "shut"} brow={alive ? -0.3 : 0.8 + 0.2 * call} />;
  return <g><Lit8 rig="field" id={id} feet={[X, y]} bloom={0.12} shadow={alive ? 0.42 : 0.42 * (1 - sm(u / 0.5))}>{body}</Lit8>
    {!alive && <g><ellipse cx={X + (kind === "back" ? -150 : 120) * s} cy={y + 4} rx={190 * s} ry={12} fill="#000" opacity={0.35 * sm((u - 0.3) / 0.3)} style={{ mixBlendMode: "multiply" }} /><RifleH x={gr[0]} y={gr[1]} r={gRot} s={s} /></g>}
    {u > 0 && u < 0.7 && Array.from({ length: 9 }).map((_, i) => { const r = rng(70 + i), c0 = toWorld({ x, y, s, lean: s0.lean, off: s0.legs.off }, [18, -330]), vx = -80 - 240 * r(), vy = -60 - 240 * r(), q = 3 + 4 * r(); return <circle key={i} cx={c0[0] + vx * u} cy={c0[1] + vy * u + 700 * u * u} r={q} fill={BLOOD} opacity={1 - c01((u - 0.4) / 0.3)} />; })}
    {u > 0.05 && <ellipse cx={chest[0]} cy={chest[1]} rx={13 * s * sm(u / 0.8)} ry={10 * s * sm(u / 0.8)} fill={BLOOD} />}
    {caught === undefined && u > FALL_LAND - 0.04 && u < FALL_LAND + 0.8 && <g opacity={0.5 * (1 - (u - FALL_LAND) / 0.8)}>{[-1, -0.4, 0.3, 0.9].map((k) => <ellipse key={k} cx={X + (kind === "back" ? -110 : 110) * s + k * (150 + 130 * (u - FALL_LAND)) * s} cy={y - 8 - 30 * (u - FALL_LAND)} rx={50 + 60 * (u - FALL_LAND)} ry={16 + 24 * (u - FALL_LAND)} fill="#85898c" style={{ filter: "blur(10px)" }} />)}</g>}</g>;
};
export const FallTest: React.FC<{ t: number; f: number }> = ({ t, f }) => (
  <g><SetBattlefield f={f} id="m3" />
    {[0.25, 0.6, 0.92, 1.35, 1.72, 2.3].map((t0, i) => { const y = [1170, 1390, 1262, 1180, 1330, 1250][i]; return <Tracer key={i} a={[1200, y]} b={[i === 2 ? 560 : i === 4 ? 330 : -200, y + 20]} k={(t - t0) / (i === 2 || i === 4 ? 0.09 : 0.2)} />; })}
    <Faller id="m3a" t={t} x0={240} y={F_FIELD + 40} s={0.86} hit={1.0} ph={0.1} kind="back" look={SOLDIERS[0]} />
    <Faller id="m3b" t={t} x0={-150} y={F_FIELD + 190} s={0.98} hit={1.8} ph={0.45} kind="front" look={SOLDIERS[1]} />
    <FieldLight8 f={f} /></g>
);

/* ---------- 4) the captain fires while he is dragged: close on his face, then the camera pulls back as an enemy charges ---------- */
const SHOTS = [0.55, 0.95, 1.95, 2.3, 2.62, 3.75], KILL = 2.62, NEAR = 3.15;
export const FireTest: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s = 0.96, y = F_FIELD + 84, x0 = 560, p = pull(t, 40), h = p.heave, x = x0 + p.X * 0.8 * s + 0;
  const hero: Body = { x, y, s, lean: -8 - 18 * h, off: 34 }, legs = stand(hero, [x0 + p.F[0] * 0.8 * s + 8, y + p.F[1] * s], [x0 + p.B[0] * 0.8 * s + 8, y + p.B[1] * s]);
  const last = SHOTS.filter((q) => t >= q).pop(), since = last === undefined ? 9 : t - last, kick = Math.exp(-since * 10) * c01(since / 0.016);
  const cx = x + (372 - 8 * h) * s, cap: Body = { x: cx, y, s, lean: -38 + 5 * h - 9 * kick, off: 194 }, S0 = toWorld(cap, SH), aim = -5 - 5 * sm((t - 1.3) / 0.4) + 2 * Math.sin(t * 2.2) - 11 * kick;
  const grip: P = [S0[0] + (64 - 20 * kick) * s, S0[1] + 34 * s], a = (aim * Math.PI) / 180, fore: P = [grip[0] + s * 66 * Math.cos(a), grip[1] + s * (66 * Math.sin(a) - 6)], mz: P = [grip[0] + s * 204 * Math.cos(a), grip[1] + s * (204 * Math.sin(a) - 13)];
  const gl = toTorso(cap, grip), hS = toWorld(hero, SH), g: P = [hS[0] + 96 * s, hS[1] + 96 * s], g2: P = [g[0] + 20, g[1] + 14], collar = toWorld(cap, [-16, -376]), leg: Arm = [[104, -232], [206, -200]];
  // enemies: dark shapes far back in the smoke, running in; each falls when a shot finds him
  const foes = [{ a: 1.1, k: KILL, x0: 1015, v: 130, y: F_FIELD - 34, s: 0.62 }, { a: 2.75, k: 3.77, x0: 880, v: 110, y: F_FIELD - 48, s: 0.56 }].filter((e) => t > e.a).map((e) => { const q = Math.min(t, e.k), j = jog(q * 0.6, 0.2 + e.s), P0 = t < e.k ? j : makeFall(j)(t - e.k); return { ...e, up: t < e.k, x: e.x0 - e.v * (q - e.a) - P0.dx * e.s, p: P0 }; });
  const out = sm((t - 1.0) / 0.75), z = lerp(2.25, 1.27, out) + 0.1 * sm((t - 2.9) / 1.4), shake = hits(t, [...SHOTS.map((q): [number, number] => [q, 11]), [NEAR, 34]], 7) + 2 * h;
  return <g><Camera8 x={lerp(cx + 18, x + 235, out)} y={lerp(1500, 1345, out)} z={z} shake={shake} f={f}><SetBattlefield f={f} id="m4" /><Trail x0={cx + 80 * s} x1={x0 + 372 * s + 160} y={y + 2} />
    {foes.map((e) => <g key={e.a} opacity={sm((t - e.a) / 0.25)} style={{ filter: "brightness(0.3) blur(1.2px)" }}><Soldier x={e.x} y={e.y} s={e.s} flip look={ENEMY} helmet={false} rifle={e.up} {...(e.up ? {} : { armF: e.p.armF, armB: e.p.armB })} legsCustom={e.p.legs} lean={e.p.lean} tilt={e.p.tilt} footAngleF={e.p.footAngleF} footAngleB={e.p.footAngleB} /></g>)}
    {foes.filter((e) => e.up).map((e) => [0.45, 0.75, 1.15].map((d) => <g key={e.a + d}><Muzzle x={e.x - 270 * e.s} y={e.y - 345 * e.s} r={182} k={t >= e.a + d ? 1 - (t - e.a - d) / 0.08 : 0} s={0.6} /><Tracer a={[e.x - 275 * e.s, e.y - 345 * e.s]} b={[-260, 1270 + d * 60]} k={(t - e.a - d) / 0.15} /></g>))}
    <Spurt x={cx + 130} y={y + 14} u={t - 1.6} /><Spurt x={x - 70} y={y + 10} u={t - 1.85} /><Spurt x={cx - 130} y={y + 20} u={t - 2.25} />
    <ShellBurst x={190} y={F_FIELD + 20} t={t - NEAR} s={1.45} seed={12} />
    {SHOTS.map((q, i) => <Tracer key={i} a={mz} b={i < 2 ? [1500, mz[1] - 60] : i === 4 ? [foes[0]?.x ?? 900, F_FIELD - 230] : [1400, mz[1] - 180]} k={(t - q) / 0.1} len={0.35} />)}
    <path d={`M${g} L${collar}`} stroke="#121416" strokeWidth={14} strokeLinecap="round" /><path d={`M${g} L${collar}`} stroke="#8d9297" strokeWidth={8} strokeLinecap="round" />
    <Lit8 rig="field" id="m4c" feet={[cx, y]} bloom={0.15}><Soldier x={cx} y={y} s={s} look={CAPTAIN} bars rifle={false} lean={cap.lean} tilt={30 - 12 * kick} brow={-1} eye={since < 0.1 ? "shut" : t > 1.1 && t < KILL ? "wide" : "open"} legsCustom={{ F: leg, B: leg, off: 194 }} footAngleF={-70} footAngleB={-70} armF={reach(cap, grip, 1)} armB={reach(cap, fore, 1)} holdF={<RifleH x={gl[0]} y={gl[1]} r={aim - (cap.lean ?? 0)} />} /><g transform={`translate(${cx} ${y}) scale(${s}) translate(0 194)`}><LegEnd a={[2, -212]} b={[94, -205]} col={CAPTAIN.bottom} /></g></Lit8>
    <Lit8 rig="field" id="m4h" feet={[x, y]} bloom={0.36}><Medic x={x} y={y} s={s} lean={hero.lean} tilt={4 - 14 * h} brow={1} eye={h > 0.5 ? "shut" : "open"} dirt={1} swing={-(hero.lean ?? 0) + 5 * Math.sin(t * 6)} legsCustom={legs} armF={reach(hero, g, 1)} armB={reach(hero, g2, 1)} /><Fist p={g2} s={s} blood={0.8} f={f + 9} /><Fist p={g} s={s} blood={0.9} f={f} /></Lit8>
    {SHOTS.map((q, i) => { const w = t - q; return w < 0 || w > 0.6 ? null : <g key={i}><rect x={-6} y={-2.5} width={12} height={5} rx={2} fill="#d8cfae" stroke="#121416" strokeWidth={1.5} transform={`translate(${grip[0] - 10 - 190 * w} ${grip[1] - 26 - 330 * w + 1100 * w * w}) rotate(${900 * w})`} /><circle cx={mz[0] + 40 + 60 * w} cy={mz[1] - 50 * w} r={14 + 60 * w} fill="#a4a7a9" opacity={0.4 * (1 - w / 0.6)} style={{ filter: "blur(7px)" }} /></g>; })}
    <Muzzle x={mz[0]} y={mz[1]} r={aim} k={since < 0.1 ? 1 - since / 0.1 : 0} s={1.5} />{since < 0.1 && <ellipse cx={mz[0]} cy={mz[1]} rx={460} ry={380} fill="#fff3dc" opacity={0.2 * (1 - since / 0.1)} style={{ filter: "blur(60px)", mixBlendMode: "screen" }} />}
    <DirtRain u={t - NEAR} x0={x - 280} x1={cx + 260} y={y + 14} seed={5} /><FieldLight8 f={f} /></Camera8><Flash u={t - NEAR} o={0.75} /></g>;
};

export const D8M = [{ id: "run", el: RunTest, frames: 200 }, { id: "drag", el: DragTest, frames: 285 }, { id: "rope", el: RopeTest, frames: 300 }, { id: "fall", el: FallTest, frames: 210 }, { id: "fire", el: FireTest, frames: 264 }];
export const Day08Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), M = D8M[i].el; return <AbsoluteFill style={{ background: "#101214" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><M t={f / 60} f={f} /></svg></AbsoluteFill>; };
