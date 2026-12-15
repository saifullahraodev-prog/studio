// Day 5 ("SCARS") props, drawn alone first (sets -> items -> placement). Origins are noted per item.
// Accent: FIRE ORANGE only in the fires and the scar's glow in the flashbacks. Everything else stays gray.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, MONO, rng } from "./kit";
import { INKC, ink } from "./day01-sets";
import { FIRE, FIRE2, FIRE_D } from "./day05-sets";

const PAPER = "#f4f1ea", SKIN_W = "#f4f2ee", SCAR = "#d9b8ae", SCAR_D = "#b8968c";

/** The teen's phone. Origin = centre. on 0 dark .. 1 lit (cold glow). */
export const Phone: React.FC<{ x?: number; y?: number; s?: number; r?: number; on?: number }> = ({ x = 0, y = 0, s = 1, r = 0, on = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {on > 0 && <ellipse cx={0} cy={0} rx={56} ry={78} fill="#cfe4ff" opacity={0.16 * on} />}
    <rect x={-34} y={-62} width={68} height={124} rx={12} fill="#1a1d20" {...ink(4)} />
    <rect x={-27} y={-52} width={54} height={100} rx={6} fill={on > 0 ? "#9fc4ec" : "#0c0e10"} opacity={on > 0 ? 0.4 + 0.6 * on : 1} />
    {on <= 0 && <path d="M-20,-46 L4,-46 L-20,-10 Z" fill="#fff" opacity={0.08} />}
  </g>
);

/** Cloth bundle tied at the top (what they carry across the river). Origin = bottom-centre. wet = darker. */
export const Bundle: React.FC<{ x?: number; y?: number; s?: number; r?: number; wet?: number }> = ({ x = 0, y = 0, s = 1, r = 0, wet = 0 }) => {
  const c = wet > 0.5 ? "#6f6a62" : "#9a9184";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-70,0 Q-90,-60 -50,-90 Q0,-110 50,-90 Q90,-60 70,0 Z" fill={c} {...ink(4)} />
      <path d="M-30,-88 Q-46,-130 -20,-136 Q0,-120 0,-100 Q0,-120 20,-136 Q46,-130 30,-88" fill={c} {...ink(4)} />
      <path d="M-50,-40 Q0,-24 50,-44 M-40,-70 Q0,-60 40,-72" stroke="#7a7266" strokeWidth={4} fill="none" />
      {wet > 0 && [-30, 10, 40].map((dx, i) => <path key={i} d={`M${dx},4 q-4,10 0,16 q4,-6 0,-16 Z`} fill="#a8c0d0" opacity={wet} {...ink(2)} />)}
    </g>
  );
};

/** The family photo: frame + photo of the three of them. Origin = centre. wet 0 clean .. 1 soaked + muddy, glass cracked. */
export const FamilyPhoto: React.FC<{ x?: number; y?: number; s?: number; r?: number; wet?: number }> = ({ x = 0, y = 0, s = 1, r = 0, wet = 0 }) => {
  const fig = (cx: number, h: number, c: string) => <g><circle cx={cx} cy={30 - h} r={h * 0.28} fill={c} /><rect x={cx - h * 0.16} y={30 - h * 0.72} width={h * 0.32} height={h * 0.72} rx={h * 0.1} fill={c} /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-90} y={-70} width={180} height={140} rx={6} fill={wet > 0.5 ? "#5a4a38" : "#7a6248"} {...ink(4)} />
      <rect x={-74} y={-54} width={148} height={108} fill={wet > 0.5 ? "#a8a094" : "#d8d2c6"} />
      {fig(-34, 80, "#f4f2ee")}{fig(10, 74, "#8a8f94")}{fig(44, 36, "#b0b4b8")}
      {wet > 0 && <g opacity={wet}>
        <path d="M-74,10 Q-30,0 10,24 Q40,36 74,20 L74,54 L-74,54 Z" fill="#6b5a46" opacity={0.75} />
        <path d="M-60,-40 L-10,0 L-30,30 M-10,0 L40,-30" stroke="#fff" strokeWidth={2.5} opacity={0.7} fill="none" />
        {[[-50, -20], [30, 0], [0, 40]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={6} fill="#a8c0d0" opacity={0.7} />)}
        <path d="M-40,70 q-4,14 0,22 q4,-8 0,-22 Z M30,70 q-4,12 0,18 q4,-6 0,-18 Z" fill="#6b5a46" />
      </g>}
    </g>
  );
};

