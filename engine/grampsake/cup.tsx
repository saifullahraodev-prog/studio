// Grampsake Short #7 "They celebrated too early" (script: videos/2027-01-01-gs-victory-cup/script.md).
// 26 shots on "smezir_2 (Slowed)" from 0:03.03 (cup-beat.ts). Shot props: t = frames into the shot, d = length (frames), u = t / d.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, InkHand, inkStand } from "../stick/ink";
import { WDefs } from "../stick/ink-world";
import { gait } from "../stick/motion";
import { dr, face, Hang, SEAT, tag, tk } from "./life";
import { Glow, GRANDPA, KID, NameTag, SH } from "./kit";
import { BEAT, DROP_I, DUR_S, FPS, STARTS } from "./cup-beat";
import { Armchair, Cam, cl, Flash, Home, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Prone } from "./skate-sets";
import { L2, Soft, bt } from "./plane";
import { Rifle, SmokeCols, THEM, TrenchBack, TrenchFront } from "./harmonica-sets";
import { Accordion, Ash, bare, Bomb, Bomber, Bonfire, BottleG, Bucket, Camp, Clouds, Crate, DawnField, EDDIE, GirlPhoto, Helmet, Log, MATE_A, MATE_B, MATE_C, Match, SARGE, SkyBg, Stream, TinCup, TOMMY } from "./cup-sets";

export type ShotP = { t: number; d: number; u: number };
const ink = INKC.ink, sn = Math.sin;
const G = 1500;
const pop = (u: number, at: number) => (u >= at ? Math.exp(-(u - at) * 30) : 0);
type Grip = "rest" | "open" | "fist" | "pinch" | "hold" | "point" | "thumb" | "none";
const KNEEL = (t: number, ph = 0, o: InkPose = {}): InkPose => ({ ...inkStand(t, ph, { lean: 8, hipY: -78, ...o }), footR: [74, 0], footL: [-34, -2], ...o });
// victory arms: both hands up BESIDE the head (the raised arm is drawn behind the head, never across the face)
const V_R: V2 = [96, -312], V_L: V2 = [-90, -316];
const cheer = (t: number, ph: number): { tR: V2; tL: V2 } => ({ tR: [V_R[0] + 6 * sn(t * 0.3 + ph), V_R[1] + 10 * sn(t * 0.3 + ph)], tL: [V_L[0] - 6 * sn(t * 0.3 + ph + 1), V_L[1] + 10 * sn(t * 0.3 + ph + 1)] });
const TOAST: V2 = [100, -292];
// a cup held in the right hand (hold grip): its centre sits on the fingers, upright, wrapped by the front fingers
const cupAt = (tR: V2): V2 => { const dx = tR[0], dy = tR[1] + 240, L = Math.hypot(dx, dy) || 1; return [tR[0] + (14 * dx) / L, tR[1] + (14 * dy) / L]; };
const CupMid: React.FC<{ tR: V2; star?: boolean; s?: number; fill?: number }> = ({ tR, star = false, s = 0.6, fill = 0.6 }) => { const c = cupAt(tR); return <g transform={`translate(${c[0]} ${c[1]})`}><TinCup s={s} star={star} fill={fill} /></g>; };

// ---------- a soldier ----------
type ManP = { id: string; x: number; y?: number; s?: number; t: number; kit: InkKit; keys: [number, InkExpr][]; ph?: number; flip?: boolean; pose?: InkPose; tR?: V2; tL?: V2; gripR?: Grip; gripL?: Grip;
  look?: V2; hold?: React.ReactNode; mid?: React.ReactNode; talk?: number; blink?: number; cup?: boolean | "star"; halo?: string };
const Man: React.FC<ManP> = ({ id, x, y = G, s = 1.3, t, kit, keys, ph = 0, flip, pose, tR, tL, gripR, gripL = "rest", look = [6, 0], hold, mid, talk = 0, blink = 0, cup, halo }) => {
  const P = pose ?? inkStand(t, ph, { lean: 3 }), R = tR ?? P.tR ?? dr([30, -150], t, ph, 3);
  return <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...P, tR: R, tL: tL ?? P.tL ?? dr([14, -144], t, ph + 1, 3) }} {...face(t, keys, ph)} look={look}
    gripR={gripR ?? (cup ? "hold" : "rest")} gripL={gripL} hold={hold} mid={mid ?? (cup ? <CupMid tR={R} star={cup === "star"} /> : undefined)} talk={talk} blink={blink} halo={halo} />; };

// ---------- close-up hands (sleeve from off screen, a big hand, wrist w, the fingers pointing along angle a) ----------
const ArmIn: React.FC<{ w: V2; a: number; c: string; k?: number }> = ({ w, a, c, k = 6 }) => { const r = (a * Math.PI) / 180, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux, hw = 7.2 * k, L = 2000;
  const p = (dx: number, dy: number) => `${w[0] + dx} ${w[1] + dy}`;
  return <g strokeLinejoin="round"><path d={`M${p(-ux * 10 + px * hw, -uy * 10 + py * hw)} L ${p(-ux * L + px * hw * 1.5, -uy * L + py * hw * 1.5)} L ${p(-ux * L - px * hw * 1.5, -uy * L - py * hw * 1.5)} L ${p(-ux * 10 - px * hw, -uy * 10 - py * hw)} Z`} fill={c} stroke={ink} strokeWidth={6} />
    <path d={`M${p(-ux * 70 + px * hw * 1.05, -uy * 70 + py * hw * 1.05)} L ${p(-ux * 70 - px * hw * 1.05, -uy * 70 - py * hw * 1.05)}`} stroke={ink} strokeWidth={4} opacity={0.5} /></g>; };
const HandAt: React.FC<{ w: V2; a: number; k?: number; grip?: Grip; part?: "all" | "back" | "front"; flipY?: boolean }> = ({ w, a, k = 6, grip = "hold", part = "all", flipY }) =>
  <g transform={`translate(${w[0]} ${w[1]}) rotate(${a}) scale(${k} ${flipY ? -k : k})`}><InkHand grip={grip} part={part} /></g>;
// a cup at c held by one hand from direction a (degrees: where the arm comes FROM), k = hand scale, cs = cup scale
const cupHand = (c: V2, from: number, k: number, cs: number): { w: V2; a: number } => { const r = (from * Math.PI) / 180, R = 23 * cs + 6 * k; return { w: [c[0] + Math.cos(r) * R, c[1] + Math.sin(r) * R], a: from + 180 }; };

