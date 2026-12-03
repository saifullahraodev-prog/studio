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

export const Blur: React.FC<{ id: string; sd: number }> = ({ id, sd }) => <defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={sd} /></filter></defs>;
export const Golden: React.FC<{ hz: number }> = ({ hz }) => (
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
export const Haze: React.FC<{ y: number; o?: number }> = ({ y, o = 0.35 }) => (
  <g>
    <defs><linearGradient id={`hz${y}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7dcae" stopOpacity={0} /><stop offset="0.5" stopColor="#f7dcae" stopOpacity={o} /><stop offset="1" stopColor="#f7dcae" stopOpacity={0} /></linearGradient></defs>
    <rect x={0} y={y - 200} width={W} height={400} fill={`url(#hz${y})`} />
  </g>
);
export const Dust: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(rnd(i) * W + t * (0.3 + rnd(i + 3))) % W} cy={rnd(i + 40) * H - Math.sin(t * 0.02 + i) * 20} r={1.5 + rnd(i + 7) * 3} fill="#fff6dc" opacity={0.2 + rnd(i + 9) * 0.3} />)}</g>
);
export const Rays: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g opacity={0.07}>{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x} ${y} L ${x - 900 + i * 260} 1080 L ${x - 820 + i * 260} 1080 Z`} fill="#fff6dc" />)}</g>
);
/** a round shield (hoplon) with a painted emblem */
export const Hoplon: React.FC<{ x: number; y: number; s: number; c: string; emblem: number }> = ({ x, y, s, c, emblem }) => (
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

// 2. first person at the oar (redrawn 2026-12-03, owner: rowing shot "not convincing"): you sit on a bench below deck,
// your own hands grip your oar; the line of rowers ahead pulls the same stroke, every oar runs to a bright oar-port in the hull
export const SK = "#fbfaf7";
export const BackOf: React.FC<{ x: number; y: number; s: number; hairC: string; lean: number; bald?: boolean; tunic?: string; sweat?: boolean }> = ({ x, y, s, hairC, lean, bald, tunic = "#d8c29a", sweat }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
    {/* elbows out to the sides, hands forward on the oar (hidden by the body) */}
    {[-1, 1].map((sd) => <g key={sd}>
      <polyline points={`${sd * 54},-160 ${sd * 112},-96 ${sd * 40},-70`} fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={`${sd * 54},-160 ${sd * 112},-96 ${sd * 40},-70`} fill="none" stroke={SK} strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" />
    </g>)}
    <path d="M-72 0 Q -84 -120 -62 -184 Q 0 -204 62 -184 Q 84 -120 72 0 Z" fill={tunic} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-40 -150 Q 0 -120 40 -150" stroke="#000" strokeWidth={10} fill="none" opacity={0.12} />
    <path d="M-6 -176 L -2 -12" stroke="#000" strokeWidth={6} opacity={0.12} />
    {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 84} cy={-258} rx={16} ry={24} fill={SK} stroke={INK} strokeWidth={6} />)}
    <circle cx={0} cy={-262} r={86} fill={SK} stroke={INK} strokeWidth={8} />
    {!bald && <path d="M-88 -248 Q -98 -352 0 -352 Q 98 -352 88 -248 Q 70 -214 44 -206 Q 0 -196 -44 -206 Q -70 -214 -88 -248 Z" fill={hairC} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
    {bald && <path d="M-86 -246 Q -80 -200 -56 -186 Q 0 -176 56 -186 Q 80 -200 86 -246" stroke={hairC} strokeWidth={22} fill="none" strokeLinecap="round" />}
    {sweat && <path d="M50 -196 q 7 12 0 19 q -7 -7 0 -19 Z" fill="#9fd3ee" stroke={INK} strokeWidth={3} />}
  </g>
);
/** your own fist closed round the oar shaft, seen from behind: back of the hand, knuckles on top, forearm coming up from below */
export const MyFist: React.FC<{ x: number; y: number; side: -1 | 1 }> = ({ x, y, side }) => {
  const arm = `M${x + side * 260} 1160 Q ${x + side * 120} ${y + 120} ${x} ${y + 26}`;
  return (
    <g>
      <path d={arm} stroke={INK} strokeWidth={112} fill="none" strokeLinecap="round" />
      <path d={arm} stroke={SK} strokeWidth={94} fill="none" strokeLinecap="round" />
      <path d={`M${x + side * 230} 1140 Q ${x + side * 110} ${y + 130} ${x + side * 26} ${y + 50}`} stroke="#cfd6dc" strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.6} />
      <rect x={x - 84} y={y - 58} width={168} height={112} rx={46} fill={SK} stroke={INK} strokeWidth={8} />
      {/* knuckles and the curled fingers wrapping over the shaft */}
      <path d={`M${x - 70} ${y - 30} Q ${x - 52} ${y - 52} ${x - 34} ${y - 30} Q ${x - 17} ${y - 52} ${x} ${y - 30} Q ${x + 17} ${y - 52} ${x + 34} ${y - 30} Q ${x + 52} ${y - 52} ${x + 70} ${y - 30}`} fill="none" stroke={INK} strokeWidth={5} opacity={0.55} />
      {[-35, 0, 35].map((fx) => <path key={fx} d={`M${x + fx} ${y - 30} L ${x + fx} ${y + 6}`} stroke={INK} strokeWidth={5} opacity={0.4} strokeLinecap="round" />)}
      {/* thumb on the inner side */}
      <ellipse cx={x - side * 78} cy={y + 8} rx={30} ry={22} fill={SK} stroke={INK} strokeWidth={7} transform={`rotate(${side * 25} ${x - side * 78} ${y + 8})`} />
    </g>
  );
};
const St2: Tpl = ({ t }) => {
  const beat = Math.sin(t * 0.35);
  // rowers ahead of you, nearest first (perspective: smaller and higher toward the bow)
  const row = [0.8, 0.47, 0.32, 0.24, 0.19, 0.16];
  const hair = ["#8a5a2a", "#2a1a14", "#9a9088", "#5a3a22", "#c9a23a", "#3a2a20"];
  const tunic = ["#c9c3b0", "#a8b8c8", "#d8c29a", "#9ab08a", "#d8c29a", "#b8a080"];
  const P = (k: number) => { const sc = row[k]; return { sc, x: 800 + sc * 90, y: 380 + sc * 760, wx: 1180 + sc * 760 }; };
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="b2-far" sd={2.5} /><Blur id="b2-left" sd={6} />
        <defs><radialGradient id="st2-glow" cx="0.6" cy="0.45" r="0.75"><stop offset="0" stopColor="#c08a52" /><stop offset="1" stopColor="#2a1c12" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#st2-glow)" />
        <rect x={640} y={360} width={540} height={280} fill="#6a4628" opacity={0.6} />
        {/* the deck above, light coming through the plank gaps */}
        <path d={`M0 0 L ${W} 0 L ${W} 120 L 1180 360 L 640 360 L 0 160 Z`} fill="#2a1c12" />
        {/* cross-beams of the deck, closer together toward the bow, thin bright gaps between them */}
        {[0, 70, 150, 210, 256, 292, 320, 342].map((y, i) => { const k = y / 360, xl = 640 * k, xr = W - (W - 1180) * k - 0, yr = 120 + (y / 360) * 240;
          return <g key={i}><path d={`M${xl} ${y + 160 * (1 - k)} L ${xr} ${y * 0 + yr}`} stroke="#fff2c8" strokeWidth={Math.max(2, 7 * (1 - k))} opacity={0.4} /></g>; })}
        {/* the hull wall on the right, planks running to the bow */}
        <path d={`M${W} 120 L 1180 360 L 1180 640 L ${W} 1080 Z`} fill="#5a3c22" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${W} ${220 + i * 150} L 1180 ${400 + i * 44}`} stroke="#3e2816" strokeWidth={6} />)}
        {/* sunlight beams from the oar-ports */}
        {row.map((_, k) => { const q = P(k); const py = q.y - 120 * q.sc; return <path key={k} d={`M${q.wx} ${py - 40 * q.sc} L ${q.wx - 700 * q.sc} ${py + 500 * q.sc} L ${q.wx - 420 * q.sc} ${py + 560 * q.sc} L ${q.wx} ${py + 40 * q.sc} Z`} fill="#fff2c8" opacity={0.08} />; })}
        {/* the other side of the ship, across the gangway: soft and dim */}
        <g filter="url(#b2-left)" opacity={0.75}>
          {row.slice(0, 5).map((sc, k) => <BackOf key={k} x={430 - sc * 300} y={470 + sc * 600} s={sc * 0.9} hairC={hair[(k + 3) % 6]} lean={beat * 6} tunic={tunic[(k + 2) % 6]} />)}
        </g>
        {/* the line of rowers ahead of you, each oar running to its port */}
        {row.slice().reverse().map((_, rk) => {
          const k = row.length - 1 - rk, q = P(k), oy = q.y - 110 * q.sc + beat * 14 * q.sc;
          const body = <BackOf x={q.x} y={q.y} s={q.sc} hairC={hair[k]} lean={beat * 7} bald={k === 2} tunic={tunic[k]} sweat={k === 0} />;
          return <g key={k} filter={k > 1 ? "url(#b2-far)" : undefined}>
            <path d={`M${q.x} ${oy} L ${q.wx} ${oy - 10 * q.sc}`} stroke="#8a6038" strokeWidth={26 * q.sc} strokeLinecap="round" />
            <ellipse cx={q.wx} cy={oy - 10 * q.sc} rx={14 * q.sc} ry={30 * q.sc} fill="#fff2c8" />
            <rect x={q.x - 150 * q.sc} y={q.y - 30 * q.sc} width={300 * q.sc + (q.wx - q.x) * 0.5} height={40 * q.sc} fill="#6e4a2a" stroke={INK} strokeWidth={6 * q.sc} />
            {body}
          </g>;
        })}
        {/* your oar: the handle right in front of you, running out to the hull */}
        <path d={`M-80 ${1000 + beat * 22} L 1980 ${880 + beat * 22}`} stroke={INK} strokeWidth={84} strokeLinecap="round" />
        <path d={`M-80 ${1000 + beat * 22} L 1980 ${880 + beat * 22}`} stroke="#a8784a" strokeWidth={68} strokeLinecap="round" />
        <path d={`M-80 ${984 + beat * 22} L 1980 ${864 + beat * 22}`} stroke="#c9945a" strokeWidth={12} strokeLinecap="round" />
        {/* your hands */}
        {[[700, -1], [1120, 1]].map(([x, sd]) => <MyFist key={x} x={x} y={959 + beat * 22 - (x - 700) * 0.0586} side={sd as -1 | 1} />)}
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
