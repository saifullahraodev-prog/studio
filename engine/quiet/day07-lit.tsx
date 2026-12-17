// Day 7 ("GLOVES") lit key frames (owner 2026-12-17: lighting + natural, energetic, hip-driven fighting).
//   Day07LitBoard : the four sets with the cast placed and lit (ring, yard, rain, room)
//   BoxRingTest   : vertical 9:16 test, the hero shadow-boxing in the lit ring, gloves on, to the ELECTROSOULS cut
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BOLD, Past, W, H } from "./kit";
import { walk } from "./people";
import { Stick } from "./day01-cast";
import { boxPose, torsoToWorld, BOX_SHOULDER } from "./box";
import { BEAT_S, BOX_SCRIPT } from "./exercise-test";
import { F_RING, F_ROOM7, F_YARD, RingFrontRopes, SetEmptyRoom, SetRainWalk, SetRing, SetYard, DOOR_X, F_RAIN7 } from "./day07-sets";
import { Bicycle, PhotoFrame } from "./day07-props";
import { BOY_S, BowTie, DAD7, Fighter, HandsOn, HERO7, MOM7, REF, RIVAL, RIVAL_S } from "./day07-cast";
import { RainLight, Rim, RingLight, RoomLight, Shadow, YardLight } from "./day07-light";

type P = [number, number];
type Arm = [P, P];

/* ---------- the ring, lit: any poses ---------- */
type BP = ReturnType<typeof boxPose>;
const fighterProps = (p: BP) => ({ legsCustom: p.legs, armF: p.armF, armB: p.armB, lean: p.lean, tilt: p.tilt, footAngleF: p.footAngleF, footAngleB: p.footAngleB });
export const LitRing: React.FC<{ f: number; hero: BP; heroX: number; rival?: BP; rivalX?: number; ref?: boolean; smear?: React.ReactNode; cheer?: number; fx?: React.ReactNode; back?: React.ReactNode }> = ({ f, hero, heroX, rival, rivalX = 740, ref, smear, cheer = 0, fx, back }) => {
  const H1 = () => <Fighter x={heroX + hero.dx} y={F_RING} s={1} look={HERO7} shorts kind="red" brow={hero.stun > 0.4 ? 1 : -0.7} eye={hero.stun > 0.4 ? "shut" : "open"} {...fighterProps(hero)} />;
  const R1 = rival ? () => <Fighter x={rivalX - rival.dx * RIVAL_S} y={F_RING} s={RIVAL_S} flip look={RIVAL} shorts kind="rival" brow={rival.stun > 0.4 ? 1 : -1} eye={rival.stun > 0.4 ? "shut" : "open"} {...fighterProps(rival)} /> : null;
  const Ref = () => <Stick x={965} y={F_RING} s={0.98} flip look={REF} holdM={<BowTie />} eye="open" />;
  return (
    <g>
      <SetRing f={f} cheer={cheer} />
      {back}
      {ref && <><Shadow rig="ring" id="shref" feet={[965, F_RING]}>{Ref}</Shadow><Rim rig="ring" id="rimref" x={965} strength={0.4} bloom={0.3}><Ref /></Rim></>}
      {R1 && <><Shadow rig="ring" id="shrv" feet={[rivalX, F_RING]}>{R1}</Shadow><Rim rig="ring" id="rimrv" x={rivalX} strength={0.5} bloom={0.35}><R1 /></Rim></>}
      <Shadow rig="ring" id="shhero" feet={[heroX + hero.dx, F_RING]}>{H1}</Shadow>
      {smear}
      <Rim rig="ring" id="rimhero" x={heroX} strength={0.8} bloom={0.55}><H1 /></Rim>
      <RingFrontRopes />
      {fx}
      <RingLight f={f} />
    </g>
  );
};

