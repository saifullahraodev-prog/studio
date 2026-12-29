// Day 17 ("THE LAST DANCE") background sets, empty of people. Scale: a person at s = 1 is ~490 px (~1.75 m), 1 m ~ 280 px.
// Bright, warm colours (owner: no dull colours). RED is NEVER used in the sets: it is kept for Rose's shoes / slippers.
// Each set has ONE motivated light: the 3 pm window sun (his room), a soft morning window (her room), the warm spill from his
// open door (corridor), the glitter ball spot (dance hall), the garden sun (wedding), the orange pendant (flat kitchen),
// the street lamp (rain), the floor lamp (living room).
//   1  CareRoom17   his care-home room: door (left, open), clock at 3:00, wedding photo, armchair, the empty chair,
//                   the record player on a cabinet, window + garden, the cat's sill.
//   2  HerRoom17    the room next door: her chair by the big window, bed, bedside vase + the same wedding photo, door (right).
//   3  Hall17       care-home corridor, side-on: his door open (warm spill + the record player inside), handrail, bench.
//   4  DanceHall17  1975: glitter ball, light-up floor tiles that change ON THE BEAT, speakers, a jukebox.
//   5  Wedding17    garden: white arch with flowers, aisle, white chairs, doves, big blue sky.
//   6  Flat17       their first tiny kitchen (1970s): mustard tiles, stove, toaster, rotary phone, puppy basket, pendant lamp.
//   7  Rain17       night street in the rain: one street lamp, a lit café, wet pavement reflections, puddles.
//   8  Living17     their living room (evening): the SAME record player, sofa, floor lamp, photos, coffee table, the dog.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink, Contact, Baseboard } from "./day01-sets";
import { MotivatedLight } from "./lighting";
import { Dad16, Son16 } from "./day16-cast";
import { Dog16, Cat16, PerchBird16, Bird16, PottedPlant16, ShadeBox } from "./day16-life";
import { BEAT17 } from "./day17-beats";

