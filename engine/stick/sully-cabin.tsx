// Short #26 cabin, rebuilt for realism (owner 2026-12-24: "passengers are sitting wrongly... the passenger area has very big room and
// windows are so much above heads"). The cabin is now a real perspective box sized for our characters:
//  - camera standing in the aisle at the front, looking aft; eye just under the overhead bins
//  - low ceiling, overhead bins just above a standing person's head, windows beside the SEATED heads (shoulder to head height)
//  - rows at a real, even seat pitch (equal steps in depth), so far rows hide behind nearer seat backs like on a real plane
//  - every passenger is seated: hips on the cushion, thighs coming toward us onto the lap, knees, shins down to shoes on the floor,
//    arms on the armrests / lap, seat belt across the lap. The rig's own (standing) legs are clipped off at the hip.
// Units: the rig's own units at scale 1 (a standing adult is ~410 tall). World point (X, h, z): X across (0 = aisle centre),
// h up from the floor, s = 1 / z  ->  screen (VX + X*s, VY + (E - h)*s).
import React from "react";
import type { Kit, Pose } from "./char";
import { INK, RIG } from "./char";
import { ST } from "./benz";
import { feel } from "./motion";
import { mixC, NAVY } from "./sully-kit";

type PP = Partial<Pose>;
const sn = Math.sin;
export const VX = 540, VY = 820, E = 500;
export const H = { floor: 0, cushion: 82, arm: 128, back: 338, winLo: 170, winHi: 330, binLo: 560, binFace: 640, ceil: 700 };
export const WALL = 612, BIN_IN = 400, CEIL_HALF = 300, AISLE = 90, SEAT_W = 170;
export const PITCH = 0.42, Z0 = 0.6, BULK_Z = 2.32;
export const rowS = (r: number) => 1 / (Z0 + r * PITCH);                     // row 0 = nearest
export const scr = (X: number, h: number, s: number): [number, number] => [VX + X * s, VY + (E - h) * s];
export const seatXw = (j: number) => (j < 3 ? -1 : 1) * (AISLE + SEAT_W / 2 + (j % 3) * SEAT_W);   // world X of seat j (0-2 left, 3-5 right)
const pts = (p: [number, number][]) => p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L ");

