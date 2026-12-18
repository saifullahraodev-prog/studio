// Day 7 ("GLOVES") final scenes, rendered silent one at a time for approval (owner 2026-12-17).
// Scene 1 (shots 01-04, ~14 s): the exchange (from the approved ExchangeTest, 1.5 s -> 7.5 s, drop included) ->
// the knockdown (approved KnockdownTest, up to just after the count "2") -> close on his face, the picture washes
// out to white, card "12 YEARS AGO".
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Bubble, MONO, Past, W, H } from "./kit";
import { Stick } from "./day01-cast";
import { boxPose, Punch } from "./box";
import { walkGait } from "./gait";
import { BEAT_S } from "./exercise-test";
import { DOOR_X, F_RAIN7, F_ROOM7, F_YARD, SetEmptyRoom, SetRainWalk, SetYard } from "./day07-sets";
import { Bicycle, BoxShoe, GiftBox, Glove, PhotoFrame } from "./day07-props";
import { BOY_S, DAD7, Fighter, HandsOn, HERO7, MOM7 } from "./day07-cast";
import { RainLight, Rim, RoomLight, Shadow, YardLight } from "./day07-light";
import { legKnee } from "./day07-knock";
import { CB_BEAT, CB_FINAL_FRAMES, ComebackTest, cbFrame } from "./day07-comeback";
import { BOLD } from "./kit";
import { ExchangeTest } from "./day07-fight";
import { KnockdownTest, KO_COUNT0, koFrame } from "./day07-knock";
import { FaceCU } from "./day07-board";

const c01 = (v: number) => Math.min(1, Math.max(0, v));
const sm = (v: number) => { const c = c01(v); return c * c * (3 - 2 * c); };

const EX_FROM = 90, EX_LEN = 360;                                 // 6 s of the exchange
const KO_LEN = koFrame(KO_COUNT0 + 1 + 0.75);                     // knockdown through "2"
const WASH_LEN = 150;                                             // 2.5 s: face, wash, card
export const S1_FRAMES = EX_LEN + KO_LEN + WASH_LEN;

