// Day 7 ("GLOVES") background sets, in the Day 1-6 look: gradient walls, ink outlines, perspective floors, soft light
// pools, vignette. 1080x1920, empty of people. Accent colour for this episode: the RED of the gloves only (a prop, not
// in the sets). Sets stay gray. The flashback sets are drawn normally; the video wraps them in the Past grade.
// Scale: a person at s = 1 is ~490 px tall (~1.75 m), so PX_M ~ 280.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, Past, rng, W, H } from "./kit";
import { Baseboard, Floor, INKC, Light, Vignette, WARM, ink } from "./day01-sets";
import { SetRoadside } from "./day03-sets";
import { Bricks } from "./shelf-years-sets";

export const GLOVE_RED = "#d0242a", GLOVE_RED_D = "#8e1418";
export const PX_M7 = 280;
type Pt = [number, number];
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);

/* ---------- 1) The ring: dark arena, overhead lights, crowd in the dark, canvas side-on ---------- */
export const RING_BACK = 1440, RING_FRONT = 1580, F_RING = 1510;      // canvas back edge, front edge, where fighters stand
const ROPE_H = [0.45, 0.85, 1.25].map((m) => m * PX_M7);
const ropeY = (edge: number) => ROPE_H.map((h) => edge - h);
/** Crowd silhouettes in the dark behind the ring; `cheer` 0..1 lifts some arms (for the comeback). */
const Crowd: React.FC<{ f: number; cheer: number }> = ({ f, cheer }) => {
  const rows = [{ y: 1150, s: 0.42, n: 16, c: "#24282d" }, { y: 1250, s: 0.5, n: 14, c: "#2b3036" }, { y: 1360, s: 0.58, n: 12, c: "#33383e" }];
  return (
    <g>
      {rows.map((row, ri) => {
        const r = rng(31 + ri * 7);
        return Array.from({ length: row.n }).map((_, i) => {
          const x = (i + 0.5) * (W / row.n) + (r() - 0.5) * 40, h = 1 + (r() - 0.5) * 0.18, up = r() < 0.4 ? cheer : 0;
          const bob = up * 8 * Math.sin(f * 0.25 + i * 1.7);
          return (
            <g key={`${ri}-${i}`} transform={`translate(${x} ${row.y + bob}) scale(${row.s * h})`} fill={row.c}>
              <circle cx={0} cy={-150} r={34} />
              <path d="M-56,0 Q-58,-96 0,-104 Q58,-96 56,0 Z" />
              {up > 0.05 && <path d={`M40,-84 L${46 + 10 * up},${-84 - 150 * up} M-40,-84 L${-44 - 8 * up},${-84 - 140 * up}`} stroke={row.c} strokeWidth={22} strokeLinecap="round" />}
            </g>
          );
        });
      })}
    </g>
  );
};
export const SetRing: React.FC<{ f?: number; id?: string; cheer?: number }> = ({ f = 0, id = "rg", cheer = 0 }) => {
  const bk = ropeY(RING_BACK);
  return (
    <g>
      <defs>
        <Grad id={`${id}bg`} stops={[[0, "#0e0f12"], [0.55, "#17191d"], [1, "#1e2024"]]} />
        <Grad id={`${id}cone`} stops={[[0, "#f4f6f8", 0.22], [1, "#f4f6f8", 0]]} />
        <Grad id={`${id}cv`} stops={[[0, "#aeb3b8"], [1, "#cfd3d7"]]} />
      </defs>
      <rect width={W} height={H} fill={`url(#${id}bg)`} />
      {/* overhead light rig: a truss with four lamps, light cones falling on the canvas */}
      <rect x={90} y={250} width={900} height={26} fill="#2a2e33" {...ink(4)} />
      {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={90 + i * 50} y1={250} x2={115 + i * 50} y2={276} stroke="#3a3f45" strokeWidth={3} />)}
      {[200, 420, 660, 880].map((x) => <g key={x}><rect x={x - 24} y={276} width={48} height={40} rx={6} fill="#3a3f45" {...ink(3)} /><ellipse cx={x} cy={318} rx={20} ry={6} fill="#f4f6f8" /></g>)}
      <path d={`M176,318 L904,318 L${W + 80},${RING_FRONT} L-80,${RING_FRONT} Z`} fill={`url(#${id}cone)`} />
      <Crowd f={f} cheer={cheer} />
      {/* back posts and ropes */}
      {[30, 1050].map((x) => <rect key={x} x={x - 12} y={RING_BACK - 1.45 * PX_M7} width={24} height={1.45 * PX_M7} fill="#5b6168" {...ink(4)} />)}
      {bk.map((y, i) => <line key={i} x1={30} y1={y} x2={1050} y2={y} stroke="#8d939a" strokeWidth={9} strokeLinecap="round" />)}
      {/* canvas (seen a little from above), apron skirt, arena floor */}
      <path d={`M-20,${RING_BACK} L${W + 20},${RING_BACK} L${W + 60},${RING_FRONT} L-60,${RING_FRONT} Z`} fill={`url(#${id}cv)`} {...ink(5)} />
      <Light id={`${id}pool`} x={540} y={F_RING} rx={620} ry={110} c="#ffffff" o={0.28} />
      <rect x={-20} y={RING_FRONT} width={W + 40} height={150} fill="#2a2e33" {...ink(5)} />
      <rect x={-20} y={RING_FRONT} width={W + 40} height={10} fill="#3a3f45" />
      <rect y={RING_FRONT + 150} width={W} height={H - RING_FRONT - 150} fill="#101114" />
      <Vignette id={id} v={0.62} />
    </g>
  );
};
/** The near ropes: drawn OVER the fighters (they stand between the back and front ropes). */
export const RingFrontRopes: React.FC<{ o?: number }> = ({ o = 0.9 }) => (
  <g opacity={o}>
    {ropeY(RING_FRONT).map((y, i) => <g key={i}><line x1={-20} y1={y} x2={W + 20} y2={y} stroke={INKC} strokeWidth={15} strokeLinecap="round" /><line x1={-20} y1={y} x2={W + 20} y2={y} stroke="#b8bdc2" strokeWidth={9} strokeLinecap="round" /></g>)}
  </g>
);

