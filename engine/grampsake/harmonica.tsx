// Grampsake Short #5 "His enemy answered his song every night" (script: videos/2026-12-30-gs-harmonica/script.md).
// 31 shots on the owner's track PULSE (harmonica-beat.ts: riser 0-19.9 s, the bass drop at 19.918 s, ends 53.64 s).
// Shot props: t = frames into the shot, d = shot length (frames), u = t / d, g = seconds into the Short.
import React from "react";
import type { InkExpr, InkKit } from "../stick/ink";
import { Ink, INKC, InkHand, inkStand } from "../stick/ink";
import { WDefs } from "../stick/ink-world";
import { dr, face, nod, SEAT, tag, tk } from "./life";
import { fontFamily, GRANDPA, KID, NameTag, SH } from "./kit";
import { BEAT, DROP_I, DUR_S, FPS, STARTS } from "./harmonica-beat";
import { Armchair, Breath, Cam, cl, Home, Line, PulseCtx, sm, Snowfall } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Doorway, Photo } from "./skate-sets";
import { L2, Soft, bt } from "./plane";
import { Shelling, SmokeCols, Candle, CHILD_A, CHILD_B, EMIL, Field, Harmonica, Ladder, NameBoard, Notes, OLD_EMIL, Orders, PAL, Rifle, RUNNER, Sandbags, SARGE, SongCounter, TOM, TrenchBack, TrenchFront,
  WIFE_E, WIFE_T, Whistle, YOUNG_EMIL, YOUNG_TOM } from "./harmonica-sets";

export type ShotP = { t: number; d: number; u: number; g: number };
const ink = INKC.ink, sn = Math.sin;
const LIP = 1380, G = 1500;
const pop = (u: number, at: number) => (u >= at ? Math.exp(-(u - at) * 30) : 0);
// three notes in a phrase: 0..1 between a and b
const ph3 = (u: number, a: number, b: number) => (u < a || u > b + 0.25 ? 0 : (u - a) / (b - a + 0.25));

// ---------- a man in his trench (feet below the sandbags) who can play the harmonica ----------
// play: 0 = harmonica held low in the hand, 1 = at the mouth (one hand at its far end, the arm below the face)
const HAT: V2 = [36, -291], HAND: V2 = [66, -289];
type ManP = { id: string; x: number; y: number; s: number; t: number; kit: InkKit; keys: [number, InkExpr][]; ph?: number; flip?: boolean; play?: number; look?: V2; tilt?: number; lean?: number;
  tL?: V2; gripL?: "rest" | "open" | "fist" | "pinch" | "hold"; comb?: string; names?: boolean; noHarm?: boolean; talk?: number; blink?: number; tR?: V2; headProp?: React.ReactNode };
const Man: React.FC<ManP> = ({ id, x, y, s, t, kit, keys, ph = 1, flip, play = 0, look = [7, 0], tilt = -3, lean = 4, tL, gripL = "rest", comb, names, noHarm, talk = 0, blink = 0, tR, headProp }) => {
  const low: V2 = dr([56, -190], t, ph, 2), hand = tR ?? L2(low, [HAND[0], HAND[1] + 2 * sn(t * 0.2)], play), atMouth = play > 0.6 && !noHarm;
  const H = <Harmonica s={0.75} comb={comb} names={names} />;
  return <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...inkStand(t, ph, { lean, tilt: tilt + (atMouth ? 0 : 6) }), tR: hand, tL: tL ?? dr([30, -175], t, ph + 1, 2) }} {...face(t, keys, ph)} look={look} talk={atMouth ? 0 : talk} blink={blink}
    gripR="pinch" gripL={gripL} headProp={headProp}
    mid={atMouth ? <g transform={`translate(${HAT[0]} ${HAT[1] + 2 * sn(t * 0.2)})`}>{H}</g> : undefined}
    hold={!atMouth && !noHarm ? <g transform="translate(16 0) scale(0.75)"><g transform="translate(26 0)"><Harmonica comb={comb} names={names} /></g></g> : undefined} />; };
// where the music comes out (world)
const mouth = (x: number, y: number, s: number, flip?: boolean): V2 => [x + (flip ? -1 : 1) * 70 * s, y - 292 * s];

// ===================== RISER (0-19.9 s): the hook, 40 nights, the dawn =====================
// 1. close: the kid's hands turn the dented harmonica; TOM · EMIL catches the lamp light
const Sleeve: React.FC<{ w: V2; side: 1 | -1; c: string; c2?: string }> = ({ w, side, c, c2 }) => <g transform={`translate(${w[0]} ${w[1]}) scale(${side} 1)`}>
  <path d="M-56 -42 L -776 558 L -684 662 L 16 42 Z" fill={c} stroke={ink} strokeWidth={6} strokeLinejoin="round" />{c2 && <path d="M-200 80 L -150 150 M -380 230 L -330 300 M -560 380 L -510 450" stroke={c2} strokeWidth={10} />}</g>;
