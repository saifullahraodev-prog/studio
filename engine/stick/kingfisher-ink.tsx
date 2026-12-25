// Stickbelievable Short #27, rebuilt with the Ink stickman in full clothes, brighter, closer, deeper (owner approved the look 2026-12-25).
// Same voice, same beat lengths, same story as kingfisher.tsx (the v15 version, kept for reference). Red only on the noise meter and BOOM.
// Layout: design px = screen px at zoom 1 (camera looks at 540,960). Captions keep y 380-560. Labels sit at y ~ 600.
import React from "react";
import { fontFamily } from "../shipguy/scenes";
import { kk, lerp, ShotFn } from "./benz";
import { Screen } from "./cine";
import type { Light } from "./cine";
import { Bubble } from "./emu-kit";
import { Burst, Tag } from "./graham";
import type { InkGrip, InkKit, InkPose } from "./ink";
import { Ink, InkHand, INKC, inkStand } from "./ink";
import { BOSS, FARMER, GRANNY, LAB_ENGINEER, NAKATSU_BIRDS, NAKATSU_WORK } from "./ink-cast";
import { drift, Far, fc, FlyingHat, InkBino, LensFlowers, LensLeaves, LensReeds, MatchLine, Meadow, SawFeather, Mid, Near, Room, Shade, Shafts, Tufts, Water, WDefs, WHills, Window, WSky, WTree } from "./ink-world";
import { Splash } from "./jessop-kit";
import { Blueprint, Cat, Gauge, House, Kingfisher, NoiseMeter, NoseModel500, NoseShape, Owl, Pantograph, Ring, Scope, ShockBurst, Tank, TeaCup, TestPipe, Track, Train, TunnelHill } from "./kingfisher-kit";
import { popS } from "./morgan";
import { act, fly, kick, say, spr } from "./motion";
import { Tx } from "./saccharin-kit";
import type { Cam } from "./ShortVideo";
import { Counter } from "./sully-kit";

type V2 = [number, number];
const sn = Math.sin, ink = INKC.ink;
const D = [122, 94, 122.5, 67, 99, 138, 85.5, 89, 127, 109, 145, 94.5, 96.5, 138];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;
// a hand travelling from a to b on an arc (body space), driven by the same spring as the body
const arc = (a: V2, b: V2, k: number, bow = 24): V2 => [lerp(a[0], b[0], k) + bow * sn(Math.PI * Math.min(1, k)), lerp(a[1], b[1], k)];
const level = (p: InkPose) => { const a = p.armR ?? [0, 0]; return a[0] + a[1] - 90; };   // turns a held cup upright again
const MeterAt: React.FC<{ v: number; shake?: number }> = ({ v, shake = 0 }) => <g transform="translate(950 690) scale(0.5)"><NoiseMeter v={v} shake={shake} /></g>;
const jolt = (t: number, h: number) => (t > h && t < h + 20 ? h + 20 - t : 0);

// ---------------------------------------------------------------- 1. hook
const Hook: React.FC<{ t: number; d: number }> = ({ t, d }) => {
  const m = mk(0, d), up = spr(t, -14), bob = 7 * sn(t * 0.07), y = 1342 + bob + 40 * (1 - Math.min(1, up)), on = kk(t, m(68), m(80)), dn = kk(t, m(86), m(104)), hop = 5 * Math.max(0, sn(t * 0.11)), a = 1.2 * sn(t * 0.05);
  return <g><WDefs />
    <Far id="k1b" z={1.5}><WSky t={t} /><WHills y={840} /><Water y={830} t={t} n={30} /><path d="M-900 2700 V1300 Q -200 1240 200 1320 Q 420 1390 520 1600 T 760 2700 Z" fill="#6DC14D" /><WTree x={140} y={900} k={1.5} t={t} /><WTree x={960} y={880} k={1.2} c="#63BE52" t={t} /></Far>
    <Shafts x={980} a={28} t={t} />
    <g transform="translate(560 1078)"><path d="M-1300 60 Q -100 -14 300 6 Q 460 14 1300 -50 L 1300 -10 Q 400 60 260 44 Q -100 30 -1300 116 Z" fill="#8A5E3A" stroke={ink} strokeWidth={9} strokeLinejoin="round" /><path d="M-1200 86 Q -100 8 280 26" fill="none" stroke="#D9A56E" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      {[[-430, 30, -40], [330, 14, 38], [430, 24, 150]].map(([x, yy, r], i) => <g key={x} transform={`translate(${x} ${yy}) rotate(${r + 3 * sn(t * 0.06 + i)})`}><path d="M0 0 Q -46 -74 0 -150 Q 46 -74 0 0 Z" fill="#66C04A" stroke={ink} strokeWidth={7} /><path d="M0 -8 V-126" stroke={ink} strokeWidth={4} opacity={0.4} /></g>)}</g>
    <ellipse cx={470} cy={1092} rx={150} ry={14} fill={ink} opacity={0.22} />
    <g transform={`translate(455 ${908 - hop}) rotate(${1.5 * sn(t * 0.11)})`}><Kingfisher s={3.5} t={t} blink={t % 70 < 4} /></g>
    <g transform={`translate(0 ${y - 1342}) rotate(${a} 250 1700)`}>
      <g transform="translate(262 1690) rotate(-24) scale(7)">
        <InkHand grip="hold" part="back" />
        <g transform="translate(13 0) rotate(24)"><path d="M0 28 V-46" stroke={ink} strokeWidth={8.4} strokeLinecap="round" /><path d="M0 28 V-46" stroke="#C98F52" strokeWidth={5.6} strokeLinecap="round" /><path d="M-1.4 24 V-40" stroke="#fff" strokeWidth={1.2} strokeLinecap="round" opacity={0.5} /></g>
        <InkHand grip="hold" part="front" />
        <path d="M-1 -5.5 L-9 -7 V7 L-1 5.5 Z" fill={ink} /><path d="M-6 -8.6 L-15 -10 V10 L-6 8.6 Z" fill="#FBFAF5" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" /><path d="M-12 -11.5 Q -60 -15 -170 -28 V34 Q -60 15 -12 11.5 Z" fill="#8FB3CC" stroke={ink} strokeWidth={1.6} strokeLinejoin="round" /><path d="M-13 4 Q -60 6 -170 14 V34 Q -60 15 -12 11.5 Z" fill={ink} opacity={0.14} /><path d="M-20 -11.8 V11.8" stroke={ink} strokeWidth={0.9} opacity={0.6} /><path d="M-34 -8 q 8 5 5 13 M-48 -6 q 6 5 3 10" fill="none" stroke={ink} strokeWidth={0.9} opacity={0.5} strokeLinecap="round" /></g>
      <g transform="translate(486 1342)"><NoseModel500 s={4} /></g></g>
    {/* the bird's outline is drawn on "beak" and slides down onto the train nose on "looks": the same shape */}
    <MatchLine x={lerp(892, 980, dn)} y={lerp(790 - hop, y - 4, dn)} s={lerp(3.5, 3.7, dn)} r={lerp(0, 7, dn)} k={on} />
    <Near id="k1n"><LensLeaves x={1090} y={1960} k={1.5} r={-30} t={t} /><LensLeaves x={-30} y={250} k={0.9} r={125} t={t} /></Near>
  </g>;
};
const S1: ShotFn = ({ t, d }) => <Hook t={t} d={d} />;

