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
import { walk } from "./people";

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
/** The baby (owner 2026-12-25, concept B): held UPRIGHT against her chest, cheek on her, a plain face like the cast
 *  (a round head and one closed-eye line, nothing else) in a small soft pale-yellow blanket. Origin = the middle of the
 *  bundle; it faces LEFT (into her). ~64 x 110 at s 1 (a newborn ~50 cm, legs tucked). f = frames (slow breathing). */
export const BabyUp: React.FC<{ x?: number; y?: number; s?: number; r?: number; f?: number; line?: number }> = ({ x = 0, y = 0, s = 1, r = 0, f = 0, line = 4 }) => {
  const br = 1 + 0.025 * Math.sin(f * 0.1), w = line / s;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {/* the blanket: a small rounded bundle, a soft hood edge round the neck */}
      <g transform={`translate(0 10) scale(${br} 1) translate(0 -10)`}>
        <path d="M-26,-30 C-34,-6 -32,30 -16,46 C0,58 22,56 30,40 C38,20 34,-14 22,-30 C10,-40 -14,-40 -26,-30 Z" fill="#f4e8bf" stroke={INK} strokeWidth={w} strokeLinejoin="round" />
        <path d="M-20,-28 C-6,-18 12,-18 24,-28" fill="none" stroke="#e3d29f" strokeWidth={w * 1.6} strokeLinecap="round" />
        <path d="M4,-14 C14,6 16,26 8,44" fill="none" stroke="#e3d29f" strokeWidth={w} strokeLinecap="round" />
      </g>
      {/* the head, resting on her: plain like the cast */}
      <circle cx={-4} cy={-52} r={24} fill="#ffffff" stroke={INK} strokeWidth={w} />
      <path d="M-20,-52 q4,3.5 8,0" fill="none" stroke={INK} strokeWidth={w * 0.8} strokeLinecap="round" />
    </g>
  );
};
/** the baby held upright to her chest (in the Stick frame of the one holding it): its cheek just under her chin */
export const Cradled: React.FC<{ f: number }> = ({ f }) => <BabyUp x={56} y={-334} s={1} r={-10} f={f} line={4.5} />;
export const CRADLE_F: Arm = [[46, -262], [92, -292]], CRADLE_B: Arm = [[34, -306], [82, -350]];   // both arms wrapped round it: one across the bundle, one on its back
/** her snuggle (owner 2026-12-25): leaning in, head tilted down, her cheek resting on top of the baby's head, eyes closed */
export const SNUG = { lean: 8, tilt: 20, eye: "shut" as const, smile: 0.55 };

