// Stickbelievable Short #13: Richard & Betty James and the Slinky (Philadelphia 1943-1945, 1960-1998).
// First Short with char v11 (clean gloves, close shoulders, smooth chin beard; owner review 2026-12-11) and the saccharin lessons:
// ~45 s not 60 s, frame 1 = a readable close-up (big face + the spring), no impact blur in the first 3 s, pick-a-side ending.
import React from "react";
import { CheckCtx, INK, Kit, Pose } from "./char";
import { Glow, Light, Rays, Screen } from "./cine";
import { popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { cutOf, kk, lerp, Lit, ShotFn, ST } from "./benz";
import { Bench2, Bills, Counter, Dictionary, JamesFactory, Floor, Instrument, Ledger, PriceCard, Ramp, Shipyard, SlinkyStack, SlinkyTumble, SlinkyWalk,
  StoreWall, Suitcase, Till, Workroom, Coil, Tx } from "./slinky-kit";
import type { Cam } from "./ShortVideo";

// ---------- cast (char v11) ----------
const V11 = { soft: true, body: "v11" as const, shoe: "#2A221E", cuffs: "#F4F0E6" };
// Richard James, ~29, naval engineer: shirt sleeves, grey waistcoat, tie, glasses, clean-shaven
export const RICH: Kit = { ...V11, coat: "suit", shirt: "#4A5564", sleeve: "#EFEBE2", pants: "#3A3F48", tie: "#8A2A2A", hair: "side", hairC: "#2A2420", glasses: true };
const RICH_OUT: Kit = { ...RICH, shirt: "#3A3530", sleeve: "#3A3530", frock: true, hat: "bowler" };
// Betty James, ~27: teal dress, curls, pearls
export const BETTY: Kit = { ...V11, gown: "#2F6E7A", shirt: "#2F6E7A", sleeve: "#2F6E7A", hair: "curls", hairC: "#6A3A22", lips: true, lashes: true, pearls: true };
const BETTY_BOSS: Kit = { ...BETTY, gown: "#4A2E5A", shirt: "#4A2E5A", sleeve: "#4A2E5A" };
const SHOP: Kit[] = [
  { ...V11, gown: "#9A4A3A", shirt: "#9A4A3A", sleeve: "#9A4A3A", hat: "lady", lips: true, lashes: true },
  { ...V11, coat: "suit", shirt: "#5A4A3A", sleeve: "#5A4A3A", pants: "#3A3430", tie: "#2A3A5A", hat: "flat" },
  { ...V11, shirt: "#3A6A4A", sleeve: "#3A6A4A", pants: "#3A3430", hat: "newsboy", hair: "crew" },
  { ...V11, gown: "#4A5A8A", shirt: "#4A5A8A", sleeve: "#4A5A8A", hair: "bun", hairC: "#3A2A1E", lips: true },
];
const KID: Kit = { ...V11, shirt: "#C9A24A", sleeve: "#C9A24A", pants: "#3A4A6A", hair: "crew", hairC: "#4A3020" };

const REST: Partial<Pose> = { armL: [14, 8], armR: [-16, -6] };
const SHOWS: Partial<Pose> = { armL: [-16, -6], armR: [40, 110] };
const Speed: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g opacity={k} stroke={INK} strokeWidth={7} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${x - 60 - i * 20} ${y - 40 + i * 40} H ${x - 160 - i * 30}`} />)}</g>
);

// 1. This spring fell off a shelf... | and it didn't stop moving.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.45]);
  if (c === 0) return <Lit l="morning"><Workroom id="s1" t={t} /><Floor y={1720} id="s1f" />
    <Glow id="s1g" x={760} y={1500} r={500} color="#FFF2C8" op={0.35} />
    {ST({ t, x: 330, y: 2200, s: 2.6, id: "s1r", kit: RICH, expr: "shocked", look: 7, pose: { armL: [-16, -6], armR: [110, 20] }, gr: "open", fx: ["sweat"] })}
    <SlinkyTumble x={560} y={1730} k={0.7 + t / 30 * 1.0} step={230} r={58} id="s1s" s={1.6} /></Lit>;
  const v = (u - 0.45) / 0.55;
  return <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#B9B3A3" /><Floor y={1680} id="s1bf" />
    <SlinkyTumble x={330} y={1700} k={v * 2.2} step={380} r={120} id="s1bs" s={2.6} />
    <Speed x={330 + Math.floor(v * 2.2 / 2) * 380 + 40} y={1500} k={0.8} /></Lit>;
};
// 2. Philadelphia, 1943. | Navy engineer Richard James is making springs to steady ship instruments.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.3]);
  if (c === 0) return <Lit l="morning"><Shipyard id="s2" t={t} />
    {ST({ t, x: lerp(200, 640, u / 0.3), y: 1080, s: 0.8, id: "s2w", kit: RICH_OUT, expr: "happy", look: 7, pose: { lean: 6, armL: [-24, 20], armR: [28, 34], legL: [-22, -12], legR: [24, -8] } })}
    <Screen><Tag x={40} y={1640} k={kk(u, 0.04, 0.2)} text="PHILADELPHIA · 1943" size={44} /></Screen></Lit>;
  const v = (u - 0.3) / 0.7;
  return <Lit l="morning"><Workroom id="s2b" t={t} />
    {ST({ t, x: 300, y: 2120, s: 1.9, id: "s2r", kit: RICH, expr: "determined", look: 6, pose: { armL: [-16, -6], armR: [70, 50] }, gr: "hold",
      hold: <g transform="translate(30 0) rotate(80)"><Coil a={[0, 0]} b={[0, -90]} r={16} n={16} id="s2hc" s={0.5} /></g> })}
    <Bench2 top={1640} id="s2bb" />
    <Instrument x={760} y={1640} s={1.05} id="s2in" t={t} rock={1 - kk(v, 0.5, 0.9) * 0.8} />
    <Screen><Tag x={60} y={1760} k={kk(v, 0.05, 0.2)} text="NAVY ENGINEER" size={60} /><Tag x={60} y={1870} k={kk(v, 0.5, 0.65)} text="SPRINGS FOR SHIP INSTRUMENTS" size={48} /></Screen></Lit>;
};
// 3. One falls... | and walks across the floor.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.34]);
  if (c === 0) { const f = kk(u, 0.05, 0.32);
    return <Lit l="morning"><Workroom id="s3" t={t} />
      <rect x={480} y={1300} width={800} height={30} fill="#7A5A3A" stroke={INK} strokeWidth={6} />
      {ST({ t, x: 260, y: 2150, s: 1.9, id: "s3r", kit: RICH, expr: f > 0.2 ? "shocked" : "calm", look: 7, pose: { armL: [-16, -6], armR: [90, 0] }, gr: "open" })}
      <g transform={`translate(${lerp(620, 760, f)} ${lerp(1300, 1980, f * f)}) rotate(${f * 200})`}><SlinkyStack x={0} y={0} h={80} r={56} id="s3s" s={1.2} /></g>
      <Floor y={1980} id="s3f" /></Lit>; }
  const v = (u - 0.34) / 0.66;
  return <Lit l="morning"><Workroom id="s3b" t={t} /><Floor y={1780} id="s3bf" />
    {ST({ t, x: 770, y: 2150, s: 1.9, id: "s3r2", kit: RICH, flip: true, expr: v > 0.3 ? "starry" : "shocked", look: 4, pose: { armL: [-16, -6], armR: [120, 30] }, gr: "open", fx: v > 0.3 ? ["sparkle"] : undefined })}
    <SlinkyTumble x={0} y={1790} k={v * 3.2} step={170} r={56} id="s3bs" s={1.5} /></Lit>;
};
// 4. His wife Betty finds a name in the dictionary: | Slinky.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.72]);
  if (c === 0) return <Lit l="dusk"><rect x={-300} y={-300} width={1700} height={2600} fill="#D9C7A8" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-300 + i * 220} -300 V 2300`} stroke="#CDB894" strokeWidth={40} />)}
    <Glow id="s4g" x={540} y={1300} r={700} color="#FFE0A0" op={0.4} />
    {ST({ t, x: 540, y: 2250, s: 2.4, id: "s4b", kit: BETTY, expr: u > 0.5 ? "happy" : "calm", look: 3, pose: { armL: [60, 70], armR: [-60, -70] }, both: true })}
    <Bench2 top={2080} id="s4t" />
    <Dictionary x={540} y={2060} s={1.0} id="s4d" k={kk(u, 0.45, 0.6)} /></Lit>;
  return <Lit l="dusk"><rect x={-300} y={-300} width={1700} height={2600} fill="#D9C7A8" /><Glow id="s4g2" x={540} y={1250} r={700} color="#FFE0A0" op={0.45} />
    {ST({ t, x: 420, y: 2200, s: 2.6, id: "s4b2", kit: BETTY, expr: "laugh", look: 6, pose: SHOWS, gr: "hold",
      hold: <g transform="translate(60 60)"><SlinkyStack x={0} y={0} h={60} r={30} id="s4hs" /></g> })}
    <Screen><Stamp x={430} y={1700} s={popS(t, 0.76 * d) * 0.9} text="SLINKY" w={640} size={140} rot={-6} color="#2E5A8A" /></Screen></Lit>;
};
// 5. Christmas 1945, a Philadelphia store. | Nobody buys it.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.72]);
  const body = (id: string) => <>
    <StoreWall id={id} />
    {ST({ t, x: 380, y: 1800, s: 1.3, id: `${id}r`, kit: RICH, expr: c ? "sad" : "happy", look: 5, pose: REST })}
    {ST({ t, x: 700, y: 1800, s: 1.3, id: `${id}b`, kit: BETTY, flip: true, expr: c ? "worried" : "happy", look: 5, pose: REST })}
    <Counter top={1560} id={`${id}c`} />
    {[300, 430, 560, 690].map((sx, i) => <SlinkyStack key={i} x={sx} y={1560} h={46} r={30} id={`${id}s${i}`} />)}
    <PriceCard x={860} y={1480} s={0.9} text="$1" id={`${id}p`} /></>;
  if (c === 0) return <Lit l="morning">{body("s5")}<Screen><Tag x={60} y={1760} k={kk(u, 0.04, 0.2)} text="CHRISTMAS 1945" size={64} /><Tag x={60} y={1870} k={kk(u, 0.4, 0.55)} text="GIMBELS · PHILADELPHIA" size={50} /></Screen></Lit>;
  const v = (u - 0.72) / 0.28;
  return <Lit l="morning">{body("s5b")}
    {ST({ t, x: lerp(-200, 1300, v), y: 2350, s: 1.6, id: "s5w1", kit: SHOP[0], expr: "calm", look: 6, pose: { lean: 4, armL: [-22, 18], armR: [26, 30], legL: [-20, -10], legR: [22, -6] } })}
    {ST({ t, x: lerp(1400, -200, v), y: 2400, s: 1.65, id: "s5w2", kit: SHOP[1], flip: true, expr: "calm", look: 4, pose: { lean: 4, armL: [-22, 18], armR: [26, 30], legL: [-20, -10], legR: [22, -6] } })}
    <Screen><Tag x={60} y={1760} k={kk(v, 0.2, 0.4)} text="0 SOLD" size={72} /></Screen></Lit>;
};
// 6. So they let it walk down a ramp. | Four hundred sell in ninety minutes.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.42]);
  if (c === 0) { const k = u / 0.42 * 4; const i = Math.min(3, Math.floor(k / 2)), f = k - i * 2;
    const st = (j: number): [number, number] => [300 + j * 120 + 60, 1360 + j * 85];
    return <Lit l="morning"><StoreWall id="s6" />
      <Counter top={1800} id="s6ct" />
      <Ramp x0={300} y0={1360} x1={780} y1={1700} steps={4} id="s6rp" />
      {[0, 3].map((j, q) => <g key={j}>{ST({ t, x: q ? 900 : 180, y: 2450, s: 1.6, id: `s6c${j}`, kit: SHOP[j], flip: !!q, expr: k > 1.2 ? (q ? "starry" : "shocked") : "calm", look: 3, pose: REST })}</g>)}
      <SlinkyWalk a={st(i)} b={st(i + 1)} k={f} id="s6w" stack={60} r={36} s={1.3} /></Lit>; }
  const v = (u - 0.42) / 0.58;
  return <Lit l="morning"><StoreWall id="s6b" /><Glow id="s6bg" x={540} y={1200} r={700} color="#FFE6A0" op={0.4} />
    {ST({ t, x: 280, y: 2180, s: 2.0, id: "s6bb", kit: BETTY, expr: "laugh", look: 5, pose: { armL: [-16, -6], armR: [-150, -30] }, gr: "open", fx: ["sparkle"] })}
    <Counter top={1750} id="s6bc" />
    <Till x={700} y={1750} s={1.0} id="s6t" open={kk(v, 0.05, 0.15)} />
    <Screen><Tag x={60} y={1520} k={kk(v, 0.1, 0.25)} text={`${Math.round(lerp(0, 400, kk(v, 0.1, 0.5)))} SOLD`} size={80} /><Tag x={60} y={1650} k={kk(v, 0.52, 0.65)} text="IN 90 MINUTES" size={60} /></Screen></Lit>;
};
// 7. Then in 1960, Richard leaves for Bolivia with a religious group, | leaving Betty with six kids and a nearly broke company.
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.52]);
  if (c === 0) return <Lit l="dusk"><rect x={-300} y={-300} width={1700} height={2600} fill="#C9B89A" />
    <rect x={700} y={700} width={360} height={1200} fill="#F4E8C8" stroke={INK} strokeWidth={8} /><Glow id="s7g" x={880} y={1300} r={500} color="#FFF2C0" op={0.5} />
    <rect x={-300} y={1900} width={1700} height={700} fill="#8A6A4A" />
    {ST({ t, x: lerp(380, 900, kk(u / 0.52, 0.2, 1)), y: 1980, s: 1.7, id: "s7r", kit: RICH_OUT, expr: "determined", look: 7,
      pose: { lean: 6, armL: [-24, 20], armR: [-6, 4], legL: [-22, -12], legR: [24, -8] }, gr: "hold", hold: <Suitcase x={0} y={170} s={0.55} id="s7sc" /> })}
    <Screen><Tag x={60} y={1640} k={kk(u, 0.04, 0.12)} text="1960" size={72} /><Tag x={60} y={1760} k={kk(u, 0.28, 0.38)} text="OFF TO BOLIVIA" size={60} /></Screen></Lit>;
  const v = (u - 0.52) / 0.48;
  return <Lit l="dusk"><rect x={-300} y={-300} width={1700} height={2600} fill="#B9A88A" />
    {ST({ t, x: 540, y: 1950, s: 2.0, id: "s7b", kit: BETTY, expr: "worried", look: 5, pose: REST, fx: ["sweat"] })}
    {Array.from({ length: 6 }).map((_, i) => i < Math.round(lerp(0, 6, kk(v, 0.2, 0.38))) ? <g key={i}>{ST({ t, x: [120, 260, 400, 680, 820, 960][i], y: 2180, s: [0.8, 0.7, 0.62, 0.66, 0.74, 0.82][i], id: `s7k${i}`, kit: KID, flip: i >= 3, expr: "worried", look: 5, pose: REST })}</g> : null)}
    <Bills x={540} y={2260} s={0.7} id="s7bi" n={Math.max(1, Math.round(lerp(1, 7, kk(v, 0.55, 0.8))))} />
    <Screen><Tag x={60} y={1520} k={kk(v, 0.25, 0.4)} text="6 KIDS" size={64} /><Tag x={60} y={1640} k={kk(v, 0.6, 0.75)} text="NEARLY BANKRUPT" size={60} /></Screen></Lit>;
};
// 8. Betty runs it for almost forty years. | Over three hundred million sold.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.46]);
  if (c === 0) return <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#E9B98A" /><Glow id="s8g" x={300} y={600} r={800} color="#FFD08A" op={0.5} />
    <rect x={-300} y={1700} width={1700} height={800} fill="#8A7A66" />
    <JamesFactory x={420} y={1700} s={0.9} id="s8fa" t={t} />
    <Ledger x={760} y={1000} s={0.75} id="s8l" k={kk(u / 0.46, 0.2, 0.9)} />
    {ST({ t, x: 330, y: 2180, s: 2.0, id: "s8b", kit: BETTY_BOSS, expr: "determined", look: 6, pose: { armL: [-16, -6], armR: [80, 10] }, gr: "point" })}
    <Screen><Tag x={60} y={1640} k={kk(u, 0.04, 0.2)} text="1960 – 1998" size={64} /></Screen></Lit>;
  const v = (u - 0.46) / 0.54;
  return <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#F0E2C8" />
    {Array.from({ length: 4 }).map((_, row) => Array.from({ length: 5 }).map((_, col) => { const n = row * 5 + col; if (n > 3 + kk(v, 0, 0.6) * 17) return null;
      const x = 120 + col * 210 + (row % 2) * 60, y = 1100 + row * 280; return <SlinkyStack key={n} x={x} y={y} h={50} r={36} id={`s8s${n}`} tilt={(rnd(n) - 0.5) * 20} />; }))}
    <Screen><Tag x={60} y={1760} k={kk(v, 0.1, 0.3)} text="300,000,000+" size={84} /></Screen></Lit>;
};
// 9. So who made the Slinky: | the man who dropped it, | or the woman who saved it?
const S9: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#E6E2D6" />
    <rect x={540} y={-300} width={900} height={2600} fill="#EAD9D2" /><path d="M540 -300 V 2300" stroke={INK} strokeWidth={8} />
    {ST({ t, x: 290, y: 2050, s: 1.75, id: "s9r", kit: RICH, expr: u > 0.5 ? "sly" : "calm", look: 4, pose: SHOWS, gr: "hold",
      hold: <g transform="translate(50 50)"><SlinkyStack x={0} y={0} h={50} r={26} id="s9rs" /></g> })}
    {ST({ t, x: 800, y: 2050, s: 1.75, id: "s9b", kit: BETTY_BOSS, flip: true, expr: u > 0.86 ? "smug" : "calm", look: 4, pose: { armL: [30, -100], armR: [-40, 100] } })}
    <Screen><Tag x={60} y={1520} k={kk(u, 0.48, 0.58)} text="HE DROPPED IT" size={52} /><Tag x={600} y={1520} k={kk(u, 0.84, 0.92)} text="SHE SAVED IT" size={52} />
      <Burst x={540} y={790} s={popS(t, 0.06 * d) * 0.5} text="WHO MADE IT?" size={90} /></Screen></Lit>;
};

