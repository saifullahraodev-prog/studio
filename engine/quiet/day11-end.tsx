// Day 11 ("COME HOME") the ending, "7 months later": a hospital hallway, side-on, soft daylight (the first warm, calm light
// of the film after the night battle). He waits on a bench with his cane, a scar across his cheek; a nurse wheels his
// wife out to him, the baby in her arms. Scale as the rest of Day 11: a person at s 1 ~490 px (1.75 m), 1 m ~280 px.
//   SetHallway11   wall + wainscot + handrail, a double door with round windows (left), a window throwing daylight (right),
//                  ceiling light strip, polished floor with a soft reflection; HALL_F = floor line
//   Bench11 / Wheelchair11 (real size: wheel 0.6 m, seat 0.45 m) / Hero7 (no helmet, plain sweater, scar) / Wife11 / Nurse11
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H, BOLD } from "./kit";
import { Light, Vignette } from "./day01-sets";
import { Stick } from "./day01-cast";
import { OnHead } from "./day08-cast";
import { Lit10 } from "./day10-keys";
import { Cane } from "./day03-cast";
import { HAIR_LONG } from "./day05-cast";
import { Newborn } from "./day05-props";
import { Ultrasound } from "./day11-props";
import { HERO11 } from "./day11-cast";

type P = [number, number]; type Arm = [P, P]; type Look = React.ComponentProps<typeof Stick>["look"];
const INK = "#121416";
export const HALL_F = 1500;
export const DAY11 = { rim: "#ffe0b0", shade: "#4a5560" };
export const LitE: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => <Lit10 id={id} dir={[1, -0.4]} {...DAY11} u={1}>{children}</Lit10>;
const ink = (w = 5) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

