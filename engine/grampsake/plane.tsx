// Grampsake Short #3 "He sent 99 paper planes. She sent ONE." (script: videos/2026-12-28-gs-paper-plane/script.md).
// 33 shots on the ELECTROSOULS grid (plane-beat.ts: build 0-15.0 s, quiet 15.0-24.4 s, drop 24.375 s), montages cut on the half bar.
// Shot props: t = frames into the shot, d = shot length (frames), u = t / d, g = seconds into the Short.
// Every held plane / note is passed to the rig as `hold` so it sits between the thumb and the fingers (real grip contact).
import React from "react";
import type { InkExpr, InkPose } from "../stick/ink";
import { Ink, INKC, InkHand, inkStand } from "../stick/ink";
import { gait } from "../stick/motion";
import { WDefs } from "../stick/ink-world";
import { dr, face, handAt, nod, SEAT, tag, tk } from "./life";
import { fontFamily, Glow, GRANDMA, GRANDPA, KID, NameTag, SH } from "./kit";
import { DUR_S, FPS, STARTS, BEAT } from "./plane-beat";
import { Armchair, Cam, cl, Home, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Doorway, Photo } from "./skate-sets";
import { Baby, Bed, BRIDE_ROSE, Corridor, Courtyard, Crutch, DAUGHTER3, EDDIE, EDDIE_OUT, EDDIE_SUIT, EddieWing, flight, Gate, Note, NURSE, NURSE_CAP, OLD_LINES, PaperPlane, PlaneCounter, RIBBON, ROSE, ROSE_COAT, RoseWing, SON3, Tin, VEIL, Ward } from "./plane-sets";

