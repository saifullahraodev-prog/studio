// Emotional Shorts · Day 2 (Younger -> Older Brother) · 15 shots, 1440 frames.
// Script: videos/2026-12-12-day02-brothers/script.md. Same look + camera system as Day 1 (day01.tsx).
// Anchor prop: Dad's watch on the older brother's front wrist (watch=1) -> pawned in shot 11 -> strap mark (watch=-1).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { BOLD, W, H } from "./kit";
import { Bed, Bills, DueNotice, ink, SetKitchen, SetRainStreet, Table as KTable, Chair as KChair, INKC } from "./day01-sets";
import { Rain } from "./day01-sets2";
import { Stick } from "./day01-cast";
import { ClipCtx, Glow, Look, Soft, useClip, walk, win, clamp01, ease, la, lerp } from "./people";
import { AgeTag, Bubble, Cool, Defs, Halo, Inked, Motes, Plate, Pop, breathe } from "./day01";
import { BRO, DAD2, HAIR_BRO, HAIR_DAD, KID, KID_S } from "./day02-cast";
import { JackStands, BankSlip, CashPile, CityLetter, CollegeJar, CarLifted, Creeper, DeliveryBike, GradCap, MathBook, PawnTicket, RubberStamp, Suitcase, TuitionNotice, Watch } from "./day02-props";
import { BankCounter, F_TEEN, PawnCounter, SetBank, SetGarage, SetHallway, SetHomeDay, SetPawnShop, SetTeenRoom } from "./day02-sets";

const WARM = "#ffcf8a";
const CLERK: Look = { skin: "#959ba1", hair: "#2f3338", style: "side", top: "#5c6168", bottom: "#41464c", shoe: "#33373b" };
const TELLER: Look = { skin: "#8d939a", hair: "#3a3e43", style: "bun", top: "#646a71", bottom: "#454a50", shoe: "#33373b" };

/* ---------- posing helpers ---------- */
type Pt = [number, number];
type Arm = [Pt, Pt];
const P: React.FC<any> = (p) => <Stick eye="open" {...p} />;
const Bro: React.FC<any> = (p) => <Stick eye="open" look={BRO} hairD={HAIR_BRO} {...p} />;
const lp = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Elbow for a hand target: two ~80-unit segments from the shoulder, bent down/back. */
const elb = (h: Pt, k = 1): Pt => {
  const S: Pt = [0, -368], dx = h[0] - S[0], dy = h[1] - S[1], L = Math.hypot(dx, dy) || 1;
  const b = Math.sqrt(Math.max(0, 80 * 80 - (L / 2) ** 2)) * k;
  return [(S[0] + h[0]) / 2 - (dy / L) * b, (S[1] + h[1]) / 2 + (dx / L) * b];
};
const armTo = (h: Pt, k = 1): Arm => [elb(h, k), h];
/** World point -> the figure's own arm space (before lean + sit offset), so a hand lands exactly on a prop. */
const toL = (x: number, G: number, s: number, flip: boolean, lean: number, w: Pt, off = 0): Pt => {
  const lx = ((w[0] - x) / s) * (flip ? -1 : 1), ly = (w[1] - G) / s - off;
  const a = (-lean * Math.PI) / 180, dx = lx, dy = ly + 214;
  return [dx * Math.cos(a) - dy * Math.sin(a), -214 + dx * Math.sin(a) + dy * Math.cos(a)];
};
/** Arm-space point -> world. */
const toW = (x: number, G: number, s: number, flip: boolean, lean: number, p: Pt, off = 0): Pt => {
  const a = (lean * Math.PI) / 180, dx = p[0], dy = p[1] + 214;
  const rx = dx * Math.cos(a) - dy * Math.sin(a), ry = -214 + dx * Math.sin(a) + dy * Math.cos(a);
  return [x + (flip ? -1 : 1) * rx * s, G + (ry + off) * s];
};
const wristOf = (a: Arm): Pt => lp(a[0], a[1], 0.74);
const REST_F: Arm = [[6, -290], [8, -212]], REST_B: Arm = [[-6, -290], [-4, -212]];
const headW = (x: number, G: number, s: number, flip = false): Pt => [x + (flip ? -4 : 4) * s, G - 440 * s];
const mouthW = (x: number, G: number, s: number, flip = false): Pt => [x + (flip ? -50 : 50) * s, G - 425 * s];

/* =========================================================================================
   NOW: the younger brother's room (shots 1, 2, 13, 14, 15)
   ========================================================================================= */
const G1 = 1770, S1 = 2.0, DOOR = 205, BED_X = 690, BED_TOP = G1 - 180, CASE_X = 700, CASE_S = 0.72, KX = 905;
const ZIP_Y = BED_TOP - 160 * CASE_S;
const zipAt = (z: number): Pt => [CASE_X + (-110 + 220 * z) * CASE_S, ZIP_Y - 6];
const FRAME_HAND: Pt = [366, 1150];
const broFrameArm = (): Arm => armTo(toL(DOOR, G1, S1, false, 0, FRAME_HAND));
const W2 = toW(DOOR, G1, S1, false, 0, wristOf(broFrameArm()));
const RoomPlate: React.FC<{ f: number; id: string }> = ({ f, id }) => <Plate dark={0.1}><SetTeenRoom f={f} id={id} /></Plate>;
const RoomBed: React.FC = () => <Inked><Bed x={BED_X} y={G1} w={480} /></Inked>;
/** Younger brother (18) at the foot of the bed, facing the suitcase (left). */
const Kid18: React.FC<{ f: number; zip?: number; hands?: boolean; eye?: string; brow?: number; tilt?: number; tear?: number; look?: number }> = ({ f, zip = 1, hands = true, eye = "down", brow = -1, tilt = 14, tear, look = 0 }) => {
  const lean = hands ? lerp(12, 4, look) : 2;
  const aF = hands ? armTo(toL(KX, G1, S1, true, lean, zipAt(zip))) : REST_F;
  const aB = hands ? armTo(toL(KX, G1, S1, true, lean, [CASE_X + 70, BED_TOP - 300 * CASE_S + 6])) : REST_B;
  return <P x={KX} y={G1} s={S1} flip look={KID} hood eye={eye} brow={brow} tear={tear} lean={lean + breathe(f, 0.5)} tilt={tilt} armF={aF} armB={aB} />;
};
const LINE1 = ["YOU STAYED HERE", "BECAUSE YOU NEVER", "HAD BIG DREAMS."];
const LINE2 = ["MAYBE YOU'RE RIGHT—", "WATCHING YOU GET", "YOUR SHOT WAS", "ENOUGH FOR ME."];

