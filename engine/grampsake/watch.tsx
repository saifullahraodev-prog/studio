// Grampsake Short #1 "Grandpa stopped this watch on purpose..." (script: videos/2026-12-26-gs-pocket-watch/script.md).
// 18 shots, each cut on the ELECTROSOULS bar grid (beat.ts). Shot props: t = frames into the shot, d = shot length (frames), u = t / d.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, inkStand } from "../stick/ink";
import { gait } from "../stick/motion";
import { fc, WDefs } from "../stick/ink-world";
import { NightBlast, Tracers } from "../stick/doss-world";
import { Rifle } from "../stick/doss-kit";
import { FRIEND, Glow, GRANDPA, KID, NameTag, PocketWatch, SH, SOLDIER } from "./kit";
import { STARTS, FPS } from "./beat";
import { Armchair, BigWatch, Breath, Cam, cl, PulseCtx, Finger, Flash, Forest, HoleBack, HoleFront, Home, Line, March, Porch, RainTrench, ShipDeck, sm, Snowfall } from "./watch-sets";
import type { V2 } from "./watch-sets";

export type ShotP = { t: number; d: number; u: number };
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
const EDDIE = FRIEND;
const SOLDIER_HOME = K({ hair: "side", hairC: "#4A3424", wear: { style: "work", c: "#7B7D4E", inner: "#8E9060", pants: "#6F6C48", boots: "#6B4A2E", strap: true } });
const MOM = K({ hair: "bun", hairC: "#7A5A3A", wear: { style: "cardigan", c: "#7A8AA8", inner: "#F2ECE0", skirt: "#4A5670", shoe: "#4A3728" } });
const face = (t: number, k: [number, InkExpr][], ph = 0) => fc(t, k, ph);
// grandpa sitting in his armchair (body space: hips at -109 above the floor)
const SEAT = (t: number, o: InkPose = {}): InkPose => ({ ...inkStand(t, 0.4, { lean: 10, tilt: 4, hipY: -43, ...o }), footR: [78, 0], footL: [64, -2], tR: [84, -116], tL: [74, -110], ...o });
const tag = (u: number, a = 0.04) => sm(a, a + 0.08, u);

// --- life helpers: nothing ever holds still ---
// drift a hand target a few px (breath + small adjustments)
const dr = (p: V2, t: number, ph = 0, a = 6): V2 => [p[0] + a * sn(t * 0.045 + ph), p[1] + a * 0.8 * sn(t * 0.061 + ph * 1.7)];
// mouth while a line is on screen (irregular syllables)
const tk = (u: number, t: number, a: number, b: number) => sm(a, a + 0.03, u) * (1 - sm(b - 0.03, b, u)) * Math.abs(sn(t * 0.42)) * (0.55 + 0.45 * sn(t * 0.13 + 1));
// a little head nod/bob on speech
const nod = (u: number, t: number, a: number, b: number, k = 4) => sm(a, a + 0.03, u) * (1 - sm(b - 0.03, b, u)) * k * sn(t * 0.21);
// the watch hangs straight down (gravity) from a hand target, in world space; sw = extra swing after a move
const HW: React.FC<{ x: number; y: number; s: number; tR: V2; flip?: boolean; t: number; run?: boolean; sc?: number; sw?: number; glow?: string; gr?: number }> = ({ x, y, s, tR, flip, t, run, sc = 0.9, sw = 0, glow, gr = 150 }) => {
  const hx = x + (flip ? -1 : 1) * (tR[0] + 6) * s, hy = y + (tR[1] - 4) * s;
  return <g transform={`translate(${hx} ${hy})`}>{glow && <g transform={`translate(0 ${92 * sc * s})`}><Glow id={glow} r={gr} /></g>}<PocketWatch s={sc * s} t={run ? t * 4 : 0} swing={sw + 2.5 * sn(t * 0.09)} /></g>; };
// a soft decaying swing after the hand moves at frame t0
const swing = (t: number, t0: number, a = 14) => (t < t0 ? 0 : a * Math.exp(-(t - t0) * 0.04) * sn((t - t0) * 0.16));

