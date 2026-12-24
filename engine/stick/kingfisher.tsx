// Stickbelievable Short #27: the Shinkansen kingfisher nose (500 Series, 1997). Playlist "Inventions with a twist".
// Playbook 2e/2e-2 recipe: why-question hook, one red accent (the NOISE meter), a 1 s silent beat on line 11 (the meter does not move),
// loop: shot 14 (the bird diving past the train) dissolves back into shot 1 (the nose model next to the kingfisher).
// Characters: v15 art with the 2026-12-24 patches (playbook 4f): clean grips, say() speech, locked feet, follow-through.
import React from "react";
import { PovArm } from "./char";
import type { Kit, Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, kick, spr, stand } from "./motion";
import type { Cam } from "./ShortVideo";
import { Bubble } from "./emu-kit";
import { Tx } from "./saccharin-kit";
import { Splash } from "./jessop-kit";
import { Counter } from "./sully-kit";
import { BeakOutline, BinoAtEyes, Binoculars, NoseModel500, Blueprint, Branch, Cat, DaySky, Desk, Feather, Gauge, Ground, House, Kingfisher, Mountains, NoiseMeter, NoseShape,
  Owl, Pantograph, Reeds, Ring, RiverBank, Scope, ShockBurst, Streaks, Tank, TeaCup, TestPipe, Track, Train, TunnelHill } from "./kingfisher-kit";
import { ENGINEER, NAKATSU } from "./kingfisher-props";
import { fontFamily } from "../shipguy/scenes";

type PP = Partial<Pose>;
const sn = Math.sin;
// real beat lengths (30-fps units) from the owner's voice (2026-12-24, 50.9 s; 1 s silence inserted before "No boom.")
const D = [122, 94, 122.5, 67, 99, 138, 85.5, 89, 127, 109, 145, 94.5, 96.5, 138];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;

// cast (v15, same design as the approved sheet)
const V15 = { soft: true, body: "v15" as const, face: "v12" as const, shoe: "#1E1E22" };
const BOSS: Kit = { ...V15, skin: "#E2B48E", shirt: "#F3F1EA", sleeve: "#5A5F6A", cuffs: "#5A5F6A", pants: "#5A5F6A", tie: "#7A2E2E", coat: "suit", hair: "side", hairC: "#C9C6BE", glasses: true };
const GRANNY: Kit = { ...V15, skin: "#E6B892", dress: "#6E7FA0", shirt: "#B5563E", sleeve: "#B5563E", cuffs: "#B5563E", hair: "bun", hairC: "#B9B6B0", lips: true, lashes: true };
const FARMER: Kit = { ...V15, skin: "#C98E62", shirt: "#6E8A5A", sleeve: "#6E8A5A", cuffs: "#6E8A5A", pants: "#4A4238", hair: "crew", hairC: "#2A2622" };

// ---------------------------------------------------------------- the noise meter (top right; the video's one accent colour)
const MeterAt: React.FC<{ v: number; shake?: number; k?: number }> = ({ v, shake = 0, k = 1 }) => k <= 0 ? null :
  <g transform={`translate(905 760) scale(${0.5 * (0.7 + 0.3 * k)})`} opacity={k}><NoiseMeter v={v} shake={shake} /></g>;

// ---------------------------------------------------------------- shots
// 1. Why does Japan's fastest train have a bird's beak? It's not for looks.   Close-up: a hand pinches the white nose model next to a
// kingfisher on a branch, both pointing the same way; the camera slides along beak and nose; a red dashed outline joins them.
const Hook: React.FC<{ t: number; d: number }> = ({ t, d }) => {
  const m = mk(0, d), bob = 6 * sn(t * 0.07);
  return <g>
    <Lyr id="s1b" z={0.7}><RiverBank id="s1" y={900} t={t} /><DaySky id="s1s" /><rect x={-900} y={900} width={2900} height={1600} fill="#4E7E9A" opacity={0.55} />
      <g transform="translate(0 0)"><Reeds x={-40} y={1500} t={t} n={9} /><Reeds x={820} y={1560} t={t} n={7} /></g></Lyr>
    <Lyr id="s1m" z={0}>
      <g transform="translate(700 1040)"><Branch w={760} /></g>
      <g transform={`translate(690 ${985 + bob * 0.2})`}><Kingfisher s={2.0} t={t} blink={(t % 70) < 3} /></g>
      <PovArm x0={-200} y0={2160} x={250} y={1500 + bob} grip="hold" s={2.6} a={-10} sleeve="#F3F1EA" skin={NAKATSU.skin}
        prop={<g transform="translate(58 -30) rotate(10) scale(2.4)"><NoseModel500 /></g>} />
      <g transform={`translate(590 ${1453 + bob}) scale(2.3) translate(-120 0)`}><BeakOutline k={kk(t, m(74), m(92))} /></g>
    </Lyr>
  </g>;
};
const S1: ShotFn = ({ t, d }) => <Lit l="morning"><Hook t={t} d={d} /></Lit>;

