// Rules Written in Disaster #1 (SS Eastland, 1915): ship + world art in the Ship Guy 2D HD style (owner chose 2D, 2026-11-27).
// Side views: local units, waterline y=0, bow to the RIGHT, design length 1000, scaled to `w`.
// End view (from astern): local units, waterline y=0, centreline x=0, rolls with `list` (degrees, + = to port = to the right).
import React from "react";
import { INK } from "./art";
import { fontFamily } from "./scenes";
import { Mini, rndS } from "./sail";

const O = (w = 3) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const E_WHITE = "#f6f4ee", E_WHITE_D = "#d9dde2", E_FUNNEL = "#2a2a2e", E_BUFF = "#e8d9b0";
const HATS = ["top", "bonnet", "round", "bonnet", "top", "bonnet"] as const;
const COATS = ["#3a4a66", "#f2efe6", "#4a5a3a", "#f6f3ea", "#2a2a33", "#e8d6c0"];

const Windows: React.FC<{ x0: number; x1: number; y: number; h: number; step: number; lit?: boolean }> = ({ x0, x1, y, h, step, lit }) => (
  <g>{Array.from({ length: Math.floor((x1 - x0) / step) }).map((_, i) => <rect key={i} x={x0 + i * step + 3} y={y} width={step - 8} height={h} rx={2} fill={lit ? "#ffd27a" : "#3f5f80"} />)}</g>
);
const Rail: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 14 }) => (
  <g stroke={INK} strokeWidth={1.4} opacity={0.8}>
    <line x1={x0} y1={y - h} x2={x1} y2={y - h} strokeWidth={2.2} />
    {Array.from({ length: Math.floor((x1 - x0) / 10) }).map((_, i) => <line key={i} x1={x0 + i * 10} y1={y - h} x2={x0 + i * 10} y2={y} />)}
  </g>
);
/** a little white lifeboat (side) */
const LBoat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={-26} y1={-30} x2={-26} y2={0} {...O(2)} /><line x1={26} y1={-30} x2={26} y2={0} {...O(2)} />
    <path d="M-32 -12 L 32 -12 Q 28 2 18 4 L -18 4 Q -28 2 -32 -12 Z" fill="#fbfaf4" {...O(2)} />
    <path d="M-31 -8 L 31 -8" stroke="#c9ced3" strokeWidth={2} />
  </g>
);
const Raft: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 3 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <rect key={i} x={x - 22} y={y - 8 - i * 8} width={44} height={8} rx={2} fill="#c9a35a" {...O(1.5)} />)}</g>
);