// 1. close: the kid lifts the stopped watch to his face and gives it a shake (0-2.8 s)
const S1: React.FC<ShotP> = ({ t, u }) => { const up = sm(0, 0.25, u), shake = sm(0.42, 0.46, u) * (1 - sm(0.56, 0.62, u)) * 9 * sn(t * 1.5);
  return <g><Cam u={u} t={t} k={[[0, 470, 900, 1.0], [1, 500, 930, 1.12]]} bg={<Home G={1480} t={t} lamp={0.8} />}>
    <g transform="translate(730 1060)"><Glow id="s1w" r={420} /></g>
    <Ink id="s1k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: -3 + 2 * sn(t * 0.05), tilt: 4 * up - 3 + nod(u, t, 0.06, 0.6, 2) }), tR: [110 + shake, -282 - 36 * up + 3 * sn(t * 0.07)] }} {...face(t, [[0, "curious"], [70, "worried"]])} talk={tk(u, t, 0.08, 0.62)} look={[6, 5 - 3 * up]} gripR="pinch" shadow={false}
      hold={<PocketWatch s={0.66} t={0} swing={5 * sn(t * 0.07) - shake * 0.8} />} />
  </Cam>
  <NameTag x={330} y={470} label="KID" o={tag(u)} s={1.2} />
  <Line u={u} at={0.06} y={300} lines={["GRANDPA...", "YOUR WATCH IS BROKEN."]} s={0.92} /></g>; };

// 2. grandpa in his armchair looks up from the dark (2.8-4.7 s)
const S2: React.FC<ShotP> = ({ t, u }) => { const G = 1480, up = sm(0.1, 0.4, u);
  return <g><Cam u={u} t={t} k={[[0, 700, 1080, 1.35], [1, 700, 1040, 1.45]]} bg={<Home G={G} t={t} />}>
      <Armchair x={700} y={G} s={1.5} />
      <Ink id="s2g" x={700} y={G} s={1.5} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 11 - 9 * up + nod(u, t, 0.24, 0.8, 2), lean: 10 - 4 * up, tR: dr([84 + 18 * sm(0.3, 0.5, u) * (1 - 0.5 * sm(0.8, 1, u)), -116 - 22 * sm(0.3, 0.5, u) * (1 - 0.5 * sm(0.8, 1, u))], t, 1, 2), tL: dr([74, -110], t, 2, 2) })} {...face(t, [[0, "sad"], [40, "calm"]], 1)} talk={tk(u, t, 0.24, 0.8)} look={[-3 - 3 * up, 6 - 7 * up]} gripR={u > 0.35 ? "open" : "rest"} gripL="rest" />
      <Armchair x={700} y={G} s={1.5} front />
    </Cam>
    <NameTag x={760} y={560} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.22} y={330} lines={["IT'S NOT BROKEN."]} /></g>; };

// 3. two-shot: "I stopped it." / "Why?" (4.7-7.5 s)
const S3: React.FC<ShotP> = ({ t, u }) => { const G = 1480, why = sm(0.55, 0.65, u), kR: V2 = dr([70, -250 + 10 * why], t, 0, 4);
  return <g><Cam u={u} t={t} k={[[0, 540, 1100, 1.0], [1, 560, 1110, 1.08]]} bg={<Home G={G} t={t} />}>
      <Armchair x={760} y={G} s={1.4} />
      <Ink id="s3g" x={760} y={G} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 4 + nod(u, t, 0.06, 0.48, 3), tR: dr([84 + 24 * sm(0.08, 0.2, u) * (1 - sm(0.4, 0.5, u)), -116 - 40 * sm(0.08, 0.2, u) * (1 - sm(0.4, 0.5, u))], t, 1, 3) })} {...face(t, [[0, "calm"], [80, "sad"]], 1)} talk={tk(u, t, 0.07, 0.48)} look={[-6, 1 + 4 * why]} gripR="open" />
      <Armchair x={760} y={G} s={1.4} front />
      <Ink id="s3k" x={300} y={G} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean: 4 * why, tilt: -5 * why }), tR: kR, tL: [60 + 40 * why, -150 - 60 * why] }} {...face(t, [[0, "curious"], [95, "worried"]])} talk={tk(u, t, 0.58, 0.78)} look={[6, -1]} gripR="pinch" gripL={why > 0.5 ? "open" : "rest"} />
      <HW x={300} y={G} s={1.25} tR={kR} t={t} sc={0.76} sw={swing(t, 0.6 * 168, 8)} glow="s3w" gr={170} />
    </Cam>
    <Line u={u} at={0.05} out={0.5} x={700} y={420} lines={["I STOPPED IT."]} />
    <Line u={u} at={0.56} x={330} y={640} lines={["WHY?"]} s={1.2} /></g>; };