// slow push-in + handheld drift for the close-ups drawn without a Cam (so they never sit still)
const Push: React.FC<{ t: number; u: number; z0?: number; z1?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ t, u, z0 = 1, z1 = 1.08, cx = 540, cy = 1080, children }) => {
  const z = z0 + (z1 - z0) * sm(0, 1, u), dx = 6 * sn(t * 0.031) + 3 * sn(t * 0.071), dy = 5 * sn(t * 0.027 + 1) + 2 * sn(t * 0.083);
  return <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>; };
// ===================== 1-2: today, the cup =====================
const OLIVE = "#6E7244", BLUE = "#3F7FB8";
const TwoHandsCup: React.FC<{ t: number; u: number; c: V2; sleeve: string; check?: string; cs?: number; dent?: number; soot?: number; glint?: number; rot?: number }> = ({ t, c, sleeve, cs = 7, dent = 0, soot = 0, glint = -1, rot = 0 }) => {
  const k = 6, R = 23 * cs + 9 * k, r = (rot * Math.PI) / 180, wL: V2 = [c[0] - R * Math.cos(r), c[1] - R * Math.sin(r) + 30], wR: V2 = [c[0] + R * Math.cos(r), c[1] + R * Math.sin(r) + 30];
  return <g><ArmIn w={wL} a={-20 + rot} c={sleeve} /><ArmIn w={wR} a={200 + rot} c={sleeve} />
    <HandAt w={wL} a={rot - 10} part="back" /><HandAt w={wR} a={rot + 190} part="back" flipY />
    <g transform={`translate(${c[0]} ${c[1] + 3 * sn(t * 0.06)}) rotate(${rot})`}><TinCup s={cs} dent={dent} soot={soot} glint={glint} handle={false} /></g>
    <HandAt w={wL} a={rot - 10} part="front" /><HandAt w={wR} a={rot + 190} part="front" flipY /></g>; };
const S1: React.FC<ShotP> = ({ t, u }) => <g><Soft id="s1" c="#4A3A2C" o={0.55} /><g transform="translate(540 1040)"><Glow id="s1g" r={520} o={0.7} /></g>
  <Push t={t} u={u} z0={1} z1={1.12} cy={1060}><TwoHandsCup t={t} u={u} c={[540, 1060 - 30 * sm(0, 1, u)]} sleeve={BLUE} rot={-4 + 8 * sm(0.05, 0.95, u) + 1.6 * sn(t * 0.05)} glint={sm(0.15, 0.8, u)} dent={1} soot={0.25} /></Push>
  <Line u={u} at={0.04} y={330} lines={["GRANDPA... WHY DO YOU", "NEVER DRINK FROM", "THIS CUP?"]} s={0.86} /></g>;
const GX = 700, GS = 1.5;
const gpaCup = (t: number, keys: [number, InkExpr][], o: { talk?: number; tilt?: number; look?: V2 } = {}) => { const c: V2 = [92, -150];
  return <g><Armchair x={GX} y={G} s={GS} />
    <Ink id="gpa" x={GX} y={G} s={GS} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: o.tilt ?? 8, tR: [c[0] - 26, c[1] + 2], tL: [c[0] + 24, c[1] + 4] })} {...face(t, keys, 1)} talk={o.talk ?? 0} look={o.look ?? [-6, 4]}
      gripR="hold" gripL="hold" mid={<g transform={`translate(${c[0]} ${c[1]})`}><g transform="translate(0 0)"><Glow id="gcg" r={90} o={0.7} /></g><TinCup s={0.95} dent={1} soot={0.2} /></g>} />
    <Armchair x={GX} y={G} s={GS} front /></g>; };
const KidStand: React.FC<{ t: number; keys: [number, InkExpr][]; x?: number; s?: number; look?: V2; lean?: number; tR?: V2 }> = ({ t, keys, x = 300, s = 1.25, look = [6, -1], lean = 4, tR }) =>
  <Ink id="kid" x={x} y={G} s={s} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean, tilt: -5 }), tR: tR ?? dr([40, -150], t, 1, 3), tL: dr([20, -150], t, 2, 3) }} {...face(t, keys)} look={look} />;
const S2: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 560, 1120, 1.45], [1, 580, 1100, 1.6]]} bg={<Home G={G} t={t} />}>
    {gpaCup(t, [[0, "warm"], [0.5 * d, "moved"]], { tilt: 12 - 10 * sm(0.45, 0.6, u), talk: tk(u, t, 0.03, 0.44) + tk(u, t, 0.57, 1.0) })}
    <KidStand t={t} keys={[[0, "curious"]]} />
  </Cam>
  <NameTag x={760} y={600} label="GRANDPA" o={tag(u)} s={1.2} />
  <Line u={u} at={0.03} out={0.55} y={330} lines={["BECAUSE THE LAST", "TIME I RAISED IT..."]} />
  <Line u={u} at={0.57} y={330} lines={["...I WAS THE ONLY ONE", "WHO LOWERED IT."]} c={SH.amberHi} s={0.9} /></g>;

// ===================== 3-7: 1944, the won field (the build) =====================
const LIP = 1380;
const S3: React.FC<ShotP> = ({ t, u, d }) => { const ex = 250, tx = 760, ms = 1.4, my = 1670;
  return <g><Cam u={u} t={t} k={[[0, 540, 1180, 1.25], [1, 520, 1200, 1.38]]} bg={<TrenchBack t={t} sky="dawn" id="t3" lipY={LIP} war="after" />}>
      <Man id="sg3" x={930} y={my + 20} s={1.3} t={t} flip kit={SARGE} keys={[[0, "grim"]]} look={[6, -3]} ph={2} />
      <Man id="e3" x={ex} y={my} s={ms} t={t} kit={EDDIE} keys={[[0, "worried"], [0.55 * d, "curious"]]} look={[6, -4]} pose={inkStand(t, 0, { lean: 10 })} tR={[60, -250]} tL={[50, -240]} gripR="fist" gripL="fist" />
      <Man id="t3" x={tx} y={my} s={ms} t={t} flip kit={TOMMY} keys={[[0, "determined"], [0.6 * d, "curious"]]} look={[-6, -4]} pose={inkStand(t, 1, { lean: 10 })} tR={[60, -250]} tL={[50, -240]} gripR="fist" gripL="fist" ph={1} />
      <Rifle a={[ex + 170, LIP - 170]} b={[ex + 120, LIP + 220]} /><Rifle a={[tx - 160, LIP - 160]} b={[tx - 110, LIP + 220]} />
      <TrenchFront t={t} lipY={LIP} snow={0.5} />
    </Cam>
    <NameTag x={250} y={700} label="EDDIE, 19" o={tag(u, 0.08)} s={1.1} /><NameTag x={800} y={700} label="TOMMY" o={tag(u, 0.2)} s={1.0} />
    <Line u={u} at={0.06} y={330} lines={["1944."]} /></g>; };