/* ---------- 2) The yard of a small poor house (12 years ago): plaster wall, tin roof, door, clothesline ---------- */
export const F_YARD = 1600, YARD_WALL_X = 760;                         // where the bike leans (low brick wall, right)
export const SetYard: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "yd" }) => {
  const F = F_YARD;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#9aa4ae"], [1, "#d3d8dc"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* neighbours' roofs, far */}
      <g opacity={0.45} fill="#8a949e">{[[0, 860, 260, 220], [240, 900, 220, 180], [470, 840, 300, 240], [760, 880, 330, 200]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} /><path d={`M${x - 10},${y} L${x + w / 2},${y - 70} L${x + w + 10},${y} Z`} /></g>)}</g>
      {/* the house: plaster front wall, tin roof, door, small window */}
      <rect x={-20} y={960} width={700} height={F - 960} fill="#8a9096" {...ink(5)} />
      {[[60, 1080, 120], [430, 1300, 90], [210, 1420, 70]].map(([x, y, l], i) => <path key={i} d={`M${x},${y} l${l * 0.3},${l * 0.4} l${-l * 0.2},${l * 0.3} l${l * 0.25},${l * 0.3}`} fill="none" stroke="#6b7178" strokeWidth={3} strokeLinecap="round" />)}
      <rect x={120} y={1180} width={160} height={F - 1180 - 6} fill="#9a8f86" opacity={0.25} />
      <path d={`M-40,960 L700,960 L740,890 L-40,890 Z`} fill="#7a8086" {...ink(5)} />
      {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={-20 + i * 48} y1={892} x2={-20 + i * 48 + 10} y2={958} stroke="#5c6268" strokeWidth={4} />)}
      <rect x={130} y={1190} width={170} height={F - 1190} fill="#5a5048" {...ink(5)} />
      {[1240, 1330, 1420, 1510].map((y) => <line key={y} x1={136} y1={y} x2={294} y2={y} stroke="#4a4038" strokeWidth={3} />)}
      <circle cx={276} cy={1400} r={7} fill="#2a2620" />
      <rect x={430} y={1130} width={150} height={130} fill="#2a2f34" {...ink(5)} />
      <path d="M436,1136 Q470,1210 450,1256 L436,1256 Z M574,1136 Q540,1200 560,1256 L574,1256 Z" fill="#b8bdc2" opacity={0.9} />
      {/* low brick boundary wall on the right (the bike leans here) */}
      <Bricks x={680} y={F - 300} w={420} h={300} c="#7a8086" m="#5c6268" />
      <rect x={672} y={F - 316} width={436} height={20} fill="#8a9096" {...ink(4)} />
      {/* clothesline with two cloths */}
      <line x1={-10} y1={1010} x2={1090} y2={1060} stroke="#3a3f45" strokeWidth={4} />
      <g transform="translate(760 1046) rotate(2.6)"><path d="M0,0 L120,0 L116,150 Q60,160 4,148 Z" fill="#c9cdd1" {...ink(3)} /></g>
      <g transform="translate(910 1053) rotate(2.6)"><path d="M0,0 L90,0 L94,110 Q46,118 -2,108 Z" fill="#a9aeb3" {...ink(3)} /></g>
      {/* packed-earth yard */}
      <Floor id={id} F={F} vp={[540, 900]} c1="#7d8084" c2="#6e7175" seam="#5f6266" n={8} />
      {Array.from({ length: 24 }).map((_, i) => { const r = rng(i * 13 + 5); return <ellipse key={i} cx={r() * W} cy={F + 30 + r() * 280} rx={4 + r() * 8} ry={2 + r() * 3} fill="#55595e" opacity={0.6} />; })}
      <Light id={`${id}sun`} x={820} y={700} rx={900} ry={900} c="#fff6e4" o={0.22} />
      <Vignette id={id} v={0.45} />
    </g>
  );
};

