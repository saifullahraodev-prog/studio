// Grampsake Short #1 "Grandpa stopped this watch on purpose..." (script: videos/2026-12-26-gs-pocket-watch/script.md).
// 18 shots, each cut on the ELECTROSOULS bar grid (beat.ts). Shot props: t = frames into the shot, d = shot length (frames), u = t / d.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, inkStand } from "../stick/ink";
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

// 1. close: the kid holds the stopped watch up to his face (0-2.8 s)
const S1: React.FC<ShotP> = ({ t, u }) => <g><Home G={1480} t={t} lamp={0.8} />
  <Cam u={u} t={t} k={[[0, 470, 900, 1.0], [1, 500, 930, 1.12]]}>
    <g transform="translate(730 1060)"><Glow id="s1w" r={420} /></g>
    <Ink id="s1k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: -3 }), tR: [110, -318] }} {...face(t, [[0, "curious"]])} look={[6, 5]} gripR="pinch" shadow={false}
      hold={<PocketWatch s={0.66} t={0} swing={5 * sn(t * 0.07)} />} />
  </Cam>
  <NameTag x={330} y={470} label="KID" o={tag(u)} s={1.2} />
  <Line u={u} at={0.06} y={300} lines={["GRANDPA...", "YOUR WATCH IS BROKEN."]} s={0.92} /></g>;

// 2. grandpa in his armchair looks up from the dark (2.8-4.7 s)
const S2: React.FC<ShotP> = ({ t, u }) => { const G = 1480;
  return <g><Home G={G} t={t} />
    <Cam u={u} t={t} k={[[0, 700, 1080, 1.35], [1, 700, 1040, 1.45]]}>
      <Armchair x={700} y={G} s={1.5} />
      <Ink id="s2g" x={700} y={G} s={1.5} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 11 - 9 * sm(0.12, 0.42, u) })} {...face(t, [[0, "sad"], [40, "calm"]], 1)} look={[-3 - 3 * sm(0.12, 0.42, u), 6 - 7 * sm(0.12, 0.42, u)]} gripR="rest" gripL="rest" />
      <Armchair x={700} y={G} s={1.5} front />
    </Cam>
    <NameTag x={760} y={560} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.22} y={330} lines={["IT'S NOT BROKEN."]} /></g>; };

// 3. two-shot: "I stopped it." / "Why?" (4.7-7.5 s)
const S3: React.FC<ShotP> = ({ t, u }) => { const G = 1480;
  return <g><Home G={G} t={t} />
    <Cam u={u} t={t} k={[[0, 540, 1100, 1.0], [1, 560, 1110, 1.08]]}>
      <Armchair x={760} y={G} s={1.4} />
      <Ink id="s3g" x={760} y={G} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t)} {...face(t, [[0, "calm"], [80, "sad"]], 1)} look={[-6, 1]} />
      <Armchair x={760} y={G} s={1.4} front />
      <Ink id="s3k" x={300} y={G} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean: 4 * sm(0.5, 0.65, u) }), tR: [70, -250 + 10 * sm(0.5, 0.65, u)] }} {...face(t, [[0, "curious"], [90, "worried"]])} look={[6, -1]} gripR="pinch" hold={<PocketWatch s={0.95} swing={3 * sn(t * 0.08)} />} />
      <g transform={`translate(390 ${G - 230})`}><Glow id="s3w" r={170} /></g>
    </Cam>
    <Line u={u} at={0.05} out={0.5} x={700} y={420} lines={["I STOPPED IT."]} />
    <Line u={u} at={0.56} x={330} y={640} lines={["WHY?"]} s={1.2} /></g>; };

// 4. push into the watch face, white flash, snow blows in (7.5-9.4 s)
const S4: React.FC<ShotP> = ({ t, u }) => <g><rect width={1080} height={1920} fill="#141C30" />
  <g transform={`translate(540 960) scale(${0.8 + 2.4 * sm(0, 1, u) ** 2}) translate(0 ${-40 * u})`}><BigWatch id="s4" r={300} sec={0} glow={1 + u} /></g>
  <g opacity={sm(0.55, 1, u)}><Snowfall t={t * 3} n={90} /></g>
  <Flash k={sm(0.72, 0.92, u) * (1 - sm(0.97, 1, u) * 0.3)} /></g>;