type P = { f?: number; id?: string };
type Pt = [number, number];
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const blob = (r: () => number, rx: number, ry: number, n = 9, j = 0.25) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return pts.map((p, i) => { const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return `${i ? "" : `M${((p[0] + pts[n - 1][0]) / 2).toFixed(1)},${((p[1] + pts[n - 1][1]) / 2).toFixed(1)} `}Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }).join(" ") + " Z";
};
const sn = Math.sin;
export const SUN17 = "#ffd59a", MORN17 = "#fff2d6", LAMP17 = "#ffd9a0", COOL17 = "#e6efff";

/* ======================= shared pieces ======================= */
const Tree17: React.FC<{ x: number; y: number; k?: number; seed: number; c?: [string, string] }> = ({ x, y, k = 1, seed, c = ["#4f8f45", "#6fae55"] }) => {
  const r = rng(seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-24,0 Q-16,-200 -14,-330 L14,-330 Q16,-200 24,0 Z" fill="#6b4a30" {...ink(4)} />
      {[[-110, -470, 160], [100, -480, 170], [0, -600, 190], [-40, -420, 140], [70, -410, 130]].map(([cx, cy, rr], i) => (
        <path key={i} transform={`translate(${cx} ${cy})`} d={blob(r, rr, rr * 0.9)} fill={i % 2 ? c[1] : c[0]} {...ink(5)} />
      ))}
      <path transform="translate(-60 -640)" d={blob(r, 90, 60)} fill="#fff" opacity={0.12} />
    </g>
  );
};
/** wall clock; h, m = the time shown */
export const Clock17: React.FC<{ x: number; y: number; r?: number; h?: number; m?: number; c?: string }> = ({ x, y, r = 70, h = 3, m = 0, c = "#fbf8f0" }) => {
  const am = (m / 60) * Math.PI * 2, ah = ((h % 12) / 12 + m / 720) * Math.PI * 2;
  return (
    <g><circle cx={x} cy={y} r={r} fill={c} {...ink(5)} /><circle cx={x} cy={y} r={r - 10} fill="none" stroke="#d9d0bd" strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={x + sn(a) * (r - 18)} y1={y - Math.cos(a) * (r - 18)} x2={x + sn(a) * (r - 8)} y2={y - Math.cos(a) * (r - 8)} stroke="#121416" strokeWidth={i % 3 ? 3 : 6} />; })}
      <line x1={x} y1={y} x2={x + sn(ah) * r * 0.5} y2={y - Math.cos(ah) * r * 0.5} stroke="#121416" strokeWidth={8} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + sn(am) * r * 0.75} y2={y - Math.cos(am) * r * 0.75} stroke="#121416" strokeWidth={5} strokeLinecap="round" />
      <circle cx={x} cy={y} r={6} fill="#121416" /></g>
  );
};
/** the wedding photo (a small drawn couple under an arch), the clue that hangs in both care-home rooms */
export const Photo17: React.FC<{ x: number; y: number; s?: number; tilt?: number; id: string }> = ({ x, y, s = 1, tilt = 0, id }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x={-70} y={-90} width={140} height={180} rx={6} fill="#c9a06a" {...ink(4)} /><rect x={-56} y={-76} width={112} height={152} fill="#e8f1f8" />
    <path d="M-40,60 L-40,-20 Q0,-70 40,-20 L40,60" fill="none" stroke="#fbf8f0" strokeWidth={8} />
    <rect x={-56} y={50} width={112} height={26} fill="#a9d68a" />
    {[[-16, "#fbf8f0", "#7a6a5a"], [16, "#fbf8f0", "#3a5f8f"]].map(([dx, hc, bc], i) => <g key={i}><circle cx={dx as number} cy={-6} r={11} fill={hc as string} stroke="#121416" strokeWidth={2} /><path d={`M${dx},5 L${dx},38 M${dx},38 L${(dx as number) - 8},58 M${dx},38 L${(dx as number) + 8},58`} stroke="#121416" strokeWidth={3} />{i === 0 ? <path d={`M${(dx as number) - 2},10 L${(dx as number) - 14},50 L${(dx as number) + 12},50 Z`} fill="#fbf8f0" stroke="#121416" strokeWidth={2} /> : <rect x={(dx as number) - 7} y={8} width={14} height={30} fill={bc as string} />}</g>)}
    <rect x={-70} y={-90} width={140} height={180} rx={6} fill="none" stroke="#fff" strokeWidth={2} opacity={0.4} />
    <ShadeBox x={-70} y={-90} w={140} h={180} id={`${id}ph`} k={0.5} />
  </g>
);
/** THE record player (the same one in the living room and his care-home room): `f` spins the record, `on` lowers the arm */
export const RecordPlayer17: React.FC<{ x: number; y: number; s?: number; f?: number; on?: boolean; id: string; arm?: number }> = ({ x, y, s = 1, f = 0, on = true, id, arm }) => {
  const a = on ? (f / 30) * 200 : 0;   // 33 rpm = 200 deg / s
  const k = arm ?? (on ? 1 : 0), L = (p: number, q: number) => p + (q - p) * k;   // tonearm: 0 = up on its rest, 1 = needle on the record
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-170} y={-80} width={340} height={80} rx={10} fill="#a8703f" {...ink(4)} /><ShadeBox x={-170} y={-80} w={340} h={80} rx={10} id={`${id}rb`} />
      <rect x={-150} y={-60} width={40} height={14} rx={4} fill="#d9c27a" /><circle cx={130} cy={-40} r={12} fill="#e8d7a8" {...ink(2)} /><circle cx={96} cy={-40} r={9} fill="#e8d7a8" {...ink(2)} />
      {/* lid open behind (smoked plastic) */}
      <path d="M-166,-82 L-150,-250 L170,-250 L166,-82 Z" fill="#9fb4c4" opacity={0.35} stroke="#121416" strokeWidth={3} />
      {/* platter + record seen at a low angle (ellipse) */}
      <ellipse cx={-20} cy={-90} rx={128} ry={22} fill="#3a3f45" {...ink(3)} />
      <ellipse cx={-20} cy={-94} rx={120} ry={20} fill="#16181b" />
      {[0.8, 0.62, 0.45].map((k, i) => <ellipse key={i} cx={-20} cy={-94} rx={120 * k} ry={20 * k} fill="none" stroke="#2c3036" strokeWidth={2} />)}
      <ellipse cx={-20} cy={-94} rx={34} ry={7} fill="#e2b84a" />
      {/* the sheen that shows it spinning */}
      <path d={`M${-20 + Math.cos((a * Math.PI) / 180) * 30},${-94 + sn((a * Math.PI) / 180) * 5} L${-20 + Math.cos((a * Math.PI) / 180) * 112},${-94 + sn((a * Math.PI) / 180) * 18.5}`} stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
      <circle cx={-20 + Math.cos(((a + 90) * Math.PI) / 180) * 24} cy={-94 + sn(((a + 90) * Math.PI) / 180) * 4} r={3} fill="#7a5a1a" />
      {/* tonearm */}
      <circle cx={130} cy={-100} r={16} fill="#b9c1c8" {...ink(3)} />
      <path d={`M130,-104 L${L(136, 70)},${L(-150, -112)} L${L(118, 18)},${L(-178, -100)}`} stroke="#c9d1d8" strokeWidth={8} fill="none" strokeLinecap="round" {...{ paintOrder: "stroke" }} />
      <rect x={L(108, 4)} y={L(-192, -108)} width={24} height={14} rx={3} fill="#3a3f45" />
    </g>
  );
};
/** sash window with an outside view (garden) */
const Window17: React.FC<{ x: number; y: number; w: number; h: number; id: string; f: number; sky?: [string, string]; seed: number; curtain?: string; frame?: string }> = ({ x, y, w, h, id, f, sky = ["#8fcbee", "#e4f3fb"], seed, curtain, frame = "#fbfdfe" }) => (
  <g>
    <defs><Grad id={`${id}sk`} stops={[[0, sky[0]], [1, sky[1]]]} /></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}sk)`} />
    <path d={`M${x},${y + h * 0.72} Q${x + w * 0.3},${y + h * 0.62} ${x + w * 0.6},${y + h * 0.68} Q${x + w * 0.85},${y + h * 0.72} ${x + w},${y + h * 0.64} L${x + w},${y + h} L${x},${y + h} Z`} fill="#9fd07f" />
    <Tree17 x={x + w * 0.3} y={y + h * 0.86} k={0.42} seed={seed} /><Tree17 x={x + w * 0.78} y={y + h * 0.82} k={0.3} seed={seed + 1} c={["#5f9f4f", "#7fbf5f"]} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={18} /><path d={`M${x + w / 2},${y} L${x + w / 2},${y + h} M${x},${y + h * 0.5} L${x + w},${y + h * 0.5}`} stroke={frame} strokeWidth={10} />
    <rect x={x - 20} y={y + h} width={w + 40} height={24} fill={frame} {...ink(4)} />
    {curtain && [x - 70, x + w + 10].map((cx, i) => <path key={i} d={`M${cx},${y - 40} L${cx + 60},${y - 40} Q${cx + 50 + sn(f * 0.03 + i) * 4},${y + h * 0.5} ${cx + 66},${y + h + 40} L${cx - 6},${y + h + 40} Q${cx + 8},${y + h * 0.5} ${cx},${y - 40} Z`} fill={curtain} {...ink(4)} />)}
    {curtain && <rect x={x - 90} y={y - 52} width={w + 180} height={16} rx={8} fill="#a8703f" {...ink(3)} />}
  </g>
);
/** warm wooden floorboards in perspective from wall line F to the bottom */
const Boards17: React.FC<{ id: string; F: number; c: [string, string]; line?: string }> = ({ id, F, c, line = "#a8784a" }) => (
  <g><defs><Grad id={`${id}fb`} stops={[[0, c[0]], [1, c[1]]]} /></defs><rect y={F} width={W} height={H - F} fill={`url(#${id}fb)`} />
    {Array.from({ length: 15 }).map((_, i) => <line key={i} x1={540 + (i - 7) * 70} y1={F} x2={540 + (i - 7) * 210} y2={H} stroke={line} strokeWidth={3} opacity={0.45} />)}
    {Array.from({ length: 5 }).map((_, i) => <line key={`h${i}`} x1={0} y1={F + 30 + i * i * 14} x2={W} y2={F + 30 + i * i * 14} stroke={line} strokeWidth={2} opacity={0.25} />)}
    <rect y={F} width={W} height={18} fill="#000" opacity={0.1} /></g>
);
/** side-view armchair facing right (flip = facing left) */
export const Armchair17: React.FC<{ x: number; y: number; c: string; c2: string; flip?: boolean; id: string; s?: number }> = ({ x, y, c, c2, flip, id, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <Contact x={0} y={0} w={300} o={0.4} />
    {[-120, 110].map((dx) => <rect key={dx} x={dx} y={-50} width={16} height={50} fill="#6b4a30" {...ink(3)} />)}
    <path d="M-150,-60 Q-170,-420 -110,-440 Q-60,-450 -50,-400 L-60,-200 Z" fill={c} {...ink(5)} />
    <rect x={-130} y={-210} width={290} height={150} rx={30} fill={c} {...ink(5)} />
    <rect x={-80} y={-250} width={240} height={60} rx={26} fill={c2} {...ink(4)} />
    <path d="M60,-270 Q170,-290 170,-210 L170,-150 L120,-150 L120,-230 Q100,-250 60,-250 Z" fill={c} {...ink(4)} />
    <ShadeBox x={-130} y={-210} w={290} h={150} rx={30} id={`${id}ac`} />
  </g>
);
/** a plain wooden chair, side view, facing right (flip = facing left) */
export const Chair17: React.FC<{ x: number; y: number; c?: string; flip?: boolean; s?: number }> = ({ x, y, c = "#b8895a", flip, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <Contact x={0} y={0} w={170} o={0.35} />
    <path d="M-60,0 L-56,-140 M60,0 L56,-140 M-60,-140 L-70,-380" stroke="#121416" strokeWidth={20} strokeLinecap="round" /><path d="M-60,0 L-56,-140 M60,0 L56,-140 M-60,-140 L-70,-380" stroke="#8a6440" strokeWidth={13} strokeLinecap="round" />
    <rect x={-74} y={-158} width={150} height={24} rx={8} fill={c} {...ink(4)} />
    {[0, 1, 2].map((k) => <rect key={k} x={-82 - k * 3} y={-370 + k * 60} width={26} height={44} rx={8} fill={c} {...ink(3)} transform={`rotate(-3 ${-70} ${-370 + k * 60})`} />)}
  </g>
);

/* ================= 1) HIS CARE-HOME ROOM (screen) ================= */
export const F_CR17 = 1640;
export const DOOR_CR17 = { x0: 30, x1: 270 };        // the doorway the nurse stands in
export const PLAYER_CR17: Pt = [930, 1290];          // the record player on its cabinet (base centre)
export const CHAIR_CR17: Pt = [720, F_CR17];         // the empty chair he bows to (faces left)
export const ARM_CR17: Pt = [400, F_CR17];           // his armchair (faces right)
export const SetCareRoom17: React.FC<P & { cat?: boolean; clockM?: number; on?: boolean; arm?: number; armS?: number }> = ({ f = 0, id = "cr17", cat = true, clockM = 0, on = true, arm, armS = 1 }) => (
  <g>
    <defs><Grad id={`${id}w`} stops={[[0, "#f8e2c6"], [1, "#f1d1ab"]]} /><Grad id={`${id}co`} stops={[[0, "#d3eee6"], [1, "#a9d7c9"]]} /></defs>
    <rect width={W} height={F_CR17} fill={`url(#${id}w)`} />
    {/* a soft wallpaper stripe + the dado rail, sage panel below */}
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 96} y={0} width={30} height={1060} fill="#fff" opacity={0.12} />)}
    <rect y={1060} width={W} height={F_CR17 - 1060} fill="#b9d6b4" /><rect y={1048} width={W} height={18} fill="#fbf8f0" {...ink(3)} />
    {/* the doorway (left): the corridor beyond, the door leaf swung open into the room */}
    <rect x={DOOR_CR17.x0} y={600} width={DOOR_CR17.x1 - DOOR_CR17.x0} height={F_CR17 - 600} fill={`url(#${id}co)`} />
    <rect x={DOOR_CR17.x0} y={1180} width={DOOR_CR17.x1 - DOOR_CR17.x0} height={30} fill="#dfe6e8" opacity={0.9} />
    <rect x={DOOR_CR17.x0 - 22} y={578} width={DOOR_CR17.x1 - DOOR_CR17.x0 + 44} height={F_CR17 - 578} fill="none" stroke="#fbf8f0" strokeWidth={24} />
    <path d={`M${DOOR_CR17.x1 + 12},600 L${DOOR_CR17.x1 + 110},640 L${DOOR_CR17.x1 + 110},${F_CR17 + 40} L${DOOR_CR17.x1 + 12},${F_CR17}`} fill="#8fb4d4" {...ink(4)} />
    <circle cx={DOOR_CR17.x1 + 92} cy={1140} r={10} fill="#d9c27a" />
    {/* the clock at 3:00 (over the armchair), the wedding photo, a calendar */}
    <Clock17 x={420} y={330} h={3} m={clockM} />
    <Photo17 x={520} y={660} id={`${id}p`} tilt={-2} />
    
    {/* window + garden (right), yellow curtains, the bird feeder outside */}
    <Window17 x={700} y={420} w={300} h={520} id={`${id}win`} f={f} seed={173} curtain="#f2c64a" />
    <line x1={900} y1={440} x2={900} y2={560} stroke="#6b4a30" strokeWidth={3} /><path d="M876,560 L924,560 L916,590 L884,590 Z" fill="#c98a5a" {...ink(2)} /><PerchBird16 x={904} y={560} f={f} s={0.8} c="#6b8fb8" />
    {cat && <Cat16 x={790} y={958} f={f} s={0.62} c="#9aa3ad" sleep />}
    <Baseboard F={F_CR17} c="#8fb08a" />
    <Boards17 id={id} F={F_CR17} c={["#d9a874", "#c08a58"]} />
    {/* an oval mustard rug in the middle where he dances */}
    <ellipse cx={560} cy={F_CR17 + 90} rx={380} ry={70} fill="#e8b84a" {...ink(4)} /><ellipse cx={560} cy={F_CR17 + 90} rx={320} ry={52} fill="none" stroke="#f6d77a" strokeWidth={8} />
    {/* the record cabinet (right) with records + the record player on it */}
    <g transform={`translate(${PLAYER_CR17[0]} ${F_CR17})`}><Contact x={0} y={0} w={300} o={0.4} /><rect x={-150} y={-350} width={300} height={350} rx={8} fill="#9a6a3f" {...ink(5)} /><ShadeBox x={-150} y={-350} w={300} h={350} rx={8} id={`${id}cab`} />
      <rect x={-130} y={-320} width={260} height={150} fill="#7a5230" {...ink(3)} />{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-122 + i * 23} y={-310} width={18} height={136} fill={["#3f6fa8", "#f2c230", "#5fae6a", "#e8eef2", "#7b5ea7", "#f2a23a"][i % 6]} {...ink(1.5)} />)}
      <rect x={-130} y={-150} width={260} height={120} rx={6} fill="#a8784a" {...ink(3)} /><circle cx={0} cy={-90} r={10} fill="#d9c27a" /></g>
    <RecordPlayer17 x={PLAYER_CR17[0]} y={F_CR17 - 350} s={0.75} f={f} on={on} arm={arm} id={`${id}rp`} />
    <PottedPlant16 x={1040} y={F_CR17 + 6} id={`${id}pp`} f={f} s={0.8} />
    {/* his armchair (teal) and the empty wooden chair facing it */}
    <Armchair17 x={ARM_CR17[0]} y={ARM_CR17[1]} c="#3fa6a0" c2="#5fc2bb" id={`${id}arm`} s={armS} />
    <Chair17 x={CHAIR_CR17[0]} y={CHAIR_CR17[1]} flip />
    <Light id={`${id}l`} x={850} y={700} rx={700} ry={1000} c={SUN17} o={0.35} />
  </g>
);
export const CareRoomLight17: React.FC = () => (<g><MotivatedLight id="cr17m" x={850} y={680} color={SUN17} core={0.01} pool={900} intensity={0.5} /><Vignette id="cr17v" v={0.3} /></g>);

