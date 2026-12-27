// Grampsake Short #3 "He sent 99 paper planes. She sent ONE." (script: videos/2026-12-28-gs-paper-plane/script.md).
// 17 shots on the same ELECTROSOULS grid as Short #2 (skate-beat.ts: build 0-15.0 s, quiet 15.0-24.4 s, drop 24.375 s).
// Shot props: t = frames into the shot, d = shot length (frames), u = t / d.
import React from "react";
import type { InkExpr, InkPose } from "../stick/ink";
import { Ink, INKC, InkHand, inkStand } from "../stick/ink";
import { gait } from "../stick/motion";
import { WDefs } from "../stick/ink-world";
import { dr, face, handAt, nod, SEAT, tag, tk } from "./life";
import { Glow, GRANDMA, GRANDPA, KID, NameTag, SH } from "./kit";
import { DUR_S, FPS, STARTS, BEAT } from "./skate-beat";
import { Armchair, Cam, cl, Flash, Home, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Doorway, Photo } from "./skate-sets";
import { Bed, BRIDE_ROSE, Courtyard, Crutch, DAUGHTER3, EDDIE, EDDIE_OUT, EDDIE_SUIT, EddieWing, flight, Gate, Note, NURSE, NURSE_CAP, OLD_LINES, PaperPlane, PlaneCounter, RIBBON, ROSE, ROSE_COAT, RoseWing, SON3, Tin, VEIL, Ward } from "./plane-sets";

export type ShotP = { t: number; d: number; u: number };
const ink = INKC.ink, sn = Math.sin;
const g0 = (i: number, t: number) => STARTS[i] + t / FPS;
const bt = (x: number, y: number, s: number, w: V2, flip?: boolean): V2 => [((flip ? -1 : 1) * (w[0] - x)) / s - 6, (w[1] - y) / s + 4];
const L2 = (a: V2, b: V2, k: number): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

// ---------- courtyard layout ----------
const G = 1500, EX = 175, EY = 1340, ES = 0.9, RX = 930, RY = 1270, RS = 0.85;
// a throw, body space (works flipped too): hold at the chest -> pull back -> snap forward over the sill (release at q = 0.5)
const HOLD: V2 = [80, -236], BACK: V2 = [52, -226], REL: V2 = [114, -270];
const throwArm = (q: number): V2 => (q < 0.3 ? L2(HOLD, BACK, sm(0, 0.3, q)) : q < 0.5 ? L2(BACK, REL, sm(0.3, 0.5, q)) : L2(REL, HOLD, sm(0.6, 1, q)));
const E_REL = handAt(EX, EY, ES, REL), R_TAP: V2 = [852, 950];
// a plane thrown by Eddie at time r (seconds) that flies for dur s to Rose's glass, taps it and drops onto her sill
const Flyer: React.FC<{ g: number; r: number; dur?: number; n?: number; c?: V2 }> = ({ g, r, dur = 0.8, n, c = [560, 820] }) => { const f = (g - r) / dur;
  if (f < 0 || f > 1.45) return null;
  if (f <= 1) { const [x, y, a] = flight(f, E_REL, c, R_TAP); return <g transform={`translate(${x} ${y}) rotate(${a})`}><PaperPlane s={0.55} n={n} /></g>; }
  const k = sm(1, 1.45, f); return <g transform={`translate(${R_TAP[0] + 30 * k} ${R_TAP[1] + 140 * k * k}) rotate(${40 * k + 8 * sn(k * 9)})`}><PaperPlane s={0.55} n={n} /></g>; };
const landed = (g: number, times: number[], dur = 0.8) => times.filter((r) => g >= r + dur * 1.45).length;
const tapPop = (g: number, times: number[], dur = 0.8) => times.reduce((a, r) => { const q = g - (r + dur); return q >= 0 ? Math.max(a, Math.exp(-q * 9)) : a; }, 0);
// Eddie at his window (open lower sash), throwing on a cycle
const EddieAt: React.FC<{ t: number; arm: V2; plane?: boolean; keys: [number, InkExpr][]; lean?: number; talk?: number; look?: V2; tL?: V2 }> = ({ t, arm, plane, keys, lean = 4, talk = 0, look = [6, -2], tL }) => { const [hx, hy] = handAt(EX, EY, ES, arm);
  return <g><Ink id="ed" x={EX} y={EY} s={ES} t={t} kit={EDDIE} pose={{ ...inkStand(t, 1, { lean, tilt: 2 }), tR: arm, tL: tL ?? dr([60, -200], t, 2, 3) }} {...face(t, keys, 1)} talk={talk} look={look} gripR="pinch" shadow={false} />
    {plane && <g transform={`translate(${hx + 6} ${hy - 4}) rotate(-8)`}><PaperPlane s={0.55} /></g>}</g>; };
const RoseAt: React.FC<{ t: number; keys: [number, InkExpr][]; tR?: V2; tL?: V2; look?: V2; talk?: number; lean?: number }> = ({ t, keys, tR, tL, look = [-6, -1], talk = 0, lean = 3 }) =>
  <Ink id="ro" x={RX} y={RY} s={RS} t={t} flip kit={ROSE} pose={{ ...inkStand(t, 3, { lean, tilt: 4 }), tR: tR ?? dr([40, -150], t, 1, 3), tL: tL ?? dr([20, -150], t, 2, 3) }} {...face(t, keys, 3)} talk={talk} look={look} gripR="open" headProp={RIBBON} shadow={false} />;

