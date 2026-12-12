// Emotional Shorts · Day 1 (Son -> Father) · script v3 (16 shots), stickman cast on built sets; earlier look notes (clarity pass after studying the reference Short):
// ink outlines on figures + props, simple eyes, soft darker backgrounds, dark top, drifting motes, dark bubbles,
// small warm practical lights. Script: videos/2026-12-11-day01-son-father/script.md. Text bubbles only (no voice).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { BOLD, MONO, rng, W, H } from "./kit";
import { SetRoom, SetBusStop, SetWarehouse, SetRainStreet, SetBedroom, Box, AlarmClock, ink, SetKitchen, Table as KTable, Bills, DueNotice, Thermos as KThermos, Baby, Contact, F_KIT, Mug as KMug, Boot as BrokenShoe, Chair as KChair } from "./day01-sets";
import { Stick } from "./day01-cast";
import { Rain, SetBus, BusSeat, SetRoad, SetOffice, STEP_TOP, SetLiving, Car, Letter, Plate as Plate1, Bread, Cake, OfficeBox, Couch, SideTable } from "./day01-sets2";
import { Arm, ClipCtx, Fig, FigProps, Glow, la, lerp, Look, Soft, useClip, walk, win, clamp01, ease } from "./people";

/* ---------- palette + cast ---------- */
const BG = "#24282c", ENV = "#3A3F45", MID = "#50565D", SLATE = "#6B7178", INKC = "#121416", WARM = "#ffcf8a";
const HERO: Look = { skin: "#ffffff", hair: "#e9ecef", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" };
const SON: Look = { skin: "#a3a9af", hair: "#3e4349", style: "messy", top: SLATE, bottom: "#4a4f55", shoe: "#8d939a" };
const GW1: Look = { skin: "#8d939a", hair: "#3a3e43", style: "short", top: "#5c6168", bottom: "#454a50", shoe: "#33373b" };
const GW2: Look = { skin: "#959ba1", hair: "#2f3338", style: "side", top: "#646a71", bottom: "#41464c", shoe: "#33373b" };
export const breathe = (f: number, k = 1) => Math.sin(f * 0.07) * 1.2 * k;
const P: React.FC<FigProps & { worn?: boolean; brow?: number; tear?: number }> = (p) => <Stick eye="open" {...(p as any)} />;

/* ---------- look helpers ---------- */
export const Defs: React.FC = () => (
  <defs>
    <filter id="d1ink" filterUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
      <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="d" />
      <feFlood floodColor={INKC} />
      <feComposite in2="d" operator="in" result="o" />
      <feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <filter id="d1soft" filterUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}><feGaussianBlur stdDeviation={2.4} /></filter>
    <filter id="d1soft2" filterUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}><feGaussianBlur stdDeviation={1.3} /></filter>
    <linearGradient id="d1top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.88} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient>
  </defs>
);
/** Background layer: slightly blurred and darkened so the outlined foreground reads first. */
const Back: React.FC<{ dark?: number; sharp?: boolean; children: React.ReactNode }> = ({ dark = 0.22, sharp, children }) => (
  <g>
    <g filter={sharp ? undefined : "url(#d1soft)"}>{children}</g>
    <rect width={W} height={H} fill="#000" opacity={dark} />
    <rect width={W} height={900} fill="url(#d1top)" />
  </g>
);
/** Outlined props / furniture. */
export const Inked: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#d1ink)">{children}</g>;
export const Motes: React.FC<{ seed: number; n?: number; c?: string; o?: number }> = ({ seed, n = 26, c = "#e8ebee", o = 0.22 }) => {
  const { f } = useClip();
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x0 = r() * W, y0 = 700 + r() * 1100, sp = 0.3 + r() * 0.6, rr = 2 + r() * 3.5;
    return <circle key={i} cx={x0 + Math.sin(f * 0.02 + i) * 30} cy={((y0 - f * sp) % 1300 + 1300) % 1300 + 600} r={rr} fill={c} opacity={o * (0.5 + 0.5 * Math.sin(f * 0.05 + i * 1.7))} />; })}</g>;
};
export const Bubble: React.FC<{ x: number; y: number; w: number; lines: string[]; tail: [number, number]; fs?: number }> = ({ x, y, w, lines, tail, fs = 50 }) => {
  const h = lines.length * fs * 1.25 + 56;
  const bx = Math.min(Math.max(tail[0], x + 60), x + w - 60);
  return (
    <g>
      <path d={`M${bx - 24},${y + h - 2} L${tail[0]},${tail[1]} L${bx + 24},${y + h - 2} Z`} fill="#17191c" stroke="#dfe3e6" strokeWidth={3} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx={26} fill="#17191c" stroke="#dfe3e6" strokeWidth={3} />
      <rect x={bx - 22} y={y + h - 6} width={44} height={10} fill="#17191c" />
      {lines.map((t, i) => <text key={i} x={x + w / 2} y={y + 28 + fs + i * fs * 1.25 - 6} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={fs} fill="#f2f4f6" letterSpacing={1}>{t}</text>)}
    </g>
  );
};
export const Pop: React.FC<{ t: number; cx: number; cy: number; children: React.ReactNode }> = ({ t, cx, cy, children }) => {
  const e = ease(t);
  return <g opacity={clamp01(t * 1.4)} transform={`translate(${cx} ${cy}) scale(${0.88 + 0.12 * e}) translate(${-cx} ${-cy})`}>{children}</g>;
};
export const AgeTag: React.FC<{ t: string }> = ({ t }) => {
  const { f } = useClip();
  const k = win(f, 6, 20);
  return (
    <g opacity={k} transform={`translate(0 ${-20 * (1 - k)})`}>
      <rect x={W / 2 - 150} y={300} width={300} height={84} rx={14} fill="#17191c" stroke="#dfe3e6" strokeWidth={3} />
      <text x={W / 2} y={360} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={52} fill="#f2f4f6" letterSpacing={6}>{t}</text>
    </g>
  );
};
export const Halo: React.FC<{ id: string; x: number; y: number; r?: number; o?: number; c?: string }> = ({ id, x, y, r = 520, o = 0.14, c = "#e8ecf0" }) => <Glow id={id} x={x} y={y} r={r} rx={r * 0.7} c={c} o={o} />;
export const Cool: React.FC = () => <rect width={W} height={H} fill="#7d97b3" opacity={0.08} />;
const Lamp: React.FC<{ x: number; y: number; id: string; o?: number }> = ({ x, y, id, o = 0.3 }) => (
  <g>
    <line x1={x} y1={0} x2={x} y2={y - 60} stroke="#0e1012" strokeWidth={5} />
    <path d={`M${x - 70},${y} L${x + 70},${y} L${x + 36},${y - 60} L${x - 36},${y - 60} Z`} fill={MID} />
    <ellipse cx={x} cy={y} rx={66} ry={10} fill={WARM} />
    <Glow id={id} x={x} y={y + 380} r={680} rx={600} c={WARM} o={o} />
  </g>
);

