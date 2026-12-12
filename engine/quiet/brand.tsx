// Channel branding for "Unsaid Stories" in the Day 1 look: white round-head hero, charcoal night world, warm lamp,
// dark speech bubble with a light border. Logo 800x800, banner 2560x1440 (safe area 1546x423), watermark 150x150.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Stick } from "./day01-cast";
import { Chair, INKC, Light, Mug, NightCity, Table, Thermos, WARM, ink } from "./day01-sets";
import { Look } from "./people";

const HERO: Look = { skin: "#ffffff", hair: "#e9ecef", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" };

/** Dad's head (looking right, soft sad brows) + an empty dark speech bubble with "…". Drawn in a 800x800 box. */
const Mark: React.FC<{ bg?: boolean }> = ({ bg = true }) => (
  <g>
    {bg && <>
      <defs>
        <radialGradient id="lg" cx="0.42" cy="0.58" r="0.7"><stop offset="0" stopColor="#3a3330" /><stop offset="0.55" stopColor="#22262a" /><stop offset="1" stopColor="#141619" /></radialGradient>
      </defs>
      <rect width={800} height={800} fill="url(#lg)" />
      <Light id="lgw" x={320} y={470} rx={420} ry={380} o={0.32} />
    </>}
    {/* shoulders */}
    <path d="M150,800 C150,660 230,600 330,600 C430,600 510,660 510,800 Z" fill="#ffffff" stroke={INKC} strokeWidth={16} />
    {/* head */}
    <circle cx={330} cy={430} r={175} fill="#ffffff" stroke={INKC} strokeWidth={16} />
    <ellipse cx={398} cy={420} rx={15} ry={22} fill={INKC} />
    <ellipse cx={462} cy={426} rx={13} ry={20} fill={INKC} />
    <g stroke={INKC} strokeWidth={12} strokeLinecap="round" fill="none">
      <path d="M368,368 L414,352" /><path d="M444,352 L488,366" />
    </g>
    {/* the unsaid: empty bubble */}
    <path d="M560,330 L520,392 L604,346 Z" fill="#17191c" stroke="#dfe3e6" strokeWidth={9} strokeLinejoin="round" />
    <rect x={520} y={150} width={240} height={200} rx={54} fill="#17191c" stroke="#dfe3e6" strokeWidth={9} />
    <rect x={548} y={330} width={60} height={22} fill="#17191c" />
    {[592, 640, 688].map((x) => <circle key={x} cx={x} cy={252} r={17} fill="#f2f4f6" />)}
  </g>
);

export const LOGO = 800;
export const ChannelLogo: React.FC = () => (
  <AbsoluteFill><svg viewBox="0 0 800 800" width="100%" height="100%"><Mark /></svg></AbsoluteFill>
);
export const WM = 150;
export const ChannelWatermark: React.FC = () => (
  <AbsoluteFill style={{ background: "transparent" }}>
    <svg viewBox="70 110 720 720" width="100%" height="100%"><Mark bg={false} /></svg>
  </AbsoluteFill>
);

/* ---------- banner ---------- */
export const BW = 2560, BH = 1440;
const SAFE = { x: (BW - 1546) / 2, y: (BH - 423) / 2, w: 1546, h: 423 }; // 507,508 → 2053,931
export const ChannelBanner: React.FC<{ guides?: boolean }> = ({ guides }) => {
  const G = SAFE.y + SAFE.h - 6;          // floor line inside the safe area
  const s = 0.74;                          // figure scale (≈360 px tall seated)
  const tx = 870;                          // table centre
  const tableH = 228 * s, top = G - tableH;
  return (
    <AbsoluteFill style={{ background: "#141619" }}>
      <svg viewBox={`0 0 ${BW} ${BH}`} width="100%" height="100%">
        <defs>
          <linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15181b" /><stop offset="0.6" stopColor="#262b30" /><stop offset="1" stopColor="#202428" /></linearGradient>
          <linearGradient id="bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2624" /><stop offset="1" stopColor="#1c1a18" /></linearGradient>
          <radialGradient id="bv" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
        </defs>
        <rect width={BW} height={G} fill="url(#bw)" />
        {Array.from({ length: 64 }).map((_, i) => <rect key={i} x={i * 40} y={0} width={16} height={G} fill="#fff" opacity={0.022} />)}
        {/* night window, left (seen on TV / desktop) */}
        <rect x={130} y={430} width={300} height={360} fill="#121820" />
        <NightCity x={130} y={590} w={300} h={200} seed={23} lit={0.2} />
        <circle cx={350} cy={500} r={22} fill="#e8ecf0" opacity={0.85} />
        <rect x={130} y={430} width={300} height={360} fill="none" stroke="#5c6268" strokeWidth={14} /><line x1={280} y1={430} x2={280} y2={790} stroke="#5c6268" strokeWidth={8} />
        {/* wall clock right of the table, near 2 AM */}
        <g transform="translate(1110 600)"><circle r={42} fill="#dfe3e6" {...ink(5)} /><line x1={0} y1={0} x2={22} y2={-14} stroke={INKC} strokeWidth={6} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-32} stroke={INKC} strokeWidth={4} strokeLinecap="round" /></g>
        {/* floor */}
        <rect y={G} width={BW} height={BH - G} fill="url(#bf)" />
        <rect y={G - 24} width={BW} height={24} fill="#2a2f34" />
        {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={i * 90 - 200} y1={G} x2={i * 120 - 700} y2={BH} stroke="#151311" strokeWidth={3} opacity={0.7} />)}
        {/* hanging lamp over the table */}
        <line x1={tx} y1={0} x2={tx} y2={560} stroke="#0e1012" strokeWidth={5} />
        <path d={`M${tx - 72},610 L${tx + 72},610 L${tx + 38},556 L${tx - 38},556 Z`} fill="#5c6268" {...ink(4)} />
        <ellipse cx={tx} cy={610} rx={68} ry={10} fill={WARM} />
        <Light id="bl" x={tx} y={760} rx={620} ry={420} o={0.42} />
        {/* Dad alone at the table, hands around the thermos */}
        <Chair x={tx - 205} y={G} seat={142 * s} s={0.8} />
        <Table x={tx} y={G} w={300} h={tableH} />
        <Thermos x={tx + 40} y={top} s={0.9} wear={1} />
        <Mug x={tx + 110} y={top} s={0.8} fill={0} />
        <Stick x={tx - 190} y={G} s={s} look={HERO} legs="sit" eye="down" brow={0.7} tilt={18} lean={10}
          armF={[[78, -306], [156, -352]]} armB={[[70, -310], [146, -356]]} />
        {/* title block, inside the safe area */}
        <text x={1200} y={712} fontFamily={BOLD} fontWeight={800} fontSize={104} fill="#f2f4f6" letterSpacing={4} textLength={830} lengthAdjust="spacingAndGlyphs">UNSAID STORIES</text>
        <text x={1204} y={784} fontFamily={BOLD} fontWeight={600} fontSize={40} fill="#c9cdd1" textLength={790} lengthAdjust="spacingAndGlyphs">the things they carried — but never said</text>
        <rect x={1204} y={822} width={470} height={62} rx={12} fill="#17191c" stroke="#dfe3e6" strokeWidth={3} />
        <text x={1236} y={864} fontFamily={BOLD} fontWeight={800} fontSize={30} fill={WARM} textLength={406} lengthAdjust="spacingAndGlyphs">NEW STORY EVERY DAY</text>
        <rect width={BW} height={BH} fill="url(#bv)" />
        {guides && <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} fill="none" stroke="#ff4d4d" strokeWidth={4} strokeDasharray="20 12" />}
      </svg>
    </AbsoluteFill>
  );
};