// 4. push into the watch face, white flash, snow blows in (7.5-9.4 s)
const S4: React.FC<ShotP> = ({ t, u }) => <g><rect width={1080} height={1920} fill="#141C30" />
  <g transform={`translate(540 960) scale(${0.8 + 2.4 * sm(0, 1, u) ** 2}) translate(0 ${-40 * u}) rotate(${3 * sn(t * 0.05)})`}><BigWatch id="s4" r={300} sec={0} glow={1 + u} /></g>
  <g opacity={sm(0.55, 1, u)}><Snowfall t={t * 3} n={90} /></g>
  <Flash k={sm(0.72, 0.92, u) * (1 - sm(0.97, 1, u) * 0.3)} /></g>;

// 5. 1944, a foxhole in the snowy forest: Eddie shows his dad's watch (9.4-12.2 s)
const S5: React.FC<ShotP> = ({ t, u }) => { const G = 1500, hx = 540, hy = 1460, show = sm(0.05, 0.35, u), eR: V2 = dr([66, -200 - 100 * show], t, 3, 4), ey = hy + 230;
  return <g><Cam u={u} t={t} k={[[0, 540, 1080, 1.0], [1, 560, 1060, 1.1]]} bg={<Forest G={G} t={t} id="f5" />}>
      <HoleBack x={hx} y={hy} w={330} />
      <Ink id="s5s" x={390} y={hy + 255} s={1.35} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 4 + 3 * show, tilt: 6 * show }), hipY: 2 * sn(t * 0.09), tR: dr([40, -160], t, 1, 3), tL: dr([20, -150], t, 2, 3) }} {...face(t, [[0, "calm"], [60, "curious"]], 2)} look={[6, 2 + 4 * show]} gripR="fist" gripL="fist" hold={<g transform="rotate(-70)"><Rifle s={1} /></g>} />
      <Ink id="s5e" x={690} y={ey} s={1.35} t={t} flip kit={EDDIE} pose={{ ...inkStand(t, 3, { tilt: nod(u, t, 0.27, 0.8, 3) }), tR: eR, tL: dr([30, -150], t, 4, 4) }} {...face(t, [[0, "calm"], [40, "happy"]], 3)} talk={tk(u, t, 0.27, 0.78)} look={[-6, 4]} gripR="pinch" />
      <HW x={690} y={ey} s={1.35} flip tR={eR} t={t} run sw={swing(t, 0.35 * 168, 10)} glow="s5w" />
      <Breath x={470} y={hy - 140} t={t} /><Breath x={610} y={hy - 140} t={t} ph={1} dir={-1} />
      <HoleFront x={hx} y={hy} w={330} />
    </Cam>
    <Snowfall t={t} n={60} />
    <NameTag x={390} y={760} label="SOLDIER" o={tag(u)} /><NameTag x={700} y={760} label="EDDIE" o={tag(u, 0.1)} />
    <Line u={u} at={0.25} y={420} lines={["MY DAD'S WATCH."]} /></g>; };

// 6. close: Eddie winds it (left hand turns the crown), a flare climbs and lights the snow (12.2-15.9 s)
const S6: React.FC<ShotP> = ({ t, u }) => { const G = 1500, hy = 1460, fl = sm(0.45, 0.65, u), eR: V2 = dr([66, -300], t, 0, 3), ey = hy + 220;
  return <g><Cam u={u} t={t} k={[[0, 650, 1130, 1.65], [1, 650, 1110, 1.8]]} bg={<Forest G={G} t={t} flare={fl} id="f6" />}>
      <HoleBack x={540} y={hy} w={330} />
      <Ink id="s6e" x={690} y={ey} s={1.35} t={t} flip kit={EDDIE} pose={{ ...inkStand(t, 3, { tilt: nod(u, t, 0.14, 0.6, 3) - 6 * fl }), tR: eR, tL: [eR[0] - 14 + 6 * sn(t * 0.5), eR[1] + 40 + 6 * Math.cos(t * 0.5)] }} {...face(t, [[0, "happy"], [100, "calm"], [130, "worried"]], 3)} talk={tk(u, t, 0.14, 0.6)} look={[-5, 5 - 12 * fl]} gripR="pinch" gripL="pinch" />
      <HW x={690} y={ey} s={1.35} flip tR={eR} t={t} run glow="s6w" gr={140} />
      <Breath x={610} y={hy - 140} t={t} ph={1} dir={-1} />
      <HoleFront x={540} y={hy} w={330} />
    </Cam>
    <Snowfall t={t} n={60} />
    <Line u={u} at={0.12} y={420} lines={["NEVER STOPPED ONCE."]} /></g>; };

