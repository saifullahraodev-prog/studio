// Stickbelievable Short #10 shots (Bertha Benz, 1888). Cast, poses and light presets live in benz.tsx; props in benz-kit.tsx.
// Hands rule (owner 2026-12-08): one hand on each side of the body, unless both hands do one job (steering, pushing) -> both.
import React from "react";
import { CheckCtx, INK, Kit, Pose } from "./char";
import { Glow, Light, Lyr, Rays, Screen, Sky } from "./cine";
import { ez, P, lerpP, popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { DustPuff, Sparks, SteamRise } from "./fx";
import { CarModern } from "./benedictus-kit";
import { Hand } from "./props";
import { Bucket, Cobbles, CobblerBench, Country, GasLamp, HalfTimber, Ligroin, Motorwagen, Patent, PharmacyFront, PLASTER, RoadMap, Road, RouteSign,
  Signpost, TeleKey, Townhouse, TOWNS, Well, Workshop, BrakeBlock, BRASS, COPPER, IRON, IRON_L, Mat, PAPERC, Tx, WOOD, WOOD_D } from "./benz-kit";
import { shadeOf } from "./char";
import { BERTHA, CLERK, COBBLER, cutOf, EUGEN, kk, KARL, KARL_WORK, LADY, lerp, LINEUP, Lit, MAN, PHARMA, PUSH, RICHARD, SHH, ShotFn, SIT, spr, ST, STEER } from "./benz";
import type { Cam } from "./ShortVideo";

// ---------- shared pieces ----------
const GROUND = 1500;
const RS = { b: 0.8, e: 0.72, r: 0.68 };
const seatY = (rs: number) => -334 + 112 * rs + 4;
const WALK1: Partial<Pose> = { lean: 6, armL: [-24, 20], armR: [26, 30], legL: [-22, -12], legR: [24, -8] };
const WALK2: Partial<Pose> = { lean: 6, armL: [22, 28], armR: [-26, 18], legL: [20, -6], legR: [-20, -14] };
const walk = (t: number, sp = 9) => lerpP(P(WALK1), P(WALK2), (Math.sin((t / sp) * Math.PI) + 1) / 2);
// the family on the bench (inside the Motorwagen group): Richard back, Eugen middle, Bertha at the steering lever
const Riders: React.FC<{ t: number; id: string; boys?: number; be?: any; ee?: any; re?: any; wave?: boolean; bPose?: Partial<Pose>; kitB?: Kit }> =
  ({ t, id, boys = 2, be = "determined", ee = "happy", re = "happy", wave, bPose, kitB = BERTHA }) => (
  <g>
    {boys > 1 && ST({ t, x: -16, y: seatY(RS.r), s: RS.r, id: `${id}-r`, kit: RICHARD, pose: wave ? { ...SIT, armR: [-150, -20] } : SIT, expr: re, gr: wave ? "open" : "rest" })}
    {boys > 0 && ST({ t, x: 50, y: seatY(RS.e), s: RS.e, id: `${id}-e`, kit: EUGEN, pose: wave ? { ...SIT, armR: [-160, -30] } : SIT, expr: ee, gr: wave ? "open" : "rest" })}
    {ST({ t, x: 124, y: seatY(RS.b), s: RS.b, id: `${id}-b`, kit: kitB, pose: bPose ?? STEER, expr: be, gr: "hold", gl: "hold", both: !bPose, look: 6 })}
  </g>
);
// big close-up forearm + hand (same ECU hand as Short #9: outlined cartoon hand, sleeve, lace cuff). Origin = wrist; children in hand space
// (the pinch fingertips sit at (150, -20))
const BigArm: React.FC<{ x: number; y: number; a: number; s: number; grip: "point" | "pinch" | "open" | "fist"; sleeve?: string; lace?: boolean; children?: React.ReactNode; len?: number }> =
  ({ x, y, a, s, grip, sleeve = "#4E3A5A", lace = true, children, len = 900 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d={`M${-len} 0 L -20 0`} stroke={INK} strokeWidth={74} strokeLinecap="round" /><path d={`M${-len} 0 L -20 0`} stroke={sleeve} strokeWidth={64} strokeLinecap="round" />
    <path d={`M${-len} -18 L -40 -18`} stroke="#fff" strokeWidth={6} opacity={0.2} strokeLinecap="round" />
    {lace && <path d="M-34 -40 q 12 8 0 16 q 12 8 0 16 q 12 8 0 16 q 12 8 0 16 q 12 8 0 16" fill="#F7F1E4" stroke={INK} strokeWidth={4} />}
    {children}
    <g transform="translate(-4 0) scale(1.07)"><Hand x={0} y={0} s={1} rot={0} grip={grip} c={INK} arm={8} /></g>
    <Hand x={0} y={0} s={1} rot={0} grip={grip} c="#FBF8F1" arm={8} />
  </g>
);
const Pin: React.FC<{ len?: number }> = ({ len = 300 }) => (
  <g><path d={`M0 0 L ${len} 0`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M0 0 L ${len} 0`} stroke="#C9CDD2" strokeWidth={5} strokeLinecap="round" />
    <circle cx={0} cy={0} r={16} fill="#F4EEE0" stroke={INK} strokeWidth={5} /><circle cx={-5} cy={-5} r={5} fill="#fff" /></g>
);
const Garter: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g transform={`scale(${k})`}>
    <ellipse cx={0} cy={0} rx={90} ry={30} fill="none" stroke={INK} strokeWidth={34} />
    <ellipse cx={0} cy={0} rx={90} ry={30} fill="none" stroke="#C8384A" strokeWidth={26} />
    <ellipse cx={0} cy={0} rx={90} ry={30} fill="none" stroke="#F7E6E8" strokeWidth={4} strokeDasharray="6 10" />
    <path d="M60 -20 l 40 -30 l 6 34 Z M60 -20 l 44 -6 l -20 30 Z" fill="#C8384A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
// buildings at true scale next to the cast: scale about the ground line (street-level framing, roofs mostly out of frame)
const Big: React.FC<{ k?: number; y?: number; children: React.ReactNode }> = ({ k = 1.55, y = GROUND, children }) => <g transform={`translate(540 ${y}) scale(${k}) translate(-540 ${-y})`}>{children}</g>;
const StreetRow: React.FC<{ id: string; lit?: number; y?: number; cs?: number[] }> = ({ id, lit = 0, y = GROUND, cs = [1, 3, 0] }) => (
  <Big y={y}>
    <Townhouse x={-260} y={y} w={520} floors={3} id={`${id}-a`} c={PLASTER[cs[0]]} lit={lit} dormers={2} />
    <Townhouse x={300} y={y} w={560} floors={4} id={`${id}-b`} c={PLASTER[cs[1]]} lit={lit} dormers={2} />
    <Townhouse x={900} y={y} w={520} floors={3} id={`${id}-c`} c={PLASTER[cs[2]]} lit={lit} dormers={2} />
  </Big>
);
const FarRoofs: React.FC<{ c?: string; y?: number }> = ({ c = "#8E7F86", y = 1300 }) => (
  <g fill={c}>{Array.from({ length: 9 }).map((_, i) => { const x = -300 + i * 200, h = 300 + rnd(i * 5) * 260;
    return <path key={i} d={`M${x} ${y} V ${y - h} L ${x + 60} ${y - h - 120} L ${x + 140} ${y - h - 120} L ${x + 200} ${y - h} V ${y} Z`} />; })}
    <path d={`M560 ${y - 640} V ${y - 900} L 600 ${y - 1080} L 640 ${y - 900} V ${y - 640} Z`} /></g>
);
// the workshop yard (shot 1 start = shot 14 end -> seamless loop)
const Yard: React.FC<{ t: number; id: string; open: number; children?: React.ReactNode }> = ({ id, open, children }) => (
  <g>
    <Sky l="dawn" id={`${id}-sky`} />
    <Glow id={`${id}-sun`} x={1040} y={1180} r={620} color="#FFC48A" op={0.6} />
    <Lyr id={`${id}-far`} z={2.4} haze="#EBCFBE"><FarRoofs /></Lyr>
    <Lyr id={`${id}-mid`} z={0.5} haze="#EBCFBE"><Big k={1.3}>
      <Townhouse x={-420} y={GROUND} w={420} floors={3} id={`${id}-h1`} c={PLASTER[4]} lit={0.7} dormers={1} />
      <Workshop x={430} y={GROUND} s={1} id={`${id}-ws`} open={open} lit={0.8 * open} />
      <Townhouse x={800} y={GROUND} w={520} floors={4} id={`${id}-h2`} c={PLASTER[0]} lit={0.6} side={-1} />
    </Big></Lyr>
    <Cobbles y0={GROUND} />
    <Rays id={`${id}-ry`} x={1100} y={900} angle={-62} spread={26} len={1500} color="#FFD7A8" op={0.32} />
    {children}
    <Lyr id={`${id}-fg`} z={-1.4}><GasLamp x={-30} y={2100} s={1.5} on={0.8} /></Lyr>
  </g>
);
const WorkshopIn: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#6E4A3A" />
    {Array.from({ length: 60 }).map((_, i) => <path key={i} d={`M-300 ${-300 + i * 32} H 1400`} stroke="#5A3A2C" strokeWidth={4} />)}
    {Array.from({ length: 60 }).map((_, i) => <path key={`v${i}`} d={Array.from({ length: 22 }).map((_, k) => `M${-300 + k * 80 + (i % 2) * 40} ${-300 + i * 32} v 32`).join(" ")} stroke="#5A3A2C" strokeWidth={4} />)}
    <rect x={640} y={420} width={360} height={460} fill="#F6DFAE" stroke={WOOD_D} strokeWidth={24} />
    <path d="M820 420 V 880 M640 650 H 1000" stroke={WOOD_D} strokeWidth={14} />
    <Rays id={`${id}-wr`} x={820} y={650} angle={28} spread={24} len={1600} color="#FFE2A8" op={0.38} />
    <rect x={-300} y={300} width={600} height={30} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-200 + i * 100} 300)`}><path d="M0 0 V 90" stroke={INK} strokeWidth={4} />
      <rect x={-10} y={90} width={20} height={70} rx={4} fill={i % 2 ? IRON_L : BRASS} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-300} y={GROUND} width={1700} height={900} fill="#4A3A2E" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-300 ${GROUND + 30 + i * i * 20} H 1400`} stroke="#3A2C22" strokeWidth={5} />)}
    <path d={`M-300 ${GROUND} H 1400`} stroke={INK} strokeWidth={5} />
    <ellipse cx={500} cy={GROUND + 40} rx={700} ry={120} fill="#FFD9A0" opacity={0.1} />
  </g>
);

// ---------- shots ----------
// 1. Before sunrise, a mother rolls her husband's car out of the workshop. | Nobody has ever driven a car like this so far. | (map)
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4, 0.56]);
  if (c === 0) { const open = kk(u, 0.03, 0.15), roll = kk(u, 0.12, 0.4), cx = lerp(170, 560, roll), shh = kk(u, 0.17, 0.24) * (1 - kk(u, 0.33, 0.37));
    return <Lit l="dawn"><Yard t={t} id="s1" open={open}>
      {open > 0.05 && <Motorwagen x={cx} y={GROUND + 10} s={0.82} id="s1c" t={t} dist={cx} />}
      {open > 0.05 && ST({ t, x: cx - 150, y: GROUND - 20, s: 0.72, id: "s1e", kit: EUGEN, pose: PUSH, both: true, gr: "open", gl: "open", expr: "worried" })}
      {open > 0.05 && ST({ t, x: cx - 260, y: GROUND + 14, s: 0.98, id: "s1b", kit: BERTHA, pose: shh > 0.5 ? SHH : PUSH, both: shh <= 0.5, gr: shh > 0.5 ? "point" : "open", gl: "open", expr: shh > 0.5 ? "sly" : "determined", look: shh > 0.5 ? -4 : 6 })}
      {open > 0.05 && ST({ t, x: cx + 450, y: GROUND + 24, s: 0.74, id: "s1r", kit: RICHARD, pose: { ...walk(t, 10), lean: -4 }, flip: true, expr: "happy", look: 6 })}
    </Yard></Lit>; }
  if (c === 1) { const v = (u - 0.4) / 0.16, cx = lerp(-120, 520, v);
    return <Lit l="dawn"><Sky l="dawn" id="s1b-sky" /><Glow id="s1b-sun" x={1000} y={1150} r={600} color="#FFC48A" op={0.7} />
      <Lyr id="s1b-bg" z={2.2} haze="#EBCFBE"><Workshop x={260} y={1700} s={1.2} id="s1b-ws" open={1} lit={0.8} /></Lyr>
      <Cobbles y0={1700} /><Motorwagen x={cx} y={1730} s={3.2} id="s1b-c" t={t} dist={cx * 1.4} />
      <Lyr id="s1b-fg" z={-1.2}><Cobbles y0={2050} /></Lyr></Lit>; }
  const v = (u - 0.56) / 0.44;
  return <g><RoadMap id="s1m" k={kk(v, 0.0, 0.6)} labels={["MANNHEIM", "PFORZHEIM"]} />
    <Screen><Stamp x={540} y={1150} s={u > 0.65 ? popS(t, 0.65 * d) : 0} text="NEVER DONE" rot={-10} w={640} size={96} /></Screen></g>;
};

// 2. It's August 1888, Mannheim, Germany. | Her name is Bertha Benz. | Her husband Karl built the first real car.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.37, 0.62]);
  if (c === 0) return <Lit l="morning"><Sky l="day" id="s2-sky" /><Glow id="s2-sun" x={980} y={300} r={500} color="#FFE7B8" op={0.5} />
    <Lyr id="s2-far" z={2} haze="#DCE6EA"><FarRoofs c="#A9B4BC" y={1250} /></Lyr>
    <Lyr id="s2-mid" z={0.3} haze="#DCE6EA"><StreetRow id="s2" /></Lyr>
    <Cobbles y0={GROUND} />
    {ST({ t, x: 260 + t * 1.6, y: GROUND + 60, s: 0.95, id: "s2m", kit: MAN("#4A4A58"), pose: walk(t, 9), expr: "calm" })}
    {ST({ t, x: 860 - t * 1.2, y: GROUND + 90, s: 0.98, id: "s2l", kit: LADY("#6A5A3A"), pose: walk(t + 4, 10), flip: true, expr: "happy" })}
    <Rays id="s2-ry" x={1000} y={200} angle={-30} spread={30} len={1800} color="#FFF4D6" op={0.25} />
    <Lyr id="s2-fg" z={-1.3}><GasLamp x={1040} y={2150} s={1.6} /></Lyr>
    <Screen><Tag x={60} y={1640} k={kk(u, 0.04, 0.14)} text="AUGUST 1888" /><Tag x={60} y={1720} k={kk(u, 0.2, 0.3)} text="MANNHEIM, GERMANY" size={38} /></Screen></Lit>;
  if (c === 1) { const v = (u - 0.37) / 0.25;
    return <Lit l="morning"><Sky l="day" id="s2b-sky" />
      <Lyr id="s2b-bg" z={1.6} haze="#DCE6EA"><StreetRow id="s2b" cs={[2, 0, 4]} /><Cobbles y0={GROUND} /></Lyr>
      {ST({ t, x: 470, y: 1780, s: 1.6, id: "s2bb", kit: BERTHA, pose: { armL: [24, -96], armR: [-14, -6], tilt: 4 }, gl: "fist", expr: "smug", look: -3 })}
      <Screen><Tag x={60} y={1680} k={kk(v, 0.35, 0.6)} text="BERTHA BENZ" /></Screen></Lit>; }
  const v = (u - 0.62) / 0.38;
  return <Lit l="inside"><WorkshopIn id="s2c" />
    <Motorwagen x={120} y={GROUND + 6} s={0.95} id="s2c-c" t={t} />
    {ST({ t, x: 690, y: GROUND + 20, s: 1.05, id: "s2ck", kit: KARL_WORK, pose: { armL: [18, 6], armR: [-120, -40] }, flip: true, gr: "point", expr: "happy", look: 5 })}
    <Glow id="s2c-g" x={300} y={1200} r={500} color="#FFD9A0" op={0.25} />
    <Screen><Tag x={60} y={1720} k={kk(v, 0.2, 0.4)} text="KARL BENZ" /></Screen></Lit>;
};

// 3. Her dowry helped pay for it. | But by law, she couldn't put her name on the patent.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  if (c === 0) { const pour = kk(u, 0.08, 0.35);
    return <Lit l="inside"><WorkshopIn id="s3" />
      <Lyr id="s3-bg" z={1.2}><Motorwagen x={180} y={GROUND} s={0.9} id="s3c" t={t} /></Lyr>
      <rect x={-300} y={1180} width={1700} height={1000} fill={WOOD} stroke={INK} strokeWidth={5} />
      <rect x={-300} y={1180} width={1700} height={30} fill={shadeOf(WOOD, 1.1)} />
      {Array.from({ length: 22 }).map((_, i) => { const k = Math.max(0, Math.min(1, pour * 22 - i)), x = 520 + (rnd(i) - 0.5) * 300, y0 = 760, yl = 1220 + rnd(i + 3) * 60 - Math.floor(i / 6) * 14;
        return k > 0 ? <g key={i} transform={`translate(${x} ${lerp(y0, yl, ez(k))})`}><ellipse rx={34} ry={k >= 1 ? 10 : 30} fill="#E7B84A" stroke={INK} strokeWidth={5} /><ellipse rx={20} ry={k >= 1 ? 5 : 18} fill="none" stroke="#B98A2A" strokeWidth={3} /></g> : null; })}
      {ST({ t, x: 300, y: 1560, s: 1.15, id: "s3bb", kit: BERTHA, pose: { armL: [lerp(20, 120, kk(u, 0.02, 0.12)), lerp(8, -10, kk(u, 0.02, 0.12))], armR: [-16, -6] }, gl: "hold", expr: "happy", look: 6,
        holdL: <g transform="rotate(170)"><path d="M-28 -10 Q 0 -30 28 -10 L 40 50 Q 0 72 -40 50 Z" fill="#7A2E3A" stroke={INK} strokeWidth={5} /><path d="M-28 -10 Q 0 4 28 -10" fill="none" stroke="#C9A24A" strokeWidth={5} /></g> })}
      {ST({ t, x: 820, y: 1560, s: 1.1, id: "s3bk", kit: KARL_WORK, flip: true, pose: { armL: [14, 8], armR: [-50, -60] }, gr: "open", expr: pour > 0.5 ? "starry" : "happy", look: 5 })}
      <Screen><Tag x={60} y={1680} k={kk(u, 0.02, 0.15)} text="HER DOWRY" /></Screen></Lit>; }
  const v = (u - 0.4) / 0.6, reach = kk(v, 0.05, 0.35) * (1 - kk(v, 0.75, 0.95)), no = u > 0.62;
  return <Lit l="inside"><rect x={-300} y={-300} width={1700} height={2600} fill="#5A3A2C" />
    <Glow id="s3b-g" x={540} y={900} r={900} color="#FFD9A0" op={0.3} />
    <Patent x={540} y={1000} s={1.25} id="s3p" rot={-2} />
    <BigArm x={lerp(1500, 860, reach)} y={lerp(1700, 1420, reach)} a={-150} s={1.4} grip="pinch">
      <g transform="translate(120 -20) rotate(-10)"><path d="M0 0 L 150 0" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M0 0 L 150 0" stroke="#2A2A2A" strokeWidth={9} strokeLinecap="round" /><path d="M150 0 L 175 0" stroke={BRASS} strokeWidth={6} /></g>
    </BigArm>
    <Screen><Stamp x={560} y={1350} s={no ? popS(t, 0.62 * d) : 0} text="NOT ALLOWED" w={720} size={96} rot={-8} /></Screen></Lit>;
};

// 4. Karl is a poor salesman, and nobody is buying. | So Bertha decides to prove the car works.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.56]);
  if (c === 0) return <Lit l="morning"><Sky l="day" id="s4-sky" />
    <Lyr id="s4-mid" z={0.7} haze="#DCE6EA"><StreetRow id="s4" cs={[3, 1, 2]} /></Lyr>
    <Cobbles y0={GROUND} />
    <Motorwagen x={180} y={GROUND + 40} s={0.9} id="s4c" t={t} sale />
    {ST({ t, x: 760, y: GROUND + 60, s: 1.0, id: "s4k", kit: KARL, pose: u < 0.35 ? { armL: [60, 30], armR: [-20, -10] } : { armL: [70, -120], armR: [-70, 120], tilt: 8 }, gl: "open", gr: "open", flip: true, expr: u < 0.35 ? "happy" : "worried", look: 4 })}
    {ST({ t, x: 1300 - t * 3.2, y: GROUND + 140, s: 1.05, id: "s4m", kit: MAN("#5A4A3A", "top"), pose: walk(t, 9), flip: true, expr: "smug", look: -4 })}
    {ST({ t, x: -260 + t * 2.4, y: GROUND + 170, s: 1.08, id: "s4l", kit: LADY("#3A5A6A"), pose: walk(t + 5, 10), expr: "sly", look: 6 })}
    <Lyr id="s4-fg" z={-1.2}><GasLamp x={40} y={2200} s={1.7} /></Lyr>
  </Lit>;
  const v = (u - 0.56) / 0.44;
  return <Lit l="morning"><Sky l="day" id="s4b-sky" />
    <Lyr id="s4b-bg" z={2.2} haze="#DCE6EA"><StreetRow id="s4b" cs={[3, 1, 2]} /><Cobbles y0={GROUND} /><Motorwagen x={500} y={GROUND + 40} s={0.9} id="s4bc" t={t} sale /></Lyr>
    {ST({ t, x: 420, y: 2200, s: 2.4, id: "s4bb", kit: BERTHA, pose: { armL: [30, -100], armR: [-40, 100] }, gl: "fist", gr: "fist", expr: v > 0.2 ? "determined" : "calm", look: 4 })}
  </Lit>;
};

// 5. She takes their two teenage sons, Eugen and Richard, | and heads for her mother's house, | sixty-six miles away.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.5, 0.72]);
  if (c === 0) { const v = u / 0.5, ue = kk(v, 0.05, 0.45), ur = kk(v, 0.35, 0.8);
    return <Lit l="dawn"><Yard t={t} id="s5" open={1}>
      <Motorwagen x={430} y={GROUND + 20} s={0.9} id="s5c" t={t} riders={<Riders t={t} id="s5r" boys={(ue > 0.95 ? 1 : 0) + (ur > 0.95 ? 1 : 0)} ee="laugh" />} />
      {ue <= 0.95 && ST({ t, x: lerp(160, 380, ue), y: GROUND + lerp(40, -60, ue), s: 0.72, id: "s5e", kit: EUGEN, pose: walk(t, 7), expr: "happy" })}
      {ur <= 0.95 && ST({ t, x: lerp(100, 330, ur), y: GROUND + lerp(50, -60, ur), s: 0.68, id: "s5r", kit: RICHARD, pose: walk(t + 3, 7), expr: "laugh" })}
      <Screen><Tag x={60} y={1640} k={kk(v, 0.62, 0.76)} text="EUGEN" /><Tag x={60} y={1720} k={kk(v, 0.8, 0.94)} text="RICHARD" /></Screen>
    </Yard></Lit>; }
  if (c === 1) { const v = (u - 0.5) / 0.22, cx = lerp(80, 720, v);
    return <Lit l="dawn"><Sky l="dawn" id="s5b-sky" /><Glow id="s5b-sun" x={1000} y={1100} r={650} color="#FFC48A" op={0.65} />
      <Lyr id="s5b-far" z={2.4} haze="#EBCFBE"><FarRoofs /></Lyr>
      <Lyr id="s5b-mid" z={0.6} haze="#EBCFBE"><StreetRow id="s5b" lit={0.5} cs={[4, 2, 1]} /></Lyr>
      <Cobbles y0={GROUND} />
      <Motorwagen x={cx} y={GROUND + 60} s={0.95} id="s5bc" t={t} dist={cx * 2} smoke={0.8} bob={1} riders={<Riders t={t} id="s5br" ee="laugh" re="laugh" />} />
      <Rays id="s5b-ry" x={1100} y={900} angle={-62} spread={26} len={1500} color="#FFD7A8" op={0.3} /></Lit>; }
  const v = (u - 0.72) / 0.28;
  return <g><RoadMap id="s5m" k={kk(v, 0.0, 0.6)} labels={["MANNHEIM", "PFORZHEIM"]} />
    <Screen><g opacity={kk(v, 0.08, 0.25)}><rect x={300} y={1680} width={480} height={110} rx={14} fill={INK} opacity={0.85} />
      <Tx x={540} y={1755} size={64} w={900} c="#F6E7B8">106 KM · 66 MI</Tx></g></Screen>
    <g transform={`translate(${TOWNS.PFORZHEIM[0]} ${TOWNS.PFORZHEIM[1] - 30}) scale(${popS(t, 0.86 * d) * 0.16})`}><HalfTimber x={-280} y={0} w={560} id="s5m-h" lit={0.8} /></g></g>;
};

// 6. There are no gas stations. | So in Wiesloch she buys fuel at a pharmacy. | That pharmacy became the world's first filling station.
const Pharmacy: React.FC<{ id: string }> = ({ id }) => (
  <Big k={1.8}><Townhouse x={-120} y={GROUND} w={1320} floors={3} id={id} c={PLASTER[3]} dormers={3} shop={<g transform="translate(330 0)"><PharmacyFront w={660} id={`${id}-pf`} /></g>} /></Big>
);
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.21, 0.57]);
  if (c === 0) return <Lit l="noon"><Sky l="day" id="s6-sky" />
    <Lyr id="s6-far" z={2} haze="#DCE6EA"><Country y={1150} id="s6-co" /></Lyr>
    <Road vx={700} vy={1150} w0={16} w1={1500} />
    <Signpost x={720} y={1560} s={1} arms={["HEIDELBERG", "WIESLOCH"]} />
    <Motorwagen x={140} y={1620} s={0.95} id="s6c" t={t} riders={<Riders t={t} id="s6r" be="worried" ee="worried" re="worried" bPose={{ ...SIT, armR: [-130, -40] }} />} />
    <Screen><Burst x={560} y={860} s={popS(t, 0.12 * d) * 0.42} text="?" size={160} /></Screen></Lit>;
  if (c === 1) { const v = (u - 0.21) / 0.36, give = kk(v, 0.55, 0.85);
    return <Lit l="noon"><Sky l="day" id="s6b-sky" />
      <Lyr id="s6b-mid" z={0.6} haze="#DCE6EA"><Pharmacy id="s6b-ph" /></Lyr>
      <Cobbles y0={GROUND} />
      <Lyr id="s6b-car" z={0.25}><Motorwagen x={-260} y={GROUND + 40} s={0.85} id="s6bc" t={t} /></Lyr>
      {ST({ t, x: 780, y: GROUND + 90, s: 1.0, id: "s6bp", kit: PHARMA, flip: true, pose: { armL: [14, 8], armR: [lerp(-20, -80, give), lerp(-10, -20, give)] }, gr: "hold", expr: "happy", look: 5,
        hold: give < 1 ? <Ligroin x={6} y={36} s={0.55} id="s6bl" /> : undefined })}
      {ST({ t, x: 470, y: GROUND + 100, s: 1.0, id: "s6bb", kit: BERTHA, pose: { armL: [lerp(14, 70, give), lerp(8, 20, give)], armR: [-16, -6] }, gl: give > 0.9 ? "hold" : "open", expr: "happy", look: 6,
        holdL: give >= 1 ? <Ligroin x={6} y={36} s={0.55} id="s6bl2" /> : undefined })}
      <Screen><Tag x={60} y={1720} k={kk(v, 0.05, 0.25)} text="WIESLOCH" /></Screen></Lit>; }
  return <Lit l="noon"><Sky l="day" id="s6c-sky" /><Pharmacy id="s6c-ph" />
    <Cobbles y0={GROUND} /><Motorwagen x={-260} y={GROUND + 40} s={0.85} id="s6cc" t={t} />
    <Screen><Stamp x={540} y={1180} s={popS(t, 0.81 * d)} text="WORLD'S FIRST" w={700} size={92} rot={-7} />
      <Stamp x={540} y={1340} s={popS(t, 0.85 * d)} text="FILLING STATION" w={820} size={92} rot={-7} /></Screen></Lit>;
};

// 7. The fuel line clogs. | She clears it with her hatpin.
const FuelECU: React.FC<{ t: number; id: string; clog: number; flow: number }> = ({ t, id, clog, flow }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#3E4A42" />
    <Lyr id={`${id}-bg`} z={1.5}><Motorwagen x={-500} y={2400} s={4.5} id={`${id}-car`} t={t} /></Lyr>
    <Mat id={`${id}-pp`} c={BRASS} v hi={1.4} lo={0.55} />
    <path d="M-300 1000 H 1400" stroke={INK} strokeWidth={150} /><path d="M-300 1000 H 1400" stroke={`url(#${id}-pp)`} strokeWidth={140} />
    <rect x={300} y={940} width={420} height={120} fill="#2A2420" opacity={0.85} />
    <path d="M300 940 V 1060 M720 940 V 1060" stroke={INK} strokeWidth={6} />
    {flow > 0 && Array.from({ length: 10 }).map((_, i) => { const x = ((i * 120 + t * 14 * flow) % 1400) - 200; return x > 300 && x < 720 ? <ellipse key={i} cx={x} cy={1000} rx={30} ry={14} fill="#D9C27A" opacity={0.8} /> : null; })}
    {clog > 0 && <path d={`M${480 - 40 * clog} 950 Q 520 930 ${560 + 40 * clog} 960 Q 600 1000 ${560 + 40 * clog} 1050 Q 520 1070 ${480 - 40 * clog} 1046 Q 440 1000 ${480 - 40 * clog} 950 Z`} fill="#4A3A20" stroke={INK} strokeWidth={5} />}
    <path d="M-300 950 H 1400" stroke="#fff" strokeWidth={10} opacity={0.3} />
  </g>
);
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.45]);
  if (c === 0) { const stop = kk(u, 0.05, 0.25);
    return <Lit l="noon"><Sky l="day" id="s7-sky" /><Lyr id="s7-far" z={2} haze="#DCE6EA"><Country y={1200} id="s7-co" /></Lyr>
      <Road vx={540} vy={1200} w0={20} w1={1600} />
      <Motorwagen x={lerp(60, 200, stop)} y={1640} s={1.0} id="s7c" t={t} dist={lerp(60, 200, stop) * 2} smoke={1 - stop} bob={1 - stop}
        riders={<Riders t={t} id="s7r" be={stop > 0.9 ? "angry" : "calm"} ee="worried" re="worried" />} />
      {u > 0.2 && <DustPuff x={-40} y={1480} k={(u - 0.2) / 0.18} s={1.2} color="#5A5450" />}
      <Screen><Burst x={300} y={1000} s={popS(t, 0.22 * d) * 0.45} text="COUGH!" size={110} /></Screen></Lit>; }
  const v = (u - 0.45) / 0.55, poke = kk(v, 0.3, 0.58), clr = kk(v, 0.58, 0.7);
  return <Lit l="noon"><FuelECU t={t} id="s7e" clog={1 - clr} flow={clr} />
    <BigArm x={lerp(1500, 1060 - 180 * poke, kk(v, 0.0, 0.25))} y={lerp(1400, 1030, kk(v, 0.0, 0.25))} a={180 - 6 * (1 - poke)} s={1.4} grip="pinch">
      <g transform="translate(110 -20)"><Pin len={420} /></g>
    </BigArm>
    <Screen><Burst x={700} y={1340} s={popS(t, 0.77 * d) * 0.5} text="PLINK!" size={110} /></Screen></Lit>;
};

