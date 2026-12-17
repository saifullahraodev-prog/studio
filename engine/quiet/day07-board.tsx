// Day 7 ("GLOVES") storyboard stills for the shots that are not straight out of a fight test (owner 2026-12-17).
// Day07Shot({ i }) renders one lit 9:16 key frame:
//   1 = wash to white + "12 YEARS AGO"   2 = cloth hands + "real gloves?"   3 = the trade (red gloves, Dad's line)
//   4 = rain walk, no bike                5 = empty chair + door line        6 = "7" + Dad's faint line, eyes open
//   7 = glove to the sky
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, Bubble, MONO, Past, W, H } from "./kit";
import { walk } from "./people";
import { Stick } from "./day01-cast";
import { boxPose } from "./box";
import { F_RAIN7, F_RING, F_ROOM7, F_YARD, DOOR_X, GLOVE_RED, GLOVE_RED_D, SetEmptyRoom, SetRainWalk, SetYard } from "./day07-sets";
import { Bicycle, BoxShoe, GiftBox, PhotoFrame } from "./day07-props";
import { BOY_S, DAD7, Fighter, HandsOn, HERO7, MOM7 } from "./day07-cast";
import { RainLight, Rim, RoomLight, Shadow, YardLight } from "./day07-light";
import { LitRing } from "./day07-lit";
import { headAt } from "./day07-fight";
import { LYING, legKnee, makeFall } from "./day07-knock";

type P = [number, number];
type Arm = [P, P];
const HIP: P = [0, -214];
const Cam: React.FC<{ c: P; z: number; children: React.ReactNode }> = ({ c, z, children }) => (
  <g transform={`translate(${540 - z * c[0]} ${1000 - z * c[1]}) scale(${z})`}>{children}</g>
);

/* ring close-up on the downed hero's face */
const HX = 440;
export const FaceCU: React.FC<{ open: boolean }> = ({ open }) => {
  const p = { ...LYING, stun: open ? 0.3 : 1 }, h = headAt(p, HX, 1), a = ((p.lean + p.tilt) * Math.PI) / 180;
  const m: P = [h[0] + 30 * Math.cos(a) - 22 * Math.sin(a), h[1] + 30 * Math.sin(a) + 22 * Math.cos(a)];
  const blood = <g>
    {[[-150, 9], [-96, 5], [-40, 12], [10, 6], [60, 10], [120, 5], [170, 8]].map(([dx, w], i) =>
      <ellipse key={i} cx={h[0] + dx} cy={F_RING - 6 + (i % 3) * 7} rx={w * 1.8} ry={w * 0.55} fill={GLOVE_RED_D} opacity={0.9} />)}
    <path d={`M${m[0]},${m[1]} q-8,6 -18,8`} stroke={GLOVE_RED} strokeWidth={5} strokeLinecap="round" fill="none" />
  </g>;
  return <Cam c={[h[0] + 40, h[1] - 110]} z={3.0}><LitRing f={20} hero={p} heroX={HX} cheer={0.1} fx={blood} /></Cam>;
};

const Shot1: React.FC = () => (
  <g>
    <FaceCU open={false} />
    <rect width={W} height={H} fill="#ffffff" opacity={0.82} />
    <text x={540} y={980} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={74} fill="#2a2e33" letterSpacing={10}>12 YEARS AGO</text>
  </g>
);

/* yard: the boy punches the air in cloth wraps; Dad is home with the old bike */
const Shot2: React.FC = () => {
  const f = 30;
  const Dad = () => <Stick x={330} y={F_YARD} s={1.02} look={DAD7} eye="down" brow={0.6} tilt={8} armF={[[10, -296], [30, -220]]} />;
  const Boy = () => <Fighter x={640} y={F_YARD} s={BOY_S} flip look={HERO7} kind="wrap" eye="open" brow={0.4} tilt={-10} armF={[[40, -366], [112, -380]]} armB={[[30, -330], [52, -386]]} />;
  const Bike = () => <Bicycle x={905} y={F_YARD} />;
  return (
    <g>
      <Past id="s2"><SetYard f={f} />
        <Shadow rig="yard" id="s2bk" feet={[905, F_YARD]}>{Bike}</Shadow><Bike />
        <Shadow rig="yard" id="s2d" feet={[330, F_YARD]}>{Dad}</Shadow><Shadow rig="yard" id="s2b" feet={[640, F_YARD]}>{Boy}</Shadow>
        <Rim rig="yard" id="r2d" x={330}><Dad /></Rim><Rim rig="yard" id="r2b" x={640}><Boy /></Rim>
        <YardLight f={f} /></Past>
      <Bubble x={250} y={830} w={440} lines={["Dad… can I get", "real gloves?"]} tail={[600, 1150]} fs={48} />
    </g>
  );
};

