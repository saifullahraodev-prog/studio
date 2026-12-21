// Stickbelievable Short #24: Werner Forssmann (Eberswalde, 1929), the rubber tube he pushed into his own heart.
// Playlist "Would you?". Playbook 2c: an OBJECT does the impossible (a tube in at the elbow, out inside a beating heart);
// frame 0 = gloved hands holding the coiled tube in front of the X-ray screen; no date/place on screen in the first 3 s; under 60 s.
// Character art v14 (playbook 4e). Playbook 4b/4c/4d: eased moves with follow-through, camera glides, clean cuts.
// Family-safe: no blood, the cut is off screen (a small bandage at the elbow only).
// Loop: shot 14 returns to shot 1's picture and dissolves into its opening.
import React from "react";
import { PovArm } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, gait, kick, spr, stand } from "./motion";
import type { Cam } from "./ShortVideo";
import { Bubble } from "./emu-kit";
import { Tx } from "./saccharin-kit";
import { ArmMap, Cabinet, Calendar, CathLab, Desk, Elbow, Hospital, Keys, Medal, Office, OpTable, Stairs, Stamp, Strap, Swab, Tent, TubeCoil,
  XRay, XRayRoom } from "./forssmann-kit";
import { BOSS, GERDA, OLD_WERNER, SURGEON, WERNER } from "./forssmann-props";

type PP = Partial<Pose>;
const sn = Math.sin;
// real beat lengths (30-fps units) from the voice; word marks are written in these units and scaled to the beat
const D = [195, 143.4, 111, 109.8, 109.8, 127.8, 92.4, 111, 104.4, 112.2, 109.8, 117, 133.8, 111.6];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;
const Say: React.FC<{ x: number; y: number; k: number; text: string; size?: number; tx?: number; ty?: number }> = ({ x, y, k, text, size = 52, tx, ty }) =>
  <Bubble x={x} y={y} k={k} tx={tx} ty={ty}><Tx x={0} y={14} size={size} w={900}>{text}</Tx></Bubble>;
const Dim: React.FC<{ o: number }> = ({ o }) => <rect x={-400} y={-400} width={1880} height={2720} fill="#0B1222" opacity={o} />;

// ---------------------------------------------------------------- the opening picture (shots 1 and 14)
// X-ray screen centre (540, 1000); the coil in the left glove at (330, 1560); the right glove feeds the tube up toward the screen
const XR_Y = 900, XR_S = 0.85;
const Opening: React.FC<{ t: number; k: number; tip: number; push: number }> = ({ t, k, tip, push }) => <g>
  <g transform={`translate(540 ${XR_Y})`}><XRay s={XR_S} k={k} t={t} tip={tip} /></g>
  <g transform="translate(330 1470) rotate(-8)"><TubeCoil s={1.25} tail={150 + 40 * push} t={t} /></g>
  <PovArm x0={-160} y0={2080} x={300} y={1490} grip="hold" s={3.3} a={-30} />
  <PovArm x0={1240} y0={2080} x={600 + 40 * push} y={1580 - 30 * push} grip="hold" s={3.3} a={-150} th={1} />
</g>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: This rubber tube went into a man's arm... and came out inside his heart. He did it himself.
// Frame 0: gloves hold the coiled red tube in front of a glowing X-ray of a chest. Each push of the right glove grows the white line
// on the screen: up the arm, over the shoulder... into the heart on "heart" (127), where its tip lights up. "He did it himself": a slow push-in.
const S1: ShotFn = ({ t, d }) => {
  const m = mk(0, d);
  const k = 0.08 + 0.42 * kk(t, m(20), m(64)) + 0.5 * kk(t, m(72), m(124));
  const push = 0.5 + 0.5 * sn(t * 0.16) * (1 - kk(t, m(124), m(140)));
  return <Lit l="night">
    <Lyr id="s1b" z={0.6}><XRayRoom t={t} /></Lyr>
    <Lyr id="s1m" z={0}><Opening t={t} k={k} tip={kk(t, m(124), m(132))} push={push} /></Lyr>
  </Lit>;
};

