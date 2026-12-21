// Stickbelievable Short #23: Teflon (April 1938), the gas tank that was empty but still weighed full.
// Playbook 2c (full Studio read 2026-12-21): an OBJECT does something impossible; frame 0 = hands on the tank (valve + scale);
// line 1 leaves the "how?" open; no date/place on screen in the first 3 s; under 60 s. Playbook 4b/4c/4d: rig v13, eased moves
// with follow-through, camera glides, clean cuts, props checked alone on the teflon-props sheet first.
// Loop: shot 14 returns to shot 1's framing (the tank on the scale); it dissolves into shot 1's opening (tank lifted, needle EMPTY).
import React from "react";
import { Hand4 } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, kick, spr, stand } from "./motion";
import type { Cam } from "./ShortVideo";
import { Bubble } from "./emu-kit";
import { Tx } from "./saccharin-kit";
import { Lab, Bench } from "./greatbatch-kit";
import { Kitchen50 } from "./cochrane-kit";
import { AcidDrop, Block, Brush, Burner, Chain, Dropper, Egg, Flame, Fridge30, FryingPan, Hacksaw, ModernKitchen, Plant, PowderPile,
  Scale, SCALE_TOP, SecretStamp, SteelTank, Trickle } from "./teflon-kit";
import { GREG, PLUNKETT, REBOK, WORKER } from "./teflon-props";

type PP = Partial<Pose>;
const sn = Math.sin;
// real beat lengths (30-fps units) from the voice; word marks are written in these units and scaled to the beat
const D = [182.5, 150.5, 100, 115.5, 87, 149.5, 144.5, 87.5, 156.5, 166.5, 117.5, 42.5, 89, 122.5];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;
const COAT = "#F3F1EA", COAT_D = "#C9C6BA";
// a big white-gloved POV arm in a lab-coat sleeve: from (x0,y0) to the wrist (x,y), glove pointing along the arm (or at angle a)
const BigArm: React.FC<{ x0: number; y0: number; x: number; y: number; grip?: "rest" | "open" | "fist" | "hold" | "point"; s?: number; a?: number; th?: number }> =
  ({ x0, y0, x, y, grip = "hold", s = 4, a, th = -1 }) => {
  const ang = a ?? Math.atan2(y - y0, x - x0) * 180 / Math.PI, mx = (x0 + x) / 2 + 30, my = (y0 + y) / 2 + 40;
  return <g>
    <path d={`M${x0} ${y0} Q ${mx} ${my} ${x} ${y}`} stroke="#1E1E22" strokeWidth={34 * s + 12} fill="none" strokeLinecap="round" />
    <path d={`M${x0} ${y0} Q ${mx} ${my} ${x} ${y}`} stroke={COAT} strokeWidth={34 * s} fill="none" strokeLinecap="round" />
    <path d={`M${x0 + 14} ${y0 + 10} Q ${mx + 14} ${my + 10} ${x + 6} ${y + 8}`} stroke={COAT_D} strokeWidth={9 * s} fill="none" strokeLinecap="round" opacity={0.4} />
    <g transform={`translate(${x} ${y}) rotate(${ang})`}><Hand4 grip={grip} s={s} th={th} /></g>
  </g>;
};
const Say: React.FC<{ x: number; y: number; k: number; text: string; size?: number; tx?: number; ty?: number }> = ({ x, y, k, text, size = 52, tx, ty }) =>
  <Bubble x={x} y={y} k={k} tx={tx} ty={ty}><Tx x={0} y={14} size={size} w={900}>{text}</Tx></Bubble>;