// ---------- design check (not in the video) ----------
const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    {[RICH, BETTY, RICH_OUT, BETTY_BOSS].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 760, s: 0.95, id: `sl${i}`, kit: k, expr: ["happy", "happy", "determined", "smug"][i], pose: REST })}</g>)}
    {SHOP.map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 1300, s: 0.85, id: `sh${i}`, kit: k, expr: "calm", pose: REST })}</g>)}
    {ST({ t, x: 120, y: 1700, s: 0.7, id: "kid", kit: KID, expr: "happy", pose: REST })}
    <SlinkyStack x={330} y={1660} h={60} r={40} id="ks" />
    {[0, 0.5, 1, 1.5].map((k, i) => <SlinkyWalk key={i} a={[480 + i * 150, 1700]} b={[560 + i * 150, 1700]} k={k} id={`kw${i}`} r={26} stack={50} />)}
    <Suitcase x={200} y={2000} s={0.5} id="ksc" /><Till x={480} y={2050} s={0.5} id="kt" /><PriceCard x={700} y={1950} s={0.6} text="$1" id="kp" /><Bills x={900} y={2000} s={0.5} id="kb" />
    <Tx x={540} y={2200} size={30} w={700}>char v11 + slinky kit</Tx>
  </CheckCtx.Provider></Lit>
);