const S1Hook: React.FC = () => {
  const { f } = useClip();
  const z = ease(win(f, 6, 70));
  return (
    <g>
      <Defs /><RoomPlate f={f} id="a1" /><Motes seed={21} c={WARM} o={0.14} />
      <RoomBed />
      <Suitcase x={CASE_X} y={BED_TOP} s={CASE_S} zip={z} />
      <Kid18 f={f} zip={z} />
      <Halo id="a1h" x={DOOR} y={1220} o={0.12} />
      <Bro x={DOOR} y={G1} s={S1} watch={-1} eye={f > 70 ? "soft" : "open"} brow={win(f, 70, 100) * 0.7} tilt={8 + win(f, 70, 100) * 8} lean={breathe(f, 0.5)} armF={broFrameArm()} />
      <Pop t={win(f, 8, 20)} cx={780} cy={560}>
        <Bubble x={110} y={420} w={860} lines={LINE1} tail={mouthW(KX, G1, S1, true)} fs={60} />
      </Pop>
      <Soft id="a1" v={0.55} />
    </g>
  );
};
const S2Wrist: React.FC = () => {
  const { f, d, still } = useClip();
  return (
    <g>
      <Defs /><RoomPlate f={f + 135} id="a2" /><Motes seed={21} c={WARM} o={0.14} />
      <RoomBed />
      <Suitcase x={CASE_X} y={BED_TOP} s={CASE_S} zip={1} />
      <Kid18 f={f + 135} zip={1} />
      <Halo id="a2h" x={DOOR} y={1220} o={0.12} />
      <Bro x={DOOR} y={G1} s={S1} watch={-1} eye="down" brow={0.8} tilt={16} lean={breathe(f + 135, 0.5)} armF={broFrameArm()} />
      {!still && <g opacity={1 - win(f, 0, 10)}><Bubble x={110} y={420} w={860} lines={LINE1} tail={mouthW(KX, G1, S1, true)} fs={60} /></g>}
      {!still && <rect width={W} height={H} fill="#8a96a3" opacity={win(f, d - 30, d - 8) * 0.35} />}
      {!still && <rect width={W} height={H} fill="#fff" opacity={win(f, d - 10, d)} />}
      <Soft id="a2" v={0.6} />
    </g>
  );
};

/* =========================================================================================
   AGE 18 · graduation day: Dad fastens his watch on his son's wrist
   ========================================================================================= */
const G3 = 1770, S3 = 2.1, DADX = 360, SONX = 720;
const W3: Pt = [552, 1196];
const S3Watch: React.FC = () => {
  const { f } = useClip();
  const on = win(f, 34, 42);
  const sonArm = armTo(toL(SONX, G3, S3, true, 2, [W3[0] - 26, W3[1] + 4]));
  const dF = armTo(toL(DADX, G3, S3, false, 6, [W3[0] - 6, W3[1] - 10 + Math.sin(f * 0.5) * 3 * (1 - on)]));
  const dB = armTo(toL(DADX, G3, S3, false, 6, [W3[0] + 4, W3[1] + 12]));
  const proud = win(f, 46, 70);
  return (
    <g>
      <Defs /><Plate><SetHomeDay f={f} id="a3" /></Plate><Motes seed={23} o={0.16} />
      <GradCap x={965} y={1204} s={0.8} r={-6} />
      <Halo id="a3h" x={SONX} y={1240} o={0.12} />
      <P x={DADX} y={G3} s={S3} look={DAD2} hairD={HAIR_DAD} cardigan lean={6 + breathe(f, 0.4)} tilt={lerp(16, 4, proud)} eye={proud > 0.5 ? "soft" : "down"} brow={0.4} armF={dF} armB={dB} />
      <Bro x={SONX} y={G3} s={S3} flip watch={on > 0.5 ? 1 : 0} lean={2 + breathe(f, 0.4)} tilt={lerp(14, 2, proud)} eye={proud > 0.5 ? "soft" : "down"} armF={sonArm} armB={REST_B} />
      {on < 1 && <g opacity={1 - on}><Watch x={W3[0]} y={W3[1] - 4} s={0.3} r={90} open={1 - win(f, 20, 34)} /></g>}
      <Soft id="a3" v={0.5} />
    </g>
  );
};

/* =========================================================================================
   Kitchen (Day 1 set) · shots 4, 7, 8, 10
   ========================================================================================= */
const GK = 1790, SK = 2.1;
/** Small drawer in the table apron. open 0..1 slides it toward camera. Origin = drawer centre on the apron. */
const TableDrawer: React.FC<{ x: number; y: number; open: number }> = ({ x, y, open }) => (
  <g transform={`translate(${x} ${y})`}>
    {open > 0 && <g><path d={`M-60,0 L60,0 L${60 + 8 * open},${30 * open} L${-60 - 8 * open},${30 * open} Z`} fill="#1c1916" {...ink(3)} /></g>}
    <g transform={`translate(0 ${open * 30})`}>
      <rect x={-62} y={-2} width={124} height={34} rx={3} fill="#5a5048" {...ink(4)} />
      <rect x={-12} y={12} width={24} height={7} rx={3} fill="#9aa0a6" />
    </g>
  </g>
);

