// Grampsake Short #4 "Every day, half a sandwich was waiting in his desk" (script: videos/2026-12-29-gs-two-sandwiches/script.md).
// 30 shots on the ELECTROSOULS grid (lunch-beat.ts: build 0-15.0 s, quiet 15.0-24.4 s, drop 24.375 s).
// Shot props: t = frames into the shot, d = shot length (frames), u = t / d, g = seconds into the Short.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, InkHand, inkStand } from "../stick/ink";
import { gait } from "../stick/motion";
import { WDefs } from "../stick/ink-world";
import { dr, face, nod, SEAT, tag, tk } from "./life";
import { fontFamily, GRANDPA, KID, NameTag, SH } from "./kit";
import { DUR_S, FPS, STARTS, BEAT } from "./lunch-beat";
import { Cam, cl, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Photo } from "./skate-sets";
import { L2, Pencil, Soft, bt } from "./plane";
import { AGE_LINES, BENNY, Bench, Bread, BRIDE, Cane, Classroom, Desk, DESK_TOP, FLAT_CAP, HandBell, Kitchen, LunchCounter, LunchTin, NEW_KID, OLD_BENNY, Parcel, ParkBench, PhotoBg, PUPIL_A, PUPIL_B,
  SchoolSteps, SUIT_BENNY, SUIT_WALT, TEACHER, TEEN_BENNY, TEEN_WALT, WALT, WORK_BENNY, WORK_WALT } from "./lunch-sets";

export type ShotP = { t: number; d: number; u: number; g: number };
const ink = INKC.ink, sn = Math.sin;
const G = 1500;
// slow push-in + handheld drift for close-ups drawn without a Cam (so they never sit still)
const Push: React.FC<{ t: number; u: number; z0?: number; z1?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ t, u, z0 = 1, z1 = 1.08, cx = 540, cy = 1080, children }) => {
  const z = z0 + (z1 - z0) * sm(0, 1, u), dx = 6 * sn(t * 0.031) + 3 * sn(t * 0.071), dy = 5 * sn(t * 0.027 + 1) + 2 * sn(t * 0.083);
  return <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>; };
// the front edge of a desk lid (desk space) for lid opening k (0..1), as a body-space hand target for the pupil at that desk
const lidEdge = (k: number): V2 => { const th = (78 * k * Math.PI) / 180, r = 118; return [230 - r * Math.cos(th) - 4, -DESK_TOP - r * Math.sin(th) + 2]; };
const ON_DESK_R: V2 = [92, -140], ON_DESK_L: V2 = [128, -138];
// a pupil on a bench at a desk (facing right)
type PupilP = { id: string; x: number; s?: number; t: number; kit: InkKit; keys: [number, InkExpr][]; ph?: number; tR?: V2; tL?: V2; lean?: number; tilt?: number; look?: V2; talk?: number; open?: number; inside?: React.ReactNode; top?: React.ReactNode;
  gripR?: "rest" | "open" | "fist" | "hold" | "pinch"; gripL?: "rest" | "open" | "fist" | "hold" | "pinch"; mid?: React.ReactNode; hold?: React.ReactNode; blink?: number; modern?: boolean; headProp?: React.ReactNode; G?: number };
const Pupil: React.FC<PupilP> = ({ id, x, s = 1, t, kit, keys, ph = 0, tR, tL, lean = 10, tilt = 4, look = [6, 1], talk = 0, open = 0, inside, top, gripR = "rest", gripL = "rest", mid, hold, blink = 0, modern, headProp, G: GG = G }) =>
  <g><Bench x={x} G={GG} s={s} modern={modern} />
    <Ink id={id} x={x} y={GG} s={s} t={t} kit={kit} pose={SEAT(t, { lean, tilt, tR: tR ?? dr(ON_DESK_R, t, ph, 2), tL: tL ?? dr(ON_DESK_L, t, ph + 1, 2), footR: [90, 0], footL: [74, -2] })} {...face(t, keys, ph)} look={look} talk={talk} blink={blink}
      gripR={gripR} gripL={gripL} mid={mid} hold={hold} headProp={headProp} shadow={false} />
    <Desk x={x} G={GG} s={s} open={open} inside={inside} top={top} modern={modern} /></g>;
// "EAT." parcel lying inside an open desk (desk space)
const InDesk: React.FC<{ word?: string; smile?: boolean; half?: boolean }> = ({ word = "EAT.", smile, half = true }) => <g transform="translate(150 -104)"><Parcel s={0.8} word={word} smile={smile} half={half} /></g>;
const pop = (u: number, at: number) => (u >= at ? Math.exp(-(u - at) * 30) : 0);

// ===================== BUILD (0-15.0 s) =====================
// 1. kitchen today: Grandpa makes two sandwiches on a board on the kitchen table; he lays the top slice on the second one; the kid asks
const GX = 600, GS = 1.5, KX = 150, KS = 1.35, TB = G - 262; // TB = top of the bread board
const KTable: React.FC = () => <g strokeLinejoin="round"><rect x={250} y={G - 250} width={340} height={22} rx={4} fill="#C98A4E" stroke={ink} strokeWidth={5} />
  <path d={`M272 ${G - 228} V ${G} M 568 ${G - 228} V ${G}`} stroke="#9A6234" strokeWidth={14} /><path d={`M272 ${G - 228} V ${G} M 568 ${G - 228} V ${G}`} stroke={ink} strokeWidth={2} opacity={0.4} />
  <rect x={300} y={TB} width={270} height={14} rx={5} fill="#E2B57A" stroke={ink} strokeWidth={4} /><circle cx={300} cy={TB + 7} r={3} fill={ink} />
  <g transform={`translate(290 ${G - 250})`}><path d="M-10 0 V -34 Q -10 -40 -4 -40 H 4 Q 10 -40 10 -34 V 0 Z" fill="#FFFFFF" stroke={ink} strokeWidth={3} /><rect x={-9} y={-24} width={18} height={10} fill="#E8443A" /></g></g>;
// Grandpa (facing the kid) holding something at its two ends: a, b = world points of his two hands
const GPA = (t: number, keys: [number, InkExpr][], a: V2, b: V2, o: { talk?: number; tilt?: number; look?: V2; lean?: number; grip?: "pinch" | "hold" } = {}) =>
  <Ink id="gpa" x={GX} y={G} s={GS} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: o.lean ?? 3, tilt: o.tilt ?? 4 }), tR: bt(GX, G, GS, a, true), tL: bt(GX, G, GS, b, true) }} {...face(t, keys, 1)} talk={o.talk ?? 0} look={o.look ?? [6, 5]}
    gripR={o.grip ?? "pinch"} gripL={o.grip ?? "pinch"} />;