// 2. Germany. Doctor Werner Forssmann wants medicine to reach a failing heart.   A 1929 hospital room; Werner at a desk with a
// heart chart and a medicine bottle; he lifts the bottle (medicine), then taps the heart on the chart (failing heart).
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), u = t / d;
  const P = (tt: number): PP => act(stand(tt, 0.2, { armR: [20, 30], armL: [14, 20] }), stand(tt, 0.2, { armR: [112, 6], armL: [14, 20], tilt: 6 }), tt, m(96), 0.14);
  return <Lit l="inside">
    <Lyr id="s2b" z={0.45}><Hospital t={t} /></Lyr>
    <Lyr id="s2m" z={0}>
      {ST({ t, x: lerp(180, 300, kk(t, m(0), m(36))), y: 1900, s: 1.35, id: "s2w", kit: WERNER,
        ...feel(t, [[-1e3, "calm"], [m(70), "determined"], [m(112), "worried"]]), look: 6, pose: P(t), motion: P, gr: t > m(96) ? "point" : "rest" })}
      <g transform="translate(700 1520)"><Desk s={1.15} /></g>
    </Lyr>
    <Screen>
      <Tag x={60} y={1640} k={kk(u, 0.02, 0.1) * (1 - kk(u, 0.36, 0.44))} text="EBERSWALDE · GERMANY · 1929" size={40} />
      <Tag x={60} y={1640} k={kk(t, m(66), m(74))} text="WERNER FORSSMANN, 25" size={40} />
    </Screen>
  </Lit>;
};

// 3. His idea: slide a tube up a vein, into the heart.   A chalk-style diagram: arm and chest outline, the red tube slides from the
// elbow up the vein, over the shoulder and into the beating heart ("heart" at 93).
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), k = kk(t, m(18), m(92));
  return <Lit l="inside">
    <Lyr id="s3b" z={0.8}><Hospital t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#F4EEDD" opacity={0.86} /></Lyr>
    <Lyr id="s3m" z={0}>
      <g transform={`translate(560 ${1180 + 4 * kick(t, m(93))})`}><ArmMap s={1.45} k={k} t={t} /></g>
      <Tx x={540} y={1760} size={70} w={900} c="#3A3A44">{t < m(60) ? "UP A VEIN..." : "INTO THE HEART"}</Tx>
    </Lyr>
  </Lit>;
};

// 4. His boss says no. Touching a beating heart could kill.   The boss slams his hand on the desk: a red "NO!" stamp; then he wags a
// finger. Werner's face drops.
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d);
  const B = (tt: number): PP => act(act(stand(tt, 0.5, { armR: [20, 30], armL: [14, 20] }), stand(tt, 0.5, { armR: [96, 30], armL: [14, 20], lean: 10 }), tt, m(18), 0.12),
    stand(tt, 0.5, { armR: [118, 4], armL: [14, 20], tilt: -6 }), tt, m(48), 0.14);
  const W = (tt: number): PP => act(stand(tt, 0.2, { armR: [40, 50], armL: [30, 40] }), stand(tt, 0.2, { armR: [10, 10], armL: [14, 10], tilt: -8, hipY: 6 }), tt, m(26), 0.14);
  return <Lit l="inside">
    <Lyr id="s4b" z={0.45}><Hospital t={t} door={false} /></Lyr>
    <Lyr id="s4m" z={0}>
      {ST({ t, x: 260, y: 1900, s: 1.35, id: "s4w", kit: WERNER, ...feel(t, [[-1e3, "happy"], [m(24), "shocked"], [m(50), "sad"]]), look: 6, pose: W(t), motion: W, gr: "open", gl: "open" })}
      {ST({ t, x: 840, y: 1900, s: 1.35, id: "s4b", kit: BOSS, flip: true, ...feel(t, [[-1e3, "angry"], [m(22), "furious"], [m(50), "angry"]]), look: 6, pose: B(t), motion: B, gr: t > m(44) ? "point" : "fist" })}
      <g transform={`translate(560 ${1560 + 10 * kick(t, m(23))})`}><Desk s={0.9} w={460} chart={false} /></g>
    </Lyr>
    <Screen><Stamp x={540} y={980} k={kk(t, m(22), m(28))} s={1} text="NO!" w={380} /></Screen>
  </Lit>;
};