// 7. tracers rip over the treeline; he freezes in the open, Eddie sprints in shouting (15.9-18.8 s)
const S7: React.FC<ShotP> = ({ t, u }) => { const G = 1500, run = sm(0, 0.42, u), ex = 1040 - 190 * run, stop = run > 0.98;
  return <g><Cam u={u} t={t} k={[[0, 540, 1060, 1.05], [1, 520, 1080, 1.2]]} jolt={u > 0.7 ? 0.4 : 0} bg={<Forest G={G} t={t} flare={0.6} id="f7" />}>
      <Tracers t={t} y={760} n={7} />
      <path d={`M${980 - 900 * u} ${-100 + 600 * u} l 60 -40`} stroke="#FFF2B0" strokeWidth={6} opacity={u > 0.5 ? 0.9 : 0} strokeLinecap="round" />
      <Ink id="s7s" x={460} y={G - 10} s={1.5} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { armR: [14, 20], armL: [-14, 20], tilt: 3 * sn(t * 0.9) * (1 - sm(0.5, 0.6, u)) + 8 * sm(0.5, 0.6, u) }), hipY: 1.5 * sn(t * 1.3) }} {...face(t, [[0, "shocked"], [110, "scared"]], 2)} look={[6 * sm(0.45, 0.55, u), -6 + 4 * sm(0.45, 0.55, u)]} />
      <Ink id="s7e" x={ex} y={G + 40} s={1.2} t={t} flip kit={EDDIE} pose={stop ? { ...inkStand(t, 3, { lean: 18 + 3 * sn(t * 0.3) }), tR: [100 + 10 * sn(t * 0.4), -280 - 20 * sn(t * 0.55)], tL: [30, -150] } : { ...gait((1040 - ex) / 1.2, { run: true, lean: 16 }) }} {...face(t, [[0, "scared"], [40, "furious"]], 3)} talk={tk(u, t, 0.3, 0.8)} look={[-6, 0]} gripR="open" gripL="fist" />
    </Cam>
    <Snowfall t={t} n={50} />
    <Line u={u} at={0.3} x={640} y={460} lines={["GET DOWN!"]} s={1.3} c={SH.amberHi} /></g>; };

// 8. Eddie tackles him into the snow; the shell lands where he stood (18.8-21.6 s)
const S8: React.FC<ShotP> = ({ t, d, u }) => { const G = 1500, k = sm(0, 0.35, u), b0 = d * 0.06, fl = (1 - k) * 30 * sn(t * 0.5);
  return <g><Cam u={u} t={t} k={[[0, 560, 1180, 1.05], [1, 560, 1220, 1.0]]} jolt={u < 0.5 ? 1 : 0.2} bg={<Forest G={G} t={t} id="f8" />}>
      <NightBlast x={880} y={G - 60} t={t} t0={b0} s={1.5} />
      <g transform={`translate(${640 - 40 * k} ${G + 30}) rotate(${-30 - 56 * k})`}><Ink id="s8s" x={0} y={0} s={1.35} t={t} kit={SOLDIER} pose={inkStand(t, 2, { armR: [70 + fl, 30 - fl * 0.5], armL: [-60 - fl, 40 + fl * 0.4] })} {...face(t, [[0, "shocked"], [30, "scared"]], 2)} look={[0, -8]} shadow={false} /></g>
      <g transform={`translate(${860 - 120 * k} ${G + 10 - 30 * k}) rotate(${-50 - 30 * k})`}><Ink id="s8e" x={0} y={0} s={1.3} t={t} kit={EDDIE} pose={{ ...inkStand(t, 3, { lean: 20 }), armR: [150 - fl * 0.6, 20], armL: [130 + fl * 0.5, 30] }} {...face(t, [[0, "determined"], [b0 + 10, "pain"]], 3)} look={[-6, -2]} shadow={false} wound={u > 0.25 ? { legR: 0.6, dirt: 1, tear: true } : undefined} /></g>
      <path d={`M-800 ${G + 120} Q 540 ${G + 80} 1900 ${G + 120} V${G + 900} H-800 Z`} fill="#C9D6EA" opacity={0.7} />
    </Cam>
    <Snowfall t={t * 1.5} n={80} /></g>; };