// ---------- the shell: floor, aisle carpet, walls with windows, overhead bins, ceiling, the aft bulkhead with the galley door
export const CabinShell: React.FC<{ t: number; dim?: number; water?: number }> = ({ t, dim = 0, water = 0 }) => {
  const W = (c: string) => mixC(c, "#1A2230", dim);
  const sF = 6, sB = 1 / BULK_Z;                                                // near (off screen) and far (bulkhead) depth
  const band = (a: [number, number], b: [number, number], fill: string, stroke = true) =>      // a strip between two (X,h) lines along depth
    <path d={`M${pts([scr(a[0], a[1], sF), scr(a[0], a[1], sB), scr(b[0], b[1], sB), scr(b[0], b[1], sF)])} Z`} fill={W(fill)} stroke={stroke ? INK : "none"} strokeWidth={4} strokeLinejoin="round" />;
  const winZ = Array.from({ length: 6 }).map((_, i) => Z0 - 0.06 + i * PITCH);
  return <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill={W("#E8E6DE")} />
    {[-1, 1].map((sd) => <g key={sd}>
      {band([sd * WALL, 0], [sd * WALL, H.binLo], "#E2E0D8")}
      {band([sd * WALL, H.binLo], [sd * BIN_IN, H.binLo], "#D6D4CC")}
      {band([sd * BIN_IN, H.binLo], [sd * BIN_IN, H.binFace], "#F0EFEA")}
      {band([sd * BIN_IN, H.binFace], [sd * CEIL_HALF, H.ceil], "#ECEBE4")}
      {/* reading-light strip under the bins and the bin door seams, one per seat row */}
      <path d={`M${pts([scr(sd * (BIN_IN + 40), H.binLo, sF), scr(sd * (BIN_IN + 40), H.binLo, sB)])}`} stroke="#FFF4D0" strokeWidth={5} opacity={0.8 * (1 - dim)} />
      {winZ.map((z, i) => { const s = 1 / z, [x0, y0] = scr(sd * BIN_IN, H.binLo, s), [x1, y1] = scr(sd * BIN_IN, H.binFace, s);
        return <path key={`b${i}`} d={`M${x0} ${y0} L ${x1} ${y1}`} stroke={INK} strokeWidth={2 + 2 * s} />; })}
      {/* windows: beside the seated heads, between shoulder and head height, one per row */}
      {winZ.map((z, i) => { const s1 = 1 / (z - 0.07), s0 = 1 / (z + 0.07), X = sd * (WALL - 2);
        const p = [scr(X, H.winLo, s0), scr(X, H.winLo, s1), scr(X, H.winHi, s1), scr(X, H.winHi, s0)];
        const cx = (p[0][0] + p[1][0]) / 2, cy = (p[0][1] + p[2][1] + p[1][1] + p[3][1]) / 4, rx = Math.abs(p[1][0] - p[0][0]) / 2, ry = Math.abs(p[2][1] - p[1][1]) / 2;
        return <g key={`w${i}`}><ellipse cx={cx} cy={cy} rx={rx + 5 * s1} ry={ry + 6 * s1} fill={W("#CFCDC4")} stroke={INK} strokeWidth={2 + 1.5 * s1} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={W("#9FBAD0")} stroke={INK} strokeWidth={1.5 + s1} />
          <path d={`M${cx - rx * 0.5} ${cy - ry * 0.5} L ${cx - rx * 0.1} ${cy - ry * 0.7}`} stroke="#FFFFFF" strokeWidth={2 + s1} opacity={0.5} /></g>; })}
    </g>)}
    {band([-CEIL_HALF, H.ceil], [CEIL_HALF, H.ceil], "#F4F3EE")}
    <path d={`M${pts([scr(-60, H.ceil, sF), scr(-60, H.ceil, sB), scr(60, H.ceil, sB), scr(60, H.ceil, sF)])} Z`} fill="#FFF8E4" opacity={0.85 * (1 - dim)} />
    {winZ.map((z, i) => { const s = 1 / z, a = scr(-CEIL_HALF, H.ceil, s), b = scr(CEIL_HALF, H.ceil, s); return <path key={`c${i}`} d={`M${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke="#CFCDC4" strokeWidth={1.5 + 1.5 * s} />; })}
    {[-1, 1].flatMap((sd) => winZ.map((z, i) => { const s = 1 / (z + 0.1), [x, y] = scr(sd * (BIN_IN + 60), H.binLo, s);
      return <g key={`p${sd}${i}`}><rect x={x - 34 * s} y={y - 3 * s} width={68 * s} height={10 * s} rx={3 * s} fill={W("#C9C7BE")} stroke={INK} strokeWidth={1 + s} />
        <circle cx={x - 18 * s} cy={y + 2 * s} r={3.5 * s} fill="#FFF0B0" opacity={1 - dim} /><circle cx={x + 18 * s} cy={y + 2 * s} r={3.5 * s} fill="#FFF0B0" opacity={1 - dim} /></g>; }))}
    {band([-WALL, 0], [WALL, 0], "#4C5666")}
    {band([-AISLE + 18, 0], [AISLE - 18, 0], "#5C688A", false)}
    {water > 0 && <path d={`M${pts([scr(-WALL, 2, sF), scr(-WALL, 2, sB), scr(WALL, 2, sB), scr(WALL, 2, sF)])} Z`} fill="#5E8494" opacity={0.6 * water} />}
    {/* aft bulkhead: the cross-section at the back, a galley/lavatory door in the middle */}
    {(() => { const s = sB, o = (X: number, h: number) => scr(X, h, s);
      return <g>
        <path d={`M${pts([o(-WALL, 0), o(-WALL, H.binLo), o(-BIN_IN, H.binLo), o(-BIN_IN, H.binFace), o(-CEIL_HALF, H.ceil), o(CEIL_HALF, H.ceil), o(BIN_IN, H.binFace), o(BIN_IN, H.binLo), o(WALL, H.binLo), o(WALL, 0)])} Z`}
          fill={W("#D6D3CA")} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <rect x={o(-80, 0)[0]} y={o(0, 470)[1]} width={160 * s} height={470 * s} rx={6} fill={W("#C2BFB6")} stroke={INK} strokeWidth={3} />
        <circle cx={o(55, 230)[0]} cy={o(55, 230)[1]} r={6 * s + 2} fill={W("#8E8A82")} />
      </g>; })()}
    <rect x={-400} y={-400} width={1880} height={2720} fill="#FFF4D8" opacity={0.05 * (0.5 + 0.5 * sn(t * 0.02)) * (1 - dim)} />
  </g>;
};

// ---------- one seat seen from the front, in seat-local units (origin = the floor under the seat's centre at the seat-back plane).
// Parts split so the passenger goes between them: <SeatBack/> (behind), then <SeatLap/> (cushion, thighs, knees, shins, shoes, armrests,
// belt), then the passenger's upper body (clipped at the hip), so the hands rest on the lap / armrests in front.
// Depth inside a seat: f = how much nearer than the seat-back plane (1 = at the back, 1.12 = cushion front, 1.22 = knees).
const loc = (h: number, f: number) => (E - h) * f - E;                  // local y (per unit of s) of a point at height h, depth factor f
export const SeatBack: React.FC<{ dim?: number }> = ({ dim = 0 }) => {
  const C = mixC(NAVY, "#101824", dim), Hd = mixC("#E8E6DE", "#5A6270", dim), hw = SEAT_W / 2 - 6;
  return <g>
    <path d={`M${-hw} ${-H.cushion + 10} L ${-hw + 2} ${-H.back + 24} Q ${-hw + 4} ${-H.back} ${-hw + 30} ${-H.back} L ${hw - 30} ${-H.back} Q ${hw - 4} ${-H.back} ${hw - 2} ${-H.back + 24} L ${hw} ${-H.cushion + 10} Z`}
      fill={C} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-hw + 14} y={-H.back + 8} width={2 * hw - 28} height={54} rx={12} fill={Hd} />
  </g>;
};
export const SeatLap: React.FC<{ dim?: number; leg?: string | null; shoe?: string; belt?: boolean; t?: number; ph?: number; brace?: number }> = ({ dim = 0, leg, shoe = "#1E1E22", belt = true, t = 0, ph = 0, brace = 0 }) => {
  const C = mixC("#2E4670", "#101824", dim), CD = mixC("#1E2E4A", "#0A1018", dim), hw = SEAT_W / 2 - 4;
  const yb = loc(H.cushion, 1), yf = loc(H.cushion, 1.12), yff = loc(26, 1.12);
  // the lap is drawn strongly foreshortened (short thighs) so it reads as sitting from the front; knees round and lit, shins down
  const fk = 1.22, ky = yb + 50, ay = ky + 62 + 4 * brace;  // knees, ankles
  const tap = 2.5 * Math.max(0, sn(t * 0.09 + ph)) * (1 - brace);               // a restless foot (heel lifts a little)
  const lc = leg ? mixC(leg, "#101824", dim * 0.6) : null;
  return <g>
    {/* cushion: top surface (we look down onto it) and front face */}
    <path d={`M${-hw} ${yb} L ${hw} ${yb} L ${hw * 1.12} ${yf} L ${-hw * 1.12} ${yf} Z`} fill={C} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-hw * 1.12} ${yf} L ${hw * 1.12} ${yf} L ${hw * 1.1} ${yff} Q 0 ${yff + 8} ${-hw * 1.1} ${yff} Z`} fill={CD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {lc && (() => {
      // slim legs in the characters' own trouser style (same width as their standing legs), a gap between them, knees bent and
      // turned a little to one side (dir), so the thigh -> knee -> shin angle shows even from the front; shoes on the floor.
      const dir = sn(ph * 3.1) > 0 ? 1 : -1, tube = (x0: number, y0: number, w0: number, x1: number, y1: number, w1: number) => {
        const a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, c = Math.cos(a), d = Math.sin(a);
        return `M${x0 + c * w0} ${y0 + d * w0} L ${x1 + c * w1} ${y1 + d * w1} L ${x1 - c * w1} ${y1 - d * w1} L ${x0 - c * w0} ${y0 - d * w0} Z`; };
      const legs = [-1, 1].map((sd) => { const hx = sd * 21, kx = sd * 25 + dir * 13, ax = sd * 20 + dir * 5 + (sd < 0 ? 0 : 3 * sn(t * 0.02 + ph)), ty = sd < 0 ? tap : 0;
        return { sd, hx, kx, ax, ty, kyy: ky + 6, ayy: ay - ty }; });
      return <g>
        {legs.map((L) => <g key={`s${L.sd}`}>
          <path d={tube(L.kx, L.kyy, 14, L.ax, L.ayy, 11)} fill={lc} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M${L.ax - 15} ${L.ayy + 12} Q ${L.ax - 16} ${L.ayy - 2} ${L.ax} ${L.ayy - 3} Q ${L.ax + 16} ${L.ayy - 2} ${L.ax + 15} ${L.ayy + 12} Q ${L.ax} ${L.ayy + 17} ${L.ax - 15} ${L.ayy + 12} Z`}
            fill={shoe} stroke={INK} strokeWidth={4} /></g>)}
        {legs.map((L) => <g key={`t${L.sd}`}>
          <path d={tube(L.hx, yb - 4, 17, L.kx, L.kyy, 15)} fill={lc} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <circle cx={L.kx} cy={L.kyy} r={15} fill={lc} stroke={INK} strokeWidth={4.5} />
          <path d={tube(L.hx, yb - 4, 12.5, L.kx, L.kyy, 10.5)} fill={lc} />
          <ellipse cx={L.kx - 3} cy={L.kyy - 4} rx={7} ry={4} fill="#FFFFFF" opacity={0.18} /></g>)}
        {belt && <g><path d={`M${-hw + 6} ${yb + 2} Q 0 ${yb + 16} ${hw - 6} ${yb + 2}`} fill="none" stroke="#5A5E66" strokeWidth={7} strokeLinecap="round" />
          <rect x={-12} y={yb + 3} width={24} height={14} rx={3} fill="#C9CDD2" stroke={INK} strokeWidth={3} /></g>}
      </g>; })()}
    {/* armrests: from the seat back toward us, on both sides */}
    {[-1, 1].map((sd) => <path key={`a${sd}`} d={`M${sd * hw} ${loc(H.arm, 1)} L ${sd * hw * 1.1} ${loc(H.arm, 1.1)}`} stroke={CD} strokeWidth={16} strokeLinecap="round" />)}
  </g>;
};

// ---------- a seated person: seat back, lap, then the upper body clipped at the hip (the rig's standing legs never show)
export type SeatPose = (tt: number) => PP;
export const Seated: React.FC<{ t: number; id: string; x: number; y: number; s: number; kit: Kit; pose: SeatPose; ex: ReturnType<typeof feel>; look?: number;
  fx?: string[]; gr?: string; gl?: string; dim?: number; brace?: number; ph?: number; noSeat?: boolean; talk?: number | ((tt: number) => number); extra?: React.ReactNode }> =
  ({ t, id, x, y, s, kit, pose, ex, look = 0, fx, gr = "rest", gl = "rest", dim = 0, brace = 0, ph = 0, noSeat, talk, extra }) => {
  const hipY = loc(H.cushion, 1) * s, clipY = hipY + 4 * s;
  return <g transform={`translate(${x} ${y})`}>
    {!noSeat && <g transform={`scale(${s})`}><SeatBack dim={dim} /></g>}
    <g transform={`scale(${s})`}><SeatLap dim={dim} leg={kit.dress ?? kit.pants ?? "#3A3A44"} shoe={kit.shoe} t={t} ph={ph} brace={brace} /></g>
    <defs><clipPath id={`${id}-clip`}><rect x={-400 * s} y={-1400 * s} width={800 * s} height={1400 * s + clipY} /></clipPath></defs>
    <g clipPath={`url(#${id}-clip)`}>
      {ST({ t, x: 0, y: hipY + 148 * s, s: s * 0.98, id, kit, ...ex, look, fx: fx as never, pose: pose(t), motion: pose, gr: gr as never, gl: gl as never, shadow: false, talk })}
    </g>
    {extra}
  </g>;
};

// ---------- walking toward / away from the camera (the captain down the aisle). Distance-driven like gait(): the feet stay planted
// while the body travels, so nothing slides. Feet step in place in body space (no sideways stride in a front view); hips sway and bob,
// arms swing a little, the swing foot lifts. dist = rig units walked.
export const aisleWalk = (dist: number, S = 100): PP => {
  const ph = dist / (2 * S), G = RIG.GND, duty = 0.6;
  const foot = (c: number, side: number): [[number, number], number] => {
    const f = c - Math.floor(c);
    if (f < duty) return [[side * 13, G], 0];
    const k = (f - duty) / (1 - duty);
    return [[side * 13, G - 24 * Math.sin(Math.PI * k)], 22 * Math.sin(Math.PI * k)];
  };
  const [footL, ftL] = foot(ph, -1), [footR, ftR] = foot(ph + 0.5, 1), sw = Math.sin(2 * Math.PI * ph);
  return { lean: 2, tilt: 2.2 * sw, hipX: 4 * sw, hipY: -8 + 3 * Math.cos(4 * Math.PI * ph), footL, footR, ftL, ftR,
    armL: [10 * sw, 12 + 6 * sw], armR: [-10 * sw, -12 + 6 * sw], legL: [0, 0], legR: [0, 0] };
};
// the cabin depth -> rig units walked (seat pitch 0.79 m = 184 rig units for a 1.75 m adult of 410 units)
export const DEPTH_U = 184 / PITCH;

// ---------- seen from behind: the back of the head (hair over the whole face, the nape and collar below). Used as a headProp
// (head frame, origin = head centre, head radius ~72) when a character walks away from the camera; pair it with a kit without a tie.
export const BackOfHead: React.FC<{ hair: string; skin: string; collar?: string }> = ({ hair, skin, collar = "#F3F1EA" }) => <g>
  <circle cx={0} cy={0} r={74} fill={skin} stroke={INK} strokeWidth={6} />
  <path d="M-74 4 Q -76 -74 0 -76 Q 76 -74 74 4 Q 66 44 40 52 Q 0 40 -40 52 Q -66 44 -74 4 Z" fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-62 20 Q -40 46 0 40 Q 40 46 62 20 Q 70 -10 60 -30 Q 30 0 0 -4 Q -30 0 -60 -30 Q -70 -10 -62 20 Z" fill="#000000" opacity={0.1} />
  <path d="M-30 -48 Q -6 -30 -20 6 M4 -60 Q 22 -30 10 12 M34 -44 Q 50 -14 36 18" fill="none" stroke="#000000" strokeWidth={3.5} opacity={0.16} strokeLinecap="round" />
  <path d="M-34 66 Q 0 82 34 66" fill="none" stroke={collar} strokeWidth={14} strokeLinecap="round" />
</g>;
