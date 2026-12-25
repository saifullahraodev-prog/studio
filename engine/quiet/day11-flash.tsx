// Day 11 ("COME HOME") the letter flashback (owner 2026-12-25: "when he reads the letter the ehh starts, a little flashback"):
// SHE WRITES THE LETTER. Their kitchen at home, warm morning light, side-on: she sits at the table, smiles at the ultrasound
// photo, writes the line, kisses the envelope. Then a match-cut back to his hands holding that same letter in the pit.
// The flashback look = warm, soft, a pale dreamy edge (the only warm colour before the hospital). Scale as the rest of Day 11.
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H } from "./kit";
import { Light } from "./day01-sets";
import { Stick } from "./day01-cast";
import { OnHead } from "./day08-cast";
import { Lit10 } from "./day10-keys";
import { HAIR_LONG } from "./day05-cast";
import { Envelope, Letter, Ultrasound } from "./day11-props";

type P = [number, number]; type Arm = [P, P]; type Look = React.ComponentProps<typeof Stick>["look"];
const INK = "#121416";
const ink = (w = 5) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const KIT_F = 1480;
const WARM = { rim: "#ffd59a", shade: "#6a5a50" };
export const LitK: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => <Lit10 id={id} dir={[1, -0.5]} {...WARM} u={1}>{children}</Lit10>;
export const WIFE_HOME: Look = { skin: "#e4e2df", hair: "#5a4a3e", style: "short", top: "#e8d6bf", bottom: "#8d8178", shoe: "#6c625c" };   // a soft cream jumper