// a reusable wide tunnel scene: hills, rails, the train going in on the left and out on the right
const TunnelScene: React.FC<{ id: string; t: number; kind: "old" | "new"; nx: number; boom: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ id, t, kind, nx, boom, children, front }) => <g>
  <Lyr id={`${id}b`} z={0.6}><DaySky id={id} /><Mountains y={1430} /></Lyr>
  <Lyr id={`${id}m`} z={0}>
    <Ground y={1500} />
    <Track y={1500} />
    <g transform={`translate(${nx} 1500) scale(0.5)`}><Train kind={kind} t={t} v={1} cars={3} /></g>
    <Streaks x={nx} y={1500} k={nx > -200 && nx < 1300 ? 1 : 0} len={500} />
    <TunnelHill cx={560} y={1500} w={480} h={500} />
    <ShockBurst x={800} y={1500} k={boom} s={1.1} />
    {children}
  </Lyr>
  {front}
</g>;

// 2. Every time these trains shot out of a tunnel... BOOM.   The old blunt-nose train races into the hill; the far end bursts.
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), hit = m(72), nx = -250 + (t / hit) * 1070;   // the nose reaches the far portal on "boom"
  return <Lit l="noon">
    <TunnelScene id="s2" t={t} kind="old" nx={nx} boom={kk(t, hit, hit + 30)} />
    <Screen><Burst x={760} y={1100} s={popS(t, hit) * 0.75} text="BOOM!" size={120} rot={-8} />
      <MeterAt v={t < hit ? 0.1 : 1} shake={t > hit && t < hit + 20 ? (hit + 20 - t) : 0} /></Screen>
  </Lit>;
};