// 8. A bare wire needs insulation. | She wraps it with her garter.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.57]), v = (u - 0.57) / 0.43, wrap = c === 1 ? kk(v, 0.15, 0.8) : 0, spark = c === 0 || wrap < 0.7;
  return <Lit l="noon"><rect x={-300} y={-300} width={1700} height={2600} fill="#3A3E3A" />
    <Lyr id="s8-bg" z={1.6}><Motorwagen x={-700} y={2700} s={5} id="s8car" t={t} /></Lyr>
    <path d="M-300 1060 Q 300 980 540 1000 Q 800 1020 1400 940" fill="none" stroke={INK} strokeWidth={60} strokeLinecap="round" />
    <path d="M-300 1060 Q 300 980 540 1000 Q 800 1020 1400 940" fill="none" stroke="#7A2A22" strokeWidth={50} strokeLinecap="round" />
    <path d="M400 1004 Q 540 996 680 1010" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M400 1004 Q 540 996 680 1010" fill="none" stroke={COPPER} strokeWidth={26} strokeLinecap="round" />
    {spark && <><Sparks x={540} y={990} k={(t % 9) / 9} n={12} s={0.9} seed={Math.floor(t / 9)} color="#FFE27A" /><Glow id="s8-gl" x={540} y={1000} r={200} color="#FFE27A" op={0.6 + 0.3 * Math.sin(t)} /></>}
    {c === 1 && <g transform={`translate(${lerp(1300, 540, kk(v, 0, 0.3))} ${lerp(1500, 1002, kk(v, 0, 0.3))}) rotate(${wrap * 720})`}><g transform={`scale(${lerp(1, 0.75, wrap)} 1)`}><Garter k={1.3} /></g></g>}
    {c === 1 && v < 0.3 && <BigArm x={lerp(1450, 620, kk(v, 0, 0.3)) + 160} y={lerp(1620, 1100, kk(v, 0, 0.3)) + 80} a={-140} s={1.3} grip="fist" />}
    <Screen>{c === 0 && <Burst x={540} y={1360} s={popS(t, 0.12 * d) * 0.42} text="BZZT!" size={110} />}
      {c === 1 && <Tag x={60} y={1720} k={kk(v, 0.75, 0.95)} text="INSULATED" />}</Screen></Lit>;
};