/* ================= 2) HER ROOM, next door (screen) ================= */
export const F_HR17 = 1640;
export const SEAT_HR17: Pt = [470, F_HR17];          // her chair by the window (faces left, towards the window)
export const DOOR_HR17 = { x0: 820, x1: 1060 };
export const SetHerRoom17: React.FC<P & { armS?: number }> = ({ f = 0, id = "hr17", armS = 1 }) => (
  <g>
    <defs><Grad id={`${id}w`} stops={[[0, "#e3e4f6"], [1, "#d3d6ee"]]} /><Grad id={`${id}co`} stops={[[0, "#d3eee6"], [1, "#a9d7c9"]]} /></defs>
    <rect width={W} height={F_HR17} fill={`url(#${id}w)`} />
    {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 173) % W} cy={80 + ((i * 271) % 960)} r={6} fill="#fff" opacity={0.35} />)}
    <rect y={1060} width={W} height={F_HR17 - 1060} fill="#c3c9e6" /><rect y={1048} width={W} height={18} fill="#fbf8f0" {...ink(3)} />
    {/* the big window (left) she looks out of */}
    <Window17 x={80} y={380} w={420} h={600} id={`${id}win`} f={f} seed={181} curtain="#9fc6e8" />
    <PerchBird16 x={360} y={980} f={f} s={0.85} c="#8d96a3" flip ph={2} />
    {/* the doorway (right) */}
    <rect x={DOOR_HR17.x0} y={600} width={DOOR_HR17.x1 - DOOR_HR17.x0} height={F_HR17 - 600} fill={`url(#${id}co)`} />
    <rect x={DOOR_HR17.x0 - 22} y={578} width={DOOR_HR17.x1 - DOOR_HR17.x0 + 44} height={F_HR17 - 578} fill="none" stroke="#fbf8f0" strokeWidth={24} />
    <path d={`M${DOOR_HR17.x0 - 12},600 L${DOOR_HR17.x0 - 100},640 L${DOOR_HR17.x0 - 100},${F_HR17 + 40} L${DOOR_HR17.x0 - 12},${F_HR17}`} fill="#a9b4dc" {...ink(4)} />
    {/* the same wedding photo, on the wall by the bed, and a clock */}
    <Photo17 x={680} y={560} s={0.9} id={`${id}p`} tilt={3} />
    <Clock17 x={680} y={300} r={58} h={3} m={10} />
    <Baseboard F={F_HR17} c="#9aa2cc" />
    <Boards17 id={id} F={F_HR17} c={["#d9b88a", "#c49e6c"]} />
    {/* the bed (behind, right), the bedside table with a vase of yellow flowers */}
    <g transform={`translate(700 ${F_HR17})`}><Contact x={0} y={0} w={360} o={0.35} /><rect x={-170} y={-260} width={30} height={260} fill="#c9a06a" {...ink(3)} /><rect x={-160} y={-170} width={330} height={100} rx={14} fill="#fbf8f0" {...ink(4)} /><rect x={-160} y={-150} width={330} height={80} rx={14} fill="#b9c6ec" {...ink(3)} /><rect x={-150} y={-210} width={110} height={50} rx={20} fill="#fff" {...ink(3)} /><rect x={150} y={-200} width={24} height={200} fill="#c9a06a" {...ink(3)} /></g>
    <g transform={`translate(970 ${F_HR17})`}><Contact x={0} y={0} w={130} o={0.35} /><rect x={-60} y={-220} width={120} height={220} rx={6} fill="#c9a06a" {...ink(4)} /><path d="M-24,-220 L-30,-290 L30,-290 L24,-220 Z" fill="#9fd3f2" opacity={0.85} {...ink(3)} />
      {[-34, -10, 14, 36].map((dx, i) => <g key={i}><path d={`M0,-290 Q${dx * 0.6},-330 ${dx},${-360 - (i % 2) * 20}`} stroke="#4f8f45" strokeWidth={5} fill="none" /><circle cx={dx} cy={-366 - (i % 2) * 20} r={16} fill="#f4d35e" {...ink(2)} /><circle cx={dx} cy={-366 - (i % 2) * 20} r={6} fill="#e8a23a" /></g>)}</g>
    {/* her chair by the window (lilac, facing the window) and a little footstool */}
    <Armchair17 x={SEAT_HR17[0]} y={SEAT_HR17[1]} c="#a98fd6" c2="#c3aee6" flip id={`${id}arm`} s={armS} />
    <g transform={`translate(230 ${F_HR17})`}><Contact x={0} y={0} w={140} o={0.35} /><rect x={-60} y={-80} width={120} height={60} rx={20} fill="#c3aee6" {...ink(4)} />{[-46, 40].map((dx) => <rect key={dx} x={dx} y={-24} width={10} height={24} fill="#6b4a30" />)}</g>
    <Light id={`${id}l`} x={290} y={680} rx={640} ry={900} c={COOL17} o={0.35} />
  </g>
);
export const HerRoomLight17: React.FC = () => (<g><MotivatedLight id="hr17m" x={290} y={660} color={COOL17} core={0.01} pool={900} intensity={0.45} /><Vignette id="hr17v" v={0.32} /></g>);

