// Day 15 ("TWO DOG TAGS") background sets, empty of people. Scale: a person at s = 1 is ~490 px (~1.75 m), 1 m ~ 280 px.
// Grey world, cold blue night/dawn; the only warm light is the kitchen bulb and explosion fire. Red is NEVER in the sets
// (it is kept for the red thread on Tommy's tag).
//   1  Kitchen15  (screen units) the kitchen now, at night: back wall, a window with night blue, a dresser, ONE hanging bulb
//                 over a wooden table, three chairs (Grandpa left, the kid right, the EMPTY chair behind the table, facing us).
//   2  Craft15    (screen units, true perspective) inside the landing craft looking forward at the bow ramp; `ramp` 0..1 lowers
//                 it (hinged at the bottom, falling away) and reveals the beach; spray over the side walls.
//   3  Beach15    ONE long side-on world (SideCam, world units, B15 = sand level): the sea (left) -> surf -> wet sand with steel
//                 obstacles -> dry sand rising -> a shell crater in front of a shattered sea wall -> the bluff with fires.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink, Floor, Baseboard, Chair, Contact } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { Smoke as FireSmoke } from "./day05-sets";
import { SideCam } from "./day10-sets";
import { Tracers } from "./day11-sets";
import { Blast13 } from "./day13-sets";
import { Soldier13, HOLD_F, HOLD_B } from "./day13-cast";
import { Rifle11 } from "./day11-props";
import { Stick } from "./day01-cast";
import { HERO12 } from "./day12-cast";

