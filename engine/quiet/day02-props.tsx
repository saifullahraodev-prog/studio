// Day 2 props, drawn alone first (Day 1 order: sets -> items -> placement). Origins are noted per item.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, MONO } from "./kit";
import { Bills, INKC, ink } from "./day01-sets";

const PAPER = "#f4f1ea";

/** Dad's watch. Origin = centre of the face. open 0..1 = strap unbuckled (lies flat, ends apart). */
export const Watch: React.FC<{ x?: number; y?: number; s?: number; r?: number; open?: number; glint?: number }> = ({ x = 0, y = 0, s = 1, r = 0, open = 0, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {/* strap */}
    <path d={`M-14,-26 L-14,${-70 - open * 30} Q-14,${-82 - open * 30} -2,${-82 - open * 30} L2,${-82 - open * 30} Q14,${-82 - open * 30} 14,${-70 - open * 30} L14,-26 Z`} fill="#6b4a3a" {...ink(3)} />
    <path d={`M-14,26 L-14,${70 + open * 30} Q-14,${82 + open * 30} 0,${82 + open * 30} Q14,${82 + open * 30} 14,${70 + open * 30} L14,26 Z`} fill="#6b4a3a" {...ink(3)} />
    {[44, 56, 68].map((k) => <circle key={k} cx={0} cy={k + open * 20} r={2.5} fill="#2a1f19" />)}
    <rect x={-12} y={-60 - open * 26} width={24} height={8} rx={2} fill="#c9cdd1" {...ink(2)} />
    {/* case + face */}
    <circle r={30} fill="#c9cdd1" {...ink(4)} />
    <circle r={23} fill="#f6f7f8" />
    {[0, 90, 180, 270].map((a) => <rect key={a} x={-1.5} y={-21} width={3} height={6} fill={INKC} transform={`rotate(${a})`} />)}
    <line x1={0} y1={0} x2={0} y2={-15} stroke={INKC} strokeWidth={3} strokeLinecap="round" />
    <line x1={0} y1={0} x2={11} y2={4} stroke={INKC} strokeWidth={3} strokeLinecap="round" />
    <rect x={28} y={-5} width={7} height={10} rx={2} fill="#9aa0a6" {...ink(2)} />
    {glint > 0 && <g opacity={glint}><path d="M-12,-14 L-2,-20 L-6,-8 Z" fill="#fff" /><circle cx={-20} cy={-26} r={10} fill="#fff" opacity={0.5} /></g>}
  </g>
);

/** Forearm close-up (for shot 2 / 11 / 15 inserts). band: 0 = watch on, 1 = bare wrist with the strap mark. Origin = wrist centre. */
export const Wrist: React.FC<{ x?: number; y?: number; s?: number; band?: number; skin?: string }> = ({ x = 0, y = 0, s = 1, band = 1, skin = "#ffffff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260,-40 L90,-36 L90,36 L-260,40 Z" fill={skin} {...ink(5)} />
    <circle cx={128} cy={0} r={52} fill={skin} {...ink(5)} />
    {band < 1 && <g opacity={1 - band}>
      <rect x={-14} y={-48} width={30} height={96} rx={6} fill="#6b4a3a" {...ink(3)} />
      <circle cx={0} cy={-8} r={34} fill="#c9cdd1" {...ink(4)} /><circle cx={0} cy={-8} r={26} fill="#f6f7f8" />
      <line x1={0} y1={-8} x2={0} y2={-26} stroke={INKC} strokeWidth={3} /><line x1={0} y1={-8} x2={13} y2={-3} stroke={INKC} strokeWidth={3} />
    </g>}
    {band > 0 && <g opacity={band}>
      <rect x={-15} y={-38} width={32} height={76} rx={6} fill="#aab1b8" opacity={0.5} />
      <line x1={-15} y1={-39} x2={-15} y2={39} stroke="#8c939a" strokeWidth={3} opacity={0.8} />
      <line x1={17} y1={-39} x2={17} y2={39} stroke="#8c939a" strokeWidth={3} opacity={0.8} />
    </g>}
  </g>
);

/** Graduation cap. Origin = bottom centre of the band. */
export const GradCap: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-50,0 L-50,-34 Q0,-46 50,-34 L50,0 Q0,10 -50,0 Z" fill="#2a2f34" {...ink(4)} />
    <path d="M-110,-50 L0,-88 L110,-50 L0,-14 Z" fill="#3a3f45" {...ink(4)} />
    <circle cx={0} cy={-51} r={6} fill="#d9c690" />
    <path d="M0,-51 L70,-40 L74,10" stroke="#d9c690" strokeWidth={5} fill="none" />
    <path d="M66,8 L82,8 L80,40 L68,40 Z" fill="#d9c690" {...ink(2)} />
  </g>
);

/** Hard-shell suitcase standing upright. Origin = floor under the middle. zip 0..1 = zipper pull travel along the top. */
export const Suitcase: React.FC<{ x?: number; y?: number; s?: number; zip?: number; handle?: number; lying?: boolean }> = ({ x = 0, y = 0, s = 1, zip = 1, handle = 0, lying }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={lying ? "rotate(-90) translate(0 0)" : undefined}>
      {handle > 0 && <g><rect x={-46} y={-330 - handle * 120} width={10} height={60 + handle * 120} fill="#6b7178" {...ink(3)} /><rect x={36} y={-330 - handle * 120} width={10} height={60 + handle * 120} fill="#6b7178" {...ink(3)} /><rect x={-56} y={-344 - handle * 120} width={112} height={20} rx={8} fill="#3a3f45" {...ink(3)} /></g>}
      <rect x={-110} y={-300} width={220} height={290} rx={26} fill="#5a6470" {...ink(5)} />
      {[-60, 0, 60].map((k) => <rect key={k} x={k - 6} y={-288} width={12} height={266} rx={6} fill="#4a535e" />)}
      <path d="M-110,-160 L110,-160" stroke="#3a3f45" strokeWidth={5} />
      <circle cx={-110 + 220 * zip} cy={-160} r={9} fill="#c9cdd1" {...ink(2)} /><rect x={-114 + 220 * zip} y={-152} width={8} height={18} rx={3} fill="#c9cdd1" {...ink(2)} />
      <rect x={-36} y={-318} width={72} height={20} rx={8} fill="#3a3f45" {...ink(3)} />
      <rect x={60} y={-270} width={40} height={50} rx={4} fill="#d9c690" {...ink(2)} />
      {[-80, 80].map((k) => <circle key={k} cx={k} cy={-4} r={12} fill="#1c1f22" {...ink(2)} />)}
    </g>
  </g>
);

/** Delivery bike (bicycle with insulated food box). Origin = ground between the wheels. Faces right. f spins the wheels. */
export const DeliveryBike: React.FC<{ x?: number; y?: number; s?: number; f?: number; flip?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, flip }) => {
  const a = (f * 14) % 360;
  const wheel = (wx: number) => (
    <g transform={`translate(${wx} -70)`}><circle r={70} fill="none" stroke="#1c1f22" strokeWidth={14} /><circle r={70} fill="none" stroke={INKC} strokeWidth={3} />
      <g transform={`rotate(${a})`}>{[0, 45, 90, 135].map((k) => <line key={k} x1={0} y1={-62} x2={0} y2={62} stroke="#9aa0a6" strokeWidth={2} transform={`rotate(${k})`} />)}</g>
      <circle r={8} fill="#6b7178" /></g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {wheel(-150)}{wheel(150)}
      <path d="M-150,-70 L-40,-70 L60,-180 L-70,-180 Z M-40,-70 L-90,-210 M60,-180 L150,-70 M60,-180 L80,-240" fill="none" stroke="#3e5a7a" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M-120,-216 L-60,-216" stroke={INKC} strokeWidth={14} strokeLinecap="round" />
      <path d="M60,-246 L104,-260" stroke={INKC} strokeWidth={10} strokeLinecap="round" />
      <circle cx={-40} cy={-70} r={16} fill="#6b7178" {...ink(3)} />
      {/* food box on a rack over the back wheel */}
      <path d="M-200,-170 L-80,-170" stroke="#6b7178" strokeWidth={8} />
      <rect x={-230} y={-330} width={170} height={160} rx={12} fill="#c25b3a" {...ink(5)} />
      <rect x={-216} y={-316} width={142} height={20} rx={6} fill="#a84a2c" />
      <text x={-145} y={-228} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={30} fill="#fff2e6">FOOD</text>
      <circle cx={104} cy={-232} r={10} fill="#ffcf8a" {...ink(2)} />
    </g>
  );
};