export type ShotP = { t: number; d: number; u: number; g: number };
const ink = INKC.ink, sn = Math.sin, DG = Math.PI / 180;
const bt = (x: number, y: number, s: number, w: V2, flip?: boolean): V2 => [((flip ? -1 : 1) * (w[0] - x)) / s - 6, (w[1] - y) / s + 4];
const L2 = (a: V2, b: V2, k: number): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// forearm angle (deg, body space) of the right arm reaching tg (same solve as the rig), so a held prop can be kept level
const foreAng = (tg: V2, lean = 0, hipY = 0): number => { const up: V2 = [Math.sin(lean * DG), -Math.cos(lean * DG)], sh: V2 = [up[0] * 87, -152 - hipY + up[1] * 87];
  const dx = tg[0] - sh[0], dy = tg[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(Math.max(d0, 22), 117.5), e: V2 = d0 > 117.5 ? [sh[0] + (dx * d) / d0, sh[1] + (dy * d) / d0] : tg;
  const phi = Math.atan2(dx, dy) / DG, al = Math.acos(Math.max(-1, Math.min(1, (60 * 60 + d * d - 58 * 58) / (2 * 60 * d)))) / DG;
  const bs = [1, -1].map((sd) => [sh[0] + Math.sin((phi + sd * al) * DG) * 60, sh[1] + Math.cos((phi + sd * al) * DG) * 60]), b = bs[0][1] > bs[1][1] ? bs[0] : bs[1];
  return (Math.atan2(e[1] - b[1], e[0] - b[0]) * 180) / Math.PI; };
// a plane pinched between thumb and fingers (Ink hold=, gripR="pinch"); ws = plane size in world units, s = the figure's scale
const HP = (ws: number, s: number, o: { n?: number; old?: number; rot?: number; dog?: boolean; scrib?: boolean } = {}) =>
  <g transform={`translate(16 2) rotate(${o.rot ?? 0}) scale(${ws / s})`}><g transform="translate(-4 -8)"><PaperPlane s={1} n={o.n} old={o.old} dog={o.dog} scrib={o.scrib} /></g></g>;
// a note pinched by its left edge
const HN = (s: number, o: { w: number; h: number; open?: number; rot?: number; lines?: string[]; old?: number; scrib?: boolean; fs?: number }) => { const sx = 0.35 + 0.65 * (o.open ?? 1);
  return <g transform={`translate(16 2) rotate(${o.rot ?? 0}) scale(${1 / s}) translate(${(o.w / 2) * sx - 12} 0)`}><Note w={o.w} h={o.h} open={o.open} old={o.old} scrib={o.scrib} lines={o.lines} fs={o.fs} /></g>; };

// ---------- courtyard layout ----------
const G = 1500, EX = 175, EY = 1340, ES = 0.9, RX = 930, RY = 1270, RS = 0.85, GW = 1560;
const HOLD: V2 = [80, -236], BACK: V2 = [52, -226], REL: V2 = [114, -270];
const throwArm = (q: number): V2 => (q < 0.3 ? L2(HOLD, BACK, sm(0, 0.3, q)) : q < 0.5 ? L2(BACK, REL, sm(0.3, 0.5, q)) : L2(REL, HOLD, sm(0.6, 1, q)));
const E_REL = handAt(EX, EY, ES, REL), R_TAP: V2 = [852, 950];
const Flyer: React.FC<{ g: number; r: number; dur?: number; n?: number; c?: V2 }> = ({ g, r, dur = 0.7, n, c = [560, 820] }) => { const f = (g - r) / dur;
  if (f < 0 || f > 1.45) return null;
  if (f <= 1) { const [x, y, a] = flight(f, E_REL, c, R_TAP); return <g transform={`translate(${x} ${y}) rotate(${a})`}><PaperPlane s={0.55} n={n} /></g>; }
  const k = sm(1, 1.45, f); return <g transform={`translate(${R_TAP[0] + 30 * k} ${R_TAP[1] + 140 * k * k}) rotate(${40 * k + 8 * sn(k * 9)})`}><PaperPlane s={0.55} n={n} /></g>; };
const tapped = (g: number, rs: number[], dur = 0.7) => rs.filter((r) => g >= r + dur).length;
const tapPop = (g: number, rs: number[], dur = 0.7) => rs.reduce((a, r) => { const q = g - (r + dur); return q >= 0 ? Math.max(a, Math.exp(-q * 9)) : a; }, 0);
const shot0 = (g: number, t: number) => g - t / FPS;
const EddieAt: React.FC<{ t: number; arm: V2; plane?: boolean; keys: [number, InkExpr][]; lean?: number; talk?: number; look?: V2; tL?: V2 }> = ({ t, arm, plane, keys, lean = 4, talk = 0, look = [6, -2], tL }) =>
  <Ink id="ed" x={EX} y={EY} s={ES} t={t} kit={EDDIE} pose={{ ...inkStand(t, 1, { lean, tilt: 2 }), tR: arm, tL: tL ?? dr([60, -200], t, 2, 3) }} {...face(t, keys, 1)} talk={talk} look={look} gripR="pinch" shadow={false} hold={plane ? HP(0.55, ES, { rot: -foreAng(arm, lean) - 6 }) : undefined} />;
const RoseAt: React.FC<{ t: number; keys: [number, InkExpr][]; tR?: V2; tL?: V2; look?: V2; talk?: number; lean?: number; plane?: boolean }> = ({ t, keys, tR, tL, look = [-6, -1], talk = 0, lean = 3, plane }) => { const r = tR ?? dr([40, -150], t, 1, 3);
  return <Ink id="ro" x={RX} y={RY} s={RS} t={t} flip kit={ROSE} pose={{ ...inkStand(t, 3, { lean, tilt: 4 }), tR: r, tL: tL ?? dr([20, -150], t, 2, 3) }} {...face(t, keys, 3)} talk={talk} look={look} gripR={plane ? "pinch" : "open"} headProp={RIBBON} shadow={false} hold={plane ? HP(0.55, RS, { rot: -foreAng(r, lean) - 6 }) : undefined} />; };
const CARD_R: V2 = [96, -232], CARD_L: V2 = [80, -226]; // Rose's hands pressing a card to the glass
const roseCard = (k: number, t: number): { tR?: V2; tL?: V2 } => (k > 0 ? { tR: L2(dr([40, -150], t, 1, 3), CARD_R, k), tL: L2([20, -150], CARD_L, k) } : {});
// an insert background: soft wall + window light
const Soft: React.FC<{ c?: string; id: string; o?: number }> = ({ c = "#9AB098", id, o = 0.6 }) => <g><rect x={-200} y={-200} width={1500} height={2400} fill={c} /><g transform="translate(540 880)"><Glow id={id} r={900} c="#FFF6DC" o={o} /></g></g>;
// a big hand holding a pencil, its tip at p (insert scale)
const Pencil: React.FC<{ p: V2; t: number; c?: string; c2?: string }> = ({ p, t, c = "#DCE4EC", c2 = "#C4CED8" }) => <g transform={`translate(${p[0]} ${p[1]}) rotate(${-62 + 3 * sn(t * 0.6)})`}>
  <path d="M150 26 Q 210 330 260 760 L 400 720 Q 330 300 205 8 Z" fill={c} stroke={ink} strokeWidth={6} strokeLinejoin="round" />
  <path d="M164 50 Q 220 300 270 720 M 196 24 Q 270 280 340 700" stroke={c2} strokeWidth={6} fill="none" />
  <path d="M0 0 L 20 -8 L 250 -8 L 250 8 L 20 8 Z" fill="#E9C46A" stroke={ink} strokeWidth={5} strokeLinejoin="round" /><path d="M0 0 L 20 -8 L 20 8 Z" fill="#E8D8B8" stroke={ink} strokeWidth={3} /><path d="M0 0 L 7 -3 L 7 3 Z" fill="#3A3A3A" />
  <rect x={250} y={-8} width={34} height={16} fill="#E8A0A0" stroke={ink} strokeWidth={4} />
  <g transform="translate(150 0) rotate(-90) scale(4.2) translate(-13 0)"><InkHand grip="hold" part="back" /></g>
  <g transform="translate(150 0) rotate(-90) scale(4.2) translate(-13 0)"><InkHand grip="hold" part="front" /></g></g>;

// ===================== BUILD (0-15.0 s) =====================
// 1. close: the kid holds the yellowed plane, half unfolded, pencil writing inside
const S1: React.FC<ShotP> = ({ t, u }) => { const kR: V2 = [102 + 3 * sn(t * 0.06), -250 - 8 * sm(0, 0.5, u) + 3 * sn(t * 0.07)], ang = foreAng(kR, -3);
  const [hx, hy] = handAt(340, 2360, 3.6, kR);
  return <g><Cam u={u} t={t} k={[[0, 470, 900, 1.0], [1, 500, 920, 1.1]]} bg={<Home G={1480} t={t} lamp={0.8} />}>
    <g transform={`translate(${hx + 120} ${hy - 40})`}><Glow id="p1g" r={460} /></g>
    <Ink id="p1k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: -3 + 2 * sn(t * 0.05), tilt: 3 + nod(u, t, 0.06, 0.8, 2) }), tR: kR }} {...face(t, [[0, "curious"]])} talk={tk(u, t, 0.05, 0.85)} look={[6, 3]} gripR="pinch" shadow={false}
      hold={HP(3.2, 3.6, { old: 1, n: 100, scrib: true, rot: -ang - 6 + 3 * sn(t * 0.05) })} />
  </Cam>
  <NameTag x={330} y={470} label="KID" o={tag(u)} s={1.2} />
  <Line u={u} at={0.02} y={290} lines={["GRANDPA... WHY IS THERE", "WRITING INSIDE?"]} s={0.85} /></g>; };

// 2. grandpa holds the note on his knee and smooths it; on the second line he looks up
const S2: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, up = sm(0.52, 0.7, u), sw = 14 * sn(t * 0.12) * (1 - up), lean = 14 - 6 * up;
  const tR: V2 = [96, -140 - 14 * up], tL: V2 = [104 + sw, -156 - 14 * up], ang = foreAng(tR, lean, -43);
  return <g><Cam u={u} t={t} k={[[0, 700, 1080, 1.35], [0.5, 690, 1060, 1.45], [1, 690, 1000, 1.62]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={700} y={GH} s={1.5} />
      <Ink id="p2g" x={700} y={GH} s={1.5} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 14 - 12 * up + nod(u, t, 0.06, 0.45, 2) + nod(u, t, 0.55, 0.95, 2), lean, tR, tL })}
        {...face(t, [[0, "moved"], [0.55 * 168, "warm"]], 1)} talk={tk(u, t, 0.06, 0.42) + tk(u, t, 0.56, 0.92)} look={[-4, 8 - 10 * up]} gripR="pinch" gripL="open"
        hold={HP(2.0, 1.5, { old: 1, scrib: true, rot: -ang - 6 })} />
      <Armchair x={700} y={GH} s={1.5} front />
    </Cam>
    <NameTag x={760} y={560} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.05} out={0.48} y={330} lines={["THAT'S PLANE", "NUMBER 100."]} />
    <Line u={u} at={0.54} y={330} lines={["...THE ONLY ONE", "THAT CAME BACK."]} c={SH.amberHi} /></g>; };

// 3. HARD CUT, 1955: Eddie in his iron bed, looking out; across the courtyard a girl behind glass: NO VISITORS
const roseView = (t: number, o: { blind?: number; rose?: boolean; nurse?: number; lit?: number; season?: number; dark?: number } = {}) =>
  <g transform="translate(812 850) scale(0.95) translate(-930 -910)"><Courtyard G={G} t={t} season={o.season ?? 3} dark={o.dark} />
    <RoseWing t={t} G={G} blind={o.blind} lit={o.lit} inside={<g>{o.rose !== false && <RoseAt t={t} keys={[[0, "sad"]]} />}
      {o.nurse !== undefined && <Ink id="nu" x={960} y={1300} s={0.85} t={t} flip kit={NURSE} headProp={NURSE_CAP} pose={{ ...inkStand(t, 4), tR: bt(960, 1300, 0.85, [930, 730 + 360 * o.nurse], true), tL: dr([20, -150], t, 2, 3) }} {...face(t, [[0, "sad"]], 4)} look={[-6, -3]} gripR="fist" shadow={false} />}</g>} /></g>;
