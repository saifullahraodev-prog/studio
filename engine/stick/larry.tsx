// Stickbelievable Short #18: "Lawnchair Larry" Walters, who flew a lawn chair on 42 weather balloons to ~16,000 ft (2 July 1982).
// First Short on rig v13 "real-world physics" (playbook 4c): walks driven by distance (no skating), planted stances, wrists and
// hung props that follow the motion, face timelines (feel), anticipation -> action -> reaction, gravity on everything knocked
// loose (cap, pellet gun, balloon shreds, rope). The chair hangs from the balloon cluster like a pendulum and swings after every
// jolt. Seamless loop: shot 13's museum sky mural dissolves into shot 1's lead-in.
import React from "react";
import { INK, Kit } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import { popS } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { cutOf, kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, CROSS, feel, fly, gait, kick, mixS, spr, stand } from "./motion";
import { RIG } from "./char";
const RIG_GND = RIG.GND;
import { Car, carPt } from "./cars";
import { DustPuff, Sparks, SteamRise } from "./fx";
import { Wind } from "./world";
import { mixC, Tx } from "./saccharin-kit";
import type { Light } from "./cine";
import type { Cam } from "./ShortVideo";
import { AltTag, Airliner, Balloons, Chair, ChutePack, CloudDeck, CityFar, EyeChart, Fence, HighSky, House, Jeep, Jugs, Lines, Palm, PelletGun, Pole, Radio, Sandwich, Wire, Case } from "./larry-kit";
import { HatArt } from "./char";

type PP = Partial<Pose>;
type V2 = [number, number];
const sn = Math.sin;
// ---------- cast (rig v13 + face v12): Larry in a 1982 windbreaker, jeans, sneakers, glasses, moustache, red cap ----------
const V = { soft: true, body: "v13" as const, face: "v12" as const, shoe: "#E8E4DA", cuffs: "#F4F0E6" };
const LARRY: Kit = { ...V, shirt: "#4E7FB0", sleeve: "#4E7FB0", pants: "#3A5478", tie: undefined, hat: "cap", hair: "side", hairC: "#5A3A22", stache: true, glasses: true };
const LARRY_B: Kit = { ...LARRY, hat: undefined };
const PILOT: Kit = { ...V, shirt: "#F4F4F0", sleeve: "#F4F4F0", pants: "#2A2E3A", tie: "#1E2A44", coat: "suit", hat: "driver", hair: "crew", hairC: "#3A2A1E", shoe: "#1E1E1E" };
const COP: Kit = { ...V, shirt: "#2E3B55", sleeve: "#2E3B55", pants: "#2A3044", hat: "driver", hair: "crew", hairC: "#1E1E1E", shoe: "#1E1E1E", belt: "#1E1E1E" };
const KID: Kit = { ...V, shirt: "#E0A030", sleeve: "#E0A030", pants: "#4A6A8A", hair: "curls", hairC: "#3A2A1E", shoe: "#C8402E" };
const MOM: Kit = { ...V, shirt: "#8A5A9A", sleeve: "#8A5A9A", pants: "#3E3A48", hair: "bun", hairC: "#6A4A2E", lips: true, lashes: true, shoe: "#3A2A2A" };

// seated in the lawn chair: leaning back a little, hands gripping at the lap / armrests, legs dangling and swinging
const SEAT: PP = { hipY: -60, lean: -6, tilt: 2, legL: [80, -85], legR: [86, -90], armL: [-18, 96], armR: [-12, 92] };
const seat = (t: number, dangle = 1, jolt = 0): PP => ({ ...SEAT, tilt: 2 + 1.5 * sn(t * 0.07) - 8 * jolt, lean: -6 - 4 * jolt,
  legL: [80 + dangle * (7 * sn(t * 0.11) + 14 * jolt), -85 + dangle * (12 * sn(t * 0.13 + 1) - 20 * jolt)], legR: [86 + dangle * (7 * sn(t * 0.1 + 2) + 12 * jolt), -90 + dangle * (12 * sn(t * 0.12 + 3) - 18 * jolt)],
  armL: [-18 + 3 * sn(t * 0.09), 96 + 4 * sn(t * 0.1) - 30 * jolt], armR: [-12 + 3 * sn(t * 0.08 + 1), 92 + 4 * sn(t * 0.11) - 30 * jolt] });
// Larry in the chair: rig-local coords (seat at 0,0)
const LarryIn = (o: { t: number; s: number; id: string; pose: PP; fe?: ReturnType<typeof feel>; expr?: any; kit?: Kit; hold?: React.ReactNode; holdAt?: "hand" | "hang" | "fixed"; gr?: any; fx?: any; look?: number; motion?: (tt: number) => PP }) =>
  ST({ t: o.t, x: 0, y: 88 * o.s, s: o.s, id: o.id, kit: o.kit ?? LARRY, pose: o.pose, ...(o.fe ?? { expr: o.expr ?? "calm" }), look: o.look ?? 5, gr: o.gr ?? "fist", gl: "fist", hold: o.hold, holdAt: o.holdAt, fx: o.fx, motion: o.motion, shadow: false });