// 3. The train shoved air ahead, and it burst out of the tunnel like a cannon.   Cutaway of the hill: blue air arrows bunch up in front
// of the nose like a squeezed spring, then shoot out of the far end.
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), L = 120, R = 960, nx = lerp(L - 60, R - 160, kk(t, m(4), m(96))), out = kk(t, m(96), m(118));
  const gap = lerp(70, 26, kk(t, m(8), m(94)));
  return <Lit l="noon">
    <Lyr id="s3b" z={0.6}><DaySky id="s3" /><Mountains y={1300} /></Lyr>
    <Lyr id="s3m" z={0}>
      <Ground y={1500} /><Track y={1500} x0={-900} x1={L} /><Track y={1500} x0={R} x1={2000} />
      <TunnelHill cx={540} y={1500} w={R - L} h={560} cut c="#8FB47A" />
      <clipPath id="s3bore"><rect x={L} y={1264} width={R - L} height={236} /></clipPath>
      <g clipPath="url(#s3bore)"><g transform={`translate(${nx} 1500) scale(0.5)`}><Train kind="old" t={t} cars={2} panto={false} /></g>
        {out < 0.05 && Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${nx + 20 + i * gap} 1440)`}>
          <path d="M-20 0 H 18 M8 -12 L 22 0 L 8 12" fill="none" stroke="#2E7FD0" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>)}</g>
      {out > 0 && out < 1 && Array.from({ length: 6 }).map((_, i) => { const a = (-30 + i * 12) * Math.PI / 180, r = 40 + 420 * out;
        return <g key={i} transform={`translate(${R + Math.cos(a) * r} ${1440 + Math.sin(a) * r}) rotate(${-30 + i * 12})`} opacity={1 - out}>
          <path d="M-20 0 H 18 M8 -12 L 22 0 L 8 12" fill="none" stroke="#2E7FD0" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      <ShockBurst x={R - 40} y={1500} k={out} s={0.9} />
    </Lyr>
    <Screen><Tag x={70} y={1640} k={kk(t, m(12), m(20)) * (1 - kk(t, m(88), m(95)))} text="AIR SQUEEZED IN FRONT" size={40} />
      <Burst x={700} y={960} s={popS(t, m(99)) * 0.6} text="LIKE A CANNON!" size={84} rot={-6} />
      <MeterAt v={lerp(0.3, 1, kk(t, m(15), m(96)))} shake={t > m(99) && t < m(115) ? m(115) - t : 0} /></Screen>
  </Lit>;
};

// 4. People living nearby heard it like thunder.   A village beside the tunnel: windows rattle, the cat jumps, grandma drops her cup,
// a farmer covers his ears; the meter slams to BOOM again.
const S4: ShotFn = ({ t, d }) => {   // the village jumps on "thunder"
  const m = mk(3, d), hit = m(52), r = t > hit ? Math.max(0, 1 - (t - hit) / 50) : 0;
  const G = (tt: number) => act(stand(tt, 0.2, { armR: [40, 50], armL: [10, 10] }), stand(tt, 0.2, { armR: [70, 30], armL: [-30, 40], lean: -6 }), tt, hit, 0.15);
  const F = (tt: number): PP => { const a = stand(tt, 0.6, { armR: [-10, 10], armL: [10, 10] }), k = spr(tt, hit + 2); return { ...a, lean: 5 * k, hR: [-80, 46], hL: [82, 44], hk: Math.min(1, k) }; };
  const cupY = t < hit + 4 ? 0 : Math.min(260, 0.5 * (t - hit - 4) * (t - hit - 4) * 0.5);
  return <Lit l="noon">
    <Lyr id="s4b" z={0.6}><DaySky id="s4" /><Mountains y={1350} /></Lyr>
    <Lyr id="s4m" z={0.15}><Ground y={1420} /><TunnelHill cx={-60} y={1420} w={420} h={480} /><ShockBurst x={180} y={1420} k={kk(t, hit - 4, hit + 30)} s={0.9} />
      <g transform="translate(560 1450) scale(0.85)"><House rattle={r} t={t} /></g><g transform="translate(920 1460) scale(0.7)"><House rattle={r} t={t + 9} c="#E6DCC6" /></g></Lyr>
    <Lyr id="s4f" z={0}>
      <g transform="translate(600 1740)"><Cat jump={t > hit ? Math.max(0, sn(Math.min(Math.PI, (t - hit) / 14))) : 0} /></g>
      {ST({ t, x: 300, y: 1830, s: 0.95, id: "s4g", kit: GRANNY, ...feel(t, [[-1e3, "happy"], [hit + 1, "shocked"], [hit + 30, "scared"]]), pose: G(t), motion: G, gr: "pinch",
        hold: t < hit + 4 ? <g transform="translate(30 2)"><TeaCup /></g> : undefined, holdAt: "hand" })}
      {t >= hit + 4 && <g transform={`translate(${372} ${1650 + cupY}) rotate(${(t - hit) * 9})`}><TeaCup spill={Math.min(1, (t - hit - 4) / 12)} /></g>}
      {ST({ t, x: 790, y: 1860, s: 0.95, id: "s4f", kit: FARMER, ...feel(t, [[-1e3, "calm"], [hit + 2, "shocked"], [hit + 22, "angry"]]), pose: F(t), motion: F, gr: "open", gl: "open", flip: true, both: true })}
    </Lyr>
    <Screen><Burst x={560} y={930} s={popS(t, hit) * 0.6} text="BOOM!" size={110} rot={6} />
      <MeterAt v={t < hit ? 0.15 : 1} shake={t > hit && t < hit + 20 ? hit + 20 - t : 0} /></Screen>
  </Lit>;
};

// 5. And the engineers had to make the trains even faster.   The office: the boss taps the speed gauge, "FASTER!"; the speed needle
// rises... and the noise needle rises with it. The engineer is worried.
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), up = kk(t, m(30), m(85));
  const B = (tt: number) => act(stand(tt, 0.3, { armR: [-10, 10], armL: [10, 10] }), stand(tt, 0.3, { armR: [-110, -20], armL: [10, 10], lean: -4 }), tt, m(20), 0.2);
  const E = (tt: number) => stand(tt, 0.8, { armR: [30, 70], armL: [20, 60] });
  return <Lit l="inside">
    <Lyr id="s5b" z={0.3}><rect x={-900} y={-600} width={2900} height={3200} fill="#D9D2C2" /><rect x={-900} y={1640} width={2900} height={900} fill="#9C8466" />
      <rect x={110} y={820} width={860} height={420} rx={16} fill="#F6F3EA" stroke="#2A2A2A" strokeWidth={8} />
      <g transform="translate(330 1020)"><Gauge v={lerp(0.5, 0.82, up)} label="SPEED" s={1.15} /></g>
      <g transform="translate(750 1020)"><Gauge v={lerp(0.5, 0.95, kk(t, m(44), m(95)))} label="NOISE" s={1.15} hot /></g></Lyr>
    <Lyr id="s5m" z={0}>
      {ST({ t, x: 250, y: 1880, s: 1.0, id: "s5b", kit: BOSS, ...feel(t, [[-1e3, "determined"], [m(20), "angry"]]), talk: (tt: number) => (tt > m(68) && tt < m(84) ? 0.5 + 0.4 * Math.abs(sn(tt * 0.5)) : 0), pose: B(t), motion: B, gr: "point" })}
      {ST({ t, x: 800, y: 1880, s: 1.0, id: "s5e", kit: ENGINEER, ...feel(t, [[-1e3, "calm"], [m(60), "worried"]]), look: -4, pose: E(t), motion: E, gr: "rest", gl: "rest", flip: true, fx: t > m(72) ? ["sweat"] : undefined })}
    </Lyr>
    <Screen><Bubble x={420} y={1330} k={popS(t, m(70)) * 0.7 * (1 - kk(t, m(92), m(98)))} tx={-140} ty={140}><Tx x={0} y={20} size={84} w={900}>FASTER!</Tx></Bubble></Screen>
  </Lit>;
};

// 6. The man in charge, Eiji Nakatsu, had a strange hobby. He watched birds.   At his desk (blueprint, binoculars next to it), then a
// whip to a weekend riverbank: binoculars up, smiling. Tag "EIJI NAKATSU · ENGINEER + BIRDWATCHER".
const S6_CUT = 0.71;   // "He watched birds."
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), u = t / d;
  const A = (tt: number) => stand(tt, 0.3, { armR: [40, 70], armL: [30, 80] });
  const B = (tt: number): PP => ({ ...stand(tt, 0.4, { armR: [60, 90], armL: [60, 90] }), hR: [62, 30], hL: [84, 6], hk: 1 });
  return u < S6_CUT ? <Lit l="inside">
    <Lyr id="s6b" z={0.3}><rect x={-900} y={-600} width={2900} height={3200} fill="#D9D2C2" /><rect x={-900} y={1640} width={2900} height={900} fill="#9C8466" />
      <rect x={640} y={760} width={360} height={300} fill="#BFD8E6" stroke="#2A2A2A" strokeWidth={8} /><path d="M820 760 V 1060 M640 910 H 1000" stroke="#2A2A2A" strokeWidth={6} />
      <g transform="translate(830 1000)"><Kingfisher s={0.6} /></g></Lyr>
    <Lyr id="s6m" z={0}>
      {ST({ t, x: 300, y: 1880, s: 1.05, id: "s6n", kit: NAKATSU, ...feel(t, [[-1e3, "focused"], [m(65), "curious"]]), look: 3, pose: A(t), motion: A, gr: "rest", gl: "rest" })}
      <g transform="translate(700 1880)"><Desk w={520} /><g transform="translate(-40 -214)"><Blueprint s={0.9} /></g><g transform="translate(180 -214) rotate(-10)"><Binoculars s={1.4} /></g></g>
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(30), m(40))} text="EIJI NAKATSU · ENGINEER" size={40} /></Screen>
  </Lit> : <Lit l="morning">
    <Lyr id="s6c" z={0.6}><DaySky id="s6s" /><Mountains y={1300} /><RiverBank id="s6r" y={1300} t={t} /></Lyr>
    <Lyr id="s6d" z={0}><Ground y={1640} c="#9DB879" /><Reeds x={40} y={1660} t={t} /><Reeds x={860} y={1680} t={t} n={6} />
      {ST({ t, x: 520, y: 1880, s: 1.05, id: "s6n", kit: NAKATSU, ...feel(t, [[-1e3, "happy"]]), pose: B(t), motion: B, gr: "fist", gl: "fist", both: true,
        headProp: <BinoAtEyes />, armsFront: true })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, d * S6_CUT + 8, d * S6_CUT + 18)} text="ENGINEER + BIRDWATCHER" size={40} /></Screen>
  </Lit>;
};

// 7. He remembered one bird that dives from air into water...   Slow motion: the kingfisher drops off its branch and dives.
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), k = kk(t, m(30), m(85)), x = lerp(300, 700, k), y = lerp(820, 1640, k * k), ang = k > 0.02 ? lerp(10, 62, Math.min(1, k * 1.6)) : 0;
  return <Lit l="morning">
    <Lyr id="s7b" z={0.6}><DaySky id="s7" /><RiverBank id="s7r" y={1640} t={t * 0.3} /></Lyr>
    <Lyr id="s7m" z={0}>
      <g transform="translate(260 880)"><Branch w={600} /></g>
      {k > 0.05 && Array.from({ length: 7 }).map((_, i) => { const q = Math.max(0, k - i * 0.05); return <circle key={i} cx={lerp(300, 700, q)} cy={lerp(820, 1640, q * q)} r={6} fill="#FFFFFF" opacity={0.5 - i * 0.06} />; })}
      <g transform={`translate(${x} ${y}) rotate(${ang})`}><Kingfisher s={1.5} pose={k > 0.03 ? "dive" : "perch"} t={t} /></g>
      <Reeds x={-30} y={1700} t={t * 0.3} n={8} />
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(32), m(42))} text="SLOW MOTION" size={36} /></Screen>
  </Lit>;
};

// 8. ...with almost no splash. The kingfisher.   At the water line: the beak cuts in, the body slips after it; a tiny ring, bubbles.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), k = kk(t, 0, m(40)), WL = 1180, x = lerp(420, 640, k), y = lerp(900, 1560, k);
  return <Lit l="morning">
    <Lyr id="s8b" z={0.5}><DaySky id="s8" /><Reeds x={60} y={WL} t={t * 0.3} n={10} /><Reeds x={760} y={WL} t={t * 0.3} n={8} /></Lyr>
    <Lyr id="s8m" z={0}>
      <g transform={`translate(${x} ${y}) rotate(58)`}><Kingfisher s={1.6} pose="dive" t={t} /></g>
      <rect x={-900} y={WL} width={2900} height={1400} fill="#3D7A9A" opacity={0.62} />
      <path d={`M-900 ${WL} H 2000`} stroke="#FFFFFF" strokeWidth={5} opacity={0.7} />
      <Ring x={lerp(420, 640, (WL - 900) / 660)} y={WL} k={kk(t, m(20), m(60))} s={0.7} />
      {t > m(16) && Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={x - 60 - i * 14 + 8 * sn(t * 0.3 + i)} cy={y - 60 - i * 40 - (t - m(16)) * 1.5} r={5 + (i % 3) * 3} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />)}
    </Lyr>
    <Screen><Tag x={70} y={1040} k={kk(t, m(18), m(28)) * (1 - kk(t, m(52), m(58)))} text="ALMOST NO SPLASH" size={40} />
      <Burst x={560} y={1660} s={popS(t, m(62)) * 0.65} text="THE KINGFISHER!" size={88} rot={-5} /></Screen>
  </Lit>;
};

// 9. So his team copied its beak, and tested shapes in water and pipes.   The lab: a blunt model drops into the tank (big splash), the
// beak model slices in (a small ring); then shapes fire through the long pipe while the screen draws the pressure.
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), d1 = kk(t, m(6), m(24)), d2 = kk(t, m(40), m(58)), WL = 933, p1 = kk(t, m(78), m(96)), p2 = kk(t, m(100), m(120));
  const N = (tt: number) => stand(tt, 0.3, { armR: [118, 18], armL: [10, 10] });
  return <Lit l="inside">
    <Lyr id="s9b" z={0.3}><rect x={-900} y={-600} width={2900} height={3200} fill="#D6DCDE" /><rect x={-900} y={1700} width={2900} height={900} fill="#8A9094" /></Lyr>
    <Lyr id="s9m" z={0}>
      {/* release clamps on cords from the lab ceiling: each model hangs until it is let go (the clamp jaws open) */}
      {[[400, d1, m(6)], [680, d2, m(40)]].map(([x, k, t0], i) => { const open = t > (t0 as number) ? 1 : 0;
        return <g key={i}><path d={`M${x} 300 V 590`} stroke="#3A3F46" strokeWidth={4} />
          <rect x={(x as number) - 18} y={586} width={36} height={16} rx={4} fill="#5E6670" stroke="#1A1A1A" strokeWidth={3} />
          <path d={`M${(x as number) - 12} 602 l ${-6 * open} 16 M${(x as number) + 12} 602 l ${6 * open} 16`} stroke="#1A1A1A" strokeWidth={4} strokeLinecap="round" />
          {(k as number) <= 0 && null}</g>; })}
      <g transform="translate(540 1200)"><Tank w={620} h={430} t={t} /></g>
      {d1 < 1 && <g transform={`translate(400 ${lerp(660, WL + 40, d1)}) rotate(90)`}><NoseShape kind="old" s={1.1} /></g>}
      <Splash x={400} y={WL} k={kk(t, m(23), m(50))} s={0.55} />
      {d2 < 1 && <g transform={`translate(680 ${lerp(660, WL + 120, d2)}) rotate(90)`}><NoseShape kind="new" s={1.1} /></g>}
      <Ring x={680} y={WL} k={kk(t, m(56), m(80))} s={0.6} />
      <Tag x={380} y={1290} k={kk(t, m(4), m(12)) * (1 - kk(t, m(70), m(76)))} text="WATER TEST" size={40} />
      <Tag x={400} y={1580} k={kk(t, m(78), m(86))} text="PIPE TEST" size={40} />
      <g transform="translate(540 1480)"><TestPipe w={920} k={t < m(98) ? p1 : p2} kind={t < m(98) ? "old" : "new"} /></g>
      <g transform="translate(800 1760) scale(0.8)"><Scope spike={t > m(82) && t < m(98) ? 1 : 0} flat={t > m(104) ? 1 : 0} /></g>
      {ST({ t, x: 210, y: 1960, s: 0.85, id: "s9n", kit: NAKATSU, ...feel(t, [[-1e3, "focused"], [m(60), "curious"], [m(112), "aha"]]), look: 4, pose: N(t), motion: N, gr: "point" })}
    </Lyr>
  </Lit>;
};

// 10. The beak won. A long, thin, sharp nose.   The new nose drawn big; the kingfisher's head outline slides on top and matches it.
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), k = kk(t, m(10), m(40));
  return <Lit l="noon">
    <Lyr id="s10b" z={0.4}><rect x={-900} y={-600} width={2900} height={3200} fill="#E4E8EA" />
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${-200 + i * 80} 600 V 2000`} stroke="#C9D2D8" strokeWidth={3} />)}</Lyr>
    <Lyr id="s10m" z={0}>
      <g transform="translate(1020 1400) scale(1.55)"><Train kind="new" t={0} cars={0} panto={false} /></g>
      <g transform={`translate(${lerp(1300, 1029, k)} ${1310}) rotate(15.7) scale(4.1) translate(-120 6)`}><BeakOutline k={Math.min(1, k * 1.4)} /></g>
      <g transform="translate(140 842)"><Branch w={620} /></g>
      <g transform="translate(250 790)"><Kingfisher s={1.3} t={t} /></g>
    </Lyr>
    <Screen><Burst x={540} y={1760} s={popS(t, m(14)) * 0.7} text="THE BEAK WON!" size={96} rot={-4} />
      <Tag x={60} y={1640} k={kk(t, m(45), m(52))} text="LONG · THIN · SHARP" size={44} /></Screen>
  </Lit>;
};