// ---------------------------------------------------------------- tunnel set (local units: portals at x 60 and 540, rails y 0; drawn at 1.35)
const TG = 1.35, TY = 1140;
const TunnelSet: React.FC<{ id: string; t: number; kind: "old" | "new"; nx: number; cars: number; boom: number; gust?: number }> = ({ id, t, kind, nx, cars, boom, gust = 0 }) => <g>
  <Far id={`${id}f`}><WSky t={t} sun={[180, 200]} /><WHills y={1080} /></Far>
  <Mid id={`${id}m`}><path d="M-900 1090 Q 540 1030 2000 1090 V1400 H-900 Z" fill="#7CC95A" /><WTree x={20} y={1100} k={0.9} t={t} /><WTree x={990} y={1096} k={1} t={t} bend={gust * 9} c="#63BE52" /></Mid>
  <rect x={-900} y={TY} width={2900} height={500} fill="#8FD052" />
  <g transform={`translate(0 ${TY}) scale(${TG})`}><Track y={0} x0={-700} x1={1500} />
    <clipPath id={`${id}c`}><path d="M-900 -600 H62 V80 H-900 Z M538 -600 H2000 V80 H538 Z" /></clipPath>
    <g clipPath={`url(#${id}c)`}><g transform={`translate(${nx} 0) scale(0.92)`}><Train kind={kind} t={t} v={1.6} cars={cars} panto={false} /></g></g>
    <TunnelHill cx={300} y={0} w={480} h={400} c="#5DB24B" plain />
    <ShockBurst x={560} y={-10} k={boom} s={0.95} />
  </g>
</g>;
const speedLines = (t: number, k: number) => k <= 0 ? null : <g opacity={0.55 * k}>{[-190, -140, -80, -30].map((dy, i) => <path key={i} d={`M${1200 - ((t * 60 + i * 260) % 1500)} ${TY + dy} h -220`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}</g>;

// 2. Every time these trains shot out of a tunnel, BOOM. The farmer at the fence gets the blast.
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), hit = m(72), nx = 540 + (t - hit) * 12, h = spr(t, hit + 1), hat = fly(t, hit + 1, [342, 1106], [-7, -27], { spin: 9, g: 0.95 }), blown = t > hit + 1;
  const p = act(inkStand(t, 0.6, { armR: [-6, 14], armL: [-26, 96] }), inkStand(t, 0.6, { lean: -15, tilt: -6, armR: [96, 34], armL: [-86, -40], footR: [30, -7], footL: [-34, -7] }), t, hit + 1, 0.1);
  return <g><WDefs /><TunnelSet id="k2" t={t} kind="old" nx={nx} cars={3} boom={kk(t, hit, hit + 24)} gust={Math.max(0, kick(t, hit))} />
    {speedLines(t, t > hit ? 1 : 0)}
    <path d="M-900 1240 Q 540 1180 2000 1240 V2700 H-900 Z" fill="url(#wgrass)" stroke={ink} strokeWidth={5} /><Tufts y={1400} t={t} /><Shafts x={260} a={-22} t={t} />
    <Shade x={346} y={1846} rx={170} />
    <Ink id="k2f" x={340} y={1840} s={2.15} t={t} kit={blown ? { ...FARMER, hair: "cowlick", wear: { ...FARMER.wear!, hat: undefined } } : FARMER} pose={p} {...fc(t, [[0, "calm"], [m(30), "curious"], [hit + 1, "shocked"], [hit + 14, "scared"]])} look={[8, -1 + h]} gripR={blown ? "open" : "rest"} gripL={blown ? "open" : "fist"} shadow={false} />
    {blown && <FlyingHat x={hat[0]} y={hat[1]} r={-hat[2]} s={2.15} />}
    <Near id="k2n"><LensFlowers x={900} y={1780} k={1.2} t={t} /><LensFlowers x={560} y={1900} k={0.8} t={t} /></Near>
    <Screen><Burst x={640} y={700} s={popS(t, hit) * 0.72} text="BOOM!" size={120} rot={-8} /><MeterAt v={t < hit ? 0.1 : 1} shake={jolt(t, hit)} /></Screen>
  </g>;
};