const S3: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 520, 1060, 1.0], [1, 680, 900, 1.35]]} bg={<Ward G={GW} t={t} view={roseView(t, { season: 0 })} />}>
    <Bed x={300} G={GW} s={1.1} /><Bed x={300} G={GW} s={1.1} front />
    <Ink id="p3e" x={330} y={1515} s={1.2} t={t} kit={EDDIE} pose={SEAT(t, { lean: 8 + 3 * sn(t * 0.05), tilt: -4, tR: dr([80, -128], t, 1, 3), tL: dr([70, -122], t, 2, 3), footR: [70, 6], footL: [56, 4] })} {...face(t, [[0, "sad"], [0.5 * 112, "curious"]], 1)} look={[7, -4]} shadow={false} />
  </Cam>
  <NameTag x={280} y={700} label="EDDIE, 1955" o={tag(u, 0.02)} s={1.1} />
  <Line u={u} at={0.3} y={380} lines={["NO VISITORS."]} s={1.1} /></g>;

// 4. insert: his pencil writes "HI. I'M EDDIE." on school paper, then the paper folds into a plane
const S4: React.FC<ShotP> = ({ t, u }) => { const rv = sm(0.02, 0.55, u), fold = sm(0.6, 0.9, u), nW = rv * 13, onL2 = nW > 3, pen: V2 = onL2 ? [256 + 36 * (nW - 3), 880 + 4 * Math.abs(sn(nW * 3))] : [256 + 36 * nW, 790 + 4 * Math.abs(sn(nW * 3))];
  return <g><Soft id="p4s" />
    <rect x={-100} y={1340} width={1300} height={700} fill="#B89878" stroke={ink} strokeWidth={6} /><path d="M-100 1400 Q 540 1370 1200 1410" stroke="#A08060" strokeWidth={8} fill="none" />
    {fold < 0.95 ? <g transform={`translate(540 ${960 + 10 * fold}) rotate(${-3 + 8 * fold})`}><Note w={660} h={470} open={1 - 0.65 * fold} fs={74} lines={["HI.", "I'M EDDIE."]} reveal={rv} /></g>
      : <g transform="translate(540 960) rotate(-12)"><PaperPlane s={5} /></g>}
    {fold === 0 && <Pencil p={pen} t={t} />}
    {fold > 0 && fold < 0.95 && [-1, 1].map((sd) => <g key={sd} transform={`translate(540 ${960 + 10 * fold}) rotate(${-3 + 8 * fold}) translate(${sd * (330 * (1 - 0.65 * fold) * (0.35 + 0.65 * (1 - 0.65 * fold)) / (0.35 + 0.65 * (1 - 0.65 * fold)) - 6)} 90) scale(${sd * -6.5} 6.5) translate(-13 0) rotate(90 13 0)`}><InkHand grip="hold" part="back" /><InkHand grip="hold" part="front" /></g>)}
  </g>; };

// 5. he throws it: across the courtyard, a tap on her glass. 1
const S5: React.FC<ShotP> = ({ t, u, g }) => { const s0 = shot0(g, t), r = s0 + 0.3, q = 0.3 * sm(0, 0.18, u) + 0.2 * sm(0.18, 0.32, u) + 0.5 * sm(0.36, 0.7, u), tap = g >= r + 0.7;
  return <g><Cam u={u} t={t} k={[[0, 300, 1040, 1.6], [0.32, 330, 1020, 1.4], [0.6, 560, 980, 1.05], [1, 760, 960, 1.25]]} bg={<Courtyard G={G} t={t} season={0} />}>
      <RoseWing t={t} G={G} inside={<RoseAt t={t} keys={[[0, "sad"], [0.8 * 56, "curious"]]} look={tap ? [-7, 0] : [-6, -1]} />} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={throwArm(q)} plane={g < r} keys={[[0, "determined"]]} lean={4 + 6 * sm(0.1, 0.3, u)} />} />
      <Flyer g={g} r={r} n={1} />
    </Cam>
    <PlaneCounter n={tap ? 1 : 0} pop={tapPop(g, [r])} /></g>; };

// 6. close on her glass: she reads the wing, smiles for the first time, and presses a card to the glass: I'M ROSE.
const S6: React.FC<ShotP> = ({ t, u }) => { const k = sm(0.3, 0.45, u);
  return <g><Cam u={u} t={t} k={[[0, 930, 930, 2.0], [1, 930, 920, 2.2]]} bg={<Courtyard G={G} t={t} season={0} />}>
      <RoseWing t={t} G={G} sill={1} card={k} cardText="I'M ROSE." inside={<RoseAt t={t} keys={[[0, "curious"], [0.25 * 56, "warm"]]} look={[-6, 4 - 6 * k]} {...roseCard(k, t)} />} />
    </Cam>
    <PlaneCounter n={1} o={0.7} /></g>; };

// 7. planes 2, 3: "KNOCK KNOCK." / her card: WHO'S THERE?
const S7: React.FC<ShotP> = ({ t, u, g }) => { const s0 = shot0(g, t), rs = [s0 - 0.25, s0 + 0.22], q = (((g - s0 + 0.5) / BEAT) % 1 + 1) % 1, k = sm(0.62, 0.74, u), done = g > rs[1] + 0.2;
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.05], [1, 580, 950, 1.12]]} bg={<Courtyard G={G} t={t} season={0} />}>
      <RoseWing t={t} G={G} sill={1 + tapped(g, rs)} card={k} cardText="WHO'S THERE?" inside={<RoseAt t={t} keys={[[0, "warm"]]} {...roseCard(k, t)} />} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={done ? dr(HOLD, t, 1, 3) : throwArm(q)} plane={!done && q < 0.5} keys={[[0, "warm"]]} />} />
      {rs.map((r, i) => <Flyer key={i} g={g} r={r} n={i + 2} />)}
    </Cam>
    <PlaneCounter n={1 + tapped(g, rs)} pop={tapPop(g, rs)} />
    <Line u={u} at={0.05} out={0.6} x={360} y={330} lines={["KNOCK", "KNOCK."]} s={0.9} /></g>; };

// 8. close on her glass: plane 4, a little dog drawn on its wing, taps it; a soft smile
const S8: React.FC<ShotP> = ({ t, u }) => { const f = sm(0, 0.55, u), [x, y, a] = flight(f, [600, 840], [740, 820], [858, 950]), tap = u >= 0.55, k = sm(0.55, 0.9, u);
  return <g><Cam u={u} t={t} k={[[0, 900, 930, 2.1], [1, 920, 930, 2.3]]} bg={<Courtyard G={G} t={t} season={0} />}>
      <RoseWing t={t} G={G} sill={3 + (u > 0.9 ? 1 : 0)} inside={<RoseAt t={t} keys={[[0, "warm"], [0.6 * 56, "happy"]]} look={[-7, 2]} />} />
      {!tap ? <g transform={`translate(${x} ${y}) rotate(${a})`}><PaperPlane s={1.1} dog n={4} /></g>
        : u <= 0.9 && <g transform={`translate(${858 + 20 * k} ${950 + 130 * k * k}) rotate(${30 * k})`}><PaperPlane s={1.1} dog n={4} /></g>}
    </Cam>
    <PlaneCounter n={tap ? 4 : 3} pop={tap ? Math.exp(-(u - 0.55) * 30) : 0} /></g>; };