const LabBg: React.FC<{ t: number; id: string; top?: number; morning?: number }> = ({ t, id, top = 1500, morning = 0 }) => <g>
  <Lab t={t} id={id} /><Bench x={540} y={top} w={1700} h={500} id={`${id}b`} />
  {morning > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#FFB86A" opacity={0.16 * morning} />}
</g>;

// ---------------------------------------------------------------- the opening picture (shots 1 and 14)
// bench top 1560; the scale on it; the tank on the platform (lift = held a little above it); dial centre about y 1420
const S1_TOP = 1560, SC_S = 1.1, TK_S = 0.9, TK_Y = S1_TOP + SCALE_TOP * SC_S;
const TankOnScale: React.FC<{ t: number; lift: number; needle: number; glow: number; valve: number; jig?: number }> = ({ t, lift, needle, glow, valve, jig = 0 }) => <g>
  <g transform={`translate(540 ${S1_TOP})`}><Scale s={SC_S} k={needle} glow={glow} /></g>
  <g transform={`translate(${540 + jig} ${TK_Y - lift}) rotate(${0.6 * jig})`}><SteelTank s={TK_S} valve={valve} /></g>
</g>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: This gas tank was empty. Nothing came out... but it still weighed as much as a full one.
// Frame 0: the left glove holds the steel tank just above the scale, the right glove turns its red valve wheel. Nothing comes out
// (a little "?" by the valve, a tap on the tank). "but it still weighed…": the tank is set down, the needle swings to FULL.
const S1: ShotFn = ({ t, d }) => {
  const m = mk(0, d);
  const valve = 0.35 * kk(t, m(0), m(28)) + 0.35 * kk(t, m(40), m(62)) + 0.2 * kk(t, m(70), m(86));
  const lift = 46 * (1 - kk(t, m(112), m(126))), needle = 0.04 + 0.96 * spr(t, m(124)), glow = kk(t, m(156), m(166));
  const tap = 10 * kick(t, m(78)) + 8 * kick(t, m(92));
  const rx = lerp(610, 790, kk(t, m(104), m(130))), ry = lerp(700, 1390, kk(t, m(104), m(130)));
  return <Lit l="inside">
    <Lyr id="s1b" z={0.6}><LabBg t={t} id="s1l" top={S1_TOP} /></Lyr>
    <Lyr id="s1m" z={0}>
      <TankOnScale t={t} lift={lift} needle={needle} glow={glow} valve={valve} jig={tap} />
      <Tx x={660} y={640} size={90} w={900} c="#5E646C">{t > m(68) && t < m(104) ? "?" : ""}</Tx>
      <BigArm x0={-140} y0={1980} x={430 + tap} y={1130 - lift * 0.8} grip="hold" s={3.6} a={-20} />
      <BigArm x0={1220} y0={1980} x={rx} y={ry} grip={t < m(112) ? "fist" : "point"} s={3.6} a={t < m(112) ? -120 : -100} th={1} />
    </Lyr>
  </Lit>;
};

// 2. New Jersey. Chemist Roy Plunkett is trying to make a safer gas for fridges.   The 1938 lab; Plunkett steps to the bench by an
// old monitor-top fridge; on "safer gas for fridges" he points at it and a thought bubble shows the fridge with a green tick.
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), u = t / d;
  const P = (tt: number): PP => act(stand(tt, 0.2, { armR: [20, 30], armL: [14, 20] }), stand(tt, 0.2, { armR: [-70, -60], armL: [14, 20], tilt: -4 }), tt, m(118), 0.14);
  return <Lit l="inside">
    <Lyr id="s2b" z={0.45}><LabBg t={t} id="s2l" top={1300} />
      <g transform="translate(1040 1300)"><SteelTank s={0.55} /></g></Lyr>
    <Lyr id="s2m" z={0}>
      <g transform="translate(220 1720)"><Fridge30 s={0.95} /></g>
      {ST({ t, x: lerp(780, 640, kk(t, m(0), m(30))), y: 1760, s: 1.3, id: "s2p", kit: PLUNKETT, flip: true,
        ...feel(t, [[-1e3, "determined"], [m(100), "happy"]]), pose: P(t), motion: P, gr: t > m(118) ? "point" : "rest" })}
    </Lyr>
    <Screen>
      <Bubble x={560} y={780} k={popS(t, m(104))} s={0.8}><g transform="translate(-30 120) scale(0.32)"><Fridge30 /></g>
        <path d="M60 -40 l 40 40 l 80 -100" stroke="#3FA85A" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Bubble>
      <Tag x={60} y={1640} k={kk(u, 0.02, 0.1) * (1 - kk(u, 0.4, 0.48))} text="DUPONT LAB · NEW JERSEY · 1938" size={40} />
      <Tag x={60} y={1640} k={kk(t, m(48), m(56))} text="ROY PLUNKETT, CHEMIST" size={40} />
    </Screen>
  </Lit>;
};