/* ================= 3) CARE-HOME CORRIDOR (screen, side-on) ================= */
export const F_HA17 = 1600;
export const DOOR_HA17 = { x0: 400, x1: 660 };       // his open door (warm light and music spill out)
export const SetHall17: React.FC<P & { f?: number }> = ({ f = 0, id = "ha17" }) => (
  <g>
    <defs><Grad id={`${id}w`} stops={[[0, "#f4ecdc"], [1, "#efe3cc"]]} /><Grad id={`${id}in`} stops={[[0, "#f8dcb8"], [1, "#f0c896"]]} />
      <radialGradient id={`${id}sp`} cx="0.5" cy="1" r="0.9"><stop offset="0" stopColor="#ffd59a" stopOpacity={0.7} /><stop offset="1" stopColor="#ffd59a" stopOpacity={0} /></radialGradient></defs>
    <rect width={W} height={F_HA17} fill={`url(#${id}w)`} />
    {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={60 + i * 280} y={230} width={180} height={26} rx={8} fill="#fffdf2" />)}
    <rect y={1080} width={W} height={F_HA17 - 1080} fill="#9fcab8" /><rect y={1066} width={W} height={18} fill="#fbf8f0" {...ink(3)} />
    <rect x={0} y={1010} width={W} height={18} rx={9} fill="#c9a06a" {...ink(3)} />{Array.from({ length: 5 }).map((_, i) => <rect key={i} x={40 + i * 250} y={1028} width={10} height={40} fill="#a8784a" />)}
    {/* a window at the far left with daylight, a painting of the sea, a plant */}
    <Window17 x={-60} y={430} w={300} h={460} id={`${id}win`} f={f} seed={191} />
    <g transform="translate(880 700)"><rect x={-130} y={-100} width={260} height={180} fill="#c9a06a" {...ink(4)} /><rect x={-116} y={-86} width={232} height={152} fill="#8fcbee" /><path d="M-116,20 Q-60,0 0,16 Q60,30 116,10 L116,66 L-116,66 Z" fill="#3f8fc8" /><circle cx={60} cy={-40} r={22} fill="#fff3c4" /></g>
    {/* his door: open, the room's warm light inside, the record player's edge on its cabinet */}
    <rect x={DOOR_HA17.x0} y={560} width={DOOR_HA17.x1 - DOOR_HA17.x0} height={F_HA17 - 560} fill={`url(#${id}in)`} />
    <rect x={DOOR_HA17.x0} y={1060} width={DOOR_HA17.x1 - DOOR_HA17.x0} height={F_HA17 - 1060} fill="#b9d6b4" />
    <g transform={`translate(${DOOR_HA17.x1 - 60} ${F_HA17})`}><rect x={-120} y={-300} width={180} height={300} fill="#9a6a3f" {...ink(4)} /></g>
    <RecordPlayer17 x={DOOR_HA17.x1 - 90} y={F_HA17 - 300} s={0.6} f={f} id={`${id}rp`} />
    <rect x={DOOR_HA17.x0 - 22} y={538} width={DOOR_HA17.x1 - DOOR_HA17.x0 + 44} height={F_HA17 - 538} fill="none" stroke="#fbf8f0" strokeWidth={24} />
    <path d={`M${DOOR_HA17.x0 - 12},560 L${DOOR_HA17.x0 - 110},600 L${DOOR_HA17.x0 - 110},${F_HA17 + 30} L${DOOR_HA17.x0 - 12},${F_HA17}`} fill="#8fb4d4" {...ink(4)} />
    <rect x={DOOR_HA17.x0 + 80} y={490} width={100} height={40} rx={6} fill="#3f8f8a" /><text x={DOOR_HA17.x0 + 130} y={521} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={28} fill="#fff">11</text>
    {/* a bench with a cushion (right), a plant */}
    <g transform={`translate(880 ${F_HA17})`}><Contact x={0} y={0} w={300} o={0.35} /><rect x={-140} y={-140} width={280} height={26} rx={8} fill="#b8895a" {...ink(3)} /><rect x={-130} y={-180} width={110} height={40} rx={14} fill="#f2c64a" {...ink(3)} />{[-120, 104].map((dx) => <rect key={dx} x={dx} y={-114} width={16} height={114} fill="#8a6440" />)}</g>
    <PottedPlant16 x={290} y={F_HA17 + 6} id={`${id}pp`} f={f} s={1.0} />
    <Baseboard F={F_HA17} c="#7fae9c" />
    {/* polished floor: the warm spill from his door + the strip lights reflected */}
    <rect y={F_HA17} width={W} height={H - F_HA17} fill="#c9d3c6" />
    {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={60 + i * 280} y={F_HA17 + 70} width={180} height={12} rx={6} fill="#fff" opacity={0.4} />)}
    <path d={`M${DOOR_HA17.x0},${F_HA17} L${DOOR_HA17.x1},${F_HA17} L${DOOR_HA17.x1 + 200},${H} L${DOOR_HA17.x0 - 200},${H} Z`} fill={`url(#${id}sp)`} />
    <rect y={F_HA17} width={W} height={18} fill="#000" opacity={0.1} />
  </g>
);
export const HallLight17: React.FC = () => (<g><MotivatedLight id="ha17m" x={530} y={1000} color={SUN17} core={0.01} pool={700} intensity={0.45} /><Vignette id="ha17v" v={0.34} /></g>);

/* ================= 4) DANCE HALL, 1975 (screen) ================= */
export const F_DH17 = 1460;
const TILE = ["#2fb3c2", "#f2c230", "#8f6ad8", "#4f8fe0", "#5fcf8a", "#f29a3a"];
export const SetDanceHall17: React.FC<P> = ({ f = 0, id = "dh17" }) => {
  const t = f / 30, beat = Math.floor(t / BEAT17), ph = (t / BEAT17) % 1, ball = t * 40;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#1d1840"], [1, "#3a2a6a"]]} />
        <radialGradient id={`${id}b`} cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#c9d1e8" /><stop offset="1" stopColor="#7a82a8" /></radialGradient>
        <linearGradient id={`${id}beam`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6dd" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6dd" stopOpacity={0} /></linearGradient></defs>
      <rect width={W} height={F_DH17} fill={`url(#${id}w)`} />
      {/* wood wall panels + a stage curtain (deep teal) at the back */}
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 140 + 10} y={820} width={120} height={F_DH17 - 860} rx={8} fill="#5a3a2a" opacity={0.8} {...ink(3)} />)}
      <path d="M180,380 L900,380 L900,800 Q720,760 540,800 Q360,760 180,800 Z" fill="#1f6f7a" {...ink(4)} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${200 + i * 80},380 Q${220 + i * 80},600 ${200 + i * 80},790`} stroke="#175a63" strokeWidth={10} fill="none" />)}
      <rect x={160} y={350} width={760} height={40} rx={8} fill="#d9a83a" {...ink(3)} />
      {/* string of bulbs */}
      <path d="M0,200 Q270,300 540,230 Q810,300 1080,200" stroke="#2a2440" strokeWidth={4} fill="none" />
      {Array.from({ length: 15 }).map((_, i) => { const x = i * 77, y = 200 + Math.sin((i / 14) * Math.PI * 2) * 30 + 40 * Math.sin((i / 14) * Math.PI); const on = (i + beat) % 3 !== 0; return <g key={i}><circle cx={x} cy={y + 14} r={on ? 22 : 12} fill="#ffe9a8" opacity={on ? 0.35 : 0.1} /><circle cx={x} cy={y + 14} r={9} fill={on ? "#fff3c4" : "#8a7a50"} {...ink(2)} /></g>; })}
      {/* light beams from the ball + sparkle dots sweeping the walls */}
      {[-50, -20, 15, 45].map((a, i) => <path key={i} transform={`rotate(${a + sn(t * 0.6 + i) * 6} 540 300)`} d="M520,300 L560,300 L640,1500 L440,1500 Z" fill={`url(#${id}beam)`} opacity={0.5} />)}
      {Array.from({ length: 40 }).map((_, i) => { const x = ((i * 137 + ball * (1 + (i % 3) * 0.3)) % 1200) - 60, y = 300 + ((i * 211) % 1100); return <circle key={i} cx={x} cy={y} r={4 + (i % 3) * 2} fill="#fff" opacity={0.55} />; })}
      {/* the glitter ball on its chain */}
      <line x1={540} y1={0} x2={540} y2={200} stroke="#8a8fa8" strokeWidth={5} />
      <circle cx={540} cy={290} r={92} fill={`url(#${id}b)`} {...ink(4)} />
      {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={540} cy={290} rx={92 * Math.abs(Math.cos(((i / 7) * Math.PI) + t * 0.8))} ry={92} fill="none" stroke="#5a6280" strokeWidth={2} />)}
      {Array.from({ length: 5 }).map((_, i) => <line key={`l${i}`} x1={450} y1={210 + i * 40} x2={630} y2={210 + i * 40} stroke="#5a6280" strokeWidth={2} />)}
      <circle cx={505} cy={250} r={14} fill="#fff" opacity={0.9} />
      {/* jukebox (left) and a speaker stack (right) */}
      <g transform={`translate(110 ${F_DH17})`}><Contact x={0} y={0} w={220} o={0.5} /><path d="M-100,0 L-100,-300 Q-100,-420 0,-420 Q100,-420 100,-300 L100,0 Z" fill="#d9a83a" {...ink(5)} /><path d="M-76,-300 Q-76,-390 0,-390 Q76,-390 76,-300 L76,-200 L-76,-200 Z" fill="#fff3c4" opacity={0.85 + 0.15 * Math.cos(ph * Math.PI * 2)} {...ink(3)} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-70} y={-180 + k * 40} width={140} height={26} rx={6} fill={TILE[(k + beat) % TILE.length]} {...ink(2)} />)}</g>
      <g transform={`translate(990 ${F_DH17})`}><Contact x={0} y={0} w={200} o={0.5} />{[0, 1].map((k) => <g key={k}><rect x={-90} y={-250 - k * 250} width={180} height={240} rx={10} fill="#2a2a34" {...ink(4)} /><circle cx={0} cy={-150 - k * 250} r={62 * (1 + (k ? 0 : 0.05 * Math.max(0, 1 - ph * 4)))} fill="#4a4a58" {...ink(3)} /><circle cx={0} cy={-150 - k * 250} r={20} fill="#1a1a22" /></g>)}</g>
      {/* the light-up floor: the tiles change colour ON THE BEAT */}
      {Array.from({ length: 6 }).map((_, row) => {
        const y0 = F_DH17 + Math.pow(row / 6, 1.35) * (H - F_DH17), y1 = F_DH17 + Math.pow((row + 1) / 6, 1.35) * (H - F_DH17), k0 = 0.6 + 0.4 * (row / 6) * 1.6, k1 = 0.6 + 0.4 * ((row + 1) / 6) * 1.6;
        return Array.from({ length: 8 }).map((_, col) => {
          const xa = 540 + (col - 4) * 160 * k0, xb = 540 + (col - 3) * 160 * k0, xc = 540 + (col - 3) * 160 * k1, xd = 540 + (col - 4) * 160 * k1;
          const lit = (row + col + beat) % 3 === 0, c = TILE[(row * 3 + col * 5 + beat) % TILE.length];
          return <path key={`${row}-${col}`} d={`M${xa},${y0} L${xb},${y0} L${xc},${y1} L${xd},${y1} Z`} fill={lit ? c : "#2a2448"} opacity={lit ? 0.95 - 0.35 * ph : 1} stroke="#120f24" strokeWidth={5} />;
        });
      })}
      <rect y={F_DH17} width={W} height={14} fill="#000" opacity={0.3} />
    </g>
  );
};
export const DanceHallLight17: React.FC = () => (<g><MotivatedLight id="dh17m" x={540} y={520} color="#fff3d6" core={0.01} pool={760} intensity={0.45} /><Vignette id="dh17v" v={0.45} /></g>);