// 9. planes 5, 6, 7: "FAVOURITE COLOUR?" / BLUE
const S9: React.FC<ShotP> = ({ t, u, g }) => { const s0 = shot0(g, t), rs = [s0 - 0.45, s0 - 0.12, s0 + 0.2], q = (((g - s0 + 0.65) / (BEAT * 0.7)) % 1 + 1) % 1, k = sm(0.66, 0.78, u), done = g > rs[2] + 0.2;
  return <g><Cam u={u} t={t} k={[[0, 560, 950, 1.1], [1, 540, 960, 1.04]]} bg={<Courtyard G={G} t={t} season={0} />}>
      <RoseWing t={t} G={G} sill={4 + tapped(g, rs)} card={k} cardText="BLUE" inside={<RoseAt t={t} keys={[[0, "warm"], [0.6 * 56, "happy"]]} {...roseCard(k, t)} />} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={done ? dr(HOLD, t, 1, 3) : throwArm(q)} plane={!done && q < 0.5} keys={[[0, "happy"]]} />} />
      {rs.map((r, i) => <Flyer key={i} g={g} r={r} n={i + 5} c={[560, 800 - 30 * i]} />)}
    </Cam>
    <PlaneCounter n={4 + tapped(g, rs)} pop={tapPop(g, rs)} />
    <Line u={u} at={0.02} out={0.64} x={360} y={330} lines={["FAVOURITE", "COLOUR?"]} s={0.85} /></g>; };

// 10. autumn: leaves blow past his window; he throws through them. 12
const Leaves: React.FC<{ t: number; c: string; n?: number }> = ({ t, c, n = 26 }) => <g>{Array.from({ length: n }).map((_, i) => { const x = ((i * 389 + t * (5 + (i % 4))) % 1500) - 200, y = ((i * 271 + t * (2 + (i % 3))) % 1300) + 500;
  return <ellipse key={i} cx={x} cy={y} rx={12} ry={6} fill={c} stroke={ink} strokeWidth={2} transform={`rotate(${(t * 3 + i * 47) % 360} ${x} ${y})`} />; })}</g>;
const S10: React.FC<ShotP> = ({ t, u, g }) => { const s0 = shot0(g, t), r = s0 + 0.4, q = (((g - s0 + 0.07) / 0.94) % 1 + 1) % 1;
  return <g><Cam u={u} t={t} k={[[0, 260, 1040, 1.75], [1, 300, 1030, 1.6]]} bg={<Courtyard G={G} t={t} season={1} />}>
      <RoseWing t={t} G={G} sill={9} inside={<RoseAt t={t} keys={[[0, "warm"]]} />} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={throwArm(q)} plane={g < r} keys={[[0, "happy"], [0.5 * 56, "warm"]]} />} />
      <Flyer g={g} r={r} />
      <Leaves t={t} c="#D08A3A" />
    </Cam>
    <PlaneCounter n={12} pop={Math.exp(-u * 18)} /></g>; };

// 11. winter: snow on her sill; she lays her palm flat on the cold glass. 47
const S11: React.FC<ShotP> = ({ t, u }) => { const k = sm(0.2, 0.45, u), palm = bt(RX, RY, RS, [872, 1030], true);
  return <g><Cam u={u} t={t} k={[[0, 930, 940, 2.0], [1, 920, 950, 2.15]]} bg={<Courtyard G={G} t={t} season={2} />}>
      <RoseWing t={t} G={G} sill={9} inside={<RoseAt t={t} keys={[[0, "warm"], [0.5 * 56, "moved"]]} tR={k > 0 ? L2(dr([40, -150], t, 1, 3), palm, k) : undefined} look={[-7, 1]} />} />
      <g opacity={0.3 * k}><circle cx={868} cy={1030} r={44} fill="#FFFFFF" /></g>
      <path d="M810 1098 Q 930 1080 1050 1098 V 1110 H 810 Z" fill="#FFFFFF" stroke={ink} strokeWidth={3} />
    </Cam>
    <PlaneCounter n={47} pop={Math.exp(-u * 18)} /></g>; };

// 12. spring: plane 99 lands on her sill. Her window is empty. "ROSE?"
const S12: React.FC<ShotP> = ({ t, u, g }) => { const s0 = shot0(g, t), r = s0 - 0.35, land = g >= r + 0.7 * 1.45;
  return <g><Cam u={u} t={t} k={[[0, 640, 960, 1.2], [1, 820, 940, 1.6]]} bg={<Courtyard G={G} t={t} season={3} />}>
      <RoseWing t={t} G={G} sill={land ? 9 : 8} lit={0.3} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={dr([96, -250], t, 1, 3)} keys={[[0, "curious"], [0.4 * 56, "worried"]]} talk={tk(u, t, 0.45, 0.9)} lean={8} />} />
      <Flyer g={g} r={r} n={99} />
    </Cam>
    <PlaneCounter n={99} pop={Math.exp(-u * 18)} />
    <Line u={u} at={0.42} y={380} lines={["ROSE?"]} who="EDDIE" s={1.1} /></g>; };

// ===================== QUIET (15.0-24.375 s) =====================
// 13. through his window: a nurse pulls her blind down. He stands at the glass holding plane 100
const S13: React.FC<ShotP> = ({ t, u }) => { const b = sm(0.2, 0.75, u), tR: V2 = [74, -232], lean = 6;
  return <g><Cam u={u} t={t} k={[[0, 640, 980, 1.05], [1, 700, 900, 1.3]]} bg={<Ward G={GW} t={t} view={roseView(t, { rose: false, nurse: b, blind: b, lit: 0.6 })} />}>
      <Ink id="p13e" x={470} y={GW} s={1.3} t={t} kit={EDDIE} pose={{ ...inkStand(t, 1, { lean, tilt: -4 - 4 * b }), tR, tL: [60, -226] }} {...face(t, [[0, "worried"], [0.55 * 112, "sad"]], 1)} look={[7, -3]} gripR="pinch" gripL="pinch" hold={HP(0.9, 1.3, { n: 100, rot: -foreAng(tR, lean) - 4 })} />
    </Cam>
    <PlaneCounter n={99} o={0.4} /></g>; };

// 14. insert: he pencils "100" on the wing of the last plane
const S14: React.FC<ShotP> = ({ t, u }) => { const rv = sm(0.1, 0.7, u);
  return <g><Soft id="p14s" c="#8AA088" o={0.45} />
    <rect x={-100} y={1300} width={1300} height={700} fill="#B89878" stroke={ink} strokeWidth={6} />
    <g transform="translate(560 1080) rotate(-8)"><PaperPlane s={6} /><text x={-120} y={-36} fontFamily={fontFamily} fontWeight={800} fontSize={80} fill="#4A5A7A" transform="rotate(14 -120 -36)">{"100".slice(0, Math.ceil(rv * 3))}</text></g>
    {rv < 1 && (() => { const lx = -118 + 138 * rv, ly = -34 + 34 * rv * 0.25 + 6 * Math.abs(sn(rv * 30)), c = Math.cos(-8 * DG), si = Math.sin(-8 * DG); return <Pencil p={[560 + lx * c - ly * si, 1080 + lx * si + ly * c]} t={t} />; })()}
  </g>; };