// 3. He fills little metal tanks with it... and puts them away.   Four little tanks on the bench fill one by one from the big
// one (a frost band + a pop on each); then a cupboard door slides across them.
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), door = kk(t, m(62), m(86));
  const fills = [m(10), m(20), m(30), m(40)];
  return <Lit l="inside">
    <Lyr id="s3b" z={0.45}><LabBg t={t} id="s3l" top={1500} /></Lyr>
    <Lyr id="s3m" z={0}>
      <g transform="translate(960 1500)"><SteelTank s={0.8} /></g>
      {fills.map((f, i) => { const k = kk(t, f, f + 8), cur = t > f - 6 && t < f + 10;
        return <g key={i}>
          {cur && <path d={`M900 ${1500 - 300} Q ${700 - 80 * i} ${1100} ${200 + 170 * i} ${1500 - 300}`} stroke="#1E1E22" strokeWidth={22} fill="none" />}
          {cur && <path d={`M900 ${1500 - 300} Q ${700 - 80 * i} ${1100} ${200 + 170 * i} ${1500 - 300}`} stroke="#4A6A8A" strokeWidth={12} fill="none" />}
          <g transform={`translate(${200 + 170 * i} 1500) scale(${1 + 0.06 * kick(t, f + 4)})`}><SteelTank s={0.42} frost={k} label={false} /></g></g>; })}
      <g transform={`translate(${lerp(-900, 0, door)} 0)`}><rect x={-60} y={900} width={840} height={620} rx={10} fill="#7A5236" stroke="#1E1E22" strokeWidth={7} />
        <path d="M-40 920 H 760" stroke="#A97A52" strokeWidth={10} opacity={0.6} /><circle cx={740} cy={1220} r={16} fill="#C9A24A" stroke="#1E1E22" strokeWidth={4} /></g>
    </Lyr>
  </Lit>;
};

// 4. Next morning, he opens one. Nothing. Not even a hiss.   Morning light; Plunkett turns the valve of one little tank... nothing;
// he leans his ear to it ("…").
const SMALL_S = 0.6;
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), valve = kk(t, m(30), m(46)), lean = spr(t, m(80));
  const P = (tt: number): PP => act(stand(tt, 0.2, { armR: [70, 20], armL: [14, 20] }), stand(tt, 0.2, { armR: [40, 30], armL: [14, 20], lean: 18, tilt: 12 }), tt, m(80), 0.14);
  return <Lit l="morning">
    <Lyr id="s4b" z={0.45}><LabBg t={t} id="s4l" top={1500} morning={1 - kk(t, m(0), m(60))} /></Lyr>
    <Lyr id="s4m" z={0}>
      <g transform="translate(700 1500)"><SteelTank s={SMALL_S} valve={valve} /></g>
      {ST({ t, x: 400 + 30 * lean, y: 1900, s: 1.35, id: "s4p", kit: PLUNKETT, ...feel(t, [[-1e3, "determined"], [m(60), "worried"], [m(84), "shocked"]]), pose: P(t), motion: P, gr: "hold" })}
    </Lyr>
    <Screen>
      <Say x={820} y={800} k={popS(t, m(86)) * 0.55} text="…" size={110} tx={-120} ty={240} />
      <Tag x={60} y={1640} k={kk(t, m(2), m(10)) * (1 - kk(t, m(70), m(80)))} text="NEXT MORNING" size={42} />
    </Screen>
  </Lit>;
};

// 5. So he puts it on the scale. Still full.   He sets the little tank on the scale; the needle swings hard to FULL.
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), q = kk(t, m(14), m(32)), needle = 0.04 + 0.96 * spr(t, m(36));
  const tx = lerp(560, 760, q), ty = lerp(1260, 1500 + SCALE_TOP * 0.9, q) - 90 * sn(q * Math.PI);
  const P = (tt: number): PP => act(stand(tt, 0.2, { armR: [70, 30], armL: [60, 30] }), stand(tt, 0.2, { armR: [20, 20], armL: [14, 20], tilt: -6 }), tt, m(34), 0.14);
  return <Lit l="morning">
    <Lyr id="s5b" z={0.45}><LabBg t={t} id="s5l" top={1500} /></Lyr>
    <Lyr id="s5m" z={0}>
      <g transform="translate(760 1500)"><Scale s={0.9} k={needle} glow={kk(t, m(54), m(62))} /></g>
      <g transform={`translate(${tx} ${ty})`}><SteelTank s={0.5} /></g>
      {ST({ t, x: 320, y: 1900, s: 1.35, id: "s5p", kit: PLUNKETT, ...feel(t, [[-1e3, "determined"], [m(40), "shocked"]]), pose: P(t), motion: P })}
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(56)) * 0.42} text="STILL FULL!" size={90} /></Screen>
  </Lit>;
};

