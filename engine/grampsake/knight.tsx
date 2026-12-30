// Grampsake Short #8 "The Tin Knight" (script: videos/2027-01-02-gs-tin-knight/script.md).
// 21 shots on "X-COOL! (Instrumental Ultra Slowed)" from 0:20.204 (knight-beat.ts). Shot props: t = frames into the shot, d = length, u = t / d.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, InkHand, inkStand } from "../stick/ink";
import { WDefs } from "../stick/ink-world";
import { gait } from "../stick/motion";
import { dr, face, Hang, SEAT, tag, tk } from "./life";
import { Glow, GRANDPA, KID, NameTag, SH } from "./kit";
import { BACK_I, BEAT, DUR_S, FALL_I, FPS, STARTS } from "./knight-beat";
import { Armchair, Cam, cl, Flash, Home, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Doorway, Prone } from "./skate-sets";
import { Soft } from "./plane";
import { Axe, Bag, Blanket, CAPT_LEO, FIRE_LEO, FireHelmet, FireRoom, FireWash, FgFire, Flame, FlameRow, Flat, LEO_KID, MOTHER, NEIGH_A, NEIGH_B, NEIGH_C, OLD_SAM, SAM, SOOT, Sparks, Street, Street18, Stretcher, TinKnight, Wrap } from "./knight-sets";

export type ShotP = { t: number; d: number; u: number };
const ink = INKC.ink, sn = Math.sin;
const G = 1500;
const pop = (u: number, at: number) => (u >= at ? Math.exp(-(u - at) * 30) : 0);
const L2 = (a: V2, b: V2, k: number): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// world point -> hand target in body space
const bt = (x: number, y: number, s: number, w: V2, flip?: boolean): V2 => [((flip ? -1 : 1) * (w[0] - x)) / s - 6, (w[1] - y) / s + 4];
type Grip = "rest" | "open" | "fist" | "pinch" | "hold" | "point" | "thumb" | "none";
const KNEEL = (t: number, ph = 0, o: InkPose = {}): InkPose => ({ ...inkStand(t, ph, { lean: 8, hipY: -78, ...o }), footR: [74, 0], footL: [-34, -2], ...o });
const run = (dist: number, s: number): InkPose => gait(Math.abs(dist) / s, { run: true }) as InkPose;
const walk = (dist: number, s: number): InkPose => gait(Math.abs(dist) / s, {}) as InkPose;

type ManP = { id: string; x: number; y?: number; s?: number; t: number; kit: InkKit; keys: [number, InkExpr][]; ph?: number; flip?: boolean; pose?: InkPose; tR?: V2; tL?: V2; gripR?: Grip; gripL?: Grip;
  look?: V2; hold?: React.ReactNode; mid?: React.ReactNode; talk?: number; blink?: number; headProp?: React.ReactNode; shadow?: boolean };
const Man: React.FC<ManP> = ({ id, x, y = G, s = 1.3, t, kit, keys, ph = 0, flip, pose, tR, tL, gripR = "rest", gripL = "rest", look = [6, 0], hold, mid, talk = 0, blink = 0, headProp, shadow }) => {
  const P = pose ?? inkStand(t, ph, { lean: 3 });
  return <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...P, tR: tR ?? P.tR ?? dr([30, -150], t, ph, 3), tL: tL ?? P.tL ?? dr([14, -144], t, ph + 1, 3) }} {...face(t, keys, ph)} look={look}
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
const KidStand: React.FC<{ t: number; keys: [number, InkExpr][]; x?: number; s?: number; look?: V2; lean?: number; tR?: V2 }> = ({ t, keys, x = 300, s = 1.25, look = [6, -1], lean = 4, tR }) =>
  <Ink id="kid" x={x} y={G} s={s} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean, tilt: -5 }), tR: tR ?? dr([40, -150], t, 1, 3), tL: dr([20, -150], t, 2, 3) }} {...face(t, keys)} look={look} />;
const S2: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 560, 1120, 1.45], [1, 580, 1100, 1.6]]} bg={<Home G={G} t={t} />}>
    {gpaKnight(t, [[0, "warm"], [0.68 * d, "moved"]], { tilt: 12 - 10 * sm(0.65, 0.78, u), talk: tk(u, t, 0.08, 0.65) + tk(u, t, 0.73, 0.92) })}
    <KidStand t={t} keys={[[0, "curious"], [0.74 * d, "solemn"]]} />
  </Cam>
  <NameTag x={760} y={600} label="GRANDPA" o={tag(u)} s={1.2} />
  <Line u={u} at={0.08} out={0.68} y={330} lines={["BECAUSE HE WALKED", "INTO FIRE..."]} />
  <Line u={u} at={0.72} y={330} lines={["...TWICE."]} c={SH.amberHi} s={1.3} /></g>;

