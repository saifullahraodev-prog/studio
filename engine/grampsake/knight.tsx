// Grampsake Short #8 "The Tin Knight" (script: videos/2027-01-02-gs-tin-knight/script.md).
// v2 (script-v2.md): 39 shots on "X-COOL! (Instrumental Ultra Slowed)" from 0:20.204 (knight-beat.ts). Shot props: t = frames into the shot, d = length, u = t / d.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink as Ink0, INKC, InkHand } from "../stick/ink";
import { FilmFinish, LightCtx, LIGHTS, Lit, WhipBlur } from "./finish";
import type { Light } from "./finish";
import { WDefs } from "../stick/ink-world";
import { gait, stand } from "../stick/motion";
import { dr as dr0, face, Hang, nod, tag, tk } from "./life";
import { Glow, GRANDPA, KID, NameTag, SH } from "./kit";
import { BACK_I, BEAT, COIL_I, DIP_I, DUR_S, FPS, OUT_I, SIL_I, STARTS, TODAY_I } from "./knight-beat";
import { Armchair, Cam as Cam0, cl, Flash, Home, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Doorway, Prone } from "./skate-sets";
import { Soft } from "./plane";
import { Axe, Bag, Beam, Blanket, Gurney, gurneyTop, CAPT_LEO, Curtain, FIRE_LEO, FireHelmet, FireRoom, FireWash, FgFire, FL, Flame, Flat, Hallway, Heater, InnerDoor, LEO_KID, MOTHER, NEIGH_A, NEIGH_B, NEIGH_C, OLD_SAM, OxyMask, Phone, SAM, SideTable, SmokeAlarm, SmokeRoof, SOOT, Sparks, Stairs, ARM_K, stairY, Station, Street, Street18, Stretcher, TinKnight, Torch, Wrap } from "./knight-sets";

export type ShotP = { t: number; d: number; u: number };
// v2.2 finish (Unsaid Stories lighting kit): every figure is lit by its shot's one key light; the drawing itself is unchanged
const Ink: typeof Ink0 = (p) => <Lit id={`l${p.id}`}><Ink0 {...p} /></Lit>;
const ink = INKC.ink, sn = Math.sin;
const G = 1500;
const fr = (x: number) => x - Math.floor(x);
const hashS = (id: string) => { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000; return h / 97; };
// travel that starts from rest and then keeps a steady speed (runs and drags don't slow to a stop at every cut)
const go2 = (a: number, b: number, u: number, p = 0.25) => { const x = cl((u - a) / (b - a)), v = 1 / (1 - p / 2); return x < p ? (v * x * x) / (2 * p) : v * (x - p / 2); };
const lin = (u: number) => cl(u);
const pop = (u: number, at: number) => (u >= at ? Math.exp(-(u - at) * 30) : 0);
const L2 = (a: V2, b: V2, k: number): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// world point -> hand target in body space
const bt = (x: number, y: number, s: number, w: V2, flip?: boolean): V2 => [((flip ? -1 : 1) * (w[0] - x)) / s - 6, (w[1] - y) / s + 4];
type Grip = "rest" | "open" | "fist" | "pinch" | "hold" | "point" | "thumb" | "none";
// v2.1 (owner: "too motionless"): every body breathes and shifts its weight visibly, hands never park, eyes keep looking,
// and the camera keeps travelling through the cut (near-linear moves, no ease-to-a-stop at both ends of every shot)
const inkStand = (t: number, ph = 0, base: InkPose = {}): InkPose => { const br = 2.6 * sn(t * 0.034 + ph * 2.1);  // a slow breath (~3 s)
  return stand(t, ph, { ...base, hipY: (base.hipY ?? 0) + 3 + br, tilt: (base.tilt ?? 0) - 0.8 * br }, 1.9, 0.62) as InkPose; };
const SEAT = (t: number, o: InkPose = {}): InkPose => ({ ...inkStand(t, 0.4, { lean: 10, tilt: 4, hipY: -43, ...o }), footR: [78, 0], footL: [64, -2], tR: [84, -116], tL: [74, -110], ...o });
const dr = (p: V2, t: number, ph = 0, a = 6): V2 => dr0(p, t, ph, Math.max(a, 5) * 1.4);
// eyes: a slow drift plus a small quick re-fixation every ~1.6 s (people never stare frozen)
const eyes = (l: V2, t: number, ph = 0): V2 => { const n = Math.floor(t / 97 + ph), f = t / 97 + ph - n, j = sm(0, 0.08, f), r = (k: number) => fr(Math.sin(k * 12.9898 + ph * 78.233) * 43758.5453) - 0.5;
  const a: V2 = [r(n) * 3, r(n + 0.5) * 2], b: V2 = [r(n + 1) * 3, r(n + 1.5) * 2]; return [l[0] + a[0] + (b[0] - a[0]) * j + 0.8 * sn(t * 0.05 + ph), l[1] + a[1] + (b[1] - a[1]) * j]; };
const Cam: typeof Cam0 = (p) => <Cam0 ease={0.3} hand={1.5} {...p} />;
const KNEEL = (t: number, ph = 0, o: InkPose = {}): InkPose => ({ ...inkStand(t, ph, { lean: 8, hipY: -78, ...o }), footR: [74, 0], footL: [-34, -2], ...o });
const run = (dist: number, s: number): InkPose => gait(Math.abs(dist) / s, { run: true }) as InkPose;
const walk = (dist: number, s: number): InkPose => gait(Math.abs(dist) / s, {}) as InkPose;

type ManP = { id: string; x: number; y?: number; s?: number; t: number; kit: InkKit; keys: [number, InkExpr][]; ph?: number; flip?: boolean; pose?: InkPose; tR?: V2; tL?: V2; gripR?: Grip; gripL?: Grip;
  look?: V2; hold?: React.ReactNode; mid?: React.ReactNode; talk?: number; blink?: number; headProp?: React.ReactNode; shadow?: boolean };
const Man: React.FC<ManP> = ({ id, x, y = G, s = 1.3, t, kit, keys, ph = 0, flip, pose, tR, tL, gripR = "rest", gripL = "rest", look = [6, 0], hold, mid, talk = 0, blink = 0, headProp, shadow }) => {
  const P = pose ?? inkStand(t, ph, { lean: 3 });
  return <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...P, tR: tR ?? P.tR ?? dr([30, -150], t, ph, 3), tL: tL ?? P.tL ?? dr([14, -144], t, ph + 1, 3) }} {...face(t, keys, ph)} look={eyes(look, t, ph + hashS(id))}
    gripR={gripR} gripL={gripL} hold={hold} mid={mid} talk={talk} blink={blink} headProp={headProp} shadow={shadow} />; };

// close-up arms and hands (sleeve from off screen; wrist w; fingers along angle a)
const ArmIn: React.FC<{ w: V2; a: number; c: string; k?: number }> = ({ w, a, c, k = 6 }) => { const r = (a * Math.PI) / 180, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux, hw = 7.2 * k, L = 2000;
  const p = (dx: number, dy: number) => `${w[0] + dx} ${w[1] + dy}`;
  return <g strokeLinejoin="round"><path d={`M${p(-ux * 10 + px * hw, -uy * 10 + py * hw)} L ${p(-ux * L + px * hw * 1.5, -uy * L + py * hw * 1.5)} L ${p(-ux * L - px * hw * 1.5, -uy * L - py * hw * 1.5)} L ${p(-ux * 10 - px * hw, -uy * 10 - py * hw)} Z`} fill={c} stroke={ink} strokeWidth={6} />
    <path d={`M${p(-ux * 70 + px * hw * 1.05, -uy * 70 + py * hw * 1.05)} L ${p(-ux * 70 - px * hw * 1.05, -uy * 70 - py * hw * 1.05)}`} stroke={ink} strokeWidth={4} opacity={0.5} /></g>; };
const HandAt: React.FC<{ w: V2; a: number; k?: number; grip?: Grip; part?: "all" | "back" | "front"; flipY?: boolean }> = ({ w, a, k = 6, grip = "hold", part = "all", flipY }) =>
  <g transform={`translate(${w[0]} ${w[1]}) rotate(${a}) scale(${k} ${flipY ? -k : k})`}><InkHand grip={grip} part={part} /></g>;
// slow push-in + handheld drift for close-ups drawn without a Cam
const Push: React.FC<{ t: number; u: number; z0?: number; z1?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ t, u, z0 = 1, z1 = 1.08, cx = 540, cy = 1080, children }) => {
  const z = z0 + (z1 - z0) * sm(0, 1, u), dx = 6 * sn(t * 0.031) + 3 * sn(t * 0.071), dy = 5 * sn(t * 0.027 + 1) + 2 * sn(t * 0.083);
  return <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>; };

// a person carried in someone's arms (drawn as that carrier's `mid`, body space): cradled across the chest, head forward and up,
// lying at angle rot; wrap = the jacket round little Leo
const CARRIED = (t: number, ph = 0): InkPose => ({ ...inkStand(t, ph, { lean: 0, tilt: -10 }), footR: [-96 + 6 * sn(t * 0.3 + ph), -70], footL: [-84 + 6 * sn(t * 0.3 + ph + 1), -58], tR: [44, -196], tL: [36, -186] });
const Carry: React.FC<{ t: number; kit: InkKit; keys: [number, InkExpr][]; at: V2; s: number; rot?: number; wrap?: boolean; hold?: React.ReactNode; soot?: boolean; look?: V2; id: string; blink?: number }> =
  ({ t, kit, keys, at, s, rot = 74, wrap, hold, soot, look = [4, -4], id, blink = 0 }) =>
  <g transform={`translate(${at[0]} ${at[1] + 3 * sn(t * 0.3)}) rotate(${rot + 3 * sn(t * 0.15)}) scale(${s})`}>
    <g transform="translate(0 170)"><Ink id={id} x={0} y={0} s={1} t={t} flip kit={kit} pose={CARRIED(t)} {...face(t, keys, 2)} look={look} gripR={hold ? "fist" : "rest"} hold={hold} shadow={false} wind={0} headProp={soot ? SOOT : undefined} blink={blink} />
      {wrap && <g transform="scale(-1 1)"><Wrap /></g>}</g></g>;
// hands that hold a cradled person: right under the back, left under the knees
const CR_R: V2 = [20, -190], CR_L: V2 = [112, -222];