// 1. close: the kid holds a yellowed paper plane, half unfolded, pencil writing inside (0-1.9 s)
const S1: React.FC<ShotP> = ({ t, u }) => { const kR: V2 = [110 + 3 * sn(t * 0.06), -320 - 14 * sm(0, 0.5, u) + 3 * sn(t * 0.07)], [hx, hy] = handAt(340, 2360, 3.6, kR);
  return <g><Cam u={u} t={t} k={[[0, 470, 900, 1.0], [1, 500, 920, 1.1]]} bg={<Home G={1480} t={t} lamp={0.8} />}>
    <g transform={`translate(${hx + 120} ${hy + 120})`}><Glow id="p1g" r={460} /></g>
    <Ink id="p1k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: -3 + 2 * sn(t * 0.05), tilt: 3 + nod(u, t, 0.06, 0.8, 2) }), tR: kR }} {...face(t, [[0, "curious"]])} talk={tk(u, t, 0.05, 0.85)} look={[6, 3]} gripR="pinch" shadow={false} />
    <g transform={`translate(${hx + 150} ${hy + 40}) rotate(${-8 + 3 * sn(t * 0.05)})`}><Note w={330} h={240} open={0.62 + 0.06 * sn(t * 0.04)} old={1} scrib lines={["No. 100"]} fs={30} /></g>
  </Cam>
  <NameTag x={330} y={470} label="KID" o={tag(u)} s={1.2} />
  <Line u={u} at={0.02} y={290} lines={["GRANDPA... WHY IS THERE", "WRITING INSIDE?"]} s={0.85} /></g>; };

// 2. grandpa takes the plane and smooths a wing on his knee; on the second line he looks up (1.9-4.7 s)
const S2: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, up = sm(0.52, 0.7, u), sm2 = 14 * sn(t * 0.12) * (1 - up);
  const tR: V2 = [86, -150], tL: V2 = [60 + sm2, -156], [nx, ny] = handAt(700, GH, 1.5, tR, true);
  return <g><Cam u={u} t={t} k={[[0, 700, 1080, 1.35], [0.5, 690, 1060, 1.45], [1, 690, 1000, 1.62]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={700} y={GH} s={1.5} />
      <Ink id="p2g" x={700} y={GH} s={1.5} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 14 - 12 * up + nod(u, t, 0.06, 0.45, 2) + nod(u, t, 0.55, 0.95, 2), lean: 14 - 6 * up, tR, tL })}
        {...face(t, [[0, "moved"], [0.55 * 168, "warm"]], 1)} talk={tk(u, t, 0.06, 0.42) + tk(u, t, 0.56, 0.92)} look={[-4, 8 - 10 * up]} gripR="pinch" gripL="open" />
      <g transform={`translate(${nx - 70} ${ny + 6}) rotate(6)`}><Note w={240} h={170} open={0.75} old={1} scrib fs={22} lines={["No. 100"]} /></g>
      <Armchair x={700} y={GH} s={1.5} front />
    </Cam>
    <NameTag x={760} y={560} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.05} out={0.48} y={330} lines={["THAT'S PLANE", "NUMBER 100."]} />
    <Line u={u} at={0.54} y={330} lines={["...THE ONLY ONE", "THAT CAME BACK."]} c={SH.amberHi} /></g>; };

// 3. HARD CUT, 1955: Eddie in his iron bed, looking out; across the courtyard a girl behind glass: NO VISITORS (4.7-6.6 s)
const roseView = (t: number, o: { blind?: number; rose?: boolean; nurse?: number; lit?: number; season?: number; dark?: number; roseKeys?: [number, InkExpr][] } = {}) =>
  <g transform="translate(812 850) scale(0.95) translate(-930 -910)"><Courtyard G={G} t={t} season={o.season ?? 3} dark={o.dark} />
    <RoseWing t={t} G={G} blind={o.blind} lit={o.lit} inside={<g>{o.rose !== false && <RoseAt t={t} keys={o.roseKeys ?? [[0, "sad"]]} />}
      {o.nurse !== undefined && <Ink id="nu" x={960} y={1300} s={0.85} t={t} flip kit={NURSE} headProp={NURSE_CAP} pose={{ ...inkStand(t, 4), tR: bt(960, 1300, 0.85, [930, 730 + 360 * o.nurse], true), tL: dr([20, -150], t, 2, 3) }} {...face(t, [[0, "sad"]], 4)} look={[-6, -3]} gripR="fist" shadow={false} />}</g>} /></g>;
const S3: React.FC<ShotP> = ({ t, u }) => { const GW = 1560;
  return <g><Cam u={u} t={t} k={[[0, 520, 1060, 1.0], [1, 680, 900, 1.35]]} bg={<Ward G={GW} t={t} view={roseView(t, { season: 0, roseKeys: [[0, "sad"]] })} />}>
      <Bed x={300} G={GW} s={1.1} /><Bed x={300} G={GW} s={1.1} front />
      <Ink id="p3e" x={330} y={1515} s={1.2} t={t} kit={EDDIE} pose={SEAT(t, { lean: 8 + 3 * sn(t * 0.05), tilt: -4, tR: dr([80, -128], t, 1, 3), tL: dr([70, -122], t, 2, 3), footR: [70, 6], footL: [56, 4] })} {...face(t, [[0, "sad"], [0.5 * 112, "curious"]], 1)} look={[7, -4]} shadow={false} />
    </Cam>
    <NameTag x={280} y={700} label="EDDIE, 1955" o={tag(u, 0.02)} s={1.1} />
    <Line u={u} at={0.3} y={380} lines={["NO VISITORS."]} s={1.1} /></g>; };