const Binocs: React.FC = () => <g transform="translate(16 0) rotate(90)" strokeLinejoin="round"><rect x={-16} y={-10} width={14} height={30} rx={4} fill="#2A2C30" stroke={ink} strokeWidth={3} /><rect x={2} y={-10} width={14} height={30} rx={4} fill="#2A2C30" stroke={ink} strokeWidth={3} /><rect x={-4} y={-4} width={8} height={12} fill="#4A4C52" /></g>;
const Runners: React.FC<{ t: number; u: number; y: number }> = ({ t, u, y }) => <g>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const s = 0.13 + 0.02 * (i % 3), x = 120 + i * 120 + 260 * u + (i % 2) * 30, dd = (260 * u + i * 40) / s;
  return <Ink key={i} id={`rn${i}`} x={x} y={y - 30 - (i % 3) * 14 + 24 * u} s={s} t={t} kit={THEM} pose={gait(dd, { run: true }) as InkPose} face="scared" shadow={false} />; })}</g>;
const S4: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1080, 1.0], [1, 560, 1060, 1.08]]} bg={<DawnField G={G} t={t} id="f4" farY={980}><Runners t={t} u={u} y={940} /></DawnField>}>
    <Man id="sg4" x={850} y={1740} s={1.6} t={t} flip kit={SARGE} keys={[[0, "grim"], [0.6 * 143, "curious"]]} look={[-5, -6]} pose={inkStand(t, 2, { lean: 6, tilt: -6 })} tR={[50, -200]} gripR="hold" hold={<Binocs />} ph={2} />
    <TrenchFront t={t} lipY={1560} snow={0.3} />
  </Cam><NameTag x={830} y={900} label="SARGE" o={tag(u, 0.1)} s={1.0} /></g>;
const S5: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 540, 1160, 1.45], [1, 540, 1150, 1.6]]} bg={<TrenchBack t={t} sky="dawn" id="t5" lipY={LIP} war="after" />}>
    <Man id="sg5" x={560} y={1700} s={1.6} t={t} flip kit={SARGE} keys={[[0, "shocked"], [0.25 * d, "happy"], [0.55 * d, "laugh"]]} look={[-6, -2]} pose={inkStand(t, 2, { lean: 6 })} tR={[50, -200]} gripR="hold" hold={<Binocs />} talk={tk(u, t, 0.05, 0.42) + tk(u, t, 0.52, 0.92)} ph={2} />
    <TrenchFront t={t} lipY={LIP} snow={0.3} />
  </Cam>
  <Line u={u} at={0.05} out={0.48} y={330} lines={["THEY'RE RUNNING!"]} who="SARGE" />
  <Line u={u} at={0.52} y={330} lines={["WE WON, BOYS!"]} who="SARGE" c={SH.amberHi} /></g>;
// 6. out of the trench: arms up, helmets thrown in the air
const Tossed: React.FC<{ u: number; at: number; x: number; dx: number; y: number; c?: string; i: number }> = ({ u, at, x, dx, y, c, i }) => { const q = (u - at) / 0.5; if (q <= 0 || q >= 1.2) return null;
  return <g transform={`translate(${x + dx * q} ${y - 900 * q + 760 * q * q})`}><Helmet s={1.2} c={c} a={(i % 2 ? 1 : -1) * 400 * q} /></g>; };
const S6: React.FC<ShotP> = ({ t, u, d }) => { const hop = (ph: number) => -26 * Math.abs(sn(t * 0.16 + ph)) * sm(0.05, 0.2, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1180, 1.12], [1, 540, 1160, 1.22]]} bg={<DawnField G={G} t={t} id="f6" farY={940} />}>
      {[[160, MATE_A, 2], [880, MATE_B, 3], [1000, MATE_C, 4]].map(([x, k, ph]) => <Man key={ph as number} id={`m6${ph}`} x={x as number} y={G + 70 + hop(ph as number)} s={1.15} t={t} flip={(x as number) > 540} kit={bare(k as InkKit)} keys={[[0, "laugh"]]} {...cheer(t, ph as number)} ph={ph as number} />)}
      <Man id="e6" x={370} y={G + 160 + hop(0)} s={1.45} t={t} kit={bare(EDDIE)} keys={[[0, "happy"], [0.3 * d, "laugh"]]} {...cheer(t, 0)} look={[6, -3]} />
      <Man id="t6" x={720} y={G + 160 + hop(1.5)} s={1.45} t={t} flip kit={bare(TOMMY)} keys={[[0, "laugh"]]} {...cheer(t, 1.5)} look={[-6, -3]} ph={1} />
      {[[400, -120, "#5F6A3C"], [680, 140, "#66703F"], [160, 60, "#66703F"], [880, -80, "#5A643A"]].map(([x, dx, c], i) => <Tossed key={i} u={u} at={0.08 + i * 0.07} x={x as number} dx={dx as number} y={G - 300} c={c as string} i={i} />)}
    </Cam></g>; };
// 7. dusk at camp: the Sarge holds a match to the bonfire pile, everyone leaning in
const S7: React.FC<ShotP> = ({ t, u, d }) => { const fx = 560, sx = 330, ss = 1.4, catchK = 0.22 * sm(0.82, 1, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1240, 1.25], [1, 520, 1300, 1.45]]} bg={<Camp G={G} t={t} id="c7" sky="dusk" warm={0.15 + catchK} fx={fx} />}>
      <Man id="m7a" x={130} y={G - 40} s={1.15} t={t} kit={bare(MATE_A)} keys={[[0, "curious"]]} pose={inkStand(t, 3, { lean: 14 })} ph={3} />
      <Man id="e7" x={790} s={1.35} t={t} flip kit={bare(EDDIE)} keys={[[0, "curious"], [0.8 * d, "happy"]]} pose={inkStand(t, 0, { lean: 16 })} look={[-6, 4]} />
      <Man id="t7" x={960} y={G - 30} s={1.3} t={t} flip kit={bare(TOMMY)} keys={[[0, "happy"]]} pose={inkStand(t, 1, { lean: 12 })} look={[-6, 4]} ph={1} />
      <g transform={`translate(${fx} ${G})`}><Bonfire t={t} k={catchK} id="bf7" /></g>
      <Man id="sg7" x={sx} s={ss} t={t} kit={bare(SARGE)} keys={[[0, "calm"], [0.85 * d, "happy"]]} pose={KNEEL(t, 2, { lean: 26 })} tR={bt(sx, G, ss, [fx - 104, G - 46])} gripR="pinch" hold={<Match t={t} id="m7" s={0.9} />} look={[6, 6]} ph={2} />
    </Cam></g>; };

