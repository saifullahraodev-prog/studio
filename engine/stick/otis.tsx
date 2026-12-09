// Stickbelievable Short #11: Elisha Otis's safety-elevator demonstration (New York Crystal Palace, 1854), told as "you".
// New rules from the 2026-12-09 review (docs/stickbelievable-review-2026-12-09.md): cold open on the most dramatic image, about 45 s,
// big faces, end on a question. Loop: shot 11 ends on the shot 1 framing (axe raised under the platform).
import React from "react";
import { CheckCtx, INK, Kit, Pose } from "./char";
import { Glow, Light, Lyr, Rays, Screen, Sky } from "./cine";
import { popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { DustPuff, ImpactFlash, Sparks } from "./fx";
import { cutOf, kk, lerp, LADY, Lit, MAN, ShotFn, spr, ST } from "./benz";
import { Axe, Barrel, CatchECU, Crate, Crowd, CrystalPalace, Haughwout, OldHoist, OrderBook, platTop, Rope, Shaft, Skyline, Tower, TOWER_W, Tx, IRON, WOOD, WOOD_D, PAPERC, mixC } from "./otis-kit";
import type { Cam } from "./ShortVideo";

// ---------- cast (char v9) ----------
const V9 = { soft: true, body: "v9" as const, shoe: "#2A221E" };
export const OTIS: Kit = { ...V9, coat: "suit", shirt: "#2E2A2A", sleeve: "#2E2A2A", pants: "#3A3634", tie: "#1E1E1E", hat: "top", hair: "side", hairC: "#6A5A4A", beard: "#7A6A5A" };
const OTIS_NOHAT: Kit = { ...OTIS, hat: "none" };
const WORKER: Kit = { ...V9, shirt: "#E6DCC8", sleeve: "#E6DCC8", pants: "#5A4A3A", apron: "#6A5240", hat: "flat", hair: "crew", hairC: "#3A2A1E", stache: true };
const LADY54 = (c: string): Kit => ({ ...LADY(c), hat: "lady" });
const PHONE: Kit = { ...V9, shirt: "#3A6A9A", sleeve: "#3A6A9A", pants: "#2E3440", hair: "curls", hairC: "#2A1E1A" };
const PHONE2: Kit = { ...V9, shirt: "#C86A3A", sleeve: "#C86A3A", pants: "#4A4A52", hair: "bun", hairC: "#6A3A22", lips: true, lashes: true };

const REST: Partial<Pose> = { armL: [14, 8], armR: [-16, -6] };
const GROUND = 1700;
const PY = 880;                       // platform height in the demonstration
const TX = 470;                       // tower centre
const FLOOR = platTop(GROUND, PY);   // world y of the platform floor (820)
const TopHat: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-46} y={-130} width={92} height={110} rx={8} fill="#1E1E24" stroke={INK} strokeWidth={6} />
    <rect x={-46} y={-52} width={92} height={18} fill="#3A3A44" /><ellipse cx={0} cy={-20} rx={74} ry={14} fill="#1E1E24" stroke={INK} strokeWidth={6} /></g>
);
const Big: React.FC<{ k: number; x?: number; y: number; children: React.ReactNode }> = ({ k, x = 540, y, children }) => <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{children}</g>;