// 5. So he needs the sterile tools... and the nurse guarding them.   Werner walks to a locked glass cabinet of instruments; nurse Gerda
// stands beside it, a ring of keys hanging from her hand; she jingles them on "guarding them".
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), x0 = 120, wx = lerp(x0, 300, kk(t, m(0), m(46)));
  const W = (tt: number): PP => { const x = lerp(x0, 300, kk(tt, m(0), m(46))); return tt < m(46) ? gait((x - x0) / 1.3) : act(stand(tt, 0.2, {}), stand(tt, 0.2, { armR: [70, 40], armL: [60, 40] }), tt, m(80), 0.14); };
  const G = (tt: number): PP => stand(tt, 0.6, { armR: [40 + 20 * kk(tt, m(70), m(80)), 30 + 50 * kk(tt, m(70), m(80))], armL: [14, 20] });
  return <Lit l="inside">
    <Lyr id="s5b" z={0.45}><Hospital t={t} door={false} /></Lyr>
    <Lyr id="s5m" z={0}>
      <g transform="translate(600 1820)"><Cabinet s={0.95} t={t} /></g>
      {ST({ t, x: wx, y: 1900, s: 1.3, id: "s5w", kit: WERNER, ...feel(t, [[-1e3, "determined"], [m(66), "worried"]]), look: 6, pose: W(t), motion: W, gr: "open", gl: "open" })}
      {ST({ t, x: 930, y: 1900, s: 1.3, id: "s5g", kit: GERDA, flip: true, ...feel(t, [[-1e3, "calm"], [m(74), "sly"]]), look: 6, pose: G(t), motion: G,
        hold: <g transform="translate(14 30)"><Keys s={0.8} t={t * (1 + 2 * kk(t, m(70), m(80)))} /></g>, holdAt: "hang", gr: "hold" })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(68), m(76))} text="NURSE GERDA DITZEN" size={40} /></Screen>
  </Lit>;
};

// 6. Nurse Gerda says yes. One condition: try it on her.   Two-shot: Gerda nods yes (34), raises one finger (one condition), then
// taps her own arm: bubble "TRY IT ON ME!". Werner's brows jump.
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d);
  const G = (tt: number): PP => act(act(stand(tt, 0.6, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.6, { armR: [-150, -40], armL: [14, 20] }), tt, m(58), 0.14),
    stand(tt, 0.6, { armR: [60, 80], armL: [70, 10], tilt: -6 }), tt, m(92), 0.14);
  const W = (tt: number): PP => act(stand(tt, 0.2, { armR: [30, 50], armL: [30, 50] }), stand(tt, 0.2, { armR: [-100, -40], armL: [40, 60], lean: -4 }), tt, m(104), 0.12);
  return <Lit l="inside">
    <Lyr id="s6b" z={0.45}><Hospital t={t} door={false} /></Lyr>
    <Lyr id="s6m" z={0}>
      {ST({ t, x: 280, y: 1950, s: 1.5, id: "s6w", kit: WERNER, ...feel(t, [[-1e3, "worried"], [m(36), "happy"], [m(104), "shocked"]]), look: 6, pose: W(t), motion: W, gr: "open", gl: "open" })}
      {ST({ t, x: 800, y: 1950, s: 1.5, id: "s6g", kit: GERDA, flip: true, ...feel(t, [[-1e3, "calm"], [m(30), "happy"], [m(60), "sly"], [m(92), "determined"]]), look: 6,
        pose: { ...G(t), tilt: G(t).tilt! + (t > m(28) && t < m(48) ? 6 * sn((t - m(28)) * 0.5) : 0) }, motion: G, gr: t > m(58) && t < m(92) ? "point" : "open" })}
    </Lyr>
    <Screen><Say x={780} y={820} k={popS(t, m(94)) * 0.62} text="TRY IT ON ME!" size={62} tx={-60} ty={260} /></Screen>
  </Lit>;
};