// ===================== 8-15: THE DROP, the party =====================
const S8: React.FC<ShotP> = ({ t, u, d }) => { const fx = 540, k = 0.3 + 0.9 * sm(0, 0.12, u), hop = (ph: number) => -30 * Math.abs(sn(t * 0.17 + ph));
  return <g><Cam u={u} t={t} k={[[0, 540, 1180, 0.98], [1, 540, 1170, 1.08]]} jolt={0.6 * pop(u, 0) * 8} bg={<Camp G={G} t={t} id="c8" warm={1} fx={fx} />}>
      {[[180, MATE_A, 2, 1.0], [900, MATE_B, 3, 1.0]].map(([x, kk, ph, s]) => <Man key={ph as number} id={`m8${ph}`} x={x as number} y={G - 60 + hop(ph as number)} s={s as number} t={t} flip={(x as number) > 540} kit={bare(kk as InkKit)} keys={[[0, "laugh"]]} {...cheer(t, ph as number)} ph={ph as number} />)}
      <g transform={`translate(${fx} ${G - 40})`}><Bonfire t={t} k={k} id="bf8" s={1.15} /></g>
      <Man id="e8" x={300} y={G + 120 + hop(0)} s={1.35} t={t} kit={bare(EDDIE)} keys={[[0, "laugh"]]} {...cheer(t, 0)} look={[6, -3]} />
      <Man id="t8" x={800} y={G + 120 + hop(1.2)} s={1.35} t={t} flip kit={bare(TOMMY)} keys={[[0, "laugh"]]} {...cheer(t, 1.2)} look={[-6, -3]} ph={1} />
      <Man id="sg8" x={1010} y={G + 100 + hop(2.4)} s={1.3} t={t} flip kit={bare(SARGE)} keys={[[0, "laugh"]]} {...cheer(t, 2.4)} ph={2} />
      {[[300, -60], [800, 80], [1010, -120]].map(([x, dx], i) => <Tossed key={i} u={u} at={0.02 + i * 0.1} x={x} dx={dx} y={G - 260} i={i} />)}
    </Cam><Flash k={0.8 * pop(u, 0)} /></g>; };
// 9. close: five tin cups clink in the firelight; each hand grips its cup by the handle from outside; Eddie's has the star
const S9: React.FC<ShotP> = ({ t, u }) => { const c: V2 = [540, 1080], clink = sm(0.15, 0.38, u) * (1 - 0.4 * sm(0.45, 0.8, u)), R = 300 - 110 * clink, cs = 3.4, k = 4.6, hit = pop(u, 0.38);
  const arms = [{ a: 190, c: "#74784A" }, { a: 140, c: "#6A6E42" }, { a: 90, c: OLIVE, star: true }, { a: 40, c: "#7E824E" }, { a: -10, c: "#62663E" }];
  const P = arms.map((m, i) => { const r = (m.a * Math.PI) / 180, side = Math.cos(r) < -0.01 ? -1 : 1, bob = (1 - 0.7 * clink) * 10, p: V2 = [c[0] + Math.cos(r) * R + bob * 0.6 * sn(t * 0.06 + i * 1.3), c[1] + Math.sin(r) * R * 0.7 + bob * sn(t * 0.075 + i * 2.1)],
    hdl: V2 = [p[0] + side * 40 * cs, p[1] + 2 * cs], w: V2 = [hdl[0] + Math.cos(r) * 11 * k, hdl[1] + Math.sin(r) * 11 * k]; return { ...m, p, side, w }; });
  return <g><Soft id="s9" c="#3A2018" o={0.3} /><g transform="translate(540 1300)"><Glow id="s9f" r={900} c="#FF8A2A" o={0.8 + 0.08 * sn(t * 0.4)} /></g><Push t={t} u={u} z0={0.96} z1={1.08}>
    {Array.from({ length: 14 }).map((_, i) => { const q = ((t / 90 + i * 0.13) % 1); return <circle key={i} cx={100 + ((i * 137) % 900)} cy={1700 - 1400 * q} r={5 * (1 - q) + 2} fill="#FFC05A" opacity={(1 - q) * 0.8} />; })}
    {P.map((m, i) => <ArmIn key={i} w={m.w} a={m.a + 180} c={m.c} k={k} />)}
    {P.map((m, i) => <g key={i} transform={`translate(${m.p[0]} ${m.p[1]}) rotate(${-m.side * 5 * clink}) scale(${m.side} 1)`}><TinCup s={cs} star={!!m.star} fill={0.7} glint={m.star ? sm(0.3, 0.7, u) : -1} /></g>)}
    {P.map((m, i) => <HandAt key={i} w={m.w} a={m.a + 180} k={k} grip="fist" flipY={Math.cos((m.a * Math.PI) / 180) < 0} />)}
    {hit > 0.05 && Array.from({ length: 10 }).map((_, i) => { const a = -Math.PI * (0.1 + 0.8 * i / 9), r = 60 + 200 * (1 - hit); return <circle key={i} cx={c[0] + Math.cos(a) * r} cy={c[1] - 140 + Math.sin(a) * r * 0.7} r={7} fill="#E8A040" opacity={hit} />; })}
  </Push></g>; };