/** AGE 18: letter next to the PAST DUE bills; little brother (12) at his homework; the letter goes into the table drawer. */
const S4Letter: React.FC = () => {
  const { f } = useClip();
  const tx = 380, top = GK - 280, bx = 800, lean = 14, kx = 150, ks = SK * KID_S;
  const H0: Pt = [565, top - 18], H1: Pt = [660, 1330], H2: Pt = [540, top + 44];
  const t1 = win(f, 14, 32), t2 = win(f, 50, 62), shut = win(f, 64, 76);
  const hand = t2 > 0 ? lp(H1, H2, t2) : lp(H0, H1, t1);
  const arm = shut > 0 ? la(armTo(toL(bx, GK, SK, true, lean, H2)), REST_F, shut) : armTo(toL(bx, GK, SK, true, lean, hand));
  const inDrawer = win(f, 58, 64);
  const lx = t1 > 0 ? hand[0] : 560, ly = t1 > 0 ? hand[1] + 50 : top;
  const open = win(f, 46, 56) * (1 - shut);
  const kidArm = armTo(toL(kx, GK, ks, false, 18, [300 + Math.sin(f * 0.4) * 6, top - 8], 105));
  return (
    <g>
      <Defs /><Plate><SetKitchen f={f} id="a4" /></Plate><Motes seed={24} c={WARM} o={0.14} />
      <KChair x={kx - 20} y={GK} seat={105 * ks} s={0.85} />
      <P x={kx} y={GK} s={ks} look={KID} legs="sit" eye="down" lean={18 + breathe(f, 0.4)} tilt={18} armF={kidArm} armB={armTo(toL(kx, GK, ks, false, 18, [270, top - 4], 105))} />
      <KTable x={tx} y={GK} w={440} h={280} />
      <MathBook x={300} y={top - 6} s={0.42} star={0} />
      <Bills x={430} y={top} n={4} />
      <DueNotice x={455} y={top - 4} s={0.78} r={-8} />
      <TableDrawer x={540} y={top + 30} open={open} />
      <Halo id="a4h" x={bx} y={1250} o={0.12} />
      <Bro x={bx} y={GK} s={SK} flip watch={1} lean={lean + breathe(f, 0.4)} tilt={lerp(18, 4, win(f, 32, 44)) + win(f, 60, 80) * 14} eye={f > 40 && f < 60 ? "soft" : "down"} brow={win(f, 62, 84) * 0.8} armF={arm} armB={REST_B} />
      {inDrawer < 1 && <g opacity={1 - inDrawer}><CityLetter x={lx} y={lerp(ly, top + 40, inDrawer)} s={lerp(t1 > 0 ? 0.42 : 0.5, 0.3, inDrawer)} r={t1 > 0 ? -4 : -8} /></g>}
      <Cool /><Soft id="a4" v={0.6} />
    </g>
  );
};

/** AGE 21: 1 AM, asleep over his little brother's maths book; the sheet is done, with a star. */
const S7Asleep: React.FC = () => {
  const { f } = useClip();
  const top = GK - 280, x = 300, lean = 70;
  const br = Math.sin(f * 0.07) * 1.5;
  const aF = armTo(toL(x, GK, SK, false, lean + br, [600, top - 12], 105), 0.6);
  const aB = armTo(toL(x, GK, SK, false, lean + br, [800, top - 14], 105), 0.6);
  const pw = toW(x, GK, SK, false, lean + br, aF[1], 105);
  return (
    <g>
      <Defs /><Plate dark={0.16}><SetKitchen f={f} id="a7" /></Plate><Motes seed={27} c={WARM} o={0.12} />
      <KChair x={x - 20} y={GK} seat={105 * SK} />
      <Halo id="a7h" x={x + 200} y={1300} o={0.12} />
      <Bro x={x} y={GK} s={SK} legs="sit" watch={1} eye="shut" lean={lean + br} tilt={8} armF={aF} armB={aB} />
      <KTable x={620} y={GK} w={520} h={280} />
      <MathBook x={560} y={top - 6} s={0.55} star={1} />
      <line x1={pw[0] - 4} y1={pw[1] + 6} x2={pw[0] - 40} y2={pw[1] - 30} stroke="#d9c690" strokeWidth={9} strokeLinecap="round" {...{ paintOrder: "stroke" }} />
      <Cool /><Soft id="a7" v={0.65} />
    </g>
  );
};

/** AGE 22: folded note into the HIS COLLEGE jar, then the jar back up on top of the cabinets. */
const S8Jar: React.FC = () => {
  const { f } = useClip();
  const x = 640, counter = 1276, J0: Pt = [880, counter], J1: Pt = [860, 720];
  const drop = win(f, 8, 22), grab = win(f, 28, 38), lift = win(f, 40, 62), back = win(f, 64, 72);
  const jar = lp(J0, J1, lift);
  const noteHand: Pt = [870, 1080];
  const jarHand: Pt = [jar[0] - 46, jar[1] - 90];
  const hand = grab > 0 ? lp(noteHand, jarHand, grab) : noteHand;
  const lean = lerp(6, -2, lift);
  const aF = back > 0 ? la(armTo(toL(x, GK, SK, false, lean, jarHand), 0.2), REST_F, back) : armTo(toL(x, GK, SK, false, lean, hand), lerp(0.7, 0.2, lift));
  return (
    <g>
      <Defs /><Plate><SetKitchen f={f} id="a8" /></Plate><Motes seed={28} c={WARM} o={0.14} />
      <CollegeJar x={jar[0]} y={jar[1]} s={0.75} fill={drop > 0.9 ? 0.5 : 0.42} />
      {drop < 1 && <g transform={`translate(${noteHand[0] + 6} ${lerp(noteHand[1] + 10, counter - 60, drop)}) rotate(${drop * 30})`} opacity={1 - win(f, 18, 22)}>
        <rect x={-30} y={-9} width={60} height={18} rx={3} fill="#b8c9a8" {...ink(3)} /></g>}
      <Halo id="a8h" x={x} y={1240} o={0.12} />
      <Bro x={x} y={GK} s={SK} watch={1} lean={lean + breathe(f, 0.4)} tilt={lerp(12, -16, lift)} eye={lift > 0.4 ? "open" : "down"} armF={aF} armB={REST_B} />
      <Cool /><Soft id="a8" v={0.6} />
    </g>
  );
};

