// Stickbelievable Short #17: Roy Sullivan, the Shenandoah park ranger struck by lightning seven times (1942-1977).
// First Short on the 60-fps smoothness engine (playbook 4b): spring moves (spr / mixS / act), a world that never stops
// (rain, rolling clouds, swaying pines, flickering bolts, flames, ripples), a strike tally that grows 1..7, and a seamless
// loop: the last line ("And the clouds always found him") runs into the cold open's lead-in, right before strike seven.
import React from "react";
import { HatArt, INK, Kit } from "./char";
import { Light, Lyr, Rain, Screen } from "./cine";
import { popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { cutOf, kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, hurry, idle, mixS, REST, spr, talk, walk } from "./motion";
import { Car, carPt } from "./cars";
import { SteamRise } from "./fx";
import { Tx } from "./saccharin-kit";
import type { Pose } from "./char";
import type { Cam } from "./ShortVideo";
import { Bear, Bolt, Branch, Cabin, FAR, Flash, FireTower, Ground, HairFire, NEAR, Pine, Pool, Ridges, Road, Rod, Tally, Trout, WaterCan } from "./sullivan-kit";

type PP = Partial<Pose>;
const sn = Math.sin;
// ---------- cast (char v11 body + face v12): NPS-style grey shirt, green trousers, campaign hat ----------
const V = { soft: true, body: "v11" as const, face: "v12" as const, shoe: "#2A221E", cuffs: "#F4F0E6" };
const ROY: Kit = { ...V, shirt: "#A3A08A", sleeve: "#A3A08A", pants: "#3E5A3A", tie: "#3E4A34", hat: "ranger", hair: "side", hairC: "#4A3424" };
const ROY_BARE: Kit = { ...ROY, hat: undefined };
const BOSS: Kit = { ...ROY, stache: true, glasses: true, hairC: "#8A8A8A", tie: "#5A2A2A" };
const MAN: Kit = { ...V, shirt: "#6A7E9A", sleeve: "#6A7E9A", pants: "#3E4452", hair: "crew", hairC: "#2A1E16" };
const WOMAN: Kit = { ...V, shirt: "#B5654A", sleeve: "#B5654A", pants: "#4A3E52", hair: "bun", hairC: "#5A3A22", lips: true, lashes: true };

// head-top of a stick figure (for hair fires, bolts, flying hats): hip -> torso (lean) -> head (lean + tilt)
const headTop = (x: number, y: number, s: number, p: PP, flip = false): [number, number] => {
  const D = Math.PI / 180, L = (p.lean ?? 0) * D, H = ((p.lean ?? 0) + (p.tilt ?? 0)) * D, f = flip ? -1 : 1;
  const hx = Math.sin(L) * 112 + Math.sin(H) * 140, hy = -(152 + (p.hipY ?? 0)) - Math.cos(L) * 112 - Math.cos(H) * 140;
  return [x + f * hx * s, y + hy * s];
};
// the campaign hat knocked off by a strike: flies up and spins, falls with gravity (q = units since the strike)
const FlyHat: React.FC<{ x: number; y: number; s: number; q: number; dir?: number }> = ({ x, y, s, q, dir = -1 }) => {
  if (q < 0) return null; const k = q / 30;
  return <g transform={`translate(${x + dir * 260 * k * s} ${y - (620 * k - 900 * k * k) * s}) rotate(${dir * 420 * k}) scale(${s})`}><HatArt hat="ranger" lamp={0} id="fh" /></g>;
};
// strike timing: fire k rises fast after the strike, then holds, then dies at `out`
const fireK = (t: number, at: number, out = 1e9) => (t < at ? 0 : Math.min(1, (t - at) / 4)) * (1 - kk(t, out, out + 14));
const Bubble: React.FC<{ x: number; y: number; k: number; text: string; size?: number; tail?: number }> = ({ x, y, k, text, size = 48, tail = -1 }) => {
  if (k <= 0) return null; const w = text.length * size * 0.62 + 60, h = size * 1.7;
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${-w / 2} ${-h / 2} H ${w / 2} Q ${w / 2 + 20} ${-h / 2} ${w / 2 + 20} 0 Q ${w / 2 + 20} ${h / 2} ${w / 2} ${h / 2} H ${tail * 30 + 20} L ${tail * 70} ${h / 2 + 50} L ${tail * 30 - 20} ${h / 2} H ${-w / 2} Q ${-w / 2 - 20} ${h / 2} ${-w / 2 - 20} 0 Q ${-w / 2 - 20} ${-h / 2} ${-w / 2} ${-h / 2} Z`}
      fill="#FFFDF6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <Tx x={0} y={size * 0.36} size={size} w={w} c={INK}>{text}</Tx>
  </g>;
};
// thunder shakes nothing but the light: a dim storm grade when no strike is on
const Storm: React.FC<{ t: number; n?: number; op?: number }> = ({ t, n = 90, op = 0.5 }) => <Screen><Rain t={t * 1.3} n={n} op={op} /></Screen>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: Lightning just set this man's hair on fire. | For the seventh time.
// The strike lands 0.1 s in. Negative t (the loop lead-in from shot 13) = Roy fishing in the storm, before the strike.
const S1_AT = 3;
const FISH: PP = { lean: 4, armL: [62, -18], armR: [74, -34] };
const SHOCK: PP = { lean: -10, tilt: -8, hipY: 10, armL: [150, 30], armR: [-150, -30], legL: [-18, 8], legR: [20, -8] };
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, X = 400, Y = 1720, s = 1.2, q = t - S1_AT;
  const pose = { ...act(idle(t, 0.4, FISH, 0.7), { ...SHOCK, armL: [150 + 10 * sn(t * 0.5), 30], armR: [-150 - 10 * sn(t * 0.6), -30] }, t, S1_AT, 0.05), legL: [-6, 2] as [number, number], legR: [6, -2] as [number, number] };
  const top = headTop(X, Y, s, pose), fk = fireK(t, S1_AT);
  const tallyN = u < 0.55 ? 0 : Math.min(7, 1 + Math.floor((u - 0.55) / 0.025));
  return <Lit l="night">
    <Ridges id="s1r" t={t} hz={1300} storm={1} />
    <Lyr id="s1p" z={0.4}><Pool id="s1pool" t={t} y={1460} /><Pine x={1010} y={1480} s={0.9} t={t} wind={1.2} c="#24402E" /></Lyr>
    <Lyr id="s1m" z={0}>
      <Ground id="s1g" y={1700} storm={1} />
      {ST({ t, x: X, y: Y, s, id: "s1roy", kit: q < 0 ? ROY : ROY_BARE, expr: q < 0 ? "calm" : "shocked", look: q < 0 ? 5 : 2, pose, fx: q > 6 ? ["dizzy"] : undefined,
        hold: <Rod len={330} ang={58} bend={q < 0 ? 0.1 : 0.6 + 0.2 * sn(t * 0.6)} lx={520} ly={-60} t={t} /> })}
      <HairFire x={top[0]} y={top[1] + 30} s={s} t={t} k={fk} id="s1hf" />
      <FlyHat x={top[0]} y={top[1]} s={s} q={q} />
      <Bolt x0={620} y0={-300} x1={top[0]} y1={top[1]} q={q} seed={7} />
    </Lyr>
    <Storm t={t} />
    <Flash q={q} />
    <Screen><Tally n={tallyN} pop={tallyN === 7 ? 1 + 0.4 * (1 - spr(t, (0.55 + 6 * 0.025) * d)) : 1} op={kk(u, 0.5, 0.56)} />
      <Burst x={740} y={1060} s={popS(t, 0.72 * d) * 0.5} text="STRIKE #7" size={100} /></Screen>
  </Lit>;
};
// 2. Roy Sullivan, park ranger, | Virginia.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, stop = 0.36 * d, x = 120 + 380 * Math.min(1, spr(t, 0) * 0.15 + kk(u, 0, 0.36) * 0.85);
  const pose = mixS(walk(t, 0, 0.21), act(idle(t, 0.2), { ...idle(t, 0.2), armR: [168, 40], tilt: -4 }, t, 0.42 * d), t, stop);
  return <Lit l="morning">
    <Ridges id="s2r" t={t} hz={1250} storm={0} />
    <Lyr id="s2p" z={0.5}>{[-120, 160, 760, 1080].map((px, i) => <Pine key={i} x={px} y={1600} s={0.9 + rnd(i) * 0.3} t={t} wind={0.4} ph={i} />)}</Lyr>
    <Lyr id="s2m" z={0}><Ground id="s2g" y={1700} />
      <g transform="translate(860 1700)"><rect x={-12} y={-260} width={24} height={260} fill="#6A4A2E" stroke={INK} strokeWidth={4} /><rect x={180 - 380} y={-330} width={340} height={130} rx={10} fill="#6A4A2E" stroke={INK} strokeWidth={5} />
        <Tx x={-30} y={-280} size={30} w={320} c="#F2E2B8">SHENANDOAH</Tx><Tx x={-30} y={-236} size={24} w={320} c="#F2E2B8">NATIONAL PARK</Tx></g>
      {ST({ t, x, y: 1720, s: 1.3, id: "s2roy", kit: ROY, expr: u > 0.4 ? "happy" : "calm", look: 6, pose })}</Lyr>
    <Screen><Tag x={60} y={1600} k={kk(u, 0.04, 0.2)} text="ROY SULLIVAN · PARK RANGER" size={44} /><Tag x={60} y={1700} k={kk(u, 0.6, 0.72)} text="VIRGINIA" size={44} /></Screen>
  </Lit>;
};
// 3. 1942: he runs from a burning fire tower. | Zap. His leg.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, zap = 0.67 * d, q = t - zap, run = kk(u, 0.26, 0.66), x = 470 + 300 * run, burn = kk(u, 0.12, 0.45);
  const pose = q < 0 ? (u < 0.26 ? idle(t, 0.3, { armL: [60, 60], armR: [-30, 50] }) : hurry(t)) : act(hurry(t), { lean: 16, tilt: 10, armL: [60, 70], armR: [40, 80], legL: [-10, 4], legR: [40, -70], hipY: 30 * Math.abs(sn(t * 0.3)) }, t, zap, 0.05);
  return <Lit l="night">
    <Ridges id="s3r" t={t} hz={1280} storm={1} />
    <Lyr id="s3m" z={0}><Ground id="s3g" y={1700} storm={1} />
      <FireTower x={300} y={1700} s={0.95} t={t} burn={burn} id="s3ft" />
      <Bolt x0={360} y0={-300} x1={300} y1={940} q={t - 0.1 * d} seed={3} /><Bolt x0={160} y0={-300} x1={300} y1={940} q={t - 0.24 * d} seed={5} w={0.8} />
      {ST({ t, x, y: 1720, s: 1.0, id: "s3roy", kit: ROY, expr: q > 0 ? "shocked" : u > 0.26 ? "scared" : "worried", look: 6, flip: false, pose, fx: q > 0 ? ["sweat"] : undefined })}
      <Bolt x0={x + 200} y0={-300} x1={x + 30} y1={1660} q={q} seed={11} />
      {q > 2 && <SteamRise x={x + 30} y={1640} t={t} amt={1 - kk(q, 10, 60)} h={260} w={40} n={6} color="#6A6A70" id="s3sm" />}</Lyr>
    <Storm t={t} />
    <Flash q={t - 0.1 * d} max={0.4} /><Flash q={q} />
    <Screen><Tag x={60} y={1600} k={kk(u, 0.02, 0.14)} text="1942" size={70} /><Tally n={q < 0 ? 0 : 1} pop={1 + 0.5 * (1 - spr(t, zap))} op={kk(u, 0.6, 0.66)} /></Screen>
  </Lit>;
};
// 4. 1969: through his truck window. | His eyebrows burn off.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.62]), zap = 0.35 * d, q = t - zap, cx = 560, cy = 1640, cs = 1.0;
  if (c === 0) {
    const head = carPt(cx, cy, cs, 70, -152);
    return <Lit l="night">
      <Ridges id="s4r" t={t} hz={1300} storm={0.9} />
      <Lyr id="s4p" z={0.5}>{Array.from({ length: 9 }).map((_, i) => { const px = ((i * 300 - t * 9) % 2700 + 2700) % 2700 - 700; return <Pine key={i} x={px} y={1560} s={1.1} t={t} wind={1} ph={i} c="#24402E" />; })}</Lyr>
      <Lyr id="s4m" z={0}><Road y={1640} t={t} v={16} />
        <Bolt x0={900} y0={-300} x1={980} y1={1200} q={t - 0.27 * d} seed={2} w={0.8} />
        <Car x={cx} y={cy} s={cs} id="s4tr" kind="truck38" part="back" t={t} moving />
        {ST({ t, x: head[0], y: head[1] + 164, s: 0.6, id: "s4roy", kit: ROY, expr: q > 0 ? "shocked" : "calm", look: 6, pose: { ...REST, hipY: -60, armL: [70, 40], armR: [76, 34] } })}
        <Car x={cx} y={cy} s={cs} id="s4tr" kind="truck38" part="front" t={t} moving dist={t * 16} lights />
        <Bolt x0={980} y0={1200} x1={head[0] + 20} y1={head[1]} q={q} seed={9} w={0.7} /></Lyr>
      <Storm t={t} />
      <Flash q={t - 0.27 * d} max={0.4} /><Flash q={q} />
      <Screen><Tag x={60} y={1600} k={kk(u, 0.02, 0.14)} text="1969" size={70} /><Tally n={q < 0 ? 1 : 2} pop={1 + 0.5 * (1 - spr(t, zap))} /></Screen>
    </Lit>;
  }
  // close-up in the cab: two little smoke puffs where the eyebrows were
  const x = 540, y = 2000, s = 2.3, hc = y - 334 * s;
  return <Lit l="night">
    <rect x={-700} y={-700} width={2500} height={3400} fill="#1E2430" />
    <Lyr id="s4c" z={0}>
      {ST({ t, x, y, s, id: "s4roy2", kit: ROY, expr: "shocked", look: 0, pose: idle(t, 0.5, { armL: [20, 10], armR: [-20, -10] }, 0.6), fx: ["dizzy"] })}
      <path d="M-200 300 H 1300 V 460 H -200 Z M-200 460 V 2400 H 140 V 460 Z M940 460 V 2400 H 1300 V 460 Z" fill="#4A5A3A" stroke={INK} strokeWidth={8} />
      {[-1, 1].map((sd) => <SteamRise key={sd} x={x + sd * 30 * s + 8} y={hc - 26 * s} t={t} amt={1} h={300} w={34} n={6} color="#B8B8C0" speed={0.03} id={`s4eb${sd}`} />)}
    </Lyr>
    <Screen><Stamp x={540} y={1500} s={popS(t, (0.62 + 0.38 * 0.35) * d)} text="EYEBROWS: GONE" w={760} size={76} rot={-5} /><Tally n={2} /></Screen>
  </Lit>;
};
// 5. 1970: his shoulder. | 1972: his hair catches fire.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.42]);
  if (c === 0) {
    const zap = 0.2 * d, q = t - zap, X = 560;
    const pose = act(idle(t, 0.1, { armL: [40, 30], armR: [-10, 40] }), { lean: 12, tilt: 8, armL: [130, 100], armR: [-40, 60], hipY: -6 }, t, zap + 2, 0.05);
    return <Lit l="morning">
      <Ridges id="s5r" t={t} hz={1250} storm={0.6} />
      <Lyr id="s5h" z={0.6}><Cabin x={260} y={1600} s={0.9} /><g transform="translate(900 1640)"><rect x={-10} y={-720} width={20} height={720} fill="#6A4A2E" stroke={INK} strokeWidth={4} />
        <path d="M-90 -680 H 90" stroke="#6A4A2E" strokeWidth={14} /><rect x={-60} y={-650} width={50} height={80} rx={8} fill="#7A8288" stroke={INK} strokeWidth={4} /></g></Lyr>
      <Lyr id="s5m" z={0}><Ground id="s5g" y={1700} storm={0.5} />
        <Bolt x0={1000} y0={-300} x1={865} y1={1000} q={q} seed={4} w={0.8} />
        <Bolt x0={850} y0={1020} x1={X + 40} y1={1720 - 290 * 1.2} q={q - 1.5} seed={6} w={0.5} />
        {ST({ t, x: X, y: 1720, s: 1.2, id: "s5roy", kit: ROY, expr: q > 1 ? "shocked" : "calm", look: 6, pose, fx: q > 1 ? ["sweat"] : undefined })}
        {q > 3 && <SteamRise x={X + 40} y={1720 - 300 * 1.2} t={t} amt={1 - kk(q, 20, 60)} h={260} w={40} n={6} color="#6A6A70" id="s5sm" />}</Lyr>
      <Flash q={q} />
      <Screen><Tag x={60} y={1600} k={kk(u, 0.02, 0.14)} text="1970" size={70} /><Tally n={q < 0 ? 2 : 3} pop={1 + 0.5 * (1 - spr(t, zap))} /></Screen>
    </Lit>;
  }
  // inside the ranger station: a flash at the window, his hair catches, he flaps at it
  const zap = 0.75 * d, q = t - zap, X = 560, s = 1.35;
  const base: PP = idle(t, 0.7, { armL: [40, 60], armR: [-20, 40] });
  const pose = q < 0 ? base : act(base, { lean: -6, tilt: -10, armL: [170 + 14 * sn(t * 0.9), 30], armR: [-170 - 14 * sn(t * 0.8), -30], hipY: 8 * Math.abs(sn(t * 0.4)) }, t, zap, 0.05);
  const top = headTop(X, 1760, s, pose);
  return <Lit l="inside">
    <rect x={-700} y={-700} width={2500} height={3400} fill="#7A5A3E" />
    {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M-700 ${-200 + i * 80} H 1800`} stroke="#5E4430" strokeWidth={8} />)}
    <Lyr id="s5w" z={1.2}><rect x={640} y={640} width={360} height={420} fill={q > 0 && q < 8 ? "#F4F8FF" : "#3A4456"} stroke={INK} strokeWidth={10} />
      <path d="M820 640 V 1060 M640 850 H 1000" stroke={INK} strokeWidth={8} /><Bolt x0={900} y0={600} x1={760} y1={1060} q={q} seed={8} w={0.4} /></Lyr>
    <Lyr id="s5i" z={0}><rect x={-700} y={1700} width={2500} height={900} fill="#5A4030" />
      <rect x={60} y={1380} width={420} height={40} fill="#6A4A2E" stroke={INK} strokeWidth={5} /><rect x={90} y={1420} width={30} height={290} fill="#5A3E26" /><rect x={420} y={1420} width={30} height={290} fill="#5A3E26" />
      <g transform="translate(-60 1040)"><rect x={0} y={0} width={360} height={80} rx={8} fill="#6A4A2E" stroke={INK} strokeWidth={5} /><Tx x={180} y={52} size={34} w={340} c="#F2E2B8">RANGER STATION</Tx></g>
      {ST({ t, x: X, y: 1760, s, id: "s5roy2", kit: ROY_BARE, expr: q > 0 ? "scared" : "calm", look: 4, pose })}
      <HairFire x={top[0]} y={top[1] + 30} s={s} t={t} k={fireK(t, zap)} id="s5hf" /></Lyr>
    <Flash q={q} max={0.5} />
    <Screen><Tag x={60} y={1600} k={kk(u, 0.43, 0.52)} text="1972" size={70} /><Tally n={q < 0 ? 3 : 4} pop={1 + 0.5 * (1 - spr(t, zap))} /></Screen>
  </Lit>;
};
// 6. So he starts carrying a can of water.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, lift = 0.5 * d, x = 200 + 230 * kk(u, 0, 0.45);
  const carry: PP = { ...walk(t, 0, 0.22), armR: [40, 20] };
  const pose = mixS(carry, act(idle(t, 0.3), { ...idle(t, 0.3), armR: [150, 30], lean: -4 }, t, lift), t, 0.45 * d);
  return <Lit l="morning">
    <Ridges id="s6r" t={t} hz={1250} storm={0.35} />
    <Lyr id="s6p" z={0.5}>{[-60, 1060].map((px, i) => <Pine key={i} x={px} y={1600} s={1} t={t} wind={0.6} ph={i} />)}</Lyr>
    <Lyr id="s6m" z={0}><Ground id="s6g" y={1700} storm={0.3} />
      <Car x={860} y={1720} s={0.85} id="s6tr" kind="truck38" t={t} />
      {ST({ t, x, y: 1720, s: 1.3, id: "s6roy", kit: ROY, expr: u > 0.5 ? "smug" : "determined", look: 6, pose, hold: <g transform="translate(0 70)"><WaterCan s={1.1} /></g> })}</Lyr>
    <Screen><Stamp x={560} y={1180} s={popS(t, 0.66 * d)} text="JUST IN CASE" w={640} size={80} rot={-6} color="#2E5A8A" /><Tally n={4} /></Screen>
  </Lit>;
};
// 7. 1973: a storm cloud seems to follow him. | He drives away, | steps out...
const BigCloud: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-160, 20, 120], [-60, -40, 150], [80, -30, 140], [190, 30, 110], [10, 50, 130]].map(([cx, cy, r], i) => <circle key={i} cx={cx + 6 * sn(t * 0.05 + i)} cy={cy + 4 * sn(t * 0.07 + i)} r={r} fill={i % 2 ? "#3A4050" : "#2E3444"} />)}
    <path d="M-240 80 Q 0 130 260 80" stroke="#1E222C" strokeWidth={30} opacity={0.5} fill="none" />
    {Array.from({ length: 14 }).map((_, i) => { const k = (t * 0.08 + rnd(i)) % 1, rx = -220 + rnd(i * 3) * 440; return <line key={i} x1={rx} y1={90 + k * 500} x2={rx + 8} y2={140 + k * 500} stroke="#AFC4DA" strokeWidth={4} opacity={0.6 * (1 - k)} />; })}
  </g>
);
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.62, 0.86]), cx = 560, cy = 1640;
  if (c < 2) {
    const fast = c === 1, v = fast ? 30 : 12, head = carPt(cx, cy, 1.0, 70, -152), lag = fast ? 260 + 80 * kk(u, 0.62, 0.86) : 160 - 60 * kk(u, 0.2, 0.58);
    return <Lit l="morning">
      <Ridges id="s7r" t={t} hz={1300} storm={0.45} />
      <Lyr id="s7c" z={1.2}><BigCloud x={cx - lag} y={420} s={1.1} t={t} /></Lyr>
      <Lyr id="s7p" z={0.5}>{Array.from({ length: 9 }).map((_, i) => { const px = ((i * 300 - t * v * 0.6) % 2700 + 2700) % 2700 - 700; return <Pine key={i} x={px} y={1560} s={1.05} t={t} wind={0.8} ph={i} />; })}</Lyr>
      <Lyr id="s7m" z={0}><Road y={1640} t={t} v={v} />
        <Car x={cx} y={cy} s={1.0} id="s7tr" kind="truck38" part="back" t={t} moving />
        {ST({ t, x: head[0], y: head[1] + 164, s: 0.6, id: "s7roy", kit: ROY, expr: fast ? "scared" : "worried", look: fast ? -6 : 6, pose: { ...REST, hipY: -60, armL: [70, 40], armR: [76, 34] } })}
        <Car x={cx} y={cy} s={1.0} id="s7tr" kind="truck38" part="front" t={t} moving dist={t * v} />
        {fast && Array.from({ length: 8 }).map((_, i) => <line key={i} x1={cx - 400 - rnd(i) * 200} y1={1380 + i * 30} x2={cx - 250 - rnd(i) * 200} y2={1380 + i * 30} stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />)}</Lyr>
      <Screen><Tag x={60} y={1600} k={kk(u, 0.02, 0.14)} text="1973" size={70} /><Tally n={4} /></Screen>
    </Lit>;
  }
  // parked; he steps out and looks up: the cloud is right there
  const v = (u - 0.86) / 0.14, X = 300 + 120 * kk(v, 0, 0.6);
  return <Lit l="morning">
    <Ridges id="s7r2" t={t} hz={1300} storm={0.6} />
    <Lyr id="s7c2" z={1.2}><BigCloud x={lerp(-200, 380, kk(v, 0, 1))} y={360} s={1.2} t={t} /></Lyr>
    <Lyr id="s7m2" z={0}><Ground id="s7g" y={1700} storm={0.5} /><Car x={700} y={1720} s={0.9} id="s7tr2" kind="truck38" t={t} />
      {ST({ t, x: X, y: 1720, s: 1.2, id: "s7roy2", kit: ROY, expr: "smug", look: 6, pose: mixS(walk(t, 0, 0.22), { ...idle(t), tilt: -14 }, t, (0.86 + 0.14 * 0.6) * d) })}</Lyr>
    <Screen><Tally n={4} /></Screen>
  </Lit>;
};
// 8. Zap. Hair on fire. | He pours the water over his head.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, zap = 1, q = t - zap, X = 420, s = 1.25, pourAt = 0.5 * d, out = 0.72 * d;
  const panic: PP = { lean: -6, tilt: -8, armL: [170 + 12 * sn(t * 0.9), 30], armR: [-160 - 12 * sn(t * 0.8), -30], hipY: 8 * Math.abs(sn(t * 0.45)), legL: [-20 + 12 * sn(t * 0.45), 8], legR: [20 - 12 * sn(t * 0.45), -8] };
  const pourP: PP = { ...idle(t, 0.2), lean: 4, tilt: 6, armR: [168, 26], armL: [30, 40] };
  const pose = act(act(idle(t, 0.2, { tilt: -14 }), panic, t, zap, 0.05), pourP, t, pourAt - 6, 0.1);
  const top = headTop(X, 1720, s, pose), pour = kk(t, pourAt, pourAt + 8);
  return <Lit l="morning">
    <Ridges id="s8r" t={t} hz={1300} storm={0.75} />
    <Lyr id="s8c" z={1.2}><BigCloud x={380} y={360} s={1.2} t={t} /></Lyr>
    <Lyr id="s8m" z={0}><Ground id="s8g" y={1700} storm={0.6} /><Car x={820} y={1720} s={0.9} id="s8tr" kind="truck38" t={t} />
      {ST({ t, x: X, y: 1720, s, id: "s8roy", kit: ROY_BARE, expr: u > 0.75 ? "smug" : "scared", look: 4, pose, fx: u > 0.75 ? ["dizzy"] : ["sweat"],
        hold: t > pourAt - 6 ? <g transform="translate(0 -6)"><WaterCan s={1} pour={pour} t={t} /></g> : undefined })}
      <HairFire x={top[0]} y={top[1] + 30} s={s} t={t} k={fireK(t, zap, out)} id="s8hf" />
      {pour > 0.5 && <g>{Array.from({ length: 16 }).map((_, i) => { const k = (t * 0.1 + i / 16) % 1; return <circle key={i} cx={top[0] - 50 + rnd(i) * 100} cy={top[1] - 60 + k * 420} r={6} fill="#8EC8F0" stroke="#3E7AAA" strokeWidth={2} opacity={(1 - k) * (1 - kk(t, out + 10, out + 30))} />; })}</g>}
      <SteamRise x={top[0]} y={top[1]} t={t} amt={kk(t, out - 4, out + 4) * (1 - kk(u, 0.92, 1))} h={420} w={70} n={9} color="#F4F4F4" speed={0.02} id="s8st" />
      <FlyHat x={top[0]} y={top[1]} s={s} q={q} dir={1} />
      <Bolt x0={520} y0={-300} x1={top[0]} y1={top[1]} q={q} seed={13} /></Lyr>
    <Storm t={t} n={60} op={0.35} />
    <Flash q={q} />
    <Screen><Tally n={5} pop={1 + 0.5 * (1 - spr(t, zap))} /></Screen>
  </Lit>;
};
// 9. 1976: another cloud. | His ankle.
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, zap = 0.7 * d, q = t - zap, X = 480, s = 1.2;
  const hop: PP = { lean: 14, tilt: 8, legR: [50, -100], legL: [-4, 4], armL: [70, 70], armR: [60, 80], hipY: 26 * Math.abs(sn(t * 0.35)) };
  const pose = q < 0 ? { ...walk(t, 0, 0.21), tilt: u > 0.4 ? -12 : 0 } : act(walk(t, 0, 0.21), hop, t, zap, 0.04);
  const v = q < 0 ? 10 : 10 * (1 - spr(t, zap));
  const scroll = t * 10 - (q > 0 ? (q * 10 - 10 * ((q / 30) - (1 - Math.exp(-q / 6)) * 0.2)) : 0);
  return <Lit l="morning">
    <Ridges id="s9r" t={t} hz={1280} storm={0.7} />
    <Lyr id="s9c" z={1.2}><BigCloud x={lerp(-300, X, kk(u, 0.25, 0.6))} y={400} s={1.1} t={t} /></Lyr>
    <Lyr id="s9p" z={0.5}>{Array.from({ length: 9 }).map((_, i) => { const px = ((i * 300 - scroll * 0.6) % 2700 + 2700) % 2700 - 700; return <Pine key={i} x={px} y={1580} s={1} t={t} wind={0.9} ph={i} />; })}</Lyr>
    <Lyr id="s9m" z={0}><Ground id="s9g" y={1700} storm={0.6} />
      {Array.from({ length: 14 }).map((_, i) => { const px = ((i * 170 - scroll) % 2380 + 2380) % 2380 - 700; return <ellipse key={i} cx={px} cy={1760 + (i % 3) * 30} rx={30} ry={10} fill="#8A7A5A" opacity={0.6} />; })}
      {ST({ t, x: X, y: 1720, s, id: "s9roy", kit: ROY, expr: q > 0 ? "shocked" : u > 0.42 ? "worried" : "calm", look: 6, pose, fx: q > 0 ? ["sweat"] : undefined })}
      <Bolt x0={X} y0={460} x1={X + 40} y1={1700} q={q} seed={17} w={0.8} />
      {q > 2 && <SteamRise x={X + 40} y={1690} t={t} amt={1} h={240} w={40} n={6} color="#6A6A70" id="s9sm" />}</Lyr>
    <Storm t={t} n={50} op={0.3} />
    <Flash q={q} />
    <Screen><Tag x={60} y={1600} k={kk(u, 0.02, 0.14)} text="1976" size={70} /><Tally n={q < 0 ? 5 : 6} pop={1 + 0.5 * (1 - spr(t, zap))} />{v < 0 && null}</Screen>
  </Lit>;
};
// 10. 1977: he's fishing. Number seven. | And a bear tries to steal his trout.
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, zap = 0.39 * d, q = t - zap, X = 300, s = 1.05;
  const pose = q < 0 ? idle(t, 0.4, FISH, 0.7) : act(idle(t, 0.4, FISH, 0.7), { ...FISH, lean: -6, tilt: -6, armL: [80, -10], armR: [96, -40] }, t, zap, 0.05);
  const top = headTop(X, 1720, s, pose);
  const bx = lerp(1300, 720, kk(u, 0.56, 0.8)), rear = kk(u, 0.78, 0.9), reach = kk(u, 0.82, 0.92), walking = u > 0.56 && u < 0.8 ? 1 : 0.15;
  const fishX = lerp(720, 660, reach), fishY = lerp(1600, 1470, kk(u, 0.5, 0.6));
  return <Lit l="night">
    <Ridges id="s10r" t={t} hz={1280} storm={0.9} />
    <Lyr id="s10p" z={0.4}><Pool id="s10pool" t={t} y={1520} /></Lyr>
    <Lyr id="s10m" z={0}>
      <path d="M-700 1700 Q 0 1680 560 1700 Q 900 1720 1800 1690 V 2600 H -700 Z" fill="#4E6A46" stroke={INK} strokeWidth={5} />
      {ST({ t, x: X, y: 1720, s, id: "s10roy", kit: q < 0 ? ROY : ROY_BARE, expr: u > 0.62 ? "angry" : q > 0 ? "shocked" : "calm", look: 6, pose,
        hold: <Rod len={330} ang={58} bend={u > 0.5 ? 0.7 : 0.15} lx={(fishX - X) / s - 30} ly={(fishY - 1720) / s + 160} t={t} /> })}
      <Trout x={fishX} y={fishY} s={0.8} t={t} rot={80} />
      <Bear x={bx} y={1720} s={0.9} t={t} walk={walking} rear={rear} reach={reach} flip id="s10bear" />
      <HairFire x={top[0]} y={top[1] + 30} s={s} t={t} k={fireK(t, zap) * (1 - 0.6 * kk(u, 0.6, 0.8))} id="s10hf" />
      <FlyHat x={top[0]} y={top[1]} s={s} q={q} />
      <Bolt x0={500} y0={-300} x1={top[0]} y1={top[1]} q={q} seed={19} /></Lyr>
    <Storm t={t} n={70} op={0.4} />
    <Flash q={q} />
    <Screen><Tag x={60} y={1600} k={kk(u, 0.02, 0.14)} text="1977" size={70} /><Tally n={q < 0 ? 6 : 7} pop={1 + 0.5 * (1 - spr(t, zap))} /></Screen>
  </Lit>;
};
// 11. He whacks the bear with a branch.
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, hit = 0.3 * d, X = 360, s = 1.15;
  const back: PP = { lean: -10, tilt: -6, armR: [-150, -40], armL: [-120, -30], legL: [-20, 6], legR: [22, -6] };
  const swing: PP = { lean: 22, tilt: 6, armR: [110, 10], armL: [100, 20], legL: [-26, 6], legR: [30, -10] };
  const pose = act(act(idle(t, 0.4), back, t, 0, 0), swing, t, hit - 4, 0.12);
  const top = headTop(X, 1720, s, pose), daze = kk(t, hit, hit + 3), flee = kk(u, 0.55, 1);
  return <Lit l="night">
    <Ridges id="s11r" t={t} hz={1280} storm={0.8} />
    <Lyr id="s11p" z={0.4}><Pool id="s11pool" t={t} y={1520} /></Lyr>
    <Lyr id="s11m" z={0}><path d="M-700 1700 Q 0 1680 560 1700 Q 900 1720 1800 1690 V 2600 H -700 Z" fill="#4E6A46" stroke={INK} strokeWidth={5} />
      <Bear x={lerp(720, 1500, flee)} y={1720} s={0.9} t={t} walk={flee > 0 ? 1.2 : 0} rear={1 - kk(t, hit, hit + 8)} reach={1 - daze} daze={daze * (1 - flee)} flip={flee <= 0} id="s11bear" />
      {u < 0.32 ? <Trout x={680} y={1460} s={0.8} t={t} rot={80} /> : <Trout x={lerp(680, 600, kk(u, 0.32, 0.42))} y={lerp(1460, 1730, kk(u, 0.32, 0.42))} s={0.8} t={t} rot={lerp(80, 180, kk(u, 0.32, 0.42))} />}
      {ST({ t, x: X, y: 1720, s, id: "s11roy", kit: ROY_BARE, expr: "furious", look: 6, pose, hold: <Branch s={1} rot={lerp(-70, 80, spr(t, hit - 4))} /> })}
      <HairFire x={top[0]} y={top[1] + 30} s={s} t={t} k={0.35} id="s11hf" /></Lyr>
    <Storm t={t} n={60} op={0.35} />
    <Screen><Burst x={700} y={1180} s={popS(t, hit) * 0.55 * (1 - kk(u, 0.7, 0.85))} text="WHACK!" size={120} />
      <Tag x={60} y={1600} k={kk(u, 0.5, 0.66)} text="HIS 22ND BEAR, HE SAID" size={44} /><Tally n={7} /></Screen>
  </Lit>;
};
// 12. People avoided him in storms. | Even his boss.
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, scat = 0.2 * d, bossGo = 0.8 * d, say = 0.6 * d;
  const ppl = [[150, MAN, -1], [900, WOMAN, 1]] as const;
  return <Lit l="morning">
    <Ridges id="s12r" t={t} hz={1250} storm={0.55} />
    <Lyr id="s12h" z={0.6}><Cabin x={540} y={1600} s={0.95} sign="RANGER STATION" lit={0.4} /></Lyr>
    <Lyr id="s12m" z={0}><Ground id="s12g" y={1700} storm={0.4} />
      {ppl.map(([px, kit, dir], i) => { const go = spr(t, scat + i * 3), x = px + dir * 420 * kk(t, scat, scat + 40);
        return <g key={i}>{ST({ t, x, y: 1720 + i * 10, s: 1.0, id: `s12p${i}`, kit, flip: dir < 0, expr: go > 0.3 ? "scared" : "calm", look: dir * 6, pose: go > 0.3 ? hurry(t, i) : idle(t, i) })}</g>; })}
      {(() => { const bx = 760 + 520 * kk(t, bossGo, bossGo + 30), walking = t > bossGo;
        return ST({ t, x: bx, y: 1740, s: 1.15, id: "s12boss", kit: BOSS, flip: !walking, expr: walking ? "worried" : "calm", look: walking ? 6 : -6, pose: walking ? hurry(t, 0.5) : idle(t, 0.5, { armL: [20, 60], armR: [-10, 50] }) }); })()}
      {ST({ t, x: 420, y: 1740, s: 1.2, id: "s12roy", kit: ROY, expr: u > 0.5 ? "sad" : "happy", look: 6, pose: u > 0.5 ? act(idle(t), { ...idle(t), armL: [70, -120], armR: [-70, 120], tilt: 8 }, t, 0.78 * d) : { ...idle(t), armR: talk(t, 0.2, [-100, 40], 0.8) } })}</Lyr>
    <Flash q={t - 0.18 * d} max={0.35} />
    <Screen><Bubble x={760} y={1110} k={spr(t, say) * (1 - kk(u, 0.9, 0.96))} text="SEE YOU LATER!" size={46} tail={-1} /><Tally n={7} /></Screen>
  </Lit>;
};
// 13. Guinness says nobody's been hit more. | And the clouds always found him.  -> loops into shot 1
const LOOP_AT = 0.56;
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, out = 1 - kk(u, 0.62, 0.72);
  const extras = <Screen><Tally n={7} op={out} /></Screen>;
  if (u >= LOOP_AT) return <g><S1 t={t - d} d={144} />{extras}</g>;
  const show = spr(t, 0.06 * d);
  return <Lit l="morning">
    <Ridges id="s13r" t={t} hz={1250} storm={kk(u, 0.3, 0.56)} />
    <Lyr id="s13m" z={0}><Ground id="s13g" y={1700} storm={kk(u, 0.3, 0.56)} />
      {ST({ t, x: 380, y: 1720, s: 1.3, id: "s13roy", kit: ROY, expr: u > 0.45 ? "worried" : "smug", look: u > 0.45 ? -2 : 6, pose: act(idle(t), { ...idle(t), armR: [120, -60], armL: [100, -40] }, t, 0.04 * d) })}
      <g transform={`translate(${lerp(1200, 720, show)} ${1250}) rotate(${-6 + 4 * (1 - show)})`}>
        <rect x={-230} y={-300} width={460} height={560} rx={10} fill="#C9A24A" stroke={INK} strokeWidth={8} />
        <rect x={-200} y={-270} width={400} height={500} fill="#FBF6E6" stroke={INK} strokeWidth={4} />
        <Tx x={0} y={-200} size={40} w={380} c={INK}>WORLD RECORD</Tx>
        <Tx x={0} y={-140} size={26} w={380} c="#5A5A5A">STRUCK BY LIGHTNING</Tx>
        <Tx x={0} y={30} size={190} w={380} c="#C8402E">7</Tx>
        <Tx x={0} y={100} size={34} w={380} c={INK}>TIMES</Tx>
        <Tx x={0} y={180} size={26} w={380} c="#5A5A5A">ROY C. SULLIVAN</Tx></g></Lyr>
    {extras}</Lit>;
};