// ================================================================== side view
export const EastlandSide: React.FC<{ w: number; t?: number; crowd?: number; boats?: "few" | "many"; smoke?: boolean; name?: boolean; lit?: boolean; wilmette?: boolean }> = ({ w, t = 0, crowd = 0, boats = "many", smoke = true, name = true, lit = false, wilmette = false }) => {
  const hull = "M20 -96 L 960 -100 Q 985 -100 995 -86 Q 990 -30 970 10 Q 960 36 930 40 L 90 40 Q 40 38 26 10 Q 12 -40 20 -96 Z";
  const hullC = wilmette ? "#7d8790" : E_WHITE;
  const sup = wilmette ? "#9aa3ab" : E_WHITE;
  const nBoats = boats === "many" ? 11 : 6;
  return (
    <g transform={`scale(${w / 1000})`}>
      {/* masts */}
      <line x1={900} y1={-100} x2={918} y2={-560} stroke="#6a4a2a" strokeWidth={7} /><line x1={140} y1={-100} x2={128} y2={-520} stroke="#6a4a2a" strokeWidth={7} />
      <line x1={918} y1={-555} x2={128} y2={-515} stroke={INK} strokeWidth={1.4} opacity={0.6} />
      {/* funnels */}
      {[430, 570].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 26} -270 L ${x - 22} -470 L ${x + 22} -470 L ${x + 26} -270 Z`} fill={wilmette ? "#6f7880" : E_BUFF} {...O(3)} />
          <rect x={x - 23} y={-470} width={46} height={40} fill={E_FUNNEL} />
          <path d={`M${x - 22} -470 L ${x + 22} -470`} {...O(3)} />
          {smoke && <g opacity={0.55}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={x - 30 - k * 46 - ((t * 0.6 + i * 30) % 46)} cy={-500 - k * 22} r={22 + k * 9} fill="#5a5d63" />)}</g>}
        </g>
      ))}
      {/* hull */}
      <path d={hull} fill={hullC} {...O(4)} />
      <path d="M26 6 Q 40 38 90 40 L 930 40 Q 960 36 970 10 L 975 2 L 22 -2 Z" fill="#2a2a2e" />
      <path d="M22 -4 L 978 -4" stroke="#b8432f" strokeWidth={6} />
      {Array.from({ length: 38 }).map((_, i) => <circle key={i} cx={60 + i * 23} cy={-50} r={5} fill={lit ? "#ffd27a" : "#3f5f80"} {...O(1.2)} />)}
      {name && <text x={890} y={-64} textAnchor="end" fontFamily="Georgia, serif" fontWeight={700} fontSize={26} fill={wilmette ? "#f4f1e8" : INK} letterSpacing={3}>{wilmette ? "WILMETTE" : "EASTLAND"}</text>}
      {/* decks */}
      <rect x={70} y={-160} width={860} height={62} fill={sup} {...O(3)} />
      <Windows x0={84} x1={916} y={-148} h={34} step={26} lit={lit} />
      <rect x={90} y={-220} width={820} height={60} fill={sup} {...O(3)} />
      {Array.from({ length: 41 }).map((_, i) => <line key={i} x1={96 + i * 20} y1={-218} x2={96 + i * 20} y2={-162} stroke={INK} strokeWidth={2} opacity={0.6} />)}
      <rect x={90} y={-200} width={820} height={30} fill="#3f5f80" opacity={0.25} />
      <Rail x0={90} x1={910} y={-162} />
      <rect x={150} y={-270} width={700} height={50} fill={sup} {...O(3)} />
      <Windows x0={162} x1={838} y={-262} h={28} step={24} lit={lit} />
      <Rail x0={90} x1={910} y={-222} />
      {/* pilot house */}
      <rect x={820} y={-318} width={80} height={48} fill={sup} {...O(3)} />
      <Windows x0={826} x1={896} y={-310} h={18} step={14} />
      <path d="M812 -318 L 908 -318" {...O(4)} />
      {/* lifeboats + rafts high on top: the weight up high */}
      {!wilmette && Array.from({ length: nBoats }).map((_, i) => <LBoat key={i} x={190 + i * (600 / Math.max(1, nBoats - 1))} y={-276} s={1} />)}
      {!wilmette && boats === "many" && Array.from({ length: 8 }).map((_, i) => <Raft key={i} x={230 + i * 72} y={-300} n={3} />)}
      {wilmette && <g>{[300, 700].map((x) => <g key={x}><rect x={x - 30} y={-300} width={60} height={30} fill="#6f7880" {...O(2)} /><line x1={x} y1={-290} x2={x + 60} y2={-300} stroke="#3a3f45" strokeWidth={8} /></g>)}</g>}
      {/* crowd along the rails */}
      {crowd > 0 && Array.from({ length: Math.round(crowd * 70) }).map((_, i) => {
        const row = i % 3, x = 100 + rndS(i) * 800, y = [-160, -222, -270][row];
        return <Mini key={i} x={x} y={y + 2} s={0.62} hat={HATS[i % HATS.length] as any} coat={COATS[i % COATS.length]} t={t} seed={i} wave={i % 5 === 0} />;
      })}
      {/* flags */}
      <path d={`M918 -560 l 40 ${6 + Math.sin(t * 0.2) * 3} l -40 12 Z`} fill={wilmette ? "#3a4a66" : "#c8102e"} {...O(1.5)} />
      <path d={`M128 -520 l -50 ${4 + Math.sin(t * 0.2 + 1) * 3} l 50 22 Z`} fill="#fff" {...O(1.5)} />
      {!wilmette && <g transform="translate(78 -518)"><rect x={-48} y={0} width={20} height={12} fill="#c8102e" /><rect x={-48} y={0} width={10} height={6} fill="#3a4a8a" /></g>}
    </g>
  );
};

// ================================================================== end view (from astern): THE teaching view for list/roll
export const EastlandEnd: React.FC<{ h: number; list?: number; t?: number; crowd?: number; crowdSide?: number; tanks?: number[]; cut?: boolean; boats?: boolean; ballast?: number }> = ({ h, list = 0, t = 0, crowd = 0, crowdSide = 0, tanks, cut = false, boats = true, ballast = 0 }) => {
  // design: hull beam 220 (x -110..110), keel y=40, decks up to y=-420 (tall + narrow)
  const s = h / 480;
  const decks = [-90, -160, -220, -270];
  return (
    <g transform={`scale(${s}) rotate(${list} 0 0)`}>
      {/* hull section */}
      <path d="M-110 -96 L 110 -96 Q 116 -20 100 20 Q 70 44 0 46 Q -70 44 -100 20 Q -116 -20 -110 -96 Z" fill={E_WHITE} {...O(4)} />
      <path d="M-104 6 Q -90 40 0 46 Q 90 40 104 6 Z" fill="#2a2a2e" />
      {cut && <g>
        <path d="M-96 -86 L 96 -86 Q 100 -20 88 14 Q 62 36 0 38 Q -62 36 -88 14 Q -100 -20 -96 -86 Z" fill="#3a3f48" {...O(2)} />
        {/* ballast tanks: left/right, fill 0..1 */}
        {[-1, 1].map((sd, i) => {
          const f = Math.max(0, Math.min(1, tanks?.[i] ?? 0));
          return <g key={sd}>
            <rect x={sd < 0 ? -84 : 10} y={-4} width={74} height={34} rx={6} fill="#20242a" {...O(2)} />
            <rect x={sd < 0 ? -84 : 10} y={30 - 34 * f} width={74} height={34 * f} rx={4} fill="#3f86b0" />
            <text x={sd * 47} y={22} textAnchor="middle" fontFamily={fontFamily} fontSize={12} fontWeight={700} fill="#cfe3f0">BALLAST</text>
          </g>;
        })}
        <rect x={-30} y={-70} width={60} height={50} fill="#6a6f78" {...O(2)} /><circle cx={0} cy={-45} r={14} fill="#9aa3ab" {...O(2)} />
      </g>}
      {/* superstructure: tall + narrow */}
      {decks.map((y, i) => {
        const half = [108, 104, 92, 80][i];
        const nextY = i < 3 ? decks[i + 1] : y - 50;
        return <g key={i}>
          <rect x={-half} y={nextY} width={half * 2} height={y - nextY} fill={i === 1 ? "#e8ebee" : E_WHITE} {...O(3)} />
          {[-1, 1].map((sd) => <rect key={sd} x={sd < 0 ? -half + 6 : half - 30} y={nextY + 10} width={24} height={(y - nextY) - 22} rx={3} fill="#3f5f80" opacity={0.8} />)}
          <line x1={-half} y1={y} x2={half} y2={y} {...O(3)} />
        </g>;
      })}
      {/* funnels (one behind the other from astern) */}
      <path d="M-24 -320 L -22 -470 L 22 -470 L 24 -320 Z" fill={E_BUFF} {...O(3)} /><rect x={-22} y={-470} width={44} height={36} fill={E_FUNNEL} />
      {/* lifeboats + rafts on top, both sides: weight up high */}
      {boats && [-1, 1].map((sd) => <g key={sd}>
        <path d={`M${sd * 78} -332 l ${sd * 26} 0 l 0 -30`} {...O(3)} fill="none" />
        <ellipse cx={sd * 92} cy={-348} rx={30} ry={14} fill="#fbfaf4" {...O(2.5)} />
        <rect x={sd * 52 - 18} y={-344} width={36} height={22} rx={3} fill="#c9a35a" {...O(2)} />
      </g>)}
      {/* crowd: crowdSide -1..1 shifts people to one side */}
      {crowd > 0 && Array.from({ length: Math.round(crowd * 36) }).map((_, i) => {
        const row = i % 4, y = [-160, -220, -270, -320][row];
        const half = [100, 96, 84, 70][row];
        const u = (rndS(i) * 2 - 1) * (1 - Math.abs(crowdSide)) + crowdSide;
        return <Mini key={i} x={Math.max(-half + 10, Math.min(half - 10, u * half))} y={y} s={0.75} hat={HATS[i % HATS.length] as any} coat={COATS[i % COATS.length]} t={t} seed={i} />;
      })}
      {/* balance point (centre of gravity) marker */}
      {ballast > 0 && <g><circle cx={0} cy={-150 + 0} r={0} /></g>}
    </g>
  );
};

/// ================================================================== capsized hull (seen from across the river, a little above)
// She rolled away from the dock onto her port side: her starboard side faces the sky (a long white "island" people stood on),
// her keel + red bottom paint face the dock, her decks, funnels and masts lie in the river toward us.
// Local units: length 1000, bow on the LEFT, y=0 = the waterline along the near (deck) edge.
export const EastlandCapsized: React.FC<{ w: number; t?: number; people?: number; water?: string }> = ({ w, t = 0, people = 0, water = "#4c6a67" }) => {
  const side = "M-30 0 L 960 0 Q 1012 -6 1016 -56 Q 1012 -104 952 -112 L 52 -112 Z";
  const ppl = Array.from({ length: Math.round(people * 46) }).map((_, i) => ({ i, x: 90 + rndS(i + 7) * 840, y: -102 + rndS(i + 51) * 84 })).sort((a, b) => a.y - b.y);
  return (
    <g transform={`scale(${w / 1000})`}>
      {/* masts lying flat in the water toward us */}
      {[150, 880].map((x, i) => <line key={x} x1={x} y1={4} x2={x + (i ? 40 : -30)} y2={150} stroke="#6a4a2a" strokeWidth={6} />)}
      {/* the two funnels lying in the river (buff with black tops), mostly under water */}
      {[[430, 38], [570, 26]].map(([x, r]) => <g key={x} transform={`translate(${x} 6) rotate(${r})`}>
        <rect x={-24} y={0} width={48} height={150} rx={6} fill={E_BUFF} {...O(3)} /><rect x={-24} y={118} width={48} height={32} fill={E_FUNNEL} {...O(3)} />
        <ellipse cx={0} cy={150} rx={24} ry={8} fill="#111" />
      </g>)}
      {/* the decks + cabin windows, plunging into the water */}
      <path d="M-10 0 L 945 0 L 935 34 L 10 34 Z" fill={E_WHITE_D} {...O(3)} />
      {Array.from({ length: 46 }).map((_, i) => <rect key={i} x={30 + i * 20} y={8} width={11} height={18} rx={2} fill="#3f5f80" />)}
      <Rail x0={20} x1={930} y={0} h={10} />
      {/* the starboard side (now the "roof"), with portholes + name */}
      <path d={side} fill={E_WHITE} {...O(4)} />
      <path d="M-14 -22 L 968 -22" stroke={E_WHITE_D} strokeWidth={4} />
      <path d="M8 -50 L 1000 -50" stroke={E_WHITE_D} strokeWidth={3} />
      {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={70 + i * 22} cy={-36} rx={5.5} ry={3.5} fill="#3f5f80" {...O(1)} />)}
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={130 + i * 26} cy={-64} rx={4.5} ry={3} fill="#3f5f80" {...O(1)} />)}
      <text x={110} y={-74} fontFamily="Georgia, serif" fontWeight={700} fontSize={20} fill={INK} letterSpacing={3} opacity={0.85}>EASTLAND</text>
      {/* the bottom of the hull, toward the dock: black boot-top + red anti-fouling paint, the keel line */}
      <path d="M44 -98 L 970 -98 Q 1008 -96 1014 -70 L 1016 -56 Q 1012 -104 952 -112 L 52 -112 Z" fill="#8a2f25" />
      <path d="M48 -96 L 985 -96" stroke="#1d1d22" strokeWidth={5} />
      <path d="M52 -112 L 952 -112" stroke={INK} strokeWidth={5} />
      {/* the stern: rudder + one propeller blade out of the water */}
      <path d="M996 -100 L 1048 -104 Q 1056 -96 1050 -84 L 1004 -80 Z" fill="#8a2f25" {...O(3)} />
      <line x1={990} y1={-92} x2={1050} y2={-94} stroke={INK} strokeWidth={2} opacity={0.6} />
      {/* the river laps over the decks */}
      <rect x={-200} y={10} width={1450} height={260} fill={water} opacity={0.72} />
      <path d={`M-40 10 ${Array.from({ length: 34 }).map((_, i) => `q 15 ${i % 2 ? 6 : -6} 30 0`).join(" ")}`} fill="none" stroke="#cfe3e0" strokeWidth={3} opacity={0.8} />
      {/* floating lifeboats, a raft, a straw hat */}
      {[[250, 70, -6], [690, 96, 8], [820, 60, -3]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 0.08 + i) * 2}) rotate(${r})`}><path d="M-34 -10 L 34 -10 Q 30 6 18 8 L -18 8 Q -30 6 -34 -10 Z" fill="#fbfaf4" {...O(2)} /></g>)}
      <rect x={520} y={60} width={44} height={10} rx={2} fill="#c9a35a" {...O(1.5)} />
      <g transform={`translate(340 ${120 + Math.sin(t * 0.1) * 2})`}><ellipse rx={18} ry={5} fill="#e8d6a0" {...O(1.5)} /><rect x={-9} y={-9} width={18} height={7} fill="#e8d6a0" {...O(1.5)} /><rect x={-9} y={-5} width={18} height={3} fill="#3a4a66" /></g>
      {/* rescuers + survivors standing on the side */}
      {ppl.map(({ i, x, y }) => <Mini key={i} x={x} y={y} s={0.55 + (y + 102) / 84 * 0.15} hat={HATS[i % HATS.length] as any} coat={COATS[i % COATS.length]} t={t} seed={i} wave={i % 5 === 0} />)}
    </g>
  );
};