/* ---------------- the kitchen, morning ---------------- */
const WX = 640, WY = 520, WWd = 330, WH = 420;           // the window (behind the table, right)
export const SetKitchen11: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "kf" }) => {
  const F = KIT_F;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c7ae" /><stop offset="0.7" stopColor="#cdb89c" /><stop offset="1" stopColor="#bfa98c" /></linearGradient>
        <linearGradient id={`${id}fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9b8068" /><stop offset="1" stopColor="#7a6250" /></linearGradient>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3dc" /><stop offset="1" stopColor="#ffd9a0" /></linearGradient>
        <linearGradient id={`${id}sh`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2d0" stopOpacity="0.55" /><stop offset="1" stopColor="#fff2d0" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* wainscot + a shelf with jars on the left */}
      <rect y={F - 330} width={W} height={330} fill="#b59e82" /><rect y={F - 338} width={W} height={14} fill="#a08a70" {...ink(3)} />
      <rect x={60} y={700} width={360} height={18} rx={4} fill="#8a6d55" {...ink(4)} />
      {[90, 160, 230, 310].map((x, k) => <rect key={k} x={x} y={700 - 70 - (k % 2) * 20} width={50} height={70 + (k % 2) * 20} rx={10} fill={["#d8cbb5", "#c2b49c", "#e0d4bf", "#bfae94"][k]} {...ink(3)} />)}
      <path d="M350,700 C346,660 360,630 372,612 M372,700 C376,650 400,640 410,620" stroke="#6f8a5a" strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* the window: morning sky, a soft tree, curtains */}
      <rect x={WX} y={WY} width={WWd} height={WH} fill={`url(#${id}sky)`} />
      <ellipse cx={WX + 230} cy={WY + WH - 40} rx={170} ry={120} fill="#c9d4a6" opacity={0.7} />
      <circle cx={WX + 90} cy={WY + 110} r={46} fill="#fffaf0" opacity={0.85} />
      <rect x={WX} y={WY} width={WWd} height={WH} fill="none" stroke="#f3ead8" strokeWidth={16} /><rect x={WX} y={WY} width={WWd} height={WH} fill="none" {...ink(4)} />
      <line x1={WX + WWd / 2} y1={WY} x2={WX + WWd / 2} y2={WY + WH} stroke="#f3ead8" strokeWidth={10} /><line x1={WX} y1={WY + WH / 2} x2={WX + WWd} y2={WY + WH / 2} stroke="#f3ead8" strokeWidth={10} />
      <rect x={WX - 30} y={WY + WH} width={WWd + 60} height={22} rx={4} fill="#efe4cf" {...ink(4)} />
      <path d={`M${WX - 70},${WY - 30} Q${WX - 30},${WY + 200} ${WX - 60},${WY + WH + 10} L${WX - 10},${WY + WH + 10} Q${WX + 10},${WY + 200} ${WX - 10},${WY - 30} Z`} fill="#e7b9a3" {...ink(4)} />
      <path d={`M${WX + WWd + 70},${WY - 30} Q${WX + WWd + 30},${WY + 200} ${WX + WWd + 60},${WY + WH + 10} L${WX + WWd + 10},${WY + WH + 10} Q${WX + WWd - 10},${WY + 200} ${WX + WWd + 10},${WY - 30} Z`} fill="#e7b9a3" {...ink(4)} />
      <rect x={WX - 100} y={WY - 44} width={WWd + 200} height={14} rx={7} fill="#8a6d55" {...ink(3)} />
      {/* a pendant lamp over the table */}
      <line x1={560} y1={0} x2={560} y2={560} stroke="#3a3330" strokeWidth={4} />
      <path d="M500,600 Q500,556 560,552 Q620,556 620,600 Z" fill="#7d6a5c" {...ink(4)} />
      {/* the floor */}
      <rect y={F} width={W} height={H - F} fill={`url(#${id}fl)`} />
      {Array.from({ length: 7 }).map((_, k) => <line key={k} x1={-40 + k * 190} y1={F} x2={-260 + k * 260} y2={H} stroke="#6c5646" strokeWidth={3} opacity={0.5} />)}
      {/* the morning sun: a shaft from the window across the table to the floor */}
      <path d={`M${WX},${WY} L${WX + WWd},${WY} L${WX + 120},${F + 300} L${WX - 520},${F + 300} Z`} fill={`url(#${id}sh)`} opacity={0.7} />
      {Array.from({ length: 14 }).map((_, k) => <circle key={k} cx={WX - 300 + ((k * 137 + f * 0.6) % 520)} cy={WY + 200 + ((k * 211 + f * 0.4) % 700)} r={2.4} fill="#fff6e0" opacity={0.6} />)}
    </g>
  );
};
export const Table11: React.FC<{ x: number }> = ({ x }) => {
  const F = KIT_F, top = F - 212;
  return (
    <g>
      <rect x={x - 230} y={top} width={460} height={26} rx={5} fill="#9a7658" {...ink(5)} />
      <rect x={x - 200} y={top + 26} width={22} height={186} fill="#7e5f47" {...ink(4)} /><rect x={x + 178} y={top + 26} width={22} height={186} fill="#7e5f47" {...ink(4)} />
      {/* a mug of tea, steaming */}
      <g transform={`translate(${x + 150} ${top})`}><rect x={-26} y={-58} width={52} height={58} rx={8} fill="#f2ece2" {...ink(4)} /><path d="M26,-46 q22,4 0,30" fill="none" {...ink(4)} />
        <path d="M-8,-70 q-10,-22 4,-40 M10,-72 q-8,-18 4,-34" stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" /></g>
    </g>
  );
};
export const Chair11: React.FC<{ x: number; front?: boolean }> = ({ x, front }) => {
  const F = KIT_F, seat = F - 112;
  return front
    ? <g><rect x={x - 70} y={seat} width={150} height={18} rx={4} fill="#8a6a50" {...ink(4)} /><rect x={x + 60} y={seat + 18} width={14} height={94} fill="#74583f" {...ink(3)} /></g>
    : <g><rect x={x - 76} y={seat - 250} width={16} height={250 + 112} rx={4} fill="#74583f" {...ink(4)} /><rect x={x - 70} y={seat - 240} width={14} height={60} rx={3} fill="#8a6a50" {...ink(3)} />
      <rect x={x - 62} y={seat + 18} width={14} height={94} fill="#74583f" {...ink(3)} /></g>;
};
const Pen: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = -40 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-4} y={-58} width={8} height={58} rx={3} fill="#2f3a52" {...ink(2.4)} /><path d="M-4,0 L0,10 L4,0 Z" fill="#c9cdd2" {...ink(2)} /></g>
);
const Smile: React.FC<{ k: number }> = ({ k }) => <path d={`M24,-420 Q33,${-420 + 8 * k} 42,-421`} stroke={INK} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
const Blush: React.FC<{ o: number }> = ({ o }) => <ellipse cx={30} cy={-428} rx={10} ry={6} fill="#f0a8a0" opacity={o} />;
export const WifeHome: React.FC<Omit<React.ComponentProps<typeof Stick>, "look"> & { smile?: number; blush?: number }> = ({ smile = 0.7, blush = 0.35, ...p }) => (
  <g><Stick {...p} look={WIFE_HOME} hairD={HAIR_LONG} />
    <OnHead x={p.x} y={p.y} s={p.s} flip={p.flip} lean={p.lean} tilt={p.tilt} off={p.legs === "sit" ? 105 : 0}><Blush o={blush} /><Smile k={smile} /></OnHead></g>
);
/** the dreamy edge: warm wash + a soft pale vignette, so the cut reads as a memory */
export const FlashLook: React.FC<{ id?: string; o?: number }> = ({ id = "fl", o = 1 }) => (
  <g opacity={o}>
    <defs><radialGradient id={`${id}v`} cx="0.5" cy="0.52" r="0.72"><stop offset="0.55" stopColor="#fff6e6" stopOpacity="0" /><stop offset="1" stopColor="#fff6e6" stopOpacity="0.85" /></radialGradient></defs>
    <rect width={W} height={H} fill="#ffb060" opacity={0.10} style={{ mixBlendMode: "soft-light" }} />
    <rect width={W} height={H} fill={`url(#${id}v)`} />
  </g>
);