/** AGE 24: tips the jar out and counts. DEPOSIT DUE. Not enough. */
const S10Count: React.FC = () => {
  const { f } = useClip();
  const top = GK - 280, x = 300;
  const stop = win(f, 34, 42), slump = win(f, 44, 62);
  const cx = 500 + Math.sin(f * 0.45) * 40 * (1 - stop);
  const lean = lerp(20, 28, slump);
  const aF = armTo(toL(x, GK, SK, false, lean, [cx, top - 12], 105), 0.7);
  const aB = armTo(toL(x, GK, SK, false, lean, [440, top - 8], 105), 0.7);
  return (
    <g>
      <Defs /><Plate><SetKitchen f={f} id="a10" /></Plate><Motes seed={30} c={WARM} o={0.14} />
      <KChair x={x - 20} y={GK} seat={105 * SK} />
      <Halo id="a10h" x={x + 60} y={1280} o={0.12} />
      <Bro x={x} y={GK} s={SK} legs="sit" watch={1} lean={lean + breathe(f, 0.4)} tilt={lerp(16, 26, slump)} eye={slump > 0.5 ? "shut" : "down"} brow={lerp(0.3, 1, slump)} armF={aF} armB={aB} />
      <KTable x={620} y={GK} w={520} h={280} />
      <g transform={`translate(840 ${top - 4}) rotate(-90)`}><CollegeJar s={0.62} fill={0} /></g>
      <CashPile x={520} y={top - 10} s={0.62} n={5} />
      <TuitionNotice x={700} y={top} s={0.62} r={-3} />
      <Cool /><Soft id="a10" v={0.6} />
    </g>
  );
};

/* =========================================================================================
   AGE 19 · garage: on his back on the creeper, arm up into the car, the watch catches the light
   ========================================================================================= */
const G5 = 1740, S5 = 1.3, PX5 = 900, PY5 = G5 - 70, CAR5 = 560, CS5 = 2, LIFT5 = 60;
const UNDER5 = G5 - (LIFT5 + 50) * CS5; // underside of the car body
/** lying figure: world = (px + s*ly, py - s*lx) */
const lie = (p: Pt): Pt => [PX5 + S5 * p[1], PY5 - S5 * p[0]];
const arm5 = (f: number): Arm => armTo([(PY5 - UNDER5 - 52) / S5, (480 - PX5) / S5 + Math.sin(f * 0.35) * 5], 0.9);
/** Caged work light hanging from the underside. */
const WorkLight: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    <Glow id="a5wl" x={x} y={y + 80} r={300} rx={260} c={WARM} o={0.22 + Math.sin(f * 0.3) * 0.01} />
    <line x1={x} y1={UNDER5} x2={x} y2={y - 26} stroke="#0e1012" strokeWidth={4} />
    <rect x={x - 14} y={y - 30} width={28} height={50} rx={10} fill="#fff3d6" {...ink(3)} />
    {[-8, 0, 8].map((k) => <line key={k} x1={x + k} y1={y - 28} x2={x + k} y2={y + 18} stroke="#3a3f45" strokeWidth={2.5} />)}
    <rect x={x - 12} y={y - 40} width={24} height={12} rx={3} fill="#3a3f45" {...ink(2)} />
  </g>
);
const S5Garage: React.FC = () => {
  const { f } = useClip();
  const a = arm5(f), wr = lie(wristOf(a)), hd = lie(a[1]);
  const glint = Math.max(0, Math.sin((f - 36) * 0.12)) * win(f, 36, 46);
  return (
    <g>
      <Defs /><Plate><SetGarage f={f} id="a5" /></Plate><Motes seed={25} o={0.14} />
      <ellipse cx={CAR5} cy={G5 - 6} rx={560} ry={40} fill="#000" opacity={0.4} />
      <ellipse cx={500} cy={G5 + 6} rx={60} ry={12} fill="#0e1012" opacity={0.6} />
      <JackStands x={CAR5} y={G5 - 8} s={CS5} lift={LIFT5 - 4} />
      <Creeper x={PX5 - 330} y={G5} s={0.9} />
      <g transform={`translate(${PX5} ${PY5}) rotate(-90)`}>
        <Bro x={0} y={0} s={S5} watch={1} eye="open" brow={0.3} tilt={-8} armF={a} armB={[[24, -300], [50, -240]]} />
      </g>
      {[[-300, 6], [-250, -10], [-130, 4]].map(([lx, ly], i) => <ellipse key={i} cx={PX5 + lx * S5} cy={PY5 + ly} rx={9} ry={5} fill="#3a3f45" opacity={0.7} />)}
      <circle cx={hd[0] - 3} cy={hd[1] + 3} r={5} fill="#3a3f45" opacity={0.8} />
      <line x1={hd[0]} y1={hd[1]} x2={hd[0] + 8} y2={hd[1] - 54} stroke={INKC} strokeWidth={15} strokeLinecap="round" /><line x1={hd[0]} y1={hd[1]} x2={hd[0] + 8} y2={hd[1] - 54} stroke="#9aa0a6" strokeWidth={9} strokeLinecap="round" />
      <CarLifted x={CAR5} y={G5} s={CS5} lift={LIFT5} stands={false} />
      <WorkLight x={640} y={UNDER5 + 70} f={f} />
      {glint > 0 && <g opacity={glint}><path d={`M${wr[0] - 2},${wr[1] - 30} L${wr[0] + 4},${wr[1] - 7} L${wr[0] + 26},${wr[1] - 2} L${wr[0] + 4},${wr[1] + 4} L${wr[0] - 2},${wr[1] + 26} L${wr[0] - 8},${wr[1] + 4} L${wr[0] - 30},${wr[1] - 2} L${wr[0] - 8},${wr[1] - 7} Z`} fill="#fff" />
        <circle cx={wr[0]} cy={wr[1]} r={22} fill="#fff" opacity={0.3} /></g>}
      <Cool /><Soft id="a5" v={0.6} />
    </g>
  );
};
const W5 = lie(wristOf(arm5(60)));