/* ---------------- the hallway ---------------- */
export const SetHallway11: React.FC<{ f?: number; id?: string; doorOpen?: number }> = ({ f = 0, id = "hw", doorOpen = 0 }) => {
  const F = HALL_F, DX = 150, DW = 380, WX = 700;
  const dust = Array.from({ length: 26 }, (_, k) => { const u = ((k * 0.137 + f * 0.0015) % 1); return [WX + 60 + ((k * 97) % 330) + 140 * u, 420 + ((k * 53) % 700) + 180 * u, 1.6 + (k % 3)]; });
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#9aa59f" /><stop offset={1} stopColor="#aab3ac" /></linearGradient>
        <linearGradient id={`${id}fl`} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#8d918c" /><stop offset={1} stopColor="#6a6e6a" /></linearGradient>
        <linearGradient id={`${id}sh`} x1="0" y1="0" x2="1" y2="1"><stop offset={0} stopColor="#fff4dc" stopOpacity={0.55} /><stop offset={1} stopColor="#fff4dc" stopOpacity={0} /></linearGradient>
        <filter id={`${id}b`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={14} /></filter>
      </defs>
      {/* wall, ceiling band, light strip */}
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      <rect width={W} height={150} fill="#848e88" /><rect y={150} width={W} height={10} fill="#737c77" />
      {[120, 560, 1000].map((x) => <g key={x}><rect x={x - 130} y={98} width={260} height={26} rx={6} fill="#f4f1e6" {...ink(4)} /><Light id={`${id}cl${x}`} x={x} y={190} rx={420} ry={260} c="#fff6e0" o={0.18} /></g>)}
      {/* wainscot + handrail */}
      <rect y={F - 330} width={W} height={330} fill="#7d8a84" /><line x1={0} y1={F - 330} x2={W} y2={F - 330} {...ink(4)} />
      <rect y={F - 420} width={W} height={18} rx={9} fill="#c9c2b2" {...ink(4)} />
      {[90, 470, 990].map((x) => <rect key={x} x={x} y={F - 404} width={12} height={26} fill="#a69e8e" {...ink(3)} />)}
      {/* the double door (left), round windows, a sign */}
      <g>
        <rect x={DX - 16} y={F - 760} width={DW + 32} height={760} fill="#5e6a66" {...ink(5)} />
        {[0, 1].map((k) => { const x0 = DX + k * DW / 2, sw = (DW / 2) * (1 - 0.55 * doorOpen); const x = k === 0 ? x0 : x0 + DW / 2 - sw;
          return <g key={k}><rect x={x} y={F - 744} width={sw} height={744} fill="#c7cdc6" {...ink(5)} />
            <circle cx={x + sw / 2} cy={F - 560} r={Math.max(4, 46 * sw / (DW / 2))} fill="#e8efe9" {...ink(4)} />
            <rect x={x + sw * 0.2} y={F - 330} width={sw * 0.6} height={22} rx={6} fill="#9aa19b" {...ink(3)} /></g>; })}
        {doorOpen > 0 && <rect x={DX + DW / 2 - (DW / 2) * 0.55 * doorOpen} y={F - 744} width={DW * 0.55 * doorOpen} height={744} fill="#f2ecd8" opacity={0.85} />}
        <rect x={DX + 90} y={F - 850} width={200} height={56} rx={8} fill="#e9ecea" {...ink(4)} />
        <text x={DX + 190} y={F - 812} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#4b5652">MATERNITY</text>
      </g>
      {/* the window (right) and its daylight */}
      <rect x={WX} y={F - 1060} width={330} height={560} fill="#eef3ea" {...ink(6)} />
      <rect x={WX + 16} y={F - 1044} width={298} height={528} fill="#dfe9e0" />
      <path d={`M${WX + 16},${F - 640} Q${WX + 120},${F - 720} ${WX + 314},${F - 690} L${WX + 314},${F - 516} L${WX + 16},${F - 516} Z`} fill="#c4d3c2" />
      <line x1={WX + 165} y1={F - 1060} x2={WX + 165} y2={F - 500} {...ink(5)} /><line x1={WX} y1={F - 780} x2={WX + 330} y2={F - 780} {...ink(5)} />
      <rect x={WX - 20} y={F - 504} width={370} height={22} fill="#d8d2c2" {...ink(4)} />
      <path d={`M${WX + 10},${F - 1050} L${WX + 330},${F - 1050} L${WX - 60},${F + 300} L${WX - 520},${F + 300} Z`} fill={`url(#${id}sh)`} filter={`url(#${id}b)`} opacity={0.5} />
      <g fill="#fff6dc" opacity={0.55}>{dust.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}</g>
      {/* floor: polished, soft reflection of the window, tile seams */}
      <rect y={F} width={W} height={H - F} fill={`url(#${id}fl)`} />
      <line x1={0} y1={F} x2={W} y2={F} {...ink(5)} />
      {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={0} y1={F + 40 + k * k * 22 + k * 30} x2={W} y2={F + 40 + k * k * 22 + k * 30} stroke="#5d615d" strokeWidth={2} opacity={0.5} />)}
      {Array.from({ length: 9 }, (_, k) => <line key={k} x1={540 + (k - 4) * 150} y1={F} x2={540 + (k - 4) * 420} y2={H} stroke="#5d615d" strokeWidth={2} opacity={0.4} />)}
      <rect x={WX - 120} y={F + 20} width={330} height={260} fill="#f6efd8" opacity={0.16} filter={`url(#${id}b)`} />
      <Light id={`${id}sun`} x={WX + 40} y={F - 300} rx={800} ry={900} c="#fff0d0" o={0.22} />
    </g>
  );
};
export const HallLight11: React.FC = () => <Vignette id="hwv" v={0.32} />;

