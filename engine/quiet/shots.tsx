// "Dad, You Never Worked This Hard": 10 test shots as stills (script: videos/2026-12-10-quiet-dad/script.md).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, Bubble, C, Cap, Finish, H, INK, Limb, LN, Mug, Past, Person, PersonProps, rng, shade, W, YearTag } from "./kit";

type P = [number, number];
const ln = LN;

/** Local person point -> world (for ropes etc). */
const toWorld = (pp: PersonProps, p: P): P => {
  const a = ((pp.lean ?? 0) * Math.PI) / 180;
  const dx = p[0], dy = p[1] + 180;
  const rx = dx * Math.cos(a) - dy * Math.sin(a), ry = dx * Math.sin(a) + dy * Math.cos(a) - 180;
  const s = pp.s ?? 1;
  return [pp.x + (pp.flip ? -s : s) * rx, pp.y + s * (ry + (pp.legs === "sit" ? 90 : 0))];
};

/* ---------- shared present-day room pieces ---------- */
const Glow: React.FC<{ id: string; x: number; y: number; r: number; c: string; o: number }> = ({ id, x, y, r, c, o }) => (
  <g>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);
const Wall: React.FC<{ floorY: number }> = ({ floorY }) => (
  <g>
    <rect width={W} height={H} fill={C.wall} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 96} y={0} width={48} height={floorY} fill="#000" opacity={0.04} />)}
    <rect y={floorY} width={W} height={H - floorY} fill={C.floor} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={floorY + 40 + i * i * 9} x2={W} y2={floorY + 40 + i * i * 9} stroke={C.floorDark} strokeWidth={4} />)}
    <rect y={floorY - 24} width={W} height={24} fill={C.wallDark} {...ln} />
  </g>
);
const Window: React.FC<{ x: number; y: number; w: number; h: number; id: string }> = ({ x, y, w, h, id }) => {
  const r = rng(11);
  return (
    <g>
      <defs><linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101a30" /><stop offset="1" stopColor="#2a3b5c" /></linearGradient></defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}n)`} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={x + r() * w} cy={y + r() * h * 0.6} r={1.5 + r() * 2} fill="#fff" opacity={0.6} />)}
      <circle cx={x + w * 0.72} cy={y + h * 0.28} r={34} fill="#f3ecd6" />
      <path d={`M${x},${y + h} L${x},${y + h * 0.78} L${x + w * 0.2},${y + h * 0.78} L${x + w * 0.2},${y + h * 0.66} L${x + w * 0.42},${y + h * 0.66} L${x + w * 0.42},${y + h * 0.82} L${x + w * 0.66},${y + h * 0.82} L${x + w * 0.66},${y + h * 0.7} L${x + w},${y + h * 0.7} L${x + w},${y + h} Z`} fill="#0b1222" />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={C.wood} strokeWidth={22} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={C.wood} strokeWidth={14} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={C.wood} strokeWidth={14} />
      <rect x={x - 11} y={y - 11} width={w + 22} height={h + 22} fill="none" {...ln} />
      <rect x={x - 30} y={y + h + 6} width={w + 60} height={22} fill={C.woodDark} {...ln} />
    </g>
  );
};
const Desk: React.FC<{ x: number; w: number; top: number; floor: number }> = ({ x, w, top, floor }) => (
  <g>
    <rect x={x + 20} y={top + 24} width={20} height={floor - top - 24} fill={C.woodDark} {...ln} />
    <rect x={x + w - 40} y={top + 24} width={20} height={floor - top - 24} fill={C.woodDark} {...ln} />
    <rect x={x + w - 170} y={top + 24} width={150} height={150} fill={C.wood} {...ln} />
    <line x1={x + w - 160} y1={top + 100} x2={x + w - 30} y2={top + 100} {...ln} />
    <rect x={x} y={top} width={w} height={28} fill={C.wood} {...ln} />
  </g>
);
/** Laptop: keyboard base from bx (screen end) to bx + dir*150, screen tilting away from the user. */
const Laptop: React.FC<{ bx: number; y: number; dir: 1 | -1; id: string }> = ({ bx, y, dir, id }) => (
  <g>
    <Glow id={`${id}lg`} x={bx + dir * 40} y={y - 90} r={220} c={C.screen} o={0.35} />
    <rect x={dir > 0 ? bx : bx - 150} y={y - 12} width={150} height={12} fill="#9aa1a8" {...ln} />
    <Limb p={[[bx, y - 8], [bx - dir * 34, y - 176]]} w={12} c="#6b7278" o={7} />
  </g>
);
const Lamp: React.FC<{ x: number; y: number; flip?: boolean; id: string }> = ({ x, y, flip, id }) => (
  <g>
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={-6} rx={36} ry={10} fill="#3d3d40" {...ln} />
      <Limb p={[[0, -10], [-24, -150], [-90, -200]]} w={8} c="#4a4a50" o={7} />
      <path d="M-90,-232 L-150,-160 L-60,-150 Z" fill="#c9a14a" {...ln} />
      <ellipse cx={-105} cy={-155} rx={46} ry={10} fill={C.lamp} />
    </g>
    <Glow id={`${id}lamp`} x={x + (flip ? 105 : -105)} y={y - 120} r={520} c={C.lamp} o={0.42} />
  </g>
);
const Books: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const cols = ["#8c3b3b", "#3e5f7a", "#c9a24f", "#5c7a4a", "#6d4a7a", "#d8cdb8"];
  return <g>{cols.map((c, i) => <rect key={i} x={x + ((i * 7) % 13) - 6} y={y - (i + 1) * 26} width={120 - (i % 3) * 12} height={26} rx={3} fill={c} {...ln} strokeWidth={3} />)}</g>;
};
const Chair: React.FC<{ x: number; seat: number; floor: number; s: number; flip?: boolean }> = ({ x, seat, floor, s, flip }) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
    <rect x={-30 * s} y={seat} width={140 * s} height={22} fill={C.woodDark} {...ln} />
    <rect x={-26 * s} y={seat + 22} width={14} height={floor - seat - 22} fill={C.woodDark} {...ln} />
    <rect x={92 * s} y={seat + 22} width={14} height={floor - seat - 22} fill={C.woodDark} {...ln} />
    <rect x={-40 * s} y={seat - 190 * s} width={18} height={190 * s + 22} fill={C.woodDark} {...ln} />
    <rect x={-46 * s} y={seat - 200 * s} width={30} height={60} rx={8} fill={C.wood} {...ln} />
  </g>
);
const HookCap: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g>
    <rect x={x - 10 * s} y={y - 30 * s} width={20 * s} height={40 * s} rx={4} fill={C.woodDark} {...ln} />
    <g transform={`translate(${x} ${y + 40 * s}) rotate(-8) scale(${s * 0.75}) translate(-4 430)`}><Cap c={C.capFaded} /></g>
  </g>
);