const HandsHarm: React.FC<{ t: number; u: number; turn: number; glint: number; sleeve: string; check?: string; y?: number; s?: number }> = ({ t, turn, glint, sleeve, check, y = 1060, s = 7 }) => {
  const rot = -6 + 10 * turn + 1.5 * sn(t * 0.05), hw = 33 * s, c: V2 = [540, y + 4 * sn(t * 0.06)];
  const r = (rot * Math.PI) / 180, wL: V2 = [c[0] - (hw + 60) * Math.cos(r), c[1] - (hw + 60) * Math.sin(r) + 10], wR: V2 = [c[0] + (hw + 60) * Math.cos(r), c[1] + (hw + 60) * Math.sin(r) + 10];
  return <g><Sleeve w={wL} side={1} c={sleeve} c2={check} /><Sleeve w={wR} side={-1} c={sleeve} c2={check} />
    <g transform={`translate(${wL[0]} ${wL[1]}) rotate(${rot}) scale(6)`}><InkHand grip="hold" part="back" /></g><g transform={`translate(${wR[0]} ${wR[1]}) rotate(${rot}) scale(-6 6)`}><InkHand grip="hold" part="back" /></g>
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${rot}) scale(1 ${0.86 + 0.14 * Math.cos(turn * 2)})`}><Harmonica s={s} names glint={glint} /></g>
    <g transform={`translate(${wL[0]} ${wL[1]}) rotate(${rot}) scale(6)`}><InkHand grip="hold" part="front" /></g><g transform={`translate(${wR[0]} ${wR[1]}) rotate(${rot}) scale(-6 6)`}><InkHand grip="hold" part="front" /></g></g>; };
const S1: React.FC<ShotP> = ({ t, u }) => <g><Soft id="s1" c="#5A4632" o={0.55} /><g transform="translate(300 600)"><Glow2 /></g>
  <HandsHarm t={t} u={u} turn={sm(0.05, 0.8, u)} glint={sm(0.25, 0.7, u)} sleeve="#3F7FB8" check="#2E5E8E" />
  <Line u={u} at={0.04} y={330} lines={["GRANDPA... WHY ARE THERE", "TWO NAMES ON IT?"]} s={0.85} /></g>;
const Glow2: React.FC = () => <g><circle r={700} fill="#FFC98A" opacity={0.12} /><circle r={360} fill="#FFC98A" opacity={0.12} /></g>;
// 2. Grandpa in his armchair takes it gently in both hands
const GPA_X = 700, GPA_S = 1.5;
const gpaHolding = (t: number, keys: [number, InkExpr][], o: { talk?: number; tilt?: number; look?: V2; c?: V2; id?: string; play?: number } = {}) => { const c = o.c ?? [92, -150];
  return <g><Armchair x={GPA_X} y={G} s={GPA_S} />
    <Ink id={o.id ?? "gpa"} x={GPA_X} y={G} s={GPA_S} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: o.tilt ?? 8, tR: [c[0] - 22, c[1]], tL: [c[0] + 22, c[1] + 2] })} {...face(t, keys, 1)} talk={o.talk ?? 0} look={o.look ?? [-6, 4]}
      gripR="hold" gripL="hold" mid={<g transform={`translate(${c[0]} ${c[1]}) scale(0.8)`}><Harmonica names /></g>} />
    <Armchair x={GPA_X} y={G} s={GPA_S} front /></g>; };
const KidStand: React.FC<{ t: number; keys: [number, InkExpr][]; x?: number; s?: number; look?: V2; talk?: number }> = ({ t, keys, x = 300, s = 1.25, look = [6, -1], talk = 0 }) =>
  <Ink id="kid" x={x} y={G} s={s} t={t} kit={KID} pose={{ ...inkStand(t, 0, { lean: 4, tilt: -5 }), tR: dr([40, -150], t, 1, 3), tL: dr([20, -150], t, 2, 3) }} {...face(t, keys)} look={look} talk={talk} />;
const S2: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.45, 0.6, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1120, 1.45], [1, 580, 1100, 1.6]]} bg={<Home G={G} t={t} />}>
      {gpaHolding(t, [[0, "warm"], [0.5 * 100, "moved"]], { tilt: 12 - 12 * up, look: [-6, 6 - 9 * up], talk: tk(u, t, 0.06, 0.42) + tk(u, t, 0.56, 0.95) })}
      <KidStand t={t} keys={[[0, "curious"]]} />
    </Cam>
    <NameTag x={760} y={600} label="GRANDPA" o={tag(u)} s={1.2} />
    <Line u={u} at={0.05} out={0.5} y={330} lines={["BECAUSE IN 1944..."]} />
    <Line u={u} at={0.54} y={330} lines={["...MY ENEMY", "GAVE IT TO ME."]} c={SH.amberHi} /></g>; };
// 3. night, snow: young Tom alone in the trench lifts the harmonica and plays three notes
const TX = 430, TS = 1.5, TY = LIP + 250;
const S3: React.FC<ShotP> = ({ t, u }) => { const play = sm(0.25, 0.45, u), m = mouth(TX, TY, TS);
  return <g><Cam u={u} t={t} k={[[0, 520, 1200, 1.5], [1, 500, 1180, 1.65]]} bg={<TrenchBack t={t} id="t3" />}>
      <Man id="tom3" x={TX} y={TY} s={TS} t={t} kit={TOM} keys={[[0, "sad"], [0.45 * 100, "calm"]]} play={play} look={[7, 1]} />
      <Breath x={m[0] - 20} y={m[1] + 10} t={t} />
      <TrenchFront t={t} />
    </Cam>
    <Notes x={620} y={1060} k={ph3(u, 0.5, 0.85)} />
    <NameTag x={330} y={780} label="TOM, 1944" o={tag(u, 0.02)} s={1.1} /></g>; };
// the wide field from our trench: Tom's helmet over the sandbags at the bottom left, THEIR line far away
const TomPeek: React.FC<{ t: number; x?: number; play?: number; keys?: [number, InkExpr][] }> = ({ t, x = 260, play = 0, keys = [[0, "calm"]] }) =>
  <Man id="tomp" x={x} y={1560 + 290} s={1.15} t={t} kit={TOM} keys={keys} play={play} look={[5, -4]} tilt={-8} />;
const NearFront: React.FC = () => <g><rect x={-900} y={1572} width={2900} height={900} fill="#6A6650" /><Sandbags x0={-120} x1={1300} y={1560} /></g>;
// 4. wide: the dark snowy field. Silence...
const S4: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1100, 1.0], [1, 560, 1060, 1.08]]} bg={<Field t={t} id="f4" near={false} flare={1} />}><TomPeek t={t} /><NearFront /></Cam></g>;
// 5. ...the same three notes come back from THEIR trench. Tom freezes. 1
const S5: React.FC<ShotP> = ({ t, u }) => { const k = ph3(u, 0.05, 0.4);
  return <g><Cam u={u} t={t} k={[[0, 600, 1000, 1.1], [1, 620, 980, 1.25]]} bg={<Field t={t} id="f5" near={false} />}>
      <Notes x={640} y={860} k={k} dir={-1} s={0.7} />
      <TomPeek t={t} keys={[[0, "calm"], [0.3 * 50, "shocked"]]} /><NearFront />
    </Cam>
    <SongCounter n={u > 0.4 ? 1 : 0} pop={pop(u, 0.4)} /></g>; };
// 6. across the field: young Emil, a candle stub, his own harmonica
const EX = 640, ES = 1.5;
const S6: React.FC<ShotP> = ({ t, u }) => { const play = sm(0.0, 0.2, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1200, 1.6], [1, 580, 1190, 1.7]]} bg={<TrenchBack t={t} id="t6" />}>
      <Man id="emil6" x={EX} y={TY} s={ES} t={t} flip kit={EMIL} keys={[[0, "warm"]]} play={play} look={[7, 1]} comb="#9A4A3A" />
      <TrenchFront t={t} /><Candle x={250} y={LIP - 50} t={t} s={1.4} />
    </Cam>
    <Notes x={440} y={1060} k={ph3(u, 0.2, 0.6)} dir={-1} />
    <NameTag x={720} y={780} label="EMIL" o={tag(u, 0.02)} s={1.1} />
    <SongCounter n={1} o={0.6} /></g>; };
// 7. Tom plays again, smiling for the first time. 2 . 3 . 7
const S7: React.FC<ShotP> = ({ t, u }) => { const n = [2, 3, 7][Math.min(2, Math.floor(u * 3))];
  return <g><Cam u={u} t={t} k={[[0, 500, 1180, 1.75], [1, 500, 1170, 1.85]]} bg={<TrenchBack t={t} id="t7" />}>
      <Man id="tom7" x={TX} y={TY} s={TS} t={t} kit={TOM} keys={[[0, "warm"]]} play={1} look={[7, 0]} />
      <TrenchFront t={t} />
    </Cam>
    <Notes x={620} y={1040} k={(u * 3) % 1} />
    <SongCounter n={n} pop={pop((u * 3) % 1, 0)} /></g>; };
// 8. snowstorm: the tune through the snow. 12
const S8: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1100, 1.05], [1, 520, 1080, 1.12]]} bg={<Field t={t} sky="storm" id="f8" near={false} />}>
    <Notes x={380} y={1330} k={ph3(u, 0, 0.4)} s={0.9} /><Notes x={640} y={860} k={ph3(u, 0.35, 0.75)} dir={-1} s={0.6} />
    <TomPeek t={t} play={1} keys={[[0, "determined"]]} /><NearFront />
  </Cam><Snowfall t={t * 1.4} n={120} k={2.4} /><SongCounter n={12} pop={pop(u, 0)} /></g>;
// 9. Christmas night: a carol, answered; heads lift along both lines. 24
const S9: React.FC<ShotP> = ({ t, u }) => { const h = sm(0.2, 0.6, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1080, 1.0], [1, 540, 1060, 1.06]]} bg={<Field t={t} id="f9" heads={h} near={false} />}>
      <Notes x={640} y={860} k={ph3(u, 0.4, 0.8)} dir={-1} s={0.7} c="#FFE6A0" />
      {[620, 800, 980].map((x, i) => <Man key={i} id={`pal9${i}`} x={x} y={1560 + 300 - 30 * h} s={1.0} t={t} kit={i === 1 ? SARGE : PAL} keys={[[0, "warm"]]} ph={i + 2} noHarm look={[-4, -6]} />)}
      <TomPeek t={t} play={1} keys={[[0, "warm"]]} />
      <g transform="translate(470 1500)"><path d="M0 0 L -40 -10 L 0 -110 L 40 -10 Z" fill="#2E5A3A" stroke={ink} strokeWidth={4} /><circle cx={0} cy={-112} r={8} fill="#FFD24A" /></g>
      <NearFront />
    </Cam>
    <Notes x={380} y={1330} k={ph3(u, 0, 0.4)} s={0.9} c="#FFE6A0" />
    <SongCounter n={24} pop={pop(u, 0)} /></g>; };
// 10. over the sandbags a board "TOM"; across, a board "EMIL". 30
const S10: React.FC<ShotP> = ({ t, u }) => { const a = sm(0, 0.3, u), b = sm(0.35, 0.65, u);
  return <g><Cam u={u} t={t} k={[[0, 560, 1080, 1.1], [1, 600, 1020, 1.25]]} bg={<Field t={t} id="f10" near={false}>{b > 0 && <g transform={`translate(640 ${900 - 70 * b}) scale(0.45)`}><NameBoard word="EMIL" /></g>}</Field>}>
      <g transform={`translate(330 ${1560 - 170 * a + 4 * sn(t * 0.1)}) rotate(${-4 + 3 * sn(t * 0.07)})`}><NameBoard word="TOM" s={1.1} /></g>
      <NearFront />
    </Cam><SongCounter n={30} pop={pop(u, 0)} /></g>; };
// 11. Tom teaches the tune to the man next to him; the sergeant pretends not to hear. 36
const S11: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1180, 1.3], [1, 540, 1170, 1.38]]} bg={<TrenchBack t={t} id="t11" />}>
    <Man id="sg11" x={880} y={TY} s={1.35} t={t} flip kit={SARGE} keys={[[0, "calm"], [0.5 * 50, "warm"]]} ph={4} noHarm look={[-7, 2]} tilt={4} />
    <Man id="tom11" x={300} y={TY} s={TS} t={t} kit={TOM} keys={[[0, "warm"]]} play={0.2} look={[6, 2]} talk={tk(u, t, 0.05, 0.6)} />
    <Man id="pal11" x={590} y={TY} s={1.4} t={t} flip kit={PAL} keys={[[0, "curious"]]} ph={3} play={sm(0.5, 0.7, u)} comb="#6A5A4A" look={[7, 0]} />
    <TrenchFront t={t} />
  </Cam><SongCounter n={36} pop={pop(u, 0)} /></g>;
// 12. night 40, full moon: three notes, three back. 40
const S12: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 540, 1000, 1.05], [1, 540, 980, 1.12]]} bg={<Field t={t} sky="moon" id="f12" near={false} lights />}>
    <Notes x={640} y={860} k={ph3(u, 0.4, 0.75)} dir={-1} s={0.7} />
    <TomPeek t={t} play={1} keys={[[0, "warm"]]} x={300} /><NearFront />
  </Cam><Notes x={420} y={1330} k={ph3(u, 0, 0.35)} s={0.9} /><SongCounter n={40} pop={pop(u, 0)} /></g>;
// 13. a runner with a paper: ATTACK AT DAWN. 41 turns red
const S13: React.FC<ShotP> = ({ t, u }) => { const k = sm(0.05, 0.35, u);
  return <g><Soft id="s13" c="#2A3446" o={0.6} /><g opacity={0.9}><rect x={-100} y={1200} width={1300} height={800} fill="#FF6A20" opacity={0.18} /><Shelling t={t + 30} y={1720} id="s13w" n={3} x0={380} x1={720} /><SmokeCols t={t} y={1520} id="s13s" xs={[120, 960]} h={900} c="#1A1E2A" /></g>
    <g transform={`translate(560 ${1080 + 4 * sn(t * 0.08)}) rotate(${-4 + 2 * sn(t * 0.05)})`}><Orders k={k} s={2.1} /></g>
    <Sleeve w={[560 - 300, 1080 + 250]} side={1} c="#7B7D4E" /><g transform={`translate(${560 - 300} ${1080 + 250}) rotate(-30) scale(5.5)`}><InkHand grip="pinch" /></g>
    <Sleeve w={[560 + 300, 1080 + 250]} side={-1} c="#6E7244" /><g transform={`translate(${560 + 300} ${1080 + 250}) rotate(30) scale(-5.5 5.5)`}><InkHand grip="pinch" /></g>
    <Snowfall t={t} n={50} />
    <SongCounter n={41} red pop={pop(u, 0.3)} /></g>; };
// 14. Tom plays one last time. No answer. Snow settles on the harmonica
const S14: React.FC<ShotP> = ({ t, u }) => { const play = 1 - sm(0.55, 0.75, u);
  return <g><Cam u={u} t={t} k={[[0, 500, 1170, 1.8], [1, 510, 1160, 2.05]]} bg={<TrenchBack t={t} id="t14" flare={0.9} />}>
      <Man id="tom14" x={TX} y={TY} s={TS} t={t} kit={TOM} keys={[[0, "calm"], [0.45 * 100, "worried"], [0.75 * 100, "sad"]]} play={play} look={u > 0.45 ? [7, -3] : [7, 0]} />
      <TrenchFront t={t} snow={0.5} />
    </Cam>
    <Notes x={620} y={1040} k={ph3(u, 0.02, 0.3)} />
    <SongCounter n={41} red o={0.7} /></g>; };
// 15. grey dawn. The ladder. The sergeant lifts the whistle. Tom's face
const S15: React.FC<ShotP> = ({ t, u }) => { const lift = sm(0.15, 0.45, u);
  return <g><Cam u={u} t={t} k={[[0, 600, 1180, 1.3], [1, 520, 1170, 1.5]]} bg={<TrenchBack t={t} sky="dawn" id="t15" />}>
      <Ladder x={700} y={LIP + 300} h={520} />
      <Man id="sg15" x={880} y={TY} s={1.4} t={t} flip kit={SARGE} keys={[[0, "determined"]]} ph={4} noHarm look={[-7, 0]} tR={L2([50, -190], [70, -255], lift)} />
      <g transform={`translate(${880 - 1.4 * (L2([50, -190], [70, -255], lift)[0] + 14)} ${TY + 1.4 * (L2([50, -190], [70, -255], lift)[1] - 6)}) scale(1.6)`}><Whistle /></g>
      <Man id="tom15" x={TX} y={TY} s={TS} t={t} kit={TOM} keys={[[0, "worried"], [0.5 * 100, "sad"]]} play={0} look={[7, -1]} />
      <Breath x={TX + 80} y={TY - 440} t={t} />
      <TrenchFront t={t} snow={0.3} />
    </Cam></g>; };
// 16. across the field at dawn a figure climbs out of THEIR trench: empty hands, a harmonica held up high
const S16: React.FC<ShotP> = ({ t, u }) => { const up = sm(0.1, 0.55, u), y = 900 + 160 * (1 - up), arms = sm(0.45, 0.7, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1000, 1.25], [1, 600, 900, 1.9]]} bg={<Field t={t} sky="dawn" id="f16" near={false}>
      <Ink id="emil16" x={620} y={y} s={0.42} t={t} flip kit={EMIL} pose={{ ...inkStand(t, 2), tR: L2([40, -170], [40, -350], arms), tL: L2([20, -160], [-20, -340], arms) }} {...face(t, [[0, "determined"]], 2)} look={[-6, 0]} gripR="pinch" gripL="open"
        hold={<g transform="translate(16 0) scale(0.75)"><g transform="translate(26 0)"><Harmonica comb="#9A4A3A" /></g></g>} />
      <Sandbags x0={300} x1={950} y={900} s={0.42} c="#7A8090" /></Field>}><NearFront /></Cam></g>; };
// 17. Tom leans his rifle on the sandbags and climbs the ladder; both lines hold still
const S17: React.FC<ShotP> = ({ t, u }) => { const lean = sm(0.05, 0.3, u), climb = sm(0.35, 1, u), y = TY - 380 * climb;
  return <g><Cam u={u} t={t} k={[[0, 560, 1170, 1.3], [1, 560, 1060, 1.3]]} bg={<TrenchBack t={t} sky="dawn" id="t17" />}>
      <Ladder x={TX - 10} y={LIP + 300} h={560} />
      <Ink id="tom17" x={TX + 120 * climb} y={y} s={TS} t={t} kit={TOM} pose={{ ...inkStand(t, 1, { lean: 8 + 10 * climb }), tR: climb > 0 ? [70, -260 + 20 * sn(t * 0.3)] : L2([60, -180], [110, -150], lean), tL: climb > 0 ? [40, -230 - 20 * sn(t * 0.3)] : [30, -175] }}
        {...face(t, [[0, "sad"], [0.4 * 100, "determined"]], 1)} look={[6, -4]} gripR={climb > 0 ? "fist" : "open"} gripL={climb > 0 ? "fist" : "rest"} />
      <TrenchFront t={t} snow={0.3} />
      <Rifle a={L2([300, LIP - 220], [180, LIP - 300], lean)} b={L2([300, LIP + 200], [120, LIP - 40], lean)} />
    </Cam></g>; };

// ===================== DROP (19.9-53.6 s) =====================
// two men standing on the white field at dawn (ground at G), Tom left facing right, Emil right facing left
const MeetBg: React.FC<{ t: number; id: string; heads?: number }> = ({ t, id, heads = 0 }) => <Field t={t} sky="dawn" id={id} farY={1150} near={false} heads={heads} snow={0.6} />;
const T2 = 360, E2 = 720, S2S = 1.4;
// 18. DROP. Face to face in the middle of the white field, they swap harmonicas: FOR THE SONGS.
const S18: React.FC<ShotP> = ({ t, u }) => { const reach = sm(0.08, 0.3, u) * (1 - sm(0.62, 0.82, u)), swapped = u > 0.46, M: V2 = [540 + 3 * sn(t * 0.05), 1150];
  const tR = L2(dr([56, -190], t, 1, 2), bt(T2, G, S2S, [M[0] - 40, M[1] - 10 * Math.sin(u * 7)]), reach), eR = L2(dr([56, -190], t, 2, 2), bt(E2, G, S2S, [M[0] + 40, M[1] + 10 * Math.sin(u * 7)], true), reach);
  const h = (c: string) => <g transform="translate(16 0) scale(0.75)"><g transform="translate(26 0)"><Harmonica comb={c} /></g></g>;
  return <g><Cam u={u} t={t} k={[[0, 540, 1080, 1.55], [1, 540, 1060, 1.68]]} bg={<MeetBg t={t} id="m18" />}>
      <Ink id="tom18" x={T2} y={G} s={S2S} t={t} kit={TOM} pose={{ ...inkStand(t, 1, { lean: 4 }), tR, tL: dr([30, -175], t, 2, 2) }} {...face(t, [[0, "moved"], [0.5 * 100, "warm"]], 1)} look={[6, 0]} talk={tk(u, t, 0.5, 0.8)} gripR="pinch" hold={h(swapped ? "#9A4A3A" : "#B07A44")} />
      <Ink id="emil18" x={E2} y={G} s={S2S} t={t} flip kit={EMIL} pose={{ ...inkStand(t, 2, { lean: 4 }), tR: eR, tL: dr([30, -175], t, 3, 2) }} {...face(t, [[0, "moved"], [0.5 * 100, "warm"]], 2)} look={[6, 0]} talk={tk(u, t, 0.5, 0.8)} gripR="pinch" hold={h(swapped ? "#B07A44" : "#9A4A3A")} />
      <Breath x={T2 + 90} y={G - 440} t={t} /><Breath x={E2 - 90} y={G - 440} t={t} ph={1} dir={-1} />
    </Cam>
    <Line u={u} at={0.5} y={400} lines={["FOR THE SONGS."]} c={SH.amberHi} /></g>; };
// 19. they play the three notes TOGETHER; heads come up over both lines. 42
const S19: React.FC<ShotP> = ({ t, u }) => { const h = sm(0.25, 0.7, u);
  return <g><Cam u={u} t={t} k={[[0, 540, 1060, 1.3], [1, 540, 1080, 1.18]]} bg={<MeetBg t={t} id="m19" heads={h} />}>
      <Man id="tom19" x={T2} y={G} s={S2S} t={t} kit={TOM} keys={[[0, "warm"]]} play={1} comb="#9A4A3A" look={[6, 0]} />
      <Man id="emil19" x={E2} y={G} s={S2S} t={t} flip kit={EMIL} keys={[[0, "warm"]]} play={1} comb="#B07A44" ph={2} look={[6, 0]} />
    </Cam>
    <Notes x={470} y={1020} k={(u * 2) % 1} n={3} /><Notes x={610} y={1020} k={(u * 2 + 0.2) % 1} dir={-1} n={3} />
    <SongCounter n={42} pop={pop(u, 0.1)} y={640} />
    <Line u={u} at={0.35} y={330} lines={["NOBODY FIRED", "THAT MORNING."]} /></g>; };
// 20-25. six photos of a lifetime
const GP = 1290;
const PhotoCam: React.FC<{ u: number; t: number; children: React.ReactNode }> = ({ u, t, children }) => <Cam u={u} t={t} k={[[0, 540, 960, 1.0], [1, 540, 950, 1.07]]} hand={0.5}><Photo k={sm(0, 0.16, u)}>{children}</Photo></Cam>;
const Stand: React.FC<{ id: string; x: number; t: number; kit: InkKit; flip?: boolean; ph?: number; tR?: V2; tL?: V2; keys?: [number, InkExpr][]; s?: number; y?: number; gripR?: "rest" | "open" | "fist" | "pinch" | "hold" | "thumb"; hold?: React.ReactNode; look?: V2 }> =
  ({ id, x, t, kit, flip, ph = 1, tR, tL, keys = [[0, "happy"]], s = 1, y = GP, gripR = "rest", hold, look = [6, -1] }) =>
  <Ink id={id} x={x} y={y} s={s} t={t} flip={flip} kit={kit} pose={{ ...inkStand(t, ph), tR: tR ?? [56, -150], tL: tL ?? [20, -140] }} {...face(t, keys, ph)} look={look} gripR={gripR} hold={hold} />;
const S20: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={900} fill="#D8C8A8" />
    <g transform="translate(540 900) rotate(-5)"><rect x={-300} y={-190} width={600} height={380} fill="#F2EADA" stroke={ink} strokeWidth={6} /><path d="M-300 -190 L 0 30 L 300 -190" fill="none" stroke="#C8B898" strokeWidth={5} />
      <rect x={180} y={-170} width={90} height={110} fill="#C8503A" stroke={ink} strokeWidth={4} /><circle cx={225} cy={-115} r={26} fill="none" stroke="#F2EADA" strokeWidth={4} />
      <circle cx={150} cy={-100} r={60} fill="none" stroke="#5A5A6A" strokeWidth={4} opacity={0.7} /><text x={150} y={-92} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={22} fill="#5A5A6A">1946</text>
      <text x={-40} y={110} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#3A3A4A">TO: TOM</text>
      <g transform="translate(-160 -60) rotate(10)"><Harmonica s={2.2} comb="#9A4A3A" /></g></g>
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["1946."]} /></g>;
const S21: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={900} fill="#CFDDE6" /><rect x={110} y={GP} width={860} height={80} fill="#B8A890" />
    <rect x={600} y={620} width={300} height={GP - 620} fill="#8A6A4A" stroke={ink} strokeWidth={6} /><rect x={640} y={660} width={220} height={GP - 660} fill="#FFC98A" />
    <Stand id="p21e" x={740} t={t} kit={YOUNG_EMIL} flip ph={2} tR={[90, -200]} gripR="open" />
    <Stand id="p21t" x={430} t={t} kit={YOUNG_TOM} tR={[100, -200]} gripR="open" tL={[20, -120]} />
    <g transform={`translate(330 ${GP - 40})`}><rect x={-60} y={-80} width={120} height={80} rx={8} fill="#7A4A30" stroke={ink} strokeWidth={5} /><path d="M-20 -80 q 20 -20 40 0" fill="none" stroke={ink} strokeWidth={5} /></g>
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["1952."]} /></g>;
const S22: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={900} fill="#E8D8B8" />
    {[[200, WIFE_T], [330, YOUNG_TOM], [470, CHILD_A], [620, CHILD_B], [760, YOUNG_EMIL], [890, WIFE_E]].map(([x, k], i) => <Ink key={i} id={`p22${i}`} x={x as number} y={GP - 40} s={i === 2 || i === 3 ? 0.75 : 0.95} t={t} kit={k as InkKit} pose={SEAT(t, {})} {...face(t, [[0, "happy"]], i)} look={[i < 3 ? 4 : -4, 0]} flip={i >= 3} />)}
    <rect x={130} y={GP - 150} width={820} height={30} fill="#F4F1EA" stroke={ink} strokeWidth={5} /><rect x={130} y={GP - 120} width={820} height={120} fill="#E8E2D2" stroke={ink} strokeWidth={4} />
    {[260, 420, 560, 700, 840].map((x) => <ellipse key={x} cx={x} cy={GP - 156} rx={44} ry={10} fill="#FFFFFF" stroke={ink} strokeWidth={3} />)}
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["TWO FAMILIES."]} /></g>;
const S23: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={900} fill="#CFE0C0" /><rect x={110} y={GP} width={860} height={80} fill="#9AB07A" />
    <Man id="p23a" x={380} y={GP} s={1.0} t={t} kit={CHILD_A} keys={[[0, "warm"]]} play={1} look={[6, 0]} />
    <Man id="p23b" x={700} y={GP} s={1.0} t={t} flip kit={CHILD_B} keys={[[0, "warm"]]} play={1} comb="#9A4A3A" look={[6, 0]} />
  </PhotoCam><Notes x={540} y={1000} k={(u * 1.5) % 1} /><Line u={u} at={0.1} y={330} lines={["THEIR KIDS."]} /></g>;
const S24: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={900} fill="#F0E4CC" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${130 + i * 150} 520 q 75 40 150 0`} stroke={["#C8503A", "#FFD24A", "#4E8A5A"][i % 3]} strokeWidth={6} fill="none" />)}
    <Man id="p24t" x={380} y={GP} s={1.0} t={t} kit={YOUNG_TOM} keys={[[0, "happy"]]} play={1} comb="#9A4A3A" look={[6, 0]} />
    <Man id="p24e" x={700} y={GP} s={1.0} t={t} flip kit={YOUNG_EMIL} keys={[[0, "happy"]]} play={1} look={[6, 0]} ph={2} />
  </PhotoCam><Notes x={540} y={1000} k={(u * 1.5) % 1} /><Line u={u} at={0.1} y={330} lines={["THE WEDDING."]} c={SH.amberHi} /></g>;