// 6. Gas can't vanish. He tips it upside down... and white powder falls out.   Plunkett scratches his head; then holds the tank
// over the bench and tips it over; white flakes trickle out of the valve and heap up on the bench.
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), rot = 180 * kk(t, m(54), m(90)), flow = kk(t, m(96), m(106)) * (1 - kk(t, m(140), m(149))), pile = kk(t, m(100), m(146));
  const TS = 0.5, cx = 480, cy = 1290, half = 330 * TS;
  const P = (tt: number): PP => act(act(stand(tt, 0.2, { armR: [-150, -110], armL: [14, 20], tilt: 6 }), stand(tt, 0.2, { armR: [125, 10], armL: [115, 10] }), tt, m(40), 0.14),
    stand(tt, 0.2, { armR: [130, 0], armL: [120, 0], lean: 6 }), tt, m(90), 0.14);
  return <Lit l="inside">
    <Lyr id="s6b" z={0.45}><LabBg t={t} id="s6l" top={1500} /></Lyr>
    <Lyr id="s6m" z={0}>
      <Trickle x={cx} y={cy + half + 30} len={1890 - (cy + half + 30)} k={flow} t={t} />
      <PowderPile x={cx + 10} y={1895} k={pile} s={1.1} />
      {t > m(40) && <g transform={`translate(${cx} ${cy}) rotate(${rot})`}><g transform={`translate(0 ${half})`}><SteelTank s={TS} /></g></g>}
      {ST({ t, x: 330, y: 1900, s: 1.35, id: "s6p", kit: PLUNKETT, ...feel(t, [[-1e3, "worried"], [m(50), "determined"], [m(104), "shocked"]]), pose: P(t), motion: P, gr: t > m(40) ? "hold" : "rest", gl: t > m(40) ? "hold" : "rest" })}
    </Lyr>
  </Lit>;
};

// 7. They cut the tank open. It's packed with strange, waxy powder.   Rebok saws round the tank; the top lifts off; inside it is
// caked with white powder; both lean in.
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), saw = t > m(16) && t < m(48), cut = kk(t, m(44), m(62)), powder = kk(t, m(62), m(100));
  const TS = 0.8, ty = 1500, cutY = ty - 300 * TS;
  const R = (tt: number): PP => stand(tt, 0.5, { armR: [80 + (saw ? 10 * sn(tt * 0.6) : 0), 20], armL: [70, 30], lean: 6 });
  const P = (tt: number): PP => act(stand(tt, 0.2, { armR: [20, 20], armL: [14, 20] }), stand(tt, 0.2, { armR: [40, 30], armL: [30, 20], lean: 14, tilt: -6 }), tt, m(66), 0.14);
  return <Lit l="inside">
    <Lyr id="s7b" z={0.45}><LabBg t={t} id="s7l" top={ty} /></Lyr>
    <Lyr id="s7m" z={0}>
      <g transform={`translate(540 ${ty})`}><SteelTank s={TS} cut={cut} powder={powder} /></g>
      {saw && <g transform={`translate(${560 + 50 * sn(t * 0.6)} ${cutY})`}><Hacksaw s={0.55} />
        {[0, 1, 2].map((i) => <circle key={i} cx={-20 + 20 * i} cy={14 + 10 * ((t + i * 3) % 6)} r={5} fill="#FFD27A" />)}</g>}
      {ST({ t, x: 200, y: 1900, s: 1.25, id: "s7p", kit: PLUNKETT, ...feel(t, [[-1e3, "worried"], [m(66), "shocked"], [m(110), "happy"]]), pose: P(t), motion: P })}
      {ST({ t, x: 900, y: 1900, s: 1.25, id: "s7r", kit: REBOK, flip: true, ...feel(t, [[-1e3, "determined"], [m(68), "shocked"]]), pose: R(t), motion: R })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(4), m(12)) * (1 - kk(t, m(60), m(70)))} text="JACK REBOK, ASSISTANT" size={40} /></Screen>
  </Lit>;
};

