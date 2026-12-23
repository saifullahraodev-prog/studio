// Day 10 ("LAST THOUGHT") motion tests v2, 60 fps (t in seconds). Owner 2026-12-23 on v1: "stiff/robotic, camera feels
// wrong, unnatural" -> every move now: eased with a spring (overshoot + settle), hair/skirt LAG behind the body, feet step
// (nothing slides), small life moves, a gentle HANDHELD camera drift, and foreground grass moving faster (depth).
//   spin   she twirls under his raised arm (her body narrows as she turns), lands against him, they sway
//   ribbon rack focus in, her hands come up, pull the bow tight (overshoot), she pats it smooth
//   lie    shot 4 (push-in, she nuzzles, twirls the flower) then shot 5 (she leans over him, hair follows)
//   cut    end of shot 5, HARD CUT to the same frame at night (he blinks), then his face
//   pull   crane: slow start, rises and pulls back over the fallen, fades to black
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Vignette } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { reach } from "./day08-motion";
import { runCycle, runStride } from "./day04-cast";
import { TopGarden, TopNight, NightPremium, HERO10DEAD } from "./day10-top";
import { SetGarden, SetGardenBokeh, SetField, SideCam, FieldLight10, MudFore, GrassFore, SUN10 } from "./day10-sets";
import { RibbonBow, ChestWound, BloodPool, HelmetDown, Flower } from "./day10-props";
import { Person10, HeLies, SheLies, HER10, HERO10, HERO10N, SOLDIER10, SKIRT10, HAIR10 } from "./day10-cast";
import { scr, Lit10, LieShadow, Dof, SunGlow, FireGlow, Caption, LX, LY, C_LIE, C_FACE, C_OTS, C_SPIN, C_WIDE, SUNSET, NIGHT, herProps } from "./day10-keys";

