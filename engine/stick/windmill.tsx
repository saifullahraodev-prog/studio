// Stickbelievable Short #25: William Kamkwamba (Wimbe, Malawi, 2001-2002), the windmill he built from junk.
// Playlist "Inventions with a twist" (the true story behind Netflix's "The Boy Who Harnessed the Wind"; all drawings our own).
// Playbook 2c: an OBJECT does the impossible (a broken bicycle from the junk pile makes electricity); frame 0 = gloved hands spinning
// the rusty wheel while a little bulb glows; no date/place on screen in the first 3 s; under 60 s. Character art v14 (playbook 4e).
// Loop: shot 14 returns to shot 1's picture and dissolves into its opening.
import React from "react";
import { PovArm } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, gait, kick, spr, stand } from "./motion";
import type { Cam } from "./ShortVideo";
import { Bubble } from "./emu-kit";
import { Tx } from "./saccharin-kit";
import { BikeWheel, Book, Bulb, ChargeBoard, Channel, Envelope, Hut, Leaves, Library, MaizeRow, Mat, MillHead, Phone, Pipes, Plates, Poles, Pour,
  PowerChain, School, Scrapyard, Tap, Tower, TOWER_H, TractorFan, Village, Wire } from "./windmill-kit";
import { FATHER, MOTHER, NEIGH1, NEIGH2, NEIGH3, SISTER, TEACHER, WILLIAM } from "./windmill-props";

type PP = Partial<Pose>;
const sn = Math.sin, cs = Math.cos;
// real beat lengths (30-fps units) from the voice; word marks are written in these units and scaled to the beat
const D = [197, 179, 113.5, 134, 131.5, 115, 144, 112, 103.5, 91.5, 89, 74, 133.5, 118];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d + 3;
const SLEEVE = "#C9663A";
const Dim: React.FC<{ o: number; c?: string }> = ({ o, c = "#1A1222" }) => <rect x={-400} y={-400} width={1880} height={2720} fill={c} opacity={o} />;