/* ---------- the 10 shots ---------- */
const Shot1: React.FC = () => {
  const F = 1450, s = 1.35;
  const top = F - 150 * s;
  return (
    <g>
      <Wall floorY={F} />
      <Window x={660} y={430} w={320} h={360} id="s1w" />
      {/* doorway with warm hall light */}
      <rect x={60} y={760} width={270} height={F - 760} fill="#d9a35f" />
      <rect x={60} y={760} width={270} height={F - 760} fill="#000" opacity={0.12} />
      <path d={`M60,${F} L330,${F} L760,${H} L60,${H} Z`} fill="#f0b766" opacity={0.18} />
      <rect x={42} y={742} width={306} height={F - 742} fill="none" stroke={C.wood} strokeWidth={24} />
      <rect x={30} y={730} width={330} height={F - 730} fill="none" {...ln} />
      <HookCap x={420} y={900} s={0.9} />
      <Desk x={720} w={360} top={top} floor={F} />
      <Laptop bx={830} y={top} dir={-1} id="s1" />
      <Books x={930} y={top} />
      <Lamp x={1040} y={top - 156} id="s1" />
      <Chair x={650} seat={F - 90 * s} floor={F} s={s} flip />
      <Person x={195} y={F} s={s} who="dad" armF={[[34, -236], [74, -262]]} armB={[[-8, -240], [-4, -172]]} holdF={<Mug x={78} y={-238} s={0.95} />} />
      <Person x={640} y={F} s={s} flip who="son" legs="sit" expr="upset" look={[2, 0]} armB={[[-36, -236], [-34, -296]]} armF={[[58, -250], [100, -302]]} />
      <Bubble x={100} y={330} w={880} lines={["DAD, YOU NEVER HAD", "TO WORK THIS HARD."]} tail={[640, 920]} fs={58} />
      <Finish id="s1" />
    </g>
  );
};