// 9-11 share one layout: Eddie reclines on the right side of the hole (head right), the soldier leans in from the left holding the watch up for him
const Pair: React.FC<{ t: number; still?: number; fs: { face: any; blink: number }; fe: { face: any; blink: number }; id: string; hy: number; ts?: number; te?: number }> = ({ t, still = 0, fs, fe, id, hy, ts = 0, te = 0 }) => {
  const sR: V2 = dr([140, -318], t, 1, 4), tremble = 3 * sn(t * 0.9) * (1 - still);
  return <g>
  <HoleBack x={540} y={hy} w={380} />
  <g transform={`translate(470 ${hy + 70}) rotate(${58 + 1.5 * sn(t * 0.05) * (1 - still)})`}><Ink id={`${id}e`} x={0} y={0} s={1.2} t={t} flip kit={EDDIE} pose={{ ...inkStand(t, 3, { tilt: 4 * still }), hipY: 2 * sn(t * 0.07) * (1 - still), tR: [70 - 30 * still + tremble, -230 + 170 * still + tremble], legR: [10, 10] }} {...fe} talk={te} look={[4, -6 + 6 * still]} gripR="open" shadow={false} wound={{ legR: 0.6, chest: true, dirt: 1, tear: true }} /></g>
  <Ink id={`${id}s`} x={300} y={hy + 290} s={1.4} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 24 + 2 * sn(t * 0.06), tilt: 8 + 2 * sn(t * 0.04) }), tR: sR, tL: dr([130, -190], t, 2, 5) }} {...fs} talk={ts} look={[7, 6]} gripR="pinch" gripL="open" />
  <HW x={300} y={hy + 290} s={1.4} tR={sR} t={t} glow={`${id}w`} gr={170} />
  <HoleFront x={540} y={hy} w={380} /></g>; };
const S9: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 600, 1100, 1.35], [1, 610, 1080, 1.5]]} bg={<Forest G={1500} t={t} id="f9" />}><Pair t={t} id="s9" hy={1460} fs={face(t, [[0, "scared"], [60, "worried"]], 2)} fe={face(t, [[0, "pain"]], 3)} te={tk(u, t, 0.17, 0.85) * 0.7} /></Cam>
  <Snowfall t={t * 0.7} n={60} /><Line u={u} at={0.15} y={420} lines={["KEEP IT TICKING..."]} /></g>;
const S10: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1090, 1.5], [1, 550, 1070, 1.62]]} bg={<Forest G={1500} t={t} id="f10" />}><Pair t={t} id="s10" hy={1460} fs={face(t, [[0, "sad"], [80, "determined"]], 2)} fe={face(t, [[0, "pain"], [40, "relief"]], 3)} te={tk(u, t, 0.06, 0.48) * 0.6} ts={tk(u, t, 0.57, 0.85)} /></Cam>
  <Snowfall t={t * 0.5} n={50} />
  <Line u={u} at={0.04} out={0.5} y={400} lines={["...TILL I'M HOME."]} /><Line u={u} at={0.55} y={400} lines={["I SWEAR."]} s={1.15} /></g>;
const S11: React.FC<ShotP> = ({ t, u }) => { const still = sm(0.35, 0.6, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1180, 1.0], [1, 560, 1200, 1.12]]} hand={0.4} bg={<Forest G={1500} t={t} id="f11" />}><Pair t={t} id="s11" hy={1480} still={still} fs={{ face: "sad", blink: 0.35 + 0.3 * sm(0.6, 0.8, u) }} fe={{ face: "calm", blink: still }} /></Cam>
    <Snowfall t={t * 0.35} n={110} /></g>; };

// 12. alone with the watch: he winds it, breathing hard (31.9-33.75 s)
const S12: React.FC<ShotP> = ({ t, u }) => { const sR: V2 = dr([62, -292], t, 0, 3);
  return <g><Cam u={u} t={t} k={[[0, 560, 1180, 1.6], [1, 560, 1160, 1.8]]} hand={0.5} bg={<Forest G={1500} t={t} id="f12" />}>
    <Ink id="s12s" x={540} y={1760} s={1.6} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 12, tilt: 10 + 2 * sn(t * 0.06) }), hipY: 3 * sn(t * 0.1), tR: sR, tL: [sR[0] - 12 + 6 * sn(t * 0.45), sR[1] + 42 + 6 * Math.cos(t * 0.45)] }} face="grim" blink={0.15 + 0.15 * sn(t * 0.05)} look={[3, 7]} gripR="pinch" gripL="pinch" />
    <HW x={540} y={1760} s={1.6} tR={sR} t={t} run glow="s12w" gr={200} />
    <Breath x={600} y={1760 - 320 * 1.6} t={t} ph={2} />
    <HoleFront x={540} y={1500} w={420} />
  </Cam>
  <Snowfall t={t * 0.5} n={70} /></g>; };