/** Old family car, side view facing left, parked at night: fogged windows, rain beading. Origin = ground under the middle. */
export const SleepCar: React.FC<{ x?: number; y?: number; s?: number; f?: number; inside?: number }> = ({ x = 0, y = 0, s = 1, f = 0, inside = 1 }) => {
  const r = rng(77);
  const beads = Array.from({ length: 22 }, () => ({ x: -120 + r() * 300, y: -244 + r() * 56, sp: 1 + r() * 2 }));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-310,-70 L-300,-150 Q-296,-170 -270,-172 L-150,-176 L-90,-250 Q-80,-262 -60,-262 L130,-262 Q150,-262 162,-248 L220,-176 L290,-170 Q312,-168 314,-146 L316,-70 Z" fill="#4a525c" {...ink(6)} />
      {/* fogged windows with a faint warm glow from inside */}
      <path d="M-78,-244 L-20,-244 L-20,-184 L-130,-182 Z" fill="#6f7a86" {...ink(4)} />
      <path d="M0,-244 L124,-244 L180,-182 L0,-184 Z" fill="#6f7a86" {...ink(4)} />
      <path d="M-78,-244 L-20,-244 L-20,-184 L-130,-182 Z M0,-244 L124,-244 L180,-182 L0,-184 Z" fill="#ffcf8a" opacity={0.12 * inside} />
      {/* sleeping shapes behind the fog */}
      {inside > 0 && <g opacity={0.45 * inside}><circle cx={-50} cy={-200} r={20} fill="#2a2f34" /><circle cx={60} cy={-196} r={18} fill="#2a2f34" /><circle cx={100} cy={-192} r={12} fill="#2a2f34" /></g>}
      {beads.map((b, i) => { const yy = b.y + ((f * b.sp + i * 9) % 50); return <circle key={i} cx={b.x} cy={Math.min(yy, -186)} r={2.5} fill="#cfd8e0" opacity={0.8} />; })}
      <line x1={-10} y1={-262} x2={-10} y2={-80} stroke={INKC} strokeWidth={5} />
      <rect x={-50} y={-150} width={30} height={8} rx={4} fill="#9aa0a6" /><rect x={60} y={-150} width={30} height={8} rx={4} fill="#9aa0a6" />
      <rect x={-322} y={-128} width={24} height={22} rx={6} fill="#4a4036" {...ink(3)} />
      <rect x={300} y={-136} width={20} height={28} rx={5} fill="#4a2a2a" {...ink(3)} />
      {[-190, 190].map((wx, i) => <g key={i} transform={`translate(${wx} -54)`}><circle r={56} fill="#1c1f22" {...ink(5)} /><circle r={24} fill="#6d747c" /><circle r={7} fill="#3a3f45" /></g>)}
    </g>
  );
};

/** A swaddled newborn in the stickman style, head to the LEFT. Origin = middle of the bundle (~280 x 120 at s 1).
 *  Plain round head with the cast's outline, sleeping arc eyes, a small stick-style hair cap; a curved cocoon swaddle
 *  with two layered wrap folds. kind "hospital" = 2010 white striped blanket + knit cap. The outline is drawn at the
 *  same weight as the figure holding it (pass the holder's line width in the holder's units as `line`). */