// 7. He straps her down... then numbs his own arm.   Operating room: Gerda lies on the table; a leather strap snaps across her. Werner
// turns away and dabs a numbing swab on HIS OWN arm; Gerda's eyes go wide ("HIS OWN ARM?!").
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), strap = spr(t, m(16));
  const W = (tt: number): PP => act(stand(tt, 0.2, { armR: [70, 30], armL: [60, 30], lean: 8 }), stand(tt, 0.2, { armR: [70, 52], armL: [84, 6], tilt: -10 }), tt, m(44), 0.14);
  return <Lit l="inside">
    <Lyr id="s7b" z={0.45}><Hospital t={t} door={false} /></Lyr>
    <Lyr id="s7m" z={0}>
      <g transform="translate(440 1900)"><OpTable s={1.05} /></g>
      <g transform="rotate(-90 760 1570)">{ST({ t, x: 760, y: 1570, s: 0.95, id: "s7g", kit: GERDA, ...feel(t, [[-1e3, "calm"], [m(52), "shocked"]]), look: 2, pose: stand(t, 0.6, { armR: [10, 10], armL: [-10, -10] }), shadow: false })}</g>
      {strap > 0.02 && <g transform={`translate(560 1560) scale(${0.8 * strap} 0.8)`}><Strap /></g>}
      {ST({ t, x: 960, y: 1900, s: 1.25, id: "s7w", kit: WERNER, flip: t < m(42), ...feel(t, [[-1e3, "determined"], [m(46), "worried"], [m(70), "determined"]]), look: 6,
        pose: W(t), motion: W, gr: t > m(44) ? "hold" : "fist", gl: t > m(44) ? "open" : "fist", hold: t > m(44) ? <Swab s={0.8} /> : undefined, holdAt: "hand" })}
    </Lyr>
    <Screen><Burst x={420} y={980} s={popS(t, m(68)) * 0.32} text="HIS OWN ARM?!" size={80} /></Screen>
  </Lit>;
};

// 8. He cuts a vein and pushes. Deeper. Deeper.   Close-up (family-safe): the bare elbow with a small bandage; a gloved hand pushes
// the red tube in, push by push (on "pushes", each "deeper"); the coil off to the left unwinds.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d);
  const pushes = [m(30), m(60), m(87)], f = pushes.reduce((a, p) => a + kk(t, p, p + 14), 0) / 3;
  const jab = pushes.reduce((a, p) => a + Math.max(0, kk(t, p, p + 8) - kk(t, p + 8, p + 18)), 0);
  return <Lit l="inside">
    <Lyr id="s8b" z={0.8}><Hospital t={t} door={false} /><Dim o={0.25} /></Lyr>
    <Lyr id="s8m" z={0}>
      <g transform="translate(560 1250)"><Elbow s={1} feed={f} t={t} /></g>
      <PovArm x0={-140} y0={2100} x={330 + 60 * jab} y={1150 + 40 * jab} grip="hold" s={3.0} a={-40} />
    </Lyr>
    <Screen>{[1, 2].map((i) => <Burst key={i} x={i === 1 ? 760 : 820} y={i === 1 ? 760 : 900} s={popS(t, pushes[i]) * 0.3 * (1 - kk(t, pushes[i] + 24, pushes[i] + 30))} text="DEEPER" size={90} rot={i === 1 ? -6 : 5} />)}</Screen>
  </Lit>;
};