// 8. The gas had turned itself into a solid.   Inside view: loose gas molecules drift, then snap into one long chain: GAS -> SOLID.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), k = kk(t, m(18), m(60));
  return <Lit l="inside">
    <Lyr id="s8b" z={0.8}><LabBg t={t} id="s8l" top={1500} /></Lyr>
    <Lyr id="s8m" z={0}>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#0B1222" opacity={0.72} />
      <g transform={`translate(540 ${1200 + 4 * kick(t, m(60))})`}><Chain k={k} t={t} s={1.15} /></g>
      <Tx x={540} y={1640} size={80} w={900} c="#FFFFFF">{k < 0.5 ? "GAS" : "SOLID"}</Tx>
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(62)) * 0.4} text="SOLID!" size={100} /></Screen>
  </Lit>;
};

// 9. Almost nothing sticks to it. Acids can't eat it. Heat barely touches it.   The white block on the bench: an egg slides right
// off; an acid drop lands and fizzles to nothing; a flame licks its corner: no mark. Plunkett grins.
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), top = 1500 - 170 * 1.2;
  const e = kk(t, m(14), m(46)), ex = lerp(380, 940, e), ey = ex < 800 ? top - 10 : lerp(top - 10, 1500, kk(ex, 800, 940));
  const drop = (t - m(60)) / 12, fl = kk(t, m(100), m(108));
  return <Lit l="inside">
    <Lyr id="s9b" z={0.45}><LabBg t={t} id="s9l" top={1500} /></Lyr>
    <Lyr id="s9m" z={0}>
      {fl > 0 && <g opacity={fl}><g transform="translate(370 1500)"><Burner s={1} /></g><Flame x={370} y={1340} s={0.9} t={t} /></g>}
      <g transform="translate(560 1500)"><Block s={1.2} /></g>
      {t > m(10) && t < m(50) && <g transform={`translate(${ex} ${ey}) rotate(${30 * e})`}><Egg s={0.8} /></g>}
      {t > m(54) && t < m(100) && <g transform={`translate(640 ${top - 420 + 30 * kick(t, m(58))})`}><Dropper s={1} /></g>}
      <AcidDrop x={640} y={top - 10} k={drop} />
      {ST({ t, x: 150, y: 2150, s: 1.4, id: "s9p", kit: PLUNKETT, ...feel(t, [[-1e3, "shocked"], [m(90), "happy"], [m(140), "laugh"]]), pose: stand(t, 0.3, {}) })}
    </Lyr>
  </Lit>;
};

// 10. Its first job? Top secret. Sealing pipes for the atomic bomb project.   The white block floats, "?"; TOP SECRET stamps over
// it; cut to a huge wartime plant: a worker presses white seals into the pipe joints; they light up one by one.
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), u = t / d;
  if (u < 0.37) return <Lit l="inside">
    <Lyr id="s10a" z={0.6}><LabBg t={t} id="s10l" top={1500} /></Lyr>
    <Lyr id="s10b" z={0}><rect x={-400} y={-400} width={1880} height={2720} fill="#0B1222" opacity={0.4} />
      <g transform={`translate(540 ${1300 + 10 * sn(t * 0.08)})`}><Block s={1.1} /></g>
      <Tx x={540} y={900} size={160} w={900} c="#FFFFFF">{t < m(38) ? "?" : ""}</Tx></Lyr>
    <Screen><SecretStamp x={540} y={1160} k={kk(t, m(40), m(46))} s={1.1} /></Screen>
  </Lit>;
  const seal = kk(t, m(70), m(120));
  const W = (tt: number): PP => stand(tt, 0.4, { armR: [-100 + 8 * sn(tt * 0.3), -40], armL: [14, 20], tilt: -8 });
  return <Lit l="night">
    <Lyr id="s10c" z={0.45}><Plant t={t} seal={seal} /><rect x={-400} y={1820} width={1880} height={600} fill="#1E2628" /></Lyr>
    <Lyr id="s10d" z={0}>
      {ST({ t, x: 400, y: 1900, s: 1.25, id: "s10w", kit: WORKER, ...feel(t, [[-1e3, "determined"], [m(110), "happy"]]), look: -4, pose: W(t), motion: W, gr: "point" })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(96), m(106))} text="MANHATTAN PROJECT · OAK RIDGE" size={38} /></Screen>
  </Lit>;
};

