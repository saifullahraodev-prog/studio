// Stickbelievable Short #2: Harry Coover and super glue (vertical 1080x1920).
// Art pass v2 (owner 2026-12-01: "proper art, not baby drawn"): every prop is a Toon shape (base colour + shadow side
// + highlight + one ink weight), rooms have depth (back wall, wainscot, window light, blurred far shelves, perspective floor).
// Shots animate on u = t / d so they follow the voice timing of each beat.
import React from "react";
import { ACCENT, Bulb, INK, INK_BACK, Kit, PAPER, PAPER_D, Pose, shadeOf, Stick } from "./char";
import { cl, ez, lerpP, NearGrass, O, P, Paper, popS, rnd, SH, Stamp, SW, T, walkP } from "./morgan";

const RED = ACCENT.scarf, AMBER = "#F2B705", GLASS = "#CFE3EA", WOOD = "#B98F5E", METAL = "#A9B0B3", OLIVE = "#6B7050";
type ShotFn = React.FC<{ t: number; d: number }>;

// ---------- cast (Coover: glasses, side-parted hair, lab coat, blue tie) ----------
const COOVER: Kit = { coat: "lab", shirt: "#F7F4EC", tie: "#2F5D8A", glasses: true, hair: "side" };
const JOYNER: Kit = { coat: "lab", shirt: "#F1EEE6", tie: "#8A3B2F", hair: "crew", stache: true };
const TEAM1: Kit = { coat: "lab", shirt: "#ECE8DF", glasses: true, hair: "bald" };
const TEAM2: Kit = { coat: "lab", shirt: "#EEEAE2", hair: "crew", skin: "#C99A6E" };
const HOST: Kit = { coat: "suit", shirt: "#3C4A5C", bow: true, hair: "crew" };
const MEDIC: Kit = { hat: "medic", shirt: "#66704C" };
const SOLDIER: Kit = { hat: "army", shirt: "#5E6446", skin: "#9C6B48" };
const DOCTOR: Kit = { coat: "lab", shirt: "#F7F7F4", hair: "side", skin: "#B98260" };
const PATIENT: Kit = { shirt: "#7FA7B8", hair: "crew" };

// where a standing stickman's hand / head is (same maths as the rig in char.tsx)
const D = Math.PI / 180;
const handAt = (x: number, y: number, s: number, p: Pose, side: "R" | "L" = "R", flip = false): [number, number] => {
  const a = side === "R" ? p.armR : p.armL, hipY = -152 - p.hipY, sh = [Math.sin(p.lean * D) * 94, hipY - Math.cos(p.lean * D) * 94];
  const hx = sh[0] + Math.sin(a[0] * D) * 64 + Math.sin((a[0] + a[1]) * D) * 60, hy = sh[1] + Math.cos(a[0] * D) * 64 + Math.cos((a[0] + a[1]) * D) * 60;
  return [x + (flip ? -1 : 1) * hx * s, y + hy * s];
};

// ---------- Toon: base colour, shadow side (bottom-right), optional highlight, one ink weight ----------
export const Toon: React.FC<{ d: string; fill: string; id: string; off?: [number, number]; sw?: number; hi?: string; k?: number }> = ({ d, fill, id, off = [12, 12], sw = 6, hi, k = 0.78 }) => (
  <g>
    <defs><clipPath id={`tn-${id}`}><path d={d} /></clipPath></defs>
    <path d={d} fill={shadeOf(fill, k)} />
    <g clipPath={`url(#tn-${id})`}><path d={d} fill={fill} transform={`translate(${-off[0]} ${-off[1]})`} /></g>
    {hi && <path d={hi} fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />}
    <path d={d} fill="none" stroke={INK} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);