const S25: React.FC<ShotP> = ({ t, u }) => <g><PhotoCam u={u} t={t}><rect x={110} y={460} width={860} height={900} fill="#2E3446" />
    <rect x={150} y={520} width={780} height={500} rx={20} fill="#1A1E28" stroke={ink} strokeWidth={6} /><rect x={170} y={540} width={740} height={460} fill="#5A6A86" />
    <Man id="p25e" x={560} y={1290} s={1.15} t={t} flip kit={OLD_EMIL} keys={[[0, "warm"]]} play={1} look={[6, 0]} ph={2} />
    <rect x={110} y={1040} width={860} height={320} fill="#3A3046" />
    <Man id="p25t" x={330} y={1640} s={1.35} t={t} kit={GRANDPA} keys={[[0, "warm"]]} play={1} comb="#9A4A3A" look={[6, -3]} />
  </PhotoCam><Line u={u} at={0.1} y={330} lines={["EVERY CHRISTMAS."]} /></g>;
// 26. present, the living room: WE PLAYED IT EVERY CHRISTMAS. FOR 80 YEARS.
const S26: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 560, 1110, 1.5], [1, 590, 1090, 1.65]]} bg={<Home G={G} t={t} />}>
    {gpaHolding(t, [[0, "moved"], [0.5 * 200, "warm"]], { talk: tk(u, t, 0.05, 0.75), tilt: 4 + nod(u, t, 0.1, 0.7, 2), look: [-6, 0] })}
    <KidStand t={t} keys={[[0, "curious"], [0.5 * 200, "moved"]]} />
  </Cam><Line u={u} at={0.05} y={330} lines={["WE PLAYED IT EVERY", "CHRISTMAS. FOR 80 YEARS."]} s={0.9} /></g>;