const KidAt: React.FC<{ t: number; u: number; keys: [number, InkExpr][]; talk?: number; look?: V2; x?: number; s?: number }> = ({ t, keys, talk = 0, look = [6, -4], x = KX, s = KS }) =>
  <Ink id="kid" x={x} y={G} s={s} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: 4, tilt: -6 }), tR: dr([40, -150], t, 1, 3), tL: dr([20, -150], t, 2, 3) }} {...face(t, keys)} talk={talk} look={look} />;
const DONE = <g transform={`translate(355 ${TB - 40})`}><Parcel s={1.12} /></g>;
const S1: React.FC<ShotP> = ({ t, u }) => { const lift = 30 * (1 - sm(0.12, 0.5, u)) - 3 * sm(0.5, 0.58, u) * (1 - sm(0.58, 0.7, u)), sx = 490, sy = TB - 34, by = sy - 21 - lift;
  return <g><Cam u={u} t={t} k={[[0, 400, 1120, 1.7], [1, 420, 1100, 1.82]]} bg={<Kitchen G={G} t={t} />}>
      <KTable />{DONE}<g transform={`translate(${sx} ${sy})`}><Bread s={1.3} lift={lift / 1.3} /></g>
      {GPA(t, [[0, "warm"]], [sx - 68, by], [sx + 68, by], { tilt: 6 + nod(u, t, 0.6, 0.95, 2), look: [6, 8] })}
      <KidAt t={t} u={u} keys={[[0, "curious"]]} talk={tk(u, t, 0.04, 0.97)} />
    </Cam>
    <NameTag x={190} y={720} label="KID" o={tag(u)} s={1.2} />
    <Line u={u} at={0.02} y={300} lines={["GRANDPA... WHY DO YOU", "ALWAYS MAKE TWO?"]} s={0.85} /></g>; };
// 2. the second one is wrapped and tied; he lifts it by its two ends, looks at it, then up at the kid
const held = (u: number, k: number): V2 => [490, TB - 36 - 14 * k + 2 * Math.sin(u * 20)];
const S2: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.45, 0.6, u), k = sm(0.05, 0.35, u), c = held(u, k);
  return <g><Cam u={u} t={t} k={[[0, 440, 1000, 1.75], [1, 460, 980, 1.9]]} bg={<Kitchen G={G} t={t} />}>
      <KTable />{DONE}<g transform={`translate(${c[0]} ${c[1]})`}><Parcel s={1.0} /></g>
      {GPA(t, [[0, "warm"], [0.5 * 112, "moved"]], [c[0] - 58, c[1] + 12], [c[0] + 58, c[1] + 12], { grip: "hold", tilt: 12 - 14 * up, look: [6, 6 - 10 * up], talk: tk(u, t, 0.02, 0.5) + tk(u, t, 0.55, 0.96) })}
      <KidAt t={t} u={u} keys={[[0, "curious"]]} />
    </Cam>
    <NameTag x={760} y={560} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.05} out={0.5} y={330} lines={["BECAUSE IN 1952..."]} />
    <Line u={u} at={0.54} y={330} lines={["...SOMEONE MADE", "ONE FOR ME."]} c={SH.amberHi} /></g>; };

// 3. HARD CUT, 1952: Walt opens his dented lunch tin on the desk: empty. He shuts it fast
const WX = 520, WS = 1.2;
const tinTop = (k: number) => <g transform={`translate(112 ${-DESK_TOP - 26})`}><LunchTin s={0.5} open={k} /></g>;
const S3: React.FC<ShotP> = ({ t, u }) => { const k = sm(0.12, 0.25, u) * (1 - sm(0.7, 0.78, u));
  return <g><Cam u={u} t={t} k={[[0, 620, 1180, 1.5], [1, 640, 1170, 1.6]]} bg={<Classroom G={G} t={t} />}>
      <Pupil id="w3" x={WX} s={WS} t={t} kit={WALT} keys={[[0, "sad"], [0.75 * 112, "worried"]]} ph={1} top={tinTop(k)} tR={L2([78, -152], [96, -166], k)} tL={[132, -150]} look={[6, 4]} tilt={6 + 4 * sm(0.7, 0.8, u)} />
    </Cam>
    <NameTag x={360} y={760} label="WALT, 1952" o={tag(u, 0.02)} s={1.1} />
    <Line u={u} at={0.2} y={380} lines={["NO LUNCH.", "AGAIN."]} s={1.05} /></g>; };
// 4. around him the others unwrap their lunches; Walt puts his head down on his arms
const S4: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 700, 1150, 1.05], [1, 660, 1150, 1.1]]} bg={<Classroom G={G} t={t} />}>
    <Pupil id="b4" x={180} t={t} kit={BENNY} keys={[[0, "calm"]]} ph={2} look={[6, 6]} tilt={10} top={<g transform={`translate(120 ${-DESK_TOP - 18})`}><Bread s={0.6} half /></g>} />
    <Pupil id="w4" x={WX} t={t} kit={WALT} keys={[[0, "sad"]]} ph={1} tR={[96, -150]} tL={[110, -146]} lean={30} tilt={22} look={[6, 8]} />
    <Pupil id="p4" x={860} t={t} kit={PUPIL_A} keys={[[0, "warm"]]} ph={3} tR={L2([100, -150], [92, -196], sm(0.1, 0.6, u))} gripR="pinch" hold={<g transform="translate(20 0) scale(0.6)"><Bread /></g>} />
  </Cam></g>;
// 5. close: he lifts his desk lid: a sandwich in brown paper, a note "EAT." 1
const S5: React.FC<ShotP> = ({ t, u }) => { const k = 0.3 * sm(0.05, 0.4, u);
  return <g><Cam u={u} t={t} k={[[0, 700, 1240, 2.3], [1, 700, 1230, 2.45]]} bg={<Classroom G={G} t={t} />}>
      <Pupil id="w5" x={WX} s={WS} t={t} kit={WALT} keys={[[0, "sad"], [0.45 * 56, "curious"]]} ph={1} open={k} inside={<InDesk half={false} />} tR={k > 0 ? lidEdge(k) : [96, -150]} gripR="fist" look={[6, 6]} />
    </Cam>
    <LunchCounter n={u > 0.45 ? 1 : 0} pop={pop(u, 0.45)} /></g>; };