// 11. Years later, a French engineer coats a frying pan with it.   A 1950s kitchen; Marc Grégoire brushes the white coat on a pan.
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), coat = kk(t, m(62), m(108)), br = t > m(58) && t < m(112);
  const P = (tt: number): PP => stand(tt, 0.3, { armR: [70 + (br ? 8 * sn(tt * 0.4) : 0), 20], armL: [30, 30] });
  return <Lit l="inside">
    <Lyr id="s11b" z={0.45}><Kitchen50 t={t} id="s11k" /><rect x={420} y={1300} width={1100} height={600} fill="#7A8E9A" stroke="#1E1E22" strokeWidth={7} /></Lyr>
    <Lyr id="s11m" z={0}>
      <g transform="translate(760 1250)"><FryingPan s={0.7} coat={coat} /></g>
      {br && <g transform={`translate(${740 + 110 * sn(t * 0.4)} 1210) rotate(${20 * sn(t * 0.4)})`}><Brush s={0.8} /></g>}
      {ST({ t, x: 300, y: 1900, s: 1.3, id: "s11g", kit: GREG, ...feel(t, [[-1e3, "determined"], [m(108), "happy"]]), pose: P(t), motion: P })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(2), m(10))} text="FRANCE · 1954" size={42} /><Tag x={60} y={1720} k={kk(t, m(40), m(50))} text="MARC GRÉGOIRE, ENGINEER" size={36} /></Screen>
  </Lit>;
};

// 12. He calls it Tefal.   Close on the finished pan: the red TEFAL name stamps on the handle.
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d);
  return <Lit l="inside">
    <Lyr id="s12b" z={0.8}><Kitchen50 t={t} id="s12k" /></Lyr>
    <Lyr id="s12m" z={0}><g transform={`translate(420 ${1200 + 8 * kick(t, m(24))}) rotate(-8)`}><FryingPan s={1.15} coat={1} logo={kk(t, m(20), m(27))} /></g></Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(23)) * 0.44} text="TEFAL" size={110} /></Screen>
  </Lit>;
};

// 13. And that's why, today, your eggs slide off the pan.   Today's kitchen: a glove tips the pan and the egg slides right off
// onto a plate.
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), tip = kk(t, m(48), m(60)), e = kk(t, m(56), m(80));
  const ex = lerp(540, 220, e), ey = lerp(1330, 1430, e) - 140 * sn(e * Math.PI);
  return <Lit l="noon">
    <Lyr id="s13b" z={0.45}><ModernKitchen t={t} y={1460} /></Lyr>
    <Lyr id="s13m" z={0}>
      <ellipse cx={220} cy={1450} rx={190} ry={50} fill="#FFFFFF" stroke="#1E1E22" strokeWidth={6} /><ellipse cx={220} cy={1446} rx={130} ry={30} fill="#EEF1F2" />
      <g transform={`translate(560 1370) rotate(${-16 * tip})`}><FryingPan s={0.85} coat={1} logo={1} />
        {e <= 0 && <g transform="translate(-20 -10)"><Egg s={0.75} /></g>}</g>
      {e > 0 && <g transform={`translate(${ex} ${ey}) rotate(${-25 * e})`}><Egg s={0.75} /></g>}
      <BigArm x0={1240} y0={1980} x={980} y={1360 - 110 * tip} grip="hold" s={3.2} a={-150} th={1} />
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(28), m(36))} text="TODAY" size={44} /></Screen>
  </Lit>;
};

