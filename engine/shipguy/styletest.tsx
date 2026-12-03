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
      <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9bdd0" /><stop offset="0.6" stopColor="#f0cf9e" /><stop offset="1" stopColor="#f7dcae" /></linearGradient>
      <radialGradient id="st-sun" cx="0.72" cy="0.38" r="0.45"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.7" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></radialGradient>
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
  <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(rnd(i) * W + t * (0.3 + rnd(i + 3))) % W} cy={rnd(i + 40) * H - Math.sin(t * 0.02 + i) * 20} r={1.5 + rnd(i + 7) * 3} fill="#fff6dc" opacity={0.2 + rnd(i + 9) * 0.3} />)}</g>
);
const Rays: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g opacity={0.07}>{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x} ${y} L ${x - 900 + i * 260} 1080 L ${x - 820 + i * 260} 1080 Z`} fill="#fff6dc" />)}</g>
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

// 1. on the beach before the battle: a packed crowd, every face different, people doing things, three depth layers
const St1: Tpl = ({ t }) => {
  const acts: [number, number, number, string, Partial<{ flip: boolean; prop: "mug" | "radio"; pose: typeof IDLE; face: object }>][] = [
    // x, y, scale, act, extras
    [150, 1010, 0.62, "talk", { flip: false, face: FACES.talk }],
    [330, 990, 0.58, "watch", { flip: true, face: { eyes: "half", brows: "one", mouth: "smirk" } }],
    [520, 1040, 0.66, "relax", { prop: "mug", face: FACES.satisfied }],
    [700, 980, 0.54, "worried", { face: FACES.scared }],
    [860, 1030, 0.64, "fold", { face: { eyes: "half", brows: "angry", mouth: "flat" } }],
    [1040, 990, 0.56, "talk", { flip: true, face: FACES.happy }],
    [1220, 1050, 0.68, "point", { face: { eyes: "dot", brows: "up", mouth: "o" } }],
    [1400, 985, 0.55, "watch", { face: { eyes: "dot", brows: "worried", mouth: "wavy" } }],
    [1560, 1020, 0.62, "talk", { flip: true, face: FACES.confident }],
    [1740, 1000, 0.58, "fold", { face: { eyes: "closed", brows: "worried", mouth: "frown" } }],
  ];
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="b-far" sd={3.5} /><Blur id="b-near" sd={10} />
        <Golden hz={620} />
        <path d="M0 640 Q 500 570 1000 600 Q 1500 570 1920 620 L 1920 700 L 0 700 Z" fill="#c9a87a" opacity={0.6} />
        <rect x={0} y={640} width={W} height={100} fill="#7ab0c8" opacity={0.7} />
        <g filter="url(#b-far)">
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-100 + i * 700} 700) scale(0.6)`}><Trireme L={900} t={t} water={false} oars={0} /></g>)}
          {Array.from({ length: 30 }).map((_, i) => <Actor key={i} a={i % 3 ? "talk" : "watch"} t={t + i * 7} x={30 + i * 66} y={810 + (i % 3) * 14} s={0.2 + (i % 4) * 0.02} id={`far${i}`} outfit={i % 3 ? "rower" : "greek"} over={{ look: greekLook(200 + i, { helmet: i % 4 === 0 }), shadow: false, flip: i % 2 === 0 }} />)}
        </g>
        <path d="M0 780 L 1920 780 L 1920 1080 L 0 1080 Z" fill="#d8c08a" />
        <Haze y={780} o={0.25} />
        {/* second row, slightly smaller, behind the front row */}
        {Array.from({ length: 9 }).map((_, i) => <Actor key={`r2${i}`} a="watch" t={t + i * 9} x={240 + i * 190} y={920} s={0.44} id={`r2${i}`} outfit={i % 2 ? "rower" : "greek"} over={{ look: greekLook(120 + i * 3), flip: i % 3 === 0, face: [FACES.talk, FACES.worried, FACES.confident][i % 3] }} />)}
        {/* front row: ten individuals doing different things */}
        {acts.map(([x, y, sc, a, ex], i) => (
          <Actor key={i} a={a} t={t + i * 11} x={x} y={y} s={sc} id={`mid${i}`} outfit={i % 2 ? "rower" : "greek"} over={{ look: greekLook(3 + i * 13), ...ex } as never} />
        ))}
        <g filter="url(#b-near)">
          <Actor a="talk" t={t} x={-40} y={1560} s={1.6} id="nearL" outfit="greek" over={{ look: greekLook(7), face: FACES.confident }} />
          <Actor a="talk" t={t + 5} x={1990} y={1580} s={1.7} id="nearR" outfit="rower" over={{ look: greekLook(19), face: FACES.worried, flip: true }} />
        </g>
        <Rays x={1380} y={460} />
        <Dust t={t} />
      </Svg>
    </AbsoluteFill>
  );
};

