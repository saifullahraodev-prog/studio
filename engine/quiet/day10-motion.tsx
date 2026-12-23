// Day 10 ("LAST THOUGHT") motion tests, 60 fps (frame numbers below in 30-fps author units, t in seconds):
//   spin   the couple turns hand in hand around their joined hands (depth: far one smaller, higher, drawn first)
//   ribbon her hands pull the bow tight on his wrist
//   lie    shot 4 (slow push-in, breathing) then shot 5 (she leans closer over him)
//   cut    the last second of shot 5, HARD CUT to the same frame at night, then his face
//   pull   the camera rises from the lying frame to the wide over the fallen, then fades to black
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Vignette } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { camEase } from "./motion";
import { reach } from "./day08-motion";
import { SetGarden, SetGardenBokeh, SetField, SideCam, FieldLight10, MudFore, GrassFore, SUN10 } from "./day10-sets";
import { RibbonBow, ChestWound, BloodPool, HelmetDown, Flower } from "./day10-props";
import { Person10, HeLies, SheLies, HER10, HERO10, HERO10N, SOLDIER10 } from "./day10-cast";
import { Lit10, LieShadow, Dof, SunGlow, FireGlow, LX, LY, C_LIE, C_FACE, C_OTS, C_SPIN, C_WIDE, SUNSET, NIGHT, herProps } from "./day10-keys";

type P = [number, number]; type Cam = { s: number; cx: number; cy: number };
const c01 = (v: number) => Math.max(0, Math.min(1, v)), sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lc = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
/** chest rising: the lying body swells a hair, pivoting on the ground line */
const Breathe: React.FC<{ t: number; y: number; seed?: number; k?: number; children: React.ReactNode }> = ({ t, y, seed = 0, k = 1, children }) => {
  const b = 0.5 - 0.5 * Math.cos((t / 3.6 + seed) * Math.PI * 2);
  return <g transform={`translate(0 ${y}) scale(1 ${1 + 0.012 * k * b}) translate(0 ${-y})`}>{children}</g>;
};
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">{children}</svg></AbsoluteFill>;