export const Newborn: React.FC<{ x?: number; y?: number; s?: number; r?: number; f?: number; kind?: "knit" | "hospital"; asleep?: boolean; line?: number }> = ({ x = 0, y = 0, s = 1, r = 0, f = 0, kind = "knit", asleep = true, line = 6.4 }) => {
  const hosp = kind === "hospital";
  const b0 = hosp ? "#eceef0" : "#b0b8c0", b1 = hosp ? "#d4d8dc" : "#949ca4";
  const sw = line / s, br = 1 + Math.sin(f * 0.12) * 0.015;
  const st = { stroke: INKC, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const HX = -96, HY = -8, HR = 44;
  const cocoon = "M-110,-40 C-70,-62 10,-60 70,-44 C116,-32 146,-12 146,10 C146,32 116,42 76,40 C20,38 -50,46 -96,36 C-126,28 -136,-24 -110,-40 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g transform={`translate(20 0) scale(${br}) translate(-20 0)`}>
        <path d={cocoon} fill={b0} {...st} />
        {/* back fold: wraps over the top, tucked at the feet */}
        <path d="M-70,-56 C0,-50 80,-30 140,0 C120,-4 60,-8 -10,-14 C-40,-16 -66,-28 -70,-56 Z" fill={b1} {...st} strokeWidth={sw * 0.45} />
        {/* front fold: crosses the body from the chin to the feet */}
        <path d="M-60,40 C-40,-4 30,-18 128,-2 C140,16 128,34 100,38 C40,40 -20,44 -60,40 Z" fill={b0} {...st} strokeWidth={sw * 0.45} />
        {hosp && [20, 70].map((k, i) => <path key={k} d={`M${k},-12 Q${k + 10},14 ${k + 4},38`} fill="none" stroke={i ? "#c98a8a" : "#7fa0c0"} strokeWidth={sw * 0.5} />)}
        <path d={cocoon} fill="none" {...st} />
      </g>
      {/* head */}
      <circle cx={HX} cy={HY} r={HR} fill="#e6e6e6" {...st} />
      {hosp
        ? <path d={`M${HX - HR + 2},${HY + 6} C${HX - HR - 4},${HY - 44} ${HX + 6},${HY - 60} ${HX + 30},${HY - 30} C${HX + 6},${HY - 34} ${HX - 20},${HY - 18} ${HX - HR + 2},${HY + 6} Z`} fill="#c9d3dc" {...st} />
        : <path d={`M${HX - HR + 1},${HY + 4} C${HX - HR - 2},${HY - 40} ${HX - 4},${HY - 56} ${HX + 26},${HY - 34} C${HX + 4},${HY - 38} ${HX - 22},${HY - 22} ${HX - HR + 1},${HY + 4} Z`} fill="#8c939a" {...st} />}
      {asleep
        ? <g fill="none" stroke={INKC} strokeWidth={sw * 0.5} strokeLinecap="round"><path d={`M${HX - 22},${HY + 4} q11,10 22,0`} /><path d={`M${HX + 8},${HY + 4} q11,10 22,0`} /></g>
        : <g fill={INKC}><circle cx={HX - 4} cy={HY + 4} r={sw * 0.8} /><circle cx={HX + 22} cy={HY + 4} r={sw * 0.8} /></g>}
    </g>
  );
};

/** One brick. Origin = bottom-centre. */
export const Brick: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-46} y={-26} width={92} height={26} rx={2} fill="#9a8a7e" {...ink(3)} /><rect x={-46} y={-26} width={92} height={6} fill="#b0a094" /></g>
);
/** Bricklayer's trowel, blade pointing right. Origin = the grip. */
export const Trowel: React.FC<{ x?: number; y?: number; s?: number; r?: number; mortar?: boolean }> = ({ x = 0, y = 0, s = 1, r = 0, mortar = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-40} y={-10} width={46} height={20} rx={9} fill="#6b5644" {...ink(3)} />
    <path d="M6,0 L22,0 L22,-18" fill="none" stroke="#5a5f64" strokeWidth={6} strokeLinecap="round" />
    <path d="M18,-18 L110,-30 L110,-6 L18,-14 Z" fill="#9aa0a6" {...ink(3)} />
    {mortar && <path d="M40,-30 Q70,-46 100,-32 L100,-28 L40,-24 Z" fill="#c9c5bd" {...ink(2)} />}
  </g>
);