// ---------- the demonstration (shots 1, 2, 5, 7, 8, 11) ----------
// drop = how far the platform has fallen (px), taut 0..1, cut 0..1, axe = worker swing 0 (raised) .. 1 (hit), otis = expression/pose
const Demo: React.FC<{ t: number; id: string; drop?: number; taut?: number; cut?: number; axe?: number; worker?: boolean; ex?: any; oPose?: Partial<Pose>; hatOff?: boolean;
  cheer?: number; scared?: number; py?: number; fx?: any[] }> =
  ({ t, id, drop = 0, taut = 1, cut = 0, axe = 0, worker = true, ex = "determined", oPose = REST, hatOff, cheer = 0, scared = 0, py = PY, fx }) => {
  const P = py - drop, fl = platTop(GROUND, P);
  return (
    <g>
      <Lyr id={`${id}-bg`} z={1.6} haze="#D9E2E2"><CrystalPalace id={`${id}-cp`} t={t} y={GROUND} /></Lyr>
      <Rays id={`${id}-ry`} x={540} y={300} angle={14} spread={22} len={2000} color="#FFFFFF" op={0.28} />
      <Lyr id={`${id}-crowd`} z={0.7} haze="#D9E2E2"><Crowd y={GROUND - 120} n={16} s={0.62} t={t} seed={3} cheer={cheer} /></Lyr>
      <Tower x={TX} y={GROUND} py={P} taut={taut} cut={cut} id={`${id}-tw`} />
      {ST({ t, x: TX - 30, y: fl, s: 0.9, id: `${id}-o`, kit: hatOff ? OTIS_NOHAT : OTIS, pose: oPose, expr: ex, look: -2, fx, gr: hatOff ? "hold" : undefined,
        hold: hatOff ? <g transform="translate(10 -20) rotate(-20)"><TopHat s={0.55} /></g> : undefined })}
      {worker && ST({ t, x: TX + 420, y: GROUND + 230, s: 1.55, id: `${id}-w`, kit: WORKER, flip: true, expr: axe > 0.5 ? "determined" : "worried", look: -5,
        pose: { armL: [lerp(150, 60, axe), lerp(30, 20, axe)], armR: [lerp(160, 70, axe), lerp(20, 10, axe)], lean: lerp(-8, 14, axe) }, both: true, gr: "hold", gl: "hold",
        hold: <g transform={`rotate(${lerp(20, 110, axe)})`}><Axe x={0} y={90} rot={0} s={1.05} /></g> })}
      <Lyr id={`${id}-fg`} z={-1.1}><Crowd y={GROUND + 260} n={7} s={1.25} t={t} seed={9} faces cheer={cheer} /></Lyr>
      {scared > 0 && <Screen><g opacity={scared}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${200 + i * 140} ${700 + rnd(i) * 300} v 160`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.55} />)}</g></Screen>}
    </g>
  );
};
// close camera on the platform: Otis's face (shot-local, the camera does the push)
const OTIS_FACE: [number, number] = [TX - 30, FLOOR - 230];

// 1. You've just asked a man | to cut the only rope holding you up.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.62]);
  if (c === 0) return <Lit l="noon"><Demo t={t} id="s1" axe={0} ex="determined" /></Lit>;
  return <Lit l="noon"><Demo t={t} id="s1b" axe={0} ex="worried" fx={["sweat"]} /></Lit>;
};
// 2. It's 1854, New York. | A huge crowd is watching.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.55]);
  if (c === 0) return <Lit l="noon"><Demo t={t} id="s2" worker={false} ex="calm" />
    <Screen><Tag x={60} y={1640} k={kk(u, 0.05, 0.3)} text="1854" size={64} /><Tag x={60} y={1750} k={kk(u, 0.33, 0.45)} text="NEW YORK" size={64} /></Screen></Lit>;
  const v = (u - 0.5) / 0.5;
  return <Lit l="noon"><Lyr id="s2b-bg" z={1.8} haze="#D9E2E2"><CrystalPalace id="s2b-cp" t={t} y={GROUND} /></Lyr>
    <Lyr id="s2b-mid" z={0.6} haze="#D9E2E2"><Crowd y={GROUND - 60} n={14} s={0.8} t={t} seed={5} faces /></Lyr>
    {ST({ t, x: 250, y: 2050, s: 1.75, id: "s2b-l", kit: LADY54("#6A3A4A"), expr: "shocked", look: -6, pose: { armL: [40, 60], armR: [-130, 120] }, gr: "open" })}
    {ST({ t, x: 800, y: 2100, s: 1.85, id: "s2b-m", kit: MAN("#3A3A46", "top"), flip: true, expr: "worried", look: -6, pose: { armL: [14, 8], armR: [-160, -10] }, gr: "point" })}
    {ST({ t, x: 530, y: 1960, s: 1.1, id: "s2b-k", kit: { ...MAN("#5A4A3A", "none"), hair: "crew", hairC: "#6A4A30" }, expr: "starry", look: -6, pose: REST })}
  </Lit>;
};
// 3. Back then, if an elevator rope snapped, | you fell.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, fall = kk(u, 0.47, 0.72), land = u > 0.72;
  return <Lit l="inside"><OldHoist id="s3" fall={fall} t={t} />
    {ST({ t, x: 900, y: 1880, s: 1.1, id: "s3w", kit: WORKER, flip: true, expr: fall > 0.05 ? "scared" : "calm", look: -3, pose: fall > 0.05 ? { armL: [120, 20], armR: [-130, 30], lean: -14 } : REST })}
    <Screen><Burst x={700} y={760} s={popS(t, 0.46 * d) * 0.45} text="SNAP!" size={120} /></Screen>
    {land && <><DustPuff x={540} y={1860} k={(u - 0.72) / 0.28} s={2.2} color="#C9B49A" /><ImpactFlash x={540} y={1840} k={(u - 0.72) / 0.2} r={300} color="#FFE9C8" /></>}
    <Screen>{land && <Burst x={540} y={1300} s={popS(t, 0.73 * d) * 0.6} text="CRASH!" size={130} />}</Screen></Lit>;
};
// 4. Your name is Elisha Otis, | and you built a brake to stop that.
const Bench: React.FC<{ id: string }> = ({ id }) => (
  <g><rect x={-300} y={-300} width={1700} height={2600} fill="#6A5240" />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 V 1700`} stroke="#5A4434" strokeWidth={8} />)}
    <rect x={620} y={360} width={360} height={440} fill="#F6DFAE" stroke={WOOD_D} strokeWidth={22} /><path d="M800 360 V 800 M620 580 H 980" stroke={WOOD_D} strokeWidth={12} />
    <Rays id={`${id}-r`} x={800} y={580} angle={30} spread={22} len={1600} color="#FFD9A0" op={0.35} />
    <rect x={-300} y={1700} width={1700} height={700} fill="#4A3A2E" /><path d="M-300 1700 H 1400" stroke={INK} strokeWidth={5} /></g>
);
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.45]);
  if (c === 0) return <Lit l="inside"><Bench id="s4" />
    <rect x={-300} y={1500} width={1700} height={60} fill={WOOD} stroke={INK} strokeWidth={6} />
    <g transform="translate(760 1500) scale(0.4)"><Tower x={0} y={0} h={1000} py={260} taut={1} id="s4tm" /></g>
    {ST({ t, x: 330, y: 2150, s: 2.1, id: "s4o", kit: OTIS_NOHAT, expr: "smug", look: 5, pose: { armL: [60, 30], armR: [-16, -6] }, gl: "point" })}
    <Screen><Tag x={60} y={1720} k={kk(u, 0.05, 0.3)} text="ELISHA OTIS" size={64} /></Screen></Lit>;
  const v = (u - 0.45) / 0.55, k = kk(v, 0.33, 0.52);
  return <Lit l="inside"><CatchECU k={k} drop={k * 40} id="s4e" />
    <Screen><Tag x={60} y={1720} k={kk(v, 0.5, 0.7)} text="SAFETY CATCH" size={64} /></Screen>
    {k > 0.9 && <Sparks x={760} y={980} k={(v - 0.5) / 0.3} n={10} s={0.8} color="#FFE27A" />}</Lit>;
};
// 5. But orders are few. | So you prove it, the scary way.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  if (c === 0) return <Lit l="inside"><Bench id="s5" /><rect x={-300} y={1300} width={1700} height={900} fill={WOOD} stroke={INK} strokeWidth={6} />
    <OrderBook x={540} y={1260} s={1.05} />
    {ST({ t, x: 880, y: 1900, s: 1.3, id: "s5o", kit: OTIS_NOHAT, flip: true, expr: "sad", look: 4, pose: { armL: [14, 8], armR: [-60, 110] }, gr: "rest" })}</Lit>;
  const v = (u - 0.4) / 0.6;
  return <Lit l="noon"><Demo t={t} id="s5b" py={lerp(260, PY, kk(v, 0.0, 0.8))} worker={false} ex="determined" oPose={{ armL: [14, 8], armR: [-170, -20] }} /></Lit>;
};
// 6. You give the signal. | The rope is cut.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.58]);
  if (c === 0) return <Lit l="noon"><Demo t={t} id="s6" ex="determined" oPose={{ armL: [14, 8], armR: [-150, -40] }} /></Lit>;
  const v = (u - 0.58) / 0.42, sw = kk(v, 0.2, 0.5), cut = v > 0.5;
  return <Lit l="noon"><rect x={-300} y={-300} width={1700} height={2600} fill="#B9C4C4" />
    <Lyr id="s6b-bg" z={1.4}><CrystalPalace id="s6b-cp" t={t} y={GROUND} /></Lyr>
    <rect x={560} y={-300} width={120} height={2600} fill="#7A5A3E" stroke={INK} strokeWidth={8} />
    {!cut ? <Rope pts={[[480, -300], [480, 1500]]} w={34} /> : <><Rope pts={[[480, -300], [470, 820 - 900 * kk(v, 0.5, 1)]]} w={34} /><Rope pts={[[480, 1500], [520, 1040]]} w={34} /></>}
    <rect x={430} y={1460} width={240} height={90} rx={12} fill={IRON} stroke={INK} strokeWidth={6} />
    <Axe x={lerp(1320, 1153, sw)} y={lerp(380, 827, sw)} rot={lerp(20, -80, sw)} s={2.2} />
    {cut && <><ImpactFlash x={480} y={980} k={(v - 0.5) / 0.25} r={260} /><Sparks x={480} y={980} k={(v - 0.5) / 0.3} n={12} color="#E8D7A0" /></>}
    <Screen>{cut && <Burst x={600} y={1350} s={popS(t, 0.79 * d) * 0.55} text="CHOP!" size={130} />}</Screen></Lit>;
};
// 7. The platform drops... | and stops. | Your brake grabbed the rails.
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.36, 0.82]);
  if (c === 0) { const dr = 60 * kk(u, 0.06, 0.36);
    return <Lit l="noon"><Demo t={t} id="s7" drop={dr} taut={0} cut={1} axe={1} ex="shocked" scared={1 - kk(u, 0.3, 0.36)} cheer={0} /></Lit>; }
  if (c === 1) { const k = kk(u, 0.36, 0.4);
    return <Lit l="noon"><CatchECU k={k} drop={lerp(-200, 40, k)} id="s7e" />
      {u > 0.39 && <Sparks x={760} y={1000} k={(u - 0.39) / 0.2} n={14} s={1} color="#FFE27A" />}
      <Screen><Burst x={760} y={1350} s={popS(t, 0.39 * d) * 0.55} text="CLACK!" size={130} /></Screen>
      <Screen><Tag x={60} y={1720} k={kk(u, 0.6, 0.7)} text="IT HOLDS" size={64} /></Screen></Lit>; }
  return <Lit l="noon"><Demo t={t} id="s7c" drop={60} taut={0} cut={1} axe={1} ex="happy" /></Lit>;
};
// 8. You lift your hat: | "All safe, gentlemen. All safe."
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.58]);
  if (c === 0) return <Lit l="noon"><Demo t={t} id="s8" drop={60} taut={0} cut={1} axe={1} ex="laugh" hatOff={u > 0.12} oPose={u > 0.12 ? { armL: [14, 8], armR: [-160, -30] } : REST} cheer={kk(u, 0.35, 0.55)} />
    <Screen><Stamp x={540} y={1330} s={u > 0.33 ? popS(t, 0.34 * d) * 0.9 : 0} text="ALL SAFE!" w={620} size={110} rot={-6} color="#2E7A3E" /></Screen></Lit>;
  return <Lit l="noon"><Lyr id="s8b-bg" z={1.8} haze="#D9E2E2"><CrystalPalace id="s8b-cp" t={t} y={GROUND} /></Lyr>
    <Crowd y={GROUND - 40} n={12} s={1.0} t={t} seed={4} faces cheer={1} />
    {ST({ t, x: 280, y: 2080, s: 1.7, id: "s8b-l", kit: LADY54("#3A5A6A"), expr: "laugh", look: -4, pose: { armL: [150, 20], armR: [-150, -20] }, both: true, gr: "open", gl: "open" })}
    {ST({ t, x: 820, y: 2120, s: 1.8, id: "s8b-m", kit: MAN("#5A4A3A", "none"), flip: true, expr: "laugh", look: -4, pose: { armL: [14, 8], armR: [-170, -20] }, gr: "hold",
      hold: <g transform={`translate(0 -20) rotate(${Math.sin(t * 0.5) * 20})`}><TopHat s={0.5} /></g> })}</Lit>;
};
// 9. Three years later, | the first passenger elevator opened in a New York store.
const S9: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="morning"><Sky l="day" id="s9-sky" />
    <Lyr id="s9-bg" z={0.4} haze="#DCE6EA"><Big k={1.25} y={1750}><Haughwout x={-60} y={1750} w={1200} id="s9h" /></Big></Lyr>
    <rect x={-300} y={1750} width={1700} height={600} fill="#8E8A84" /><path d="M-300 1750 H 1400" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-300 ${1790 + i * i * 10} H 1400`} stroke="#7A766E" strokeWidth={4} />)}
    {ST({ t, x: lerp(120, 380, kk(u, 0.2, 0.9)), y: 1930, s: 1.25, id: "s9l", kit: LADY54("#5A3A6A"), expr: "happy", look: 6, pose: REST })}
    {ST({ t, x: lerp(-60, 220, kk(u, 0.25, 0.95)), y: 1960, s: 1.3, id: "s9m", kit: MAN("#2E3B55", "top"), expr: "happy", look: 6, pose: REST })}
    <Screen><Tag x={60} y={1640} k={kk(u, 0.0, 0.2)} text="1857" size={64} /><Tag x={60} y={1750} k={kk(u, 0.3, 0.5)} text="1ST PASSENGER ELEVATOR" size={52} /></Screen></Lit>;
};
// 10. And that's why, today, | every elevator has a brake | that grabs the rails if it falls too fast.
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.3]);
  if (c === 0) return <Lit l="night"><Sky l="night" id="s10-sky" /><Skyline y={1900} />
    <Glow id="s10-g" x={540} y={1500} r={700} color="#FFD27A" op={0.15} />
    <Screen><Tag x={60} y={1720} k={kk(u, 0.15, 0.25)} text="TODAY" size={64} /></Screen></Lit>;
  const v = (u - 0.3) / 0.7, fall = kk(v, 0.25, 0.4), clamp = kk(v, 0.4, 0.47);
  const carY = 1500 + 160 * fall;
  return <Lit l="inside"><rect x={-300} y={-300} width={1700} height={2600} fill="#2E363E" />
    <Shaft x={540} y={2300} h={2600} carY={carY} id="s10s" clamp={clamp}>
      {ST({ t, x: 400, y: carY - 30, s: 0.62, id: "s10p1", kit: PHONE, expr: clamp > 0.5 ? "shocked" : "calm", look: 4, pose: { armL: [60, 100], armR: [-16, -6] }, gl: "hold" })}
      {ST({ t, x: 650, y: carY - 30, s: 0.6, id: "s10p2", kit: PHONE2, flip: true, expr: clamp > 0.5 ? "shocked" : "happy", look: 4, pose: REST })}
    </Shaft>
    {clamp > 0 && <><Glow id="s10-c1" x={256} y={carY - 8} r={140} color="#FF7A3A" op={0.7 * clamp} /><Glow id="s10-c2" x={824} y={carY - 8} r={140} color="#FF7A3A" op={0.7 * clamp} />
      <Sparks x={256} y={carY} k={(v - 0.4) / 0.3} n={10} color="#FFC87A" /><Sparks x={824} y={carY} k={(v - 0.4) / 0.3} n={10} seed={3} color="#FFC87A" /></>}
    <Screen><Tag x={60} y={1720} k={kk(v, 0.45, 0.6)} text="SAFETY BRAKE" size={64} /></Screen></Lit>;
};
// 11. So... would you have stood on that platform? -> ends on the shot 1 frame (loop)
const S11: ShotFn = ({ t, d }) => {
  const u = t / d;
  return <Lit l="noon"><Demo t={t} id="s1" axe={0} ex={u < 0.7 ? "sly" : "determined"} />
    <Screen><g opacity={kk(u, 0.27, 0.33) * (1 - kk(u, 0.88, 0.97))}><Burst x={540} y={1380} s={popS(t, 0.28 * d) * 0.6} text="WOULD YOU?" size={120} /></g></Screen></Lit>;
};

// ---------- design check (not in the video) ----------
const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    {[OTIS, WORKER, LADY54("#6A3A4A"), MAN("#3A3A46", "top")].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 700, s: 0.95, id: `ol${i}`, kit: k, expr: ["determined", "worried", "shocked", "happy"][i], pose: REST })}</g>)}
    <g transform="translate(540 1850) scale(0.62)"><Tower x={0} y={0} py={PY} taut={1} id="olt" /></g>
    <g transform="translate(900 1600) scale(0.5)"><Axe x={0} y={0} rot={20} /></g>
  </CheckCtx.Provider></Lit>
);
const KITTEST: ShotFn = ({ t }) => (
  <Lit l="morning"><rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    <g transform="translate(40 700) scale(0.5)"><Haughwout x={0} y={0} w={1200} id="kth" /></g>
    <g transform="translate(560 1900) scale(0.3)"><Shaft x={540} y={0} h={2400} carY={-600} id="kts" clamp={1} /></g>
    <g transform="translate(40 1900) scale(0.62)"><Tower x={260} y={0} py={500} taut={0} cut={1} id="ktt" /></g>
  </Lit>
);

export const OTIS_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "day" }, { fn: S2, light: "day" }, { fn: S3, light: "sepia" }, { fn: S4, light: "interior" }, { fn: S5, light: "day" },
  { fn: S6, light: "day" }, { fn: S7, light: "day" }, { fn: S8, light: "day" }, { fn: S9, light: "day" }, { fn: S10, light: "night" },
  { fn: S11, light: "day" }, { fn: LINEUP, light: "day" }, { fn: KITTEST, light: "day" },
];

// cameras: [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut. K0 = shot 1 start = shot 11 end (loop).
type K5 = [number, number, number, number, number];
const K0: K5 = [0, 600, 800, 1.0, 0];
const FACE = (z: number): [number, number, number] => [OTIS_FACE[0], OTIS_FACE[1] + 40, z];
const C = (kr: K5[], whips?: number[], hits?: number[]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr, whips, hits });
export const OTIS_CAMS: Cam[] = [
  C([K0, [0.61, 600, 830, 1.08, 0], [0.62, ...FACE(2.2), 0], [1, ...FACE(2.5), 0]], [0.62], [0.38]),
  C([[0, 540, 1000, 0.82, 0], [0.54, 520, 1060, 0.9, 0], [0.55, 540, 1500, 1.0, 0], [1, 540, 1450, 1.1, 0]], [0.55], [0.09]),
  C([[0, 540, 900, 1.0, 0], [0.47, 540, 1000, 1.1, 0], [1, 540, 1500, 1.0, 0]], undefined, [0.47, 0.73]),
  C([[0, 520, 1350, 1.05, 0], [0.44, 500, 1300, 1.15, 0], [0.45, 640, 1000, 1.0, 0], [1, 700, 1000, 1.3, 0]], [0.45], [0.63]),
  C([[0, 540, 1250, 1.1, 0], [0.39, 540, 1200, 1.2, 0], [0.4, 520, 1500, 1.0, 0], [1, 520, 1150, 1.08, 0]], [0.4], [0.73]),
  C([[0, ...FACE(2.0), 0], [0.57, ...FACE(2.3), 0], [0.58, 560, 1100, 1.0, 0], [1, 540, 1000, 1.15, 0]], [0.58], [0.8]),
  C([[0, 520, 1150, 1.25, 0], [0.35, 520, 1250, 1.1, 0], [0.36, 640, 1000, 1.0, 0], [0.81, 700, 1000, 1.3, 0], [0.82, ...FACE(2.0), 0], [1, ...FACE(2.3), 0]], [0.36, 0.82], [0.12, 0.39]),
  C([[0, ...FACE(2.1), 0], [0.57, ...FACE(2.4), 0], [0.58, 540, 1450, 1.0, 0], [1, 540, 1400, 1.08, 0]], [0.58], [0.35]),
  C([[0, 540, 700, 1.0, 0], [1, 540, 1350, 1.05, 0]]),
  C([[0, 540, 1300, 1.0, 0], [0.29, 540, 1400, 1.1, 0], [0.3, 540, 1330, 1.7, 0], [1, 540, 1420, 1.9, 0]], [0.3], [0.59]),
  C([[0, ...FACE(2.3), 0], [0.6, ...FACE(1.6), 0], [1, 600, 800, 1.0, 0]]),
];
export const OTIS_KEYS: string[][] = [
  ["cut", "only", "rope"], ["1854", "crowd"], ["snapped", "fell"], ["otis", "brake"], ["few", "prove", "scary"], ["signal", "cut"],
  ["drops", "stops", "grabbed"], ["safe"], ["three", "first", "passenger"], ["today", "every", "brake", "rails"], ["would", "you", "platform"],
];