// 27. the doorbell: Grandpa opens the door: OLD EMIL plays three notes
const DX = -380;
const OldEmil: React.FC<{ t: number; u: number; x: number; play: number; keys: [number, InkExpr][]; talk?: number }> = ({ t, x, play, keys, talk = 0 }) => { const ca: V2 = [x - 50 * 1.4, G - 150 * 1.4], cb: V2 = [x - 95 * 1.4, G];
  return <g><Man id="oe" x={x} y={G} s={1.4} t={t} flip kit={OLD_EMIL} keys={keys} play={play} comb="#B07A44" names look={[6, 0]} ph={2} tL={bt(x, G, 1.4, ca, true)} gripL="fist" talk={talk} />
    <path d={`M${ca[0]} ${ca[1]} L ${cb[0]} ${cb[1]}`} stroke={ink} strokeWidth={13} strokeLinecap="round" /><path d={`M${ca[0]} ${ca[1]} L ${cb[0]} ${cb[1]}`} stroke="#6A4A30" strokeWidth={7} strokeLinecap="round" /></g>; };
const S27: React.FC<ShotP> = ({ t, u }) => { const door = sm(0.08, 0.28, u), play = sm(0.4, 0.55, u), gx = 360 - 60 * sm(0, 0.12, u);
  return <g><Cam u={u} t={t} k={[[0, -60, 1080, 1.25], [1, -10, 1060, 1.4]]} bg={<g><Home G={G} t={t} /><Doorway x={DX} G={G} open={door} /></g>}>
      {door > 0.4 && <OldEmil t={t} u={u} x={DX + 200} play={play} keys={[[0, "warm"]]} />}
      <Ink id="g27" x={gx} y={G} s={1.45} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: 4 }), tR: door < 1 ? L2([60, -200], [110, -210], sm(0.02, 0.1, u)) : dr([40, -160], t, 1, 2) }} {...face(t, [[0, "curious"], [0.45 * 200, "shocked"], [0.7 * 200, "moved"]], 1)} look={[6, 0]} gripR="fist" />
    </Cam>
    <Notes x={60} y={980} k={ph3(u, 0.55, 0.85)} />
    <NameTag x={200} y={640} label="EMIL" o={tag(u, 0.35)} s={1.1} /></g>; };