// ===================== 3-7: 1968, the rescue (full energy) =====================
const S3: React.FC<ShotP> = ({ t, u, d }) => { const r1 = sm(0, 1, u), r2 = sm(0, 1, cl(u + 0.35));
  return <g><Cam u={u} t={t} k={[[0, 560, 1080, 0.82], [1, 560, 1110, 0.9]]} jolt={0.15} bg={<Street G={G} t={t} id="k3" />}>
      <Man id="n3c" x={600 - 480 * r1} y={G + 40 + 220 * r1} s={1.05 + 0.4 * r1} t={t} flip kit={NEIGH_C} keys={[[0, "alarm"]]} pose={run(480 * r1 + 200, 1.2)} look={[6, -2]} ph={1} />
      <Man id="n3b" x={560 + 420 * r2} y={G + 20 + 180 * r2} s={1.0 + 0.3 * r2} t={t} kit={NEIGH_B} keys={[[0, "alarm"]]} pose={run(420 * r2 + 300, 1.1)} look={[6, -2]} ph={2} />
      <Man id="n3a" x={980} y={G + 330} s={1.55} t={t} flip kit={NEIGH_A} keys={[[0, "worried"]]} pose={inkStand(t, 3, { lean: -8 })} tR={[84, -236]} tL={[70, -200]} gripR="fist" gripL="fist" look={[-6, -2]} ph={3} />
      <Man id="mo3" x={800} y={G + 300} s={1.55} t={t} flip kit={MOTHER} keys={[[0, "alarm"]]} pose={inkStand(t, 0, { lean: 16, tilt: -6 })} tR={dr([110, -262], t, 0, 8)} tL={dr([96, -230], t, 1, 8)} gripR="open" gripL="open" talk={tk(u, t, 0.08, 0.85)} look={[6, -5]} />
    </Cam>
    <Line u={u} at={0.0} y={250} lines={["1968"]} s={0.75} c={SH.amberHi} />
    <Line u={u} at={0.08} y={360} lines={["MY BOY IS STILL", "IN THERE!"]} who="MOTHER" /></g>; };
const S4: React.FC<ShotP> = ({ t, u, d }) => { const s = 1.3, go = sm(0.2, 1, u), x = 150 + 600 * go, drop = sm(0.1, 0.24, u), rb = sm(0, 1, u);
  const p = go > 0.01 ? run(600 * go, s) : inkStand(t, 0, { lean: 6 }), hand: V2 = [44, -134];
  return <g><Cam u={u} t={t} k={[[0, 420, 1180, 1.05], [1, 700, 1150, 1.14]]} bg={<Street G={G} t={t} id="k4" bx={480} />}>
      <Man id="n4b" x={980 - 700 * rb} y={G + 80} s={1.2} t={t} flip kit={NEIGH_B} keys={[[0, "alarm"]]} pose={run(700 * rb + 100, 1.2)} ph={2} />
      {drop < 1 ? <Hang x={x} y={G} s={s} tR={hand}><g transform={`translate(0 ${120 * drop * drop}) rotate(${30 * drop})`}><Bag s={0.9} /></g></Hang>
        : <g transform={`translate(${150 + 50} ${G})`}><g transform="rotate(80)"><Bag s={0.9} /></g></g>}
      <Man id="sam4" x={x} s={s} t={t} kit={SAM} keys={[[0, "alarm"], [0.18 * d, "resolve"]]} pose={p} tR={drop < 0.3 ? hand : undefined} gripR={drop < 0.3 ? "fist" : "rest"} look={[6, -3]} />
    </Cam>
    <NameTag x={420} y={760} label="SAM, 20" o={tag(u, 0.05)} s={1.15} /></g>; };