// 15. outside her window: the blind stays down; rain starts on the planes on her sill
const Rain: React.FC<{ t: number; k?: number; n?: number }> = ({ t, k = 1, n = 60 }) => <g opacity={k}>{Array.from({ length: n }).map((_, i) => { const x = ((i * 523) % 1600) - 200, y = ((t * (18 + (i % 5) * 3) + i * 311) % 2400) - 300;
  return <path key={i} d={`M${x} ${y} l -8 46`} stroke="#DCE8F6" strokeWidth={3} opacity={0.7} strokeLinecap="round" />; })}</g>;
const S15: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 930, 1000, 2.1], [1, 930, 1040, 2.4]]} bg={<Courtyard G={G} t={t} season={3} dark={0.35} />}>
    <RoseWing t={t} G={G} sill={9} blind={1} lit={0.15} />
    <Rain t={t} k={0.4 + 0.6 * sm(0, 0.4, u)} />
  </Cam></g>;

// 16-18: in bed with plane 100 in both hands: days pass (rain, calendar) / night, asleep / dawn, he wakes
const BedEddie: React.FC<{ t: number; lean: number; tilt: number; keys: [number, InkExpr][]; look: V2; blink?: number; id: string }> = ({ t, lean, tilt, keys, look, blink = 0, id }) => { const tR: V2 = [76, -150];
  return <g><Bed x={300} G={GW} s={1.1} /><Bed x={300} G={GW} s={1.1} front />
    <Ink id={id} x={330} y={1515} s={1.2} t={t} kit={EDDIE} pose={SEAT(t, { lean, tilt, tR, tL: [62, -146], footR: [70, 6], footL: [56, 4] })} {...face(t, keys, 1)} blink={blink} look={look} gripR="pinch" gripL="pinch" shadow={false} hold={HP(0.85, 1.2, { n: 100, rot: -foreAng(tR, lean, -43) })} /></g>; };
const S16: React.FC<ShotP> = ({ t, u }) => { const night = 0.5 - 0.5 * Math.cos(2 * Math.PI * 2 * u), page = Math.floor(u * 3.99) * 3;
  return <g><Cam u={u} t={t} k={[[0, 560, 1080, 1.1], [1, 560, 1060, 1.18]]} bg={<Ward G={GW} t={t} view={roseView(t, { rose: false, blind: 1, lit: 0.2, dark: 0.3 * night })} rain={1} dark={night} page={page} />}>
      <BedEddie id="p16e" t={t} lean={10 + 10 * night} tilt={-8 * night + 4 * (1 - night)} keys={[[0, "sad"], [0.5 * 112, "worried"]]} look={[7, -4 + 8 * night]} />
    </Cam>
    <PlaneCounter n={99} o={0.3} /></g>; };
const S17: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 420, 1200, 1.6], [1, 440, 1180, 1.7]]} bg={<Ward G={GW} t={t} view={roseView(t, { rose: false, blind: 1, lit: 0.1, dark: 0.6 })} rain={0.5} dark={0.85} page={9} />}>
    <BedEddie id="p17e" t={t} lean={22 + 2 * sn(t * 0.05)} tilt={-14} keys={[[0, "sad"]]} look={[7, 6]} blink={1} />
    <g transform="translate(810 760)"><Glow id="p17m" r={500} c="#9AB8E8" o={0.35} /></g>
  </Cam></g>;
const S18: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.25, 0.7, u);
  return <g><Cam u={u} t={t} k={[[0, 440, 1180, 1.7], [1, 520, 1140, 1.5]]} bg={<Ward G={GW} t={t} view={roseView(t, { rose: false, blind: 1, lit: 0.2, dark: 0.2 })} dark={0.35 - 0.3 * u} page={12} />}>
      <BedEddie id="p18e" t={t} lean={22 - 14 * up} tilt={-14 + 18 * up} keys={[[0, "sad"], [0.4 * 56, "curious"]]} look={[7, 6 - 10 * up]} blink={1 - sm(0.15, 0.3, u)} />
      <g transform="translate(810 760)"><Glow id="p18d" r={700} c="#FFC98A" o={0.45 * u} /></g>
    </Cam></g>; };

// 19. close on her window: the blind SNAPS up; Rose, pale but smiling, lifts the sash
const S19: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.18, 0.26, u), bl = Math.max(0, (1 - up) + 0.06 * Math.exp(-(u - 0.26) * 30) * (u > 0.26 ? sn((u - 0.26) * 80) : 0)), push = sm(0.6, 1, u), lowTop = 910 - 190 * push * 0.4;
  const hR: V2 = [905, lowTop + 178], hL: V2 = [965, lowTop + 180];
  return <g><Cam u={u} t={t} k={[[0, 930, 920, 2.0], [1, 930, 900, 2.25]]} bg={<Courtyard G={G} t={t} season={3} />}>
      <RoseWing t={t} G={G} sill={9} blind={bl} open={push * 0.4} inside={<RoseAt t={t} keys={[[0, "calm"], [0.3 * 112, "warm"], [0.6 * 112, "happy"]]} tR={push > 0 ? L2([40, -150], bt(RX, RY, RS, hR, true), sm(0.55, 0.65, u)) : undefined} tL={push > 0 ? L2([20, -150], bt(RX, RY, RS, hL, true), sm(0.55, 0.65, u)) : undefined} look={[-7, 0]} />} />
    </Cam></g>; };

// ===================== DROP (24.375-47.8 s) =====================
// 20. DROP: she throws it; the plane rides the wind across the courtyard and loops
const R0 = handAt(RX, RY, RS, REL, true), EC = handAt(EX, EY, ES, [118, -258]);
const loopPos = (k: number): V2 => { const [x, y] = flight(k, R0, [540, 760], EC, 0), lp = sm(0.3, 0.7, k), ph = 2 * Math.PI * lp;
  return [x + (lp > 0 && lp < 1 ? 95 * Math.sin(ph) : 0), y - (lp > 0 && lp < 1 ? 95 * (1 - Math.cos(ph)) : 0)]; };
const loopAng = (k: number) => { const a = loopPos(Math.max(0, k - 0.01)), b = loopPos(Math.min(1, k + 0.01)); return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; };
const S20: React.FC<ShotP> = ({ t, u }) => { const f = sm(0.2, 1, u) * 0.82, p = loopPos(f);
  const rArm: V2 = u < 0.2 ? throwArm(0.3 * sm(0, 0.1, u) + 0.2 * sm(0.1, 0.2, u)) : L2(REL, [60, -210], sm(0.25, 0.5, u));
  return <g><Cam u={u} t={t} k={[[0, 860, 960, 1.4], [0.2, 820, 940, 1.2], [0.6, 560, 870, 1.0], [1, 420, 960, 1.1]]} bg={<Courtyard G={G} t={t} season={3} />}>
      <RoseWing t={t} G={G} sill={9} open={0.4 + 0.6 * sm(0, 0.08, u)} inside={<RoseAt t={t} keys={[[0, "warm"], [0.2 * 112, "happy"]]} tR={rArm} look={[-7, -1]} plane={u < 0.2} />} />
      <EddieWing t={t} G={G} open={sm(0.3, 0.6, u)} inside={<EddieAt t={t} arm={L2([60, -200], [96, -170], sm(0.3, 0.6, u))} keys={[[0, "shocked"], [0.5 * 112, "aha"]]} look={[6, -4]} />} />
      {u >= 0.2 && <g transform={`translate(${p[0]} ${p[1]}) rotate(${loopAng(f)})`}><PaperPlane s={0.6} /></g>}
    </Cam></g>; };