// 9. The engine keeps boiling off its water, | so they refill it at every stop.
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.53]);
  if (c === 0) return <Lit l="noon"><Sky l="day" id="s9-sky" /><Lyr id="s9-far" z={2} haze="#DCE6EA"><Country y={1200} id="s9-co" /></Lyr>
    <Road vx={540} vy={1200} w0={20} w1={1600} />
    <Motorwagen x={360} y={1700} s={1.25} id="s9c" t={t} steam={1} riders={<Riders t={t} id="s9r" boys={0} be="worried" bPose={{ ...SIT, armR: [-150, -50] }} />} />
    <SteamRise x={250} y={1200} t={t} amt={1} h={700} w={160} n={12} id="s9st" speed={0.02} />
    <Screen><Burst x={300} y={900} s={popS(t, 0.27 * d) * 0.45} text="HISSS!" size={110} /></Screen></Lit>;
  const v = (u - 0.53) / 0.47, walkK = kk(v, 0, 0.6), pour = kk(v, 0.6, 0.9);
  return <Lit l="noon"><Sky l="day" id="s9b-sky" />
    <Lyr id="s9b-bg" z={0.8} haze="#DCE6EA"><Big k={1.5}><HalfTimber x={-160} y={GROUND} w={620} id="s9b-h" /><HalfTimber x={560} y={GROUND} w={560} id="s9b-h2" c="#F1E8D2" /></Big></Lyr>
    <rect x={-300} y={GROUND} width={1700} height={900} fill="#B59A72" />
    <Well x={160} y={GROUND + 60} s={0.9} id="s9bw" />
    <Motorwagen x={700} y={GROUND + 150} s={0.9} id="s9bc" t={t} steam={0.4 * (1 - pour)} riders={<Riders t={t} id="s9br" boys={0} be="happy" />} />
    {ST({ t, x: lerp(220, 530, walkK), y: GROUND + 190, s: 0.78, id: "s9be", kit: EUGEN, pose: walkK < 1 ? walk(t, 7) : { armL: [130, 20], armR: [-16, -6] }, expr: "happy", gl: "hold",
      holdL: <Bucket x={0} y={110} s={0.55} id="s9bk1" rot={pour * -60} slosh={walkK < 1 ? 0.5 : 0} /> })}
    {ST({ t, x: lerp(100, 380, walkK), y: GROUND + 220, s: 0.74, id: "s9br2", kit: RICHARD, pose: walk(t + 4, 7), expr: "laugh", gl: "hold", holdL: <Bucket x={0} y={110} s={0.52} id="s9bk2" /> })}
  </Lit>;
};

