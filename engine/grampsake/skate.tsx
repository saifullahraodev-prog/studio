// Grampsake Short #2 "The lake kept his skate. He kept the boy." (script: videos/2026-12-27-gs-ice-skate/script.md).
// 17 shots on the ELECTROSOULS grid (skate-beat.ts). Shot props: t = frames into the shot, d = shot length (frames), u = t / d.
// Story logic: Tommy pulls off one skate and reaches it out to Billy (a real reach rescue, from lying flat); Billy's grip slips and he goes
// under holding it; Tommy plunges his arm in and finds his hand; the chain of nine pulls them out. The lake keeps the skate.
import React from "react";
import type { InkExpr, InkKit, InkPose } from "../stick/ink";
import { Ink, INKC, InkHand, inkStand } from "../stick/ink";
import { gait } from "../stick/motion";
import { WDefs } from "../stick/ink-world";
import { dr, face, handAt, nod, SEAT, swing, tag, tk } from "./life";
import { Glow, GRANDPA, KID, NameTag, SH } from "./kit";
import { DUR_S, FPS, STARTS, BEAT } from "./skate-beat";
import { Armchair, Breath, Cam, cl, Flash, Home, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { SKATE_HEEL, BILLY, Blades, Bubbles, CHAIN, chainN, chainPop, Counter, Cracks, Doorway, GRANDPA_BILLY, HoleBack, HoleFront, Lake, Photo, Prone, proneHand, Rings, Skate, TOMMY, Under } from "./skate-sets";

export type ShotP = { t: number; d: number; u: number };
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
const TOMMY_SUIT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "suit", c: "#2E3440", inner: "#F4F1EA", tie: "#3E6FA6", pants: "#2E3440", shoe: "#1E1A18" } });
const BILLY_SUIT = K({ hair: "cowlick", hairC: "#C8763A", wear: { style: "suit", c: "#3A3A48", inner: "#F4F1EA", tie: "#C9A24A", pants: "#3A3A48", shoe: "#1E1A18" } });
const BRIDE = K({ hair: "bun", hairC: "#7A5A3A", wear: { style: "shirt", c: "#F4F1EA", skirt: "#F4F1EA", shoe: "#E9E2D2" } });
const SON = K({ hair: "side", hairC: "#6A4A30", wear: { style: "shirt", c: "#8FB8D8", pants: "#4A4A52", shoe: "#3A2C22" } });
const DAUGHTER = K({ hair: "bun", hairC: "#C8763A", wear: { style: "cardigan", c: "#C9A24A", inner: "#F4F1EA", skirt: "#5A6A8A", shoe: "#3A2C22" } });
const g0 = (i: number, t: number) => STARTS[i] + t / FPS; // seconds into the Short
// a beat-locked spring step: n steps of size a, each one landing on a beat (for the heaves)
const steps = (sec: number, a: number) => { const b = Math.max(0, sec / BEAT), n = Math.floor(b), q = b - n, e = 1 - Math.exp(-q * 9) * Math.cos(q * 7); return a * (n + e); };
// world -> body space target for a figure at (x, y) with scale s
const bt = (x: number, y: number, s: number, w: V2, flip?: boolean): V2 => [((flip ? -1 : 1) * (w[0] - x)) / s - 6, (w[1] - y) / s + 4];

// ---------- the lake layout (all chain shots share it) ----------
const G = 1400, HX = 1700, HWD = 150, CS = 0.5, SP = 172.5; // ice line, hole centre + half width, chain scale, chain spacing (PROLONE * CS)
const SK = 0.5; // Tommy's skate held out ahead of him
// Tommy's hand x: lying 120 px back, slid up to the edge by the end of shot 6, then pulled back on every beat of the drop
const handX = (g: number) => 1350 + 110 * sm(11.5, 12.9, g) - (g >= 24.375 ? steps(g - 24.375, 62) : 0);
const tommyX = (g: number) => handX(g) - SP;
const kidFall = (j: number, g: number) => (j === 0 ? sm(6.62, 6.95, g) : sm(8.44 + (j - 1) * BEAT - 0.02, 8.44 + (j - 1) * BEAT + 0.24, g));
// the skate in Tommy's hand, lying flat with the blade pointing at the hole
const HeldSkate: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = SK, t }) => <g transform={`translate(${x - SKATE_HEEL[0] * s} ${y - SKATE_HEEL[1] * s})`}><Skate s={s} rust={0} lace={0.3 * sn(t * 0.1)} /></g>;
// the whole chain behind Tommy: kids 1..8 (counter 2..9); before their beat they stand on skates, then dive flat onto the ankles ahead
const Chain: React.FC<{ g: number; t: number; heave?: number; from?: number }> = ({ g, t, heave = 0, from = 1 }) => <g>{CHAIN.map((kit, k) => { const j = k + 1; if (j < from) return null;
  const x = tommyX(g) - j * SP, q = kidFall(j, g), h = heave * Math.abs(sn((g - 24.375) / BEAT * Math.PI));
  return <g key={j}><Prone id={`ch${j}`} x={x} y={G} s={CS * (0.92 + ((j * 7) % 5) * 0.03)} t={t} kit={kit} keys={q < 1 ? [[0, "worried"], [20, "scared"]] : [[0, "strain"], [60 + j * 9, "determined"]]} fall={q} ph={j} heave={h} up={55 + (j % 3) * 8} />
    {q > 0.9 && q < 1 && <Cracks x={x + 120} y={G + 8} k={0.4} len={120} seed={j} s={0.6} />}</g>; })}</g>;
const TommyProne: React.FC<{ g: number; t: number; keys: [number, InkExpr][]; skate?: boolean; heave?: number; talk?: number; reach?: number; grip?: "fist" | "open" | "hold"; crawl?: number }> = ({ g, t, keys, skate = true, heave = 0, talk = 0, reach = 1, grip = "fist", crawl = 0 }) => {
  const x = tommyX(g), [hx, hy] = proneHand(x, G, CS, reach);
  return <g><Prone id="tom" x={x} y={G} s={CS} t={t} kit={TOMMY} keys={keys} fall={kidFall(0, g)} skates="L" heave={heave} talk={talk} reach={reach} gripR={grip} gripL={grip} up={60} crawl={crawl} />
    {skate && kidFall(0, g) > 0.8 && <HeldSkate x={hx} y={hy} t={t} />}</g>; };