const Shot2: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#c98c50" />
    <rect width={W} height={H} fill="#000" opacity={0.18} />
    <rect x={0} y={0} width={W} height={260} fill="#000" opacity={0.15} />
    <rect x={800} y={0} width={W - 800} height={H} fill={C.wall} />
    <rect x={780} y={0} width={60} height={H} fill={C.wood} {...ln} />
    <Person x={420} y={2060} s={2.6} who="dad" expr="sad" look={[0, 5]} tilt={7}
      armF={[[44, -222], [78, -258]]} armB={[[22, -214], [56, -266]]} holdF={<Mug x={70} y={-236} s={1} />} />
    <Finish id="s2" v={0.65} />
  </g>
);

const youngClimb: PersonProps = { x: 470, y: 1306, s: 1.25, who: "young", legs: "climb", lean: 14, expr: "tired",
  armF: [[34, -286], [2, -360]], armB: [[-30, -300], [-70, -372]],
  onShoulder: <g><ellipse cx={-56} cy={-352} rx={82} ry={40} transform="rotate(-22 -56 -352)" fill="#b49a6e" stroke={INK} strokeWidth={4} /><path d="M-110,-330 C-80,-356 -40,-370 0,-378" fill="none" stroke={INK} strokeWidth={2} opacity={0.5} /></g> };
const Shot3: React.FC = () => {
  const plank = (x: number) => 1500 - (x - 230) * (380 / 470);
  return (
    <g>
      <Past id="s3">
        <defs><linearGradient id="s3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d93a8" /><stop offset="1" stopColor="#e8c9a0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s3sky)" />
        <circle cx={330} cy={1080} r={70} fill="#f6e3bf" />
        <g stroke="#3a3f47" strokeWidth={14} fill="none">
          <path d="M120,1500 L120,420 L460,420" /><path d="M170,1500 L170,470" /><path d="M420,420 L420,640" />
          {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={120} y1={480 + i * 115} x2={170} y2={540 + i * 115} strokeWidth={6} />)}
        </g>
        <rect x={0} y={1180} width={W} height={320} fill="#5c6f7d" />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={20 + (i % 3) * 120} y1={1220 + i * 34} x2={160 + (i % 3) * 120} y2={1220 + i * 34} stroke="#cfd8dd" strokeWidth={3} opacity={0.5} />)}
        <path d="M600,640 L1080,640 L1080,1490 L640,1490 Q600,1200 600,640 Z" fill="#6b3b2e" {...ln} />
        <rect x={600} y={1380} width={480} height={40} fill="#3e2a22" />
        <line x1={600} y1={620} x2={1080} y2={620} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={620 + i * 75} y1={580} x2={620 + i * 75} y2={640} stroke={INK} strokeWidth={5} />)}
        {[0, 1, 2].map((i) => <circle key={i} cx={820 + i * 100} cy={760} r={20} fill="#2a2a2e" stroke="#c9c2b0" strokeWidth={5} />)}
        <text x={700} y={1000} fontFamily={BOLD} fontWeight={800} fontSize={54} fill="#e6dcc8" opacity={0.7} letterSpacing={6}>MERIDIAN</text>
        {[[260, 600], [330, 560], [880, 470]].map(([x, y], i) => <path key={i} d={`M${x - 22},${y} Q${x - 10},${y - 14} ${x},${y} Q${x + 10},${y - 14} ${x + 22},${y}`} fill="none" stroke={INK} strokeWidth={4} />)}
        <rect x={0} y={1500} width={W} height={H - 1500} fill="#8d8a84" />
        <line x1={0} y1={1500} x2={W} y2={1500} stroke={INK} strokeWidth={6} />
        <Limb p={[[200, 1512], [720, 1092]]} w={26} c="#7d6a55" />
        {[260, 380, 500, 620].map((x) => <line key={x} x1={x} y1={plank(x) - 6} x2={x} y2={plank(x) - 110} stroke={INK} strokeWidth={6} />)}
        <Person {...youngClimb} />
        <Limb p={[[230, plank(230) - 110], [700, plank(700) - 110]]} w={6} c="#9a8770" o={6} />
        <Person x={110} y={1640} s={1.2} who="worker" legs="walk" lean={10} expr="tired" armF={[[34, -286], [2, -360]]} armB={[[-30, -300], [-70, -372]]}
          onShoulder={<ellipse cx={-56} cy={-352} rx={80} ry={40} transform="rotate(-20 -56 -352)" fill="#a8916a" stroke={INK} strokeWidth={4} />} />
      </Past>
      <Person {...youngClimb} accentOnly />
      <YearTag t="1991" />
      <Finish id="s3" />
    </g>
  );
};