/* ---------------- the three beats (stills for approval) ---------------- */
const SX = 330, TX = 640;                                 // her chair, the table
const HOLD_PH: Arm = [[46, -300], [70, -388]], HOLD_PHB: Arm = [[40, -296], [58, -380]];           // the photo up in front of her face
const WRITE_F: Arm = [[70, -300], [138, -318]], WRITE_B: Arm = [[60, -290], [104, -320]];           // pen on the paper / hand flat on it
const KISS_F: Arm = [[40, -300], [52, -414]], KISS_B: Arm = [[34, -296], [44, -404]];               // the envelope to her lips
export const FlashBeat: React.FC<{ b: number; f?: number }> = ({ b, f = 30 }) => {
  const F = KIT_F, top = F - 212, x = SX + 40;
  const bodyW = (v: P): P => [x + v[0], F + v[1] + 105];      // seated body frame -> world (no lean)
  const arms = b === 0 ? [HOLD_PH, HOLD_PHB] : b === 1 ? [WRITE_F, WRITE_B] : [KISS_F, KISS_B];
  const ph = bodyW([64, -392]), cx = x + 150, cy = F - 300;
  return (
    <g><g transform={`translate(540 980) scale(2.3) translate(${-cx} ${-cy})`}>
      <SetKitchen11 f={f} />
      <Light id="fkl" x={WX + 120} y={top - 120} rx={720} ry={520} c="#ffcf8a" o={0.45} />
      <ellipse cx={TX} cy={F + 6} rx={300} ry={22} fill="#3a2c22" opacity={0.25} />
      <Chair11 x={SX} />
      <Table11 x={TX} />
      {/* on the table: the letter pad, the envelope, the photo (when she is not holding them) */}
      {/* lying flat on the table top: the letter pad (under her pen), the envelope, the photo propped on the mug */}
      {b !== 2 && <path d={`M${TX - 200},${top + 1} L${TX - 50},${top + 1} L${TX - 64},${top - 9} L${TX - 186},${top - 9} Z`} fill="#f7f3ea" {...ink(3)} />}
      {b !== 2 && <path d={`M${TX - 20},${top + 1} L${TX + 90},${top + 1} L${TX + 80},${top - 7} L${TX - 12},${top - 7} Z`} fill="#efe6d4" {...ink(3)} />}
      {b === 1 && <g transform={`translate(${TX + 122} ${top - 30}) rotate(-12)`}><Ultrasound x={0} y={-18} s={0.55} /></g>}
      <LitK id="fkw"><WifeHome x={x} y={F} legs="sit" lean={b === 1 ? 14 : b === 2 ? -4 : 2} tilt={b === 1 ? 18 : b === 2 ? 10 : -6}
        eye={b === 2 ? "shut" : b === 1 ? "down" : "soft"} smile={b === 2 ? 0.5 : 0.85} blush={b === 2 ? 0.5 : 0.35}
        armF={arms[0]} armB={arms[1]}
        holdF={b === 0 ? <Ultrasound x={74} y={-404} s={2.1} r={-6} /> : b === 1 ? <Pen x={138} y={-318} /> : <Envelope x={48} y={-414} s={1.0} r={-8} open={0} peek={false} />} /></LitK>
      <Chair11 x={SX} front />
    </g><FlashLook />{void ph}</g>
  );
};
/** board: 0-2 the three beats, 3 the close insert of the line being written */
export const Day11Flash: React.FC<{ i?: number }> = ({ i = 0 }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {i <= 2 ? <FlashBeat b={i} /> : <g>
        <rect width={W} height={H} fill="#9a7658" />{Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M0,${200 + k * 210} Q540,${170 + k * 210} 1080,${215 + k * 210}`} stroke="#86664c" strokeWidth={5} fill="none" opacity={0.6} />)}
        <g transform="translate(540 900) scale(9)"><Letter x={0} y={0} s={1} r={-4} line={0.85} /><Pen x={13} y={-8} r={38} /></g>
        <Light id="fkc" x={760} y={600} rx={900} ry={700} c="#ffcf8a" o={0.35} />
        <FlashLook id="flc" />
      </g>}
    </svg>
  </AbsoluteFill>
);

/* ---------------- the flashback in motion (3.6 s, cut into part 1 as he opens the letter) ----------------
   0-1.0 she smiles at the photo · 1.0-2.0 she writes · 2.0-2.75 she kisses the envelope ·
   2.75-3.6 close: the line writes on, left to right ... "dad." -> match-cut to his hands holding it */
const lerp2 = (a: number, b: number, u: number) => a + (b - a) * u;
const c01f = (v: number) => Math.max(0, Math.min(1, v));
const segf = (t: number, a: number, b: number) => c01f((t - a) / (b - a));
const smf = (u: number) => u * u * (3 - 2 * u);
const lpf = (a: P, b: P, u: number): P => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const laf = (a: Arm, b: Arm, u: number): Arm => [lpf(a[0], b[0], u), lpf(a[1], b[1], u)];
/** seated Stick frame <-> world: upper body leans about (0,-214), the figure drops 105 for "sit" */
const rotA = (p: P, deg: number, c: P): P => { const a = (deg * Math.PI) / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)]; };
const toWorldS = (p: P, x: number, y: number, lean: number): P => { const q = rotA(p, lean, [0, -214]); return [x + q[0], y + q[1] + 105]; };
const toBodyS = (w: P, x: number, y: number, lean: number): P => rotA([w[0] - x, w[1] - y - 105], -lean, [0, -214]);
export const FLASH_S = 5.4;   // v2 (owner: too fast to read): photo 1.4 · write 1.4 · kiss 1.0 · the line 1.6
export const FlashShot: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, F = KIT_F, top = F - 212, x = SX + 40;
  if (t >= 3.8) {                                         // the insert
    const u = smf(segf(t, 3.85, 4.85)), rv = -19 + 45 * (0.3 + 0.7 * u);
    return (
      <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <rect width={W} height={H} fill="#9a7658" />{Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M0,${200 + k * 210} Q540,${170 + k * 210} 1080,${215 + k * 210}`} stroke="#86664c" strokeWidth={5} fill="none" opacity={0.6} />)}
        <g transform={`translate(540 900) scale(${9 + 0.6 * segf(t, 3.8, 5.4)}) rotate(-4)`}>
          <defs><clipPath id="flrv"><rect x={-24} y={-6} width={rv + 24} height={11} /></clipPath></defs>
          <Letter x={0} y={0} s={1} line={0} />
          <g clipPath="url(#flrv)"><Letter x={0} y={0} s={1} line={1} /></g>
          <Pen x={rv + 9 * smf(segf(t, 4.85, 5.15))} y={-1 + (t < 4.85 ? 0.8 * Math.sin(t * 40) : -9 * smf(segf(t, 4.85, 5.15)))} r={38} />
        </g>
        <Light id="fkc" x={760} y={600} rx={900} ry={700} c="#ffcf8a" o={0.35} />
        <FlashLook id="flc" /><rect width={W} height={H} fill="#fff8ec" opacity={1 - segf(t, 3.8, 3.95)} />
      </svg></AbsoluteFill>
    );
  }
  const kA = smf(segf(t, 1.25, 1.6)), kB = smf(segf(t, 2.7, 3.0));
  const write = t >= 1.6 && t < 2.7 ? Math.sin(t * 22) * 5 : 0;
  const lean = 2 + 12 * kA - 16 * kB, tilt = -6 + 24 * kA - 8 * kB + 2 * Math.sin(t * 2);
  // writing (owner: "the wife writing is off"): both hands ON the paper on the table top, solved in the world
  const shW = toWorldS([0, -368], x, F, lean), penW: P = [TX - 118 + write * 0.6, top - 5], padW: P = [TX - 178, top - 7];
  const elbF: P = [lerp2(shW[0], penW[0], 0.5) - 10, Math.max(shW[1], penW[1]) + 34], elbB: P = [lerp2(shW[0], padW[0], 0.5) - 16, Math.max(shW[1], padW[1]) + 30];
  const WR_F: Arm = [toBodyS(elbF, x, F, lean), toBodyS(penW, x, F, lean)], WR_B: Arm = [toBodyS(elbB, x, F, lean), toBodyS(padW, x, F, lean)];
  const armF: Arm = laf(laf(HOLD_PH, WR_F, kA), KISS_F, kB), armB: Arm = laf(laf(HOLD_PHB, WR_B, kA), KISS_B, kB);
  const aF: Arm = armF;
  const holdF = t < 1.4 ? <Ultrasound x={74} y={-404} s={2.1} r={-6} /> : t < 2.8 ? <Pen x={aF[1][0] + 4} y={aF[1][1] + 4} r={-50 - lean} /> : <Envelope x={armF[1][0] - 4} y={armF[1][1]} s={1.0} r={-8} open={0} peek={false} />;
  const cx = x + 150 + 20 * smf(segf(t, 0, 3.8)), cy = F - 300 - 30 * smf(segf(t, 2.7, 3.8)), cs = 2.3 + 0.25 * smf(segf(t, 0, 3.8));
  const fromWhite = 1 - segf(t, 0, 0.45);
  return (
    <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <g transform={`translate(540 980) scale(${cs}) translate(${-cx} ${-cy})`}>
        <SetKitchen11 f={f} />
        <Light id="fkl" x={WX + 120} y={top - 120} rx={720} ry={520} c="#ffcf8a" o={0.45} />
        <ellipse cx={TX} cy={F + 6} rx={300} ry={22} fill="#3a2c22" opacity={0.25} />
        <Chair11 x={SX} /><Table11 x={TX} />
        {t < 2.8 && <path d={`M${TX - 215},${top + 1} L${TX - 75},${top + 1} L${TX - 89},${top - 9} L${TX - 201},${top - 9} Z`} fill="#f7f3ea" {...ink(3)} />}
        {t < 2.7 && <path d={`M${TX - 20},${top + 1} L${TX + 90},${top + 1} L${TX + 80},${top - 7} L${TX - 12},${top - 7} Z`} fill="#efe6d4" {...ink(3)} />}
        {t >= 1.4 && <g transform={`translate(${TX + 122} ${top - 30}) rotate(-12)`}><Ultrasound x={0} y={-18} s={0.55} /></g>}
        <LitK id="fkw"><WifeHome x={x} y={F} legs="sit" lean={lean} tilt={tilt}
          eye={t >= 3.0 ? "shut" : t >= 1.5 ? "down" : "soft"} smile={t < 0.8 ? 0.45 + segf(t, 0.2, 0.8) * 0.4 : t >= 3.0 ? 0.5 : 0.85} blush={t >= 3.0 ? 0.5 : 0.25 + 0.15 * segf(t, 0.2, 0.8)}
          armF={aF} armB={armB} holdF={holdF} /></LitK>
        <Chair11 x={SX} front />
      </g>
      <FlashLook /><rect width={W} height={H} fill="#fff8ec" opacity={fromWhite} />
    </svg></AbsoluteFill>
  );
};