const S5: React.FC<ShotP> = ({ t, u, d }) => { const bm = u * 1.25, hit = pop(bm, 0.55), sx = 300, ss = 1.35, lx = 610;
  return <g><Cam u={u} t={t} k={[[0, 480, 1180, 1.1], [1, 520, 1220, 1.24]]} jolt={1.2 * hit} bg={<FireRoom G={G} t={t} id="k5" beam={bm} bx={170} />}>
      <Man id="leo5" x={lx} s={0.66} t={t} flip kit={LEO_KID} keys={[[0, "worried"], [0.6 * d, "alarm"]]} pose={KNEEL(t, 2, { lean: 10 })} tR={dr([46, -196], t, 2, 2)} tL={[40, -206]} gripR="fist" gripL="fist" hold={<TinKnight s={0.9} />} look={[6, -2]} headProp={SOOT} ph={2} />
      <g transform={`translate(560 ${G})`}><rect x={-260} y={-220} width={520} height={34} fill="#6A4430" stroke={ink} strokeWidth={6} /><path d="M-280 -250 Q -200 -270 -150 -224 H 230 Q 290 -270 290 -220" fill="#E8DCC4" stroke={ink} strokeWidth={5} /></g>
      <Man id="sam5" x={sx} s={ss} t={t} kit={SAM} keys={[[0, "resolve"], [0.5 * d, "worried"], [0.75 * d, "solemn"]]} pose={KNEEL(t, 0, { lean: 28 })} tR={bt(sx, G, ss, [lx - 70 + 10 * sn(t * 0.1), G - 120])} gripR="open" look={[6, 4]} headProp={SOOT} />
    </Cam><Flash k={0.35 * hit} /></g>; };
const S6: React.FC<ShotP> = ({ t, u, d }) => { const s = 1.35, go = sm(0, 1, u), x = 960 - 720 * go;
  return <g><Cam u={u} t={t} k={[[0, 820, 1160, 1.1], [1, 300, 1160, 1.1]]} jolt={0.25} bg={<FireRoom G={G} t={t} id="k6" table={false} />}>
      <Man id="sam6" x={x} s={s} t={t} flip kit={SAM} keys={[[0, "resolve"]]} pose={run(720 * go + 60, s)} tR={CR_R} tL={CR_L} gripR="hold" gripL="hold" look={[6, -1]} headProp={SOOT}
        mid={<Carry t={t} id="leo6" kit={LEO_KID} keys={[[0, "worried"]]} at={[60, -204]} s={0.56} wrap soot look={[3, -6]} hold={<TinKnight s={0.9} />} />} />
      <FgFire t={t} y={G + 380} seed={1} />
    </Cam><FireWash t={t} id="k6w" k={0.5} /></g>; };
const S7: React.FC<ShotP> = ({ t, u, d }) => { const out = sm(0, 0.55, u), fall = sm(0.25, 0.85, u), s = 1.1 + 0.45 * out, x = 590 - 160 * out, y = G + 280 * out, cheer = sm(0.6, 0.8, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1160, 0.9], [1, 540, 1260, 1.0]]} jolt={0.9 * pop(u, 0.3) + 0.1} bg={<Street G={G} t={t} id="k7" fall={fall} />}>
      <Man id="n7a" x={130} y={G + 240} s={1.35} t={t} kit={NEIGH_A} keys={[[0, "worried"], [0.65 * d, "relief"]]} pose={inkStand(t, 1, { lean: 6 })} tR={cheer > 0.5 ? dr([96, -312], t, 1, 6) : undefined} tL={cheer > 0.5 ? dr([-90, -316], t, 2, 6) : undefined} look={[6, -2]} ph={1} />
      <Man id="n7c" x={1000} y={G + 230} s={1.3} t={t} flip kit={NEIGH_C} keys={[[0, "alarm"], [0.65 * d, "relief"]]} pose={inkStand(t, 2, { lean: 6 })} tR={cheer > 0.5 ? dr([96, -312], t, 2, 6) : undefined} tL={cheer > 0.5 ? dr([-90, -316], t, 3, 6) : undefined} look={[-6, -2]} ph={2} />
      <Man id="sam7" x={x} y={y} s={s} t={t} kit={SAM} keys={[[0, "resolve"], [0.6 * d, "relief"]]} pose={out < 1 ? run(160 * out + 40, s * 0.5) : inkStand(t, 0, { lean: 8 })} tR={CR_R} tL={CR_L} gripR="hold" gripL="hold" look={[6, 2]} headProp={SOOT}
        mid={<Carry t={t} id="leo7" kit={LEO_KID} keys={[[0, "worried"], [0.7 * d, "relief"]]} at={[60, -204]} s={0.56} wrap soot look={[3, -6]} hold={<TinKnight s={0.9} />} />} />
      <Sparks t={t * 2} x0={300} x1={900} y={G} h={700} n={16} k={fall} />
    </Cam><Flash k={0.3 * pop(u, 0.3)} /></g>; };