/** 1915 harbour steam tug (side, bow LEFT): black hull, white deckhouse, tall stack. Local length 1000, waterline y=0. */
export const SteamTug: React.FC<{ w: number; t?: number; name?: string; smoke?: boolean }> = ({ w, t = 0, name = "KENOSHA", smoke = true }) => (
  <g transform={`scale(${w / 1000})`}>
    {smoke && <g opacity={0.5}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={560 + k * 50 + ((t * 0.7) % 50)} cy={-470 - k * 30} r={26 + k * 12} fill="#4a4d52" />)}</g>}
    <line x1={150} y1={-90} x2={140} y2={-380} stroke="#6a4a2a" strokeWidth={8} />
    <path d="M520 -180 L 524 -440 L 596 -440 L 600 -180 Z" fill="#2a2a2e" {...O(4)} /><rect x={522} y={-400} width={76} height={34} fill="#b8432f" /><rect x={518} y={-452} width={84} height={14} fill="#1d1d22" {...O(3)} />
    <path d="M610 -300 l 0 -40 m -8 0 l 16 0" {...O(4)} fill="none" />
    {/* hull: high bow on the left, low towing stern */}
    <path d="M10 -112 Q 60 -96 140 -92 L 880 -74 Q 960 -72 992 -60 Q 984 -10 940 20 L 160 30 Q 60 26 40 -20 Q 26 -70 10 -112 Z" fill="#1f1f24" {...O(5)} />
    <path d="M36 -16 Q 60 26 160 30 L 940 20 Q 970 4 980 -8 Z" fill="#8a2f25" />
    <path d="M14 -104 Q 70 -88 140 -84 L 880 -66 Q 950 -64 990 -54" stroke="#e8d9b0" strokeWidth={6} fill="none" />
    <path d="M18 -96 Q 0 -60 20 -40" stroke="#c9a35a" strokeWidth={14} fill="none" strokeLinecap="round" />
    {/* deckhouse + pilot house */}
    <rect x={300} y={-180} width={460} height={100} rx={6} fill="#f2efe6" {...O(4)} />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={360 + i * 70} cy={-130} r={14} fill="#3f5f80" {...O(2)} />)}
    <rect x={240} y={-290} width={200} height={110} rx={6} fill="#f2efe6" {...O(4)} />
    {[0, 1, 2].map((i) => <rect key={i} x={256 + i * 62} y={-270} width={48} height={50} rx={4} fill="#3f5f80" {...O(2)} />)}
    <path d="M226 -296 L 454 -296" {...O(8)} />
    <circle cx={700} cy={-150} r={22} fill="none" stroke="#e8352b" strokeWidth={10} />
    {/* towing bitt */}
    <rect x={860} y={-110} width={26} height={40} fill="#3a3a40" {...O(3)} />
    <text x={110} y={-46} fontFamily="Georgia, serif" fontWeight={700} fontSize={36} fill="#f2efe6" letterSpacing={3}>{name}</text>
  </g>
);