// 10. dancing round the fire, one soldier plays the accordion
const S10: React.FC<ShotP> = ({ t, u }) => { const fx = 540;
  const ring = [0, 1, 2, 3].map((i) => { const th = t * 0.022 + (i * Math.PI) / 2, x = fx + 290 * Math.cos(th), z = Math.sin(th), s = 1.05 + 0.18 * z, flip = Math.sin(th) > 0; return { i, x, z, s, flip, y: G + 40 + 70 * z, th }; });
  const kits = [bare(EDDIE), bare(TOMMY), bare(MATE_A), bare(MATE_C)];
  const dancer = (m: typeof ring[0]) => <Man key={m.i} id={`d10${m.i}`} x={m.x} y={m.y - 22 * Math.abs(sn(t * 0.17 + m.i))} s={m.s} t={t} flip={m.flip} kit={kits[m.i]} keys={[[0, m.i < 2 ? "laugh" : "happy"]]}
    pose={{ ...gait(Math.abs(m.th) * 330 / m.s, { lean: 6 }), hipY: -14 } as InkPose} tR={m.i % 2 ? V_R : [70, -230]} tL={m.i % 2 ? [-40, -200] : V_L} ph={m.i} />;
  const op = 0.5 + 0.5 * sn(t * 0.18);
  return <g><Cam u={u} t={t} k={[[0, 540, 1160, 1.02], [1, 560, 1150, 1.1]]} bg={<Camp G={G} t={t} id="c10" warm={1} fx={fx} />}>
      {ring.filter((m) => m.z < 0).map(dancer)}
      <g transform={`translate(${fx} ${G - 20})`}><Bonfire t={t} k={1.05} id="bf10" /></g>
      {ring.filter((m) => m.z >= 0).map(dancer)}
      <Man id="acc10" x={110} y={G + 160} s={1.35} t={t} kit={bare(MATE_B)} keys={[[0, "happy"]]} pose={inkStand(t, 4, { lean: 4, tilt: 4 * sn(t * 0.17) })} tR={[110 + 22 * op, -196]} tL={[40 - 22 * op, -196]} gripR="fist" gripL="fist"
        mid={<g transform={`translate(${75} -196)`}><Accordion s={0.62} open={op} /></g>} ph={4} />
    </Cam></g>; };
// 11. arm-wrestling on an ammo crate, the others cheering
const S11: React.FC<ShotP> = ({ t, u }) => { const cx = 540, top = G - 118, wob = 30 * sn(t * 0.05) + 40 * sm(0.6, 1, u), clasp: V2 = [cx + wob * 0.5, top - 64 - 4 * sn(t * 0.3)], ax = 370, bx = 710, ks = 1.35;
  return <g><Cam u={u} t={t} k={[[0, 540, 1220, 1.4], [1, 540, 1210, 1.52]]} bg={<Camp G={G} t={t} id="c11" warm={1} fx={1100} />}>
      <Man id="m11a" x={300} y={G - 70} s={1.05} t={t} kit={bare(MATE_C)} keys={[[0, "laugh"]]} {...cheer(t, 1)} ph={1} />
      <Man id="m11b" x={800} y={G - 70} s={1.05} t={t} flip kit={bare(TOMMY)} keys={[[0, "laugh"]]} {...cheer(t, 2)} ph={2} />
      <Man id="w11a" x={ax} s={ks} t={t} kit={bare(EDDIE)} keys={[[0, "strain"]]} pose={KNEEL(t, 0, { lean: 14 })} tR={bt(ax, G, ks, clasp)} tL={bt(ax, G, ks, [cx - 70, top - 8])} gripR="fist" gripL="rest" look={[6, 2]} />
      <Man id="w11b" x={bx} s={ks} t={t} flip kit={bare(MATE_A)} keys={[[0, "determined"]]} pose={KNEEL(t, 1, { lean: 14 })} tR={bt(bx, G, ks, [clasp[0] + 4, clasp[1] + 4], true)} tL={bt(bx, G, ks, [cx + 70, top - 8], true)} gripR="fist" gripL="rest" look={[6, 2]} ph={1} />
      <g transform={`translate(${cx} ${G})`}><Crate s={1.1} /></g>
    </Cam></g>; };
// 12. close: a bottle pours into Eddie's cup
// 12. the pour: a hand from the upper right holds the bottle by its BODY, the neck tipped down over the cup; the drink falls straight down
// (it leaves the mouth along the neck, then gravity bends it) and disappears behind the cup's front rim. At the end the bottle tips back up.
const S12: React.FC<ShotP> = ({ t, u }) => { const fill = sm(0.08, 0.9, u), cup: V2 = [470 + 4 * sn(t * 0.04), 1240 + 7 * sn(t * 0.055)], cs = 4.2, k = 5, h = cupHand(cup, 160, k, cs);
  const back = sm(0.86, 1, u), th = -122 + 4 * sn(t * 0.07) + 40 * back, r = (th * Math.PI) / 180, bs = 3.3, b: V2 = [665 + 5 * sn(t * 0.05 + 2), 880 - 30 * back + 6 * sn(t * 0.065 + 1)];
  const rot = (x: number, y: number): V2 => [b[0] + (x * Math.cos(r) - y * Math.sin(r)) * bs, b[1] + (x * Math.sin(r) + y * Math.cos(r)) * bs];
  const m = rot(0, -68), body = rot(0, 14), dir: V2 = [Math.sin(r), -Math.cos(r)], flow = sm(0.0, 0.06, u) * (1 - sm(0.84, 0.92, u));
  const land: V2 = [m[0] + dir[0] * 26 - 6, cup[1] - 60], wob = 3 * sn(t * 0.45);
  const P = `M${m[0]} ${m[1]} Q ${m[0] + dir[0] * 34 + wob} ${m[1] + 40} ${land[0] + wob * 0.5} ${land[1]}`;
  const wr: V2 = [body[0] + 40, body[1] - 36];
  return <g><Soft id="s12" c="#3A2018" o={0.3} /><g transform="translate(540 1300)"><Glow id="s12f" r={900} c="#FF8A2A" o={0.75 + 0.08 * sn(t * 0.4)} /></g>
    {Array.from({ length: 12 }).map((_, i) => { const q = ((t / 90 + i * 0.13) % 1); return <circle key={i} cx={100 + ((i * 151) % 900)} cy={1800 - 1500 * q} r={5 * (1 - q) + 2} fill="#FFC05A" opacity={(1 - q) * 0.7} />; })}
    <Push t={t} u={u} z0={1} z1={1.1} cx={500} cy={1100}>
    <ArmIn w={h.w} a={h.a} c={OLIVE} k={k} /><HandAt w={h.w} a={h.a} k={k} part="back" flipY />
    {flow > 0.01 && <g strokeLinecap="round" fill="none"><path d={P} stroke="#9A5A1E" strokeWidth={16 * flow} opacity={0.95} /><path d={P} stroke="#E8A848" strokeWidth={9 * flow} />
      <path d={P} stroke="#FFE2A0" strokeWidth={3 * flow} opacity={0.8} strokeDasharray="30 46" strokeDashoffset={-t * 9} /></g>}
    <g transform={`translate(${cup[0]} ${cup[1]})`}><TinCup s={cs} fill={fill} /></g>
    {flow > 0.3 && [0, 1, 2, 3].map((i) => { const ph = ((t * 0.07 + i * 0.25) % 1), a = (i % 2 ? 1 : -1) * (20 + 14 * i);
      return <circle key={i} cx={land[0] + a * ph} cy={cup[1] - 112 - 46 * Math.sin(Math.PI * ph)} r={4.5 * (1 - ph)} fill="#F0B860" opacity={0.9 * (1 - ph)} />; })}
    <HandAt w={h.w} a={h.a} k={k} part="front" flipY />
    <ArmIn w={wr} a={140} c="#62663E" k={k} />
    <g transform={`translate(${b[0]} ${b[1]}) rotate(${th})`}><BottleG s={bs} /></g>
    <HandAt w={wr} a={140} k={k} grip="fist" />
  </Push></g>; };
