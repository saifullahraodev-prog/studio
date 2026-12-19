// Day 8 ("ONE MORE") props. Real scale: 1 m ~ 280 px at s = 1. Everything gray; only BLOOD is red.
// Helmet = a hair path (hairD + look.hair), so it tilts with the head. Bag = holdM (torso frame, under the front arm).
// Rifle in hands = holdF (torso frame). Ropes are drawn in scene space from point lists.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, rng } from "./kit";
import { ink } from "./day01-sets";
import { Stick } from "./day01-cast";

type P = [number, number]; type Arm = [P, P]; type Look = React.ComponentProps<typeof Stick>["look"];
export const BLOOD = "#c01820", BLOOD_D = "#7d0f15";
const CLOTH = "#eceff1", CLOTH_D = "#b9bec3", ROPE = "#c9c3b8", ROPE_D = "#8b867d";

/* ---------- worn ---------- */
/** steel helmet: a hairD path for Stick (sits on the 46 px head, brim just above the brows). Colour = look.hair */
export const HELMET = "M-52,-440 C-60,-506 -30,-522 6,-522 C46,-522 66,-502 61,-466 Q70,-462 74,-454 Q58,-452 42,-459 Q20,-462 4,-448 Q-18,-432 -60,-430 Q-58,-436 -52,-440 Z M-50,-452 Q-20,-452 2,-466 Q22,-478 60,-474";
/** a bandage wound round the head: hairD path, look.hair = CLOTH */
export const HEAD_WRAP = "M-40,-452 Q6,-478 50,-462 L49,-480 Q8,-500 -37,-470 Z M-38,-460 L-62,-444 L-54,-438 L-36,-450 Z";
/** his medic bag (30 x 24 cm) on a strap across the chest. Pass as holdM. */
export const MedicBag: React.FC<{ swing?: number; flip?: boolean }> = ({ swing = 0, flip }) => (
  <g>
    <path d="M18,-388 L-38,-264" stroke="#121416" strokeWidth={13} strokeLinecap="round" /><path d="M18,-388 L-38,-264" stroke="#8d9297" strokeWidth={7} strokeLinecap="round" />
    <g transform={`translate(-62 -266) rotate(${swing})`}>
      <path d="M-40,0 L44,0 L46,58 Q2,70 -42,58 Z" fill="#767b80" {...ink(4)} /><path d="M-44,-4 L48,-4 L46,30 Q2,42 -42,30 Z" fill="#94999e" {...ink(4)} />
      <g transform={flip ? "translate(4 0) scale(-1 1)" : undefined}><text x={2} y={23} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={20} letterSpacing={1} fill="#1d2023">MEDIC</text></g>
    </g>
  </g>
);

/* ---------- held ---------- */
/** service rifle, 1.1 m, pointing right. Origin = the grip (front hand). */
export const RifleH: React.FC<{ x?: number; y?: number; r?: number; s?: number }> = ({ x = 0, y = 0, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={94} y={-17} width={108} height={8} rx={3} fill="#2c3034" {...ink(3.5)} /><path d="M194,-17 L198,-26 L202,-17 Z" fill="#2c3034" {...ink(2.5)} />
    <path d="M-106,-8 L-106,26 L-40,10 Q-22,8 -10,2 L132,-3 L136,-16 L-14,-18 Q-30,-18 -44,-12 Z" fill="#76716a" {...ink(4)} />
    <rect x={-8} y={-23} width={50} height={14} rx={3} fill="#33373b" {...ink(3)} /><path d="M8,-22 L-4,-32" stroke="#121416" strokeWidth={6} strokeLinecap="round" />
    <path d="M2,1 Q4,17 24,1" stroke="#121416" strokeWidth={4} fill="none" /><path d="M66,-18 L66,0 M110,-17 L110,-2" stroke="#33373b" strokeWidth={6} />
  </g>
);

/* ---------- rope ---------- */
const along = (pts: P[], step: number, shift = 0) => { const o: { p: P; a: number; u: number }[] = []; let L = 0; const seg = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1])); const T = seg.reduce((a, b) => a + b, 0) || 1; let next = ((step / 2 + shift) % step + step) % step;
  seg.forEach((d, i) => { while (next <= L + d) { const k = (next - L) / d; o.push({ p: [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k], a: Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]), u: next / T }); next += step; } L += d; }); return o; };