/* =========================================================================================
   AGE 20 · rain: the delivery bike
   ========================================================================================= */
const G6 = 1780, BS = 1.9, RS = 1.9;
const bikeX = (f: number) => lerp(330, 640, clamp01(f / 78));
const S6Bike: React.FC = () => {
  const { f } = useClip();
  const bx = bikeX(f), rx = bx - 90 * BS, ry = G6 - 216 * BS - 8 + 214 * RS;
  const ca = f * 0.32, cxw = bx - 40 * BS, cyw = G6 - 70 * BS, pr = 30 * BS;
  const foot = (k: number): Pt => [(cxw + Math.cos(ca + k) * pr - rx) / RS, (cyw + Math.sin(ca + k) * pr - ry) / RS];
  const knee = (ft: Pt): Pt => { const hp: Pt = [0, -214], dx = ft[0] - hp[0], dy = ft[1] - hp[1], L = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 110 * 110 - (L / 2) ** 2)); return [(hp[0] + ft[0]) / 2 + (dy / L) * -b * -1, (hp[1] + ft[1]) / 2 - (dx / L) * b]; };
  const fF = foot(0), fB = foot(Math.PI);
  const lean = 30;
  const bar: Pt = [bx + 96 * BS, G6 - 256 * BS];
  return (
    <g>
      <Defs /><Plate><SetRainStreet f={f} id="a6" rain={false} /></Plate>
      <DeliveryBike x={bx} y={G6} s={BS} f={f} />
      <Halo id="a6h" x={rx + 60} y={1250} o={0.1} />
      <Bro x={rx} y={ry} s={RS} watch={1} eye="down" brow={0.7} tilt={14} lean={lean + Math.sin(f * 0.32) * 1.5}
        legsCustom={{ B: [knee(fB), fB], F: [knee(fF), fF], off: 0 }}
        armF={armTo(toL(rx, ry, RS, false, lean, bar), 0.6)} armB={armTo(toL(rx, ry, RS, false, lean, [bar[0] - 16, bar[1] + 6]), 0.6)} />
      <Rain f={f} G={G6} n={170} o={0.42} />
      <Cool /><Soft id="a6" v={0.6} />
    </g>
  );
};

/* =========================================================================================
   AGE 24 · hallway: "I GOT IN!!" through the door; alone, a quiet fist pump
   ========================================================================================= */
const G9 = 1770, X9 = 190;
const S9Hall: React.FC = () => {
  const { f } = useClip();
  const pump = win(f, 52, 62) * (1 - win(f, 74, 84) * 0.6);
  const bounce = Math.sin(clamp01((f - 52) / 22) * Math.PI) * 6;
  const fist: Arm = [[74, -320], [100, -420 - bounce]];
  return (
    <g>
      <Defs /><Plate dark={0.06}><SetHallway f={f} id="a9" /></Plate><Motes seed={29} c={WARM} o={0.16} />
      <Halo id="a9h" x={X9 + 40} y={1240} o={0.14} c={WARM} />
      <Bro x={X9} y={G9} s={SK} watch={1} lean={4 + breathe(f, 0.4)} tilt={lerp(10, -4, pump)} eye={pump > 0.5 ? "shut" : "open"} brow={pump > 0.5 ? undefined : 0.2} armF={la(REST_F, fist, pump)} armB={REST_B} />
      <Pop t={win(f, 16, 28)} cx={680} cy={970}>
        <Bubble x={470} y={900} w={430} lines={["I GOT IN!!"]} tail={[620, 1160]} fs={56} />
      </Pop>
      <Soft id="a9" v={0.7} />
    </g>
  );
};

/* =========================================================================================
   AGE 24 · pawn shop: the watch goes across the glass
   ========================================================================================= */