const pull = (x: number, who: PersonProps["who"]): PersonProps => ({ x, y: 1480, s: 1.3, who, legs: "pull", lean: -18, expr: who === "young" ? "tired" : "sad",
  armF: [[70, -276], [130, -262]], armB: [[52, -286], [104, -274]] });
const Shot4: React.FC = () => {
  const ps = [pull(250, "worker2"), pull(490, "worker"), pull(740, "young")];
  const hands = ps.flatMap((p) => [toWorld(p, [104, -274]), toWorld(p, [130, -262])]);
  const r = rng(5);
  return (
    <g>
      <Past id="s4">
        <rect width={W} height={H} fill="#1d2733" />
        <rect x={860} y={300} width={260} height={1180} fill="#2c2a2c" {...ln} />
        <rect x={0} y={1480} width={W} height={H - 1480} fill="#2b3038" />
        <line x1={0} y1={1480} x2={W} y2={1480} stroke={INK} strokeWidth={6} />
        <g>
          <rect x={86} y={500} width={18} height={980} fill="#22262c" {...ln} />
          <path d="M95,505 L170,505" stroke={INK} strokeWidth={10} />
          <path d="M150,510 L60,1480 L420,1480 Z" fill="#f2e6c4" opacity={0.12} />
          <circle cx={165} cy={520} r={18} fill="#f7ecc8" />
        </g>
        <ellipse cx={1000} cy={1478} rx={80} ry={14} fill="#111" />
        <rect x={960} y={1360} width={80} height={120} rx={14} fill="#3a3f45" {...ln} />
        {ps.map((p, i) => <Person key={i} {...p} />)}
        <Limb p={[[-20, hands[0][1] + 40], ...hands, [1000, 1370]]} w={22} c="#a48a62" />
        {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={120 + i * 220} cy={1560 + (i % 2) * 120} rx={90} ry={10} fill="#8aa0b3" opacity={0.3} />)}
        {Array.from({ length: 160 }).map((_, i) => { const x = r() * 1200, y = r() * H; return <line key={i} x1={x} y1={y} x2={x - 22} y2={y + 70} stroke="#c7d3de" strokeWidth={2.5} opacity={0.35} />; })}
      </Past>
      <Person {...ps[2]} accentOnly />
      <Finish id="s4" v={0.7} />
    </g>
  );
};

const youngBunk: PersonProps = { x: 620, y: 1600, s: 1.35, who: "young", legs: "sit", expr: "tired", look: [2, 5], tilt: 8,
  armF: [[54, -232], [100, -206]], armB: [[40, -240], [84, -214]],
  holdF: <g transform="translate(112 -214) rotate(-6)"><rect x={-44} y={-30} width={88} height={56} fill="#efe6d2" {...ln} /><path d="M-44,-30 L0,0 L44,-30" fill="none" {...ln} strokeWidth={3} />
    <text x={0} y={20} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={18} fill={INK}>HOME</text></g> };