// ---------- design + motion check (not in the video) ----------
const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning">
    <rect x={-400} y={-400} width={1900} height={2800} fill="#E9E2D2" />
    {ST({ t, x: 200, y: 900, s: 1, id: "lroy", kit: ROY, expr: "happy", pose: idle(t) })}
    {ST({ t, x: 480, y: 900, s: 1, id: "lboss", kit: BOSS, expr: "calm", pose: idle(t, 1) })}
    {ST({ t, x: 760, y: 900, s: 1, id: "lman", kit: MAN, expr: "calm", pose: idle(t, 2) })}
    {ST({ t, x: 980, y: 900, s: 1, id: "lwom", kit: WOMAN, expr: "calm", pose: idle(t, 3) })}
    <Bear x={300} y={1400} s={0.8} t={t} walk={1} id="lb1" /><Bear x={800} y={1400} s={0.8} t={t} rear={1} reach={1} daze={1} flip id="lb2" />
    <FireTower x={250} y={2300} s={0.5} t={t} burn={1} id="lft" />
    <g transform="translate(600 2100)"><WaterCan s={2} pour={0.6} t={t} /></g>
    <Trout x={850} y={1900} s={1.4} t={t} />
    <Pine x={950} y={2300} s={0.8} t={t} wind={1} />
  </Lit>
);