// 6. he looks round: everyone eating. Behind him the quiet boy, Benny, eats with his head down
const S6: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 420, 1180, 1.45], [1, 400, 1170, 1.55]]} bg={<Classroom G={G} t={t} />}>
    <Pupil id="b6" x={180} t={t} kit={BENNY} keys={[[0, "calm"]]} ph={2} look={[6, 7]} tilt={12} top={<g transform={`translate(120 ${-DESK_TOP - 18})`}><Bread s={0.6} half /></g>} />
    <Pupil id="w6" x={WX} t={t} kit={WALT} keys={[[0, "curious"]]} ph={1} look={[-7, 0]} tilt={-6} />
  </Cam>
  <NameTag x={300} y={820} label="BENNY" o={tag(u, 0.1)} s={1.0} /></g>;
// 7. close: Walt holds the sandwich in both hands, takes a bite, eyes closed, moved
const S7: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.05, 0.3, u) * (1 - sm(0.55, 0.8, u)), c: V2 = L2([112, -186], [100, -228], up), bit = u > 0.45;
  return <g><Cam u={u} t={t} k={[[0, 600, 1180, 2.6], [1, 600, 1170, 2.75]]} bg={<Classroom G={G} t={t} />}>
      <Pupil id="w7" x={WX} s={WS} t={t} kit={WALT} keys={[[0, "warm"], [0.3 * 56, "moved"]]} ph={1} blink={sm(0.3, 0.4, u) * (1 - sm(0.75, 0.85, u))} tR={[c[0] - 22, c[1]]} tL={[c[0] + 20, c[1] + 2]} gripR="hold" gripL="hold" tilt={4} look={[6, 2]}
        mid={<g transform={`translate(${c[0]} ${c[1]}) scale(0.55)`}><Bread bite={bit ? "bite7" : undefined} /></g>} talk={up > 0.9 ? 0.4 + 0.4 * Math.abs(sn(t * 0.5)) : 0} />
    </Cam></g>; };
// 8. desk lid, day after day: 2 . 3 . 7 (each "EAT.", one with a little drawn sun)
const S8: React.FC<ShotP> = ({ t, u }) => { const ph = u < 0.33 ? 0 : u < 0.66 ? 1 : 2, n = [2, 3, 7][ph], words = ["EAT.", "EAT. ☀", "EAT."];
  return <g><Cam u={u} t={t} k={[[0, 720, 1250, 2.4], [1, 720, 1240, 2.5]]} bg={<Classroom G={G} t={t} weather={(["sun", "dusk", "sun"] as const)[ph]} />}>
      <Pupil id="w8" x={WX} s={WS} t={t} kit={WALT} keys={[[0, "warm"]]} ph={1} open={0.3} inside={<InDesk word={words[ph]} half={false} />} tR={lidEdge(0.3)} gripR="fist" look={[6, 6]} />
    </Cam>
    <LunchCounter n={n} pop={pop(u % 0.33, 0)} /></g>; };
// 9. dawn: Walt hides behind the coat rack to catch the giver... the sandwich is already on his desk. 31
const S9: React.FC<ShotP> = ({ t, u }) => { const peek = sm(0.1, 0.4, u);
  return <g><Cam u={u} t={t} k={[[0, 150, 1150, 1.1], [1, 260, 1140, 1.2]]} bg={<Classroom G={G} t={t} weather="dawn" empty />}>
      <Bench x={WX} G={G} s={WS} /><Desk x={WX} G={G} s={WS} top={<g transform={`translate(140 ${-DESK_TOP - 24})`}><Parcel s={0.7} word="EAT." half /></g>} />
      <Ink id="w9" x={-120 + 60 * peek} y={G} s={WS} t={t} kit={WALT} pose={{ ...inkStand(t, 1, { lean: 6 + 6 * peek }), tR: dr([60, -200], t, 1, 2), tL: [30, -260] }} {...face(t, [[0, "curious"], [0.5 * 56, "shocked"]], 1)} look={[7, 1]} gripL="fist" />
      <g transform={`translate(-220 ${G})`}><path d="M0 0 V -720" stroke="#5A4030" strokeWidth={14} /><path d="M-50 -690 Q -80 -560 -40 -440 H 10 Q 0 -580 -30 -690 Z" fill="#5A6A7A" stroke={ink} strokeWidth={4} /></g>
    </Cam>
    <LunchCounter n={31} pop={pop(u, 0.5)} /></g>; };
// 10. rain: Walt soaked at his desk, holds up the note: "DRY OFF." 64
const S10: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 720, 1150, 1.6], [1, 700, 1140, 1.7]]} bg={<Classroom G={G} t={t} weather="rain" light={0.3} />}>
    <Pupil id="w10" x={WX} s={WS} t={t} kit={WALT} keys={[[0, "curious"], [0.4 * 56, "moved"]]} ph={1} tR={[100 - 30, -192 + 2 * sn(t * 0.08)]} tL={[100 + 30, -190 + 2 * sn(t * 0.08)]} gripR="hold" gripL="hold" look={[6, 7]} tilt={10}
      mid={<g transform={`translate(100 ${-192 + 2 * sn(t * 0.08)}) scale(0.5)`}><Parcel word="DRY OFF." half={false} /></g>} />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={WX + (20 + i * 14) * WS} cy={G - (280 - ((t * 2 + i * 30) % 90)) * WS} r={3} fill="#9ABCE0" />)}
  </Cam>
  <LunchCounter n={64} pop={pop(u, 0)} /></g>;
// 11. snow, the stove glowing: insert, he pencils "THANK YOU" on the brown paper. 98
const S11: React.FC<ShotP> = ({ t, u }) => { const rv = sm(0.05, 0.8, u), n = Math.floor(rv * 9);
  return <g><Soft id="s11" c="#B89878" o={0.4} /><g transform="translate(540 900)"><circle r={600} fill="#F0A050" opacity={0.08} /></g>
    <Push t={t} u={u} z0={1} z1={1.1} cy={1150}><rect x={-100} y={1250} width={1300} height={800} fill="#9A7048" stroke={ink} strokeWidth={6} />
    <g transform="translate(540 1080) rotate(-4)"><Parcel s={5} half={false} /><text x={-200} y={120} fontFamily={fontFamily} fontWeight={800} fontSize={70} fill="#4A3A2A">{"THANK YOU".slice(0, n)}</text></g>
    <Pencil p={[540 - 200 * 0.996 + 38 * n, 1080 + 120 - 16 + 4 * Math.abs(sn(t * 0.8))]} t={t} c="#8C8F96" c2="#6E7178" /></Push>
    <LunchCounter n={98} pop={pop(u, 0)} /></g>; };