// ===================== 1-2: today, the knight =====================
const BLUE = "#3F7FB8";
const TwoHandsKnight: React.FC<{ t: number; c: V2; sleeve: string; ks?: number; melt?: number; glint?: number; soot?: number; rot?: number }> = ({ t, c, sleeve, ks = 5, melt = 1, glint = -1, soot = 0.4, rot = 0 }) => {
  const k = 6, R = 40 * ks + 7 * k, r = (rot * Math.PI) / 180, wL: V2 = [c[0] - R * Math.cos(r), c[1] - R * Math.sin(r) + 20], wR: V2 = [c[0] + R * Math.cos(r), c[1] + R * Math.sin(r) + 20];
  return <g><ArmIn w={wL} a={-16 + rot} c={sleeve} /><ArmIn w={wR} a={196 + rot} c={sleeve} />
    <HandAt w={wL} a={rot - 10} part="back" /><HandAt w={wR} a={rot + 190} part="back" flipY />
    <g transform={`translate(${c[0]} ${c[1] + 3 * sn(t * 0.06) + 50 * ks}) rotate(${rot})`}><TinKnight s={ks} melt={melt} glint={glint} soot={soot} /></g>
    <HandAt w={wL} a={rot - 10} part="front" /><HandAt w={wR} a={rot + 190} part="front" flipY /></g>; };
const S1: React.FC<ShotP> = ({ t, u }) => <g><Soft id="k1" c="#3A3040" o={0.55} /><g transform="translate(540 1060)"><Glow id="k1g" r={560} o={0.75} /></g>
  <Push t={t} u={u} z0={1} z1={1.12} cy={1080}><TwoHandsKnight t={t} c={[540, 1100 - 30 * sm(0, 1, u)]} sleeve={BLUE} rot={-4 + 8 * sm(0.05, 0.95, u) + 1.6 * sn(t * 0.05)} glint={sm(0.15, 0.8, u)} /></Push>
  <Line u={u} at={0.04} y={330} lines={["GRANDPA... WHY IS", "HIS SHIELD MELTED?"]} /></g>;
const GX = 700, GS = 1.5;
const gpaKnight = (t: number, keys: [number, InkExpr][], o: { talk?: number; tilt?: number; look?: V2 } = {}) => { const c: V2 = [96, -170];
  return <g><Armchair x={GX} y={G} s={GS} />
    <Ink id="gpa" x={GX} y={G} s={GS} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: o.tilt ?? 8, tR: [c[0] - 14, c[1] + 26], tL: dr([70, -112], t, 2, 2) })} {...face(t, keys, 1)} talk={o.talk ?? 0} look={o.look ?? [-6, 4]}
      gripR="pinch" mid={<g transform={`translate(${c[0]} ${c[1] + 2 * sn(t * 0.05)})`}><Glow id="gkg" r={90} o={0.75} /><TinKnight s={0.62} melt={1} soot={0.3} /></g>} />
    <Armchair x={GX} y={G} s={GS} front /></g>; };
const KidStand: React.FC<{ t: number; keys: [number, InkExpr][]; x?: number; s?: number; look?: V2; lean?: number; tR?: V2; talk?: number }> = ({ t, keys, x = 300, s = 1.25, look = [6, -1], lean = 4, tR, talk = 0 }) =>
  <Ink id="kid" x={x} y={G} s={s} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean, tilt: -5 }), tR: tR ?? dr([40, -150], t, 1, 3), tL: dr([20, -150], t, 2, 3) }} {...face(t, keys)} look={look} talk={talk} />;
const S2: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 560, 1120, 1.45], [1, 580, 1100, 1.6]]} bg={<Home G={G} t={t} />}>
    {gpaKnight(t, [[0, "warm"], [0.68 * d, "moved"]], { tilt: 12 - 10 * sm(0.65, 0.78, u), talk: tk(u, t, 0.02, 0.62) + tk(u, t, 0.76, 0.98) })}
    <KidStand t={t} keys={[[0, "curious"], [0.74 * d, "solemn"]]} />
  </Cam>
  <NameTag x={760} y={600} label="GRANDPA" o={tag(u)} s={1.2} />
  <Line u={u} at={0.02} out={0.7} y={330} lines={["BECAUSE HE WALKED", "INTO FIRE..."]} />
  <Line u={u} at={0.74} y={330} lines={["...TWICE."]} c={SH.amberHi} s={1.3} /></g>;

// ===================== montage A: 1968, the street (full energy) =====================
// the Street building (bx 300): top-floor windows at y 380..570; the doorway 480..700
const A1: React.FC<ShotP> = ({ t, u }) => { const b = pop(u, 0.04), wx = 830, wy = 475, q = sm(0.02, 1, u);
  return <g><Cam u={u} t={t} k={[[0, 830, 560, 2.0], [1, 800, 820, 1.5]]} jolt={1.4 * b + 0.1} bg={<Street G={G} t={t} id="a1" />}>
      <g transform={`translate(${wx} ${wy + 95})`}><Flame t={t} k={1.3 + 0.7 * sm(0, 0.25, u)} w={1.4} ph={2} /></g>
      <g transform={`translate(${wx} ${wy})`}><Glow id="a1g" r={420} c="#FFB040" o={0.4 + 0.5 * b} /></g>
      {Array.from({ length: 14 }).map((_, i) => { const vx = (fr(i * 0.37) - 0.5) * 520, vy = -120 - 200 * fr(i * 0.61), x = wx + vx * q, y = wy + vy * q + 1500 * q * q, r = 30 * fr(i * 0.53) + 200 * q * (i % 2 ? 1 : -1);
        return <path key={i} d={`M0 -${10 + 8 * (i % 3)} L ${8 + (i % 4) * 3} 8 L -9 6 Z`} transform={`translate(${x} ${y}) rotate(${r})`} fill="#CFE4F4" opacity={0.85} stroke="#5A7A9A" strokeWidth={1.5} />; })}
    </Cam><Flash k={0.45 * b} /><Line u={u} at={0} y={330} lines={["1968"]} s={0.85} c={SH.amberHi} /></g>; };
const A2: React.FC<ShotP> = ({ t, u, d }) => { const r1 = lin(u), r2 = lin(u + 0.3), cg = (ph: number) => Math.abs(sn(t * 0.3 + ph)) * 0.7;
  return <g><Cam u={u} t={t} k={[[0, 600, 1100, 0.95], [1, 520, 1130, 1.02]]} jolt={0.15} bg={<Street G={G} t={t} id="a2" />}>
      <Man id="a2c" x={600 - 520 * r1} y={G + 40 + 220 * r1} s={1.05 + 0.4 * r1} t={t} flip kit={NEIGH_C} keys={[[0, "alarm"]]} pose={run(520 * r1 + 200, 1.2)} look={[6, -2]} ph={1} />
      <Man id="a2b" x={500 + 150 * r2} y={G + 20 + 120 * r2} s={1.0 + 0.2 * r2} t={t} kit={NEIGH_B} keys={[[0, "alarm"]]} pose={run(150 * r2 + 300, 1.1)} look={[6, -2]} ph={2} />
      <Man id="a2a" x={1010} y={G + 300} s={1.55} t={t} flip kit={NEIGH_A} keys={[[0, "pain"]]} pose={inkStand(t, 3, { lean: 24 + 6 * cg(0), tilt: 10 })} tR={[70, -200]} tL={[60, -180]} gripR="fist" gripL="fist" talk={cg(1)} look={[-6, 4]} ph={3} />
    </Cam></g>; };
// the mother catches Sam's sleeve and points back up at the building
const A3: React.FC<ShotP> = ({ t, u, d }) => { const sx = 690, ss = 1.3, mx = 460, ms = 1.3, grab = sm(0, 0.3, u), arm: V2 = [sx - 40 * ss, G - 196 * ss + 4 * sn(t * 0.2)];
  return <g><Cam u={u} t={t} k={[[0, 580, 1160, 1.5], [1, 570, 1150, 1.62]]} bg={<Street G={G} t={t} id="a3" bx={-200} />}>
      <Hang x={sx} y={G} s={ss} tR={[44, -134]} flip><g transform="rotate(4)"><Bag s={0.9} /></g></Hang>
      <Man id="sam3" x={sx} s={ss} t={t} flip kit={SAM} keys={[[0, "alarm"], [0.6 * d, "resolve"]]} pose={inkStand(t, 0, { lean: 4 })} tR={[44, -134]} gripR="fist" tL={[30, -196]} look={[6, -4 - 4 * sm(0.4, 0.7, u)]} />
      <Man id="mo3" x={mx} s={ms} t={t} kit={MOTHER} keys={[[0, "alarm"]]} pose={inkStand(t, 0, { lean: 14, tilt: -4 })} tR={L2(dr([40, -150], t, 0, 4), bt(mx, G, ms, arm), grab)} gripR={grab > 0.6 ? "fist" : "open"}
        tL={dr([-110, -392], t, 1, 6)} gripL="point" talk={tk(u, t, 0.05, 1.02)} look={[6, -3]} />
    </Cam><Line u={u} at={0.05} y={330} lines={["MY BOY...", "HE'S STILL IN THERE."]} who="MOTHER" /></g>; };
// Sam lets the bag go (apples roll) and sprints for the doorway
const A4: React.FC<ShotP> = ({ t, u, d }) => { const s = 1.3, go = go2(0.12, 1, u), x = 180 + 560 * go, drop = sm(0, 0.22, u), hand: V2 = [44, -134], bx0 = 180 + 6 + 44 * s;
  const p = go > 0.01 ? run(560 * go, s) : inkStand(t, 0, { lean: 10 });
  return <g><Cam u={u} t={t} k={[[0, 380, 1180, 1.1], [1, 640, 1150, 1.18]]} jolt={0.2} bg={<Street G={G} t={t} id="a4" bx={480} />}>
      {drop < 1 ? <Hang x={180} y={G} s={s} tR={hand}><g transform={`translate(0 ${150 * drop * drop}) rotate(${40 * drop})`}><Bag s={0.9} /></g></Hang>
        : <g transform={`translate(${bx0 + 20} ${G})`}><g transform="rotate(84)"><Bag s={0.9} /></g></g>}
      {[0, 1, 2].map((i) => { const q = sm(0.2, 1, u), x2 = bx0 + 30 + (120 + 70 * i) * (1 - (1 - q) ** 2); return q > 0 ? <circle key={i} cx={x2} cy={G - 14} r={14} fill="#C0392B" stroke={ink} strokeWidth={3} transform={`rotate(${q * 400} ${x2} ${G - 14})`} /> : null; })}
      <Man id="sam4" x={x} s={s} t={t} kit={SAM} keys={[[0, "resolve"]]} pose={p} tR={drop < 0.25 ? hand : undefined} gripR={drop < 0.25 ? "fist" : "rest"} look={[6, -3]} />
    </Cam><NameTag x={420} y={760} label="SAM, 20" o={tag(u, 0.05)} s={1.15} /><Line u={u} at={0} y={330} lines={["MY BOY...", "HE'S STILL IN THERE."]} who="MOTHER" /></g>; };

