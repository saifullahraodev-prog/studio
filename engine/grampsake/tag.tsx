// Grampsake Short #6 "They sent him away with only a number" (script: videos/2026-12-31-gs-luggage-tag/script.md).
// 29 shots on "Amour plastique" from 1:43.5 (tag-beat.ts). Shot props: t = frames into the shot, d = length (frames), u = t / d.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, InkHand, InkHead, inkStand, faceAt } from "../stick/ink";
import { WDefs } from "../stick/ink-world";
import { dr, face, nod, SEAT, tag, tk } from "./life";
import { GRANDPA, KID, NameTag, SH } from "./kit";
import { BEAT, DUR_S, FPS, STARTS } from "./tag-beat";
import { Armchair, Cam, cl, Home, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Doorway, Photo } from "./skate-sets";
import { PhotoBg } from "./lunch-sets";
import { Bed } from "./plane-sets";
import { L2, Pencil, Soft, bt } from "./plane";
import { Barn, Bicycle, Bottle, BOY_CAP, BRIDE_B, CAP, Cellar, CityRoom, Cow, DaysCounter, Dust, EVAC_A, EVAC_B, EVAC_C, Farm, GIRL, GROOM_LAD, Hammer, HARLOW, Hearth, HorseCart, LAD,
  Lamb, Lane, Letter, MaskBox, MUM, OilLamp, OLD_HARLOW, Pail, Plate, POSTMAN, Rain, Room, Shoe, Station, Stool, Suitcase, Table, Tag, TEEN_LAD, TrainWin, WORKER } from "./tag-sets";

export type ShotP = { t: number; d: number; u: number };
const ink = INKC.ink, sn = Math.sin;
const G = 1500;
const pop = (u: number, at: number) => (u >= at ? Math.exp(-(u - at) * 30) : 0);
type Grip = "rest" | "open" | "fist" | "pinch" | "hold" | "point" | "thumb" | "none";
// kneeling: hips low, the front knee up, the back knee on the floor
// a hand resting on the back of someone being hugged: the hugger's arm runs behind that body, only the hand shows
const BackHand: React.FC<{ p: V2; a: number; s: number; grip?: "rest" | "fist" }> = ({ p, a, s, grip = "rest" }) =>
  <g transform={`translate(${p[0]} ${p[1]}) rotate(${a}) scale(${s * 0.98})`}><InkHand grip={grip} /></g>;
const backOf = (x: number, y: number, s: number, d: number, lean: number, hy: number, dy = 0): V2 => [x + d * s * (0.9 * lean * (1 - dy / 220) - 14), y - s * (212 + hy - dy)];
const KNEEL = (t: number, ph = 0, o: InkPose = {}): InkPose => ({ ...inkStand(t, ph, { lean: 8, hipY: -78, ...o }), footR: [74, 0], footL: [-34, -2], ...o });
// crouching small (hiding)
const CROUCH = (t: number, ph = 0, o: InkPose = {}): InkPose => ({ ...inkStand(t, ph, { lean: 26, hipY: -92, tilt: 8, ...o }), footR: [44, 0], footL: [10, -2], ...o });

// ---------- Billy (8) with his label on the coat (and the gas-mask box) ----------
type LadP = { id: string; x: number; y?: number; s?: number; t: number; keys: [number, InkExpr][]; ph?: number; flip?: boolean; pose?: InkPose; tR?: V2; tL?: V2; gripR?: Grip; gripL?: Grip;
  look?: V2; hold?: React.ReactNode; mid?: React.ReactNode; box?: boolean; tagK?: number; noTag?: boolean; cap?: boolean; talk?: number; blink?: number; kit?: InkKit };
const Lad: React.FC<LadP> = ({ id, x, y = G, s = 1, t, keys, ph = 0, flip, pose, tR, tL, gripR = "rest", gripL = "rest", look = [6, -2], hold, mid, box, tagK = 0, noTag, cap = true, talk = 0, blink = 0, kit = LAD }) => {
  const P = pose ?? inkStand(t, ph, { lean: 3 }), d = flip ? -1 : 1, hy = P.hipY ?? 0, lean = P.lean ?? 0;
  const ch: V2 = [x + d * s * (16 + 0.9 * lean), y - s * (212 + hy)];
  return <g>
    <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...P, tR: tR ?? P.tR ?? dr([40, -140], t, ph + 1, 3), tL: tL ?? P.tL ?? dr([18, -136], t, ph + 2, 3) }} {...face(t, keys, ph)} look={look}
      gripR={gripR} gripL={gripL} hold={hold} mid={mid} talk={talk} blink={blink} headProp={cap ? BOY_CAP : undefined} />
    {box && <g transform={`translate(${x - d * s * 24} ${y - s * (150 + hy)})`}><MaskBox s={s * 0.8} /></g>}
    {!noTag && <g transform={`translate(${ch[0]} ${ch[1] + 4 * sn(t * 0.07 + ph)}) rotate(${8 * d + 4 * sn(t * 0.05)})`}><Tag s={s * 0.42} k={tagK} string={false} /></g>}
  </g>; };
const Harlow: React.FC<{ id: string; x: number; y?: number; s?: number; t: number; keys: [number, InkExpr][]; ph?: number; flip?: boolean; pose?: InkPose; tR?: V2; tL?: V2; gripR?: Grip; gripL?: Grip;
  look?: V2; hold?: React.ReactNode; mid?: React.ReactNode; talk?: number; blink?: number; kit?: InkKit; cap?: boolean }> = ({ id, x, y = G, s = 1.65, t, keys, ph = 1, flip, pose, tR, tL, gripR = "rest", gripL = "rest", look = [6, 1], hold, mid, talk = 0, blink = 0, kit = HARLOW, cap = true }) => {
  const P = pose ?? inkStand(t, ph, { lean: 4 });
  return <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...P, tR: tR ?? P.tR ?? dr([30, -150], t, ph, 3), tL: tL ?? P.tL ?? dr([14, -144], t, ph + 1, 3) }} {...face(t, keys, ph)} look={look}
    gripR={gripR} gripL={gripL} hold={hold} mid={mid} talk={talk} blink={blink} headProp={cap ? CAP : undefined} />; };

// ---------- 1-2: today, the framed label ----------
const Sleeve: React.FC<{ w: V2; side: 1 | -1; c: string; c2?: string }> = ({ w, side, c, c2 }) => <g transform={`translate(${w[0]} ${w[1]}) scale(${side} 1)`}>
  <path d="M-56 -42 L -776 558 L -684 662 L 16 42 Z" fill={c} stroke={ink} strokeWidth={6} strokeLinejoin="round" />{c2 && <path d="M-200 80 L -150 150 M -380 230 L -330 300 M -560 380 L -510 450" stroke={c2} strokeWidth={10} />}</g>;