type P = { f?: number; id?: string };
type Pt = [number, number];
const INK = "#121416";
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const blob = (r: () => number, rx: number, ry: number, n = 9, j = 0.3) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)} `}Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }).join(" ") + " Z";
};
const Smoke: React.FC<React.ComponentProps<typeof FireSmoke>> = (p) => <g style={{ filter: "saturate(0.15)" }}><FireSmoke {...p} /></g>;
export const BULB15 = "#ffc98a", COLD15 = "#b9c9de", FIRE15 = "#ff8f45";

/* ================= 1) KITCHEN (screen units, 1080 x 1920) ================= */
export const F_K15 = 1600;                    // floor line (back wall foot)
export const TABLE15: Pt = [540, 1640];       // table centre on the floor (front legs), top at y - 210 (0.75 m)
export const TABLE_TOP15 = TABLE15[1] - 210, TABLE_W15 = 600;
export const BULB_P15: Pt = [540, 800];       // the bulb itself
export const CHAIR_L15: Pt = [290, 1660], CHAIR_R15 = [800, 1660] as Pt;   // Grandpa (left, faces right), the kid (right, faces left)
export const CHAIR_E15: Pt = [540, 1610];     // the empty chair: behind the table, facing the camera
/** a chair seen from the FRONT (its backrest towards us is the far side): used for the empty chair behind the table */
const FrontChair: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 0.62 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* back posts + top rail + two slats (the backrest is behind the seat, so it shows above the table) */}
    {[-92, 74].map((px) => <rect key={px} x={px} y={-480} width={18} height={480} rx={6} fill="#6e4529" {...ink(4)} />)}
    <rect x={-100} y={-492} width={200} height={46} rx={10} fill="#8a5a38" {...ink(4)} />
    {[-40, 22].map((px) => <rect key={px} x={px} y={-446} width={18} height={200} rx={5} fill="#7a4e30" {...ink(3)} />)}
    <rect x={-98} y={-262} width={196} height={20} rx={6} fill="#8a5a38" {...ink(3)} />
    {/* the seat edge facing us + front legs */}
    <path d="M-112,-226 L112,-226 L106,-200 L-106,-200 Z" fill="#8a5a38" {...ink(4)} />
    {[-100, 84].map((px) => <rect key={px} x={px} y={-200} width={16} height={200} fill="#6e4529" {...ink(3)} />)}
  </g>
);
/** the dresser on the right wall: plates on the rack, two doors below, a drawer */
const Dresser15: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={-760} width={300} height={420} fill="#5f8580" {...ink(5)} />
    {[0, 1, 2].map((k) => <rect key={k} x={10} y={-640 + k * 130} width={280} height={14} fill="#46645f" {...ink(2)} />)}
    {[0, 1, 2].map((k) => [0, 1, 2, 3].map((j) => <ellipse key={`${k}${j}`} cx={50 + j * 66} cy={-680 + k * 130} rx={28} ry={40} fill="#f1ece0" stroke={INK} strokeWidth={3} />))}
    <rect x={-14} y={-340} width={328} height={26} fill="#7a5638" {...ink(4)} />
    <rect x={0} y={-314} width={300} height={314} fill="#5a7d78" {...ink(5)} />
    <rect x={14} y={-300} width={272} height={60} rx={4} fill="#668a85" {...ink(3)} /><rect x={135} y={-276} width={30} height={10} rx={4} fill="#8a9095" />
    {[14, 154].map((dx) => <g key={dx}><rect x={dx} y={-228} width={132} height={214} rx={4} fill="#668a85" {...ink(3)} /><circle cx={dx + (dx < 100 ? 116 : 16)} cy={-120} r={7} fill="#8a9095" /></g>)}
  </g>
);
/** the table on its own: scenes draw it AFTER the seated people so it hides their legs */
export const KitchenTable15: React.FC = () => (
  <g>
      <Contact x={TABLE15[0]} y={TABLE15[1]} w={TABLE_W15 + 80} o={0.5} />
      <g transform={`translate(${TABLE15[0]} ${TABLE15[1]})`}>
        {/* top: a thick slab seen slightly from above (front edge + a sliver of the top surface) */}
        <path d={`M${-TABLE_W15 / 2 + 10},-236 L${TABLE_W15 / 2 - 10},-236 L${TABLE_W15 / 2},-210 L${-TABLE_W15 / 2},-210 Z`} fill="#a8754c" {...ink(4)} />
        <rect x={-TABLE_W15 / 2} y={-210} width={TABLE_W15} height={30} rx={4} fill="#8a5a38" {...ink(5)} />
        <rect x={-TABLE_W15 / 2 + 20} y={-186} width={TABLE_W15 - 40} height={30} fill="#6e4529" {...ink(3)} />
        {[-TABLE_W15 / 2 + 22, TABLE_W15 / 2 - 46].map((lx) => <rect key={lx} x={lx} y={-180} width={24} height={180} fill="#6e4529" {...ink(4)} />)}
        <path d={`M${-TABLE_W15 / 2 + 40},-232 L${TABLE_W15 / 2 - 60},-232`} stroke="#d4a475" strokeWidth={3} opacity={0.6} />
      </g>
  </g>
);
export const SetKitchen15: React.FC<P & { bulb?: number; table?: boolean; chairOut?: number }> = ({ f = 0, id = "k15", bulb = 1, table = true, chairOut = 0 }) => {
  const r = rng(15);
  const swing = Math.sin(f * 0.035) * 1.2;   // the bulb hangs still, a breath of movement only
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#1f3a3e"], [0.5, "#2f5357"], [1, "#3b6063"]]} /><Grad id={`${id}win`} stops={[[0, "#14284a"], [1, "#2d5288"]]} /></defs>
      <rect width={W} height={F_K15} fill={`url(#${id}w)`} />
      {/* wainscot: panelling on the lower wall */}
      <rect y={1180} width={W} height={F_K15 - 1180} fill="#6e4b32" />
      <rect y={1170} width={W} height={16} fill="#8a6142" {...ink(3)} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={20 + i * 136} y={1216} width={110} height={F_K15 - 1270} rx={4} fill="none" stroke="#523621" strokeWidth={4} />)}
      {/* the window (left), night outside: deep blue, a few far house lights, a bare tree */}
      <rect x={90} y={520} width={330} height={420} fill={`url(#${id}win)`} />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={110 + r() * 290} y={840 + r() * 70} width={10} height={12} fill={BULB15} opacity={0.5 + r() * 0.3} />)}
      <path d="M110,940 Q200,880 300,900 Q370,910 420,880 L420,940 Z" fill="#0d1a30" />
      <path d="M330,940 L334,800 M334,830 L300,790 M334,850 L372,810 M333,800 L346,760" stroke="#0d1a30" strokeWidth={7} strokeLinecap="round" fill="none" />
      <rect x={90} y={520} width={330} height={420} fill="none" stroke="#e3d9c6" strokeWidth={16} /><path d="M255,520 L255,940 M90,730 L420,730" stroke="#e3d9c6" strokeWidth={9} />
      <rect x={70} y={940} width={370} height={24} fill="#d8ccb6" {...ink(4)} />
      {/* thin curtains either side */}
      <path d="M60,500 Q90,700 70,960 L110,960 Q120,720 100,500 Z" fill="#a8553f" opacity={0.95} {...ink(3)} /><path d="M450,500 Q420,700 440,960 L400,960 Q392,720 410,500 Z" fill="#a8553f" opacity={0.95} {...ink(3)} />
      {/* the dresser (right) */}
      <Dresser15 x={740} y={F_K15} />
      {/* a small framed picture between window and dresser (left blank: owner to decide what is in it) */}
      <rect x={530} y={620} width={130} height={160} fill="#6b4a2e" {...ink(4)} /><rect x={546} y={636} width={98} height={128} fill="#c9bfa8" />
      <Baseboard F={F_K15} c="#4a3220" />
      <Floor id={id} F={F_K15} vp={[540, 1000]} c1="#6a4a32" c2="#553a27" seam="#3a2618" />
      {/* the bulb: a cord from the ceiling, a small enamel shade */}
      <g transform={`rotate(${swing} ${BULB_P15[0]} 0)`}>
        <line x1={BULB_P15[0]} y1={-10} x2={BULB_P15[0]} y2={BULB_P15[1] - 60} stroke="#0c0d0f" strokeWidth={5} />
        <path d={`M${BULB_P15[0] - 70},${BULB_P15[1] - 6} L${BULB_P15[0] + 70},${BULB_P15[1] - 6} L${BULB_P15[0] + 26},${BULB_P15[1] - 64} L${BULB_P15[0] - 26},${BULB_P15[1] - 64} Z`} fill="#2f6f64" {...ink(4)} />
        <circle cx={BULB_P15[0]} cy={BULB_P15[1] + 8} r={22} fill="#fff4dc" opacity={bulb} />
      </g>
      {/* pool of bulb light on the table zone + the floor */}
      <Light id={`${id}l`} x={540} y={1320} rx={640} ry={760} c={BULB15} o={0.36 * bulb} />
      {/* the empty chair BEHIND the table (drawn first), the table, the two side chairs */}
      <FrontChair x={CHAIR_E15[0] + 30 * chairOut} y={CHAIR_E15[1] + 22 * chairOut} s={0.62 + 0.03 * chairOut} />
      {table && <KitchenTable15 />}
      <Contact x={CHAIR_L15[0]} y={CHAIR_L15[1]} w={240} o={0.45} /><g style={{ filter: "sepia(0.7) saturate(1.8) brightness(1.25)" }}><Chair x={CHAIR_L15[0]} y={CHAIR_L15[1]} seat={126} /></g>
      <Contact x={CHAIR_R15[0]} y={CHAIR_R15[1]} w={240} o={0.45} /><g style={{ filter: "sepia(0.7) saturate(1.8) brightness(1.25)" }}><Chair x={CHAIR_R15[0]} y={CHAIR_R15[1]} seat={126} flip /></g>
    </g>
  );
};
export const KitchenLight15: React.FC<{ f?: number; bulb?: number }> = ({ f = 0, bulb = 1 }) => (
  <g><rect width={W} height={H} fill="#24365a" opacity={0.07} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="k15b" x={BULB_P15[0]} y={BULB_P15[1] + 20} color={BULB15} core={24} pool={760} intensity={0.8 * bulb * (1 - 0.01 * Math.sin(f * 0.21))}
      ceiling={{ y0: 0, y1: 520, opacity: 0.5 }} />
    <MotivatedLight id="k15w" x={255} y={730} color="#7fb0ff" core={0.01} pool={420} intensity={0.3} />
    <Vignette id="k15v" v={0.42} /></g>
);
/** close framing on the table top (cups / hands / tags), screen-space zoom of the same set */
export const K15_CU = { s: 2.1, cx: 540, cy: 1330 }, K15_FACE = { s: 1.7, cx: 330, cy: 1040 };