// ===================== montage B: inside =====================
const B1: React.FC<ShotP> = ({ t, u }) => { const s = 1.3, x = 900 - 420 * lin(u), y = stairY(x, G), rail: V2 = [x + 50, stairY(x + 50, G) - 230];
  return <g><Cam u={u} t={t} k={[[0, 820, y - 140, 1.15], [1, 560, stairY(560, G) - 140, 1.15]]} jolt={0.15} bg={<Stairs G={G} t={t} id="b1" />}>
      <Man id="sam_b1" x={x} y={y} s={s} t={t} flip kit={SAM} keys={[[0, "resolve"]]} pose={{ ...run(420 * u + 30, s * 0.9), lean: 22, tilt: 8 }} tR={bt(x, y, s, rail, true)} gripR="hold" look={[6, -5]} />
    </Cam><FireWash t={t} id="b1w" k={0.35} /><Line u={u} at={-1} out={0.42} y={330} lines={["MY BOY...", "HE'S STILL IN THERE."]} who="MOTHER" /></g>; };
const B2: React.FC<ShotP> = ({ t, u }) => { const s = 1.35, hit = sm(0.28, 0.4, u), x = 200 + 280 * sm(0, 0.33, u) + 220 * sm(0.45, 1, u), k = pop(u, 0.33);
  return <g><Cam u={u} t={t} k={[[0, 440, 1150, 1.15], [1, 580, 1150, 1.25]]} jolt={1.2 * k + 0.1} bg={<InnerDoor G={G} t={t} id="b2" open={sm(0.3, 0.46, u)} />}>
      <Man id="sam_b2" x={x} s={s} t={t} kit={SAM} keys={[[0, "resolve"]]} pose={{ ...run(x - 180, s), lean: 14 + 16 * hit * (1 - sm(0.45, 0.6, u)) }} tR={hit > 0.1 && u < 0.5 ? [40, -230] : undefined} gripR="fist" look={[6, -1]} />
    </Cam><Flash k={0.3 * k} /></g>; };
// under the table: little Leo holding the tin knight; Sam reaches in and draws him out
const LX3 = 610;
const B3: React.FC<ShotP> = ({ t, u, d }) => { const sx = 300, ss = 1.35, reach = sm(0.05, 0.4, u), pull = sm(0.5, 1, u), lx = LX3 - 160 * pull, sob = 0.3 * Math.abs(sn(t * 0.4)) * (1 - pull);
  const back: V2 = [lx - 40, G - 120 + 4 * sn(t * 0.2)];
  return <g><Cam u={u} t={t} k={[[0, 480, 1200, 1.15], [1, 460, 1220, 1.28]]} bg={<FireRoom G={G} t={t} id="b3" table={false} />}>
      <Man id="leo_b3" x={lx} s={0.66} t={t} flip kit={LEO_KID} keys={[[0, "worried"], [0.45 * d, "solemn"]]} pose={KNEEL(t, 2, { lean: 10 + 10 * pull })} tR={dr([46, -196], t, 2, 2)} tL={[40, -206]} gripR="fist" gripL="fist" hold={<TinKnight s={0.9} melt={0} />} look={[6, -2 - 4 * reach]} headProp={SOOT} talk={sob} ph={2} />
      <g transform={`translate(560 ${G})`}><rect x={-260} y={-220} width={520} height={34} fill="#6A4430" stroke={ink} strokeWidth={6} /><path d="M-230 -186 V0 M230 -186 V0" stroke={ink} strokeWidth={16} /><path d="M-230 -186 V0 M230 -186 V0" stroke="#5A3A26" strokeWidth={9} />
        <path d="M-280 -250 Q -200 -270 -150 -224 H 230 Q 290 -270 290 -220" fill="#E8DCC4" stroke={ink} strokeWidth={5} /></g>
      <Man id="sam_b3" x={sx} s={ss} t={t} kit={SAM} keys={[[0, "resolve"], [0.5 * d, "solemn"]]} pose={KNEEL(t, 0, { lean: 28 - 10 * pull })} tR={L2(dr([40, -160], t, 0, 3), bt(sx, G, ss, back), reach)} gripR={reach > 0.6 ? "hold" : "open"} tL={L2(dr([20, -150], t, 1, 3), bt(sx, G, ss, [lx - 20, G - 70]), pull)} gripL="hold" look={[6, 4]} headProp={SOOT} />
    </Cam><FgFire t={t} y={G + 400} seed={2} /></g>; };
// the beam comes down where they just were
const B4: React.FC<ShotP> = ({ t, u, d }) => { const s = 1.35, x = 880 - 560 * lin(u), bm = 0.1 + u * 1.15, hit = pop(bm, 0.55);
  return <g><Cam u={u} t={t} k={[[0, 740, 1160, 1.05], [1, 460, 1170, 1.1]]} jolt={1.3 * hit + 0.15} bg={<FireRoom G={G} t={t} id="b4" beam={bm} bx={720} />}>
      <Man id="sam_b4" x={x} s={s} t={t} flip kit={SAM} keys={[[0, "resolve"]]} pose={run(560 * u + 60, s)} tR={CR_R} tL={CR_L} gripR="hold" gripL="hold" look={[6, -1]} headProp={SOOT}
        mid={<Carry t={t} id="leo_b4" kit={LEO_KID} keys={[[0, "worried"]]} at={[60, -204]} s={0.56} wrap soot look={[3, -6]} hold={<TinKnight s={0.9} melt={0} />} />} />
      <FgFire t={t} y={G + 380} seed={1} />
    </Cam><Flash k={0.3 * hit} /><FireWash t={t} id="b4w" k={0.45} /></g>; };
const B5: React.FC<ShotP> = ({ t, u, d }) => { const out = sm(0, 0.55, u), fall = sm(0.25, 0.85, u), s = 1.1 + 0.45 * out, x = 590 - 160 * out, y = G + 280 * out, cheer = sm(0.6, 0.8, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1160, 0.9], [1, 540, 1260, 1.0]]} jolt={0.9 * pop(u, 0.3) + 0.1} bg={<Street G={G} t={t} id="b5" fall={fall} />}>
      <Man id="b5a" x={130} y={G + 240} s={1.35} t={t} kit={NEIGH_A} keys={[[0, "worried"], [0.65 * d, "relief"]]} pose={inkStand(t, 1, { lean: 6 })} tR={cheer > 0.5 ? dr([96, -312], t, 1, 6) : undefined} tL={cheer > 0.5 ? dr([-90, -316], t, 2, 6) : undefined} look={[6, -2]} ph={1} />
      <Man id="b5c" x={1000} y={G + 230} s={1.3} t={t} flip kit={NEIGH_C} keys={[[0, "alarm"], [0.65 * d, "relief"]]} pose={inkStand(t, 2, { lean: 6 })} tR={cheer > 0.5 ? dr([96, -312], t, 2, 6) : undefined} tL={cheer > 0.5 ? dr([-90, -316], t, 3, 6) : undefined} look={[-6, -2]} ph={2} />
      <Man id="sam_b5" x={x} y={y} s={s} t={t} flip kit={SAM} keys={[[0, "resolve"], [0.6 * d, "relief"]]} pose={out < 1 ? run(160 * out + 40, s * 0.5) : inkStand(t, 0, { lean: 8 })} tR={CR_R} tL={CR_L} gripR="hold" gripL="hold" look={[6, 2]} headProp={SOOT}
        mid={<Carry t={t} id="leo_b5" kit={LEO_KID} keys={[[0, "worried"], [0.7 * d, "relief"]]} at={[60, -204]} s={0.56} wrap soot look={[3, -6]} hold={<TinKnight s={0.9} />} />} />
      <Sparks t={t * 2} x0={300} x1={900} y={G} h={700} n={16} k={fall} />
    </Cam><Flash k={0.3 * pop(u, 0.3)} /></g>; };

// ===================== the dip: the street after, the gift =====================
// Sam sets Leo down and coughs; the mother runs in and kneels behind her boy
const SX = 700, SS = 1.3, LXG = 420, LS = 1.15, MX = 250;
const D1: React.FC<ShotP> = ({ t, u, d }) => { const set = sm(0, 0.4, u), cough = sm(0.45, 0.55, u) * (1 - sm(0.9, 1, u)), cg = Math.abs(sn(t * 0.35)) * cough, run1 = sm(0.1, 0.65, u), mx = -180 + (MX + 180) * run1;
  const shoulder: V2 = [LXG + 30 * LS, G - 236 * LS];
  return <g><Cam u={u} t={t} k={[[0, 520, 1210, 1.4], [1, 520, 1200, 1.5]]} bg={<Street G={G} t={t} id="d1" bx={-260} fire={0.6} />}>
      <Man id="mo_d1" x={mx} s={1.25} t={t} kit={MOTHER} keys={[[0, "alarm"], [0.7 * d, "moved"]]} pose={run1 < 1 ? run((MX + 180) * run1 + 180, 1.25) : KNEEL(t, 1, { lean: 16 })}
        tR={run1 >= 1 ? L2(bt(MX, G, 1.25, [LXG - 40, G - 150]), bt(MX, G, 1.25, [LXG - 22, G - 250]), sm(0.66, 0.8, u)) : undefined} gripR="open"
        tL={run1 >= 1 ? L2(bt(MX, G, 1.25, [LXG - 30, G - 140]), bt(MX, G, 1.25, [LXG + 6, G - 205]), sm(0.68, 0.84, u)) : undefined} gripL="open" look={[6, -2]} ph={1} />
      <Man id="leo_d1" x={LXG} s={LS} t={t} kit={LEO_KID} keys={[[0, "worried"], [0.6 * d, "solemn"]]} pose={inkStand(t, 2, { lean: 6, tilt: -4 })} tR={[32, -166]} gripR="fist" hold={<TinKnight s={0.62} />} tL={[22, -150]} gripL="hold" look={[6, -3]} headProp={SOOT} ph={2} />
      <Man id="sam_d1" x={SX} s={SS} t={t} flip kit={SAM} keys={[[0, "solemn"], [0.45 * d, "pain"], [0.9 * d, "relief"]]} pose={KNEEL(t, 0, { lean: 14 + 10 * cg, tilt: 6 * cg })}
        tR={L2(bt(SX, G, SS, shoulder, true), [60, -96], set)} gripR={set < 0.5 ? "hold" : "rest"} tL={L2([54, -92], [30, -186 + 4 * cg], sm(0.4, 0.52, u) * (1 - sm(0.88, 1, u)))} gripL="open" talk={cg} look={[-6, 4]} headProp={SOOT} />
    </Cam></g>; };