// 5. 1944, a foxhole in the snowy forest: Eddie shows his dad's watch (9.4-12.2 s)
const S5: React.FC<ShotP> = ({ t, u }) => { const G = 1500, hx = 540, hy = 1460;
  return <g><Forest G={G} t={t} id="f5" />
    <Cam u={u} t={t} k={[[0, 540, 1080, 1.0], [1, 560, 1060, 1.1]]}>
      <HoleBack x={hx} y={hy} w={330} />
      <Ink id="s5s" x={390} y={hy + 300} s={1.35} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 4 }), tR: [40, -160], tL: [20, -150] }} {...face(t, [[0, "calm"]], 2)} look={[6, 2]} gripR="fist" gripL="fist" hold={<g transform="rotate(-70)"><Rifle s={1} /></g>} />
      <Ink id="s5e" x={690} y={hy + 300} s={1.35} t={t} flip kit={EDDIE} pose={{ ...inkStand(t, 3), tR: [60, -170 - 80 * sm(0.05, 0.35, u)] }} {...face(t, [[0, "calm"], [40, "happy"]], 3)} look={[-6, 4]} gripR="pinch" hold={<PocketWatch s={0.9} t={t} />} />
      <g transform={`translate(600 ${hy - 50})`}><Glow id="s5w" r={150} /></g>
      <Breath x={470} y={hy - 140} t={t} /><Breath x={610} y={hy - 140} t={t} ph={1} dir={-1} />
      <HoleFront x={hx} y={hy} w={330} />
    </Cam>
    <Snowfall t={t} n={60} />
    <NameTag x={390} y={760} label="SOLDIER" o={tag(u)} /><NameTag x={700} y={760} label="EDDIE" o={tag(u, 0.1)} />
    <Line u={u} at={0.25} y={420} lines={["MY DAD'S WATCH."]} /></g>; };

// 6. close: Eddie winds it, a flare climbs and lights the snow (12.2-15.9 s)
const S6: React.FC<ShotP> = ({ t, u }) => { const G = 1500, hy = 1460, fl = sm(0.45, 0.65, u);
  return <g><Forest G={G} t={t} flare={fl} id="f6" />
    <Cam u={u} t={t} k={[[0, 640, 1000, 1.65], [1, 640, 980, 1.8]]}>
      <HoleBack x={540} y={hy} w={330} />
      <Ink id="s6e" x={690} y={hy + 300} s={1.35} t={t} flip kit={EDDIE} pose={{ ...inkStand(t, 3), tR: [56, -262], tL: [40 + 5 * sn(t * 0.55), -250 + 5 * Math.cos(t * 0.55)] }} {...face(t, [[0, "happy"], [100, "calm"]], 3)} look={[-5, 5]} gripR="pinch" gripL="pinch" hold={<PocketWatch s={0.9} t={t * 4} swing={6 * sn(t * 0.3)} />} />
      <g transform={`translate(630 ${hy - 70})`}><Glow id="s6w" r={140} /></g>
      <Breath x={610} y={hy - 140} t={t} ph={1} dir={-1} />
      <HoleFront x={540} y={hy} w={330} />
    </Cam>
    <Snowfall t={t} n={60} />
    <Line u={u} at={0.12} y={420} lines={["NEVER STOPPED ONCE."]} /></g>; };

// 7. tracers rip over the treeline; he stands frozen in the open (15.9-18.8 s)
const S7: React.FC<ShotP> = ({ t, u }) => { const G = 1500;
  return <g><Forest G={G} t={t} flare={0.6} id="f7" />
    <Cam u={u} t={t} k={[[0, 540, 1060, 1.05], [1, 520, 1080, 1.2]]} jolt={u > 0.7 ? 0.4 : 0}>
      <Tracers t={t} y={760} n={7} />
      <path d={`M${980 - 900 * u} ${-100 + 600 * u} l 60 -40`} stroke="#FFF2B0" strokeWidth={6} opacity={u > 0.5 ? 0.9 : 0} strokeLinecap="round" />
      <Ink id="s7s" x={460} y={G - 10} s={1.5} t={t} kit={SOLDIER} pose={inkStand(t, 2, { armR: [14, 20], armL: [-14, 20] })} {...face(t, [[0, "shocked"]], 2)} look={[6, -6]} />
      <Ink id="s7e" x={1000 - 150 * sm(0, 0.45, u)} y={G + 40} s={1.2} t={t} flip kit={EDDIE} pose={{ ...inkStand(t, 3, { lean: 18 }), legR: [24 * sn(t * 0.35), 10], legL: [-24 * sn(t * 0.35), 10], tR: [90, -260 - 20 * sn(t * 0.2)] }} {...face(t, [[0, "scared"], [40, "furious"]], 3)} look={[-6, 0]} gripR="open" />
    </Cam>
    <Snowfall t={t} n={50} />
    <Line u={u} at={0.3} x={640} y={460} lines={["GET DOWN!"]} s={1.3} c={SH.amberHi} /></g>; };