const GC = 1903, CT = 1420, BX11 = 330;
const arm11 = (f: number): Arm => {
  const slide = win(f, 30, 52), withdraw = win(f, 58, 72);
  const h: Pt = withdraw > 0 ? lp([630, CT - 22], [470, CT - 24], withdraw) : lp([480, CT - 22], [630, CT - 22], slide);
  return armTo(toL(BX11, GC, SK, false, 4, h), 0.7);
};
const W11 = toW(BX11, GC, SK, false, 4, wristOf(arm11(90)));
const S11Pawn: React.FC = () => {
  const { f } = useClip();
  const off = win(f, 22, 30), slide = win(f, 30, 52), take = win(f, 58, 74);
  const aF = arm11(f);
  const wrist = wristOf(aF);
  const fiddle: Pt = [wrist[0] - 6 + Math.sin(f * 0.8) * 4, wrist[1] - 10];
  const aB = off < 1 ? armTo(fiddle, 0.8) : la(armTo(fiddle, 0.8), REST_B, win(f, 30, 40));
  const wx = take > 0 ? lerp(670, 780, take) : lerp(500, 670, slide);
  const cl = armTo(toL(860, GC, SK, true, 6, [take > 0 ? wx + 14 : 800, CT - 26]), 0.7);
  return (
    <g>
      <Defs /><Plate><SetPawnShop f={f} id="a11" /></Plate><Motes seed={31} c="#ffb85c" o={0.12} />
      <P x={860} y={GC} s={SK} flip look={CLERK} eye="down" lean={6} tilt={12} armF={cl} armB={REST_B} />
      <Halo id="a11h" x={BX11} y={1250} o={0.12} />
      <Bro x={BX11} y={GC} s={SK} watch={off > 0.5 ? -1 : 1} lean={4 + breathe(f, 0.4)} tilt={14} eye="down" brow={0.6 + win(f, 60, 80) * 0.3} armF={aF} armB={aB} />
      <PawnCounter x={540} y={CT} h={540} />
      {off > 0.5 && <Watch x={wx} y={CT - 14} s={0.42} r={-80} open={1} />}
      {f > 70 && <g opacity={win(f, 70, 78)}><PawnTicket x={560} y={CT - 12} s={0.5} r={-4} /></g>}
      <Soft id="a11" v={0.6} />
    </g>
  );
};

/* =========================================================================================
   AGE 24 · bank: TUITION DEPOSIT — PAID
   ========================================================================================= */
const S12Bank: React.FC = () => {
  const { f } = useClip();
  const bx = 250, tx = 650;
  const down = win(f, 16, 24) * (1 - win(f, 32, 42));
  const sy = lerp(1250, CT - 22 - 0, down);
  const sx = 600;
  const relief = win(f, 34, 56);
  return (
    <g>
      <Defs /><Plate><SetBank f={f} id="a12" /></Plate><Motes seed={32} o={0.12} />
      <P x={tx} y={GC} s={SK} flip look={TELLER} eye="down" lean={8} tilt={14} armF={armTo(toL(tx, GC, SK, true, 8, [sx, sy - 70]), 0.6)} armB={armTo(toL(tx, GC, SK, true, 8, [520, CT - 26]), 0.6)} />
      <rect x={420} y={600} width={260} height={620} fill="#8fa3b3" opacity={0.12} />
      <Halo id="a12h" x={bx} y={1250} o={0.12} />
      <Bro x={bx} y={GC} s={SK} watch={-1} lean={6 + breathe(f, 0.4)} tilt={lerp(16, 2, relief)} eye={relief > 0.5 ? "shut" : "down"} brow={lerp(0.7, 0.2, relief)} armF={armTo(toL(bx, GC, SK, false, 6, [420, CT - 22]), 0.7)} armB={REST_B} />
      <BankCounter x={540} y={CT} h={540} />
      <BankSlip x={560} y={CT - 40} s={0.5} r={-2} stamp={win(f, 22, 26)} />
      <RubberStamp x={sx} y={sy} s={0.62} />
      <Soft id="a12" v={0.55} />
    </g>
  );
};

/* =========================================================================================
   NOW again: quiet, the carry, the reply, the wrist
   ========================================================================================= */