/* ---------- lit board: the four sets with the cast in place ---------- */
const Panel: React.FC<{ i: number; label: string; children: React.ReactNode }> = ({ i, label, children }) => {
  const cw = 560, ch = 996, x = 40 + i * (cw + 40), y = 100;
  return (
    <g>
      <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}>{children}</svg>
      <text x={x} y={y + ch + 44} fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#ddd">{label}</text>
    </g>
  );
};
export const D7LB_W = 2440, D7LB_H = 1180;
export const Day07LitBoard: React.FC = () => {
  const f = 30;
  const hero = boxPose(0.12, [], { gloves: true }), rival = boxPose(0.35, [], { gloves: true });
  const w = walk(1.1, 1.0);
  const MOM_ARM: Arm = [[30, -300], [62, -318]], MOM_ARM_B: Arm = [[24, -302], [54, -330]];
  const Boy = () => <Stick x={330} y={F_YARD} s={BOY_S} look={HERO7} eye="soft" brow={1} tilt={-14} armF={[[14, -300], [40, -240]]} />;
  const Dad = () => <Stick x={600} y={F_YARD} s={1.02} flip look={DAD7} eye="down" brow={0.6} tilt={6} />;
  const Bike = () => <Bicycle x={905} y={F_YARD} />;
  const DadRain = () => <Stick x={540} y={F_RAIN7} s={1.0} look={DAD7} legsCustom={w.legs} armF={w.armF} armB={w.armB} lean={7} tilt={12} eye="down" brow={0.6} />;
  const Mom = () => <Stick x={90} y={F_ROOM7} s={0.96} look={MOM7} legs="sit" lean={14} tilt={14} eye="shut" brow={1} tear={0.5} armF={MOM_ARM} armB={MOM_ARM_B} holdM={<PhotoFrame x={78} y={-332} s={1} r={-12} />} />;
  const BoyDoor = () => <Fighter x={DOOR_X + 95} y={F_ROOM7} s={BOY_S} flip look={HERO7} kind="red" eye="down" brow={1} tear={0.4} armF={[[10, -300], [24, -226]]} armB={[[-6, -300], [-2, -226]]} />;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D7LB_W} ${D7LB_H}`} width="100%" height="100%">
        <text x={40} y={62} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 7 · GLOVES · lit key frames (one motivated light per set: rig, sun, street lamp, bulb)</text>
        <Panel i={0} label="RING · overhead rig, haze, rim from above">
          <LitRing f={f} hero={hero} heroX={330} rival={rival} rivalX={800} ref />
        </Panel>
        <Panel i={1} label="YARD · low warm sun, long shadows">
          <Past id="pyd"><SetYard f={f} />
            <Shadow rig="yard" id="sbk" feet={[905, F_YARD]}>{Bike}</Shadow><Bike />
            <Shadow rig="yard" id="sdad" feet={[600, F_YARD]}>{Dad}</Shadow><Shadow rig="yard" id="sboy" feet={[330, F_YARD]}>{Boy}</Shadow>
            <Rim rig="yard" id="rdad" x={600}><Dad /></Rim><Rim rig="yard" id="rboy" x={330}><Boy /></Rim>
            <YardLight f={f} /></Past>
        </Panel>
        <Panel i={2} label="RAIN · cold street lamp">
          <Past id="prn"><SetRainWalk f={f} />
            <Shadow rig="rain" id="sdr" feet={[540, F_RAIN7]}>{DadRain}</Shadow><Rim rig="rain" id="rdr" x={540}><DadRain /></Rim>
            <RainLight f={f} /></Past>
        </Panel>
        <Panel i={3} label="ROOM · the bare bulb, shadows on the wall">
          <Past id="prm"><SetEmptyRoom f={f} />
            <Shadow rig="room" id="smom" feet={[90, F_ROOM7]}>{Mom}</Shadow><Shadow rig="room" id="sbd" feet={[DOOR_X + 95, F_ROOM7]}>{BoyDoor}</Shadow>
            <Rim rig="room" id="rmom" x={90}><Mom /></Rim><Rim rig="room" id="rbd" x={DOOR_X + 95} strength={0.4}><BoyDoor /></Rim>
            <RoomLight f={f} /></Past>
          {/* the red gloves stay RED through the flashback grade (the one colour in the film) */}
          <HandsOn x={DOOR_X + 95} y={F_ROOM7} s={BOY_S} flip armF={[[10, -300], [24, -226]]} armB={[[-6, -300], [-2, -226]]} kind="red" which="F" />
        </Panel>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- vertical test: shadow-boxing in the lit ring, gloves on (same song cut + script as BoxBeatTest) ---------- */
export const BoxRingTest: React.FC = () => {
  const n = useCurrentFrame(), X = 400, s = 1;
  const at = (nf: number) => boxPose(nf / 60, BOX_SCRIPT, { beat: BEAT_S, gloves: true });
  const p = at(n);
  const smear = p.hot && p.hot.e > 0.05 ? [1, 2, 3, 4, 5].map((k) => {
    const q = at(n - k * 0.16), arm = p.hot!.arm === "F" ? q.armF : q.armB;
    const pts = [BOX_SHOULDER, arm[0], arm[1]].map((v) => torsoToWorld(v, q, X, F_RING, s));
    return <polyline key={k} points={pts.map((v) => v.join(",")).join(" ")} fill="none" stroke="#f0d0cc" strokeWidth={34 * s}
      strokeLinecap="round" strokeLinejoin="round" opacity={0.13 * (1 - k / 6)} />;
  }) : null;
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${540 - 1.45 * (X + 60)} ${1180 - 1.45 * (F_RING - 200)}) scale(1.45)`}>
          <LitRing f={n / 2} hero={p} heroX={X} smear={smear} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