/** twisted rope along points, ~3 cm thick. blood 0..1 soaks it red from u0 to u1 (shares of its length). */
export const Rope: React.FC<{ pts: P[]; w?: number; blood?: number; u0?: number; u1?: number; /** px the rope has run along its path (moves the twist) */ shift?: number }> = ({ pts, w = 9, blood = 0, u0 = 0, u1 = 1, shift = 0 }) => {
  const d = `M${pts.map((p) => p.join(",")).join(" L")}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#121416" strokeWidth={w + 6} /><path d={d} stroke={ROPE} strokeWidth={w} />
      {blood > 0 && <g>{along(pts, 4, shift).map((q, i) => ({ ...q, id: i - Math.floor((2 + shift) / 4) + 40000 })).filter((q) => q.u >= u0 && q.u <= u1 && (blood >= 1 || (Math.floor(q.id / 6) * 0.618) % 1 < blood)).map((q) => <circle key={q.id} cx={q.p[0]} cy={q.p[1]} r={w / 2} fill={q.id % 7 < 5 ? BLOOD : BLOOD_D} />)}</g>}
      {along(pts, 13, shift).map((q, i) => { const a = q.a + 0.9, h = w * 0.55; return <line key={i} x1={q.p[0] - Math.cos(a) * h} y1={q.p[1] - Math.sin(a) * h} x2={q.p[0] + Math.cos(a) * h} y2={q.p[1] + Math.sin(a) * h} stroke={blood > 0.5 && q.u >= u0 && q.u <= u1 ? "#4d080c" : ROPE_D} strokeWidth={2.6} />; })}
    </g>
  );
};
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 26): P[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
/** a coil lying on the ground, ~55 cm wide. Origin = ground centre. */
export const RopeCoil: React.FC<{ x: number; y: number; blood?: number }> = ({ x, y, blood = 0 }) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={4} cy={4} rx={92} ry={14} fill="#000" opacity={0.35} />
    {[0, 1, 2, 3].map((k) => <Rope key={k} pts={arc((k % 2) * 5 - 2, -12 - k * 12, 74 - k * 4, 17, 0, Math.PI * 2)} blood={blood} />)}<Rope pts={[[70, -14], [104, -4], [136, -8], [162, 0]]} blood={blood} /></g>
);
/** the rope tied round the anchor stump: turns + knot. Origin = the knot; the loose rope starts there. half = trunk half width there */
export const RopeHitch: React.FC<{ x: number; y: number; half?: number; blood?: number }> = ({ x, y, half = 38, blood = 0 }) => (
  <g transform={`translate(${x} ${y})`}>{[-13, 0, 13].map((k) => <Rope key={k} pts={arc(-half, k - 4, half + 2, 9, Math.PI, 0, 16)} blood={blood} />)}<Rope pts={[[-4, -18], [10, 2], [-6, 18]]} blood={blood} /><circle cx={2} cy={0} r={11} fill={blood > 0.5 ? BLOOD : ROPE} {...ink(3)} /></g>
);
/** the loop tied round a man's chest, drawn in his TORSO frame (holdM). The line leaves from the knot at his BACK, (-27,-332): draw that rope before the Stick so it runs up behind the head. */
export const ChestLoop: React.FC<{ blood?: number }> = ({ blood = 0 }) => <g>{[-340, -326].map((y) => <Rope key={y} pts={arc(1, y, 29, 8, Math.PI, 0, 16)} blood={blood} />)}<circle cx={-28} cy={-332} r={10} fill={blood > 0.5 ? BLOOD : ROPE} {...ink(3)} /></g>;

/* ---------- medical ---------- */
/** a roll of bandage, 8 cm, with a loose tail */
export const BandageRoll: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M6,12 L58,12 Q66,14 74,9" stroke="#121416" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M6,12 L58,12 Q66,14 74,9" stroke={CLOTH} strokeWidth={5} fill="none" strokeLinecap="round" /><circle r={14} fill={CLOTH} {...ink(3.5)} /><path d="M0,0 m-8,0 a8,8 0 1 1 8,8 a5,5 0 1 1 -3,-9" stroke={CLOTH_D} strokeWidth={2.5} fill="none" /></g>;
/** bandage wound round a limb between a and b (body coords), with a blood stain. w = limb width */
export const LimbWrap: React.FC<{ a: P; b: P; w?: number; stain?: number }> = ({ a, b, w = 24, stain = 1 }) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, n = Math.max(2, Math.round(L / 13));
  return <g transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`}><rect x={0} y={-w / 2 - 2} width={L} height={w + 4} rx={7} fill={CLOTH} {...ink(3.5)} />{Array.from({ length: n - 1 }).map((_, i) => <line key={i} x1={(L * (i + 1)) / n - 4} y1={-w / 2} x2={(L * (i + 1)) / n + 4} y2={w / 2} stroke={CLOTH_D} strokeWidth={2.5} />)}
    {stain > 0 && <g opacity={stain}><path d={`M${L * 0.3},-6 Q${L * 0.42},${-w * 0.42} ${L * 0.62},-7 Q${L * 0.8},0 ${L * 0.64},8 Q${L * 0.46},${w * 0.4} ${L * 0.3},6 Q${L * 0.2},0 ${L * 0.3},-6 Z`} fill={BLOOD} /></g>}</g>;
};
/** the captain's leg that ends at the knee: thigh (trouser) + a bandaged, stained end. a = hip, b = the end (body coords). Covered: no open wound. */
export const LegEnd: React.FC<{ a: P; b: P; col: string; w?: number }> = ({ a, b, col, w = 20 }) => { const m: P = [a[0] + (b[0] - a[0]) * 0.5, a[1] + (b[1] - a[1]) * 0.5], ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return <g><path d={`M${a} L${b}`} stroke="#121416" strokeWidth={w + 7} strokeLinecap="round" /><path d={`M${a} L${b}`} stroke={col} strokeWidth={w} strokeLinecap="round" />
    <g transform={`translate(${b[0]} ${b[1]}) rotate(${ang})`}><circle cx={0} cy={0} r={w / 2 + 4} fill={CLOTH} {...ink(3.5)} /><path d={`M-2,${-w / 2} Q${w / 2 + 3},-8 ${w / 2 + 1},4 Q${w / 2 - 3},${w / 2} 0,${w / 2} Z`} fill={BLOOD} /></g><LimbWrap a={m} b={b} w={w} stain={0.9} /></g>; };