// 10. On the hills, the little engine is too weak. | The boys jump out and push.
const Hill: React.FC<{ id: string; a: number }> = ({ id, a }) => (
  <g>
    <Sky l="day" id={`${id}-sky`} />
    <Lyr id={`${id}-far`} z={2.2} haze="#DCE6EA"><Country y={900} id={`${id}-co`} vines /></Lyr>
    <g transform={`rotate(${a} 540 1500)`}>
      <rect x={-800} y={1500} width={2700} height={1400} fill="#B59A72" />
      <path d="M-800 1500 H 1900" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <g key={i}><path d={`M${-700 + i * 220} 1500 V 1390`} stroke={WOOD_D} strokeWidth={8} />
        <ellipse cx={-700 + i * 220} cy={1370} rx={56} ry={44} fill="#6E8A4E" stroke={INK} strokeWidth={4} /><circle cx={-690 + i * 220} cy={1392} r={9} fill="#5A3A6A" /></g>)}
      <rect x={-800} y={1520} width={2700} height={40} fill="#9A805C" />
    </g>
  </g>
);
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.57]), A = -13;
  if (c === 0) { const slow = kk(u, 0, 0.45), cx = 200 + 140 * ez(u / 0.57) - slow * 40;
    return <Lit l="noon"><Hill id="s10" a={A} />
      <g transform={`rotate(${A} 540 1500)`}><Motorwagen x={cx} y={1500} s={1.0} id="s10c" t={t} dist={cx * 2} smoke={1} bob={1} riders={<Riders t={t} id="s10r" be="worried" ee="worried" re="scared" />} /></g>
      <Screen><Burst x={760} y={930} s={popS(t, 0.39 * d) * 0.4} text="PUFF... PUFF" size={84} /></Screen></Lit>; }
  const v = (u - 0.57) / 0.43, cx = 300 + 160 * v;
  return <Lit l="noon"><Hill id="s10b" a={A} />
    <g transform={`rotate(${A} 540 1500)`}>
      <Motorwagen x={cx} y={1500} s={1.0} id="s10bc" t={t} dist={cx * 2} smoke={1} bob={1} riders={<Riders t={t} id="s10br" boys={0} be="determined" />} />
      {ST({ t, x: cx - 200, y: 1504, s: 0.74, id: "s10be", kit: EUGEN, pose: { ...PUSH, legL: [-30 + 14 * Math.sin(t * 0.4), 10], legR: [26 - 14 * Math.sin(t * 0.4), -30] }, both: true, gr: "open", gl: "open", expr: "angry", fx: ["sweat"] })}
      {ST({ t, x: cx - 310, y: 1506, s: 0.7, id: "s10bri", kit: RICHARD, pose: { ...PUSH, legL: [-30 - 14 * Math.sin(t * 0.4), 10], legR: [26 + 14 * Math.sin(t * 0.4), -30] }, both: true, gr: "open", gl: "open", expr: "furious", fx: ["sweat"] })}
    </g>
    <Screen><Burst x={420} y={1300} s={popS(t, 0.85 * d) * 0.5} text="PUSH!" size={130} /></Screen></Lit>;
};