const Frame: React.FC<{ s?: number; glint?: number }> = ({ s = 1, glint = -1 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <rect x={-110} y={-80} width={220} height={160} rx={6} fill="#7A4A2A" stroke={ink} strokeWidth={4} /><rect x={-92} y={-62} width={184} height={124} fill="#E8DCC0" stroke={ink} strokeWidth={3} />
  <g transform="rotate(-4)"><Tag s={1.2} worn string={false} /></g><path d="M-74 -58 q -10 -20 4 -40" stroke="#E8E0C8" strokeWidth={2} fill="none" />
  {glint >= 0 && glint <= 1 && <rect x={-120 + 240 * glint} y={-62} width={18} height={124} fill="#FFFFFF" opacity={0.4} transform="skewX(-18)" />}</g>;
const HandsFrame: React.FC<{ t: number; u: number; y?: number; s?: number }> = ({ t, u, y = 1060, s = 3.4 }) => { const rot = -4 + 6 * sm(0.1, 0.8, u) + 1.4 * sn(t * 0.05), hw = 110 * s, c: V2 = [540, y + 4 * sn(t * 0.06)];
  const r = (rot * Math.PI) / 180, wL: V2 = [c[0] - (hw + 50) * Math.cos(r), c[1] - (hw + 50) * Math.sin(r) + 30], wR: V2 = [c[0] + (hw + 50) * Math.cos(r), c[1] + (hw + 50) * Math.sin(r) + 30];
  return <g><Sleeve w={wL} side={1} c="#3F7FB8" c2="#2E5E8E" /><Sleeve w={wR} side={-1} c="#3F7FB8" c2="#2E5E8E" />
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${rot})`}><Frame s={s} glint={sm(0.25, 0.75, u)} /></g>
    <g transform={`translate(${wL[0]} ${wL[1]}) rotate(${rot}) scale(6)`}><InkHand grip="hold" /></g><g transform={`translate(${wR[0]} ${wR[1]}) rotate(${rot}) scale(-6 6)`}><InkHand grip="hold" /></g></g>; };
const S1: React.FC<ShotP> = ({ t, u }) => <g><Soft id="s1" c="#5A4632" o={0.55} /><HandsFrame t={t} u={u} />
  <Line u={u} at={0.04} y={330} lines={["GRANDPA... WHY IS A", "NUMBER IN A FRAME?"]} s={0.9} /></g>;
const GX = 700, GS = 1.5;
const gpaFrame = (t: number, keys: [number, InkExpr][], o: { talk?: number; tilt?: number; look?: V2 } = {}) => { const c: V2 = [96, -156];
  return <g><Armchair x={GX} y={G} s={GS} />
    <Ink id="gpa" x={GX} y={G} s={GS} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: o.tilt ?? 8, tR: [c[0] - 48, c[1] + 6], tL: [c[0] + 48, c[1] + 8] })} {...face(t, keys, 1)} talk={o.talk ?? 0} look={o.look ?? [-6, 4]}
      gripR="pinch" gripL="pinch" mid={<g transform={`translate(${c[0]} ${c[1]}) scale(-0.42 0.42)`}><Frame /></g>} />
    <Armchair x={GX} y={G} s={GS} front /></g>; };
const KidStand: React.FC<{ t: number; keys: [number, InkExpr][]; x?: number; s?: number; look?: V2; talk?: number }> = ({ t, keys, x = 300, s = 1.25, look = [6, -1], talk = 0 }) =>
  <Ink id="kid" x={x} y={G} s={s} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: 4, tilt: -5 }), tR: dr([40, -150], t, 1, 3), tL: dr([20, -150], t, 2, 3) }} {...face(t, keys)} look={look} talk={talk} />;
const S2: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.45, 0.6, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1120, 1.45], [1, 580, 1100, 1.6]]} bg={<Home G={G} t={t} />}>
      {gpaFrame(t, [[0, "warm"], [0.5 * 124, "moved"]], { tilt: 12 - 12 * up, look: [-6, 6 - 9 * up], talk: tk(u, t, 0.06, 0.42) + tk(u, t, 0.56, 0.95) })}
      <KidStand t={t} keys={[[0, "curious"]]} />
    </Cam>
    <NameTag x={760} y={600} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.05} out={0.5} y={330} lines={["BECAUSE IN 1940..."]} />
    <Line u={u} at={0.54} y={330} lines={["...THAT NUMBER", "WAS ME."]} c={SH.amberHi} /></g>; };

// ---------- 3-7: 1940 ----------
// 3. night: searchlights over the city; Billy and Mum hide under the kitchen table
const S3: React.FC<ShotP> = ({ t, u }) => { const mx = 400, ms = 1.35, bx = 605, bs = 0.95, br = 2 * sn(t * 0.08), b1 = backOf(bx, G, bs, -1, 20, -92, -40 + br), b2 = backOf(bx, G, bs, -1, 20, -92, 10 + br);
  return <g><Cam u={u} t={t} k={[[0, 520, 1140, 1.35], [1, 520, 1160, 1.5]]} bg={<CityRoom G={G} t={t} id="c3" />}>
      <Ink id="mum3" x={mx} y={G} s={ms} t={t} kit={MUM} pose={KNEEL(t, 2, { lean: 18, tilt: 8, tR: bt(mx, G, ms, b1), tL: bt(mx, G, ms, b2) })} {...face(t, [[0, "scared"]], 2)} look={[6, 5]} gripR="none" gripL="none" />
      <Lad id="b3" x={bx} s={bs} t={t} flip pose={CROUCH(t, 0, { lean: 20, tilt: -4 })} keys={[[0, "scared"]]} look={[-3, -7]} gripR="fist" gripL="fist" tR={[44, -150]} tL={[38, -132]} noTag />
      <BackHand p={b1} a={78} s={ms} /><BackHand p={b2} a={92} s={ms} />
    </Cam>
    <NameTag x={640} y={1040} label="BILLY, 8" o={tag(u, 0.1)} s={1.1} /><NameTag x={330} y={900} label="MUM" o={tag(u, 0.2)} s={1.0} /></g>; };
// 4. morning, the station: Mum kneels and ties the label to his coat
const S4: React.FC<ShotP> = ({ t, u }) => { const bx = 620, bs = 1.05, mx = 380, ms = 1.4, ch: V2 = [bx - 16 * bs - 4, G - 214 * bs], tie = sm(0.1, 0.7, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1140, 1.45], [1, 540, 1130, 1.6]]} bg={<Station G={G} t={t} id="st4" />}>
      {[[880, EVAC_A, 0], [990, EVAC_B, 1], [1100, EVAC_C, 2]].map(([x, k, i]) => <Lad key={i as number} id={`ev${i}`} x={x as number} s={0.8} t={t} flip kit={k as InkKit} keys={[[0, i === 1 ? "sad" : "worried"]]} ph={(i as number) + 3} box cap={i !== 1} />)}
      <Lad id="b4" x={bx} s={bs} t={t} flip keys={[[0, "sad"], [0.5 * 124, "scared"]]} box look={[-6, -4]} noTag />
      <g transform={`translate(${ch[0]} ${ch[1] + 20 * (1 - tie)}) rotate(${-6 + 4 * sn(t * 0.08)})`}><Tag s={0.45} string={false} /></g>
      <Ink id="mum4" x={mx} y={G} s={ms} t={t} kit={MUM} pose={KNEEL(t, 2, { lean: 12, tilt: -2, tR: bt(mx, G, ms, [ch[0] - 14, ch[1] - 10 + 6 * sn(t * 0.3)]), tL: bt(mx, G, ms, [ch[0] - 30, ch[1] + 14]) })} {...face(t, [[0, "sad"], [0.6 * 124, "moved"]], 2)} look={[7, 0]} gripR="pinch" gripL="pinch" blink={0.3} />
    </Cam></g>; };
// 5. the train window: Billy's palm on the glass; Mum on the platform sliding away
const S5: React.FC<ShotP> = ({ t, u }) => { const sl = sm(0.05, 1, u), bx = 300, bs = 1.45, gl: V2 = [470, 1150];
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.05], [1, 540, 950, 1.12]]} bg={<TrainWin t={t} sl={sl}>
      <Ink id="mum5" x={1180} y={1060} s={0.9} t={t} flip kit={MUM} pose={{ ...inkStand(t, 2), tR: [-46 + 12 * sn(t * 0.25), -340], tL: [10, -150] }} {...face(t, [[0, "sad"]], 2)} look={[-6, -2]} gripR="open" /></TrainWin>}>
      <Lad id="b5" x={bx} y={1470} s={bs} t={t} keys={[[0, "sad"]]} look={[7, -1]} tR={[96, -200]} gripR="open" box={false} />
    </Cam></g>; };
// 6. rain: a muddy farmyard; Billy alone with his small suitcase
const S6: React.FC<ShotP> = ({ t, u }) => { const bx = 540, bs = 1.0;
  return <g><Cam u={u} t={t} k={[[0, 540, 1100, 1.05], [1, 540, 1180, 1.25]]} bg={<Farm G={G} t={t} id="f6" sky="rain" />}>
      <Lad id="b6" x={bx} y={G + 120} s={bs} t={t} keys={[[0, "sad"]]} look={[-2, -4]} box hold={<g transform="translate(12 8) scale(0.7)"><Suitcase /></g>} gripR="hold" tR={[44, -110]} />
    </Cam><Rain t={t} n={110} /></g>; };
// 7. MR HARLOW looks down at him: "I ASKED FOR A FARMHAND." / "NOT A BABY."
const S7: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1120, 1.4], [1, 540, 1100, 1.5]]} bg={<Farm G={G} t={t} id="f7" sky="rain" />}>
    <Harlow id="h7" x={330} y={G + 120} t={t} keys={[[0, "determined"]]} look={[6, 7]} tR={[34, -126]} tL={[22, -120]} gripR="fist" gripL="fist" talk={tk(u, t, 0.05, 0.85)} />
    <Lad id="b7" x={800} y={G + 120} s={1.0} t={t} flip keys={[[0, "scared"], [0.55 * 124, "sad"]]} look={[-5, -8]} box hold={<g transform="translate(12 8) scale(0.7)"><Suitcase /></g>} gripR="hold" tR={[44, -110]} />
  </Cam><Rain t={t} n={110} />
  <NameTag x={330} y={520} label="MR HARLOW" o={tag(u, 0.02)} s={1.1} />
  <Line u={u} at={0.05} out={0.5} y={330} lines={["I ASKED FOR", "A FARMHAND."]} who="MR HARLOW" />
  <Line u={u} at={0.52} y={330} lines={["NOT A BABY."]} who="MR HARLOW" /></g>;

// ---------- 8-17: the days ----------
// under the bed: only his face in the dark gap
const UnderBed: React.FC<{ x: number; t: number; keys: [number, InkExpr][]; s?: number; look?: V2 }> = ({ x, t, keys, s = 1.0, look = [-6, -1] }) => { const f = faceAt(t, keys);
  return <g><rect x={x - 250 * 1.2} y={G - 70 * 1.2} width={530 * 1.2} height={70 * 1.2} fill="#141420" opacity={0.85} />
    <g transform={`translate(${x + 40} ${G - 44}) scale(${s * 0.62})`}><InkHead face={f.face} id={`ub${x}`} kit={LAD} look={look} blink={f.blink} /></g></g>; };
const S8: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 560, 1300, 2.0], [1, 580, 1380, 2.6]]} bg={<Room G={G} t={t} id="r8" />}>
    <Bed x={540} G={G} s={1.2} /><UnderBed x={540} t={t} keys={[[0, "scared"]]} /><Bed x={540} G={G} s={1.2} front />
  </Cam><DaysCounter n={1} pop={pop(u, 0.05)} /></g>;
// 9. the plate outside his door, untouched
const S9: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1240, 1.6], [1, 540, 1260, 1.7]]} bg={<Room G={G} t={t} id="r9" />}>
    <rect x={240} y={G - 720} width={360} height={720} fill="#6A4A30" stroke={ink} strokeWidth={6} /><circle cx={560} cy={G - 360} r={14} fill="#C8A040" stroke={ink} strokeWidth={4} />
    <path d={`M600 ${G - 720} V ${G}`} stroke="#FFE0A0" strokeWidth={6} opacity={0.6} />
    <g transform={`translate(700 ${G - 20})`}><Plate s={1.3} /></g>
  </Cam><DaysCounter n={3} pop={pop(u, 0)} /></g>;
// 10. the farmer puts bread and an apple on the step and walks off
const DoorStep: React.FC<{ t: number }> = () => <g strokeLinejoin="round"><rect x={-900} y={-600} width={3100} height={G + 600} fill="#9A948A" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M-900 ${-560 + i * 90} H 2200`} stroke="#8A847A" strokeWidth={5} />)}
  <rect x={200} y={G - 900} width={420} height={900} fill="#4A3A2A" stroke={ink} strokeWidth={8} /><rect x={240} y={G - 860} width={340} height={380} fill="none" stroke="#3A2A1E" strokeWidth={6} />
  <rect x={-900} y={G} width={3100} height={900} fill="#7A6A54" /><rect x={160} y={G - 30} width={500} height={50} fill="#B8B0A4" stroke={ink} strokeWidth={5} /></g>;