/* ---------------- furniture ---------------- */
/** a waiting bench, 1.6 m, seat 0.42 m. Origin = floor under its middle */
export const Bench11: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <ellipse cx={x} cy={y + 6} rx={260} ry={16} fill="#000" opacity={0.18} />
    {[-190, 190].map((d) => <rect key={d} x={x + d - 9} y={y - 96} width={18} height={96} fill="#5b6066" {...ink(4)} />)}
    <rect x={x - 230} y={y - 112} width={460} height={22} rx={8} fill="#8a6f55" {...ink(5)} />
    <rect x={x - 230} y={y - 236} width={460} height={22} rx={8} fill="#8a6f55" {...ink(5)} />
    {[-200, 200].map((d) => <rect key={d} x={x + d - 7} y={y - 236} width={14} height={130} fill="#5b6066" {...ink(3)} />)}
  </g>
);
/** a wheelchair seen side-on facing right. Rear wheel 0.6 m, seat 0.45 m, push handles behind. Origin = floor under the seat middle. roll = wheel turn (px travelled) */
export const Wheelchair11: React.FC<{ x: number; y: number; roll?: number; behind?: boolean; part?: "frame" | "wheel" }> = ({ x, y, roll = 0, behind, part }) => {
  const R = 84, wx = x - 30, wy = y - R, a = (roll / R) * 180 / Math.PI;
  const frame = <g>
    <path d={`M${x - 70},${y - 126} L${x + 70},${y - 126} L${x + 96},${y - 40} L${x + 130},${y - 34}`} fill="none" stroke="#4a5058" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M${x - 70},${y - 126} L${x + 70},${y - 126} L${x + 96},${y - 40} L${x + 130},${y - 34}`} fill="none" stroke="#a9b1b8" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M${x - 74},${y - 120} L${x - 84},${y - 300} L${x - 118},${y - 300}`} fill="none" stroke="#4a5058" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M${x - 74},${y - 120} L${x - 84},${y - 300} L${x - 118},${y - 300}`} fill="none" stroke="#a9b1b8" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
    <rect x={x - 94} y={y - 290} width={22} height={150} rx={6} fill="#3f5a66" {...ink(3)} />
    <rect x={x - 76} y={y - 140} width={150} height={20} rx={6} fill="#3f5a66" {...ink(3)} />
    <rect x={x - 128} y={y - 306} width={18} height={14} rx={5} fill="#2a2d31" />
    <rect x={x + 76} y={y - 40} width={68} height={12} rx={4} fill="#3a3e44" {...ink(3)} />
  </g>;
  const wheel = <g>
    <circle cx={wx} cy={wy} r={R} fill="none" stroke={INK} strokeWidth={12} /><circle cx={wx} cy={wy} r={R} fill="none" stroke="#3a3e44" strokeWidth={6} />
    <circle cx={wx} cy={wy} r={R - 14} fill="none" stroke="#a9b1b8" strokeWidth={3} />
    <g transform={`rotate(${a} ${wx} ${wy})`} stroke="#8d959c" strokeWidth={2}>{Array.from({ length: 12 }, (_, k) => { const t = (k / 12) * Math.PI * 2; return <line key={k} x1={wx} y1={wy} x2={wx + Math.cos(t) * (R - 8)} y2={wy + Math.sin(t) * (R - 8)} />; })}</g>
    <circle cx={wx} cy={wy} r={9} fill="#5b6066" {...ink(3)} />
    <circle cx={x + 96} cy={y - 18} r={18} fill="#3a3e44" {...ink(4)} /><circle cx={x + 96} cy={y - 18} r={5} fill="#a9b1b8" />
  </g>;
  if (part === "frame") return <g><ellipse cx={x} cy={y + 6} rx={150} ry={12} fill="#000" opacity={0.2} />{frame}</g>;
  if (part === "wheel") return wheel;
  return behind ? <g><ellipse cx={x} cy={y + 6} rx={150} ry={12} fill="#000" opacity={0.2} />{wheel}{frame}</g> : <g>{frame}{wheel}</g>;
};

/** where a seated Stick goes in the chair: hip on the cushion, back on the backrest, feet on the footrest */
export const seatIn = (x: number, y: number): [number, number] => [x - 40, y - 34];

/* ---------------- cast ---------------- */
export const HERO7: Look = { ...HERO11, top: "#8a8f9a", bottom: "#5d636d", shoe: "#3e4143" };     // a plain sweater, home clothes
export const WIFE11: Look = { skin: "#d9dde0", hair: "#5a4a3e", style: "short", top: "#cfdde4", bottom: "#cfdde4", shoe: "#e2e6e8" };   // hospital gown
export const NURSE11: Look = { skin: "#aeb4b9", hair: "#3e3a36", style: "short", top: "#7fa7a0", bottom: "#7fa7a0", shoe: "#e8eaea" };   // teal scrubs
type FP = Omit<React.ComponentProps<typeof Stick>, "look"> & { scar?: boolean; smile?: number; tears?: number };
/** a line across his left cheek and through the eyebrow (head frame, facing right) */
const Scar: React.FC = () => <g><path d="M8,-436 L22,-424" stroke="#b07a72" strokeWidth={4.4} strokeLinecap="round" /><path d="M10,-428 l5,-4 M16,-423 l5,-4" stroke="#b07a72" strokeWidth={1.8} strokeLinecap="round" /></g>;
const Smile: React.FC<{ k: number }> = ({ k }) => <path d={`M24,-420 Q33,${-420 + 8 * k} 42,-421`} stroke={INK} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
export const Hero7: React.FC<FP> = ({ scar = true, smile = 0, ...p }) => (
  <g><Stick {...p} look={HERO7} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={(p.legsCustom as { off?: number } | undefined)?.off ?? (p.legs === "sit" ? 105 : 0)}>{scar && <Scar />}<Smile k={smile} /></OnHead></g>
);
export const Wife11: React.FC<FP> = ({ smile = 0.6, ...p }) => (
  <g><Stick {...p} look={WIFE11} hairD={HAIR_LONG} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={(p.legsCustom as { off?: number } | undefined)?.off ?? (p.legs === "sit" ? 105 : 0)}><Smile k={smile} /></OnHead></g>
);
const NURSE_CAP = "M-46,-452 C-46,-500 -10,-512 18,-510 C46,-508 58,-490 56,-458 C40,-470 14,-474 -6,-470 C-24,-466 -38,-460 -46,-452 Z";
export const Nurse11: React.FC<FP> = (p) => (
  <g><Stick {...p} look={NURSE11} hairD={NURSE_CAP} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={0}><Smile k={0.4} /></OnHead></g>
);
/** The baby, drawn from scratch (owner 2026-12-25: "soft and real"). Origin = the middle of the bundle; head to the LEFT,
 *  ~120 x 70 at s 1 (a newborn ~50 cm next to a 490 px adult). A round head in a knit cap with a folded brim, peeking out
 *  of a soft pear-shaped swaddle; a blanket flap across the chest; closed sleepy eyes, a tiny nose, pink cheeks, a small
 *  mouth; one tiny hand free by the chin. f = frames (slow breathing). hand: "free" | "none" (the close-up draws its own). */
export const Baby11: React.FC<{ x?: number; y?: number; s?: number; r?: number; f?: number; hand?: "free" | "none"; line?: number }> = ({ x = 0, y = 0, s = 1, r = 0, f = 0, hand = "free", line = 3 }) => {
  const br = 1 + 0.02 * Math.sin(f * 0.11), w = line / s;
  const BL = "#f3efe8", BL2 = "#e2dbd0", SKIN = "#f6ebe6", CAP = "#c9d7df", CAP2 = "#b3c4ce";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {/* the swaddle: a soft pear, wide at the shoulders, tapering to the feet */}
      <g transform={`scale(1 ${br})`}>
        <path d="M-30,-30 C6,-40 46,-30 62,-10 C72,4 66,24 44,30 C18,36 -16,34 -38,26 C-52,18 -56,-14 -30,-30 Z" fill={BL} stroke={INK} strokeWidth={w} strokeLinejoin="round" />
        <path d="M-6,-34 C14,-22 24,4 14,32" fill="none" stroke={BL2} strokeWidth={w * 1.2} strokeLinecap="round" />
        <path d="M24,-32 C38,-16 44,8 36,30" fill="none" stroke={BL2} strokeWidth={w} strokeLinecap="round" />
        {/* the blanket flap folded across the chest */}
        <path d="M-40,-8 C-20,-22 8,-20 20,-6 C10,8 -14,14 -36,12 Z" fill="#fbf8f3" stroke={INK} strokeWidth={w * 0.9} strokeLinejoin="round" />
      </g>
      {/* the head, tucked into the blanket */}
      <circle cx={-40} cy={-16} r={22} fill={SKIN} stroke={INK} strokeWidth={w} />
      {/* knit cap with a folded brim and a small knot */}
      <path d="M-62,-14 C-66,-38 -46,-46 -30,-40 C-22,-36 -18,-30 -18,-24 C-30,-30 -50,-28 -62,-14 Z" fill={CAP} stroke={INK} strokeWidth={w} strokeLinejoin="round" />
      <path d="M-62,-15 C-50,-29 -30,-31 -18,-25" fill="none" stroke={CAP2} strokeWidth={w * 2.2} strokeLinecap="round" />
      <circle cx={-56} cy={-42} r={4.5} fill={CAP} stroke={INK} strokeWidth={w * 0.8} />
      {/* the face: closed sleepy eyes, tiny nose, cheeks, small mouth */}
      <path d="M-44,-15 q3.5,3 7,0 M-32,-15 q3.5,3 7,0" fill="none" stroke={INK} strokeWidth={w * 0.75} strokeLinecap="round" />
      <path d="M-30,-10 q2,2 0,3.5" fill="none" stroke={INK} strokeWidth={w * 0.55} strokeLinecap="round" />
      <ellipse cx={-46} cy={-7} rx={4.5} ry={3} fill="#f2a9a6" opacity={0.55} /><ellipse cx={-25} cy={-7} rx={4} ry={2.6} fill="#f2a9a6" opacity={0.55} />
      <path d="M-37,-3 q2.5,1.6 5,0" fill="none" stroke={INK} strokeWidth={w * 0.6} strokeLinecap="round" />
      {/* one tiny hand free by the chin */}
      {hand === "free" && <g><circle cx={-18} cy={-2} r={5.5} fill={SKIN} stroke={INK} strokeWidth={w * 0.8} /><path d="M-21,-6 l-1.5,-2.5 M-18,-7.5 l0,-2.8 M-15,-6.5 l1.5,-2.3" stroke={INK} strokeWidth={w * 0.55} strokeLinecap="round" /></g>}
    </g>
  );
};
/** the baby cradled in her arms (in the Stick frame of the one holding it): head in the crook of her elbow, against her chest */
export const Cradled: React.FC<{ f: number }> = ({ f }) => <Baby11 x={70} y={-292} s={0.95} r={-12} f={f} line={4.5} />;
export const CRADLE_F: Arm = [[56, -262], [118, -276]], CRADLE_B: Arm = [[34, -300], [40, -318]];   // under the bundle / behind the head

/* ---------------- board: 0 the empty hallway, 1 the cast in place, 2 the closing frame (photo + finger) ---------------- */
const Board: React.FC<{ i: number }> = ({ i }) => {
  const f = 30;
  if (i === 0) return <g><SetHallway11 f={f} /><Bench11 x={720} y={HALL_F + 10} /><HallLight11 /></g>;
  if (i === 1) return (
    <g><SetHallway11 f={f} doorOpen={0.6} />
      <Bench11 x={790} y={HALL_F + 10} />
      <LitE id="b1h"><Hero7 x={700} y={HALL_F + 10} legs="sit" lean={6} eye="soft" brow={1} armF={[[54, -300], [96, -248]]} armB={[[30, -300], [60, -250]]} holdF={<Cane x={96} y={-248} len={140} />} /></LitE>
      <Wheelchair11 x={330} y={HALL_F + 30} part="frame" />
      <LitE id="b1w"><Wife11 x={seatIn(330, HALL_F + 30)[0]} y={seatIn(330, HALL_F + 30)[1]} legs="sit" lean={-4} armF={CRADLE_F} armB={CRADLE_B} holdF={<Cradled f={f} />} /></LitE>
      <Wheelchair11 x={330} y={HALL_F + 30} part="wheel" />
      <LitE id="b1n"><Nurse11 x={140} y={HALL_F + 40} lean={8} armF={[[60, -330], [210 - 140 + 4, -296]]} armB={[[40, -330], [200 - 140, -300]]} /></LitE>
      <text x={540} y={260} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={58} fill="#ffffff" stroke={INK} strokeWidth={8} paintOrder="stroke">7 months later</text>
      <HallLight11 /></g>
  );
  // the closing frame (close, shallow focus): the baby in her gowned arm; his hand comes in, one finger out, and the baby's
  // tiny fist closes round it; his other hand holds the creased ultrasound photo beside the real face
  return <ClosingFrame f={f} grip={1} />;
};
/** grip 0..1 = the tiny fingers closing round his finger; photo 0..1 = his other hand bringing the photo in */
export const ClosingFrame: React.FC<{ f: number; grip?: number; photo?: number }> = ({ f, grip = 1, photo = 1 }) => {
  const SK = "#ffffff", BSK = "#f6ebe6", SLV = "#8a8f9a", GOWN = "#cfdde4";
  const g = Math.max(0, Math.min(1, grip)), ph = Math.max(0, Math.min(1, photo));
  const fx = 432, fy = 1004;                                                         // his fingertip
  return (
    <g><defs><filter id="cfbl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={20} /></filter>
        <radialGradient id="cfwarm" cx="0.6" cy="0.4" r="0.7"><stop offset={0} stopColor="#fff2d6" stopOpacity={0.16} /><stop offset={1} stopColor="#fff2d6" stopOpacity={0} /></radialGradient></defs>
      <g filter="url(#cfbl)"><SetHallway11 f={f} /></g>
      <rect width={W} height={H} fill="#1a1f24" opacity={0.42} />
      {/* her gowned arm, cradling from below-left */}
      <path d="M-40,1250 C120,1150 380,1130 620,1150 C700,1158 760,1190 770,1230 L770,1330 C600,1290 300,1300 -40,1400 Z" fill={GOWN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M60,1270 C240,1220 460,1210 640,1230" fill="none" stroke="#b6c8d1" strokeWidth={8} strokeLinecap="round" />
      <Baby11 x={470} y={1040} s={4.2} r={-6} f={f} hand="none" line={7} />
      {/* his hand from the right: sweater cuff, the back of the hand, curled fingers, the index finger out */}
      <g>
        <path d="M1120,1180 L720,1090 L700,1160 L1120,1290 Z" fill={SLV} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M722,1088 L704,1160" stroke="#767b86" strokeWidth={14} strokeLinecap="round" />
        <path d="M712,1100 C680,1060 600,1046 560,1060 C530,1072 528,1112 556,1124 C600,1142 670,1150 706,1150 Z" fill={SK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${590 + k * 26},${1128 + k * 4} q-14,22 6,30 q18,4 22,-16`} fill={SK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />)}
        <path d="M600,1050 C560,1030 520,1030 506,1046" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d={`M566,1066 C520,1046 470,1024 ${fx},${fy}`} fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
        <path d={`M566,1066 C520,1046 470,1024 ${fx},${fy}`} fill="none" stroke={SK} strokeWidth={28} strokeLinecap="round" />
        <path d={`M${fx + 6},${fy - 9} q-8,2 -9,10`} fill="none" stroke="#d9d4d0" strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* the baby's tiny fist closing round his finger: palm under, fingers wrapping over the top */}
      <g>
        <path d="M478,1052 C470,1036 452,1030 440,1034 C428,1040 432,1056 446,1060 Z" fill={BSK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[0, 1, 2, 3].map((k) => { const x0 = 444 + k * 11, lift = 18 * g; return <path key={k} d={`M${x0},${1040 - 4} q${-2},${-lift - 6} ${6},${-lift - 10} q8,${2} 6,${lift + 8}`} fill={BSK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />; })}
        <path d="M454,1056 q-10,-2 -14,-10" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* his other hand holding the creased photo beside the real face */}
      <g transform={`translate(${(1 - ph) * 520} ${(1 - ph) * 60})`} opacity={ph}>
        <path d="M1120,720 L840,780 L860,850 L1120,830 Z" fill={SLV} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M850,780 C800,770 760,790 752,820 C746,846 780,860 820,856 L860,850 Z" fill={SK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <Ultrasound x={668} y={806} r={-6} s={6.2} worn />
        <path d="M766,800 C742,792 720,796 712,810 C708,826 732,830 760,826" fill={SK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <rect width={W} height={H} fill="url(#cfwarm)" />
      <Light id="cfl" x={600} y={900} rx={760} ry={760} c="#fff0d0" o={0.1} />
      <HallLight11 /></g>
  );
};
export const D11E_NAMES = ["Hallway (empty)", "7 months later: cast in place", "Closing frame: photo + finger"];
export const Day11End: React.FC<{ i: number }> = ({ i }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><Board i={i} /></svg></AbsoluteFill>;