// 8. Eddie tackles him into the snow; the shell lands where he stood (18.8-21.6 s)
const S8: React.FC<ShotP> = ({ t, d, u }) => { const G = 1500, k = sm(0, 0.35, u), b0 = d * 0.06;
  return <g><Forest G={G} t={t} id="f8" />
    <Cam u={u} t={t} k={[[0, 560, 1180, 1.05], [1, 560, 1220, 1.0]]} jolt={u < 0.5 ? 1 : 0.2}>
      <NightBlast x={880} y={G - 60} t={t} t0={b0} s={1.5} />
      <g transform={`translate(${640 - 40 * k} ${G + 30}) rotate(${-30 - 56 * k})`}><Ink id="s8s" x={0} y={0} s={1.35} t={t} kit={SOLDIER} pose={inkStand(t, 2, { armR: [70, 30], armL: [-60, 40] })} {...face(t, [[0, "shocked"], [30, "scared"]], 2)} look={[0, -8]} shadow={false} /></g>
      <g transform={`translate(${860 - 120 * k} ${G + 10 - 30 * k}) rotate(${-50 - 30 * k})`}><Ink id="s8e" x={0} y={0} s={1.3} t={t} kit={EDDIE} pose={{ ...inkStand(t, 3, { lean: 20 }), armR: [150, 20], armL: [130, 30] }} {...face(t, [[0, "determined"], [b0 + 10, "pain"]], 3)} look={[-6, -2]} shadow={false} wound={u > 0.25 ? { legR: 0.6, dirt: 1, tear: true } : undefined} /></g>
      <path d={`M-800 ${G + 120} Q 540 ${G + 80} 1900 ${G + 120} V${G + 900} H-800 Z`} fill="#C9D6EA" opacity={0.7} />
    </Cam>
    <Snowfall t={t * 1.5} n={80} /></g>; };

// 9-11 share one layout: Eddie reclines on the right side of the hole (head right), the soldier leans in from the left
const Pair: React.FC<{ t: number; still?: number; fs: { face: any; blink: number }; fe: { face: any; blink: number }; id: string; hy: number }> = ({ t, still = 0, fs, fe, id, hy }) => <g>
  <HoleBack x={540} y={hy} w={380} />
  <g transform={`translate(470 ${hy + 70}) rotate(58)`}><Ink id={`${id}e`} x={0} y={0} s={1.2} t={t} flip kit={EDDIE} pose={{ ...inkStand(t, 3), tR: [70 - 30 * still, -230 + 170 * still], legR: [10, 10] }} {...fe} look={[4, -6]} gripR="open" shadow={false} wound={{ legR: 0.6, chest: true, dirt: 1, tear: true }} /></g>
  <Ink id={`${id}s`} x={300} y={hy + 290} s={1.4} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 24, tilt: 8 }), tR: [140, -318], tL: [130, -190] }} {...fs} look={[7, 6]} gripR="pinch" gripL="open" hold={<PocketWatch s={0.9} t={0} swing={3 * sn(t * 0.06)} />} />
  <g transform={`translate(${300 + 200} ${hy - 40})`}><Glow id={`${id}w`} r={170} /></g>
  <HoleFront x={540} y={hy} w={380} /></g>;
const S9: React.FC<ShotP> = ({ t, u }) => <g><Forest G={1500} t={t} id="f9" />
  <Cam u={u} t={t} k={[[0, 600, 1100, 1.35], [1, 610, 1080, 1.5]]}><Pair t={t} id="s9" hy={1460} fs={face(t, [[0, "scared"], [60, "worried"]], 2)} fe={face(t, [[0, "pain"]], 3)} /></Cam>
  <Snowfall t={t * 0.7} n={60} /><Line u={u} at={0.15} y={420} lines={["KEEP IT TICKING..."]} /></g>;
const S10: React.FC<ShotP> = ({ t, u }) => <g><Forest G={1500} t={t} id="f10" />
  <Cam u={u} t={t} k={[[0, 540, 1090, 1.5], [1, 550, 1070, 1.62]]}><Pair t={t} id="s10" hy={1460} fs={face(t, [[0, "sad"], [80, "determined"]], 2)} fe={face(t, [[0, "pain"], [40, "relief"]], 3)} /></Cam>
  <Snowfall t={t * 0.5} n={50} />
  <Line u={u} at={0.04} out={0.5} y={400} lines={["...TILL I'M HOME."]} /><Line u={u} at={0.55} y={400} lines={["I SWEAR."]} s={1.15} /></g>;