// 11. The new train raced into the tunnel... out of the tunnel... No boom.   Same hill; the long-nose train goes in and out; one second
// of silence (the meter does not move); grandma and the farmer look up, surprised.
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), nx = -130 + 15 * t;   // in on "into the tunnel", out on "out of the tunnel", then the silence
  const G = (tt: number) => stand(tt, 0.2, { armR: [60, 60], armL: [10, 10] });
  return <Lit l="noon">
    <TunnelScene id="s11" t={t} kind="new" nx={nx} boom={0} front={<Lyr id="s11f" z={-0.1}>
      {ST({ t, x: 170, y: 1960, s: 0.9, id: "s11g", kit: GRANNY, ...feel(t, [[-1e3, "calm"], [m(95), "curious"], [m(124), "happy"]]), look: 3, pose: G(t), motion: G, gr: "pinch",
        hold: <g transform="translate(30 2)"><TeaCup /></g>, holdAt: "hand" })}
      {ST({ t, x: 900, y: 1980, s: 0.9, id: "s11f", kit: FARMER, ...feel(t, [[-1e3, "worried"], [m(97), "puzzled"], [m(126), "happy"]]), look: -3, pose: stand(t, 0.5, { armR: [20, 40], armL: [10, 20] }), flip: true })}
    </Lyr>} />
    <Screen><Burst x={560} y={1120} s={popS(t, m(120)) * 0.6} text="NO BOOM." size={100} rot={-4} fill="#FFFFFF" />
      <MeterAt v={0.12 + 0.02 * sn(t * 0.2)} /></Screen>
  </Lit>;
};