/* ---------- 3) Dad's walk to work in the rain: the Day 3 roadside, rain version (reused) ---------- */
export const F_RAIN7 = 1560;
/** The street lamp that lights Dad's walk (the rain set's one light source), up left. */
export const LampPost: React.FC<{ x?: number; F?: number }> = ({ x = 80, F = F_RAIN7 }) => (
  <g>
    <rect x={x - 9} y={700} width={18} height={F - 700} fill="#2a2e33" {...ink(4)} />
    <path d={`M${x},708 Q${x + 10},672 ${x + 70},676`} fill="none" stroke="#2a2e33" strokeWidth={12} strokeLinecap="round" />
    <path d={`M${x + 44},672 L${x + 100},672 L${x + 92},694 L${x + 52},694 Z`} fill="#3a3f45" {...ink(3)} />
    <ellipse cx={x + 72} cy={698} rx={18} ry={6} fill="#eef4ff" />
  </g>
);
export const SetRainWalk: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "rw" }) => <g><SetRoadside f={f} id={id} rain /><LampPost /></g>;

/* ---------- 4) Inside the house after Dad is gone: his empty chair, the empty bike hooks, Mom's bench, the doorway ---------- */
export const F_ROOM7 = 1640, DOOR_X = 860, CHAIR_X = 430;
export const SetEmptyRoom: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "er" }) => {
  const F = F_ROOM7;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#3e444a"], [1, "#565c62"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* the empty bike hooks, with the clean patch on the wall where the bike used to hang */}
      <g transform="translate(250 760)">
        <g opacity={0.16} fill="none" stroke="#e8ecef" strokeWidth={10}>
          <circle cx={-150} cy={90} r={92} /><circle cx={150} cy={90} r={92} />
          <path d="M-150,90 L-40,-20 L90,-20 L150,90 M-40,-20 L0,90 L90,-20 M-60,-50 L-20,-50 M90,-20 L80,-60 L110,-62" strokeLinejoin="round" />
        </g>
        {[-120, 120].map((x) => <path key={x} d={`M${x},-90 l0,26 q0,16 16,16`} fill="none" stroke="#9aa0a6" strokeWidth={7} strokeLinecap="round" />)}
      </g>
      {/* a bare bulb on a wire */}
      <line x1={560} y1={0} x2={560} y2={330} stroke="#1a1c1f" strokeWidth={4} />
      <rect x={548} y={330} width={24} height={20} fill="#3a3f45" />
      <circle cx={560} cy={366} r={20} fill="#fff1d6" />
      <Light id={`${id}bulb`} x={560} y={600} rx={640} ry={900} c={WARM} o={0.26} />
      {/* the doorway on the right: open door, dim blue evening outside */}
      <rect x={DOOR_X - 10} y={1060} width={220} height={F - 1060} fill="#2a2f34" {...ink(5)} />
      <rect x={DOOR_X} y={1070} width={200} height={F - 1070} fill="#4a5866" />
      <rect x={DOOR_X} y={F - 160} width={200} height={160} fill="#3a4652" />
      <path d={`M${DOOR_X},1070 L${DOOR_X - 90},1100 L${DOOR_X - 90},${F - 10} L${DOOR_X},${F}`} fill="#5a5048" {...ink(4)} />
      {/* Dad's chair (wooden, side-on, empty) */}
      <g transform={`translate(${CHAIR_X} ${F})`}>
        <rect x={-80} y={-0.48 * PX_M7} width={170} height={20} rx={5} fill="#6b5e54" {...ink(4)} />
        <rect x={64} y={-1.0 * PX_M7} width={20} height={0.52 * PX_M7} rx={5} fill="#6b5e54" {...ink(4)} />
        <rect x={-74} y={-0.41 * PX_M7} width={14} height={0.41 * PX_M7} fill="#5a4e46" {...ink(3)} />
        <rect x={66} y={-0.41 * PX_M7} width={14} height={0.41 * PX_M7} fill="#5a4e46" {...ink(3)} />
        <rect x={52} y={-0.95 * PX_M7} width={40} height={10} fill="#5a4e46" />
      </g>
      {/* Mom's low bench on the left */}
      <g transform={`translate(110 ${F})`}>
        <rect x={-120} y={-0.38 * PX_M7} width={260} height={24} rx={6} fill="#7a7068" {...ink(4)} />
        {[-108, 118].map((x) => <rect key={x} x={x} y={-0.38 * PX_M7 + 24} width={16} height={0.38 * PX_M7 - 24} fill="#5a5048" {...ink(3)} />)}
      </g>
      <Baseboard F={F} c="#2e3338" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#5a5550" c2="#4e4944" seam="#3e3a36" n={10} />
      <Vignette id={id} v={0.62} />
    </g>
  );
};