// Leo gives him the tin knight (scorched): "You're a real knight."
const D2: React.FC<ShotP> = ({ t, u, d }) => { const lx = LXG, ls = LS, sx = SX, ss = SS, give = sm(0.1, 0.45, u), back = sm(0.5, 0.78, u), palm: V2 = [sx - 120, G - 190];
  const k0: V2 = [lx + 70 * ls, G - 210 * ls + 3 * sn(t * 0.07)], kp = L2(k0, [palm[0] - 2, palm[1] - 18], give), held: V2 = bt(lx, G, ls, [kp[0] - 8, kp[1] + 14]);
  const lHand = L2(held, dr([30, -150], t, 2, 3), back), closed = sm(0.48, 0.6, u);
  return <g><Cam u={u} t={t} k={[[0, 520, 1200, 1.5], [1, 540, 1190, 1.65]]} bg={<Street G={G} t={t} id="d2" bx={-260} fire={0.6} />}>
      <Man id="mo_d2" x={MX} s={1.25} t={t} kit={MOTHER} keys={[[0, "moved"]]} pose={KNEEL(t, 1, { lean: 16 })} tR={bt(MX, G, 1.25, [lx - 22, G - 250])} gripR="open" tL={bt(MX, G, 1.25, [lx + 6, G - 205])} gripL="open" look={[6, -2]} ph={1} />
      <Man id="sam_d2" x={sx} s={ss} t={t} flip kit={SAM} keys={[[0, "relief"], [0.5 * d, "moved"]]} pose={KNEEL(t, 0, { lean: 14 })} tR={bt(sx, G, ss, [palm[0], palm[1] + 4 * sn(t * 0.05)], true)} gripR={closed > 0.5 ? "hold" : "open"} tL={[60, -96]} gripL="rest" look={[-6, 2]} headProp={SOOT} />
      <Man id="leo_d2" x={lx} s={ls} t={t} kit={LEO_KID} keys={[[0, "warm"]]} pose={inkStand(t, 2, { lean: 8, tilt: -6 })} tR={lHand} gripR={back > 0.1 ? "rest" : "pinch"} talk={tk(u, t, 0.18, 0.72)} look={[6, -3]} headProp={SOOT} ph={2} />
      <g transform={`translate(${kp[0]} ${kp[1] - 30})`}><Glow id="d2g" r={110} o={0.5 + 0.3 * sm(0.3, 0.6, u)} /><g transform={`translate(0 30) rotate(${-8 * (1 - give)})`}><TinKnight s={0.8} /></g></g>
    </Cam><Line u={u} at={0.18} y={330} lines={["YOU'RE A REAL", "KNIGHT."]} who="LEO" /></g>; };

// ===================== 2008: old Sam's flat (same layout in every shot: FL) =====================
const OS = FL.s, CTOP = 400;
const Ceil: React.FC = () => <g><rect x={-700} y={-900} width={2500} height={960} fill="#10172A" /><path d="M-700 60 H 1800" stroke="#2C3450" strokeWidth={10} /></g>;
// the room furniture in front of the Flat walls. curtain drift / burn, heater glow, knight on the table (or not), alarm blink
const Room: React.FC<{ t: number; drift?: number; burn?: number; alarm?: number; heat?: number }> = ({ t, drift = 0, burn = 0, alarm = 0, heat = 1 }) => <g>
  <Ceil /><g transform="translate(760 76)"><SmokeAlarm s={0.8} on={alarm} /></g>
  <Curtain x={FL.curtL} top={CTOP} G={G} w={FL.curtW} t={t} drift={drift} burn={burn} />
  <Heater x={FL.heater} G={G} t={t} g={heat} /></g>;
// old Sam asleep in the armchair, the knight on the right armrest (drawn over the front arm)
const Asleep: React.FC<{ t: number; id: string; knight?: boolean }> = ({ t, id, knight = true }) => <g>
  <Armchair x={FL.chair} y={G} s={OS} />
  <Ink id={id} x={FL.chair} y={G} s={OS} t={t * 0.6} kit={OLD_SAM} pose={SEAT(t * 0.6, { tilt: 16, lean: 4, tR: [92, -120], tL: [80, -116] })} face="calm" blink={1} look={[4, 4]} />
  <Armchair x={FL.chair} y={G} s={OS} front />
  {knight && <g transform={`translate(${ARM_K[0]} ${ARM_K[1]})`}><Glow id={`${id}k`} r={90} o={0.6} /><TinKnight s={0.55} /></g>}</g>;
const blinkOn = (t: number) => (Math.floor(t / 14) % 2 === 0 ? 1 : 0);
// 40 years later: from the knight on the side table back to old Sam asleep, the heater glowing by the curtain
const E1: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, ARM_K[0], ARM_K[1] - 40, 2.5], [0.15, ARM_K[0], ARM_K[1] - 40, 2.5], [1, 600, 1150, 1.0]]} bg={<Flat G={G} t={t} id="e1" dx={FL.door} />}>
    <Room t={t} drift={20 * u} />
    <Asleep t={t} id="os_e1" />
  </Cam><Line u={u} at={0.1} y={300} lines={["40 YEARS LATER", "2008"]} s={0.85} c={SH.amberHi} /></g>;
// the cause: the curtain hem drifts onto the red-hot bars, a thread of smoke
const E2: React.FC<ShotP> = ({ t, u }) => { const e = sm(0, 1, u);
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#141C30" /><Push t={t} u={u} z0={1} z1={1.06} cy={1100}>
      <Heater x={540} G={1560} t={t} s={4} />
      <path d={`M-200 600 L ${260 + 200 * e} 640 Q ${330 + 220 * e} 900 ${300 + 230 * e} 1060 Q 200 1120 -200 1100 Z`} fill="#8A4A4A" stroke={ink} strokeWidth={8} />
      <path d={`M${120 + 150 * e} 650 Q ${190 + 180 * e} 900 ${170 + 190 * e} 1080`} stroke="#6A3434" strokeWidth={12} fill="none" />
      <path d={`M${300 + 230 * e} 1060 Q ${330 + 230 * e} 1000 ${300 + 230 * e} 940 Q ${270 + 230 * e} 880 ${310 + 230 * e} ${820 - 60 * e}`} fill="none" stroke="#9A949A" strokeWidth={10} strokeLinecap="round" opacity={0.25 + 0.5 * e} filter="url(#kb10)" />
      <g transform={`translate(${300 + 230 * e} 1060)`}><Glow id="e2g" r={160} c="#FF7A2A" o={0.5 * e} /></g>
    </Push><rect x={-200} y={-200} width={1500} height={2400} fill="#000" opacity={0.25} /></g>; };
// montage C: the beat slams back
const C1: React.FC<ShotP> = ({ t, u }) => { const k = pop(u, 0), burn = 0.15 + 0.5 * sm(0, 1, u);
  return <g><Cam u={u} t={t} k={[[0, 400, 1080, 1.55], [1, 420, 980, 1.45]]} jolt={1.2 * k + 0.1} bg={<Flat G={G} t={t} id="c1" dx={FL.door} burn={0.2 * u} />}>
      <Room t={t} drift={20} burn={burn} />
      <Asleep t={t} id="os_c1" />
    </Cam><Flash k={0.4 * k} /><FireWash t={t} id="c1w" k={0.3} x={300} y={1100} /></g>; };
const C2: React.FC<ShotP> = ({ t, u }) => { const burn = 0.65 + 0.25 * u;
  return <g><Cam u={u} t={t} k={[[0, 600, 980, 1.0], [1, 620, 900, 1.06]]} bg={<Flat G={G} t={t} id="c2" dx={FL.door} burn={0.3 + 0.3 * u} />}>
      <Room t={t} drift={20} burn={burn} alarm={blinkOn(t)} />
      <SmokeRoof t={t * 3} y={-40 + 220 * u} o={0.6 + 0.3 * u} c="#2E2A30" n={10} />
      <Asleep t={t} id="os_c2" />
    </Cam></g>; };
const C3: React.FC<ShotP> = ({ t, u }) => <g><rect x={-200} y={-200} width={1500} height={2400} fill="#1A1A2A" /><rect x={-200} y={-200} width={1500} height={2400} fill="#FF6A1A" opacity={0.12 + 0.05 * sn(t * 0.5)} />
  <Push t={t} u={u} z0={1} z1={1.1} cy={760}><rect x={-200} y={-200} width={1500} height={820} fill="#10172A" /><path d="M-200 620 H 1300" stroke="#2C3450" strokeWidth={24} />
    <g transform="translate(540 640)"><SmokeAlarm s={4} on={blinkOn(t)} /></g>
    <SmokeRoof t={t * 4} y={1000} o={0.9} c="#2E2A30" n={8} /><SmokeRoof t={t * 3 + 400} y={1400} o={0.7} c="#3A3238" n={8} /></Push></g>;
// his eyes open; he coughs
const BigHead: React.FC<{ t: number; kit: InkKit; keys: [number, InkExpr][]; s: number; id: string; look?: V2; prop?: React.ReactNode; blink?: number; talk?: number; y?: number }> = ({ t, kit, keys, s, id, look = [-5, -2], prop = SOOT, blink, talk = 0, y = 960 }) =>
  <Ink id={id} x={560} y={y + 323 * s} s={s} t={t} flip kit={kit} pose={inkStand(t, 0, { lean: 0 })} {...face(t, keys, 1)} {...(blink !== undefined ? { blink } : {})} talk={talk} look={look} headProp={prop} shadow={false} />;