const Shot5: React.FC = () => {
  const Sleeper: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-170,0 C-160,-60 -60,-80 0,-60 C60,-90 140,-60 150,0 Z" fill="#7a6e5a" {...ln} />
      <circle cx={-190} cy={-30} r={38} fill="#b07a55" {...ln} />
      <path d="M-206,-38 Q-196,-32 -186,-38" fill="none" {...ln} strokeWidth={3} />
    </g>
  );
  return (
    <g>
      <Past id="s5">
        <rect width={W} height={H} fill="#6d6a5e" />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 190 + 40} y={100 + (i % 2) * 300} width={70} height={500} fill="#000" opacity={0.05} />)}
        <rect y={1600} width={W} height={H - 1600} fill="#4d4436" />
        <line x1={540} y1={0} x2={540} y2={300} stroke={INK} strokeWidth={4} />
        <path d="M540,320 L120,1600 L980,1600 Z" fill="#fff3c8" opacity={0.12} />
        <circle cx={540} cy={320} r={26} fill="#fff6d8" {...ln} />
        {/* back bunk */}
        <g>
          {[70, 520].map((x) => <rect key={x} x={x} y={640} width={22} height={960} fill="#4a4a4e" {...ln} />)}
          {[880, 1260].map((y) => <rect key={y} x={70} y={y} width={472} height={40} fill="#5a5a5e" {...ln} />)}
          <Sleeper x={360} y={880} /><Sleeper x={360} y={1260} />
        </g>
        <rect x={880} y={640} width={22} height={960} fill="#4a4a4e" {...ln} />
        <rect x={880} y={1040} width={300} height={40} fill="#5a5a5e" {...ln} />
        {/* his bed */}
        <rect x={200} y={1478} width={20} height={122} fill="#3c3c40" {...ln} />
        <rect x={180} y={1418} width={520} height={60} rx={10} fill="#8a8170" {...ln} />
        <Person {...youngBunk} />
        {[[300, 1412], [326, 1408], [350, 1413], [312, 1398]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={14} ry={6} fill="#c9b27a" {...ln} strokeWidth={3} />)}
        <path d="M240,1410 L300,1390 L330,1414 Z" fill="#d9d0bc" {...ln} strokeWidth={3} />
      </Past>
      <Person {...youngBunk} accentOnly />
      <Finish id="s5" v={0.65} />
    </g>
  );
};

const youngBus: PersonProps = { x: 400, y: 1720, s: 1.7, who: "young", legs: "sit", expr: "sleep", tilt: 20, lean: -4,
  armF: [[44, -200], [92, -196]], armB: [[34, -206], [80, -200]],
  holdF: <g><rect x={46} y={-246} width={112} height={56} rx={10} fill="#9aa3ab" {...ln} /><path d="M78,-246 Q102,-276 126,-246" fill="none" {...ln} /></g> };
const Shot6: React.FC = () => (
  <g>
    <Past id="s6">
      <rect width={W} height={H} fill="#5f6b6e" />
      <defs><linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa6c0" /><stop offset="1" stopColor="#f1c99a" /></linearGradient></defs>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={60 + i * 500} y={560} width={440} height={460} rx={30} fill="url(#s6sky)" {...ln} />
          <path d={`M${60 + i * 500},1020 L${60 + i * 500},900 L${140 + i * 500},900 L${140 + i * 500},830 L${240 + i * 500},830 L${240 + i * 500},930 L${330 + i * 500},930 L${330 + i * 500},860 L${500 + i * 500},860 L${500 + i * 500},1020 Z`} fill="#4d5868" />
        </g>
      ))}
      <rect x={0} y={1040} width={W} height={30} fill="#4a5457" {...ln} />
      <line x1={0} y1={420} x2={W} y2={420} stroke="#c0c6c8" strokeWidth={16} />
      <rect x={1000} y={420} width={18} height={1400} fill="#c0c6c8" {...ln} />
      <rect y={1720} width={W} height={H - 1720} fill="#3b4144" />
      {/* seat */}
      <rect x={200} y={1100} width={110} height={520} rx={30} fill="#7a5a4a" {...ln} />
      <rect x={220} y={1540} width={360} height={80} rx={20} fill="#7a5a4a" {...ln} />
      <rect x={260} y={1620} width={30} height={100} fill="#333" />
      <Person {...youngBus} />
      <Limb p={[[880, 420], [880, 470]]} w={8} c="#c0c6c8" o={6} />
      <Person x={900} y={1720} s={1.5} flip who="worker2" expr="tired" armF={[[-30, -420], [-18, -510]]} armB={[[-10, -240], [-8, -170]]} />
    </Past>
    <Person {...youngBus} accentOnly />
    <Finish id="s6" />
  </g>
);

