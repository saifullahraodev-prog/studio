// Stickbelievable Short #12: Constantin Fahlberg and saccharin (Ira Remsen's lab, Johns Hopkins, Baltimore, 1878).
// Rules from the 2026-12-10 Studio numbers (docs/stickbelievable-review-2026-12-09.md, section 6): frame 1 is a readable close-up
// (big face + one big object, warm colours), sentence 1 names the object and the twist, title = one person + one mistake,
// end on a side-taking question. First Short with char v10 + kit rules v2 (saccharin-kit.tsx).
import React from "react";
import { CheckCtx, INK, Kit, Pose } from "./char";
import { Glow, Light, Lyr, Rays, Screen } from "./cine";
import { popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { SteamRise } from "./fx";
import { cutOf, kk, lerp, Lit, ShotFn, SIT, ST } from "./benz";
import { Beaker, Bench, Bottle, Bunsen, Cafe, Candle, CoalTar, Cup, DiningRoom, Dish, Factory, Flask, Journal, LabWall, Letter, MoneyBag, Mug, Packet, Plate,
  Roll, SugarCubes, Table, Tx, Vial, Washstand, lw, Mat, RED, PAPERC } from "./saccharin-kit";
import type { Cam } from "./ShortVideo";

// ---------- cast (char v10) ----------
const V10 = { soft: true, body: "v10" as const, shoe: "#2A221E", cuffs: "#F4F0E6" };
// Fahlberg, ~28: shirt sleeves + dark waistcoat (coat "suit" draws the shirt front + tie on the waistcoat colour), big moustache
export const FAHL: Kit = { ...V10, coat: "suit", shirt: "#5A3E2E", sleeve: "#EDE6D6", pants: "#3E3A38", tie: "#7A2A2A", hair: "side", hairC: "#3A2A20", stache: true };
const FAHL_COAT: Kit = { ...FAHL, sleeve: "#4A4038", shirt: "#4A4038", frock: true, hat: "bowler" };
const FAHL_RICH: Kit = { ...FAHL, shirt: "#2E2A3A", sleeve: "#2E2A3A", pants: "#2E2A3A", frock: true, hat: "top", tie: "#C9A24A" };
// Remsen, ~32, the professor: dark frock coat, full beard + moustache, small glasses
export const REMSEN: Kit = { ...V10, coat: "suit", frock: true, shirt: "#2E3340", sleeve: "#2E3340", pants: "#2E3340", tie: "#1E1E1E", hair: "side", hairC: "#4A3A2E", beard: "#5A4636", stache: true, glasses: true };
const MODERN: Kit = { ...V10, shirt: "#3A6A9A", sleeve: "#3A6A9A", pants: "#2E3440", cuffs: undefined, hair: "curls", hairC: "#2A1E1A" };

const REST: Partial<Pose> = { armL: [14, 8], armR: [-16, -6] };
const TOMOUTH: Partial<Pose> = { armL: [-16, -6], armR: [70, 100] };   // near hand comes up in front of the mouth (not over the face)
const SHOWS: Partial<Pose> = { armL: [-16, -6], armR: [40, 110] };     // holds something up beside the face
const Big: React.FC<{ k: number; x?: number; y: number; children: React.ReactNode }> = ({ k, x = 540, y, children }) => <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{children}</g>;
// glittering sweet dust on the hands
const Glitter: React.FC<{ x: number; y: number; t: number; k: number; r?: number }> = ({ x, y, t, k, r = 70 }) => k <= 0 ? null : (
  <g>{Array.from({ length: 10 }).map((_, i) => { const a = rnd(i) * 6.28, d = r * (0.3 + rnd(i + 3) * 0.7), tw = 0.5 + 0.5 * Math.sin(t * 0.5 + i * 1.7), s = (6 + rnd(i + 5) * 8) * tw * k;
    const cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d;
    return <path key={i} d={`M${cx} ${cy - s} L ${cx + s * 0.25} ${cy - s * 0.25} L ${cx + s} ${cy} L ${cx + s * 0.25} ${cy + s * 0.25} L ${cx} ${cy + s} L ${cx - s * 0.25} ${cy + s * 0.25} L ${cx - s} ${cy} L ${cx - s * 0.25} ${cy - s * 0.25} Z`} fill="#FFF3B0" stroke="#C9A24A" strokeWidth={1.5} />; })}</g>
);
const Warm: React.FC<{ id: string }> = ({ id }) => (
  <g>{Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={60 + rnd(i) * 960} cy={300 + rnd(i + 4) * 900} r={60 + rnd(i + 2) * 90} fill={["#FFD38A", "#FFB86A", "#FFE6B0"][i % 3]} opacity={0.18} />)}
    <Glow id={`${id}-wg`} x={820} y={500} r={700} color="#FFC870" op={0.35} /></g>
);