// 12. It was ten percent faster, and it used less power.   Two counters: +10% speed (counts up), power goes down; the team cheers.
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d), up = Math.round(10 * kk(t, m(8), m(26)));
  const N = (tt: number) => act(stand(tt, 0.3, { armR: [-10, 10], armL: [10, 10] }), stand(tt, 0.3, { armR: [-40, -96], armL: [10, 10] }), tt, m(64), 0.15);
  const E = (tt: number) => act(stand(tt, 0.6, {}), stand(tt, 0.6, { armR: [-160, -10], armL: [160, 10] }), tt, m(30), 0.2);
  const B = (tt: number) => stand(tt, 0.9, { armR: [40, 70], armL: [20, 40] });
  return <Lit l="inside">
    <Lyr id="s12b" z={0.3}><rect x={-900} y={-600} width={2900} height={3200} fill="#D9D2C2" /><rect x={-900} y={1640} width={2900} height={900} fill="#9C8466" /></Lyr>
    <Lyr id="s12m" z={0}>
      {ST({ t, x: 210, y: 1880, s: 0.9, id: "s12e", kit: ENGINEER, ...feel(t, [[-1e3, "happy"], [m(32), "laugh"]]), pose: E(t), motion: E, gr: "open", gl: "open" })}
      {ST({ t, x: 540, y: 1900, s: 0.95, id: "s12n", kit: NAKATSU, ...feel(t, [[-1e3, "happy"], [m(66), "proud"]]), pose: N(t), motion: N, gr: t > m(64) ? "thumb" : "rest" })}
      {ST({ t, x: 870, y: 1880, s: 0.9, id: "s12b", kit: BOSS, ...feel(t, [[-1e3, "calm"], [m(50), "happy"]]), pose: B(t), motion: B, flip: true })}
    </Lyr>
    <Screen>
      <g transform="translate(300 860)"><Counter v={`+${up}%`} label="SPEED" s={1.05} pulse={kick(t, m(26))} k={spr(t, m(2))} /></g>
      <g transform="translate(780 860)"><Counter v="LESS" label="POWER" s={1.05} k={spr(t, m(64))} /></g>
    </Screen>
  </Lit>;
};