// 13. the Sarge on a crate, cup up: TO VICTORY! every cup goes up
const S13: React.FC<ShotP> = ({ t, u, d }) => { const sx = 560, top = G - 118, up = sm(0.08, 0.3, u), R: V2 = L2(TOAST, [84, -318], up);
  return <g><Cam u={u} t={t} k={[[0, 540, 1140, 1.12], [1, 540, 1120, 1.24]]} bg={<Camp G={G} t={t} id="c13" warm={1} fx={140} />}>
      <g transform={`translate(140 ${G - 40})`}><Bonfire t={t} k={1} id="bf13" s={0.9} /></g>
      <g transform={`translate(${sx} ${G})`}><Crate s={1.1} /></g>
      <Man id="sg13" x={sx} y={top} s={1.35} t={t} kit={bare(SARGE)} keys={[[0, "happy"], [0.3 * d, "laugh"]]} pose={inkStand(t, 2, { lean: -2, tilt: -6 })} tR={R} cup talk={tk(u, t, 0.1, 0.6)} look={[6, -4]} ph={2} />
      {[[230, bare(EDDIE), 0, false, 1.3], [370, bare(MATE_A), 1, false, 1.15], [800, bare(TOMMY), 2, true, 1.3], [950, bare(MATE_C), 3, true, 1.15]].map(([x, k, ph, fl, s]) =>
        <Man key={ph as number} id={`m13${ph}`} x={x as number} y={G + 150} s={s as number} t={t} flip={fl as boolean} kit={k as InkKit} keys={[[0, "happy"], [0.35 * d, "laugh"]]} pose={inkStand(t, ph as number, { lean: -2, tilt: -6 })} tR={L2([60, -200], [84, -318], sm(0.12 + 0.03 * (ph as number), 0.36, u))} cup={ph === 0 ? "star" : true} look={[6, -5]} ph={ph as number} />)}
    </Cam><Line u={u} at={0.12} y={330} lines={["TO VICTORY!"]} who="SARGE" c={SH.amberHi} /></g>; };
// 14. Eddie and Tommy on a log; Tommy shows a photo of his girl
const S14: React.FC<ShotP> = ({ t, u, d }) => { const ex = 370, tx = 720, s = 1.5, show = sm(0.05, 0.25, u), ph: V2 = L2([60, -150], [104, -196], show);
  return <g><Cam u={u} t={t} k={[[0, 540, 1180, 1.45], [1, 545, 1190, 1.56]]} bg={<Camp G={G} t={t} id="c14" warm={0.9} fx={1000} tents={false} />}>
      <g transform={`translate(1060 ${G - 220})`}><Glow id="c14f" r={600} c="#FF8A2A" o={0.6} /></g>
      <g transform={`translate(545 ${G})`}><Log s={1.0} w={560} /></g>
      <Man id="e14" x={ex} s={s} t={t} kit={bare(EDDIE)} keys={[[0, "happy"], [0.5 * d, "warm"]]} pose={SEAT(t, { tR: [96, -168], tL: [70, -116] })} cup="star" look={[6, -1]} />
      <Man id="t14" x={tx} s={s} t={t} flip kit={bare(TOMMY)} keys={[[0, "happy"]]} pose={SEAT(t, { tL: [70, -116] })} tR={ph} gripR="pinch" mid={<g transform={`translate(${ph[0] + 24} ${ph[1] - 4}) rotate(-6) scale(-1 1)`}><GirlPhoto s={0.62} /></g>}
        talk={tk(u, t, 0.2, 0.9)} look={[-6, 0]} ph={1} />
    </Cam><Line u={u} at={0.22} y={330} lines={["HOME BY CHRISTMAS,", "EDDIE!"]} who="TOMMY" /></g>; };
// 15. Tommy hands Eddie the bucket; Eddie leaves his star cup on the crate and walks off, looking back
const S15: React.FC<ShotP> = ({ t, u, d }) => { const tx = 330, ts = 1.35, ex0 = 650, es = 1.35, give = u > 0.32, walk = sm(0.52, 1, u), ex = ex0 + 560 * walk, hold: V2 = [98, -186];
  const ep = walk > 0.01 ? (gait((560 * walk) / es, {}) as InkPose) : inkStand(t, 0, { lean: 3 });
  return <g><Cam u={u} t={t} k={[[0, 520, 1200, 1.3], [1, 620, 1200, 1.34]]} bg={<Camp G={G} t={t} id="c15" warm={0.9} fx={100} />}>
      <g transform={`translate(80 ${G - 40})`}><Bonfire t={t} k={1} id="bf15" s={0.8} /></g>
      <g transform={`translate(520 ${G})`}><Crate s={0.9} /></g><g transform={`translate(500 ${G - 118})`}><Glow id="c15c" r={60} o={0.8} /><TinCup s={0.85} fill={0.5} /></g>
      <Man id="t15" x={tx} s={ts} t={t} kit={bare(TOMMY)} keys={[[0, "happy"]]} tR={give ? dr([30, -150], t, 1, 3) : hold} gripR={give ? "rest" : "fist"} talk={tk(u, t, 0.05, 0.4)} ph={1} />
      {!give && <Hang x={tx} y={G} s={ts} tR={hold}><Bucket s={0.75} swingA={4 * sn(t * 0.1)} /></Hang>}
      <Man id="e15" x={ex} s={es} t={t} flip={walk < 0.01} kit={bare(EDDIE)} keys={[[0, "happy"], [0.55 * d, "warm"]]} pose={ep} tR={give ? (walk > 0.01 ? [44, -134] : hold) : dr([30, -150], t, 0, 3)} gripR={give ? "fist" : "rest"} look={walk > 0.01 ? [-6, 0] : [6, 0]} />
      {give && <Hang x={ex} y={G} s={es} tR={walk > 0.01 ? [44, -134] : hold} flip={walk < 0.01}><Bucket s={0.75} swingA={6 * sn(t * 0.15)} /></Hang>}
    </Cam><Line u={u} at={0.04} out={0.55} y={330} lines={["EDDIE, GO FETCH", "MORE WATER!"]} who="TOMMY" /></g>; };