const C4: React.FC<ShotP> = ({ t, u, d }) => { const cg = Math.abs(sn(t * 0.4)) * sm(0.45, 0.55, u);
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#24304A" /><FireWash t={t} id="c4w" k={0.6} x={200} y={900} />
    <Push t={t} u={u} z0={1} z1={1.06} cy={900}><g transform={`translate(0 ${10 * cg})`}><BigHead t={t} id="h_c4" kit={OLD_SAM} keys={[[0, "calm"], [0.3 * d, "alarm"]]} s={3.6} prop={null} blink={1 - sm(0.12, 0.3, u)} talk={cg} look={[5, -1]} /></g></Push>
    <SmokeRoof t={t * 3} y={200} o={0.6} c="#2E2A30" n={8} /></g>; };
// he takes the knight first; the camera finds the door glowing, smoke pouring in under it; he gets one step, coughing
const FALL_X = 720;
const F1: React.FC<ShotP> = ({ t, u, d }) => { const up = sm(0.08, 0.26, u), take = sm(0, 0.1, u), got = u > 0.1, wk = sm(0.62, 0.82, u), x = FL.chair + (FALL_X - FL.chair) * wk, cg = Math.abs(sn(t * 0.35)) * sm(0.7, 0.78, u);
  const pose: InkPose = u < 0.27 ? { ...inkStand(t, 0, { lean: 10 + 14 * up, tilt: 8, hipY: -43 * (1 - up) }), footR: L2([78, 0], [26, 0], up), footL: L2([64, -2], [-18, 0], up) }
    : u < 0.62 ? inkStand(t, 0, { lean: 12 }) : u < 0.82 ? { ...walk((FALL_X - FL.chair) * wk + 30, OS), lean: 18, tilt: 8 } : inkStand(t, 0, { lean: 20 + 8 * cg, tilt: 10 + 6 * cg });
  return <g><Cam u={u} t={t} k={[[0, 700, 1150, 1.25], [0.3, 700, 1150, 1.2], [0.55, 1060, 1100, 1.15], [0.75, 860, 1150, 1.15], [1, 820, 1170, 1.2]]} bg={<Flat G={G} t={t} id="f1" dx={FL.door} smoke={1} burn={0.5} />}>
      <Room t={t} drift={20} burn={0.95} alarm={blinkOn(t)} />
      <Armchair x={FL.chair} y={G} s={OS} />
      <Man id="os_f1" x={x} s={OS} t={t} kit={OLD_SAM} keys={[[0, "alarm"], [0.4 * d, "worried"], [0.75 * d, "pain"]]} pose={pose}
        tR={got ? [60, -170 + 4 * sn(t * 0.3)] : L2([84, -116], bt(FL.chair, G, OS, [ARM_K[0], ARM_K[1] - 30]), take)} gripR={got ? "hold" : take > 0.5 ? "pinch" : "rest"} hold={got ? <g transform="translate(0 40)"><TinKnight s={0.55} /></g> : undefined}
        tL={dr([30, -150], t, 1, 6)} look={[6, -2]} talk={0.6 * cg} />
      <Armchair x={FL.chair} y={G} s={OS} front />
      {!got && <g transform={`translate(${ARM_K[0]} ${ARM_K[1]})`}><TinKnight s={0.55} /></g>}
    </Cam></g>; };
// he goes down under the smoke, the knight held to his chest (head toward the door)
const F2: React.FC<ShotP> = ({ t, u, d }) => { const dark = 0.45 * sm(0.5, 1, u), buck = sm(0, 0.34, u), q = cl((u - 0.34) / 0.16), f = 0.5 + 0.5 * q * q, hitT = u - 0.5,
    bo = hitT > 0 ? 10 * Math.exp(-hitT * 28) * Math.abs(sn(hitT * 60)) : 0;
  return <g><Cam u={u} t={t} k={[[0, 900, 1250, 1.2], [1, 920, 1300, 1.3]]} jolt={0.6 * pop(u, 0.5)} bg={<Flat G={G} t={t} id="f2" dx={FL.door} smoke={1} burn={0.8} />}>
      <Room t={t} drift={20} burn={1} alarm={blinkOn(t)} />
      {u < 0.34 ? <Ink id="os_f2m" x={FALL_X} y={G} s={OS} t={t} kit={OLD_SAM} pose={{ ...inkStand(t, 0, { lean: 8 + 30 * buck, tilt: 8 * buck, hipY: -58 * buck }), footR: [22, 0], footL: [-14, 0],
          tR: L2([40, -196], [96, -150], buck), tL: L2([20, -150], [84, -128], sm(0.1, 0.34, u)) }} {...face(t, [[0, "pain"]], 0)} look={[6, 6]} gripR="hold" gripL="open" hold={<g transform="translate(0 30)"><TinKnight s={0.55} /></g>} />
        : <g transform={`translate(0 ${-bo})`}><Prone id="os_f2" x={FALL_X} y={G} s={OS} t={t} kit={OLD_SAM} keys={[[0, "pain"], [0.5 * d, "exhausted"]]} reach={0.5} up={20} fall={f} skates="none" gripR="hold" hold={<g transform="translate(0 30)"><TinKnight s={0.55} /></g>} /></g>}
      <SmokeRoof t={t * 3} y={900} o={0.6} c="#2E2A30" n={9} />
    </Cam><rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={dark} /></g>; };

// ===================== montage D: the call =====================
const N1: React.FC<ShotP> = ({ t, u, d }) => { const nx = 250, ns = 1.35;
  return <g><Cam u={u} t={t} k={[[0, 420, 1150, 1.25], [1, 460, 1140, 1.35]]} bg={<Hallway G={G} t={t} id="n1" smoke={0.8} />}>
      <Man id="ng_n1" x={nx} s={ns} t={t} kit={NEIGH_B} keys={[[0, "alarm"], [0.3 * d, "worried"]]} pose={inkStand(t, 1, { lean: 6 })} tR={[-50, -300 + 2 * sn(t * 0.04)]} gripR="hold" hold={<g transform="rotate(-100)"><Phone s={1.2} /></g>} tL={[34, -196]} gripL="rest" talk={tk(u, t, 0.02, 1.02)} look={[6, 2]} />
    </Cam><Line u={u} at={0.02} y={330} lines={["FIRE. APARTMENT 3B.", "THERE'S AN OLD MAN IN THERE."]} s={0.85} who="NEIGHBOUR" /></g>; };
// the bell: the engine rolls out of the bay, pulling away (it squats on its rear wheels, then levels), the wheels turning with the road
const N2: React.FC<ShotP> = ({ t, u, d }) => { const k = Math.pow(u, 1.7), tx = 540 + 900 * k, vx = (900 * 1.7 * Math.pow(u, 0.7)) / d, pitch = -0.9 * sm(0, 0.25, u) * (1 - sm(0.5, 0.9, u));
  return <g><Cam u={u} t={t} k={[[0, 560, 1170, 0.86], [1, 760, 1160, 0.9]]} jolt={0.12} bg={<Station G={G} t={t} id="n2" tx={tx} pitch={pitch} vx={vx} />}><g /></Cam><Line u={u} at={-1} y={330} lines={["FIRE. APARTMENT 3B.", "THERE'S AN OLD MAN IN THERE."]} s={0.85} who="NEIGHBOUR" /></g>; };
// it arrives: braking hard (the nose dips, then rocks back as it stops)
const N3: React.FC<ShotP> = ({ t, u, d }) => { const k = cl(u / 0.72), e = 1 - Math.pow(1 - k, 2.2), q = u - 0.72, vx = k < 1 ? (-1100 * 2.2 * Math.pow(1 - k, 1.2)) / (0.72 * d) : 0;
  const pitch = k < 1 ? 1.4 * sm(0.4, 1, k) : 1.4 * Math.exp(-q * 16) * Math.cos(q * 42);
  return <g><Cam u={u} t={t} k={[[0, 760, 1020, 0.62], [1, 640, 1060, 0.68]]} jolt={0.5 * pop(u, 0.72) + 0.1} bg={<Street18 G={G} t={t} id="n3" tx={1100 * (1 - e)} pitch={pitch} vx={vx} />}><g /></Cam><Line u={u} at={-1} y={330} lines={["FIRE. APARTMENT 3B.", "THERE'S AN OLD MAN IN THERE."]} s={0.85} who="NEIGHBOUR" /></g>; };
// Leo (46) pulls his helmet on and looks up at the window
const N4: React.FC<ShotP> = ({ t, u, d }) => { const lx = 600, ls = 1.75, land = sm(0.1, 0.5, u), on = land >= 1, hy = -470 + 110 * land;
  return <g><Cam u={u} t={t} k={[[0, 560, 1080, 1.45], [1, 560, 1060, 1.55]]} bg={<Street18 G={G} t={t} id="n4" />}>
      <Man id="fl_n4" x={lx} s={ls} t={t} flip kit={FIRE_LEO} keys={[[0, "solemn"], [0.5 * d, "resolve"]]} pose={inkStand(t, 0, { lean: 2 })} tR={on ? dr([30, -150], t, 0, 3) : [-56, hy + 46]} tL={on ? dr([14, -144], t, 1, 3) : [56, hy + 46]} gripR={on ? "rest" : "hold"} gripL={on ? "rest" : "hold"}
        headProp={on ? <FireHelmet /> : undefined} look={[6, -6]} />
      {!on && <g transform={`translate(${lx} ${G + (hy + 9) * ls}) scale(${-ls} ${ls})`}><FireHelmet /></g>}
    </Cam><NameTag x={250} y={900} label="LEO, 46" o={tag(u, 0.1)} s={1.15} /><Line u={u} at={-1} out={0.06} y={330} lines={["FIRE. APARTMENT 3B.", "THERE'S AN OLD MAN IN THERE."]} s={0.85} who="NEIGHBOUR" /><Line u={u} at={0.1} y={330} lines={["THREE-B. ONE INSIDE.", "GO."]} who="CAPTAIN (RADIO)" s={0.9} /></g>; };