// the whole flying rig: balloons above, tether lines, chair, the sitter (who), ballast jugs. It swings (rot) around the gather point.
const Rig: React.FC<{ t: number; x: number; y: number; s: number; rot?: number; n?: number; born?: (i: number) => number; pops?: [number, number][]; wind?: number; who?: React.ReactNode; id: string; balloons?: boolean }> =
  ({ t, x, y, s, rot = 0, n = 42, born, pops, wind = 0, who, id, balloons = true }) => {
  const py = -300 * s;
  return <g transform={`translate(${x} ${y + py}) rotate(${rot.toFixed(3)}) translate(0 ${-py})`}>
    {balloons && <Balloons t={t} s={s} n={n} born={born} pops={pops} wind={wind} id={`${id}b`} />}
    {balloons && <Lines s={s} />}
    <Chair x={0} y={0} s={s} part="back" />
    {who}
    <Chair x={0} y={0} s={s} part="front" />
    <Jugs t={t} s={s} sw={-rot * 0.8} />
    {balloons && <Balloons t={t} s={s} n={n} born={born} pops={pops} wind={wind} id={`${id}f`} front />}
  </g>;
};
// walk with distance-driven feet, then stop dead: the feet freeze where they landed, the body brakes (feet never skate)
const goStop = (X: (tt: number) => number, x0: number, s: number, tt: number, stop: number, base: PP = {}, run = false): PP => {
  const g = gait((X(tt) - x0) / s, { run }), f = gait((X(stop) - x0) / s, { run });
  const st = stand(tt, 0.3, { ...base, footL: [f.footL![0], RIG_GND], footR: [f.footR![0], RIG_GND] }), k = kick(tt, stop, 0.3, 0.14);
  return mixS(g, { ...st, lean: (st.lean ?? 0) - 5 * k, hipY: (st.hipY ?? 0) - 8 * Math.abs(k) }, tt, stop);
};
const Bubble: React.FC<{ x: number; y: number; k: number; text: string; size?: number; tail?: number }> = ({ x, y, k, text, size = 46, tail = -1 }) => {
  if (k <= 0) return null; const w = text.length * size * 0.6 + 60, h = size * 1.7;
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${-w / 2} ${-h / 2} H ${w / 2} Q ${w / 2 + 20} ${-h / 2} ${w / 2 + 20} 0 Q ${w / 2 + 20} ${h / 2} ${w / 2} ${h / 2} H ${tail * 30 + 20} L ${tail * 70} ${h / 2 + 50} L ${tail * 30 - 20} ${h / 2} H ${-w / 2} Q ${-w / 2 - 20} ${h / 2} ${-w / 2 - 20} 0 Q ${-w / 2 - 20} ${-h / 2} ${-w / 2} ${-h / 2} Z`}
      fill="#FFFDF6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <Tx x={0} y={size * 0.36} size={size} w={w} c={INK}>{text}</Tx>
  </g>;
};
// cold breath puffs from the mouth (x, y = mouth), every ~1.3 s
const Breath: React.FC<{ x: number; y: number; t: number; k: number; s: number }> = ({ x, y, t, k, s }) => k <= 0 ? null : <g>
  {[0, 1].map((i) => { const q = ((t * 0.025 + i * 0.5) % 1); return <circle key={i} cx={x + q * 60 * s} cy={y - q * 30 * s} r={(8 + q * 22) * s} fill="#FFFFFF" opacity={k * (1 - q) * 0.75} />; })}</g>;
const Yard: React.FC<{ t: number; id: string; y?: number }> = ({ t, id, y = 1700 }) => <>
  <rect x={-900} y={-900} width={2900} height={3800} fill="#A9CCE6" />
  <rect x={-900} y={900} width={2900} height={600} fill="#C9DDEA" />
  <Lyr id={`${id}f`} z={0.6}><Palm x={60} y={1500} s={1.1} t={t} /><Palm x={980} y={1520} s={0.9} t={t} ph={2} /><House x={300} y={1520} s={1.25} c="#EAD9B6" /><House x={1000} y={1530} s={1.1} c="#D9E2C8" /></Lyr>
  <Lyr id={`${id}m`} z={0.2}><Fence y={1560} /></Lyr>
  <Lyr id={`${id}g`} z={0}><rect x={-900} y={y - 150} width={2900} height={1200} fill="#7DA35A" /><path d={`M-900 ${y - 150} H 2000`} stroke="#5E8444" strokeWidth={6} />
    {Array.from({ length: 16 }).map((_, k) => <path key={k} d={`M${k * 90 - 120} ${y - 60 + (k % 3) * 40} l 16 -4`} stroke="#5E8444" strokeWidth={5} strokeLinecap="round" />)}</Lyr>
</>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: This man is sixteen thousand feet up. | In a lawn chair.
// Opens tight on his frozen face, pulls back to reveal the balloons + chair. An airliner roars past; its wake blows his cap off.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, X = 540, Y = 1300, s = 0.75, gust = 0.52 * d;
  const j = kick(t, gust, 0.22, 0.06), rot = 2.5 * sn(t * 0.05) + 1.2 * sn(t * 0.13) - 7 * j;
  const fe = feel(t, [[-1e3, "worried"], [gust + 1, "shocked"], [0.8 * d, "scared"]]);
  const top: V2 = [X + 4 * s, Y - 258 * s];
  const [cx, cy, cr] = fly(t, gust + 1, top, [-6, -7], { g: 0.45, spin: -14, drag: 0.99 });
  return <Lit l="morning">
    <HighSky id="s1s" t={t} alt={1} />
    <Lyr id="s1c" z={0.9}><CloudDeck t={t} y={1560} speed={0.6} /></Lyr>
    <Lyr id="s1a" z={0.7}><Airliner x={lerp(1700, -900, kk(u, 0.3, 0.82))} y={640} s={0.36} t={t} flip /></Lyr>
    <Lyr id="s1m" z={0}>
      <Rig t={t} x={X} y={Y} s={s} rot={rot} wind={-0.3 * j} id="s1r" who={LarryIn({ t, s, id: "s1l", pose: seat(t, 1, j * 0.6), fe, kit: t < gust + 1 ? LARRY : LARRY_B, fx: u > 0.8 ? ["sweat"] : undefined })} />
      {t >= gust + 1 && <g transform={`translate(${cx} ${cy}) rotate(${cr}) scale(${s})`}><HatArt hat="cap" lamp={0} id="s1cap" /></g>}
      <Breath x={X + 30 * s} y={Y - 150 * s} t={t} k={1} s={s} />
    </Lyr>
    <Screen><Wind t={t} n={10} op={0.25 + 0.4 * Math.abs(j)} speed={1.4} dir={-1} />
      <AltTag x={540} y={1620} ft={16000} k={popS(t, 0.2 * d) * 0.9} cold={1} /></Screen>
  </Lit>;
};
// 2. Larry Walters, | Los Angeles, 1982.   He walks into the San Pedro backyard carrying the lawn chair (it hangs from his hand and swings).
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, stop = 0.62 * d, X = (tt: number) => 60 + 430 * kk(Math.min(tt, stop) / d, 0, 0.62);
  const P = (tt: number) => { const g = goStop(X, 60, 1.15, tt, stop, { armR: [6, 6], armL: [10, 12] }); return { ...g, armR: [(g.armR?.[0] ?? 0) * 0.3 + 2, 8] as V2 }; };
  const fe = feel(t, [[-1e3, "determined"], [stop + 2, "happy"]]);
  return <Lit l="morning">
    <Yard t={t} id="s2y" />
    <Lyr id="s2m" z={0}>
      {ST({ t, x: X(t), y: 1720, s: 1.15, id: "s2l", kit: LARRY, ...fe, look: u > 0.7 ? -2 : 6, gr: "hold", pose: P(t), motion: P, path: (tt) => [X(tt), 1720], holdAt: "hang",
        hold: <g transform="translate(-20 40)"><Chair x={0} y={0} s={0.62} rot={-8} /></g> })}</Lyr>
    <Screen><Tag x={60} y={1560} k={kk(u, 0.04, 0.18)} text="LARRY WALTERS" size={52} /><Tag x={60} y={1660} k={kk(u, 0.42, 0.54)} text="LOS ANGELES · 1982" size={44} /></Screen>
  </Lit>;
};
// 3. He dreamed of flying. | Bad eyesight grounded him.   (a) lying back in the chair, eyes on a plane; (b) eye chart, squint, GROUNDED.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.5]);
  if (c === 0) {
    const px = lerp(1300, -300, kk(u, 0, 0.55)), fe = feel(t, [[-1e3, "calm"], [0.12 * d, "starry"]]);
    return <Lit l="morning"><Yard t={t} id="s3y" />
      <Lyr id="s3a" z={0.8}><Airliner x={px} y={420} s={0.22} t={t} flip /></Lyr>
      <Lyr id="s3m" z={0}><g transform="translate(470 1590)"><Chair x={0} y={0} s={1.1} rot={-14} part="back" />
        {ST({ t, x: 0, y: 92 * 1.1, s: 1.1, id: "s3l", kit: LARRY, ...fe, look: -2, pose: { ...seat(t, 0.3), lean: -22, tilt: -22 + 4 * kk(u, 0, 0.5), armR: [150, 30], armL: [-30, 120] }, shadow: false })}
        <Chair x={0} y={0} s={1.1} rot={-14} part="front" /></g></Lyr>
    </Lit>;
  }
  const q = t - 0.66 * d, fe = feel(t, [[-1e3, "worried"], [0.66 * d, "sad"]]);
  const P = (tt: number): PP => act(stand(tt, 0.2, { armR: [140, 90], armL: [8, 10], lean: 10, tilt: 8 }), stand(tt, 0.2, { armR: [10, 8], armL: [8, 10], lean: -4, tilt: -10 }), tt, 0.66 * d, 0.05);
  return <Lit l="noon">
    <rect x={-900} y={-900} width={2900} height={3800} fill="#E2E6E0" /><rect x={-900} y={1700} width={2900} height={900} fill="#B9B4A6" />
    <Lyr id="s3e" z={0}><EyeChart x={780} y={1060} s={1.4} blur={0.55 + 0.3 * sn(t * 0.12)} id="s3ec" />
      {ST({ t, x: 300, y: 1720, s: 1.25, id: "s3l2", kit: LARRY, ...fe, look: 6, gr: "point", pose: P(t), motion: P })}</Lyr>
    <Screen><Stamp x={560} y={1500} s={popS(t, 0.66 * d)} text="GROUNDED" rot={-8} size={100} w={600} />{q > 0 && <DustPuff x={560} y={1520} k={Math.min(1, q / 14)} s={1.4} />}</Screen>
  </Lit>;
};
// 4. So he ties forty-two | weather balloons to a lawn chair.   Balloons spring in one by one, a counter runs to 42,
// the chair starts to tug at the rope tied to his Jeep.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, b0 = 0.1 * d, bi = (0.72 * d) / 42, born = (i: number) => b0 + i * bi, cnt = Math.max(0, Math.min(42, Math.floor((t - b0) / bi) + 1));
  const lift = -40 * kk(u, 0.4, 1) + 5 * sn(t * 0.2) * kk(u, 0.5, 1), cx = 560, cy = 1560 + lift, s = 0.62;
  const reach = (tt: number): PP => { const ph = (tt - b0) / (bi * 3); return stand(tt, 0.6, { armR: [150 + 14 * sn(ph * 2 * Math.PI), 40 + 30 * sn(ph * 2 * Math.PI + 1)], armL: [130 + 10 * sn(ph * 2 * Math.PI + 2), 50], tilt: -14, lean: -3 }); };
  return <Lit l="morning"><Yard t={t} id="s4y" />
    <Lyr id="s4m" z={0}>
      <Jeep x={140} y={1720} s={0.75} />
      <path d={`M${300} ${1640} Q ${(300 + cx) / 2} ${1690 + 40 * (1 - kk(u, 0.4, 1))} ${cx - 30} ${cy + 60}`} fill="none" stroke="#C9A86A" strokeWidth={7} />
      <Rig t={t} x={cx} y={cy} s={s} rot={1.5 * sn(t * 0.06) * kk(u, 0.4, 1)} n={42} born={born} id="s4r" />
      {ST({ t, x: 820, y: 1720, s: 1.05, id: "s4l", kit: LARRY, expr: "happy", look: -6, flip: true, gr: "fist", pose: reach(t), motion: reach })}</Lyr>
    <Screen><Tag x={60} y={1640} k={kk(u, 0.12, 0.2)} text={`BALLOONS: ${cnt}`} size={56} /></Screen>
  </Lit>;
};
// 5. He packs sandwiches, a parachute, | a radio... | and a pellet gun.   Items are tossed in and land (bounce) on his lap;
// the gun he catches: the hand comes up a beat early (anticipation), takes the hit, and he cradles it, smug.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, cx = 520, cy = 1500, s = 1.15, lap = cy - 30 * s;
  const T = [0.08, 0.29, 0.45].map((k) => k * d), G = 0.77 * d;
  const items = [<Sandwich s={1.1} />, <ChutePack s={0.9} />, <Radio s={1} t={t} />];
  const land = (i: number) => fly(t, T[i], [-200, 900 + i * 60], [17.5 - i * 0.4, -14], { g: 1.15, floor: lap - i * 46, bounce: 0.25, spin: 18 });
  const catchK = spr(t, G - 5), P = (tt: number): PP => act(seat(tt, 0.4), { ...seat(tt, 0.4), armR: [120, 20], tilt: -6 }, tt, G - 10, 0.1);
  const P2 = (tt: number): PP => act(P(tt), { ...seat(tt, 0.4), armR: [40, 60], armL: [20, 70], tilt: 4 }, tt, G + 8, 0.05);
  const fe = feel(t, [[-1e3, "happy"], [T[1] + 4, "determined"], [G - 2, "shocked"], [G + 8, "smug"]]);
  const gunAt = t < G ? fly(t, G - 18, [-200, 700], [16, -6], { g: 0.9 }) : null;
  return <Lit l="morning"><Yard t={t} id="s5y" />
    <Lyr id="s5m" z={0}>
      <path d={`M${cx} ${cy - 300 * s} L ${cx + 40} -400`} stroke="#EEE" strokeWidth={3} opacity={0.8} /><path d={`M${cx - 80} ${cy - 160 * s} L ${cx - 120} -400`} stroke="#EEE" strokeWidth={3} opacity={0.8} />
      <Chair x={cx} y={cy} s={s} part="back" />
      {ST({ t, x: cx, y: cy + 88 * s, s, id: "s5l", kit: LARRY, ...fe, look: u < 0.7 ? -4 : 3, gr: t > G ? "hold" : "open", pose: P2(t), motion: P2, holdAt: "hand",
        hold: t > G ? <g transform="rotate(-70)"><PelletGun s={1.2} /></g> : undefined, shadow: false })}
      <Chair x={cx} y={cy} s={s} part="front" />
      {T.map((tt, i) => t > tt ? (() => { const [x, y, r] = land(i), sx = lerp(x, cx + 40, 0), k = Math.min(1, (x - -200) / (cx + 40 - -200)); return <g key={i} transform={`translate(${Math.min(x, cx + 50)} ${y}) rotate(${k < 1 ? r : r * 0})`}>{items[i]}</g>; })() : null)}
      {gunAt && t > G - 18 && <g transform={`translate(${gunAt[0]} ${gunAt[1]}) rotate(${(t - G) * 12})`}><PelletGun s={1.2} /></g>}
      {t > G && t < G + 10 && <Sparks x={cx + 60} y={cy - 220} k={(t - G) / 10} n={8} s={0.8} color="#FFFFFF" />}</Lyr>
    <Screen><Burst x={700} y={1180} s={popS(t, G + 2) * 0.55} text="PELLET GUN" size={90} /></Screen>
  </Lit>;
};
// 6. The plan: float up gently, | then shoot balloons to come down.   He presents a drawn plan with a pointer.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, k1 = kk(u, 0.18, 0.42), k2 = kk(u, 0.52, 0.68), k3 = kk(u, 0.78, 0.95);
  const P = (tt: number): PP => { const v = tt / d, b = stand(tt, 0.3, { armL: [10, 12] });
    return act(act(act(b, { ...b, armR: [110, -10], tilt: 6 }, tt, 0.16 * d, 0.1), { ...b, armR: [140, -16], tilt: -6, lean: -3 }, tt, 0.5 * d, 0.1), { ...b, armR: [96, 10], tilt: 4 }, tt, 0.78 * d, 0.1); };
  const fe = feel(t, [[-1e3, "smug"], [0.5 * d, "determined"], [0.8 * d, "happy"]]);
  const bx = 720, by = 1180;
  return <Lit l="morning"><Yard t={t} id="s6y" />
    <Lyr id="s6m" z={0}>
      <g transform={`translate(${bx} ${by})`}>
        <path d="M-200 360 L -150 -280 M200 360 L 150 -280 M0 -280 V 420" stroke="#6A4A2E" strokeWidth={14} strokeLinecap="round" />
        <rect x={-230} y={-300} width={460} height={560} rx={8} fill="#FBF8EE" stroke={INK} strokeWidth={7} />
        <path d="M-200 220 H 200" stroke="#7DA35A" strokeWidth={8} />
        <g transform={`translate(-110 ${200 - 250 * k1 + 200 * k3})`}><Chair x={0} y={0} s={0.3} /><Balloons t={t} s={0.3} n={10} id="s6b" /></g>
        <path d={`M-60 180 Q -40 ${180 - 140 * k1} 10 ${180 - 260 * k1}`} fill="none" stroke="#2E5A8A" strokeWidth={6} strokeDasharray="10 10" opacity={k1 > 0.02 ? 1 : 0} />
        <Tx x={110} y={-40} size={38} w={200} c="#2E5A8A">{k1 > 0.5 ? "UP, GENTLY" : ""}</Tx>
        {k2 > 0.02 && <g transform={`scale(${k2})`}><Tx x={80} y={-150} size={52} w={260} c="#C8402E">POP! POP!</Tx></g>}
        {k3 > 0.02 && <path d={`M120 -20 Q 150 ${-20 + 120 * k3} 110 ${-20 + 220 * k3}`} fill="none" stroke="#C8402E" strokeWidth={7} strokeDasharray="12 10" />}
        {k3 > 0.6 && <Tx x={150} y={240} size={40} w={200} c="#C8402E">DOWN</Tx>}
      </g>
      {ST({ t, x: 330, y: 1720, s: 1.2, id: "s6l", kit: LARRY, ...fe, look: 6, gr: "hold", pose: P(t), motion: P, holdAt: "hand", hold: <path d="M-10 0 L 230 -4" stroke="#6A4A2E" strokeWidth={8} strokeLinecap="round" /> })}</Lyr>
    <Screen><Tag x={60} y={1640} k={kk(u, 0.02, 0.12)} text="THE PLAN" size={56} /></Screen>
  </Lit>;
};
// 7. Then the rope to his Jeep | snaps.   Anticipation: the rope strains and frays, the Jeep's rear lifts; SNAP: the ends whip,
// the Jeep drops and bounces, the chair lurches and rockets out of frame.
const SNAP = 0.75;
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, sn0 = SNAP * d, q = t - sn0, tense = kk(u, 0.2, SNAP), s = 0.6;
  const rise = q < 0 ? -18 * tense + 3 * tense * sn(t * 1.7) : -18 - 30 * spr(t, sn0) - 3.2 * q * q * 0.5;
  const cx = 600, cy = 1300 + rise, j = kick(t, sn0, 0.3, 0.08);
  const jeepLift = q < 0 ? 8 * tense : 8 * (1 - spr(t, sn0)) - 6 * kick(t, sn0 + 2, 0.4, 0.12);
  const a: V2 = [300, 1640 - jeepLift], b: V2 = [cx - 20, cy + 80];
  const fe = feel(t, [[-1e3, "happy"], [0.42 * d, "worried"], [sn0 + 1, "shocked"], [sn0 + 22, "scared"]]);
  const fray = q < 0 ? tense : 0;
  const lowEnd = q < 0 ? null : fly(t, sn0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [-4, 2], { g: 1.2, floor: 1700 });
  return <Lit l="morning"><Yard t={t} id="s7y" />
    <Lyr id="s7m" z={0}>
      <g transform={`rotate(${-1.6 * jeepLift / 8} 60 1720)`}><Jeep x={140} y={1720} s={0.75} /></g>
      {q < 0 ? <><path d={`M${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke="#C9A86A" strokeWidth={7 - 2 * fray} />
        {fray > 0.3 && [0, 1, 2, 3].map((k) => { const m: V2 = [lerp(a[0], b[0], 0.5), lerp(a[1], b[1], 0.5)]; return <path key={k} d={`M${m[0]} ${m[1]} l ${(k - 1.5) * 8} ${-10 - 8 * fray + 4 * sn(t * 2 + k)}`} stroke="#C9A86A" strokeWidth={2.5} />; })}</>
        : <><path d={`M${a[0]} ${a[1]} Q ${lerp(a[0], lowEnd![0], 0.5)} ${Math.max(a[1], lowEnd![1]) + 20} ${lowEnd![0]} ${lowEnd![1]}`} fill="none" stroke="#C9A86A" strokeWidth={6} />
          <path d={`M${b[0]} ${b[1]} Q ${b[0] - 40 - 30 * Math.max(0, j)} ${b[1] + 80 * (1 - spr(t, sn0))} ${b[0] - 70} ${b[1] + 160 * (1 - spr(t, sn0 + 4)) + 30}`} fill="none" stroke="#C9A86A" strokeWidth={6} /></>}
      <Rig t={t} x={cx} y={cy} s={s} rot={2 * sn(t * 0.08) * tense + 9 * j} wind={-0.2 * j} id="s7r" who={LarryIn({ t, s, id: "s7l", pose: seat(t, 1, Math.max(0, j)), fe })} />
      {q > 0 && q < 12 && <Sparks x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2} k={q / 12} n={10} s={0.7} color="#E9D9A6" />}</Lyr>
    <Screen><Burst x={540} y={1080} s={popS(t, sn0) * 0.62} text="SNAP!" size={110} /></Screen>
  </Lit>;
};
// 8. He shoots straight up. | Sixteen thousand feet. | Freezing.   The world drops away under him (houses, city grid, cloud deck),
// the sky darkens, the altimeter races to 16,000; then frost, shivering, breath clouds.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, alt = kk(u, 0.02, 0.62), ft = 16000 * alt, h = 4200 * alt, cold = kk(u, 0.68, 0.8), s = 0.72;
  const shiv = cold * (2.2 * sn(t * 2.6) + 1.2 * sn(t * 4.1)), j = 1 - kk(u, 0, 0.3);
  const fe = feel(t, [[-1e3, "shocked"], [0.72 * d, "scared"]]);
  const X = 540 + shiv, Y = 1320;
  return <Lit l="morning">
    <HighSky id="s8s" t={t} alt={alt} />
    <Lyr id="s8g" z={0.8}>
      <g transform={`translate(0 ${h * 0.9})`}><rect x={-900} y={1700} width={2900} height={900} fill="#7DA35A" /><House x={200} y={1700} s={1.2} /><House x={900} y={1700} s={1.2} c="#D9E2C8" /><Palm x={560} y={1700} s={1} t={t} /></g>
      <g transform={`translate(0 ${2000 - h * 0.25})`}><CityFar y={0} k={alt} /></g>
      <CloudDeck t={t} y={lerp(-2600, 1520, kk(u, 0.25, 0.6))} speed={0.4} />
    </Lyr>
    <Lyr id="s8m" z={0}>
      <Rig t={t} x={X} y={Y} s={s} rot={2 * sn(t * 0.06) + 3 * j * sn(t * 0.3)} wind={0.5 * j} id="s8r" who={LarryIn({ t, s, id: "s8l", pose: { ...seat(t, 1 + j, 0.6 * j), tilt: 2 + shiv * 1.5 }, fe, kit: LARRY, fx: cold > 0.5 ? ["sweat"] : undefined })} />
      {cold > 0.02 && <g opacity={cold}>{[-60, -20, 30, 60].map((ix, k) => <path key={k} d={`M${X + ix * s} ${Y + 4 * s} l ${-4 * s} ${(18 + k * 6) * s} l ${8 * s} 0 Z`} fill="#E8F6FF" stroke="#9FCDEB" strokeWidth={2} />)}
        <path d={`M${X - 2 * s} ${Y - 160 * s} q ${30 * s} ${8 * s} ${52 * s} ${-2 * s}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.9} /></g>}
      <Breath x={X + 30 * s} y={Y - 150 * s} t={t} k={cold} s={s} />
    </Lyr>
    <Screen><Wind t={t * 2} n={22} op={0.5 * j + 0.15} speed={2.2} dir={1} />
      <g transform="rotate(90 540 960)" opacity={0.5 * j}><Wind t={t * 3} n={16} op={0.6} speed={3} dir={-1} /></g>
      <AltTag x={540} y={1620} ft={ft} k={popS(t, 0.04 * d) * 0.9} cold={cold} />
      {cold > 0.02 && <rect x={-200} y={-200} width={1480} height={2320} fill="#BFE3FF" opacity={0.16 * cold} />}</Screen>
  </Lit>;
};
// 9. Airline pilots report | a man in a lawn chair.   Big cockpit window: the pilot looks out, does a double take, grabs the radio.
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, look = 0.26 * d, wx = 740, wy = 980;
  const P = (tt: number): PP => act(stand(tt, 0.4, { armL: [40, 60], armR: [30, 70] }), stand(tt, 0.4, { armL: [40, 60], armR: [120, 100], lean: -6, tilt: -12 }), tt, 0.44 * d, 0.08);
  const fe = feel(t, [[-1e3, "calm"], [look + 3, "shocked"], [0.62 * d, "worried"]]);
  const lx = lerp(175, 235, kk(u, 0, 1));
  return <Lit l="morning">
    <HighSky id="s9s" t={t} alt={1} />
    <Lyr id="s9c" z={0.9}><CloudDeck t={t * 6} y={1500} speed={3} /></Lyr>
    <Lyr id="s9l" z={0.5}><Rig t={t} x={lx} y={1300} s={0.45} rot={3 * sn(t * 0.06)} id="s9r" who={LarryIn({ t, s: 0.45, id: "s9ll", pose: { ...seat(t), armR: [150 + 20 * sn(t * 0.5), 30] }, expr: "worried", look: 6 })} /></Lyr>
    <Lyr id="s9p" z={0}>
      <g transform={`translate(0 ${4 * sn(t * 0.1)})`}>
        <defs><clipPath id="s9w"><path d={`M${wx - 200} ${wy - 130} H ${wx + 170} Q ${wx + 230} ${wy - 120} ${wx + 250} ${wy + 40} L ${wx + 240} ${wy + 140} H ${wx - 200} Z`} /></clipPath></defs>
        <path d={`M400 640 H 1250 Q 1500 700 1600 1000 Q 1500 1300 1250 1360 H 400 Z`} fill="#F4F6F8" stroke={INK} strokeWidth={10} />
        <rect x={wx - 200} y={wy - 130} width={460} height={290} fill="#3A4A5A" clipPath="url(#s9w)" />
        <g clipPath="url(#s9w)">{ST({ t, x: wx + 40, y: wy + 380, s: 1.0, id: "s9pilot", kit: PILOT, ...fe, look: t < look ? 6 : -6, flip: t >= look, pose: P(t), motion: P, gr: "fist",
          hold: t > 0.44 * d ? <rect x={-6} y={-22} width={20} height={30} rx={5} fill="#2A2A2E" stroke={INK} strokeWidth={3} /> : undefined, holdAt: "hand" })}</g>
        <path d={`M${wx - 200} ${wy - 130} H ${wx + 170} Q ${wx + 230} ${wy - 120} ${wx + 250} ${wy + 40} L ${wx + 240} ${wy + 140} H ${wx - 200} Z`} fill="#BFE0F2" opacity={0.18} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d={`M${wx - 160} ${wy - 110} l 120 0 l -90 220 l -80 0 Z`} fill="#fff" opacity={0.16} />
        <path d="M400 1240 H 1400" stroke="#2E5A8A" strokeWidth={26} /><path d="M400 1280 H 1360" stroke="#C8402E" strokeWidth={10} />
      </g></Lyr>
    <Screen><Bubble x={700} y={560} k={popS(t, 0.5 * d)} text="A MAN IN A LAWN CHAIR?!" size={46} tail={1} /></Screen>
  </Lit>;
};
// 10. He pops a few balloons. | Then he drops the gun.   Three shots (each: muzzle flash, recoil up the arm, a balloon bursts,
// the rig drops a little and swings); then the gun slips from his hand and falls away, tumbling; a grab too late.
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, X = 520, s = 0.92, shots = [0.08, 0.2, 0.32].map((k) => k * d), drop = 0.62 * d, q = t - drop;
  const fired = shots.filter((st) => t >= st).length, sink = shots.reduce((a, st) => a + 14 * spr(t, st), 0), Y = 1260 + sink;
  const rec = shots.reduce((a, st) => a + kick(t, st, 0.5, 0.2), 0);
  const aim: PP = { ...seat(t, 0.6), armR: [168, -12], armL: [150, 10], tilt: -16, lean: -10 };
  const P = (tt: number): PP => { const r = shots.reduce((a, st) => a + kick(tt, st, 0.5, 0.2), 0);
    const p = act(act(seat(tt, 0.6), aim, tt, 0, 0), { ...seat(tt, 0.6), armR: [70, 20], armL: [30, 60], tilt: 6 }, tt, 0.44 * d, 0.05);
    const p2 = act(p, { ...seat(tt, 0.6), armR: [60, -10], armL: [70, -20], lean: 16, tilt: 22 }, tt, drop + 2, 0);
    return { ...p2, armR: [(p2.armR?.[0] ?? 0) - 10 * r, (p2.armR?.[1] ?? 0) + 6 * r] as V2 }; };
  const fe = feel(t, [[-1e3, "determined"], [0.44 * d, "happy"], [drop + 1, "shocked"], [drop + 18, "sad"]]);
  const hand: V2 = [X + 110 * s, Y - 70 * s];
  const [gx, gy, gr] = fly(t, drop, hand, [2, -3], { g: 1.0, spin: 9 });
  return <Lit l="morning">
    <HighSky id="s10s" t={t} alt={0.9} />
    <Lyr id="s10c" z={0.9}><CloudDeck t={t} y={1640} speed={0.5} /></Lyr>
    <Lyr id="s10m" z={0}>
      <Rig t={t} x={X} y={Y} s={s} rot={2 * sn(t * 0.05) + shots.reduce((a, st) => a + 3 * kick(t, st, 0.18, 0.05), 0)} pops={[[3, shots[0] + 2], [18, shots[1] + 2], [30, shots[2] + 2]]} id="s10r"
        who={LarryIn({ t, s, id: "s10l", pose: P(t), motion: P, fe, kit: LARRY_B, gr: t < drop ? "hold" : "open", holdAt: "hand",
          hold: t < drop ? <g transform="rotate(-80)"><PelletGun s={1.1} flash={shots.some((st) => t >= st && t < st + 2.5) ? 1 : 0} /></g> : undefined })} />
      {q > 0 && <g transform={`translate(${gx} ${gy}) rotate(${-80 + gr})`}><PelletGun s={1.1 * s} /></g>}</Lyr>
    <Screen>{fired > 0 && <Burst x={760} y={760} s={popS(t, shots[fired - 1] + 2) * 0.4} text="POP!" size={90} />}</Screen>
  </Lit>;
};
// 11. He drifts down... | right into power lines. | The lights go out.   Slow descent over Long Beach; the dangling rope snags the
// wires: sparks, the wire bounces, the chair jerks and swings; then every window and the streetlight go dark.
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, hit = 0.5 * d, q = t - hit, out = 0.76 * d, s = 0.62;
  const Y = q < 0 ? lerp(300, 980, kk(u, 0, 0.5)) : 980 + 26 * spr(t, hit), j = kick(t, hit, 0.25, 0.07), X = 560 - 60 * kk(u, 0, 0.5);
  const lit = 1 - kk(t, out, out + 2.5), wireHit = q < 0 ? 0 : 50 * spr(t, hit) - 30 * kick(t, hit, 0.35, 0.1);
  const fe = feel(t, [[-1e3, "happy"], [hit + 1, "shocked"], [hit + 14, "scared"], [out + 3, "worried"]]);
  const rope: V2 = [X - 20, Y + 80];
  return <Lit l="morning">
    <rect x={-900} y={-900} width={2900} height={3800} fill="#A9CCE6" />
    <Lyr id="s11f" z={0.6}><House x={160} y={1640} s={1.2} lit={lit} /><House x={820} y={1650} s={1.15} c="#D9E2C8" lit={lit} tv={lit} t={t} /><Palm x={480} y={1660} s={0.9} t={t} /></Lyr>
    <Lyr id="s11m" z={0}>
      <rect x={-900} y={1660} width={2900} height={900} fill="#8A8A86" /><path d="M-900 1700 H 2000" stroke="#C9C9C0" strokeWidth={6} strokeDasharray="40 30" />
      <Pole x={-40} y={1660} s={1.3} /><Pole x={1120} y={1660} s={1.3} />
      {[-143, 0, 143].map((o, k) => <Wire key={k} a={[-40 + o, 1660 - 702]} b={[1120 + o, 1660 - 702]} sag={60} hit={k === 1 ? wireHit : wireHit * 0.4} hitX={0.48} />)}
      <g opacity={1}><path d={`M${1040} ${1660} V 1180 Q 1040 1150 1000 1150`} fill="none" stroke="#4A4A48" strokeWidth={10} /><circle cx={994} cy={1158} r={16} fill={mixC("#6E7E8E", "#FFF3C4", lit)} stroke={INK} strokeWidth={4} /></g>
      <path d={`M${rope[0]} ${rope[1]} Q ${rope[0] - 10} ${(rope[1] + 1050) / 2} ${q < 0 ? rope[0] + 4 : 540} ${q < 0 ? rope[1] + 160 : 1040 + wireHit}`} fill="none" stroke="#C9A86A" strokeWidth={6} />
      <Rig t={t} x={X} y={Y} s={s} n={33} rot={1.5 * sn(t * 0.05) + 10 * j} id="s11r" who={LarryIn({ t, s, id: "s11l", pose: seat(t, 1, Math.max(0, j)), fe, kit: LARRY_B })} />
      {q > 0 && q < 30 && <><Sparks x={540} y={1040 + wireHit} k={(q % 10) / 10} n={12} s={1} seed={Math.floor(q / 10)} /><SteamRise x={540} y={1040} t={t} amt={1 - q / 30} h={200} w={30} n={4} color="#8A8A90" id="s11sm" /></>}</Lyr>
    <Screen>{q > 0 && <Burst x={720} y={760} s={popS(t, hit + 1) * 0.5} text="ZZZT!" size={90} />}
      {t > out && <rect x={-200} y={-200} width={1480} height={2320} fill="#1E2430" opacity={0.18 * kk(t, out, out + 3)} />}</Screen>
  </Lit>;
};
// 12. Police are waiting. | The FAA fines him.   A patrol car with flashing lights, an officer tapping his foot; Larry, sheepish; FINED stamp.
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, cx = 760, cy = 1700, cs = 0.9, fine = 0.58 * d;
  const flash = sn(t * 0.9) > 0;
  const cop = (tt: number): PP => ({ ...stand(tt, 0.2, { ...CROSS }), footR: [24 + 0, RIG_GND - 10 * Math.max(0, sn(tt * 0.4)) ** 2] as V2, ftR: -12 * Math.max(0, sn(tt * 0.4)) ** 2 });
  const lar = (tt: number): PP => stand(tt, 0.6, { armL: [20, 70], armR: [-10, 90], tilt: 10, lean: 4 });
  const roof = carPt(cx, cy, cs, -20, -92);
  return <Lit l="morning"><Yard t={t} id="s12y" />
    <Lyr id="s12m" z={0}>
      <Car x={cx} y={cy} s={cs} id="s12car" kind="hatch89" c="#F2F2EE" />
      <rect x={roof[0] - 50} y={roof[1] - 18} width={100} height={20} rx={6} fill={INK} /><rect x={roof[0] - 46} y={roof[1] - 15} width={44} height={14} rx={4} fill={flash ? "#FF3B3B" : "#5A1A1A"} /><rect x={roof[0] + 2} y={roof[1] - 15} width={44} height={14} rx={4} fill={flash ? "#2A3A6A" : "#4A8AFF"} />
      <circle cx={roof[0] + (flash ? -24 : 24)} cy={roof[1] - 8} r={90} fill={flash ? "#FF3B3B" : "#4A8AFF"} opacity={0.18} />
      {ST({ t, x: 560, y: 1730, s: 1.15, id: "s12cop", kit: COP, ...feel(t, [[-1e3, "angry"], [fine + 4, "smug"]]), look: -6, flip: true, pose: cop(t), motion: cop })}
      <Chair x={120} y={1640} s={0.75} rot={6} />
      {ST({ t, x: 250, y: 1730, s: 1.1, id: "s12l", kit: LARRY_B, ...feel(t, [[-1e3, "worried"], [fine + 2, "sad"]]), look: 6, pose: lar(t), motion: lar })}</Lyr>
    <Screen><Stamp x={540} y={1470} s={popS(t, fine)} text="FAA: FINED $1,500" rot={-8} size={74} w={720} />{t > fine && <DustPuff x={540} y={1490} k={Math.min(1, (t - fine) / 14)} s={1.6} />}</Screen>
  </Lit>;
};
// 13. And today, that lawn chair | is in the Smithsonian.   The chair in a glass case under a big sky mural; a kid points.
// LOOP: the camera glides into the mural and shot 1's lead-in dissolves in, so the end runs straight back into the start.
const LOOP_AT = 0.84;
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, mix = kk(u, LOOP_AT, 0.97);
  const kid = (tt: number): PP => act(stand(tt, 0.5), stand(tt, 0.5, { armR: [150, -10], tilt: -12 }), tt, 0.3 * d, 0.1);
  const mom = (tt: number): PP => stand(tt, 1.3, { armL: [20, 60], armR: [-10, 40] });
  return <Lit l="inside">
    <g opacity={1 - mix}>
      <rect x={-900} y={-900} width={2900} height={3800} fill="#4A4652" /><rect x={-900} y={1600} width={2900} height={900} fill="#6A5A4A" />
      <g><defs><clipPath id="s13mu"><rect x={-60} y={180} width={1200} height={880} /></clipPath></defs>
        <g clipPath="url(#s13mu)"><HighSky id="s13s" t={t} alt={1} /><CloudDeck t={t} y={900} speed={0.6} s={0.7} /></g>
        <rect x={-60} y={180} width={1200} height={880} fill="none" stroke="#C9A24A" strokeWidth={18} /></g>
      <path d="M540 -100 L 260 1600 H 820 Z" fill="#FFF4D6" opacity={0.12} />
      <Lyr id="s13m" z={0}>
        <Case x={540} y={1340} s={0.95} t={t} label={["LAWN CHAIR", "LARRY WALTERS, 1982", "NATIONAL AIR AND SPACE MUSEUM"]}><Chair x={0} y={-130} s={1.25} /><Jugs t={t * 0.2} s={1.25} n={4} /></Case>
        {ST({ t, x: 250, y: 1720, s: 0.78, id: "s13kid", kit: KID, ...feel(t, [[-1e3, "happy"], [0.3 * d, "starry"]]), look: 6, pose: kid(t), motion: kid })}
        {ST({ t, x: 860, y: 1720, s: 1.05, id: "s13mom", kit: MOM, expr: "happy", look: -6, flip: true, pose: mom(t), motion: mom })}</Lyr>
    </g>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={113.5} /></g>}
  </Lit>;
};

export const LARRY_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "day" }, { fn: S2, light: "day" }, { fn: S3, light: "day" }, { fn: S4, light: "day" }, { fn: S5, light: "day" },
  { fn: S6, light: "day" }, { fn: S7, light: "day" }, { fn: S8, light: "day" }, { fn: S9, light: "day" }, { fn: S10, light: "day" },
  { fn: S11, light: "day" }, { fn: S12, light: "day" }, { fn: S13, light: "interior" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[], glide?: boolean): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, kr, whips, hits, glide } as Cam);
// look-at (x, y), zoom, roll; keys < 0.006 apart = a cut. Glide (bezier) on the anchor shots 1, 6, 13.
const S1K: K5 = [0, 570, 1110, 1.75, -1];
export const LARRY_CAMS: Cam[] = [
  C([S1K, [0.6, 560, 1060, 1.3, 1], [1, 540, 980, 1.0, 0]], [], [0.21, 0.53], true),
  C([[0, 380, 1300, 1.05, 0], [1, 480, 1320, 1.2, 0]], [0], [0.4]),
  C([[0, 520, 1350, 1.1, -1], [0.495, 520, 1300, 1.2, 0], [0.5, 520, 1250, 1.05, 0], [1, 540, 1300, 1.18, 0]], [0, 0.5], [0.66]),
  C([[0, 560, 1420, 1.15, 0], [1, 560, 1150, 1.0, 0]], [0], [0.23]),
  C([[0, 520, 1350, 1.1, 0], [0.7, 540, 1350, 1.2, 0], [1, 580, 1320, 1.35, 0]], [0], [0.1, 0.31, 0.47, 0.78]),
  C([[0, 540, 1300, 1.0, 0], [1, 600, 1250, 1.12, 0]], [0], [0.22, 0.56], true),
  C([[0, 420, 1420, 1.1, 0], [0.74, 440, 1460, 1.3, 0], [1, 560, 1050, 1.05, 2]], [0], [0.76]),
  C([[0, 540, 1150, 1.15, 0], [0.6, 540, 1100, 1.05, 0], [1, 560, 1150, 1.25, -1]], [0], [0.31, 0.72]),
  C([[0, 540, 1000, 1.0, 0], [1, 560, 990, 1.06, 0]], [0], [0.3]),
  C([[0, 540, 1050, 1.1, 0], [0.6, 560, 1080, 1.15, 0], [0.8, 600, 1350, 1.1, 0], [1, 580, 1250, 1.15, 0]], [0], [0.08, 0.2, 0.32, 0.64]),
  C([[0, 560, 900, 1.0, 0], [0.5, 540, 1050, 1.05, 0], [1, 540, 1150, 1.15, 0]], [0], [0.5, 0.76]),
  C([[0, 520, 1350, 1.05, 0], [1, 560, 1350, 1.15, 0]], [0], [0.58]),
  // ends EXACTLY on shot 1's first key, so the loop is invisible
  C([[0, 540, 1150, 1.0, 0], [0.8, 560, 1000, 1.25, 0], [1, ...S1K.slice(1)] as K5], [0], [0.73], true),
];
export const LARRY_KEYS: string[][] = [
  ["sixteen", "thousand", "lawn", "chair"], ["larry", "walters", "angeles"], ["dreamed", "flying", "eyesight", "grounded"], ["fortytwo", "balloons", "lawn", "chair"],
  ["sandwiches", "parachute", "radio", "pellet", "gun"], ["plan", "float", "gently", "shoot", "down"], ["rope", "jeep", "snaps"], ["straight", "sixteen", "thousand", "freezing"],
  ["pilots", "lawn", "chair"], ["pops", "balloons", "drops", "gun"], ["drifts", "power", "lines", "lights", "out"], ["police", "waiting", "faa", "fines"], ["today", "lawn", "chair", "smithsonian"],
];