// 13. He even copied an owl's feathers to make it quieter.   Dusk: an owl glides over silently; its feather edge close up; then the
// train's roof arm (pantograph) with the same saw-tooth edge.
const S13_CUT = 0.55;
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), u = t / d;
  return u < S13_CUT ? <Lit l="dusk">
    <Lyr id="s13b" z={0.6}><DaySky id="s13" dusk={1} /><Mountains y={1500} c="#5E6A82" /></Lyr>
    <Lyr id="s13m" z={0}>
      <g transform={`translate(${lerp(-200, 1250, u / S13_CUT)} ${1000 + 40 * sn(t * 0.05)}) scale(1.05)`}><Owl t={t} /></g>
      <g transform={`translate(540 1560) scale(${spr(t, m(26)) * 1.25})`}><circle r={210} fill="#F3EBDD" stroke="#1A1A1A" strokeWidth={8} /><g transform="rotate(-8)"><Feather s={0.95} /></g></g>
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(4), m(12))} text="SILENT WINGS" size={40} /></Screen>
  </Lit> : <Lit l="noon">
    <Lyr id="s13c" z={0.6}><DaySky id="s13d" /></Lyr>
    <Lyr id="s13e" z={0}>
      <path d="M-900 960 H 2000" stroke="#2A2A2A" strokeWidth={5} />
      <rect x={-900} y={1250} width={2900} height={700} fill="#D3D8DE" stroke="#1A1A1A" strokeWidth={6} />
      <g transform="translate(540 1250) scale(2.4)"><Pantograph kind="new" /></g>
      <ellipse cx={540} cy={952} rx={240} ry={64} fill="none" stroke="#D8352A" strokeWidth={8} strokeDasharray="22 14" opacity={kk(t, d * S13_CUT + 14, d * S13_CUT + 26)} />
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, d * S13_CUT + 6, d * S13_CUT + 14)} text="SAME SAW-TOOTH EDGE" size={40} /></Screen>
  </Lit>;
};