// 28. Grandpa answers with the same three; they hug; the kid looks from one to the other
const S28: React.FC<ShotP> = ({ t, u }) => { const answer = sm(0.02, 0.12, u) * (1 - sm(0.3, 0.38, u)), hug = sm(0.36, 0.48, u), gx = 560 - 120 * hug, ex = 200 + 60 * hug;
  return <g><Cam u={u} t={t} k={[[0, 420, 1080, 1.35], [1, 430, 1060, 1.45]]} bg={<g><Home G={G} t={t} /><Doorway x={DX} G={G} open={1} /></g>}>
      {hug < 0.5 ? <OldEmil t={t} u={u} x={ex} play={0} keys={[[0, "warm"]]} talk={tk(u, t, 0.62, 0.95)} />
        : <Ink id="oe28" x={ex} y={G} s={1.4} t={t} kit={OLD_EMIL} pose={{ ...inkStand(t, 2, { lean: 10 }), tR: [118, -250], tL: [100, -232] }} {...face(t, [[0, "moved"]], 2)} blink={0.8} look={[6, 0]} talk={tk(u, t, 0.62, 0.95)} gripR="open" gripL="open" />}
      {hug < 0.5 ? <Man id="g28" x={gx} y={G} s={1.45} t={t} flip kit={GRANDPA} keys={[[0, "moved"]]} play={answer} names look={[6, 0]} />
        : <Ink id="g28h" x={gx} y={G} s={1.45} t={t} flip kit={GRANDPA} pose={{ ...inkStand(t, 1, { lean: 10 }), tR: [118, -246], tL: [100, -230] }} {...face(t, [[0, "moved"]], 1)} blink={0.8} look={[6, 0]} gripR="open" gripL="open" />}
      <KidStand t={t} keys={[[0, "shocked"], [0.5 * 300, "moved"]]} x={860} s={1.2} look={[-6, -2]} talk={tk(u, t, 0.5, 0.62)} />
    </Cam>
    <Notes x={420} y={1000} k={ph3(u, 0.04, 0.26)} dir={-1} />
    <Line u={u} at={0.46} out={0.58} y={330} lines={["...WAIT.", "THAT'S EMIL?"]} c={SH.amberHi} />
    <Line u={u} at={0.64} y={330} lines={["YOUR TURN, TOM."]} who="EMIL" /></g>; };