const youngGlass: PersonProps = { x: 290, y: 1620, s: 1.45, who: "young", expr: "soft", look: [3, 2], lean: 6,
  armF: [[78, -282], [144, -314]], armB: [[-6, -242], [-4, -174]] };
const Shot7: React.FC = () => {
  const Cot: React.FC<{ x: number; y: number }> = ({ x, y }) => (
    <g>
      <rect x={x - 90} y={y} width={180} height={80} rx={12} fill="#e9eef0" {...ln} />
      <rect x={x - 70} y={y + 80} width={10} height={90} fill="#9aa3ab" /><rect x={x + 60} y={y + 80} width={10} height={90} fill="#9aa3ab" />
      <ellipse cx={x + 10} cy={y + 2} rx={60} ry={24} fill="#f3e9dc" {...ln} />
      <circle cx={x - 50} cy={y - 6} r={20} fill="#e2b48c" {...ln} />
    </g>
  );
  return (
    <g>
      <Past id="s7">
        <rect width={W} height={H} fill="#cfd6d3" />
        <rect y={1620} width={W} height={H - 1620} fill="#b8bfbc" />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={1620} x2={i * 120 - 200} y2={H} stroke="#9ba39f" strokeWidth={3} />)}
        <rect y={1220} width={W} height={400} fill="#a9b7b4" />
        <rect x={470} y={600} width={640} height={720} fill="#e4ecea" />
        <Cot x={640} y={1060} /><Cot x={900} y={1100} />
        <rect x={470} y={600} width={640} height={720} fill="#9fc3d0" opacity={0.25} />
        <line x1={540} y1={640} x2={640} y2={760} stroke="#fff" strokeWidth={10} opacity={0.5} />
        <rect x={470} y={600} width={640} height={720} fill="none" stroke="#7f8a8a" strokeWidth={26} />
        <rect x={456} y={586} width={668} height={748} fill="none" {...ln} />
        <rect x={560} y={470} width={380} height={80} rx={10} fill="#3d5a66" {...ln} />
        <text x={750} y={526} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={46} fill="#eef3f3" letterSpacing={8}>NURSERY</text>
        <Person {...youngGlass} />
        {[[300, 1380], [270, 1460], [316, 1300]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={14} ry={9} fill="#2a2522" opacity={0.6} />)}
      </Past>
      <Person {...youngGlass} accentOnly />
      <Finish id="s7" />
    </g>
  );
};

const Shot8: React.FC = () => {
  const F = 1640, s = 1.6, top = F - 150 * s;
  return (
    <g>
      <Wall floorY={F} />
      <Window x={420} y={360} w={360} h={420} id="s8w" />
      <Desk x={330} w={760} top={top} floor={F} />
      <Lamp x={1000} y={top} id="s8" />
      <Mug x={470} y={top} s={1.1} />
      <Laptop bx={640} y={top} dir={1} id="s8" />
      <Chair x={860} seat={F - 90 * s} floor={F} s={s} flip />
      <Person x={860} y={F} s={s} flip who="son" legs="sit" expr="tired" look={[3, 3]} armF={[[44, -196], [78, -244]]} armB={[[34, -200], [68, -238]]} />
      <Person x={150} y={F} s={s} who="dad" expr="soft" look={[2, 5]} tilt={8} lean={12} armF={[[78, -250], [150, -170]]} />
      <Finish id="s8" />
    </g>
  );
};