// 14. Japan's fastest train is quiet because of a bird that dives into a river.   The train glides past the river far away while the
// kingfisher dives in the foreground; the camera follows it down... dissolve back into shot 1 (loop).
const LOOP_AT = 0.86;
const S14: ShotFn = ({ t, d }) => {
  const m = mk(13, d), u = t / d, mix = kk(u, LOOP_AT, 0.99), k = kk(t, m(70), m(118));
  return <Lit l="morning">
    <Lyr id="s14b" z={0.6}><DaySky id="s14" /><Mountains y={1080} /><Ground y={1080} c="#8DAF6A" h={200} /><RiverBank id="s14r" y={1240} t={t} /></Lyr>
    <Lyr id="s14m" z={0.3}><g transform="translate(0 1080) scale(0.6)"><Track y={0} x0={-1500} x1={3400} /></g>
      <g transform={`translate(${lerp(-200, 1600, u)} 1080) scale(0.3)`}><Train kind="new" t={t} cars={4} /></g></Lyr>
    <Lyr id="s14f" z={0}>
      <g transform="translate(860 1180)"><Branch w={520} /></g>
      <g transform={`translate(${lerp(840, 520, k)} ${lerp(1130, 1900, k * k)}) rotate(${k > 0.02 ? 60 : 0})`}><Kingfisher s={1.2} pose={k > 0.02 ? "dive" : "perch"} t={t} /></g>
      <Reeds x={-20} y={1960} t={t} n={9} />
    </Lyr>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={D[0]} /></g>}
  </Lit>;
};

