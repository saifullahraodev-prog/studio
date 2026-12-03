// Style test (2026-12-03): character kit v2 + "you are in the battle" camera language, after the owner compared us with a
// Squire Explains video. Four sample stills: varied crowd with depth, first-person at the oar, two-character close-up, marines at the rail.
// Our own look: the round Ship Guy heads stay; variety comes from looks.tsx; depth from blur layers, warm light, haze, dust.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { FACES, IDLE, POSES } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor } from "./templates3";
import { rnd } from "./templates5";
import { Trireme } from "./templates9";
import { greekLook, persianLook, Look } from "./looks";

const Blur: React.FC<{ id: string; sd: number }> = ({ id, sd }) => <defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={sd} /></filter></defs>;
const Golden: React.FC<{ hz: number }> = ({ hz }) => (
  <g>
    <defs>
      <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a9ac2" /><stop offset="0.6" stopColor="#f2c08a" /><stop offset="1" stopColor="#f7dcae" /></linearGradient>
      <radialGradient id="st-sun" cx="0.72" cy="0.38" r="0.5"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.95" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#st-sky)" />
    <rect width={W} height={H} fill="url(#st-sun)" />
    <circle cx={1380} cy={hz - 160} r={70} fill="#fff6dc" opacity={0.9} />
  </g>
);
const Haze: React.FC<{ y: number; o?: number }> = ({ y, o = 0.35 }) => (
  <g>
    <defs><linearGradient id={`hz${y}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7dcae" stopOpacity={0} /><stop offset="0.5" stopColor="#f7dcae" stopOpacity={o} /><stop offset="1" stopColor="#f7dcae" stopOpacity={0} /></linearGradient></defs>
    <rect x={0} y={y - 200} width={W} height={400} fill={`url(#hz${y})`} />
  </g>
);
const Dust: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(rnd(i) * W + t * (0.3 + rnd(i + 3))) % W} cy={rnd(i + 40) * H - Math.sin(t * 0.02 + i) * 20} r={1.5 + rnd(i + 7) * 3} fill="#fff6dc" opacity={0.35 + rnd(i + 9) * 0.4} />)}</g>
);
const Rays: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g opacity={0.18}>{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x} ${y} L ${x - 900 + i * 260} 1080 L ${x - 820 + i * 260} 1080 Z`} fill="#fff6dc" />)}</g>
);
/** a round shield (hoplon) with a painted emblem */
const Hoplon: React.FC<{ x: number; y: number; s: number; c: string; emblem: number }> = ({ x, y, s, c, emblem }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={100} fill="#c98a3a" stroke={INK} strokeWidth={8} />
    <circle r={80} fill={c} stroke={INK} strokeWidth={5} />
    {emblem === 0 && <path d="M-40 30 L 0 -50 L 40 30 Z" fill="#f4f1e6" stroke={INK} strokeWidth={5} />}
    {emblem === 1 && <g><circle r={32} fill="#f4f1e6" stroke={INK} strokeWidth={5} /><circle r={14} fill={INK} /></g>}
    {emblem === 2 && <path d="M-50 0 Q -20 -40 0 0 Q 20 40 50 0" stroke="#f4f1e6" strokeWidth={14} fill="none" strokeLinecap="round" />}
    {emblem === 3 && <path d="M0 -52 L 14 -16 L 52 -16 L 22 8 L 32 46 L 0 24 L -32 46 L -22 8 L -52 -16 L -14 -16 Z" fill="#f4f1e6" stroke={INK} strokeWidth={4} />}
  </g>
);

// 1. the night before / morning on the beach: a crowd where every face is different, in three depth layers
const St1: Tpl = ({ t }) => {
  const looks: Look[] = [greekLook(3), greekLook(11), greekLook(27), greekLook(41), greekLook(58), greekLook(73), greekLook(90)];
  const faces = [FACES.worried, { eyes: "half", brows: "angry", mouth: "flat" }, FACES.talk, FACES.scared, { eyes: "dot", brows: "one", mouth: "smirk" }, FACES.confident, { eyes: "dot", brows: "worried", mouth: "wavy" }] as const;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="b-far" sd={3.5} /><Blur id="b-near" sd={10} />
        <Golden hz={620} />
        <path d="M0 640 Q 500 560 1000 600 Q 1500 560 1920 620 L 1920 700 L 0 700 Z" fill="#c9a87a" opacity={0.7} />
        <rect x={0} y={640} width={W} height={100} fill="#7ab0c8" opacity={0.75} />
        {/* far: beached triremes and a crowd, soft */}
        <g filter="url(#b-far)">
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-100 + i * 700} 700) scale(0.6)`}><Trireme L={900} t={t} water={false} oars={0} /></g>)}
          {Array.from({ length: 22 }).map((_, i) => <Actor key={i} a="talk" t={t + i * 7} x={60 + i * 88} y={800} s={0.2} id={`far${i}`} outfit={i % 3 ? "rower" : "greek"} over={{ look: greekLook(200 + i, { helmet: i % 4 === 0 }), shadow: false }} />)}
        </g>
        <path d="M0 760 L 1920 760 L 1920 1080 L 0 1080 Z" fill="#d8c08a" />
        <Haze y={760} />
        {/* mid: seven different men, sharp */}
        {looks.map((lk, i) => (
          <Actor key={i} a={i === 2 ? "talk" : i === 4 ? "fold" : "watch"} t={t + i * 11} x={200 + i * 250} y={1010 - (i % 2) * 24} s={0.56} id={`mid${i}`} outfit={i % 2 ? "rower" : "greek"}
            over={{ look: lk, face: faces[i] as never, pose: i === 4 ? { ...IDLE, armL: [30, -120], armR: [30, -120] } : i === 3 ? { ...IDLE, armL: [10, -30], armR: [10, -30] } : IDLE }} />
        ))}
        {/* near: out-of-focus shoulders at the frame edges */}
        <g filter="url(#b-near)">
          <Actor a="talk" t={t} x={-60} y={1500} s={1.5} id="nearL" outfit="greek" over={{ look: greekLook(7), face: FACES.confident }} />
          <Actor a="talk" t={t + 5} x={1990} y={1520} s={1.6} id="nearR" outfit="rower" over={{ look: greekLook(19), face: FACES.worried, flip: true }} />
        </g>
        <Rays x={1380} y={460} />
        <Dust t={t} />
      </Svg>
    </AbsoluteFill>
  );
};