const S13Quiet: React.FC = () => {
  const { f, still } = useClip();
  return (
    <g>
      <Defs /><RoomPlate f={f} id="a13" /><Motes seed={21} c={WARM} o={0.14} />
      <RoomBed /><Suitcase x={CASE_X} y={BED_TOP} s={CASE_S} zip={1} />
      <Kid18 f={f} zip={1} hands={false} eye="down" brow={-0.6} tilt={10} />
      <Halo id="a13h" x={DOOR} y={1220} o={0.12} />
      <Bro x={DOOR} y={G1} s={S1} watch={-1} eye="soft" brow={0.6} tilt={10} armF={broFrameArm()} />
      {!still && <rect width={W} height={H} fill="#fff" opacity={1 - win(f, 0, 16)} />}
      <Soft id="a13" v={0.55} />
    </g>
  );
};
const CASE_END: Pt = [480, G1];
const S14Carry: React.FC = () => {
  const { f } = useClip();
  const in1 = win(f, 0, 44), reach = win(f, 44, 58), lift = win(f, 58, 74), out = win(f, 80, 122), set = win(f, 126, 138), hnd = win(f, 140, 152);
  const walking = (f < 44) || (f > 80 && f < 122);
  const x = f < 80 ? lerp(DOOR, 520, in1) : lerp(520, 330, out);
  const flip = f >= 78 && f < 124;
  const w = walk(f * 0.24, 0.6);
  const handle0: Pt = [CASE_X, BED_TOP - 318 * CASE_S + 6];
  const carryL: Pt = [34, -226];
  let hand: Pt, caseB: Pt, handleUp = 0;
  if (f < 58) { hand = toL(x, G1, S1, flip, 2, handle0); caseB = [CASE_X, BED_TOP]; }
  else if (f < 124) { const hw = toW(x, G1, S1, flip, 2, carryL); const lifted: Pt = [hw[0], hw[1] + 318 * CASE_S - 6];
    caseB = lp([CASE_X, BED_TOP], lifted, lift); hand = toL(x, G1, S1, flip, 2, [caseB[0], caseB[1] - 318 * CASE_S + 6]); }
  else { const hw = toW(x, G1, S1, false, 2, carryL); const from: Pt = [hw[0], hw[1] + 318 * CASE_S - 6];
    caseB = lp(from, CASE_END, set); handleUp = hnd;
    const top = caseB[1] - (344 + 120 * handleUp) * CASE_S + 8; hand = toL(x, G1, S1, false, 2, [caseB[0], top]); }
  const aF = f < 44 ? la(w.armF as Arm, REST_F, 0) : (f < 58 ? la(REST_F, armTo(hand, 0.7), reach) : armTo(hand, 0.7));
  const kidLook = win(f, 140, 200);
  return (
    <g>
      <Defs /><RoomPlate f={f} id="a14" /><Motes seed={21} c={WARM} o={0.14} />
      <RoomBed />
      <Kid18 f={f} hands={false} eye="open" brow={lerp(-0.7, 0.5, kidLook)} tilt={lerp(6, -2, kidLook)} />
      <Suitcase x={caseB[0]} y={caseB[1]} s={CASE_S} zip={1} handle={handleUp} />
      <Halo id="a14h" x={x} y={1220} o={0.12} />
      <Bro x={x} y={G1} s={S1} flip={flip} watch={-1} lean={2 + breathe(f, 0.4)} tilt={f > 140 ? 4 : 10} eye={f > 150 ? "soft" : "open"} brow={f > 150 ? 0.3 : undefined}
        legsCustom={walking ? w.legs : undefined} armF={aF} armB={walking ? w.armB : REST_B} />
      <Pop t={win(f, 144, 158)} cx={540} cy={560}>
        <Bubble x={90} y={380} w={900} lines={LINE2} tail={mouthW(330, G1, S1)} fs={56} />
      </Pop>
      <Soft id="a14" v={0.55} />
    </g>
  );
};
const BRO15 = 330;
const arm15 = (): Arm => armTo(toL(BRO15, G1, S1, false, 2, [CASE_END[0], CASE_END[1] - 464 * CASE_S + 8]), 0.7);
const W15 = toW(BRO15, G1, S1, false, 2, wristOf(arm15()));
const S15Wrist: React.FC = () => {
  const { f, d, still } = useClip();
  const down = win(f, 8, 22) * (1 - win(f, 88, 96)), tear = win(f, 96, 128);
  return (
    <g>
      <Defs /><RoomPlate f={f + 240} id="a15" /><Motes seed={21} c={WARM} o={0.14} />
      <RoomBed />
      <Kid18 f={f + 240} hands={false} eye={down > 0.5 ? "down" : "soft"} brow={lerp(0.5, 1, win(f, 20, 60))} tilt={lerp(-2, 10, down)} tear={tear} />
      <Suitcase x={CASE_END[0]} y={CASE_END[1]} s={CASE_S} zip={1} handle={1} />
      <Halo id="a15h" x={BRO15} y={1220} o={0.12} />
      <Bro x={BRO15} y={G1} s={S1} watch={-1} eye="soft" brow={0.3} tilt={4 + breathe(f, 0.6)} armF={arm15()} armB={REST_B} />
      {!still && <rect width={W} height={H} fill="#000" opacity={win(f, d - 26, d)} />}
      <Soft id="a15" v={0.6} />
    </g>
  );
};
/** Screen-fixed memory insert for shot 15: Dad fastening the watch, washed out. */
const Memory15: React.FC = () => {
  const { f } = useClip();
  const k = win(f, 46, 56) * (1 - win(f, 82, 92));
  if (k <= 0) return null;
  return (
    <g opacity={k}>
      <ClipCtx.Provider value={{ f: 30, d: 96, still: true }}>
        <g transform={camT(2, 30)}><S3Watch /></g>
      </ClipCtx.Provider>
      <rect width={W} height={H} fill="#f4efe6" opacity={0.28} />
      <rect width={W} height={H} fill="none" stroke="#000" strokeWidth={160} opacity={0.35} />
    </g>
  );
};