// 12. next lid: under his "THANK YOU" someone drew a small smile. 140
const S12: React.FC<ShotP> = ({ t, u }) => <g><Soft id="s12" c="#8A6446" o={0.35} /><g transform="translate(540 1050)"><circle r={520} fill="#F0B060" opacity={0.10 + 0.04 * sn(t * 0.2)} /></g>
    <Push t={t} u={u} z0={0.98} z1={1.14} cy={1120}><rect x={-100} y={1250} width={1300} height={800} fill="#2E2218" />
    <g transform={`translate(540 ${1100 + 4 * sn(t * 0.05)}) rotate(-3)`}><Parcel s={5} half={false} /><text x={-200} y={110} fontFamily={fontFamily} fontWeight={800} fontSize={70} fill="#4A3A2A">THANK YOU</text>
      <path d={`M-40 150 q 40 ${30 * sm(0.1, 0.5, u)} 80 0`} stroke="#4A3A2A" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-24} cy={128} r={5} fill="#4A3A2A" /><circle cx={24} cy={128} r={5} fill="#4A3A2A" /></g>
      {u < 0.55 && <Pencil p={[540 - 40 + 80 * sm(0.1, 0.5, u), 1100 + 150 - 3 + 30 * Math.sin(Math.PI * sm(0.1, 0.5, u)) + 4 * Math.abs(sn(t * 0.8)) + 400 * sm(0.45, 0.55, u)]} t={t} c="#F2EEE4" c2="#D8D2C4" />}</Push>
    <LunchCounter n={140} pop={pop(u, 0)} /></g>;
// 13. the chalkboard: LAST DAY OF SCHOOL (the teacher's chalk). 179
const S13: React.FC<ShotP> = ({ t, u }) => { const k = sm(0.02, 0.7, u), txt = "LAST DAY OF SCHOOL", n = Math.ceil(k * txt.length);
  return <g><Cam u={u} t={t} k={[[0, 350, 740, 1.75], [1, 360, 740, 1.8]]} bg={<Classroom G={G} t={t} board={txt} boardK={k} />}>
      <g transform={`translate(${116 + 26 * n} 760) rotate(-30) scale(3)`}><rect x={-4} y={-16} width={8} height={22} fill="#F4F2EC" stroke={ink} strokeWidth={1.5} /></g>
      <g transform={`translate(${136 + 26 * n} ${790 + 4 * sn(t * 0.9)})`}><path d="M10 30 L 60 0 L 420 520 L 300 600 Z" fill="#6A5A7A" stroke={ink} strokeWidth={5} strokeLinejoin="round" /><path d="M14 28 L 58 2" stroke="#F2ECE0" strokeWidth={10} /><g transform="scale(3.2)"><InkHand grip="pinch" /></g></g>
    </Cam>
    <LunchCounter n={179} pop={pop(u, 0.7)} /></g>; };

// ===================== QUIET (15.0-24.375 s) =====================
// 14. the bell; kids walk out of the door; Walt goes with them... and slips back behind the open door
const Walker: React.FC<{ id: string; kit: InkKit; x: number; t: number; d: number; ph: number; s?: number; keys?: [number, InkExpr][]; flip?: boolean; look?: V2 }> = ({ id, kit, x, t, d, ph, s = 1.0, keys = [[0, "warm"]], flip, look = [6, 0] }) =>
  <Ink id={id} x={x} y={G} s={s} t={t} flip={flip} kit={kit} pose={gait(d / s, {}) as InkPose} {...face(t, keys, ph)} look={look} />;
const S14: React.FC<ShotP> = ({ t, u }) => { const ring = sm(0, 0.2, u), w = sm(0.15, 1, u), wx = 880 + 360 * sm(0.15, 0.62, u) + 60 * sm(0.7, 0.95, u), back = u > 0.62;
  return <g><Cam u={u} t={t} k={[[0, 1000, 1150, 1.0], [1, 1150, 1150, 1.1]]} bg={<Classroom G={G} t={t} />}>
      <Ink id="tch" x={760} y={G} s={1.2} t={t} kit={TEACHER} pose={{ ...inkStand(t, 4), tR: [70 + 12 * sn(t * 0.9) * (1 - sm(0.2, 0.3, u)), -300], tL: dr([20, -150], t, 2, 3) }} {...face(t, [[0, "warm"]], 4)} look={[-6, 0]} gripR="fist"
        hold={<g transform="translate(14 -2) rotate(90) scale(0.9)"><HandBell /></g>} />
      <Walker id="k14a" kit={PUPIL_A} x={1000 + 600 * w} t={t} d={600 * w} ph={3} />
      <Walker id="k14b" kit={PUPIL_B} x={1100 + 600 * w} t={t} d={600 * w} ph={5} />
      {!back ? <Walker id="w14" kit={WALT} x={wx} t={t} d={wx - 880} ph={1} keys={[[0, "determined"]]} />
        : <Ink id="w14" x={wx} y={G} s={1.0} t={t} flip kit={WALT} pose={{ ...inkStand(t, 1, { lean: -4 }), tR: dr([30, -180], t, 1, 2) }} {...face(t, [[0, "determined"]], 1)} look={[6, 0]} />}
      <path d={`M1300 ${G - 680} L ${1300 + 240 * 0.35} ${G - 700} V ${G + 10} L 1300 ${G}`} fill="#5A3E2A" stroke={ink} strokeWidth={5} />
    </Cam></g>; };
// 15. the empty classroom, dust in the light; a boy walks to Walt's desk. Walt peeks from behind the door (right)
const S15: React.FC<ShotP> = ({ t, u }) => { const bx = 100 + 330 * sm(0.1, 0.9, u);
  return <g><Cam u={u} t={t} k={[[0, 700, 1150, 1.0], [1, 650, 1150, 1.05]]} bg={<Classroom G={G} t={t} empty light={1.4} />}>
      <Bench x={180} G={G} /><Desk x={180} G={G} /><Bench x={WX} G={G} /><Desk x={WX} G={G} /><Bench x={860} G={G} /><Desk x={860} G={G} />
      <Walker id="b15" kit={BENNY} x={bx} t={t} d={bx - 100} ph={2} keys={[[0, "calm"]]} look={[6, 3]} />
      <Ink id="w15" x={1270} y={G} s={1.0} t={t} flip kit={WALT} pose={{ ...inkStand(t, 1, { lean: 8 }), tR: dr([30, -200], t, 1, 2), tL: [40, -260] }} {...face(t, [[0, "curious"]], 1)} look={[6, 0]} gripL="fist" />
      <path d={`M1300 ${G - 680} L ${1300 + 240 * 0.35} ${G - 700} V ${G + 10} L 1300 ${G}`} fill="#5A3E2A" stroke={ink} strokeWidth={5} />
    </Cam></g>; };