// 4. he writes "HI. I'M EDDIE.", folds it, throws: the plane crosses the courtyard and taps her glass; she smiles. 1 (6.6-8.4 s)
const S4: React.FC<ShotP> = ({ t, u }) => { const g = g0(3, t), r = STARTS[3] + 0.5 * DUR_S[3], q = sm(0.36, 0.62, u) * 0.5 + (u > 0.62 ? sm(0.62, 0.8, u) * 0.5 : 0), fold = sm(0.24, 0.36, u);
  const arm: V2 = u < 0.36 ? [86, -240] : throwArm(q), tL: V2 = u < 0.36 ? [66, -236] : dr([60, -200], t, 2, 3), [nx, ny] = handAt(EX, EY, ES, [76, -238]), tap = g >= r + 0.8;
  return <g><Cam u={u} t={t} k={[[0, 250, 1060, 1.9], [0.34, 270, 1050, 1.7], [0.62, 560, 980, 1.1], [1, 840, 980, 1.5]]} bg={<Courtyard G={G} t={t} season={0} />}>
      <RoseWing t={t} G={G} inside={<RoseAt t={t} keys={[[0, "sad"], [0.8 * 112, "warm"]]} look={tap ? [-7, 0] : [-6, -1]} />} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={arm} tL={tL} plane={u >= 0.36 && g < r} keys={[[0, "determined"], [0.5 * 112, "curious"]]} />} />
      {u < 0.36 && <g transform={`translate(${nx + 4} ${ny - 4}) rotate(-4)`}><Note w={170} h={120} open={1 - fold} fs={20} lines={["HI.", "I'M EDDIE."]} /></g>}
      <Flyer g={g} r={r} n={1} />
    </Cam>
    <PlaneCounter n={tap ? 1 : 0} pop={tapPop(g, [r])} /></g>; };

// 5. one plane per beat: 2..7 (a joke, a dog, "FAVOURITE COLOUR?"); she answers with paper on the glass: BLUE (8.4-11.25 s)
const T5 = [0, 1, 2, 3, 4, 5].map((k) => STARTS[4] - 0.42 + k * BEAT + 0.5 * BEAT);
const S5: React.FC<ShotP> = ({ t, u }) => { const g = g0(4, t), q = (((g - (STARTS[4] - 0.42)) / BEAT) % 1 + 1) % 1, done = g > T5[5] + 0.3, n = 1 + landed(g, T5, 0.8) + (tapPop(g, T5) > 0 ? 0 : 0);
  const taps = T5.filter((r) => g >= r + 0.8).length, card = sm(0.66, 0.74, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.02], [1, 560, 950, 1.08]]} bg={<Courtyard G={G} t={t} season={0} />}>
      <RoseWing t={t} G={G} sill={1 + landed(g, T5)} card={card} cardText="BLUE" inside={<RoseAt t={t} keys={[[0, "warm"], [0.4 * 168, "happy"], [0.7 * 168, "warm"]]} tR={card > 0 ? L2(dr([40, -150], t, 1, 3), [96, -232], card) : undefined} tL={card > 0 ? L2([20, -150], [80, -226], card) : undefined} />} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={done ? dr(HOLD, t, 1, 3) : throwArm(q)} plane={!done && q < 0.5} keys={[[0, "warm"], [0.7 * 168, "happy"]]} lean={4 + 3 * sn(t * 0.1)} />} />
      {T5.map((r, k) => <Flyer key={k} g={g} r={r} n={k + 2} c={[560, 800 - 30 * (k % 3)]} />)}
    </Cam>
    <PlaneCounter n={1 + taps} pop={tapPop(g, T5)} />
    <Line u={u} at={0.36} out={0.66} x={360} y={330} lines={["FAVOURITE", "COLOUR?"]} s={0.85} /></g>; };

// 6. the seasons turn while the count climbs: 12 (autumn) . 47 (winter) . 99 (spring); her sill is full of planes (11.25-13.1 s)
const S6: React.FC<ShotP> = ({ t, u }) => { const g = g0(5, t), ph = u < 0.33 ? 0 : u < 0.66 ? 1 : 2, season = 1 + ph, n = [12, 47, 99][ph], pop = Math.exp(-(u - [0, 0.33, 0.66][ph]) * 30);
  const q = (((g - STARTS[5]) / (BEAT * 1.4)) % 1 + 1) % 1, rs = [0, 1, 2, 3].map((k) => STARTS[5] - 0.3 + k * BEAT * 1.4 + 0.7 * BEAT);
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.0], [1, 540, 940, 1.06]]} bg={<Courtyard G={G} t={t} season={season} />}>
      <RoseWing t={t} G={G} sill={9} inside={<RoseAt t={t} keys={[[0, "warm"], [0.5 * 112, "happy"]]} lean={2 + 2 * sn(t * 0.1)} />} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={throwArm(q)} plane={q < 0.5} keys={[[0, "happy"], [0.6 * 112, "warm"]]} />} />
      {rs.map((r, k) => <Flyer key={k} g={g} r={r} c={[560, 790 + 20 * (k % 2)]} />)}
    </Cam>
    <Flash k={0.5 * (Math.exp(-Math.abs(u - 0.33) * 60) + Math.exp(-Math.abs(u - 0.66) * 60))} />
    <PlaneCounter n={n} pop={pop} /></g>; };