// ===================== the rescue =====================
const Debris: React.FC<{ u: number; at: number; x: number; y: number }> = ({ u, at, x, y }) => <g>{Array.from({ length: 7 }).map((_, i) => { const q = sm(at, at + 0.35, u), a = Math.PI * (0.62 + 0.75 * ((i * 0.618) % 1)), v = 260 + 200 * ((i * 0.37) % 1), px = x + Math.cos(a) * v * q, py = y + Math.sin(a) * v * 0.6 * q + 520 * q * q;
  return q > 0 ? <rect key={i} x={px} y={py} width={40 - 4 * i} height={22} rx={3} fill="#5A4636" stroke={ink} strokeWidth={3} transform={`rotate(${i * 50 + 300 * q} ${px} ${py})`} opacity={1 - sm(at + 0.3, at + 0.45, u)} /> : null; })}</g>;
const R1: React.FC<ShotP> = ({ t, u, d }) => { const burst = u >= 0.36, step = sm(0.45, 1, u), fx = 1300 - 120 * step, fs = 1.5, blade = u > 0.12 && !burst;
  return <g><Cam u={u} t={t} k={[[0, 1120, 1120, 1.2], [1, 1060, 1150, 1.25]]} jolt={1.4 * pop(u, 0.12) + 1.6 * pop(u, 0.36)} bg={<Flat G={G} t={t} id="r1" dx={FL.door} smoke={1} burn={0.9} door={burst ? 1 : u > 0.12 ? 0.3 : 0} />}>
      <Room t={t} drift={20} burn={1} alarm={blinkOn(t)} />
      {burst && <g transform={`translate(1310 ${G - 300})`}><Glow id="r1b" r={700} c="#FFB040" o={0.5} /></g>}
      {blade && <g transform={`translate(${FL.door + 150} ${G - 420}) rotate(-80) scale(1.1)`}><g transform="translate(0 150)"><Axe /></g></g>}
      {step > 0 && <Man id="fl_r1" x={fx} y={G - 24} s={fs} t={t} flip kit={FIRE_LEO} keys={[[0, "resolve"]]} pose={walk(120 * step + 10, fs)} tR={[26, -136]} gripR="fist" hold={<g transform="rotate(90)"><Axe s={1.0} /></g>} look={[6, 3]} headProp={<FireHelmet />} />}
      <Prone id="os_r1" x={FALL_X} y={G} s={OS} t={t} kit={OLD_SAM} keys={[[0, "exhausted"]]} reach={0.5} up={8} skates="none" gripR="hold" hold={<g transform="translate(0 30)"><TinKnight s={0.55} /></g>} />
      <Debris u={u} at={0.36} x={1300} y={G - 380} />
      <SmokeRoof t={t * 3} y={900} o={0.5} c="#2E2A30" n={8} />
    </Cam><Flash k={0.6 * pop(u, 0.36)} /><Line u={u} at={-1} out={0.4} y={330} lines={["THREE-B. ONE INSIDE.", "GO."]} who="CAPTAIN (RADIO)" s={0.9} /></g>; };
// low under the smoke, the torch sweeping: "Fire brigade. Can you hear me?"
const R2: React.FC<ShotP> = ({ t, u, d }) => { const fs = 1.5, fx = 1290 - 60 * sm(0, 0.8, u), hand: V2 = [84, -120], hw: V2 = [fx - (hand[0] + 6) * fs, G - 24 + (hand[1] - 4) * fs], a = 168 + 22 * sn(u * 5) * (1 - sm(0.7, 0.9, u)) + 8 * sm(0.7, 0.9, u);
  return <g><Cam u={u} t={t} k={[[0, 1080, 1170, 1.15], [1, 1020, 1200, 1.22]]} bg={<Flat G={G} t={t} id="r2" dx={FL.door} smoke={1} burn={1} door={1} />}>
      <Room t={t} drift={20} burn={1} alarm={blinkOn(t)} />
      <SmokeRoof t={t * 3} y={760} o={0.92} c="#2E2A30" n={10} /><SmokeRoof t={t * 2 + 300} y={1050} o={0.55} c="#3A3238" n={9} />
      <Man id="fl_r2" x={fx} y={G - 24} s={fs} t={t} flip kit={FIRE_LEO} keys={[[0, "resolve"]]} pose={{ ...KNEEL(t, 0, { lean: 26 }), hipY: -60 }} tR={hand} gripR="hold" hold={<Torch s={1.1} />} tL={dr([40, -120], t, 1, 4)} look={[6, 4]} headProp={<FireHelmet />} talk={tk(u, t, 0.1, 0.56)} />
      <Prone id="os_r2" x={FALL_X} y={G} s={OS} t={t} kit={OLD_SAM} keys={[[0, "exhausted"]]} reach={0.5} up={8} skates="none" gripR="hold" hold={<g transform="translate(0 30)"><TinKnight s={0.55} /></g>} />
      <Beam p={hw} a={a} L={900} w={12} o={0.6} id="r2b" />
    </Cam><Line u={u} at={0.1} y={330} lines={["FIRE BRIGADE.", "CAN YOU HEAR ME?"]} who="LEO" /></g>; };
// he finds him, checks his breathing, hooks him under the arms and drags him back toward the door
const R3: React.FC<ShotP> = ({ t, u, d }) => { const fs = 1.5, drag = go2(0.55, 1, u), dx = 300 * drag, px = FALL_X + dx, head: V2 = [px + 440, G - 60];
  const kneel = u < 0.5, lx = kneel ? head[0] + 120 : head[0] + 140 + 10 * sn(t * 0.2), check = sm(0.1, 0.3, u) * (1 - sm(0.4, 0.5, u));
  return <g><Cam u={u} t={t} k={[[0, 1050, 1200, 1.2], [1, 1250, 1200, 1.2]]} bg={<Flat G={G} t={t} id="r3" dx={FL.door} smoke={1} burn={1} door={1} />}>
      <Room t={t} drift={20} burn={1} alarm={blinkOn(t)} />
      <Man id="fl_r3" x={lx} y={G - 24} s={fs} t={t} flip kit={FIRE_LEO} keys={[[0, "resolve"], [0.5 * d, "solemn"]]} pose={kneel ? KNEEL(t, 0, { lean: 30 }) : { ...(gait(-(300 * drag) / fs, { step: 70 }) as InkPose), lean: -8, hipY: -40 }}
        tR={kneel ? L2(dr([40, -150], t, 0, 3), bt(lx, G, fs, [head[0] - 70, G - 70], true), check) : bt(lx, G, fs, [head[0] - 40, G - 90], true)} gripR={kneel ? "open" : "fist"}
        tL={kneel ? [60, -120] : bt(lx, G, fs, [head[0] - 10, G - 100], true)} gripL={kneel ? "hold" : "fist"} hold={kneel ? <Torch s={1.1} /> : undefined} look={[6, 6]} headProp={<FireHelmet />} />
      <Prone id="os_r3" x={px} y={G} s={1.35} t={t} kit={OLD_SAM} keys={[[0, "exhausted"]]} reach={0.5 - 0.3 * drag} up={8 + 18 * drag} skates="none" gripR="hold" hold={u < 0.9 ? <g transform="translate(0 30)"><TinKnight s={0.55} /></g> : undefined} />
      <SmokeRoof t={t * 3} y={760} o={0.85} c="#2E2A30" n={10} />
    </Cam></g>; };
// close on the floor: the dragged hand lets the knight go; it clicks on the boards; the torch beam swings down onto it
const R4: React.FC<ShotP> = ({ t, u }) => { const hp = (q: number) => -40 + 2000 * go2(0, 0.9, q), hx = hp(u), drop = sm(0.3, 0.42, u), bounce = u > 0.42 ? 26 * Math.exp(-(u - 0.42) * 30) * Math.abs(sn((u - 0.42) * 70)) : 0, kx = hp(0.3) - 50, beam = sm(0.62, 0.85, u), hy = 1240 + 6 * sn(hx * 0.02);
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#2A2230" /><rect x={-200} y={1240} width={1500} height={900} fill="#3A2A26" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-200 ${1300 + i * i * 14} H 1300`} stroke="#24140E" strokeWidth={4} opacity={0.6} />)}
    <rect x={-200} y={-200} width={1500} height={2400} fill="#FF6A1A" opacity={0.14 + 0.05 * sn(t * 0.5)} />
    <Push t={t} u={u} z0={1} z1={1.05} cy={1200}>
      <ArmIn w={[hx, hy]} a={180} c="#5A6A8E" k={7} />
      <HandAt w={[hx, hy]} a={180} flipY k={7} grip={drop < 0.5 ? "hold" : "open"} part="back" />
      {drop < 0.5 ? <g transform={`translate(${hx - 30} ${hy + 50})`}><TinKnight s={2.2} /></g>
        : <g transform={`translate(${kx + 30 * drop} ${1420 - bounce}) rotate(${-70 * drop + 10 * sn(u * 40) * (1 - beam)})`}><TinKnight s={2.2} /></g>}
      <HandAt w={[hx, hy]} a={180} flipY k={7} grip={drop < 0.5 ? "hold" : "open"} part="front" />
      {beam > 0 && <g><Beam p={[1300, 300]} a={130 + 6 * (1 - beam)} L={1500} w={10} o={0.7 * beam} id="r4b" /><g transform={`translate(${kx + 30} 1380)`}><Glow id="r4g" r={220} c="#FFF4C8" o={0.6 * beam} /></g></g>}
    </Push><SmokeRoof t={t * 3} y={200} o={0.7} c="#2E2A30" n={8} /></g>; };
// the song's silence: behind the visor he sees the scorch mark
const Q1: React.FC<ShotP> = ({ t, u, d }) => <g><rect x={-200} y={-200} width={1500} height={2400} fill="#1E1A24" /><g transform="translate(540 1500)"><Glow id="q1g" r={700} c="#FFF4C8" o={0.35} /></g>
  <Push t={t} u={u} z0={1} z1={1.1} cy={900}><BigHead t={t} id="h_q1" kit={FIRE_LEO} keys={[[0, "resolve"], [0.35 * d, "solemn"], [0.7 * d, "moved"]]} s={3.8} prop={<g>{SOOT}<FireHelmet visor={1 - sm(0.3, 0.7, u)} /></g>} look={[4, 6]} /></Push>
  <SmokeRoof t={t} y={150} o={0.4} c="#2E2A30" n={7} /></g>;