/* ---------- props ---------- */
const Thermos: React.FC<{ x: number; y: number; s?: number; r?: number; dent?: number }> = ({ x, y, s = 1, r = 0, dent = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-20} y={-118} width={40} height={118} rx={9} fill="#aab0b6" />
    <rect x={-12} y={-110} width={7} height={100} rx={3} fill="#eef0f2" opacity={0.8} />
    <rect x={-20} y={-84} width={40} height={8} fill="#7d848c" />
    <rect x={-22} y={-140} width={44} height={26} rx={7} fill="#50565d" />
    <rect x={-14} y={-146} width={28} height={8} rx={3} fill="#3a3f45" />
    {dent > 0 && <g opacity={dent}><ellipse cx={9} cy={-50} rx={7} ry={12} fill="#6b7178" /><line x1={-16} y1={-30} x2={-4} y2={-24} stroke="#5c6268" strokeWidth={3} /></g>}
  </g>
);
const Cup: React.FC<{ x: number; y: number; fill?: number }> = ({ x, y, fill = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M22,-40 C46,-40 46,-12 22,-12" fill="none" stroke="#dfe3e6" strokeWidth={9} />
    <rect x={-24} y={-52} width={48} height={52} rx={7} fill="#dfe3e6" />
    {fill > 0 && <rect x={-20} y={-50} width={40} height={6} rx={3} fill="#7d848c" opacity={fill} />}
  </g>
);
const Steam: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>{[0, 1].map((i) => { const k = ((f + i * 30) % 60) / 60; return <path key={i} d={`M${x + (i ? 8 : -8)},${y - 62 - k * 40} c-10,-16 10,-30 0,-46`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.45 * (1 - k)} />; })}</g>
);
const Boot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <BrokenShoe x={x} y={y} s={s} />;
const Digital: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-60} width={180} height={80} rx={14} fill="#3a3f45" />
    <rect x={-78} y={-50} width={156} height={60} rx={8} fill="#0e1012" />
    <text x={-6} y={-6} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={42} fill="#ff8a6a">3:15</text>
    <text x={58} y={-8} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={16} fill="#ff8a6a">AM</text>
  </g>
);
const Breath: React.FC<{ f: number; x: number; y: number }> = ({ f, x, y }) => (
  <g>{[0, 1].map((i) => { const k = ((f + i * 35) % 70) / 70; return <ellipse key={i} cx={x + k * 90} cy={y - k * 40} rx={18 + k * 40} ry={12 + k * 22} fill="#e8ebee" opacity={0.35 * (1 - k) * Math.min(1, k * 6)} />; })}</g>
);

/* ---------- set plates (built first, then items, then people) ---------- */
/** A finished background set, softened a touch so the outlined people and props read first. */
export const Plate: React.FC<{ children: React.ReactNode; dark?: number }> = ({ children, dark = 0.08 }) => (
  <g>
    <g filter="url(#d1soft2)">{children}</g>
    <rect width={W} height={H} fill="#000" opacity={dark} />
    <rect width={W} height={900} fill="url(#d1top)" />
  </g>
);
export const Mouth = (x: number, G: number, s: number, flip = false): [number, number] => [x + (flip ? -1 : 1) * 50 * s, G - 425 * s];