// 16. close: Benny's hands tear his own sandwich in half, wrap one half, pencil "EAT."
const BArm: React.FC<{ w: V2; side: 1 | -1; part: "back" | "front" | "sleeve" }> = ({ w, side, part }) => part === "sleeve"
  ? <g transform={`translate(${w[0]} ${w[1]}) scale(${side} 1)`}><path d="M-56 -42 L -776 558 L -684 662 L 16 42 Z" fill="#F2EEE4" stroke={ink} strokeWidth={6} strokeLinejoin="round" /><path d="M-52 -14 L 10 14" stroke="#D8D2C4" strokeWidth={12} strokeLinecap="round" /><path d="M-300 200 L -230 280 M -520 390 L -450 470" stroke="#D8D2C4" strokeWidth={4} opacity={0.6} /></g>
  : <g transform={`translate(${w[0]} ${w[1]}) scale(${6 * side} 6)`}><InkHand grip="hold" part={part} /></g>;
const S16: React.FC<ShotP> = ({ t, u }) => { const tear = sm(0.04, 0.24, u), away = sm(0.28, 0.48, u), BS = 3.1, hw = 61.5 * BS / 2;
  const ap = 70 * tear, lift = -30 * Math.sin(Math.PI * tear), y0 = 1080 + 3 * sn(t * 0.1);
  const cL: V2 = [540 - hw - ap + 40 * away, y0 + lift + 10 * away], cR: V2 = [540 + hw + ap + 620 * away, y0 + lift + 260 * away], rot = 7 * tear * (1 - away) + 18 * away;
  const wL: V2 = [cL[0] - hw - 70, cL[1] + 6], wR: V2 = [cR[0] + hw + 70, cR[1] + 6];
  const crumbs = tear > 0.1 && u < 0.5 ? Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={540 + ((i * 37) % 60) - 30} cy={y0 + 20 + (u - 0.06) * 1300 * (0.6 + (i % 3) * 0.3)} r={5 + (i % 3) * 2} fill="#E2B56E" stroke={ink} strokeWidth={2} />) : null;
  const wr = sm(0.56, 0.92, u);
  if (u < 0.5) return <g><Soft id="s16" c="#B8A078" o={0.5} /><Push t={t} u={u * 2} z0={1.4} z1={1.5} cy={1070}><rect x={-100} y={1250} width={1300} height={800} fill="#B8875A" stroke={ink} strokeWidth={6} />
      <BArm w={wL} side={1} part="sleeve" /><BArm w={wR} side={-1} part="sleeve" /><BArm w={wL} side={1} part="back" /><BArm w={wR} side={-1} part="back" />
      <g transform={`translate(${cL[0]} ${cL[1]}) rotate(${-rot * 0.5})`}><Bread s={BS} half /></g>
      <g transform={`translate(${cR[0]} ${cR[1]}) rotate(${rot}) scale(-1 1)`}><Bread s={BS} half /></g>{crumbs}
      <BArm w={wL} side={1} part="front" /><BArm w={wR} side={-1} part="front" /></Push></g>;
  return <g><Soft id="s16b" c="#B8A078" o={0.5} /><Push t={t} u={(u - 0.5) * 2} z0={1.45} z1={1.58} cy={1120}><rect x={-100} y={1250} width={1300} height={800} fill="#B8875A" stroke={ink} strokeWidth={6} />
      <g transform={`translate(540 ${1090 + 2 * sn(t * 0.07)})`}><Parcel s={4} half word="EAT." reveal={wr} /></g>
      {u < 0.97 && <Pencil p={[540 - 60 + 120 * wr, 1090 + 116 + 4 * Math.abs(sn(t * 0.8)) + 420 * sm(0.92, 1, u)]} t={t} c="#F2EEE4" c2="#D8D2C4" />}</Push></g>; };
// 17. Walt steps out from behind the door. Benny freezes with the desk lid open
const S17: React.FC<ShotP> = ({ t, u }) => { const wx = 1240 - 160 * sm(0.15, 0.6, u);
  return <g><Cam u={u} t={t} k={[[0, 860, 1150, 1.05], [1, 820, 1150, 1.12]]} bg={<Classroom G={G} t={t} empty light={1.4} />}>
      <Bench x={180} G={G} /><Desk x={180} G={G} />
      <Ink id="b17" x={WX - 40} y={G} s={1.0} t={t} kit={BENNY} pose={{ ...inkStand(t, 2, { lean: 10, tilt: 4 + 6 * sm(0.5, 0.6, u) }), tR: L2([80, -200], [110, -220], sm(0.5, 0.6, u)), tL: dr([40, -180], t, 2, 2) }} {...face(t, [[0, "calm"], [0.55 * 112, "shocked"]], 2)} look={u > 0.55 ? [7, 0] : [6, 6]} gripR="pinch" />
      <Bench x={WX} G={G} /><Desk x={WX} G={G} open={0.3} inside={<InDesk />} />
      <Walker id="w17" kit={WALT} x={wx} t={t} d={1240 - wx} ph={1} flip keys={[[0, "determined"], [0.6 * 112, "moved"]]} />
    </Cam>
    <LunchCounter n={179} o={0.5} /></g>; };
// 18. two-shot: Walt, quiet: "HALF... EVERY DAY?" Benny looks down and nods
const BX = 470, WX2 = 860, S2S = 1.35;
const S18: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 660, 1100, 1.4], [1, 660, 1080, 1.5]]} bg={<Classroom G={G} t={t} empty light={1.4} />}>
    <Ink id="b18" x={BX} y={G} s={S2S} t={t} kit={BENNY} pose={{ ...inkStand(t, 2, { lean: 2, tilt: 8 + nod(u, t, 0.55, 0.9, 6) }), tR: dr([40, -170], t, 1, 2), tL: dr([20, -160], t, 2, 2) }} {...face(t, [[0, "worried"], [0.55 * 112, "sad"]], 2)} look={[6, 8]} />
    <Ink id="w18" x={WX2} y={G} s={S2S} t={t} flip kit={WALT} pose={{ ...inkStand(t, 1, { lean: 4, tilt: 2 }), tR: dr([30, -160], t, 1, 2), tL: dr([10, -150], t, 2, 2) }} {...face(t, [[0, "moved"]], 1)} talk={tk(u, t, 0.05, 0.74)} look={[6, 2]} />
  </Cam>
  <Line u={u} at={0.05} y={400} lines={["HALF...", "EVERY DAY?"]} who="WALT" /></g>;