const S10: React.FC<ShotP> = ({ t, u }) => { const go = sm(0.5, 1, u), hx = 820 + 260 * go, put = 1 - sm(0.3, 0.5, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1160, 1.25], [1, 600, 1160, 1.3]]} bg={<DoorStep t={t} />}>
      <g transform={`translate(420 ${G - 40})`}><Plate food="bread" s={1.1} /></g>
      <Harlow id="h10" x={hx} t={t} flip keys={[[0, "calm"]]} pose={inkStand(t, 1, { lean: 30 * put + 4 })} tR={put > 0.3 ? bt(hx, G, 1.65, [470, G - 40]) : [30, -150]} gripR={put > 0.3 ? "open" : "rest"} look={[6, 6 * put]} />
    </Cam><DaysCounter n={7} pop={pop(u, 0)} /></g>; };
// 11. Billy at the window watching the farmer milk the cow
const S11: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 620, 1100, 1.4], [1, 640, 1080, 1.5]]} bg={<Room G={G} t={t} id="r11" view={<g><Cow x={700} y={760} t={t} s={0.22} /><Ink id="h11" x={790} y={760} s={0.3} t={t} flip kit={HARLOW} pose={SEAT(t, {})} face="calm" look={[-6, 4]} headProp={CAP} /></g>} />}>
    <Lad id="b11" x={540} s={1.25} t={t} keys={[[0, "curious"]]} look={[7, -6]} />
  </Cam><DaysCounter n={12} pop={pop(u, 0)} /></g>;