// 13. DROP: he winds it every day: trench rain / march / ship home, one bar each (33.75-39.4 s)
const S13: React.FC<ShotP> = ({ t, u }) => { const part = u < 1 / 3 ? 0 : u < 2 / 3 ? 1 : 2, uu = (u * 3) % 1, G = 1500;
  const aR: V2 = dr([80, -230], t, 0, 3), bR: V2 = [74, -262 + 4 * sn(t * 0.3)], cR: V2 = dr([80, -270], t, 2, 3);
  const winder = (r: V2): V2 => [r[0] - 12 + 6 * sn(t * 0.5), r[1] + 40 + 6 * Math.cos(t * 0.5)];
  return <g>
    {part === 0 && <Cam u={uu} t={t} k={[[0, 540, 1150, 1.4], [1, 540, 1120, 1.55]]} bg={<RainTrench G={G} t={t} />}>
      <g><rect x={430} y={G - 150} width={170} height={150} rx={8} fill="#4A4A36" stroke={ink} strokeWidth={6} /><path d={`M440 ${G - 110} H590 M440 ${G - 50} H590`} stroke="#3A3A2A" strokeWidth={6} /></g>
      <Ink id="s13a" x={540} y={G} s={1.5} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 14 + 2 * sn(t * 0.07), hipY: -43 }), footR: [74, 0], footL: [62, -2], tR: aR, tL: winder(aR) }} face="grim" look={[5, 4]} gripR="pinch" gripL="pinch" />
      <HW x={540} y={G} s={1.5} tR={aR} t={t} run glow="s13aw" gr={140} /></Cam>}
    {part === 1 && <Cam u={uu} t={t} k={[[0, 540, 1140, 1.3], [1, 540, 1140, 1.4]]} bg={<March G={G} t={t} />}>
      <Ink id="s13b" x={540} y={G} s={1.5} t={t} kit={SOLDIER} pose={{ ...gait((t * 3) / 1.5, { lean: 6, arms: 0.6, step: 70 }), tR: bR, hipY: -4 + 3 * Math.cos(t * 0.27) }} face="determined" look={[5, 3]} gripR="pinch" />
      <HW x={540} y={G + 3 * sn(t * 0.21)} s={1.5} tR={bR} t={t} run sw={5 * sn(t * 0.105)} glow="s13bw" gr={140} /></Cam>}
    {part === 2 && <Cam u={uu} t={t} k={[[0, 540, 1100, 1.3], [1, 540, 1080, 1.45]]} bg={<ShipDeck G={G} t={t} />}>
      <Ink id="s13c" x={460} y={G} s={1.5} t={t} kit={SOLDIER_HOME} wind={0.5} pose={{ ...inkStand(t, 2, { lean: 4 + 2 * sn(t * 0.04) }), hipX: 4 * sn(t * 0.03), tR: cR, tL: winder(cR) }} face="sad" look={[6, 2]} gripR="pinch" gripL="pinch" />
      <HW x={460} y={G} s={1.5} tR={cR} t={t} run sw={4 * sn(t * 0.03)} glow="s13cw" gr={140} /></Cam>}
    <Line u={u} at={0.04} y={380} lines={["I WOUND IT", "EVERY DAY."]} who="GRANDPA" /></g>; };