/** canvas stretcher, 2.1 m, on short feet. Origin = ground, centre. The bed is 34 px up. */
export const Stretcher: React.FC<{ x: number; y: number; stain?: number }> = ({ x, y, stain = 0 }) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={4} rx={290} ry={13} fill="#000" opacity={0.35} />
    {[-190, 190].map((k) => <path key={k} d={`M${k},-36 L${k},-2 M${k - 16},0 L${k + 16},0`} stroke="#2c3034" strokeWidth={9} strokeLinecap="round" />)}
    <path d="M-232,-50 L232,-50 L226,-26 Q0,-8 -226,-26 Z" fill="#b1b6ba" {...ink(4)} />{stain > 0 && <path d="M60,-48 Q100,-50 130,-47 Q138,-30 112,-24 Q76,-24 60,-48 Z" fill={BLOOD} opacity={stain} />}
    <path d="M-294,-46 L294,-46" stroke="#121416" strokeWidth={19} strokeLinecap="round" /><path d="M-294,-46 L294,-46" stroke="#85807a" strokeWidth={11} strokeLinecap="round" /></g>
);
/** blood on a hand: k 0..1 = blistered -> covered -> dripping. Drawn over the hand circle (r 11). */
export const BloodHand: React.FC<{ x: number; y: number; k: number; f?: number }> = ({ x, y, k, f = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><defs><clipPath id={`bh${Math.round(x)}${Math.round(y)}`}><circle r={11} /></clipPath></defs>
    <g clipPath={`url(#bh${Math.round(x)}${Math.round(y)})`}>{k < 0.45 ? [[-4, -3], [4, 2], [-1, 6]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={2 + 3 * k} fill={BLOOD} />) : <path d={`M-14,${8 - 22 * k} Q-5,${2 - 22 * k} 2,${9 - 22 * k} Q8,${3 - 22 * k} 14,${7 - 22 * k} L14,14 L-14,14 Z`} fill={BLOOD} />}</g>
    {k > 0.7 && [0, 1].map((i) => { const u = ((f + i * 22) % 44) / 44; return <path key={i} d={`M${i * 9 - 5},${10 + u * 46} q4,7 0,10 q-4,-3 0,-10 Z`} fill={BLOOD} opacity={1 - u * u} />; })}</g>
);

/* ---------- paper ---------- */
/** the sign-up form, close up. sign 0..1 = the signature being written (a scribble, no name) */
export const SignForm: React.FC<{ x: number; y: number; s?: number; r?: number; sign?: number }> = ({ x, y, s = 1, r = 0, sign = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-105} y={-148} width={210} height={296} fill="#f1f3f4" {...ink(5)} /><text x={0} y={-106} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={25} fill="#2a2e33">ARMY SERVICE</text>
    {[-74, -52, -30, -8].map((y0, i) => <rect key={y0} x={-82} y={y0} width={i === 3 ? 110 : 164} height={7} rx={3} fill="#aab0b5" />)}<rect x={-82} y={22} width={18} height={18} fill="none" stroke="#2a2e33" strokeWidth={3} /><path d="M-79,30 l5,6 l11,-15" stroke="#2a2e33" strokeWidth={4} fill="none" /><rect x={-54} y={28} width={96} height={7} rx={3} fill="#aab0b5" />
    <line x1={-82} y1={112} x2={82} y2={112} stroke="#2a2e33" strokeWidth={3} /><path d="M-66,104 C-50,62 -42,70 -48,104 C-34,78 -26,84 -24,102 C-12,74 2,88 -2,102 C14,84 24,86 24,102 C40,88 50,96 68,92" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sign} stroke="#1a1d20" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
);