void Track;
export const KINGFISHER_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "day" }, { fn: S2, light: "day" }, { fn: S3, light: "day" }, { fn: S4, light: "day" }, { fn: S5, light: "interior" },
  { fn: S6, light: "interior", lightTo: "day", lightAt: [S6_CUT - 0.01, S6_CUT] }, { fn: S7, light: "day" }, { fn: S8, light: "day" }, { fn: S9, light: "lab" },
  { fn: S10, light: "day" }, { fn: S11, light: "day" }, { fn: S12, light: "interior" }, { fn: S13, light: "sunset", lightTo: "day", lightAt: [S13_CUT - 0.01, S13_CUT] },
  { fn: S14, light: "day" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 520, 1220, 1.1, 0];
export const KINGFISHER_CAMS: Cam[] = [
  C([S1K, [1, 600, 1200, 1.18, 0]], [], [], true),
  C([[0, 420, 1300, 1.0, 0], [0.7, 640, 1300, 1.05, 0], [1, 700, 1300, 1.1, 0]], [], [0.77]),
  C([[0, 520, 1380, 1.0, 0], [0.65, 640, 1380, 1.08, 0], [1, 760, 1380, 1.1, 0]], [], [0.81]),
  C([[0, 520, 1450, 1.0, 0], [1, 540, 1480, 1.1, 0]], [], [0.45]),
  C([[0, 540, 1300, 1.0, 0], [1, 560, 1340, 1.1, 0]], [], [0.71]),
  C([[0, 480, 1420, 1.0, 0], [S6_CUT - 0.004, 500, 1440, 1.08, 0], [S6_CUT, 520, 1480, 1.0, 0], [1, 520, 1440, 1.12, 0]], [S6_CUT], []),
  C([[0, 360, 1000, 1.05, 0], [0.5, 500, 1250, 1.05, 0], [1, 660, 1500, 1.12, 0]], [], [], true),
  C([[0, 520, 1200, 1.08, 0], [1, 560, 1260, 1.14, 0]], [], [0.69]),
  C([[0, 520, 1150, 1.0, 0], [0.5, 540, 1250, 1.04, 0], [1, 560, 1450, 1.08, 0]], [], [0.17]),
  C([[0, 600, 1300, 1.0, 0], [1, 640, 1300, 1.1, 0]], [], [0.13]),
  C([[0, 420, 1350, 1.0, 0], [0.45, 600, 1350, 1.03, 0], [1, 560, 1450, 1.08, 0]], [], [0.83]),
  C([[0, 540, 1350, 1.0, 0], [1, 540, 1380, 1.08, 0]], [], [0.25]),
  C([[0, 540, 1250, 1.0, 0], [S13_CUT - 0.004, 560, 1300, 1.08, 0], [S13_CUT, 540, 1150, 1.0, 0], [1, 540, 1100, 1.12, 0]], [S13_CUT], []),
  C([[0, 760, 1250, 1.05, 0], [0.5, 640, 1500, 1.08, 0], [LOOP_AT, 560, 1500, 1.1, 0], [1, ...S1K.slice(1)] as K5], [], [], false),
];
export const KINGFISHER_KEYS: string[][] = [
  ["fastest", "beak", "looks"], ["tunnel", "boom"], ["air", "cannon"], ["thunder"], ["faster"],
  ["nakatsu", "hobby", "birds"], ["dives", "water"], ["splash", "kingfisher"], ["copied", "water", "pipes"], ["beak", "won", "sharp"],
  ["tunnel", "out", "no"], ["ten", "faster", "power"], ["owl", "quieter"], ["quiet", "bird", "river"],
];
void PovArm;

// the designed cover: the hook picture (nose model beside the kingfisher, red outline drawn) + a two-line question headline
const CoverHead: React.FC<{ y: number; size: number; c: string; children: string }> = ({ y, size, c, children }) =>
  <text x={540} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" fill={c} stroke="#1E1E1E"
    strokeWidth={size * 0.17} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>{children}</text>;
export const KINGFISHER_COVER: { fn: ShotFn }[] = [{ fn: () => <Lit l="morning"><g>
  <g transform="translate(-150 -250) scale(1.18)"><Hook t={110} d={D[0]} /></g>
  <rect x={-400} y={230} width={1880} height={420} fill="#0E1A2A" opacity={0.4} />
  <CoverHead y={395} size={90} c="#FFFFFF">WHY DOES THIS TRAIN</CoverHead>
  <text x={540} y={570} fontFamily={fontFamily} fontWeight={700} fontSize={130} textAnchor="middle" fill="#FFFFFF" stroke="#1E1E1E"
    strokeWidth={22} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>HAVE A BEAK<tspan fill="#E0352B">?</tspan></text>
</g></Lit> }];