// 3. Cutaway: the air in front of the train is squeezed tighter and tighter, then fires out of the end.
const Arrow: React.FC<{ c?: string }> = ({ c = "#2FA8F0" }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-22 0 H 18 M6 -13 L 21 0 L 6 13" stroke={ink} strokeWidth={15} /><path d="M-22 0 H 18 M6 -13 L 21 0 L 6 13" stroke={c} strokeWidth={8.5} /></g>;
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), L = 0, R = 620, go = m(96), nx = lerp(-70, 470, kk(t, -8, go)) + Math.max(0, t - go) * 13, out = kk(t, go, m(120)), k = Math.min(1, Math.max(0, t / go)), gap = lerp(92, 31, k), sq = lerp(0.05, 0.6, k);
  return <g><WDefs /><Far id="k3f"><WSky t={t} /><WHills y={1200} /></Far><Mid id="k3m"><path d="M-900 1200 H2000 V1600 H-900 Z" fill="#7CC95A" /><WTree x={1010} y={1290} k={1.15} t={t} bend={Math.max(0, kick(t, go)) * 14} /></Mid>
    <Meadow y={1420} />
    <g transform="translate(70 1420) scale(1.4)">
      <Track y={0} x0={-700} x1={L} /><Track y={0} x0={R} x1={1500} /><TunnelHill cx={310} y={0} w={620} h={540} c="#5DB24B" cut plain />
      <clipPath id="k3c"><rect x={L} y={-234} width={R - L} height={234} /></clipPath>
      <g clipPath="url(#k3c)"><rect x={L} y={-234} width={R - L} height={234} fill="#5A4B40" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 78} -234 V0`} stroke="#6E5D50" strokeWidth={5} />)}
        {out <= 0 && <rect x={nx} y={-234} width={R - nx} height={234} fill="#5CC4FF" opacity={sq} />}</g>
      <clipPath id="k3c2"><rect x={-900} y={-300} width={900 + (t > go ? 2400 : R)} height={300} /></clipPath>
      <g clipPath="url(#k3c2)"><g transform={`translate(${nx} 0) scale(0.95)`}><Train kind="old" t={t} v={1.4} cars={2} panto={false} /></g></g>
      {out <= 0 && Array.from({ length: 12 }).map((_, i) => { const x = nx + 34 + (i % 6) * gap, w = 1.5 * k * sn(t * 1.7 + i * 2); return x < R - 12 && <g key={i} transform={`translate(${x} ${(i < 6 ? -150 : -78) + w}) scale(${lerp(1, 0.6, k)})`}><Arrow c={k > 0.6 ? "#0F86DC" : undefined} /></g>; })}
      {out > 0 && out < 1 && Array.from({ length: 7 }).map((_, i) => { const a = -40 + i * 11, r = 40 + 380 * out; return <g key={i} transform={`translate(${R + Math.cos((a * Math.PI) / 180) * r} ${-100 + Math.sin((a * Math.PI) / 180) * r}) rotate(${a}) scale(1.3)`} opacity={1 - out}><Arrow /></g>; })}
      <ShockBurst x={R - 30} y={0} k={out} s={0.95} />
    </g><Meadow y={1496} /><Tufts y={1590} t={t} s={1.2} /><Shafts x={980} a={26} t={t} />
    <Near id="k3n"><LensFlowers x={130} y={1770} k={1.3} t={t} /><LensLeaves x={1080} y={1980} k={1.4} r={-26} t={t} /></Near>
    <Screen><Tag x={70} y={640} k={kk(t, m(12), m(20)) * (1 - kk(t, m(88), m(95)))} text="AIR SQUEEZED IN FRONT" size={42} /><Burst x={440} y={760} s={popS(t, m(99)) * 0.78} text="LIKE A CANNON!" size={62} rot={-6} /><MeterAt v={lerp(0.2, 1, kk(t, m(15), m(96)))} shake={jolt(t, m(99))} /></Screen>
  </g>;
};

// ---------------------------------------------------------------- 4. the village
const Village: React.FC<{ id: string; t: number; r: number }> = ({ id, t, r }) => <g>
  <Far id={`${id}f`}><WSky t={t} sun={[180, 200]} /><WHills y={1130} /></Far>
  <Mid id={`${id}m`}><path d="M-900 1330 V1180 Q -300 900 60 900 Q 470 890 500 1040 L520 1330 Z" fill="#5DB24B" stroke={ink} strokeWidth={6} /><path d="M330 1330 V1110 Q 330 1010 420 1010 Q 510 1010 510 1110 V1330 Z" fill="#CFC8BA" stroke={ink} strokeWidth={6} /><path d="M356 1330 V1116 Q 356 1036 424 1036 Q 492 1036 492 1116 V1330 Z" fill="#23242B" /></Mid></g>;
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), hit = m(52), r = t > hit ? Math.max(0, 1 - (t - hit) / 50) : 0, boom = kk(t, hit - 2, hit + 24), drop = t > hit + 4;
  const g0 = inkStand(t, 0.2, { armR: [34, 76], armL: [12, 40] }), g = act(g0, inkStand(t, 0.2, { lean: -9, armR: [82, 44], armL: [-34, 118] }), t, hit, 0.15), cup = fly(t, hit + 4, [262 + 92 * 2.1, 1500], [3.5, -11], { spin: 9, g: 1.1, floor: 1770 });
  const k = spr(t, hit + 2), f = act(inkStand(t, 0.6, { armR: [30, 60], armL: [-20, 30] }), inkStand(t, 0.6, { lean: 4, hipY: -8 }), t, hit + 1), rest = (x: number): V2 => [x, -126];
  const jump = t > hit ? Math.max(0, sn(Math.min(Math.PI, (t - hit) / 5))) : 0;
  return <g><WDefs /><Village id="k4" t={t} r={r} />
    <Mid id="k4h"><clipPath id="k4t"><path d="M430 700 H2000 V1400 H430 Z" /></clipPath><g clipPath="url(#k4t)"><g transform={`translate(${lerp(380, 780, kk(t, hit - 4, hit + 30))} 1322) scale(0.92)`}><Train kind="old" t={t} cars={1} panto={false} /></g></g><g transform="translate(905 1360) scale(1.12)"><House rattle={r} t={t} /></g><WTree x={690} y={1350} k={0.8} t={t} bend={Math.max(0, kick(t, hit)) * 14} />
      <ShockBurst x={500} y={1330} k={boom} s={0.8} /></Mid>
    <Meadow y={1330} /><path d="M380 1312 Q 440 1560 240 2500 H800 Q 700 1560 640 1312 Z" fill="#F0DDAE" opacity={0.85} /><Tufts y={1420} n={8} t={t} /><Shafts x={260} a={-22} t={t} />
    <Shade x={268} y={1788} rx={150} /><Shade x={804} y={1808} rx={150} /><Shade x={546} y={1726} rx={78 * (1 - 0.35 * jump)} />
    <g transform="translate(540 1722) scale(1.8)"><Cat jump={jump * 0.6} /></g>
    <Ink id="k4g" x={262} y={1782} s={2.1} t={t} kit={GRANNY} pose={g} {...fc(t, [[0, "happy"], [hit + 1, "shocked"], [hit + 13, "scared"]], 1)} look={t > hit ? [6, -1] : [5, 4]} gripR={drop ? "open" : "pinch"} gripL="fist" shadow={false}
      hold={drop ? undefined : <g transform={`translate(24 -4) rotate(${level(g)})`}><TeaCup /></g>} />
    {drop && <g transform={`translate(${cup[0]} ${cup[1]}) rotate(${cup[2]}) scale(2)`}><TeaCup spill={Math.min(1, (t - hit - 4) / 12)} /></g>}
    <Ink id="k4f" x={812} y={1802} s={2.1} t={t} flip kit={FARMER} pose={{ ...f, tR: arc(rest(-24), [-54, -306], k, -30), tL: arc(rest(20), [70, -312], k, 40) }} {...fc(t, [[0, "calm"], [hit + 2, "shocked"], [hit + 14, "scared"]], 2)} look={[5, 1]} gripR={k > 0.4 ? "open" : "rest"} gripL={k > 0.4 ? "open" : "rest"} shadow={false} />
    <Near id="k4n"><LensFlowers x={90} y={1820} k={1.15} t={t} /><LensFlowers x={1010} y={1870} k={1} t={t} /></Near>
    <Screen><Burst x={545} y={800} s={popS(t, hit) * 0.62} text="BOOM!" size={120} rot={-7} /><MeterAt v={t < hit ? 0.12 : 1} shake={jolt(t, hit)} /></Screen>
  </g>;
};

// ---------------------------------------------------------------- 5. the office: FASTER!
const OfficeView: React.FC<{ id: string; t: number }> = ({ id, t }) => <Window id={id} x={-40} y={600} w={500} h={600}><g transform="translate(-120 250) scale(0.75)"><WHills y={1210} /></g><rect x={-60} y={1130} width={540} height={90} fill="#7CC95A" /><g transform={`translate(${200 + t * 2.2} 1140) scale(0.5)`}><Train kind="old" t={t} cars={2} panto={false} /></g></Window>;
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), up = kk(t, m(30), m(85)), yell = m(68), B = act(act(inkStand(t, 0.3, { armR: [-4, 16], armL: [-36, 100] }), inkStand(t, 0.3, { lean: 3, armR: [30, 74], armL: [-36, 100] }), t, m(14), 0.2), inkStand(t, 0.3, { lean: 9, armR: [46 + 5 * sn(t * 0.5) * (t > yell ? 1 : 0), 62], armL: [-36, 100] }), t, yell - 2, 0.3), talk = say(yell, m(86))(t) + say(m(14), m(56), 0.4)(t) * 0.7;
  return <g><WDefs /><Room id="k5"><OfficeView id="k5v" t={t} /><rect x={492} y={610} width={560} height={300} rx={18} fill="#FFFDF5" stroke={ink} strokeWidth={9} /><g transform="translate(632 764)"><Gauge v={lerp(0.45, 0.82, up)} label="SPEED" s={1} /></g><g transform="translate(908 764)"><Gauge v={lerp(0.45, 0.96, kk(t, m(42), m(95))) + 0.012 * sn(t * 1.3) * up} label="NOISE" s={1} hot /></g></Room>
    <Shade x={220} y={1820} rx={170} c="#3A1E08" /><Shade x={634} y={1698} rx={120} c="#3A1E08" /><Shade x={880} y={1844} rx={170} c="#3A1E08" />
    <Ink id="k5l" x={640} y={1690} s={1.55} t={t} flip kit={LAB_ENGINEER} pose={act(inkStand(t, 0.9, { armR: [-8, 22], armL: [14, 22] }), inkStand(t, 0.9, { lean: -5, armR: [-14, 30], armL: [24, 30] }), t, yell + 2)} {...fc(t, [[0, "calm"], [m(48), "worried"], [yell + 2, "scared"]], 1)} look={t < m(40) ? [7, 0] : [7, -4]} gripR="fist" gripL="fist" shadow={false} />
    <Ink id="k5b" x={196} y={1812} s={2.4} t={t} kit={BOSS} pose={B} {...fc(t, [[0, "determined"], [m(20), "angry"], [yell - 1, "furious"]])} talk={talk} look={[8, 0]} gripR={t > m(12) ? "point" : "rest"} gripL="fist" shadow={false} />
    <Ink id="k5n" x={880} y={1836} s={2.4} t={t} flip kit={NAKATSU_WORK} pose={act(inkStand(t, 0.6, { armR: [-10, 16], armL: [12, 20] }), inkStand(t, 0.6, { lean: -4, armR: [4, 118], armL: [-30, 100] }), t, m(40), 0.2)} {...fc(t, [[0, "curious"], [m(34), "worried"]], 2)} look={t > m(44) && t < m(62) ? [4, -7] : [6, -1]} gripR={t > m(42) ? "open" : "rest"} gripL={t > m(42) ? "fist" : "rest"} shadow={false} />
    <Near id="k5d" z={-1.4}><path d="M-900 2700 V1840 H620 L760 2700 Z" fill="#9A6A42" /><path d="M60 1858 L330 1846 L350 1900 L50 1912 Z" fill="#fff" /><path d="M440 1730 h110 v130 h-110 Z" fill="#46B0A0" /><path d="M550 1760 q 60 0 50 40 q -8 34 -50 30" fill="none" stroke="#46B0A0" strokeWidth={18} /></Near>
    <Screen><Bubble x={262} y={706} k={popS(t, m(70)) * 0.62 * (1 - kk(t, m(93), m(99)))} tx={-40} ty={190}><Tx x={0} y={20} size={92} w={900}>FASTER!</Tx></Bubble></Screen>
  </g>;
};

// ---------------------------------------------------------------- 6. Eiji Nakatsu, engineer... who watched birds
const RiverSet: React.FC<{ id: string; t: number; children?: React.ReactNode }> = ({ id, t, children }) => <g>
  <Far id={`${id}f`}><WSky t={t} /><WHills y={1060} /></Far><Mid id={`${id}m`}><path d="M-900 1090 Q 540 1040 2000 1090 V1160 H-900 Z" fill="#7CC95A" /><WTree x={90} y={1085} k={0.95} t={t} /><WTree x={250} y={1078} k={0.7} c="#63BE52" t={t} /><WTree x={620} y={1072} k={0.55} t={t} /><WTree x={1180} y={1084} k={0.9} t={t} /></Mid>
  <Water y={1096} t={t} />{children}</g>;
const Bank: React.FC<{ t: number }> = ({ t }) => <g><path d="M-900 1660 Q -300 1560 200 1546 Q 460 1550 640 1610 Q 880 1690 1300 1790 V2700 H-900 Z" fill="url(#wgrass)" stroke={ink} strokeWidth={6} /><path d="M-200 1580 Q 300 1516 640 1630" fill="none" stroke="#DDF7A0" strokeWidth={10} opacity={0.7} /><Tufts y={1690} n={8} s={1.2} t={t} /></g>;
const SideBranch: React.FC = () => <g transform="translate(860 1236)"><path d="M1100 -170 Q 60 -20 -130 34 L-120 52 Q 80 14 1100 -100 Z" fill="#8A5E3A" stroke={ink} strokeWidth={6} strokeLinejoin="round" /><path d="M110 -14 Q 120 -90 190 -100 Q 184 -30 110 -14 Z" fill="#66C04A" stroke={ink} strokeWidth={5} /></g>;
const Watcher: React.FC<{ id: string; t: number; x: number; y: number; s: number; face?: React.ComponentProps<typeof Ink>["face"]; lean?: number }> = ({ id, t, x, y, s, face = "calm", lean = 5 }) =>
  <Ink id={id} x={x} y={y} s={s} t={t} kit={NAKATSU_BIRDS} pose={{ ...inkStand(t, 0.4, { lean }), hR: [30, 19], hL: [66, 16] }} face={face} gripR="hold" gripL="fist" shadow={false} headProp={<InkBino />} />;
const S6_CUT = 0.71;
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), q = d * S6_CUT, stroke = t < m(58), dr: V2 = [90 + (stroke ? 7 * sn(t * 0.34) : 0), -178 + (stroke ? 5 * sn(t * 0.34 + 1.2) : 3)], lk = kk(t, m(60), m(68));
  if (t < q) return <g><WDefs /><Room id="k6" floor={1560}><Window id="k6v" x={560} y={620} w={440} h={440}><g transform="translate(200 160) scale(0.7)"><WHills y={1230} /></g><path d="M540 990 Q 760 950 1040 972 L1040 996 Q 760 976 540 1016 Z" fill="#8A5E3A" stroke={ink} strokeWidth={5} /><g transform={`translate(${780} ${926 - 5 * Math.max(0, sn(t * 0.2))}) scale(-1 1)`}><Kingfisher s={1.2} t={t} blink={t % 60 < 4} /></g></Window></Room>
    <Shade x={300} y={1846} rx={180} c="#3A1E08" />
    {/* drawing board on legs, facing us */}
    <path d="M620 1620 L560 1860 M960 1620 L1020 1860" stroke={ink} strokeWidth={26} strokeLinecap="round" /><path d="M620 1620 L560 1860 M960 1620 L1020 1860" stroke="#B07A42" strokeWidth={16} strokeLinecap="round" />
    <rect x={470} y={1190} width={650} height={450} rx={14} fill="#D9A968" stroke={ink} strokeWidth={9} /><g transform="translate(795 1405)"><Blueprint s={2.55} /></g><path d="M480 1648 H1112 V1674 H480 Z" fill="#B07A42" stroke={ink} strokeWidth={7} />
    <Ink id="k6n" x={300} y={1838} s={2.55} t={t} kit={NAKATSU_WORK} pose={{ ...inkStand(t, 0.3, { lean: 7 - 3 * lk, armL: [-34, 104] }), tR: dr }} {...fc(t, [[0, "determined"], [m(62), "curious"], [m(80), "happy"]])} look={[lerp(7, 9, lk), lerp(5, -7, lk)]} gripR="pinch" gripL="fist" shadow={false}
      hold={<g transform="translate(23 -8) rotate(28)"><path d="M-18 0 H22" stroke={ink} strokeWidth={8} /><path d="M-18 0 H22" stroke="#FFC72E" strokeWidth={5} /><path d="M22 -3 L31 0 L22 3 Z" fill={ink} /></g>} />
    <Near id="k6d" z={-1.4}><path d="M700 1850 h130 v150 h-130 Z" fill="#46B0A0" /><path d="M730 1850 L710 1690 M770 1850 L780 1670 M800 1850 L840 1700" stroke="#FFC72E" strokeWidth={18} strokeLinecap="round" /></Near>
    <Screen><Tag x={60} y={640} k={kk(t, m(26), m(36))} text="ENGINEER, JR WEST" size={37} /></Screen></g>;
  const u = t - q;
  return <g><WDefs /><RiverSet id="k6r" t={t} /><Bank t={t} /><Shafts x={960} a={30} t={t} /><SideBranch /><g transform={`translate(846 ${1168 - 6 * Math.max(0, sn(t * 0.24))}) scale(-1 1) rotate(${2 * sn(t * 0.12)})`}><Kingfisher s={1.55} t={t} blink={t % 50 < 4} /></g>
    <Shade x={370} y={1808} rx={190} /><Watcher id="k6b" t={t} x={360} y={1800} s={2.7} {...fc(u, [[0, "calm"], [10, "happy"]])} lean={3 + 4 * spr(t, q + 4)} />
    <Near id="k6l"><LensLeaves x={1070} y={1950} k={1.25} r={-28} t={t} /><LensReeds x={-10} y={1960} t={t} /></Near>
    <Screen><Tag x={690} y={860} k={kk(t, q + 8, q + 18)} text="BIRDWATCHER" size={44} /></Screen></g>;
};

// ---------------------------------------------------------------- 7-8. the dive, in slow motion
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), go = m(34), k = Math.max(0, Math.min(1, (t - go) / m(52))), e = k * k * (1.6 - 0.6 * k), crouch = kk(t, go - 10, go - 1) * (1 - kk(t, go, go + 4)), x = lerp(330, 760, k), y = lerp(948, 1640, e), ang = k > 0 ? lerp(4, 58, Math.min(1, k * 1.9)) : 0;
  return <g><WDefs /><RiverSet id="k7" t={t * 0.4} /><Shafts x={960} a={30} t={t} />
    <path d="M-900 940 Q -100 1050 470 1052 L 474 1078 Q -100 1096 -900 1010 Z" fill="#8A5E3A" stroke={ink} strokeWidth={8} strokeLinejoin="round" /><path d="M90 1040 Q 60 940 130 890 Q 170 970 90 1040 Z" fill="#66C04A" stroke={ink} strokeWidth={6} transform={`rotate(${kick(t, go) * 10} 90 1040)`} />
    {k > 0.04 && [0, 1, 2].map((i) => <path key={i} d={`M${lerp(330, x, 0.12 * i)} ${lerp(948, y, 0.1 * i) - 40 + i * 34} Q ${lerp(330, x, 0.6)} ${lerp(948, y, 0.36) + i * 26} ${x - 150} ${y - 170 + i * 46}`} fill="none" stroke="#fff" strokeWidth={11 - i * 2} strokeLinecap="round" opacity={0.75 * Math.min(1, k * 4)} />)}
    <g transform={`translate(${x} ${y + 12 * crouch}) rotate(${ang - 6 * crouch}) scale(1 ${1 - 0.08 * crouch})`}><Kingfisher s={2.7} pose={k > 0.02 ? "dive" : "perch"} t={t} blink={t > 8 && t < 12} /></g>
    <Near id="k7n"><LensReeds x={40} y={2000} t={t} /><LensLeaves x={1080} y={300} k={1} r={-120} t={t} /></Near>
    <Screen><Tag x={60} y={640} k={kk(t, go + 2, go + 12)} text="SLOW MOTION" size={42} /></Screen></g>;
};
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), WL = 1090, k = Math.max(0, Math.min(1, t / m(56))), e = 1 - Math.pow(1 - k, 1.7), x = lerp(300, 760, e), y = lerp(860, 1540, e), inn = m(12);
  return <g><WDefs /><Far id="k8f"><WSky t={t} /><WHills y={WL} /></Far><Mid id="k8m"><path d={`M-900 ${WL - 20} H2000 V${WL + 30} H-900 Z`} fill="#7CC95A" /><WTree x={900} y={WL - 10} k={0.9} t={t} /><WTree x={90} y={WL - 10} k={0.7} t={t} c="#63BE52" /></Mid>
    <rect x={-900} y={WL} width={2900} height={1700} fill="url(#wdeep)" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 290} ${WL} l${120 + 14 * sn(t * 0.05 + i)} 0 l-120 900 h-190 Z`} fill="#fff" opacity={0.13} />)}
    <path d={`M-900 1840 Q 200 1780 700 1830 T 2000 1800 V2700 H-900 Z`} fill="#E9D49A" stroke={ink} strokeWidth={5} />{[[130, 1850, 60], [420, 1880, 40], [900, 1850, 74]].map(([a, b, r]) => <ellipse key={a} cx={a} cy={b} rx={r} ry={r * 0.6} fill="#B9B4A8" stroke={ink} strokeWidth={5} />)}
    {[[-1, 210, 1480, 0], [1, 950, 1330, 2]].map(([s, a, b, p]) => <g key={a} transform={`translate(${a + (s as number) * -1 * (t * 1.4 + 90 * spr(t, m(34)))} ${b + 8 * sn(t * 0.12 + p)}) scale(${s} 1)`}><path d="M-46 0 Q -10 -30 34 0 Q -10 30 -46 0 Z M30 0 L58 -20 V20 Z" fill="#FFC72E" stroke={ink} strokeWidth={5} strokeLinejoin="round" /><circle cx={-24} cy={-4} r={4.5} fill={ink} /></g>)}
    <g transform={`translate(${x} ${y}) rotate(56)`}><Kingfisher s={2.9} pose="dive" t={t} /></g>
    <rect x={-900} y={WL} width={2900} height={1700} fill="#2FA6D6" opacity={0.2} />
    <path d={`M-900 ${WL} ${Array.from({ length: 30 }).map((_, i) => `q 50 ${7 * sn(t * 0.12 + i)} 100 0`).join(" ")}`} fill="none" stroke="#fff" strokeWidth={9} />
    <Ring x={462} y={WL} k={kk(t, inn, m(52))} s={1.7} />
    {[0, 1, 2].map((i) => { const h = fly(t, inn + i, [430 + i * 34, WL], [-3 + i * 3, -15 - (i % 2) * 5], { g: 1 }); return t > inn + i && h[1] < WL && <circle key={i} cx={h[0]} cy={h[1]} r={9 - i} fill="#fff" stroke={ink} strokeWidth={3.5} />; })}
    {t > m(16) && Array.from({ length: 9 }).map((_, i) => { const a = t - m(16) - i * 2.6, q = Math.max(0, a), by = lerp(WL + 40, 1450, i / 8) - q * 2.4; return a > 0 && by > WL + 14 && <circle key={i} cx={lerp(430, 700, i / 8) - 30 + 9 * sn(t * 0.25 + i)} cy={by} r={8 + (i % 3) * 5} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeWidth={4} opacity={0.85} />; })}
    <Near id="k8n"><LensReeds x={-60} y={2050} t={t} /><LensReeds x={960} y={2050} t={t + 30} n={3} /></Near>
    <Screen><Tag x={60} y={650} k={kk(t, m(18), m(28)) * (1 - kk(t, m(52), m(58)))} text="ALMOST NO SPLASH" size={44} /><Burst x={540} y={720} s={popS(t, m(62)) * 0.8} text="THE KINGFISHER!" size={62} rot={-5} /></Screen></g>;
};