// 21. he leans out of the window and catches it: 100
const S21: React.FC<ShotP> = ({ t, u }) => { const f = 0.82 + 0.18 * sm(0, 0.4, u), caught = u >= 0.4, p = loopPos(f), eArm = L2([96, -170], [118, -258], sm(0.05, 0.38, u));
  return <g><Cam u={u} t={t} k={[[0, 300, 1040, 1.6], [1, 270, 1050, 1.8]]} bg={<Courtyard G={G} t={t} season={3} />}>
      <RoseWing t={t} G={G} sill={9} open={1} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={eArm} plane={caught} keys={[[0, "aha"], [0.4 * 56, "happy"]]} lean={6 + 16 * sm(0.05, 0.38, u)} look={[6, -3]} />} />
      {!caught && <g transform={`translate(${p[0]} ${p[1]}) rotate(${loopAng(f)})`}><PaperPlane s={0.6} /></g>}
    </Cam>
    <PlaneCounter n={caught ? 100 : 99} pop={caught ? Math.exp(-(u - 0.4) * 24) : 0} /></g>; };

// 22. insert: he unfolds it: "I'M GOING HOME. COME FIND ME. - ROSE"
const S22: React.FC<ShotP> = ({ t, u }) => { const op = sm(0.02, 0.3, u), hw = 350 * (0.35 + 0.65 * op), rot = -2 + sn(t * 0.04), cy = 960 + 6 * sn(t * 0.05);
  const hand = (side: number, part: "back" | "front") => <g transform={`translate(540 ${cy}) rotate(${rot}) translate(${side * (hw - 6)} 70) scale(${side * -6.5} 6.5) translate(-13 0) rotate(90 13 0)`}><InkHand grip="hold" part={part} /></g>;
  return <g><Soft id="p22s" />
    {hand(-1, "back")}{hand(1, "back")}
    <g transform={`translate(540 ${cy}) rotate(${rot})`}><Note w={700} h={500} open={op} fs={56} lines={["I'M GOING HOME.", "COME FIND ME.", "      - ROSE"]} /></g>
    {hand(-1, "front")}{hand(1, "front")}
    <PlaneCounter n={100} y={400} /></g>; };

// 23. he hurries down the hospital corridor on his crutch
const S23: React.FC<ShotP> = ({ t, u }) => { const GC = 1500, s = 1.1, x = 100 + 700 * u, gp = gait((700 * u) / s, { lean: 8 }) as InkPose, sw = 26 * sn(u * Math.PI * 6);
  const ca: V2 = [x - 14, GC - 228 * s], cb: V2 = [x - 60 + sw, GC], grip = L2(ca, cb, 0.38);
  return <g><Cam u={u} t={t} k={[[0, 260, 1100, 1.15], [1, 860, 1100, 1.15]]} bg={<Corridor G={GC} t={t} />}>
      <Crutch a={ca} b={cb} />
      <Ink id="p23e" x={x} y={GC} s={s} t={t} kit={EDDIE_OUT} pose={{ ...gp, tL: bt(x, GC, s, grip), tR: dr([60, -170], t, 1, 6) }} {...face(t, [[0, "determined"], [0.5 * 56, "happy"]], 1)} look={[7, -1]} gripL="fist" />
    </Cam></g>; };

// 24. the hospital gate, spring: Rose in her coat walks up; face to face, no glass; she holds out her hand and he takes it
const S24: React.FC<ShotP> = ({ t, u }) => { const GT = 1500, es = 1.1, ex = 380, walk = sm(0, 0.45, u), rx = 1080 - 460 * walk, rp = gait((walk * 460) / es, {}) as InkPose, meet = sm(0.48, 0.62, u);
  const M: V2 = [497 + 3 * sn(t * 0.05), 1278 + 3 * sn(t * 0.06)], ca: V2 = [ex - 14, GT - 228 * es], cb: V2 = [ex - 74, GT], grip = L2(ca, cb, 0.38);
  const eR = L2(dr([40, -160], t, 1, 3), bt(ex, GT, es, [M[0] - 8, M[1]]), meet), rR = L2(dr([30, -150], t, 2, 3), bt(rx, GT, es, [M[0] + 8, M[1] + 2], true), meet);
  return <g><Cam u={u} t={t} k={[[0, 600, 1100, 1.0], [1, 540, 1080, 1.12]]} bg={<Gate G={GT} t={t} />}>
      <Crutch a={ca} b={cb} />
      <Ink id="p24e" x={ex} y={GT} s={es} t={t} kit={EDDIE_OUT} pose={{ ...inkStand(t, 1, { lean: 4, tilt: 2 }), tR: eR, tL: bt(ex, GT, es, grip) }} {...face(t, [[0, "curious"], [0.3 * 112, "warm"], [0.7 * 112, "moved"]], 1)} look={[6, -1]} gripR={meet > 0.9 ? "fist" : "open"} gripL="fist" />
      <Ink id="p24r" x={rx} y={GT} s={es} t={t} flip kit={ROSE_COAT} headProp={RIBBON} pose={{ ...(walk < 1 ? rp : inkStand(t, 3)), tR: rR, tL: dr([20, -146], t, 3, 3) }} {...face(t, [[0, "warm"], [0.6 * 112, "moved"]], 3)} look={[-6, -1]} gripR={meet > 0.9 ? "fist" : "open"} />
    </Cam>
    <Line u={u} at={0.6} y={380} lines={["NO GLASS", "THIS TIME."]} /></g>; };