// he puts the knight back in the old man's hand and closes the fingers over it: "I've got you."
const Q2: React.FC<ShotP> = ({ t, u }) => { const sw: V2 = [430 + 4 * sn(t * 0.05), 1240 + 6 * sm(0.7, 0.8, u) * (1 - sm(0.85, 0.95, u))], give = sm(0.08, 0.45, u), cover = sm(0.5, 0.7, u), lw0: V2 = [900, 860], lw1: V2 = [sw[0] + 150, sw[1] - 150], lw2: V2 = [sw[0] + 110, sw[1] - 70];
  const sq = sm(0.7, 0.8, u) * (1 - sm(0.85, 0.95, u)), lwc = L2(lw1, lw2, cover), lw: V2 = cover > 0 ? [lwc[0], lwc[1] + 4 * sq] : L2(lw0, lw1, give), kp: V2 = [lw[0] - 50, lw[1] + 60];
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#241E26" /><rect x={-200} y={1300} width={1500} height={900} fill="#3A2A26" />
    <g transform="translate(560 1200)"><Glow id="q2g" r={600} c="#FFF4C8" o={0.3} /><Glow id="q2a" r={260} o={0.6 * give} /></g>
    <Push t={t} u={u} z0={1} z1={1.06} cy={1150}>
      <ArmIn w={sw} a={-10} c="#5A6A8E" k={8} /><HandAt w={sw} a={-100} k={8} grip={give > 0.9 ? "hold" : "open"} part="back" />
      {cover < 0.3 && <g transform={`translate(${give < 1 ? kp[0] : sw[0] + 40} ${give < 1 ? kp[1] : sw[1] - 20})`}><TinKnight s={2.0} /></g>}
      <HandAt w={sw} a={-100} k={8} grip={give > 0.9 ? "hold" : "open"} part="front" />
      <ArmIn w={lw} a={-145} c="#B8933E" k={8} /><HandAt w={lw} a={-145 + 40 * cover} k={8} grip={cover > 0.3 ? "fist" : "pinch"} />
    </Push><Line u={u} at={0.5} y={330} lines={["I'VE GOT YOU."]} who="LEO" s={0.9} /></g>; };

// ===================== the beat back: out =====================
const O1: React.FC<ShotP> = ({ t, u, d }) => { const fs = 1.5, go = lin(u), lx = 560 + 520 * go, head: V2 = [lx - 140, G - 60], px = head[0] - 440;
  return <g><Cam u={u} t={t} k={[[0, 560, 1180, 1.05], [1, 820, 1180, 1.1]]} jolt={0.2} bg={<Hallway G={G} t={t} id="o1" broken={1} smoke={1} x={420} />}>
      <Man id="ng_o1" x={60} s={1.25} t={t} kit={NEIGH_B} keys={[[0, "worried"]]} pose={inkStand(t, 1, { lean: 4 })} tR={dr([40, -160], t, 1, 3)} gripR="hold" hold={<Phone s={1.1} />} look={[6, 2]} />
      <Man id="fl_o1" x={lx} y={G - 24} s={fs} t={t} flip kit={FIRE_LEO} keys={[[0, "resolve"]]} pose={{ ...(gait(-(520 * go) / fs, { step: 70 }) as InkPose), lean: -8, hipY: -40 }} tR={bt(lx, G, fs, [head[0] + 30, G - 90], true)} gripR="fist" tL={bt(lx, G, fs, [head[0] + 60, G - 100], true)} gripL="fist" look={[6, 6]} headProp={<FireHelmet />} />
      <Prone id="os_o1" x={px} y={G} s={1.35} t={t} kit={OLD_SAM} keys={[[0, "exhausted"]]} reach={0.2} up={26} skates="none" gripR="hold" hold={<g transform="translate(0 30)"><TinKnight s={0.55} /></g>} />
      <FgFire t={t} y={G + 420} seed={4} />
    </Cam></g>; };
// old Sam lying on his back on the stretcher (head to the left)
const OnBack: React.FC<{ t: number; x: number; y: number; s: number; keys: [number, InkExpr][]; look?: V2; talk?: number; id: string; hand?: React.ReactNode; prop?: React.ReactNode; blink?: number; hR?: V2 }> = ({ t, x, y, s, keys, look = [6, -6], talk = 0, id, hand, prop, blink, hR = [16, -172] }) =>
  <g transform={`translate(${x} ${y}) rotate(-90)`}><Ink id={id} x={0} y={0} s={s} t={t} kit={OLD_SAM} pose={{ ...inkStand(t * 0.5, 0, { lean: 0, tilt: -6 }), tR: hR, tL: [12, -160] }} {...face(t, keys, 1)} {...(blink !== undefined ? { blink } : {})} look={look} talk={talk} shadow={false} wind={0}
    gripR={hand ? "hold" : "rest"} mid={hand} headProp={prop} /></g>;
// old Sam lies on the stretcher: OnBack's origin is his feet, the head lies 390 s to the left; his back rests on the mattress
const lieOn = (cx: number, s: number) => ({ fx: cx + 228 * s, y: gurneyTop(G, s) - 28 * s });
const O2: React.FC<ShotP> = ({ t, u, d }) => { const ss = 1.4, cx = 420, { fx, y } = lieOn(cx, ss), kx = 600, ks = 1.45, br = 3 * sn(t * 0.017), chest: V2 = [fx - 205 * ss, y - 34 * ss - br];
  return <g><Cam u={u} t={t} k={[[0, 540, 1240, 1.05], [1, 560, 1250, 1.15]]} bg={<Street18 G={G} t={t} id="o2" />}>
      <Man id="fl_o2" x={kx} s={ks} t={t} flip kit={FIRE_LEO} keys={[[0, "solemn"], [0.6 * d, "relief"]]} pose={inkStand(t, 0, { lean: 22, tilt: 6 })} tR={bt(kx, G, ks, chest, true)} gripR="open" tL={dr([16, -146], t, 1, 2)} gripL="rest" look={[-6, 5]} headProp={<FireHelmet />} />
      <Gurney cx={cx} G={G} s={ss} id="o2g" />
      <OnBack t={t} id="os_o2" x={fx} y={y} s={ss} keys={[[0, "exhausted"], [0.6 * d, "solemn"]]} hR={[22, -205 + br / ss]} prop={OxyMask} blink={1 - sm(0.35, 0.6, u)} hand={<g transform="translate(0 30)"><TinKnight s={0.5} /></g>} />
      <Blanket x={fx - 95 * ss} y={y + 30 * ss} w={300 * ss} />
      <HandAt w={[chest[0], chest[1]]} a={172} flipY k={ks} grip="rest" />
    </Cam></g>; };
const O3: React.FC<ShotP> = ({ t, u, d }) => { const ss = 1.6, cx = 669, { fx, y } = lieOn(cx, ss), kx = 760, ks = 1.65, lift = sm(0.06, 0.3, u), off = u > 0.32, down = sm(0.32, 0.52, u), xf = sm(0.28, 0.36, u);
  const hR: V2 = off ? L2([-70, -480], [40, -200], down) : [-70 - 10 * lift, -476 - 30 * lift];
  return <g><Cam u={u} t={t} k={[[0, 600, 1060, 1.6], [1, 640, 1020, 1.82]]} bg={<Street18 G={G} t={t} id="o3" />}>
      {xf > 0 && <Hang x={kx} y={G} s={ks} tR={hR} flip><g opacity={xf} transform={`scale(${ks * 0.75}) rotate(${170 + 6 * sn(t * 0.1)}) translate(30 -40)`}><FireHelmet /></g></Hang>}
      <Man id="fl_o3" x={kx} s={ks} t={t} flip kit={FIRE_LEO} keys={[[0, "solemn"], [0.36 * d, "warm"]]} pose={inkStand(t, 0, { lean: 16 })} tR={hR} gripR="hold" tL={dr([16, -146], t, 1, 2)} gripL="rest" look={[-6, 4]}
        headProp={<g>{xf < 1 && <g opacity={1 - xf} transform={`translate(${-24 * lift} ${-80 * lift}) rotate(${-16 * lift})`}><FireHelmet /></g>}{SOOT}</g>}
        talk={tk(u, t, 0.3, 0.6) + tk(u, t, 0.7, 1.0)} />
      <Gurney cx={cx} G={G} s={ss} id="o3g" />
      <OnBack t={t} id="os_o3" x={fx} y={y} s={ss} keys={[[0, "solemn"], [0.75 * d, "moved"]]} look={[6, -2]} prop={OxyMask} />
      <Blanket x={fx - 95 * ss} y={y + 30 * ss} w={300 * ss} />
    </Cam><Line u={u} at={0.3} y={330} lines={["MY TURN...", "SIR KNIGHT."]} who="LEO" c={SH.amberHi} /></g>; };

// ===================== today =====================
const KX = 450;
const T1: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 580, 1120, 1.42], [1, 590, 1110, 1.52]]} bg={<Home G={G} t={t} />}>
    {gpaKnight(t, [[0, "moved"], [0.6 * d, "warm"]], { tilt: 12 + nod(u, t, 0.7, 1, 5) })}
    <KidStand t={t} keys={[[0, "solemn"], [0.3 * d, "curious"], [0.7 * d, "moved"]]} x={KX} s={1.15} lean={6} look={[6, -3]} talk={tk(u, t, 0.02, 0.3) + tk(u, t, 0.55, 0.9)} />
  </Cam><Line u={u} at={0.02} y={330} lines={["SO THE BOY...", "WAS THE FIREMAN?"]} who="KID" /></g>;