// ===================== DROP (24.375-47.8 s) =====================
// 19. DROP: Benny holds the half out: "HALF IS ENOUGH."; Walt reaches for it
const S19: React.FC<ShotP> = ({ t, u }) => { const out = sm(0.02, 0.2, u), take = sm(0.55, 0.75, u) * (1 - 0.5 * sm(0.82, 0.97, u)), given = u > 0.74, M: V2 = [665 + 3 * sn(t * 0.05), 1210];
  const gone = sm(0.8, 0.95, u), bR = L2(dr([40, -170], t, 1, 2), bt(BX, G, S2S, [M[0] - 34, M[1]]), out * (1 - gone)), wR = L2(dr([30, -160], t, 1, 2), bt(WX2, G, S2S, [M[0] + 34, M[1]], true), take);
  return <g><Cam u={u} t={t} k={[[0, 660, 1100, 1.6], [1, 665, 1090, 1.75]]} bg={<Classroom G={G} t={t} light={1.6} />}>
      <Ink id="b19" x={BX} y={G} s={S2S} t={t} kit={BENNY} pose={{ ...inkStand(t, 2, { lean: 6, tilt: 2 }), tR: bR, tL: dr([20, -160], t, 2, 2) }} {...face(t, [[0, "sad"], [0.2 * 112, "warm"]], 2)} talk={tk(u, t, 0.08, 0.63)} look={[6, 0]} gripR={given ? "rest" : "pinch"}
        hold={given ? undefined : <g transform="translate(18 0) scale(0.55)"><g transform="translate(34 0)"><Parcel half word="EAT." /></g></g>} />
      <Ink id="w19" x={WX2} y={G} s={S2S} t={t} flip kit={WALT} pose={{ ...inkStand(t, 1, { lean: 6, tilt: 2 }), tR: wR, tL: dr([10, -150], t, 2, 2) }} {...face(t, [[0, "moved"]], 1)} look={[6, 1]} gripR={given ? "pinch" : "open"}
        hold={given ? <g transform="translate(18 0) scale(0.55)"><g transform="translate(34 0) scale(-1 1)"><Parcel half word="EAT." /></g></g> : undefined} />
    </Cam>
    <Line u={u} at={0.08} y={400} lines={["HALF IS", "ENOUGH."]} who="BENNY" c={SH.amberHi} /></g>; };
// 20. the school steps in the sun: Walt tears the half again and hands Benny one piece; they sit and eat. 180
const S20: React.FC<ShotP> = ({ t, u }) => { const stepY = G - 140, s = 1.2, bx = 360, wx = 740, give = sm(0.15, 0.35, u) * (1 - sm(0.42, 0.55, u)), M: V2 = [545, stepY - 160 * s];
  const wR = L2(dr([84, -150], t, 1, 2), bt(wx, stepY + 100 * s, s, [M[0] + 20, M[1]], true), give), bR = L2(dr([84, -150], t, 2, 2), bt(bx, stepY + 100 * s, s, [M[0] - 20, M[1]]), give);
  return <g><Cam u={u} t={t} k={[[0, 560, 1050, 1.3], [1, 560, 1030, 1.4]]} bg={<SchoolSteps G={G} t={t} />}>
      <Ink id="b20" x={bx} y={stepY + 100 * s} s={s} t={t} kit={BENNY} pose={SEAT(t, { tR: bR, tL: dr([74, -110], t, 2, 2), tilt: 4 + nod(u, t, 0.6, 0.95, 2) })} {...face(t, [[0, "warm"]], 2)} look={[6, 0]} gripR="pinch"
        hold={u > 0.45 ? <g transform="translate(18 0) scale(0.45)"><g transform="translate(20 0)"><Bread half /></g></g> : undefined} />
      <Ink id="w20" x={wx} y={stepY + 100 * s} s={s} t={t} flip kit={WALT} pose={SEAT(t, { tR: wR, tL: dr([74, -110], t, 1, 2), tilt: 4 })} {...face(t, [[0, "moved"], [0.4 * 168, "warm"]], 1)} look={[6, 0]} gripR="pinch"
        hold={<g transform="translate(18 0) scale(0.45)"><g transform="translate(20 0)"><Bread half /></g></g>} />
    </Cam>
    <LunchCounter n={u > 0.4 ? 180 : 179} pop={pop(u, 0.4)} /></g>; };