const rr = (x: number, y: number, w: number, h: number, r = 10) => `M${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;

// ---------- sets ----------
const LabRoom: React.FC<{ wall?: string; floorY?: number; window?: boolean; shelves?: boolean }> = ({ wall = "#E6DDCB", floorY = 1300, window = true, shelves = true }) => (
  <g>
    <rect x={-200} y={-200} width={SW + 400} height={floorY + 200} fill={wall} />
    <rect x={-200} y={floorY - 230} width={SW + 400} height={230} fill={shadeOf(wall, 0.9)} />
    <path d={`M-200 ${floorY - 230} H ${SW + 200}`} {...O(5)} opacity={0.5} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={30 + i * 180} y={floorY - 200} width={140} height={170} rx={6} fill="none" stroke={INK} strokeWidth={3} opacity={0.18} />)}
    {window && <g>
      <path d={`M120 560 H 420 V 900 H 120 Z`} fill="#F7F1DF" {...O(6)} />
      <path d="M270 560 V 900 M120 730 H 420" {...O(5)} />
      <path d={`M120 900 L 420 900 L 760 ${floorY + 200} L 260 ${floorY + 200} Z`} fill="#FFF6D8" opacity={0.28} />
    </g>}
    {shelves && <g filter="url(#farBlur)" opacity={0.55}>
      <path d="M560 700 H 1000 M560 860 H 1000" {...O(6)} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={580 + i * 46} y={700 - 40 - (i % 3) * 14} width={30} height={40 + (i % 3) * 14} rx={5} fill={["#9cc0d4", "#d9c48c", "#c9a3a3"][i % 3]} {...O(3)} />)}
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={590 + i * 70} y={860 - 60} width={44} height={60} rx={6} fill={["#d9c48c", "#9cc0d4"][i % 2]} {...O(3)} />)}
    </g>}
    <rect x={-200} y={floorY} width={SW + 400} height={SH - floorY + 200} fill="#CDBB9C" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${540 + (i - 5.5) * 60} ${floorY} L ${540 + (i - 5.5) * 260} ${SH + 100}`} stroke={INK} strokeWidth={3} opacity={0.12} />)}
    <path d={`M-200 ${floorY} H ${SW + 200}`} {...O(7)} />
  </g>
);
const Bench: React.FC<{ x: number; y: number; w: number; id: string }> = ({ x, y, w, id }) => (
  <g>
    <Toon id={`${id}l`} d={rr(x + 24, y + 30, 34, 280, 6)} fill={shadeOf(WOOD, 0.85)} />
    <Toon id={`${id}r`} d={rr(x + w - 58, y + 30, 34, 280, 6)} fill={shadeOf(WOOD, 0.85)} />
    <Toon id={`${id}d`} d={rr(x + w * 0.3, y + 34, w * 0.4, 90, 6)} fill={WOOD} />
    <circle cx={x + w * 0.5} cy={y + 80} r={8} fill={INK} />
    <Toon id={`${id}t`} d={rr(x, y, w, 40, 8)} fill={WOOD} off={[0, 10]} hi={`M${x + 20} ${y + 10} H ${x + w * 0.5}`} />
  </g>
);
const Beaker: React.FC<{ x: number; y: number; s?: number; liquid?: string; id: string }> = ({ x, y, s = 1, liquid = "#9cc0d4", id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 -100 L -40 -10 Q -40 0 -30 0 L 30 0 Q 40 0 40 -10 L 40 -100" fill={GLASS} fillOpacity={0.5} />
    <path d="M-38 -50 L -38 -10 Q -38 -2 -30 -2 L 30 -2 Q 38 -2 38 -10 L 38 -50 Z" fill={liquid} opacity={0.85} />
    <path d="M-40 -100 L -40 -10 Q -40 0 -30 0 L 30 0 Q 40 0 40 -10 L 40 -100 M-50 -100 H 50" fill="none" {...O(6)} />
    <path d="M-26 -88 V -24" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    {[-80, -64].map((yy) => <path key={yy} d={`M18 ${yy} H 34`} {...O(3)} opacity={0.6} />)}
    <title>{id}</title>
  </g>
);
const GlueBottle: React.FC<{ x: number; y: number; s?: number; rot?: number; label?: string; dust?: number; id: string }> = ({ x, y, s = 1, rot = 0, label, dust = 0, id }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Toon id={`${id}b`} d="M-34 0 L -34 -96 Q -34 -112 -18 -116 L -12 -130 H 12 L 18 -116 Q 34 -112 34 -96 L 34 0 Z" fill="#EFE9DA" hi="M-20 -100 V -14" />
    <Toon id={`${id}c`} d="M-12 -130 L -8 -170 Q 0 -178 8 -170 L 12 -130 Z" fill={RED} off={[4, 6]} />
    <rect x={-30} y={-80} width={60} height={46} fill={PAPER} {...O(4)} />
    {label && <T x={0} y={-50} size={18} w={800}>{label}</T>}
    {dust > 0 && <g opacity={dust}><path d="M-38 -96 Q -10 -108 38 -98 L 34 -88 Q 0 -96 -34 -86 Z" fill="#B8AE9C" />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={(rnd(i + 5) - 0.5) * 70} cy={-10 - rnd(i + 9) * 90} r={2 + rnd(i) * 3} fill="#9b927f" />)}</g>}
  </g>
);
const Cobweb: React.FC<{ x: number; y: number; s: number; k: number; flip?: boolean }> = ({ x, y, s, k, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`} opacity={k} fill="none" stroke={INK} strokeWidth={2.5}>
    {[0, 20, 45, 70, 90].map((a) => <path key={a} d={`M0 0 L ${Math.cos(a * D) * 150} ${Math.sin(a * D) * 150}`} />)}
    {[40, 80, 120].map((r) => <path key={r} d={[0, 20, 45, 70, 90].map((a, i) => `${i ? "Q" + (Math.cos((a - 10) * D) * r * 0.8) + " " + (Math.sin((a - 10) * D) * r * 0.8) : "M"} ${Math.cos(a * D) * r} ${Math.sin(a * D) * r}`).join(" ")} />)}
  </g>
);
const Calendar: React.FC<{ x: number; y: number; year: string; s?: number; flip?: number }> = ({ x, y, year, s = 1, flip = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-110} width={180} height={220} fill={INK} opacity={0.15} transform="translate(8 10)" />
    <rect x={-90} y={-110} width={180} height={220} fill="#FBF8F1" {...O(6)} />
    <rect x={-90} y={-110} width={180} height={56} fill={RED} {...O(6)} />
    <T x={0} y={-70} size={30} color={PAPER} w={800}>YEAR</T>
    <T x={0} y={40} size={62} w={800}>{year}</T>
    {flip > 0 && <path d={`M-90 -54 H 90 V ${-54 + 160 * (1 - flip)} H -90 Z`} fill="#F1ECE0" {...O(4)} opacity={0.95} />}
    {[-50, 50].map((cx) => <circle key={cx} cx={cx} cy={-110} r={9} fill={INK} />)}
  </g>
);
const GunSight: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Toon id="gs" d="M-90 -22 H 70 Q 80 -22 80 -12 V 12 Q 80 22 70 22 H -90 Q -100 22 -100 12 V -12 Q -100 -22 -90 -22 Z" fill="#4E5356" hi="M-80 -12 H 50" />
    <ellipse cx={80} cy={0} rx={10} ry={30} fill={GLASS} {...O(5)} /><ellipse cx={-100} cy={0} rx={8} ry={24} fill={GLASS} {...O(5)} />
    <path d="M-30 -22 V -40 H 10 V -22" fill="#4E5356" {...O(5)} />
  </g>
);
const Rifle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Toon id="rf1" d="M-260 -10 L -120 -24 L 60 -24 L 60 -4 L -110 0 L -150 34 L -250 40 Z" fill="#8A5A34" hi="M-240 -2 L -130 -14" />
    <Toon id="rf2" d="M50 -30 H 300 V -16 H 50 Z" fill="#4E5356" off={[0, 4]} />
    <path d="M-40 0 Q -36 24 -20 26" fill="none" {...O(6)} />
  </g>
);
const Jet: React.FC<{ x: number; y: number; s?: number; glint?: number }> = ({ x, y, s = 1, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Toon id="jt3" d="M-120 -10 L 40 -150 L 110 -150 L 40 -10 Z" fill="#9AA3A8" />
    <Toon id="jt1" d="M-420 10 Q -420 -40 -340 -50 L 300 -60 Q 400 -56 440 -20 Q 400 20 300 30 L -340 40 Q -420 50 -420 10 Z" fill="#C3CACD" hi="M-330 -36 L 280 -46" />
    <Toon id="jt2" d="M-420 0 L -470 -130 L -400 -130 L -330 -40 Z" fill="#AEB6BA" />
    <Toon id="jt4" d="M-60 20 L 60 140 L 130 140 L 80 20 Z" fill="#9AA3A8" />
    <path d="M150 -56 Q 220 -150 320 -60" fill={GLASS} fillOpacity={0.75} {...O(6)} />
    <path d="M190 -80 Q 220 -118 262 -110" fill="none" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.6 + 0.4 * glint} />
    {glint > 0 && <g transform="translate(250 -110)" opacity={glint}>{[0, 45, 90, 135].map((a) => <path key={a} d={`M${Math.cos(a * D) * -40} ${Math.sin(a * D) * -40} L ${Math.cos(a * D) * 40} ${Math.sin(a * D) * 40}`} stroke="#ffffff" strokeWidth={a % 90 ? 4 : 7} strokeLinecap="round" />)}</g>}
    <path d="M440 -20 L 470 -20" {...O(6)} />
    <T x={-180} y={14} size={40} w={800} color="#5A6367">U.S. AIR FORCE</T>
  </g>
);
// refractometer: base block, lower prism, hinged upper prism (open 0..1), eyepiece
const Refract: React.FC<{ x: number; y: number; s?: number; open: number; lift?: number; rot?: number }> = ({ x, y, s = 1, open, lift = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y - lift}) rotate(${rot}) scale(${s})`}>
    <Toon id="rb" d={rr(-200, -120, 400, 120, 16)} fill="#5F7A6E" hi="M-180 -100 H 60" />
    <Toon id="rt" d="M120 -120 L 160 -330 L 210 -330 L 190 -120 Z" fill="#4F665C" />
    <Toon id="re" d={rr(140, -380, 90, 54, 12)} fill="#3E4F47" />
    <Toon id="rl" d="M-150 -120 L -150 -170 L 40 -170 L 40 -120 Z" fill="#7B868A" off={[6, 6]} />
    <path d="M-140 -168 L 30 -168 L 30 -150 L -140 -150 Z" fill={GLASS} {...O(4)} />
    <g transform={`rotate(${-62 * open} -150 -170)`}>
      <path d="M-140 -172 L 30 -172 L 30 -190 L -140 -190 Z" fill={GLASS} {...O(4)} />
      <Toon id="ru" d="M-150 -190 L -150 -240 L 40 -240 L 40 -190 Z" fill="#7B868A" off={[6, 6]} />
      <Toon id="rh" d={rr(40, -232, 60, 28, 8)} fill="#3E4F47" off={[3, 3]} />
    </g>
    <circle cx={-150} cy={-180} r={12} fill={INK} />
    <T x={0} y={-50} size={30} color={PAPER} w={800}>REFRACTOMETER</T>
  </g>
);
const Stopwatch: React.FC<{ x: number; y: number; s?: number; a: number }> = ({ x, y, s = 1, a }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Toon id="swb" d="M-14 -126 H 14 V -100 H -14 Z" fill={METAL} off={[3, 3]} />
    <Toon id="swc" d="M0 -100 A 100 100 0 1 1 -0.1 -100 Z" fill="#F6F2E8" off={[8, 8]} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${Math.sin(i * 30 * D) * 80} ${-Math.cos(i * 30 * D) * 80} L ${Math.sin(i * 30 * D) * 70} ${-Math.cos(i * 30 * D) * 70}`} {...O(i % 3 ? 3 : 6)} />)}
    <path d={`M0 0 L ${Math.sin(a * D) * 66} ${-Math.cos(a * D) * 66}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
    <circle r={10} fill={INK} />
  </g>
);
const NoIcon: React.FC<{ x: number; y: number; s: number; kind: "heat" | "clamp" | "stitch"; cross: number }> = ({ x, y, s, kind, cross }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={90} fill="#FBF8F1" {...O(6)} />
    {kind === "heat" && <Toon id="fl" d="M0 60 Q -50 50 -46 0 Q -40 -40 -6 -70 Q -10 -30 14 -20 Q 20 -46 40 -50 Q 54 0 46 24 Q 34 58 0 60 Z" fill="#F29E38" off={[6, 6]} />}
    {kind === "clamp" && <g><Toon id="cl1" d="M-50 -60 H 40 V -36 H -26 V 36 H 40 V 60 H -50 Z" fill="#5A6F8C" off={[5, 5]} /><path d="M30 -36 V 36" {...O(10)} /><path d="M10 0 H 60" {...O(8)} /></g>}
    {kind === "stitch" && <g><path d="M-60 40 Q 0 -60 60 -40" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="10 8" /><Toon id="nd" d="M40 -60 L 70 -40 L -40 60 L -50 56 Z" fill={METAL} off={[3, 3]} /></g>}
    <path d={`M-64 -64 L ${-64 + 128 * cross} ${-64 + 128 * cross}`} stroke={RED} strokeWidth={18} strokeLinecap="round" />
    <circle r={90} fill="none" stroke={RED} strokeWidth={cross > 0 ? 12 : 0} opacity={cross} />
  </g>
);
const OldTV: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Toon id="tvb" d={rr(-420, -380, 840, 720, 50)} fill="#8A5A34" hi="M-380 -340 H 200" />
    <defs><filter id="tvGrey"><feColorMatrix type="saturate" values="0.12" /></filter>
      <radialGradient id="tvGlow" cx="40%" cy="35%" r="70%"><stop offset="0%" stopColor="#ffffff" stopOpacity={0.25} /><stop offset="100%" stopColor="#000000" stopOpacity={0.25} /></radialGradient></defs>
    <defs><clipPath id="tvscr"><path d={rr(-360, -320, 600, 520, 70)} /></clipPath></defs>
    <g clipPath="url(#tvscr)"><rect x={-360} y={-320} width={600} height={520} fill="#C9CCC6" />{children}
      {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M-360 ${-320 + i * 13} H 240`} stroke={INK} strokeWidth={2} opacity={0.08} />)}
      <rect x={-360} y={-320} width={600} height={520} fill="url(#tvGlow)" /></g>
    <path d={rr(-360, -320, 600, 520, 70)} fill="none" {...O(9)} />
    {[-210, -100].map((yy) => <g key={yy}><circle cx={330} cy={yy} r={36} fill="#3E3A34" {...O(5)} /><path d={`M330 ${yy} L 352 ${yy - 18}`} stroke={PAPER} strokeWidth={5} strokeLinecap="round" /></g>)}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M290 ${40 + i * 24} H 370`} {...O(5)} opacity={0.6} />)}
    <path d="M-300 340 L -330 400 M300 340 L 330 400" {...O(12)} />
  </g>
);
const Leaf: React.FC<{ x: number; y: number; s: number; rot: number; c?: string; id: string }> = ({ x, y, s, rot, c = "#4F6B3A", id }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Toon id={id} d="M0 0 Q 80 -90 220 -40 Q 120 40 0 0 Z" fill={c} off={[4, 10]} />
    <path d="M10 -2 Q 100 -30 200 -38" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
  </g>
);
const Medal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 -120 L 0 -20 L 30 -120" fill="none" stroke="#2F5D8A" strokeWidth={22} />
    <Toon id="md" d="M0 -40 A 56 56 0 1 1 -0.1 -40 Z" fill="#E2B84A" off={[6, 6]} hi="M-26 -10 Q -20 -30 0 -34" />
    <circle cx={0} cy={16} r={34} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
    <path d="M0 -4 L 8 12 L 26 14 L 12 26 L 16 44 L 0 34 L -16 44 L -12 26 L -26 14 L -8 12 Z" fill="#C99A2E" />
  </g>
);
const Badge: React.FC<{ x: number; y: number; s: number; text: string; color?: string; rot?: number }> = ({ x, y, s, text, color = RED, rot = -8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-60} width={240} height={120} rx={18} fill={color} {...O(7)} />
    <T x={0} y={26} size={78} color={PAPER} w={800}>{text}</T>
  </g>
);