// 9. Then he walks to the X-ray room. Tube still inside.   The staircase: Werner walks down the steps holding his arm up, the coil of
// tube hanging from his hand; Gerda hurries after him. The X-RAY sign points the way.
const stairY = (x: number) => 980 + ((x + 280) / 150 - 0.5) * 110;
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), x0 = 150, x1 = 640;
  const wx = (tt: number) => lerp(x0, x1, kk(tt, m(0), m(100))), gx = (tt: number) => wx(tt) - 280;
  const W = (tt: number): PP => ({ ...gait((wx(tt) - x0) / 1.2), armR: [128, 4], lean: 4 });
  const G = (tt: number): PP => ({ ...gait((gx(tt) - x0 + 280) / 1.15, { run: true }), lean: 8 });
  return <Lit l="inside">
    <Lyr id="s9b" z={0.3}><Stairs t={t} /></Lyr>
    <Lyr id="s9m" z={0}>
      {ST({ t, x: gx(t), y: stairY(gx(t)), s: 1.15, id: "s9g", kit: GERDA, ...feel(t, [[-1e3, "worried"], [m(60), "scared"]]), look: 6, pose: G(t), motion: G, path: (tt) => [gx(tt), stairY(gx(tt))] })}
      {ST({ t, x: wx(t), y: stairY(wx(t)), s: 1.2, id: "s9w", kit: WERNER, ...feel(t, [[-1e3, "determined"], [m(66), "happy"]]), look: 6, pose: W(t), motion: W,
        path: (tt) => [wx(tt), stairY(wx(tt))], gr: "hold", hold: <g transform="translate(0 70) scale(0.42)"><TubeCoil tail={120} t={t} /></g>, holdAt: "hang" })}
    </Lyr>
  </Lit>;
};

// 10. The picture: the tip is in his heart. And he's fine.   The dark X-ray room: the screen flicks on; the white line runs up the arm
// into the heart; its tip glows on "tip"/"heart". Werner, lit by the screen, breaks into a grin on "And he's fine".
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), on = kk(t, m(6), m(12)) * (0.8 + 0.2 * sn(t * 0.9) ** 2);
  const W = (tt: number): PP => act(stand(tt, 0.2, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.2, { armR: [-140, -20], armL: [14, 20], tilt: 6 }), tt, m(82), 0.14);
  return <Lit l="night">
    <Lyr id="s10b" z={0.6}><XRayRoom t={t} /></Lyr>
    <Lyr id="s10m" z={0}>
      <g transform="translate(600 1080)"><XRay s={1.05} k={kk(t, m(10), m(30))} t={t} tip={kk(t, m(28), m(36))} on={on} /></g>
      {ST({ t, x: 240, y: 1950, s: 1.3, id: "s10w", kit: WERNER, ...feel(t, [[-1e3, "worried"], [m(30), "shocked"], [m(80), "laugh"]]), look: 6, pose: W(t), motion: W, gr: t > m(82) ? "fist" : "rest" })}
    </Lyr>
    <Screen><Burst x={720} y={1720} s={popS(t, m(53)) * 0.62} text="IN HIS HEART!" size={84} /></Screen>
  </Lit>;
};