export const SLINKY_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "interior" }, { fn: S2, light: "day" }, { fn: S3, light: "interior" }, { fn: S4, light: "lamp" }, { fn: S5, light: "interior" },
  { fn: S6, light: "interior" }, { fn: S7, light: "lamp" }, { fn: S8, light: "day" }, { fn: S9, light: "day" },
  { fn: LINEUP, light: "day" },
];

// cameras: [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut (estimates until the voice arrives)
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr, whips, hits });
export const SLINKY_CAMS: Cam[] = [
  C([[0, 560, 1250, 1.0, 0], [0.44, 580, 1250, 1.08, 0], [0.45, 540, 1450, 1.0, 0], [1, 640, 1450, 1.05, 0]], [0.45]),
  C([[0, 480, 850, 1.35, 0], [0.29, 620, 850, 1.42, 0], [0.3, 560, 1300, 1.0, 0], [1, 620, 1300, 1.1, 0]], [0.3], [0.66]),
  C([[0, 520, 1350, 1.0, 0], [0.33, 560, 1450, 1.05, 0], [0.34, 540, 1500, 1.0, 0], [1, 600, 1500, 1.08, 0]], [0.34], [0.14, 0.4]),
  C([[0, 540, 1350, 1.0, 0], [0.71, 540, 1300, 1.12, 0], [0.72, 540, 1300, 1.0, 0], [1, 540, 1300, 1.1, 0]], [0.72], [0.76]),
  C([[0, 540, 1250, 1.0, 0], [0.71, 540, 1250, 1.06, 0], [0.72, 540, 1350, 1.0, 0], [1, 540, 1350, 1.08, 0]], [0.72], [0.82]),
  C([[0, 520, 1450, 1.0, 0], [0.41, 560, 1450, 1.06, 0], [0.42, 540, 1350, 1.0, 0], [1, 560, 1350, 1.1, 0]], [0.42], [0.45, 0.74]),
  C([[0, 600, 1350, 1.0, 0], [0.51, 700, 1350, 1.06, 0], [0.52, 540, 1450, 1.0, 0], [1, 540, 1450, 1.1, 0]], [0.52], [0.07, 0.65, 0.81]),
  C([[0, 540, 1300, 1.0, 0], [0.45, 560, 1300, 1.06, 0], [0.46, 540, 1350, 1.0, 0], [1, 540, 1350, 1.12, 0]], [0.46], [0.64]),
  C([[0, 540, 1250, 1.0, 0], [1, 540, 1250, 1.08, 0]], [0], [0.51, 0.88]),
];
export const SLINKY_KEYS: string[][] = [
  ["spring", "shelf", "stop"], ["1943", "navy", "steady"], ["falls", "walks"], ["betty", "dictionary", "slinky"], ["christmas", "nobody"],
  ["walk", "ramp", "hundred", "ninety"], ["1960", "bolivia", "six", "broke"], ["forty", "three", "million"], ["who", "dropped", "saved"],
];
