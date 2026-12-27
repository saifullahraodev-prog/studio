// CAMERA + MOVEMENT LAB v2 (owner 2026-12-27 after v1): kept 3 punch, 4 tracking, 5 whip pan. Remade the rest:
//   angles were "can't feel it / warped" -> now DRAWN as real angle shots (front-view figures with foreshortening,
//   perspective set lines), no tilting of a flat picture. Orbit "fake" -> quick cuts around the fight (side, reverse,
//   over the shoulder). Dutch "too shaky" -> a steady tilt, slow drift. Grief / rage "not emotional, pose wrong" ->
//   whole-body acting plus a big front-view face close-up.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { SetCorridor12, F12, RIM12 } from "./day12-sets";
import { Hero12, Guard12, Pistol12, Collar12, AIM1_F, AIM1_B, COLLAR_RED, BLOOD12 } from "./day12-cast";
import { LAB } from "./lab-camera";

type P = [number, number]; type Arm = [P, P]; type Legs = { F: [P, P]; B: [P, P]; off: number }; type Cam = { s: number; cx: number; cy: number };
const INK = "#121416";
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const seg = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const la = (a: Arm, b: Arm, k: number): Arm => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const ll = (a: Legs, b: Legs, k: number): Legs => ({ F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
const shake = (t: number, at: number, a: number, d = 0.3): P => { const k = t >= at ? Math.max(0, 1 - (t - at) / d) : 0; return [a * k * Math.sin(t * 93), a * k * Math.cos(t * 71)]; };
const STAND: Legs = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const WIDE: Legs = { F: [[46, -104], [70, 4]], B: [[-40, -102], [-66, 4]], off: 8 };
const BUCKLE: Legs = { F: [[72, -150], [12, -106]], B: [[58, -146], [-14, -108]], off: 106 };
const KNEEL: Legs = { F: [[96, -196], [72, -100]], B: [[-30, -104], [-122, -96]], off: 100 };
const LitC: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <Lit10 id={id} dir={[1, -0.5]} {...RIM12} u={1 / s} rimS={0.55} shadeO={0.4} bloom={0.16}>{children}</Lit10>;
const Contact: React.FC<{ x: number; w?: number; o?: number }> = ({ x, w = 80, o = 0.5 }) => <ellipse cx={x} cy={F12 + 6} rx={w} ry={w * 0.16} fill="#050407" opacity={o} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">{children}</svg></AbsoluteFill>;
const Impact: React.FC<{ x: number; y: number; t: number; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  const u = (t - at) / 0.18; if (u < 0 || u > 1) return null;
  return <g opacity={1 - u} transform={`translate(${x} ${y}) scale(${s})`}><circle r={20 + 90 * u} fill="none" stroke="#fff6ff" strokeWidth={8 * (1 - u) + 1} /><circle r={22 * (1 - u)} fill="#fff" />
    {Array.from({ length: 12 }).map((_, i) => { const a = (i * 30 + 15 * (i % 2)) * Math.PI / 180, r0 = 30 + 50 * u, r1 = r0 + (i % 2 ? 50 : 90) * (1 - u * 0.5); return <line key={i} x1={r0 * Math.cos(a)} y1={r0 * Math.sin(a)} x2={r1 * Math.cos(a)} y2={r1 * Math.sin(a)} stroke="#fff6ff" strokeWidth={i % 2 ? 4 : 7} strokeLinecap="round" />; })}</g>;
};
/** a blurred, darkened corridor behind a close-up */
const SoftBack: React.FC<{ f: number; cx?: number; o?: number }> = ({ f, cx = 1600, o = 0.45 }) => (
  <g><defs><filter id="softb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14" /></filter></defs>
    <g filter="url(#softb)"><SideCam s={1.5} cx={cx} cy={F12 - 420}><SetCorridor12 f={f} /></SideCam></g><rect width={W} height={H} fill="#000" opacity={o} /></g>
);

/* ================= front-view figures with foreshortening ================= */
type Proj = (p: P) => { q: P; k: number };
/** camera low, looking up: the higher a point, the farther it is (smaller), so the body tapers up to a small head */
const projLow = (a: number): Proj => (p) => { const k = 1 / (1 + (a * Math.max(0, -p[1])) / 500); return { q: [p[0] * k, p[1] * k], k }; };
/** camera high, looking down: the head is nearest (big), the body falls away below it and is squashed */
const projHigh = (b: number, top = -540, g = 0.75): Proj => (p) => { const u = Math.max(0, p[1] - top), k = 1 / (1 + (b * u) / 500); return { q: [p[0] * k, top + u * k * g], k }; };
const projFlat: Proj = (p) => ({ q: p, k: 1 });
type Who = "hero" | "guard";
const LOOKS: Record<Who, { skin: string; hair: string; top: string; bottom: string; shoe: string; shirt: string }> = {
  hero: { skin: "#ffffff", hair: "#1d1a1f", top: "#1e1f24", bottom: "#191a1e", shoe: "#0d0e10", shirt: "#33343b" },
  guard: { skin: "#9aa0a6", hair: "#2a2e33", top: "#4a4f57", bottom: "#3d4147", shoe: "#1c1e21", shirt: "#e3e6e9" },
};
type Mode = "down" | "fear" | "fury" | "pain" | "cry" | "grit" | "roar";
/** a front-view face in head-local units (head radius 46). gx/gy = where the pupils look; o = how open the mouth is (cry / roar); t = time (veins, tears) */
const FaceF: React.FC<{ who: Who; mode: Mode; gx?: number; gy?: number; o?: number; t?: number; blood?: number }> = ({ who, mode, gx = 0, gy = 0, o = 1, t = 0, blood = 0 }) => {
  const L = LOOKS[who], hero = who === "hero", lip = hero ? "#d9d4dc" : INK;
  const eyeY = -4;
  const brow: Record<Mode, [P, P]> = { down: [[-27, -16], [-6, -12]], fear: [[-26, -18], [-8, -27]], fury: [[-27, -23], [-6, -11]], pain: [[-26, -14], [-7, -21]], cry: [[-26, -15], [-8, -27]], grit: [[-27, -24], [-5, -9]], roar: [[-27, -25], [-6, -11]] };
  const [b0, b1] = brow[mode];
  const eyes = () => {
    if (mode === "cry" || mode === "pain") return <g stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M-25,${eyeY - 7} L-12,${eyeY - 2} L-25,${eyeY + 3}`} /><path d={`M25,${eyeY - 7} L12,${eyeY - 2} L25,${eyeY + 3}`} />
      <path d={`M-24,${eyeY + 9} q6,3 12,0 M12,${eyeY + 9} q6,3 12,0`} strokeWidth={2.4} opacity={0.6} /></g>;
    const ry = mode === "fear" ? 8.5 : mode === "roar" ? 7 : mode === "grit" ? 3.6 : mode === "down" ? 4.6 : 5.5;
    return <g>{[-16, 16].map((ex) => <g key={ex}>
      {(mode === "fear" || mode === "roar") && <ellipse cx={ex} cy={eyeY} rx={9} ry={ry + 3} fill="#ffffff" stroke={INK} strokeWidth={2} />}
      <ellipse cx={ex + gx} cy={eyeY + gy} rx={mode === "fear" || mode === "roar" ? 4.4 : 4.8} ry={mode === "fear" || mode === "roar" ? 5.2 : ry} fill={INK} />
      {(mode === "down" || mode === "grit" || mode === "fury") && <path d={`M${ex - 10},${eyeY - ry + (mode === "down" ? 1 : 0)} L${ex + 10},${eyeY - ry + (mode === "grit" ? 2 : 0)}`} stroke={hero ? INK : "#2a2e33"} strokeWidth={4.5} strokeLinecap="round" />}
    </g>)}</g>;
  };
  const mouth = () => {
    if (mode === "down") return <path d="M-10,27 L10,27" stroke={lip} strokeWidth={3.2} strokeLinecap="round" />;
    if (mode === "fear") return <ellipse cx={0} cy={28} rx={8} ry={10} fill="#2a2023" stroke={INK} strokeWidth={2.4} />;
    if (mode === "pain") return <path d="M-14,30 Q-7,22 0,28 Q7,22 14,30" stroke={lip} strokeWidth={3} fill="none" strokeLinecap="round" />;
    if (mode === "fury" || mode === "grit") { const w = mode === "grit" ? 21 : 15, h = mode === "grit" ? 18 : 11;
      return <g><path d={`M${-w},20 Q0,${17} ${w},20 L${w - 2},${20 + h} Q0,${23 + h} ${-w + 2},${20 + h} Z`} fill="#f4f2f0" stroke={lip === INK ? INK : "#e8e4ea"} strokeWidth={2.6} />
        <path d={`M${-w + 2},${20 + h / 2} L${w - 2},${20 + h / 2}`} stroke="#555" strokeWidth={1.6} />{[-12, -6, 0, 6, 12].filter((x) => Math.abs(x) < w - 3).map((x) => <line key={x} x1={x} y1={21} x2={x} y2={19 + h} stroke="#777" strokeWidth={1.3} />)}</g>; }
    if (mode === "cry") { const h = 10 + 16 * o; return <g><path d={`M-17,18 Q0,13 17,18 L13,${18 + h} Q0,${24 + h} -13,${18 + h} Z`} fill="#2a1c22" stroke={lip} strokeWidth={2.6} />
      <path d={`M-12,19 L12,19 L11,22 L-11,22 Z`} fill="#f4f2f0" opacity={0.9} /></g>; }
    /* roar */ const h = 20 + 22 * o; return <g><path d={`M-23,14 Q0,6 23,14 L18,${14 + h} Q0,${24 + h} -18,${14 + h} Z`} fill="#2a1c22" stroke={lip} strokeWidth={2.8} />
      <path d="M-18,14 Q0,9 18,14 L17,20 L-17,20 Z" fill="#f4f2f0" /><path d={`M-14,${10 + h} L14,${10 + h} L12,${15 + h} L-12,${15 + h} Z`} fill="#f4f2f0" /></g>;
  };
  return (
    <g>
      {hero && <g fill={L.hair} stroke={INK} strokeWidth={3}><path d="M-44,-8 C-54,22 -52,56 -40,76 L-24,70 C-32,44 -32,16 -28,-2 Z" /><path d="M44,-8 C54,22 52,56 40,76 L24,70 C32,44 32,16 28,-2 Z" /></g>}
      <circle r={46} fill={L.skin} stroke={INK} strokeWidth={6.4} />
      {/* hair: slicked back (hero), a short cap (guard) */}
      {hero ? <g><path d="M-46,-4 C-50,-60 50,-60 46,-4 C40,-26 22,-36 0,-35 C-22,-36 -40,-26 -46,-4 Z" fill={L.hair} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-18,-40 C-10,-48 10,-48 20,-42 M-28,-30 C-16,-42 14,-44 30,-34" stroke="#3a3540" strokeWidth={2} fill="none" /></g>
        : <path d="M-46,-8 C-48,-56 48,-56 46,-8 C36,-26 18,-30 0,-30 C-18,-30 -36,-26 -46,-8 Z" fill={L.hair} stroke={INK} strokeWidth={3} />}
      {!hero && <path d="M46,0 q8,10 2,18 q-6,8 2,16 q6,8 0,16" stroke="#e8ecef" strokeWidth={2.4} fill="none" />}
      {/* brows */}
      <g stroke={INK} strokeWidth={mode === "grit" || mode === "roar" ? 5.5 : 4.4} strokeLinecap="round"><path d={`M${b0[0]},${b0[1]} L${b1[0]},${b1[1]}`} /><path d={`M${-b0[0]},${b0[1]} L${-b1[0]},${b1[1]}`} /></g>
      {eyes()}
      {/* the nose flares (grit / roar) */}
      {(mode === "grit" || mode === "roar") && <path d="M-7,8 q-5,5 1,8 M7,8 q5,5 -1,8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />}
      {hero && <path d="M-46,0 C-46,36 -24,58 0,58 C24,58 46,36 46,0 C40,12 30,16 20,14 C12,12 -12,12 -20,14 C-30,16 -40,12 -46,0 Z" fill={L.hair} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      {mouth()}
      {/* a vein on the temple, pulsing (grit / roar) */}
      {(mode === "grit" || mode === "roar") && <path d="M30,-34 l5,6 l-5,6 l5,6" stroke="#8d8996" strokeWidth={2.6 + 1.4 * Math.max(0, Math.sin(t * 9))} fill="none" strokeLinecap="round" />}
      {/* tears: streams down both cheeks, drops sliding */}
      {mode === "cry" && <g>{[-1, 1].map((sd) => <g key={sd}><path d={`M${sd * 22},${eyeY + 2} Q${sd * 27},${eyeY + 22} ${sd * 24},${eyeY + 46}`} stroke="#bfe6ff" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" />
        {[0, 0.5].map((ph) => { const u = (t * 1.3 + ph + (sd > 0 ? 0.25 : 0)) % 1; return <path key={ph} d={`M${sd * (22 + 4 * u)},${eyeY + 4 + 46 * u} q3,5 0,8 q-3,-3 0,-8 Z`} fill="#dff3ff" stroke="#7fb8dc" strokeWidth={1.2} />; })}</g>)}</g>}
      {/* blood: a cut on the brow, a line from the nose */}
      {blood > 0 && <g opacity={blood}><path d="M-30,-22 l10,-3" stroke={BLOOD12} strokeWidth={4} strokeLinecap="round" /><path d="M2,10 Q4,22 1,34" stroke={BLOOD12} strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

const FrontFig: React.FC<{ x: number; y: number; s: number; pr: Proj; who: Who; armL: Arm; armR: Arm; legL: [P, P]; legR: [P, P]; off?: number; face: React.ReactNode; headDx?: number; headDy?: number; headTilt?: number; holdR?: (h: P, k: number) => React.ReactNode; holdL?: (h: P, k: number) => React.ReactNode }> =
  ({ x, y, s, pr, who, armL, armR, legL, legR, off = 0, face, headDx = 0, headDy = 0, headTilt = 0, holdR, holdL }) => {
  const L = LOOKS[who];
  const m = (p: P) => pr([p[0], p[1] + off]);
  const st = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const, fill: "none" };
  const limb = (a: P, b: P, c: P, w: number, col: string, key: string) => { const A = m(a), B = m(b), C = m(c), k = (A.k + B.k + C.k) / 3, pts = `${A.q.join(",")} ${B.q.join(",")} ${C.q.join(",")}`;
    return <g key={key}><polyline points={pts} {...st} strokeWidth={(w + 6.4) * k} /><polyline points={pts} {...st} stroke={col} strokeWidth={w * k} /></g>; };
  const poly = (ps: P[], fill: string, sw = 5) => { const q = ps.map((p) => m(p).q.join(",")).join(" "), k = m(ps[0]).k; return <polygon points={q} fill={fill} stroke={INK} strokeWidth={sw * k} strokeLinejoin="round" />; };
  const hipL: P = [-18, -214], hipR: P = [18, -214], shL: P = [-40, -366], shR: P = [40, -366];
  const hc = m([0, -440]), hand = (h: P) => { const M = m(h); return <circle cx={M.q[0]} cy={M.q[1]} r={13 * M.k} fill={L.skin} stroke={INK} strokeWidth={6 * M.k} />; };
  const shoe = (p: P) => { const M = m(p); return <ellipse cx={M.q[0]} cy={M.q[1] + 4 * M.k} rx={22 * M.k} ry={13 * M.k} fill={L.shoe} stroke={INK} strokeWidth={5 * M.k} />; };
  const n0 = m([0, -372]), n1 = m([0, -404]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {limb(hipL, legL[0], legL[1], 20, L.bottom, "lL")}{limb(hipR, legR[0], legR[1], 20, L.bottom, "lR")}
      {off < 50 && shoe(legL[1])}{off < 50 && shoe(legR[1])}
      {poly([[-30, -206], [30, -206], [32, -250], [-32, -250]], L.bottom)}
      {poly([[-44, -374], [44, -374], [32, -214], [-32, -214]], L.top)}
      {poly([[-13, -374], [13, -374], [0, -326]], L.shirt, 3)}
      {who === "hero" && poly([[-5, -366], [5, -366], [7, -290], [0, -280], [-7, -290]], "#08080a", 2.5)}
      {who === "hero" && <g {...st} stroke="#2c2d33" strokeWidth={4 * n0.k}><polyline points={`${m([-16, -374]).q.join(",")} ${m([-4, -300]).q.join(",")}`} /><polyline points={`${m([16, -374]).q.join(",")} ${m([4, -300]).q.join(",")}`} /></g>}
      <line x1={n0.q[0]} y1={n0.q[1]} x2={n1.q[0] + headDx * 0.5} y2={n1.q[1]} stroke={INK} strokeWidth={28 * n0.k} strokeLinecap="round" />
      <line x1={n0.q[0]} y1={n0.q[1]} x2={n1.q[0] + headDx * 0.5} y2={n1.q[1]} stroke={L.skin} strokeWidth={22 * n0.k} strokeLinecap="round" />
      <g transform={`translate(${hc.q[0] + headDx} ${hc.q[1] + headDy}) rotate(${headTilt}) scale(${hc.k})`}>{face}</g>
      {limb(shL, armL[0], armL[1], 17, L.top, "aL")}{limb(shR, armR[0], armR[1], 17, L.top, "aR")}
      {hand(armL[1])}{hand(armR[1])}
      {holdR && holdR(m(armR[1]).q, m(armR[1]).k)}{holdL && holdL(m(armL[1]).q, m(armL[1]).k)}
    </g>
  );
};
/** a pistol hanging from a hand, front view, pointing down */
const PistolDown: React.FC<{ h: P; k: number }> = ({ h, k }) => <g transform={`translate(${h[0]} ${h[1]}) scale(${k})`}><path d="M-9,4 L9,4 L8,58 L-8,58 Z" fill="#26282c" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><rect x={-5} y={-12} width={10} height={20} fill="#1a1b1e" stroke={INK} strokeWidth={3} /></g>;

/* ================= 1 LOW ANGLE v2: drawn from his feet. Ceiling and lights above, verticals converging up, his small head far above ================= */
const S1 = 3.6;
const LowSet: React.FC<{ T: number }> = ({ T }) => {
  const VP: P = [540, -1500], up = (x: number, y: number): number => x + ((VP[0] - x) * (H - y)) / (H - VP[1]);
  const lamp = T < 0.08 ? 0 : T < 0.14 ? 1 : T < 0.22 ? 0.2 : T < 0.3 ? 1 : 0.85 + 0.15 * Math.sin(T * 30) * (T < 0.6 ? 1 : 0);
  const vline = (x: number, c: string, w: number, y1 = 0) => <line x1={x} y1={H} x2={up(x, y1)} y2={y1} stroke={c} strokeWidth={w} />;
  return (
    <g>
      <defs><linearGradient id="lowwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0810" /><stop offset="0.45" stopColor="#1d1426" /><stop offset="1" stopColor="#2a1d33" /></linearGradient>
        <radialGradient id="lowlamp"><stop offset="0" stopColor="#fff2fa" /><stop offset="0.25" stopColor="#ff7fc2" stopOpacity="0.8" /><stop offset="1" stopColor="#ff4fa8" stopOpacity="0" /></radialGradient>
        <filter id="lowglow"><feGaussianBlur stdDeviation="10" /></filter></defs>
      <rect width={W} height={H} fill="url(#lowwall)" />
      {/* wall panels: verticals converge to a point far above (we look up) */}
      {[-700, -350, 0, 330, 750, 1080, 1430, 1780].map((x, i) => <g key={i}>{vline(x, "#120d17", 10)}{vline(x + 8, "#3a2a45", 2)}</g>)}
      {/* the doorway behind him */}
      <path d={`M${260},${H} L${up(260, 640)},640 L${up(820, 640)},640 L${820},${H} Z`} fill="#0d0a12" stroke="#05040a" strokeWidth={14} />
      <path d={`M${300},${H} L${up(300, 690)},690 L${up(780, 690)},690 L${780},${H} Z`} fill="#16101c" />
      {/* the ceiling: a dark band, two neon strips running away above us */}
      <path d={`M0,0 L${W},0 L${W},300 Q540,360 0,300 Z`} fill="#07050a" />
      <g filter="url(#lowglow)" opacity={0.9}><path d="M-60,330 L470,150" stroke="#ff4fa8" strokeWidth={22} /><path d="M1140,330 L610,150" stroke="#4fd8ff" strokeWidth={22} /></g>
      <path d="M-60,330 L470,150" stroke="#ffd3ec" strokeWidth={6} /><path d="M1140,330 L610,150" stroke="#d8f6ff" strokeWidth={6} />
      {/* the lamp right behind his head: a halo */}
      <circle cx={540} cy={560} r={300} fill="url(#lowlamp)" opacity={0.55 * lamp} />
      <ellipse cx={540} cy={470} rx={70} ry={20} fill="#fff6fb" opacity={lamp} /><line x1={540} y1={360} x2={540} y2={452} stroke="#05040a" strokeWidth={6} />
      {/* the floor right at the lens */}
      <path d={`M0,1790 L${W},1790 L${W},${H} L0,${H} Z`} fill="#141018" />{[-400, 0, 270, 540, 810, 1080, 1480].map((x, i) => <line key={i} x1={540 + (x - 540) * 0.25} y1={1790} x2={x} y2={H} stroke="#221a2b" strokeWidth={3} />)}
    </g>
  );
};
const LowAngle2: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, look = sm(seg(T, 1.2, 2.2)), push = 1 + 0.08 * sm(seg(T, 0, S1)), br = Math.sin(T * 2.6) * 3;
  return (
    <Svg><g transform={`translate(540 1920) scale(${push}) translate(-540 -1920)`}>
      <LowSet T={T} />
      <LitC id="lw" s={4}><FrontFig x={540} y={1905} s={4.3} pr={projLow(0.7)} who="hero" legL={[[-34, -110], [-46, 0]]} legR={[[34, -110], [46, 0]]}
        armL={[[-60, -290], [-58, -214 + br * 0.3]]} armR={[[60, -290], [58, -214 + br * 0.3]]} headTilt={0} headDy={br * 0.3}
        face={<FaceF who="hero" mode="down" gx={lerp(9, 0, look)} gy={lerp(-1, 3, look)} />}
        holdL={(h, k) => <PistolDown h={h} k={k} />} /></LitC>
    </g></Svg>
  );
};

/* ================= 2 HIGH ANGLE v2: from above, his gun in our hand. The guard kneels on the wet floor, a big frightened face looking up at us ================= */
const S2 = 3.2;
const HighSet: React.FC<{ T: number }> = ({ T }) => {
  const VPY = -1700, rows = Array.from({ length: 14 }, (_, i) => VPY + (H + 200 - VPY) * (1 - 1 / (1 + i * 0.32)) / (1 - 1 / (1 + 13 * 0.32)));
  return (
    <g>
      <defs><filter id="hiblur"><feGaussianBlur stdDeviation="16" /></filter></defs>
      <rect width={W} height={H} fill="#17121c" />
      {/* the wall's foot at the top, far away */}
      <rect width={W} height={210} fill="#0c0910" /><rect y={196} width={W} height={18} fill="#06050a" />
      {/* floor tiles: lines run away from us to a point far above the frame */}
      {[-1600, -1000, -500, -100, 300, 780, 1180, 1580, 2080, 2700].map((x, i) => <line key={i} x1={x} y1={H + 200} x2={540 + (x - 540) * ((210 - VPY) / (H + 200 - VPY))} y2={210} stroke="#2a2131" strokeWidth={4} />)}
      {rows.filter((y) => y > 214).map((y, i) => <line key={i} x1={0} y1={y} x2={W} y2={y} stroke="#2a2131" strokeWidth={3} />)}
      {/* neon spilled on the wet floor */}
      <g filter="url(#hiblur)" opacity={0.5}><path d="M80,300 L330,300 L240,1100 L-120,1100 Z" fill="#ff4fa8" opacity={0.5} /><path d="M760,300 L980,300 L1200,1000 L860,1000 Z" fill="#4fd8ff" opacity={0.4} /></g>
      {/* his shadow falls over the guard from our side */}
      <ellipse cx={560} cy={1500 - 260 * sm(seg(T, 0, 1.2))} rx={520} ry={330} fill="#000" opacity={0.42} />
    </g>
  );
};
const HighAngle2: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, tr = Math.sin(T * 38) * 1.6, pull = 1.08 - 0.08 * sm(seg(T, 0, S2)), aim = sm(seg(T, 0.3, 1.1));
  return (
    <Svg><g transform={`translate(540 960) scale(${pull}) translate(-540 -960)`}>
      <HighSet T={T} />
      <LitC id="hg" s={3}><FrontFig x={560} y={1300} s={3.4} pr={projHigh(1.0)} who="guard" off={100} legL={[[-34, -10], [-40, 40]]} legR={[[34, -10], [40, 40]]}
        armL={[[-80, -300], [-62 + tr, -392]]} armR={[[80, -300], [62 - tr, -392]]} headDx={tr * 0.6}
        face={<FaceF who="guard" mode="fear" gy={-4} blood={1} />} /></LitC>
      {/* our arm: the sleeve and the pistol come in from the top right, aimed down at him */}
      <g transform={`translate(${lerp(260, 0, aim)} ${lerp(-260, 0, aim)})`}>
        <path d="M1180,-80 L1260,120 L860,520 L760,430 Z" fill="#1e1f24" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M790,400 L880,520 L820,540 L740,450 Z" fill="#33343b" stroke={INK} strokeWidth={6} />
        <circle cx={770} cy={500} r={62} fill="#ffffff" stroke={INK} strokeWidth={10} />
        <path d="M700,470 L770,520 L700,640 L640,600 Z" fill="#26282c" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      </g>
    </g></Svg>
  );
};

/* ================= 6 CUT-AROUND: side -> reverse side -> over his shoulder, a hit in each ================= */
const S6 = 3.4;
const CutAround: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1500, GX = 1720;
  const jab = (at: number) => Math.sin(Math.PI * c01((T - at) / 0.16));
  if (T < 1.05) {   // side
    const j = jab(0.5), hit = T > 0.58 ? Math.sin(Math.PI * seg(T, 0.58, 0.95)) : 0, cam: Cam = { s: 1.35, cx: (HX + GX) / 2 + 20, cy: F12 - 340 }, sk = shake(T, 0.58, 14, 0.25);
    return <Svg><g transform={`translate(${sk[0]} ${sk[1]})`}><SideCam {...cam}><SetCorridor12 f={f} /><Contact x={HX} w={90} /><Contact x={GX} w={90} />
      <LitC id="c1g" s={cam.s}><Guard12 x={GX + 26 * hit} y={F12} flip face={hit > 0.2 ? "pain" : "fury"} lean={-16 * hit} tilt={-24 * hit} legsCustom={WIDE as never} armF={[[40, -350], [70, -400]]} armB={[[30, -340], [60, -392]]} /></LitC>
      <LitC id="c1h" s={cam.s}><Hero12 x={HX} y={F12} face="fury" lean={6 + 16 * j} legsCustom={WIDE as never} armF={la([[40, -350], [70, -400]], [[86, -378], [168, -392]], j)} armB={[[30, -340], [60, -392]]} /></LitC>
      <Impact x={GX - 60} y={F12 - 392} t={T} at={0.58} /></SideCam></g></Svg>;
  }
  if (T < 2.1) {   // reverse: the same corridor seen from the other side (mirrored), closer on the guard
    const u = T - 1.05, j = jab(1.05 + 0.3), hit = u > 0.38 ? Math.sin(Math.PI * c01((u - 0.38) / 0.45)) : 0, cam: Cam = { s: 1.75, cx: GX - 30, cy: F12 - 360 }, sk = shake(T, 1.43, 16, 0.25);
    return <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(${W} 0) scale(-1 1)`}><SideCam {...cam}><SetCorridor12 f={f} /><Contact x={HX} w={90} /><Contact x={GX} w={90} />
      <LitC id="c2g" s={cam.s}><Guard12 x={GX + 30 * hit} y={F12} flip face={hit > 0.2 ? "pain" : "fury"} blood={hit > 0.2 ? 1 : 0} lean={-20 * hit} tilt={-30 * hit} legsCustom={WIDE as never} armF={[[40, -350], [70, -400]]} armB={[[30, -340], [60, -392]]} /></LitC>
      <LitC id="c2h" s={cam.s}><Hero12 x={HX + 40} y={F12} face="fury" lean={6 + 16 * j} legsCustom={WIDE as never} armF={[[30, -340], [60, -392]]} armB={la([[30, -340], [60, -392]], [[70, -330], [160, -330]], j)} /></LitC>
      <Impact x={GX - 50} y={F12 - 330} t={T} at={1.43} /></SideCam></g></Svg>;
  }
  // over his shoulder: the guard faces us, fists up; the back of the hero's head fills the left; his fist comes from us
  const u = T - 2.1, sway = Math.sin(u * 5) * 8, HIT = 0.62, fistK = sm(c01((u - 0.48) / (HIT - 0.48))) * (1 - sm(c01((u - 0.85) / 0.3))), snap = u > HIT ? Math.sin(Math.PI * c01((u - HIT) / 0.5)) : 0;
  const sk = shake(u, HIT, 22, 0.3), fist = lp([250, 1650], [600, 870], fistK);
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]})`}>
      <SoftBack f={f} cx={1900} o={0.3} />
      <LitC id="c3g" s={2.3}><FrontFig x={620 + sway + 50 * snap} y={1960} s={2.35} pr={projFlat} who="guard" legL={[[-36, -110], [-50, 0]]} legR={[[36, -110], [50, 0]]}
        armL={[[-70, -330], [-40, -420]]} armR={[[70, -330], [40, -420]]} headDx={30 * snap} headTilt={20 * snap}
        face={<FaceF who="guard" mode={snap > 0.15 ? "pain" : "fury"} blood={snap > 0.1 ? 1 : 0} />} /></LitC>
      <Impact x={600 + 40 * snap} y={900} t={u} at={HIT} s={1.6} />
      {/* his fist, huge and near, punching away from us (smear while it travels) */}
      {fistK > 0.02 && <g>{fistK < 0.95 && <path d={`M250,1700 L${fist[0]},${fist[1] - 60} L${fist[0]},${fist[1] + 60} L320,1800 Z`} fill="#fdf0ff" opacity={0.35} />}
        <path d={`M120,2000 L${fist[0] - 50},${fist[1] + 20} L${fist[0] + 40},${fist[1] + 90} L330,2050 Z`} fill="#1e1f24" stroke={INK} strokeWidth={10} />
        <circle cx={fist[0]} cy={fist[1]} r={lerp(150, 70, fistK)} fill="#ffffff" stroke={INK} strokeWidth={10} /></g>}
      {/* the back of his head and shoulder, out of focus */}
      <g filter="url(#ots)"><defs><filter id="ots"><feGaussianBlur stdDeviation="5" /></filter></defs>
        <path d="M-140,1920 L-140,1380 Q60,1240 380,1330 Q520,1400 560,1920 Z" fill="#141519" />
        <ellipse cx={170} cy={1120} rx={210} ry={240} fill="#1d1a1f" /><path d="M20,1150 Q60,1380 150,1440 L300,1430 Q340,1300 330,1150 Z" fill="#1d1a1f" />
        <path d="M360,1030 Q390,1150 350,1300" stroke="#ff7fc2" strokeWidth={10} fill="none" opacity={0.7} /></g>
    </g></Svg>
  );
};

/* ================= 7 DUTCH v2: a steady tilt, a slow drift; no shake ================= */
const S7 = 3.0;
const Dutch2: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1580, k = sm(seg(T, 0, S7)), rot = 11 + 2.5 * k, br = Math.sin(T * 3.2) * 1.2;
  const cam = cl({ s: 1.5, cx: HX + 150, cy: F12 - 380 }, { s: 1.68, cx: HX + 120, cy: F12 - 385 }, k);
  return (
    <Svg><g transform={`rotate(${rot} 540 960) translate(540 960) scale(1.3) translate(-540 -960)`}><SideCam {...cam}><SetCorridor12 f={f} /><Contact x={HX} w={90} />
      <LitC id="d2" s={cam.s}><Hero12 x={HX} y={F12} face="cold" lean={2} armF={[AIM1_F[0], [AIM1_F[1][0], AIM1_F[1][1] + br]]} armB={AIM1_B} holdF={<Pistol12 x={AIM1_F[1][0]} y={AIM1_F[1][1] + br} />} /></LitC>
    </SideCam></g></Svg>
  );
};

/* ================= 8 GRIEF v2: he looks at the collar, his knees give, he folds over it; then his face, crying ================= */
const S8 = 6.2, G_CU = 3.5;
const Grief2: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1600;
  const sob = (t: number) => [2.2, 2.8, 3.3, 4.0, 4.7, 5.4].reduce((a, at, n) => { const u = t - at; if (u < 0 || u > 0.55) return a; return a + (0.7 + 0.1 * n) * Math.abs(Math.sin(u * Math.PI * 3.6)) * (1 - u / 0.55); }, 0);
  if (T < G_CU) {
    const buckle = sm(seg(T, 0.9, 1.25)), drop = sm(seg(T, 1.2, 1.5)), fold = sm(seg(T, 1.5, 2.2)), sb = sob(T);
    const legs = drop > 0 ? ll(BUCKLE, KNEEL, drop) : ll(STAND, BUCKLE, buckle);
    const thud = shake(T, 1.5, 10, 0.25);
    const HOLD: Arm = [[46, -320], [62, -330]], CLUTCH_F: Arm = [[40, -318], [30, -352]], CLUTCH_B: Arm = [[24, -318], [20, -350]];
    const cam = cl({ s: 1.45, cx: HX + 40, cy: F12 - 330 }, { s: 1.75, cx: HX + 60, cy: F12 - 250 }, sm(seg(T, 0.8, 2.4)));
    return <Svg><g transform={`translate(${thud[0]} ${thud[1]})`}><SideCam {...cam}><SetCorridor12 f={f} /><Contact x={HX} w={lerp(90, 140, drop)} />
      <LitC id="g2" s={cam.s}><Hero12 x={HX} y={F12 + 6 * sb} face={fold > 0.3 ? "pain" : "soft"} eye={T < 0.9 ? "down" : "shut"} tear={sm(seg(T, 0.3, 1.5))}
        tilt={lerp(14, 34, fold) + 5 * sb} lean={lerp(lerp(4, 10, buckle), 58, fold) + 7 * sb} legsCustom={legs as never}
        armF={la(HOLD, CLUTCH_F, fold)} armB={la([[30, -320], [56, -328]], CLUTCH_B, fold)} holdF={<Collar12 x={lerp(62, 30, fold)} y={lerp(-330, -352, fold)} />} /></LitC>
    </SideCam></g></Svg>;
  }
  const t = T - G_CU, sb = sob(T), ch = Math.sin(T * 31) * 1.5 * (0.4 + sb);
  return (
    <Svg>
      <SoftBack f={f} />
      <g transform={`translate(${ch} ${-10 * sb}) translate(540 0) scale(${1 + 0.05 * sm(c01(t / 2.7))}) translate(-540 0)`}>
        <LitC id="g2c" s={5}><FrontFig x={540} y={850 + 440 * 5.6} s={5.6} pr={projFlat} who="hero" legL={[[-30, -110], [-40, 0]]} legR={[[30, -110], [40, 0]]}
          armL={[[-60, -300], [-50, -230]]} armR={[[60, -300], [50, -230]]} headTilt={8 + 3 * sb}
          face={<FaceF who="hero" mode="cry" o={0.35 + 0.65 * Math.min(1, sb)} t={T} />} /></LitC>
      </g>
    </Svg>
  );
};

/* ================= 9 RAGE v2: the chest heaves faster, the shoulders climb, the fists shake; he lifts his head and roars. Then the face: teeth, then the roar ================= */
const S9 = 5.4, R_CU = 2.9;
const Rage2: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1600;
  if (T < R_CU) {
    const build = sm(seg(T, 0, 2.2)), lift = sm(seg(T, 2.05, 2.3)), rate = 3 + 8 * build, heave = Math.sin(T * rate) * (2 + 6 * build) * (1 - lift);
    const trem = (2 + 8 * build) * Math.sin(T * 70) * Math.sin(T * 13 + 1), hunch = 14 * build * (1 - lift);
    const cam = cl({ s: 1.85, cx: HX + 30, cy: F12 - 360 }, { s: 2.3, cx: HX + 40, cy: F12 - 390 }, sm(seg(T, 0, 2.2)));
    const cam2 = cl(cam, { s: 2.6, cx: HX + 60, cy: F12 - 410 }, sm(seg(T, 2.2, 2.3)) * (1 - sm(seg(T, 2.4, 2.9)) * 0.5));
    const sk = shake(T, 2.25, 18, 0.5);
    const fistL = (x: number, y: number) => <g>{[0, 1, 2].map((i) => <line key={i} x1={x + 16 * Math.cos(i * 2.1 + T * 9)} y1={y + 16 * Math.sin(i * 2.1 + T * 9)} x2={x + 28 * Math.cos(i * 2.1 + T * 9)} y2={y + 28 * Math.sin(i * 2.1 + T * 9)} stroke="#ff9fd0" strokeWidth={3} opacity={0.7 * build} strokeLinecap="round" />)}</g>;
    return <Svg><g transform={`translate(${sk[0]} ${sk[1]})`}><SideCam {...cam2}><SetCorridor12 f={f} />
      <LitC id="r2" s={cam2.s}><Hero12 x={HX} y={F12 - heave * 0.5 - hunch * 0.3} face={lift > 0.4 ? "fury" : "cold"} eye={T < 1.0 ? "down" : "open"}
        tilt={lerp(lerp(10, 22, build), -10, lift)} lean={lerp(6 + heave * 0.35, 18, lift)}
        armF={[[24, -300 - hunch], [34 + trem * 0.4, -232 + trem - hunch * 0.5]]} armB={[[-10, -300 - hunch], [-16 - trem * 0.3, -230 + trem * 0.6 - hunch * 0.5]]} /></LitC>
      {fistL(HX + 34, F12 - 232)}
    </SideCam></g></Svg>;
  }
  const t = T - R_CU, roar = sm(seg(t, 1.1, 1.3)), tr = Math.sin(T * 60) * (1.5 + 4 * roar), sk = shake(t, 1.15, 16, 0.6), push = 1 + 0.06 * sm(c01(t / 2.5)) + 0.05 * roar;
  const flick = roar > 0 && Math.sin(T * 40) > 0.6 ? 0.12 : 0;
  return (
    <Svg>
      <SoftBack f={f} o={0.5 - 0.15 * roar} />
      <g transform={`translate(${tr + sk[0]} ${sk[1]}) translate(540 900) scale(${push}) translate(-540 -900)`}>
        <LitC id="r2c" s={5}><FrontFig x={540} y={880 + 440 * 5.6} s={5.6} pr={projFlat} who="hero" legL={[[-30, -110], [-40, 0]]} legR={[[30, -110], [40, 0]]}
          armL={[[-60, -300], [-50, -230]]} armR={[[60, -300], [50, -230]]} headTilt={-4 * roar} headDy={-10 * roar}
          face={<FaceF who="hero" mode={roar > 0.2 ? "roar" : "grit"} o={roar} t={T} />} /></LitC>
      </g>
      <rect width={W} height={H} fill="#ff4fa8" opacity={flick} />
    </Svg>
  );
};

/* ================= reel v2 ================= */
const pick = (id: string) => LAB.find((s) => s.id === id)!;
export const LAB2: { id: string; title: string; secs: number; el: React.FC<{ f: number }> }[] = [
  { id: "low2", title: "LOW ANGLE v2", secs: S1, el: LowAngle2 },
  { id: "high2", title: "HIGH ANGLE v2", secs: S2, el: HighAngle2 },
  { ...pick("punch"), title: "POWER PUNCH (kept)" },
  { ...pick("track"), title: "TRACKING + DEPTH (kept)" },
  { ...pick("whip"), title: "WHIP PAN (kept)" },
  { id: "cuts", title: "CUT-AROUND (was orbit)", secs: S6, el: CutAround },
  { id: "dutch2", title: "DUTCH TILT v2", secs: S7, el: Dutch2 },
  { id: "grief2", title: "GRIEF v2", secs: S8, el: Grief2 },
  { id: "rage2", title: "RAGE v2", secs: S9, el: Rage2 },
];
const GAP_S = 0.25;
export const LAB2_FRAMES = Math.round(LAB2.reduce((a, s) => a + s.secs + GAP_S, 0) * 60);
const Label: React.FC<{ n: number; text: string; f: number }> = ({ n, text, f }) => (
  <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 70, opacity: Math.min(1, f / 6) }}>
    <div style={{ fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 44, color: "#fff", background: "rgba(0,0,0,0.6)", padding: "12px 30px", borderRadius: 40, letterSpacing: 1 }}>{n} · {text}</div>
  </AbsoluteFill>
);
const One: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2, S = LAB2[i]; return <AbsoluteFill><S.el f={f} /><Label n={i + 1} text={S.title} f={f} /></AbsoluteFill>; };
export const Lab2Shot: React.FC<{ i: number }> = ({ i }) => <One i={i} />;
export const Lab2Reel: React.FC = () => {
  let at = 0;
  return <AbsoluteFill style={{ background: "#000" }}>{LAB2.map((s, i) => { const from = Math.round(at * 60); at += s.secs + GAP_S; return <Sequence key={s.id} from={from} durationInFrames={Math.round(s.secs * 60)}><One i={i} /></Sequence>; })}</AbsoluteFill>;
};
export const _lab2 = { COLLAR_RED };