/** Glass jar labelled HIS COLLEGE. Origin = bottom centre. fill 0..1 (folded notes + coins). */
export const CollegeJar: React.FC<{ x?: number; y?: number; s?: number; fill?: number }> = ({ x = 0, y = 0, s = 1, fill = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id="cjclip"><path d="M-62,-4 L-62,-150 Q-62,-170 -44,-176 L44,-176 Q62,-170 62,-150 L62,-4 Z" /></clipPath></defs>
    <g clipPath="url(#cjclip)">
      {Array.from({ length: 10 }).map((_, i) => {
        const lv = -8 - i * 16; if (-lv > fill * 170) return null;
        return <g key={i}><rect x={-56 + (i % 3) * 12} y={lv - 14} width={70} height={14} rx={3} fill={i % 2 ? "#9fb59a" : "#b8c9a8"} {...ink(2)} transform={`rotate(${(i % 2 ? -8 : 7)} 0 ${lv})`} />
          <circle cx={30 - (i % 2) * 20} cy={lv - 4} r={8} fill="#d9c690" {...ink(2)} /></g>;
      })}
    </g>
    <path d="M-62,-4 L-62,-150 Q-62,-170 -44,-176 L44,-176 Q62,-170 62,-150 L62,-4 Q62,4 54,4 L-54,4 Q-62,4 -62,-4 Z" fill="#cfe0ea" opacity={0.25} {...ink(4)} />
    <rect x={-48} y={-200} width={96} height={26} rx={6} fill="#6b7178" {...ink(4)} />
    <path d="M-44,-150 L-44,-40" stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
    <rect x={-50} y={-120} width={100} height={52} rx={4} fill={PAPER} {...ink(3)} />
    <text x={0} y={-99} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={17} fill={INKC}>HIS</text>
    <text x={0} y={-78} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={17} fill={INKC}>COLLEGE</text>
  </g>
);

/** Money tipped out on a table: notes + coins. Origin = centre. n notes. */
export const CashPile: React.FC<{ x?: number; y?: number; s?: number; n?: number }> = ({ x = 0, y = 0, s = 1, n = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${(i % 3) * 46 - 60} ${-Math.floor(i / 3) * 10}) rotate(${(i * 23) % 30 - 15})`}>
      <rect x={-50} y={-14} width={100} height={28} rx={3} fill={i % 2 ? "#9fb59a" : "#b8c9a8"} {...ink(3)} /><circle cx={0} cy={0} r={7} fill="none" stroke="#6f8a6a" strokeWidth={3} /></g>)}
    {[[-110, 14], [100, 10], [80, 22], [-20, 24]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={11} fill="#d9c690" {...ink(2)} />)}
  </g>
);

/** City University letter (his, age 18). Same look as Day 1's letter, new school. Origin = bottom centre. */
export const CityLetter: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-240} width={180} height={240} rx={4} fill={PAPER} {...ink(4)} />
    <path d="M-20,-218 L20,-218 L20,-196 Q0,-182 -20,-196 Z" fill="#6b7a88" {...ink(2)} />
    <text x={0} y={-160} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={17} fill="#3e5a7a">CITY UNIVERSITY</text>
    <rect x={-66} y={-144} width={132} height={7} fill="#c9cdd1" /><rect x={-66} y={-130} width={110} height={7} fill="#c9cdd1" />
    <rect x={-74} y={-108} width={148} height={46} rx={4} fill="none" stroke="#3f7a4f" strokeWidth={5} />
    <text x={0} y={-74} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={28} fill="#3f7a4f" textLength={128} lengthAdjust="spacingAndGlyphs">ACCEPTED</text>
    <rect x={-66} y={-46} width={132} height={7} fill="#c9cdd1" /><rect x={-66} y={-32} width={90} height={7} fill="#c9cdd1" />
  </g>
);

/** Tuition notice: DEPOSIT DUE. Origin = bottom centre. */
export const TuitionNotice: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-100} y={-150} width={200} height={150} rx={4} fill="#f2f4f6" {...ink(4)} />
    <text x={-84} y={-122} fontFamily={BOLD} fontWeight={800} fontSize={15} fill="#3e5a7a">CITY UNIVERSITY</text>
    <rect x={-84} y={-110} width={120} height={7} fill="#c9cdd1" /><rect x={-84} y={-96} width={150} height={7} fill="#c9cdd1" />
    <rect x={-84} y={-76} width={168} height={40} rx={3} fill="none" stroke="#c0392b" strokeWidth={4} />
    <text x={0} y={-48} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#c0392b">DEPOSIT DUE</text>
    <rect x={-84} y={-24} width={100} height={7} fill="#c9cdd1" />
  </g>
);

/** Open maths book + worksheet with a gold star. Origin = centre of the spread, lying flat on a table. */
export const MathBook: React.FC<{ x?: number; y?: number; s?: number; star?: number }> = ({ x = 0, y = 0, s = 1, star = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150,-10 L-10,-24 L-10,0 L-150,14 Z" fill="#e4e0d6" {...ink(3)} />
    <path d="M150,-10 L10,-24 L10,0 L150,14 Z" fill="#e4e0d6" {...ink(3)} />
    <path d="M-10,-24 L10,-24 L10,0 L-10,0 Z" fill="#3e5a7a" {...ink(2)} />
    {[0, 1, 2].map((i) => <line key={i} x1={-136} y1={-6 + i * 5} x2={-30} y2={-16 + i * 5} stroke="#9aa0a6" strokeWidth={2} />)}
    <text x={70} y={-4} textAnchor="middle" fontFamily={MONO} fontSize={14} fill="#3a3f45" transform="skewY(-5)">x² + 3x = 10</text>
    {/* worksheet */}
    <g transform="translate(40 40) rotate(-6)">
      <rect x={-80} y={-30} width={160} height={60} rx={3} fill="#f2f4f6" {...ink(3)} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={-66} y={-20 + i * 16} width={70} height={5} fill="#c9cdd1" /><path d={`M18,${-18 + i * 16} l6,6 l10,-10`} stroke="#3f7a4f" strokeWidth={3} fill="none" /></g>)}
      {star > 0 && <path d="M58,-22 L63,-10 L76,-10 L66,-2 L70,11 L58,3 L46,11 L50,-2 L40,-10 L53,-10 Z" fill="#e8c34a" {...ink(2)} opacity={star} />}
    </g>
  </g>
);

/** Pawn ticket. Origin = centre. */
export const PawnTicket: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90,-36 L90,-36 L90,36 L-90,36 L-90,8 Q-80,0 -90,-8 Z" fill="#f0e2b0" {...ink(3)} />
    <text x={0} y={-12} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={16} fill="#5a4a2a">PAWN TICKET</text>
    <text x={0} y={12} textAnchor="middle" fontFamily={MONO} fontSize={14} fill="#5a4a2a" textLength={150} lengthAdjust="spacingAndGlyphs">No. 0417 · WATCH</text>
  </g>
);

/** Bank slip; stamp 0..1 shows the red PAID stamp landing. Origin = centre. */
export const BankSlip: React.FC<{ x?: number; y?: number; s?: number; r?: number; stamp?: number }> = ({ x = 0, y = 0, s = 1, r = 0, stamp = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-130} y={-70} width={260} height={140} rx={4} fill="#f2f4f6" {...ink(4)} />
    <text x={-114} y={-42} fontFamily={BOLD} fontWeight={800} fontSize={17} fill="#3e5a7a">TUITION DEPOSIT</text>
    <rect x={-114} y={-30} width={150} height={7} fill="#c9cdd1" /><rect x={-114} y={-16} width={190} height={7} fill="#c9cdd1" />
    <text x={-114} y={22} fontFamily={MONO} fontSize={14} fill="#3a3f45">CITY UNIVERSITY</text>
    <rect x={-114} y={34} width={120} height={7} fill="#c9cdd1" />
    {stamp > 0 && <g transform={`translate(52 18) rotate(-12) scale(${1 + (1 - stamp) * 0.4})`} opacity={stamp}>
      <rect x={-62} y={-26} width={124} height={52} rx={6} fill="none" stroke="#c0392b" strokeWidth={6} />
      <text x={0} y={13} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#c0392b" letterSpacing={3}>PAID</text>
    </g>}
  </g>
);

/** Rubber stamp (handle up). Origin = bottom of the rubber. */
export const RubberStamp: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-14} width={80} height={14} rx={2} fill="#8c2f2f" {...ink(3)} />
    <rect x={-46} y={-34} width={92} height={22} rx={4} fill="#4a3f36" {...ink(3)} />
    <path d="M-12,-34 L-16,-80 Q0,-90 16,-80 L12,-34 Z" fill="#6b4a3a" {...ink(3)} />
    <circle cx={0} cy={-96} r={22} fill="#6b4a3a" {...ink(3)} />
  </g>
);

/** Kitchen side cabinet with one drawer. open 0..1 slides the drawer out (toward camera = down). Origin = floor under middle. */
export const DrawerCabinet: React.FC<{ x?: number; y?: number; s?: number; open?: number }> = ({ x = 0, y = 0, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-300} width={240} height={300} fill="#454a50" {...ink(5)} />
    <rect x={-132} y={-314} width={264} height={20} fill="#6b7178" {...ink(4)} />
    <rect x={-104} y={-140} width={208} height={124} rx={4} fill="#3f454b" {...ink(3)} />
    <rect x={-24} y={-90} width={48} height={10} rx={4} fill="#9aa0a6" />
    {open > 0 && <g><path d={`M-104,-280 L104,-280 L${104 + 18 * open},${-280 + 70 * open} L${-104 - 18 * open},${-280 + 70 * open} Z`} fill="#2a2f34" {...ink(3)} />
      <path d={`M-80,-270 L60,-270 L${66 + 10 * open},${-270 + 46 * open} L${-86 - 10 * open},${-270 + 46 * open} Z`} fill="#3a3f45" opacity={0.8} /></g>}
    <g transform={`translate(0 ${open * 70})`}>
      <rect x={-104} y={-280} width={208} height={110 + open * 20} rx={4} fill="#4f555c" {...ink(3)} />
      <rect x={-24} y={-236 + open * 20} width={48} height={10} rx={4} fill="#9aa0a6" />
    </g>
  </g>
);

/** Car on jack stands for the garage (calm: no steam, no hazards). Origin = floor under the middle; lift raises the body. */
export const CarLifted: React.FC<{ x?: number; y?: number; s?: number; lift?: number; stands?: boolean }> = ({ x = 0, y = 0, s = 1, lift = 70, stands = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(0 ${-lift})`}>
      <path d="M-310,-70 L-300,-150 Q-296,-170 -270,-172 L-150,-176 L-90,-250 Q-80,-262 -60,-262 L130,-262 Q150,-262 162,-248 L220,-176 L290,-170 Q312,-168 314,-146 L316,-70 Z" fill="#5b6470" {...ink(6)} />
      <path d="M-78,-244 L-20,-244 L-20,-184 L-130,-182 Z" fill="#1c232b" {...ink(4)} />
      <path d="M0,-244 L124,-244 L180,-182 L0,-184 Z" fill="#1c232b" {...ink(4)} />
      <line x1={-10} y1={-262} x2={-10} y2={-80} stroke={INKC} strokeWidth={5} />
      <rect x={-50} y={-150} width={30} height={8} rx={4} fill="#9aa0a6" /><rect x={60} y={-150} width={30} height={8} rx={4} fill="#9aa0a6" />
      <path d="M-290,-70 L300,-70 L300,-50 L-290,-50 Z" fill="#2a2f34" {...ink(4)} />
      <path d="M-120,-50 L80,-50 L60,-34 L-100,-34 Z" fill="#3a3f45" {...ink(3)} />
      {[-190, 190].map((wx, i) => <g key={i} transform={`translate(${wx} -54)`}><circle r={56} fill="#1c1f22" {...ink(5)} /><circle r={24} fill="#7d848c" /><circle r={7} fill="#3a3f45" /></g>)}
    </g>
    {/* jack stands under the sills, just inside the wheels */}
    {stands && [-118, 118].map((k) => <g key={k}><path d={`M${k - 26},0 L${k - 8},${-lift - 50} L${k + 8},${-lift - 50} L${k + 26},0 Z`} fill="#a83a3a" {...ink(3)} /><rect x={k - 14} y={-lift - 56} width={28} height={10} rx={2} fill="#6b2a2a" {...ink(2)} /></g>)}
  </g>
);
/** Jack stands alone (drawn behind a figure lying under the car). Same placement as CarLifted's. */
export const JackStands: React.FC<{ x?: number; y?: number; s?: number; lift?: number }> = ({ x = 0, y = 0, s = 1, lift = 70 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-118, 118].map((k) => <g key={k}><path d={`M${k - 22},0 L${k - 7},${-lift - 50} L${k + 7},${-lift - 50} L${k + 22},0 Z`} fill="#8c3232" {...ink(3)} /><rect x={k - 12} y={-lift - 56} width={24} height={10} rx={2} fill="#5a2424" {...ink(2)} /></g>)}
  </g>
);
/** Mechanic's creeper board (he lies on it under the car). Origin = floor centre. */
export const Creeper: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-34} width={400} height={20} rx={8} fill="#3e5a7a" {...ink(4)} />
    <rect x={-210} y={-42} width={60} height={14} rx={6} fill="#2a2f34" {...ink(3)} />
    {[-160, 160].map((k) => <circle key={k} cx={k} cy={-8} r={9} fill="#1c1f22" {...ink(2)} />)}
  </g>
);

