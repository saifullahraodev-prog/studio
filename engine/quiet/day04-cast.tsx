// Day 4 ("FAST") cast on Day 1's Stick figure.
// The runner = white hero, BLUE shoes (the only colour on him), in five builds from heavy (DAY 1) to lean (DAY 1,095).
// Everyone else is gray: the two spectators (the hook), crowd extras, a volunteer, kids on bikes, club runners.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Look, walk } from "./people";
import { Stick } from "./day01-cast";
import { BLUE } from "./day04-sets";
import { KidBike, Pant } from "./day04-props";

type Pt = [number, number];
type Arm = [Pt, Pt];
export const RUNNER: Look = { skin: "#ffffff", hair: "#8c939a", style: "short", top: "#ffffff", bottom: "#e4e7ea", shoe: BLUE };
export const RUNNER_SWEATS: Look = { ...RUNNER, bottom: "#cfd3d7" };
export const SPEC_A: Look = { skin: "#b8bdc2", hair: "#3a3f45", style: "short", top: "#6b7178", bottom: "#4a4f55", shoe: "#8d939a" };
export const SPEC_B: Look = { skin: "#a9aeb3", hair: "#5c6268", style: "messy", top: "#4f565d", bottom: "#3a3f45", shoe: "#7a8086" };
export const VOLUNTEER: Look = { skin: "#9aa0a6", hair: "#4a4f55", style: "short", top: "#7d858c", bottom: "#3f454b", shoe: "#6b7178" };
export const KID: Look = { skin: "#b0b5ba", hair: "#3a3f45", style: "messy", top: "#6b7178", bottom: "#4a4f55", shoe: "#7a8086" };
export const KID2: Look = { skin: "#a3a9ae", hair: "#5c6268", style: "short", top: "#5c6268", bottom: "#3f454b", shoe: "#6b7178" };
export const CLUB: Look[] = [
  { skin: "#a3a9ae", hair: "#4a4f55", style: "short", top: "#6b7178", bottom: "#3f454b", shoe: "#7a8086" },
  { skin: "#9aa0a6", hair: "#6b7178", style: "messy", top: "#5c6268", bottom: "#33383d", shoe: "#6b7178" },
];
export const CROWD: Look[] = [
  { skin: "#9aa0a6", hair: "#4a4f55", style: "short", top: "#5c6268", bottom: "#3f454b", shoe: "#6b7178" },
  { skin: "#a3a9ae", hair: "#6b7178", style: "messy", top: "#6b7178", bottom: "#4a4f55", shoe: "#7a8086" },
  { skin: "#8f969c", hair: "#3a3f45", style: "short", top: "#4a5057", bottom: "#33383d", shoe: "#5c6268" },
];
/** Volunteer vest (light gray, STAFF) drawn over the torso. Pass as holdB-free overlay via `holdF`? No: draw it in the scene behind the front arm. */
/** The five builds across the montage: belly + clothes per stage. */
export type Build = { belly: number; shorts: boolean; tee: boolean; look: Look };
export const BUILDS: Build[] = [
  { belly: 1.0, shorts: false, tee: true, look: RUNNER_SWEATS },    // DAY 1-34
  { belly: 0.75, shorts: false, tee: true, look: RUNNER_SWEATS },   // DAY 70-181
  { belly: 0.5, shorts: true, tee: true, look: RUNNER },            // DAY 300-420
  { belly: 0.25, shorts: true, tee: true, look: RUNNER },           // DAY 600-900
  { belly: 0, shorts: true, tee: true, look: RUNNER },              // DAY 1,000+
];
/** Running pose. ph = phase (radians), effort 0 (easy jog) .. 1 (sprint). Arms bent ~90 degrees, swinging opposite the legs. */
export function run(ph: number, effort = 0.6): { legs: ReturnType<typeof walk>["legs"]; armF: Arm; armB: Arm } {
  const w = walk(ph, 1.1 + 0.6 * effort);
  const arm = (q: number): Arm => {
    const a = Math.sin(q) * (0.5 + 0.4 * effort);
    const e: Pt = [-Math.sin(a) * 70, -368 + Math.cos(a) * 70];
    const fa = a - 1.5;
    return [e, [e[0] - Math.sin(fa) * 74, e[1] + Math.cos(fa) * 74]];
  };
  return { legs: w.legs, armF: arm(ph + Math.PI), armB: arm(ph) };
}
/** The runner. build 0..4; pass pose props as for Stick. */
export const Runner: React.FC<Omit<React.ComponentProps<typeof Stick>, "look"> & { build?: number; shoe?: string }> = ({ build = 4, shoe, ...p }) => {
  const B = BUILDS[Math.max(0, Math.min(4, build))];
  return <Stick look={shoe ? { ...B.look, shoe } : B.look} belly={B.belly} shorts={B.shorts} tee={B.tee} {...p} />;
};
const CROSS: { armF: Arm; armB: Arm } = { armF: [[30, -296], [-14, -318]], armB: [[-26, -298], [22, -326]] };
const POINT: Arm = [[46, -380], [118, -404]];
const CLAP = (k: number): { armF: Arm; armB: Arm } => ({ armF: [[40, -300], [52 - 8 * k, -360]], armB: [[30, -302], [58 + 8 * k, -364]] });