/* ---------- board ---------- */
const SETS: { el: React.FC<{ f?: number; id?: string }>; name: string }[] = [
  { el: (p) => <SetRing {...p} />, name: "NOW · the ring (empty)" },
  { el: (p) => <g><SetRing {...p} cheer={1} /><RingFrontRopes /></g>, name: "NOW · ring + near ropes, crowd up" },
  { el: (p) => <Past id={`${p.id}p`}><SetYard {...p} /></Past>, name: "12 YRS AGO · the yard (flashback grade)" },
  { el: (p) => <Past id={`${p.id}p`}><SetRainWalk {...p} /></Past>, name: "Dad's walk, rain (Day 3, reused)" },
  { el: (p) => <Past id={`${p.id}p`}><SetEmptyRoom {...p} /></Past>, name: "After: empty chair, empty hooks" },
];
export const D7SB_W = 2340, D7SB_H = 900;
export const Day07SetsBoard: React.FC = () => {
  const cw = 380, ch = 676, gx = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D7SB_W} ${D7SB_H}`} width="100%" height="100%">
        <text x={gx} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 7 · GLOVES · sets (empty, no characters)</text>
        {SETS.map((S, i) => {
          const x = gx + i * (cw + 70), y = 110;
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el f={30} id={`d7b${i}`} /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke={GLOVE_RED_D} strokeWidth={4} />
              <text x={x} y={y + ch + 40} fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ddd">{S.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const Day07SetFull: React.FC<{ i: number }> = ({ i }) => {
  const S = SETS[i];
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S.el f={30} id={`d7f${i}`} /></svg></AbsoluteFill>;
};
export const _d7 = { Pt: null as unknown as Pt };