// 14. 1945, Eddie's front porch: his mother lowers the watch into his open hand, then holds her hand to her heart (39.4-43.1 s)
const S14: React.FC<ShotP> = ({ t, u }) => { const G = 1520, d = 3.75 * 56.25;
  const reach = sm(0.0, 0.25, u), lower = sm(0.18, 0.42, u), give = u > 0.46, back = sm(0.46, 0.66, u), keep = sm(0.62, 0.86, u);
  const mR: V2 = give ? [143 - 100 * back, -214 - 40 * back + 4 * sn(t * 0.08)] : [100 + 43 * reach, -260 + 46 * lower + 2 * sn(t * 0.08)];
  const sR: V2 = give ? [153 - 70 * keep, -130 - 100 * keep + 3 * sn(t * 0.07)] : [60 + 93 * sm(0.12, 0.38, u), -110 - 20 * sm(0.12, 0.38, u)];
  return <g><Cam u={u} t={t} k={[[0, 540, 1180, 1.1], [1, 540, 1160, 1.22]]} bg={<Porch G={G} t={t} />}>
      <Ink id="s14s" x={330} y={G} s={1.5} t={t} kit={SOLDIER_HOME} pose={{ ...inkStand(t, 2, { lean: 8 + 4 * lower - 6 * keep, tilt: 10 * lower - 4 * keep }), tR: sR, tL: dr([10, -150], t, 3, 4) }} {...face(t, [[0, "sad"], [0.5 * d, "guilt"], [0.75 * d, "sad"]], 2)} look={[6, 1 + 6 * lower - 6 * keep]} gripR={give && keep > 0.3 ? "pinch" : "open"} />
      <Ink id="s14m" x={760} y={G} s={1.4} t={t} flip kit={MOM} pose={{ ...inkStand(t, 4, { lean: 6 + 6 * lower - 6 * back, tilt: 4 + nod(u, t, 0.36, 0.8, 3) }), tR: mR, tL: give ? [60 + 10 * back, -200 - 50 * back] : dr([20, -150], t, 5, 4) }} {...face(t, [[0, "sad"], [0.45 * d, "relief"], [0.7 * d, "sad"]], 4)} talk={tk(u, t, 0.37, 0.8)} look={[-6, 2 + 4 * lower]} gripR={give ? "open" : "pinch"} gripL={give ? "open" : "rest"} />
      {!give && <HW x={760} y={G} s={1.4} flip tR={mR} t={t} sc={0.64} sw={swing(t, 0.25 * d, 8)} glow="s14w" gr={140} />}
      {give && keep < 0.3 && <g transform={`translate(${330 + (sR[0] + 4) * 1.5} ${G + (sR[1] - 18) * 1.5}) rotate(-12)`}><Glow id="s14w2" r={140} /><g transform="translate(0 -82)"><PocketWatch s={0.9} t={0} /></g></g>}
      {give && keep >= 0.3 && <HW x={330} y={G} s={1.5} tR={sR} t={t} sc={0.6} sw={swing(t, 0.7 * d, 12)} glow="s14w3" gr={140} />}
    </Cam>
    <NameTag x={760} y={640} label="EDDIE'S MOM" o={tag(u)} />
    <Line u={u} at={0.35} y={380} lines={["HE WANTED YOU", "TO HAVE IT."]} c="#FFFFFF" /></g>; };

// 15. present: grandpa, eyes down; his hand on his knee, thumb rubbing, then a quiet squeeze (43.1-46.9 s)
const S15: React.FC<ShotP> = ({ t, u }) => { const G = 1480, chest = sm(0.5, 0.68, u), rub = (1 - chest) * 4 * sn(t * 0.12);
  return <g><Cam u={u} t={t} k={[[0, 690, 1160, 1.8], [1, 690, 1130, 2.0]]} hand={0.5} bg={<Home G={G} t={t} />}>
      <Armchair x={700} y={G} s={1.5} />
      <Ink id="s15g" x={700} y={G} s={1.5} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 12 + 2 * sn(t * 0.035) - 3 * chest, lean: 10 + 3 * chest, tR: [84 - 10 * chest + rub, -116 - 2 * chest + 0.4 * rub], tL: dr([74, -110], t, 2, 2) })} face="sad" blink={0.3 + 0.25 * chest} look={[-2, 8 - 2 * chest]} talk={tk(u, t, 0.06, 0.48) + tk(u, t, 0.53, 0.95)} gripR={chest > 0.5 ? "fist" : "rest"} />
      <Armchair x={700} y={G} s={1.5} front />
    </Cam>
    <Line u={u} at={0.05} out={0.48} y={360} lines={["HE NEVER", "CAME HOME."]} />
    <Line u={u} at={0.52} y={360} lines={["SO I STOPPED IT."]} /></g>; };

// 16. the kid lifts the watch to look at it, then lowers it and looks up at him (46.9-49.7 s)
const S16: React.FC<ShotP> = ({ t, u }) => { const G = 1480, up = sm(0.25, 0.45, u), lift = sm(0, 0.15, u) * (1 - up);
  const kR: V2 = dr([70 + 10 * lift, -235 - 60 * lift], t, 0, 3);
  return <g><Cam u={u} t={t} k={[[0, 420, 1000, 1.55], [1, 420, 980, 1.7]]} bg={<Home G={G} t={t} />}>
      <Ink id="s16k" x={360} y={G} s={1.4} t={t} kit={KID} pose={{ ...inkStand(t, 1, { tilt: 8 * lift - 6 * up, lean: -3 * up }), tR: kR, tL: [30 + 30 * up, -150 - 40 * up] }} {...face(t, [[0, "sad"], [0.35 * 168, "determined"]], 1)} talk={tk(u, t, 0.42, 0.85)} look={[6, 6 - 12 * up]} gripR="pinch" gripL={up > 0.5 ? "open" : "rest"} />
      <HW x={360} y={G} s={1.4} tR={kR} t={t} sw={swing(t, 0.45 * 168, 10)} glow="s16w" gr={170} />
    </Cam>
    <Line u={u} at={0.4} y={380} lines={["CAN I KEEP IT", "TICKING NOW?"]} /></g>; };