/* ---------- battle effects (gray-white light, no orange) ---------- */
/** muzzle flash pointing along r. k 1 = full, fades to 0 */
export const Muzzle: React.FC<{ x: number; y: number; r?: number; k?: number; s?: number }> = ({ x, y, r = 0, k = 1, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (0.6 + 0.4 * k)})`} opacity={k}><defs><radialGradient id="mzg"><stop offset="0" stopColor="#fff3dc" stopOpacity={0.7} /><stop offset="1" stopColor="#fff3dc" stopOpacity={0} /></radialGradient></defs><circle cx={26} r={92} fill="url(#mzg)" /><path d="M0,-7 L34,-30 L30,-11 L92,-8 L48,0 L92,10 L30,11 L34,32 L0,7 Z" fill="#fff8ea" /><ellipse cx={16} rx={22} ry={8} fill="#ffffff" /></g>;
export const Tracer: React.FC<{ a: P; b: P; k: number; len?: number }> = ({ a, b, k, len = 0.16 }) => { if (k <= 0 || k >= 1) return null; const q = (u: number): P => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; const h = q(k), t = q(Math.max(0, k - len)); return <g strokeLinecap="round"><line x1={t[0]} y1={t[1]} x2={h[0]} y2={h[1]} stroke="#fff3dc" strokeWidth={12} opacity={0.2} /><line x1={t[0]} y1={t[1]} x2={h[0]} y2={h[1]} stroke="#fffaf0" strokeWidth={4} /></g>; };
/** a shell hitting the ground: flash, dirt fan, rocks, dust. t = seconds since the hit. ~2 m tall. */
export const ShellBurst: React.FC<{ x: number; y: number; t: number; s?: number; seed?: number }> = ({ x, y, t, s = 1, seed = 5 }) => {
  if (t < 0 || t > 1.8) return null;
  const r = rng(seed), g = 1 - Math.exp(-t * 7), fade = Math.max(0, 1 - t / 1.8), fl = Math.max(0, 1 - t / 0.14), fall = 420 * t * t;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><filter id={`sb${seed}`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={16} /></filter><filter id={`sr${seed}`} x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={seed} /><feDisplacementMap in="SourceGraphic" scale={34} xChannelSelector="R" yChannelSelector="G" /><feGaussianBlur stdDeviation={2.4} /></filter></defs>
      <g filter={`url(#sb${seed})`} opacity={0.85 * fade}>{Array.from({ length: 11 }).map((_, i) => { const a = -Math.PI * (0.1 + 0.8 * r()), d = (130 + r() * 190) * g; return <circle key={i} cx={Math.cos(a) * d * 0.8} cy={Math.sin(a) * d - 20 * t} r={(44 + r() * 50) * (0.4 + g)} fill={i % 3 ? "#54585c" : "#85898c"} />; })}</g>
      <g filter={`url(#sr${seed})`} opacity={Math.min(1, fade * 1.5)}>{Array.from({ length: 19 }).map((_, i) => { const u = ((i * 7) % 19) / 18, a = -Math.PI * (0.2 + 0.6 * u), L = (200 + 250 * Math.sin(Math.PI * (0.2 + 0.6 * u)) * (0.45 + 0.6 * r())) * g, w = (13 + r() * 13) * (0.5 + 0.5 * g), tx = Math.cos(a) * L, ty = Math.sin(a) * L + fall * 0.3, nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
        return <path key={i} d={`M-20,6 Q${tx * 0.5 - nx * 0.7},${ty * 0.5 - ny * 0.7} ${tx - nx},${ty - ny} Q${tx + Math.cos(a) * w * 1.6},${ty + Math.sin(a) * w * 1.6} ${tx + nx},${ty + ny} Q${tx * 0.5 + nx * 0.7},${ty * 0.5 + ny * 0.7} 20,6 Z`} fill={["#2b2e31", "#313538", "#383c3f", "#2e3134"][i % 4]} />; })}</g>
      {Array.from({ length: 16 }).map((_, i) => { const a = -Math.PI * (0.12 + 0.76 * r()), v = 420 + r() * 420, k = 6 + r() * 12, px = Math.cos(a) * v * t, py = Math.sin(a) * v * t + fall; return py > 10 ? null : <path key={i} transform={`translate(${px} ${py}) rotate(${t * 400 * (r() - 0.5)})`} d={`M${-k},0 L${-k * 0.3},${-k} L${k},${-k * 0.4} L${k * 0.6},${k * 0.7} Z`} fill="#4b4f53" {...ink(2.5)} />; })}
      <g filter={`url(#sb${seed})`} opacity={0.7 * fade * g}>{Array.from({ length: 12 }).map((_, i) => { const a = -Math.PI * (0.05 + 0.9 * r()), d = (60 + r() * 250) * g; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.9 - 30 * t} r={(26 + r() * 46) * (0.4 + 0.8 * g)} fill={["#5b5f63", "#3c4043", "#74787b"][i % 3]} opacity={0.75} />; })}</g>
      <radialGradient id={`sg${seed}`}><stop offset="0" stopColor="#fff3dc" stopOpacity={0.75} /><stop offset="0.45" stopColor="#fff3dc" stopOpacity={0.25} /><stop offset="1" stopColor="#fff3dc" stopOpacity={0} /></radialGradient>
      {fl > 0 && <g opacity={fl}><circle r={430} fill={`url(#sg${seed})`} /><circle cy={-30} r={110} fill="#fffdf6" filter={`url(#sb${seed})`} /></g>}
    </g>
  );
};