/* ---------------- board: 0 the empty hallway, 1 the cast in place, 2 the closing frame (photo + finger) ---------------- */
const Board: React.FC<{ i: number }> = ({ i }) => {
  const f = 30;
  if (i === 0) return <g><SetHallway11 f={f} /><Bench11 x={720} y={HALL_F + 10} /><HallLight11 /></g>;
  if (i === 1) return (
    <g><SetHallway11 f={f} doorOpen={0.6} />
      <Bench11 x={790} y={HALL_F + 10} />
      <LitE id="b1h"><Hero7 x={700} y={HALL_F + 10} legs="sit" lean={6} eye="soft" brow={1} armF={[[54, -300], [96, -248]]} armB={[[30, -300], [60, -250]]} holdF={<Cane x={96} y={-248} len={140} />} /></LitE>
      <Wheelchair11 x={330} y={HALL_F + 30} part="frame" />
      <LitE id="b1w"><Wife11 x={seatIn(330, HALL_F + 30)[0]} y={seatIn(330, HALL_F + 30)[1]} legs="sit" lean={SNUG.lean} tilt={SNUG.tilt} eye={SNUG.eye} smile={SNUG.smile} armF={CRADLE_F} armB={CRADLE_B} holdF={<Cradled f={f} />} /></LitE>
      <Wheelchair11 x={330} y={HALL_F + 30} part="wheel" />
      <LitE id="b1n"><Nurse11 x={140} y={HALL_F + 40} lean={8} armF={[[60, -330], [210 - 140 + 4, -296]]} armB={[[40, -330], [200 - 140, -300]]} /></LitE>
      <text x={540} y={260} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={58} fill="#ffffff" stroke={INK} strokeWidth={8} paintOrder="stroke">7 months later</text>
      <HallLight11 /></g>
  );
  if (i === 3) return <g transform="translate(540 960) scale(2.6) translate(-400 -1260)"><FamilyWide f={f} /></g>;
  // the last shot (owner: "family wide"): the three of them in the window light; he stands by her chair, his hand on her shoulder
  return <FamilyWide f={f} />;
};
export const FamilyWide: React.FC<{ f: number }> = ({ f }) => {
  const CX = 470, CY = HALL_F + 30, [wx, wy] = seatIn(CX, CY);
  return (
    <g><SetHallway11 f={f} />
      <Light id="fwl" x={640} y={1100} rx={760} ry={760} c="#fff0d0" o={0.2} />
      {/* him: standing behind her chair, facing her, a hand on her shoulder, the cane in the other */}
      <ellipse cx={CX - 250} cy={HALL_F + 26} rx={80} ry={10} fill="#000" opacity={0.2} />
      <LitE id="fwh"><Hero7 x={CX - 250} y={HALL_F + 22} lean={12} tilt={14} smile={0.7} eye="soft"
        armF={[[118, -352], [224, -306]]} armB={[[40, -320], [56, -250]]} holdB={<Cane x={56} y={-250} len={244} />} /></LitE>
      <Wheelchair11 x={CX} y={CY} part="frame" />
      <LitE id="fww"><Wife11 x={wx} y={wy} legs="sit" lean={SNUG.lean} tilt={SNUG.tilt} eye={SNUG.eye} smile={SNUG.smile} armF={CRADLE_F} armB={CRADLE_B} holdF={<Cradled f={f} />} /></LitE>
      <Wheelchair11 x={CX} y={CY} part="wheel" />
      <HallLight11 /></g>
  );
};

/* ================= 7 · the ending, motion (owner 2026-12-25). White from the fake death fades into the hallway, "7 months
   later". He waits on the bench, head down. The doors swing open and the nurse wheels her out, the baby snug on her chest.
   He looks up and freezes; a tear; a slow smile. He rises with the cane and limps to them; she looks up and smiles. He
   limps round behind her chair and lays a hand on her shoulder; she snuggles the baby again. Hold, fade to black. ======= */