/* ================= 5) WEDDING GARDEN (screen) ================= */
export const F_WD17 = 1600;
export const ARCH_WD17 = { x: 540, w: 520, top: 760 };
const FLOWERS = ["#fbf8f0", "#f4d35e", "#b48ad8", "#7fb8e8", "#fff3c4"];
export const SetWedding17: React.FC<P> = ({ f = 0, id = "wd17" }) => {
  const r = rng(201), { x, w, top } = ARCH_WD17;
  return (
    <g>
      <defs><Grad id={`${id}sky`} stops={[[0, "#6fb8ee"], [0.7, "#bfe2f8"], [1, "#e8f6fb"]]} /><Grad id={`${id}g`} stops={[[0, "#8fcf6a"], [1, "#5faa4a"]]} /></defs>
      <rect width={W} height={F_WD17} fill={`url(#${id}sky)`} />
      {[[200, 260, 1], [760, 200, 1.3], [980, 420, 0.8]].map(([cx, cy, k], i) => <path key={i} transform={`translate(${(cx as number) + ((f * 0.3 * (i + 1)) % 200) - 100} ${cy}) scale(${k})`} d={blob(r, 130, 50)} fill="#fff" opacity={0.85} />)}
      <circle cx={140} cy={150} r={70} fill="#fff3c4" opacity={0.9} />
      <path d={`M0,1180 Q300,1100 600,1150 Q860,1190 1080,1110 L1080,${F_WD17} L0,${F_WD17} Z`} fill="#a8d88a" />
      <Tree17 x={120} y={1300} k={1.0} seed={202} /><Tree17 x={980} y={1280} k={0.9} seed={203} c={["#5f9f4f", "#7fbf5f"]} />
      <rect y={1300} width={W} height={F_WD17 - 1300} fill={`url(#${id}g)`} />
      {/* fairy lights strung between the trees */}
      <path d="M120,900 Q540,1010 980,900" stroke="#8a8a7a" strokeWidth={3} fill="none" />
      {Array.from({ length: 13 }).map((_, i) => { const u = i / 12, xx = 120 + u * 860, yy = 900 + Math.sin(u * Math.PI) * 80; return <circle key={i} cx={xx} cy={yy + 8} r={8} fill="#fff6dd" opacity={0.7 + 0.3 * sn(f * 0.2 + i)} />; })}
      {/* the white arch, flowers climbing it */}
      <g>
        <path d={`M${x - w / 2},${F_WD17} L${x - w / 2},${top + 200} Q${x - w / 2},${top} ${x},${top} Q${x + w / 2},${top} ${x + w / 2},${top + 200} L${x + w / 2},${F_WD17}`} fill="none" stroke="#121416" strokeWidth={46} />
        <path d={`M${x - w / 2},${F_WD17} L${x - w / 2},${top + 200} Q${x - w / 2},${top} ${x},${top} Q${x + w / 2},${top} ${x + w / 2},${top + 200} L${x + w / 2},${F_WD17}`} fill="none" stroke="#fbf8f0" strokeWidth={36} />
        {Array.from({ length: 34 }).map((_, i) => { const u = i / 33, ang = Math.PI * (1 - u); const px = u < 0.2 ? x - w / 2 : u > 0.8 ? x + w / 2 : x + Math.cos(ang) * w / 2, py = u < 0.2 ? top + 200 + (0.2 - u) * 2600 : u > 0.8 ? top + 200 + (u - 0.8) * 2600 : top + 200 - Math.sin(ang) * 200; const c = FLOWERS[i % FLOWERS.length];
          return <g key={i}><circle cx={px + (r() - 0.5) * 30} cy={py + (r() - 0.5) * 30} r={14 + r() * 8} fill="#5f9f4f" opacity={0.9} /><circle cx={px} cy={py} r={13} fill={c} {...ink(2)} /><circle cx={px} cy={py} r={4} fill="#e8a23a" /></g>; })}
        <PerchBird16 x={x - 60} y={top - 14} f={f} s={0.9} c="#fbf8f0" /><PerchBird16 x={x + 70} y={top - 12} f={f} s={0.85} c="#fbf8f0" flip ph={3} />
      </g>
      <rect y={F_WD17} width={W} height={H - F_WD17} fill="#5faa4a" />{Array.from({ length: 60 }).map((_, i) => <path key={`gr${i}`} d={`M${(i * 61) % W},${F_WD17 + 40 + ((i * 37) % 280)} l-6,-22 M${(i * 61) % W},${F_WD17 + 40 + ((i * 37) % 280)} l6,-20`} stroke="#4f9a3f" strokeWidth={4} strokeLinecap="round" />)}
      {/* the aisle runner + white chairs at the edges, petals on the grass */}
      <path d={`M${x - 90},${F_WD17} L${x + 90},${F_WD17} L${x + 230},${H} L${x - 230},${H} Z`} fill="#dbe9f8" {...ink(3)} />
      
      {[[-430, 1700], [-330, 1760], [330, 1760], [430, 1700]].map(([dx, y], i) => <g key={i} transform={`translate(${x + (dx as number)} ${y}) scale(${dx < 0 ? 1 : -1} 1)`}><Contact x={0} y={0} w={130} o={0.3} /><rect x={-50} y={-140} width={100} height={20} rx={6} fill="#fbf8f0" {...ink(3)} /><path d="M-44,-120 L-44,0 M44,-120 L44,0 M-50,-140 L-60,-320" stroke="#121416" strokeWidth={18} strokeLinecap="round" /><path d="M-44,-120 L-44,0 M44,-120 L44,0 M-50,-140 L-60,-320" stroke="#fbf8f0" strokeWidth={12} strokeLinecap="round" /><path d="M-62,-320 L-44,-320" stroke="#fbf8f0" strokeWidth={12} /></g>)}
      {Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={(i * 197) % W} cy={F_WD17 + 30 + ((i * 89) % 280)} rx={8} ry={4} fill={FLOWERS[i % FLOWERS.length]} opacity={0.9} transform={`rotate(${i * 37} ${(i * 197) % W} ${F_WD17 + 30 + ((i * 89) % 280)})`} />)}
      {Array.from({ length: 3 }).map((_, i) => <Bird16 key={i} x={700 + i * 70 + ((f * 2) % 400)} y={420 + i * 30} f={f} s={0.9} ph={i} c="#fbf8f0" />)}
      <Light id={`${id}l`} x={200} y={300} rx={900} ry={1200} c={MORN17} o={0.35} />
    </g>
  );
};
export const WeddingLight17: React.FC = () => (<g><MotivatedLight id="wd17m" x={160} y={160} color={MORN17} core={0.01} pool={1100} intensity={0.45} /><Vignette id="wd17v" v={0.22} /></g>);