// ===================== 16-21: the stream, the bomber =====================
const S16: React.FC<ShotP> = ({ t, u }) => { const ex = 470, es = 1.3, dip = sm(0.3, 0.6, u), tR: V2 = L2([80, -96], [90, -36], dip), bk: V2 = [ex + (tR[0] + 6) * es, G + (tR[1] - 4) * es];
  return <g><Cam u={u} t={t} k={[[0, 540, 1230, 1.0], [1, 560, 1250, 1.12]]} bg={<Stream G={G} t={t} id="st16" party={1} />}>
      <Man id="e16" x={ex} s={es} t={t} kit={bare(EDDIE)} keys={[[0, "calm"], [0.6 * 143, "warm"]]} pose={KNEEL(t, 0, { lean: 40 })} tR={tR} gripR="fist" look={[6, 6]} />
      <g transform={`translate(${bk[0]} ${bk[1]})`}><Bucket s={1.0} water={dip} /></g>
      {dip > 0.4 && <ellipse cx={bk[0]} cy={G + 50} rx={80 * dip} ry={10} fill="none" stroke="#BFD8F0" strokeWidth={3} opacity={0.6} />}
    </Cam></g>; };
const S17: React.FC<ShotP> = ({ t, u, d }) => { const ex = 470, es = 1.7, up = sm(0.25, 0.55, u);
  return <g><Cam u={u} t={t} k={[[0, 520, 1220, 1.5], [0.4, 520, 1200, 1.5], [1, 540, 860, 1.15]]} bg={<Stream G={G} t={t} id="st17" party={1} />}>
      <Clouds t={t} y={300} o={0.9} sp={0.3} lit="#AFC4E8" />
      <Man id="e17" x={ex} s={es} t={t} kit={bare(EDDIE)} keys={[[0, "calm"], [0.3 * d, "curious"], [0.55 * d, "worried"], [0.8 * d, "scared"]]} pose={KNEEL(t, 0, { lean: 12 - 14 * up, tilt: -18 * up })} tR={[70, -140]} gripR="fist" look={[4, -2 - 7 * up]} />
      <g transform={`translate(${ex + 170} ${G + 30})`}><Bucket s={0.8} water={1} /></g>
    </Cam></g>; };
// 18. the bomber: we look straight up. It comes out of the low cloud bottom-left and flies across the moon to the top right, nose first,
// steady (a heavy plane does not spin), growing as it passes over; the bomb-bay doors open as it crosses the moon.
const S18: React.FC<ShotP> = ({ t, u }) => { const k = u, x = -220 + 1180 * k, y = 1700 - 1240 * k, s = 0.72 + 0.4 * k, bank = 2.5 * sn(t * 0.04);
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.0], [1, 540, 960, 1.05]]} jolt={0.12}>
      <SkyBg id="sk18" sky="night" y={2400} moon={[430, 1000]} />
      <Clouds t={t} y={160} o={0.95} sp={0.6} lit="#9AB0D8" n={6} />
      <g transform={`translate(${x} ${y}) rotate(${50 + bank})`}><Bomber s={s} t={t} doors={sm(0.35, 0.7, u)} /></g>
      <Clouds t={t * 3 + 200} y={1560} o={0.95} c="#22304E" lit="#7A90BC" sp={0.8} n={6} />
    </Cam></g>; };
// 19. nobody hears: the Sarge mid-toast, Tommy raises his cup toward the stream, smiling
const S19: React.FC<ShotP> = ({ t, u, d }) => { const fx = 240;
  return <g><Cam u={u} t={t} k={[[0, 560, 1160, 1.3], [1, 580, 1150, 1.42]]} bg={<Camp G={G} t={t} id="c19" warm={1} fx={fx} />}>
      <g transform={`translate(${520 + 260 * u} ${360 - 60 * u}) rotate(50)`} opacity={0.85}><Bomber s={0.14} t={t} doors={1} rim="#5A6E98" /></g>
      <g transform={`translate(${fx} ${G - 40})`}><Bonfire t={t} k={1} id="bf19" s={0.9} /></g>
      <Man id="sg19" x={470} y={G - 30} s={1.2} t={t} kit={bare(SARGE)} keys={[[0, "laugh"]]} tR={[84, -318]} cup talk={tk(u, t, 0.05, 0.95)} look={[6, -3]} ph={2} />
      <Man id="t19" x={760} y={G + 110} s={1.45} t={t} kit={bare(TOMMY)} keys={[[0, "happy"], [0.4 * d, "warm"]]} tR={L2([60, -200], TOAST, sm(0.1, 0.4, u))} cup look={[6, -2]} ph={1} />
    </Cam></g>; };