// 7. plane 99 lands on her sill. Her window stays empty. "ROSE?" (13.1-15.0 s)
const S7: React.FC<ShotP> = ({ t, u }) => { const g = g0(6, t), r = STARTS[6] - 0.2, land = g >= r + 0.8 * 1.45;
  return <g><Cam u={u} t={t} k={[[0, 600, 960, 1.15], [1, 860, 940, 1.7]]} bg={<Courtyard G={G} t={t} season={3} />}>
      <RoseWing t={t} G={G} sill={land ? 9 : 8} lit={0.3} />
      <EddieWing t={t} G={G} open={1} inside={<EddieAt t={t} arm={dr([96, -250], t, 1, 3)} keys={[[0, "curious"], [0.45 * 112, "worried"]]} talk={tk(u, t, 0.5, 0.85)} lean={8} />} />
      <Flyer g={g} r={r} n={99} />
    </Cam>
    <PlaneCounter n={99} o={0.5} />
    <Line u={u} at={0.5} y={380} lines={["ROSE?"]} who="EDDIE" s={1.1} /></g>; };

// 8. SILENCE. Through his window: a nurse pulls her blind down. Eddie stands at the glass with plane 100 (15.0-17.8 s)
const S8: React.FC<ShotP> = ({ t, u }) => { const GW = 1560, b = sm(0.2, 0.75, u), [hx, hy] = handAt(470, GW, 1.3, [74, -232]);
  return <g><Cam u={u} t={t} k={[[0, 640, 980, 1.05], [1, 700, 900, 1.3]]} bg={<Ward G={GW} t={t} view={roseView(t, { rose: false, nurse: b, blind: b, lit: 0.6 })} />}>
      <Ink id="p8e" x={470} y={GW} s={1.3} t={t} kit={EDDIE} pose={{ ...inkStand(t, 1, { lean: 6, tilt: -4 - 4 * b }), tR: [74, -232], tL: [60, -226] }} {...face(t, [[0, "worried"], [0.55 * 168, "sad"]], 1)} look={[7, -3]} gripR="pinch" gripL="pinch" />
      <g transform={`translate(${hx + 8} ${hy}) rotate(-6)`}><PaperPlane s={0.9} n={100} /></g>
    </Cam>
    <PlaneCounter n={99} o={0.4} /></g>; };

// 9. days pass: rain on the glass, night, day, night; the calendar flips; her blind stays down; plane 100 stays in his hands (17.8-22.5 s)
const S9: React.FC<ShotP> = ({ t, u }) => { const GW = 1560, night = 0.5 - 0.5 * Math.cos(2 * Math.PI * 2.5 * u), page = Math.floor(u * 5.99) * 3, droop = night;
  const [hx, hy] = handAt(330, 1515, 1.2, [76, -150]);
  return <g><Cam u={u} t={t} k={[[0, 560, 1080, 1.1], [1, 560, 1060, 1.18]]} bg={<Ward G={GW} t={t} view={roseView(t, { rose: false, blind: 1, lit: 0.2, dark: 0.3 * night })} rain={1} dark={night} page={page} />}>
      <Bed x={300} G={GW} s={1.1} /><Bed x={300} G={GW} s={1.1} front />
      <Ink id="p9e" x={330} y={1515} s={1.2} t={t} kit={EDDIE} pose={SEAT(t, { lean: 10 + 10 * droop, tilt: -8 * droop + 4 * (1 - droop), tR: [76, -150], tL: [62, -146], footR: [70, 6], footL: [56, 4] })} {...face(t, [[0, "sad"], [0.5 * 281, "worried"], [0.8 * 281, "sad"]], 1)} look={[7, -4 + 8 * droop]} gripR="pinch" gripL="pinch" shadow={false} />
      <g transform={`translate(${hx + 8} ${hy}) rotate(-4)`}><PaperPlane s={0.85} n={100} /></g>
    </Cam>
    <PlaneCounter n={99} o={0.3} /></g>; };

// 10. close on her window: the blind SNAPS up; Rose, pale but smiling, puts her hands on the sash (22.5-24.4 s)
const S10: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.22, 0.3, u), bl = Math.max(0, (1 - up) + 0.06 * Math.exp(-(u - 0.3) * 30) * (u > 0.3 ? sn((u - 0.3) * 80) : 0)), push = sm(0.62, 1, u), lowTop = 910 - 190 * push * 0.4;
  const hR: V2 = [905, lowTop + 178], hL: V2 = [965, lowTop + 180];
  return <g><Cam u={u} t={t} k={[[0, 930, 920, 2.0], [1, 930, 900, 2.25]]} bg={<Courtyard G={G} t={t} season={3} />}>
      <RoseWing t={t} G={G} sill={9} blind={bl} open={push * 0.4} inside={<RoseAt t={t} keys={[[0, "calm"], [0.32 * 112, "warm"], [0.6 * 112, "happy"]]} tR={push > 0 ? L2([40, -150], bt(RX, RY, RS, hR, true), sm(0.55, 0.65, u)) : undefined} tL={push > 0 ? L2([20, -150], bt(RX, RY, RS, hL, true), sm(0.55, 0.65, u)) : undefined} look={[-7, 0]} />} />
    </Cam></g>; };