// ===================== 8-11: the gift, 50 years later, the fall =====================
const S8: React.FC<ShotP> = ({ t, u, d }) => { const lx = 400, ls = 1.15, sx = 700, ss = 1.3, give = sm(0.1, 0.45, u), back = sm(0.5, 0.78, u), palm: V2 = [sx - 120, G - 190];
  const k0: V2 = [lx + 70 * ls, G - 210 * ls + 3 * sn(t * 0.07)], kp = L2(k0, [palm[0] - 2, palm[1] - 18], give), held: V2 = bt(lx, G, ls, [kp[0] - 8, kp[1] + 14]);
  const lHand = L2(held, dr([30, -150], t, 2, 3), back), closed = sm(0.48, 0.6, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1200, 1.55], [1, 560, 1190, 1.7]]} bg={<Street G={G} t={t} id="k8" bx={-260} fire={0.6} />}>
      <Man id="sam8" x={sx} s={ss} t={t} flip kit={SAM} keys={[[0, "relief"], [0.5 * d, "moved"]]} pose={KNEEL(t, 0, { lean: 14 })} tR={bt(sx, G, ss, [palm[0], palm[1] + 4 * sn(t * 0.05)], true)} gripR={closed > 0.5 ? "hold" : "open"} look={[-6, 2]} headProp={SOOT} />
      <Man id="leo8" x={lx} s={ls} t={t} kit={LEO_KID} keys={[[0, "warm"]]} pose={inkStand(t, 2, { lean: 8, tilt: -6 })} tR={lHand} gripR={back > 0.1 ? "rest" : "pinch"} talk={tk(u, t, 0.18, 0.79)} look={[6, -3]} headProp={SOOT} ph={2} />
      <g transform={`translate(${kp[0]} ${kp[1] - 30})`}><Glow id="k8g" r={110} o={0.5 + 0.3 * sm(0.3, 0.6, u)} /><g transform={`translate(0 ${30 + 50 * 0.62 * 1.3 * 0}) rotate(${-8 * (1 - give)})`}><TinKnight s={0.8} /></g></g>
    </Cam><Line u={u} at={0.18} y={330} lines={["YOU'RE A REAL", "KNIGHT."]} who="LEO" /></g>; };
const S9: React.FC<ShotP> = ({ t, u }) => { const ax = 360, s = 1.45;
  return <g><Cam u={u} t={t} k={[[0, 520, 1150, 1.1], [1, 600, 1170, 1.22]]} bg={<Flat G={G} t={t} id="k9" smoke={sm(0.15, 1, u)} />}>
      <Armchair x={ax} y={G} s={s} />
      <Ink id="os9" x={ax} y={G} s={s} t={t} kit={OLD_SAM} pose={SEAT(t * 0.6, { tilt: 14, lean: 4, tR: [92, -120], tL: [80, -116] })} face="calm" blink={1} look={[4, 4]} gripR="hold"
        mid={<g transform="translate(96 -120)"><Glow id="k9g" r={70} o={0.7} /><TinKnight s={0.5} /></g>} />
      <Armchair x={ax} y={G} s={s} front />
    </Cam><Line u={u} at={0.05} y={330} lines={["50 YEARS LATER"]} s={0.85} c={SH.amberHi} /></g>; };
const S10: React.FC<ShotP> = ({ t, u, d }) => { const ax = 360, s = 1.45, up = sm(0.3, 0.6, u), x = ax + 120 * sm(0.55, 1, u);
  const pose: InkPose = up < 1 ? { ...inkStand(t, 0, { lean: 10 + 14 * up, tilt: 8, hipY: -43 * (1 - up) }), footR: L2([78, 0], [26, 0], up), footL: L2([64, -2], [-18, 0], up) } : { ...walk(120 * sm(0.55, 1, u) + 30, s), lean: 22, tilt: 10 };
  return <g><Cam u={u} t={t} k={[[0, 560, 1170, 1.2], [1, 600, 1160, 1.3]]} jolt={0.3 * up} bg={<Flat G={G} t={t} id="k10" smoke={1} burn={sm(0, 0.7, u)} door={sm(0.6, 0.7, u) * 0.3} />}>
      <Armchair x={ax} y={G} s={s} />
      <Man id="os10" x={x} s={s} t={t} kit={OLD_SAM} keys={[[0, "alarm"], [0.3 * d, "worried"], [0.7 * d, "pain"]]} pose={pose} tR={[60, -210 + 6 * sn(t * 0.5)]} tL={dr([30, -150], t, 1, 6)} gripR="fist" gripL="hold" look={[6, -2]}
        hold={undefined} talk={0.6 * Math.abs(sn(t * 0.35)) * sm(0.1, 0.2, u)} />
      <Armchair x={ax} y={G} s={s} front />
    </Cam></g>; };