// 11. A famous surgeon calls it a circus trick. He's fired.   A grand office: the famous surgeon laughs and points; bubble with a little
// circus tent: "A CIRCUS TRICK!"; then a red FIRED stamp; Werner's shoulders drop.
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d);
  const S = (tt: number): PP => act(stand(tt, 0.5, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.5, { armR: [84, 4], armL: [30, -100], lean: -6 }), tt, m(30), 0.14);
  const W = (tt: number): PP => act(stand(tt, 0.2, { armR: [20, 30], armL: [14, 20] }), stand(tt, 0.2, { armR: [6, 4], armL: [6, 4], tilt: -10, hipY: 8 }), tt, m(88), 0.14);
  return <Lit l="inside">
    <Lyr id="s11b" z={0.45}><Office t={t} /></Lyr>
    <Lyr id="s11m" z={0}>
      {ST({ t, x: 260, y: 1950, s: 1.35, id: "s11w", kit: WERNER, ...feel(t, [[-1e3, "happy"], [m(50), "worried"], [m(88), "sad"]]), look: 6, pose: W(t), motion: W })}
      {ST({ t, x: 820, y: 1950, s: 1.45, id: "s11s", kit: SURGEON, flip: true, ...feel(t, [[-1e3, "smug"], [m(46), "laugh"]]), look: 6, pose: S(t), motion: S, gr: t > m(30) ? "point" : "rest" })}
    </Lyr>
    <Screen>
      <Bubble x={720} y={880} k={popS(t, m(48)) * (1 - kk(t, m(80), m(86))) * 0.85}><g transform="translate(0 40) scale(0.55)"><Tent t={t} /></g>
        <Tx x={0} y={-130} size={50} w={900}>A CIRCUS TRICK!</Tx></Bubble>
      <Stamp x={540} y={1000} k={kk(t, m(87), m(93))} s={1} text="FIRED" w={500} />
      <Tag x={60} y={1640} k={kk(t, m(10), m(18)) * (1 - kk(t, m(80), m(86)))} text="FERDINAND SAUERBRUCH, SURGEON" size={36} />
    </Screen>
  </Lit>;
};

// 12. Twenty-seven years later, that trick wins a Nobel Prize.   A tear-off calendar runs 1929 -> 1956; then grey-haired Werner stands
// in a spotlight and a gold medal drops onto his chest on "Nobel" (85).
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d), yk = kk(t, m(4), m(40)), year = Math.round(lerp(1929, 1956, yk)), cal = 1 - kk(t, m(44), m(52));
  const drop = spr(t, m(84)), my = lerp(300, 1690, drop);
  const W = (tt: number): PP => act(stand(tt, 0.2, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.2, { armR: [-16, -6], armL: [160, 10], tilt: -4 }), tt, m(96), 0.14);
  return <Lit l="inside">
    <Lyr id="s12b" z={0.45}><Office t={t} /><Dim o={0.45} /><ellipse cx={540} cy={1930} rx={420} ry={70} fill="#FFF3C4" opacity={0.3 * (1 - cal)} /></Lyr>
    <Lyr id="s12m" z={0}>
      {cal < 1 && <g opacity={1 - cal}>{ST({ t, x: 520, y: 1930, s: 1.45, id: "s12w", kit: OLD_WERNER, ...feel(t, [[-1e3, "calm"], [m(86), "laugh"]]), look: 4, pose: W(t), motion: W, gl: "fist" })}</g>}
      {t > m(80) && <g transform={`translate(${535} ${my}) rotate(${-8 * (1 - drop)})`}><Medal s={0.42} t={t} /></g>}
      {cal > 0 && <g opacity={cal} transform={`translate(540 1150) scale(${1 + 0.04 * kick(t, m(40))})`}><Calendar s={1.1} year={year} flip={((t - m(4)) / 3) % 1 * (yk < 1 ? 1 : 0)} /></g>}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(88), m(96))} text="NOBEL PRIZE · 1956" size={42} /></Screen>
  </Lit>;
};

// 13. And that's why, today, doctors reach hearts through a tube in your arm.   A modern cath lab: a patient's arm on the board, a thin
// tube going in at the wrist; on the monitor the line runs up to the heart; a gloved hand feeds it (echoes the opening).
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), k = 0.1 + 0.9 * kk(t, m(40), m(112)), push = 0.5 + 0.5 * sn(t * 0.18) * (1 - kk(t, m(110), m(120)));
  return <Lit l="noon">
    <Lyr id="s13b" z={0.3}><CathLab t={t} k={k} /></Lyr>
    <Lyr id="s13m" z={0}><PovArm x0={1260} y0={2080} x={1010 - 30 * push} y={1470 + 10 * push} grip="hold" s={2.8} a={-170} th={1} sleeve="#3E8E8A" /></Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(22), m(30))} text="TODAY" size={44} /></Screen>
  </Lit>;
};