// ---------------------------------------------------------------- 9. the lab: water test, then pipe test
const S9_CUT = 0.69;
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), q = d * S9_CUT;
  if (t < q) { const r1 = m(8), r2 = m(41), WL = 1238, y1 = 806 + 0.95 * Math.pow(Math.max(0, t - r1), 2) * 1.55, y2 = 806 + 0.95 * Math.pow(Math.max(0, t - r2), 2) * 1.55, h1 = r1 + 17, h2 = r2 + 17, sink = (y: number, h: number) => (t < h ? y : WL + 60 + 90 * (1 - Math.exp(-(t - h) / 14)));
    return <g><WDefs /><Room id="k9" lab floor={1600}></Room>
      <Shade x={150} y={1846} rx={150} c="#12403E" /><Shade x={930} y={1846} rx={150} c="#12403E" />
      <path d="M210 700 H870" stroke={ink} strokeWidth={24} strokeLinecap="round" /><path d="M210 700 H870" stroke="#8A9AA6" strokeWidth={14} strokeLinecap="round" />
      {[[400, r1], [680, r2]].map(([x, r]) => <g key={x}><path d={`M${x} 700 V 750`} stroke={ink} strokeWidth={8} /><rect x={x - 26} y={738} width={52} height={24} rx={6} fill="#FFC72E" stroke={ink} strokeWidth={5} /><path d={`M${x - 20} 762 l ${t > r ? -14 : 0} 22 M${x + 20} 762 l ${t > r ? 14 : 0} 22`} stroke={ink} strokeWidth={8} strokeLinecap="round" /></g>)}
      <rect x={230} y={1590} width={620} height={250} fill="#5E7C8A" stroke={ink} strokeWidth={8} /><path d="M230 1640 H850" stroke={ink} strokeWidth={5} opacity={0.4} />
      <g transform="translate(540 1594) scale(1.04)"><Tank w={600} h={550} t={t} /></g>
      <g transform={`translate(400 ${sink(y1, h1)}) rotate(90)`} opacity={t > h1 ? 0.8 : 1}><NoseShape kind="old" s={1.7} /></g><g transform={`translate(680 ${sink(y2, h2) + (t > h2 ? 14 * (1 - Math.exp(-(t - h2) / 8)) : 0)}) rotate(90)`} opacity={t > h2 ? 0.8 : 1}><NoseShape kind="new" s={1.5} /></g>
      <clipPath id="k9s"><rect x={230} y={700} width={620} height={WL - 700} /></clipPath><g clipPath="url(#k9s)"><Splash x={400} y={WL} k={kk(t, h1, h1 + 34)} s={1.4} /></g><Ring x={680} y={WL} k={kk(t, h2, h2 + 28)} s={0.8} />
      <Ink id="k9n" x={176} y={1838} s={2.0} t={t} kit={NAKATSU_WORK} pose={act(inkStand(t, 0.3, { armR: [20, 60], armL: [-20, 30] }), inkStand(t, 0.3, { lean: 2, armR: [22, 118], armL: [-20, 30] }), t, h2 + 4)} {...fc(t, [[0, "curious"], [h1 + 1, "shocked"], [m(40), "curious"], [h2 + 4, "aha"]])} look={[9, t < h2 ? -2 : 2]} gripR={t > h2 + 4 ? "thumb" : "rest"} shadow={false} />
      <Ink id="k9l" x={908} y={1838} s={2.0} t={t} flip kit={LAB_ENGINEER} pose={act(inkStand(t, 0.8, { armR: [24, 70], armL: [-16, 20] }), inkStand(t, 0.8, { lean: -10, armR: [88, 60], armL: [-40, -20] }), t, h1 + 1, 0.1)} {...fc(t, [[0, "calm"], [h1 + 1, "scared"], [m(42), "worried"], [h2 + 5, "happy"]], 1)} look={[9, 0]} gripR={t > h1 + 1 ? "open" : "rest"} gripL="rest" shadow={false} />
      <Screen><Tag x={60} y={620} k={kk(t, m(4), m(12))} text="WATER TEST" size={44} /></Screen></g>; }
  const p1 = kk(t, m(88), m(102)), p2 = kk(t, m(107), m(122)), second = t > m(104.5);
  return <g><WDefs /><Room id="k9p" lab floor={1600}><g transform="translate(720 850) scale(1.75)"><Scope spike={!second ? kk(t, m(93), m(98)) : 0} flat={second ? kk(t, m(112), m(118)) : 0} /></g></Room>
    <Shade x={240} y={1886} rx={180} c="#12403E" />
    <Ink id="k9q" x={230} y={1880} s={2.4} t={t} kit={NAKATSU_WORK} pose={act(inkStand(t, 0.3, { armR: [40, 84], armL: [-20, 30] }), inkStand(t, 0.3, { lean: -2, armR: [104, 56], armL: [-20, 30] }), t, m(113))} {...fc(t, [[0, "curious"], [m(97), "worried"], [m(113), "aha"]])} look={[9, -3]} gripR={t > m(113) ? "open" : "rest"} shadow={false} />
    {[330, 860].map((x) => <path key={x} d={`M${x} 1640 V1990`} stroke={ink} strokeWidth={40} />)}{[330, 860].map((x) => <path key={x} d={`M${x} 1640 V1990`} stroke="#8A9AA6" strokeWidth={26} />)}
    <rect x={72} y={1522} width={936} height={156} rx={78} fill="#EAF8FF" /><g transform="translate(540 1600) scale(1.7)"><TestPipe w={550} k={(second ? p2 : p1) * 0.9} kind={second ? "new" : "old"} /></g>
    <Screen><Tag x={60} y={620} k={kk(t, q + 2, q + 8)} text="PIPE TEST" size={44} /></Screen></g>;
};