const S11: React.FC<ShotP> = ({ t, u }) => { const f = sm(0, 0.5, u), dark = sm(0.4, 0.95, u);
  return <g><Cam u={u} t={t} k={[[0, 520, 1260, 1.25], [1, 500, 1300, 1.35]]} jolt={0.6 * pop(u, 0.45)} bg={<Flat G={G} t={t} id="k11" smoke={1} burn={1} />}>
      <Prone id="os11" x={170} y={G} s={1.4} t={t} kit={OLD_SAM} keys={[[0, "pain"], [0.5 * 44, "exhausted"]]} reach={0.6} up={20} fall={f} skates="none" />
    </Cam><rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={dark} /></g>; };

// ===================== 12-17: THE BEAT SLAMS BACK: the firefighter =====================
const S12: React.FC<ShotP> = ({ t, u, d }) => { const sw = sm(0, 0.14, u), step = sm(0.35, 1, u), fx = 900 - 180 * step, fs = 1.5;
  return <g><Cam u={u} t={t} k={[[0, 780, 1120, 1.15], [1, 700, 1150, 1.25]]} jolt={1.4 * pop(u, 0.02)} bg={<Flat G={G} t={t} id="k12" smoke={1} burn={1} door={1} />}>
      <g transform={`translate(890 ${G - 300})`}><Glow id="k12b" r={700} c="#FFB040" o={0.6} /></g>
      <Man id="fl12" x={fx} s={fs} t={t} flip kit={FIRE_LEO} keys={[[0, "resolve"]]} pose={step > 0.01 ? walk(180 * step, fs) : inkStand(t, 0, { lean: 10 })} tR={L2([60, -320], [26, -136], sw)} gripR="fist" hold={<g transform="rotate(90)"><Axe s={1.0} /></g>} look={[6, 2]} headProp={<FireHelmet />} />
      <Prone id="os12" x={250} y={G + 40} s={1.4} t={t} kit={OLD_SAM} keys={[[0, "exhausted"]]} reach={0.6} up={8} skates="none" />
      {Array.from({ length: 7 }).map((_, i) => { const q = sm(0, 0.35, u), a = Math.PI * (0.62 + 0.75 * ((i * 0.618) % 1)), v = 260 + 200 * ((i * 0.37) % 1); return <rect key={i} x={880 + Math.cos(a) * v * q} y={G - 380 + Math.sin(a) * v * 0.6 * q + 520 * q * q} width={40 - 4 * i} height={22} rx={3} fill="#5A4636" stroke={ink} strokeWidth={3} transform={`rotate(${i * 50 + 300 * q} ${880 + Math.cos(a) * v * q} ${G - 380 + 520 * q * q})`} opacity={1 - sm(0.3, 0.45, u)} />; })}
    </Cam><Flash k={0.7 * pop(u, 0)} /></g>; };
// 13. out through the flames: old Sam on his own feet, bent and limping, his arm over Leo's shoulders; Leo's arm round his back holds him up
const S13: React.FC<ShotP> = ({ t, u, d }) => { const go = sm(0, 1, u), lx = 980 - 640 * go, ls = 1.45, ox = lx - 100, os = 1.4, sway = 6 * sn(t * 0.12);
  const shoulder: V2 = [lx + 34 * ls, G - 20 - 228 * ls], back: V2 = [ox + 40 * os, G - 200 * os];
  return <g><Cam u={u} t={t} k={[[0, 860, 1180, 1.12], [1, 320, 1180, 1.12]]} jolt={0.2} bg={<FireRoom G={G} t={t} id="k13" table={false} />}>
      <Man id="fl13" x={lx} y={G - 20} s={ls} t={t} flip kit={FIRE_LEO} keys={[[0, "resolve"]]} pose={{ ...walk(640 * go + 40, ls * 1.3), lean: 8 }} tR={bt(lx, G - 20, ls, back, true)} gripR="open" tL={dr([30, -150], t, 1, 4)} look={[-6, 1]} headProp={<FireHelmet />} ph={1} />
      <Man id="os13" x={ox} y={G + 30} s={os} t={t} flip kit={OLD_SAM} keys={[[0, "exhausted"], [0.6 * d, "pain"]]} pose={{ ...walk(640 * go + 10, os * 1.6), lean: 22 + sway * 0.3, tilt: 12 }} tL={bt(ox, G + 30, os, shoulder, true)} gripL="open" tR={dr([40, -130], t, 2, 5)} look={[-4, 4]} blink={0.3} />
      <FgFire t={t} y={G + 380} seed={3} />
    </Cam><FireWash t={t} id="k13w" k={0.5} /></g>; };