/** Wedding bouquet. Origin = bottom of the stems. */
export const Bouquet: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-10, 0, 10].map((dx) => <line key={dx} x1={dx * 0.4} y1={0} x2={dx} y2={-50} stroke="#5a6a54" strokeWidth={5} />)}
    <path d="M-16,-34 L16,-34 L10,-20 L-10,-20 Z" fill="#e8e4da" {...ink(2)} />
    {[[-28, -62], [0, -76], [28, -62], [-14, -90], [14, -90], [0, -56]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={18} fill={i % 2 ? "#f2eee6" : "#dcd6ca"} {...ink(3)} />)}
  </g>
);

/** Black umbrella, open. Origin = the hand grip. */
export const Umbrella: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 L0,-260" stroke="#2a2e32" strokeWidth={7} />
    <path d="M0,0 q0,18 -16,18" fill="none" stroke="#2a2e32" strokeWidth={7} strokeLinecap="round" />
    <path d="M-200,-230 Q-190,-380 0,-390 Q190,-380 200,-230 Q166,-256 134,-230 Q100,-262 66,-232 Q34,-264 0,-234 Q-34,-264 -66,-232 Q-100,-262 -134,-230 Q-166,-256 -200,-230 Z" fill="#23272b" {...ink(5)} />
    {[-134, -66, 66, 134].map((tx) => <path key={tx} d={`M0,-388 Q${tx * 0.6},-330 ${tx},-232`} fill="none" stroke="#3a3f45" strokeWidth={3} />)}
    <line x1={0} y1={-390} x2={0} y2={-412} stroke="#2a2e32" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Hand-painted sign at the work queue. Origin = foot of the post. */
export const JobsSign: React.FC<{ x?: number; y?: number; s?: number; r?: number; text?: string; sub?: string }> = ({ x = 0, y = 0, s = 1, r = 0, text = "HIRING: 2", sub = "6 AM · NO CALLBACKS" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-8} y={-300} width={16} height={300} fill="#4a4036" {...ink(3)} />
    <rect x={-130} y={-330} width={260} height={130} rx={4} fill="#d8d2c6" {...ink(4)} />
    <text x={0} y={-262} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={44} fill={INKC}>{text}</text>
    <text x={0} y={-222} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={20} fill="#4a4642">{sub}</text>
    <path d="M-130,-320 l20,0 M110,-210 l20,0" stroke="#e8ecf0" strokeWidth={10} strokeLinecap="round" opacity={0.8} />{/* snow on the edges */}
  </g>
);

/** Small wedding-day / hospital flowers in a vase. Origin = bottom-centre. */
export const VaseFlowers: React.FC<{ x?: number; y?: number; s?: number; wilt?: number }> = ({ x = 0, y = 0, s = 1, wilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-24, 0, 24].map((dx, i) => <path key={i} d={`M0,-40 Q${dx * 0.5},-80 ${dx + wilt * dx},${-110 + wilt * 30}`} stroke="#5a6a54" strokeWidth={5} fill="none" />)}
    {[-24, 0, 24].map((dx, i) => <circle key={`f${i}`} cx={dx + wilt * dx} cy={-112 + wilt * 30} r={16} fill={i === 1 ? "#f2eee6" : "#c9c5bd"} {...ink(3)} />)}
    <path d="M-30,0 L-36,-46 L36,-46 L30,0 Z" fill="#9aa8b4" {...ink(4)} />
  </g>
);

/** Small wisps of smoke (rising off his burnt hand). Origin = base. */
export const HandSmoke: React.FC<{ x?: number; y?: number; s?: number; f?: number; o?: number }> = ({ x = 0, y = 0, s = 1, f = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[0, 1, 2].map((i) => { const k = ((f * 0.8 + i * 20) % 60) / 60; return <path key={i} d={`M${i * 12 - 12},0 q${-14 + k * 10},${-30} 0,${-60 - k * 60} q14,-30 0,-60`} fill="none" stroke="#9aa0a6" strokeWidth={8 - k * 5} strokeLinecap="round" opacity={0.6 * (1 - k)} transform={`translate(0 ${-k * 40})`} />; })}
  </g>
);