// ---------- shots ----------
const C1: ShotFn = ({ t, d }) => {
  const u = t / d, open = ez(u / 0.3), pop = ez((u - 0.32) / 0.15);
  return (
    <g>
      <rect x={-200} y={-200} width={SW + 400} height={1000} fill="#E9E1D0" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-20 + i * 150} y={560} width={120} height={120} fill="#F4EEE2" stroke={INK} strokeWidth={2} opacity={0.4} />)}
      <Toon id="ctop" d={rr(-40, 780, SW + 80, 46, 6)} fill="#D8CDB8" off={[0, 10]} hi="M40 792 H 700" />
      <rect x={-40} y={826} width={SW + 80} height={1200} fill="#C29A6B" />
      <path d={`M-40 826 H ${SW + 40}`} {...O(6)} />
      {[[-20, 880, 330], [750, 880, 330]].map(([x, y, w], i) => <Toon key={i} id={`cd${i}`} d={rr(x, y, w, 520, 10)} fill="#B88E5E" />)}
      {/* drawer slides out toward us */}
      <g transform={`translate(540 ${1000 + 120 * open}) scale(${1 + 0.18 * open})`}>
        <path d={`M-200 -60 L 200 -60 L ${230} ${-60 + 80 * open} L -230 ${-60 + 80 * open} Z`} fill="#5C4630" {...O(5)} />
        <Toon id="dr" d={rr(-230, -60 + 80 * open, 460, 150, 12)} fill="#C79D6B" hi={`M-200 ${-40 + 80 * open} H 100`} />
        <Toon id="dh" d={rr(-60, 0 + 80 * open, 120, 24, 12)} fill={METAL} off={[3, 3]} />
        {/* glue tube pops up */}
        <g transform={`translate(0 ${-60 + 80 * open - 140 * pop}) rotate(${-14 * pop}) scale(${0.3 + 0.7 * pop})`} opacity={pop}>
          <Toon id="gt" d="M-60 0 L -46 -170 Q -44 -186 -28 -188 L 28 -188 Q 44 -186 46 -170 L 60 0 Z" fill="#F4F1EA" hi="M-36 -160 L -46 -20" />
          <path d="M-58 -10 H 58 L 60 0 H -60 Z" fill={INK} />
          <rect x={-46} y={-140} width={92} height={70} fill={RED} {...O(4)} /><T x={0} y={-94} size={26} color={PAPER} w={800}>GLUE</T>
          <Toon id="gc" d="M-18 -188 L -14 -250 Q 0 -262 14 -250 L 18 -188 Z" fill={RED} off={[4, 4]} />
        </g>
      </g>
      <Stick trait="scarf" pose={P({ lean: -2, tilt: 6, armR: [150, 10], armL: [-20, 30] })} expr="sly" id="c1s" x={900} y={1500} s={0.95} t={t} look={-4} />
      <Badge x={860} y={860} s={popS(t, d * 0.62)} text="×2" />
    </g>
  );
};
const C2: ShotFn = ({ t, d }) => {
  const u = t / d, pose = lerpP(P({ armR: [40, 20], armL: [-10, 20] }), P({ lean: -4, tilt: -14, armR: [150, -10], armL: [40, 60] }), ez((u - 0.1) / 0.25));
  const h = handAt(560, 1330, 1.25, pose);
  return (
    <g>
      <LabRoom />
      <Calendar x={860} y={620} year="1942" s={0.9} />
      <Bench x={600} y={1120} w={440} id="c2b" />
      <Rifle x={820} y={1104} s={0.62} />
      <Beaker x={1000} y={1120} s={0.7} id="c2k" />
      <Stick trait="none" pose={pose} expr="determined" id="c2c" x={560} y={1330} s={1.25} t={t} kit={COOVER} look={2} />
      <GunSight x={h[0]} y={h[1] - 10} s={0.75} rot={-20 * ez((u - 0.1) / 0.25)} />
      <g opacity={ez((u - 0.45) / 0.15)}><path d={`M300 760 L ${h[0] + 60} ${h[1] - 40}`} stroke="#FFF3C4" strokeWidth={30} opacity={0.6} strokeLinecap="round" /></g>
    </g>
  );
};
const C3: ShotFn = ({ t, d }) => {
  const u = t / d, drop = ez((u - 0.05) / 0.12), shake = Math.sin(t * 0.9) * 14 * cl((u - 0.3) * 4);
  const pose = P({ lean: -6, tilt: -10, armR: [100 + shake * 0.6, -30], armL: [-30, 60] });
  const h = handAt(360, 1500, 1.4, pose);
  const st = [0.3, 0.5, 0.68].map((a) => ez((u - a) / 0.08));
  return (
    <g>
      <LabRoom window={false} floorY={1500} />
      <Bench x={-40} y={1260} w={1160} id="c3b" />
      {/* dropper drips one drop */}
      <g transform={`translate(${h[0] + 40} ${560 + 60 * ez(u / 0.08)})`}><Toon id="dp" d="M-14 0 V 120 L 0 170 L 14 120 V 0 Z" fill={GLASS} off={[4, 4]} /><Toon id="dpb" d={rr(-24, -70, 48, 74, 20)} fill={RED} off={[4, 4]} /></g>
      {drop < 1 && <circle cx={h[0] + 40} cy={740 + 360 * drop} r={12} fill="#E9F2F5" {...O(4)} />}
      <Stick trait="none" pose={pose} expr={u > 0.3 ? "shocked" : "calm"} id="c3c" x={360} y={1500} s={1.4} t={t} kit={COOVER} look={4} />
      <g transform={`translate(${h[0] + 10} ${h[1] + 60})`}>
        <Beaker x={0} y={0} s={1} id="c3k" />
        <g opacity={st[0]} transform={`translate(52 -40) rotate(${30 + shake})`}><Toon id="tw" d="M0 -6 L 160 -16 L 160 -8 L 0 6 Z" fill={METAL} off={[2, 3]} /></g>
        <g opacity={st[1]} transform={`translate(-40 0) rotate(${-18 + shake * 0.5})`}><Toon id="nb" d={rr(-150, 0, 140, 180, 6)} fill="#D9C59A" hi="M-130 30 H -40" />
          {[40, 70, 100, 130].map((yy) => <path key={yy} d={`M-136 ${yy} H -24`} {...O(3)} opacity={0.4} />)}</g>
        <g opacity={st[2]} transform={`translate(70 40) rotate(${12 - shake})`}><Toon id="sp" d="M0 0 L 140 0 L 150 20 L 0 20 Z" fill="#9AA3A8" off={[2, 3]} /></g>
      </g>
      {[0, 1, 2].map((i) => <g key={i} opacity={st[i]}><path d={`M${h[0] + 160 + i * 30} ${h[1] - 20 - i * 60} q 30 -10 40 -40`} fill="none" {...O(5)} /></g>)}
    </g>
  );
};
const C4: ShotFn = ({ t, d }) => {
  const u = t / d, reach = ez(u / 0.2), walk = ez((u - 0.35) / 0.5), age = ez((u - 0.3) / 0.55);
  const pose = walk > 0 ? walkP(t, 8) : lerpP(P({}), P({ lean: -4, tilt: -12, armR: [170, -10], armL: [-20, 20] }), reach * (1 - ez((u - 0.25) / 0.1)));
  return (
    <g>
      <LabRoom window={false} shelves={false} />
      <Toon id="sh" d={rr(380, 820, 520, 30, 4)} fill={WOOD} off={[0, 8]} />
      <path d="M420 850 L 440 900 M860 850 L 840 900" {...O(8)} />
      {[[430, 820], [520, 820], [800, 820]].map(([x, y], i) => <Toon key={i} id={`jr${i}`} d={rr(x, y - 70 - i * 10, 50, 70 + i * 10, 8)} fill={["#9cc0d4", "#d9c48c", "#c9a3a3"][i]} off={[5, 5]} />)}
      <GlueBottle x={660} y={820} s={0.8} dust={age} id="c4g" />
      <Cobweb x={900} y={850} s={0.9} k={age} flip />
      <Cobweb x={382} y={850} s={0.7} k={age * 0.8} />
      <Calendar x={220} y={620} year={String(1942 + Math.floor(age * 8.99))} s={0.75} flip={(age * 9) % 1} />
      <Stick trait="none" pose={pose} expr={walk > 0 ? "calm" : "worried"} id="c4c" x={620 - walk * 700} y={1330} s={1.25} t={t} kit={COOVER} flip={walk > 0} />
    </g>
  );
};
const C5: ShotFn = ({ t, d }) => {
  const u = t / d;
  return (
    <g>
      <rect x={-200} y={-200} width={SW + 400} height={1400} fill="#DDE3E2" />
      {/* hangar */}
      <path d="M-100 1200 L -100 640 Q 540 380 1180 640 L 1180 1200 Z" fill="#CBC4B4" {...O(6)} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-60 + i * 160} 1200 V ${640 - Math.sin(((i + 0.5) / 8) * Math.PI) * 200}`} stroke={INK} strokeWidth={3} opacity={0.15} />)}
      <rect x={-200} y={1200} width={SW + 400} height={900} fill="#B9B4A8" /><path d={`M-200 1200 H ${SW + 200}`} {...O(7)} />
      <g transform={`translate(${560 - 120 * (1 - ez(u / 0.3))} 1000)`}><Jet x={0} y={0} s={1.02} glint={ez((u - 0.5) / 0.1) * (1 - ez((u - 0.75) / 0.15))} /></g>
      <Calendar x={180} y={640} year="1951" s={0.75} />
      {[[200, TEAM1, "c5a"], [330, COOVER, "c5c"], [460, TEAM2, "c5b"]].map(([x, kit, id], i) =>
        <Stick key={id as string} trait="none" pose={P({ armR: i === 1 ? [120, 10] : [10, 20], armL: [-10, 20] })} expr="determined" id={id as string} x={x as number} y={1460} s={0.82} t={t} kit={kit as Kit} look={4} />)}
    </g>
  );
};
const C6: ShotFn = ({ t, d }) => {
  const u = t / d, drop = ez((u - 0.3) / 0.15), close = ez((u - 0.62) / 0.15);
  return (
    <g>
      <LabRoom window={false} floorY={1460} />
      <Bench x={-40} y={1180} w={1160} id="c6b" />
      <Refract x={600} y={1180} s={1.3} open={1 - close} />
      <Stick trait="none" pose={P({ lean: 8, tilt: 8, armR: [130, -20], armL: [-10, 30] })} expr="calm" id="c6j" x={160} y={1460} s={1.15} t={t} kit={JOYNER} look={5} />
      {/* dropper over the lower prism */}
      <g transform={`translate(${560} ${640 + 120 * ez(u / 0.25) - 160 * close})`} opacity={1 - close}><Toon id="dp6" d="M-14 0 V 120 L 0 170 L 14 120 V 0 Z" fill={GLASS} off={[4, 4]} /><Toon id="dp6b" d={rr(-24, -70, 48, 74, 20)} fill={RED} off={[4, 4]} /></g>
      {drop > 0 && drop < 1 && <circle cx={560} cy={930 + 160 * drop} r={12} fill="#E9F2F5" {...O(4)} />}
      {drop >= 1 && <ellipse cx={560} cy={1093} rx={36 * (1 - close * 0.3)} ry={8} fill="#E9F2F5" {...O(3)} />}
      <g opacity={ez((u - 0.15) / 0.1)}><path d="M780 820 L 700 930" {...O(6)} /><T x={800} y={800} size={48} anchor="start" w={800}>PRISMS</T></g>
      <g opacity={ez((u - 0.1) / 0.1)}><rect x={760} y={1300} width={260} height={80} rx={10} fill="#FBF8F1" {...O(5)} /><T x={890} y={1356} size={42} color={RED} w={800}>$$$</T></g>
    </g>
  );
};
const C7: ShotFn = ({ t, d }) => {
  const u = t / d, pull = ez((u - 0.1) / 0.3), lift = ez((u - 0.45) / 0.2) * 70, wob = Math.sin(t * 1.3) * 3 * pull;
  return (
    <g>
      <LabRoom window={false} floorY={1460} />
      <Bench x={-40} y={1180} w={1160} id="c7b" />
      <Refract x={620} y={1180} s={1.3} open={0} lift={lift} rot={wob - lift * 0.08} />
      <Stick trait="none" pose={P({ lean: -16, tilt: -10, hipY: 20, armR: [96, 0], armL: [84, 10], legL: [-30, 10], legR: [24, -20] })} expr="angry" id="c7j" x={330 - pull * 30} y={1460} s={1.2} t={t} kit={JOYNER} look={5} />
      {pull > 0.5 && [0, 1].map((i) => <path key={i} d={`M${300 - i * 40} ${940 - i * 20} q -8 18 0 26 q 8 -8 0 -26`} fill="#9cc0d4" {...O(3)} transform={`translate(0 ${(t * 3 + i * 20) % 40})`} />)}
      <g transform={`translate(620 ${880 - lift})`} opacity={ez((u - 0.55) / 0.1)}><rect x={-150} y={-56} width={300} height={100} rx={14} fill={RED} {...O(6)} transform="rotate(-6)" /><T x={0} y={18} size={64} color={PAPER} rot={-6} w={800}>STUCK!</T></g>
    </g>
  );
};
const C8: ShotFn = ({ t, d }) => {
  const u = t / d, lit = popS(t, d * 0.3), cross = (a: number) => ez((u - a) / 0.07);
  return (
    <g>
      <LabRoom shelves={false} />
      {[[150, TEAM1, "c8a"], [930, TEAM2, "c8b"]].map(([x, kit, id], i) =>
        <Stick key={id as string} trait="none" pose={P({ lean: -6, tilt: 16, armR: [140, 60], armL: [-10, 20] })} expr="worried" id={id as string} x={x as number} y={1440} s={0.95} t={t} kit={kit as Kit} flip={i === 1} />)}
      <Stick trait="none" pose={u > 0.3 ? P({ lean: -3, tilt: 9, armL: [-34, 98], armR: [150, 10] }) : P({ armR: [120, 90] })} expr={u > 0.3 ? "happy" : "worried"} id="c8c" x={540} y={1440} s={1.15} t={t} kit={COOVER} />
      <Bulb x={540} y={880} acc={RED} s={1.1 * lit} />
      <g opacity={ez((u - 0.45) / 0.08)}><Stopwatch x={200} y={720} s={0.7} a={(t * 12) % 360} /></g>
      <g opacity={ez((u - 0.62) / 0.06)}><NoIcon x={540} y={650} s={0.7} kind="heat" cross={cross(0.68)} /></g>
      <g opacity={ez((u - 0.78) / 0.06)}><NoIcon x={880} y={720} s={0.7} kind="clamp" cross={cross(0.84)} /></g>
    </g>
  );
};
const C9: ShotFn = ({ t, d }) => {
  const u = t / d, slide = ez((u - 0.15) / 0.25);
  return (
    <g>
      <rect x={-200} y={-200} width={SW + 400} height={2400} fill="#E7DCC6" />
      {[620, 960, 1300].map((y, i) => <g key={y}><Toon id={`ss${i}`} d={rr(-40, y, SW + 80, 34, 4)} fill={WOOD} off={[0, 8]} />
        {i !== 1 && Array.from({ length: 6 }).map((_, k) => <Toon key={k} id={`sp${i}${k}`} d={rr(60 + k * 170, y - 120 + (k % 2) * 20, 90, 120 - (k % 2) * 20, 10)} fill={["#9cc0d4", "#d9c48c", "#c9a3a3", "#b5c49a"][(k + i) % 4]} off={[6, 6]} />)}</g>)}
      <g transform={`translate(${540 + 700 * (1 - slide)} 960)`}><GlueBottle x={0} y={0} s={1.6} label="EASTMAN 910" id="c9g" /></g>
      <g transform={`translate(760 ${1060}) rotate(${-10 + Math.sin(t * 0.2) * 8 * (1 - ez((u - 0.5) / 0.3))})`} opacity={ez((u - 0.4) / 0.1)}>
        <path d="M-60 -60 L 0 -90" {...O(3)} /><Toon id="tag" d="M-60 -70 L 80 -70 L 110 -30 L 80 10 L -60 10 Z" fill="#F6EFD9" off={[4, 6]} /><T x={10} y={-16} size={44} w={800}>NEW!</T></g>
      <Badge x={300} y={760} s={popS(t, d * 0.05)} text="1958" color={INK} rot={-6} />
    </g>
  );
};
const C10: ShotFn = ({ t, d }) => {
  const u = t / d, up = ez((u - 0.45) / 0.25), clap = ez((u - 0.75) / 0.08);
  return (
    <g>
      <rect x={-200} y={-200} width={SW + 400} height={2400} fill="#D9CDB6" />
      <path d="M-200 1420 H 1280" {...O(6)} /><rect x={-200} y={1420} width={SW + 400} height={800} fill="#B79C72" />
      <OldTV x={540} y={1040} s={1.05}>
        <g filter="url(#tvGrey)">
          <rect x={-360} y={-320} width={600} height={520} fill="#B8B6AE" />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-340 + i * 110} -320 q 20 260 0 520`} fill="none" stroke={INK} strokeWidth={4} opacity={0.25} />)}
          <rect x={-360} y={120} width={600} height={80} fill="#8F8C84" />
          <Toon id="crane" d="M-330 -300 H 160 V -276 H -330 Z" fill="#7E7C76" off={[0, 4]} />
          <path d={`M-60 -276 V ${-190 - 60 * up}`} {...O(5)} />
          <rect x={-90} y={-190 - 60 * up} width={60} height={18} fill="#6C6A64" {...O(4)} /><rect x={-90} y={-170 - 60 * up} width={60} height={18} fill="#6C6A64" {...O(4)} />
          <g transform={`translate(0 ${-60 * up})`}><Stick trait="none" pose={P({ hipY: 0, armR: [176, 0], armL: [-176, 0], legL: [-8 + Math.sin(t * 0.3) * 8 * up, 6], legR: [8 - Math.sin(t * 0.3) * 8 * up, -6] })} expr={up > 0.3 ? "happy" : "shocked"} id="c10h" x={-60} y={130} s={0.62} t={t} kit={HOST} shadow={false} /></g>
          <Stick trait="none" pose={P({ armR: [100, 10], armL: [-10, 20] })} expr="sly" id="c10c" x={140} y={150} s={0.56} t={t} kit={COOVER} />
        </g>
      </OldTV>
      <g opacity={ez((u - 0.05) / 0.1)}><rect x={150} y={540} width={240} height={70} rx={10} fill="#3E3A34" {...O(5)} /><T x={270} y={588} size={34} color="#F4F1EA" w={800}>LIVE · 1959</T></g>
      <g opacity={clap}><rect x={620} y={540} width={330} height={70} rx={10} fill={RED} {...O(5)} /><T x={785} y={588} size={34} color={PAPER} w={800}>APPLAUSE</T></g>
      <Badge x={860} y={1300} s={popS(t, d * 0.5) * 0.8} text="1 DROP" />
    </g>
  );
};
const C11: ShotFn = ({ t, d }) => {
  const u = t / d, spray = cl((u - 0.35) / 0.1) * (1 - cl((u - 0.7) / 0.08)), heal = ez((u - 0.6) / 0.15);
  const mp = P({ lean: 14, tilt: 6, hipY: 40, armR: [80, 0], armL: [40, 40], legL: [-40, -60], legR: [50, -80] });
  const h = handAt(380, 1420, 1.15, mp);
  return (
    <g>
      <rect x={-200} y={-200} width={SW + 400} height={2400} fill="#C9D1B4" />
      <g filter="url(#farBlur)" opacity={0.7}>{Array.from({ length: 10 }).map((_, i) => <Leaf key={i} id={`fl${i}`} x={-80 + i * 130} y={700 + (i % 3) * 90} s={1.1} rot={-30 - (i % 4) * 30} c="#8AA070" />)}</g>
      <rect x={-200} y={1420} width={SW + 400} height={800} fill="#9A8A64" /><path d={`M-200 1420 H ${SW + 200}`} {...O(7)} />
      <Stick trait="none" pose={P({ lean: -10, tilt: -6, hipY: 70, armR: [90, -10], armL: [-40, 50], legL: [60, -100], legR: [80, -90] })} expr={heal > 0.5 ? "calm" : "worried"} id="c11s" x={720} y={1420} s={1.1} t={t} kit={SOLDIER} flip />
      {/* the cut on the soldier's forearm */}
      <g transform="translate(600 1170)"><path d="M-30 0 L 30 -8" stroke={heal > 0.9 ? "#B9B4A8" : "#B0403A"} strokeWidth={8 * (1 - heal * 0.6)} strokeLinecap="round" />
        {heal > 0 && <path d="M-36 4 L 36 -10" stroke="#E9F2F5" strokeWidth={14} opacity={0.7 * heal} strokeLinecap="round" />}</g>
      <Stick trait="none" pose={mp} expr="determined" id="c11m" x={380} y={1420} s={1.15} t={t} kit={MEDIC} />
      <g transform={`translate(${h[0]} ${h[1]}) rotate(-10)`}><Toon id="spb" d={rr(-20, -40, 60, 80, 12)} fill="#E9E4D6" off={[5, 5]} /><Toon id="spn" d={rr(10, -64, 26, 26, 6)} fill={RED} off={[3, 3]} />
        <rect x={-12} y={-20} width={44} height={30} fill={PAPER} {...O(3)} /></g>
      {spray > 0 && Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={h[0] + 50 + ((t * 9 + i * 23) % 150)} cy={h[1] - 40 + (rnd(i) - 0.5) * 60 + ((t * 9 + i * 23) % 150) * 0.15} r={4 + rnd(i + 3) * 5} fill="#E9F2F5" opacity={spray * 0.9} />)}
      <g opacity={0.95}>{Array.from({ length: 5 }).map((_, i) => <Leaf key={i} id={`nl${i}`} x={i < 3 ? -60 : 1140} y={500 + i * 140} s={1.5} rot={i < 3 ? -10 + i * 20 : 190 - i * 10} />)}</g>
    </g>
  );
};
const C12: ShotFn = ({ t, d }) => {
  const u = t / d, dab = ez((u - 0.2) / 0.25), seal = ez((u - 0.42) / 0.15);
  return (
    <g>
      <LabRoom wall="#DCE7EA" window={false} shelves={false} />
      <g opacity={0.5}><rect x={640} y={600} width={320} height={220} rx={16} fill="#F4F8F9" {...O(5)} /><path d="M800 640 V 780 M730 710 H 870" stroke={RED} strokeWidth={22} /></g>
      <Toon id="bed" d={rr(40, 1160, 560, 60, 14)} fill="#F4F8F9" off={[0, 10]} />
      <path d="M80 1220 V 1330 M560 1220 V 1330" {...O(10)} />
      <Stick trait="none" pose={P({ lean: -4, armR: [70, 20], armL: [-10, 20], hipY: -80, legL: [86, -86], legR: [94, -94] })} expr={seal > 0.5 ? "happy" : "worried"} id="c12p" x={300} y={1232} shadow={false} s={0.9} t={t} kit={PATIENT} />
      <g transform="translate(445 958)"><path d="M-20 0 L 22 -6" stroke={seal > 0.9 ? "#B9B4A8" : "#B0403A"} strokeWidth={7 * (1 - seal * 0.6)} strokeLinecap="round" />
        {seal > 0 && <path d="M-26 4 L 28 -10" stroke="#E9F2F5" strokeWidth={12} opacity={0.75 * seal} strokeLinecap="round" />}</g>
      <Stick trait="none" pose={P({ lean: 10, tilt: 8, armR: [70 + 20 * dab, 30], armL: [-10, 30] })} expr="calm" id="c12d" x={720} y={1330} s={1.15} t={t} kit={DOCTOR} flip />
      <g transform={`translate(${580 - 80 * dab} ${960 - 20 * dab}) rotate(-30)`}><Toon id="ap" d={rr(0, -12, 140, 24, 10)} fill="#7FA7B8" off={[3, 3]} /><circle cx={0} cy={0} r={12} fill="#E9F2F5" {...O(4)} /></g>
      <g opacity={ez((u - 0.55) / 0.08)}><NoIcon x={860} y={760} s={0.85} kind="stitch" cross={ez((u - 0.62) / 0.08)} /></g>
    </g>
  );
};
const C13: ShotFn = ({ t, d }) => {
  const u = t / d, give = ez((u - 0.45) / 0.2);
  return (
    <g>
      <rect x={-200} y={-200} width={SW + 400} height={2400} fill="#2F4A6B" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 130} 520 q 30 440 0 880`} fill="none" stroke={INK} strokeWidth={6} opacity={0.25} />)}
      <path d="M-200 520 H 1280 V 600 Q 540 670 -200 600 Z" fill="#E2B84A" {...O(6)} />
      <path d="M540 520 L 300 1420 L 780 1420 Z" fill="#FFF3C4" opacity={0.16} />
      <rect x={-200} y={1400} width={SW + 400} height={800} fill="#B79C72" /><path d={`M-200 1400 H ${SW + 200}`} {...O(7)} />
      {/* the dusty 1942 bottle on a stand */}
      <Toon id="stand" d={rr(110, 1150, 160, 250, 8)} fill="#E6DDCB" />
      <GlueBottle x={190} y={1150} s={0.7} dust={1} id="c13g" />
      <T x={190} y={1300} size={34} w={800}>1942</T>
      <Stick trait="none" pose={P({ armR: [20, 10], armL: [-20, 10] })} expr="happy" id="c13c" x={520} y={1400} s={1.2} t={t} kit={{ ...COOVER, medal: give > 0.95 }} />
      <g opacity={give < 0.95 ? 1 : 0}><Medal x={520 + 260 * (1 - give)} y={900 + 40 * give} s={0.8} /></g>
      <Stick trait="none" pose={P({ lean: 2, tilt: 8, armR: [70, 30], armL: [-10, 20] })} expr="happy" id="c13p" x={830} y={1400} s={1.1} t={t} kit={{ coat: "suit", shirt: "#2E2E36", tie: RED, hair: "crew", skin: "#9C6B48" }} flip />
      <Badge x={540} y={700} s={popS(t, d * 0.6) * 0.8} text="2010" color={INK} rot={4} />
      <g transform="translate(980 1640)"><Stick trait="scarf" pose={P({ tilt: 10 + Math.sin(t * 0.3) * 6, armR: [30, 20] })} expr="happy" id="c13s" x={0} y={0} s={0.75} t={t} look={-3} /></g>
    </g>
  );
};

export const COOVER_SHOTS: { fn: ShotFn; cap: string }[] = [
  { fn: C1, cap: "INVENTED BY ACCIDENT. TWICE." }, { fn: C2, cap: "1942: GUN SIGHTS" }, { fn: C3, cap: "IT STICKS TO EVERYTHING" },
  { fn: C4, cap: "ON THE SHELF" }, { fn: C5, cap: "1951: JET CANOPIES" }, { fn: C6, cap: "A DROP BETWEEN THE PRISMS" },
  { fn: C7, cap: "STUCK. FOR GOOD." }, { fn: C8, cap: "GRABS IN SECONDS" }, { fn: C9, cap: "EASTMAN 910" },
  { fn: C10, cap: "ONE DROP ON LIVE TV" }, { fn: C11, cap: "MEDICS IN VIETNAM" }, { fn: C12, cap: "INSTEAD OF STITCHES" }, { fn: C13, cap: "NATIONAL MEDAL" },
];
export { PAPER_D, INK_BACK, AMBER, OLIVE, NearGrass, Paper };