/* ---------- cast sheet ---------- */
export const D4CS_W = 2780, D4CS_H = 1820;
export const Day04CastSheet: React.FC = () => {
  const cell = (col: number, row: number, label: string, el: React.ReactNode, sub?: string) => {
    const x = 30 + col * 340, y = 90 + row * 880;
    return (
      <g key={`${col}-${row}`}>
        <rect x={x} y={y} width={310} height={700} rx={16} fill="#2a2e33" />
        <g transform={`translate(${x + 155} ${y + 650})`}>{el}</g>
        <text x={x + 155} y={y + 744} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ddd">{label}</text>
        {sub && <text x={x + 155} y={y + 776} textAnchor="middle" fontFamily={BOLD} fontWeight={600} fontSize={19} fill="#999">{sub}</text>}
      </g>
    );
  };
  const r = run(1.2, 0.6);
  const rFast = run(1.2, 1);
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D4CS_W} ${D4CS_H}`} width="100%" height="100%">
        <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 4 · FAST · Step 3 · the cast (runner in 5 builds, blue shoes = the only colour)</text>
        {cell(0, 0, "DAY 1 · heavy", <g><Runner build={0} x={-10} y={0} s={1.15} eye="down" brow={1} /></g>, "sweatpants, new blue shoes")}
        {cell(1, 0, "DAY 1 · out of breath", <g><Runner build={0} x={-30} y={0} s={1.15} lean={24} eye="shut" brow={1} armF={[[40, -300], [70, -232]]} armB={[[30, -300], [56, -228]]} /><Pant x={92} y={-470} s={1.0} k={1} /></g>, "hands on knees (lamp post)")}
        {cell(2, 0, "DAY 70–181", <Runner build={1} x={-10} y={0} s={1.15} legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={8} brow={-0.6} />, "build 2 · running")}
        {cell(3, 0, "DAY 300–420", <Runner build={2} x={-10} y={0} s={1.15} legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={8} brow={-0.6} />, "build 3 · shorts + tee")}
        {cell(4, 0, "DAY 600–900", <Runner build={3} x={-10} y={0} s={1.15} legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={9} brow={-0.8} />, "build 4")}
        {cell(5, 0, "DAY 1,095 · race day", <Runner build={4} x={-10} y={0} s={1.15} legsCustom={rFast.legs} armF={rFast.armF} armB={rFast.armB} lean={10} brow={-1} bib="1095" />, "lean · bib 1095 · sprint")}
        {cell(6, 0, "the finish · arms up", <Runner build={4} x={-10} y={0} s={1.15} bib="1095" eye="shut" tilt={-12} armF={[[56, -424], [100, -496]]} armB={[[-40, -432], [-62, -508]]} />, "breaks the tape")}
        {cell(7, 0, "side by side", <g><Runner build={0} x={-70} y={0} s={0.95} /><Runner build={4} x={70} y={0} s={0.95} bib="1095" /></g>, "DAY 1 vs DAY 1,095")}
        {cell(0, 1, "Spectator A", <Stick x={-30} y={0} s={1.15} look={SPEC_A} eye="open" armF={POINT} />, "\"LOOK AT HIM GO.\" · points")}
        {cell(1, 1, "Spectator B", <Stick x={-10} y={0} s={1.15} look={SPEC_B} eye="soft" tilt={-6} {...CROSS} />, "\"BORN FAST.\" · arms crossed")}
        {cell(2, 1, "Spectator B · end", <Stick x={-10} y={0} s={1.15} look={SPEC_B} eye="open" brow={1} {...CLAP(0.5)} />, "slowly starts to clap")}
        {cell(3, 1, "crowd extras", <g>{CROWD.map((L, i) => <Stick key={i} x={-80 + i * 80} y={0} s={0.8} look={L} dim={0.92} eye={i === 1 ? "soft" : "open"} flip={i === 2} />)}</g>)}
        {cell(4, 1, "volunteer (5K)", <g><Stick x={-10} y={0} s={1.1} look={VOLUNTEER} eye="soft" armF={[[50, -320], [110, -330]]} armB={[[40, -322], [100, -340]]} /></g>, "folding the banner")}
        {cell(5, 1, "kids on bikes", <g><KidBike x={0} y={0} s={1.05} f={3} /><Stick x={-28} y={-63} s={0.55} look={KID} legs="sit" eye="open" tilt={-6} lean={14} armF={[[66, -300], [134, -250]]} armB={[[60, -300], [128, -254]]} /></g>, "pass him easily")}
        {cell(6, 1, "running club", <g>{CLUB.map((L, i) => { const q = run(0.4 + i * 1.7, 0.5); return <Stick key={i} x={-60 + i * 110} y={0} s={0.85} look={L} shorts tee dim={0.92} legsCustom={q.legs} armF={q.armF} armB={q.armB} lean={8} />; })}</g>, "he leads them (DAY 750)")}
      </svg>
    </AbsoluteFill>
  );
};
/** Faces close: the expressions that carry the story. */
export const D4CF_W = 1640, D4CF_H = 460;
export const Day04CastFaces: React.FC = () => {
  const face = (i: number, label: string, el: React.ReactNode) => (
    <g key={i}>
      <rect x={20 + i * 320} y={20} width={300} height={360} rx={14} fill="#2a2e33" />
      <svg x={20 + i * 320} y={20} width={300} height={360} viewBox="-150 -560 300 360">{el}</svg>
      <text x={170 + i * 320} y={420} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ddd">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D4CF_W} ${D4CF_H}`} width="100%" height="100%">
        {face(0, "DAY 1 · tired", <Runner build={0} x={-20} y={0} eye="down" brow={1} />)}
        {face(1, "out of breath", <g><Runner build={0} x={-20} y={0} eye="shut" brow={1} /><Pant x={-16} y={-440} k={1} /></g>)}
        {face(2, "race day · focused", <Runner build={4} x={-20} y={0} brow={-1} bib="1095" />)}
        {face(3, "Spectator B · \"born fast\"", <Stick x={-20} y={0} look={SPEC_B} eye="soft" tilt={-6} {...CROSS} />)}
        {face(4, "Spectator B · claps", <Stick x={-20} y={0} look={SPEC_B} eye="open" brow={1} {...CLAP(0.5)} />)}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- real run cycle (owner 2026-12-14: "he looks like he is dragging") ----------
   Side-view sprint/run built from the classic run poses, per leg (t = 0..1 of one full cycle):
   contact (foot lands ahead) -> down (knee absorbs, body lowest) -> toe-off (leg long behind) ->
   flight (both feet off the ground, body highest) -> heel kick (heel up under the hip) -> knee drive -> reach.
   The other leg runs half a cycle later. Smooth periodic Hermite in-betweens, so 60 fps stays fluid. */