// Billy in the hole (s = CS), chest above the water, both hands on the edge / the blade
const BillyIn: React.FC<{ t: number; depth: number; hand: V2; keys: [number, InkExpr][]; talk?: number; flail?: number }> = ({ t, depth, hand, keys, talk = 0, flail = 0 }) => {
  const by = G + depth, f1 = flail * 30 * sn(t * 0.45), f2 = flail * 30 * sn(t * 0.45 + 2);
  return <Ink id="bil" x={HX} y={by} s={CS} t={t} flip kit={BILLY} pose={{ ...inkStand(t, 5, { lean: 12, tilt: -6 }), tR: add2(bt(HX, by, CS, hand, true), [f1, -f1 * 0.6]), tL: add2(bt(HX, by, CS, [hand[0] + 34, hand[1] + 6], true), [f2, -f2 * 0.6]) }}
    {...face(t, keys, 5)} talk={talk} look={[-7, -3]} gripR="fist" gripL="fist" shadow={false} />; };
const add2 = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];

// 1. close: the kid holds up ONE rusty skate, lace swinging (0-1.9 s)
const S1: React.FC<ShotP> = ({ t, u }) => { const up = 0.75 + 0.25 * sm(0, 0.5, u), kR: V2 = [110 + 3 * sn(t * 0.06), -300 - 30 * up + 3 * sn(t * 0.07)];
  const [hx, hy] = handAt(340, 2360, 3.6, kR);
  return <g><Cam u={u} t={t} k={[[0, 470, 900, 1.0], [1, 500, 920, 1.1]]} bg={<Home G={1480} t={t} lamp={0.8} />}>
    <g transform={`translate(${hx + 120} ${hy + 220})`}><Glow id="s1g" r={460} /></g>
    <Ink id="s1k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: -3 + 2 * sn(t * 0.05), tilt: 3 + nod(u, t, 0.06, 0.8, 2) }), tR: kR }} {...face(t, [[0, "curious"], [60, "worried"]])} talk={tk(u, t, 0.05, 0.85)} look={[6, 4]} gripR="pinch" shadow={false} />
    <g transform={`translate(${hx} ${hy + 6})`}><Skate s={1.75} rust={1} lace={swing(t, 0, 0.6) + 0.4 * sn(t * 0.08)} r={6 * sn(t * 0.05) + swing(t, 0, 6)} /></g>
  </Cam>
  <NameTag x={330} y={470} label="KID" o={tag(u)} s={1.2} />
  <Line u={u} at={0.02} y={290} lines={["GRANDPA... WHERE'S", "THE OTHER SKATE?"]} s={0.9} /></g>; };

// 2. grandpa in his armchair, eyes down on his newspaper; on the second line he looks up (1.9-4.7 s)
const S2: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, up = sm(0.52, 0.7, u);
  return <g><Cam u={u} t={t} k={[[0, 700, 1080, 1.35], [0.5, 700, 1060, 1.42], [1, 690, 1000, 1.62]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={700} y={GH} s={1.5} />
      <Ink id="s2g" x={700} y={GH} s={1.5} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 12 - 12 * up + nod(u, t, 0.06, 0.45, 2) + nod(u, t, 0.55, 0.95, 2), lean: 12 - 6 * up, tR: dr([84, -116], t, 1, 2), tL: dr([74, -110], t, 2, 2) })}
        {...face(t, [[0, "calm"], [0.5 * 168, "sad"], [0.75 * 168, "calm"]], 1)} talk={tk(u, t, 0.06, 0.42) + tk(u, t, 0.56, 0.92)} look={[-4, 7 - 9 * up]} gripR="rest" />
      <Armchair x={700} y={GH} s={1.5} front />
    </Cam>
    <NameTag x={760} y={560} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.05} out={0.48} y={330} lines={["THE LAKE KEPT IT."]} />
    <Line u={u} at={0.54} y={330} lines={["...I KEPT THE BOY."]} c={SH.amberHi} /></g>; };

// 3. HARD CUT, 1963: Billy glides over the ice at dusk, CRACK, he drops through (4.7-6.6 s)
const S3: React.FC<ShotP> = ({ t, u }) => { const cr = sm(0.1, 0.2, u), fall = sm(0.18, 0.34, u), s = 1.0, bx = 1540 + 160 * sm(0, 0.2, u) - 0 * fall;
  const by = G + 236 * s * fall + 8 * s * sn(t * 0.2) * sm(0.34, 0.5, u), gl = gait(t * 1.4, { lean: 6 }) as InkPose, fl = sm(0.3, 0.5, u);
  const pose: InkPose = fall > 0 ? { ...inkStand(t, 5, { lean: 6, tilt: -8 }), tR: [-40 + 40 * sn(t * 0.5) * fl, -340 + 30 * sn(t * 0.45)], tL: [30 + 40 * sn(t * 0.5 + 2) * fl, -330 + 30 * sn(t * 0.45 + 2)] } : { ...gl, tR: [70, -150], tL: [-40, -160] };
  return <g><Cam u={u} t={t} k={[[0, 1640, 1180, 1.25], [0.2, 1680, 1200, 1.32], [1, 1700, 1230, 1.5]]} jolt={sm(0.16, 0.2, u) * (1 - sm(0.3, 0.45, u))} bg={<Lake G={G} t={t} />}>
      <Cracks x={HX} y={G + 6} k={cr} len={420} seed={2} />
      {fall > 0 && <HoleBack x={HX} y={G} w={HWD * 1.25 * sm(0.17, 0.22, u)} t={t} />}
      <Ink id="s3b" x={bx} y={by} s={s} t={t} flip={u > 0.2} kit={BILLY} pose={pose} {...face(t, [[0, "happy"], [0.14 * 112, "shocked"], [0.45 * 112, "scared"]], 5)} talk={tk(u, t, 0.45, 0.95)} look={[u > 0.2 ? -2 : 6, -6]} gripR="open" gripL="open" shadow={fall === 0} />
      {fall === 0 && <Blades x={bx} y={G} s={s} pose={pose} />}
      {fall > 0 && <HoleFront x={HX} y={G} w={HWD * 1.25 * sm(0.17, 0.22, u)} t={t} splash={sm(0.2, 0.55, u)} />}
    </Cam>
    <NameTag x={540} y={600} label="BILLY, 1963" o={tag(u, 0.02)} />
    <Flash k={0.8 * (1 - sm(0, 0.06, u))} />
    <Line u={u} at={0.42} y={440} lines={["HELP!"]} s={1.5} /></g>; };