// 12. the milking lesson: the farmer's big hands over his; milk hits the pail
const S12: React.FC<ShotP> = ({ t, u }) => { const sq = 0.5 + 0.5 * sn(t * 0.35), ud: V2 = [580, G - 150], bx = 470, bs = 1.0, hx = 290, hs = 1.55;
  return <g><Cam u={u} t={t} k={[[0, 540, 1220, 1.55], [1, 540, 1230, 1.7]]} bg={<Barn G={G} t={t} id="b12" />}>
      <Cow x={560} y={G} t={t} s={1.0} />
      <g transform={`translate(${ud[0] + 10} ${G})`}><Pail s={0.9} milk={0.3 + 0.4 * u} /></g>
      {sq > 0.4 && <path d={`M${ud[0]} ${ud[1] + 20} q 6 40 10 ${70}`} stroke="#FBFAF4" strokeWidth={6} opacity={0.9} />}
      <Harlow id="h12" x={hx - 20} y={G} s={hs} t={t} keys={[[0, "calm"], [0.5 * 124, "warm"]]} pose={KNEEL(t, 1, { lean: 30 })} tR={bt(hx - 20, G, hs, [ud[0] - 4, ud[1] + 6 + 6 * sq])} tL={bt(hx - 20, G, hs, [ud[0] - 34, ud[1] + 10 - 6 * sq])} gripR="fist" gripL="fist" look={[6, 5]} />
      <Lad id="b12" x={bx} s={bs} t={t} keys={[[0, "curious"], [0.55 * 124, "shocked"]]} pose={inkStand(t, 0, { lean: 14 })} tR={bt(bx, G, bs, [ud[0] + 4, ud[1] + 14 + 6 * sq])} tL={bt(bx, G, bs, [ud[0] - 26, ud[1] + 16 - 6 * sq])} gripR="fist" gripL="fist" look={[6, 6]} />
    </Cam><DaysCounter n={20} pop={pop(u, 0)} /></g>; };
// 13. by the fire the farmer hammers a new sole on Billy's shoe; Billy watches from the doorway
const S13: React.FC<ShotP> = ({ t, u }) => { const hit = Math.abs(sn(t * 0.2)), hx = 640, hs = 1.55, sh: V2 = [96, -118];
  return <g><Cam u={u} t={t} k={[[0, 520, 1160, 1.35], [1, 520, 1150, 1.45]]} bg={<Hearth G={G} t={t} id="h13" night />}>
      <Lad id="b13" x={170} s={1.0} t={t} keys={[[0, "curious"]]} look={[7, 2]} />
      <rect x={hx - 80} y={G - 170} width={150} height={170} fill="#6A4628" stroke={ink} strokeWidth={5} />
      <Harlow id="h13" x={hx} s={hs} t={t} flip keys={[[0, "calm"]]} pose={SEAT(t, { lean: 20, tilt: 10 })} tL={[sh[0] - 30, sh[1] + 4]} gripL="hold" tR={[sh[0] + 34, sh[1] - 34 - 34 * hit]} gripR="hold"
        mid={<g transform={`translate(${sh[0]} ${sh[1]}) rotate(180) scale(1 -1)`}><Shoe s={0.6} /></g>}
        hold={<g transform="rotate(90) translate(-10 -40)"><Hammer s={0.6} /></g>} look={[6, 7]} />
    </Cam><DaysCounter n={34} pop={pop(u, 0)} /></g>; };
// 14. night: the farmer sets a lamp by Billy's door and leaves it burning
const S14: React.FC<ShotP> = ({ t, u }) => { const put = sm(0.05, 0.45, u), go = sm(0.55, 1, u), hx = 720 + 300 * go, lamp: V2 = [520, G - 10];
  return <g><Cam u={u} t={t} k={[[0, 540, 1180, 1.35], [1, 560, 1170, 1.42]]} bg={<Room G={G} t={t} id="r14" night={1} />}>
      <rect x={140} y={G - 720} width={340} height={720} fill="#4A3424" stroke={ink} strokeWidth={6} />
      <g transform={`translate(${L2([hx - 100, G - 230], lamp, put)[0]} ${L2([hx - 100, G - 230], lamp, put)[1]})`}><OilLamp t={t} id="l14" s={1.1} /></g>
      <Harlow id="h14" x={hx} t={t} flip keys={[[0, "calm"], [0.5 * 124, "warm"]]} pose={inkStand(t, 1, { lean: 30 * put * (1 - go) + 4 })} tR={go < 0.1 ? bt(hx, G, 1.65, L2([hx - 100, G - 230], lamp, put), true) : [30, -150]} gripR={go < 0.1 ? "fist" : "rest"} look={[6, 5]} />
    </Cam><DaysCounter n={51} pop={pop(u, 0)} /></g>; };