export const SULLIVAN_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "snow" }, { fn: S2, light: "day" }, { fn: S3, light: "snow" }, { fn: S4, light: "snow" }, { fn: S5, light: "day" },
  { fn: S6, light: "day" }, { fn: S7, light: "day" }, { fn: S8, light: "snow" }, { fn: S9, light: "snow" }, { fn: S10, light: "snow" },
  { fn: S11, light: "snow" }, { fn: S12, light: "day" }, { fn: S13, light: "day" }, { fn: LINEUP, light: "day" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[], glide?: boolean): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, kr, whips, hits, glide } as Cam);
// look-at (x, y), zoom, roll; keys < 0.006 apart = a cut. Glide (bezier) on the 3 anchor shots: 2, 6, 13.
const S1K: K5 = [0, 430, 1300, 1.3, -2];
export const SULLIVAN_CAMS: Cam[] = [
  C([S1K, [0.5, 480, 1220, 1.12, 1], [1, 540, 1120, 1.0, 0]], [], [0.03, 0.7]),
  C([[0, 420, 1250, 1.05, 0], [1, 520, 1300, 1.2, 0]], [0], [0.42], true),
  C([[0, 420, 1150, 1.0, 0], [0.6, 640, 1250, 1.08, 0], [1, 760, 1380, 1.22, 1]], [0], [0.67]),
  C([[0, 600, 1350, 1.05, 0], [0.615, 640, 1300, 1.15, 0], [0.62, 540, 1180, 1.0, 0], [1, 540, 1150, 1.08, 0]], [0, 0.62], [0.35, 0.72]),
  C([[0, 600, 1250, 1.0, 0], [0.415, 620, 1280, 1.08, 0], [0.42, 560, 1250, 1.05, 0], [1, 560, 1200, 1.2, 0]], [0, 0.42], [0.2, 0.75]),
  C([[0, 420, 1300, 1.0, 0], [1, 520, 1300, 1.18, 0]], [0], [0.6], true),
  C([[0, 540, 1150, 1.0, 0], [0.615, 560, 1200, 1.08, 0], [0.62, 600, 1250, 1.1, 0], [0.855, 560, 1250, 1.16, 0], [0.86, 480, 1150, 1.0, 0], [1, 460, 1100, 1.06, 0]], [0, 0.62, 0.86], []),
  C([[0, 460, 1200, 1.1, -1], [0.45, 460, 1250, 1.2, 0], [1, 440, 1150, 1.3, 1]], [], [0.03, 0.5]),
  C([[0, 480, 1250, 1.0, 0], [0.6, 480, 1150, 1.05, 0], [1, 500, 1400, 1.2, 0]], [0], [0.7]),
  C([[0, 520, 1300, 1.0, 0], [0.38, 420, 1300, 1.12, 0], [0.62, 600, 1350, 1.0, 0], [1, 620, 1350, 1.08, 0]], [0], [0.39, 0.85]),
  C([[0, 540, 1350, 1.1, 0], [1, 560, 1380, 1.2, 0]], [0], [0.3]),
  C([[0, 540, 1250, 1.0, 0], [0.6, 620, 1280, 1.08, 0], [1, 480, 1300, 1.15, 0]], [0], [0.18, 0.68]),
  // ends EXACTLY on shot 1's first key, so the loop is invisible
  C([[0, 540, 1250, 1.0, 0], [0.555, 560, 1250, 1.1, 0], [0.56, 470, 1260, 1.22, -1], [1, ...S1K.slice(1)] as K5], [0], [0.4], true),
];
export const SULLIVAN_KEYS: string[][] = [
  ["lightning", "hair", "fire", "seventh"], ["roy", "sullivan", "ranger", "virginia"], ["burning", "tower", "zap", "leg"], ["truck", "window", "eyebrows"],
  ["shoulder", "hair", "fire"], ["can", "water"], ["storm", "cloud", "follow", "drives"], ["zap", "fire", "pours", "water"], ["another", "cloud", "ankle"],
  ["fishing", "seven", "bear", "trout"], ["whacks", "bear", "branch"], ["avoided", "boss"], ["guinness", "nobody's", "clouds", "found"],
];