// 4. young Tommy dives flat on the ice, his skate already pulled off and held out ahead; counter 1 (6.6-8.4 s)
const S4: React.FC<ShotP> = ({ t, u }) => { const g = g0(3, t), n = chainN(g);
  return <g><Cam u={u} t={t} k={[[0, 1380, 1170, 1.45], [1, 1440, 1180, 1.62]]} jolt={sm(0.12, 0.2, u) * (1 - sm(0.3, 0.4, u)) * 0.6} bg={<Lake G={G} t={t} />}>
      <Cracks x={HX} y={G + 6} k={1} len={420} seed={2} />
      <HoleBack x={HX} y={G} w={HWD} t={t} />
      <BillyIn t={t} depth={120} hand={[HX - HWD + 6, G - 4]} keys={[[0, "scared"]]} flail={0.7} />
      <HoleFront x={HX} y={G} w={HWD} t={t} />
      <TommyProne g={g} t={t} keys={[[0, "determined"]]} talk={tk(u, t, 0.18, 0.9)} />
      <Breath x={tommyX(g) + 330} y={G - 60} t={t} />
    </Cam>
    <NameTag x={420} y={1010} label="TOMMY" o={tag(u, 0.25)} />
    <Counter n={n} pop={chainPop(g)} />
    <Line u={u} at={0.16} y={330} lines={["LIE DOWN!", "GRAB MY FEET!"]} /></g>; };

// 5. the chain: a kid dives flat on every beat, mittens on the ankles ahead, 2..7, the camera runs back along them (8.4-11.25 s)
const S5: React.FC<ShotP> = ({ t, u }) => { const g = g0(4, t), n = chainN(g), cx = 1080 - 900 * sm(0, 1, u);
  return <g><Cam u={u} t={t} k={[[0, 1200, 1170, 1.55], [1, 420, 1160, 1.35]]} bg={<Lake G={G} t={t} />}>
      <Cracks x={HX} y={G + 6} k={1} len={420} seed={2} />
      <HoleBack x={HX} y={G} w={HWD} t={t} />
      <BillyIn t={t} depth={120} hand={[HX - HWD + 6, G - 4]} keys={[[0, "scared"]]} flail={0.5} />
      <HoleFront x={HX} y={G} w={HWD} t={t} />
      <TommyProne g={g} t={t} keys={[[0, "strain"]]} />
      <Chain g={g} t={t} />
      <Breath x={cx} y={G - 60} t={t} />
    </Cam>
    <Counter n={n} pop={chainPop(g)} /></g>; };

// 6. wide: 8, 9, the chain is complete; it shoves Tommy up to the edge, Billy grabs the blade (11.25-13.1 s)
const S6: React.FC<ShotP> = ({ t, u }) => { const g = g0(5, t), n = chainN(g), [hx, hy] = proneHand(tommyX(g), G, CS), tip: V2 = [hx + 78, hy + 4], grab = sm(0.6, 0.8, u);
  const hand: V2 = [HX - HWD + 6 + (tip[0] - (HX - HWD + 6)) * grab, G - 4 + (tip[1] - G + 4) * grab];
  return <g><Cam u={u} t={t} k={[[0, 600, 1080, 0.6], [0.45, 820, 1100, 0.66], [1, 1420, 1170, 1.15]]} bg={<Lake G={G} t={t} />}>
      <Cracks x={HX} y={G + 6} k={1} len={420} seed={2} /><Cracks x={hx} y={G + 8} k={sm(0.1, 0.5, u)} len={260} seed={5} />
      <HoleBack x={HX} y={G} w={HWD} t={t} />
      <BillyIn t={t} depth={120 - 20 * grab} hand={hand} keys={[[0, "scared"], [0.7 * 112, "strain"]]} flail={0.6 * (1 - grab)} />
      <HoleFront x={HX} y={G} w={HWD} t={t} />
      <TommyProne g={g} t={t} keys={[[0, "strain"], [0.6 * 112, "determined"]]} crawl={0.5} />
      <Chain g={g} t={t} />
    </Cam>
    <Counter n={n} pop={chainPop(g)} /></g>; };