// 15. on the horse cart beside the farmer: his first small smile
const S15: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 470, 1200, 0.86], [1, 490, 1190, 0.92]]} bg={<Lane G={G + 200} t={t} id="ln15" k={u} />}>
    <HorseCart x={760} y={G + 200} t={t} s={0.74} reins={[-560 + 1.5 * 128, -275 - 1.5 * 152]}>
      <Ink id="h15" x={0} y={-275} s={1.5} t={t} kit={HARLOW} pose={SEAT(t, { lean: 8, tR: [128, -152], tL: [116, -144] })} {...face(t, [[0, "calm"]], 1)} look={[6, 0]} gripR="fist" gripL="fist" headProp={CAP} />
      <Lad id="b15" x={-150} y={-275} s={1.0} t={t} pose={SEAT(t, { tR: [44, -120], tL: [30, -118] })} keys={[[0, "calm"], [0.4 * 124, "happy"]]} look={[7, -4]} />
    </HorseCart>
  </Cam><DaysCounter n={80} pop={pop(u, 0)} /></g>;
// 16. Billy feeds a lamb from a bottle; the farmer leans on the fence
const S16: React.FC<ShotP> = ({ t, u }) => { const bx = 420, bs = 1.1, mouth: V2 = [640, G - 150];
  return <g><Cam u={u} t={t} k={[[0, 560, 1160, 1.3], [1, 560, 1150, 1.38]]} bg={<Farm G={G + 200} t={t} id="f16" sky="sun" />}>
      <Harlow id="h16" x={900} y={G - 40} s={1.4} t={t} flip keys={[[0, "warm"]]} pose={inkStand(t, 1, { lean: 14 })} tR={[60, -170]} tL={[56, -164]} gripR="fist" gripL="fist" look={[6, 2]} />
      <Lamb x={720} y={G} t={t} s={1.1} flip />
      <Lad id="b16" x={bx} s={bs} t={t} keys={[[0, "happy"]]} look={[6, 4]} tR={bt(bx, G, bs, [mouth[0] - 50, mouth[1] + 6 * sn(t * 0.3)])} gripR="hold" hold={<g transform="rotate(-70) translate(0 10)"><Bottle s={0.8} /></g>} tL={[30, -150]} />
    </Cam><DaysCounter n={120} pop={pop(u, 0)} /></g>; };
// 17. Mum's letters on the wall, one a week... the last one is old. THEN HER LETTERS STOPPED.
const S17: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 360, 1000, 1.3], [1, 420, 1040, 1.4]]} bg={<Room G={G} t={t} id="r17" letters={7} view={<rect x={560} y={360} width={340} height={420} fill="#E0906A" opacity={0.5} />} />}>
    <Lad id="b17" x={560} s={1.2} t={t} flip keys={[[0, "worried"], [0.5 * 124, "sad"]]} look={[-7, -6]} />
  </Cam><Line u={u} at={0.2} y={330} lines={["THEN HER", "LETTERS STOPPED."]} /></g>;

// ---------- 18-21: the night raid ----------
const Bombers: React.FC<{ t: number }> = ({ t }) => <g>{[0, 1, 2, 3].map((i) => { const x = 560 + ((t * 2.2 + i * 90) % 420), y = 420 + i * 34;
  return <g key={i} transform={`translate(${x} ${y}) scale(0.9)`}><path d="M-40 0 H 40 M -6 -40 L 6 0 L -6 40 M 30 -12 L 36 0 L 30 12" stroke="#0A0A10" strokeWidth={10} strokeLinecap="round" /></g>; })}
  <rect x={560} y={640} width={340} height={140} fill="#FF7A3A" opacity={0.55} /></g>;
const S18: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 620, 1000, 1.25], [1, 560, 1240, 1.6]]} jolt={0.4} bg={<Room G={G} t={t} id="r18" night={1} view={<Bombers t={t} />} />}>
    <Bed x={420} G={G} s={1.2} /><UnderBed x={420} t={t} keys={[[0, "scared"]]} look={[6, -4]} /><Bed x={420} G={G} s={1.2} front />
  </Cam></g>;
// 19. the farmer on his knees by the bed, lamp in one hand, his big open hand reaching in: I'VE GOT YOU.
const S19: React.FC<ShotP> = ({ t, u }) => { const hx = 860, hs = 1.55, reach = sm(0.1, 0.45, u);
  return <g><Cam u={u} t={t} k={[[0, 520, 1220, 1.4], [1, 540, 1240, 1.5]]} bg={<Room G={G} t={t} id="r19" night={1} view={<Bombers t={t} />} />}>
      <Bed x={300} G={G} s={1.2} /><UnderBed x={300} t={t} keys={[[0, "scared"], [0.6 * 124, "worried"]]} look={[6, -2]} /><Bed x={300} G={G} s={1.2} front />
      <Harlow id="h19" x={hx} s={hs} t={t} flip keys={[[0, "worried"], [0.45 * 124, "warm"]]} pose={KNEEL(t, 1, { lean: 28 })} tR={dr([70, -120], t, 1, 3)} gripR="fist" hold={<g transform="translate(6 4)"><OilLamp t={t} id="l19" s={0.55} /></g>}
        tL={bt(hx, G, hs, L2([hx - 120, G - 220], [560, G - 70], reach), true)} gripL="open" look={[6, 6]} talk={tk(u, t, 0.5, 0.8)} />
    </Cam><Line u={u} at={0.5} y={330} lines={["I'VE GOT YOU."]} c={SH.amberHi} who="MR HARLOW" /></g>; };