// ---------------------------------------------------------------- 10. the beak won
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), k = kk(t, m(16), m(42)), roll = 60 * (1 - spr(t, -4)), pr = kick(t, m(12));
  return <g><WDefs /><Far id="k10f"><WSky t={t} /><WHills y={1300} /></Far><Mid id="k10m"><path d="M-900 1290 H2000 V1600 H-900 Z" fill="#7CC95A" /><WTree x={990} y={1310} k={1.1} t={t} /></Mid>
    <rect x={-900} y={1560} width={2900} height={1200} fill="#D9D2C4" /><path d="M-900 1690 H2000" stroke="#FFC72E" strokeWidth={26} /><path d="M-900 1625 H2000" stroke={ink} strokeWidth={6} opacity={0.35} />
    <g transform={`translate(0 1560) scale(1.5)`}><Track y={0} x0={-600} x1={1300} /></g>
    <g transform={`translate(${1010 - roll} 1555) scale(2)`}><Train kind="new" t={0} cars={0} panto={false} /></g><Shafts x={980} a={26} t={t} />
    <path d="M-900 690 Q -100 950 520 968 L 524 994 Q -100 1010 -900 780 Z" fill="#8A5E3A" stroke={ink} strokeWidth={8} strokeLinejoin="round" /><path d="M120 950 Q 60 860 120 790 Q 190 860 120 950 Z" fill="#66C04A" stroke={ink} strokeWidth={6} />
    <g transform={`translate(330 ${862 - 14 * Math.max(0, pr)})`}><Kingfisher s={2.5} t={t} blink={t % 64 < 4} /></g>
    <MatchLine x={lerp(642, 1018, k)} y={lerp(778, 1446, k)} s={lerp(2.5, 5.3, k)} r={lerp(0, 11, k)} k={kk(t, m(6), m(14))} />
    <Shade x={236} y={1880} rx={170} c="#4A4032" /><Ink id="k10n" x={230} y={1874} s={2.1} t={t} kit={NAKATSU_WORK} pose={act(inkStand(t, 0.3, { armR: [20, 40], armL: [-14, 20] }), inkStand(t, 0.3, { lean: -3, armR: [98, 42], armL: [-34, 100] }), t, m(12))} {...fc(t, [[0, "happy"], [m(12), "laugh"], [m(46), "aha"]])} look={[8, -5]} gripR={t > m(12) ? "thumb" : "rest"} gripL="fist" shadow={false} />
    <Near id="k10l"><LensLeaves x={1080} y={1990} k={1.3} r={-26} t={t} /></Near>
    <Screen><Burst x={800} y={650} s={popS(t, m(12)) * (1 - kk(t, m(44), m(50))) * 0.68} text="THE BEAK WON!" size={68} rot={-4} /><Tag x={560} y={640} k={kk(t, m(52), m(59))} text="LONG, THIN, SHARP" size={38} /></Screen></g>;
};