type RunKey = [number, number, number];            // [t, thigh angle (deg, + = forward), knee bend (deg)]
const RUN_KEYS: RunKey[] = [
  [0.0, 28, 10],    // contact
  [0.12, 12, 45],   // down
  [0.25, -24, 4],   // toe-off
  [0.38, -32, 66],  // flight, heel rising
  [0.52, -6, 126],  // heel kick under the hip
  [0.7, 44, 108],   // knee drive
  [0.86, 46, 40],   // reach, shin swings out
];
const herm = (keys: RunKey[], t: number, j: 1 | 2) => {
  const n = keys.length, u = ((t % 1) + 1) % 1;
  let i = n - 1;
  for (let q = 0; q < n; q++) if (keys[q][0] <= u) i = q;
  const at = (q: number) => { const m = ((q % n) + n) % n, wrap = Math.floor(q / n); return [keys[m][0] + wrap, keys[m][j]]; };
  const [t0, p0] = at(i), [t1, p1] = at(i + 1), [tm, pm] = at(i - 1), [t2, p2] = at(i + 2);
  const m0 = (p1 - pm) / (t1 - tm), m1 = (p2 - p0) / (t2 - t0), h = t1 - t0, s = (u - t0) / h;
  const s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
};
const rad = (d: number) => (d * Math.PI) / 180;
const runLeg = (t: number, e = 1): [Pt, Pt] => {
  const th = rad(herm(RUN_KEYS, t, 1) * (0.5 + 0.5 * e)), be = rad(herm(RUN_KEYS, t, 2) * (0.55 + 0.45 * e));
  const knee: Pt = [Math.sin(th) * 108, -214 + Math.cos(th) * 108];
  return [knee, [knee[0] + Math.sin(th - be) * 108, knee[1] + Math.cos(th - be) * 108]];
};
/** Ground covered per cycle (body units): the planted foot travels this far back between contact and toe-off, x4. */
export const RUN_STRIDE = 745;
/** Ground covered per cycle at a given effort (a heavy jog takes shorter steps). */
export const runStride = (effort = 1) => RUN_STRIDE * (0.5 + 0.5 * effort);
/** Run pose at cycle position t (0..1, no wrap needed). effort 1 = race pace, ~0.3 = heavy DAY 1 jog (short steps, low knees,
 *  little flight). Returns legs (with body bob), pumping arms and lean. */