// 7. close: Billy's mitten on the blade, slipping, slipping (13.1-15.0 s)
const S7: React.FC<ShotP> = ({ t, u }) => { const slip = sm(0.25, 0.95, u), tr = 2.5 * sn(t * 0.9) * (1 - slip * 0.5);
  return <g><Cam u={u} t={t} k={[[0, 540, 980, 1.0], [1, 560, 990, 1.12]]} jolt={0.25} bg={<g><rect x={-300} y={-300} width={1700} height={2500} fill="#0E1A30" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-200 ${1050 + i * 110} Q 540 ${1030 + i * 110 + 14 * sn(t * 0.08 + i)} 1300 ${1050 + i * 110}`} stroke="#3A5A8A" strokeWidth={5} fill="none" opacity={0.6} />)}
      <path d="M-300 860 H 380 Q 420 900 400 1010 H -300 Z" fill="#CFDCEC" stroke={ink} strokeWidth={6} /><path d="M-300 1010 H 400 V 1060 H -300 Z" fill="#8FA8C8" stroke={ink} strokeWidth={5} /></g>}>
      {/* Tommy's sleeve from the left, his fist round the heel of the skate */}
      <path d="M-300 960 Q 100 930 380 905" stroke={ink} strokeWidth={112} strokeLinecap="round" fill="none" /><path d="M-300 960 Q 100 930 380 905" stroke={TOMMY.wear!.c} strokeWidth={98} strokeLinecap="round" fill="none" />
      <g transform={`translate(${420 + 30 * 2.4} ${900 - 104 * 2.4})`}><Skate s={2.4} rust={0} lace={0.4 * sn(t * 0.1)} wet={1} /></g>
      <g transform={`translate(${420 + tr} 900) scale(6)`}><InkHand grip="fist" /></g>
      {/* Billy's arm from the water, his mitten on the toe of the blade, sliding off */}
      {(() => { const mx = 790 + 120 * slip + tr, my = 1000 + 90 * slip * slip, d = `M1250 1800 Q ${mx + 260} ${my + 380} ${mx + 40} ${my + 60}`;
        return <g><path d={d} stroke={ink} strokeWidth={104} strokeLinecap="round" fill="none" /><path d={d} stroke={BILLY.wear!.c} strokeWidth={90} strokeLinecap="round" fill="none" />
          <g transform={`translate(${mx} ${my}) rotate(${-120 + 40 * slip}) scale(6.2)`}><InkHand grip={slip > 0.85 ? "open" : "fist"} c={BILLY.wear!.hatC} /></g></g>; })()}
    </Cam>
    <Line u={u} at={0.3} y={360} lines={["HOLD ON-"]} who="TOMMY" s={1.1} /></g>; };

// 8. SILENCE. Billy goes under with the skate; the water closes; Tommy's hand is empty. The counter freezes at 9 (15.0-17.8 s)
const S8: React.FC<ShotP> = ({ t, u }) => { const g = g0(7, t), [hx, hy] = proneHand(tommyX(g), G, CS), down = sm(0.04, 0.3, u), gone = down > 0.98;
  return <g><Cam u={u} t={t} k={[[0, 1520, 1200, 1.55], [1, 1600, 1230, 1.85]]} bg={<Lake G={G} t={t} />}>
      <Cracks x={HX} y={G + 6} k={1} len={420} seed={2} />
      <HoleBack x={HX} y={G} w={HWD} t={t} />
      {!gone && <BillyIn t={t} depth={100 + 300 * down} hand={[hx + 78 + 40 * down, hy + 30 + 200 * down]} keys={[[0, "scared"], [20, "shocked"]]} />}
      {!gone && <HeldSkate x={hx + 30 * down + 40 * down} y={hy + 150 * down} t={t} />}
      <HoleFront x={HX} y={G} w={HWD} t={t} />
      <Rings x={HX} y={G} w={HWD} k={sm(0.2, 1, u) * 1.6} />
      <TommyProne g={g} t={t} skate={false} keys={[[0, "shocked"], [0.5 * 168, "scared"]]} grip="open" crawl={0.15} />
    </Cam>
    <Counter n={9} pop={0} o={0.45} /></g>; };

// 9. under the ice: Tommy's arm plunges into the black water and searches; the skate sinks away; a mitten (empty); then a hand (17.8-22.5 s)
const S9: React.FC<ShotP> = ({ t, u }) => { const hx = 540, top = 380;
  const path: [number, V2][] = [[0, [540, 300]], [0.14, [560, 860]], [0.28, [390, 990]], [0.42, [690, 1060]], [0.52, [720, 1110]], [0.6, [600, 1080]], [0.78, [560, 1150]], [0.9, [560, 1190]], [1, [565, 1200]]];
  let p: V2 = path[0][1]; for (let i = 1; i < path.length; i++) if (u >= path[i - 1][0]) { const a = path[i - 1], b = path[i], e = sm(a[0], b[0], u); p = [a[1][0] + (b[1][0] - a[1][0]) * e, a[1][1] + (b[1][1] - a[1][1]) * e]; }
  p = [p[0] + 8 * sn(t * 0.07), p[1] + 6 * sn(t * 0.09)];
  const mitt: V2 = [740 + 260 * sm(0.5, 0.9, u), 1180 - 60 * u + 20 * sn(t * 0.04)], grabM = sm(0.48, 0.52, u) * (1 - sm(0.56, 0.6, u));
  const bh: V2 = [560 + 6 * sn(t * 0.05), 1820 - 610 * sm(0.62, 0.86, u)], clasp = sm(0.84, 0.9, u);
  const sk: V2 = [620 - 140 * u, 760 + 1200 * sm(0, 0.75, u)];
  const elbow: V2 = [hx + (p[0] - hx) * 0.35 + 60, top + (p[1] - top) * 0.5];
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.0], [0.7, 550, 1000, 1.05], [1, 560, 1120, 1.3]]} bg={<Under t={t} hx={hx} top={top} />}>
      {/* the skate sinking into the dark: the lake keeps it */}
      <g transform={`translate(${sk[0]} ${sk[1]})`} opacity={1 - sm(0.55, 0.8, u)}><Skate s={0.9} rust={0} r={-40 + 60 * u} wet={1} /></g>
      <Bubbles x={hx} y={top + 300} t={t} n={8} k={0.7} />
      {/* Billy's empty mitten drifting past */}
      <g transform={`translate(${mitt[0]} ${mitt[1]}) rotate(${40 + 30 * sn(t * 0.03)}) scale(5)`} opacity={1 - sm(0.8, 0.95, u)}><InkHand grip="open" c={BILLY.wear!.hatC} /></g>
      {/* Billy's bare hand rising from below */}
      <path d={`M${bh[0] + 30} 2300 Q ${bh[0] + 40} ${bh[1] + 300} ${bh[0]} ${bh[1] + 60}`} stroke={ink} strokeWidth={70} strokeLinecap="round" fill="none" /><path d={`M${bh[0] + 30} 2300 Q ${bh[0] + 40} ${bh[1] + 300} ${bh[0]} ${bh[1] + 60}`} stroke={BILLY.wear!.c} strokeWidth={58} strokeLinecap="round" fill="none" opacity={0.85} />
      <g transform={`translate(${bh[0]} ${bh[1]}) rotate(-90) scale(5.2)`}><InkHand grip={clasp > 0.5 ? "fist" : "open"} /></g>
      <Bubbles x={bh[0]} y={bh[1]} t={t + 40} n={6} k={sm(0.62, 0.7, u)} />
      {/* Tommy's arm: coat sleeve from the hole, down to the searching hand */}
      <path d={`M${hx} ${top - 60} Q ${elbow[0]} ${elbow[1]} ${p[0]} ${p[1] - 70}`} stroke={ink} strokeWidth={84} strokeLinecap="round" fill="none" /><path d={`M${hx} ${top - 60} Q ${elbow[0]} ${elbow[1]} ${p[0]} ${p[1] - 70}`} stroke={TOMMY.wear!.c} strokeWidth={72} strokeLinecap="round" fill="none" />
      <g transform={`translate(${p[0]} ${p[1]}) rotate(90) scale(5.4)`}><InkHand grip={clasp > 0.5 || grabM > 0.5 ? "fist" : "open"} /></g>
    </Cam>
    <g opacity={0.35}><Counter n={9} pop={0} /></g></g>; };

// 10. close on Tommy, face at the water: his eyes snap open (22.5-24.4 s)
const S10: React.FC<ShotP> = ({ t, u }) => { const g = g0(9, t), x = tommyX(g) + 40;
  return <g><Cam u={u} t={t} k={[[0, x + 300, G - 70, 2.6], [1, x + 300, G - 80, 2.9]]} bg={<Lake G={G} t={t} />}>
      <HoleBack x={HX} y={G} w={HWD} t={t} />
      <Prone id="tom10" x={x} y={G} s={CS} t={t} kit={TOMMY} keys={[[0, "strain"], [0.3 * 112, "determined"]]} skates="L" reach={1} up={40} gripR="fist" talk={tk(u, t, 0.35, 0.8)} />
      <HoleFront x={HX} y={G} w={HWD} t={t} />
    </Cam>
    <Line u={u} at={0.34} y={420} lines={["GOT YOU."]} s={1.3} c={SH.amberHi} /></g>; };

// Billy pulled out on his back (nearer the camera than the chain), arms up to Tommy's hands, face up: tired, then relieved
const BillyBack: React.FC<{ t: number; hand: V2 }> = ({ t, hand }) => { const s = CS, X = hand[0] + 150, Y = G + 50 - 20 * s;
  const w = (p: V2): V2 => [-(p[1] - Y) / s, (p[0] - X) / s]; // world -> body for a figure rotated -90 (lying on its back, head to -x)
  const pose: InkPose = { lean: 0, tilt: -8 + 3 * sn(t * 0.07), hipY: 0, hipX: 0, footR: [0, 0], footL: [6, -4], tR: w(hand), tL: w([hand[0] + 6, hand[1] + 4]) };
  return <g transform={`translate(${X} ${Y}) rotate(-90)`}><Ink id="bil11" x={0} y={0} s={s} t={t} kit={BILLY} pose={pose} {...face(t, [[0, "exhausted"], [140, "relief"]], 5)} look={[2, -6]} gripR="fist" gripL="fist" shadow={false} wind={0} /></g>; };
// 11. DROP: "PULL!" The chain heaves back on every beat; Billy comes up out of the water and slides out with them (24.4-29.1 s)
const S11: React.FC<ShotP> = ({ t, u }) => { const g = g0(10, t), [hx, hy] = proneHand(tommyX(g), G, CS), rise = sm(0.02, 0.2, u), out = sm(0.18, 0.3, u);
    return <g><Cam u={u} t={t} k={[0, 0.3, 0.6, 1].map((q) => [q, Math.min(1520, handX(24.375 + q * 4.6875) + 130), 1170, 1.45 - 0.25 * q] as [number, number, number, number])} jolt={0.15} bg={<Lake G={G} t={t} />}>
      <Cracks x={HX} y={G + 6} k={1} len={420} seed={2} />
      <HoleBack x={HX} y={G} w={HWD} t={t} />
      {out < 0.5 && <BillyIn t={t} depth={260 - 160 * rise} hand={[hx + 6, hy + 4]} keys={[[0, "pain"]]} />}
      <HoleFront x={HX} y={G} w={HWD} t={t} splash={sm(0.02, 0.35, u)} />
      <TommyProne g={g} t={t} skate={false} keys={[[0, "strain"], [0.7 * 281, "relief"]]} heave={1} />
      <Chain g={g} t={t} heave={1} />
      {out >= 0.5 && <BillyBack t={t} hand={[hx, hy]} />}
    </Cam>
    <Line u={u} at={0.0} out={0.45} y={360} lines={["PULL!"]} s={1.8} /></g>; };

// 12. the shore, quiet: Billy on a fallen log, a coat round his shoulders, shivering; Tommy (one skate gone) stands with a hand on his
// shoulder; the other kids stand round them, out of breath, relieved. No cheering: the moment is heavy (owner 2026-12-27) (29.1-31.9 s)
const BILLY_COAT = K({ ...BILLY, wear: { ...BILLY.wear!, style: "coat", c: "#7A6A4E", inner: "#C9A24A", pants: "#3A4560" } }); // someone's dry coat, buttoned on him
const S12: React.FC<ShotP> = ({ t, u }) => { const GS = 1460, sh = 1.6 * sn(t * 1.3), s = 1.1, bx = 450, tx = 760, take = sm(0.15, 0.4, u);
  const meet: V2 = [606 + 4 * sn(t * 0.05), GS - 236 + 3 * sh], bR = bt(bx, GS, s, meet), tR = bt(tx, GS, s, [meet[0] + 14, meet[1] - 4], true);
  const back = [[110, 0, 0.84, "relief"], [230, 2, 0.82, "sad"], [870, 4, 0.84, "relief"], [990, 6, 0.82, "moved"]] as [number, number, number, InkExpr][];
  return <g><Cam u={u} t={t} k={[[0, 580, 1170, 1.05], [1, 590, 1150, 1.14]]} bg={<Lake G={GS} t={t} />}>
      {back.map(([x, j, ks, f], i) => { const y = GS - 80, fl = x > 540, pose: InkPose = { ...inkStand(t, j, { lean: (i % 2 ? 6 : 2) + 1.5 * sn(t * 0.08 + i), tilt: 6 + 2 * sn(t * 0.06 + i) }), tR: dr([30, -146], t, i, 4), tL: dr([16, -148], t, i + 2, 4) };
        return <g key={i}><Ink id={`ch12${i}`} x={x} y={y} s={ks} t={t} flip={fl} kit={CHAIN[j]} pose={pose} {...face(t, [[0, f]], i)} look={[fl ? -6 : 6, 4]} />
          <Blades x={x} y={y} s={ks} pose={pose} flip={fl} /><Breath x={x + (fl ? -40 : 40)} y={y - 270 * ks} t={t} ph={i} dir={fl ? -1 : 1} /></g>; })}
      {/* the fallen log */}
      <path d={`M${bx - 130} ${GS - 4} Q ${bx - 140} ${GS - 104} ${bx - 70} ${GS - 106} H ${bx + 100} Q ${bx + 140} ${GS - 100} ${bx + 130} ${GS - 4} Z`} fill="#5A4636" stroke={ink} strokeWidth={6} />
      <path d={`M${bx - 110} ${GS - 70} H ${bx + 100} M ${bx - 100} ${GS - 36} H ${bx + 90}`} stroke="#3E2E24" strokeWidth={4} opacity={0.6} />
      <path d={`M${bx - 130} ${GS - 100} Q ${bx} ${GS - 120} ${bx + 120} ${GS - 100}`} stroke="#E8EEF8" strokeWidth={10} fill="none" opacity={0.85} />
      {/* Billy on the log in a borrowed coat, shivering, reaching up; Tommy (one skate gone) bends and takes his hand */}
      <Ink id="s12b" x={bx} y={GS} s={s} t={t} kit={BILLY_COAT} pose={SEAT(t, { lean: 10 + sh, tilt: -4 + 2 * sn(t * 0.06), tR: [bR[0] * take + 70 * (1 - take), bR[1] * take - 150 * (1 - take)], tL: [40, -150 + sh] })} {...face(t, [[0, "exhausted"], [0.45 * 168, "moved"]], 5)} look={[6, -4]} gripR={take > 0.9 ? "fist" : "open"} gripL="fist" />
      <Blades x={bx} y={GS} s={s} pose={SEAT(t)} />
      <Ink id="s12t" x={tx} y={GS} s={s} t={t} flip kit={TOMMY} pose={{ ...inkStand(t, 1, { lean: 14 + sn(t * 0.05), tilt: 14 }), tR: [tR[0] * take + 40 * (1 - take), tR[1] * take - 150 * (1 - take)], tL: dr([20, -146], t, 3, 3) }} {...face(t, [[0, "relief"], [0.5 * 168, "moved"]], 1)} look={[-6, 6]} gripR={take > 0.9 ? "fist" : "open"} />
      <Blades x={tx} y={GS} s={s} pose={inkStand(t, 1)} flip only="L" />
      <Breath x={bx + 60} y={GS - 320} t={t} ph={1} /><Breath x={tx - 60} y={GS - 380} t={t} dir={-1} />
    </Cam>
    <Line u={u} at={0.1} y={360} lines={["NINE KIDS.", "ONE CHAIN."]} /></g>; };

// 13. two old photos: Tommy best man at Billy's wedding / then their kids, holding hands (31.9-34.7 s)
const S13: React.FC<ShotP> = ({ t, u }) => { const a = u < 0.5, k = a ? sm(0, 0.08, u) : sm(0.5, 0.58, u), GP = 1290;
  const veil = <path d="M-46 -96 Q -92 -50 -84 30 Q -58 10 -38 -56 Z" fill="#FFFFFF" opacity={0.7} stroke={ink} strokeWidth={2.5} />;
  return <g><Cam u={u} t={t} k={[[0, 540, 960, 1.0], [0.5, 540, 950, 1.04], [0.51, 540, 960, 1.0], [1, 540, 950, 1.04]]} hand={0.5}>
    {a ? <Photo k={k}><path d="M300 1290 V 760 Q 540 560 780 760 V 1290" fill="#D9B07A" stroke="#8A6A4A" strokeWidth={8} /><rect x={110} y={GP} width={860} height={80} fill="#C49A6A" />
        <Ink id="s13t" x={300} y={GP} s={1.0} t={t} kit={TOMMY_SUIT} pose={{ ...inkStand(t, 1), tR: [60, -150], tL: [20, -140] }} {...face(t, [[0, "happy"]], 1)} look={[6, -1]} />
        <Ink id="s13b" x={560} y={GP} s={1.0} t={t} kit={BILLY_SUIT} pose={{ ...inkStand(t, 2), tR: [96, -128], tL: [20, -140] }} {...face(t, [[0, "happy"]], 2)} look={[6, -2]} gripR="open" />
        <Ink id="s13w" x={760} y={GP} s={1.0} t={t} flip kit={BRIDE} pose={{ ...inkStand(t, 3), tR: [96, -128], tL: [30, -140] }} {...face(t, [[0, "happy"]], 3)} look={[-6, -2]} gripR="open" headProp={veil} />
      </Photo>
      : <Photo k={k}><rect x={110} y={460} width={860} height={830} fill="#CFE0C0" /><rect x={110} y={GP} width={860} height={80} fill="#9AB07A" />
        <Ink id="s13s" x={400} y={GP} s={1.05} t={t} kit={SON} pose={{ ...inkStand(t, 4), tR: [100, -180], tL: [20, -140] }} {...face(t, [[0, "happy"]], 4)} look={[6, -2]} gripR="open" />
        <Ink id="s13d" x={622} y={GP} s={1.05} t={t} flip kit={DAUGHTER} pose={{ ...inkStand(t, 5), tR: [100, -180], tL: [20, -140] }} {...face(t, [[0, "happy"]], 5)} look={[-6, -2]} gripR="open" />
      </Photo>}
    </Cam>
    <Line u={u} at={0.06} out={0.46} y={330} lines={["BEST MAN."]} />
    <Line u={u} at={0.56} y={330} lines={["THEIR KIDS."]} c={SH.amberHi} /></g>; };

// 14. present: grandpa looks up. "THAT BOY WAS BILLY." The kid, slowly: "...GRANDPA BILLY?!" (34.7-38.4 s)
const S14: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, d = 225, wow = sm(0.5, 0.6, u), kR: V2 = dr([90, -240], t, 0, 3);
  return <g><Cam u={u} t={t} k={[[0, 560, 1100, 1.0], [0.5, 560, 1090, 1.06], [1, 400, 1000, 1.4]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={760} y={GH} s={1.4} />
      <Ink id="s14g" x={760} y={GH} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 4 + nod(u, t, 0.04, 0.42, 3), tR: dr([84 + 20 * sm(0.06, 0.16, u) * (1 - sm(0.4, 0.5, u)), -116 - 30 * sm(0.06, 0.16, u) * (1 - sm(0.4, 0.5, u))], t, 1, 3) })} {...face(t, [[0, "calm"], [0.45 * d, "moved"]], 1)} talk={tk(u, t, 0.04, 0.42)} look={[-6, 1]} gripR="open" />
      <Armchair x={760} y={GH} s={1.4} front />
      <Ink id="s14k" x={300} y={GH} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { lean: -4 * wow, tilt: -8 * wow }), tR: kR, tL: [60 + 30 * wow, -160 - 70 * wow] }} {...face(t, [[0, "curious"], [0.5 * d, "shocked"], [0.78 * d, "aha"]])} talk={tk(u, t, 0.56, 0.92)} look={[6, -2 - 3 * wow]} gripR="pinch" gripL={wow > 0.5 ? "open" : "rest"} />
      {(() => { const [hx, hy] = handAt(300, GH, 1.25, kR); return <g transform={`translate(${hx} ${hy + 4})`}><Skate s={0.6} rust={1} lace={swing(t, 0.5 * d, 0.8)} r={swing(t, 0.5 * d, 10)} /></g>; })()}
    </Cam>
    <Line u={u} at={0.03} out={0.46} x={600} y={380} lines={["THAT BOY", "WAS BILLY."]} />
    <Line u={u} at={0.56} x={420} y={560} lines={["...GRANDPA", "BILLY?!"]} s={1.15} c={SH.amberHi} /></g>; };

// two mugs (world space, hanging straight from the fingers)
const Mug: React.FC<{ c?: string; steam?: number; t?: number }> = ({ c = "#E9DFC8", steam = 1, t = 0 }) => <g strokeLinejoin="round">
  <path d="M-10 6 h 56 v 58 q 0 14 -14 14 h -28 q -14 0 -14 -14 Z" fill={c} stroke={ink} strokeWidth={5} /><path d="M46 20 q 20 0 20 18 q 0 18 -20 18" fill="none" stroke={ink} strokeWidth={7} />
  {steam > 0 && [0, 18].map((o) => <path key={o} d={`M${8 + o} 0 q ${-10} -20 0 -40 q 10 -20 0 -40`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.35 * steam * (0.6 + 0.4 * sn(t * 0.1 + o))} />)}</g>;

// 15. GRANDPA BILLY in the doorway with two mugs, grinning: "TELLING THE LAKE STORY AGAIN?" (38.4-41.25 s)
const S15: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, walk = sm(0.15, 1, u), x = -250 + 330 * walk, gp = gait(walk * 330 / 1.25, { lean: 4 }) as InkPose;
  const tR: V2 = dr([88, -168], t, 1, 3), tL: V2 = dr([70, -172], t, 2, 3);
  const [rx, ry] = handAt(x, GH, 1.25, tR), [lx, ly] = handAt(x, GH, 1.25, tL);
  return <g><Cam u={u} t={t} k={[[0, -120, 1100, 1.15], [1, 20, 1100, 1.15]]} bg={<g><Home G={GH} t={t} /><Doorway x={-380} G={GH} open={1} /></g>}>
      <g transform={`translate(${lx - 16} ${ly - 2})`}><Mug c="#8FB8D8" t={t} /></g>
      <Ink id="s15b" x={x} y={GH} s={1.25} t={t} kit={GRANDPA_BILLY} pose={{ ...(u > 0.15 ? gp : inkStand(t, 3)), tilt: 4 + nod(u, t, 0.1, 0.7, 3), tR, tL }} {...face(t, [[0, "warm"], [0.6 * 168, "moved"]], 3)} talk={tk(u, t, 0.1, 0.72)} look={[6, -1]} gripR="fist" gripL="fist" />
      <g transform={`translate(${rx - 16} ${ry - 2})`}><Mug t={t} /></g>
    </Cam>
    <NameTag x={300} y={660} label="GRANDPA BILLY" o={tag(u, 0.06)} s={1.1} />
    <Line u={u} at={0.08} y={360} lines={["TELLING THE LAKE", "STORY AGAIN?"]} s={0.95} /></g>; };

// 16. quiet: Grandpa Billy stands by the armchair, one hand resting on its arm, his mug in the other; grandpa holds his mug in his lap;
// the kid, holding the skate, looks from one old man to the other. Natural standing + sitting, no comedy (41.25-45.0 s)
const S16: React.FC<ShotP> = ({ t, u }) => { const GH = 1480, d = 225, look2 = sm(0.45, 0.6, u), bxx = 1120, sB = 1.4;
  const gR: V2 = dr([92, -132], t, 1, 2), [grx, gry] = handAt(760, GH, 1.4, gR, true);
  const bR = bt(bxx, GH, sB, [760 + 186 * 1.4, GH - 232 * 1.4], true), bL: V2 = dr([56, -176], t, 4, 3), [blx, bly] = handAt(bxx, GH, sB, bL, true), kR: V2 = dr([80, -230], t, 0, 3);
  return <g><Cam u={u} t={t} k={[[0, 680, 1080, 0.96], [1, 680, 1060, 1.02]]} bg={<Home G={GH} t={t} />}>
      <Armchair x={760} y={GH} s={1.4} />
      <Ink id="s16g" x={760} y={GH} s={1.4} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 6 + nod(u, t, 0.5, 0.8, 2), tR: gR, tL: [gR[0] - 4, gR[1] + 6] })} {...face(t, [[0, "moved"], [0.5 * d, "warm"]], 1)} look={[-6, 4 - 6 * look2]} gripR="fist" gripL="fist" />
      <g transform={`translate(${grx - 22} ${gry - 30})`}><Mug c="#8FB8D8" t={t} /></g>
      <Armchair x={760} y={GH} s={1.4} front />
      <Ink id="s16b" x={bxx} y={GH} s={sB} t={t} flip kit={GRANDPA_BILLY} pose={{ ...inkStand(t, 3, { lean: 8, tilt: 8 + nod(u, t, 0.2, 0.5, 2) }), tR: bR, tL: bL }} {...face(t, [[0, "warm"], [0.6 * d, "moved"]], 3)} look={[-6, 5]} gripR="open" gripL="fist" />
      <g transform={`translate(${blx - 18} ${bly - 4})`}><Mug t={t} /></g>
      <Ink id="s16k" x={300} y={GH} s={1.25} t={t} kit={KID} pose={{ ...inkStand(t, 1, { tilt: -6 - 3 * look2, lean: -2 }), tR: kR }} {...face(t, [[0, "curious"], [0.5 * d, "warm"]])} look={[6, -4 - 3 * look2]} gripR="pinch" />
      {(() => { const [hx, hy] = handAt(300, GH, 1.25, kR); return <g transform={`translate(${hx} ${hy + 4})`}><Skate s={0.6} rust={1} lace={0.4 * sn(t * 0.08)} r={4 * sn(t * 0.05)} /></g>; })()}
    </Cam></g>; };

// 17. end: the kid holds up the skate again (frame-0 framing), both grandpas behind him; then the loop (45.0-47.8 s)
const S17: React.FC<ShotP> = ({ t, u }) => { const kR: V2 = [110 + 3 * sn(t * 0.06), -330 + 3 * sn(t * 0.07)], [hx, hy] = handAt(340, 2360, 3.6, kR);
  return <g><Cam u={u} t={t} k={[[0, 500, 920, 1.1], [1, 470, 900, 1.0]]} bg={<Home G={1480} t={t} lamp={0.9} />}>
    <Ink id="s17g" x={700} y={1480} s={1.35} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1), tR: dr([40, -150], t, 1, 3) }} {...face(t, [[0, "warm"]], 1)} look={[-6, 2]} />
    <Ink id="s17b" x={900} y={1480} s={1.35} t={t} flip kit={GRANDPA_BILLY} pose={{ ...inkStand(t, 3), tR: dr([40, -150], t, 2, 3) }} {...face(t, [[0, "moved"]], 3)} look={[-6, 2]} />
    <g transform={`translate(${hx + 120} ${hy + 220})`}><Glow id="s17gl" r={460} /></g>
    <Ink id="s17k" x={340} y={2360} s={3.6} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: -3 + 2 * sn(t * 0.05), tilt: 3 }), tR: kR }} {...face(t, [[0, "warm"]])} look={[6, 4]} gripR="pinch" shadow={false} />
    <g transform={`translate(${hx} ${hy + 6})`}><Skate s={1.75} rust={1} lace={0.4 * sn(t * 0.08)} r={6 * sn(t * 0.05)} /></g>
  </Cam>
  <Line u={u} at={0.05} out={0.5} y={300} lines={["NINE KIDS.", "ONE CHAIN."]} />
  <Line u={u} at={0.5} y={300} lines={["AND THAT'S WHY", "YOU'RE HERE."]} c={SH.amberHi} /></g>; };

export const SKATE_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17];
export const SKATE_LINES = ["GRANDPA... WHERE'S THE OTHER SKATE?", "THE LAKE KEPT IT. / ...I KEPT THE BOY.", "HELP! (the ice breaks)", "LIE DOWN! GRAB MY FEET! (1)", "(the chain: 2..7)",
  "(8, 9, Tommy slides to the edge)", "HOLD ON-", "(silence: Billy goes under with the skate)", "(under the ice: the search)", "GOT YOU.", "PULL! (drop)", "NINE KIDS. ONE CHAIN. (the shore)",
  "BEST MAN. / THEIR KIDS.", "THAT BOY WAS BILLY. / ...GRANDPA BILLY?!", "TELLING THE LAKE STORY AGAIN?", "(quiet: both grandpas, the kid looks up)", "NINE KIDS. ONE CHAIN. / AND THAT'S WHY YOU'RE HERE."];
// camera beat pulse per shot (drop shots hit every beat)
const AMP = [0, 0.004, 0.02, 0.012, 0.014, 0.014, 0.006, 0, 0, 0, 0.026, 0.018, 0.01, 0.008, 0.008, 0.01, 0.008];
export const pulseAt = (i: number, t: number) => { const g = STARTS[i] + t / FPS, q = (g % BEAT) / BEAT, down = Math.round(g / BEAT) % 4 === 0;
  return AMP[i] * (i >= 10 || i === 4 || i === 5 ? 1 : down ? 1 : 0) * Math.exp(-q * 7); };
export const SkateSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = SKATE_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} /></svg></PulseCtx.Provider>; };
export { DUR_S };