// 17. close: small fingers wind the crown, the second hand moves again, the glow grows (49.7-52.5 s)
const S17: React.FC<ShotP> = ({ t, u }) => { const go = sm(0.3, 0.42, u), sec = go * (t - 0.3 * 168) * 6 * 1.0;
  return <g><rect width={1080} height={1920} fill="#1A2238" />
    <g transform={`translate(540 1060) scale(${1 + 0.06 * u}) rotate(${1.5 * sn(t * 0.04)})`}><BigWatch id="s17" r={300} sec={Math.max(0, sec)} glow={1 + 0.8 * go} chain={false} />
      <Finger x={-82} y={-332 + 5 * sn(t * 0.5)} r={-8} s={0.62} /><Finger x={82} y={-332 - 5 * sn(t * 0.5)} r={188} s={0.62} /></g>
    <Line u={u} at={0.5} y={380} lines={["HE'D LIKE THAT."]} who="GRANDPA" /></g>; };

// 18. the kid shows him the ticking watch; grandpa laughs and reaches for it (52.5-56.25 s)
const S18: React.FC<ShotP> = ({ t, u }) => { const G = 1480, laugh = sm(0.2, 0.35, u), reach = sm(0.35, 0.6, u), kR: V2 = dr([130, -250], t, 0, 3);
  return <g><Cam u={u} t={t} k={[[0, 560, 1100, 1.0], [0.7, 580, 1080, 1.1]]} bg={<Home G={G} t={t} />}>
      <Armchair x={720} y={G} s={1.4} />
      <Ink id="s18g" x={720} y={G} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t, { lean: 10 + 8 * reach, tilt: 4 + laugh * 3 * sn(t * 0.5), hipY: -43 + laugh * 2 * sn(t * 0.5), tR: [84 + 40 * reach, -116 - 90 * reach], tL: dr([74, -110], t, 2, 2) })} {...face(t, [[0, "happy"], [0.25 * 225, "laugh"], [0.55 * 225, "happy"]], 1)} look={[-6, 3]} gripR="open" />
      <Armchair x={720} y={G} s={1.4} front />
      <Ink id="s18k" x={330} y={G} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean: 8 + 2 * sn(t * 0.06), tilt: laugh * 2 * sn(t * 0.45) }), hipY: laugh * 3 * Math.abs(sn(t * 0.2)), tR: kR, tL: [kR[0] - 12 + 6 * sn(t * 0.5), kR[1] + 40 + 6 * Math.cos(t * 0.5)] }} {...face(t, [[0, "happy"], [0.3 * 225, "laugh"]])} look={[5, -2]} gripR="pinch" gripL="pinch" />
      <HW x={330} y={G} s={1.25} tR={kR} t={t} run glow="s18w" gr={200} />
    </Cam>
    <Line u={u} at={0.3} y={340} lines={["THE MAN IS GONE."]} s={0.9} />
    <Line u={u} at={0.5} y={430} lines={["THE WATCH", "IS STILL HERE."]} s={0.9} c={SH.amberHi} /></g>; };

export const WATCH_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18];
export const WATCH_LINES = ["GRANDPA... YOUR WATCH IS BROKEN.", "IT'S NOT BROKEN.", "I STOPPED IT. / WHY?", "(push into the watch, flash)", "MY DAD'S WATCH.", "NEVER STOPPED ONCE.",
  "GET DOWN!", "(tackle, the shell lands)", "KEEP IT TICKING...", "...TILL I'M HOME. / I SWEAR.", "(silent beat: only the tick)", "(alone with the watch)",
  "I WOUND IT EVERY DAY. (drop)", "HE WANTED YOU TO HAVE IT.", "HE NEVER CAME HOME. / SO I STOPPED IT.", "CAN I KEEP IT TICKING NOW?", "HE'D LIKE THAT.", "THE MAN IS GONE. THE WATCH IS STILL HERE."];
const AMP = [0, 0.004, 0.004, 0, 0.005, 0.005, 0.014, 0.016, 0.005, 0, 0, 0, 0.024, 0.02, 0.016, 0.016, 0.014, 0.012];
export const pulseAt = (i: number, t: number) => { const g = STARTS[i] + t / FPS, q = (g % 0.46875) / 0.46875, down = Math.round(g / 0.46875) % 4 === 0;
  const a = AMP[i] * (i >= 12 || i === 6 || i === 7 ? 1 : down ? 1 : 0); return a * Math.exp(-q * 7); };
export const ShotSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = WATCH_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} /></svg></PulseCtx.Provider>; };
export { ink as _ink, sn as _sn };
export type { V2 };