/** 1915 motor ambulance (side, facing LEFT), local ~580 wide, ground y=0 */
export const Ambulance1915: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => {
  const Wheel: React.FC<{ cx: number }> = ({ cx }) => (
    <g transform={`translate(${cx} -48)`}>
      <circle r={48} fill="#1d1d22" {...O(3)} /><circle r={40} fill="#c9a35a" {...O(2)} /><circle r={30} fill="#7a5a36" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 6) * 38} y2={Math.sin(i * Math.PI / 6) * 38} stroke="#e8c98a" strokeWidth={4} />)}
      <circle r={9} fill="#3a3a40" {...O(2)} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={270} ry={12} fill="#000" opacity={0.2} />
      {/* chassis + running board */}
      <rect x={-230} y={-70} width={460} height={14} fill="#1d1d22" />
      <path d="M-150 -60 L 70 -60" stroke="#1d1d22" strokeWidth={10} />
      {/* rear box body: cream with a red cross */}
      <path d="M-40 -66 L 230 -66 L 230 -300 Q 230 -316 214 -316 L -40 -316 Z" fill="#efe9da" {...O(5)} />
      <path d="M-50 -316 Q 95 -340 240 -316" fill="#3d4a34" {...O(5)} />
      <rect x={-20} y={-300} width={232} height={30} fill="#3d4a34" />
      <text x={96} y={-278} transform={flip ? "translate(192 0) scale(-1 1)" : undefined} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={22} fill="#efe9da">AMBULANCE</text>
      <rect x={140} y={-250} width={70} height={60} rx={4} fill="#9fb4c2" {...O(3)} /><path d="M140 -250 Q 160 -210 175 -250 Q 190 -210 210 -250" fill="#efe9da" opacity={0.9} />
      <path d="M10 -200 h 34 v -34 h 32 v 34 h 34 v 32 h -34 v 34 h -32 v -34 h -34 Z" fill="#d23a33" {...O(2)} />
      {/* open driver's cab: roof, post, seat, steering wheel */}
      <path d="M-160 -300 L -40 -300" {...O(8)} />
      <line x1={-150} y1={-300} x2={-150} y2={-150} {...O(5)} />
      <path d="M-100 -80 L -100 -170 Q -100 -184 -84 -184 L -50 -184 L -50 -80 Z" fill="#4a2e22" {...O(3)} />
      <line x1={-150} y1={-140} x2={-122} y2={-180} {...O(5)} /><ellipse cx={-118} cy={-184} rx={22} ry={6} fill="none" {...O(4)} />
      {/* hood + brass radiator + lamp */}
      <path d="M-270 -76 L -270 -170 L -150 -160 L -150 -76 Z" fill="#3d4a34" {...O(4)} />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={-238 + i * 22} y1={-150} x2={-238 + i * 22} y2={-100} stroke="#232b1e" strokeWidth={4} />)}
      <rect x={-290} y={-182} width={26} height={110} rx={4} fill="#c9a35a" {...O(4)} />
      <g transform="translate(-292 -136)"><circle r={18} fill="#e0c37a" {...O(3)} /><circle r={10} fill="#fff6d8" /></g>
      {/* fenders over the wheels */}
      <path d="M-280 -60 Q -280 -116 -200 -116 Q -134 -116 -128 -70" fill="none" stroke="#1d1d22" strokeWidth={12} strokeLinecap="round" />
      <path d="M58 -66 Q 64 -116 120 -116 Q 180 -116 184 -66" fill="none" stroke="#1d1d22" strokeWidth={12} strokeLinecap="round" />
      <Wheel cx={-200} /><Wheel cx={120} />
    </g>
  );
};
// ================================================================== Titanic (simple 4-funnel liner, side), for chapter 1
export const TitanicSide: React.FC<{ w: number; boats?: number }> = ({ w, boats = 20 }) => (
  <g transform={`scale(${w / 1000})`}>
    {[330, 450, 570, 690].map((x, i) => <g key={i}><path d={`M${x - 22} -150 L ${x - 14} -300 L ${x + 22} -300 L ${x + 26} -150 Z`} fill="#e0a23b" {...O(3)} transform={`skewX(-8)`} /><rect x={x - 18} y={-300} width={40} height={26} fill={E_FUNNEL} transform="skewX(-8)" /></g>)}
    <line x1={170} y1={-100} x2={180} y2={-360} stroke="#6a4a2a" strokeWidth={5} /><line x1={860} y1={-100} x2={870} y2={-360} stroke="#6a4a2a" strokeWidth={5} />
    <path d="M10 -100 L 975 -104 Q 990 -60 982 0 Q 976 30 950 38 L 70 38 Q 30 36 18 10 Q 6 -40 10 -100 Z" fill="#1d1d22" {...O(4)} />
    <path d="M14 -6 L 984 -6" stroke="#b8432f" strokeWidth={6} />
    <rect x={100} y={-150} width={780} height={50} fill="#f6f4ee" {...O(3)} />
    <Windows x0={110} x1={870} y={-140} h={22} step={20} />
    <rect x={180} y={-180} width={600} height={30} fill="#f6f4ee" {...O(3)} />
    {Array.from({ length: Math.min(boats, 20) }).map((_, i) => <ellipse key={i} cx={200 + (i % 10) * 60} cy={-188 - Math.floor(i / 10) * 8} rx={22} ry={7} fill="#fbfaf4" {...O(1.5)} />)}
  </g>
);