/* ---------- 1 · the spin ---------- */
const Spin: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, th = Math.PI * 2 * (0.25 + t / 3.2) + 0.6 * Math.sin(t * 0.9) * 0.1;   // one turn in ~3.2 s
  const cx = 410, R = 112, cam: Cam = { s: C_SPIN.s + 0.05 * t, cx: C_SPIN.cx + 28 * Math.sin(t * 0.7), cy: C_SPIN.cy };
  const who = [{ k: -1, her: false }, { k: 1, her: true }].map((p) => {
    const x = cx + p.k * R * Math.cos(th), d = p.k * Math.sin(th), s = 1 - 0.07 * d, y = 1660 - 26 * d;
    return { ...p, x, d, s, y, flip: x > cx };
  });
  const hand: P = [cx + 4 * Math.cos(th * 2), 1660 - 318];
  const fig = (w: (typeof who)[0]) => {
    const body = { x: w.x, y: w.y, s: w.s, flip: w.flip, lean: -7 };
    const arm = reach(body, hand, 1);
    return w.her
      ? <Person10 x={w.x} y={w.y} s={w.s} flip={w.flip} {...herProps} sway={1.2 + 0.3 * Math.sin(t * 5)} drape={-34} eye="shut" happy mouth="grin" lean={-7} tilt={-10} armF={arm} />
      : <Person10 x={w.x} y={w.y} s={w.s} flip={w.flip} look={HERO10} eye="shut" happy mouth="grin" lean={-7} tilt={-8} armF={arm} />;
  };
  return (
    <Svg>
      <SideCam {...cam}><SetGarden f={f} id="ms" />
        {who.map((w, i) => <ellipse key={i} cx={w.x + 40} cy={w.y + 40} rx={120 * w.s} ry={24} fill="#2a1a0e" opacity={0.3} />)}
        {[...who].sort((a, b) => b.d - a.d).map((w) => <Lit10 key={w.her ? "w" : "m"} id={`ms${w.her ? "w" : "m"}`} dir={[w.flip ? 0.4 : -0.4, -1]} {...SUNSET} u={1 / cam.s}>{fig(w)}</Lit10>)}
      </SideCam>
      <SunGlow id="ms" c={cam} k={1.1} /><Vignette id="msv" v={0.3} />
    </Svg>
  );
};
/* ---------- 2 · the ribbon ---------- */
const Ribbon: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, pull = sm((t - 0.3) / 0.7) - 0.25 * sm((t - 1.0) / 0.5), z = 1 + 0.02 * t;
  const hands: [P, P][] = [[[360, 1980], [566 - 60 * pull, 1180 + 30 * pull]], [[920, 1980], [736 + 60 * pull, 1186 + 30 * pull]]];
  return (
    <Svg>
      <SetGardenBokeh f={f} id="mr" />
      <g transform={`translate(540 1060) scale(${z}) translate(-540 -1060)`}>
        <Lit10 id="mrr" dir={[-0.6, -1]} {...SUNSET} u={0.4}><g>
          <path d="M1200,1010 L560,1000 Q500,1000 500,1060 Q500,1120 560,1120 L1200,1140 Z" fill="#ffffff" stroke="#121416" strokeWidth={9} strokeLinejoin="round" />
          <path d="M1200,996 L900,1002 Q884,1074 900,1142 L1200,1150 Z" fill="#e3e6e8" stroke="#121416" strokeWidth={9} strokeLinejoin="round" />
          <circle cx={450} cy={1058} r={78} fill="#ffffff" stroke="#121416" strokeWidth={9} />
          <RibbonBow x={640} y={1060} r={-84} s={4.1 + 0.5 * pull} />
          {hands.map(([a, b], k) => <g key={k}>
            <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke="#121416" strokeWidth={122} strokeLinecap="round" /><path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke={HER10.top} strokeWidth={104} strokeLinecap="round" />
            <circle cx={b[0]} cy={b[1] - 20} r={60} fill={HER10.skin} stroke="#121416" strokeWidth={9} /></g>)}
        </g></Lit10>
      </g>
      <MotivatedLight id="mrk" x={260} y={420} color={SUN10} core={0.01} pool={900} intensity={0.5 + 0.05 * Math.sin(t * 3)} /><Vignette id="mrv" v={0.35} />
    </Svg>
  );
};
/* ---------- shot pieces, by time ---------- */
const Lying: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const cam = lc(C_LIE, { ...C_LIE, s: 2.5, cx: 620 }, camEase(c01(t / 2.5)));
  return (
    <g>
      <Dof id="ml" s={1.5}><SideCam {...cam}><SetGarden f={f} id="mlg" /></SideCam></Dof>
      <SideCam {...cam}>
        <LieShadow id="mla" x={LX} y={LY} /><LieShadow id="mlb" x={LX - 70} y={LY - 60} o={0.25} />
        <Breathe t={t} y={LY} seed={0.4}><Lit10 id="mlw" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}><SheLies x={LX + 10} y={LY - 26} /></Lit10></Breathe>
        <Breathe t={t} y={LY}><Lit10 id="mlm" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}><HeLies x={LX} y={LY} tilt={-28} /></Lit10></Breathe>
        <Flower x={LX + 340} y={LY - 90} r={-35 + 3 * Math.sin(t * 2)} s={1} />
      </SideCam>
      <SunGlow id="ml" c={cam} /><GrassFore f={f} /><Vignette id="mlv" v={0.32} />
    </g>
  );
};
const Leaning: React.FC<{ f: number; t: number }> = ({ f, t }) => {      // t = seconds into shot 5
  const k = sm(t / 2.2), cam = lc({ ...C_OTS, s: 4.0 }, { ...C_OTS, s: 4.35 }, camEase(c01(t / 2.8)));
  return (
    <g>
      <Dof id="mo" s={4}><SideCam {...cam}><SetGarden f={f} id="mog" /></SideCam></Dof>
      <SideCam {...cam}><Lit10 id="mow" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}>
        <Person10 x={587} y={1779} {...herProps} lean={44 + 6 * k} tilt={34 + 6 * k} drape={-80 - 12 * k} sway={0.3 * Math.sin(t * 2.4)} eye="soft" mouth={k > 0.4 ? "grin" : "smile"}
          legsCustom={{ F: [[-110, -250], [-220, -214]], B: [[-90, -240], [-200, -208]], off: 0 } as never} armF={[[44, -236], [66, -178]]} armB={[[-12, -292], [-30, -214]]} />
      </Lit10></SideCam>
      <Dof id="mof" s={3}><SideCam {...cam}><Breathe t={t} y={LY}><Lit10 id="mom" dir={[-1, -0.6]} {...SUNSET} u={1 / cam.s}><HeLies x={LX} y={LY} tilt={-10} mouth={k > 0.6 ? "grin" : "smile"} /></Lit10></Breathe></SideCam></Dof>
      <SunGlow id="mo" c={cam} k={1.1} /><GrassFore f={f} o={0.7} /><Vignette id="mov" v={0.32} />
    </g>
  );
};
const NightOts: React.FC<{ f: number; t: number }> = ({ f, t }) => {     // shot 6: exactly the last frame of shot 5, at night
  const cam = { ...C_OTS, s: 4.35 + 0.04 * t };
  const shut = t > 1.4 && t < 1.55;                                      // one slow blink: he is alive
  return (
    <g>
      <Dof id="mn" s={4}><SideCam {...cam}><SetField f={f} id="mnf" /></SideCam></Dof>
      <Dof id="mnh" s={3}><SideCam {...cam}><Breathe t={t} y={LY} k={0.5}><Lit10 id="mnm" dir={[1, -0.4]} {...NIGHT} u={1 / cam.s} shadeO={0.55} bloom={0.2}><HeLies x={LX} y={LY} look={HERO10N} tilt={-10} mouth="flat" eye={shut ? "shut" : "open"} dirt={1} mud={1} /></Lit10></Breathe></SideCam></Dof>
      <FireGlow id="mn" c={cam} k={0.9 + 0.1 * Math.sin(t * 7)} /><FieldLight10 f={f} /><MudFore f={f} o={0.5} />
    </g>
  );
};
const NightFace: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const cam = { ...C_FACE, s: C_FACE.s + 0.08 * t };
  return (
    <g>
      <Dof id="mfc" s={6}><SideCam {...cam}><SetField f={f} id="mfcf" /></SideCam></Dof>
      <SideCam {...cam}><Lit10 id="mfcm" dir={[1, -0.4]} {...NIGHT} u={1 / cam.s} shadeO={0.55} bloom={0.2}><HeLies x={LX} y={LY} look={HERO10N} tilt={-14} mouth="flat" eye="open" dirt={1} mud={1} brow={0.4} /></Lit10></SideCam>
      <FireGlow id="mfc" c={cam} k={0.7} /><FieldLight10 f={f} /><MudFore f={f} o={0.5} />
    </g>
  );
};
const FALLEN: [number, number, number, boolean][] = [[-260, 1820, 1, false], [760, 1770, 1.05, true], [880, 2080, 1.15, false], [-60, 2130, 1.2, true]];
const Pull: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, cam = lc(C_LIE, C_WIDE, camEase(c01((t - 0.4) / 5.4))), fade = c01((t - 5.4) / 1.1);
  return (
    <Svg>
      <SideCam {...cam}><SetField f={f} id="mp" />
        {FALLEN.map(([x, y, s, fl], i) => (
          <g key={i} transform={fl ? `translate(${2 * x + 490 * s} 0) scale(-1 1)` : undefined}>
            <LieShadow id={`mps${i}`} x={x} y={y} len={490 * s} o={0.5} />
            <Lit10 id={`mpd${i}`} dir={[1, -0.4]} {...NIGHT} u={1} shadeO={0.5} bloom={0}><HeLies x={x} y={y} s={s} look={SOLDIER10} ribbon={false} mouth="flat" eye="shut" /></Lit10>
            <HelmetDown x={x + 560 * s} y={y + 10} r={20} s={s} />
          </g>))}
        <LieShadow id="mpa" x={LX} y={LY} o={0.5} /><BloodPool x={LX + 320} y={LY + 4} k={1} w={110} />
        <Breathe t={t} y={LY} k={0.4}><Lit10 id="mpm" dir={[1, -0.4]} {...NIGHT} u={1 / cam.s} shadeO={0.5} bloom={0.25}><HeLies x={LX} y={LY} look={HERO10N} tilt={-14} mouth="flat" eye="open" mud={1} holdM={<ChestWound k={1} />} /></Lit10></Breathe>
        <HelmetDown x={LX + 120} y={LY + 30} r={-12} s={1} />
      </SideCam>
      <FireGlow id="mp" c={cam} k={1 + 0.15 * Math.sin(t * 5)} /><FieldLight10 f={f} />
      <rect width={W} height={H} fill="#000" opacity={fade} />
    </Svg>
  );
};

/* ---------- the tests ---------- */
export const D10M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "spin", frames: 200, el: Spin },
  { id: "ribbon", frames: 100, el: Ribbon },
  { id: "lie", frames: 160, el: ({ f }) => <Svg>{f < 75 ? <Lying f={f} t={f / 30} /> : <Leaning f={f} t={(f - 75) / 30} />}</Svg> },   // 2.5 s + 2.8 s
  { id: "cut", frames: 130, el: ({ f }) => <Svg>{f < 30 ? <Leaning f={f + 55} t={(f + 54) / 30} /> : f < 105 ? <NightOts f={f} t={(f - 30) / 30} /> : <NightFace f={f} t={(f - 105) / 30} />}</Svg> },
  { id: "pull", frames: 200, el: Pull },
];
export const Day10Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2; const M = D10M[i]; return <M.el f={f} />; };
