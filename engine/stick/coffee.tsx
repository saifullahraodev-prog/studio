// Stickbelievable Short #15: Stella Liebeck and the McDonald's hot coffee case (Albuquerque, 27 Feb 1992; verdict 18 Aug 1994).
// Owner brief 2026-12-13: cleaner faces (face v12: small mouths), smooth limbs (motion.tsx), smooth camera (cam.smooth),
// professional depth of field (every shot in Lyr depth layers: far = soft + hazy + slower parallax, subject = sharp,
// foreground = soft and faster), realistic props (coffee-kit.tsx, kit rules v3), true story with a pick-a-side ending.
import React from "react";
import { CheckCtx, INK, Kit } from "./char";
import { Glow, Light, Lyr, Rays, Screen } from "./cine";
import { popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { cutOf, kk, lerp, Lit, ShotFn, ST } from "./benz";
import { crossed, hurry, idle, mix, reach, REST, seated, smooth, talk, walk } from "./motion";
import { Bed, Bills, Car, CourtWall, Cup, Desert, DriveThru, Files, Gavel, Hospital, JudgeBench, JuryRail, Letter, LivingRoom, Mesas,
  Newscast, Spill, TV, Tx, COFFEE } from "./coffee-kit";
import type { Cam } from "./ShortVideo";

// ---------- cast (char v11 body + face v12; ordinary period clothes) ----------
const V = { soft: true, body: "v11" as const, face: "v12" as const, shoe: "#2A221E", cuffs: "#F4F0E6" };
// Stella Liebeck, 79: grey hair in a bun, glasses, lilac cardigan, grey sweatpants
export const STELLA: Kit = { ...V, shirt: "#8C7FA6", sleeve: "#8C7FA6", pants: "#8E8A84", hair: "bun", hairC: "#D9D5CE", glasses: true, lips: true, lashes: true, cuffs: undefined };
// her grandson Chris: blue shirt, jeans
const CHRIS: Kit = { ...V, shirt: "#3F6A8E", sleeve: "#3F6A8E", pants: "#36456A", hair: "crew", hairC: "#5A3E26" };
// her daughter Nancy
const NANCY: Kit = { ...V, shirt: "#6E9484", sleeve: "#6E9484", pants: "#4A4A52", hair: "curls", hairC: "#6A4A30", lips: true, lashes: true };
// her lawyer (navy suit), McDonald's lawyer (grey suit), the judge (black robe)
const LAWYER: Kit = { ...V, coat: "suit", shirt: "#2E3E5E", sleeve: "#2E3E5E", pants: "#2A3348", tie: "#8A2A2A", hair: "side", hairC: "#3A2E26" };
const MCLAW: Kit = { ...V, coat: "suit", shirt: "#5E6266", sleeve: "#5E6266", pants: "#45484C", tie: "#C9A24A", hair: "side", hairC: "#1E1A18", glasses: true };
const JUDGE: Kit = { ...V, gown: "#1E1E24", shirt: "#1E1E24", sleeve: "#1E1E24", hair: "side", hairC: "#8A8480", glasses: true };
const SERVER: Kit = { ...V, shirt: "#C9A24A", sleeve: "#C9A24A", pants: "#3A3A3A", hat: "cap", hair: "crew", hairC: "#2A1E16" };
const JURY: Kit[] = [
  { ...V, shirt: "#9A5A3A", sleeve: "#9A5A3A", pants: "#3A3A3A", hair: "side", hairC: "#2A2420" },
  { ...V, gown: "#5A7A9A", shirt: "#5A7A9A", sleeve: "#5A7A9A", hair: "bun", hairC: "#4A3022", lips: true, lashes: true },
  { ...V, shirt: "#6A7A4A", sleeve: "#6A7A4A", pants: "#3A3A3A", hair: "crew", hairC: "#1A1410", skin: "#8A5A3E" },
  { ...V, gown: "#8A4A6A", shirt: "#8A4A6A", sleeve: "#8A4A6A", hair: "curls", hairC: "#C9A060", lips: true, lashes: true },
  { ...V, shirt: "#E9E4DA", sleeve: "#E9E4DA", pants: "#4A4A52", hair: "bald", glasses: true },
];

const Bg: React.FC<{ c: string }> = ({ c }) => <rect x={-400} y={-400} width={1900} height={2800} fill={c} />;
const FAR = 2.4, MID = 1.1, NEAR = -0.7;

// 1. This coffee became America's most famous lawsuit... | and almost everyone got the story wrong.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.525]);
  if (c === 0) return <Lit l="morning">
    <Lyr id="s1f" z={FAR} haze="#E8D9C0"><Bg c="#E2CBA6" /><Glow id="s1g" x={760} y={900} r={700} color="#FFE7B8" op={0.6} />
      {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-100 + i * 200} cy={700 + rnd(i) * 400} r={60 + rnd(i * 3) * 50} fill="#FFF2D0" opacity={0.35} />)}</Lyr>
    <Lyr id="s1m" z={0.35}>{ST({ t, x: 390, y: 2250, s: 2.0, id: "s1st", kit: STELLA, expr: u > 0.3 ? "worried" : "calm", look: 7, pose: idle(t, 0.4, { armL: [40, 60], armR: [60, 50] }, 0.8) })}</Lyr>
    <Lyr id="s1c" z={0}><Cup x={700} y={1790} s={2.1} id="s1cup" t={t} /></Lyr>
  </Lit>;
  const v = (u - 0.525) / 0.475;
  return <Lit l="morning">
    <Lyr id="s1nf" z={FAR}><Bg c="#B9B2A4" /></Lyr>
    <Lyr id="s1n" z={0}>
      {[0, 1, 2].map((i) => { const k = smooth((v - i * 0.12) / 0.4);
        return <g key={i} transform={`translate(${lerp(540 + (i - 1) * 900, 540 + (i - 1) * 90, k)} ${1300 + i * 120}) rotate(${(i - 1) * 8 * (1 - k) + (i - 1) * 4})`}>
          <rect x={-330} y={-230} width={660} height={460} fill="#F1ECDF" stroke={INK} strokeWidth={6} />
          <Tx x={0} y={-160} size={30} w={700} c="#5A5048">{["THE DAILY NEWS · 1994", "EVENING POST", "NATIONAL HERALD"][i]}</Tx>
          <Tx x={0} y={-80} size={50} w={900}>{["MILLIONS FOR", "HOT COFFEE", "SPILLED COFFEE"][i]}</Tx>
          <Tx x={0} y={-20} size={50} w={900}>{["SPILLED COFFEE", "JACKPOT!", "= $2.9 MILLION"][i]}</Tx>
          {[0, 1, 2, 3].map((j) => <rect key={j} x={-290} y={30 + j * 40} width={580} height={14} fill="#9A9488" />)}</g>; })}</Lyr>
    <Screen><Stamp x={540} y={1650} s={popS(t, 0.86 * d)} text="THE TRUTH?" w={640} size={100} rot={-8} /></Screen>
  </Lit>;
};
// 2. New Mexico, 1992. | Seventy-nine-year-old Stella Liebeck buys coffee at a drive-through.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  if (c === 0) { const dist = u / 0.4 * 700;
    return <Lit l="morning">
      <Lyr id="s2f" z={FAR} haze="#F2E2C8"><Mesas id="s2m" /></Lyr>
      <Lyr id="s2d" z={0.6}><Desert id="s2ds" y={1300} /></Lyr>
      <Lyr id="s2c" z={0}><Car x={lerp(-100, 600, u / 0.4)} y={1620} s={0.95} id="s2car" part="back" />
        <Car x={lerp(-100, 600, u / 0.4)} y={1620} s={0.95} id="s2car" part="front" dist={dist} /></Lyr>
      <Screen><Tag x={60} y={1760} k={kk(u, 0.04, 0.2)} text="NEW MEXICO · 1992" size={56} /></Screen></Lit>; }
  const v = (u - 0.4) / 0.6, hand = smooth((v - 0.35) / 0.3);
  return <Lit l="morning">
    <Lyr id="s2w" z={MID}><DriveThru x={-160} y={1900} s={1.05} id="s2dt" t={t} /></Lyr>
    <Lyr id="s2sv" z={MID}>{ST({ t, x: 120, y: 1690, s: 0.9, id: "s2srv", kit: SERVER, expr: "happy", look: 5, pose: reach(t, hand, idle(t, 1), [80, 30]), gr: "hold",
      hold: hand > 0.5 && hand < 0.98 ? <g transform="translate(10 40) scale(0.35)"><Cup x={0} y={0} s={1} id="s2hc" t={t} steam={0.6} /></g> : undefined })}</Lyr>
    <Lyr id="s2o" z={0}>
      <Car x={760} y={2500} s={2.2} id="s2cr" part="back" />
      {ST({ t, x: 620, y: 2252, s: 1.0, id: "s2st", kit: STELLA, flip: true, expr: hand > 0.95 ? "happy" : "calm", look: 5, pose: reach(t, hand, seated(t, 0.2), [110, 20]), gr: "hold",
        hold: hand >= 0.98 ? <g transform="translate(16 46) scale(0.36)"><Cup x={0} y={0} s={1} id="s2hc2" t={t} steam={0.8} /></g> : undefined })}
      <Car x={760} y={2500} s={2.2} id="s2cr" part="front" /></Lyr>
    <Screen><Tag x={60} y={1520} k={kk(v, 0.05, 0.2)} text="STELLA LIEBECK, 79" size={56} /></Screen></Lit>;
};
// 3. Her grandson parks so she can add cream. | She holds the cup between her knees... | and it spills.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.43, 0.74]);
  if (c === 0) { const park = smooth(u / 0.3);
    return <Lit l="morning">
      <Lyr id="s3f" z={FAR} haze="#F2E2C8"><Mesas id="s3m" /></Lyr>
      <Lyr id="s3d" z={0.7}><Desert id="s3ds" y={1350} road={false} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-200 + i * 380} 1700 h 200`} stroke="#F4F0E6" strokeWidth={10} />)}</Lyr>
      <Lyr id="s3c" z={0}>
        <Car x={lerp(-200, 540, park)} y={2150} s={1.8} id="s3car" part="back" />
        {ST({ t, x: lerp(-200, 540, park) + 260, y: 1949, s: 0.82, id: "s3cr", kit: CHRIS, expr: "happy", look: 6, pose: seated(t, 1.2, { armL: [70, 30], armR: [74, 26] }) })}
        {ST({ t, x: lerp(-200, 540, park) - 120, y: 1949, s: 0.82, id: "s3sl", kit: STELLA, expr: "calm", look: 6, pose: seated(t, 0.3) })}
        <Car x={lerp(-200, 540, park)} y={2150} s={1.8} id="s3car" part="front" dist={park * 740} /></Lyr>
      <Screen><Tag x={60} y={1640} k={kk(u, 0.12, 0.28)} text="PARKED" size={60} /></Screen></Lit>; }
  if (c === 1) { const v = (u - 0.43) / 0.31, pull = smooth((v - 0.35) / 0.6);
    return <Lit l="morning">
      <Lyr id="s3if" z={FAR}><Bg c="#4A4440" /><rect x={-400} y={300} width={1900} height={700} fill="#CFE3EE" opacity={0.85} /><Mesas id="s3im" /></Lyr>
      <Lyr id="s3i" z={0}>
        {ST({ t, x: 520, y: 2216, s: 2.7, id: "s3s2", kit: STELLA, expr: pull > 0.5 ? "worried" : "determined", look: 4,
          pose: { ...seated(t, 0.5), armL: [28 + 6 * pull, 40 + 10 * Math.sin(t * 0.2)], armR: [34 + 14 * pull, 50 - 25 * pull] }, gr: "hold", gl: "hold" })}
        <Cup x={600} y={2080} s={1.0} id="s3cup" t={t} lid={pull > 0.92 ? 0 : 1} /></Lyr>
      <Lyr id="s3fg" z={NEAR}><rect x={-400} y={2230} width={1900} height={600} fill="#3A3634" /><path d="M-400 2240 H 1500" stroke="#5A5450" strokeWidth={16} /></Lyr>
      <Screen><Tag x={60} y={1520} k={kk(v, 0.1, 0.3)} text="NO CUP HOLDERS" size={54} /></Screen></Lit>; }
  const v = (u - 0.74) / 0.26, tip = smooth(v / 0.35);
  return <Lit l="morning">
    <Lyr id="s3xf" z={FAR}><Bg c="#4A4440" /><rect x={-400} y={300} width={1900} height={700} fill="#CFE3EE" opacity={0.85} /></Lyr>
    <Lyr id="s3x" z={0}>
      {ST({ t, x: 520, y: 2216, s: 2.7, id: "s3s3", kit: STELLA, expr: "shocked", look: 4, pose: mix(seated(t, 0.5), { armL: [-60, -40], armR: [-80, -30], hipY: -50 }, smooth(v / 0.3)), gr: "open", gl: "open", fx: ["sweat"] })}
      <Cup x={600} y={2080} s={1.0} id="s3cx" t={t} tip={tip} lid={0} steam={1} />
      <Spill x={660} y={1900} k={smooth((v - 0.15) / 0.4)} /></Lyr>
    <Lyr id="s3xg" z={NEAR}><rect x={-400} y={2230} width={1900} height={600} fill="#3A3634" /></Lyr>
  </Lit>;
};
// 4. Third-degree burns. | Eight days in hospital. | Skin grafts.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning">
    <Lyr id="s4f" z={FAR} haze="#E6EEF0"><Hospital id="s4h" t={t} /></Lyr>
    <Lyr id="s4m" z={0}>
      {ST({ t, x: 380, y: 2120, s: 1.7, id: "s4st", kit: STELLA, expr: "sad", look: 6, pose: { ...idle(t, 0.2, REST, 0.5), hipY: -40, armL: [40, 30], armR: [30, 40] } })}
      <Bed x={520} y={2160} s={1.0} id="s4bed" />
      {ST({ t, x: 860, y: 2260, s: 1.8, id: "s4n", kit: NANCY, flip: true, expr: "worried", look: 4, pose: idle(t, 2, { armL: [30, 60], armR: [20, 90] }) })}</Lyr>
    <Screen><Tag x={60} y={1400} k={kk(u, 0.03, 0.15)} text="3RD-DEGREE BURNS" size={54} /><Tag x={60} y={1510} k={kk(u, 0.33, 0.43)} text="8 DAYS IN HOSPITAL" size={54} />
      <Tag x={60} y={1620} k={kk(u, 0.74, 0.86)} text="SKIN GRAFTS" size={54} /></Screen></Lit>;
};
// 5. She asks McDonald's for twenty thousand dollars to cover her costs. | They offer eight hundred.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.67]);
  if (c === 0) { const v = u / 0.67;
    return <Lit l="morning">
      <Lyr id="s5f" z={FAR}><LivingRoom id="s5lr" t={t} /></Lyr>
      <Lyr id="s5m" z={0}>
        {ST({ t, x: 300, y: 2200, s: 1.9, id: "s5n", kit: NANCY, expr: "determined", look: 7, pose: { ...idle(t, 0.3), armR: talk(t, 0.2, [70, 40], 0.7) }, gr: "hold" })}
        {ST({ t, x: 800, y: 2200, s: 1.8, id: "s5s", kit: STELLA, flip: true, expr: "worried", look: 6, pose: idle(t, 1.4) })}
        <rect x={-400} y={1850} width={1900} height={60} fill="#7A5236" stroke={INK} strokeWidth={5} />
        <Bills x={420} y={1820} s={0.9} n={Math.round(lerp(1, 4, kk(v, 0.2, 0.6)))} />
        <Letter x={700} y={1640} s={0.55} id="s5l" rot={6} head="TO: McDONALD'S" k={kk(v, 0.3, 0.8)} big="$20,000" bigC="#2E5E3A" /></Lyr>
      <Screen><Tag x={60} y={1520} k={kk(v, 0.25, 0.4)} text="ASKED: $20,000" size={56} /></Screen></Lit>; }
  const v = (u - 0.67) / 0.33;
  return <Lit l="morning">
    <Lyr id="s5bf" z={FAR}><LivingRoom id="s5lr2" t={t} /></Lyr>
    <Lyr id="s5b" z={0}><Letter x={540} y={1450} s={1.6} id="s5r" rot={-3} head="RE: YOUR CLAIM" k={1} /></Lyr>
    <Screen><Stamp x={540} y={1250} s={popS(t, 0.78 * d)} text="OFFER: $800" w={700} size={110} rot={-10} /></Screen></Lit>;
};
// 6. In court, the jury learns of over seven hundred earlier coffee burn claims.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]), n = Math.round(lerp(2, 16, kk(u, 0.12, 0.38)));
  if (c === 0) return <Lit l="morning">
    <Lyr id="s6f" z={FAR} haze="#EDE4D0"><CourtWall id="s6w" /></Lyr>
    <Lyr id="s6m" z={0}>
      {ST({ t, x: 330, y: 2250, s: 1.9, id: "s6l", kit: LAWYER, expr: "determined", look: 7, pose: { ...idle(t, 0.5), armR: talk(t, 0.1, [80, 30], 1.1) }, gr: "point" })}
      <Files x={760} y={1900} s={1.0} n={n} id="s6fs" /></Lyr>
    <Lyr id="s6fg" z={NEAR}><JuryRail y={2150} id="s6jr" /></Lyr>
    <Screen><Tag x={60} y={1520} k={kk(u, 0.05, 0.2)} text="AUGUST 1994 · THE TRIAL" size={48} /></Screen></Lit>;
  const v = (u - 0.4) / 0.6;
  return <Lit l="morning">
    <Lyr id="s6bf" z={FAR}><CourtWall id="s6w2" /></Lyr>
    <Lyr id="s6b" z={0}>{JURY.slice(0, 3).map((k, i) => <g key={i}>{ST({ t, x: 200 + i * 340, y: 2150, s: 1.45, id: `s6j${i}`, kit: k, expr: v > 0.2 ? "shocked" : "calm", look: 3, pose: idle(t, i * 1.3) })}</g>)}</Lyr>
    <Lyr id="s6bg" z={NEAR}><JuryRail y={1980} id="s6jr2" /></Lyr>
    <Screen><Tag x={60} y={1520} k={kk(v, 0.02, 0.15)} text={`${Math.round(lerp(0, 700, kk(v, 0.02, 0.4)))}+ BURN CLAIMS`} size={60} /></Screen></Lit>;
};
// 7. They add two point seven million dollars in punishment: | two days of McDonald's coffee sales.
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.55]);
  if (c === 0) { const v = u / 0.55, stand = smooth(v / 0.3);
    return <Lit l="morning">
      <Lyr id="s7f" z={FAR}><CourtWall id="s7w" /></Lyr>
      <Lyr id="s7m" z={0}>
        {ST({ t, x: 540, y: lerp(2300, 2180, stand), s: 1.9, id: "s7fo", kit: JURY[4], expr: "determined", look: 5, pose: { ...idle(t, 0.4), armR: [lerp(-16, 60, stand), lerp(-6, 60, stand)] }, gr: "hold",
          hold: <g transform="translate(20 30) scale(0.35)"><Letter x={0} y={0} s={1} id="s7vd" head="VERDICT" k={1} /></g> })}
        {[0, 1].map((i) => <g key={i}>{ST({ t, x: i ? 930 : 150, y: 2280, s: 1.5, id: `s7j${i}`, kit: JURY[i + 1], flip: !!i, expr: "calm", look: 5, pose: idle(t, i * 2 + 0.7) })}</g>)}</Lyr>
      <Lyr id="s7g" z={NEAR}><JuryRail y={2120} id="s7jr" /></Lyr>
      <Screen><Tag x={60} y={1400} k={kk(v, 0.1, 0.25)} text="$2,700,000" size={80} /><Tag x={60} y={1530} k={kk(v, 0.6, 0.75)} text="IN PUNISHMENT" size={50} /></Screen></Lit>; }
  const v = (u - 0.55) / 0.45;
  return <Lit l="morning"><Bg c="#F2E6CC" /><Glow id="s7cg" x={540} y={1200} r={800} color="#FFE7B8" op={0.5} />
    <Lyr id="s7cups" z={0}>{Array.from({ length: 30 }).map((_, i) => { const row = Math.floor(i / 6), col = i % 6; if (i > 4 + kk(v, 0, 0.7) * 26) return null;
      return <Cup key={i} x={110 + col * 172 + (row % 2) * 40} y={1000 + row * 260} s={0.55} id={`s7c${i}`} t={t + i * 7} steam={0.5} />; })}</Lyr>
    <Screen><Tag x={60} y={1700} k={kk(v, 0.1, 0.3)} text="= 2 DAYS OF COFFEE SALES" size={50} /></Screen></Lit>;
};
// 8. The judge cuts it to six hundred forty thousand... | but the news still makes her a joke.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.5]);
  if (c === 0) { const v = u / 0.5, bang = kk(v, 0.55, 0.62), up = v < 0.55 ? smooth(v / 0.5) : 1 - bang;
    return <Lit l="morning">
      <Lyr id="s8f" z={FAR}><CourtWall id="s8w" /></Lyr>
      <Lyr id="s8m" z={0}>
        {ST({ t, x: 540, y: 1950, s: 1.75, id: "s8j", kit: JUDGE, expr: "determined", look: 4, pose: { ...idle(t, 0.2, REST, 0.5), armR: [lerp(40, 140, up), lerp(60, 20, up)] }, gr: "hold",
          hold: <g transform="translate(0 -10) rotate(-90)"><Gavel s={0.7} /></g> })}
        <JudgeBench x={540} y={2200} s={1.0} id="s8jb" /></Lyr>
      <Screen><Tag x={60} y={1500} k={kk(v, 0.05, 0.2)} text={v < 0.6 ? "$2,860,000" : "$640,000"} size={80} /></Screen></Lit>; }
  const v = (u - 0.5) / 0.5;
  return <Lit l="dusk">
    <Lyr id="s8lr" z={FAR}><LivingRoom id="s8l" t={t} /></Lyr>
    <Lyr id="s8tv" z={0}><TV x={560} y={1800} s={1.15} id="s8t" t={t}><Newscast line1="COFFEE LADY WINS BIG" line2="IS THIS A JOKE?" t={t} /></TV></Lyr>
    <Lyr id="s8st" z={NEAR}>{ST({ t, x: 180, y: 2500, s: 2.3, id: "s8s", kit: STELLA, flip: true, expr: "sad", look: 6, pose: idle(t, 0.6, { armL: [30, 50], armR: [20, 60] }) })}</Lyr>
    <Screen>{[0, 1, 2].map((i) => <Tx key={i} x={760 + i * 90} y={1100 - i * 70 - kk(v, 0.2, 1) * 60} size={56} w={900} c="#F2B705" rot={-10}>{v > 0.25 + i * 0.12 ? "HA!" : ""}</Tx>)}</Screen></Lit>;
};
// 9. So was Stella greedy... | or was she right?
const S9: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning">
    <Lyr id="s9f" z={FAR}><rect x={-400} y={-400} width={940} height={2800} fill="#E6D2C2" /><rect x={540} y={-400} width={960} height={2800} fill="#CFE0D6" />
      <path d="M540 -400 V 2400" stroke={INK} strokeWidth={8} /></Lyr>
    <Lyr id="s9m" z={0}>
      {ST({ t, x: 540, y: 2200, s: 2.0, id: "s9s", kit: STELLA, expr: u > 0.58 ? "determined" : "worried", look: u > 0.58 ? 7 : -7, pose: { ...idle(t, 0.3), armR: talk(t, 0.4, [60, 50], 0.6) }, gr: "hold",
        hold: <g transform="translate(16 46) scale(0.36)"><Cup x={0} y={0} s={1} id="s9c" t={t} /></g> })}</Lyr>
    <Screen><Tag x={60} y={1860} k={kk(u, 0.17, 0.27)} text="GREEDY?" size={64} /><Tag x={690} y={1860} k={kk(u, 0.58, 0.68)} text="RIGHT?" size={64} />
      <Burst x={540} y={1660} s={popS(t, 0.74 * d) * 0.75} text="YOU DECIDE" size={86} /></Screen></Lit>;
};

// ---------- design check (not in the video) ----------
const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <Bg c="#E9E2D2" />
    {[STELLA, CHRIS, NANCY, LAWYER].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 760, s: 0.95, id: `cl${i}`, kit: k, expr: ["happy", "laugh", "worried", "determined"][i], pose: idle(t, i) })}</g>)}
    {[MCLAW, JUDGE, SERVER, JURY[2]].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 1300, s: 0.85, id: `cm${i}`, kit: k, expr: ["smug", "calm", "happy", "shocked"][i], pose: i === 2 ? walk(t) : idle(t, i) })}</g>)}
    <Cup x={150} y={1700} s={0.7} id="ccup" t={t} /><Gavel s={0.6} /><Files x={420} y={1700} s={0.5} n={8} id="cf" /><Bills x={760} y={1650} s={0.5} n={3} />
    <Car x={540} y={2150} s={0.6} id="ccar" part="back" /><Car x={540} y={2150} s={0.6} id="ccar" part="front" />
    <Tx x={540} y={2220} size={30} w={700}>face v12 + coffee kit</Tx>
  </CheckCtx.Provider></Lit>
);
// faces check: every expression of face v12 (not in the video)
const FACES: ShotFn = ({ t }) => (
  <Lit l="morning"><Bg c="#EFE9DC" />
    {(["calm", "happy", "laugh", "shocked", "scared", "worried", "sad", "angry", "furious", "determined", "smug", "starry"] as const).map((e, i) =>
      <g key={e}>{ST({ t, x: 160 + (i % 4) * 250, y: 760 + Math.floor(i / 4) * 560, s: 1.0, id: `cf${i}`, kit: i % 2 ? STELLA : CHRIS, expr: e, pose: REST })}
        <Tx x={160 + (i % 4) * 250} y={800 + Math.floor(i / 4) * 560} size={30} w={700}>{e}</Tx></g>)}
  </Lit>
);

export const COFFEE_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "interior" }, { fn: S2, light: "day" }, { fn: S3, light: "day" }, { fn: S4, light: "day" }, { fn: S5, light: "lamp" },
  { fn: S6, light: "interior" }, { fn: S7, light: "interior" }, { fn: S8, light: "lamp" }, { fn: S9, light: "day" },
  { fn: LINEUP, light: "day" }, { fn: FACES, light: "day" },
];

// cameras (smooth mode): [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut (estimates until the voice arrives)
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[], foc?: [number, number][]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, kr, whips, hits, foc } as Cam);
export const COFFEE_CAMS: Cam[] = [
  C([[0, 560, 1500, 1.12, 0], [0.52, 580, 1480, 1.2, 0], [0.525, 540, 1450, 1.0, 0], [1, 540, 1450, 1.06, 0]], [0.525], [0.86], [[0, 0], [1, 0]]),
  C([[0, 520, 1350, 1.0, 0], [0.395, 600, 1350, 1.05, 0], [0.4, 560, 1550, 1.0, 0], [1, 620, 1600, 1.1, 0]], [0.4], [0.73]),
  C([[0, 540, 1500, 1.0, 0], [0.425, 560, 1500, 1.06, 0], [0.43, 540, 1600, 1.05, 0], [0.735, 560, 1650, 1.14, 0], [0.74, 540, 1600, 1.1, 0], [1, 560, 1650, 1.18, 0]], [0.43, 0.74], [0.81]),
  C([[0, 540, 1500, 1.0, 0], [1, 600, 1550, 1.12, 0]], [0], [0.35, 0.74]),
  C([[0, 520, 1500, 1.0, 0], [0.665, 560, 1500, 1.08, 0], [0.67, 540, 1400, 1.0, 0], [1, 540, 1400, 1.08, 0]], [0.67], [0.78]),
  C([[0, 520, 1500, 1.0, 0], [0.395, 600, 1500, 1.06, 0], [0.4, 540, 1550, 1.0, 0], [1, 540, 1550, 1.1, 0]], [0.4], [0.5]),
  C([[0, 540, 1500, 1.0, 0], [0.545, 540, 1450, 1.1, 0], [0.55, 540, 1350, 1.0, 0], [1, 540, 1350, 1.06, 0]], [0.55], [0.08, 0.4]),
  C([[0, 540, 1450, 1.0, 0], [0.495, 540, 1420, 1.08, 0], [0.5, 520, 1500, 1.0, 0], [1, 580, 1450, 1.12, 0]], [0.5], [0.3]),
  C([[0, 540, 1450, 1.0, 0], [1, 540, 1400, 1.08, 0]], [0], [0.19, 0.61]),
];
export const COFFEE_KEYS: string[][] = [
  ["coffee", "lawsuit", "wrong"], ["1992", "seventy", "stella", "drive"], ["parks", "cream", "knees", "spills"], ["third", "eight", "skin"],
  ["twenty", "thousand", "eight", "hundred"], ["court", "jury", "seven", "hundred"], ["two", "million", "punishment", "days"], ["six", "forty", "joke"], ["greedy", "right"],
];