// 29. evening: the kid between them; Grandpa shows him how to hold it
const S29: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 560, 1100, 1.4], [1, 560, 1080, 1.5]]} bg={<Home G={G} t={t} lamp={1.2} />}>
    <Armchair x={GPA_X} y={G} s={GPA_S} />
    <Ink id="g29" x={GPA_X} y={G} s={GPA_S} t={t} flip kit={GRANDPA} pose={SEAT(t, { tilt: 10, tR: dr([110, -170], t, 1, 3), tL: dr([74, -110], t, 2, 2) })} {...face(t, [[0, "warm"]], 1)} talk={tk(u, t, 0.1, 0.6)} look={[-6, 5]} gripR="point" />
    <Armchair x={GPA_X} y={G} s={GPA_S} front />
    <Man id="k29" x={430} y={G} s={1.2} t={t} kit={KID} keys={[[0, "curious"], [0.5 * 150, "warm"]]} play={sm(0.5, 0.7, u)} names look={[6, 4]} ph={0} />
    <Ink id="e29" x={210} y={G} s={1.3} t={t} kit={OLD_EMIL} pose={SEAT(t, { tilt: 6 })} {...face(t, [[0, "warm"]], 2)} look={[6, 2]} />
  </Cam></g>;
// 30. close: the kid's hands lift the harmonica (frame 0 again)
const S30: React.FC<ShotP> = ({ t, u }) => <g><Soft id="s30" c="#5A4632" o={0.55} /><g transform="translate(300 600)"><Glow2 /></g>
  <HandsHarm t={t} u={u} turn={0.6 - 0.6 * sm(0, 1, u)} glint={sm(0.2, 0.8, u)} sleeve="#3F7FB8" check="#2E5E8E" y={1080 - 60 * sm(0.2, 0.9, u)} /></g>;