const LEND = 250;
const T2: React.FC<ShotP> = ({ t, u, d }) => { const open = sm(0.08, 0.4, u), ent = sm(0.3, 1, u), lx = 120 + (LEND - 120) * ent, ls = 1.4, turn = u > 0.12;
  return <g><Cam u={u} t={t} k={[[0, 500, 1150, 1.05], [1, 460, 1160, 1.12]]} bg={<Home G={G} t={t} />}>
      <Doorway x={-60} G={G} open={open} />
      {gpaKnight(t, [[0, "warm"]], { tilt: 8, look: [-6, 0] })}
      {ent > 0.01 && <Man id="lc_t2" x={lx} s={ls} t={t} kit={CAPT_LEO} keys={[[0, "warm"]]} pose={ent < 1 ? walk((LEND - 120) * ent + 20, ls) : inkStand(t, 1, { lean: -2 })} look={[6, 3]} ph={1} />}
      <Man id="kid_t2" x={KX} s={1.15} t={t} flip={turn} kit={KID} keys={[[0, "curious"], [0.5 * d, "warm"]]} pose={inkStand(t, 0, { lean: 4 })} look={[6, -2]} talk={tk(u, t, 0.55, 1.0)} />
    </Cam><NameTag x={300} y={640} label="LEO" o={tag(u, 0.4)} s={1.1} /><Line u={u} at={0.55} y={330} lines={["UNCLE LEO!"]} who="KID" s={1.2} /></g>; };
const T3: React.FC<ShotP> = ({ t, u, d }) => { const lx = LEND, ls = 1.4, kr = sm(0.02, 0.3, u), kx = KX - 12 * kr, ks = 1.15, hk = sm(0.2, 0.42, u), hug = hk > 0.01;
  // the boy steps in; Leo drops to one knee so their heads are side by side (no overlap), one hand on the boy's back
  const lp: InkPose = { ...inkStand(t, 1, { lean: -2 + 3 * hk, hipY: -78 * hk }), footR: L2([16, 0], [74, 0], hk), footL: L2([-14, 0], [-34, -2], hk) };
  return <g><Cam u={u} t={t} k={[[0, 460, 1150, 1.12], [1, 470, 1160, 1.22]]} bg={<Home G={G} t={t} />}>
      <Doorway x={-60} G={G} open={1} />
      {gpaKnight(t, [[0, "warm"], [0.6 * d, "moved"]], { tilt: 8, look: [-6, 0] })}
      <Man id="lc_t3" x={lx} s={ls} t={t} kit={CAPT_LEO} keys={[[0, "warm"], [0.5 * d, "moved"]]} pose={lp} tR={L2(dr([30, -150], t, 1, 3), bt(lx, G, ls, [kx + 4, G - 250]), sm(0.3, 0.5, u))} gripR={hk > 0.5 ? "open" : "rest"} look={[6, u > 0.5 ? 0 : 3]} talk={tk(u, t, 0.2, 0.9)} ph={1} />
      <Man id="kid_t3" x={kx} s={ks} t={t} flip kit={KID} keys={[[0, "warm"], [0.4 * d, "moved"]]} pose={kr > 0.01 && kr < 1 ? walk(12 * kr + 10, ks) : inkStand(t, 0, { lean: 4 + 8 * hk })}
        tR={hug ? L2(dr([30, -150], t, 1, 3), bt(kx, G, ks, [lx + 40, G - 236], true), sm(0.3, 0.5, u)) : undefined} tL={hug ? L2(dr([14, -144], t, 2, 3), bt(kx, G, ks, [lx + 56, G - 200], true), sm(0.32, 0.52, u)) : undefined} gripR={hk > 0.5 ? "open" : "rest"} look={[6, -1]} />
    </Cam><Line u={u} at={-1} out={0.12} y={330} lines={["UNCLE LEO!"]} who="KID" s={1.2} /><Line u={u} at={0.2} y={330} lines={["SAME DAY EVERY YEAR,", "SIR KNIGHT."]} who="LEO" s={0.95} /></g>; };
const T4: React.FC<ShotP> = ({ t, u, d }) => { const lx = 380, ls = 1.4, clasp: V2 = [560, G - 300 + 4 * sn(t * 0.2)], shake = 6 * sn(t * 0.25) * sm(0.1, 0.3, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1140, 1.25], [1, 560, 1120, 1.4]]} bg={<Home G={G} t={t} />}>
      <Armchair x={GX} y={G} s={GS} />
      <Ink id="gpa_t4" x={GX} y={G} s={GS} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 4, lean: 14, tR: bt(GX, G, GS, [clasp[0] + 10, clasp[1] + shake], true), tL: [96, -150] })} {...face(t, [[0, "moved"], [0.5 * d, "warm"]], 1)} look={[-6, -2]} talk={tk(u, t, 0.25, 0.8)}
        gripR="fist" mid={<g transform="translate(96 -150)"><Glow id="g_t4" r={90} o={0.75} /><TinKnight s={0.55} melt={1} soot={0.3} /></g>} gripL="pinch" />
      <Armchair x={GX} y={G} s={GS} front />
      <Man id="lc_t4" x={lx} s={ls} t={t} kit={CAPT_LEO} keys={[[0, "warm"]]} pose={inkStand(t, 1, { lean: 10 })} tR={bt(lx, G, ls, [clasp[0] - 10, clasp[1] + shake])} gripR="fist" look={[6, 2]} ph={1} />
      <Man id="kid_t4" x={200} y={G + 60} s={1.15} t={t} kit={KID} keys={[[0, "warm"]]} pose={inkStand(t, 0, { lean: 4 })} tR={bt(200, G + 60, 1.15, [lx - 30, G - 160])} gripR="open" look={[6, -3]} />
    </Cam><Line u={u} at={0.25} y={330} lines={["BE SOMEONE'S", "KNIGHT."]} who="GRANDPA" c={SH.amberHi} s={1.15} /></g>; };
const T5: React.FC<ShotP> = ({ t, u }) => <g><Soft id="k21" c="#3A3040" o={0.55} /><g transform="translate(540 1060)"><Glow id="k21g" r={560} o={0.75} /></g>
  <Push t={t} u={u} z0={1.06} z1={1.0} cy={1080}><TwoHandsKnight t={t} c={[540, 1080]} sleeve={BLUE} rot={4 - 8 * sm(0, 0.9, u) + 1.6 * sn(t * 0.05)} glint={sm(0.3, 0.9, u)} /></Push></g>;

export const KNIGHT_SHOTS: React.FC<ShotP>[] = [S1, S2, A1, A2, A3, A4, B1, B2, B3, B4, B5, D1, D2, E1, E2, C1, C2, C3, C4, F1, F2, N1, N2, N3, N4, R1, R2, R3, R4, Q1, Q2, O1, O2, O3, T1, T2, T3, T4, T5];
export const KNIGHT_LINES = ["GRANDPA... WHY IS HIS SHIELD MELTED?", "BECAUSE HE WALKED INTO FIRE... TWICE.", "(1968: the window bursts)", "(neighbours pour out)", "MY BOY... HE'S STILL IN THERE.", "(bag drops, Sam runs in)",
  "(the stairs)", "(the door)", "(Leo under the table)", "(the beam falls)", "(out, the doorway collapses)", "(Leo set down, the mother)", "YOU'RE A REAL KNIGHT.", "40 YEARS LATER, 2008", "(the curtain on the coil)",
  "(the curtain flares)", "(smoke on the ceiling)", "(the alarm)", "(his eyes open)", "(the knight first, smoke under the door)", "(he goes down)", "FIRE. APARTMENT 3B. THERE'S AN OLD MAN IN THERE.", "(the truck rolls out)", "(the truck arrives)",
  "THREE-B. ONE INSIDE. GO.", "(the axe)", "FIRE BRIGADE. CAN YOU HEAR ME?", "(found, the drag)", "(the knight falls)", "(the scorch mark)", "I'VE GOT YOU.", "(out through the door)", "(the stretcher, oxygen)", "MY TURN... SIR KNIGHT.",
  "SO THE BOY... WAS THE FIREMAN?", "(the doorbell) UNCLE LEO!", "SAME DAY EVERY YEAR, SIR KNIGHT.", "BE SOMEONE'S KNIGHT.", "(loop: the knight)"];
// beat pulse: a zoom kick on each beat while the song is full; none on the coil, none in the silence
export const pulseAt = (i: number, t: number) => { if (i === COIL_I || i === SIL_I || i === SIL_I + 1) return 0; const g = STARTS[i] + t / FPS, q = (((g % BEAT) + BEAT) % BEAT) / BEAT;
  return (i < DIP_I || (i >= BACK_I && i < SIL_I) || (i >= OUT_I && i < TODAY_I) ? 0.014 : 0.006) * Math.exp(-q * 7); };
// the one key light of every shot (finish.tsx presets): where the fire, lamp, moon or siren is in that set
const LT = LIGHTS, KNIGHT_LIGHT: (Light | null)[] = [
  LT.lamp, LT.lamp,                                   // S1 S2   today, the lamp
  LT.fireR, LT.fireR, LT.fire, LT.fire,               // A1-A4   1968 street: the window (right), then the burning door (left)
  LT.fire, LT.fire, LT.fire, LT.fire, LT.fire,        // B1-B5   inside the fire
  LT.fireR, LT.fireR,                                 // D1 D2   outside, the building burning
  LT.lamp, LT.lamp,                                   // E1 E2   2008 flat, heater glow
  LT.fire, LT.fire, LT.fire, LT.fire, LT.fire, LT.fire, // C1-C4 F1 F2   the flat burning
  LT.street, LT.siren, LT.siren, LT.fire,             // N1-N4   phone, truck, arrival
  LT.fire, LT.fire, LT.fire, LT.fire,                 // R1-R4   the rescue
  LT.lamp, LT.lamp,                                   // Q1 Q2   scorch mark, "I've got you"
  LT.siren, LT.siren, LT.siren,                       // O1-O3   out, stretcher
  LT.lamp, LT.lamp, LT.lamp, LT.lamp, LT.lamp,        // T1-T5   today
];
// hard action cuts get a 4-frame whip smear on arrival (the burst, the run in, the beam, the flare, the truck, the axe, out)
const WHIP = new Set([2, 5, 6, 9, 10, 15, 20, 22, 23, 25, 31]);
export const KnightSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = KNIGHT_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><LightCtx.Provider value={KNIGHT_LIGHT[i] ?? null}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><defs>{[10, 20, 28].map((b) => <filter key={b} id={`kb${b}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={b} /></filter>)}</defs>
    <WhipBlur id={`kw${i}`} t={t} on={WHIP.has(i)} amount={14}><S t={t} d={d} u={cl(t / d)} /></WhipBlur>
    <FilmFinish id={`kf${i}`} frame={Math.round(STARTS[i] * FPS + t)} vignette={0.38} grain={0.045} top={0.18} /></svg></LightCtx.Provider></PulseCtx.Provider>; };
export { DUR_S, STARTS };