/* ---------- timeline ---------- */
type Tr = "cut" | "dissolve" | "flash";
type Key = [number, number, number, number];
/** dur = the shot's own timing (all keys/actions use it); k = slow-down factor, so it plays for round(dur * k) frames. */
type Shot = { el: React.FC; dur: number; cam: Key[]; tr: Tr; label: string; ov?: React.FC; k?: number };
const KH = headW(KX, G1, S1, true);
export const DAY02: Shot[] = [
  { el: S1Hook, dur: 135, cam: [[0, 540, 1160, 1.1], [135, 640, 1100, 1.22]], tr: "cut", label: "NOW · the line" },
  { el: S2Wrist, dur: 75, cam: [[0, 420, 1160, 1.25], [30, W2[0], W2[1], 2.2], [75, W2[0], W2[1], 2.9]], tr: "cut", label: "push-in: the bare wrist" },
  { el: S3Watch, dur: 96, cam: [[0, W3[0], W3[1], 2.3], [30, W3[0], W3[1], 2.2], [72, 540, 1130, 1.22], [96, 540, 1120, 1.25]], tr: "flash", label: "AGE 18 · Dad's watch" },
  { el: S4Letter, dur: 90, cam: [[0, 500, 1470, 2.1], [14, 500, 1470, 2.1], [40, 400, 1360, 1.55], [62, 560, 1440, 1.7], [90, 540, 1340, 1.3]], tr: "dissolve", label: "AGE 18 · the letter" },
  { el: S5Garage, dur: 78, cam: [[0, 560, 1420, 1.12], [22, 560, 1440, 1.15], [78, W5[0], W5[1] - 20, 2.3]], tr: "dissolve", label: "AGE 19 · under the car" },
  { el: S6Bike, dur: 78, cam: [[0, bikeX(0), 1300, 1.3], [78, bikeX(78), 1300, 1.35]], tr: "dissolve", label: "AGE 20 · rain" },
  { el: S7Asleep, dur: 84, cam: [[0, 500, 1480, 2.2], [30, 500, 1470, 2.15], [84, 480, 1360, 1.45]], tr: "dissolve", label: "AGE 21 · asleep" },
  { el: S8Jar, dur: 72, cam: [[0, 860, 1170, 2.1], [30, 840, 1150, 1.9], [72, 720, 960, 1.5]], tr: "dissolve", label: "AGE 22 · HIS COLLEGE" },
  { el: S9Hall, dur: 90, cam: [[0, 530, 1620, 2.2], [34, 520, 1330, 1.45], [90, 470, 1220, 1.22]], tr: "dissolve", label: "AGE 24 · I GOT IN!!" },
  { el: S10Count, dur: 66, cam: [[0, 520, 1470, 2.3], [30, 520, 1470, 2.2], [52, 690, 1430, 2.1], [66, 560, 1360, 1.6]], tr: "dissolve", label: "AGE 24 · not enough" },
  { el: S11Pawn, dur: 90, cam: [[0, 560, 1380, 1.7], [52, 640, 1400, 1.8], [90, W11[0], W11[1], 2.8]], tr: "dissolve", label: "AGE 24 · the pawn shop" },
  { el: S12Bank, dur: 66, cam: [[0, 570, 1380, 2.5], [30, 570, 1380, 2.4], [66, 420, 1220, 1.5]], tr: "dissolve", label: "AGE 24 · PAID" },
  { el: S13Quiet, dur: 45, cam: [[0, 560, 1140, 1.16], [45, 560, 1140, 1.18]], tr: "cut", label: "back to NOW (quiet)" },
  { el: S14Carry, dur: 240, cam: [[0, 540, 1180, 1.12], [44, 580, 1180, 1.2], [80, 620, 1160, 1.25], [124, 460, 1150, 1.2], [240, 520, 1120, 1.16]], tr: "cut", label: "he carries it, the reply" },
  { el: S15Wrist, dur: 135, cam: [[0, KH[0], KH[1] + 60, 1.9], [12, KH[0], KH[1] + 60, 1.9], [36, W15[0], W15[1], 2.7], [48, W15[0], W15[1], 2.75], [92, KH[0], KH[1] + 60, 2.1], [135, KH[0] - 40, KH[1] + 90, 1.95]], tr: "cut", label: "he sees the wrist", ov: Memory15 },
];
/** Owner note 2026-12-12: "scenes are a little too fast": flashbacks x1.3, hook + ending a bit longer. */
const SLOW = [1.12, 1, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1, 1, 1.12];
DAY02.forEach((S, i) => { S.k = SLOW[i]; });
export const realDur = (i: number) => Math.round(DAY02[i].dur * (DAY02[i].k ?? 1));
export const D2_TOTAL = DAY02.reduce((a, _, i) => a + realDur(i), 0);
const XF = 16;
const camAt = (i: number, f: number): [number, number, number] => {
  const K = DAY02[i].cam;
  let k = 0;
  while (k < K.length - 1 && f > K[k + 1][0]) k++;
  const A = K[k], B = K[Math.min(k + 1, K.length - 1)];
  const t = B[0] === A[0] ? 1 : ease(clamp01((f - A[0]) / (B[0] - A[0])));
  const z = lerp(A[3], B[3], t);
  const hw = W / (2 * z), hh = H / (2 * z);
  const x = Math.min(W - hw, Math.max(hw, lerp(A[1], B[1], t)));
  const y = Math.min(H - hh, Math.max(hh, lerp(A[2], B[2], t)));
  return [x, y, z];
};
const camT = (i: number, f: number) => { const [x, y, z] = camAt(i, f); return `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-x} ${-y})`; };
const ageOf = (i: number) => (DAY02[i].label.match(/^AGE \d+/) || [""])[0];
const Overlay: React.FC<{ i: number }> = ({ i }) => { const O = DAY02[i].ov; return <>{O && <O />}{ageOf(i) && <AgeTag t={ageOf(i)} />}</>; };

/** f is in the shot's own timing (real frames / k). */
const Framed: React.FC<{ i: number; f: number; still?: boolean }> = ({ i, f, still = false }) => {
  const S = DAY02[i];
  return (
    <ClipCtx.Provider value={{ f, d: S.dur, still }}>
      <g transform={camT(i, f)}><S.el /></g><Overlay i={i} />
    </ClipCtx.Provider>
  );
};
export type Day02VideoProps = { audio?: string };
export const Day02Video: React.FC<Day02VideoProps> = ({ audio }) => {
  const frame = useCurrentFrame();
  let i = 0, start = 0;
  while (i < DAY02.length - 1 && frame >= start + realDur(i)) { start += realDur(i); i++; }
  const rf = frame - start, S = DAY02[i], f = rf / (S.k ?? 1);
  const dissolving = S.tr === "dissolve" && i > 0 && rf < XF;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {dissolving && <Framed i={i - 1} f={DAY02[i - 1].dur + rf / (DAY02[i - 1].k ?? 1)} />}
        <g opacity={dissolving ? ease(rf / XF) : 1}><Framed i={i} f={f} /></g>
        {S.tr === "flash" && <rect width={W} height={H} fill="#fff" opacity={1 - win(rf, 0, 14)} />}
      </svg>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
export type Day02ShotProps = { shot: number; frame?: number };
export const Day02Shot: React.FC<Day02ShotProps> = ({ shot, frame }) => {
  const i = Math.max(0, Math.min(DAY02.length - 1, shot - 1));
  const S = DAY02[i], f = frame ?? Math.round(S.dur * 0.75);
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><Framed i={i} f={f} still /></svg></AbsoluteFill>;
};
export const D2BW = 2040, D2BH = 1940;
const BOARD_F = [100, 70, 60, 30, 70, 40, 80, 50, 64, 50, 86, 44, 30, 200, 40];
export const Day02Board: React.FC = () => {
  const cw = 300, ch = 533, g = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D2BW} ${D2BH}`} width="100%" height="100%">
        <text x={g} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 2 · 15 shots · stills as framed in the video</text>
        {DAY02.map((S, i) => {
          const x = g + (i % 6) * (cw + 30), y = 80 + Math.floor(i / 6) * (ch + 80);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><Framed i={i} f={BOARD_F[i]} still /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 34} fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{i + 1} · {S.label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const _d2 = { F_TEEN, INKC };