// 20. the cellar by lamplight: the farmer holds Billy wrapped in a blanket; dust drifts down at each far boom
const S20: React.FC<ShotP> = ({ t, u }) => { const boom = Math.exp(-(((t / 60) % (BEAT * 2)) / (BEAT * 2)) * 5), hx = 450, hs = 1.55, bx = hx + 175, by = G - 92, bs = 0.86,
    br = 2 * sn(t * 0.08), b1 = backOf(bx, by, bs, -1, 6, -43, -20 + br), b2 = backOf(bx, by, bs, -1, 6, -43, 30 + br);
  return <g><Cam u={u} t={t} k={[[0, 540, 1180, 1.45], [1, 540, 1170, 1.55]]} bg={<Cellar G={G} t={t} id="c20" shake={boom} />}>
      <g transform="translate(820 520)"><path d="M0 -300 V 0" stroke="#3A3430" strokeWidth={4} /><OilLamp t={t} id="l20" s={0.9} /></g>
      <rect x={hx - 100} y={G - 170} width={210} height={170} fill="#6A5038" stroke={ink} strokeWidth={5} />
      <Harlow id="h20" x={hx} s={hs} t={t} keys={[[0, "worried"], [0.5 * 124, "warm"]]} pose={SEAT(t, { lean: 6, tilt: 16 })} tR={bt(hx, G, hs, b1)} tL={bt(hx, G, hs, b2)} gripR="none" gripL="none" look={[5, 8]} />
      <Lad id="b20" x={bx} y={by} s={bs} t={t} flip pose={SEAT(t, { lean: 6, tilt: -12 })} keys={[[0, "scared"], [0.5 * 124, "worried"]]} look={[-2, -4]} tR={[42, -168]} tL={[36, -150]} gripR="fist" gripL="fist" noTag />
      <path d={`M${bx - 6} ${by - bs * 250} Q ${bx + 30} ${by - bs * 268} ${bx + 50} ${by - bs * 220} L ${bx + 46} ${by - bs * 90} Q ${bx + 20} ${by - bs * 80} ${bx + 4} ${by - bs * 110} Z`} fill="#8A3A3A" stroke={ink} strokeWidth={5} />
      <path d={`M${bx + 10} ${by - bs * 230} L ${bx + 44} ${by - bs * 210} M ${bx + 10} ${by - bs * 170} L ${bx + 46} ${by - bs * 150}`} stroke="#E8D040" strokeWidth={4} opacity={0.6} />
      <BackHand p={b1} a={84} s={hs} /><BackHand p={b2} a={96} s={hs} />
    </Cam><Dust t={t} k={0.4 + 0.6 * boom} /></g>; };
// 21. grey morning: the postman at the gate hands the farmer a letter from London; the farmer's face falls
const S21: React.FC<ShotP> = ({ t, u }) => { const give = sm(0.1, 0.4, u), px = 760, ps = 1.45, hx = 360, hs = 1.6, L: V2 = L2([px - 110, G - 230], [560, G - 240], give);
  return <g><Cam u={u} t={t} k={[[0, 540, 1140, 1.3], [1, 520, 1130, 1.45]]} bg={<Farm G={G + 120} t={t} id="f21" sky="morning" gate />}>
      <Bicycle x={1020} y={G} s={0.9} />
      <Ink id="p21" x={px} y={G} s={ps} t={t} flip kit={POSTMAN} pose={{ ...inkStand(t, 2, { lean: 6 }), tR: bt(px, G, ps, L, true), tL: [20, -150] }} {...face(t, [[0, "sad"]], 2)} look={[-6, 0]} gripR="pinch" />
      <g transform={`translate(${L[0]} ${L[1]}) rotate(-8)`}><Letter s={0.5} /></g>
      <Harlow id="h21" x={hx} s={hs} t={t} keys={[[0, "calm"], [0.45 * 124, "worried"], [0.75 * 124, "sad"]]} tR={give > 0.6 ? bt(hx, G, hs, [L[0] - 30, L[1] + 4]) : dr([30, -150], t, 1, 3)} gripR={give > 0.6 ? "pinch" : "rest"} look={[7, 2]} />
    </Cam></g>; };

// ---------- 22-25: the letter, the label ----------
// 22. the kitchen table: the farmer reads; Billy looks up and understands
const S22: React.FC<ShotP> = ({ t, u }) => { const hx = 360, hs = 1.55, c: V2 = [104, -168];
  return <g><Cam u={u} t={t} k={[[0, 540, 1140, 1.4], [1, 540, 1130, 1.5]]} bg={<Hearth G={G} t={t} id="h22" />}>
      <Table x={600} G={G} w={420} h={300} />
      <Harlow id="h22" x={hx} s={hs} t={t} keys={[[0, "sad"]]} pose={SEAT(t, { lean: 6, tR: [c[0] + 44, c[1] + 10], tL: [c[0] - 44, c[1] + 14] })} gripR="pinch" gripL="pinch" look={[6, 6]} blink={0.4}
        mid={<g transform={`translate(${c[0]} ${c[1]}) rotate(4) scale(0.4)`}><Letter open={1} /></g>} />
      <Lad id="b22" x={760} s={1.05} t={t} flip keys={[[0, "worried"], [0.4 * 124, "sad"]]} look={[-6, -5]} tR={[44, -170]} tL={[30, -160]} gripR="fist" gripL="fist" talk={tk(u, t, 0.05, 0.9)} blink={0.3} />
    </Cam>
    <Line u={u} at={0.05} out={0.48} y={330} lines={["MUM AND DAD..."]} who="BILLY" />
    <Line u={u} at={0.5} y={330} lines={["...NEVER CAME", "BACK FOR ME."]} who="BILLY" /></g>; };
// 23. Billy grips the label on his coat, crying; the farmer slowly kneels to his height
const S23: React.FC<ShotP> = ({ t, u }) => { const down = sm(0.1, 0.6, u), bx = 640, bs = 1.15, hx = 330, hs = 1.55, ch: V2 = [bx - 16 * bs - 4, G - 214 * bs];
  return <g><Cam u={u} t={t} k={[[0, 520, 1120, 1.5], [1, 520, 1140, 1.65]]} bg={<Hearth G={G} t={t} id="h23" />}>
      <Harlow id="h23" x={hx} s={hs} t={t} keys={[[0, "sad"], [0.6 * 124, "moved"]]} pose={down > 0.5 ? KNEEL(t, 1, { lean: 10 }) : inkStand(t, 1, { lean: 18 * down })} tR={dr([34, -150], t, 1, 2)} look={[7, 6 - 6 * down]} />
      <Lad id="b23" x={bx} s={bs} t={t} flip keys={[[0, "sad"]]} look={[-6, 2]} tR={bt(bx, G, bs, [ch[0] - 6, ch[1] + 6], true)} gripR="fist" tL={[24, -150]} blink={0.5} />
      {[0, 1].map((i) => { const q = ((t / 40 + i * 0.5) % 1); return <ellipse key={i} cx={bx - 30} cy={G - bs * 300 + 120 * q} rx={4} ry={7} fill="#BFE0F4" opacity={1 - q} />; })}
    </Cam></g>; };
// 24. close: the farmer's pencil crosses out "No. 72" and writes BILLY HARLOW
const S24: React.FC<ShotP> = ({ t, u }) => { const k = sm(0.05, 0.9, u), lx = k < 0.5 ? -24 + 128 * k : -40 + 100 * (k - 0.5) * 2, ly = k < 0.5 ? -13 : 22 + 3 * sn(t * 0.9);
  return <g><Soft id="s24" c="#8A6A4A" o={0.5} />
    <g transform="translate(560 1000) rotate(-6)"><Tag s={4.6} k={k} worn /></g>
    <g transform="translate(560 1000) rotate(-6)"><Pencil p={[lx * 4.6, ly * 4.6 - 12]} t={t} /></g>
  </g>; };