/* ================= 6) THEIR FIRST FLAT'S KITCHEN, 1970s (screen) ================= */
export const F_FK17 = 1600;
export const COUNTER_FK17 = 1240;
export const TOASTER_FK17: Pt = [700, COUNTER_FK17];
export const SetFlat17: React.FC<P & { toast?: number }> = ({ f = 0, id = "fk17", toast = 0 }) => (
  <g>
    <defs><Grad id={`${id}w`} stops={[[0, "#f7d98a"], [1, "#f0c868"]]} /><Grad id={`${id}win`} stops={[[0, "#ffb870"], [1, "#ffe1a8"]]} /></defs>
    <rect width={W} height={F_FK17} fill={`url(#${id}w)`} />
    {/* 70s wallpaper: orange-brown circles */}
    {Array.from({ length: 48 }).map((_, i) => { const cx = (i % 8) * 140 + ((Math.floor(i / 8) % 2) * 70) + 30, cy = 60 + Math.floor(i / 8) * 130; return <g key={i}><circle cx={cx} cy={cy} r={42} fill="#e8a23a" opacity={0.45} /><circle cx={cx} cy={cy} r={22} fill="#c97a2a" opacity={0.35} /></g>; })}
    {/* small window: rooftops at sunset */}
    <rect x={340} y={420} width={400} height={360} fill={`url(#${id}win)`} />
    <path d="M340,700 L400,660 L400,620 L460,620 L460,680 L540,640 L600,690 L600,610 L660,610 L660,700 L740,660 L740,780 L340,780 Z" fill="#8a5a6a" opacity={0.7} />
    {[[420, 690], [630, 650]].map(([x, y], i) => <rect key={i} x={x} y={y} width={18} height={22} fill="#fff3c4" />)}
    <rect x={340} y={420} width={400} height={360} fill="none" stroke="#fbf8f0" strokeWidth={16} /><path d="M540,420 L540,780" stroke="#fbf8f0" strokeWidth={10} />
    <rect x={320} y={780} width={440} height={22} fill="#fbf8f0" {...ink(3)} />
    <path d="M370,780 L380,740 L420,740 L430,780 Z" fill="#c98a5a" {...ink(2)} /><path d="M400,740 Q380,700 360,690 M400,740 Q410,690 430,684" stroke="#4f8f45" strokeWidth={8} fill="none" strokeLinecap="round" />
    {/* the pendant lamp (orange), the rotary phone on the wall, a calendar 1976 */}
    <line x1={540} y1={0} x2={540} y2={200} stroke="#3a3f45" strokeWidth={4} /><path d="M460,280 Q460,200 540,200 Q620,200 620,280 Z" fill="#f2862a" {...ink(4)} /><ellipse cx={540} cy={282} rx={60} ry={12} fill="#fff3c4" />
    <g transform="translate(900 640)"><rect x={-70} y={-90} width={140} height={180} rx={20} fill="#f6eed6" {...ink(4)} /><circle cx={0} cy={10} r={48} fill="#e8dcc0" {...ink(3)} />{Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 1.7 - 2.2; return <circle key={i} cx={Math.cos(a) * 32} cy={10 + Math.sin(a) * 32} r={8} fill="#f6eed6" stroke="#121416" strokeWidth={2} />; })}<path d="M-80,-80 Q-110,-150 -40,-150 L40,-150 Q110,-150 80,-80" fill="#f6eed6" {...ink(4)} /><path d="M-60,90 Q-40,200 20,240 Q80,260 60,340" stroke="#121416" strokeWidth={4} fill="none" /></g>
    <g transform="translate(170 560)"><rect x={-60} y={-80} width={120} height={150} fill="#fbf8f0" {...ink(3)} /><rect x={-60} y={-80} width={120} height={36} fill="#5fae6a" /><text x={0} y={-52} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={24} fill="#fff">1976</text>{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-48 + (i % 4) * 26} y={-30 + Math.floor(i / 4) * 30} width={18} height={18} fill="#e3ddd0" />)}</g>
    {/* tiles, the counter, brown wood cupboards, the stove (left) with a pan, the toaster, a radio */}
    <rect y={860} width={W} height={COUNTER_FK17 - 860} fill="#f6e7b8" />
    {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={i * 90} y1={860} x2={i * 90} y2={COUNTER_FK17} stroke="#d9b86a" strokeWidth={3} />)}
    {Array.from({ length: 5 }).map((_, i) => <line key={`h${i}`} x1={0} y1={860 + i * 90} x2={W} y2={860 + i * 90} stroke="#d9b86a" strokeWidth={3} />)}
    {Array.from({ length: 12 }).map((_, i) => <rect key={`d${i}`} x={i * 90 + 30} y={900 + (i % 4) * 90} width={30} height={30} fill="#e8a23a" opacity={0.5} />)}
    <rect y={COUNTER_FK17} width={W} height={30} fill="#e8dcc0" {...ink(4)} />
    <rect y={COUNTER_FK17 + 30} width={W} height={F_FK17 - COUNTER_FK17 - 30} fill="#8a5a34" {...ink(4)} />
    {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={20 + i * 178} y={COUNTER_FK17 + 50} width={160} height={F_FK17 - COUNTER_FK17 - 80} rx={6} fill="#9a6a3f" {...ink(3)} /><rect x={80 + i * 178} y={COUNTER_FK17 + 70} width={40} height={10} rx={4} fill="#e8c47a" /></g>)}
    <g transform={`translate(180 ${COUNTER_FK17})`}><rect x={-150} y={-10} width={300} height={20} fill="#f6eed6" {...ink(3)} />{[-70, 70].map((dx) => <ellipse key={dx} cx={dx} cy={-6} rx={50} ry={10} fill="#3a3f45" />)}
      <ellipse cx={-70} cy={-24} rx={70} ry={14} fill="#5a6470" {...ink(3)} /><rect x={-150} y={-30} width={60} height={12} rx={6} fill="#3a3f45" transform="rotate(-6 -150 -30)" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${-90 + k * 20},-40 Q${-100 + k * 20 + sn(f * 0.1 + k) * 10},-90 ${-86 + k * 20},-140`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />)}</g>
    <g transform={`translate(${TOASTER_FK17[0]} ${TOASTER_FK17[1]})`}>
      {[-30, 14].map((dx) => <rect key={dx} x={dx} y={-90 - 70 * toast} width={30} height={40} rx={6} fill="#d99a4a" {...ink(2)} />)}
      <rect x={-70} y={-90} width={140} height={90} rx={26} fill="#d5dce2" {...ink(4)} /><ShadeBox x={-70} y={-90} w={140} h={90} rx={26} id={`${id}ts`} /><rect x={50} y={-50} width={30} height={12} rx={4} fill="#3a3f45" /></g>
    <g transform={`translate(960 ${COUNTER_FK17})`}><rect x={-80} y={-100} width={160} height={100} rx={18} fill="#5fae9a" {...ink(4)} /><circle cx={-30} cy={-50} r={26} fill="#3a4a58" /><rect x={10} y={-70} width={50} height={14} rx={4} fill="#f6eed6" /><line x1={50} y1={-100} x2={80} y2={-170} stroke="#3a3f45" strokeWidth={4} /></g>
    {/* brown + orange checker lino */}
    <rect y={F_FK17} width={W} height={H - F_FK17} fill="#c98a4a" />
    {Array.from({ length: 6 }).map((_, row) => Array.from({ length: 8 }).map((_, col) => { const y0 = F_FK17 + Math.pow(row / 6, 1.35) * (H - F_FK17), y1 = F_FK17 + Math.pow((row + 1) / 6, 1.35) * (H - F_FK17), k0 = 0.6 + 0.64 * (row / 6), k1 = 0.6 + 0.64 * ((row + 1) / 6); return (row + col) % 2 ? <path key={`${row}-${col}`} d={`M${540 + (col - 4) * 160 * k0},${y0} L${540 + (col - 3) * 160 * k0},${y0} L${540 + (col - 3) * 160 * k1},${y1} L${540 + (col - 4) * 160 * k1},${y1} Z`} fill="#8a5a34" /> : null; }))}
    <rect y={F_FK17} width={W} height={16} fill="#000" opacity={0.15} />
    {/* the puppy's basket (right) */}
    <g transform={`translate(920 ${F_FK17 + 150})`}><Contact x={0} y={0} w={260} o={0.4} /><ellipse cx={0} cy={-30} rx={130} ry={40} fill="#c9a06a" {...ink(4)} /><ellipse cx={0} cy={-40} rx={110} ry={26} fill="#5fae9a" /></g>
    <Dog16 x={920} y={F_FK17 + 110} f={f} s={0.55} c="#e8c48a" />
    <Light id={`${id}l`} x={540} y={300} rx={800} ry={1100} c={LAMP17} o={0.3} />
  </g>
);
export const FlatLight17: React.FC = () => (<g><MotivatedLight id="fk17m" x={540} y={290} color={LAMP17} core={18} pool={900} intensity={0.55} /><Vignette id="fk17v" v={0.32} /></g>);

/* ================= 7) NIGHT STREET IN THE RAIN (screen) ================= */
export const F_RN17 = 1600;
export const LAMP_RN17: Pt = [470, F_RN17];
export const SetRain17: React.FC<P & { rain?: number }> = ({ f = 0, id = "rn17", rain = 1 }) => {
  const r = rng(211), lx = LAMP_RN17[0] + 95, ly = F_RN17 - 950 - 28;
  return (
    <g>
      <defs><Grad id={`${id}sky`} stops={[[0, "#141c3a"], [1, "#2a3a66"]]} />
        <radialGradient id={`${id}cone`} cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.55} /><stop offset="1" stopColor="#ffe2a8" stopOpacity={0} /></radialGradient>
        <linearGradient id={`${id}wet`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a3550" /><stop offset="1" stopColor="#1a2238" /></linearGradient></defs>
      <rect width={W} height={F_RN17} fill={`url(#${id}sky)`} />
      {/* city blocks with a few lit windows */}
      {[[0, 700, 260], [240, 560, 220], [440, 760, 200], [620, 620, 260], [860, 720, 240]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={F_RN17 - y} fill={["#232c4f", "#2a3358", "#1f2848"][i % 3]} />{Array.from({ length: 12 }).map((_, k) => { const wx = (x as number) + 24 + (k % 3) * ((w as number) / 3.2), wy = (y as number) + 40 + Math.floor(k / 3) * 110, on = r() > 0.55; return <rect key={k} x={wx} y={wy} width={36} height={50} fill={on ? "#ffd98a" : "#2f3a66"} opacity={on ? 0.85 : 1} />; })}</g>)}
      {/* the café (right): warm window, striped awning */}
      <g><rect x={640} y={1000} width={440} height={F_RN17 - 1000} fill="#3f5a7a" {...ink(4)} /><rect x={680} y={1160} width={300} height={300} fill="#ffcf7a" {...ink(3)} />
        {[0, 1, 2].map((k) => <g key={k}><rect x={710 + k * 90} y={1330} width={50} height={60} fill="#d99a4a" /><ellipse cx={735 + k * 90} cy={1330} rx={30} ry={8} fill="#fbf8f0" /></g>)}
        <rect x={1000} y={1200} width={70} height={F_RN17 - 1200} fill="#2a3f5a" {...ink(3)} />
        {Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M${640 + k * 74},1040 L${714 + k * 74},1040 L${714 + k * 74 + 8},1120 L${640 + k * 74 + 8},1120 Z`} fill={k % 2 ? "#f6eed6" : "#2fa69a"} {...ink(3)} />)}
        <text x={830} y={1020} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={40} fill="#ffe9a8">CAFÉ</text></g>
      {/* the cone of lamp light, the lamp */}
      <path d={`M${lx - 30},${ly} L${lx + 30},${ly} L${lx + 330},${F_RN17 + 60} L${lx - 330},${F_RN17 + 60} Z`} fill={`url(#${id}cone)`} />
      <g><Contact x={LAMP_RN17[0]} y={F_RN17} w={90} o={0.5} /><rect x={LAMP_RN17[0] - 12} y={F_RN17 - 950} width={24} height={950} fill="#2f3a48" {...ink(3)} /><path d={`M${LAMP_RN17[0]},${F_RN17 - 950} Q${LAMP_RN17[0] + 10},${F_RN17 - 1010} ${LAMP_RN17[0] + 90},${F_RN17 - 1000}`} stroke="#2f3a48" strokeWidth={16} fill="none" />
        <path d={`M${lx - 40},${ly - 28} L${lx + 40},${ly - 28} L${lx + 26},${ly} L${lx - 26},${ly} Z`} fill="#2f3a48" {...ink(3)} /><ellipse cx={lx} cy={ly + 2} rx={26} ry={8} fill="#fff3cf" /><circle cx={lx} cy={ly + 10} r={60} fill="#ffe9a8" opacity={0.25} /></g>
      {/* a bench under the lamp, the kerb, the wet pavement with reflections, puddles */}
      <g transform={`translate(230 ${F_RN17})`}><Contact x={0} y={0} w={300} o={0.4} />{[-120, 110].map((dx) => <rect key={dx} x={dx} y={-110} width={16} height={110} fill="#1f2838" />)}<rect x={-150} y={-126} width={300} height={22} rx={6} fill="#7a5a3a" {...ink(3)} />{[0, 1].map((k) => <rect key={k} x={-150} y={-226 + k * 46} width={300} height={26} rx={6} fill="#8a6a4a" {...ink(3)} />)}</g>
      <rect y={F_RN17} width={W} height={H - F_RN17} fill={`url(#${id}wet)`} />
      <rect y={F_RN17} width={W} height={16} fill="#4a5a7a" />
      <path d={`M${lx - 40},${F_RN17 + 20} L${lx + 40},${F_RN17 + 20} L${lx + 70},${H} L${lx - 70},${H} Z`} fill="#ffe2a8" opacity={0.22} />
      <rect x={690} y={F_RN17 + 20} width={280} height={300} fill="#ffcf7a" opacity={0.15} />
      {[[300, 1760, 160], [700, 1840, 200]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={26} fill="#3a4a6a" /><ellipse cx={x} cy={y} rx={(w as number) * 0.7} ry={14} fill="#ffe2a8" opacity={0.3} />{[0, 1].map((k) => { const ph = ((f / 30 + i * 0.3 + k * 0.5) % 1); return <ellipse key={k} cx={(x as number) - 40 + k * 70} cy={y} rx={10 + ph * 50} ry={3 + ph * 10} fill="none" stroke="#c9d6f0" strokeWidth={2} opacity={(1 - ph) * 0.8 * rain} />; })}</g>)}
      {/* the rain: streaks falling, brighter inside the lamp's cone */}
      {Array.from({ length: Math.round(140 * rain) }).map((_, i) => { const x = (i * 97.3) % W, sp = 34 + (i % 5) * 4, y = ((i * 211 + f * sp) % (H + 200)) - 100; const inCone = Math.abs(x - lx) < 60 + (y - ly) * 0.33 && y > ly; return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 46} stroke={inCone ? "#fff3cf" : "#9fb4e0"} strokeWidth={inCone ? 3 : 2} opacity={inCone ? 0.8 : 0.4} />; })}
    </g>
  );
};
export const RainLight17: React.FC = () => (<g><MotivatedLight id="rn17m" x={LAMP_RN17[0] + 95} y={F_RN17 - 970} color="#ffe2a8" core={20} pool={700} intensity={0.55} /><Vignette id="rn17v" v={0.5} /></g>);