/* the trade: Dad kneels and laces the red gloves on the boy; the open box and the shoes on the ground */
const Shot3: React.FC = () => {
  const f = 30;
  const kneel = { F: [legKnee(HIP, [76, -120]), [76, -120]] as Arm, B: [[-32, -128], [-142, -124]] as Arm, off: 120 };
  const DAD_F: Arm = [[66, -318], [146, -296]], DAD_B: Arm = [[60, -330], [140, -314]];
  const Dad = () => <Stick x={405} y={F_YARD} s={1.02} look={DAD7} legsCustom={kneel} lean={14} tilt={14} eye="down" brow={0.4} armF={DAD_F} armB={DAD_B} footAngleB={-62} />;
  const bF: Arm = [[26, -320], [64, -304]], bB: Arm = [[20, -326], [56, -314]];
  const Boy = () => <Fighter x={640} y={F_YARD} s={BOY_S} flip look={HERO7} kind="red" eye="soft" brow={0.8} tilt={16} armF={bF} armB={bB} />;
  return (
    <g>
      <Past id="s3"><SetYard f={f} />
        <GiftBox x={110} y={F_YARD} open={1} /><BoxShoe x={190} y={F_YARD - 4} r={-8} /><BoxShoe x={238} y={F_YARD - 2} r={6} />
        <Shadow rig="yard" id="s3d" feet={[405, F_YARD]}>{Dad}</Shadow><Shadow rig="yard" id="s3b" feet={[640, F_YARD]}>{Boy}</Shadow>
        <Rim rig="yard" id="r3d" x={405}><Dad /></Rim><Rim rig="yard" id="r3b" x={640}><Boy /></Rim>
        <YardLight f={f} /></Past>
      {/* the gloves stay RED through the flashback grade */}
      <HandsOn x={640} y={F_YARD} s={BOY_S} flip armF={bF} armB={bB} kind="red" />
      <Bubble x={40} y={800} w={520} lines={["Fall all you want.", "Just don't stay down."]} tail={[380, 1170]} fs={46} />
    </g>
  );
};

/* Dad walks to work in the rain, no bike */
const Shot4: React.FC = () => {
  const f = 30, w = walk(1.1, 1.0);
  const DadRain = () => <Stick x={540} y={F_RAIN7} s={1.0} look={DAD7} legsCustom={w.legs} armF={w.armF} armB={w.armB} lean={7} tilt={12} eye="down" brow={0.6} />;
  return <Past id="s4"><SetRainWalk f={f} />
    <Shadow rig="rain" id="s4d" feet={[540, F_RAIN7]}>{DadRain}</Shadow><Rim rig="rain" id="r4d" x={540}><DadRain /></Rim>
    <RainLight f={f} /></Past>;
};

/* the empty chair: Mom cries holding his photo; the boy in the doorway, red gloves on */
const Shot5: React.FC = () => {
  const f = 30;
  const MOM_ARM: Arm = [[30, -300], [62, -318]], MOM_ARM_B: Arm = [[24, -302], [54, -330]];
  const bF: Arm = [[10, -300], [24, -226]], bB: Arm = [[-6, -300], [-2, -226]];
  const Mom = () => <Stick x={90} y={F_ROOM7} s={0.96} look={MOM7} legs="sit" lean={14} tilt={14} eye="shut" brow={1} tear={0.5} armF={MOM_ARM} armB={MOM_ARM_B} holdM={<PhotoFrame x={78} y={-332} s={1} r={-12} />} />;
  const BoyDoor = () => <Fighter x={DOOR_X + 95} y={F_ROOM7} s={BOY_S} flip look={HERO7} kind="red" eye="open" brow={0.9} tear={0.4} armF={bF} armB={bB} />;
  return (
    <g>
      <Past id="s5"><SetEmptyRoom f={f} />
        <Shadow rig="room" id="s5m" feet={[90, F_ROOM7]}>{Mom}</Shadow><Shadow rig="room" id="s5b" feet={[DOOR_X + 95, F_ROOM7]}>{BoyDoor}</Shadow>
        <Rim rig="room" id="r5m" x={90}><Mom /></Rim><Rim rig="room" id="r5b" x={DOOR_X + 95} strength={0.4}><BoyDoor /></Rim>
        <RoomLight f={f} /></Past>
      <HandsOn x={DOOR_X + 95} y={F_ROOM7} s={BOY_S} flip armF={bF} armB={bB} kind="red" which="F" />
      <Bubble x={470} y={900} w={420} lines={["I'll win it", "for you, Dad."]} tail={[900, 1260]} fs={48} />
    </g>
  );
};

/* back in the ring: "7", Dad's line comes back faint, his eyes open */
const Shot6: React.FC = () => (
  <g>
    <FaceCU open />
    <g opacity={0.55}><Bubble x={90} y={560} w={460} lines={["Just don't", "stay down."]} tail={[420, 860]} fs={52} /></g>
    <text x={820} y={560} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={230} fill="#ffffff" style={{ filter: "drop-shadow(0 0 18px rgba(255,255,255,0.55))" }}>7</text>
  </g>
);

/* the end: the rival flat on the canvas, the hero raises one red glove to the sky */
const Shot7: React.FC = () => {
  const g = boxPose(0.3, [], { gloves: true, energy: 0 });
  const hero = { ...g, armF: [[62, -424], [92, -538]] as Arm, lean: -3, tilt: -16, stun: 0 };
  const rival = makeFall(boxPose(0, [], { gloves: true, energy: 0 }))(3);
  return <Cam c={[720, F_RING - 330]} z={1.05}><LitRing f={20} hero={hero} heroX={400} rival={rival} rivalX={640} cheer={1} /></Cam>;
};

const SHOTS = [Shot1, Shot2, Shot3, Shot4, Shot5, Shot6, Shot7];
export const Day07Shot: React.FC<{ i: number }> = ({ i }) => {
  const S = SHOTS[Math.max(0, Math.min(SHOTS.length - 1, i - 1))];
  return <AbsoluteFill style={{ background: "#0e0f12" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S /></svg></AbsoluteFill>;
};