/** CLOSE-UP for 1971: the young man's hand, just burned (same hand + same scar place as the reply insert, so the
 *  scar's origin reads). Fresh burn in the fire accent, glowing, smoking, the hand trembling. Origin = frame centre. */
export const BurnHandClose: React.FC<{ x?: number; y?: number; s?: number; f?: number; heat?: number }> = ({ x = 0, y = 0, s = 1, f = 0, heat = 1 }) => {
  const shake = Math.sin(f * 1.7) * 1.4 + Math.sin(f * 2.9) * 0.8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${shake})`}>
      <defs><filter id="bhglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={18} /></filter></defs>
      {/* white work-shirt cuff */}
      <path d="M-640,-140 L-400,-130 Q-380,-20 -400,96 L-640,100 Z" fill="#e4e7ea" {...ink(6)} />
      <path d="M-420,-90 Q-200,-110 -40,-96 Q60,-90 130,-60 Q170,-40 150,-14 Q130,6 80,-4 Q110,20 90,40 Q60,58 10,40 Q-80,40 -200,46 Q-330,50 -420,40 Z" fill={SKIN_W} {...ink(6)} />
      {[[-10, -88], [40, -80], [86, -66]].map(([kx, ky], i) => <path key={i} d={`M${kx - 14},${ky + 6} q14,-10 28,0`} fill="none" stroke="#c9c4bb" strokeWidth={4} strokeLinecap="round" />)}
      <path d="M60,-60 Q96,-40 92,-6 M20,-74 Q60,-50 62,-2 M110,-50 Q132,-34 124,-10" fill="none" stroke="#c9c4bb" strokeWidth={4} strokeLinecap="round" />
      {/* the fresh burn: glow, raw patch, charred rim, blisters */}
      <path d="M-330,-80 Q-260,-100 -180,-82 Q-120,-70 -90,-40 Q-110,-6 -170,4 Q-240,20 -300,6 Q-350,-10 -350,-44 Q-350,-70 -330,-80 Z" fill={FIRE} opacity={0.55 * heat * (0.85 + 0.15 * Math.sin(f * 0.6))} filter="url(#bhglow)" />
      <path d="M-330,-80 Q-260,-100 -180,-82 Q-120,-70 -90,-40 Q-110,-6 -170,4 Q-240,20 -300,6 Q-350,-10 -350,-44 Q-350,-70 -330,-80 Z" fill={FIRE} stroke="#5a1e0c" strokeWidth={9} strokeLinejoin="round" />
      <path d="M-300,-56 Q-250,-72 -190,-60 Q-150,-50 -140,-34 Q-180,-14 -240,-10 Q-290,-14 -300,-56 Z" fill="#ffb36a" opacity={0.65 + 0.2 * Math.sin(f * 0.5)} />
      {[[-260, -50, 14], [-200, -20, 10], [-300, -16, 8], [-150, -46, 9]].map(([cx, cy, rr], i) => <ellipse key={i} cx={cx} cy={cy} rx={rr * 1.4} ry={rr} fill="#ffd9a8" opacity={0.85} />)}
      {/* smoke curling up off the burn */}
      {[0, 1, 2, 3].map((i) => { const k = ((f * 0.9 + i * 15) % 60) / 60; return <path key={i} d={`M${-280 + i * 50},-90 q${-30 + k * 20},-70 0,${-130 - k * 140} q30,-60 0,-130`} fill="none" stroke="#9aa0a6" strokeWidth={22 - k * 14} strokeLinecap="round" opacity={0.55 * (1 - k) * heat} transform={`translate(${k * 30} ${-k * 80})`} />; })}
    </g>
  );
};

/** CLOSE-UP INSERT for the reply: Grandpa's old white hand (with the burn scar) holding the teen's gray hand.
 *  Origin = centre of the frame (drawn about 900 wide). sleeve 0 covers the scar .. 1 pulled back. */
export const ScarHands: React.FC<{ x?: number; y?: number; s?: number; sleeve?: number; f?: number }> = ({ x = 0, y = 0, s = 1, sleeve = 1, f = 0 }) => {
  const sx = -250 - sleeve * 220;      // where the cardigan cuff ends (0 = over the scar, 1 = pulled back)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* teen's gray hand coming from the right (hoodie sleeve) */}
      <path d="M520,-40 L240,-50 Q160,-52 120,-20 Q96,0 120,24 Q170,50 240,40 L520,60 Z" fill="#8a9096" {...ink(6)} />
      <path d="M520,-60 L330,-70 L330,80 L520,80 Z" fill="#4f555b" {...ink(6)} />
      {/* grandpa's hand from the left, palm down over the teen's */}
      <path d="M-420,-90 Q-200,-110 -40,-96 Q60,-90 130,-60 Q170,-40 150,-14 Q130,6 80,-4 Q110,20 90,40 Q60,58 10,40 Q-80,40 -200,46 Q-330,50 -420,40 Z" fill={SKIN_W} {...ink(6)} />
      {/* knuckles + age lines */}
      {[[-10, -88], [40, -80], [86, -66]].map(([kx, ky], i) => <path key={i} d={`M${kx - 14},${ky + 6} q14,-10 28,0`} fill="none" stroke="#c9c4bb" strokeWidth={4} strokeLinecap="round" />)}
      <path d="M-160,-60 q40,8 80,-2 M-140,-30 q50,10 100,0" fill="none" stroke="#d8d4cc" strokeWidth={3} strokeLinecap="round" />
      {/* finger gaps curling over the teen's hand */}
      <path d="M60,-60 Q96,-40 92,-6 M20,-74 Q60,-50 62,-2 M110,-50 Q132,-34 124,-10" fill="none" stroke="#c9c4bb" strokeWidth={4} strokeLinecap="round" />
      {/* the burn scar: shiny mottled patch across the back of the hand + wrist */}
      <path d="M-330,-80 Q-260,-100 -180,-82 Q-120,-70 -90,-40 Q-110,-6 -170,4 Q-240,20 -300,6 Q-350,-10 -350,-44 Q-350,-70 -330,-80 Z" fill={SCAR} {...ink(3)} />
      <path d="M-310,-60 Q-260,-74 -200,-62 M-300,-30 Q-240,-40 -170,-26 M-280,-4 Q-230,-8 -190,-4" fill="none" stroke={SCAR_D} strokeWidth={4} strokeLinecap="round" />
      {[[-260, -50, 14], [-200, -20, 10], [-300, -16, 8], [-150, -46, 9]].map(([cx, cy, rr], i) => <ellipse key={i} cx={cx} cy={cy} rx={rr * 1.4} ry={rr} fill="#ead2ca" opacity={0.8} />)}
      <path d="M-290,-70 Q-250,-80 -220,-72" stroke="#fff" strokeWidth={4} opacity={0.55} strokeLinecap="round" />
      {/* cardigan cuff (slides back as `sleeve` goes 0 -> 1) */}
      <path d={`M-560,-130 L${sx},-126 Q${sx + 24},-20 ${sx},86 L-560,90 Z`} fill="#6b6f73" {...ink(6)} />
      {Array.from({ length: 6 }).filter((_, i) => sx - 20 - i * 30 > -550).map((_, i) => <line key={i} x1={sx - 20 - i * 30} y1={-120} x2={sx - 20 - i * 30} y2={84} stroke="#5a5e62" strokeWidth={4} />)}
    </g>
  );
};

/** On-screen caption: EASY (top centre) + the year counter tag. Screen-fixed, 1080 wide. */
export const EasyCaption: React.FC<{ year?: string; o?: number; big?: boolean }> = ({ year, o = 1, big = false }) => (
  <g opacity={o}>
    <text x={540} y={210} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={big ? 92 : 64} letterSpacing={big ? 18 : 14} fill="#f2f2f2" stroke="#000" strokeOpacity={0.35} strokeWidth={6} {...{ paintOrder: "stroke" }}>EASY</text>
    {year && <g><rect x={540 - 100} y={240} width={200} height={64} rx={32} fill="#111418" opacity={0.82} stroke="#f2f2f2" strokeWidth={3} /><text x={540} y={284} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#f2f2f2">{year}</text></g>}
  </g>
);

/* ---------- board ---------- */
export const D5IB_W = 2040, D5IB_H = 1340;
export const Day05ItemsBoard: React.FC = () => {
  const cell = (x: number, y: number, label: string, el: React.ReactNode, w = 300, h = 320) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#2a2e33" />
      <g transform={`translate(${x + w / 2} ${y + h - 50})`}>{el}</g>
      <text x={x + w / 2} y={y + h + 34} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{label}</text>
    </g>
  );
  const C = (i: number) => 30 + i * 335;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D5IB_W} ${D5IB_H}`} width="100%" height="100%">
        <text x={30} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 5 · SCARS · Step 2 · individual items (drawn alone, before placing)</text>
        {cell(C(0), 90, "teen's phone · dark / lit", <g><Phone x={-60} y={-130} s={1.3} /><Phone x={60} y={-130} s={1.3} on={1} /></g>)}
        {cell(C(1), 90, "river bundle · dry / wet", <g><Bundle x={-70} y={0} s={0.95} /><Bundle x={75} y={0} s={0.95} wet={1} /></g>)}
        {cell(C(2), 90, "family photo · wall / mud", <g><FamilyPhoto x={-70} y={-130} s={0.72} /><FamilyPhoto x={72} y={-110} s={0.72} r={8} wet={1} /></g>)}
        {cell(C(3), 90, "baby 1979 · newborn 2010", <g><Newborn x={10} y={-190} s={0.95} /><Newborn x={10} y={-50} s={0.8} kind="hospital" /></g>)}
        {cell(C(4), 90, "brick · trowel", <g><Brick x={-70} y={-60} s={1.2} /><Brick x={-70} y={-92} s={1.2} /><Trowel x={20} y={-160} s={1.1} r={-10} mortar /></g>)}
        {cell(C(5), 90, "bouquet · vase flowers", <g><Bouquet x={-60} y={-40} s={1.5} r={-8} /><VaseFlowers x={70} y={0} s={1.2} /></g>, 290)}
        {cell(C(0), 500, "black umbrella (grave)", <Umbrella x={0} y={-10} s={0.58} />)}
        {cell(C(1), 500, "work queue sign", <JobsSign y={0} s={0.74} />)}
        {cell(C(2), 500, "burnt hand · smoke wisps", <g><HandSmoke x={0} y={-80} s={0.9} f={10} /><circle cx={0} cy={-50} r={34} fill={FIRE} opacity={0.3} /><circle cx={0} cy={-50} r={22} fill="#f4f2ee" {...ink(4)} /><path d="M-12,-56 q10,-8 22,2 q-6,10 -18,8 Z" fill={SCAR} /></g>)}
        {cell(C(3), 500, "fire colour key", <g>{["#d93800", "#ff8c00", "#fff3b0", FIRE, FIRE2, FIRE_D].map((c, i) => <rect key={i} x={-130 + (i % 3) * 90} y={-230 + Math.floor(i / 3) * 90} width={80} height={80} rx={10} fill={c} {...ink(3)} />)}</g>)}
        {cell(C(4), 500, "family car, night (fogged)", <SleepCar x={0} y={0} s={0.62} f={6} />, 630)}
        {cell(C(0), 910, "CLOSE-UP: his scarred hand holds the teen's (reply)", <g><rect x={-480} y={-290} width={960} height={320} rx={10} fill="#3a3632" /><ScarHands x={0} y={-130} s={0.82} sleeve={1} /></g>, 1000, 330)}
        {cell(C(3), 910, "on-screen caption + year counter (screen-fixed)", <g transform="translate(-300 -290) scale(0.56)"><rect x={0} y={130} width={1080} height={200} fill="#3a3f45" /><EasyCaption year="1956" /></g>, 670, 330)}
      </svg>
    </AbsoluteFill>
  );
};