/* ---------- board ---------- */
export const D2IB_W = 2000, D2IB_H = 1300;
export const Day02ItemsBoard: React.FC = () => {
  const cell = (x: number, y: number, label: string, el: React.ReactNode, w = 300, h = 320) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#2a2e33" />
      <g transform={`translate(${x + w / 2} ${y + h - 50})`}>{el}</g>
      <text x={x + w / 2} y={y + h + 34} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{label}</text>
    </g>
  );
  const C = (i: number) => 30 + i * 330;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D2IB_W} ${D2IB_H}`} width="100%" height="100%">
        <text x={30} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 2 · Step 2 · individual items (drawn alone, before placing)</text>
        {cell(C(0), 90, "Dad's watch", <g><Watch x={-70} y={-110} s={1.3} glint={1} /><Watch x={70} y={-110} s={1.3} open={1} r={20} /></g>)}
        {cell(C(1), 90, "wrist · watch → strap mark", <g><Wrist x={20} y={-200} s={0.6} band={0} /><Wrist x={20} y={-70} s={0.6} band={1} /></g>)}
        {cell(C(2), 90, "graduation cap", <GradCap y={-80} s={1.2} />)}
        {cell(C(3), 90, "suitcase · zip / handle", <g><Suitcase x={-72} s={0.52} zip={0.5} /><Suitcase x={72} s={0.52} handle={0.6} /></g>)}
        {cell(C(4), 90, "jar · empty → full", <g><CollegeJar x={-70} fill={0.2} s={1.05} /><CollegeJar x={70} fill={0.85} s={1.05} /></g>)}
        {cell(C(5), 90, "money tipped out", <CashPile y={-80} s={1.1} n={6} />, 290)}
        {cell(C(0), 500, "CITY UNIVERSITY letter", <CityLetter s={0.95} />)}
        {cell(C(1), 500, "DEPOSIT DUE · past-due bills", <g><Bills x={-30} y={-10} /><TuitionNotice x={0} y={-40} s={1.05} r={-4} /></g>)}
        {cell(C(2), 500, "maths book + star sheet", <MathBook y={-120} s={0.95} />)}
        {cell(C(3), 500, "pawn ticket · stamp", <g><PawnTicket x={-40} y={-170} s={1.2} r={-6} /><RubberStamp x={60} y={-10} s={1.1} /></g>)}
        {cell(C(4), 500, "bank slip · PAID", <BankSlip y={-120} s={1} r={-3} />)}
        {cell(C(5), 500, "kitchen drawer · open", <DrawerCabinet s={0.75} open={1} />, 290)}
        {cell(C(0), 910, "delivery bike", <DeliveryBike x={10} s={0.62} />, 630, 320)}
        {cell(C(2), 910, "car on jack stands · creeper", <g><CarLifted y={-10} s={0.75} /><Creeper x={0} y={-10} s={0.6} /></g>, 630, 320)}
        {cell(C(4), 910, "shot 11 · watch on the pawn glass", <g><rect x={-290} y={-120} width={580} height={90} rx={6} fill="#8fa3b3" opacity={0.3} {...ink(3)} /><Watch x={-40} y={-80} s={1.1} open={1} r={-80} /><PawnTicket x={170} y={-80} s={0.9} r={6} /></g>, 620, 320)}
      </svg>
    </AbsoluteFill>
  );
};