/* ================= 8) THEIR LIVING ROOM, evening (screen) ================= */
export const F_LV17 = 1620;
export const PLAYER_LV17: Pt = [820, 1250];          // the record player on the sideboard
export const TABLE_LV17: Pt = [540, 1800];           // the coffee table (the cakes go on it), top at y - 140
export const SetLiving17: React.FC<P & { lamp?: number }> = ({ f = 0, id = "lv17" }) => (
  <g>
    <defs><Grad id={`${id}w`} stops={[[0, "#bfe0c4"], [1, "#a9d3b0"]]} /></defs>
    <rect width={W} height={F_LV17} fill={`url(#${id}w)`} />
    {Array.from({ length: 40 }).map((_, i) => { const cx = (i % 8) * 140 + ((Math.floor(i / 8) % 2) * 70) + 40, cy = 80 + Math.floor(i / 8) * 200; return <path key={i} d={`M${cx},${cy - 26} Q${cx + 22},${cy} ${cx},${cy + 26} Q${cx - 22},${cy} ${cx},${cy - 26} Z`} fill="#fff" opacity={0.25} />; })}
    {/* window (left) at dusk */}
    <Window17 x={120} y={420} w={320} h={480} id={`${id}win`} f={f} seed={221} sky={["#7a6ab8", "#ffc890"]} curtain="#f2a24a" />
    {/* photos on the wall: wedding, a baby, a girl with a kite */}
    <Photo17 x={620} y={560} s={0.8} id={`${id}p1`} tilt={-3} />
    {[[790, 520, "#f4d35e"], [920, 600, "#7fb8e8"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 4 : -2})`}><rect x={-60} y={-74} width={120} height={148} rx={6} fill="#c9a06a" {...ink(4)} /><rect x={-48} y={-62} width={96} height={124} fill={c as string} opacity={0.55} /><circle cx={0} cy={-6} r={16} fill="#fbf8f0" stroke="#121416" strokeWidth={2} /><path d="M0,10 L0,40 M0,40 L-10,58 M0,40 L10,58" stroke="#121416" strokeWidth={3} /></g>)}
    {/* the floor lamp (the motivated light), the bookshelf */}
    <g><Contact x={130} y={F_LV17} w={140} o={0.4} /><rect x={124} y={980} width={12} height={F_LV17 - 980} fill="#3a3f45" /><ellipse cx={130} cy={F_LV17 - 6} rx={60} ry={14} fill="#3a3f45" /><path d="M60,980 L200,980 L170,860 L90,860 Z" fill="#f6dca0" {...ink(4)} /><ellipse cx={130} cy={982} rx={70} ry={10} fill="#fff3c4" /></g>
    <Baseboard F={F_LV17} c="#7fae8a" />
    <Boards17 id={id} F={F_LV17} c={["#c99a6a", "#b08050"]} />
    <ellipse cx={540} cy={F_LV17 + 160} rx={470} ry={110} fill="#5f9fd0" {...ink(4)} /><ellipse cx={540} cy={F_LV17 + 160} rx={400} ry={84} fill="none" stroke="#f2c230" strokeWidth={10} />
    {/* the sideboard with THE record player and a pile of records */}
    <g transform={`translate(${PLAYER_LV17[0]} ${F_LV17})`}><Contact x={0} y={0} w={420} o={0.4} /><rect x={-210} y={-370} width={420} height={330} rx={8} fill="#8a5a34" {...ink(5)} /><ShadeBox x={-210} y={-370} w={420} h={330} rx={8} id={`${id}sb`} />
      {[-200, 180].map((dx) => <rect key={dx} x={dx} y={-40} width={20} height={40} fill="#5a3a20" />)}
      {[-1, 1].map((k) => <g key={k}><rect x={k < 0 ? -190 : 10} y={-340} width={180} height={270} rx={6} fill="#9a6a3f" {...ink(3)} /><circle cx={k < 0 ? -30 : 30} cy={-200} r={9} fill="#e8c47a" /></g>)}
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={110 + i * 4} y={-430 + i * 10} width={80} height={60} rx={2} fill={["#3f6fa8", "#f2c230", "#5fae6a", "#7b5ea7", "#f2a23a", "#e8eef2"][i]} {...ink(1.5)} transform={`rotate(${(i % 2 ? 4 : -3)} ${150} ${-400})`} />)}</g>
    <RecordPlayer17 x={PLAYER_LV17[0] - 60} y={F_LV17 - 370} s={0.75} f={f} id={`${id}rp`} />
    {/* the sofa (mustard, left of centre, side-ish), the dog asleep on its bed */}
    <g transform={`translate(330 ${F_LV17 + 40})`}><Contact x={0} y={0} w={520} o={0.4} /><rect x={-260} y={-300} width={520} height={160} rx={40} fill="#e0a83a" {...ink(5)} /><rect x={-270} y={-170} width={540} height={150} rx={30} fill="#e8b84a" {...ink(5)} />{[-150, 30].map((dx) => <rect key={dx} x={dx} y={-210} width={160} height={60} rx={24} fill="#f2c860" {...ink(3)} />)}<rect x={-300} y={-230} width={70} height={210} rx={30} fill="#d9982a" {...ink(4)} /><rect x={230} y={-230} width={70} height={210} rx={30} fill="#d9982a" {...ink(4)} /><rect x={-110} y={-260} width={90} height={70} rx={20} fill="#5f9fd0" {...ink(3)} transform="rotate(-8 -65 -225)" /></g>
    <g transform={`translate(960 ${F_LV17 + 200})`}><Contact x={0} y={0} w={230} o={0.4} /><ellipse cx={0} cy={-26} rx={110} ry={34} fill="#7b5ea7" {...ink(4)} /></g>
    <Dog16 x={960} y={F_LV17 + 180} f={f} s={0.55} c="#c98a4a" />
    {/* the low coffee table in front (cakes go on it) */}
    <g transform={`translate(${TABLE_LV17[0]} ${TABLE_LV17[1]})`}><Contact x={0} y={0} w={420} o={0.4} /><rect x={-200} y={-140} width={400} height={30} rx={8} fill="#b8895a" {...ink(4)} />{[-180, 160].map((dx) => <rect key={dx} x={dx} y={-110} width={20} height={110} fill="#8a6440" {...ink(3)} />)}</g>
    <Light id={`${id}l`} x={130} y={960} rx={700} ry={900} c={LAMP17} o={0.35} />
  </g>
);
export const LivingLight17: React.FC = () => (<g><MotivatedLight id="lv17m" x={130} y={950} color={LAMP17} core={16} pool={900} intensity={0.55} /><Vignette id="lv17v" v={0.34} /></g>);

/* ================= board ================= */
const SETS: { el: React.FC<{ f: number; id: string }>; name: string }[] = [
  { el: (p) => <g><SetCareRoom17 {...p} /><CareRoomLight17 /></g>, name: "1 · His room, 3:00" },
  { el: (p) => <g><SetHerRoom17 {...p} /><HerRoomLight17 /></g>, name: "2 · Her room, next door" },
  { el: (p) => <g><SetHall17 {...p} /><HallLight17 /></g>, name: "3 · Corridor, his door open" },
  { el: (p) => <g><SetDanceHall17 {...p} /><DanceHallLight17 /></g>, name: "4 · Dance hall, 1975" },
  { el: (p) => <g><SetWedding17 {...p} /><WeddingLight17 /></g>, name: "5 · Wedding garden" },
  { el: (p) => <g><SetFlat17 {...p} /><FlatLight17 /></g>, name: "6 · First flat kitchen" },
  { el: (p) => <g><SetRain17 {...p} /><RainLight17 /></g>, name: "7 · Rain, street lamp" },
  { el: (p) => <g><SetLiving17 {...p} /><LivingLight17 /></g>, name: "8 · Living room" },
];
/** scale check: plain stand-ins (Day 16 figures, not the Day 17 cast), feet on the floor with a contact shadow */
const STAND: { x: number; y: number; who: "old" | "dad" | "son"; flip?: boolean }[][] = [
  [{ x: 560, y: F_CR17 + 60, who: "old" }],
  [{ x: 640, y: F_HR17 + 60, who: "old", flip: true }],
  [{ x: 760, y: F_HA17 + 40, who: "son", flip: true }],
  [{ x: 460, y: F_DH17 + 260, who: "dad" }, { x: 640, y: F_DH17 + 260, who: "son", flip: true }],
  [{ x: 470, y: F_WD17 + 60, who: "dad" }, { x: 610, y: F_WD17 + 60, who: "son", flip: true }],
  [{ x: 480, y: F_FK17 + 100, who: "dad" }],
  [{ x: 540, y: F_RN17 + 90, who: "dad" }],
  [{ x: 840, y: F_LV17 + 70, who: "dad", flip: true }],
];
const ScaleIn: React.FC<{ i: number }> = ({ i }) => (
  <g>{STAND[i].map((p, k) => <g key={k}><Contact x={p.x} y={p.y} w={190} o={0.5} />
    {p.who === "son" ? <Son16 x={p.x} y={p.y} flip={p.flip} /> : <Dad16 x={p.x} y={p.y} old={p.who === "old"} flip={p.flip} />}</g>)}</g>
);
/** the close camera each set is shot with (owner: big characters, camera close): zoom s about the figures, kept inside the set */
export const CLOSE17 = 1.6;
export const camOn17 = (x: number, y: number, s = CLOSE17) => {
  const hw = W / 2 / s, hh = H / 2 / s, cx = Math.min(W - hw, Math.max(hw, x)), cy = Math.min(H - hh, Math.max(hh, y));
  return `translate(${W / 2} ${H / 2}) scale(${s}) translate(${-cx} ${-cy})`;
};
export const Day17Set: React.FC<{ i: number; scale?: boolean; f?: number; label?: boolean; close?: boolean }> = ({ i, scale, f = 30, label, close }) => {
  const S = SETS[i], st = STAND[i], mx = st.reduce((a, p) => a + p.x, 0) / st.length, my = st[0].y - 240;
  return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
    <g transform={close ? camOn17(mx, my) : undefined}><S.el f={f} id={`d17s${i}`} />{scale && <ScaleIn i={i} />}</g>
    {label && <g><rect x={24} y={24} width={640} height={82} rx={18} fill="#000" opacity={0.6} /><text x={48} y={80} fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={44} fill="#fff">{S.name}</text></g>}
  </svg></AbsoluteFill>;
};
export const DAY17_SET_N = SETS.length;
export const DAY17_SET_NAMES = SETS.map((s) => s.name);