const S11: React.FC<ShotP> = ({ t, u }) => { const still = sm(0.35, 0.6, u);
  return <g><Forest G={1500} t={t} id="f11" />
    <Cam u={u} t={t} k={[[0, 560, 1180, 1.0], [1, 560, 1200, 1.12]]} hand={0.4}><Pair t={t} id="s11" hy={1480} still={still} fs={{ face: "sad", blink: 0.35 }} fe={{ face: "calm", blink: still }} /></Cam>
    <Snowfall t={t * 0.35} n={110} /></g>; };

// 12. alone with the watch, the song builds back (31.9-33.75 s)
const S12: React.FC<ShotP> = ({ t, u }) => <g><Forest G={1500} t={t} id="f12" />
  <Cam u={u} t={t} k={[[0, 540, 980, 1.6], [1, 540, 960, 2.0]]} hand={0.5}>
    <Ink id="s12s" x={540} y={1760} s={1.6} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 12, tilt: 10 }), tR: [60, -250], tL: [50, -240] }} face="grim" look={[3, 7]} gripR="pinch" gripL="open" hold={<PocketWatch s={0.95} t={t * 5} />} />
    <g transform="translate(640 1450)"><Glow id="s12w" r={200} o={1 + u} /></g>
    <HoleFront x={540} y={1500} w={420} />
  </Cam>
  <Snowfall t={t * 0.5} n={70} /></g>;

// 13. DROP: he winds it every day: trench rain / march / ship home, one bar each (33.75-39.4 s)
const S13: React.FC<ShotP> = ({ t, u }) => { const part = u < 1 / 3 ? 0 : u < 2 / 3 ? 1 : 2, uu = (u * 3) % 1, G = 1500, wind = <PocketWatch s={0.9} t={t * 6} />;
  return <g>
    {part === 0 && <g><RainTrench G={G} t={t} /><Cam u={uu} t={t} k={[[0, 540, 1150, 1.4], [1, 540, 1120, 1.55]]}>
      <Ink id="s13a" x={540} y={G} s={1.5} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 14, hipY: -43 }), footR: [74, 0], footL: [62, -2], tR: [80, -230], tL: [64, -220] }} face="grim" look={[5, 4]} gripR="pinch" gripL="pinch" hold={wind} />
      <g transform="translate(650 1230)"><Glow id="s13aw" r={140} /></g></Cam></g>}
    {part === 1 && <g><March G={G} t={t} /><Cam u={uu} t={t} k={[[0, 520, 1140, 1.3], [1, 560, 1140, 1.4]]}>
      <Ink id="s13b" x={500 + 60 * uu} y={G} s={1.5} t={t} kit={SOLDIER} pose={{ ...inkStand(t, 2, { lean: 6 }), legR: [12 * sn(t * 0.2), 8], legL: [-12 * sn(t * 0.2), 8], tR: [74, -260] }} face="determined" look={[5, 3]} gripR="pinch" hold={wind} />
      <g transform={`translate(${610 + 60 * uu} 1150)`}><Glow id="s13bw" r={140} /></g></Cam></g>}
    {part === 2 && <g><ShipDeck G={G} t={t} /><Cam u={uu} t={t} k={[[0, 540, 1100, 1.3], [1, 540, 1080, 1.45]]}>
      <Ink id="s13c" x={460} y={G} s={1.5} t={t} kit={SOLDIER_HOME} pose={{ ...inkStand(t, 2, { lean: 4 }), tR: [80, -270] }} face="sad" look={[6, 2]} gripR="pinch" hold={wind} />
      <g transform="translate(580 1140)"><Glow id="s13cw" r={140} /></g></Cam></g>}
    <Line u={u} at={0.04} y={380} lines={["I WOUND IT", "EVERY DAY."]} who="GRANDPA" /></g>; };