/* ================= 2) LANDING CRAFT (screen units, true perspective) ================= */
// camera inside the craft, eye 1.6 m above the deck, looking forward; horizon at HZ; f = focal length in px
const HZ = 900, FOC = 1000, EYE = 1.6, Z_RAMP = 4.571, RAMP_L = 2.2, HALF_W = 1.45, WALL_H = 1.9;
const pj = (x: number, h: number, z: number): Pt => [540 + (x * FOC) / z, HZ + ((EYE - h) * FOC) / z];
const poly = (ps: Pt[]) => "M" + ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L") + " Z";
/** where the top edge of the ramp is, for a ramp opening 0..1 (0 = shut, 1 = lying on the sand, ~100 deg) */
export const rampTop15 = (ramp: number) => { const a = ramp * (Math.PI * 100) / 180; return { h: RAMP_L * Math.cos(a), z: Z_RAMP + RAMP_L * Math.sin(a) }; };
/** the screen point on the deck at depth z (m) and side offset x (m): for placing the two soldiers */
export const craftPt15 = (x: number, z: number): Pt => pj(x, 0, z);
export const craftScale15 = (z: number) => (FOC / z) / 280;   // the Stick scale for a person standing at depth z
const BeachView15: React.FC<{ f: number; id: string }> = ({ f, id }) => {
  const r = rng(151);
  return (
    <g>
      {/* the beach seen straight ahead through the open bow: sea, surf, sand, obstacles, the sea wall + bluff, smoke */}
      <rect x={0} y={HZ - 40} width={W} height={400} fill="#8a7a5e" />
      <path d={`M0,${HZ - 40} Q200,${HZ - 110} 420,${HZ - 70} Q640,${HZ - 130} 820,${HZ - 80} Q960,${HZ - 60} ${W},${HZ - 100} L${W},${HZ - 20} L0,${HZ - 20} Z`} fill="#3e4a35" {...ink(3)} />
      <rect x={0} y={HZ - 26} width={W} height={14} fill="#9a9a90" {...ink(2)} />
      {[[180, HZ - 80], [700, HZ - 100], [930, HZ - 70]].map(([x, y], i) => <g key={i}><Light id={`${id}bf${i}`} x={x} y={y} rx={220} ry={90} c={FIRE15} o={0.6} /><Smoke f={f + i * 30} x={x} y={y} id={`${id}bs${i}`} s={1.2} o={0.6} seed={21 + i} /></g>)}
      <rect x={0} y={HZ - 12} width={W} height={60} fill="#c9a77a" />
      <rect x={0} y={HZ + 40} width={W} height={300} fill="#a88a62" />
      {/* steel obstacles on the sand (crossed beams), small with distance */}
      {[[120, HZ + 30, 0.5], [380, HZ + 12, 0.35], [640, HZ + 22, 0.42], [900, HZ + 40, 0.55], [260, HZ + 70, 0.8], [780, HZ + 90, 0.9]].map(([x, y, s], i) => <Hedgehog15 key={i} x={x} y={y} s={s * 0.45} />)}
      {/* wet sand and the surf line, then the sea between us and the beach */}
      <path d={`M0,${HZ + 110} Q300,${HZ + 96} 540,${HZ + 112} Q800,${HZ + 126} ${W},${HZ + 104} L${W},${H} L0,${H} Z`} fill="#2f6b78" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${((i * 160 + f * 2) % (W + 200)) - 100},${HZ + 112 + (i % 3) * 16} q30,-8 60,0 t60,0`} stroke="#c9d2da" strokeWidth={4} fill="none" opacity={0.7} />)}
      <rect x={0} y={HZ + 108} width={W} height={6} fill="#dfe6ec" opacity={0.6} />
      {Array.from({ length: 10 }).map((_, i) => <path key={`w${i}`} d={`M${r() * W},${HZ + 150 + r() * 200} q40,-10 80,0`} stroke="#6f8494" strokeWidth={4} fill="none" opacity={0.6} />)}
    </g>
  );
};
export const SetCraft15: React.FC<P & { ramp?: number }> = ({ f = 0, id = "lc15", ramp = 0 }) => {
  const zs = [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, Z_RAMP];
  const rt = rampTop15(ramp), hinge = pj(0, 0, Z_RAMP)[1];
  const RW = HALF_W - 0.02, rL = pj(-RW, rt.h, rt.z), rR = pj(RW, rt.h, rt.z), hL = pj(-RW, 0, Z_RAMP), hR = pj(RW, 0, Z_RAMP);
  const r = rng(152);
  // spray: droplets thrown over the walls, falling back (repeating every 50 frames, offset per drop)
  const spray = Array.from({ length: 40 }, () => [r(), r(), r(), r()]);
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#22365a"], [0.55, "#5a7aa3"], [0.85, "#d99a78"], [1, "#f2b98a"]]} /></defs>
      <rect width={W} height={HZ + 60} fill={`url(#${id}sk)`} />
      {/* low cloud bands */}
      {[[200, 300, 520], [820, 420, 600], [420, 600, 700]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={70} fill="#3d5679" opacity={0.55} />)}
      {/* the beach: only seen where the ramp no longer blocks it */}
      <BeachView15 f={f} id={id} />
      {/* the deck: grated steel floor between the two walls, ribs across */}
      <path d={poly([pj(-HALF_W, 0, 0.9), pj(HALF_W, 0, 0.9), pj(HALF_W, 0, Z_RAMP), pj(-HALF_W, 0, Z_RAMP)])} fill="#4c5a63" {...ink(5)} />
      {zs.map((z) => <path key={z} d={`M${pj(-HALF_W, 0, z).join(",")} L${pj(HALF_W, 0, z).join(",")}`} stroke="#333e45" strokeWidth={Math.max(3, 9 / z)} />)}
      {[-0.9, -0.3, 0.3, 0.9].map((x) => <path key={x} d={`M${pj(x, 0, 0.9).join(",")} L${pj(x, 0, Z_RAMP).join(",")}`} stroke="#2c3033" strokeWidth={4} opacity={0.8} />)}
      {/* seawater sloshing on the deck */}
      <path d={poly([pj(-HALF_W, 0, 1.6), pj(HALF_W, 0, 1.4), pj(HALF_W, 0, 3.1), pj(-HALF_W, 0, 3.4)])} fill="#5f93a8" opacity={0.45} />
      {/* the two side walls (steel plate, ribs, rivets), tops lit cold */}
      {[-1, 1].map((sd) => { const x = sd * HALF_W;
        return <g key={sd}>
          <path d={poly([pj(x, 0, 0.6), pj(x, 0, Z_RAMP), pj(x, WALL_H, Z_RAMP), pj(x, WALL_H, 0.6)])} fill={sd < 0 ? "#5d7280" : "#53676f"} {...ink(6)} />
          {zs.map((z) => <path key={z} d={`M${pj(x, 0, z).join(",")} L${pj(x, WALL_H, z).join(",")}`} stroke="#2a2e31" strokeWidth={Math.max(4, 14 / z)} />)}
          {zs.slice(1).map((z) => [0.4, 0.9, 1.4].map((h) => { const p = pj(x, h, z); return <circle key={`${z}${h}`} cx={p[0]} cy={p[1]} r={Math.max(2, 9 / z)} fill="#5e6368" />; }))}
          <path d={`M${pj(x, WALL_H, 0.6).join(",")} L${pj(x, WALL_H, Z_RAMP).join(",")}`} stroke="#8b939b" strokeWidth={6} />
        </g>; })}
      {/* the ramp: hinged at the deck's far edge; its face shown while it stands, its inside face (deck plates) once it falls */}
      <path d={poly([hL, hR, rR, rL])} fill={ramp < 0.9 ? "#647a86" : "#5b6d76"} {...ink(6)} />
      {ramp < 0.9 && [0.25, 0.5, 0.75].map((u) => { const a = pj(-RW, rt.h * u, Z_RAMP + (rt.z - Z_RAMP) * u), b = pj(RW, rt.h * u, Z_RAMP + (rt.z - Z_RAMP) * u); return <path key={u} d={`M${a.join(",")} L${b.join(",")}`} stroke="#2b2f32" strokeWidth={6} />; })}
      {/* chains running from the wall tops to the ramp's top corners */}
      {[[-1, rL], [1, rR]].map(([sd, p], i) => { const a = pj((sd as number) * HALF_W, WALL_H, Z_RAMP - 0.2); const q = p as Pt; return <path key={i} d={`M${a.join(",")} Q${(a[0] + q[0]) / 2},${Math.max(a[1], q[1]) + 30} ${q.join(",")}`} stroke="#1c1e20" strokeWidth={5} fill="none" strokeDasharray="10 6" />; })}
      <rect x={hL[0] - 10} y={hinge - 8} width={hR[0] - hL[0] + 20} height={16} fill="#2a2d30" {...ink(3)} />
      {/* spray over both walls */}
      {spray.map(([a, b, c, d], i) => { const t = ((f + a * 50) % 50) / 50, sd = b < 0.5 ? -1 : 1, zz = 0.9 + c * 1.6, top = pj(sd * HALF_W, WALL_H, zz), x = top[0] - sd * t * (80 + 220 * d), y = top[1] - (260 + 200 * d) * t + 900 * t * t;
        return <circle key={i} cx={x} cy={y} r={3 + d * 6} fill="#dfe8ef" opacity={0.6 * (1 - t)} />; })}
    </g>
  );
};
export const CraftLight15: React.FC<{ f?: number; ramp?: number }> = ({ f = 0, ramp = 0 }) => (
  <g><rect width={W} height={H} fill="#2e4670" opacity={0.08} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="lc15s" x={540} y={600} color={COLD15} core={0.01} pool={780} intensity={0.32} />
    <MotivatedLight id="lc15f" x={540} y={HZ - 60} color={FIRE15} core={0.01} pool={520} intensity={0.25 * ramp + 0.03 * Math.sin(f * 0.6)} />
    <Vignette id="lc15v" v={0.42} /></g>
);

/* ================= 3) BEACH: one long side-on world (world units, SideCam) ================= */
export const B15 = 1500;                                      // sand level at the waterline
export const SEA_X15 = 0;                                     // where the water meets the sand (surf line)
export const WALL_X15 = 4300, WALL_H15 = 600;                 // the sea wall's front face, its height (~2.1 m)
export const CRATER_X0 = 3620, CRATER_X1 = 4140, CRATER_D = 300;   // the shell crater right in front of the wall (~1.1 m deep)
const BX0 = -6000, BX1 = 9000, BY0 = -7000, BY1 = 9000;
/** the sand surface (y down); the sea floor continues under the water left of SEA_X15 */
export const sand15 = (x: number) => {
  const rise = x < 1200 ? 0 : x > WALL_X15 ? 150 : 150 * ((x - 1200) / (WALL_X15 - 1200)) ** 1.4;  // dry sand rising toward the wall
  const dd = SEA_X15 - x, sea = x < SEA_X15 ? dd * 0.3 + dd * dd * 0.0003 : 0;                                  // sea floor sloping down
  const cu = (x - CRATER_X0) / (CRATER_X1 - CRATER_X0);
  const cr = x > CRATER_X0 && x < CRATER_X1 ? CRATER_D * Math.sin(cu * Math.PI) ** 0.7 * (1 + 0.08 * Math.sin(cu * 23) + 0.05 * Math.sin(cu * 51)) : 0;
  const lip = (x > CRATER_X0 - 120 && x <= CRATER_X0) ? 40 * Math.sin(((x - CRATER_X0 + 120) / 120) * Math.PI) : 0;
  return B15 + sea - rise + cr - lip + 6 * Math.sin(x * 0.006);
};
/** the czech hedgehog: three crossed steel beams (~1.4 m). (x, y) = ground point */
export const Hedgehog15: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    {[[-200, 0, 170, -400], [200, 0, -170, -400], [-60, 20, 60, -430]].map(([a, b, c, d], i) => <g key={i}>
      <path d={`M${a},${b} L${c},${d}`} stroke={INK} strokeWidth={46} strokeLinecap="square" /><path d={`M${a},${b} L${c},${d}`} stroke={i === 2 ? "#4a4f55" : "#5c636b"} strokeWidth={32} strokeLinecap="square" />
      <path d={`M${a},${b} L${c},${d}`} stroke="#6c737a" strokeWidth={6} transform="translate(-8 -4)" opacity={0.6} /></g>)}
    <ellipse cx={0} cy={6} rx={240} ry={22} fill="#000" opacity={0.35} />
  </g>
);
const Stake15: React.FC<{ x: number; y: number; h: number; lean: number }> = ({ x, y, h, lean }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean})`}><rect x={-14} y={-h} width={28} height={h + 10} fill="#4a4036" {...ink(4)} /><path d={`M-14,${-h + 20} L14,${-h + 40}`} stroke="#2a241e" strokeWidth={4} /></g>
);
export const SetBeach15: React.FC<P & { layer?: "far" | "near" | "all"; fires?: number; tracers?: boolean }> = ({ f = 0, id = "bc15", layer = "all", fires = 1, tracers = true }) => {
  const far = layer !== "near", near = layer !== "far";
  const xs = Array.from({ length: 700 }, (_, i) => BX0 + (i / 699) * (BX1 - BX0));
  const gd = `M${BX0},${BY1} ` + xs.map((x) => `L${x.toFixed(0)},${(x > WALL_X15 ? sand15(x) - WALL_H15 + 40 : sand15(x)).toFixed(1)}`).join(" ") + ` L${BX1},${BY1} Z`;
  const r = rng(153);
  const wallTop = sand15(WALL_X15) - WALL_H15;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#1d2f4f"], [0.42, "#456a96"], [0.55, "#9fb3c8"], [0.6, "#f0b98e"], [0.63, "#f6cf9e"]]} />
        <filter id={`${id}cl`} x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation={70} /></filter>
        <Grad id={`${id}sd`} stops={[[0, "#d8b98a"], [0.08, "#bf9e70"], [1, "#6e5638"]]} />
        <Grad id={`${id}wet`} stops={[[0, "#7d6448", 0.85], [1, "#7d6448", 0]]} />
        <filter id={`${id}gr`} x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={3} seed={15} /><feDiffuseLighting surfaceScale={4} lightingColor="#ffffff"><feDistantLight azimuth={200} elevation={40} /></feDiffuseLighting><feComposite in2="SourceAlpha" operator="in" /></filter></defs>
      {far && <g>
        <rect x={BX0} y={BY0} width={BX1 - BX0} height={BY1 - BY0} fill={`url(#${id}sk)`} />
        {/* low overcast + a pale band where the dawn is behind the clouds (left, over the sea) */}
        <Light id={`${id}dawn`} x={-2600} y={1300} rx={3200} ry={600} c="#ffcf9a" o={0.6} />
        <g filter={`url(#${id}cl)`}>{[[-3000, 700, 1600], [-200, 560, 1800], [2600, 640, 1700], [5400, 520, 1900], [1200, 900, 1400]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={170} fill="#3a557a" opacity={0.6} />)}</g>
        {/* other landing craft far out on the sea (left) */}
        {[[-4200, 1440, 0.5], [-2900, 1460, 0.38], [-5200, 1450, 0.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-300,0 L300,0 L260,-120 L-280,-130 Z" fill="#4a5a66" {...ink(6)} /><rect x={-60} y={-200} width={120} height={80} fill="#4a5a66" {...ink(5)} /></g>)}
        {/* the bluff behind the wall: dark grass slope, a bunker slit, fires + smoke columns along the top */}
        <path d={`M${WALL_X15 + 280},${wallTop + 40} Q${WALL_X15 + 800},${wallTop - 200} ${WALL_X15 + 1500},${wallTop - 560} Q${WALL_X15 + 2600},${wallTop - 760} ${BX1},${wallTop - 800} L${BX1},${B15 + 400} L${WALL_X15 + 280},${B15 + 400} Z`} fill="#4d5e3a" {...ink(6)} />
        <rect x={WALL_X15 + 1180} y={wallTop - 520} width={260} height={40} rx={8} fill="#0b0c0d" {...ink(4)} /><path d={`M${WALL_X15 + 1120},${wallTop - 540} L${WALL_X15 + 1500},${wallTop - 540} L${WALL_X15 + 1460},${wallTop - 580} L${WALL_X15 + 1150},${wallTop - 580} Z`} fill="#3a3e40" {...ink(4)} />
        {[[WALL_X15 + 700, wallTop - 330, 500], [WALL_X15 + 2100, wallTop - 680, 560], [1800, B15 - 200, 420]].map(([x, y, w], i) => <g key={i}><Light id={`${id}fg${i}`} x={x} y={y} rx={w} ry={w * 0.45} c={FIRE15} o={0.65 * fires} /><Smoke f={f + i * 40} x={x} y={y} id={`${id}s${i}`} s={3} o={0.55} seed={4 + i * 3} /></g>)}
        {/* grass tufts on the bluff */}
        {Array.from({ length: 40 }).map((_, i) => { const x = WALL_X15 + 400 + r() * 3300, t = Math.min(1, (x - WALL_X15) / 1500), y = wallTop + 40 - 600 * t + (r() - 0.5) * 40; return <path key={i} d={`M${x},${y} l-10,-40 M${x},${y} l4,-50 M${x},${y} l16,-36`} stroke="#2f3d22" strokeWidth={5} strokeLinecap="round" />; })}
      </g>}
      {near && <g>
        {/* the far rim of the crater: the beach surface behind the hole (darker, it is in shadow) */}
        <path d={`M${CRATER_X0 - 200},${sand15(CRATER_X0 - 200)} L${CRATER_X0 - 40},${sand15(CRATER_X0 - 200) - 34} Q${(CRATER_X0 + CRATER_X1) / 2},${sand15(CRATER_X0) - 60} ${CRATER_X1 + 60},${sand15(CRATER_X1) - 10} L${CRATER_X1 + 60},${B15 + 600} L${CRATER_X0 - 200},${B15 + 600} Z`} fill="#9a7e58" {...ink(5)} />
        {/* the sand (and the sea floor), with grain */}
        <path d={gd} fill={`url(#${id}sd)`} {...ink(6)} /><path d={gd} filter={`url(#${id}gr)`} style={{ mixBlendMode: "overlay" }} opacity={0.28} />
        {/* wet sand: darker band from the surf to ~1200 */}
        {Array.from({ length: 40 }, (_, i) => { const x = SEA_X15 + i * 32; return <rect key={`ws${i}`} x={x} y={sand15(x) + 3} width={34} height={120} fill={`url(#${id}wet)`} opacity={1 - i / 40} />; })}
        {/* the sea wall: concrete, shattered at the top, a gap blown in it */}
        <path d={`M${WALL_X15},${sand15(WALL_X15) + 20} L${WALL_X15},${wallTop + 30} L${WALL_X15 + 60},${wallTop} L${WALL_X15 + 140},${wallTop + 50} L${WALL_X15 + 200},${wallTop + 10} L${WALL_X15 + 300},${wallTop + 30} L${WALL_X15 + 300},${sand15(WALL_X15) + 20} Z`} fill="#a3a49c" {...ink(6)} />
        {[0.25, 0.5, 0.75].map((u) => <path key={u} d={`M${WALL_X15 + 6},${wallTop + 40 + u * (WALL_H15 - 60)} L${WALL_X15 + 294},${wallTop + 40 + u * (WALL_H15 - 60)}`} stroke="#7a7b74" strokeWidth={4} />)}
        <path d={`M${WALL_X15 + 40},${wallTop + 90} l40,70 l-20,60 M${WALL_X15 + 180},${wallTop + 60} l-30,90`} stroke="#2a2d2f" strokeWidth={5} fill="none" />
        {/* chunks of concrete broken off, lying on the crater's far lip */}
        {Array.from({ length: 9 }).map((_, i) => { const x = WALL_X15 - 160 + r() * 150, k = 18 + r() * 30; return <path key={i} transform={`translate(${x} ${sand15(x) - k * 0.3})`} d={blob(r, k, k * 0.7, 6, 0.2)} fill="#9a9b93" stroke={INK} strokeWidth={3} />; })}
        {/* the crater: a dark inner shadow on its far wall (the side the fire lights is the near one) */}
        <path d={`M${CRATER_X0},${sand15(CRATER_X0)} ${Array.from({ length: 30 }, (_, i) => { const x = CRATER_X0 + ((i + 1) / 30) * (CRATER_X1 - CRATER_X0); return `L${x.toFixed(0)},${sand15(x).toFixed(1)}`; }).join(" ")} L${CRATER_X1},${sand15(CRATER_X1) + 40} L${CRATER_X0},${sand15(CRATER_X0) + 40} Z`} fill="#3a2c1c" opacity={0.45} />
        {/* obstacles: hedgehogs + stakes, more near the waterline */}
        {[[250, 1], [980, 1.05], [1750, 0.95], [2620, 1], [3300, 0.9]].map(([x, s], i) => <Hedgehog15 key={i} x={x} y={sand15(x) + 8} s={s * 0.7} r={(i % 2 ? 1 : -1) * 4} />)}
        {[[600, 160, -10], [1400, 200, 8], [2200, 150, -6], [3000, 180, 12]].map(([x, h, l], i) => <Stake15 key={i} x={x} y={sand15(x) + 6} h={h} lean={l} />)}
        {/* shell holes (shallow) + debris: a helmet, a dropped pack, a coil of rope, a broken rifle */}
        {[1150, 2050, 2900].map((x, i) => <ellipse key={i} cx={x} cy={sand15(x) + 10} rx={150 + i * 20} ry={22} fill="#24221f" stroke={INK} strokeWidth={4} />)}
        <path d={`M1560,${sand15(1560) + 4} Q1580,${sand15(1560) - 36} 1630,${sand15(1560) - 34} Q1670,${sand15(1560) - 30} 1676,${sand15(1560) + 4} Z`} fill="#4d5344" {...ink(4)} />
        <rect x={2440} y={sand15(2440) - 60} width={110} height={64} rx={14} fill="#4a4f40" {...ink(4)} />
        <path d={`M3450,${sand15(3450) - 6} L3700,${sand15(3700) - 30}`} stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={`M3450,${sand15(3450) - 6} L3700,${sand15(3700) - 30}`} stroke="#5a4532" strokeWidth={9} strokeLinecap="round" />
        {/* pebbles + clods scattered */}
        {Array.from({ length: 220 }).map((_, i) => { const x = -300 + r() * 4500, v = r(), y = sand15(x) + 14 + v * 600, k = 4 + 26 * v; return (x > CRATER_X0 && x < CRATER_X1 && v < 0.2) ? null : <path key={i} transform={`translate(${x} ${y})`} d={blob(r, k, k * 0.55, 7, 0.25)} fill={r() < 0.5 ? "#8e7656" : "#a48a66"} stroke={INK} strokeWidth={1 + 2 * v} opacity={0.35 + 0.6 * v} />; })}
        {tracers && <Tracers a={[WALL_X15 + 1300, wallTop - 500]} b={[900, B15 - 60]} f={f} n={5} w={6} seed={15} />}
      </g>}
    </g>
  );
};
/** the sea in front of anything standing in it: draw AFTER the waders, clipped to x < SEA_X15 + surf */
export const WATER15 = B15 + 2;   // the water surface: it meets the (wavy) sand right at the surf line
export const Sea15: React.FC<{ f: number; x0?: number; x1?: number; o?: number }> = ({ f, x0 = BX0, x1 = SEA_X15 + 60, o = 1 }) => {
  const y = WATER15;
  const floor = Array.from({ length: 80 }, (_, i) => { const x = x1 - (i / 79) * (x1 - x0); return `L${x.toFixed(0)},${Math.max(y, sand15(x)).toFixed(1)}`; }).join(" ");
  const body = `M${x0},${y} L${x1},${y} ${floor} Z`;
  return (
    <g opacity={o}>
      <defs><linearGradient id="sea15g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f97a3" /><stop offset="0.2" stopColor="#2f6d7a" stopOpacity={0.95} /><stop offset="1" stopColor="#163d4a" stopOpacity={0.98} /></linearGradient></defs>
      <path d={body} fill="url(#sea15g)" />
      {Array.from({ length: 30 }).map((_, i) => { const xx = x0 + (((i * 260 + f * 4) % (x1 - x0 + 400)) - 200); return <path key={i} d={`M${xx},${y + 14 + (i % 3) * 22} q40,-12 80,0 t80,0`} stroke="#a9d3da" strokeWidth={5} fill="none" opacity={0.75} />; })}
      {/* surf foam where the water runs up the sand */}
      {Array.from({ length: 6 }).map((_, i) => { const xx = x1 - 140 + i * 30 + Math.sin(f * 0.12 + i) * 20; return <ellipse key={`f${i}`} cx={xx} cy={y + 30 + (i % 2) * 14} rx={70} ry={12} fill="#dfe6ec" opacity={0.55} />; })}
      <rect x={x0} y={y - 4} width={x1 - x0} height={7} fill="#a9b8c4" opacity={0.6} />
    </g>
  );
};
export const BeachLight15: React.FC<{ f?: number; fire?: number }> = ({ f = 0, fire = 1 }) => (
  <g><rect width={W} height={H} fill="#2e4670" opacity={0.07} style={{ mixBlendMode: "multiply" }} />
    <MotivatedLight id="bc15m" x={100} y={900} color="#ffd2a0" core={0.01} pool={900} intensity={0.35} />
    <MotivatedLight id="bc15f" x={W} y={1000} color={FIRE15} core={0.01} pool={760} intensity={(0.28 + 0.05 * Math.sin(f * 0.7)) * fire} />
    <Vignette id="bc15v" v={0.4} /></g>
);
/* framings (also the motion tests' cameras): ground ~65% down the frame */
export const C15_ALL = { s: 0.16, cx: 1500, cy: 1080 }, C15_SURF = { s: 0.5, cx: 300, cy: 1000 }, C15_SAND = { s: 0.45, cx: 2000, cy: 900 },
  C15_RUN = { s: 0.42, cx: 2900, cy: 880 }, C15_CRATER = { s: 0.62, cx: 3900, cy: 1300 }, C15_CRATER_CU = { s: 1.15, cx: 3880, cy: 1520 };

/* ================= board ================= */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SetKitchen15 {...p} /><KitchenLight15 f={p.f} /></g>, name: "1a · Kitchen at night (wide)" },
  { el: (p) => <g><SideCam {...K15_CU}><SetKitchen15 {...p} /></SideCam><KitchenLight15 f={p.f} /></g>, name: "1b · Kitchen: table close-up" },
  { el: (p) => <g><SetCraft15 {...p} ramp={0} /><CraftLight15 f={p.f} ramp={0} /></g>, name: "2a · Landing craft, ramp up" },
  { el: (p) => <g><SetCraft15 {...p} ramp={0.55} /><CraftLight15 f={p.f} ramp={0.55} /></g>, name: "2b · Ramp falling" },
  { el: (p) => <g><SetCraft15 {...p} ramp={1} /><CraftLight15 f={p.f} ramp={1} /></g>, name: "2c · Ramp down: the beach" },
  { el: (p) => <g><SideCam {...C15_ALL}><SetBeach15 {...p} /><Sea15 f={p.f} /></SideCam><BeachLight15 f={p.f} /></g>, name: "3a · Beach: the whole run" },
  { el: (p) => <g><SideCam {...C15_SURF}><SetBeach15 {...p} /><Sea15 f={p.f} /></SideCam><BeachLight15 f={p.f} /></g>, name: "3b · Beach: the surf" },
  { el: (p) => <g><SideCam {...C15_SAND}><SetBeach15 {...p} /><Blast13 x={2250} y={sand15(2250)} k={0.3} s={0.9} id={`${p.id}b`} /></SideCam><BeachLight15 f={p.f} /></g>, name: "3c · Beach: sand + a shell" },
  { el: (p) => <g><SideCam {...C15_CRATER}><SetBeach15 {...p} /></SideCam><BeachLight15 f={p.f} /></g>, name: "3d · Crater + sea wall" },
  { el: (p) => <g><SideCam {...C15_CRATER_CU}><SetBeach15 {...p} /></SideCam><BeachLight15 f={p.f} /></g>, name: "3e · Inside the crater (close)" },
];
/** scale check: stand-in figures in a few sets (plain grey, not the cast) */
const ScaleIn: React.FC<{ i: number }> = ({ i }) => {
  const sol = (x: number, y: number, s = 1, flip = false, v = 0) => <Soldier13 x={x} y={y} s={s} v={v} face="charge" flip={flip} armF={HOLD_F} armB={HOLD_B} holdF={<Rifle11 x={64} y={-318} r={-7} />} />;
  if (i === 0) return <g><Stick x={CHAIR_L15[0] + 40} y={CHAIR_L15[1]} look={HERO12} dim={0.6} /><Stick x={CHAIR_R15[0] - 40} y={CHAIR_R15[1]} look={HERO12} s={0.62} flip dim={0.6} /></g>;
  if (i === 2 || i === 4) { const z = 2.4, p = craftPt15(-0.45, z), q = craftPt15(0.5, z); return <g>{sol(p[0], p[1], craftScale15(z))}{sol(q[0], q[1], craftScale15(z), true, 1)}</g>; }
  if (i === 6) return <SideCam {...C15_SURF}>{sol(200, sand15(200), 1, false, 0)}{sol(520, sand15(520), 1, false, 1)}</SideCam>;
  if (i === 8) return <SideCam {...C15_CRATER}>{sol(3760, sand15(3760), 1, false, 0)}</SideCam>;
  return null;
};
export const Day15Set: React.FC<{ i: number; scale?: boolean }> = ({ i, scale }) => { const S = SETS[i]; return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><S.el f={30} id={`d15s${i}`} />{scale && <ScaleIn i={i} />}</svg></AbsoluteFill>; };
export const DAY15_SET_N = SETS.length;
export const DAY15_SET_NAMES = SETS.map((s) => s.name);