// old Sam lying on his back on the stretcher (head to the left)
const OnBack: React.FC<{ t: number; x: number; y: number; s: number; keys: [number, InkExpr][]; look?: V2; talk?: number; id: string; hand?: React.ReactNode }> = ({ t, x, y, s, keys, look = [6, -6], talk = 0, id, hand }) =>
  <g transform={`translate(${x} ${y}) rotate(-90)`}><Ink id={id} x={0} y={0} s={s} t={t} kit={OLD_SAM} pose={{ ...inkStand(t * 0.5, 0, { lean: 0, tilt: -6 }), tR: [40, -150], tL: [30, -146] }} {...face(t, keys, 1)} look={look} talk={talk} shadow={false} wind={0}
    gripR={hand ? "hold" : "rest"} mid={hand} /></g>;
const S14: React.FC<ShotP> = ({ t, u, d }) => { const kx = 760, ks = 1.45;
  return <g><Cam u={u} t={t} k={[[0, 540, 1240, 1.05], [1, 560, 1250, 1.15]]} bg={<Street18 G={G} t={t} id="k14" />}>
      <Stretcher x={420} y={G - 160} />
      <OnBack t={t} id="os14" x={640} y={G - 196} s={1.0} keys={[[0, "exhausted"], [0.6 * d, "relief"]]} />
      <Blanket x={480} y={G - 178} w={330} />
      <Man id="fl14" x={kx} s={ks} t={t} flip kit={FIRE_LEO} keys={[[0, "solemn"], [0.6 * d, "relief"]]} pose={KNEEL(t, 0, { lean: 20 })} tR={bt(kx, G, ks, [440, G - 220], true)} gripR="open" look={[-6, 4]} headProp={<FireHelmet />} />
    </Cam></g>; };
const S15: React.FC<ShotP> = ({ t, u, d }) => { const kx = 700, ks = 1.65, lift = sm(0.06, 0.3, u), off = u > 0.32, down = sm(0.32, 0.52, u), xf = sm(0.28, 0.36, u);
  const hR: V2 = off ? L2([-46, -380], [60, -110], down) : [-40 - 10 * lift, -352 - 28 * lift];
  return <g><Cam u={u} t={t} k={[[0, 600, 1060, 1.6], [1, 640, 1020, 1.82]]} bg={<Street18 G={G} t={t} id="k15" />}>
      <OnBack t={t} id="os15" x={420} y={G - 160} s={1.0} keys={[[0, "exhausted"], [0.55 * d, "solemn"], [0.75 * d, "moved"]]} look={[6, -2]} />
      <Blanket x={260} y={G - 142} w={330} />
      {xf > 0 && <Hang x={kx} y={G} s={ks} tR={hR} flip><g opacity={xf} transform={`scale(${ks * 0.75}) rotate(${170 + 6 * sn(t * 0.1)}) translate(30 -40)`}><FireHelmet /></g></Hang>}
      <Man id="fl15" x={kx} s={ks} t={t} flip kit={FIRE_LEO} keys={[[0, "solemn"], [0.36 * d, "warm"]]} pose={KNEEL(t, 0, { lean: 8 })} tR={hR} gripR="hold" tL={dr([40, -150], t, 1, 3)} look={[-6, 3]}
        headProp={<g>{xf < 1 && <g opacity={1 - xf} transform={`translate(${-24 * lift} ${-80 * lift}) rotate(${-16 * lift})`}><FireHelmet /></g>}{SOOT}</g>}
        talk={tk(u, t, 0.38, 0.63) + tk(u, t, 0.75, 1.0)} />
    </Cam><Line u={u} at={0.38} y={330} lines={["MY TURN,", "SIR KNIGHT."]} who="LEO" c={SH.amberHi} /></g>; };
const BigHead: React.FC<{ t: number; kit: InkKit; keys: [number, InkExpr][]; s: number; id: string; look?: V2 }> = ({ t, kit, keys, s, id, look = [-5, -2] }) =>
  <Ink id={id} x={560} y={960 + 323 * s} s={s} t={t} flip kit={kit} pose={inkStand(t, 0, { lean: 0 })} {...face(t, keys, 1)} look={look} headProp={SOOT} shadow={false} />;