// 14. All because a gas tank was empty... and still full.   Back to the opening picture: the tank on the scale reading FULL; the
// FULL mark glows on "full"; it dissolves into shot 1 (tank lifted, needle at EMPTY, glove on the valve) for the loop.
const LOOP_AT = 0.9;
const S14: ShotFn = ({ t, d }) => {
  const m = mk(13, d), u = t / d, mix = kk(u, LOOP_AT, 0.99);
  return <Lit l="inside">
    <Lyr id="s14b" z={0.6}><LabBg t={t} id="s14l" top={S1_TOP} /></Lyr>
    <Lyr id="s14m" z={0}>
      <TankOnScale t={t} lift={0} needle={1 + 0.02 * sn(t * 0.1)} glow={Math.max(0.25, kk(t, m(100), m(108)))} valve={0.9} />
      <BigArm x0={-140} y0={1980} x={430} y={1130} grip="hold" s={3.6} a={-20} />
    </Lyr>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={S1_D} /></g>}
  </Lit>;
};
const S1_D = 182.5;

export const TEFLON_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "lab" }, { fn: S2, light: "lab" }, { fn: S3, light: "lab" }, { fn: S4, light: "lab" }, { fn: S5, light: "lab" },
  { fn: S6, light: "lab" }, { fn: S7, light: "lab" }, { fn: S8, light: "night" }, { fn: S9, light: "lab" }, { fn: S10, light: "night" },
  { fn: S11, light: "day" }, { fn: S12, light: "day" }, { fn: S13, light: "day" }, { fn: S14, light: "lab" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 560, 1080, 1.22, 0];
export const TEFLON_CAMS: Cam[] = [
  C([S1K, [0.55, 560, 1120, 1.3, 0], [1, 600, 1250, 1.38, 0]], [], [0.4, 0.9], true),
  C([[0, 540, 1250, 1.0, 0], [1, 520, 1220, 1.1, 0]], [0], [0.82]),
  C([[0, 560, 1250, 1.1, 0], [1, 520, 1250, 1.05, 0]], [], [0.8]),
  C([[0, 560, 1300, 1.05, 0], [0.5, 580, 1250, 1.2, 0], [1, 620, 1200, 1.32, 0]], [], [0.55, 0.85]),
  C([[0, 600, 1300, 1.1, 0], [1, 680, 1250, 1.25, 0]], [], [0.64]),
  C([[0, 520, 1250, 1.05, 0], [0.6, 560, 1250, 1.15, 0], [1, 600, 1300, 1.25, 0]], [], [0.4, 0.75]),
  C([[0, 540, 1300, 1.0, 0], [0.4, 540, 1250, 1.1, 0], [1, 540, 1200, 1.22, 0]], [], [0.32, 0.6]),
  C([[0, 540, 1200, 1.0, 0], [1, 540, 1200, 1.15, 0]], [], [0.72]),
  C([[0, 540, 1300, 1.12, 0], [0.4, 600, 1300, 1.18, 0], [1, 520, 1300, 1.12, 0]], [], [0.3, 0.6, 0.9]),
  C([[0, 540, 1250, 1.05, 0], [0.36, 540, 1200, 1.2, 0], [0.37, 540, 1250, 1.0, 0], [1, 560, 1200, 1.1, 0]], [], [0.27, 0.8]),
  C([[0, 520, 1300, 1.0, 0], [1, 620, 1250, 1.15, 0]], [0], [0.55]),
  C([[0, 480, 1150, 1.05, 0], [1, 480, 1150, 1.18, 0]], [], [0.55]),
  C([[0, 540, 1350, 1.0, 0], [1, 460, 1380, 1.12, 0]], [0], [0.6]),
  C([[0, 600, 1250, 1.38, 0], [0.9, 570, 1120, 1.26, 0], [1, ...S1K.slice(1)] as K5], [], [0.85], false),
];
export const TEFLON_KEYS: string[][] = [
  ["empty", "nothing", "full"], ["plunkett", "fridges"], ["tanks", "away"], ["morning", "nothing", "hiss"], ["scale", "full"],
  ["vanish", "upside", "powder"], ["cut", "waxy", "powder"], ["solid"], ["nothing", "acids", "heat"], ["first", "secret", "atomic"],
  ["french", "frying"], ["tefal"], ["today", "eggs", "slide"], ["empty", "full"],
];