// 25. the farmer holds his shoulders, then hugs him: YOU'RE NOT A NUMBER. / YOU'RE MY SON.
const S25: React.FC<ShotP> = ({ t, u }) => { const hug = sm(0.46, 0.6, u), hx = 400, hs = 1.6, bs = 1.0, bx = hx + 320 - 60 * hug, ln = 4 + 12 * hug,
    br = 2 * sn(t * 0.08), b1 = backOf(bx, G, bs, -1, ln, 0, -40 + br), b2 = backOf(bx, G, bs, -1, ln, 0, 6 + br), sho: V2 = [hx + 96, G - 318];
  return <g><Cam u={u} t={t} k={[[0, 520, 1140, 1.55], [1, 520, 1130, 1.7]]} bg={<Hearth G={G} t={t} id="h25" />}>
      <Harlow id="h25" x={hx} s={hs} t={t} keys={[[0, "moved"], [0.5 * 124, "warm"]]} pose={KNEEL(t, 1, { lean: 6 + 4 * hug, tilt: 6 * hug })} look={[7, 3]} talk={tk(u, t, 0.05, 0.45) + tk(u, t, 0.5, 0.9)} blink={0.4 * hug}
        tR={hug > 0.5 ? bt(hx, G, hs, b1) : bt(hx, G, hs, [bx - 30, G - bs * 220])} tL={hug > 0.5 ? bt(hx, G, hs, b2) : bt(hx, G, hs, [bx - 40, G - bs * 200])} gripR={hug > 0.5 ? "none" : "rest"} gripL={hug > 0.5 ? "none" : "rest"} />
      <Lad id="b25" x={bx} s={bs} t={t} flip keys={[[0, "sad"], [0.55 * 124, "moved"]]} look={[-6, 2]} tagK={1} pose={inkStand(t, 0, { lean: ln, tilt: 8 * hug })}
        tR={hug > 0.5 ? bt(bx, G, bs, sho, true) : [20, -150]} tL={hug > 0.5 ? [34, -196] : [14, -146]} gripR="rest" gripL="rest" blink={0.3 + 0.5 * hug} />
      {hug > 0.5 && <><BackHand p={b1} a={84} s={hs} /><BackHand p={b2} a={96} s={hs} /></>}
    </Cam>
    <Line u={u} at={0.05} out={0.46} y={330} lines={["YOU'RE NOT", "A NUMBER."]} who="MR HARLOW" />
    <Line u={u} at={0.5} y={330} lines={["YOU'RE MY SON."]} c={SH.amberHi} who="MR HARLOW" /></g>; };

// ---------- 26-29: a life, today ----------
const GP = 1290;
const PhotoCam: React.FC<{ u: number; t: number; children: React.ReactNode }> = ({ u, t, children }) => <Cam u={u} t={t} k={[[0, 540, 960, 1.0], [1, 540, 950, 1.07]]} hand={0.5}><Photo k={sm(0, 0.16, u)}>{children}</Photo></Cam>;
const Tractor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const lug = (cx: number, cy: number, r: number, n: number) => Array.from({ length: n }).map((_, i) => { const a = i * 2 * Math.PI / n;
    return <path key={i} d={`M${cx + (r - 4) * Math.cos(a)} ${cy + (r - 4) * Math.sin(a)} L ${cx + (r + 9) * Math.cos(a + 0.08)} ${cy + (r + 9) * Math.sin(a + 0.08)}`} stroke={ink} strokeWidth={10} />; });
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* engine block + chassis */}
    <path d="M-60 -150 H 196 V -96 H -40 Z" fill="#3A3A3E" stroke={ink} strokeWidth={5} />
    {/* bonnet with grille */}
    <path d="M-40 -250 H 186 Q 214 -250 214 -222 V -150 H -40 Z" fill="#C0392B" stroke={ink} strokeWidth={6} />
    <path d="M-30 -236 H 180" stroke="#E86A5A" strokeWidth={6} /><rect x={188} y={-238} width={20} height={80} rx={4} fill="#8A8A8E" stroke={ink} strokeWidth={4} />
    {[-224, -208, -192, -176].map((yy) => <path key={yy} d={`M192 ${yy} H 204`} stroke={ink} strokeWidth={3} />)}
    {/* exhaust + air intake */}
    <path d="M150 -250 V -336" stroke={ink} strokeWidth={14} /><path d="M150 -250 V -336" stroke="#55555A" strokeWidth={8} /><path d="M108 -250 V -290" stroke={ink} strokeWidth={14} /><path d="M108 -250 V -290" stroke="#C8A040" strokeWidth={8} />
    {/* steering column + wheel, seat */}
    <path d="M-10 -250 L -66 -330" stroke={ink} strokeWidth={10} /><ellipse cx={-70} cy={-336} rx={40} ry={10} transform="rotate(-24 -70 -336)" fill="none" stroke={ink} strokeWidth={8} />
    <path d="M-176 -300 Q -170 -328 -128 -326 L -110 -300 Z" fill="#2E2A28" stroke={ink} strokeWidth={5} /><path d="M-140 -300 V -250" stroke={ink} strokeWidth={12} />
    {/* front wheel */}
    <circle cx={150} cy={-62} r={60} fill="#2E2A28" stroke={ink} strokeWidth={5} />{lug(150, -62, 58, 14)}<circle cx={150} cy={-62} r={30} fill="#C0392B" stroke={ink} strokeWidth={4} /><circle cx={150} cy={-62} r={9} fill="#3A3A3E" />
    {/* big rear wheel with tread lugs, red hub, fender */}
    <circle cx={-140} cy={-128} r={128} fill="#2E2A28" stroke={ink} strokeWidth={5} />{lug(-140, -128, 124, 22)}
    <circle cx={-140} cy={-128} r={72} fill="#C0392B" stroke={ink} strokeWidth={5} />{[0, 60, 120].map((a) => <path key={a} d={`M${-140 + 66 * Math.cos(a * Math.PI / 180)} ${-128 + 66 * Math.sin(a * Math.PI / 180)} L ${-140 - 66 * Math.cos(a * Math.PI / 180)} ${-128 - 66 * Math.sin(a * Math.PI / 180)}`} stroke="#8A2A20" strokeWidth={8} />)}
    <circle cx={-140} cy={-128} r={18} fill="#3A3A3E" stroke={ink} strokeWidth={4} />
    <path d="M-290 -150 Q -290 -286 -140 -288 Q 4 -286 10 -170 L -14 -170 Q -20 -262 -140 -264 Q -262 -262 -266 -150 Z" fill="#C0392B" stroke={ink} strokeWidth={5} />
  </g>; };