const Wash: React.FC<{ card?: boolean }> = ({ card: showCard = true }) => {
  const n = useCurrentFrame(), t = n / 60;
  const white = sm((t - 0.5) / 1.1), card = sm((t - 1.2) / 0.5);
  const push = 1 + 0.04 * t;                                      // a slow push in while it fades
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${540 * (1 - push)} ${1000 * (1 - push)}) scale(${push})`}><FaceCU open={false} /></g>
        <rect width={W} height={H} fill="#ffffff" opacity={white} />
        <text x={540} y={980} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={74} fill="#2a2e33" letterSpacing={10} opacity={showCard ? card : 0}>12 YEARS AGO</text>
      </svg>
    </AbsoluteFill>
  );
};

/** v2 (owner 2026-12-18): card={false} = a plain white flash into the grave flashback. */
export const Day07Scene1: React.FC<{ card?: boolean }> = ({ card = true }) => (
  <AbsoluteFill style={{ background: "#0e0f12" }}>
    <Sequence from={-EX_FROM} durationInFrames={EX_FROM + EX_LEN}><ExchangeTest /></Sequence>
    <Sequence from={EX_LEN} durationInFrames={KO_LEN}><KnockdownTest /></Sequence>
    <Sequence from={EX_LEN + KO_LEN} durationInFrames={WASH_LEN}><Wash card={card} /></Sequence>
  </AbsoluteFill>
);

/* =====================================================================================================================
   Scene 2 (shots 05-08, ~26 s): the flashback. Everything inside <Past> (cold grade); the red gloves are redrawn
   outside it so they stay the only colour.
   ===================================================================================================================== */
type P = [number, number];
type Arm = [P, P];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpP = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const lerpA = (a: Arm, b: Arm, k: number): Arm => [lerpP(a[0], b[0], k), lerpP(a[1], b[1], k)];
const HIP: P = [0, -214];
/** speech bubble that pops in at t0 and holds */
const Say: React.FC<{ t: number; t0: number; x: number; y: number; w: number; lines: string[]; tail: P; fs?: number; o?: number }> = ({ t, t0, x, y, w, lines, tail, fs = 48, o = 1 }) => {
  const k = sm((t - t0) / 0.22); if (k <= 0) return null;
  const sc = 0.86 + 0.14 * k;
  return <g opacity={k * o} transform={`translate(${tail[0] * (1 - sc)} ${tail[1] * (1 - sc)}) scale(${sc})`}><Bubble x={x} y={y} w={w} lines={lines} tail={tail} fs={fs} /></g>;
};
/** a walker: x travel is foot-locked (walkGait), stops at `to` */
const walker = (t: number, x0: number, to: number, rate: number, opts: { stride?: number; lean?: number } = {}) => {
  const dir = Math.sign(to - x0) || 1, s0 = opts.stride ?? 1;
  let tt = Math.max(0, t) * rate, g = walkGait(tt, { stride: s0, lean: opts.lean });
  if (Math.abs(g.x) >= Math.abs(to - x0)) {
    let lo = 0, hi = tt; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (Math.abs(walkGait(m, { stride: s0 }).x) >= Math.abs(to - x0)) hi = m; else lo = m; }
    tt = lo; g = walkGait(tt, { stride: s0, lean: opts.lean });
    return { x: x0 + dir * g.x, g, moving: false, dist: g.x };
  }
  return { x: x0 + dir * g.x, g, moving: t > 0, dist: g.x };
};
// standing still: stand pose, both feet down
const STAND_LEGS = { F: [[10, -106], [16, 0]] as Arm, B: [[-8, -106], [-14, 0]] as Arm, off: 0 };
const PUSH: Arm = [[40, -320], [118, -286]];                       // hand on the bike grip, bike just ahead

/* ---------- shot 05: the yard. The boy shadow-boxes in cloth wraps; Dad walks in pushing the old bike ---------- */
const S05 = 6.6;
const BOY_X = 860;
const BOY_JABS: Punch[] = [0.3, 0.75, 1.0, 1.45, 1.9, 2.15].map((t, i) => ({ t, kind: i % 3 === 2 ? "cross" : "jab" }));
const Shot05: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30;
  const w = walker(t - 0.2, -330, 150, 0.95);
  const bikeX = w.x + 30, spin = w.dist / 92;
  const look = sm((t - 4.5) / 0.6);
  const dArmF = w.moving ? PUSH : lerpA(PUSH, [[16, -292], [30, -214]], sm((t - 3.3) / 0.5));
  const Dad = () => <Stick x={w.x} y={F_YARD} s={1.02} look={DAD7} eye={look > 0.5 ? "down" : "open"} brow={0.4 + 0.3 * look} tilt={6 + 16 * look}
    legsCustom={w.moving ? w.g.legs : STAND_LEGS} armF={dArmF} armB={w.moving ? w.g.armB : [[-8, -292], [-4, -214]]} lean={w.moving ? w.g.lean : 2}
    footAngleF={w.moving ? w.g.footAngleF : 0} footAngleB={w.moving ? w.g.footAngleB : 0} />;
  // the boy: punches until Dad arrives, drops his hands, turns his eyes up to him
  const bp = boxPose(t, BOY_JABS, { beat: BEAT_S, gloves: false, energy: 0.8 });
  const rest = sm((t - 2.6) / 0.5);
  const BOY_REST: Arm = [[14, -300], [30, -230]];
  const bF = lerpA(bp.armF, BOY_REST, rest), bB = lerpA(bp.armB, [[8, -300], [20, -230]], rest);
  const Boy = () => <Fighter x={BOY_X} y={F_YARD} s={BOY_S} flip look={HERO7} kind="wrap" eye="open" brow={lerp(-0.4, 0.6, rest)} tilt={lerp(bp.tilt, -10, rest)}
    lean={lerp(bp.lean, 0, rest)} legsCustom={rest > 0.5 ? STAND_LEGS : bp.legs} armF={bF} armB={bB} footAngleF={bp.footAngleF * (1 - rest)} footAngleB={bp.footAngleB * (1 - rest)} />;
  const Bike = () => <Bicycle x={bikeX} y={F_YARD} spin={spin} />;
  return (
    <g>
      <Past id="c5"><SetYard f={f} />
        <Shadow rig="yard" id="c5bk" feet={[bikeX, F_YARD]}>{Bike}</Shadow>
        <Shadow rig="yard" id="c5d" feet={[w.x, F_YARD]}>{Dad}</Shadow><Shadow rig="yard" id="c5b" feet={[BOY_X, F_YARD]}>{Boy}</Shadow>
        <Rim rig="yard" id="r5d" x={w.x}><Dad /></Rim><Bike /><Rim rig="yard" id="r5b" x={BOY_X}><Boy /></Rim>
        <YardLight f={f} /></Past>
      <Say t={t} t0={2.9} x={420} y={830} w={440} lines={["Dad… can I get", "real gloves?"]} tail={[820, 1180]} />
    </g>
  );
};

/* ---------- shot 06: the trade. Dad walks the bike away; comes back on foot with a box; kneels, laces the red gloves ---------- */
const S06 = 7.6;
const B6_X = 640, D6_X = 405;
const Shot06: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30 + 200;
  const out = walker(t, 330, -420, 1.0);                          // pushing the bike out to the left
  const back = walker(t - 2.3, -300, D6_X, 1.0);                  // back on foot with the box
  const phase = t < 2.0 ? "out" : t < 2.3 ? "gap" : back.moving ? "in" : "kneel";
  const dip = t > 1.7 && t < 2.6 ? Math.sin(Math.PI * c01((t - 1.7) / 0.9)) : 0;   // a dip to dark = time passes
  const kk = sm((t - 3.55) / 0.55);                                // going down to one knee
  const kneel = { F: [legKnee(HIP, [76, -120]), [76, -120]] as Arm, B: [[-32, -128], [-142, -124]] as Arm, off: 120 };
  const kneelLegs = { F: lerpA(STAND_LEGS.F, kneel.F, kk), B: lerpA(STAND_LEGS.B, kneel.B, kk), off: lerp(0, 120, kk) };
  const lace = Math.sin(t * 9) * 5 * sm((t - 4.3) / 0.3);
  const DAD_F: Arm = [[72, -340], [152, -338 + lace]], DAD_B: Arm = [[66, -352], [146, -352 - lace]];
  const CARRY: Arm = [[34, -312], [74, -292]], CARRY_B: Arm = [[30, -316], [70, -298]];
  const gl = sm((t - 4.25) / 0.25);                                // the gloves go on
  const bF: Arm = lerpA([[12, -300], [24, -226]], [[26, -320], [64, -304]], gl), bB: Arm = lerpA([[8, -300], [18, -228]], [[20, -326], [56, -314]], gl);
  const boxDown = sm((t - 3.6) / 0.4);
  let Dad: () => React.ReactElement | null = () => null, dadX = -999, bike: React.ReactNode = null, box: React.ReactNode = null, boxRed: React.ReactNode = null;
  if (phase === "out") {
    dadX = out.x;
    Dad = () => <Stick x={out.x} y={F_YARD} s={1.02} flip look={DAD7} eye="down" brow={0.6} tilt={14} legsCustom={out.g.legs} armF={PUSH} armB={out.g.armB}
      lean={out.g.lean} footAngleF={out.g.footAngleF} footAngleB={out.g.footAngleB} />;
    bike = <g transform={`translate(${2 * (out.x - 30)} 0) scale(-1 1)`}><Bicycle x={out.x - 30} y={F_YARD} spin={out.dist / 92} /></g>;
  } else if (phase === "in" || phase === "kneel") {
    const walking = back.moving;
    dadX = back.x;
    const aF = walking ? CARRY : lerpA(CARRY, DAD_F, kk), aB = walking ? CARRY_B : lerpA(CARRY_B, DAD_B, kk);
    Dad = () => <Stick x={back.x} y={F_YARD} s={1.02} look={DAD7} eye="down" brow={0.4} tilt={lerp(8, 14, kk)} legsCustom={walking ? back.g.legs : kneelLegs}
      armF={aF} armB={aB} lean={walking ? back.g.lean : lerp(2, 14, kk)} footAngleF={walking ? back.g.footAngleF : 0} footAngleB={walking ? back.g.footAngleB : lerp(0, -62, kk)} />;
    const carried: P = [back.x + 78, F_YARD - 262], ground: P = [160, F_YARD];
    const bx = lerpP(carried, ground, boxDown);
    box = <g>{boxDown > 0.99 && <><BoxShoe x={226} y={F_YARD - 4} r={-8} /><BoxShoe x={272} y={F_YARD - 2} r={6} /></>}<GiftBox x={bx[0]} y={bx[1]} open={1 - gl} /></g>;
    // the gloves in the box stay red (drawn again outside the grade)
    boxRed = gl < 1 ? <g opacity={1 - gl} transform={`translate(${bx[0]} ${bx[1]})`}><g transform="translate(-26 -76)"><Glove x={0} y={0} ang={-70} s={0.9} /></g><g transform="translate(22 -72)"><Glove x={0} y={0} ang={-110} s={0.9} flipThumb /></g>
      <path d="M-56,-78 L56,-78 L56,0 L-56,0 Z" fill="#8d8f93" stroke="#121416" strokeWidth={4} strokeLinejoin="round" /><line x1={-56} y1={-60} x2={56} y2={-60} stroke="#6f7277" strokeWidth={3} /></g> : null;
  }
  const Boy = () => <Fighter x={B6_X} y={F_YARD} s={BOY_S} flip look={HERO7} kind="red" eye={gl > 0.5 ? "soft" : "open"} brow={0.8} tilt={16} armF={bF} armB={bB} />;
  const BoyBare = () => <Stick x={B6_X} y={F_YARD} s={BOY_S} flip look={HERO7} eye="open" brow={0.8} tilt={10} armF={bF} armB={bB} />;
  const B = gl > 0 ? Boy : BoyBare;
  return (
    <g>
      <Past id="c6"><SetYard f={f} />
        {bike}
        <Shadow rig="yard" id="c6d" feet={[dadX, F_YARD]}>{Dad}</Shadow><Shadow rig="yard" id="c6b" feet={[B6_X, F_YARD]}>{B}</Shadow>
        <Rim rig="yard" id="r6d" x={dadX}><Dad /></Rim><Rim rig="yard" id="r6b" x={B6_X}><B /></Rim>
        {box}
        <YardLight f={f} /></Past>
      {boxRed}
      {gl > 0 && <g opacity={gl}><HandsOn x={B6_X} y={F_YARD} s={BOY_S} flip armF={bF} armB={bB} kind="red" /></g>}
      {dip > 0 && <rect width={W} height={H} fill="#0b0c10" opacity={0.9 * dip} />}
      <Say t={t} t0={4.7} x={40} y={800} w={520} lines={["Fall all you want.", "Just don't stay down."]} tail={[380, 1170]} fs={46} />
    </g>
  );
};

/* ---------- shot 07: Dad walks to work in the rain. No bike. ---------- */
const S07 = 4.6;
const Shot07: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30;
  const w = walker(t, 60, 1300, 0.85, { stride: 0.85, lean: 9 });
  const Dad = () => <Stick x={w.x} y={F_RAIN7} s={1.0} look={DAD7} legsCustom={w.g.legs} armF={w.g.armF} armB={w.g.armB} lean={w.g.lean + 3} tilt={14} eye="down" brow={0.6}
    footAngleF={w.g.footAngleF} footAngleB={w.g.footAngleB} />;
  return <Past id="c7"><SetRainWalk f={f} />
    <Shadow rig="rain" id="c7d" feet={[w.x, F_RAIN7]}>{Dad}</Shadow><Rim rig="rain" id="r7d" x={w.x}><Dad /></Rim>
    <RainLight f={f} /></Past>;
};

/* ---------- shot 08: the empty chair. Mom cries with his photo; the boy steps into the doorway ---------- */
const S08 = 7.4;
const Shot08: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30;
  const sob = Math.max(0, Math.sin(t * 5.2)) ** 3;
  const MOM_ARM: Arm = [[30, -300], [62, -318]], MOM_ARM_B: Arm = [[24, -302], [54, -330]];
  const Mom = () => <Stick x={90} y={F_ROOM7} s={0.96} look={MOM7} legs="sit" lean={14 + 3 * sob} tilt={14 + 4 * sob} eye="shut" brow={1} tear={0.6}
    armF={MOM_ARM} armB={MOM_ARM_B} holdM={<PhotoFrame x={78} y={-332} s={1} r={-12} />} />;
  const w = walker(t - 0.9, DOOR_X + 330, DOOR_X + 95, 0.9);
  const bF: Arm = [[10, -300], [24, -226]], bB: Arm = [[-6, -300], [-2, -226]];
  const aF = w.moving ? w.g.armF : bF, aB = w.moving ? w.g.armB : bB;
  const BoyDoor = () => <Fighter x={w.x} y={F_ROOM7} s={BOY_S} flip look={HERO7} kind="red" eye="open" brow={0.9} tear={0.4} armF={aF} armB={aB}
    legsCustom={w.moving ? w.g.legs : STAND_LEGS} lean={w.moving ? w.g.lean : 0} footAngleF={w.moving ? w.g.footAngleF : 0} footAngleB={w.moving ? w.g.footAngleB : 0} />;
  const push = 1 + 0.05 * sm(t / S08);
  return (
    <g transform={`translate(${540 * (1 - push)} ${1300 * (1 - push)}) scale(${push})`}>
      <Past id="c8"><SetEmptyRoom f={f} />
        <Shadow rig="room" id="c8m" feet={[90, F_ROOM7]}>{Mom}</Shadow><Shadow rig="room" id="c8b" feet={[w.x, F_ROOM7]}>{BoyDoor}</Shadow>
        <Rim rig="room" id="r8m" x={90}><Mom /></Rim><Rim rig="room" id="r8b" x={w.x} strength={0.4}><BoyDoor /></Rim>
        <RoomLight f={f} /></Past>
      <HandsOn x={w.x} y={F_ROOM7} s={BOY_S} flip armF={aF} armB={aB} kind="red" which="FB" />
      <Say t={t} t0={2.7} x={470} y={900} w={420} lines={["I'll win it", "for you, Dad."]} tail={[900, 1260]} />
    </g>
  );
};

const SHOTS2: [number, React.FC<{ t: number }>][] = [[S05, Shot05], [S06, Shot06], [S07, Shot07], [S08, Shot08]];
export const S2_FRAMES = Math.round(SHOTS2.reduce((a, [d]) => a + d, 0) * 60);
export const Day07Scene2: React.FC = () => {
  const n = useCurrentFrame();
  let t = n / 60, i = 0;
  while (i < SHOTS2.length - 1 && t >= SHOTS2[i][0]) { t -= SHOTS2[i][0]; i++; }
  const [d, Shot] = SHOTS2[i];
  // soft dissolves: in from white at the very start (out of the "12 YEARS AGO" card), short dips between shots
  const fromWhite = i === 0 ? 1 - sm(t / 0.9) : 0;
  const dipIn = i > 0 ? 1 - sm(t / 0.25) : 0, dipOut = i < SHOTS2.length - 1 ? sm((t - (d - 0.25)) / 0.25) : 0;
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Shot t={t} />
        {fromWhite > 0 && <rect width={W} height={H} fill="#ffffff" opacity={fromWhite} />}
        {Math.max(dipIn, dipOut) > 0 && <rect width={W} height={H} fill="#0b0c10" opacity={0.85 * Math.max(dipIn, dipOut)} />}
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================================================================
   Scene 3 (shots 09-12): back in the ring. Close on his face: the count "6", Dad's line comes back faint, his eyes
   open. Then the approved comeback from the sit-up ("7", up on "8", footwork, combo, the long uppercut), and the
   ending: he raises one red glove to the sky; ease in; fade to black. No text.
   ===================================================================================================================== */
const S09 = 3.8;
const Shot09: React.FC = () => {
  const t = useCurrentFrame() / 60;
  const fromDark = 1 - sm(t / 0.5);
  const cu = t - 0.6, six = cu >= 0 && cu < 0.95;
  const open = t > 2.9;
  const push = 1 + 0.03 * t;
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${540 * (1 - push)} ${1000 * (1 - push)}) scale(${push})`}><FaceCU open={open} /></g>
        <Say t={t} t0={1.3} x={90} y={560} w={460} lines={["Just don't", "stay down."]} tail={[420, 860]} fs={52} o={0.55} />
        {six && <text x={820} y={560} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={230 * (1 + 0.35 * Math.exp(-cu * 10))} fill="#ffffff"
          opacity={cu > 0.7 ? (0.95 - cu) / 0.25 : 1} style={{ filter: "drop-shadow(0 0 18px rgba(255,255,255,0.55))" }}>6</text>}
        {fromDark > 0 && <rect width={W} height={H} fill="#0b0c10" opacity={fromDark} />}
      </svg>
    </AbsoluteFill>
  );
};
const CB_FROM = cbFrame(CB_BEAT(1.5));
export const S3_FRAMES = Math.round(S09 * 60) + (CB_FINAL_FRAMES - CB_FROM);
export const Day07Scene3: React.FC = () => (
  <AbsoluteFill style={{ background: "#0e0f12" }}>
    <Sequence from={0} durationInFrames={Math.round(S09 * 60)}><Shot09 /></Sequence>
    <Sequence from={Math.round(S09 * 60)}>
      <Sequence from={-CB_FROM}><ComebackTest labels={[null, 7, 8, null]} final /></Sequence>
    </Sequence>
  </AbsoluteFill>
);