/* ---------- NOW: the son's room ---------- */
const F0 = 1760, S0 = 2.0, TOP0 = F0 + (-300 + 105) * S0; // desk top = 1370
const CUP_X = 495, DOOR_X = 240, THERMOS_X = 452;
const RoomPlate: React.FC<{ f: number; id: string }> = ({ f, id }) => <Plate dark={0.12}><SetRoom f={f} id={id} /></Plate>;
const RoomFront: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Inked>
      <rect x={430} y={TOP0} width={360} height={24} rx={4} fill={MID} />
      <rect x={450} y={TOP0 + 24} width={18} height={F0 - TOP0 - 24} fill={ENV} /><rect x={752} y={TOP0 + 24} width={18} height={F0 - TOP0 - 24} fill={ENV} />
      <path d={`M600,${TOP0} L700,${TOP0} L708,${TOP0 - 8} L606,${TOP0 - 10} Z`} fill="#c9cdd1" />
      <path d={`M592,${TOP0 - 10} L560,${TOP0 - 130} L574,${TOP0 - 134} L606,${TOP0 - 12} Z`} fill="#3a3f45" />
    </Inked>
    <KChair x={915} y={F0} seat={105 * S0} s={1} flip />
    <path d={`M602,${TOP0 - 16} L572,${TOP0 - 126}`} stroke="#dfe7ef" strokeWidth={6} opacity={0.75 + Math.sin(f * 0.05) * 0.05} />
    <Glow id="scr" x={690} y={TOP0 - 120} r={240} c="#dfe7ef" o={0.14} />
  </g>
);
const Son: React.FC<{ f: number; up?: number; turn?: number; brow?: number; tear?: number }> = ({ f, up = 0, turn = 0, brow, tear }) => (
  <P x={900} y={F0} s={S0} flip look={SON} legs="sit" brow={brow} tear={tear} eye={up > 0.5 ? "soft" : "down"} lean={lerp(22, 6, up) + breathe(f)} tilt={lerp(24, 0, up) + turn * 10}
    armF={la([[86, -316], [40, -404]], [[70, -300], [124, -306]], up)} armB={la([[78, -320], [30, -412]], [[62, -302], [112, -312]], up)} />
);
const HeldThermos: React.FC<{ at: [number, number]; r?: number; wear?: number }> = ({ at, r = 0, wear = 1 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r})`}><KThermos x={4} y={70} s={0.78} wear={wear} /></g>
);
const DadDoor: React.FC<{ f: number; grip?: number; look?: number; eye?: "open" | "soft" | "down"; brow?: number }> = ({ f, grip = 0, look = 0, eye = "open", brow }) => {
  const tf: [number, number] = [lerp(66, 70, grip), lerp(-300, -312, grip)];
  return (
    <g>
      <Halo id="dadhalo" x={DOOR_X} y={1220} />
      <P x={DOOR_X} y={F0} s={S0} look={HERO} eye={eye} brow={brow} tilt={look * 12 + breathe(f, 0.6)} lean={breathe(f, 0.4)} worn
        armF={[[40, -300], tf]} armB={[[-4, -288], [-4, -206]]} holdF={<HeldThermos at={tf} />} />
    </g>
  );
};
const LINE1 = ["YOU DON'T KNOW WHAT", "REAL PRESSURE", "FEELS LIKE."];
const EmptyCup: React.FC = () => <Inked><Cup x={CUP_X} y={TOP0} fill={0} /></Inked>;

/* ---------- shots ---------- */
const S1: React.FC = () => {
  const { f } = useClip();
  return (
    <g>
      <Defs /><RoomPlate f={f} id="s1" /><Motes seed={1} c={WARM} o={0.16} />
      <RoomFront f={f} /><EmptyCup />
      <Son f={f} up={win(f, 10, 24) * 0.35} brow={-0.9} />
      <DadDoor f={f} look={win(f, 90, 125)} eye={f > 95 ? "down" : "open"} brow={win(f, 95, 125) * 0.7} />
      <Pop t={win(f, 8, 20)} cx={840} cy={600}>
        <Bubble x={110} y={500} w={860} lines={LINE1} tail={[860, 1040]} fs={60} />
      </Pop>
      <Soft id="s1" v={0.55} />
    </g>
  );
};
const S2: React.FC = () => {
  const { f, d, still } = useClip();
  return (
    <g>
      <Defs /><RoomPlate f={f + 135} id="s2" /><Motes seed={1} c={WARM} o={0.16} />
      <RoomFront f={f + 135} /><EmptyCup />
      <Son f={f + 135} up={0.35 * (1 - win(f, 0, 30))} brow={-0.9} />
      <DadDoor f={f + 135} look={1} grip={win(f, 14, 40)} eye="down" brow={0.7 + win(f, 30, 55) * 0.3} />
      {!still && <g opacity={1 - win(f, 0, 10)}><Bubble x={110} y={500} w={860} lines={LINE1} tail={[860, 1040]} fs={60} /></g>}
      {!still && <rect width={W} height={H} fill="#8a96a3" opacity={win(f, d - 30, d - 8) * 0.35} />}
      {!still && <rect width={W} height={H} fill="#fff" opacity={win(f, d - 10, d)} />}
      <Soft id="s2" v={0.6} />
    </g>
  );
};

/** AGE 17: bus stop, 4 AM, cold breath, brand-new thermos held to his chest. */
const SBus17: React.FC = () => {
  const { f } = useClip();
  const G = 1780, s = 2.1, x = 640;
  const at: [number, number] = [62, -300];
  return (
    <g>
      <Defs /><Plate><SetBusStop f={f} id="b17" /></Plate><Motes seed={3} o={0.2} />
      <Halo id="h17" x={x} y={1250} o={0.12} />
      <P x={x} y={G} s={s} look={HERO} eye="down" tilt={6 + breathe(f)} lean={2 + Math.sin(f * 0.06)}
        armF={[[40, -300], at]} armB={[[30, -296], [56, -298]]} holdF={<HeldThermos at={at} wear={0} />} />
      <Breath f={f} x={Mouth(x, G, s)[0]} y={Mouth(x, G, s)[1]} />
      <Cool /><Soft id="s17" v={0.65} />
    </g>
  );
};

/** AGE 18: reads his college acceptance letter, folds it, sets it down by the thermos. */
const SLetter18: React.FC = () => {
  const { f } = useClip();
  const G = 1790, s = 2.1, x = 720, tableTop = G - 280;
  const put = win(f, 42, 64), away = win(f, 64, 80);
  const read: Arm = [[40, -300], [86, -330]], down: Arm = [[46, -270], [100, -250]];
  const arm = la(read, down, put);
  const hw: [number, number] = [x - arm[1][0] * s, G + arm[1][1] * s];
  return (
    <g>
      <Defs /><Plate><SetKitchen f={f} id="k18" /></Plate><Motes seed={8} c={WARM} o={0.14} />
      <KTable x={330} y={G} w={440} h={280} />
      <KThermos x={190} y={tableTop} s={1.15} wear={0} />
      <Halo id="h18" x={x} y={1250} o={0.12} />
      <P x={x} y={G} s={s} flip look={HERO} brow={away * 0.8} eye={away > 0.5 ? "soft" : "down"} tilt={lerp(16, 6, put) - away * 14} lean={4 + breathe(f)}
        armF={arm} armB={[[-4, -288], [-4, -206]]} />
      <Letter x={lerp(hw[0], 360, put)} y={lerp(hw[1] + 120, tableTop, put)} s={lerp(1.15, 0.7, put)} r={lerp(0, -10, put)} fold={put} />
      <Cool /><Soft id="s18" v={0.6} />
    </g>
  );
};

/** AGE 19: warehouse after hours; the others clock out, he keeps carrying boxes. */
const SWare19: React.FC = () => {
  const { f, d } = useClip();
  const G = 1780, s = 2.1, p = clamp01(f / d);
  const w = walk(f * 0.22, 0.6), w1 = walk(f * 0.24 + 1, 0.8), w2 = walk(f * 0.24 + 2.5, 0.8);
  const x = lerp(760, 560, p);
  return (
    <g>
      <Defs /><Plate><SetWarehouse f={f} id="w19" /></Plate>
      <g opacity={0.75}>
        <P x={lerp(520, 980, p)} y={1700} s={1.3} look={GW1} legsCustom={w1.legs} armF={w1.armF} armB={w1.armB} dim={0.6} />
        <P x={lerp(400, 860, p)} y={1705} s={1.3} look={GW2} legsCustom={w2.legs} armF={w2.armF} armB={w2.armB} dim={0.6} />
      </g>
      <Motes seed={4} c={WARM} o={0.18} />
      <Box x={150} y={G} w={190} h={150} /><Box x={150} y={G - 150} w={160} h={130} c="#9aa0a6" />
      <KThermos x={300} y={G} s={1.2} wear={0.2} />
      <Halo id="h19" x={x} y={1260} o={0.14} />
      <P x={x} y={G} s={s} flip look={HERO} brow={0.4} legsCustom={w.legs} lean={10 + breathe(f)} tilt={12} eye="down"
        armF={[[60, -330], [118, -350]]} armB={[[50, -326], [108, -356]]}
        holdF={<Box x={150} y={-296} w={130} h={110} />} />
      <Cool /><Soft id="s19" v={0.65} />
    </g>
  );
};

/** AGE 22: two jobs; asleep sitting up on the night bus, thermos in his lap. */
const SNightBus22: React.FC = () => {
  const { f } = useClip();
  const G = 1780, s = 2.1, x = 470;
  const sway = Math.sin(f * 0.22) * 3;
  const at: [number, number] = [86, -282];
  return (
    <g>
      <Defs />
      <g transform={`translate(0 ${sway * 0.5})`}>
        <Plate><SetBus f={f} id="n22" /></Plate>
        <BusSeat x={x + 460} y={G} seat={222} />
        <BusSeat x={x + 40} y={G} seat={222} />
        <Halo id="h22" x={x} y={1300} o={0.12} />
        <P x={x} y={G} s={s} look={HERO} legs="sit" eye="shut" tilt={24 + sway} lean={6}
          armF={[[56, -292], at]} armB={[[44, -294], [80, -270]]} holdF={<HeldThermos at={at} wear={0.3} />} />
      </g>
      <Cool /><Soft id="s22" v={0.6} />
    </g>
  );
};

/** AGE 24: rain; stops at a warm restaurant window, then eats plain bread from his pocket. */
const SRain24: React.FC = () => {
  const { f } = useClip();
  const G = 1780, s = 2.1;
  const wk = win(f, 0, 40), x = lerp(60, 300, wk);
  const w = walk(f * 0.24, 0.65);
  const look = win(f, 42, 58), eat = win(f, 62, 80);
  const arm = la([[40, -300], [56, -240]], [[60, -330], [60, -410]], eat);
  return (
    <g>
      <Defs /><Plate><SetRainStreet f={f} id="r24" rain={false} /></Plate>
      <Halo id="h24" x={x} y={1250} o={0.12} />
      <P x={x} y={G} s={s} look={HERO} brow={look * 0.7} eye={look > 0.5 && eat < 0.5 ? "soft" : "down"} legsCustom={wk < 1 ? w.legs : undefined} lean={6} tilt={lerp(12, -8, look) + eat * 10}
        armF={arm} armB={[[-4, -290], [-4, -212]]}
        holdB={<HeldThermos at={[-4, -212]} wear={0.4} />}
        holdF={eat > 0.05 ? <Bread x={arm[1][0] + 6} y={arm[1][1] + 14} s={0.8} r={-20} /> : undefined} />
      <Rain f={f} G={G} />
      <Cool /><Soft id="s24" v={0.6} />
    </g>
  );
};

/** AGE 27: his old car breaks down in the rain; he pushes it alone. */
const SCar27: React.FC = () => {
  const { f, d } = useClip();
  const G = 1800, s = 1.8, p = clamp01(f / d);
  const cx = lerp(-120, -175, p);
  const x = cx + 632 + 335;
  const w = walk(f * 0.12, 0.9);
  return (
    <g>
      <Defs /><Plate><SetRoad f={f} id="c27" /></Plate>
      <Car x={cx} y={G} s={2} f={f} />
      <Halo id="h27" x={x} y={1350} o={0.12} />
      <P x={x} y={G} s={s} flip look={HERO} brow={0.9} eye="shut" legsCustom={w.legs} lean={42} tilt={-24}
        armF={[[90, -345], [151, -331]]} armB={[[86, -350], [146, -338]]} />
      <Rain f={f} G={G} />
      <Cool /><Soft id="s27" v={0.6} />
    </g>
  );
};

/** AGE 33: one plate of food. He slides it to his little son: "I already ate." His side stays empty. */
const SPlate33: React.FC = () => {
  const { f } = useClip();
  const G = 1790, s = 2.1, x = 290, kx = 840, ks = 1.35, top = G - 280;
  const slide = win(f, 10, 34), back = win(f, 38, 54);
  const px = lerp(450, 690, slide);
  const reach = (px - x) / s;
  const armF: Arm = back > 0 ? la([[64, -280], [reach, -232]], [[40, -290], [70, -250]], back) : [[64, -280], [reach, -232]];
  const bite = Math.max(0, Math.sin((f - 50) * 0.25)) * win(f, 48, 56);
  return (
    <g>
      <Defs /><Plate><SetKitchen f={f} id="k33" /></Plate><Motes seed={9} c={WARM} o={0.14} />
      <KChair x={x - 15} y={G} seat={225} />
      <KChair x={kx + 10} y={G} seat={175} s={0.85} flip />
      <KTable x={560} y={G} w={520} h={280} />
      <Halo id="h33" x={x} y={1250} o={0.12} />
      <P x={x} y={G} s={s} look={HERO} legs="sit" eye="soft" brow={win(f, 44, 60) * 0.7} tilt={10} lean={6 + breathe(f)} armF={armF} armB={[[30, -290], [60, -240]]} />
      <P x={kx} y={G} s={ks} flip look={SON} legs="sit" eye="open" tilt={6 - bite * 6} lean={4}
        armF={la([[50, -300], [104, -250]], [[50, -310], [58, -390]], bite)} armB={[[40, -300], [90, -250]]} />
      <Plate1 x={px} y={top} s={1.1} food={1} />
      <Pop t={win(f, 34, 44)} cx={300} cy={720}>
        <Bubble x={40} y={620} w={560} lines={["I ALREADY ATE."]} tail={[x + 40, 960]} fs={52} />
      </Pop>
      <Cool /><Soft id="s33" v={0.6} />
    </g>
  );
};

/** AGE 36: laid off. Sits on the office steps with his box, head down, then lifts his head. */
const SBox36: React.FC = () => {
  const { f } = useClip();
  const G = 1800, s = 2.1, x = 520;
  const up = win(f, 28, 50);
  return (
    <g>
      <Defs /><Plate><SetOffice f={f} id="o36" stepEdge={x + 30} /></Plate><Motes seed={11} o={0.18} />
      <OfficeBox x={300} y={STEP_TOP} s={0.95} />
      <KThermos x={140} y={STEP_TOP} s={1.1} wear={0.7} />
      <Halo id="h36" x={x} y={1300} o={0.12} />
      <P x={x} y={G} s={s} look={HERO} legs="sit" worn brow={lerp(1, 0.35, up)} eye={up > 0.5 ? "open" : "down"} lean={lerp(22, 4, up) + breathe(f)} tilt={lerp(26, -2, up)}
        armF={la([[60, -290], [104, -240]], [[50, -290], [96, -222]], up)} armB={la([[52, -292], [96, -244]], [[40, -292], [88, -224]], up)} />
      <Cool /><Soft id="s36" v={0.6} />
    </g>
  );
};

/** AGE 38: home late from a shift. Candles burnt out, son asleep on the couch; he covers him with his jacket. */
const SBday38: React.FC = () => {
  const { f } = useClip();
  const G = 1800, s = 2.1, x = 290;
  const drape = win(f, 50, 82);
  const reachA: Arm = [[50, -310], [96, -300]], reachB: Arm = [[64, -290], [122, -196]];
  return (
    <g>
      <Defs /><Plate><SetLiving f={f} id="l38" /></Plate><Motes seed={12} c={WARM} o={0.14} />
      <Couch x={630} y={G} w={600} />
      <g transform="translate(905 1574) rotate(-90)">
        <P x={0} y={0} s={1.15} look={SON} eye="shut" armF={[[4, -290], [10, -220]]} armB={[[-4, -290], [-2, -220]]} />
      </g>
      <g opacity={drape} transform={`translate(0 ${-(1 - drape) * 160})`}>
        <path d="M470,1604 Q470,1528 560,1522 L790,1530 Q812,1566 800,1608 Z" fill="#5c6268" {...ink(5)} />
        <path d="M520,1560 L560,1600 M640,1530 L640,1600" stroke="#4a5057" strokeWidth={4} />
      </g>
      <SideTable x={950} y={G} w={200} h={210} />
      <Cake x={950} y={G - 210} s={0.75} f={f} />
      <Halo id="h38" x={x} y={1250} o={0.12} />
      <P x={x} y={G} s={s} look={HERO} worn brow={0.9} eye="soft" lean={lerp(6, 28, drape)} tilt={lerp(10, 12, drape)}
        armF={la(reachA, reachB, drape)} armB={la([[44, -300], [88, -296]], [[56, -290], [114, -206]], drape)} />
      <Cool /><Soft id="s38" v={0.6} />
    </g>
  );
};

/** AGE 30: 2 AM. Kitchen. He stands rocking his sleeping baby, eyes on the PAST DUE bills under the lamp. */
const SBaby30: React.FC = () => {
  const { f } = useClip();
  const G = 1790, s = 2.1;
  const sway = Math.sin(f * 0.07);
  const x = 790 + sway * 10;
  const look = win(f, 40, 70);
  const tableTop = G - 300;
  // arms cradle the baby in front of the chest (figure faces left)
  const elbow: [number, number] = [34, -282], hand: [number, number] = [92, -318];
  const wx = (lx: number) => x - lx * s, wy = (ly: number) => G + ly * s;
  return (
    <g>
      <Defs />
      <g filter="url(#d1soft2)"><SetKitchen f={f} id="k6" /></g>
      <rect width={W} height={900} fill="url(#d1top)" />
      <Motes seed={6} c={WARM} o={0.14} />
      {/* table under the lamp, with the bills and the thermos */}
      <Contact x={330} y={G - 20} w={460} />
      <KTable x={330} y={G - 20} w={440} h={280} />
      <KThermos x={170} y={tableTop + 0} s={1.15} wear={0.5} />
      <Bills x={330} y={tableTop} n={4} />
      <DueNotice x={420} y={tableTop - 6} s={0.95} r={-8} />
      {/* dad, standing, rocking the baby */}
      <Halo id="s6h" x={x - 40} y={1250} o={0.12} />
      <P x={x} y={G} s={s} flip look={HERO} brow={0.5} eye="soft" lean={4 + sway * 2} tilt={lerp(26, 18, look) + sway * 3}
        armB={[[40, -296], [104, -300]]} armF={[elbow, hand]} />
      <Baby x={wx(66)} y={wy(-318)} s={0.92} r={-6 + sway * 3} f={f} />
      {/* front forearm drawn over the bundle so it reads as cradled */}
      <path d={`M${wx(elbow[0])},${wy(elbow[1])} Q${wx(60)},${wy(-262)} ${wx(hand[0])},${wy(hand[1]) + 18}`} fill="none" stroke={INKC} strokeWidth={15 * s + 13} strokeLinecap="round" />
      <path d={`M${wx(elbow[0])},${wy(elbow[1])} Q${wx(60)},${wy(-262)} ${wx(hand[0])},${wy(hand[1]) + 18}`} fill="none" stroke="#ffffff" strokeWidth={15 * s} strokeLinecap="round" />
      <circle cx={wx(hand[0])} cy={wy(hand[1]) + 18} r={11 * s} fill="#ffffff" stroke={INKC} strokeWidth={6.4} paintOrder="stroke" />
      <Cool />
      <Soft id="s6" v={0.6} />
    </g>
  );
};

/** AGE 41: 3:15 AM; rubs his back; broken shoes; reaches for the dented thermos. */
const SAlarm41: React.FC = () => {
  const { f } = useClip();
  const F = 1740, s = 2.1, seat = F - 105 * s;
  const rub = Math.sin(f * 0.3) * 8 * (1 - win(f, 24, 30));
  const reach = win(f, 30, 52);
  return (
    <g>
      <Defs />
      <Plate dark={0.12}><SetBedroom f={f} id="b41" /></Plate>
      <Motes seed={7} o={0.14} />
      <Inked>
        <rect x={-40} y={seat} width={520} height={F - seat - 60} rx={10} fill="#3a3f45" />
        <rect x={-40} y={seat - 24} width={520} height={30} rx={14} fill="#454a50" />
        <rect x={20} y={seat - 74} width={170} height={52} rx={20} fill="#50565d" />
        <rect x={660} y={seat - 40} width={360} height={F - seat + 40} fill="#2c3035" />
        
        <Boot x={150} y={F} s={1.4} /><Boot x={250} y={F} s={1.4} />
      </Inked>
      <KThermos x={752} y={seat - 40} s={1.15} wear={1} />
      <AlarmClock x={910} y={seat - 40} s={1.05} />
      <Glow id="s7c" x={910} y={seat - 90} r={300} c="#ff8a6a" o={0.16} />
      <Halo id="s7h" x={400} y={1300} o={0.12} />
      <P x={400} y={F} s={s} look={HERO} legs="sit" brow={0.7} eye={reach > 0.4 ? "open" : "shut"} lean={lerp(16, 26, reach) + breathe(f)} tilt={lerp(18, 6, reach)}
        armB={[[-20, -290], [-40 + rub * 0.2, -236 + rub]]}
        armF={la([[60, -290], [100, -240]], [[84, -330], [118, -322]], reach)} />
      <Cool />
      <Soft id="s7" v={0.7} />
    </g>
  );
};

/** Back to NOW: quiet. Same framing as the opening. */
const SQuiet: React.FC = () => {
  const { f, still } = useClip();
  return (
    <g>
      <Defs /><RoomPlate f={f} id="s14" /><Motes seed={1} c={WARM} o={0.16} />
      <RoomFront f={f} /><EmptyCup />
      <Son f={f} up={0} brow={-0.4} />
      <DadDoor f={f} look={0.6} grip={1} eye="soft" brow={0.8} />
      {!still && <rect width={W} height={H} fill="#fff" opacity={1 - win(f, 0, 16)} />}
      <Soft id="s14" v={0.55} />
    </g>
  );
};

/** Payoff: from the doorway he pours tea into the son's mug, walks over, hand on his shoulder, the line. */
const SReply: React.FC = () => {
  const { f } = useClip();
  const pour = win(f, 14, 32) * (1 - win(f, 70, 86));
  const fillCup = win(f, 30, 72);
  const wk = win(f, 88, 124), walking = f > 88 && f < 124;
  const x = lerp(DOOR_X, 560, wk);
  const w = walk((f - 88) * 0.26, 0.6);
  const touch = win(f, 122, 142);
  const up = win(f, 150, 180);
  const hold: Arm = [[40, -300], [66, -300]], over: Arm = [[62, -320], [90, -300]];
  const down: Arm = [[-4, -288], [8, -212]];
  const armF = f < 80 ? la(hold, over, pour) : la(hold, down, win(f, 80, 96));
  const ang = pour * 110;
  const hx = x + armF[1][0] * S0, hy = F0 + armF[1][1] * S0;
  const rad = (ang * Math.PI) / 180, lx = 4, ly = -43;
  const spx = hx + S0 * (lx * Math.cos(rad) - ly * Math.sin(rad)), spy = hy + S0 * (lx * Math.sin(rad) + ly * Math.cos(rad));
  const shoulder: Arm = [[70, -330], [118, -286]];
  return (
    <g>
      <Defs /><RoomPlate f={f} id="s15" /><Motes seed={1} c={WARM} o={0.16} />
      <RoomFront f={f} />
      <Son f={f} up={up * 0.8} brow={lerp(-0.4, 0.9, up)} />
      <Inked><Cup x={CUP_X} y={TOP0} fill={fillCup} /></Inked>
      {fillCup > 0.5 && <Steam x={CUP_X} y={TOP0} f={f} />}
      {pour > 0.8 && fillCup > 0 && fillCup < 1 && <path d={`M${spx},${spy} Q${CUP_X + 4},${spy + 30} ${CUP_X},${TOP0 - 46}`} fill="none" stroke="#c9b08a" strokeWidth={8} strokeLinecap="round" opacity={(pour - 0.8) * 5} />}
      <Halo id="s15h" x={x} y={1220} />
      <P x={x} y={F0} s={S0} look={HERO} worn brow={0.4} eye={touch > 0.5 ? "soft" : "open"} legsCustom={walking ? w.legs : undefined} lean={lerp(2, 6, pour + touch) + breathe(f, 0.5)} tilt={lerp(6, 16, pour) + touch * 2}
        armF={armF} armB={la(walking ? w.armB : [[-4, -288], [-4, -206]], shoulder, touch)}
        holdF={f < 80 ? <HeldThermos at={armF[1]} r={ang} /> : undefined} />
      {f >= 80 && (() => { const t = win(f, 80, 96); const h = la(hold, down, 0)[1]; const sx = x + (h[0] + 4) * S0, sy = F0 + (h[1] + 70) * S0;
        return <KThermos x={lerp(sx, THERMOS_X, t)} y={lerp(sy, TOP0, t)} s={0.78 * S0} wear={1} />; })()}
      <Pop t={win(f, 128, 144)} cx={560} cy={620}>
        <Bubble x={90} y={420} w={900} lines={["YOU'RE RIGHT, SON—", "I JUST WANT YOUR", "MORNINGS EASIER", "THAN MINE."]} tail={[x + 30, 880]} fs={56} />
      </Pop>
      <Soft id="s15" v={0.55} />
    </g>
  );
};

/** End: closer on the son and the steaming mug; Dad walks out with the old thermos; fade. */
const SEnd: React.FC = () => {
  const { f, d, still } = useClip();
  const wk = win(f, 10, 80);
  const w = walk(f * 0.24, 0.6);
  const turn = win(f, 30, 70);
  return (
    <g>
      <Defs /><RoomPlate f={f} id="s16" /><Motes seed={1} c={WARM} o={0.16} />
      <RoomFront f={f} />
      <Son f={f} up={0.8 - turn * 0.2} turn={turn} brow={1} tear={win(f, 40, 100)} />
      <KThermos x={THERMOS_X} y={TOP0} s={0.78 * S0} wear={1} />
      <Inked><Cup x={CUP_X} y={TOP0} fill={1} /></Inked>
      <Steam x={CUP_X} y={TOP0} f={f + 240} />
      <P x={lerp(560, 120, wk)} y={F0} s={S0} flip look={HERO} worn legsCustom={wk > 0 && wk < 1 ? w.legs : undefined} tilt={6} dim={lerp(1, 0.8, wk)}
        armF={wk > 0 && wk < 1 ? w.armF : [[-4, -288], [-4, -206]]} armB={w.armB} />
      {!still && <rect width={W} height={H} fill="#000" opacity={win(f, d - 28, d)} />}
      <Soft id="s16" v={0.6} />
    </g>
  );
};

/* ---------- timeline ---------- */
type Tr = "cut" | "dissolve" | "flash";
/** Camera key: at frame `t`, look at (x, y) with zoom z. Moves between keys are eased; the frame never shows past the set edges. */
type Key = [number, number, number, number];
type Shot = { el: React.FC; dur: number; cam: Key[]; tr: Tr; label: string };
// Each montage shot opens on the detail that explains it, then drifts to Dad. Cuts get shorter with the years; the birthday holds longest.
export const DAY01: Shot[] = [
  { el: S1, dur: 135, cam: [[0, 540, 1150, 1.12], [135, 560, 1120, 1.18]], tr: "cut", label: "NOW · the line" },
  { el: S2, dur: 75, cam: [[0, 420, 1200, 1.2], [30, 360, 1170, 1.75], [75, 262, 900, 2.05]], tr: "cut", label: "push-in: hand, then face" },
  { el: SBus17, dur: 96, cam: [[0, 330, 1250, 1.55], [56, 610, 1340, 1.14], [96, 630, 1320, 1.18]], tr: "flash", label: "AGE 17 · bus stop, 4 AM" },
  { el: SLetter18, dur: 90, cam: [[0, 520, 1090, 1.95], [36, 520, 1090, 2.0], [70, 560, 1300, 1.14], [90, 560, 1300, 1.16]], tr: "dissolve", label: "AGE 18 · the letter" },
  { el: SWare19, dur: 84, cam: [[0, 780, 1460, 1.5], [60, 620, 1340, 1.13], [84, 600, 1330, 1.15]], tr: "dissolve", label: "AGE 19 · warehouse" },
  { el: SNightBus22, dur: 78, cam: [[0, 760, 820, 1.6], [50, 520, 1290, 1.18], [78, 500, 1280, 1.22]], tr: "dissolve", label: "AGE 22 · night bus" },
  { el: SRain24, dur: 90, cam: [[0, 790, 1240, 1.75], [30, 780, 1240, 1.78], [58, 430, 1260, 1.35], [90, 320, 1060, 1.8]], tr: "dissolve", label: "AGE 24 · window, then bread" },
  { el: SCar27, dur: 72, cam: [[0, 520, 1560, 1.85], [50, 560, 1420, 1.12], [72, 560, 1410, 1.14]], tr: "dissolve", label: "AGE 27 · the car" },
  { el: SBaby30, dur: 72, cam: [[0, 390, 1460, 1.85], [50, 640, 1220, 1.24], [72, 650, 1200, 1.27]], tr: "dissolve", label: "AGE 30 · bills, then the baby" },
  { el: SPlate33, dur: 72, cam: [[0, 560, 1300, 1.08], [40, 540, 1280, 1.1], [72, 380, 1060, 1.5]], tr: "dissolve", label: "AGE 33 · one plate" },
  { el: SBox36, dur: 60, cam: [[0, 330, 1450, 1.8], [45, 520, 1260, 1.15], [60, 520, 1250, 1.17]], tr: "dissolve", label: "AGE 36 · laid off" },
  { el: SBday38, dur: 105, cam: [[0, 930, 1500, 2.0], [26, 920, 1500, 2.05], [64, 640, 1500, 1.4], [105, 520, 1320, 1.2]], tr: "dissolve", label: "AGE 38 · candles, then the son" },
  { el: SAlarm41, dur: 60, cam: [[0, 840, 1450, 2.0], [40, 520, 1300, 1.15], [60, 520, 1300, 1.17]], tr: "dissolve", label: "AGE 41 · 3:15 AM" },
  { el: SQuiet, dur: 45, cam: [[0, 560, 1150, 1.16], [45, 560, 1150, 1.18]], tr: "cut", label: "back to NOW (quiet)" },
  { el: SReply, dur: 240, cam: [[0, 540, 1150, 1.12], [26, 470, 1250, 1.5], [80, 480, 1250, 1.52], [120, 560, 1130, 1.15], [240, 600, 1100, 1.2]], tr: "cut", label: "the pour, the reply" },
  { el: SEnd, dur: 120, cam: [[0, 700, 1150, 1.25], [55, 830, 1000, 1.75], [80, 830, 1000, 1.75], [120, 500, 1320, 1.95]], tr: "dissolve", label: "his tear, the mug, the thermos" },
];
export const D1_TOTAL = DAY01.reduce((a, b) => a + b.dur, 0);
const XF = 12;
const camAt = (i: number, f: number): [number, number, number] => {
  const K = DAY01[i].cam;
  let k = 0;
  while (k < K.length - 1 && f > K[k + 1][0]) k++;
  const A = K[k], B = K[Math.min(k + 1, K.length - 1)];
  const t = B[0] === A[0] ? 1 : ease((f - A[0]) / (B[0] - A[0]));
  const z = lerp(A[3], B[3], t);
  const hw = W / (2 * z), hh = H / (2 * z);
  const x = Math.min(W - hw, Math.max(hw, lerp(A[1], B[1], t)));
  const y = Math.min(H - hh, Math.max(hh, lerp(A[2], B[2], t)));
  return [x, y, z];
};
const ageOf = (i: number) => (DAY01[i].label.match(/^AGE \d+/) || [""])[0];
/** Screen-fixed overlay (not moved by the camera). */
const Overlay: React.FC<{ i: number }> = ({ i }) => (ageOf(i) ? <AgeTag t={ageOf(i)} /> : null);
const camT = (i: number, f: number) => { const [x, y, z] = camAt(i, f); return `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-x} ${-y})`; };

const Framed: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const S = DAY01[i];
  return (
    <ClipCtx.Provider value={{ f, d: S.dur, still: false }}>
      <g transform={camT(i, f)}><S.el /></g><Overlay i={i} />
    </ClipCtx.Provider>
  );
};

export type Day01VideoProps = { audio?: string };
export const Day01Video: React.FC<Day01VideoProps> = ({ audio }) => {
  const frame = useCurrentFrame();
  let i = 0, start = 0;
  while (i < DAY01.length - 1 && frame >= start + DAY01[i].dur) { start += DAY01[i].dur; i++; }
  const f = frame - start, S = DAY01[i];
  const dissolving = S.tr === "dissolve" && i > 0 && f < XF;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {dissolving && <Framed i={i - 1} f={DAY01[i - 1].dur + f} />}
        <g opacity={dissolving ? ease(f / XF) : 1}><Framed i={i} f={f} /></g>
        {S.tr === "flash" && <rect width={W} height={H} fill="#fff" opacity={1 - win(f, 0, 14)} />}
      </svg>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};

export type Day01ShotProps = { shot: number; frame?: number };
/** One shot at one frame, framed exactly like the video (camera zoom included). */
export const Day01Shot: React.FC<Day01ShotProps> = ({ shot, frame }) => {
  const i = Math.max(0, Math.min(DAY01.length - 1, shot - 1));
  const S = DAY01[i], f = frame ?? Math.round(S.dur * 0.75);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <ClipCtx.Provider value={{ f, d: S.dur, still: true }}>
          <g transform={camT(i, f)}><S.el /></g><Overlay i={i} />
        </ClipCtx.Provider>
      </svg>
    </AbsoluteFill>
  );
};
export const D1BW = 2040, D1BH = 1940;
const BOARD_F = [100, 60, 60, 30, 60, 60, 66, 60, 60, 46, 70, 60, 70, 40, 180, 60];
export const Day01Board: React.FC = () => {
  const cw = 300, ch = 533, g = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D1BW} ${D1BH}`} width="100%" height="100%">
        <text x={g} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 1 · script v3 · 16 shots · stills as framed in the video</text>
        {DAY01.map((S, i) => {
          const x = g + (i % 6) * (cw + 30), y = 80 + Math.floor(i / 6) * (ch + 80), f = BOARD_F[i];
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}>
                <ClipCtx.Provider value={{ f, d: S.dur, still: true }}>
                  <g transform={camT(i, f)}><S.el /></g><Overlay i={i} />
                </ClipCtx.Provider>
              </svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 34} fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{i + 1} · {S.label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