// ---------------------------------------------------------------- the opening picture (shots 1 and 14)
// wheel hub at (560, 1260), s 1.1 (tyre radius ~ 275); the left glove holds the rim at its left edge; the right glove sweeps the tyre
// round, push after push; the dynamo's wire runs up to a bulb that glows with the speed
const HUB: [number, number] = [540, 1120], WS = 1.15;
const Opening: React.FC<{ t: number; glow: number; speed: number }> = ({ t, glow, speed }) => {
  const ph = ((t * speed) / 26) % 1, sw = Math.sin(ph * Math.PI);           // one push per cycle
  const a = (-70 + 70 * ph) * Math.PI / 180, r = 275 * WS;
  const hx = HUB[0] + r * cs(a) + 10, hy = HUB[1] + r * sn(a) - 10 * sw;
  return <g>
    <Wire d="M790 860 C 980 760 1000 330 820 330" />
    <g transform="translate(820 330)"><Bulb s={1.15} glow={glow} t={t} /></g>
    <g transform={`translate(${HUB[0]} ${HUB[1]})`}><BikeWheel s={WS} spin={t * 4.2 * speed} /></g>
    <PovArm x0={-180} y0={2120} x={HUB[0] - r + 18} y={HUB[1] + 60} grip="hold" s={3.1} a={-10} sleeve={SLEEVE} />
    <PovArm x0={1260} y0={2120} x={hx} y={hy} grip="open" s={3.1} a={-150 + 60 * ph} th={1} sleeve={SLEEVE} />
  </g>;
};
const HutInside: React.FC<{ t: number }> = ({ t }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#6A4A3A" />
  {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-400 ${-300 + i * 210} H 1480`} stroke="#5A3E30" strokeWidth={6} opacity={0.6} />)}
  <path d="M-400 1900 H 1480 V 2400 H -400 Z" fill="#4A3428" />
  <rect x={120} y={260} width={260} height={300} rx={20} fill="#2A2A40" stroke="#2A1E18" strokeWidth={10} />
  {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={150 + (i * 53) % 210} cy={300 + (i * 71) % 220} r={3} fill="#FFFFFF" opacity={0.5 + 0.4 * sn(t * 0.1 + i)} />)}
</g>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: This broken bicycle was junk... until a hungry fourteen-year-old turned it into electricity.
const S1: ShotFn = ({ t, d }) => {
  const m = mk(0, d), glow = 0.12 + 0.3 * kk(t, m(20), m(60)) + 0.58 * kk(t, m(140), m(156));
  return <Lit l="night">
    <Lyr id="s1b" z={0.6}><HutInside t={t} /><Dim o={0.25 * (1 - glow)} /></Lyr>
    <Lyr id="s1m" z={0}><Opening t={t} glow={glow} speed={0.8 + 0.6 * kk(t, m(120), m(150))} /></Lyr>
    <Screen><Burst x={760} y={760} s={popS(t, m(151)) * 0.6 * (1 - kk(t, m(180), m(194)))} text="ELECTRICITY!" size={80} rot={6} /></Screen>
  </Lit>;
};

// 2. Malawi, 2001. A drought kills the maize. Families eat one meal a day.   The cracked field; the maize sags on "kills"; the family
// stands round a mat with ONE small bowl; three plates, two cross out.
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), wilt = 1 - 0.35 * kk(t, m(60), m(90));
  const Fam = (tt: number): PP => stand(tt, 0.4, { armR: [10, 10], armL: [10, 10], tilt: -4 });
  return <Lit l="noon">
    <Lyr id="s2b" z={0.45}><Village t={t} floor={1640} field={false} /></Lyr>
    <Lyr id="s2m" z={0}>
      <MaizeRow y={1500} n={10} green={0} t={t} s={1.1} x0={-300} dx={170} grow={wilt} />
      {ST({ t, x: 270, y: 1900, s: 1.2, id: "s2m", kit: MOTHER, ...feel(t, [[-1e3, "worried"], [m(120), "sad"]]), look: 3, pose: Fam(t), motion: Fam })}
      {ST({ t, x: 820, y: 1900, s: 1.25, id: "s2f", kit: FATHER, flip: true, ...feel(t, [[-1e3, "worried"], [m(70), "sad"]]), look: 3, pose: Fam(t), motion: Fam })}
      {ST({ t, x: 560, y: 1860, s: 1.0, id: "s2s", kit: SISTER, ...feel(t, [[-1e3, "sad"]]), look: 3, pose: Fam(t), motion: Fam })}
      <g transform="translate(540 1960)"><Mat s={0.9} bowl={1} /></g>
    </Lyr>
    <Screen>
      <Tag x={60} y={1640} k={kk(t, m(18), m(26)) * (1 - kk(t, m(100), m(108)))} text="MALAWI · 2001" size={42} />
      <g transform={`translate(540 760) scale(${popS(t, m(112))})`}><Plates s={1.1} k={kk(t, m(128), m(138)) + kk(t, m(140), m(152))} /></g>
    </Screen>
  </Lit>;
};

// 3. William's family can't pay the school fees. So he has to quit.   The school gate: William holds out the empty fee envelope;
// the teacher shakes his head; on "quit" William turns and walks away, looking back.
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), x0 = 470, wx = (tt: number) => lerp(x0, 150, kk(tt, m(84), d));
  const W = (tt: number): PP => tt > m(84) ? { ...gait((x0 - wx(tt)) / 1.25), tilt: -8 } : act(stand(tt, 0.3, { armR: [60, 30], armL: [14, 20] }), stand(tt, 0.3, { armR: [80, 10], armL: [14, 20], tilt: -6 }), tt, m(30), 0.14);
  const T = (tt: number): PP => ({ ...stand(tt, 0.5, { armR: [14, 20], armL: [30, 50] }), tilt: tt > m(40) && tt < m(80) ? 7 * sn((tt - m(40)) * 0.45) : 0 });
  return <Lit l="noon">
    <Lyr id="s3b" z={0.45}><School t={t} floor={1820} /></Lyr>
    <Lyr id="s3m" z={0}>
      {ST({ t, x: 840, y: 1920, s: 1.35, id: "s3t", kit: TEACHER, flip: true, ...feel(t, [[-1e3, "calm"], [m(36), "sad"]]), look: 6, pose: T(t), motion: T })}
      {ST({ t, x: wx(t), y: 1920, s: 1.25, id: "s3w", kit: WILLIAM, flip: t > m(84), ...feel(t, [[-1e3, "worried"], [m(50), "sad"]]), look: t > m(84) ? -6 : 6, pose: W(t), motion: W,
        gr: "hold", hold: t < m(84) ? <g transform="translate(16 -10)"><Envelope s={0.5} /></g> : undefined, holdAt: "hand" })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(4), m(12)) * (1 - kk(t, m(80), m(88)))} text="WILLIAM KAMKWAMBA, 14" size={40} /></Screen>
  </Lit>;
};

// 4. But he sneaks into the village library... and finds a picture of a windmill.   He tiptoes in past the sunbeam, pulls a book;
// the book fills the screen and falls open on a windmill drawing; his eyes light up.
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), x0 = 1000, x1 = 640, wx = (tt: number) => lerp(x0, x1, kk(tt, m(0), m(40)));
  const W = (tt: number): PP => tt < m(40) ? { ...gait((x0 - wx(tt)) / 1.0), lean: 8 } : act(stand(tt, 0.3, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.3, { armR: [96, 40], armL: [80, 50] }), tt, m(60), 0.14);
  const bk = kk(t, m(64), m(74));
  return <Lit l="inside">
    <Lyr id="s4b" z={0.45}><Library t={t} /></Lyr>
    <Lyr id="s4m" z={0}>
      {ST({ t, x: wx(t), y: 1900, s: 1.3, id: "s4w", kit: WILLIAM, flip: true, ...feel(t, [[-1e3, "sly"], [m(60), "calm"], [m(100), "shocked"], [m(116), "happy"]]), look: -6, pose: W(t), motion: W,
        gr: "hold", gl: "hold", both: true, hold: t > m(56) ? <g transform="translate(20 -20) scale(0.35)"><Book open={0} /></g> : undefined, holdAt: "hand" })}
    </Lyr>
    <Screen>{bk > 0 && <g opacity={bk}><Dim o={0.35 * bk} /><g transform={`translate(540 780) scale(${0.6 + 0.5 * spr(t, m(64))})`}><Book s={1.25} open={kk(t, m(80), m(100)) * 0.5 + 0.5 * kk(t, m(100), m(106))} t={t} /></g></g>}
      <Burst x={760} y={1040} s={popS(t, m(106)) * 0.56} text="WINDMILL!" size={80} rot={5} /></Screen>
  </Lit>;
};

// 5. Wind makes power. Power can pump water. Water grows food.   A chalk chain pops on, link by link, on each word.
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), k = kk(t, m(-3), m(8)) + kk(t, m(22), m(32)) + kk(t, m(68), m(78)) + kk(t, m(118), m(128));
  return <Lit l="inside">
    <Lyr id="s5b" z={0.8}><Library t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#F4EEDD" opacity={0.86} /></Lyr>
    <Lyr id="s5m" z={0}><g transform={`translate(540 1300) scale(${1 + 0.02 * kick(t, m(119))})`}><PowerChain s={0.95} k={k} t={t} /></g></Lyr>
  </Lit>;
};

// 6. He has no money. So he digs through the scrapyard.   He turns out his empty pockets (a moth flutters out), then climbs into the
// junk heap and digs, things flying over his shoulder.
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d);
  const W = (tt: number): PP => tt < m(56) ? act(stand(tt, 0.3, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.3, { armR: [30, 70], armL: [30, 70], tilt: -6 }), tt, m(26), 0.14)
    : { ...stand(tt, 0.3, { armR: [90 + 40 * sn(tt * 0.5), 30], armL: [90 + 40 * sn(tt * 0.5 + 2), 30] }), lean: 22 };
  const moth = kk(t, m(34), m(60)), junk = [m(66), m(80), m(94)];
  return <Lit l="noon">
    <Lyr id="s6b" z={0.45}><Scrapyard t={t} floor={1800} /></Lyr>
    <Lyr id="s6m" z={0}>
      {ST({ t, x: t < m(56) ? 340 : lerp(340, 470, kk(t, m(56), m(66))), y: t < m(56) ? 1920 : lerp(1920, 1700, kk(t, m(56), m(66))), s: 1.3, id: "s6w", kit: WILLIAM,
        ...feel(t, [[-1e3, "sad"], [m(50), "determined"]]), look: 6, pose: W(t), motion: W, gr: t < m(56) ? "open" : "fist", gl: t < m(56) ? "open" : "fist" })}
      {moth > 0 && moth < 1 && <g transform={`translate(${340 + 160 * moth + 30 * sn(t * 0.8)} ${1720 - 600 * moth})`}><path d="M0 0 Q -24 -26 -30 4 Q -14 14 0 0 Q 24 -26 30 4 Q 14 14 0 0" fill="#B8AE96" stroke="#2A2220" strokeWidth={3} /></g>}
      {junk.map((j, i) => { const k = kk(t, j, j + 20); return k > 0 && k < 1 && <g key={i} transform={`translate(${500 - 520 * k} ${1500 - 500 * sn(k * Math.PI)}) rotate(${k * 400})`}>
        <rect x={-22} y={-30} width={44} height={60} rx={8} fill={["#9AA3AD", "#B5523B", "#D9B46A"][i]} stroke="#2A2220" strokeWidth={5} /></g>; })}
    </Lyr>
  </Lit>;
};

// 7. A tractor fan. A bicycle wheel. Plastic pipes. Old poles.   He lifts each part up on its word; the parts pile up beside him.
const PARTS = [(s: number) => <TractorFan s={s} />, (s: number) => <g transform={`scale(${s * 0.62})`}><BikeWheelSmall /></g>,
  (s: number) => <Pipes s={s * 0.55} rot={-60} />, (s: number) => <Poles s={s * 0.42} rot={-70} />];
function BikeWheelSmall() { return <g><circle r={250} fill="none" stroke="#2A2220" strokeWidth={46} /><circle r={250} fill="none" stroke="#3A3532" strokeWidth={34} />
  <circle r={222} fill="none" stroke="#A4573A" strokeWidth={12} />{Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <path key={i} d={`M0 0 L ${214 * cs(a)} ${214 * sn(a)}`} stroke="#5A6168" strokeWidth={5} />; })}
  <circle r={30} fill="#8E969E" stroke="#2A2220" strokeWidth={8} /></g>; }
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), at = [m(4), m(38), m(70), m(105)], cur = at.filter((a) => t >= a).length - 1;
  const W = (tt: number): PP => { const i = at.filter((a) => tt >= a).length - 1, a = i < 0 ? -1e3 : at[i];
    return act(stand(tt, 0.3, { armR: [60, 40], armL: [40, 40], lean: 14 }), stand(tt, 0.3, { armR: [-150, -30], armL: [30, 30], tilt: 6 }), tt, a, 0.12); };
  const pile: [number, number, number][] = [[760, 1880, 0.5], [900, 1840, 0.5], [800, 1930, 1], [860, 1960, 1]];
  return <Lit l="noon">
    <Lyr id="s7b" z={0.5}><Scrapyard t={t} floor={1700} /><Dim o={0.1} c="#FFF4D6" /></Lyr>
    <Lyr id="s7m" z={0}>
      {at.map((a, i) => i < cur && <g key={i} transform={`translate(${pile[i][0]} ${pile[i][1] - 60 * (1 - spr(t, at[i + 1]))}) rotate(${[10, -20, 6, -8][i]})`}>{PARTS[i](pile[i][2] * 0.9)}</g>)}
      {ST({ t, x: 400, y: 1930, s: 1.45, id: "s7w", kit: WILLIAM, ...feel(t, [[-1e3, "determined"], [m(40), "happy"], [m(110), "laugh"]]), look: 6, pose: W(t), motion: W,
        gr: "hold", hold: cur >= 0 ? <g transform="translate(20 -60)">{PARTS[cur](0.55 * (0.8 + 0.2 * spr(t, at[cur])))}</g> : undefined, holdAt: "hand" })}
    </Lyr>
  </Lit>;
};

// 8. The village calls him crazy. Even his own family.   William works on the windmill head on the ground; neighbours laugh and point
// ("CRAZY!"); then his mother and sister shrug and shake their heads.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d);
  const N = (tt: number): PP => act(stand(tt, 0.4, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.4, { armR: [84, 4], armL: [30, -60], lean: -6 }), tt, m(14), 0.14);
  const F = (tt: number): PP => act(stand(tt, 0.4, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.4, { armR: [40, 70], armL: [40, 70], tilt: 6 }), tt, m(78), 0.14);
  const Wk = (tt: number): PP => ({ ...stand(tt, 0.3, { armR: [70 + 14 * sn(tt * 0.6), 40], armL: [60, 40] }), lean: 18 });
  return <Lit l="noon">
    <Lyr id="s8b" z={0.45}><Village t={t} floor={1680} /></Lyr>
    <Lyr id="s8m" z={0}>
      {ST({ t, x: 120, y: 1880, s: 1.15, id: "s8n1", kit: NEIGH1, ...feel(t, [[-1e3, "smug"], [m(22), "laugh"]]), look: 6, pose: N(t), motion: N, gr: "point" })}
      {ST({ t, x: 270, y: 1960, s: 1.2, id: "s8n3", kit: NEIGH3, ...feel(t, [[-1e3, "smug"], [m(30), "laugh"]]), look: 6, pose: { ...N(t - 6), tilt: 6 * sn(t * 0.4) }, motion: N })}
      <g transform="translate(690 1880)"><MillHead s={0.42} spin={t * 0.6} /></g>
      {ST({ t, x: 490, y: 1960, s: 1.25, id: "s8w", kit: WILLIAM, ...feel(t, [[-1e3, "determined"], [m(36), "sad"], [m(60), "determined"]]), look: 3, pose: Wk(t), motion: Wk, gr: "fist" })}
      {t > m(56) && <g opacity={kk(t, m(56), m(64))}>
        {ST({ t, x: 920, y: 1900, s: 1.15, id: "s8m", kit: MOTHER, flip: true, ...feel(t, [[-1e3, "worried"], [m(76), "sad"]]), look: 6, pose: F(t), motion: F, gr: "open", gl: "open" })}
        {ST({ t, x: 1030, y: 1960, s: 1.0, id: "s8s", kit: SISTER, flip: true, ...feel(t, [[-1e3, "worried"], [m(80), "smug"]]), look: 6, pose: F(t - 4), motion: F, gr: "open", gl: "open" })}</g>}
    </Lyr>
    <Screen><Bubble x={300} y={760} k={popS(t, m(32)) * (1 - kk(t, m(70), m(76))) * 0.75} tx={-60} ty={300}><Tx x={0} y={20} size={90} w={900}>CRAZY!</Tx></Bubble></Screen>
  </Lit>;
};

// 9. He hauls it up a wooden tower... and waits for the wind.   A rope over the top of the pole tower: William hauls, the windmill head
// rises; then dead calm, he looks up, leaves hang still... on "wind" one leaf twitches.
const TX = 700, TY = 1800, TS = 1.0;
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), up = kk(t, m(6), m(46)), top = TY - TOWER_H * TS, hy = lerp(TY - 140, top - 30, up);
  const pull = (tt: number) => (tt > m(6) && tt < m(46) ? sn((tt - m(6)) * 0.55) : 0);
  const W = (tt: number): PP => tt < m(48) ? { ...stand(tt, 0.3, { armR: [-130 + 30 * pull(tt), -20], armL: [130 - 30 * pull(tt), 20] }), lean: -10, hipY: 4 * pull(tt) }
    : act(stand(tt, 0.3, { armR: [-30, -10], armL: [40, 20] }), stand(tt, 0.3, { armR: [14, 20], armL: [14, 20], tilt: 10 }), tt, m(52), 0.14);
  const twitch = kk(t, m(78), m(84)) - kk(t, m(86), m(96));
  return <Lit l="noon">
    <Lyr id="s9b" z={0.45}><Village t={t} floor={1640} /></Lyr>
    <Lyr id="s9m" z={0}>
      <g transform={`translate(${TX} ${TY})`}><Tower s={TS} /></g>
      <path d={`M310 ${1700 - 120 * pull(t)} L ${TX} ${top - 10} L ${TX + 10} ${hy}`} fill="none" stroke="#E0C890" strokeWidth={7} />
      <g transform={`translate(${TX + 10} ${hy}) rotate(${up < 1 ? 10 * sn(t * 0.2) : 0})`}><MillHead s={0.62} spin={0} /></g>
      {ST({ t, x: 280, y: 1920, s: 1.3, id: "s9w", kit: WILLIAM, ...feel(t, [[-1e3, "determined"], [m(50), "worried"], [m(84), "shocked"]]), look: 2, pose: W(t), motion: W, gr: "fist", gl: "fist" })}
      <g transform={`translate(560 900) rotate(${20 * twitch})`}><path d="M-22 0 Q 0 -16 22 0 Q 0 16 -22 0 Z" fill="#8AA050" stroke="#2A2220" strokeWidth={4} /></g>
    </Lyr>
  </Lit>;
};

// 10. The blades spin. A light bulb flickers on.   The wind arrives: leaves swirl, the blades start to turn, faster; in the hut doorway
// the bulb flickers... then glows. William throws his arms up.
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), wind = kk(t, m(0), m(10)), spin = Math.max(0, t - m(4)) ** 1.6 * 0.9;
  const fl = t < m(54) ? 0 : t < m(68) ? (sn(t * 3.1) > 0.2 ? 0.7 : 0.1) : kk(t, m(68), m(72));
  const W = (tt: number): PP => act(stand(tt, 0.3, { armR: [14, 20], armL: [14, 20], tilt: 10 }), stand(tt, 0.3, { armR: [-160, -20], armL: [160, 20] }), tt, m(70), 0.12);
  const top = TY - TOWER_H * TS;
  return <Lit l="dusk">
    <Lyr id="s10b" z={0.45}><Village t={t} floor={1640} dusk={0.45} /></Lyr>
    <Lyr id="s10m" z={0}>
      <g transform={`translate(${TX} ${TY})`}><Tower s={TS} /></g>
      <g transform={`translate(${TX + 10} ${top - 30})`}><MillHead s={0.62} spin={spin} blur={kk(t, m(20), m(50))} /></g>
      <Hut x={160} y={1960} s={1.15} lit={fl} />
      <Wire d={`M${TX + 20} ${top} C 600 1300 340 1500 160 1640`} />
      <g transform="translate(160 1640)"><Bulb s={0.6} glow={fl} t={t} /></g>
      {ST({ t, x: 520, y: 1960, s: 1.3, id: "s10w", kit: WILLIAM, ...feel(t, [[-1e3, "worried"], [m(14), "shocked"], [m(68), "laugh"]]), look: 2, pose: W(t), motion: W, gr: t > m(70) ? "fist" : "rest", gl: t > m(70) ? "fist" : "rest" })}
      <Leaves t={t} wind={wind} />
    </Lyr>
    <Screen><Burst x={760} y={1500} s={popS(t, m(69)) * 0.5} text="LIGHT!" size={110} /></Screen>
  </Lit>;
};

// 11. Now the neighbours line up... to charge their phones.   A queue at his hut door, phones held up; the one who laughed is first;
// on "charge" the phones go onto the charging plank.
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), step = (i: number) => lerp(0, 60, kk(t, m(10 + i * 6), m(30 + i * 6)));
  const Q = (tt: number): PP => stand(tt, 0.3, { armR: [64, 46], armL: [14, 20] });
  const cast = [NEIGH1, NEIGH2, NEIGH3, FATHER];
  return <Lit l="noon">
    <Lyr id="s11b" z={0.45}><Village t={t} floor={1660} green={0.25} huts={false} /></Lyr>
    <Lyr id="s11m" z={0}>
      <Hut x={170} y={1900} s={1.35} />
      <g transform="translate(260 1420)"><ChargeBoard s={0.62} k={kk(t, m(44), m(64))} t={t} /></g>
      {cast.map((k, i) => { const x = 520 + i * 160 - step(i); return <g key={i}>{ST({ t, x, y: 1960 - i * 14, s: 1.2 - i * 0.04, id: `s11q${i}`, kit: k, flip: true,
        ...feel(t, [[-1e3, i === 0 ? "sly" : "happy"], [m(50), "happy"]]), look: -6, pose: Q(t - i * 5), motion: Q, gr: "hold",
        hold: t < m(44) + i * 4 ? <g transform="translate(14 -20)"><Phone s={0.42} c={["#3A3F46", "#7A2A2A", "#2A4A6E", "#4A4A4A"][i]} /></g> : undefined, holdAt: "hand" })}</g>; })}
    </Lyr>
  </Lit>;
};

// 12. His next windmills pump water for the fields.   A second, taller windmill turns behind the field; water gushes from its pipe
// into a channel; the maize stands up green row by row.
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d), w = kk(t, m(28), m(46)), g = kk(t, m(40), m(70));
  return <Lit l="morning">
    <Lyr id="s12b" z={0.45}><Village t={t} floor={1500} green={g} huts={false} field={false} /></Lyr>
    <Lyr id="s12m" z={0}>
      <g transform="translate(820 1480) scale(0.8)"><Tower /></g>
      <g transform={`translate(828 ${1480 - TOWER_H * 0.8 - 24})`}><MillHead s={0.55} spin={t * 9} blur={0.5} /></g>
      <MaizeRow y={1640} n={9} green={g} t={t} s={1.0} x0={-260} dx={170} grow={0.55 + 0.45 * g} />
      <g transform="translate(140 1820)"><Pour k={w} t={t} s={1.1} /></g>
      <g transform="translate(240 1960)"><Channel w={900} k={kk(t, m(36), m(64))} t={t} /></g>
      <MaizeRow y={1880} n={8} green={g} t={t} s={1.2} x0={-200} dx={190} grow={0.4 + 0.6 * kk(t, m(46), m(72))} />
    </Lyr>
  </Lit>;
};

// 13. And that's why, today, his village has light and clean water.   The village at dusk, every door glowing, windmills turning;
// children fill a bucket at a tap.
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), lit = kk(t, m(70), m(84)), tap = kk(t, m(92), m(104));
  const K = (tt: number): PP => act(stand(tt, 0.3, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.3, { armR: [70, 40], armL: [60, 40], lean: 8 }), tt, m(96), 0.14);
  return <Lit l="dusk">
    <Lyr id="s13b" z={0.4}><Village t={t} floor={1600} green={1} dusk={0.85} lit={0.3 + 0.7 * lit} /></Lyr>
    <Lyr id="s13m" z={0}>
      {[[260, 1360, 0.5], [900, 1320, 0.42]].map(([x, y, s], i) => <g key={i}><g transform={`translate(${x} ${y}) scale(${s})`}><Tower /></g>
        <g transform={`translate(${x + 6} ${y - TOWER_H * s - 20})`}><MillHead s={s * 0.7} spin={t * (7 + i * 2)} blur={0.5} /></g></g>)}
      <g transform="translate(560 1960)"><Tap s={1.0} k={tap} t={t} /></g>
      {ST({ t, x: 400, y: 1960, s: 0.95, id: "s13s", kit: SISTER, ...feel(t, [[-1e3, "happy"], [m(100), "laugh"]]), look: 6, pose: K(t), motion: K, gr: "open" })}
      {ST({ t, x: 840, y: 1960, s: 0.9, id: "s13k", kit: { ...WILLIAM, shirt: "#3E7A8E", sleeve: "#3E7A8E", cuffs: "#3E7A8E" }, flip: true, ...feel(t, [[-1e3, "happy"], [m(104), "laugh"]]), look: 6, pose: K(t - 6), motion: K, gr: "open" })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(30), m(38))} text="TODAY" size={44} /></Screen>
  </Lit>;
};

// 14. All because he looked at a broken bicycle... and saw the wind.   Back to the hands and the wheel; on "wind" the bulb flares and a
// little breeze of leaves crosses; it dissolves into shot 1 for the loop.
const LOOP_AT = 0.9;
const S14: ShotFn = ({ t, d }) => {
  const m = mk(13, d), u = t / d, mix = kk(u, LOOP_AT, 0.99), glow = 0.7 + 0.3 * kk(t, m(96), m(102)) - 0.88 * kk(u, 0.84, 0.97);
  return <Lit l="night">
    <Lyr id="s14b" z={0.6}><HutInside t={t} /></Lyr>
    <Lyr id="s14m" z={0}><Opening t={t - d} glow={glow} speed={0.8} />
      <g opacity={kk(t, m(80), m(90)) * (1 - kk(u, 0.85, 0.9))}><Leaves t={t} wind={1} n={6} /></g></Lyr>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={S1_D} /></g>}
  </Lit>;
};
const S1_D = 197;

export const WINDMILL_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "night" }, { fn: S2, light: "day" }, { fn: S3, light: "day" }, { fn: S4, light: "lab" }, { fn: S5, light: "lab" },
  { fn: S6, light: "day" }, { fn: S7, light: "day" }, { fn: S8, light: "day" }, { fn: S9, light: "day" }, { fn: S10, light: "sunset" },
  { fn: S11, light: "day" }, { fn: S12, light: "day" }, { fn: S13, light: "sunset" }, { fn: S14, light: "night" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 560, 1000, 1.08, 0];
export const WINDMILL_CAMS: Cam[] = [
  C([S1K, [0.6, 560, 960, 1.14, 0], [1, 580, 920, 1.24, 0]], [], [0.78], true),
  C([[0, 540, 1250, 1.0, 0], [1, 540, 1200, 1.1, 0]], [], [0.48, 0.74]),
  C([[0, 600, 1320, 1.08, 0], [0.7, 600, 1320, 1.12, 0], [1, 480, 1320, 1.1, 0]], [], [0.8]),
  C([[0, 760, 1300, 1.0, 0], [0.5, 640, 1300, 1.1, 0], [1, 560, 1200, 1.12, 0]], [], [0.8], true),
  C([[0, 540, 1180, 1.0, 0], [1, 540, 1160, 1.1, 0]], [], [0.2, 0.56, 0.92]),
  C([[0, 420, 1350, 1.05, 0], [0.5, 460, 1320, 1.1, 0], [1, 560, 1260, 1.12, 0]], [], [0.32]),
  C([[0, 520, 1350, 1.0, 0], [1, 580, 1350, 1.12, 0]], [], [0.05, 0.28, 0.5, 0.74]),
  C([[0, 540, 1350, 1.0, 0], [0.5, 480, 1350, 1.1, 0], [1, 640, 1350, 1.12, 0]], [], [0.31, 0.72]),
  C([[0, 560, 1500, 1.0, 0], [0.45, 540, 1150, 1.0, 0], [1, 540, 1080, 1.08, 0]], [], [0.79], true),
  C([[0, 600, 1100, 1.0, 0], [0.6, 520, 1300, 1.0, 0], [1, 460, 1450, 1.1, 0]], [], [0.76]),
  C([[0, 600, 1500, 1.0, 0], [1, 500, 1500, 1.1, 0]], [], [0.55]),
  C([[0, 540, 1450, 1.0, 0], [1, 540, 1500, 1.1, 0]], [], [0.55]),
  C([[0, 560, 1300, 1.0, 0], [1, 560, 1400, 1.1, 0]], [0], [0.57, 0.8]),
  C([[0, 580, 920, 1.24, 0], [0.9, 565, 980, 1.12, 0], [1, ...S1K.slice(1)] as K5], [], [0.85], false),
];
export const WINDMILL_KEYS: string[][] = [
  ["bicycle", "junk", "electricity"], ["drought", "maize", "one"], ["fees", "quit"], ["library", "windmill"], ["wind", "power", "water", "food"],
  ["money", "scrapyard"], ["fan", "wheel", "pipes", "poles"], ["crazy", "family"], ["tower", "wind"], ["spin", "light", "on"],
  ["phones"], ["water", "fields"], ["today", "light", "clean"], ["broken", "bicycle", "wind"],
];