const S16: React.FC<ShotP> = ({ t, u }) => { const b = u >= 0.5, k = pop(u, 0.5);
  return <g><Push t={t} u={u} z0={1} z1={1.08} cy={900}>
      {!b ? <g><rect x={-200} y={-200} width={1500} height={2400} fill="#5A2A1A" /><FireWash t={t} id="k16a" k={0.9} y={900} /><Sparks t={t} x0={0} x1={1080} y={1900} h={1800} n={20} />
        <BigHead t={t} id="h16a" kit={LEO_KID} keys={[[0, "warm"]]} s={4.2} /></g>
        : <g><Street18 G={1700} t={t} id="k16b" /><rect x={-200} y={-200} width={1500} height={2400} fill="#0B1528" opacity={0.35} />
          <BigHead t={t} id="h16b" kit={FIRE_LEO} keys={[[0, "warm"]]} s={4.2} /></g>}
    </Push>
    <Line u={u} at={0.0} out={0.46} y={1700} lines={["1968"]} s={0.8} c={SH.amberHi} /><Line u={u} at={0.52} y={1700} lines={["2018"]} s={0.8} c={SH.amberHi} />
    <Flash k={0.6 * k} /></g>; };
const S17: React.FC<ShotP> = ({ t, u }) => { const open = sm(0.05, 0.4, u), c: V2 = [560, 1500 - 330 * open + 6 * sn(t * 0.05)], k = 9, w: V2 = [c[0] + 40, c[1] + 70];
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#1A1A2A" /><g transform="translate(540 900)"><Glow id="k17r" r={800} c="#FF2A2A" o={0.25 * (0.5 + 0.5 * sn(t * 0.32))} /></g>
    <g transform="translate(560 1080)"><Glow id="k17g" r={520} o={0.75 * open} /></g>
    <Push t={t} u={u} z0={1} z1={1.14} cy={1100}>
      <ArmIn w={w} a={-80} c="#5A6A8E" k={k} />
      <HandAt w={w} a={-80} k={k} grip="hold" part="back" />
      <g transform={`translate(${c[0]} ${c[1] + 110}) rotate(${-4 + 3 * sn(t * 0.04)})`}><TinKnight s={3.6} melt={1} soot={0.5} glint={sm(0.4, 0.9, u)} /></g>
      <HandAt w={w} a={-80} k={k} grip="hold" part="front" />
    </Push></g>; };

// ===================== 18-21: today =====================
const S18: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 560, 1120, 1.42], [1, 570, 1110, 1.52]]} bg={<Home G={G} t={t} />}>
    {gpaKnight(t, [[0, "moved"], [0.5 * d, "warm"]], { tilt: 12, talk: tk(u, t, 0.04, 0.45) + tk(u, t, 0.62, 1.04) })}
    <KidStand t={t} keys={[[0, "solemn"], [0.5 * d, "moved"]]} x={330} s={1.15} lean={8} tR={[96, -176]} look={[6, -3]} />
  </Cam>
  <Line u={u} at={0.04} out={0.56} y={330} lines={["I SAVED HIM", "ONCE..."]} who="GRANDPA" />
  <Line u={u} at={0.6} y={330} lines={["...HE NEVER STOPPED", "SAVING PEOPLE."]} c={SH.amberHi} s={0.9} /></g>;
const S19: React.FC<ShotP> = ({ t, u, d }) => { const open = sm(0.02, 0.22, u), ent = sm(0.12, 0.45, u), lx = 170 + 120 * ent, ls = 1.4, kr = sm(0.35, 0.72, u), kx = 760 - 330 * kr, ks = 1.15, hk = sm(0.62, 0.8, u), hug = hk > 0.01;
  return <g><Cam u={u} t={t} k={[[0, 460, 1150, 1.1], [1, 420, 1170, 1.22]]} bg={<Home G={G} t={t} />}>
      <Doorway x={40} G={G} open={open} />
      <Man id="lc19" x={lx} s={ls} t={t} kit={CAPT_LEO} keys={[[0, "solemn"], [0.4 * d, "warm"]]} pose={ent < 1 ? walk(120 * ent + 20, ls) : inkStand(t, 1, { lean: -2 })} tR={L2(dr([30, -150], t, 1, 3), bt(lx, G, ls, [kx + 30, G - 230]), hk)} tL={L2(dr([14, -144], t, 2, 3), bt(lx, G, ls, [kx + 10, G - 250]), hk)} gripR={hk > 0.5 ? "open" : "rest"} look={[6, 3]} ph={1} />
      <Man id="kid19" x={kx} s={ks} t={t} flip kit={KID} keys={[[0, "curious"], [0.3 * d, "warm"], [0.7 * d, "moved"]]} pose={kr >= 1 ? inkStand(t, 0, { lean: 4 + 10 * hk }) : kr > 0.01 ? run(330 * kr, ks) : inkStand(t, 0, { lean: 2 })}
        tR={hug ? L2(dr([30, -150], t, 1, 3), bt(kx, G, ks, [lx + 30, G - 180], true), hk) : undefined} tL={hug ? L2(dr([14, -144], t, 2, 3), bt(kx, G, ks, [lx + 50, G - 170], true), hk) : undefined} gripR={hk > 0.5 ? "open" : "rest"} talk={tk(u, t, 0.5, 0.72)} look={[6, -3]} />
    </Cam><NameTag x={300} y={600} label="LEO" o={tag(u, 0.3)} s={1.1} /><Line u={u} at={0.5} y={330} lines={["UNCLE LEO!"]} who="KID" s={1.2} /></g>; };