// 11. DROP: she throws it. The plane rides the wind across the courtyard, loops, and Eddie leans out and catches it: 100.
// Inside: "I'M GOING HOME. COME FIND ME." (24.4-29.1 s)
const S11: React.FC<ShotP> = ({ t, u }) => { const g = g0(10, t), eOpen = sm(0.03, 0.14, u), rq = sm(0.06, 0.18, u), f = sm(0.18, 0.6, u), caught = u >= 0.6, ins = sm(0.62, 0.66, u);
  const R0 = handAt(RX, RY, RS, REL, true), EC = handAt(EX, EY, ES, [118, -258]), pos = (k: number): V2 => { const [x, y] = flight(k, R0, [540, 760], EC, 0), lp = sm(0.3, 0.65, k), ph = 2 * Math.PI * lp, rr = 95 * Math.sin(Math.PI * Math.min(1, lp * 1.0001));
    return [x + (lp > 0 && lp < 1 ? -rr * 0 + 95 * Math.sin(ph) : 0), y - (lp > 0 && lp < 1 ? 95 * (1 - Math.cos(ph)) : 0)]; };
  const p = pos(f), p2 = pos(Math.min(1, f + 0.01)), p1 = pos(Math.max(0, f - 0.01)), ang = (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;
  const rArm: V2 = u < 0.06 ? [80, -236] : u < 0.18 ? throwArm(0.3 + rq * 0.3) : L2(REL, [60, -210], sm(0.2, 0.4, u));
  const eArm: V2 = u < 0.14 ? L2([60, -200], [96, -170], eOpen) : L2([96, -170], [118, -258], sm(0.4, 0.58, u));
  const cam: [number, number, number, number][] = [[0, 850, 960, 1.35], [0.18, 820, 940, 1.2], [0.35, 560, 880, 1.0], [0.55, 330, 1040, 1.3], [0.62, 300, 1060, 1.55]];
  return <g>{ins < 1 && <Cam u={u} t={t} k={cam} bg={<Courtyard G={G} t={t} season={3} />}>
      <RoseWing t={t} G={G} sill={9} open={0.4 + 0.6 * sm(0, 0.06, u)} inside={<RoseAt t={t} keys={[[0, "warm"], [0.2 * 281, "happy"]]} tR={rArm} look={[-7, -1]} />} />
      <EddieWing t={t} G={G} open={eOpen} inside={<EddieAt t={t} arm={eArm} keys={[[0, "shocked"], [0.3 * 281, "aha"], [0.58 * 281, "happy"]]} lean={4 + 16 * sm(0.4, 0.58, u)} look={[6, -4]} />} />
      {u < 0.18 && <g transform={`translate(${handAt(RX, RY, RS, rArm, true)[0] - 6} ${handAt(RX, RY, RS, rArm, true)[1] - 4}) rotate(188)`}><PaperPlane s={0.55} /></g>}
      {u >= 0.18 && !caught && <g transform={`translate(${p[0]} ${p[1]}) rotate(${ang})`}><PaperPlane s={0.6} /></g>}
      {caught && <g transform={`translate(${EC[0] + 4} ${EC[1] - 4}) rotate(186)`}><PaperPlane s={0.6} /></g>}
    </Cam>}
    {ins > 0 && <g opacity={ins}>
      <rect x={-100} y={-100} width={1300} height={2200} fill="#9AB098" /><g transform="translate(540 900)"><Glow id="p11g" r={900} c="#FFF6DC" o={0.6} /></g>
      {(() => { const hw = 350 * (0.35 + 0.65 * sm(0.64, 0.8, u)), HS = 6.5, rot = -2 + sn(t * 0.04), cy = 960 + 6 * sn(t * 0.05);
        const hand = (side: number, part: "back" | "front") => <g transform={`translate(540 ${cy}) rotate(${rot}) translate(${side * (hw - 6)} 70) scale(${side * -HS} ${HS}) translate(-13 0) rotate(90 13 0)`}><InkHand grip="hold" part={part} /></g>;
        return <g>{hand(-1, "back")}{hand(1, "back")}
          <g transform={`translate(540 ${cy}) rotate(${rot})`}><Note w={700} h={500} open={sm(0.64, 0.8, u)} fs={56} lines={["I'M GOING HOME.", "COME FIND ME.", "      - ROSE"]} /></g>
          {hand(-1, "front")}{hand(1, "front")}</g>; })()}
    </g>}
    <PlaneCounter n={caught ? 100 : 99} pop={caught ? Math.exp(-(u - 0.6) * 30) : 0} y={ins > 0.5 ? 400 : 470} /></g>; };

// 12. the hospital gate, spring: Eddie on a crutch, Rose in her coat walks up; face to face, she holds out her hand and he takes it (29.1-31.9 s)
const S12: React.FC<ShotP> = ({ t, u }) => { const GT = 1500, es = 1.1, ex = 380, walk = sm(0, 0.45, u), rx = 1080 - 460 * walk, rp = gait(walk * 460 / es, {}) as InkPose, meet = sm(0.48, 0.62, u);
  const M: V2 = [497 + 3 * sn(t * 0.05), 1278 + 3 * sn(t * 0.06)], ca: V2 = [ex - 14, GT - 228 * es], cb: V2 = [ex - 74, GT], grip = L2(ca, cb, 0.38);
  const eR = L2(dr([40, -160], t, 1, 3), bt(ex, GT, es, [M[0] - 8, M[1]]), meet), rR = L2(dr([30, -150], t, 2, 3), bt(rx, GT, es, [M[0] + 8, M[1] + 2], true), meet);
  return <g><Cam u={u} t={t} k={[[0, 600, 1100, 1.0], [1, 540, 1080, 1.12]]} bg={<Gate G={GT} t={t} />}>
      <Crutch a={ca} b={cb} />
      <Ink id="p12e" x={ex} y={GT} s={es} t={t} kit={EDDIE_OUT} pose={{ ...inkStand(t, 1, { lean: 4, tilt: 2 }), tR: eR, tL: bt(ex, GT, es, grip) }} {...face(t, [[0, "curious"], [0.3 * 168, "warm"], [0.7 * 168, "moved"]], 1)} look={[6, -1]} gripR={meet > 0.9 ? "fist" : "open"} gripL="fist" />
      <Ink id="p12r" x={rx} y={GT} s={es} t={t} flip kit={ROSE_COAT} headProp={RIBBON} pose={{ ...(walk < 1 ? rp : inkStand(t, 3)), tR: rR, tL: dr([20, -146], t, 3, 3) }} {...face(t, [[0, "warm"], [0.6 * 168, "moved"]], 3)} look={[-6, -1]} gripR={meet > 0.9 ? "fist" : "open"} />
    </Cam>
    <Line u={u} at={0.62} y={380} lines={["NO GLASS", "THIS TIME."]} /></g>; };

// 13. two old photos: their wedding under paper-plane confetti / their kids flying planes in the garden (31.9-34.7 s)
const S13: React.FC<ShotP> = ({ t, u }) => { const a = u < 0.5, k = a ? sm(0, 0.08, u) : sm(0.5, 0.58, u), GP = 1290;
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.0], [0.5, 540, 950, 1.04], [0.51, 540, 960, 1.0], [1, 540, 950, 1.04]]} hand={0.5}>
    {a ? <Photo k={k}><rect x={110} y={460} width={860} height={830} fill="#E9D8B8" /><path d="M300 1290 V 760 Q 540 560 780 760 V 1290" fill="#D9B07A" stroke="#8A6A4A" strokeWidth={8} /><rect x={110} y={GP} width={860} height={80} fill="#C49A6A" />
        <Ink id="p13e" x={420} y={GP} s={1.0} t={t} kit={EDDIE_SUIT} pose={{ ...inkStand(t, 1), tR: [60, -150], tL: [20, -140] }} {...face(t, [[0, "happy"]], 1)} look={[6, -1]} />
        <Ink id="p13r" x={660} y={GP} s={1.0} t={t} flip kit={BRIDE_ROSE} pose={{ ...inkStand(t, 3), tR: [70, -150], tL: [30, -140] }} {...face(t, [[0, "happy"]], 3)} look={[-6, -2]} headProp={VEIL} />
        {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${160 + ((i * 97) % 760)} ${500 + ((t * (1.2 + (i % 3) * 0.4) + i * 137) % 700)}) rotate(${20 + (i % 4) * 30 + 10 * sn(t * 0.05 + i)})`}><PaperPlane s={0.45} /></g>)}
      </Photo>
      : <Photo k={k}><rect x={110} y={460} width={860} height={830} fill="#CFE0C0" /><rect x={110} y={GP} width={860} height={80} fill="#9AB07A" />
        <Ink id="p13s" x={360} y={GP} s={1.05} t={t} kit={SON3} pose={{ ...inkStand(t, 4), tR: throwArm(0.5 + 0.5 * sm(0.5, 0.7, u)), tL: [20, -140] }} {...face(t, [[0, "happy"]], 4)} look={[6, -3]} gripR="pinch" />
        <Ink id="p13d" x={700} y={GP} s={1.0} t={t} flip kit={DAUGHTER3} pose={{ ...inkStand(t, 5), tR: [100, -200], tL: [20, -140] }} {...face(t, [[0, "happy"]], 5)} look={[-6, -5]} gripR="open" />
        <g transform={`translate(${520 + 80 * sm(0.5, 1, u)} ${820 - 60 * sm(0.5, 1, u)}) rotate(-10)`}><PaperPlane s={0.8} /></g>
      </Photo>}
    </Cam>
    <Line u={u} at={0.06} out={0.46} y={330} lines={["SHE SAID YES."]} />
    <Line u={u} at={0.56} y={330} lines={["THEIR KIDS."]} c={SH.amberHi} /></g>; };

// 14. present: "NINETY-NINE PLANES. SHE SENT ONE." The kid, slowly: "...WAIT. WHO WAS ROSE?" (34.7-38.4 s)
const S14: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, d = 225, wow = sm(0.5, 0.6, u), kR: V2 = dr([90, -240], t, 0, 3), [hx, hy] = handAt(300, GH, 1.25, kR);
  return <g><Cam u={u} t={t} k={[[0, 560, 1100, 1.0], [0.5, 560, 1090, 1.06], [1, 400, 1000, 1.4]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={760} y={GH} s={1.4} />
      <Ink id="p14g" x={760} y={GH} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 4 + nod(u, t, 0.04, 0.42, 3), tR: dr([84, -116], t, 1, 3) })} {...face(t, [[0, "moved"], [0.45 * d, "warm"]], 1)} talk={tk(u, t, 0.04, 0.42)} look={[-6, 1]} gripR="open" />
      <Armchair x={760} y={GH} s={1.4} front />
      <Ink id="p14k" x={300} y={GH} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean: -4 * wow, tilt: -8 * wow }), tR: kR, tL: [60 + 30 * wow, -160 - 70 * wow] }} {...face(t, [[0, "curious"], [0.5 * d, "shocked"], [0.78 * d, "aha"]])} talk={tk(u, t, 0.56, 0.92)} look={[6, -2 - 3 * wow]} gripR="pinch" gripL={wow > 0.5 ? "open" : "rest"} />
      <g transform={`translate(${hx + 6} ${hy}) rotate(${-10 + 4 * sn(t * 0.06)})`}><PaperPlane s={0.9} old={1} n={100} /></g>
    </Cam>
    <Line u={u} at={0.03} out={0.46} x={600} y={380} lines={["NINETY-NINE PLANES.", "SHE SENT ONE."]} s={0.85} />
    <Line u={u} at={0.56} x={420} y={560} lines={["...WAIT.", "WHO WAS ROSE?"]} s={1.05} c={SH.amberHi} /></g>; };

// 15. the door swings open: GRANDMA ROSE, a tin box held in both hands, soft smile: "YOU STILL HAVE MY PLANE?" (38.4-41.25 s)
const GM_HR: V2 = [86, -196], GM_HL: V2 = [70, -170];
const S15: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, walk = sm(0.1, 1, u), x = -250 + 330 * walk, gp = gait(walk * 330 / 1.25, { lean: 8 }) as InkPose, tR = dr(GM_HR, t, 1, 2), tL = dr(GM_HL, t, 2, 2);
  const [bx, by] = handAt(x, GH, 1.25, [78, -184]);
  return <g><Cam u={u} t={t} k={[[0, -140, 1100, 1.2], [1, 20, 1100, 1.15]]} bg={<g><Home G={GH} t={t} /><Doorway x={-380} G={GH} open={0.25 + 0.75 * sm(0, 0.14, u)} /></g>}>
      <Ink id="p15m" x={x} y={GH} s={1.25} t={t} kit={GRANDMA} headProp={OLD_LINES} pose={{ ...(u > 0.1 ? gp : inkStand(t, 3, { lean: 8 })), lean: 8, tilt: 2 + nod(u, t, 0.1, 0.7, 3), tR, tL }} {...face(t, [[0, "warm"], [0.6 * 168, "moved"]], 3)} talk={tk(u, t, 0.1, 0.72)} look={[6, -1]} gripR="fist" gripL="fist" />
      <g transform={`translate(${bx + 10} ${by - 30})`}><Tin s={0.7} t={t} /></g>
    </Cam>
    <NameTag x={300} y={660} label="GRANDMA ROSE" o={tag(u, 0.06)} s={1.1} />
    <Line u={u} at={0.08} y={360} lines={["YOU STILL HAVE", "MY PLANE?"]} /></g>; };

// 16. she opens the tin: ALL 99 PLANES, numbered. Grandpa reaches in and lifts out plane No. 1; the kid's jaw drops: "I KEPT ALL 99." (41.25-45.0 s)
const S16: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, d = 225, MX = 1010, TX = 700, sB = 1.4, open = sm(0.14, 0.32, u), reach = sm(0.5, 0.64, u), lift = sm(0.66, 0.82, u), wow = sm(0.3, 0.42, u);
  const box: V2 = [928, 1196 + 2 * sn(t * 0.05)], hL: V2 = [box[0] - 20, box[1] + 76], hR: V2 = [box[0] + 76, box[1] + 30];
  const mL = bt(MX, GH, sB, hL, true), mR = bt(MX, GH, sB, hR, true), pick: V2 = [box[0] - 40, box[1] - 26], up: V2 = [box[0] - 120, box[1] - 46];
  const gHand: V2 = lift > 0 ? L2(pick, up, lift) : pick, gR = L2(dr([70, -118], t, 1, 2), bt(TX, GH, sB, gHand), reach), kR: V2 = dr([90, -236], t, 0, 3), [kx, ky] = handAt(260, GH, 1.25, kR);
  const [px, py] = handAt(TX, GH, sB, gR);
  return <g><Cam u={u} t={t} k={[[0, 700, 1080, 1.05], [0.4, 800, 1080, 1.2], [1, 720, 1060, 1.1]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={TX} y={GH} s={sB} />
      <Ink id="p16g" x={TX} y={GH} s={sB} t={t} kit={GRANDPA} pose={SEAT(t, { lean: 10 + 6 * reach * (1 - lift), tilt: 6 + nod(u, t, 0.5, 0.75, 2), tR: gR, tL: [62, -112] })} {...face(t, [[0, "warm"], [0.6 * d, "moved"]], 1)} look={[6, -2 - 3 * lift]} gripR={reach > 0.9 ? "pinch" : "open"} />
      <Armchair x={TX} y={GH} s={sB} front />
      <Ink id="p16m" x={MX} y={GH} s={sB} t={t} flip kit={GRANDMA} headProp={OLD_LINES} pose={{ ...inkStand(t, 3, { lean: 4, tilt: 8 + nod(u, t, 0.4, 0.7, 2) }), tR: mR, tL: mL }} {...face(t, [[0, "warm"], [0.5 * d, "moved"]], 3)} talk={tk(u, t, 0.4, 0.7)} look={[-6, 5]} gripR="fist" gripL="fist" />
      <g transform={`translate(${box[0]} ${box[1]})`}><Tin s={0.8} open={open} t={t} /></g>
      {reach > 0.9 && <g transform={`translate(${px + 4} ${py - 2}) rotate(${-10 - 10 * lift})`}><PaperPlane s={0.6} old={1} n={1} /></g>}
      <Ink id="p16k" x={260} y={GH} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean: -3 * wow, tilt: -6 * wow }), tR: kR, tL: [60 + 30 * wow, -160 - 60 * wow] }} {...face(t, [[0, "curious"], [0.36 * d, "shocked"], [0.7 * d, "moved"]])} look={[6, -2]} gripR="pinch" gripL={wow > 0.5 ? "open" : "rest"} />
      <g transform={`translate(${kx + 6} ${ky}) rotate(${-10 + 4 * sn(t * 0.06)})`}><PaperPlane s={0.9} old={1} n={100} /></g>
    </Cam>
    <Line u={u} at={0.4} y={360} lines={["I KEPT ALL 99."]} c={SH.amberHi} /></g>; };

// 17. end: the kid holds up a fresh plane (frame-0 framing) and throws it at the camera; then the loop (45.0-47.8 s)
const S17: React.FC<ShotP> = ({ t, u }) => { const th = sm(0.4, 0.52, u), kR: V2 = u < 0.4 ? [110 + 3 * sn(t * 0.06), -330 + 3 * sn(t * 0.07)] : L2(L2([110, -330], [70, -290], sm(0.4, 0.46, u)), [150, -360], sm(0.46, 0.52, u) * 1),
    [hx, hy] = handAt(340, 2360, 3.6, kR), fl = sm(0.5, 0.85, u), held = u < 0.5;
  return <g><Cam u={u} t={t} k={[[0, 500, 920, 1.1], [1, 470, 900, 1.0]]} bg={<Home G={1480} t={t} lamp={0.9} />}>
    <Ink id="p17m" x={740} y={1480} s={1.35} t={t} flip kit={GRANDMA} headProp={OLD_LINES} pose={{ ...inkStand(t, 3, { lean: 4 }), tR: dr([40, -150], t, 2, 3) }} {...face(t, [[0, "warm"]], 3)} look={[-6, 2]} />
    <Ink id="p17g" x={900} y={1480} s={1.35} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: 6 }), tR: bt(900, 1480, 1.35, [790 + 3 * sn(t * 0.05), 1150], true), tL: dr([30, -150], t, 1, 3) }} {...face(t, [[0, "warm"]], 1)} look={[-6, 2]} gripR="open" />
    <g transform={`translate(${hx + 120} ${hy + 160})`}><Glow id="p17gl" r={460} /></g>
    <Ink id="p17k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: -3 + 2 * sn(t * 0.05) + 6 * th, tilt: 3 }), tR: kR }} {...face(t, [[0, "warm"], [0.5 * 168, "moved"]])} look={[6, 2 - 6 * fl]} gripR={held ? "pinch" : "open"} shadow={false} />
    {held && <g transform={`translate(${hx + 10} ${hy}) rotate(-12)`}><PaperPlane s={2.2} /></g>}
    {!held && fl < 1 && <g transform={`translate(${hx + 40 + 300 * fl} ${hy - 80 - 700 * fl}) rotate(${-20 - 10 * fl}) scale(${1 + 2.5 * fl})`}><PaperPlane s={2.2} /></g>}
  </Cam>
  <Line u={u} at={0.05} out={0.5} y={300} lines={["99 PLANES."]} />
  <Line u={u} at={0.5} y={300} lines={["ONE ANSWER."]} c={SH.amberHi} /></g>; };

export const PLANE_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17];
export const PLANE_LINES = ["GRANDPA... WHY IS THERE WRITING INSIDE?", "THAT'S PLANE NUMBER 100. / ...THE ONLY ONE THAT CAME BACK.", "NO VISITORS. (1955)", "(HI. I'M EDDIE. -> 1)", "(2..7, BLUE)",
  "(12 . 47 . 99, the seasons)", "ROSE?", "(silence: the blind comes down)", "(days pass, rain)", "(the blind snaps up)", "(drop: her plane, 100: COME FIND ME)", "NO GLASS THIS TIME.",
  "SHE SAID YES. / THEIR KIDS.", "NINETY-NINE PLANES. SHE SENT ONE. / WHO WAS ROSE?", "YOU STILL HAVE MY PLANE?", "I KEPT ALL 99.", "99 PLANES. / ONE ANSWER."];
const AMP = [0, 0.004, 0.02, 0.012, 0.014, 0.014, 0.006, 0, 0, 0, 0.026, 0.018, 0.01, 0.008, 0.008, 0.01, 0.008];
export const pulseAt = (i: number, t: number) => { const g = STARTS[i] + t / FPS, q = (g % BEAT) / BEAT, down = Math.round(g / BEAT) % 4 === 0;
  return AMP[i] * (i >= 10 || i === 4 || i === 5 ? 1 : down ? 1 : 0) * Math.exp(-q * 7); };
export const PlaneSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = PLANE_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} /></svg></PulseCtx.Provider>; };
export { DUR_S };