// 2. first person at the oar: below the top deck, your forearms and hands on the oar handle, the rower ahead pulling with you
const BackOf: React.FC<{ x: number; y: number; s: number; hairC: string; lean: number; bald?: boolean; tunic?: string }> = ({ x, y, s, hairC, lean, bald, tunic = "#d8c29a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 56} -150 Q ${sd * 120} -100 ${sd * 120} -20`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />)}
    <path d="M-72 0 Q -84 -120 -62 -184 Q 0 -204 62 -184 Q 84 -120 72 0 Z" fill={tunic} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-40 -150 Q 0 -120 40 -150" stroke="#000" strokeWidth={10} fill="none" opacity={0.12} />
    <path d="M-6 -176 L -2 -12" stroke="#000" strokeWidth={6} opacity={0.12} />
    <circle cx={0} cy={-262} r={86} fill="#f6f5f2" stroke={INK} strokeWidth={8} />
    {!bald && <path d="M-88 -252 Q -96 -352 0 -352 Q 96 -352 88 -252 Q 66 -228 40 -236 Q 0 -222 -40 -236 Q -66 -228 -88 -252 Z" fill={hairC} stroke={INK} strokeWidth={7} />}
    {bald && <path d="M-88 -252 Q -84 -202 -60 -188 M88 -252 Q 84 -202 60 -188" stroke={hairC} strokeWidth={16} fill="none" />}
    {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 86} cy={-258} rx={14} ry={22} fill="#f6f5f2" stroke={INK} strokeWidth={6} />)}
    {/* sweat */}
    <path d="M60 -300 q 6 10 0 16 q -6 -6 0 -16 Z" fill="#9fd3ee" stroke={INK} strokeWidth={3} />
  </g>
);
const St2: Tpl = ({ t }) => {
  const beat = Math.sin(t * 0.35);
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="b2-far" sd={3} /><Blur id="b2-mid" sd={1.5} />
        <defs><radialGradient id="st2-glow" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#c9945a" /><stop offset="1" stopColor="#2a1c12" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#st2-glow)" />
        {/* the curved hull ribs and the deck above with light coming through the gaps */}
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-100 + i * 340} 0 Q ${80 + i * 300} 520 ${-40 + i * 320} 1080`} stroke="#3a2818" strokeWidth={30 - i * 2} fill="none" opacity={0.7} />)}
        <rect x={0} y={0} width={W} height={150} fill="#2a1c12" />
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 220} y={150} width={200} height={14} fill="#fff2c8" opacity={0.5} />)}
        {Array.from({ length: 9 }).map((_, i) => <path key={`l${i}`} d={`M${i * 220} 164 L ${i * 220 - 180} 1080 L ${i * 220 + 20} 1080 L ${i * 220 + 200} 164 Z`} fill="#fff2c8" opacity={0.05} />)}
        {/* rows of rowers ahead (both sides), getting smaller toward the bow */}
        <g filter="url(#b2-far)">
          {Array.from({ length: 5 }).map((_, i) => <line key={`ol${i}`} x1={640 - i * 70 - 40} y1={640 - i * 26} x2={640 - i * 70 - 360 + beat * 30} y2={820 - i * 26} stroke="#7a5432" strokeWidth={18 - i * 2} />)}
          {Array.from({ length: 5 }).map((_, i) => <line key={`or${i}`} x1={1280 + i * 70 + 40} y1={640 - i * 26} x2={1280 + i * 70 + 360 - beat * 30} y2={820 - i * 26} stroke="#7a5432" strokeWidth={18 - i * 2} />)}
          {Array.from({ length: 5 }).map((_, i) => <BackOf key={`l${i}`} x={640 - i * 70} y={660 - i * 26} s={0.42 - i * 0.05} hairC={["#2a1a14", "#8a5a2a", "#5a3a22", "#b8b0a8", "#3a2a20"][i]} lean={beat * 7} bald={i === 3} tunic={["#d8c29a", "#a8b8c8", "#c9c3b0", "#d9b46a", "#b8a080"][i]} />)}
          {Array.from({ length: 5 }).map((_, i) => <BackOf key={`r${i}`} x={1280 + i * 70} y={660 - i * 26} s={0.42 - i * 0.05} hairC={["#5a3a22", "#2a1a14", "#c9a23a", "#3a2a20", "#7a7068"][i]} lean={beat * 7} tunic={["#c9c3b0", "#d8c29a", "#9ab08a", "#d8c29a", "#a8b8c8"][i]} />)}
          <Actor a="talk" t={t} x={960} y={520} s={0.2} id="flt" outfit="greek" over={{ look: greekLook(5), face: { eyes: "closed", brows: "up", mouth: "o" }, blink: true }} />
        </g>
        {/* the rower right in front of you, pulling */}
        <g filter="url(#b2-mid)"><BackOf x={960} y={1060} s={1.05} hairC="#8a5a2a" lean={beat * 9} tunic="#c9c3b0" /></g>
        {/* his oar and yours */}
        <path d={`M300 ${700 + beat * 14} L 1920 ${560 + beat * 14}`} stroke="#7a5432" strokeWidth={34} strokeLinecap="round" opacity={0.85} />
        <path d={`M-60 ${930 + beat * 22} L 1980 ${850 + beat * 22}`} stroke="#a8784a" strokeWidth={80} strokeLinecap="round" />
        <path d={`M-60 ${905 + beat * 22} L 1980 ${825 + beat * 22}`} stroke="#c9945a" strokeWidth={12} strokeLinecap="round" />
        {/* your forearms (sleeves) and hands */}
        {[700, 1180].map((x, i) => {
          const y = 905 + beat * 22 - (x - 700) * 0.04;
          return <g key={i}>
            <path d={`M${i === 0 ? 360 : 1520} 1120 Q ${i === 0 ? 520 : 1360} 1010 ${x + (i === 0 ? -30 : 30)} ${y + 20}`} stroke="#d8c29a" strokeWidth={110} fill="none" strokeLinecap="round" />
            <path d={`M${i === 0 ? 360 : 1520} 1120 Q ${i === 0 ? 520 : 1360} 1010 ${x + (i === 0 ? -30 : 30)} ${y + 20}`} stroke="#000" strokeWidth={110} fill="none" strokeLinecap="round" opacity={0.08} />
            <ellipse cx={x} cy={y} rx={76} ry={56} fill="#fff" stroke={INK} strokeWidth={8} />
            {[-40, -14, 12, 38].map((fx) => <path key={fx} d={`M${x + fx} ${y - 44} Q ${x + fx + 4} ${y - 6} ${x + fx} ${y + 34}`} stroke={INK} strokeWidth={4} fill="none" opacity={0.45} />)}
          </g>;
        })}
        <Dust t={t} n={40} />
        <defs><radialGradient id="st2-vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></radialGradient></defs><rect width={W} height={H} fill="url(#st2-vig)" />
      </Svg>
    </AbsoluteFill>
  );
};

// 3. close two-shot ON the deck (owner 2026-12-03: "not convincing"): the veteran points out the Persian fleet, the young
// first-timer grips the rail and stares; both eye-lines go to the same far, soft target, so the shot tells a story
const St3: Tpl = ({ t }) => {
  const sway = Math.sin(t * 0.05) * 4;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="b3" sd={7} />
        <Blur id="b3n" sd={18} />
        <Golden hz={640} />
        <g filter="url(#b3)">
          <rect x={0} y={600} width={W} height={480} fill="#3a83ad" />
          <rect x={0} y={600} width={W} height={20} fill="#f7dcae" opacity={0.5} />
          {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${-80 + i * 220} ${650 + (i % 2) * 22}) scale(-0.34 0.34)`}><Trireme L={900} t={t} side="pe" tall water={false} oars={0} /></g>)}
        </g>
        <Haze y={630} o={0.3} />
        <g transform={`translate(0 ${sway})`}>
          {/* inside of the hull: the bulwark (side wall) and the rail on top */}
          <rect x={-20} y={960} width={W + 40} height={160} fill="#7a5230" />
          {Array.from({ length: 3 }).map((_, i) => <line key={i} x1={0} y1={1000 + i * 40} x2={W} y2={1000 + i * 40} stroke="#5e3d22" strokeWidth={5} />)}
          {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={60 + i * 300} y={960} width={26} height={160} fill="#5e3d22" />)}
          <rect x={-20} y={936} width={W + 40} height={34} rx={10} fill="#9a6a3c" stroke={INK} strokeWidth={8} />
          <rect x={-20} y={940} width={W + 40} height={8} fill="#c4935a" opacity={0.7} />
        </g>
        {/* the young rower: both hands on the rail, staring at the fleet */}
        <Actor a="watch" t={t} x={680} y={1420} s={1.6} id="young" outfit="rower"
          over={{ look: { hair: "wavy", hairC: "#4a2e1c", freckles: true, ears: true, nose: "small", tunicC: "#d8c29a" }, face: { eyes: "wide", brows: "worried", mouth: "wavy", lookX: -0.9, lookY: 0 }, pose: { ...IDLE, lean: -4, armL: [22, 34], armR: [22, 34] }, handL: "mitt", handR: "mitt", shadow: false, emote: undefined }} />
        {/* the veteran: one hand on the boy's shoulder, the other pointing out to sea */}
        <Actor a="talk" t={t} x={1440} y={1330} s={1.85} id="vet" outfit="greek" flip
          over={{ look: { hair: "receding", hairC: "#8f8a84", beard: "full", beardC: "#8f8a84", stache: "thick", age: 2, scar: true, brows: "thick", nose: "big", tunicC: "#c9c3b0", cloakC: "#2f5f8a" }, face: { eyes: "half", brows: "one", mouth: "flat", lookX: -0.8, lookY: -0.3 }, pose: { ...IDLE, tilt: -3, armR: [116, 2], armL: [40, -60] }, handR: "point", shadow: false }} />
        <Dust t={t} n={22} />
      </Svg>
    </AbsoluteFill>
  );
};