const Room9: React.FC<{ id: string; F: number; s: number; dx: number; sonX: number; dadX: number }> = ({ id, F, s, dx, sonX, dadX }) => {
  const top = F - 150 * s;
  const son: PersonProps = { x: sonX, y: F, s, who: "son", legs: "sit", expr: "sad", look: [-3, 1], tilt: -4, armF: [[54, -206], [100, -244]], armB: [[46, -210], [90, -240]] };
  const sh = toWorld(son, [-6, -320]);
  const dl = (sh[0] - dadX) / s, dy = (sh[1] - F) / s - 90;
  return (
    <g>
      <Desk x={dx} w={W - dx + 40} top={top} floor={F} />
      <Laptop bx={dx + 260} y={top} dir={-1} id={id} />
      <Books x={dx + 300} y={top} />
      <Mug x={dx + 70} y={top} s={s * 0.8} />
      <Lamp x={W - 40} y={top} id={id} />
      <Chair x={sonX} seat={F - 90 * s} floor={F} s={s} />
      <Person {...son} />
      <Chair x={dadX} seat={F - 90 * s} floor={F} s={s} />
      <Person x={dadX} y={F} s={s} who="dad" legs="sit" expr="soft" look={[2, 1]} armF={[[dl * 0.5, dy + 26], [dl, dy]]} armB={[[30, -236], [70, -206]]} />
    </g>
  );
};
const Shot9: React.FC = () => (
  <g>
    <Wall floorY={1560} />
    <Window x={600} y={520} w={340} h={380} id="s9w" />
    <Room9 id="s9" F={1560} s={1.35} dx={700} sonX={560} dadX={250} />
    <Bubble x={80} y={330} w={920} lines={["TAKE A BREAK.", "I'LL SIT WITH YOU."]} tail={[300, 1010]} fs={58} />
    <Finish id="s9" />
  </g>
);

const Shot10: React.FC = () => (
  <g>
    <Wall floorY={1480} />
    <Window x={620} y={700} w={300} h={330} id="s10w" />
    <Room9 id="s10" F={1480} s={0.95} dx={680} sonX={560} dadX={350} />
    <rect x={-20} y={0} width={240} height={H} fill="#1a262e" />
    <rect x={190} y={0} width={46} height={H} fill={C.woodDark} {...ln} />
    <HookCap x={250} y={980} s={1.7} />
    <Finish id="s10" v={0.75} />
  </g>
);

export const SHOTS: { el: React.FC; t: string; label: string }[] = [
  { el: Shot1, t: "0:00", label: "NOW · son snaps at Dad" },
  { el: Shot2, t: "0:03", label: "NOW · Dad says nothing" },
  { el: Shot3, t: "0:06", label: "1991 · sacks up the gangplank" },
  { el: Shot4, t: "0:09", label: "night rain · hauling the rope" },
  { el: Shot5, t: "0:12", label: "bunk room · coins for HOME" },
  { el: Shot6, t: "0:16", label: "dawn bus · asleep sitting up" },
  { el: Shot7, t: "0:19", label: "nursery · meets his son" },
  { el: Shot8, t: "0:23", label: "NOW · sets down the tea" },
  { el: Shot9, t: "0:26", label: "NOW · sits beside him" },
  { el: Shot10, t: "0:30", label: "NOW · the cap by the door" },
];

export type QuietShotProps = { shot: number };
export const QuietShot: React.FC<QuietShotProps> = ({ shot }) => {
  const S = SHOTS[Math.max(0, Math.min(SHOTS.length - 1, shot - 1))].el;
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S /></svg></AbsoluteFill>;
};

export const BW = 1980, BH = 1580;
export const QuietBoard: React.FC = () => {
  const cw = 360, ch = 640, g = 30;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${BW} ${BH}`} width="100%" height="100%">
        <text x={g} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">"Dad, You Never Worked This Hard" · test stills v0.1 (no motion yet)</text>
        {SHOTS.map((S, i) => {
          const x = g + (i % 5) * (cw + g), y = 90 + Math.floor(i / 5) * (ch + 100);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 36} fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ffd27a">{i + 1} · {S.t}</text>
              <text x={x} y={y + ch + 68} fontFamily={BOLD} fontWeight={800} fontSize={20} fill="#ccc">{S.label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export { shade };