// 21-24. four photos of a lifetime
const GP = 1290;
const PhotoCam: React.FC<{ u: number; t: number; children: React.ReactNode }> = ({ u, t, children }) => <Cam u={u} t={t} k={[[0, 540, 960, 1.0], [1, 540, 925, 1.14]]} hand={0.9}><Photo k={sm(0, 0.2, u)}>{children}</Photo></Cam>;
const S21: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><PhotoBg kind="dock" G={GP - 100} />
    <Ink id="p21w" x={300} y={GP} s={1.0} t={t} kit={TEEN_WALT} pose={SEAT(t, { tR: [90, -200], tL: [70, -110] })} {...face(t, [[0, "happy"]], 1)} look={[6, 0]} gripR="fist" />
    <Ink id="p21b" x={520} y={GP} s={1.0} t={t} kit={TEEN_BENNY} pose={SEAT(t, { tR: [90, -200], tL: [70, -110] })} {...face(t, [[0, "happy"]], 2)} look={[6, 0]} gripR="fist" />
    <path d="M396 1100 Q 560 900 720 1000 M 616 1100 Q 760 900 900 1020" stroke={ink} strokeWidth={3} fill="none" />
    <g transform={`translate(420 ${GP - 112})`}><Parcel s={0.7} half /></g>
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["1958."]} /></g>;
const S22: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><PhotoBg kind="church" G={GP} />
    <Ink id="p22w" x={430} y={GP} s={1.0} t={t} kit={SUIT_WALT} pose={{ ...inkStand(t, 1), tR: [60, -150], tL: [20, -140] }} {...face(t, [[0, "happy"]], 1)} look={[6, -1]} />
    <Ink id="p22r" x={640} y={GP} s={1.0} t={t} flip kit={BRIDE} pose={{ ...inkStand(t, 3), tR: [70, -150], tL: [30, -140] }} {...face(t, [[0, "happy"]], 3)} look={[-6, -2]} />
    <Ink id="p22b" x={220} y={GP} s={1.0} t={t} kit={SUIT_BENNY} pose={{ ...inkStand(t, 2), tR: [80, -200], tL: [20, -140] }} {...face(t, [[0, "happy"]], 2)} look={[6, -1]} gripR="thumb" />
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["BEST MAN."]} c={SH.amberHi} /></g>;
const S23: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><PhotoBg kind="factory" G={GP} />
    <Ink id="p23w" x={360} y={GP} s={1.0} t={t} kit={WORK_WALT} pose={{ ...inkStand(t, 1), tR: [60, -150], tL: [20, -140] }} {...face(t, [[0, "warm"]], 1)} look={[6, -1]} gripR="fist" hold={<g transform="translate(16 30) scale(0.7)"><LunchTin /></g>} />
    <Ink id="p23b" x={640} y={GP} s={1.0} t={t} flip kit={WORK_BENNY} pose={{ ...inkStand(t, 2), tR: [60, -150], tL: [20, -140] }} {...face(t, [[0, "warm"]], 2)} look={[-6, -1]} gripR="fist" hold={<g transform="translate(16 30) scale(0.7)"><LunchTin /></g>} />
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["1971."]} /></g>;
const S24: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><PhotoBg kind="park" G={GP} /><ParkBench x={500} G={GP} />
    <Ink id="p24w" x={600} y={GP} s={1.0} t={t} flip kit={GRANDPA} pose={SEAT(t, {})} {...face(t, [[0, "warm"]], 1)} look={[-6, 0]} />
    <Ink id="p24b" x={400} y={GP} s={1.0} t={t} kit={OLD_BENNY} headProp={FLAT_CAP} pose={SEAT(t, {})} {...face(t, [[0, "warm"]], 2)} look={[6, 0]} />
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["2019."]} /></g>;

// 25. present, the kitchen: he holds the sandwich by its ends: "HE NEVER LET ME PAY HIM BACK."
const S25: React.FC<ShotP> = ({ t, u }) => { const c = held(u, 1);
  return <g><Cam u={u} t={t} k={[[0, 420, 1060, 1.55], [1, 440, 1040, 1.7]]} bg={<Kitchen G={G} t={t} />}>
      <KTable />{DONE}<g transform={`translate(${c[0]} ${c[1]})`}><Parcel s={1.0} /></g>
      {GPA(t, [[0, "moved"], [0.5 * 168, "warm"]], [c[0] - 58, c[1] + 12], [c[0] + 58, c[1] + 12], { grip: "hold", talk: tk(u, t, 0.05, 0.75), tilt: 2 + nod(u, t, 0.1, 0.7, 2), look: [6, 0] })}
      <KidAt t={t} u={u} keys={[[0, "curious"], [0.5 * 168, "moved"]]} />
    </Cam>
    <Line u={u} at={0.05} y={330} lines={["HE NEVER LET ME", "PAY HIM BACK."]} /></g>; };
// 26. the doorbell: Grandpa opens the front door: OLD BENNY, cap and cane, holds out a wrapped sandwich
const BOX = -380, BOS = 1.4;
const oldBenny = (t: number, u: number, keys: [number, InkExpr][], tR: V2, o: { talk?: number; parcel?: boolean } = {}) => { const ca: V2 = [BOX + 40 * BOS, G - 150 * BOS], cb: V2 = [BOX + 90 * BOS, G];
  return <g><Cane a={ca} b={cb} /><Ink id="ob" x={BOX} y={G} s={BOS} t={t} kit={OLD_BENNY} headProp={<g>{FLAT_CAP}{AGE_LINES}</g>} pose={{ ...inkStand(t, 2, { lean: 8, tilt: 4 }), tR, tL: bt(BOX, G, BOS, ca) }} {...face(t, keys, 2)} talk={o.talk ?? 0} look={[6, 0]} gripR="pinch" gripL="fist"
    hold={o.parcel !== false ? <g transform="translate(18 0) scale(0.75)"><g transform="translate(50 0)"><Parcel tie="#5A8AC8" /></g></g> : undefined} /></g>; };
const S26: React.FC<ShotP> = ({ t, u }) => { const door = sm(0.12, 0.3, u), hold = sm(0.4, 0.6, u), gx = 300 - 80 * sm(0, 0.15, u);
  return <g><Cam u={u} t={t} k={[[0, -120, 1060, 1.25], [1, -60, 1040, 1.4]]} bg={<Kitchen G={G} t={t} door={door} outside={door > 0.3 ? oldBenny(t, u, [[0, "warm"]], L2([60, -180], [110, -210], hold), { talk: tk(u, t, 0.5, 0.98) }) : undefined} />}>
      <Ink id="g26" x={gx} y={G} s={1.45} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: 4 }), tR: door < 1 ? L2([60, -200], [110, -210], sm(0.05, 0.15, u)) : dr([40, -160], t, 1, 2) }} {...face(t, [[0, "curious"], [0.4 * 168, "moved"]], 1)} look={[6, 0]} gripR="fist" />
    </Cam>
    <NameTag x={260} y={620} label="BENNY" o={tag(u, 0.4)} s={1.1} />
    <Line u={u} at={0.5} y={330} lines={["STILL MAKING", "TWO, WALT?"]} who="BENNY" /></g>; };