// 2. first person at the oar: your hands on the handle, the rower in front of you, light through the oar ports
const BackOf: React.FC<{ x: number; y: number; s: number; hairC: string; lean: number; bald?: boolean }> = ({ x, y, s, hairC, lean, bald }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
    {/* tunic back, arms reaching forward to his oar */}
    <path d="M-70 0 Q -80 -120 -60 -180 Q 0 -200 60 -180 Q 80 -120 70 0 Z" fill="#d8c29a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-8 -170 L -4 -10" stroke="#b8a07a" strokeWidth={8} />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -160 Q ${sd * 110} -120 ${sd * 90} -60`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />)}
    {/* the back of his head */}
    <circle cx={0} cy={-260} r={86} fill="#f6f5f2" stroke={INK} strokeWidth={8} />
    {!bald && <path d="M-88 -250 Q -96 -350 0 -350 Q 96 -350 88 -250 Q 60 -230 40 -236 Q 0 -222 -40 -236 Q -60 -230 -88 -250 Z" fill={hairC} stroke={INK} strokeWidth={7} />}
    {bald && <path d="M-88 -250 Q -84 -200 -60 -186 M88 -250 Q 84 -200 60 -186" stroke={hairC} strokeWidth={16} fill="none" />}
    {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 86} cy={-256} rx={14} ry={22} fill="#f6f5f2" stroke={INK} strokeWidth={6} />)}
  </g>
);
const St2: Tpl = ({ t }) => {
  const beat = Math.sin(t * 0.35);
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="b2-far" sd={4} /><Blur id="b2-near" sd={7} />
        <rect width={W} height={H} fill="#3a2c20" />
        <radialGradient id="st2-glow" cx="0.6" cy="0.4" r="0.6"><stop offset="0" stopColor="#ffcf8a" stopOpacity="0.35" /><stop offset="1" stopColor="#ffcf8a" stopOpacity="0" /></radialGradient>
        <rect width={W} height={H} fill="url(#st2-glow)" />
        {/* hull planks + oar ports with daylight pouring in */}
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={80 + i * 60} x2={W} y2={40 + i * 64} stroke="#3a2c20" strokeWidth={6} />)}
        <g filter="url(#b2-far)">
          {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={1300 + i * 70} y={300 + i * 30} width={40} height={30} rx={6} fill="#fff2c8" /><path d={`M${1320 + i * 70} ${315 + i * 30} L ${700 - i * 60} 1080 L ${800 - i * 60} 1080 Z`} fill="#fff2c8" opacity={0.08} /></g>)}
          {/* rows of rowers further forward, small and soft */}
          {Array.from({ length: 5 }).map((_, i) => <BackOf key={`l${i}`} x={420 - i * 60 + (i % 2) * 20} y={760 - i * 40} s={0.5 - i * 0.06} hairC={["#2a1a14", "#8a5a2a", "#5a3a22", "#b8b0a8", "#3a2a20"][i]} lean={beat * 6} bald={i === 3} />)}
          {Array.from({ length: 4 }).map((_, i) => <BackOf key={`r${i}`} x={1460 + i * 40} y={760 - i * 40} s={0.46 - i * 0.06} hairC={["#5a3a22", "#2a1a14", "#c9a23a", "#3a2a20"][i]} lean={beat * 6} />)}
          <BackOf x={1060} y={560} s={0.35} hairC="#5a3a22" lean={beat * 6} />
          <BackOf x={820} y={600} s={0.4} hairC="#2a1a14" lean={beat * 6} />
          {/* the flute player at the far end */}
          <Actor a="talk" t={t} x={1500} y={560} s={0.22} id="flt" outfit="greek" over={{ look: greekLook(5), face: { eyes: "closed", brows: "up", mouth: "o" }, blink: true }} />
        </g>
        {/* the rower right in front of you */}
        <BackOf x={900} y={1000} s={1.1} hairC="#8a5a2a" lean={beat * 8} />
        {/* your oar: the handle across the bottom, the loom going out through the port */}
        <path d={`M${-60} ${930 + beat * 20} L ${1980} ${860 + beat * 20}`} stroke="#a8784a" strokeWidth={70} strokeLinecap="round" />
        <path d={`M${-60} ${930 + beat * 20} L ${1980} ${860 + beat * 20}`} stroke={INK} strokeWidth={6} opacity={0.4} />
        {/* your hands gripping it */}
        <g filter="url(#b2-near)" opacity={0.25}><rect x={0} y={0} width={W} height={120} fill="#000" /></g>
        {[620, 1180].map((x, i) => <g key={i} transform={`translate(${x} ${918 + beat * 20 - (x - 620) * 0.034}) rotate(${-2})`}>
          <path d={`M${i === 0 ? -260 : 260} 220 Q ${i === 0 ? -120 : 120} 120 ${i === 0 ? -40 : 40} 20`} stroke="#d8c29a" strokeWidth={90} fill="none" strokeLinecap="round" />
          <path d={`M${i === 0 ? -260 : 260} 220 Q ${i === 0 ? -120 : 120} 120 ${i === 0 ? -40 : 40} 20`} stroke={INK} strokeWidth={6} fill="none" opacity={0.5} />
          <ellipse cx={0} cy={0} rx={70} ry={52} fill="#fff" stroke={INK} strokeWidth={8} />
          {[-36, -12, 12, 36].map((fx) => <path key={fx} d={`M${fx} -40 Q ${fx + 4} -4 ${fx} 30`} stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />)}
        </g>)}
        <Dust t={t} n={30} />
        <rect width={W} height={H} fill="none" stroke="#000" strokeWidth={160} opacity={0.35} />
      </Svg>
    </AbsoluteFill>
  );
};

// 3. close two-shot: a young first-timer and an old veteran, the deck behind them out of focus
const St3: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="b3" sd={9} />
      <Golden hz={700} />
      <g filter="url(#b3)">
        <rect x={0} y={620} width={W} height={460} fill="#3a83ad" />
        <g transform="translate(-200 760) scale(1.4)"><Trireme L={1600} t={t} water={false} oars={0} /></g>
        {Array.from({ length: 6 }).map((_, i) => <Actor key={i} a="talk" t={t + i * 9} x={200 + i * 320} y={760} s={0.42} id={`bg3${i}`} outfit="rower" over={{ look: greekLook(300 + i), shadow: false }} />)}
      </g>
      <Haze y={640} o={0.25} />
      <Actor a="worried" t={t} x={600} y={1430} s={1.55} id="young" outfit="rower"
        over={{ look: { hair: "bowl", hairC: "#8a5a2a", freckles: true, ears: true }, face: { eyes: "wide", brows: "worried", mouth: "wavy", lookX: 0.6 } }} />
      <Actor a="talk" t={t} x={1320} y={1430} s={1.6} id="vet" outfit="greek" w={w}
        over={{ look: { hair: "receding", hairC: "#b8b0a8", beard: "full", beardC: "#b8b0a8", stache: "thick", age: 2, scar: true, brows: "thick" }, face: { eyes: "half", brows: "one", mouth: "smile", lookX: -0.6 }, flip: true }} />
      <Dust t={t} n={25} />
    </Svg>
  </AbsoluteFill>
);

// 4. marines at the rail: different helmets and shield emblems; the tall Persian line soft in the distance
const St4: Tpl = ({ t }) => {
  const shieldC = ["#b8432f", "#2f6fb0", "#2a2420", "#4f8a5b"];
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="b4-far" sd={5} /><Blur id="b4-near" sd={9} />
        <Golden hz={560} />
        <rect x={0} y={560} width={W} height={520} fill="#3a83ad" />
        <g filter="url(#b4-far)">
          {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${200 + i * 300} ${600 + (i % 2) * 20}) scale(-0.42 0.42)`}><Trireme L={900} t={t} side="pe" tall water={false} oars={0} /></g>)}
          {Array.from({ length: 6 }).map((_, i) => <Actor key={i} a="watch" t={t + i * 5} x={180 + i * 300} y={590} s={0.13} id={`pe${i}`} outfit="king" over={{ look: persianLook(i), hat: { dx: 0, dy: -40000, rot: 0 }, shadow: false }} />)}
        </g>
        <Haze y={600} o={0.3} />
        {/* the deck rail */}
        <rect x={0} y={930} width={W} height={150} fill="#2a2420" />
        <rect x={0} y={900} width={W} height={36} fill="#5a4030" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Actor a="watch" t={t + i * 13} x={420 + i * 360} y={1060} s={0.68} id={`mar${i}`} outfit="greek"
              over={{ look: greekLook(500 + i * 7, { helmet: true }), face: [FACES.confident, { eyes: "dot", brows: "angry", mouth: "teeth" }, FACES.worried, { eyes: "half", brows: "angry", mouth: "flat" }][i] as never, pose: IDLE }} />
            <Hoplon x={420 + i * 360 + 70} y={890} s={0.95} c={shieldC[i]} emblem={i} />
            <line x1={420 + i * 360 - 80} y1={1000} x2={420 + i * 360 - 60} y2={440} stroke="#6a4a2a" strokeWidth={10} />
            <path d={`M${420 + i * 360 - 66} 440 l 6 -40 l 8 40 Z`} fill="#c9cfd5" stroke={INK} strokeWidth={4} />
          </g>
        ))}
        {/* over-the-shoulder: a blurred helmet and crest in the near left corner */}
        <g filter="url(#b4-near)"><Actor a="watch" t={t} x={40} y={1700} s={1.9} id="ots" outfit="greek" over={{ look: greekLook(77, { helmet: true }), flip: true }} /></g>
        <Rays x={1380} y={400} />
        <Dust t={t} n={30} />
      </Svg>
    </AbsoluteFill>
  );
};

export const STYLETEST: Record<string, Tpl> = { st1: St1, st2: St2, st3: St3, st4: St4 };
export const _ust = [POSES];