// 25-27. three old photos, a half bar each: the wedding under paper-plane confetti / a baby under a paper-plane mobile / their kids flying planes
const GP = 1290;
const PhotoCam: React.FC<{ u: number; t: number; children: React.ReactNode }> = ({ u, t, children }) => <Cam u={u} t={t} k={[[0, 540, 960, 1.0], [1, 540, 950, 1.05]]} hand={0.5}><Photo k={sm(0, 0.15, u)}>{children}</Photo></Cam>;
const S25: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={830} fill="#E9D8B8" /><path d="M300 1290 V 760 Q 540 560 780 760 V 1290" fill="#D9B07A" stroke="#8A6A4A" strokeWidth={8} /><rect x={110} y={GP} width={860} height={80} fill="#C49A6A" />
    <Ink id="p25e" x={420} y={GP} s={1.0} t={t} kit={EDDIE_SUIT} pose={{ ...inkStand(t, 1), tR: [60, -150], tL: [20, -140] }} {...face(t, [[0, "happy"]], 1)} look={[6, -1]} />
    <Ink id="p25r" x={660} y={GP} s={1.0} t={t} flip kit={BRIDE_ROSE} pose={{ ...inkStand(t, 3), tR: [70, -150], tL: [30, -140] }} {...face(t, [[0, "happy"]], 3)} look={[-6, -2]} headProp={VEIL} />
    {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${160 + ((i * 97) % 760)} ${500 + ((t * (1.2 + (i % 3) * 0.4) + i * 137) % 700)}) rotate(${20 + (i % 4) * 30 + 10 * sn(t * 0.05 + i)})`}><PaperPlane s={0.45} /></g>)}
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["SHE SAID YES."]} /></g>;
const S26: React.FC<ShotP> = ({ t, u }) => { const bR: V2 = [70, -196], bL: V2 = [44, -186], [bx, by] = handAt(660, GP, 1.0, [57, -194], true);
  return <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={830} fill="#E4D8C8" /><rect x={110} y={GP} width={860} height={80} fill="#B89878" />
    <path d="M540 460 V 560 M 470 560 H 610" stroke={ink} strokeWidth={4} />
    {[470, 540, 610].map((x, i) => <g key={x}><path d={`M${x} 560 V ${620 + i * 20}`} stroke={ink} strokeWidth={2} /><g transform={`translate(${x} ${630 + i * 20}) rotate(${8 * sn(t * 0.05 + i)})`}><PaperPlane s={0.6} /></g></g>)}
    <Ink id="p26e" x={400} y={GP} s={1.0} t={t} kit={EDDIE_OUT} pose={{ ...inkStand(t, 1), tR: [80, -330], tL: [20, -140] }} {...face(t, [[0, "happy"]], 1)} look={[6, -6]} gripR="point" />
    <Ink id="p26r" x={660} y={GP} s={1.0} t={t} flip kit={ROSE_COAT} pose={{ ...inkStand(t, 3, { tilt: 8 }), tR: bR, tL: bL }} {...face(t, [[0, "warm"]], 3)} look={[-6, 6]} gripR="open" gripL="open" headProp={RIBBON} />
    <g transform={`translate(${bx} ${by - 18})`}><Baby s={1.0} t={t} /></g>
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["A FAMILY."]} c={SH.amberHi} /></g>; };
const S27: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={830} fill="#CFE0C0" /><rect x={110} y={GP} width={860} height={80} fill="#9AB07A" />
    <Ink id="p27s" x={360} y={GP} s={1.05} t={t} kit={SON3} pose={{ ...inkStand(t, 4), tR: throwArm(0.5 + 0.5 * sm(0, 0.5, u)), tL: [20, -140] }} {...face(t, [[0, "happy"]], 4)} look={[6, -3]} gripR="open" />
    <Ink id="p27d" x={700} y={GP} s={1.0} t={t} flip kit={DAUGHTER3} pose={{ ...inkStand(t, 5), tR: [100, -200], tL: [20, -140] }} {...face(t, [[0, "happy"]], 5)} look={[-6, -5]} gripR="open" />
    <g transform={`translate(${520 + 80 * u} ${820 - 60 * u}) rotate(-10)`}><PaperPlane s={0.8} /></g>
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["THEIR KIDS."]} c={SH.amberHi} /></g>;

// 28. present, close on grandpa: "NINETY-NINE PLANES. SHE SENT ONE."
const S28: React.FC<ShotP> = ({ t, u }) => { const GH = 1480;
  return <g><Cam u={u} t={t} k={[[0, 700, 1020, 1.55], [1, 720, 990, 1.7]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={760} y={GH} s={1.4} />
      <Ink id="p28g" x={760} y={GH} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 4 + nod(u, t, 0.04, 0.9, 3), tR: dr([84, -116], t, 1, 3) })} {...face(t, [[0, "moved"], [0.5 * 112, "warm"]], 1)} talk={tk(u, t, 0.04, 0.85)} look={[-6, 1]} gripR="open" />
      <Armchair x={760} y={GH} s={1.4} front />
    </Cam>
    <Line u={u} at={0.03} y={380} lines={["NINETY-NINE PLANES.", "SHE SENT ONE."]} s={0.85} /></g>; };

// 29. close on the kid, plane 100 in his hand: "...WAIT. WHO WAS ROSE?"
const S29: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, wow = sm(0.1, 0.3, u), kR: V2 = dr([92, -236], t, 0, 3), lean = -4 * wow;
  return <g><Cam u={u} t={t} k={[[0, 360, 1040, 1.6], [1, 340, 1000, 1.75]]} bg={<Home G={GH} t={t} />}>
      <Ink id="p29k" x={300} y={GH} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean, tilt: -8 * wow }), tR: kR, tL: [60 + 30 * wow, -160 - 70 * wow] }} {...face(t, [[0, "curious"], [0.15 * 112, "shocked"], [0.55 * 112, "aha"]])} talk={tk(u, t, 0.15, 0.9)} look={[6, -2 - 3 * wow]} gripR="pinch" gripL={wow > 0.5 ? "open" : "rest"} hold={HP(0.9, 1.25, { old: 1, n: 100, rot: -foreAng(kR, lean) + 4 * sn(t * 0.06) })} />
    </Cam>
    <Line u={u} at={0.12} y={420} lines={["...WAIT.", "WHO WAS ROSE?"]} s={1.05} c={SH.amberHi} /></g>; };

// 30. the door swings open: GRANDMA ROSE, a tin box held in both hands: "YOU STILL HAVE MY PLANE?"
const GM_HR: V2 = [86, -196], GM_HL: V2 = [70, -170];
const S30: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, walk = sm(0.1, 1, u), x = -250 + 330 * walk, gp = gait((walk * 330) / 1.25, { lean: 8 }) as InkPose, tR = dr(GM_HR, t, 1, 2), tL = dr(GM_HL, t, 2, 2);
  const [bx, by] = handAt(x, GH, 1.25, [78, -184]);
  return <g><Cam u={u} t={t} k={[[0, -140, 1100, 1.2], [1, 20, 1100, 1.15]]} bg={<g><Home G={GH} t={t} /><Doorway x={-380} G={GH} open={0.25 + 0.75 * sm(0, 0.14, u)} /></g>}>
      <Ink id="p30m" x={x} y={GH} s={1.25} t={t} kit={GRANDMA} headProp={OLD_LINES} pose={{ ...(u > 0.1 ? gp : inkStand(t, 3, { lean: 8 })), lean: 8, tilt: 2 + nod(u, t, 0.1, 0.7, 3), tR, tL }} {...face(t, [[0, "warm"], [0.6 * 168, "moved"]], 3)} talk={tk(u, t, 0.1, 0.72)} look={[6, -1]} gripR="fist" gripL="fist" />
      <g transform={`translate(${bx + 10} ${by - 30})`}><Tin s={0.7} t={t} /></g>
    </Cam>
    <NameTag x={300} y={660} label="GRANDMA ROSE" o={tag(u, 0.06)} s={1.1} />
    <Line u={u} at={0.08} y={360} lines={["YOU STILL HAVE", "MY PLANE?"]} /></g>; };

// 31. insert: the lid comes off. Inside, ALL the planes, every wing numbered
const S31: React.FC<ShotP> = ({ t, u }) => <g><rect x={-100} y={-100} width={1300} height={2200} fill="#2A2230" /><g transform="translate(540 1000)"><Glow id="p31g" r={800} c={SH.lamp} o={0.5} /></g>
    <g transform={`translate(540 ${1080 + 4 * sn(t * 0.05)})`}><Tin s={3.4} open={sm(0.05, 0.4, u)} t={t} /></g></g>;

// 32. Grandpa reaches in and lifts out plane No. 1; she watches him; the kid is moved: "I KEPT ALL 99."
const S32: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, d = 168, MX = 1010, TX = 700, sB = 1.4, reach = sm(0.05, 0.3, u), lift = sm(0.34, 0.6, u);
  const box: V2 = [928, 1196 + 2 * sn(t * 0.05)], hL: V2 = [box[0] - 20, box[1] + 76], hR: V2 = [box[0] + 76, box[1] + 30];
  const pick: V2 = [box[0] - 40, box[1] - 26], up: V2 = [box[0] - 120, box[1] - 46], gHand = lift > 0 ? L2(pick, up, lift) : pick, gR = L2(dr([70, -118], t, 1, 2), bt(TX, GH, sB, gHand), reach);
  const kR: V2 = dr([92, -232], t, 0, 3), lean = 10 + 6 * reach * (1 - lift);
  return <g><Cam u={u} t={t} k={[[0, 800, 1080, 1.2], [1, 720, 1060, 1.1]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={TX} y={GH} s={sB} />
      <Ink id="p32g" x={TX} y={GH} s={sB} t={t} kit={GRANDPA} pose={SEAT(t, { lean, tilt: 6 + nod(u, t, 0.5, 0.75, 2), tR: gR, tL: [62, -112] })} {...face(t, [[0, "warm"], [0.5 * d, "moved"]], 1)} look={[6, -2 - 3 * lift]} gripR={reach > 0.9 ? "pinch" : "open"} hold={reach > 0.9 ? HP(0.6, sB, { old: 1, n: 1, rot: -foreAng(gR, lean, -43) - 10 }) : undefined} />
      <Armchair x={TX} y={GH} s={sB} front />
      <Ink id="p32m" x={MX} y={GH} s={sB} t={t} flip kit={GRANDMA} headProp={OLD_LINES} pose={{ ...inkStand(t, 3, { lean: 4, tilt: 8 + nod(u, t, 0.2, 0.6, 2) }), tR: bt(MX, GH, sB, hR, true), tL: bt(MX, GH, sB, hL, true) }} {...face(t, [[0, "warm"], [0.4 * d, "moved"]], 3)} talk={tk(u, t, 0.15, 0.55)} look={[-6, 5]} gripR="fist" gripL="fist" />
      <g transform={`translate(${box[0]} ${box[1]})`}><Tin s={0.8} open={1} t={t} /></g>
      <Ink id="p32k" x={260} y={GH} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1), tR: kR, tL: [70, -190] }} {...face(t, [[0, "shocked"], [0.4 * d, "moved"]])} look={[6, -2]} gripR="pinch" gripL="open" hold={HP(0.9, 1.25, { old: 1, n: 100, rot: -foreAng(kR) })} />
    </Cam>
    <Line u={u} at={0.1} y={360} lines={["I KEPT ALL 99."]} c={SH.amberHi} /></g>; };

// 33. end: the kid holds up a fresh plane (frame-0 framing) and throws it at the camera; then the loop
const S33: React.FC<ShotP> = ({ t, u }) => { const th = sm(0.4, 0.52, u), kR: V2 = u < 0.4 ? [76 + 3 * sn(t * 0.06), -264 + 3 * sn(t * 0.07)] : L2(L2([76, -264], [70, -290], sm(0.4, 0.46, u)), [150, -360], sm(0.46, 0.52, u)),
    [hx, hy] = handAt(340, 2360, 3.6, kR), fl = sm(0.5, 0.85, u), held = u < 0.5, lean = -3 + 2 * sn(t * 0.05) + 6 * th;
  return <g><Cam u={u} t={t} k={[[0, 500, 920, 1.1], [1, 470, 900, 1.0]]} bg={<Home G={1480} t={t} lamp={0.9} />}>
    <Ink id="p33m" x={740} y={1480} s={1.35} t={t} flip kit={GRANDMA} headProp={OLD_LINES} pose={{ ...inkStand(t, 3, { lean: 4 }), tR: dr([40, -150], t, 2, 3) }} {...face(t, [[0, "warm"]], 3)} look={[-6, 2]} />
    <Ink id="p33g" x={900} y={1480} s={1.35} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: 6 }), tR: bt(900, 1480, 1.35, [790 + 3 * sn(t * 0.05), 1150], true), tL: dr([30, -150], t, 1, 3) }} {...face(t, [[0, "warm"]], 1)} look={[-6, 2]} gripR="open" />
    <g transform={`translate(${hx + 120} ${hy + 60})`}><Glow id="p33gl" r={460} /></g>
    <Ink id="p33k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean, tilt: 3 }), tR: kR }} {...face(t, [[0, "warm"], [0.5 * 168, "moved"]])} look={[6, 2 - 6 * fl]} gripR={held ? "pinch" : "open"} shadow={false} hold={held ? HP(2.2, 3.6, { rot: -foreAng(kR, lean) - 6 }) : undefined} />
    {!held && fl < 1 && <g transform={`translate(${hx + 40 + 300 * fl} ${hy - 80 - 700 * fl}) rotate(${-20 - 10 * fl}) scale(${1 + 2.5 * fl})`}><PaperPlane s={2.2} /></g>}
  </Cam>
  <Line u={u} at={0.05} out={0.5} y={300} lines={["99 PLANES."]} />
  <Line u={u} at={0.5} y={300} lines={["ONE ANSWER."]} c={SH.amberHi} /></g>; };

export const PLANE_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33];
export const PLANE_LINES = ["GRANDPA... WHY IS THERE WRITING INSIDE?", "THAT'S PLANE NUMBER 100. / ...THE ONLY ONE THAT CAME BACK.", "NO VISITORS. (1955)", "(insert: HI. I'M EDDIE., folded)", "(the throw: 1)",
  "(her card: I'M ROSE.)", "KNOCK KNOCK. / WHO'S THERE? (2, 3)", "(the dog plane: 4)", "FAVOURITE COLOUR? / BLUE (5-7)", "(autumn: 12)", "(winter, her palm on the glass: 47)", "ROSE? (spring, 99)",
  "(quiet: the nurse closes the blind)", "(insert: he writes 100)", "(rain on her sill)", "(days pass)", "(night: asleep)", "(dawn)", "(the blind snaps up)",
  "(drop: her plane loops across)", "(the catch: 100)", "I'M GOING HOME. COME FIND ME.", "(the corridor, on his crutch)", "NO GLASS THIS TIME.", "SHE SAID YES.", "A FAMILY.", "THEIR KIDS.",
  "NINETY-NINE PLANES. SHE SENT ONE.", "...WAIT. WHO WAS ROSE?", "YOU STILL HAVE MY PLANE?", "(insert: the tin full of planes)", "I KEPT ALL 99.", "99 PLANES. / ONE ANSWER."];
const DROP_I = 19;
export const pulseAt = (i: number, t: number) => { const g = STARTS[i] + t / FPS, q = (g % BEAT) / BEAT, quiet = i >= 12 && i < DROP_I;
  return quiet ? 0 : (i >= DROP_I ? 0.016 : 0.008) * Math.exp(-q * 7); };
export const PlaneSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = PLANE_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} g={STARTS[i] + t / FPS} /></svg></PulseCtx.Provider>; };
export { DUR_S, STARTS };

// shared with later Shorts (lunch.tsx)
export { foreAng, Pencil, Soft, L2, bt };