// 14. 1945, Eddie's front porch: his mother closes his hand around the watch (39.4-43.1 s)
const S14: React.FC<ShotP> = ({ t, u }) => { const G = 1520, k = sm(0.3, 0.6, u);
  return <g><Porch G={G} t={t} />
    <Cam u={u} t={t} k={[[0, 540, 1120, 1.1], [1, 540, 1100, 1.22]]}>
      <Ink id="s14s" x={330} y={G} s={1.5} t={t} kit={SOLDIER_HOME} pose={{ ...inkStand(t, 2, { lean: 8 }), tR: [150 - 20 * k, -200] }} {...face(t, [[0, "sad"], [120, "guilt"]], 2)} look={[6, 1]} gripR={k > 0.5 ? "fist" : "open"} />
      <Ink id="s14m" x={760} y={G} s={1.4} t={t} flip kit={MOM} pose={{ ...inkStand(t, 4, { lean: 10 }), tR: [140 + 30 * k, -214], tL: [120 + 40 * k, -190] }} {...face(t, [[0, "sad"], [90, "relief"]], 4)} look={[-6, 2]} gripR="open" gripL="open" />
      <g transform={`translate(${545 - 10 * k} ${G - 300})`}><Glow id="s14w" r={150} /><PocketWatch s={1.35} t={0} swing={-70} /></g>
    </Cam>
    <NameTag x={760} y={640} label="EDDIE'S MOM" o={tag(u)} />
    <Line u={u} at={0.35} y={380} lines={["HE WANTED YOU", "TO HAVE IT."]} c="#FFFFFF" /></g>; };

// 15. present: grandpa, eyes down (43.1-46.9 s)
const S15: React.FC<ShotP> = ({ t, u }) => { const G = 1480;
  return <g><Home G={G} t={t} />
    <Cam u={u} t={t} k={[[0, 690, 1160, 1.8], [1, 690, 1130, 2.0]]} hand={0.5}>
      <Armchair x={700} y={G} s={1.5} />
      <Ink id="s15g" x={700} y={G} s={1.5} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 12 })} face="sad" blink={0.3} look={[-2, 8]} />
      <Armchair x={700} y={G} s={1.5} front />
    </Cam>
    <Line u={u} at={0.05} out={0.48} y={360} lines={["HE NEVER", "CAME HOME."]} />
    <Line u={u} at={0.52} y={360} lines={["SO I STOPPED IT."]} /></g>; };

// 16. the kid looks at the watch, then up at him (46.9-49.7 s)
const S16: React.FC<ShotP> = ({ t, u }) => { const G = 1480, up = sm(0.25, 0.45, u);
  return <g><Home G={G} t={t} />
    <Cam u={u} t={t} k={[[0, 420, 1000, 1.55], [1, 420, 980, 1.7]]}>
      <Ink id="s16k" x={360} y={G} s={1.4} t={t} kit={KID} pose={{ ...inkStand(t, 1), tR: [70, -240] }} face={up > 0.5 ? "determined" : "sad"} look={[6, 6 - 12 * up]} gripR="pinch" hold={<PocketWatch s={0.9} />} />
      <g transform={`translate(460 ${G - 220})`}><Glow id="s16w" r={170} /></g>
    </Cam>
    <Line u={u} at={0.4} y={380} lines={["CAN I KEEP IT", "TICKING NOW?"]} /></g>; };

// 17. close: small fingers wind the crown, the second hand moves again, the glow grows (49.7-52.5 s)
const S17: React.FC<ShotP> = ({ t, u }) => { const go = sm(0.3, 0.42, u), sec = go * (t - 0.3 * 168) * 6 * 1.0;
  return <g><rect width={1080} height={1920} fill="#1A2238" />
    <g transform={`translate(540 1060) scale(${1 + 0.06 * u})`}><BigWatch id="s17" r={300} sec={Math.max(0, sec)} glow={1 + 0.8 * go} chain={false} />
      <Finger x={-82} y={-332 + 5 * sn(t * 0.5)} r={-8} s={0.62} /><Finger x={82} y={-332 - 5 * sn(t * 0.5)} r={188} s={0.62} /></g>
    <Line u={u} at={0.5} y={380} lines={["HE'D LIKE THAT."]} who="GRANDPA" /></g>; };

// 18. two-shot, then the end card, ending on frame 1's framing for the loop (52.5-56.25 s)
const S18: React.FC<ShotP> = ({ t, u }) => { const G = 1480;
  return <g><Home G={G} t={t} />
    <Cam u={u} t={t} k={[[0, 560, 1100, 1.0], [0.7, 580, 1080, 1.1]]}>
      <Armchair x={720} y={G} s={1.4} />
      <Ink id="s18g" x={720} y={G} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t, { tR: [60, -200] })} face="happy" look={[-6, 3]} gripR="open" />
      <Armchair x={720} y={G} s={1.4} front />
      <Ink id="s18k" x={480} y={G} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean: 10 }), tR: [70, -250] }} face="happy" look={[5, -2]} gripR="pinch" hold={<PocketWatch s={0.95} t={t * 4} />} />
      <g transform={`translate(570 ${G - 230})`}><Glow id="s18w" r={200} o={1.2} /></g>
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