type P = [number, number]; type Cam = { s: number; cx: number; cy: number };
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const io = (v: number) => { const k = c01(v); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };   // cubic in-out
/** spring 0 -> 1 over about d seconds, a small overshoot then settles */
const spr = (t: number, d = 0.6) => { if (t <= 0) return 0; const k = t / d; return 1 - Math.exp(-4.2 * k) * Math.cos(6.2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lc = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
/** handheld: slow, uneven drift + a hair of roll (amp in screen px). The frame is scaled 4% so the edges never show. */
const Hand: React.FC<{ t: number; a?: number; seed?: number; children: React.ReactNode }> = ({ t, a = 6, seed = 0, children }) => {
  const q = t + seed * 7.3;
  const dx = a * (Math.sin(q * 0.9) + 0.55 * Math.sin(q * 2.1 + 1.3) + 0.25 * Math.sin(q * 4.3 + 0.4));
  const dy = a * (0.8 * Math.sin(q * 0.7 + 2.1) + 0.5 * Math.sin(q * 1.9 + 0.7) + 0.2 * Math.sin(q * 3.7));
  const r = a * 0.035 * Math.sin(q * 0.5 + 0.8);
  return <g transform={`translate(540 960) rotate(${r}) scale(1.04) translate(${-540 + dx} ${-960 + dy})`}>{children}</g>;
};
/** foreground layer that moves faster than the set when the camera moves (depth) */
const Fore: React.FC<{ cam: Cam; ref0: Cam; k?: number; children: React.ReactNode }> = ({ cam, ref0, k = 0.8, children }) => (
  <g transform={`translate(${-(cam.cx - ref0.cx) * cam.s * k} ${-(cam.cy - ref0.cy) * cam.s * k * 0.5})`}>{children}</g>
);
/** chest rising: the lying body swells a hair, pivoting on the ground line */
const Breathe: React.FC<{ t: number; y: number; seed?: number; k?: number; children: React.ReactNode }> = ({ t, y, seed = 0, k = 1, children }) => {
  const b = 0.5 - 0.5 * Math.cos((t / 3.4 + seed) * Math.PI * 2);
  return <g transform={`translate(0 ${y}) scale(1 ${1 + 0.014 * k * b}) translate(0 ${-y})`}>{children}</g>;
};
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">{children}</svg></AbsoluteFill>;
const STAND = { F: [[16, -106], [22, 4]] as [P, P], B: [[-10, -106], [-20, 4]] as [P, P], off: 0 };
/** standing legs with a step: lift 0..1 on the front (F) or back (B) foot */
const steps = (lf: number, lb: number) => ({
  F: [[16 + 10 * lf, -106 - 10 * lf], [22 + 6 * lf, 4 - 26 * lf]] as [P, P], B: [[-10 + 8 * lb, -106 - 10 * lb], [-20 + 4 * lb, 4 - 26 * lb]] as [P, P], off: 0,
});

/* ---------- 1 · the twirl ---------- */
const Spin: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const raise = spr(t - 0.3, 0.55);                                        // he lifts their hands
  const turn = io((t - 0.85) / 1.75);                                      // she turns once, 0.85 -> 2.6 s
  const phi = Math.PI * 2 * turn, om = Math.sin(Math.PI * c01((t - 0.85) / 1.75));   // 0..1 turning speed
  const omLag = Math.sin(Math.PI * c01((t - 1.0) / 1.75));                 // hair/skirt a beat behind
  const land = spr(t - 2.55, 0.7), sway = c01((t - 3.2) / 0.6) * Math.sin((t - 3.2) * 2.2);
  const hx = 330, wx = lerp(530, 486, land), Y = 1660;
  const sx = -Math.cos(phi), wsx = Math.sign(sx || -1) * Math.max(Math.abs(sx), 0.3);   // her facing: -1 = toward him
  const hand: P = [lerp(436, 430, raise), lerp(1338, 1150, raise) + 160 * land];
  // steps: she steps twice while turning; he shifts his weight once
  const st = Math.abs(Math.sin(phi)), herLift = om > 0.05 ? Math.max(0, Math.sin(phi * 2)) : 0, herLiftB = om > 0.05 ? Math.max(0, -Math.sin(phi * 2)) : 0;
  const hisLift = Math.max(0, Math.sin(Math.PI * c01((t - 1.2) / 0.5))) + Math.max(0, Math.sin(Math.PI * c01((t - 2.7) / 0.5)));
  const bob = -7 * st * om;
  const hisLean = -3 + 5 * land + 2 * sway, herLean = 9 * land - 1.5 * sway;
  const him = { x: hx, y: Y, s: 1, flip: false, lean: hisLean };
  const hisArm = land < 0.5 ? reach(him, hand, 1) : reach(him, [wx + 26, Y - 318], 1);        // then round her back
  const her = { x: wx, y: Y + bob, s: 1, flip: wsx < 0, lean: herLean };
  const herArm = land < 0.5 ? reach(her, [wx + (hand[0] - wx) / Math.abs(wsx), hand[1]], -1) : reach(her, [hx + 34, Y - 336], -1);
  const cam0: Cam = { s: 1.62, cx: 395, cy: 1450 }, cam: Cam = { s: lerp(1.62, 1.8, io(t / 5.2)), cx: lerp(395, 430, io(t / 5.2)), cy: lerp(1450, 1430, io(t / 5.2)) };
  const fw = 26, bw = -20, by = -56, fl = 58 * omLag;                      // flared skirt while turning
  return (
    <Svg><Hand t={t} a={5}>
      <SideCam {...cam}><SetGarden f={f} id="ms" />
        <ellipse cx={hx + 40} cy={Y + 40} rx={118} ry={24} fill="#2a1a0e" opacity={0.3} />
        <ellipse cx={wx + 40} cy={Y + 40} rx={(70 + 60 * Math.abs(wsx)) + fl * 0.6} ry={24} fill="#2a1a0e" opacity={0.3} />
        <Lit10 id="msm" dir={[-0.4, -1]} {...SUNSET} u={1 / cam.s}>
          <Person10 x={hx} y={Y} look={HERO10} eye="shut" happy mouth="grin" lean={hisLean} tilt={-8 + 14 * land} armF={hisArm} legsCustom={steps(hisLift, 0) as never} />
        </Lit10>
        <Lit10 id="msw" dir={[0.4, -1]} {...SUNSET} u={1 / cam.s}>
          <g transform={`translate(${wx} 0) scale(${Math.abs(wsx)} 1) translate(${-wx} 0)`}>
            <Person10 x={wx} y={Y + bob} flip={wsx < 0} {...herProps} sway={0.6 + 1.4 * omLag + 0.3 * Math.sin(t * 3)} drape={-16 - 46 * omLag} eye="shut" happy mouth="grin"
              lean={herLean} tilt={-8 + 10 * land} armF={herArm} legsCustom={steps(herLift, herLiftB) as never} />
            {fl > 4 && <g transform={`translate(${wx} ${Y + bob}) scale(${wsx < 0 ? -1 : 1} 1) rotate(${herLean} 0 -214)`}>
              <path d={`M-26,-246 L26,-246 Q${fw + 24 + fl * 0.6},${by - 40} ${fw + 30 + fl},${by - fl * 0.3} Q${(fw + bw) / 2},${by + 14 - fl * 0.1} ${bw - 30 - fl},${by - fl * 0.3} Q${bw - 24 - fl * 0.6},${by - 40} -26,-246 Z`} fill={SKIRT10} stroke="#121416" strokeWidth={3.2} strokeLinejoin="round" />
            </g>}
          </g>
        </Lit10>
        {land < 0.5 && <circle cx={hand[0]} cy={hand[1]} r={12} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />}
      </SideCam>
      <Fore cam={cam} ref0={cam0} k={0.9}><GrassFore f={f} o={0.45} /></Fore>
      <SunGlow id="ms" c={cam} k={1.1} /><Vignette id="msv" v={0.3} />
    </Hand></Svg>
  );
};
/* ---------- 2 · the ribbon ---------- */
const Ribbon: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const come = spr(t - 0.2, 0.6), pull = spr(t - 0.9, 0.5) - 0.3 * spr(t - 1.45, 0.5), pat = t > 2.1 ? Math.max(0, Math.sin((t - 2.1) * 9)) * c01((3.1 - t) / 0.3) : 0;
  const focus = 7 * (1 - sm((t - 0.1) / 0.7)), z = 1 + 0.025 * io(t / 3.5);
  const wristUp = -10 * pull;                                              // his wrist answers the pull
  const L: P = [lerp(500, 566, come) - 60 * pull + 10 * Math.sin(t * 2), lerp(1500, 1180, come) + 30 * pull];
  const R: P = [lerp(800, 736, come) + 60 * pull, lerp(1520, 1186, come) + 30 * pull - 50 * pat];
  const arm = (a: P, b: P, k: number) => <g key={k}>
    <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke="#121416" strokeWidth={122} strokeLinecap="round" /><path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke={HER10.top} strokeWidth={104} strokeLinecap="round" />
    <circle cx={b[0]} cy={b[1] - 20} r={60} fill={HER10.skin} stroke="#121416" strokeWidth={9} /></g>;
  return (
    <Svg><Hand t={t} a={4} seed={1}>
      <SetGardenBokeh f={f} id="mr" />
      <Dof id="mrd" s={focus}>
        <g transform={`translate(540 1060) scale(${z}) translate(-540 -1060)`}>
          <Lit10 id="mrr" dir={[-0.6, -1]} {...SUNSET} u={0.4}><g>
            <g transform={`translate(0 ${wristUp})`}>
              <path d="M1200,1010 L560,1000 Q500,1000 500,1060 Q500,1120 560,1120 L1200,1140 Z" fill="#ffffff" stroke="#121416" strokeWidth={9} strokeLinejoin="round" />
              <path d="M1200,996 L900,1002 Q884,1074 900,1142 L1200,1150 Z" fill="#e3e6e8" stroke="#121416" strokeWidth={9} strokeLinejoin="round" />
              <circle cx={450} cy={1058} r={78} fill="#ffffff" stroke="#121416" strokeWidth={9} />
              <RibbonBow x={640} y={1060} r={-84 + 4 * pull} s={3.9 + 0.7 * c01(pull)} sway={0.4 * Math.sin(t * 4) * (1 - c01(pull))} />
            </g>
            {arm([360, 1980], L, 0)}{arm([920, 1980], R, 1)}
          </g></Lit10>
        </g>
      </Dof>
      <MotivatedLight id="mrk" x={260} y={420} color={SUN10} core={0.01} pool={900} intensity={0.5 + 0.05 * Math.sin(t * 3)} /><Vignette id="mrv" v={0.35} />
    </Hand></Svg>
  );
};
/* ---------- shot pieces ---------- */
const Lying: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const cam0: Cam = { ...C_LIE, s: 2.2, cx: 590 }, cam = lc(cam0, { ...C_LIE, s: 2.5, cx: 625 }, io(t / 3));
  const nuz = 6 * Math.max(0, Math.sin(Math.PI * c01((t - 0.6) / 0.9))) + 3 * Math.max(0, Math.sin(Math.PI * c01((t - 1.9) / 0.7)));
  const fl = 14 * Math.sin(t * 2.6) + 6 * Math.sin(t * 5.1);
  const hisBlink = t > 1.55 && t < 1.68;
  return (
    <g>
      <Dof id="ml" s={1.5}><SideCam {...cam}><SetGarden f={f} id="mlg" /></SideCam></Dof>
      <SideCam {...cam}>
        <LieShadow id="mla" x={LX} y={LY} /><LieShadow id="mlb" x={LX - 70} y={LY - 60} o={0.25} />
        <Breathe t={t} y={LY} seed={0.4}><Lit10 id="mlw" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}><SheLies x={LX + 10} y={LY - 26} tilt={18 + nuz} sway={0.25 * Math.sin(t * 1.7)} armF={[[-34, -360], [-50 + 4 * Math.sin(t * 2.6), -392]]} /></Lit10></Breathe>
        <Breathe t={t} y={LY}><Lit10 id="mlm" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}><HeLies x={LX} y={LY} tilt={-28 + 0.6 * nuz} eye={hisBlink ? "shut" : "soft"} /></Lit10></Breathe>
        <Flower x={LX + 340 + 2 * Math.sin(t * 2.6)} y={LY - 90} r={-35 + fl} s={1} />
      </SideCam>
      <Fore cam={cam} ref0={cam0} k={1.2}><GrassFore f={f} /></Fore>
      <SunGlow id="ml" c={cam} /><Vignette id="mlv" v={0.32} />
    </g>
  );
};
const LEAN_LEGS = { F: [[-110, -250], [-220, -214]], B: [[-90, -240], [-200, -208]], off: 0 };
const Leaning: React.FC<{ f: number; t: number }> = ({ f, t }) => {      // t = seconds into shot 5
  const k = spr(t - 0.15, 1.1), kl = spr(t - 0.38, 1.1);                // body, then the hair a beat later
  const cam0: Cam = { ...C_OTS, s: 4.0 }, cam = lc(cam0, { ...C_OTS, s: 4.35, cx: C_OTS.cx + 8 }, io(t / 2.8));
  const stroke = 5 * Math.sin(t * 2.2);                                  // her hand moves on his chest
  return (
    <g>
      <Dof id="mo" s={4}><SideCam {...cam}><SetGarden f={f} id="mog" /></SideCam></Dof>
      <SideCam {...cam}><Lit10 id="mow" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}>
        <Person10 x={587} y={1779} {...herProps} lean={42 + 8 * k} tilt={32 + 8 * k} drape={-70 - 22 * kl} sway={0.5 * (k - kl) * 6 + 0.15 * Math.sin(t * 1.6)} eye="soft" mouth={t > 0.9 ? "grin" : "smile"}
          legsCustom={LEAN_LEGS as never} armF={[[44, -236], [66 + stroke, -178]]} armB={[[-12, -292], [-30, -214]]} />
      </Lit10></SideCam>
      <Dof id="mof" s={3}><SideCam {...cam}><Breathe t={t} y={LY}><Lit10 id="mom" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}><HeLies x={LX} y={LY} tilt={-10 - 4 * k} mouth={t > 1.2 ? "grin" : "smile"} /></Lit10></Breathe></SideCam></Dof>
      <Fore cam={cam} ref0={cam0} k={1.3}><GrassFore f={f} o={0.7} /></Fore>
      <SunGlow id="mo" c={cam} k={1.1} /><Vignette id="mov" v={0.32} />
    </g>
  );
};
const NightOts: React.FC<{ f: number; t: number }> = ({ f, t }) => {     // shot 6: exactly the last frame of shot 5, at night
  const cam = { ...C_OTS, s: 4.35 + 0.05 * io(t / 2.5), cx: C_OTS.cx + 8 };
  const shut = t > 1.35 && t < 1.62;                                     // one slow blink: he is alive
  return (
    <g>
      <Dof id="mn" s={4}><SideCam {...cam}><SetField f={f} id="mnf" /></SideCam></Dof>
      <Dof id="mnh" s={3}><SideCam {...cam}><Breathe t={t} y={LY} k={0.6}><Lit10 id="mnm" dir={[1, -0.4]} {...NIGHT} u={1 / cam.s} shadeO={0.55} bloom={0.2}><HeLies x={LX} y={LY} look={HERO10N} tilt={-14} mouth="flat" eye={shut ? "shut" : "open"} dirt={1} mud={1} /></Lit10></Breathe></SideCam></Dof>
      <FireGlow id="mn" c={cam} k={0.85 + 0.12 * Math.sin(t * 7) + 0.06 * Math.sin(t * 17)} /><FieldLight10 f={f} /><MudFore f={f} o={0.5} />
    </g>
  );
};
const NightFace: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const cam = { ...C_FACE, s: C_FACE.s + 0.12 * io(t / 1.5) };
  return (
    <g>
      <Dof id="mfc" s={6}><SideCam {...cam}><SetField f={f} id="mfcf" /></SideCam></Dof>
      <SideCam {...cam}><Breathe t={t} y={LY} k={0.6}><Lit10 id="mfcm" dir={[1, -0.4]} {...NIGHT} u={1 / cam.s} shadeO={0.55} bloom={0.2}><HeLies x={LX} y={LY} look={HERO10N} tilt={-14 + 3 * sm(t / 1.2)} mouth="flat" eye="open" dirt={1} mud={1} brow={0.4 + 0.3 * sm(t / 1.2)} /></Lit10></Breathe></SideCam>
      <FireGlow id="mfc" c={cam} k={0.7 + 0.1 * Math.sin(t * 7)} /><FieldLight10 f={f} /><MudFore f={f} o={0.5} />
    </g>
  );
};
const FALLEN: [number, number, number, boolean][] = [[-260, 1820, 1, false], [760, 1770, 1.05, true], [880, 2080, 1.15, false], [-60, 2130, 1.2, true]];
const Pull: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, k = io((t - 0.3) / 5.6);
  const rise = Math.sin(Math.PI * c01((t - 0.3) / 5.6)) * 60;            // the crane lifts a little above the straight path
  const cam: Cam = { ...lc(C_LIE, C_WIDE, k), cy: lerp(C_LIE.cy, C_WIDE.cy, k) - rise }, fade = sm((t - 5.5) / 1.1);
  return (
    <Svg><Hand t={t} a={3 + 3 * k} seed={3}>
      <SideCam {...cam}><SetField f={f} id="mp" />
        {FALLEN.map(([x, y, s, fl], i) => (
          <g key={i} transform={fl ? `translate(${2 * x + 490 * s} 0) scale(-1 1)` : undefined}>
            <LieShadow id={`mps${i}`} x={x} y={y} len={490 * s} o={0.5} />
            <Lit10 id={`mpd${i}`} dir={[1, -0.4]} {...NIGHT} u={1} shadeO={0.5} bloom={0}><HeLies x={x} y={y} s={s} look={SOLDIER10} ribbon={false} mouth="flat" eye="shut" /></Lit10>
            <HelmetDown x={x + 560 * s} y={y + 10} r={20} s={s} />
          </g>))}
        <LieShadow id="mpa" x={LX} y={LY} o={0.5} /><BloodPool x={LX + 320} y={LY + 4} k={1} w={110} />
        <Lit10 id="mpm" dir={[1, -0.4]} {...NIGHT} u={1 / cam.s} shadeO={0.5} bloom={0.25}><HeLies x={LX} y={LY} look={HERO10DEAD} tilt={-14} mouth="flat" eye="open" mud={1} holdM={<ChestWound k={1} />} /></Lit10>
        <HelmetDown x={LX + 120} y={LY + 30} r={-12} s={1} />
      </SideCam>
      <Fore cam={cam} ref0={C_LIE} k={0.5}><MudFore f={f} o={0.6 * (1 - k)} /></Fore>
      <FireGlow id="mp" c={cam} k={1 + 0.15 * Math.sin(t * 5) + 0.05 * Math.sin(t * 13)} /><FieldLight10 f={f} />
      <NightPremium id="mpp" f={f} t={t} ground={scr(cam, [0, LY])[1]} />
    </Hand><rect width={W} height={H} fill="#000" opacity={fade} /></Svg>
  );
};