// 1. His bread tasted like candy... | because this chemist didn't wash his hands.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.34]);
  if (c === 0) return <Lit l="night"><DiningRoom id="s1" /><Warm id="s1" />
    {ST({ t, x: 430, y: 2080, s: 3.0, id: "s1f", kit: FAHL, expr: "starry", look: 6, pose: SHOWS, gr: "hold", fx: ["sparkle"],
      hold: <g transform="translate(70 40) rotate(-8)"><Roll x={0} y={0} s={0.42} id="s1r" bite={1} sparkle={1} t={t} /></g> })}
  </Lit>;
  const v = (u - 0.34) / 0.66;
  return <Lit l="night"><DiningRoom id="s1b" /><Warm id="s1b" />
    {ST({ t, x: 520, y: 2150, s: 2.7, id: "s1g", kit: FAHL, expr: v > 0.35 ? "shocked" : "worried", look: 8, pose: { armL: [-16, -6], armR: [100, 40] }, gr: "open", fx: v > 0.35 ? ["sweat"] : undefined })}
    <Glitter x={835} y={1400} t={t} k={kk(v, 0.05, 0.3)} r={90} /></Lit>;
};
// 2. Baltimore, 1878. Constantin Fahlberg works in Ira Remsen's lab, | testing chemicals made from coal tar.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.66]);
  if (c === 0) return <Lit l="morning"><LabWall id="s2" /><Rays id="s2r" x={830} y={-60} angle={24} spread={18} len={1900} color="#FFF0C8" op={0.3} />
    <Lyr id="s2-bk" z={0.5}>{ST({ t, x: 880, y: 1630, s: 1.0, id: "s2rm", kit: REMSEN, flip: true, expr: "calm", look: 3, pose: { armL: [40, 70], armR: [-16, -6] }, gl: "hold",
      holdL: <g transform="rotate(-20)"><rect x={-40} y={-60} width={80} height={100} fill={PAPERC} stroke={INK} strokeWidth={4} /></g> })}</Lyr>
    {ST({ t, x: 330, y: 1830, s: 1.7, id: "s2f", kit: FAHL, expr: "determined", look: 5, pose: { armL: [60, 50], armR: [70, 40] }, both: true, gr: "hold", gl: "hold",
      hold: <Flask x={10} y={40} s={0.5} id="s2fl" c="#E9D8A6" level={0.4} rot={-10} /> })}
    <Bench top={1560} id="s2b" />
    <CoalTar x={150} y={1560} s={0.9} id="s2ct" /><Beaker x={660} y={1560} s={1.0} id="s2bk" c="#C9B38A" level={0.35} /><Bunsen x={880} y={1560} s={0.9} id="s2bu" t={t} />
    <Screen><Tag x={60} y={1640} k={kk(u, 0.02, 0.15)} text="BALTIMORE · 1878" size={64} /><Tag x={60} y={1750} k={kk(u, 0.45, 0.55)} text="PROF. IRA REMSEN'S LAB" size={52} /></Screen></Lit>;
  const v = (u - 0.66) / 0.34;
  return <Lit l="morning"><LabWall id="s2c" />
    <Bench top={1450} id="s2cb" />
    <CoalTar x={300} y={1450} s={1.9} id="s2ct2" />
    <Bunsen x={760} y={1450} s={1.6} id="s2bu2" t={t} />
    <g stroke={INK} strokeWidth={14} strokeLinecap="round"><path d="M640 1450 L 700 1180 M880 1450 L 820 1180" /></g>
    <g stroke="#4A4448" strokeWidth={8} strokeLinecap="round"><path d="M640 1450 L 700 1180 M880 1450 L 820 1180" /></g>
    <rect x={660} y={1168} width={200} height={16} rx={6} fill="#4A4448" stroke={INK} strokeWidth={5} />
    <Beaker x={760} y={1168} s={1.25} id="s2bk2" c="#5A4A3A" level={0.45} />
    <SteamRise x={760} y={930} t={t} amt={0.8} id="s2st" />
    <Screen><Tag x={60} y={1720} k={kk(v, 0.1, 0.4)} text="COAL-TAR CHEMICALS" size={60} /></Screen></Lit>;
};
// 3. One day he spills a compound on his hands... | and goes home for dinner.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.58]);
  if (c === 0) { const tip = kk(u, 0.14, 0.26);
    return <Lit l="morning"><LabWall id="s3" /><Bench top={1500} id="s3b" />
      {ST({ t, x: 380, y: 2200, s: 2.4, id: "s3f", kit: FAHL, expr: u > 0.27 ? "shocked" : "determined", look: 6, pose: { armL: [70, 40], armR: [60, 30] }, both: true, gr: "hold", gl: "open",
        hold: <Beaker x={20} y={50} s={0.42} id="s3bk" c="#F2EBD0" level={0.5} rot={lerp(0, 75, tip)} /> })}
      {u > 0.22 && u < 0.58 && Array.from({ length: 9 }).map((_, i) => { const k = ((u - 0.22) * 6 + rnd(i)) % 1; return <ellipse key={i} cx={840 + rnd(i + 2) * 60 - k * 40} cy={1120 + k * 220} rx={9} ry={13} fill="#F6F0DA" stroke={INK} strokeWidth={3} />; })}
      <Glitter x={760} y={1260} t={t} k={kk(u, 0.32, 0.5)} r={80} /></Lit>; }
  const v = (u - 0.58) / 0.42;
  return <Lit l="dusk"><LabWall id="s3c" />
    <Washstand x={300} y={1900} s={1.4} id="s3w" />
    {ST({ t, x: lerp(560, 1100, kk(v, 0.1, 1)), y: 1960, s: 1.6, id: "s3g", kit: FAHL_COAT, expr: "happy", look: 6, pose: { lean: 8, armL: [-26, 22], armR: [28, 34], legL: [-22, -12], legR: [24, -8] } })}
    <Screen><Stamp x={330} y={1240} s={u > 0.79 ? popS(t, 0.79 * d) * 0.6 : 0} text="NOT WASHED" w={720} size={100} rot={-8} /></Screen></Lit>;
};
// 4. He bites a bread roll. | It's sweet. | Way too sweet.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.66]);
  if (c === 0) { const b = kk(u, 0.06, 0.18);
    return <Lit l="night"><DiningRoom id="s4" />
      <Candle x={900} y={1800} s={1.0} id="s4c" t={t} />
      {ST({ t, x: 400, y: 2150, s: 2.3, id: "s4f", kit: FAHL, expr: u > 0.46 ? "shocked" : "happy", look: 6, pose: { ...SIT, armL: [-20, 10], armR: b > 0.5 ? [70, 100] : [40, 110] } as Partial<Pose>, gr: "hold",
        hold: <g transform="translate(60 40) rotate(-8)"><Roll x={0} y={0} s={0.5} id="s4r" bite={b > 0.6 ? 1 : 0} /></g> })}
      <Table top={1800} id="s4t" /><Plate x={420} y={1850} s={1.0} id="s4p" /><Cup x={820} y={1880} s={0.8} id="s4cu" t={t} />
      <Screen>{u > 0.47 && <Burst x={760} y={1250} s={popS(t, 0.47 * d) * 0.45} text="SWEET?!" size={110} />}</Screen></Lit>; }
  return <Lit l="night"><DiningRoom id="s4b" /><Warm id="s4b" />
    {ST({ t, x: 500, y: 2150, s: 3.1, id: "s4g", kit: FAHL, expr: "starry", look: 4, pose: REST, fx: ["sparkle", "blush"] })}</Lit>;
};
// 5. He licks his fingers. Sweet.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="night"><DiningRoom id="s5" /><Warm id="s5" />
    {ST({ t, x: 440, y: 2180, s: 3.0, id: "s5f", kit: FAHL, expr: u < 0.6 ? "happy" : "starry", look: 6, pose: { armL: [-16, -6], armR: [70, 100] }, gr: "point", fx: u > 0.6 ? ["sparkle"] : undefined })}
    <Glitter x={700} y={1250} t={t} k={1 - kk(u, 0.45, 0.62)} r={60} />
    <Screen>{u > 0.62 && <Burst x={540} y={1500} s={popS(t, 0.62 * d) * 0.5} text="SWEET!" size={120} />}</Screen></Lit>;
};
// 6. So he runs back to the lab | and tastes everything on his bench.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.44]);
  if (c === 0) return <Lit l="night"><LabWall id="s6" night={1} />
    <Bench top={1600} id="s6b" />
    {ST({ t, x: lerp(-100, 560, kk(u, 0, 0.44)), y: 2000, s: 1.6, id: "s6f", kit: FAHL, expr: "determined", look: 6, pose: { lean: 18, tilt: -4, hipY: -14, armL: [-52, 80], armR: [62, 72], legL: [-32, -82], legR: [58, -72] }, both: true })}</Lit>;
  const v = (u - 0.44) / 0.56, k = v < 0.33 ? 0 : v < 0.66 ? 1 : 2;
  const item = [<Vial x={0} y={60} s={0.5} id="s6v" c="#9FC7A0" level={0.5} rot={-60} />, <Beaker x={0} y={40} s={0.32} id="s6bk" c="#C9B8E0" level={0.4} rot={-60} />, <Flask x={0} y={60} s={0.3} id="s6fl" c="#E8A87C" level={0.4} rot={-60} />][k];
  return <Lit l="night"><LabWall id="s6c" night={1} />
    <Glow id="s6g" x={600} y={500} r={700} color="#FFE0A0" op={0.3} />
    {ST({ t, x: 430, y: 2200, s: 2.6, id: "s6g2", kit: FAHL, expr: (["angry", "worried", "sad"] as const)[k], look: 6, pose: TOMOUTH, gr: "hold", hold: <g transform="translate(20 -10)">{item}</g>, fx: k === 0 ? ["vein"] : undefined })}
    <Bench top={1700} id="s6cb" />
    {[0, 1, 2, 3, 4].map((i) => [<Vial key={i} x={120 + i * 40} y={1700} s={0.8} id={`s6r${i}`} c={["#9FC7A0", "#C9B8E0", "#E8A87C", "#A8C8E8", "#E8D8A0"][i]} level={0.3 + i * 0.1} />])}
    <Dish x={820} y={1700} s={1.0} id="s6d" crystals={1} />
    <Screen><Tag x={60} y={1780} k={kk(v, 0.02, 0.15)} text={["NO", "NO", "NOPE"][k]} size={64} /></Screen></Lit>;
};
// 7. One dish is hundreds of times sweeter than sugar. | He calls it saccharin.
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.17, 0.62]);
  if (c === 0) return <Lit l="night"><LabWall id="s7" night={1} /><Bench top={1450} id="s7b" />
    <Dish x={540} y={1450} s={2.4} id="s7d" crystals={1} glow={kk(u, 0.0, 0.15)} />
    <Glitter x={540} y={1250} t={t} k={1} r={200} /></Lit>;
  if (c === 1) { const v = (u - 0.17) / 0.45;
    return <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#EFE6D2" />
      <Bench top={1500} id="s7c" />
      <Dish x={260} y={1500} s={1.1} id="s7d2" crystals={1} glow={0.6} />
      <SugarCubes x={760} y={1500} s={0.95} n={Math.round(lerp(2, 60, kk(v, 0.1, 0.8)))} id="s7s" />
      <Screen><Tag x={60} y={1640} k={kk(v, 0.0, 0.2)} text="1 PINCH" size={60} /><Tag x={560} y={1640} k={kk(v, 0.3, 0.5)} text="= A PILE OF SUGAR" size={52} />
        <Tag x={60} y={1760} k={kk(v, 0.55, 0.8)} text="300-500× SWEETER" size={64} /></Screen></Lit>; }
  return <Lit l="night"><LabWall id="s7e" night={1} /><Glow id="s7eg" x={540} y={1200} r={800} color="#FFE0A0" op={0.35} />
    {ST({ t, x: 400, y: 2150, s: 2.6, id: "s7f", kit: FAHL, expr: "laugh", look: 6, pose: SHOWS, gr: "hold",
      hold: <g transform="translate(80 30)"><Dish x={0} y={0} s={0.42} id="s7dh" crystals={1} glow={0.6} /></g> })}
    <Screen><Stamp x={540} y={1380} s={u > 0.75 ? popS(t, 0.75 * d) * 0.85 : 0} text="SACCHARIN" w={760} size={120} rot={-6} color="#2E7A3E" /></Screen></Lit>;
};
// 8. Fahlberg and Remsen publish it together in 1879.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning"><LabWall id="s8" />
    <Journal x={540} y={1000} s={0.95} id="s8j" rot={-3} k={kk(u, 0.15, 0.4)} />
    {ST({ t, x: 330, y: 2100, s: 1.5, id: "s8r", kit: REMSEN, expr: "happy", look: 5, pose: { armL: [-16, -6], armR: [60, 30] }, gr: "fist" })}
    {ST({ t, x: 750, y: 2100, s: 1.5, id: "s8f", kit: FAHL, flip: true, expr: "happy", look: 5, pose: { armL: [-16, -6], armR: [60, 30] }, gr: "fist" })}
    <Screen><Tag x={60} y={1760} k={kk(u, 0.6, 0.7)} text="1879 · BOTH NAMES" size={60} /></Screen></Lit>;
};
// 9. But five years later, Fahlberg patents it without telling Remsen, | builds a factory in Germany, | and gets rich.
const PatentDoc: React.FC<{ x: number; y: number; s: number; id: string; k: number }> = ({ x, y, s, id, k }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) rotate(4) scale(${s})`}>
    <rect x={-286} y={-386} width={600} height={800} fill="#000" opacity={0.22} />
    <Mat id={`${id}-pp`} c="#EFE6CF" v hi={1.05} lo={0.88} />
    <rect x={-300} y={-400} width={600} height={800} fill={`url(#${id}-pp)`} stroke={INK} strokeWidth={L} />
    <Tx x={0} y={-330} size={26} w={800} ls={3}>PATENT OFFICE</Tx><path d="M-200 -310 H 200" stroke={INK} strokeWidth={3} />
    <Tx x={0} y={-240} size={64} w={900}>PATENT</Tx><Tx x={0} y={-180} size={36} w={800}>1884</Tx>
    <Tx x={0} y={-100} size={40} w={900} c="#2A3A6A">SACCHARINE</Tx>
    {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M-230 ${-40 + i * 36} H ${230 - (i % 2) * 60}`} stroke={INK} strokeWidth={6} opacity={0.18} />)}
    <Tx x={-230} y={180} size={28} w={700} a="start">Inventor:</Tx>
    <Tx x={-80} y={182} size={44} w={900} a="start" c="#2A3A6A">C. Fahlberg</Tx>
    <g opacity={k}><Tx x={-80} y={262} size={40} w={900} a="start" c="#9A9A9A">I. Remsen</Tx><path d="M-90 248 L 150 252" stroke={RED} strokeWidth={8} strokeLinecap="round" /></g>
    <circle cx={190} cy={330} r={52} fill="#B0352F" opacity={0.85} stroke={INK} strokeWidth={L} />
  </g>;
};
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.56, 0.8]);
  if (c === 0) return <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#5A4636" />
    <PatentDoc x={540} y={1050} s={1.0} id="s9p" k={kk(u, 0.36, 0.47)} />
    {ST({ t, x: 800, y: 2250, s: 1.9, id: "s9f", kit: FAHL, flip: true, expr: "sly", look: 4, pose: REST })}
    <Screen><Tag x={60} y={1760} k={kk(u, 0.05, 0.2)} text="1884" size={64} /></Screen></Lit>;
  if (c === 1) return <Lit l="dusk"><rect x={-300} y={-300} width={1700} height={2600} fill="#E9B98A" /><Glow id="s9g" x={300} y={600} r={800} color="#FFD08A" op={0.5} />
    <rect x={-300} y={1700} width={1700} height={800} fill="#8A7A66" />
    <Factory x={180} y={1700} s={1.05} id="s9fa" t={t} />
    <Screen><Tag x={60} y={1760} k={kk(u, 0.6, 0.7)} text="SACCHARIN WORKS · GERMANY" size={52} /></Screen></Lit>;
  return <Lit l="dusk"><rect x={-300} y={-300} width={1700} height={2600} fill="#E9B98A" /><Glow id="s9g2" x={540} y={1100} r={800} color="#FFD08A" op={0.5} />
    <Big k={0.6} y={1800}><Factory x={180} y={1800} s={1.05} id="s9fb" t={t} /></Big>
    {ST({ t, x: 470, y: 2150, s: 2.4, id: "s9r", kit: FAHL_RICH, expr: "laugh", look: 5, pose: { armL: [-16, -6], armR: [40, 40] }, gr: "hold",
      hold: <MoneyBag x={40} y={150} s={0.32} id="s9mb" rot={0} /> })}</Lit>;
};
// 10. Remsen is furious: | "Fahlberg is a scoundrel."
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.48]);
  if (c === 0) return <Lit l="night"><LabWall id="s10" night={1} />
    {ST({ t, x: 480, y: 2150, s: 2.8, id: "s10r", kit: REMSEN, expr: "furious", look: 5, pose: REST, fx: ["vein", "steam"] })}</Lit>;
  const v = (u - 0.48) / 0.52;
  return <Lit l="night"><rect x={-300} y={-300} width={1700} height={2600} fill="#4A3426" />
    <Letter x={540} y={1100} s={1.15} id="s10l" rot={-4} k={kk(v, 0.05, 0.75)} />
    <Candle x={930} y={1900} s={0.9} id="s10c" t={t} /></Lit>;
};
// 11. And today, it's still in the little pink packet next to your coffee.
const S11: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning"><Cafe id="s11" top={1350} />
    <Mug x={330} y={1560} s={1.25} id="s11m" t={t} />
    <Packet x={760} y={1500} s={1.5} id="s11p" rot={-14} torn={kk(u, 0.6, 0.8)} />
    <Screen><Tag x={60} y={1760} k={kk(u, 0.05, 0.25)} text="TODAY" size={64} /></Screen></Lit>;
};
// 12. So who deserves the credit: | the man who tasted it, | or the boss who ran the lab?
const S12: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#F0E2C8" />
    <rect x={540} y={-300} width={900} height={2600} fill="#D9E2EA" /><path d="M540 -300 V 2300" stroke={INK} strokeWidth={8} />
    {ST({ t, x: 290, y: 2050, s: 1.75, id: "s12f", kit: FAHL, expr: u > 0.48 ? "smug" : "calm", look: 4, pose: SHOWS, gr: "hold",
      hold: <g transform="translate(70 30)"><Dish x={0} y={0} s={0.3} id="s12d" crystals={1} /></g> })}
    {ST({ t, x: 800, y: 2050, s: 1.75, id: "s12r", kit: REMSEN, flip: true, expr: u > 0.7 ? "angry" : "calm", look: 4, pose: { armL: [30, -100], armR: [-40, 100] } })}
    <Screen><Tag x={60} y={1520} k={kk(u, 0.42, 0.52)} text="HE TASTED IT" size={52} /><Tag x={600} y={1520} k={kk(u, 0.66, 0.74)} text="IT WAS HIS LAB" size={52} />
      <Burst x={540} y={790} s={popS(t, 0.06 * d) * 0.5} text="WHO GETS CREDIT?" size={86} /></Screen></Lit>;
};

// ---------- design check (not in the video) ----------
const V9OLD: Kit = { ...FAHL, body: "v9" }, V9REM: Kit = { ...REMSEN, body: "v9" };
const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    {[V9OLD, FAHL, V9REM, REMSEN].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 760, s: 0.95, id: `sl${i}`, kit: k, expr: ["happy", "happy", "angry", "angry"][i], pose: REST })}</g>)}
    {[FAHL_COAT, FAHL_RICH, MODERN].map((k, i) => <g key={i}>{ST({ t, x: 200 + i * 340, y: 1300, s: 0.95, id: `sm${i}`, kit: k, expr: ["calm", "laugh", "happy"][i], pose: REST })}</g>)}
    <Roll x={200} y={1650} s={0.7} id="ktr" bite={1} /><Beaker x={460} y={1650} s={0.7} id="ktb" c="#C9B8E0" level={0.5} /><Flask x={640} y={1650} s={0.6} id="ktf" />
    <Dish x={880} y={1650} s={0.7} id="ktd" /><Bottle x={140} y={1900} s={0.6} id="ktbo" label="PCl5" /><Bunsen x={320} y={1900} s={0.6} id="ktbu" t={t} />
    <CoalTar x={500} y={1900} s={0.6} id="ktct" /><Packet x={720} y={1850} s={0.6} id="ktp" /><Mug x={930} y={1900} s={0.5} id="ktm" t={t} />
  </CheckCtx.Provider></Lit>
);

export const SACC_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "lamp" }, { fn: S2, light: "interior" }, { fn: S3, light: "interior" }, { fn: S4, light: "lamp" }, { fn: S5, light: "lamp" }, { fn: S6, light: "lamp" },
  { fn: S7, light: "lamp" }, { fn: S8, light: "interior" }, { fn: S9, light: "day" }, { fn: S10, light: "lamp" }, { fn: S11, light: "day" }, { fn: S12, light: "day" },
  { fn: LINEUP, light: "day" },
];

// cameras: [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut (estimates until the voice arrives)
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr, whips, hits });
export const SACC_CAMS: Cam[] = [
  C([[0, 560, 1080, 1.0, 0], [0.33, 560, 1060, 1.08, 0], [0.34, 600, 1150, 1.0, 0], [1, 640, 1200, 1.15, 0]], [0.34], [0.6]),
  C([[0, 540, 1150, 1.0, 0], [0.65, 520, 1200, 1.1, 0], [0.66, 540, 1250, 1.0, 0], [1, 540, 1200, 1.12, 0]], [0.66], [0.09, 0.86]),
  C([[0, 600, 1200, 1.0, 0], [0.57, 640, 1250, 1.12, 0], [0.58, 540, 1350, 1.0, 0], [1, 620, 1350, 1.0, 0]], [0.58], [0.21, 0.79]),
  C([[0, 560, 1300, 1.0, 0], [0.65, 580, 1250, 1.12, 0], [0.66, 540, 1050, 1.0, 0], [1, 540, 1030, 1.2, 0]], [0.66], [0.1, 0.48, 0.82]),
  C([[0, 560, 1100, 1.0, 0], [1, 600, 1100, 1.2, 0]], undefined, [0.63]),
  C([[0, 540, 1300, 1.0, 0], [0.43, 600, 1300, 1.05, 0], [0.44, 560, 1150, 1.0, 0], [1, 560, 1150, 1.1, 0]], [0, 0.44], [0.44, 0.63, 0.81]),
  C([[0, 540, 1200, 1.0, 0], [0.16, 540, 1200, 1.15, 0], [0.17, 540, 1300, 1.0, 0], [0.61, 540, 1300, 1.06, 0], [0.62, 540, 1150, 1.0, 0], [1, 540, 1150, 1.1, 0]], [0.17, 0.62], [0.08, 0.75]),
  C([[0, 540, 1150, 1.0, 0], [1, 540, 1200, 1.1, 0]], undefined, [0.66]),
  C([[0, 540, 1100, 1.0, 0], [0.55, 540, 1100, 1.12, 0], [0.56, 540, 1150, 1.0, 0], [0.79, 560, 1150, 1.06, 0], [0.8, 560, 1250, 1.0, 0], [1, 560, 1250, 1.12, 0]], [0.56, 0.8], [0.04, 0.46, 0.86]),
  C([[0, 540, 1100, 1.0, 0], [0.47, 540, 1050, 1.18, 0], [0.48, 540, 1100, 1.0, 0], [1, 540, 1100, 1.12, 0]], [0.48], [0.25, 0.8]),
  C([[0, 540, 1300, 1.0, 0], [1, 560, 1350, 1.12, 0]], [0], [0.1, 0.5]),
  C([[0, 540, 1250, 1.0, 0], [1, 540, 1250, 1.08, 0]], [0], [0.72]),
];
export const SACC_KEYS: string[][] = [
  ["bread", "candy", "wash"], ["1878", "remsen's", "coal"], ["spills", "dinner"], ["bites", "sweet", "too"], ["licks", "sweet"], ["runs", "everything"],
  ["hundreds", "sugar", "saccharin"], ["together", "1879"], ["patents", "without", "factory", "rich"], ["furious", "scoundrel"], ["today", "pink"], ["credit", "tasted", "boss"],
];