// 11. The wooden brakes wear out. | A shoemaker adds leather: | the world's first brake linings.
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.32, 0.6]);
  if (c === 0) { const cx = 200 + u * 600;
    return <Lit l="dusk"><Hill id="s11" a={11} />
      <g transform="rotate(11 540 1500)"><Motorwagen x={cx} y={1500} s={1.0} id="s11c" t={t} dist={cx * 2} brakeSmoke={1} riders={<Riders t={t} id="s11r" be="scared" ee="scared" re="scared" />} /></g>
      <Screen><Burst x={680} y={930} s={popS(t, 0.12 * d) * 0.42} text="SCREECH!" size={96} /></Screen></Lit>; }
  if (c === 1) { const v = (u - 0.32) / 0.28, hit = (q: number) => Math.max(0, 1 - Math.abs(v - q) / 0.06);
    const arm = -100 + 70 * Math.max(hit(0.3), hit(0.55), hit(0.8));
    return <Lit l="inside"><rect x={-300} y={-300} width={1700} height={2600} fill="#6A5240" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 V ${GROUND}`} stroke="#5A4434" strokeWidth={8} />)}
      <rect x={640} y={420} width={340} height={420} fill="#F6DFAE" stroke={WOOD_D} strokeWidth={22} /><path d="M810 420 V 840 M640 630 H 980" stroke={WOOD_D} strokeWidth={12} />
      <Rays id="s11b-r" x={810} y={630} angle={30} spread={22} len={1500} color="#FFD9A0" op={0.35} />
      {[[-160, 320], [-40, 360], [80, 300]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 -60 V 0" stroke={INK} strokeWidth={4} /><path d="M-40 0 Q -40 60 0 70 L 60 70 Q 70 50 40 40 L 20 0 Z" fill={["#5A3A26", "#2A2420", "#7A4A2A"][i]} stroke={INK} strokeWidth={5} /></g>)}
      <rect x={-300} y={GROUND} width={1700} height={900} fill="#4A3A2E" /><path d={`M-300 ${GROUND} H 1400`} stroke={INK} strokeWidth={5} />
      <CobblerBench x={520} y={1260} s={1} id="s11bb" />
      <BrakeBlock x={560} y={1200} s={0.9} id="s11bk" wear={0.8} leather={kk(v, 0.1, 0.85)} />
      {ST({ t, x: 260, y: GROUND + 40, s: 1.05, id: "s11co", kit: COBBLER, pose: { lean: 10, armL: [arm, 40], armR: [-10, 4] }, gl: "hold", expr: "determined", look: 6,
        holdL: <g transform="rotate(-80)"><rect x={-8} y={-10} width={16} height={120} rx={5} fill={WOOD} stroke={INK} strokeWidth={5} /><rect x={-34} y={100} width={68} height={34} rx={6} fill={IRON} stroke={INK} strokeWidth={5} /></g> })}
      {[0.3, 0.55, 0.8].map((q) => v > q && v < q + 0.12 ? <Sparks key={q} x={560} y={1180} k={(v - q) / 0.12} n={8} s={0.5} color="#E9DCC0" /> : null)}
      <Screen><Tag x={60} y={1720} k={kk(v, 0.05, 0.3)} text="A SHOEMAKER" /></Screen></Lit>; }
  return <Lit l="inside"><rect x={-300} y={-300} width={1700} height={2600} fill="#5A4434" /><Glow id="s11c-g" x={540} y={1000} r={700} color="#FFD9A0" op={0.3} />
    <BrakeBlock x={540} y={960} s={3} id="s11ck" wear={0.8} leather={1} rot={-4} />
    <Screen><Stamp x={540} y={1400} s={popS(t, 0.73 * d)} text="FIRST BRAKE LININGS" w={900} size={80} rot={-6} /></Screen></Lit>;
};

// 12. After dark, they roll into Pforzheim. | She sends Karl a telegram.
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.54]);
  if (c === 0) { const v = u / 0.54, cx = lerp(-300, 380, ez(v));
    return <Lit l="night"><Sky l="night" id="s12-sky" />
      <circle cx={860} cy={300} r={70} fill="#F4F1DC" /><Glow id="s12-moon" x={860} y={300} r={300} color="#C9D7FF" op={0.35} />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 9) * 700} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.6} />)}
      <Lyr id="s12-mid" z={0.6} haze="#2A3A5C"><StreetRow id="s12" lit={1} cs={[2, 4, 3]} /></Lyr>
      <Cobbles y0={GROUND} c="#5A5A66" wet={0.6} />
      <GasLamp x={980} y={GROUND + 30} s={1.1} on={1} />
      <Motorwagen x={cx} y={GROUND + 60} s={0.95} id="s12c" t={t} dist={cx * 2} lamps={1} smoke={0.6} riders={<Riders t={t} id="s12r" be="happy" ee="laugh" re="happy" />} />
      <Lyr id="s12-fg" z={-1.3}><GasLamp x={-20} y={2150} s={1.6} on={1} /></Lyr>
      <Screen><Tag x={60} y={1720} k={kk(v, 0.55, 0.8)} text="PFORZHEIM" /></Screen></Lit>; }
  const v = (u - 0.54) / 0.46, tap = Math.max(0, Math.sin(t * 0.9));
  return <Lit l="night"><rect x={-300} y={-300} width={1700} height={2600} fill="#4A4A5A" />
    <Glow id="s12b-g" x={540} y={1000} r={800} color="#FFD27A" op={0.35} />
    <rect x={-300} y={1250} width={1700} height={900} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    <Tx x={540} y={520} size={90} w={900} c="#E8D7A0" ls={8}>TELEGRAPH</Tx>
    {ST({ t, x: 780, y: 1500, s: 1.05, id: "s12bc", kit: CLERK, flip: true, pose: { armL: [14, 8], armR: [-40, -50] }, gr: "point", expr: "calm", look: 6 })}
    {ST({ t, x: 280, y: 1560, s: 1.05, id: "s12bb", kit: BERTHA, pose: { armL: [70, 40], armR: [-16, -6] }, gl: "point", expr: "happy", talk: Math.abs(Math.sin(t * 0.5)) * 0.8, look: 6 })}
    <TeleKey x={600} y={1250} s={1} press={tap} />
    <g transform={`translate(${lerp(620, -400, kk(v, 0.6, 1))} ${lerp(1100, 700, kk(v, 0.6, 1))}) rotate(${-20 * kk(v, 0.6, 1)})`}>
      <rect x={-130} y={-80} width={260} height={160} fill={PAPERC} stroke={INK} strokeWidth={6} /><Tx x={0} y={-30} size={34} w={900}>TELEGRAM</Tx>
      <Tx x={0} y={20} size={26} w={700}>TO: KARL BENZ</Tx><path d="M-100 50 H 100" stroke={INK} strokeWidth={4} opacity={0.4} /></g>
    {Array.from({ length: 8 }).map((_, i) => { const k = (t * 0.04 + i / 8) % 1; return <Tx key={i} x={600 - k * 900} y={1000 - k * 300} size={60} w={900} c="#F6E7B8">{i % 3 ? "·" : "–"}</Tx>; })}
  </Lit>;
};

// 13. Her trip makes the news, | and Karl adds a lower gear for hills. | Today her road is the Bertha Benz Memorial Route.
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.2, 0.49]);
  if (c === 0) { const v = u / 0.2, k = spr(v * 1.4);
    return <g><rect x={-300} y={-300} width={1700} height={2600} fill="#3A3430" /><Glow id="s13-g" x={540} y={960} r={900} color="#FFE7B8" op={0.3} />
      <g transform={`translate(540 980) rotate(${(1 - k) * 540}) scale(${0.2 + 0.8 * k})`}>
        <rect x={-400} y={-540} width={800} height={1100} fill="#EFE7D2" stroke={INK} strokeWidth={6} />
        <Tx x={0} y={-455} size={70} w={900} ls={2}>THE DAILY NEWS</Tx>
        <path d="M-370 -430 H 370 M-370 -416 H 370" stroke={INK} strokeWidth={4} />
        <Tx x={0} y={-345} size={56} w={900}>LADY DRIVES MOTOR CAR</Tx>
        <Tx x={0} y={-290} size={40} w={700}>MANNHEIM TO PFORZHEIM!</Tx>
        <rect x={-340} y={-250} width={680} height={460} fill="#D9CFB6" stroke={INK} strokeWidth={5} />
        <g transform="translate(-230 160) scale(0.62)"><Motorwagen x={0} y={0} s={1} id="s13npc" riders={<Riders t={0} id="s13npr" />} /></g>
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-340 + (i % 2) * 360} ${270 + Math.floor(i / 2) * 50} h ${320 - (i % 3) * 40}`} stroke={INK} strokeWidth={10} opacity={0.22} />)}
      </g></g>; }
  if (c === 1) { const v = (u - 0.2) / 0.29;
    return <Lit l="inside"><WorkshopIn id="s13b" />
      <Motorwagen x={80} y={GROUND + 6} s={1.05} id="s13bc" t={t} />
      {ST({ t, x: 650, y: GROUND + 20, s: 1.05, id: "s13bk", kit: KARL_WORK, flip: true, pose: { armL: [14, 8], armR: [-60, -60] }, gr: "hold", expr: "happy", look: 5,
        hold: <g transform="translate(10 0)"><circle r={60} fill={IRON_L} stroke={INK} strokeWidth={5} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${Math.cos(i * 0.39) * 58} ${Math.sin(i * 0.39) * 58} L ${Math.cos(i * 0.39) * 74} ${Math.sin(i * 0.39) * 74}`} stroke={INK} strokeWidth={12} />)}<circle r={16} fill={IRON} /></g> })}
      <Screen><Tag x={60} y={1720} k={kk(v, 0.5, 0.75)} text="+1 GEAR FOR HILLS" /></Screen></Lit>; }
  const v = (u - 0.49) / 0.51;
  return <Lit l="morning"><Sky l="day" id="s13c-sky" /><Lyr id="s13c-far" z={2} haze="#DCE6EA"><Country y={1150} id="s13c-co" vines /></Lyr>
    <rect x={-300} y={1500} width={1700} height={900} fill="#4A4E54" /><path d="M-300 1640 H 1400" stroke="#F4F1EA" strokeWidth={10} strokeDasharray="60 50" />
    <RouteSign x={560} y={1500} s={1.05} id="s13cs" />
    <CarModern x={lerp(1500, -500, v)} y={1760} s={1.1} spin={-v * 2000} body="#2F6E9A" />
    <Screen><Tag x={60} y={1640} k={kk(v, 0.0, 0.15)} text="TODAY" /></Screen></Lit>;
};

// 14. It all started | because a mother took the car without asking. -> (Yard, doors closed = shot 1 start)
const S14: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.6]);
  if (c === 0) { const v = u / 0.6, cx = lerp(200, 560, v);
    return <Lit l="dawn"><Sky l="sunset" id="s14-sky" /><Glow id="s14-sun" x={900} y={1180} r={700} color="#FFB070" op={0.7} />
      <Lyr id="s14-far" z={2.2} haze="#F2B48A"><Country y={1250} id="s14-co" c={["#B58A6A", "#C9A070", "#D9B07A"]} /></Lyr>
      <Road vx={860} vy={1250} w0={14} w1={1500} c="#C9A27A" />
      <Motorwagen x={cx} y={1700} s={1.05} id="s14c" t={t} dist={cx * 2} smoke={0.6} bob={1} riders={<Riders t={t} id="s14r" wave be="happy" ee="laugh" re="laugh" />} />
      <Rays id="s14-ry" x={900} y={1180} angle={-90} spread={70} len={1300} color="#FFD7A8" op={0.3} n={7} /></Lit>; }
  return <Lit l="dawn"><Yard t={t} id="s1" open={0} /></Lit>;
};

// ---------- car test (design check, not in the video) ----------
const CARTEST: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    <Motorwagen x={200} y={900} s={1.3} id="ct" t={t} dist={t * 6} riders={<Riders t={t} id="ctr" />} />
    <Motorwagen x={200} y={1700} s={1.3} id="ct2" t={t} dist={t * 6} steam={1} riders={<Riders t={t} id="ctr2" wave be="happy" />} />
  </CheckCtx.Provider></Lit>
);

export const BENZ_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "dawn" }, { fn: S2, light: "day" }, { fn: S3, light: "interior" }, { fn: S4, light: "day" }, { fn: S5, light: "dawn" },
  { fn: S6, light: "day" }, { fn: S7, light: "day" }, { fn: S8, light: "day" }, { fn: S9, light: "day" }, { fn: S10, light: "day" },
  { fn: S11, light: "sunset" }, { fn: S12, light: "night" }, { fn: S13, light: "day" }, { fn: S14, light: "dawn" }, { fn: LINEUP, light: "day" }, { fn: CARTEST, light: "day" },
];

// cameras (v8: glides through [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut). Shot 1 starts and shot 14 ends on K0.
type K5 = [number, number, number, number, number];
const K0: K5 = [0, 520, 1180, 1.12, 0];
const C = (kr: K5[], whips?: number[], hits?: number[]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr, whips, hits });
export const BENZ_CAMS: Cam[] = [
  C([K0, [0.24, 520, 1200, 1.2, 0], [0.39, 560, 1220, 1.28, 0], [0.4, 520, 1300, 1.0, 0], [0.55, 600, 1300, 1.12, 0], [0.56, 540, 960, 1.0, 0], [1, 560, 1000, 1.08, 0]], [0.4, 0.56], [0.65]),
  C([[0, 540, 600, 1.15, 0], [0.36, 540, 1050, 1.0, 0], [0.37, 520, 1150, 1.1, 0], [0.61, 520, 1100, 1.22, 0], [0.62, 520, 1150, 1.0, 0], [1, 560, 1200, 1.12, 0]], [0.37, 0.62], [0.83]),
  C([[0, 560, 1050, 1.15, 0], [0.39, 540, 1100, 1.3, 0], [0.4, 540, 1000, 1.0, 0], [1, 560, 1150, 1.2, 0]], [0.4], [0.62, 0.87]),
  C([[0, 500, 1250, 1.1, 0], [0.55, 560, 1200, 1.15, 0], [0.56, 520, 1050, 1.15, 0], [1, 500, 1000, 1.35, 0]], [0.56], [0.81]),
  C([[0, 480, 1180, 1.12, 0], [0.49, 520, 1150, 1.2, 0], [0.5, 300, 1300, 1.15, 0], [0.71, 700, 1300, 1.15, 0], [0.72, 540, 960, 1.0, 0], [1, 600, 1300, 1.2, 0]], [0.5, 0.72], [0.75]),
  C([[0, 420, 1300, 1.1, 0], [0.2, 480, 1250, 1.18, 0], [0.21, 560, 1250, 1.1, 0], [0.56, 600, 1220, 1.18, 0], [0.57, 540, 1150, 1.0, 0], [1, 540, 1200, 1.06, 0]], [0.21, 0.57], [0.81, 0.85]),
  C([[0, 300, 1350, 1.05, 0], [0.44, 260, 1300, 1.2, 0], [0.45, 600, 1050, 1.0, 0], [1, 560, 1050, 1.25, 0]], [0.45], [0.22, 0.77]),
  C([[0, 540, 1050, 1.0, 0], [0.56, 540, 1020, 1.25, 0], [0.57, 600, 1100, 1.0, 0], [1, 560, 1040, 1.2, 0]], [0.57], [0.1, 0.9]),
  C([[0, 360, 1300, 1.0, 0], [0.52, 320, 1250, 1.15, 0], [0.53, 400, 1300, 1.05, 0], [1, 560, 1300, 1.12, 0]], [0.53], [0.27]),
  C([[0, 420, 1300, 1.05, -2], [0.56, 480, 1250, 1.15, -3], [0.57, 300, 1350, 1.1, -2], [1, 420, 1300, 1.2, -3]], [0.57], [0.85]),
  C([[0, 560, 1300, 1.05, 2], [0.31, 620, 1250, 1.12, 3], [0.32, 430, 1280, 1.3, 0], [0.59, 470, 1250, 1.42, 0], [0.6, 540, 1050, 1.0, 0], [1, 540, 1050, 1.15, 0]], [0.32, 0.6], [0.12, 0.4, 0.47, 0.54, 0.73]),
  C([[0, 400, 1300, 1.1, 0], [0.53, 520, 1250, 1.2, 0], [0.54, 540, 1150, 1.05, 0], [1, 520, 1100, 1.15, 0]], [0.54], [0.82]),
  C([[0, 540, 980, 1.0, 0], [0.19, 540, 980, 1.08, 0], [0.2, 520, 1200, 1.05, 0], [0.48, 560, 1200, 1.15, 0], [0.49, 540, 1000, 1.0, 0], [1, 560, 1000, 1.08, 0]], [0.2, 0.49], [0.15, 0.37, 0.85]),
  C([[0, 540, 1350, 1.25, 0], [0.59, 560, 1300, 1.05, 0], [0.6, 520, 1180, 1.12, 0], [1, 520, 1180, 1.12, 0]], [0.6]),
];
export const BENZ_KEYS: string[][] = [
  ["sunrise", "mother", "car", "nobody"], ["bertha", "benz", "karl", "first"], ["dowry", "law", "patent"], ["poor", "nobody", "prove"],
  ["eugen", "richard", "mother's", "sixty-six"], ["gas", "pharmacy", "first", "filling"], ["clogs", "hatpin"], ["bare", "garter"],
  ["boiling", "water", "every"], ["hills", "weak", "push"], ["brakes", "shoemaker", "leather", "first"], ["dark", "pforzheim", "telegram"],
  ["news", "lower", "gear", "today", "memorial"], ["mother", "without", "asking"],
];