// ================================================================== Chicago River, 1915 (backdrop)
export const ChicagoRiver: React.FC<{ t: number; wy?: number; bridge?: boolean; dawn?: boolean; crowd?: number; dusk?: boolean }> = ({ t, wy = 760, bridge = true, dawn = true, crowd = 0, dusk = false }) => (
  <g>
    <defs>
      <linearGradient id="chisky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? "#5a6a8a" : "#9cc3dc"} /><stop offset="1" stopColor={dusk ? "#f0b48a" : dawn ? "#f7e2bf" : "#dceaf2"} /></linearGradient>
      <linearGradient id="chiriver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d7a76" /><stop offset="1" stopColor="#3a5552" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#chisky)" />
    {/* far skyline */}
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={i * 125 - 20} y={300 - rndS(i) * 150} width={110} height={400} fill="#b8b2a8" opacity={0.55} />)}
    {/* brick warehouses on the far bank */}
    {Array.from({ length: 7 }).map((_, i) => {
      const x = i * 290 - 40, hh = 260 + rndS(i + 3) * 120;
      return <g key={i}>
        <rect x={x} y={wy - 70 - hh} width={270} height={hh} fill={["#9a4a3a", "#8a5a42", "#a8603e", "#7d4436"][i % 4]} {...O(3)} />
        {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => <rect key={`${r}${c}`} x={x + 16 + c * 42} y={wy - 50 - hh + r * 60} width={24} height={36} fill="#3a3a3e" opacity={0.75} />))}
        <rect x={x} y={wy - 74 - hh} width={270} height={14} fill="#5a3a2e" />
      </g>;
    })}
    {/* wharf */}
    <rect x={0} y={wy - 70} width={1920} height={70} fill="#8a7a62" {...O(3)} />
    {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={i * 82} y={wy - 70} width={12} height={70} fill="#6a5a46" />)}
    {crowd > 0 && Array.from({ length: Math.round(crowd * 50) }).map((_, i) => <Mini key={i} x={20 + rndS(i + 40) * 1880} y={wy - 66} s={1} hat={HATS[i % HATS.length] as any} coat={COATS[i % COATS.length]} t={t} seed={i} wave={i % 6 === 0} />)}
    {/* river */}
    <rect x={0} y={wy} width={1920} height={1080 - wy} fill="url(#chiriver)" />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${((i * 173 + t * 0.8) % 2000) - 40} ${wy + 30 + (i % 4) * 60} q 18 -6 36 0 t 36 0`} stroke="#8fb0aa" strokeWidth={3} fill="none" />)}
    {/* iron bascule bridge on the right */}
    {bridge && <g transform={`translate(1640 ${wy - 70})`}>
      <rect x={-20} y={-40} width={300} height={40} fill="#4a4f58" {...O(3)} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-20 + i * 30} 0 L ${-5 + i * 30} -40 L ${10 + i * 30} 0`} stroke="#2a2e36" strokeWidth={4} fill="none" />)}
      <rect x={-60} y={-180} width={60} height={180} fill="#5a5f68" {...O(3)} /><path d="M-66 -180 L -30 -220 L 6 -180 Z" fill="#3a3e46" {...O(3)} />
    </g>}
  </g>
);