export function runCycle(t: number, effort = 1): { legs: ReturnType<typeof walk>["legs"]; armF: Arm; armB: Arm; lean: number } {
  const F = runLeg(t, effort), B = runLeg(t + 0.5, effort);
  // body: lowest just after each landing, highest in the flight phase; feet never sink below the ground
  const want = 12 + (2 + 6 * effort) * Math.cos(4 * Math.PI * (t - 0.12));
  const off = Math.min(want, -F[1][1], -B[1][1]);
  // arms: bent ~90 deg, each swings opposite its leg, a bit more bend on the forward swing
  const arm = (legT: number): Arm => {
    const a = -(herm(RUN_KEYS, legT, 1) - 7) * (0.45 + 0.6 * effort);
    const e: Pt = [Math.sin(rad(a)) * 80, -368 + Math.cos(rad(a)) * 80];
    const fa = rad(a + 82 + 0.25 * a);
    return [e, [e[0] + Math.sin(fa) * 74, e[1] + Math.cos(fa) * 74]];
  };
  const lean = 5 + 4 * effort + 2 * Math.cos(4 * Math.PI * (t - 0.2));
  return { legs: { F, B, off }, armF: arm(t + 0.5), armB: arm(t), lean };
}
/** Check sheet: one run cycle as 8 poses on a ground line. */
export const D4RT_W = 2400, D4RT_H = 760;
export const Day04RunTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a2e33" }}>
    <svg viewBox={`0 0 ${D4RT_W} ${D4RT_H}`} width="100%" height="100%">
      <line x1={0} y1={660} x2={D4RT_W} y2={660} stroke="#8d939a" strokeWidth={4} />
      {Array.from({ length: 8 }).map((_, i) => { const t = i / 8, r = runCycle(t); return (
        <g key={i}>
          <Runner build={4} x={150 + i * 300} y={660} s={1.1} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} brow={-1} bib="1095" />
          <text x={150 + i * 300} y={720} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={26} fill="#ddd">{["contact", "down", "push", "toe-off", "flight", "heel kick", "knee drive", "reach"][i]}</text>
        </g>); })}
    </svg>
  </AbsoluteFill>
);