const S26: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={900} fill="#CFE0C0" /><rect x={110} y={GP} width={860} height={80} fill="#9AB07A" />
    <Tractor x={380} y={GP} s={0.9} /><Ink id="p26t" x={680} y={GP} s={1.0} t={t} flip kit={TEEN_LAD} pose={{ ...inkStand(t, 0, { lean: 6 }), tR: bt(680, GP, 1.0, [566, GP - 196], true), tL: [20, -140] }} face="happy" look={[-3, 0]} gripR="rest" />
    <Ink id="p26h" x={820} y={GP} s={1.05} t={t} flip kit={OLD_HARLOW} pose={inkStand(t, 1)} face="warm" look={[-6, 0]} headProp={CAP} />
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["1950."]} /></g>;
const S27: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><PhotoBg kind="church" G={GP} />
    <Ink id="p27g" x={420} y={GP} s={1.0} t={t} kit={GROOM_LAD} pose={{ ...inkStand(t, 0), tR: [60, -150], tL: [20, -140] }} face="happy" look={[6, 0]} />
    <Ink id="p27b" x={560} y={GP} s={0.95} t={t} flip kit={BRIDE_B} pose={inkStand(t, 1)} face="happy" look={[-6, 0]} />
    <Ink id="p27h" x={760} y={GP} s={1.0} t={t} flip kit={OLD_HARLOW} pose={inkStand(t, 2)} face="moved" look={[-6, 0]} headProp={CAP} />
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["1958."]} /></g>;
const DX = -380;
// 28. today: the doorbell; a social worker and a frightened little girl at Grandpa's door
const S28: React.FC<ShotP> = ({ t, u }) => { const door = sm(0.05, 0.3, u), gx = 360 - 40 * sm(0, 0.2, u);
  return <g><Cam u={u} t={t} k={[[0, -40, 1080, 1.25], [1, 0, 1070, 1.35]]} bg={<g><Home G={G} t={t} /><Doorway x={DX} G={G} open={door} /></g>}>
      {door > 0.4 && <g><Ink id="w28" x={DX + 220} y={G} s={1.4} t={t} flip kit={WORKER} pose={{ ...inkStand(t, 2), tL: [30, -140] }} face="calm" look={[6, 0]} />
        <Ink id="g28" x={DX + 120} y={G} s={0.9} t={t} flip kit={GIRL} pose={{ ...inkStand(t, 3, { tilt: -6 }), tR: [30, -150], tL: [20, -140] }} {...face(t, [[0, "scared"]], 3)} look={[6, -6]} gripR="fist" gripL="fist" /></g>}
      <Ink id="gp28" x={gx} y={G} s={1.45} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: 4 }), tR: door < 1 ? L2([60, -200], [110, -210], sm(0.0, 0.1, u)) : dr([40, -160], t, 1, 2) }} {...face(t, [[0, "curious"], [0.45 * 124, "moved"]], 1)} look={[6, 0]} gripR="fist" />
    </Cam></g>; };
// 29. Grandpa kneels to her height and holds out his hand; the kid smiles beside him: YOU'RE NOT A NUMBER HERE.
const S29: React.FC<ShotP> = ({ t, u }) => { const reach = sm(0.15, 0.45, u), take = sm(0.55, 0.75, u), gx = 560, gs = 1.45, girl = 300, hand: V2 = L2([gx - 120, G - 220], [girl + 70, G - 150], reach);
  return <g><Cam u={u} t={t} k={[[0, 480, 1140, 1.4], [1, 480, 1130, 1.5]]} bg={<g><Home G={G} t={t} lamp={1.2} /><Doorway x={DX} G={G} open={1} /></g>}>
      <Ink id="g29" x={girl} y={G} s={0.9} t={t} kit={GIRL} pose={{ ...inkStand(t, 3, { tilt: -6 + 6 * take }), tR: take > 0 ? bt(girl, G, 0.9, [hand[0] - 10, hand[1] + 6]) : [30, -150], tL: [20, -140] }} {...face(t, [[0, "scared"], [0.6 * 124, "moved"]], 3)} look={[6, -2]} gripR={take > 0.5 ? "fist" : "rest"} />
      <Ink id="gp29" x={gx} y={G} s={gs} t={t} flip kit={GRANDPA} pose={{ ...KNEEL(t, 1, { lean: 10 }), tR: bt(gx, G, gs, hand, true), tL: dr([40, -150], t, 1, 2) }} {...face(t, [[0, "warm"]], 1)} look={[6, 2]} talk={tk(u, t, 0.3, 0.8)} gripR="open" />
      <KidStand t={t} keys={[[0, "curious"], [0.5 * 124, "warm"]]} x={760} s={1.15} look={[-6, -1]} />
    </Cam><Line u={u} at={0.3} y={330} lines={["YOU'RE NOT A", "NUMBER HERE."]} c={SH.amberHi} who="GRANDPA" /></g>; };

export const TAG_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29];
export const TAG_LINES = ["GRANDPA... WHY IS A NUMBER IN A FRAME?", "BECAUSE IN 1940... THAT NUMBER WAS ME.", "(the raid: under the table)", "(the station: the label)", "(the train window)", "(the farmyard in the rain)",
  "I ASKED FOR A FARMHAND. / NOT A BABY.", "(under the bed: 1)", "(untouched plate: 3)", "(bread on the step: 7)", "(the window: 12)", "(milking: 20)", "(the shoe: 34)", "(the lamp: 51)", "(the cart: 80)", "(the lamb: 120)",
  "THEN HER LETTERS STOPPED.", "(the night raid)", "I'VE GOT YOU.", "(the cellar)", "(the postman)", "MUM AND DAD... NEVER CAME BACK FOR ME.", "(the label)", "(No. 72 -> BILLY HARLOW)", "YOU'RE NOT A NUMBER. / YOU'RE MY SON.",
  "(1950)", "(1958)", "(today: the doorbell)", "YOU'RE NOT A NUMBER HERE."];
export const pulseAt = (i: number, t: number) => { const g = STARTS[i] + t / FPS, q = (((g % BEAT) + BEAT) % BEAT) / BEAT; return (i >= 7 ? 0.012 : 0.007) * Math.exp(-q * 7); };
export const TagSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = TAG_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} /></svg></PulseCtx.Provider>; };
export { DUR_S, STARTS };