/* ================= GARDEN v3 (owner 2026-12-23: simple, natural): RUN 0-4 s · SPIN through his eyes 4-9 s · LIE 9-13 s ================= */
const RUN_E = 0.38, RUN_V = 340, RY = 1700;
/** A · hand in hand across the meadow, she leads; the camera tracks them a little late */
const RunShot: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const st = runStride(RUN_E), base = -260 + RUN_V * t;
  const hisX = base, herX = base + 215;
  const rh = runCycle((RUN_V * t) / st, RUN_E), rw = runCycle((RUN_V * t) / st + 0.5, RUN_E);
  const join: P = [base + 108, RY - 300 + 6 * Math.sin(t * 9)];
  const him = { x: hisX, y: RY, s: 1, flip: false, lean: rh.lean };
  const her = { x: herX, y: RY, s: 1, flip: false, lean: rw.lean };
  const camX = base + 60 - 30 * Math.sin(t * 0.8), cam0: Cam = { s: 1.45, cx: -200, cy: 1480 }, cam: Cam = { s: 1.45, cx: camX, cy: 1480 };
  const skirt = 10 * Math.sin(t * 9);
  return (
    <g>
      <SideCam {...cam}><SetGarden f={f} id="gr" />
        <ellipse cx={hisX + 24} cy={RY + 6} rx={92} ry={15} fill="#2a1a0e" opacity={0.32} /><ellipse cx={herX + 24} cy={RY + 6} rx={88} ry={15} fill="#2a1a0e" opacity={0.32} />
        <Lit10 id="grm" dir={[-0.5, -1]} {...SUNSET} u={1 / cam.s}><Person10 x={hisX} y={RY} look={HERO10} eye="shut" happy mouth="smile" lean={rh.lean} tilt={-6} footRoll legsCustom={rh.legs as never} armF={reach(him, join, 1)} armB={rh.armB} /></Lit10>
        <Lit10 id="grw" dir={[-0.5, -1]} {...SUNSET} u={1 / cam.s}><g>
          <Person10 x={herX} y={RY} {...herProps} sway={0.8 + 0.4 * Math.sin(t * 9)} drape={22 + 5 * Math.sin(t * 9)} eye="shut" happy mouth="smile" lean={rw.lean} tilt={-10} footRoll legsCustom={rw.legs as never} armB={reach(her, join, -1)} armF={rw.armF} />
          <g transform={`translate(${herX} ${RY + ((rw.legs as { off?: number }).off ?? 0)}) rotate(${rw.lean} 0 -214)`}><path d={`M-24,-240 L22,-240 Q40,-150 ${40 + skirt},-62 Q0,-52 ${-60 + skirt},-64 Q-46,-150 -24,-240 Z`} fill={SKIRT10} stroke="#121416" strokeWidth={3.2} strokeLinejoin="round" opacity={0.95} /></g>
        </g></Lit10>
        <circle cx={join[0]} cy={join[1]} r={12} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />
      </SideCam>
      <Fore cam={cam} ref0={cam0} k={0.6}><g transform={`translate(${((cam.cx - cam0.cx) * cam.s * 0.6) % 1080} 0)`}><GrassFore f={f} o={0.55} /><g transform="translate(-1080 0)"><GrassFore f={f} o={0.55} /></g></g></Fore>
      <SunGlow id="gr" c={cam} k={1.1} /><Vignette id="grv" v={0.3} />
      {t < 3 && <g opacity={sm(t / 0.4) * (1 - sm((t - 2.6) / 0.4))}><Caption id="grc" text="Everything was perfect." /></g>}
    </g>
  );
};
/** her, seen straight on from his eyes, drawn in the cast's own units (head r 46) and scaled up */
const HerFront: React.FC<{ wind: number; t: number }> = ({ wind, t }) => {
  const w = wind, INK = "#121416";
  return (
    <g>
      {/* long hair behind, blown to one side by the spin */}
      <path d={`M-40,-30 C-56,20 ${-60 + 30 * w},90 ${-50 + 60 * w},150 Q${-38 + 60 * w},140 ${-30 + 58 * w},154 Q${-20 + 56 * w},140 ${-14 + 52 * w},150 C-20,90 -24,40 -20,0 Z`} fill={HAIR10} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M40,-30 C56,20 ${60 + 40 * w},80 ${54 + 80 * w},136 Q${44 + 78 * w},128 ${36 + 76 * w},142 Q${28 + 72 * w},128 ${18 + 70 * w},136 C22,90 24,40 20,0 Z`} fill={HAIR10} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* body: blouse, arms down to his hands */}
      <path d={`M-28,136 L28,136 Q${52 + 22 * w},210 ${64 + 34 * w},${280 - 12 * w} Q${4 + 14 * w},${292} ${-58 + 18 * w},${280 + 8 * w} Q-50,210 -28,136 Z`} fill={SKIRT10} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M-26,44 L26,44 Q30,100 27,150 L-27,150 Q-30,100 -26,44 Z" fill={HER10.top} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      {[-1, 1].map((k) => <g key={k}><polyline points={`${k * 22},56 ${k * 46},100 ${k * 62},146`} stroke={INK} strokeWidth={20.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /><polyline points={`${k * 22},56 ${k * 46},100 ${k * 62},146`} stroke={HER10.top} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
      <circle cx={0} cy={0} r={46} fill={HER10.skin} stroke={INK} strokeWidth={4.8} />
      {/* side-swept fringe, blown a little */}
      <path d={`M-46,-4 C-52,-42 -22,-56 2,-55 C30,-54 52,-38 ${47 + 3 * w},-2 C40,-20 30,-29 16,-30 C6,-21 -10,-20 -22,-26 C-32,-19 -40,-12 -46,-4 Z`} fill={HAIR10} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <g stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round"><path d="M-23,4 q8,-9 16,0" /><path d="M7,4 q8,-9 16,0" /></g>
      <ellipse cx={-25} cy={15} rx={7} ry={4} fill="#f08f9f" opacity={0.55} /><ellipse cx={25} cy={15} rx={7} ry={4} fill="#f08f9f" opacity={0.55} />
      <path d={`M-12,17 Q0,${27 + 0.6 * Math.sin(t * 8)} 12,17`} stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** B · the spin through his eyes: his hands hold hers, she laughs, the meadow whips round behind her */
const SpinPov: React.FC<{ f: number; t: number }> = ({ f, t }) => {      // t = seconds into the shot (0..5)
  const vel = Math.sin(Math.PI * c01(t / 5)) ** 1.4;                       // 0 -> fast -> 0
  let pan = 0; for (let k = 0; k < 40; k++) { const u = (t * k) / 40; pan += Math.sin(Math.PI * c01(u / 5)) ** 1.4 * (t / 40); }
  const px = (pan * 1900) % 1080, blur = 2 + 26 * vel, roll = 4 * vel * Math.sin(t * 1.3), bob = 14 * Math.sin(t * 5.5) * vel;
  const S = 3.7, hx = 540, hy = 700 + bob;
  const hand = (k: number): P => [hx + k * 62 * S, hy + 146 * S];
  return (
    <g transform={`rotate(${roll} 540 960)`}>
      <defs><filter id="spb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={`${blur} ${blur * 0.08}`} /></filter></defs>
      <g filter="url(#spb)" transform="scale(1.1) translate(-50 -90)">
        <g transform={`translate(${-px} 0)`}><SetGardenBokeh f={f} id="sp1" /></g>
        <g transform={`translate(${1080 - px} 0)`}><SetGardenBokeh f={f} id="sp2" /></g>
      </g>
      <Lit10 id="spw" dir={[-0.5, -1]} {...SUNSET} u={0.25} shadeO={0.3} bloom={0.3}>
        <g transform={`translate(${hx} ${hy}) rotate(${-3 * vel}) scale(${S})`}><HerFront wind={0.3 + 0.9 * vel} t={t} /></g>
      </Lit10>
      {/* his arms, from the bottom of the frame up to her hands */}
      <Lit10 id="spm" dir={[-0.5, -1]} {...SUNSET} u={0.25} shadeO={0.3} bloom={0.3}><g>
        {[-1, 1].map((k) => { const [x, y] = hand(k), a: P = [540 + k * 300, 2080]; return <g key={k}>
          <path d={`M${a[0]},${a[1]} L${x},${y + 40}`} stroke="#121416" strokeWidth={104} strokeLinecap="round" /><path d={`M${a[0]},${a[1]} L${x},${y + 40}`} stroke="#9a9f92" strokeWidth={86} strokeLinecap="round" /><path d={`M${x + (a[0] - x) * 0.16},${y + 40 + (a[1] - y - 40) * 0.16} L${x + (a[0] - x) * 0.19},${y + 40 + (a[1] - y - 40) * 0.19}`} stroke="#7c8178" strokeWidth={88} />
          <circle cx={x} cy={y + 14} r={50} fill="#ffffff" stroke="#121416" strokeWidth={9} />{k === 1 && <RibbonBow x={(x + a[0]) / 2 - 40} y={(y + a[1]) / 2 - 80} r={-62} s={4} />}</g>; })}
      </g></Lit10>
      <MotivatedLight id="spk" x={260 - px * 0.2} y={360} color={SUN10} core={0.01} pool={900} intensity={0.45} /><Vignette id="spv" v={0.34} />
    </g>
  );
};
/** C · they drop into the grass, laughing; the lying shot settles */
const LieDrop: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const drop = 1 - spr(t, 0.55);                                            // bodies fall the last few px and settle
  return <g transform={`translate(0 ${-60 * drop})`}><Lying f={f} t={t + 0.2} /></g>;
};
const Garden: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  // run 0-4 · spin 4-9 · lie (from above) 9-13.3 · HARD CUT 13.3 to the same frame at night · face + tear 16-19 · rise 19-25 · fade to 27
  // owner 2026-12-23: the ending pulls back SIDEWAYS over the battlefield (like the reference), not up from above
  if (t >= 19) return <Pull f={(t - 19) * 30 * 0.85} />;
  return <Svg><Hand t={t} a={t < 4 ? 5 : t < 9 ? 0 : 2.5} seed={5}>{t < 4 ? <RunShot f={f} t={t} /> : t < 9 ? <SpinPov f={f} t={t - 4} /> : t < 13.3 ? <TopGarden f={f} t={t - 9} drop={1 - spr(t - 9, 0.55)} /> : <TopNight f={f} T={t} />}</Hand></Svg>;
};

/* ---------- the tests ---------- */
export const D10M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "garden", frames: 810, el: Garden },
  { id: "spin", frames: 160, el: Spin },
  { id: "ribbon", frames: 105, el: Ribbon },
  { id: "lie", frames: 174, el: ({ f }) => <Svg><Hand t={f / 30} a={4} seed={2}>{f < 90 ? <Lying f={f} t={f / 30} /> : <Leaning f={f} t={(f - 90) / 30} />}</Hand></Svg> },   // 3.0 s + 2.8 s
  { id: "cut", frames: 132, el: ({ f }) => <Svg><Hand t={f / 30} a={f < 30 ? 4 : 2.5} seed={2}>{f < 30 ? <Leaning f={f + 54} t={(f + 54) / 30} /> : f < 102 ? <NightOts f={f} t={(f - 30) / 30} /> : <NightFace f={f} t={(f - 102) / 30} />}</Hand></Svg> },
  { id: "pull", frames: 200, el: Pull },
];
void STAND;
export const Day10Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2; const M = D10M[i]; return <M.el f={f} />; };