/* ---------- board: each prop, then the fit test on a body ---------- */
const HERO: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#aeb3b7", bottom: "#8b9095", shoe: "#4a4f54" };
const SOL: Look = { skin: "#aab0b5", hair: "#4b5156", style: "bald", top: "#6e747a", bottom: "#565b61", shoe: "#2f3337" };
const HOLD_F: Arm = [[34, -300], [64, -318]], HOLD_B: Arm = [[46, -312], [132, -330]];
export const D8PB_W = 2400, D8PB_H = 1500;
const Cell: React.FC<{ x: number; y: number; w?: number; name: string; children: React.ReactNode }> = ({ x, y, w = 370, name, children }) => <g transform={`translate(${x} ${y})`}><svg width={w} height={400}><rect width={w} height={400} rx={14} fill="#63686d" />{children}</svg><text x={w / 2} y={436} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">{name}</text></g>;
export const Day08PropsBoard: React.FC = () => {
  const F = 1330, t2 = "translate(1230 0)";
  return (
    <AbsoluteFill style={{ background: "#33373b" }}><svg viewBox={`0 0 ${D8PB_W} ${D8PB_H}`} width="100%" height="100%">
      <text x={40} y={58} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#f1f3f4">Day 8 · ONE MORE · props (top: each one · bottom: on a body, real size)</text>
      <Cell x={40} y={90} name="Medic bag"><g transform="translate(330 800) scale(2.3)"><MedicBag /></g></Cell>
      <Cell x={430} y={90} name="Rifle"><RifleH x={148} y={214} s={1.05} r={-14} /></Cell>
      <Cell x={820} y={90} name="Helmet"><path transform="translate(172 1250) scale(2.2)" d={HELMET} fill="#4b5156" stroke="#121416" strokeWidth={5} strokeLinejoin="round" /></Cell>
      <Cell x={1210} y={90} name="Rope: clean, then bloody"><RopeCoil x={150} y={170} /><RopeCoil x={150} y={330} blood={1} /></Cell>
      <Cell x={1600} y={90} name="Bandages"><BandageRoll x={70} y={110} s={2} /><LimbWrap a={[60, 270]} b={[290, 250]} w={60} /></Cell>
      <Cell x={1990} y={90} name="Sign-up form"><SignForm x={185} y={200} s={1.15} r={-4} /></Cell>
      <rect x={40} y={580} width={2320} height={800} rx={14} fill="#63686d" /><rect x={40} y={F} width={2320} height={50} fill="#4a4f54" />
      <Stick x={170} y={F} look={HERO} holdM={<MedicBag />} /><text x={170} y={1425} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Him: bag, no gun</text>
      <Stick x={430} y={F} look={SOL} hairD={HELMET} armF={HOLD_F} armB={HOLD_B} holdF={<RifleH x={64} y={-318} r={-7} />} /><text x={450} y={1425} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Soldier</text>
      <g transform="translate(790 0)"><Stretcher x={170} y={F} stain={0.9} /><g transform={`translate(390 ${F - 66}) rotate(-90)`}><Stick x={0} y={0} look={{ ...SOL, hair: CLOTH }} hairD={HEAD_WRAP} eye="shut" /><LimbWrap a={[5, -168]} b={[5, -112]} /></g></g><text x={970} y={1425} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Stretcher + wounded man</text>
      <g transform={t2}><Rope pts={[[152, 640], [152, F - 372]]} blood={1} u0={0.05} u1={0.42} /><Stick x={180} y={F - 40} look={{ ...SOL }} hairD={HELMET} eye="down" holdM={<ChestLoop />} legsCustom={{ F: [[14, -106], [20, 6]], B: [[-10, -106], [-20, 4]], off: 0 }} /></g><text x={1410} y={1425} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Lowered on the rope</text>
      <g><Rope pts={[[1640, F - 330], [1700, F - 318], [1752, F - 306], [1850, F - 250]]} blood={1} u0={0} u1={0.75} /><Stick x={1610} y={F} look={HERO} brow={0.8} armF={[[50, -290], [90, -318]]} armB={[[56, -318], [140, -306]]} /><BloodHand x={1700} y={F - 318} k={1} f={14} /><BloodHand x={1750} y={F - 306} k={0.8} f={30} /></g><text x={1690} y={1425} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Bleeding hands</text>
      <ShellBurst x={2110} y={F} t={0.32} s={0.95} /><Muzzle x={1960} y={690} r={0} s={1.2} /><Tracer a={[2080, 690]} b={[2330, 690]} k={0.95} len={0.5} /><text x={2110} y={1425} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#dfe2e4">Shell hit, gun flash</text>
    </svg></AbsoluteFill>
  );
};