// 27. inside: they swap sandwiches the way they always do; the kid between them looks from one to the other
const S27: React.FC<ShotP> = ({ t, u }) => { const meet = sm(0.15, 0.3, u) * (1 - sm(0.42, 0.55, u)), swap = u > 0.36, M: V2 = [460, 1180];
  const bxR = L2(dr([60, -180], t, 1, 2), bt(260, G, 1.4, [M[0] - 46, M[1]]), meet), gR = L2(dr([40, -170], t, 1, 2), bt(680, G, 1.45, [M[0] + 46, M[1]], true), meet);
  const parcel = (blue: boolean) => <g transform="translate(18 0) scale(0.75)"><g transform="translate(50 0)"><Parcel tie={blue ? "#5A8AC8" : "#EDE4D0"} /></g></g>;
  return <g><Cam u={u} t={t} k={[[0, 540, 1060, 1.22], [1, 540, 1040, 1.3]]} bg={<Kitchen G={G} t={t} />}>
      <Cane a={[260 + 40 * 1.4, G - 150 * 1.4]} b={[260 + 90 * 1.4, G]} />
      <Ink id="b27" x={260} y={G} s={1.4} t={t} kit={OLD_BENNY} headProp={<g>{FLAT_CAP}{AGE_LINES}</g>} pose={{ ...inkStand(t, 2, { lean: 6 }), tR: bxR, tL: bt(260, G, 1.4, [260 + 40 * 1.4, G - 150 * 1.4]) }} {...face(t, [[0, "warm"], [0.55 * 225, "moved"]], 2)} talk={tk(u, t, 0.55, 0.95)} look={[6, 0]} gripR="pinch" gripL="fist" hold={parcel(!swap)} />
      <Ink id="g27" x={680} y={G} s={1.45} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: 4 }), tR: gR }} {...face(t, [[0, "warm"], [0.55 * 225, "moved"]], 1)} look={[6, 0]} gripR="pinch" hold={parcel(swap)} />
      <KidAt t={t} u={u} keys={[[0, "shocked"], [0.45 * 225, "moved"]]} talk={tk(u, t, 0.04, 0.45)} x={830} s={1.2} look={[-6, -3 + 2 * sn(t * 0.05)]} />
    </Cam>
    <Line u={u} at={0.04} out={0.45} y={330} lines={["...WAIT.", "THAT'S BENNY?"]} c={SH.amberHi} />
    <Line u={u} at={0.55} y={330} lines={["HALF IS STILL", "ENOUGH."]} who="BENNY" /></g>; };
// 28. today's classroom: a new kid alone with an empty lunch box; our kid watches
const S28: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 520, 1150, 1.15], [1, 560, 1140, 1.25]]} bg={<Classroom G={G} t={t} modern />}>
    <Pupil id="k28" x={180} t={t} kit={KID} keys={[[0, "curious"], [0.5 * 112, "moved"]]} look={[6, 0]} modern />
    <Pupil id="n28" x={WX} t={t} kit={NEW_KID} keys={[[0, "sad"]]} ph={4} lean={24} tilt={18} look={[6, 8]} modern top={<g transform={`translate(112 ${-DESK_TOP - 26})`}><LunchTin s={0.5} open={0.8} /></g>} />
    <Pupil id="o28" x={860} t={t} kit={PUPIL_B} keys={[[0, "warm"]]} ph={5} modern top={<g transform={`translate(120 ${-DESK_TOP - 18})`}><Bread s={0.6} /></g>} />
  </Cam></g>;
// 29. close: the kid's hands lift the new kid's desk lid (the desk is empty)
const S29: React.FC<ShotP> = ({ t, u }) => { const k = 0.3 * sm(0.05, 0.5, u);
  return <g><Cam u={u} t={t} k={[[0, 700, 1240, 2.3], [1, 700, 1230, 2.4]]} bg={<Classroom G={G} t={t} modern />}>
      <Pupil id="k29" x={WX} s={WS} t={t} kit={KID} keys={[[0, "warm"]]} open={k} tR={k > 0 ? lidEdge(k) : [96, -150]} gripR="fist" look={[6, 6]} modern />
    </Cam></g>; };
// 30. end: he lays a wrapped sandwich in the desk, "EAT." on it, and smiles at the camera; loop to frame 0
const S30: React.FC<ShotP> = ({ t, u }) => { const lay = sm(0.05, 0.35, u), c: V2 = L2([86, -230], [150, -112], lay);
  return <g><Cam u={u} t={t} k={[[0, 640, 1180, 2.1], [1, 600, 1160, 1.9]]} bg={<Classroom G={G} t={t} modern />}>
      <Pupil id="k30" x={WX} s={WS} t={t} kit={KID} keys={[[0, "moved"], [0.5 * 168, "warm"]]} open={0.3 * (1 - sm(0.55, 0.7, u))} tR={u < 0.4 ? [c[0] - 30, c[1]] : u < 0.55 ? lidEdge(0.3) : dr([60, -150], t, 1, 2)} tL={u < 0.4 ? [c[0] + 30, c[1] + 2] : dr([60, -140], t, 2, 2)}
        gripR={u < 0.4 ? "hold" : "fist"} gripL={u < 0.4 ? "hold" : "rest"} look={u > 0.7 ? [-2, -2] : [6, 6]} modern
        mid={u < 0.4 ? <g transform={`translate(${c[0]} ${c[1]}) scale(0.62)`}><Parcel half={false} word="EAT." /></g> : undefined} inside={u >= 0.4 ? <InDesk half={false} /> : undefined} />
    </Cam>
    <Line u={u} at={0.08} out={0.4} y={330} lines={["ONE SANDWICH."]} who="GRANDPA" />
    <Line u={u} at={0.42} y={330} lines={["A LIFETIME."]} c={SH.amberHi} /></g>; };

export const LUNCH_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30];
export const LUNCH_LINES = ["GRANDPA... WHY DO YOU ALWAYS MAKE TWO?", "BECAUSE IN 1952... SOMEONE MADE ONE FOR ME.", "NO LUNCH. AGAIN. (1952)", "(the others eat)", "(the desk lid: EAT. 1)", "(he looks round: Benny)",
  "(the first bite)", "(2 . 3 . 7)", "(dawn: already there, 31)", "(rain: DRY OFF. 64)", "(snow: THANK YOU, 98)", "(a smile drawn back, 140)", "(LAST DAY OF SCHOOL, 179)",
  "(quiet: the bell, Walt hides)", "(the empty room)", "(Benny tears his own lunch)", "(caught)", "HALF... EVERY DAY?",
  "HALF IS ENOUGH.", "(the steps: 180)", "(photo 1958)", "(photo: best man)", "(photo 1971)", "(photo 2019)", "HE NEVER LET ME PAY HIM BACK.", "STILL MAKING TWO, WALT?",
  "...WAIT. THAT'S BENNY? / HALF IS STILL ENOUGH.", "(today: the new kid)", "(the lid)", "ONE SANDWICH. / A LIFETIME."];
const DROP_I = 18;
export const pulseAt = (i: number, t: number) => { const g = STARTS[i] + t / FPS, q = (g % BEAT) / BEAT, quiet = i >= 13 && i < DROP_I;
  return quiet ? 0 : (i >= DROP_I ? 0.016 : 0.008) * Math.exp(-q * 7); };
export const LunchSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = LUNCH_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} g={STARTS[i] + t / FPS} /></svg></PulseCtx.Provider>; };
export { DUR_S, STARTS };