type LegSetE = { F: [P, P]; B: [P, P]; off: number };
const c01e = (v: number) => Math.max(0, Math.min(1, v)), seg = (t: number, a: number, b: number) => c01e((t - a) / (b - a));
const sm = (v: number) => { const k = c01e(v); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lpE = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const llE = (a: LegSetE, b: LegSetE, k: number): LegSetE => ({ F: [lpE(a.F[0], b.F[0], k), lpE(a.F[1], b.F[1], k)], B: [lpE(a.B[0], b.B[0], k), lpE(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
const laE = (a: Arm, b: Arm, k: number): Arm => [lpE(a[0], b[0], k), lpE(a[1], b[1], k)];
const SITL: LegSetE = { B: [[98, -214], [96, -105]], F: [[106, -214], [112, -105]], off: 105 };
const STANDL: LegSetE = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const STRIDE_PX = 215;   // walk(ph, 0.6): ground covered per cycle
export const EndingShot: React.FC<{ f: number }> = ({ f }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><EndingG f={f} /></svg></AbsoluteFill>;
const EndingG: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, F0 = HALL_F;
  const CX0 = 330, CXE = 470, CY = F0 + 30;   // starts in the doorway
  // the chair: through the doors (1.7) to its stop (4.2)
  const appear = sm(seg(t, 1.55, 1.95)), cK = sm(seg(t, 1.7, 4.2)), CX = lerp(CX0, CXE, cK), roll = CX - CX0;
  const [wx, wy] = seatIn(CX, CY);
  const door = sm(seg(t, 1.3, 1.9)) * (1 - sm(seg(t, 6.2, 7.0)));
  // the nurse: pushes, lets go (4.3), turns back through the doors and is gone by 6.0
  const nPush = t < 4.3, nx = nPush ? CX - 190 : lerp(CXE - 190, 230, sm(seg(t, 4.5, 5.9))), nOp = (1 - seg(t, 5.4, 6.0)) * appear;
  const nW = walk((nPush ? roll : 270 + (CXE - 190 - nx)) / STRIDE_PX * Math.PI * 2, 0.6);
  const nWalking = (t > 1.7 && t < 4.2) || (t > 4.5 && t < 5.9);
  // her: snug (head down) -> looks up at him (5.2) -> snug again as his hand lands (11.0)
  const up = sm(seg(t, 5.2, 5.8)) * (1 - sm(seg(t, 11.0, 11.8)));
  // him: on the bench facing the doors, head down -> looks up (2.6) -> tear -> smile -> rises (4.4-5.4) -> limps to her (5.6-6.4)
  //      -> holds her look -> limps round behind the chair (7.6-10.6) -> turns, hand on her shoulder (10.8-11.4)
  const BX = 760, rise = sm(seg(t, 4.4, 5.4));
  const X1 = 690, X2 = 640, X3 = 220;
  const w1 = seg(t, 5.6, 6.4), w2 = seg(t, 7.6, 10.6);
  const hx = t < 4.4 ? BX : t < 5.6 ? lerp(BX, X1, rise) : t < 7.6 ? lerp(X1, X2, sm(w1)) : lerp(X2, X3, w2);
  const walking = (t > 5.6 && t < 6.4) || (t > 7.6 && t < 10.6);
  const dist = t < 7.6 ? (X1 - hx) : (X1 - X2) + (X2 - hx);
  const phB = (dist / STRIDE_PX) * Math.PI * 2, ph = phB + 0.35 * Math.sin(phB);            // uneven: the limp
  const hW = walk(ph, 0.6), bob = walking ? 8 * Math.abs(Math.sin(ph)) : 0;
  const lane = -18 * sm(seg(t, 7.6, 8.4)) * (1 - 0) ;                                         // passes behind her chair
  const hy = (t < 4.4 ? F0 + 10 : lerp(F0 + 10, F0 + 22, rise)) + lane + bob;
  const flip = t < 10.6;
  const legs: LegSetE = t < 4.4 ? SITL : t < 5.6 ? llE(SITL, STANDL, rise) : walking ? llE(STANDL, hW.legs as LegSetE, sm(seg(t, 5.6, 5.8)) * (t > 6.2 && t < 7.6 ? 1 - seg(t, 6.2, 6.4) : 1) * (t > 10.4 ? 1 - seg(t, 10.4, 10.6) : 1)) : STANDL;
  const look = sm(seg(t, 2.6, 3.0));
  const tilt = lerp(16, -2, look) + (t > 7.6 ? 6 : 0) * (1 - seg(t, 10.6, 11)) + 10 * sm(seg(t, 10.8, 11.6));
  const tear = seg(t, 2.95, 4.6), smile = 0.85 * sm(seg(t, 3.4, 4.6));
  const sitArm: Arm = [[54, -300], [96, -248]], caneHold = <Cane x={0} y={0} len={1} />;
  void caneHold;
  const handOn = sm(seg(t, 10.8, 11.4));
  const armF: Arm = t < 4.4 ? sitArm : walking ? hW.armF : t < 10.6 ? laE(sitArm, [[30, -300], [60, -250]], rise) : laE([[30, -300], [60, -250]], [[118, -352], [224, -306]], handOn);
  const caneArm: Arm = t < 10.6 ? armF : [[40, -320], [56, -250]];
  const caneTo = caneArm[1];
  const caneLen = t < 4.4 ? 140 : lerp(140, 244, rise);
  const heroArms = t < 10.6 ? { armF, armB: walking ? hW.armB : ([[ -6, -290], [-4, -212]] as Arm), holdF: <Cane x={caneTo[0]} y={caneTo[1]} len={Math.max(100, -(caneTo[1] + legs.off) - 2)} /> }
    : { armF, armB: caneArm, holdB: <Cane x={caneTo[0]} y={caneTo[1]} len={-caneTo[1] - 6} /> };
  void caneLen;
  // camera: a very slow push across the whole shot
  const push = 1 + 0.07 * sm(seg(t, 0, 14)), PX = 470, PY = 1260;
  const white = 1 - sm(seg(t, 0, 1.1)), black = sm(seg(t, 13.0, 14.4));
  const cap = sm(seg(t, 0.7, 1.3)) * (1 - sm(seg(t, 3.4, 4.0)));
  const wvk = { willChange: "transform" } as const;
  const him = (
    <g key="him"><ellipse cx={hx - (flip ? 20 : -20)} cy={F0 + 26 + lane} rx={70} ry={9} fill="#000" opacity={0.18} />
      <LitE id="enh"><g style={wvk}><Hero7 x={hx} y={hy} flip={flip} lean={t < 4.4 ? 6 : walking ? 6 : lerp(6, 12, handOn)} tilt={tilt} legsCustom={legs as never}
        eye={look < 0.5 ? "down" : "soft"} brow={t < 7 ? 1 : 0} tear={tear > 0 && tear < 1 ? tear : undefined} smile={smile} {...heroArms} /></g></LitE></g>
  );
  return (
    <g transform={`translate(${PX} ${PY}) scale(${push}) translate(${-PX} ${-PY})`} style={wvk}>
      <SetHallway11 f={f} doorOpen={door} />
      {t < 4.4 && <Bench11 x={790} y={F0 + 10} />}
      {t >= 4.4 && <Bench11 x={790} y={F0 + 10} />}
      {/* the nurse (behind the chair) */}
      {nOp > 0 && <g opacity={nOp}><LitE id="enn"><Nurse11 x={nx} y={F0 + 40} flip={!nPush} lean={nPush ? 8 : 2} legsCustom={(nWalking ? nW.legs : STANDL) as never}
        armF={nPush ? [[60, -330], [74, -296]] : nW.armF} armB={nPush ? [[40, -330], [60, -300]] : nW.armB} /></LitE></g>}
      {/* him: behind the chair once he walks round it */}
      {t >= 7.6 && him}
      <g opacity={appear}><Wheelchair11 x={CX} y={CY} roll={roll} part="frame" />
      <LitE id="enw"><Wife11 x={wx} y={wy} legs="sit" lean={lerp(SNUG.lean, -2, up)} tilt={lerp(SNUG.tilt, -6, up)} eye={up > 0.5 ? "open" : SNUG.eye} smile={lerp(SNUG.smile, 0.9, up)}
        armF={CRADLE_F} armB={CRADLE_B} holdF={<Cradled f={f} />} /></LitE>
      <Wheelchair11 x={CX} y={CY} roll={roll} part="wheel" /></g>
      {t < 7.6 && him}
      <HallLight11 />
      {cap > 0 && <text x={540} y={300} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={58} fill="#ffffff" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={cap}>7 months later</text>}
      {white > 0 && <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#ffffff" opacity={white} />}
      {black > 0 && <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#000000" opacity={black} />}
    </g>
  );
};

export const D11E_NAMES = ["Hallway (empty)", "7 months later: cast in place", "Last shot: the family, wide"];
export const Day11End: React.FC<{ i: number }> = ({ i }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><Board i={i} /></svg></AbsoluteFill>;