// 31. he plays three notes... and Emil answers. Loop to frame 0
const S31: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 520, 1100, 1.5], [1, 540, 1080, 1.62]]} bg={<Home G={G} t={t} lamp={1.2} />}>
    <Man id="k31" x={380} y={G} s={1.3} t={t} kit={KID} keys={[[0, "determined"], [0.45 * 237, "warm"]]} play={1} names look={[6, 0]} ph={0} />
    <Man id="e31" x={800} y={G} s={1.4} t={t} flip kit={OLD_EMIL} keys={[[0, "warm"]]} play={sm(0.35, 0.45, u)} comb="#B07A44" look={[6, 0]} ph={2} />
  </Cam>
  <Notes x={520} y={1020} k={ph3(u, 0.05, 0.3)} /><Notes x={620} y={1020} k={ph3(u, 0.45, 0.7)} dir={-1} />
  <Line u={u} at={0.06} out={0.5} y={330} lines={["THREE NOTES."]} />
  <Line u={u} at={0.52} y={330} lines={["A LIFETIME."]} c={SH.amberHi} /></g>;

export const HARM_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31];
export const HARM_LINES = ["GRANDPA... WHY ARE THERE TWO NAMES ON IT?", "BECAUSE IN 1944... MY ENEMY GAVE IT TO ME.", "(Tom plays three notes)", "(the field: silence)", "(the answer: 1)", "(Emil)", "(2 . 3 . 7)",
  "(storm: 12)", "(Christmas: 24)", "(TOM / EMIL boards: 30)", "(teaching: 36)", "(full moon: 40)", "ATTACK AT DAWN. (41)", "(no answer)", "(dawn, the whistle)", "(Emil climbs out)", "(Tom leaves the rifle)",
  "FOR THE SONGS. (drop)", "NOBODY FIRED THAT MORNING. (42)", "(1946)", "(1952)", "(two families)", "(their kids)", "(the wedding)", "(every Christmas)", "WE PLAYED IT EVERY CHRISTMAS. FOR 80 YEARS.",
  "(the doorbell: Emil)", "...WAIT. THAT'S EMIL? / YOUR TURN, TOM.", "(the lesson)", "(the hands)", "THREE NOTES. / A LIFETIME."];
// a small kick on every beat (stronger after the drop); the riser gets softer kicks
export const pulseAt = (i: number, t: number) => { const g = STARTS[i] + t / FPS, q = (((g - 0.054) % BEAT) + BEAT) % BEAT / BEAT;
  return (i >= DROP_I ? 0.018 : 0.006 + 0.008 * (g / 19.9)) * Math.exp(-q * 7); };
export const HarmSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = HARM_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs /><S t={t} d={d} u={cl(t / d)} g={STARTS[i] + t / FPS} /></svg></PulseCtx.Provider>; };
export { DUR_S, STARTS };