// ---------------------------------------------------------------- 11. in... out... no boom
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), nx = 60 + (t - m(40)) * 34, wait = m(62), ok = m(118);
  const g = act(act(inkStand(t, 0.2, { armR: [34, 76], armL: [-20, 60] }), inkStand(t, 0.2, { lean: -5, armR: [34, 84], armL: [-34, 118] }), t, m(28)), inkStand(t, 0.2, { armR: [34, 76], armL: [-14, 24] }), t, ok);
  const cover = spr(t, m(28)) - spr(t, m(98));
  return <g><WDefs /><TunnelSet id="k11" t={t} kind="new" nx={nx} cars={1} boom={0} />
    {t > m(52) && t < m(108) && speedLines(t, kk(t, m(52), m(58)) * (1 - kk(t, m(98), m(108))))}
    <path d="M-900 1240 Q 540 1180 2000 1240 V2700 H-900 Z" fill="url(#wgrass)" stroke={ink} strokeWidth={5} /><path d="M400 1212 Q 440 1500 300 2500 H800 Q 680 1500 610 1212 Z" fill="#F0DDAE" opacity={0.85} /><Tufts y={1400} n={8} t={t} /><Shafts x={260} a={-22} t={t} />
    <Shade x={564} y={1774} rx={74} />
    <g transform="translate(556 1770) scale(1.8)"><Cat jump={0} /></g>
    <Ink id="k11g" x={226} y={2070} s={2.35} t={t} kit={GRANNY} pose={g} {...fc(t, [[0, "calm"], [m(28), "worried"], [wait, "scared"], [m(98), "curious"], [ok, "laugh"]], 1)} look={[8, -3]} gripR="pinch" gripL="fist" shadow={false} hold={<g transform={`translate(24 -4) rotate(${level(g)})`}><TeaCup /></g>} />
    <Ink id="k11f" x={842} y={2100} s={2.35} t={t} flip kit={FARMER} pose={{ ...inkStand(t, 0.6, { lean: 4 * cover }), tR: arc([-24, -126], [-54, -306], cover, -30), tL: arc([20, -126], [70, -312], cover, 40) }} {...fc(t, [[0, "calm"], [m(28), "scared"], [m(100), "curious"], [ok + 4, "happy"]], 2)} look={[7, -3]} gripR={cover > 0.4 ? "open" : "rest"} gripL={cover > 0.4 ? "open" : "rest"} shadow={false} />
    <Near id="k11n"><LensFlowers x={540} y={1880} k={1} t={t} /></Near>
    <Screen><Burst x={420} y={760} s={popS(t, m(120)) * 0.62} text="NO BOOM." size={92} rot={-4} fill="#FFFFFF" color="#1F8FC4" /><MeterAt v={0.12} /></Screen></g>;
};