const S20: React.FC<ShotP> = ({ t, u, d }) => { const lx = 380, ls = 1.4, clasp: V2 = [560, G - 300 + 4 * sn(t * 0.2)], shake = 6 * sn(t * 0.25) * sm(0.1, 0.3, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1140, 1.25], [1, 560, 1120, 1.4]]} bg={<Home G={G} t={t} />}>
      <Armchair x={GX} y={G} s={GS} />
      <Ink id="gpa20" x={GX} y={G} s={GS} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 4, lean: 14, tR: bt(GX, G, GS, [clasp[0] + 10, clasp[1] + shake], true), tL: [96, -150] })} {...face(t, [[0, "moved"], [0.5 * d, "warm"]], 1)} look={[-6, -2]} talk={tk(u, t, 0.25, 0.72)}
        gripR="fist" mid={<g transform="translate(96 -150)"><Glow id="g20" r={90} o={0.75} /><TinKnight s={0.55} melt={1} soot={0.3} /></g>} gripL="pinch" />
      <Armchair x={GX} y={G} s={GS} front />
      <Man id="lc20" x={lx} s={ls} t={t} kit={CAPT_LEO} keys={[[0, "warm"]]} pose={inkStand(t, 1, { lean: 10 })} tR={bt(lx, G, ls, [clasp[0] - 10, clasp[1] + shake])} gripR="fist" look={[6, 2]} ph={1} />
      <Man id="kid20" x={200} y={G + 60} s={1.15} t={t} kit={KID} keys={[[0, "warm"]]} pose={inkStand(t, 0, { lean: 4 })} tR={bt(200, G + 60, 1.15, [lx - 30, G - 160])} gripR="open" look={[6, -3]} />
    </Cam><Line u={u} at={0.25} y={330} lines={["BE SOMEONE'S", "KNIGHT."]} who="GRANDPA" c={SH.amberHi} s={1.15} /></g>; };
const S21: React.FC<ShotP> = ({ t, u }) => <g><Soft id="k21" c="#3A3040" o={0.55} /><g transform="translate(540 1060)"><Glow id="k21g" r={560} o={0.75} /></g>
  <Push t={t} u={u} z0={1.06} z1={1.0} cy={1080}><TwoHandsKnight t={t} c={[540, 1080]} sleeve={BLUE} rot={4 - 8 * sm(0, 0.9, u) + 1.6 * sn(t * 0.05)} glint={sm(0.3, 0.9, u)} /></Push></g>;

export const KNIGHT_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21];
export const KNIGHT_LINES = ["GRANDPA... WHY IS HIS SHIELD MELTED?", "BECAUSE HE WALKED INTO FIRE... TWICE.", "MY BOY IS STILL IN THERE!", "(Sam runs in)", "(the beam, Leo found)", "(carried through fire)",
  "(out, the door collapses)", "YOU'RE A REAL KNIGHT.", "50 YEARS LATER", "(smoke, he wakes)", "(he falls, silence)", "(the axe)", "(carried out)", "(the stretcher)", "MY TURN, SIR KNIGHT.", "(1968 / 2018)",
  "(the melted knight)", "I SAVED HIM ONCE... HE NEVER STOPPED SAVING PEOPLE.", "UNCLE LEO!", "BE SOMEONE'S KNIGHT.", "(loop: the knight)"];
// beat pulse: a zoom kick on each beat while the song is full (none in the dip before the fall, none in the silence)
export const pulseAt = (i: number, t: number) => { if (i === FALL_I || i === FALL_I - 1) return 0; const g = STARTS[i] + t / FPS, q = (((g % BEAT) + BEAT) % BEAT) / BEAT; return (i < 7 || (i >= BACK_I && i < 17) ? 0.014 : 0.006) * Math.exp(-q * 7); };
export const KnightSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = KNIGHT_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><defs>{[10, 20, 28].map((b) => <filter key={b} id={`kb${b}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={b} /></filter>)}</defs><S t={t} d={d} u={cl(t / d)} /></svg></PulseCtx.Provider>; };
export { DUR_S, STARTS };
