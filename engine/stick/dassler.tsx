// Stickbelievable Short #14: Adi & Rudolf Dassler, the brothers who split one shoe company into Adidas and Puma (1924-1978).
// Playbook v1 (docs/stickbelievable/shorts-playbook.md): frame 1 = one readable close-up (the shoe + two angry faces), the
// caption's first big word is the object ("SHOE"), a second hook at the 1948 split, pick-a-side ending (Adidas or Puma).
// Colour code that runs through every shot: Adi / Adidas / north bank = BLUE, Rudolf / Puma / south bank = RED.
import React from "react";
import { CheckCtx, INK, Kit, Pose } from "./char";
import { Glow, Light, Screen } from "./cine";
import { popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { cutOf, kk, lerp, Lit, ShotFn, ST } from "./benz";
import { HalfTimber } from "./benz-kit";
import { ADI_C, Bridge, CallUp, Cemetery, DarkRoom, Factory2, GoldMedal, Grave, Hammer, Last, Pennant, RiverValley, RUDI_C, Shoe, ShopFront,
  SplitSign, Stadium, Washroom, Workbench, Tx } from "./dassler-kit";
import type { Cam } from "./ShortVideo";

// ---------- cast (char v11) ----------
const V11 = { soft: true, body: "v11" as const, shoe: "#2A221E", cuffs: "#F4F0E6" };
// Adi (b. 1900): the quiet shoemaker: blue work shirt, leather apron, side-parted dark hair
export const ADI: Kit = { ...V11, shirt: "#3F6A9A", sleeve: "#3F6A9A", pants: "#3A3F48", apron: "#7A5034", hair: "side", hairC: "#2A2420" };
// Rudolf (b. 1898): the salesman: red-brown suit, dark tie, slicked hair
export const RUDI: Kit = { ...V11, coat: "suit", shirt: "#8A2E2A", sleeve: "#8A2E2A", pants: "#3A3030", tie: "#2A2A30", hair: "side", hairC: "#151210" };
const ADI_OLD: Kit = { ...V11, coat: "suit", shirt: "#2F4F7A", sleeve: "#2F4F7A", pants: "#2A3040", tie: "#C9D6E6", hair: "side", hairC: "#5A5450" };
const RUDI_OLD: Kit = { ...RUDI, hairC: "#4A4440" };
const RUDI_ARMY: Kit = { ...V11, shirt: "#5E604A", sleeve: "#5E604A", pants: "#4E5040", hat: "army", hair: "side", hairC: "#151210" };
// the wives: Käthe (Adi) in blue, Friedl (Rudolf) in red
const KATHE: Kit = { ...V11, gown: "#3A5E8A", shirt: "#3A5E8A", sleeve: "#3A5E8A", hair: "bun", hairC: "#4A3022", lips: true, lashes: true };
const FRIEDL: Kit = { ...V11, gown: "#8E3A36", shirt: "#8E3A36", sleeve: "#8E3A36", hair: "curls", hairC: "#2A1E18", lips: true, lashes: true, pearls: true };
// Jesse Owens, Berlin 1936: white US vest, white shorts
const OWENS: Kit = { ...V11, skin: "#7A5038", shirt: "#F4F2EC", sleeve: "#7A5038", pants: "#F4F2EC", hair: "crew", hairC: "#14100C", cuffs: undefined };
const BUYER: Kit = { ...V11, coat: "suit", shirt: "#5A5A4A", sleeve: "#5A5A4A", pants: "#3A3A34", tie: "#6A2A2A", hat: "flat" };
// townspeople wear their side's colour
const TOWN_B: Kit[] = [
  { ...V11, shirt: ADI_C, sleeve: ADI_C, pants: "#3A3F48", hat: "flat" },
  { ...V11, gown: "#3A5E8A", shirt: "#3A5E8A", sleeve: "#3A5E8A", hair: "bun", hairC: "#6A4A2A", lips: true },
];
const TOWN_R: Kit[] = [
  { ...V11, shirt: RUDI_C, sleeve: RUDI_C, pants: "#3A3430", hat: "newsboy", hair: "crew" },
  { ...V11, gown: "#9A4A3A", shirt: "#9A4A3A", sleeve: "#9A4A3A", hat: "lady", lips: true, lashes: true },
];

const REST: Partial<Pose> = { armL: [14, 8], armR: [-16, -6] };
const CROSS: Partial<Pose> = { armL: [30, -100], armR: [-40, 100] };
const RUN: Partial<Pose> = { lean: 18, tilt: -4, hipY: -14, armL: [-60, 80], armR: [70, 72], legL: [-40, -80], legR: [62, -70] };
// ---------- moving limbs (owner 2026-12-13: "proper moving arms and legs, not a static character") ----------
// all motion comes from the frame number t (30 fps), so every render is identical
const sn = Math.sin, pos = (x: number) => Math.max(0, x);
// a walk cycle: legs swing in opposite phase, knees bend on the back swing, arms swing against the legs, the hip bobs
const walk = (t: number, ph = 0, sp = 0.21): Partial<Pose> => { const a = sn(t * sp + ph), c = Math.cos(t * sp + ph);
  return { lean: 5, hipY: -Math.abs(c) * 7, legL: [28 * a, -8 - 22 * pos(-a)], legR: [-28 * a, -8 - 22 * pos(a)], armL: [-30 * a, 18 + 6 * pos(a)], armR: [30 * a, 22 + 6 * pos(-a)] }; };
// a sprint: bigger strides, knees high, fists pumping
const run = (t: number, sp = 0.42): Partial<Pose> => { const a = sn(t * sp), c = Math.cos(t * sp);
  return { lean: 18, tilt: -4, hipY: -12 - Math.abs(c) * 10, legL: [58 * a, -30 - 55 * pos(-a)], legR: [-58 * a, -30 - 55 * pos(a)], armL: [-70 * a, 80], armR: [70 * a, 78] }; };
// tug of war: s = sin of the shared tug; dir +1 / -1 = which brother is winning this moment
const pull = (t: number, dir: number): Partial<Pose> => { const a = sn(t * 0.45) * dir;
  return { lean: -10 - 5 * a, tilt: -6 - 3 * a, hipY: 4 + 4 * Math.abs(a), armL: [55 - 8 * a, 70 + 8 * a], armR: [48 - 8 * a, 78 + 8 * a], legL: [-28 - 6 * a, -6 - 6 * pos(a)], legR: [22 + 4 * a, -4] }; };
// standing but alive: weight shifts from foot to foot, the free arms drift (base pose kept)
const idle = (t: number, ph = 0, base: Partial<Pose> = REST, amp = 1): Partial<Pose> => { const a = sn(t * 0.06 + ph), b = sn(t * 0.09 + ph * 2);
  const L = base.armL ?? [14, 8], R = base.armR ?? [-16, -6];
  return { ...base, lean: (base.lean ?? 0) + 2 * a * amp, legL: [-6 + 4 * a * amp, 2 - 3 * pos(a) * amp], legR: [6 + 4 * a * amp, -2 - 3 * pos(-a) * amp],
    armL: [L[0] + 6 * b * amp, L[1] + 8 * a * amp], armR: [R[0] - 6 * a * amp, R[1] + 8 * b * amp] }; };
// talking hands: the given arm moves in small beats while the person speaks
const talk = (t: number, ph = 0, base: [number, number] = [40, 60], amp = 1): [number, number] =>
  [base[0] + 14 * sn(t * 0.17 + ph) * amp + 8 * pos(sn(t * 0.41 + ph)) * amp, base[1] + 20 * sn(t * 0.23 + ph) * amp];
// arms crossed, with an impatient foot tap and the chest heaving
const crossTap = (t: number, ph = 0, tap = true): Partial<Pose> => ({ ...CROSS, lean: 2 * sn(t * 0.08 + ph), hipY: 2 * sn(t * 0.12 + ph),
  legL: [-6, 2], legR: [6 + (tap ? 6 * pos(sn(t * 0.5 + ph)) : 0), -2 - (tap ? 12 * pos(sn(t * 0.5 + ph)) : 0)] });
const Speed: React.FC<{ x: number; y: number; k: number; dir?: number }> = ({ x, y, k, dir = 1 }) => k <= 0 ? null : (
  <g opacity={k} stroke={INK} strokeWidth={7} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${x - dir * (60 + i * 20)} ${y - 60 + i * 60} H ${x - dir * (200 + i * 40)}`} />)}</g>
);
const Bg: React.FC<{ c: string }> = ({ c }) => <rect x={-300} y={-300} width={1700} height={2600} fill={c} />;
// the blue | red split behind a shot (river line down the middle)
const Split: React.FC<{ k?: number }> = ({ k = 1 }) => <g>
  <rect x={-300} y={-300} width={840} height={2600} fill="#C9D6E6" /><rect x={540} y={-300} width={860} height={2600} fill="#EAC9C2" />
  <rect x={540 - 30 * k} y={-300} width={60 * k} height={2600} fill="#5E8FA8" /><path d={`M${540 - 30 * k} -300 V 2300 M${540 + 30 * k} -300 V 2300`} stroke={INK} strokeWidth={6} />
</g>;

// 1. Two brothers tore one shoe company in half... | and their whole town took sides.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.56]);
  if (c === 0) { const tear = kk(u, 0.38, 0.5);
    return <Lit l="morning"><Split k={tear} /><Glow id="s1g" x={540} y={1450} r={520} color="#FFF2C8" op={0.45} />
      {ST({ t, x: 290, y: 2330, s: 2.05, id: "s1a", kit: ADI, expr: "furious", look: 8, pose: pull(t, 1), gr: "fist", gl: "fist", fx: tear > 0.2 ? ["vein"] : undefined })}
      {ST({ t, x: 790, y: 2330, s: 2.05, id: "s1r", kit: RUDI, flip: true, expr: "furious", look: 8, pose: pull(t, -1), gr: "fist", gl: "fist", fx: tear > 0.2 ? ["steam"] : undefined })}
      <Shoe x={540 - 14 * sn(t * 0.45) * (1 - tear)} y={1870} s={0.82} id="s1s" tear={tear} rot={Math.sin(t * 0.9) * 2 * (1 - tear)} /></Lit>; }
  const v = (u - 0.56) / 0.44;
  return <Lit l="morning"><RiverValley id="s1v" t={t} horizon={1150} />
    <HalfTimber x={-260} y={1250} w={420} id="s1h1" c="#DCE4EE" /><HalfTimber x={830} y={1250} w={420} id="s1h2" c="#F0D9D2" />
    <Pennant x={260} y={1300} s={0.7} text="ADI" c={ADI_C} t={t} /><Pennant x={820} y={1300} s={0.7} text="RUDI" c={RUDI_C} t={t} />
    {[0, 1, 2, 3].map((i) => { const blue = i % 2 === 0, k = kk(v, 0.05 + i * 0.1, 0.5 + i * 0.1);
      const x0 = 540 + (i - 1.5) * 60, x1 = blue ? 140 + i * 40 : 940 - (i - 1) * 50;
      return <g key={i}>{ST({ t, x: lerp(x0, x1, k), y: 2000 + (i % 2) * 120, s: 1.15, id: `s1t${i}`, kit: blue ? TOWN_B[Math.floor(i / 2)] : TOWN_R[Math.floor(i / 2)], flip: !blue,
        expr: k > 0.9 ? "angry" : "worried", look: blue ? -6 : 6, pose: k < 0.95 ? walk(t, i * 1.3) : crossTap(t, i) })}</g>; })}
    <Screen><Tag x={60} y={1780} k={kk(v, 0.05, 0.25)} text="HERZOGENAURACH, GERMANY" size={44} /></Screen></Lit>;
};
// 2. Germany, 1924. | Brothers Adi and Rudolf Dassler run a shoe workshop in their mother's house.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.27]);
  if (c === 0) return <Lit l="morning"><RiverValley id="s2v" t={t} horizon={1500} />
    <HalfTimber x={180} y={1820} w={720} id="s2h" lit={0.4} />
    {ST({ t, x: lerp(120, 420, u / 0.27), y: 2150, s: 1.0, id: "s2r", kit: RUDI, expr: "happy", look: 6, pose: walk(t), gr: "hold",
      hold: <g transform="translate(10 40) scale(0.18)"><Shoe x={0} y={0} s={1} id="s2hs" shadow={false} /></g> })}
    <Screen><Tag x={40} y={1640} k={kk(u, 0.04, 0.2)} text="GERMANY · 1924" size={50} /></Screen></Lit>;
  const v = (u - 0.27) / 0.73, hit = Math.abs(Math.sin(t * 0.55));
  return <Lit l="morning"><Washroom id="s2w" t={t} />
    {ST({ t, x: 280, y: 2060, s: 1.75, id: "s2a", kit: ADI, expr: "determined", look: 7, pose: { ...idle(t, 0.5, REST, 0.6), armL: [60 + 4 * sn(t * 0.55), 40], armR: [lerp(50, 100, hit), lerp(70, 30, hit)] }, gr: "hold",
      hold: <g transform="translate(0 -20) rotate(-90)"><Hammer s={0.9} /></g> })}
    {ST({ t, x: 830, y: 2060, s: 1.75, id: "s2b", kit: RUDI, flip: true, expr: "happy", look: 6, pose: { ...idle(t, 2), armL: talk(t, 1, [20, 30], 0.8), armR: [80 + 8 * sn(t * 0.2), 40 + 10 * sn(t * 0.27)] }, gr: "hold",
      hold: <g transform="translate(20 20) scale(0.3)"><Shoe x={0} y={0} s={1} id="s2bs" shadow={false} /></g> })}
    <Workbench top={1900} id="s2wb" />
    <Last x={520} y={1900} s={0.6} id="s2l" />
    <Screen><Tag x={60} y={1780} k={kk(v, 0.08, 0.22)} text="ADI + RUDOLF DASSLER" size={52} /><Tag x={60} y={1890} k={kk(v, 0.74, 0.86)} text="THEIR MOTHER'S HOUSE" size={46} /></Screen></Lit>;
};
// 3. Adi makes the shoes. | Rudolf sells them. | In 1936, Jesse Owens races to Olympic gold in them.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.2, 0.4]);
  if (c === 0) { const hit = Math.abs(Math.sin(t * 0.6));
    return <Lit l="morning"><Washroom id="s3w" t={t} />
      {ST({ t, x: 300, y: 2250, s: 2.4, id: "s3a", kit: ADI, expr: "determined", look: 8, pose: { ...idle(t, 0.3, REST, 0.6), armL: [70 + 4 * sn(t * 0.6), 30], armR: [lerp(50, 100, hit), lerp(70, 30, hit)] }, gr: "hold",
        hold: <g transform="translate(0 -20) rotate(-90)"><Hammer s={0.9} /></g> })}
      <Workbench top={2040} id="s3wb" /><Last x={680} y={2040} s={0.85} id="s3l" />
      <Screen><Tag x={60} y={1520} k={kk(u, 0.02, 0.12)} text="ADI: MAKES THEM" size={58} /></Screen></Lit>; }
  if (c === 1) { const v = (u - 0.2) / 0.2;
    return <Lit l="morning"><Bg c="#D8C8A8" /><HalfTimber x={-200} y={1500} w={600} id="s3h" /><HalfTimber x={560} y={1500} w={600} id="s3h2" c="#E9D2B8" />
      <rect x={-300} y={1500} width={1700} height={900} fill="#A89C88" />
      {ST({ t, x: 330, y: 2250, s: 1.9, id: "s3r", kit: RUDI, expr: "laugh", look: 6, pose: { ...idle(t, 1.2), armL: talk(t, 0, [30, 50], 1.2), armR: [lerp(40, 90, kk(v, 0, 0.5)) + 6 * sn(t * 0.3), 40 + 10 * sn(t * 0.3)] }, gr: "hold",
        hold: <g transform="translate(30 10) scale(0.36)"><Shoe x={0} y={0} s={1} id="s3rs" shadow={false} /></g> })}
      {ST({ t, x: 860, y: 2250, s: 1.75, id: "s3c", kit: BUYER, flip: true, expr: v > 0.5 ? "starry" : "calm", look: 5, pose: v > 0.5 ? { ...idle(t, 3), armL: [-120 + 10 * sn(t * 0.4), -30], armR: [120 - 10 * sn(t * 0.4), 30] } : idle(t, 3), fx: v > 0.5 ? ["sparkle"] : undefined })}
      <Screen><Tag x={60} y={1520} k={kk(v, 0.05, 0.3)} text="RUDOLF: SELLS THEM" size={58} /></Screen></Lit>; }
  const v = (u - 0.4) / 0.6, running = v < 0.62;
  if (running) { const q = v / 0.62;
    return <Lit l="noon"><Stadium id="s3s" t={t} pan={q * 300} />
      {ST({ t, x: lerp(120, 800, q), y: 2050, s: 1.7, id: "s3o", kit: OWENS, expr: "determined", look: 8, pose: run(t), gr: "fist", gl: "fist" })}
      <Speed x={lerp(120, 800, q) - 120} y={1650} k={0.9} />
      <Screen><Tag x={60} y={1520} k={kk(v, 0.02, 0.15)} text="BERLIN · 1936" size={58} /><Tag x={60} y={1640} k={kk(v, 0.32, 0.45)} text="JESSE OWENS" size={50} /></Screen></Lit>; }
  const q = (v - 0.62) / 0.38;
  return <Lit l="noon"><Bg c="#F2DFA8" /><Glow id="s3gg" x={540} y={1250} r={800} color="#FFE07A" op={0.7} />
    <Shoe x={540} y={1650} s={1.25} id="s3sh" rot={-8} />
    <GoldMedal x={560} y={1120} s={1.3 * popS(t, (0.4 + 0.6 * 0.62) * d + 2)} id="s3gm" rot={Math.sin(t * 0.2) * 6} />
    <Screen><Tag x={60} y={1850} k={kk(q, 0.1, 0.4)} text="OLYMPIC GOLD" size={64} /></Screen></Lit>;
};
// 4. Then the war. | Their wives fight, | and Rudolf thinks Adi got him sent to the army.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.45]);
  if (c === 0) { const v = u / 0.45, lean = kk(v, 0.3, 0.7);
    return <Lit l="night"><DarkRoom id="s4r" /><Glow id="s4g" x={540} y={900} r={600} color="#FFC870" op={0.35} />
      {ST({ t, x: lerp(200, 280, lean), y: 2250, s: 2.0, id: "s4k", kit: KATHE, expr: "furious", look: 8, pose: { ...idle(t, 0.7), lean: lean * 8 + 3 * sn(t * 0.6), armL: talk(t, 0.4, [30, 40], 1.4), armR: [90 + 10 * sn(t * 0.6), 20 - 18 * sn(t * 0.6)] }, gr: "point" })}
      {ST({ t, x: lerp(880, 800, lean), y: 2250, s: 2.0, id: "s4f", kit: FRIEDL, flip: true, expr: "furious", look: 8, pose: { ...idle(t, 2.1), lean: lean * 8 + 3 * sn(t * 0.5 + 1), armL: [30 + 6 * sn(t * 0.5), -100], armR: [-40 - 6 * sn(t * 0.5 + 1), 100] }, fx: ["steam"] })}
      <Screen><Tag x={60} y={1640} k={kk(v, 0.02, 0.15)} text="THE WAR" size={64} /></Screen></Lit>; }
  const v = (u - 0.45) / 0.55;
  return <Lit l="night"><DarkRoom id="s4b" />
    {ST({ t, x: 300, y: 2280, s: 2.1, id: "s4ra", kit: RUDI_ARMY, expr: v > 0.35 ? "furious" : "shocked", look: 8, pose: { ...idle(t, 0.2), armL: talk(t, 0.6, [40, 70], 1.3), armR: [80 + 6 * sn(t * 0.7), 50 + 8 * sn(t * 0.7)] }, gl: "fist", gr: "hold",
      hold: <g transform="translate(30 -30) rotate(-8)"><CallUp x={0} y={0} s={0.55} id="s4cu" /></g>, fx: v > 0.35 ? ["vein"] : undefined })}
    {ST({ t, x: 880, y: 2280, s: 1.7, id: "s4a", kit: ADI, flip: true, expr: "worried", look: 6, pose: idle(t, 1.7, { armL: [30, 80], armR: [-10, 60] }, 1.6), fx: ["sweat"] })}
    <Screen><Tag x={60} y={1520} k={kk(v, 0.2, 0.35)} text="DRAFTED · 1943" size={56} /><Tag x={60} y={1640} k={kk(v, 0.55, 0.7)} text={'"ADI DID THIS"'} size={52} /></Screen></Lit>;
};
// 5. In 1948, they split everything. | Rudolf starts Puma. | A year later, Adi starts Adidas.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.46, 0.71]);
  if (c === 0) { const v = u / 0.46, k = kk(v, 0.48, 0.68);
    return <Lit l="morning"><Split k={k} />
      <SplitSign x={540} y={1250} s={1.05} id="s5s" k={k} />
      {ST({ t, x: lerp(300, 180, k), y: 2300, s: 1.9, id: "s5a", kit: ADI_OLD, expr: "angry", look: -6, pose: k > 0.02 && k < 0.98 ? walk(t, 0, 0.3) : crossTap(t, 0) })}
      {ST({ t, x: lerp(780, 900, k), y: 2300, s: 1.9, id: "s5r", kit: RUDI_OLD, flip: true, expr: "angry", look: -6, pose: k > 0.02 && k < 0.98 ? walk(t, 2, 0.3) : crossTap(t, 1.5) })}
      <Screen><Tag x={60} y={1520} k={kk(v, 0.02, 0.15)} text="1948" size={72} /></Screen></Lit>; }
  if (c === 1) { const v = (u - 0.46) / 0.25;
    return <Lit l="morning"><Bg c="#EAC9C2" /><Glow id="s5rg" x={540} y={1200} r={700} color="#FFD0B0" op={0.5} />
      {ST({ t, x: 330, y: 2300, s: 2.2, id: "s5r2", kit: RUDI_OLD, expr: "smug", look: 8, pose: { ...idle(t, 0.4), armR: [110 + 8 * sn(t * 0.5), 30 - 12 * sn(t * 0.5)] }, gr: "point" })}
      <Screen><Stamp x={700} y={1560} s={popS(t, 0.62 * d)} text="PUMA" w={520} size={150} rot={-8} color={RUDI_C} /></Screen></Lit>; }
  const v = (u - 0.71) / 0.29;
  return <Lit l="morning"><Bg c="#C9D6E6" /><Glow id="s5ag" x={540} y={1200} r={700} color="#D8E8FF" op={0.5} />
    {ST({ t, x: 750, y: 2300, s: 2.2, id: "s5a2", kit: ADI_OLD, flip: true, expr: "determined", look: 8, pose: { ...idle(t, 1.1), armR: [110 + 8 * sn(t * 0.5), 30 - 12 * sn(t * 0.5)] }, gr: "point" })}
    <Screen><Tag x={60} y={1520} k={kk(v, 0.05, 0.2)} text="1949" size={64} />
      <Stamp x={380} y={1800} s={popS(t, 0.89 * d)} text="ADIDAS" w={620} size={140} rot={6} color={ADI_C} /></Screen></Lit>;
};
// 6. Their two factories face each other | across the river.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.7]);
  if (c === 0) return <Lit l="morning"><RiverValley id="s6v" t={t} horizon={1050} />
    <Factory2 x={250} y={1330} s={0.5} id="s6fp" name="PUMA" c={RUDI_C} t={t} />
    <Factory2 x={830} y={1330} s={0.5} id="s6fa" name="ADIDAS" c={ADI_C} t={t} flip />
    <Bridge x={540} y={1250} s={0.35} id="s6br" /></Lit>;
  return <Lit l="morning"><RiverValley id="s6v2" t={t} horizon={900} />
    {ST({ t, x: 250, y: 2300, s: 2.0, id: "s6r", kit: RUDI_OLD, expr: "angry", look: 8, pose: crossTap(t, 0) })}
    {ST({ t, x: 830, y: 2300, s: 2.0, id: "s6a", kit: ADI_OLD, flip: true, expr: "angry", look: 8, pose: crossTap(t, 2) })}
    <Screen><Tag x={60} y={1520} k={kk((u - 0.7) / 0.3, 0.1, 0.4)} text="THE RIVER AURACH" size={52} /></Screen></Lit>;
};
// 7. The whole town splits: separate bars, bakeries, football clubs. | People check your shoes | before they talk to you.
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.63, 0.76]);
  if (c === 0) { const v = u / 0.63;
    return <Lit l="morning"><Bg c="#BFD6E4" /><rect x={-300} y={1700} width={1700} height={700} fill="#A89C88" />
      <ShopFront x={-60} y={1700} w={540} id="s7a" name="BÄCKER" side={ADI_C} kind="bakery" />
      <ShopFront x={600} y={1700} w={540} id="s7b" name="BIERSTUBE" side={RUDI_C} kind="bar" />
      <Pennant x={60} y={2300} s={kk(v, 0.74, 0.86) * 0.9} text="ASV" c={ADI_C} t={t} /><Pennant x={1000} y={2300} s={kk(v, 0.78, 0.9) * 0.9} text="FC" c={RUDI_C} t={t} />
      {ST({ t, x: lerp(560, 260, kk(v, 0, 0.6)), y: 2280, s: 1.3, id: "s7t1", kit: TOWN_B[0], flip: true, expr: "calm", look: -6, pose: kk(v, 0, 0.6) < 0.98 ? walk(t, 0) : idle(t, 0) })}
      {ST({ t, x: lerp(520, 820, kk(v, 0, 0.6)), y: 2320, s: 1.3, id: "s7t2", kit: TOWN_R[1], expr: "calm", look: 6, pose: kk(v, 0, 0.6) < 0.98 ? walk(t, 1.6) : idle(t, 1.6) })}
      <Screen><Tag x={60} y={1520} k={kk(v, 0.02, 0.15)} text="A TOWN SPLIT IN TWO" size={50} /></Screen></Lit>; }
  if (c === 1) { const v = (u - 0.63) / 0.13, bend = kk(v, 0.1, 0.4);
    return <Lit l="morning"><Split />
      {ST({ t, x: 210, y: 2250, s: 2.1, id: "s7m1", kit: TOWN_B[0], expr: "sly", look: 4, pose: { ...idle(t, 0.4, REST, 0.7), tilt: 14 * bend, lean: 6 * bend } })}
      {ST({ t, x: 870, y: 2250, s: 2.1, id: "s7m2", kit: TOWN_R[0], flip: true, expr: "sly", look: 4, pose: { ...idle(t, 2.4, REST, 0.7), tilt: 14 * bend, lean: 6 * bend } })}
      <Screen><Tag x={60} y={1520} k={kk(v, 0.3, 0.55)} text="THE TOWN OF BENT NECKS" size={48} /></Screen></Lit>; }
  const v = (u - 0.76) / 0.24;
  return <Lit l="morning"><Split /><rect x={-300} y={1700} width={1700} height={700} fill="#A89C88" />
    <Shoe x={lerp(120, 260, kk(v, 0, 0.5))} y={1750} s={0.95} id="s7sa" trim={ADI_C} spikes={false} />
    <Shoe x={lerp(960, 820, kk(v, 0, 0.5))} y={1750} s={0.95} id="s7sr" trim={RUDI_C} spikes={false} flip /></Lit>;
};
// 8. The brothers never make up. | They're even buried at opposite ends of the same cemetery.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.37]);
  if (c === 0) return <Lit l="dusk"><Split />
    {ST({ t, x: 320, y: 2300, s: 2.1, id: "s8a", kit: ADI_OLD, flip: true, expr: "sad", look: -4, pose: crossTap(t, 0, false) })}
    {ST({ t, x: 760, y: 2300, s: 2.1, id: "s8r", kit: RUDI_OLD, expr: "sad", look: -4, pose: crossTap(t, 1.9, false) })}
    <Screen><Tag x={60} y={1520} k={kk(u / 0.36, 0.1, 0.3)} text="NEVER MADE UP" size={60} /></Screen></Lit>;
  const v = (u - 0.37) / 0.63;
  return <Lit l="dusk"><Cemetery id="s8c" t={t} pan={v * 200} />
    <Grave x={lerp(170, 130, v)} y={1900} s={0.95} id="s8g1" name="RUDOLF" years="1898 – 1974" c={RUDI_C} />
    <Grave x={lerp(910, 950, v)} y={1900} s={0.95} id="s8g2" name="ADOLF" years="1900 – 1978" c={ADI_C} />
    <path d={`M${lerp(330, 290, v)} 1960 H ${lerp(750, 790, v)}`} stroke="#F4EEE0" strokeWidth={6} strokeDasharray="20 16" opacity={kk(v, 0.3, 0.5)} />
    <Screen><Tag x={60} y={1640} k={kk(v, 0.35, 0.55)} text="OPPOSITE ENDS" size={60} /></Screen></Lit>;
};
// 9. So which side of the river are you on: | Adidas... | or Puma?
const S9: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning"><Split />
    {ST({ t, x: 270, y: 2150, s: 1.8, id: "s9a", kit: ADI, expr: u > 0.45 ? "happy" : "calm", look: 4, pose: u > 0.45 ? { ...idle(t, 0.3), armR: [-150 + 12 * sn(t * 0.4), -30 + 16 * sn(t * 0.4)] } : idle(t, 0.3), gr: u > 0.45 ? "point" : undefined })}
    {ST({ t, x: 810, y: 2150, s: 1.8, id: "s9r", kit: RUDI, flip: true, expr: u > 0.63 ? "sly" : "calm", look: 4, pose: u > 0.63 ? { ...idle(t, 2.2), armR: [-150 + 12 * sn(t * 0.4 + 1), -30 + 16 * sn(t * 0.4 + 1)] } : idle(t, 2.2), gr: u > 0.63 ? "point" : undefined })}
    <Screen><Tag x={60} y={1860} k={kk(u, 0.45, 0.53)} text="ADIDAS" size={60} /><Tag x={700} y={1860} k={kk(u, 0.63, 0.71)} text="PUMA" size={60} />
      <Burst x={540} y={790} s={popS(t, 0.06 * d) * 0.8} text="WHICH SIDE?" size={90} /></Screen></Lit>;
};

// ---------- design check (not in the video) ----------
const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <Bg c="#E9E2D2" />
    {[ADI, RUDI, ADI_OLD, RUDI_OLD].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 760, s: 0.95, id: `dl${i}`, kit: k, expr: ["happy", "laugh", "determined", "smug"][i], pose: REST })}</g>)}
    {[RUDI_ARMY, KATHE, FRIEDL, OWENS].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 1300, s: 0.85, id: `dm${i}`, kit: k, expr: "calm", pose: i === 3 ? RUN : REST })}</g>)}
    <Shoe x={180} y={1560} s={0.45} id="ds1" /><Shoe x={560} y={1560} s={0.45} id="ds2" tear={0.6} /><Shoe x={900} y={1560} s={0.45} id="ds3" trim={ADI_C} spikes={false} flip />
    <SplitSign x={540} y={1750} s={0.5} id="dss" k={0.3} />
    <GoldMedal x={140} y={2000} s={0.6} id="dgm" /><Grave x={360} y={2080} s={0.4} id="dg" name="ADOLF" years="1900 – 1978" c={ADI_C} />
    <Pennant x={560} y={2100} s={0.4} text="FC" c={RUDI_C} /><CallUp x={860} y={1990} s={0.4} id="dcu" />
    <Tx x={540} y={2200} size={30} w={700}>char v11 + dassler kit</Tx>
  </CheckCtx.Provider></Lit>
);

export const DASSLER_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "day" }, { fn: S2, light: "interior" }, { fn: S3, light: "interior" }, { fn: S4, light: "night" }, { fn: S5, light: "day" },
  { fn: S6, light: "day" }, { fn: S7, light: "day" }, { fn: S8, light: "sunset" }, { fn: S9, light: "day" },
  { fn: LINEUP, light: "day" },
];

// cameras: [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut (estimates until the voice arrives). No hits in the first 3 s.
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr, whips, hits });
export const DASSLER_CAMS: Cam[] = [
  C([[0, 540, 1700, 1.12, 0], [0.55, 540, 1720, 1.2, 0], [0.56, 540, 1500, 1.0, 0], [1, 540, 1550, 1.06, 0]], [0.56]),
  C([[0, 520, 1450, 1.0, 0], [0.26, 560, 1450, 1.06, 0], [0.27, 540, 1450, 1.0, 0], [1, 560, 1450, 1.08, 0]], [0.27], [0.33]),
  C([[0, 560, 1450, 1.0, 0], [0.19, 560, 1450, 1.08, 0], [0.2, 540, 1450, 1.0, 0], [0.39, 560, 1450, 1.06, 0], [0.4, 520, 1450, 1.0, 0], [0.76, 600, 1450, 1.05, 0], [0.77, 540, 1350, 1.0, 0], [1, 540, 1350, 1.1, 0]], [0.2, 0.4, 0.77], [0.27, 0.83]),
  C([[0, 540, 1450, 1.0, 0], [0.44, 540, 1450, 1.08, 0], [0.45, 540, 1450, 1.0, 0], [1, 520, 1450, 1.1, 0]], [0.45], [0.13, 0.6]),
  C([[0, 540, 1400, 1.0, 0], [0.45, 540, 1400, 1.06, 0], [0.46, 540, 1450, 1.0, 0], [0.7, 540, 1450, 1.06, 0], [0.71, 540, 1450, 1.0, 0], [1, 540, 1450, 1.06, 0]], [0.46, 0.71], [0.26, 0.62, 0.89]),
  C([[0, 540, 1250, 1.0, 0], [0.69, 540, 1250, 1.1, 0], [0.7, 540, 1450, 1.0, 0], [1, 540, 1450, 1.08, 0]], [0.7]),
  C([[0, 540, 1450, 1.0, 0], [0.62, 540, 1450, 1.06, 0], [0.63, 540, 1450, 1.0, 0], [0.75, 540, 1450, 1.08, 0], [0.76, 540, 1600, 1.0, 0], [1, 540, 1600, 1.12, 0]], [0.63, 0.76], [0.5, 0.74]),
  C([[0, 540, 1450, 1.0, 0], [0.36, 540, 1450, 1.06, 0], [0.37, 540, 1500, 1.0, 0], [1, 540, 1550, 1.04, 0]], [0.37], [0.11]),
  C([[0, 540, 1350, 1.0, 0], [1, 540, 1350, 1.08, 0]], [0], [0.46, 0.64]),
];
export const DASSLER_KEYS: string[][] = [
  ["shoe", "half", "town", "sides"], ["1924", "adi", "rudolf", "house"], ["makes", "sells", "1936", "owens", "gold"], ["war", "wives", "army"],
  ["1948", "split", "puma", "adidas"], ["factories", "river"], ["town", "bars", "bakeries", "football", "shoes"], ["never", "buried", "opposite"], ["side", "adidas", "puma"],
];