// ---------------------------------------------------------------- 12. ten percent faster, less power
const Paper: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => t < t0 ? null : <g>{Array.from({ length: 26 }).map((_, i) => { const p = fly(t, t0 + (i % 5), [120 + ((i * 173) % 860), 960], [((i * 37) % 17) - 8, -15 - ((i * 53) % 9)], { g: 0.75, spin: 9 + (i % 7), drag: 0.96 }); return <rect key={i} x={-11} y={-7} width={22} height={14} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]})`} fill={["#FFC72E", "#46B0A0", "#2F8FE0", "#fff", "#F2924A"][i % 5]} stroke={ink} strokeWidth={3} />; })}</g>;
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d), up = Math.round(10 * kk(t, m(8), m(26))), hop = Math.max(0, sn((t - m(28)) * 0.24)) * (t > m(28) && t < m(66) ? 1 : 0);
  const E = act(act(inkStand(t, 0.6, { armR: [20, 30], armL: [-14, 20] }), inkStand(t, 0.6, { armR: [128, 30], armL: [-128, -26] }), t, m(27), 0.25), inkStand(t, 0.6, { armR: [30, 110], armL: [-20, 24] }), t, m(68)), lift = 26 * hop;
  return <g><WDefs /><Room id="k12"><Window id="k12v" x={300} y={590} w={480} h={330}><g transform="translate(200 -90) scale(0.75)"><WHills y={1290} /></g><rect x={280} y={860} width={540} height={90} fill="#7CC95A" /><g transform={`translate(${330 + t * 9} 872) scale(0.46)`}><Train kind="new" t={t} cars={2} panto={false} /></g></Window></Room>
    <Shade x={200} y={1800} rx={150 * (1 - hop * 0.25)} c="#3A1E08" /><Shade x={880} y={1800} rx={150} c="#3A1E08" /><Shade x={540} y={1850} rx={170} c="#3A1E08" />
    <Paper t={t} t0={m(26)} />
    <Ink id="k12e" x={196} y={1792 - lift * 2} s={2.0} t={t} kit={LAB_ENGINEER} pose={E} {...fc(t, [[0, "happy"], [m(26), "laugh"], [m(70), "happy"]])} look={[6, -4]} gripR={t > m(26) && t < m(72) ? "open" : "rest"} gripL={t > m(26) && t < m(72) ? "open" : "rest"} shadow={false} />
    <Ink id="k12b" x={888} y={1792} s={2.0} t={t} flip kit={BOSS} pose={act(inkStand(t, 0.9, { armR: [24, 100], armL: [-30, 96] }), inkStand(t, 0.9, { lean: 2, armR: [22, 112], armL: [-30, 96] }), t, m(46))} {...fc(t, [[0, "calm"], [m(24), "shocked"], [m(46), "happy"]], 1)} look={[6, -4]} gripR={t > m(46) ? "thumb" : "fist"} gripL="fist" shadow={false} />
    <Ink id="k12n" x={536} y={1842} s={2.25} t={t} kit={NAKATSU_WORK} pose={act(inkStand(t, 0.3, { armR: [-6, 14], armL: [-14, 20] }), inkStand(t, 0.3, { lean: -2, armR: [30, 112], armL: [-34, 100] }), t, m(64))} {...fc(t, [[0, "happy"], [m(64), "aha"]], 2)} look={[6, -2]} gripR={t > m(64) ? "thumb" : "rest"} gripL={t > m(66) ? "fist" : "rest"} shadow={false} />
    <Screen><g transform="translate(262 740)"><Counter v={`+${up}%`} label="SPEED" s={1.12} pulse={kick(t, m(26))} k={spr(t, m(2))} c="#FFD23E" /></g><g transform="translate(818 740)"><Counter v="LESS" label="POWER" s={1.12} k={spr(t, m(60))} c="#FFD23E" /></g></Screen></g>;
};

// ---------------------------------------------------------------- 13. the owl's quiet feathers
const S13_CUT = 0.55;
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), q = d * S13_CUT, u = t / q;
  if (t < q) return <g><WDefs /><Far id="k13f"><WSky t={t} dusk sun={[860, 1000]} /><WHills y={1330} dusk /></Far><Mid id="k13m"><path d="M-900 1330 H2000 V1700 H-900 Z" fill="#A9B45C" /><WTree x={960} y={1360} k={1.2} c="#7E9A4A" t={t} /></Mid>
    <path d="M-900 1540 Q 540 1480 2000 1540 V2700 H-900 Z" fill="#8FB04A" stroke={ink} strokeWidth={5} /><Tufts y={1620} c="#5E8436" t={t} s={1.2} />
    <g transform={`translate(${lerp(1260, 790, u)} ${lerp(800, 850, u) + 18 * sn(t * 0.09)}) rotate(${5 + 3 * sn(t * 0.05)})`}><Owl t={t} s={1.45} plain /></g>
    <Shade x={250} y={1866} rx={170} c="#3E3A12" /><Ink id="k13n" x={246} y={1860} s={2.35} t={t} kit={NAKATSU_BIRDS} pose={act(inkStand(t, 0.3, { lean: -5, armR: [10, 30], armL: [-14, 20] }), inkStand(t, 0.3, { lean: -5, tilt: -4, armR: [34, 96], armL: [-14, 20] }), t, m(20))} {...fc(t, [[0, "curious"], [m(24), "aha"]])} look={[lerp(10, 7, u), -8]} gripR={t > m(20) ? "open" : "rest"} shadow={false} />
    <g transform={`translate(790 1420) scale(${spr(t, m(24)) * 1.12})`}><circle r={232} fill="#FFFBEF" stroke={ink} strokeWidth={13} /><circle r={214} fill="none" stroke="#FFC72E" strokeWidth={12} /><clipPath id="k13c"><circle r={206} /></clipPath><g clipPath="url(#k13c)"><g transform={`translate(0 30) rotate(${-8 + 3 * sn(t * 0.08)}) scale(1.05)`}><SawFeather s={0.92} /></g></g></g>
    <Near id="k13l"><LensReeds x={900} y={1990} t={t} n={3} /></Near>
    <Screen><Tag x={60} y={620} k={kk(t, m(4), m(12))} text="SILENT WINGS" size={44} /></Screen></g>;
  return <g><WDefs /><Far id="k13g"><WSky t={t} /><WHills y={1500} /></Far><Shafts x={960} a={28} t={t} />
    <path d="M-900 892 H 2000" stroke={ink} strokeWidth={8} /><path d="M-900 800 Q 100 880 540 800 T 2000 800" fill="none" stroke={ink} strokeWidth={5} opacity={0.6} />
    <path d="M-900 1370 H2000 V2700 H-900 Z" fill="#E6EAEE" stroke={ink} strokeWidth={9} /><path d="M-900 1410 H2000" stroke="#fff" strokeWidth={16} /><path d="M-900 1640 H2000 V1760 H-900 Z" fill="#2E63B0" stroke={ink} strokeWidth={6} />{[-2, -1, 0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 250 - (t * 16) % 250} y={1480} width={170} height={110} rx={22} fill="#2A3442" stroke={ink} strokeWidth={7} />)}
    <g transform={`translate(${400 + 1.5 * sn(t * 1.6)} 1370) scale(3.7)`}><Pantograph kind="new" /></g>
    <g transform={`translate(800 1180) scale(${spr(t, q + 12)})`}><circle r={200} fill="#FFFBEF" stroke={ink} strokeWidth={12} /><circle r={184} fill="none" stroke="#FFC72E" strokeWidth={11} /><clipPath id="k13d"><circle r={177} /></clipPath><g clipPath="url(#k13d)"><g transform="translate(0 26) rotate(-6) scale(0.92)"><SawFeather s={0.92} /></g></g></g>
    <Screen><Tag x={60} y={620} k={kk(t, q + 6, q + 14)} text="SAME SAW-TOOTH EDGE" size={44} /></Screen></g>;
};

// ---------------------------------------------------------------- 14. the bird and the train, then back to the first picture
const LOOP_AT = 0.86;
const S14: ShotFn = ({ t, d }) => {
  const m = mk(13, d), u = t / d, mix = kk(u, LOOP_AT, 0.99), go = m(84), k = Math.max(0, Math.min(1, (t - go) / m(30))), e = k * k, x = lerp(790, 690, k), y = lerp(1140, 1660, e), inn = go + m(30) * Math.sqrt(0.38);
  return <g>{mix < 1 && <g><WDefs /><Far id="k14f"><WSky t={t} /><WHills y={1010} /></Far><Mid id="k14m"><path d="M-900 1000 H2000 V1190 H-900 Z" fill="#7CC95A" /><g transform="translate(0 1060) scale(0.8)"><Track y={0} x0={-1200} x1={2600} /></g><g transform={`translate(${-120 + t * 17} 1057) scale(0.62)`}><Train kind="new" t={t} v={2} cars={3} panto={false} /></g><WTree x={110} y={1130} k={0.75} t={t} /><WTree x={1000} y={1136} k={0.85} t={t} c="#63BE52" /></Mid>
      <Water y={1140} t={t} />
      <SideBranch /><clipPath id="k14c"><rect x={-900} y={-700} width={2900} height={2170} /></clipPath><g clipPath="url(#k14c)"><g transform={`translate(${x} ${k > 0 ? y : 1156 - 6 * Math.max(0, sn(t * 0.2))}) scale(-1 1) rotate(${k > 0 ? lerp(10, 62, Math.min(1, k * 2)) : 0})`} ><Kingfisher s={1.75} pose={k > 0 ? "dive" : "perch"} t={t} blink={t % 60 < 4} /></g></g>
      <Ring x={672} y={1470} k={kk(t, inn, inn + 26)} s={1.3} />
      <Bank t={t} /><Shafts x={960} a={30} t={t} /><Shade x={256} y={1838} rx={180} /><Watcher id="k14n" t={t} x={246} y={1830} s={2.35} {...fc(t, [[0, "calm"], [go, "happy"]])} />
      <Near id="k14l"><LensLeaves x={1070} y={1960} k={1.3} r={-28} t={t} /></Near></g>}
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={D[0]} /></g>}</g>;
};

export const KINGFISHER_SHOTS: { fn: ShotFn; light?: Light }[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14].map((fn) => ({ fn, light: "bright" as Light }));
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 540, 960, 1.0, 0];
export const KINGFISHER_CAMS: Cam[] = [
  C([S1K, [1, 580, 1010, 1.1, 0]], [], [], true),
  C([[0, 470, 1000, 1.05, 0], [0.7, 530, 980, 1.02, 0], [1, 535, 1000, 1.06, 0]], [], [0.77]),
  C([[0, 470, 1010, 1.06, 0], [0.7, 540, 1000, 1.02, 0], [1, 580, 990, 1.06, 0]], [], [0.81]),
  C([[0, 520, 990, 1.0, 0], [1, 550, 1030, 1.08, 0]], [], [0.78]),
  C([[0, 560, 960, 1.0, 0], [0.62, 550, 980, 1.03, 0], [1, 540, 1000, 1.06, 0]], [], [0.71]),
  C([[0, 520, 960, 1.0, 0], [S6_CUT - 0.0045, 500, 990, 1.07, 0], [S6_CUT, 540, 960, 1.0, 0], [1, 510, 990, 1.07, 0]], [], []),
  C([[0, 480, 960, 1.04, 0], [0.4, 480, 980, 1.06, 0], [1, 580, 1070, 1.06, 0]], [], [], true),
  C([[0, 510, 960, 1.02, 0], [1, 570, 1020, 1.08, 0]], [], [0.69]),
  C([[0, 540, 960, 1.0, 0], [S9_CUT - 0.0045, 540, 1010, 1.04, 0], [S9_CUT, 540, 1000, 1.0, 0], [1, 560, 1020, 1.05, 0]], [], [0.24]),
  C([[0, 520, 960, 1.0, 0], [1, 580, 1010, 1.08, 0]], [], [0.13]),
  C([[0, 520, 960, 1.0, 0], [0.45, 560, 970, 1.03, 0], [1, 530, 1030, 1.09, 0]], [], [0.83]),
  C([[0, 540, 960, 1.0, 0], [1, 540, 1000, 1.08, 0]], [], [0.28]),
  C([[0, 520, 960, 1.0, 0], [S13_CUT - 0.0045, 560, 1000, 1.06, 0], [S13_CUT, 540, 980, 1.0, 0], [1, 560, 1000, 1.08, 0]], [], []),
  C([[0, 560, 960, 1.05, 0], [0.55, 540, 990, 1.05, 0], [LOOP_AT, 530, 1010, 1.04, 0], [1, 540, 960, 1.0, 0]], [], []),
];
export const KINGFISHER_KEYS: string[][] = [
  ["fastest", "beak", "looks"], ["tunnel", "boom"], ["air", "cannon"], ["thunder"], ["faster"], ["nakatsu", "hobby", "birds"], ["dives", "water"], ["splash", "kingfisher"], ["copied", "water", "pipes"], ["beak", "won", "sharp"],
  ["tunnel", "out", "no"], ["ten", "faster", "power"], ["owl", "quieter"], ["quiet", "bird", "river"],
];

// the designed cover: the hook picture + a two-line question headline
export const KINGFISHER_COVER: { fn: ShotFn }[] = [{ fn: () => <g><Hook t={84} d={D[0]} />
  {[["WHY DOES THIS TRAIN", 330, 92, "#FFFFFF"], ["HAVE A BEAK?", 500, 142, "#FFD23E"]].map(([s, y, z, c]) => <text key={s} x={540} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={z} textAnchor="middle" fill={c as string} stroke={ink} strokeWidth={(z as number) * 0.19} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>{s}</text>)}</g> }];
export type { InkGrip, InkKit };