const S20: React.FC<ShotP> = ({ t, u }) => { const by = 300 + 1100 * u * u + 300 * u, rot = 8 * sn(t * 0.12);
  return <g><Cam u={u} t={t} k={[[0, 540, 760, 1.2], [1, 540, 1280, 0.95]]}>
      <SkyBg id="sk20" sky="night" y={2400} />
      <Clouds t={t} y={180} o={1} sp={0.5} lit="#9AB0D8" n={7} />
      <g transform={`translate(540 1900)`}><Glow id="s20c" r={600} c="#FF8A2A" o={0.7} /></g>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${510 + i * 20} ${by - 120 - i * 30} v ${-160 - 60 * u}`} stroke="#C8D4EC" strokeWidth={3} opacity={0.35} />)}
      <g transform={`translate(540 ${by}) rotate(${rot})`}><Bomb s={2.1} /></g>
    </Cam></g>; };
// 21. Eddie drops the bucket and runs, shouting TOMMY!!!
const S21: React.FC<ShotP> = ({ t, u, d }) => { const run = sm(0.18, 1, u), ex = 760 - 520 * run, es = 1.4, p = run > 0.01 ? (gait((520 * run) / es, { run: true }) as InkPose) : inkStand(t, 0, { lean: -6 });
  return <g><Cam u={u} t={t} k={[[0, 600, 1220, 1.3], [1, 420, 1220, 1.3]]} bg={<Stream G={G} t={t} id="st21" party={1} />}>
      <g transform={`translate(840 ${G + 20}) rotate(${80 * sm(0.1, 0.3, u)})`}><Bucket s={0.8} water={1 - sm(0.1, 0.3, u)} /></g>
      <Man id="e21" x={ex} s={es} t={t} flip kit={bare(EDDIE)} keys={[[0, "shocked"], [0.25 * d, "scared"]]} pose={p} talk={0.9 * sm(0.2, 0.3, u)} look={[6, -3]} />
    </Cam><Line u={u} at={0.22} y={330} lines={["TOMMY!!!"]} who="EDDIE" s={1.3} /></g>; };

// ===================== 22-24: THE BOMB (silence) =====================
const S22: React.FC<ShotP> = ({ t, u }) => { const f = u < 0.02 ? 1 : Math.exp(-(u - 0.02) * 9), fall = sm(0.02, 0.15, u);
  return <g><Cam u={u} t={t} k={[[0, 420, 1240, 1.1], [1, 440, 1260, 1.18]]} jolt={1.4 * Math.exp(-u * 8)} bg={<Stream G={G} t={t} id="st22" party={0} flash={f} />}>
      <SmokeCols t={t + 300} y={G - 380} id="s22" xs={[-60]} fire={0.6} c="#2A2830" h={900} />
      <Prone id="e22" x={560} y={G + 10} s={1.35} t={t} kit={bare(EDDIE)} keys={[[0, "pain"]]} reach={0.7} up={30} fall={fall} skates="none" flip />
    </Cam><Flash k={0.95 * f} /></g>; };
const S23: React.FC<ShotP> = ({ t, u, d }) => { const ex = 280, es = 1.45;
  return <g><Cam u={u} t={t} k={[[0, 520, 1220, 1.15], [1, 540, 1230, 1.28]]} bg={<Ash G={G} t={t} id="a23" cx={640} />}>
      <Man id="e23" x={ex} y={G + 150} s={es} t={t} kit={bare(EDDIE)} keys={[[0, "shocked"], [0.4 * d, "pain"]]} pose={KNEEL(t, 0, { lean: 14, tilt: 6 })} tR={[70, -120]} tL={[50, -116]} gripR="fist" gripL="fist" look={[6, 2]} blink={0.2} />
    </Cam></g>; };
const S24: React.FC<ShotP> = ({ t, u }) => { const lift = sm(0.1, 0.8, u), c: V2 = [540, 1300 - 260 * lift];
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#2A2628" /><rect x={-200} y={1380} width={1500} height={800} fill="#1A1616" />
    {Array.from({ length: 10 }).map((_, i) => { const q = ((t / 120 + i * 0.17) % 1); return <circle key={i} cx={80 + ((i * 113) % 920)} cy={1500 - 1200 * q} r={4 * (1 - q) + 1.5} fill="#FF9A3A" opacity={(1 - q) * 0.8} />; })}
    <g transform={`translate(${c[0]} ${c[1]})`}><Glow id="s24g" r={420} o={0.55 * lift} /></g>
    <TwoHandsCup t={t} u={u} c={c} sleeve={OLIVE} cs={6.4} dent={1} soot={0.8} glint={sm(0.55, 0.95, u)} rot={2 * sn(t * 0.05)} /></g>; };

// ===================== 25-26: today, the moral =====================
const S25: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 560, 1120, 1.42], [1, 570, 1110, 1.52]]} bg={<Home G={G} t={t} />}>
    {gpaCup(t, [[0, "sad"], [0.5 * d, "moved"]], { tilt: 12, talk: tk(u, t, 0.1, 0.85) })}
    <KidStand t={t} keys={[[0, "sad"]]} x={330} s={1.15} lean={8} tR={[96, -176]} look={[6, -3]} />
  </Cam><Line u={u} at={0.1} y={330} lines={["WE CELEBRATED", "TOO EARLY."]} who="GRANDPA" /></g>;
const S26: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 660, 1100, 1.7], [1, 680, 1060, 2.0]]} bg={<Home G={G} t={t} />}>
    {gpaCup(t, [[0, "moved"], [0.5 * d, "warm"]], { tilt: 2, look: [-3, 0], talk: tk(u, t, 0.02, 0.33) + tk(u, t, 0.44, 0.88) })}
  </Cam>
  <Line u={u} at={0.02} out={0.42} y={330} lines={["NEVER LOWER", "YOUR GUARD..."]} who="GRANDPA" />
  <Line u={u} at={0.44} y={330} lines={["...EVEN WHEN YOU", "THINK YOU'VE WON."]} c={SH.amberHi} /></g>;

export const CUP_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26];
export const CUP_LINES = ["GRANDPA... WHY DO YOU NEVER DRINK FROM THIS CUP?", "BECAUSE THE LAST TIME I RAISED IT... I WAS THE ONLY ONE WHO LOWERED IT.", "(1944: the trench)", "(the enemy runs)",
  "THEY'RE RUNNING! / WE WON, BOYS!", "(out of the trench)", "(the match)", "(DROP: the bonfire)", "(cups clink)", "(dancing)", "(arm-wrestling)", "(the pour)", "TO VICTORY!", "HOME BY CHRISTMAS, EDDIE!",
  "GO FETCH MORE WATER!", "(the stream)", "(the drone)", "(the bomber)", "(nobody hears)", "(the bomb)", "TOMMY!!!", "(FLASH, silence)", "(the ash)", "(the cup)", "WE CELEBRATED TOO EARLY.",
  "NEVER LOWER YOUR GUARD... EVEN WHEN YOU THINK YOU'VE WON."];
// beat pulse: a small zoom kick on each beat of the drop (none in the silence)
export const pulseAt = (i: number, t: number) => { if (i >= 21) return 0; const g = STARTS[i] + t / FPS, q = (((g % BEAT) + BEAT) % BEAT) / BEAT; return (i >= DROP_I ? 0.014 : 0.006) * Math.exp(-q * 7); };
export const CupSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = CUP_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} /></svg></PulseCtx.Provider>; };
export { DUR_S, STARTS };