// 4. marines packed at the rail: different helmets, armour, shields; spears at different angles; the tall Persian line soft in the distance
const St4: Tpl = ({ t }) => {
  const shieldC = ["#b8432f", "#2f6fb0", "#2a2420", "#4f8a5b", "#d9a441", "#8a5aa8"];
  const xs = [300, 560, 820, 1080, 1340, 1600];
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
        <Haze y={600} o={0.25} />
        <rect x={0} y={930} width={W} height={150} fill="#2a2420" />
        <rect x={0} y={900} width={W} height={36} fill="#5a4030" stroke={INK} strokeWidth={6} />
        {xs.map((x, i) => {
          const back = i % 2 === 1, sc = back ? 0.6 : 0.7, y = back ? 1010 : 1070;
          const spearA = -8 + (i * 5) % 16;
          return (
            <g key={i}>
              <g transform={`rotate(${spearA} ${x - 70} 1000)`}><line x1={x - 70} y1={1000} x2={x - 70} y2={420} stroke="#6a4a2a" strokeWidth={10} /><path d={`M${x - 76} 420 l 6 -40 l 8 40 Z`} fill="#c9cfd5" stroke={INK} strokeWidth={4} /></g>
              <Actor a="watch" t={t + i * 13} x={x} y={y} s={sc} id={`mar${i}`} outfit="greek"
                over={{ look: greekLook(500 + i * 7, { helmet: true }), face: [FACES.confident, { eyes: "dot", brows: "angry", mouth: "teeth" }, FACES.worried, { eyes: "half", brows: "angry", mouth: "flat" }, { eyes: "wide", brows: "worried", mouth: "o" }, FACES.talk][i] as never, flip: i % 3 === 2 }} />
              <Hoplon x={x + (i % 3 === 2 ? -70 : 70)} y={y - 170} s={sc * 1.3} c={shieldC[i]} emblem={i % 4} />
            </g>
          );
        })}
        <g filter="url(#b4-near)"><Actor a="watch" t={t} x={40} y={1700} s={1.9} id="ots" outfit="greek" over={{ look: greekLook(77, { helmet: true }), flip: true }} /></g>
        <Rays x={1380} y={400} />
        <Dust t={t} n={30} />
      </Svg>
    </AbsoluteFill>
  );
};

export const STYLETEST: Record<string, Tpl> = { st1: St1, st2: St2, st3: St3, st4: St4 };
export const _ust = [POSES];