// 14. All because he pushed a rubber tube... into his own heart.   Back to the opening picture: the tube's tip glowing in the heart on
// "heart"; it dissolves into shot 1 (the line back at the elbow) for the loop.
const LOOP_AT = 0.9;
const S14: ShotFn = ({ t, d }) => {
  const m = mk(13, d), u = t / d, mix = kk(u, LOOP_AT, 0.99);
  return <Lit l="night">
    <Lyr id="s14b" z={0.6}><XRayRoom t={t} /></Lyr>
    <Lyr id="s14m" z={0}><Opening t={t} k={1} tip={Math.max(0.3, kk(t, m(96), m(102)))} push={0.5 + 0.5 * sn(t * 0.16)} /></Lyr>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={S1_D} /></g>}
  </Lit>;
};
const S1_D = 195;

export const FORSSMANN_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "night" }, { fn: S2, light: "lab" }, { fn: S3, light: "lab" }, { fn: S4, light: "lab" }, { fn: S5, light: "lab" },
  { fn: S6, light: "lab" }, { fn: S7, light: "lab" }, { fn: S8, light: "lab" }, { fn: S9, light: "lab" }, { fn: S10, light: "night" },
  { fn: S11, light: "lab" }, { fn: S12, light: "night" }, { fn: S13, light: "day" }, { fn: S14, light: "night" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 540, 1100, 1.1, 0];
export const FORSSMANN_CAMS: Cam[] = [
  C([S1K, [0.62, 540, 1040, 1.18, 0], [1, 560, 960, 1.3, 0]], [], [0.65], true),
  C([[0, 520, 1300, 1.0, 0], [1, 520, 1260, 1.1, 0]], [], [0.85]),
  C([[0, 540, 1200, 1.0, 0], [1, 540, 1180, 1.12, 0]], [], [0.84]),
  C([[0, 540, 1300, 1.05, 0], [0.3, 560, 1280, 1.15, 0], [1, 520, 1300, 1.1, 0]], [], [0.21]),
  C([[0, 500, 1300, 1.0, 0], [1, 600, 1300, 1.1, 0]], [], [0.64]),
  C([[0, 540, 1300, 1.0, 0], [0.7, 560, 1300, 1.1, 0], [1, 600, 1280, 1.18, 0]], [], [0.27, 0.74]),
  C([[0, 600, 1350, 1.0, 0], [1, 640, 1350, 1.12, 0]], [], [0.74]),
  C([[0, 540, 1250, 1.0, 0], [1, 520, 1220, 1.14, 0]], [], [0.28, 0.56, 0.8]),
  C([[0, 300, 1300, 1.0, 0], [1, 620, 1500, 1.06, 0]], [], [0.6], true),
  C([[0, 560, 1250, 1.0, 0], [0.5, 580, 1200, 1.12, 0], [1, 540, 1250, 1.08, 0]], [], [0.47, 0.8]),
  C([[0, 540, 1300, 1.0, 0], [1, 560, 1300, 1.12, 0]], [], [0.45, 0.8]),
  C([[0, 540, 1250, 1.0, 0], [0.4, 540, 1250, 1.05, 0], [1, 540, 1350, 1.12, 0]], [], [0.36, 0.73]),
  C([[0, 560, 1000, 1.0, 0], [1, 640, 1080, 1.08, 0]], [0], [0.5]),
  C([[0, 560, 960, 1.3, 0], [0.9, 545, 1080, 1.14, 0], [1, ...S1K.slice(1)] as K5], [], [0.88], false),
];
export const FORSSMANN_KEYS: string[][] = [
  ["tube", "heart", "himself"], ["werner", "medicine", "failing"], ["tube", "vein", "heart"], ["no", "kill"], ["sterile", "nurse"],
  ["yes", "condition", "her"], ["straps", "own"], ["pushes", "deeper"], ["xray", "inside"], ["tip", "heart", "fine"],
  ["circus", "fired"], ["twentyseven", "nobel"], ["today", "hearts", "arm"], ["pushed", "own", "heart"],
];
