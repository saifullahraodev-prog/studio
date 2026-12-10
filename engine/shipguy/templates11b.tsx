// The Ship Guy #10 (Zheng He), Part 2 in look v2: seven voyages, the arriving fleet (first person), the pirate Chen Zuyi,
// the Sri Lankan king, the giraffe, and the big question: how big were the ships? Quiet for violence (no gore, no execution shown).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { IDLE } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, clamp01 } from "./templates3";
import { rnd } from "./templates5";
import { O, Txt, ease } from "./templates7";
import { greekLook, Look } from "./looks";
import { BackOf, Blur, Dust, Golden, Haze } from "./styletest";
import { Grade, Push, Sea } from "./templates10";
import { Caravel, TreasureShip } from "./ships11";
import { ZHENG, ZHUDI } from "./templates11";

const TShip: React.FC<{ x: number; y: number; s: number; t: number; flip?: boolean; masts?: number; furl?: number; seed?: number; crew?: boolean }> = ({ x, y, s, t, flip, masts = 7, furl = 0, seed = 0, crew }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><TreasureShip t={t} masts={masts} furl={furl} seed={seed} crew={crew ?? s > 0.25} /></g>
);
const SOLDIER = (i: number): Look => ({ helmet: "minghelm", beard: i % 2 ? "stubble" : "none", beardC: "#1a1416", tunicC: "#8a2a24", armour: "#4a4a52", cloakC: "none" });
const PIRATE: Look = { hair: "topknot", hairC: "#1a1416", beard: "short", beardC: "#1a1416", stache: "droopy", scar: true, brows: "thick", tunicC: "#3a3a3a", cloakC: "#8a6a3a" };
const KING_L: Look = { hair: "long", hairC: "#1a1416", beard: "full", beardC: "#1a1416", stache: "thick", helmet: "cap", helmetC: "#e0b13a", tunicC: "#efe6d2", cloakC: "#8a2a24" };
const LOCAL = (i: number): Look => ({ ...greekLook(800 + i), helmet: i % 3 === 0 ? "headband" : "none", helmetC: "#efe6d2", tunicC: ["#e8d8b0", "#c9a878", "#9ab08a", "#d8b0a0"][i % 4], cloakC: "none" });

/** a giraffe (side view, facing right), feet at (0,0), ~height 560 at s=1 */
const Giraffe: React.FC<{ t: number; s?: number }> = ({ t, s = 1 }) => {
  const nod = Math.sin(t * 0.06) * 4;
  return (
    <g transform={`scale(${s})`}>
      {[[-60, 0], [-30, 0], [70, 0], [100, 0]].map(([x], i) => <line key={i} x1={x} y1={-200} x2={x + (i % 2 ? 4 : -4)} y2={0} stroke="#c8903a" strokeWidth={18} strokeLinecap="round" />)}
      <ellipse cx={20} cy={-220} rx={120} ry={60} fill="#e0a848" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${nod} 110 -240)`}>
        <path d="M100 -250 L 170 -500 L 200 -496 L 140 -230 Z" fill="#e0a848" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={205} cy={-512} rx={44} ry={24} fill="#e0a848" stroke={INK} strokeWidth={6} transform="rotate(20 205 -512)" />
        <line x1={180} y1={-530} x2={176} y2={-562} stroke={INK} strokeWidth={6} /><circle cx={176} cy={-566} r={7} fill="#5a3a1a" />
        <line x1={196} y1={-534} x2={196} y2={-566} stroke={INK} strokeWidth={6} /><circle cx={196} cy={-570} r={7} fill="#5a3a1a" />
        <circle cx={208} cy={-518} r={5} fill={INK} />
      </g>
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-70 + (i % 5) * 40} ${-250 + Math.floor(i / 5) * 30} l 18 -6 l 10 14 l -16 10 Z`} fill="#8a5424" opacity={0.85} />)}
      {Array.from({ length: 6 }).map((_, i) => <path key={`n${i}`} d={`M${120 + i * 9} ${-280 - i * 36} l 12 -4 l 6 10 l -12 6 Z`} fill="#8a5424" opacity={0.85} />)}
    </g>
  );
};

// ================================================================== seven voyages
/** a painted sea-chart of the Indian Ocean: seven routes draw on (all), the near stops light up (near), the far ones (far) */
const Route11: Tpl = ({ t, d, p }) => {
  const mode = p.mode ?? "all";
  const k = ease(t / (d * 0.75));
  const NANJING: [number, number] = [1640, 300];
  const stops: { n: string; xy: [number, number]; far: boolean }[] = [
    { n: "VIETNAM", xy: [1520, 480], far: false }, { n: "JAVA", xy: [1460, 760], far: false }, { n: "PALEMBANG", xy: [1350, 700], far: false },
    { n: "SRI LANKA", xy: [1040, 640], far: false }, { n: "CALICUT", xy: [930, 560], far: false }, { n: "HORMUZ", xy: [700, 330], far: true },
    { n: "ADEN", xy: [560, 520], far: true }, { n: "MOGADISHU", xy: [470, 720], far: true }, { n: "MALINDI", xy: [420, 820], far: true },
  ];
  const lit = (s: { far: boolean }) => mode === "all" || (mode === "near" ? !s.far : true);
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="rt-l" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#7a4a2a" /><stop offset="1" stopColor="#1a100a" /></radialGradient></defs>
        <Push t={t} k={0.0004}>
          <rect width={W} height={H} fill="url(#rt-l)" />
          <rect x={120} y={110} width={1680} height={860} rx={12} fill="#9ec4d0" {...O(8)} />
          {/* land: Africa, Arabia, India, SE Asia, China */}
          <path d="M120 420 L 420 380 L 520 560 L 470 760 L 400 970 L 120 970 Z" fill="#d8c8a0" {...O(4)} />
          <path d="M440 260 L 740 280 L 680 420 L 560 500 L 470 420 Z" fill="#d8c8a0" {...O(4)} />
          <path d="M760 300 L 1040 300 L 1000 480 L 940 620 L 860 470 Z" fill="#d8c8a0" {...O(4)} />
          <ellipse cx={1030} cy={660} rx={30} ry={42} fill="#d8c8a0" {...O(4)} />
          <path d="M1240 300 L 1480 340 L 1560 520 L 1420 560 L 1360 640 L 1300 470 Z" fill="#d8c8a0" {...O(4)} />
          <path d="M1260 660 L 1420 720 L 1380 760 L 1240 700 Z M1400 790 L 1560 800 L 1540 830 L 1400 820 Z" fill="#d8c8a0" {...O(4)} />
          <path d="M1480 110 L 1800 110 L 1800 560 L 1600 520 L 1560 400 L 1500 300 Z" fill="#d8c8a0" {...O(4)} />
          <circle cx={NANJING[0]} cy={NANJING[1]} r={14} fill="#c8302a" {...O(3)} />
          <Txt x={NANJING[0]} y={NANJING[1] - 30} s={34} c="#8a2a24">NANJING</Txt>
          {/* the seven routes: dashed red lines fanning out, each a little further */}
          {Array.from({ length: 7 }).map((_, i) => { const tgt = stops[Math.min(stops.length - 1, 3 + i)].xy; const u = clamp01(k * 7 - i); const midx = (NANJING[0] + tgt[0]) / 2, midy = Math.max(NANJING[1], tgt[1]) + 160 + i * 14;
            return <path key={i} d={`M${NANJING[0]} ${NANJING[1]} Q ${midx} ${midy} ${tgt[0]} ${tgt[1]}`} stroke="#c8302a" strokeWidth={5} fill="none" strokeDasharray={`${u * 1600} 2000`} opacity={mode === "all" ? 0.85 : 0.35} />; })}
          {stops.map((s, i) => { const on: number = !lit(s) ? 0 : mode !== "all" ? ease((t - 4 - (i % 5) * 4) / 8) : k > 0.6 ? 1 : 0; return <g key={i} opacity={0.4 + on * 0.6}><circle cx={s.xy[0]} cy={s.xy[1]} r={10 + on * 6} fill={on > 0.5 ? "#ffd23f" : "#8a6a4a"} {...O(3)} />{on > 0.5 && <Txt x={s.xy[0]} y={s.xy[1] + 44} s={28} c="#2a1a12">{s.n}</Txt>}</g>; })}
        </Push>
        <Dust t={t} n={18} />
        <Grade id={`rt11${mode}`} warm={0.05} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** on a palm-fringed shore: Zheng He's men carry silk and porcelain to a local ruler (gifts); the ruler's envoys walk
 * up the gangway with their own gifts (envoys) */
const Gifts11: Tpl = ({ t, p, w }) => {
  const envoys = p.mode === "envoys";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="gf11" sd={4} />
        <Push t={t} k={0.0005} cy={480}>
          <Golden hz={560} />
          <Sea hz={560} t={t} />
          <g filter="url(#gf11)"><TShip x={1350} y={640} s={0.42} t={t} furl={1} seed={2} /></g>
          {[180, 420, 1700].map((x, i) => <g key={i}><path d={`M${x} 900 Q ${x + 10} 700 ${x + 40} 560`} stroke="#6a4a2a" strokeWidth={18} fill="none" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${x + 40} 560 q ${-100 + j * 50} ${-30 + Math.abs(j - 2) * 20} ${-140 + j * 70} ${40 + Math.abs(j - 2) * 30}`} stroke="#4a7a3a" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>)}
          <path d="M0 860 Q 960 820 1920 870 L 1920 1080 L 0 1080 Z" fill="#e0c890" />
          {/* bolts of silk + porcelain jars on the sand */}
          {[[700, 900, "#c8302a"], [760, 920, "#e0b13a"], [820, 900, "#2f6fb0"]].map(([x, y, c], i) => <rect key={i} x={x as number} y={y as number} width={56} height={30} rx={8} fill={c as string} {...O(4)} />)}
          {[[920, 890], [980, 900]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={26} ry={32} fill="#f4f4f8" {...O(4)} /><path d={`M${x - 18} ${y - 6} q 18 -16 36 0`} stroke="#2f6fb0" strokeWidth={6} fill="none" /></g>)}
        </Push>
        {!envoys ? <g>
          <Actor a="talk" t={t} x={560} y={1380} s={1.35} id="gf-z" outfit="robe" w={w} over={{ look: ZHENG, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "happy", brows: "up", mouth: "smile", lookX: 0.6 }, pose: { ...IDLE, armR: [80, 40], armL: [20, 10] }, handR: "open" }} />
          <Actor a="talk" t={t} x={1360} y={1380} s={1.35} id="gf-k" outfit="robe" flip over={{ look: KING_L, shadow: false, rot: Math.sin(t * 0.05 + 1) * 1.2, face: { eyes: "wide", brows: "up", mouth: "o", lookX: -0.6, lookY: 0.4 }, pose: { ...IDLE, armL: [40, 60], armR: [40, 60] } }} />
        </g> : <g>
          <path d="M1100 1080 L 1300 700 L 1360 720 L 1180 1080 Z" fill="#8a6a44" {...O(5)} />
          {[0, 1, 2].map((i) => <Actor key={i} a="talk" t={t + i * 7} x={1040 + i * 60 + t * 0.8} y={1250 - i * 110 - t * 1.2} s={0.8 - i * 0.1} id={`gf-e${i}`} outfit="robe" over={{ look: LOCAL(i), shadow: false, face: { eyes: "dot", brows: "up", mouth: "smile", lookX: 0.6, lookY: -0.4 }, pose: { ...IDLE, armL: [70, 70], armR: [70, 70], legL: [-12 + Math.sin(t * 0.2 + i) * 12, 10], legR: [12 - Math.sin(t * 0.2 + i) * 12, 10] } }} />)}
          <BackOf x={420} y={1180} s={1.1} hairC="#1a1416" lean={0} tunic="#a8432f" />
        </g>}
        <Dust t={t} n={18} />
        <Grade id={`gf11${envoys ? 1 : 0}`} warm={0.06} />
      </Svg>
    </AbsoluteFill>
  );
};

/** first person on a small harbour pier: few = a handful of sails on the horizon; many = dozens, hundreds; full = giant ships
 * dropping anchor until the bay is full; crowd = the townspeople stare, a child points */
const Harbour11: Tpl = ({ t, d, p }) => {
  const mode = p.mode ?? "few";
  const n = mode === "few" ? 4 : mode === "many" ? Math.round(10 + ease(t / (d * 0.8)) * 70) : 80;
  const big = mode === "full" || mode === "crowd";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="hb11" sd={2} />
        <Push t={t} k={0.0005}>
          <Golden hz={520} />
          <Sea hz={520} t={t} />
          <g filter="url(#hb11)">{Array.from({ length: n }).map((_, i) => { const row = i % 5, x = ((i * 211) % 2000) - 40, y = 530 + row * 22, s = 0.04 + row * 0.02; return <TShip key={i} x={x} y={y} s={s} t={t + i} seed={i % 9} masts={i % 2 ? 5 : 7} crew={false} />; })}</g>
          {big && [[380, 820, 0.42], [1060, 760, 0.36], [1640, 840, 0.46]].map(([x, y, s], i) => <TShip key={`b${i}`} x={x} y={y} s={s} t={t + i * 11} seed={i + 3} furl={mode === "full" ? ease((t - 10 - i * 8) / 20) : 1} />)}
          <Haze y={530} o={0.25} />
          {/* the town's little houses at the water's edge, dwarfed */}
          {big && Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={60 + i * 150} y={930} width={110} height={70} fill="#e8d8b0" {...O(4)} /><path d={`M${50 + i * 150} 930 L ${115 + i * 150} 890 L ${180 + i * 150} 930 Z`} fill="#8a5a3a" {...O(4)} /></g>)}
          {/* the pier under you */}
          <path d="M700 1080 L 860 860 L 1060 860 L 1220 1080 Z" fill="#8a6a44" {...O(6)} />
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={760 + i * 20} y1={1080 - i * 40} x2={1160 - i * 20} y2={1080 - i * 40} stroke="#6a4a2a" strokeWidth={4} />)}
        </Push>
        {mode === "crowd" && [[180, 1240, 1.1, 0, false], [470, 1280, 1.3, 1, false], [1480, 1260, 1.2, 2, true], [1760, 1220, 0.7, 3, true]].map(([x, y, s, i, fl]) => (
          <Actor key={i as number} a="talk" t={t + (i as number) * 7} x={x as number} y={y as number} s={s as number} id={`hb${i}`} outfit="robe" flip={fl as boolean}
            over={{ look: LOCAL(i as number), shadow: false, face: { eyes: "wide", brows: "up", mouth: "o", lookX: fl ? -0.4 : 0.4, lookY: -0.6 }, pose: (i as number) === 3 ? { ...IDLE, armR: [140, 0] } : IDLE, handR: (i as number) === 3 ? "point" : "mitt" }} />
        ))}
        <Dust t={t} n={14} />
        <Grade id={`hb11${mode}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== not just gifts
/** soldiers on the treasure ship's deck: helmets, crossbows, a drum; Zheng He behind them */
const Marines11: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="mr11" sd={6} />
      <Push t={t} k={0.0006} cy={460}>
        <g filter="url(#mr11)"><Golden hz={600} /><Sea hz={600} t={t} />{Array.from({ length: 4 }).map((_, i) => <TShip key={i} x={250 + i * 470} y={650} s={0.2} t={t + i * 5} seed={i} crew={false} />)}</g>
        <rect x={-20} y={930} width={W + 40} height={200} fill="#5a2a1c" />
        <rect x={-20} y={910} width={W + 40} height={30} rx={8} fill="#8a3a24" {...O(7)} />
      </Push>
      <Actor a="talk" t={t} x={960} y={1180} s={0.9} id="mr-z" outfit="robe" over={{ look: ZHENG, shadow: false, face: { eyes: "half", brows: "angry", mouth: "flat" }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
      {Array.from({ length: 6 }).map((_, i) => { const x = 160 + i * 320 + (i > 2 ? 60 : -60), y = 1420 + (i % 2) * 30; return <g key={i}>
        <Actor a="watch" t={t + i * 5} x={x} y={y} s={1.15} id={`mr${i}`} outfit="robe" flip={i > 2} over={{ look: SOLDIER(i), shadow: false, face: { eyes: "dot", brows: "angry", mouth: i % 2 ? "teeth" : "flat", lookX: i > 2 ? -0.5 : 0.5 }, pose: { ...IDLE, armL: [60, 50], armR: [60, 50] } }} />
        <path d={`M${x - 90} ${y - 520} L ${x + 90} ${y - 520} M${x - 80} ${y - 520} Q ${x} ${y - 600} ${x + 80} ${y - 520}`} stroke="#5a3a22" strokeWidth={10} fill="none" />
      </g>; })}
      <Dust t={t} n={20} />
      <Grade id="mr11" warm={0.05} />
    </Svg>
  </AbsoluteFill>
);

/** Palembang, 1407: town = the river port with stilt houses and pirate boats; chen = Chen Zuyi close up on his deck, smiling too
 * much; trap = night, his boats creep up behind a white flag; strike = the treasure ships' crossbows fire first, pirate boats
 * burn far off (no people shown hurt); chains = calm morning: Chen in chains on the deck, guarded */
const Pirate11: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "town";
  const night = mode === "trap" || mode === "strike";
  if (mode === "chen" || mode === "chains") {
    const chains = mode === "chains";
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="pc11" sd={7} />
          <Push t={t} k={0.0007} cy={440}>
            <g filter="url(#pc11)"><Golden hz={600} /><Sea hz={600} t={t} />{chains ? Array.from({ length: 4 }).map((_, i) => <TShip key={i} x={250 + i * 470} y={650} s={0.2} t={t + i * 5} seed={i} crew={false} />) : <g><path d="M0 600 L 1920 600 L 1920 640 L 0 640 Z" fill="#4a6a3a" />{Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={100 + i * 230} y={500} width={120} height={70} fill="#8a6a44" /><path d={`M${90 + i * 230} 500 L ${160 + i * 230} 460 L ${230 + i * 230} 500 Z`} fill="#5a4a32" /></g>)}</g>}</g>
            <rect x={-20} y={930} width={W + 40} height={200} fill={chains ? "#5a2a1c" : "#3a2a20"} />
            <rect x={-20} y={910} width={W + 40} height={30} rx={8} fill={chains ? "#8a3a24" : "#5a4430"} {...O(7)} />
          </Push>
          {chains && [[380, 1400], [1540, 1400]].map(([x, y], i) => <Actor key={i} a="watch" t={t + i * 5} x={x} y={y} s={1.3} id={`pc-g${i}`} outfit="robe" flip={i === 1} over={{ look: SOLDIER(i), shadow: false, face: { eyes: "dot", brows: "angry", mouth: "flat", lookX: i ? -0.6 : 0.6 } }} />)}
          <Actor a="talk" t={t} x={960} y={1460} s={1.9} id="pc-c" outfit="robe" w={chains ? undefined : w}
            over={{ look: PIRATE, shadow: false, rot: Math.sin(t * 0.05) * 1.5, face: chains ? { eyes: "half", brows: "worried", mouth: "frown", lookY: 0.5 } : { eyes: "half", brows: "one", mouth: "grin", lookX: 0.6 }, pose: chains ? { ...IDLE, armL: [20, 60], armR: [20, 60] } : { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
          {chains && <path d="M880 1020 q 40 30 80 0 q 40 30 80 0" stroke="#7a7f86" strokeWidth={12} fill="none" />}
          <Dust t={t} n={18} />
          <Grade id={`pc11${mode}`} warm={0.05} />
        </Svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="pr11" sd={2} /><Blur id="pr11s" sd={14} />
        <Push t={t} k={0.0005}>
          {night ? <g><rect width={W} height={H} fill="#0e1626" />{Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 30) * 460} r={1.5 + rnd(i + 7) * 2} fill="#e8eef8" opacity={0.6} />)}<rect x={0} y={520} width={W} height={560} fill="#142236" /></g>
            : <g><Golden hz={520} /><Sea hz={520} t={t} /></g>}
          {/* the river town on stilts */}
          <g filter={night ? "url(#pr11)" : undefined}>{Array.from({ length: 9 }).map((_, i) => { const x = 80 + i * 220; return <g key={i}>{[0, 1, 2].map((j) => <line key={j} x1={x + j * 50} y1={560} x2={x + j * 50} y2={620} stroke="#4a3a2a" strokeWidth={6} />)}<rect x={x - 20} y={500} width={140} height={60} fill={night ? "#2a2a34" : "#a88a5a"} {...O(3)} /><path d={`M${x - 30} 500 L ${x + 50} 450 L ${x + 130} 500 Z`} fill={night ? "#1e1e26" : "#6a5a3a"} {...O(3)} /></g>; })}</g>
          {/* pirate boats */}
          {Array.from({ length: 7 }).map((_, i) => { const x = 200 + i * 240 + (mode === "trap" ? t * 1.5 : 0), y = 760 + (i % 2) * 60; return <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M-110 0 Q 0 40 110 0 L 90 -34 L -90 -34 Z" fill={night ? "#1e1a1a" : "#5a3a22"} {...O(4)} />
            <line x1={0} y1={-34} x2={0} y2={-200} stroke="#3a2a1a" strokeWidth={6} />
            {mode === "trap" && i === 3 ? <path d="M0 -200 l 70 10 l -70 30 Z" fill="#f4f4f4" {...O(3)} /> : <path d="M0 -190 L 80 -60 L 0 -60 Z" fill={night ? "#2a2a2a" : "#8a7a5a"} {...O(3)} />}
            {mode === "strike" && <g filter="url(#pr11s)"><path d={`M-40 -40 q 20 -${80 + Math.abs(Math.sin(t * 0.4 + i)) * 40} 0 -140 q -30 50 0 140 Z`} fill="#ff8a2a" opacity={0.9} /></g>}
          </g>; })}
          {/* the treasure fleet's dark wall on the right / foreground */}
          {night && <g><TShip x={1640} y={720} s={0.4} t={t} seed={5} /><g opacity={0.9}>{Array.from({ length: 4 }).map((_, i) => <circle key={i} cx={1460 + i * 90} cy={560} r={30} fill="#ffcf6a" opacity={0.2} />)}</g></g>}
          {mode === "strike" && Array.from({ length: 14 }).map((_, i) => { const u = ((t * 2 + i * 9) % 50) / 50; return <line key={i} x1={1500 - u * 1100} y1={560 + i * 6 + u * 200} x2={1460 - u * 1100} y2={566 + i * 6 + u * 200} stroke="#ffe2a0" strokeWidth={3} opacity={0.8} />; })}
        </Push>
        <Dust t={t} n={night ? 0 : 16} />
        <Grade id={`pr11${mode}`} warm={night ? 0 : 0.05} v={night ? 0.7 : 0.5} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Sri Lanka: king = the king of Kotte on his palace steps, arms folded, refusing; march = Ming soldiers on a jungle road toward
 * the palace; home = a calm dock: the king steps off a ship, free, Zheng He watching */
const Lanka11: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "king";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="lk11" sd={mode === "king" ? 6 : 3} />
        <Push t={t} k={0.0005} cy={460}>
          <g filter="url(#lk11)">
            <defs><linearGradient id="lk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ac0d8" /><stop offset="1" stopColor="#f0e0b0" /></linearGradient></defs>
            <rect width={W} height={H} fill="url(#lk-sky)" />
            {mode === "home" ? <g><Sea hz={560} t={t} /><TShip x={1300} y={700} s={0.5} t={t} furl={1} seed={7} /></g> : <g>
              <path d="M0 640 Q 960 560 1920 640 L 1920 1080 L 0 1080 Z" fill="#4a7a3a" />
              {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 130} 700 q 40 -${180 + (i % 3) * 60} 90 -${220 + (i % 3) * 50} q 20 120 -10 230 Z`} fill={i % 2 ? "#2f5a2a" : "#3a6a32"} />)}
              <g transform="translate(1300 600)"><rect x={-260} y={-120} width={520} height={160} fill="#efe6d2" {...O(5)} /><path d="M-290 -120 Q 0 -220 290 -120 Z" fill="#a8432f" {...O(5)} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-220 + i * 130} y={-100} width={40} height={140} fill="#e0d6c0" {...O(3)} />)}</g>
            </g>}
          </g>
          {mode === "march" && <path d="M200 1080 Q 700 820 1240 660" stroke="#c8a878" strokeWidth={120} fill="none" />}
        </Push>
        {mode === "king" && <Actor a="talk" t={t} x={960} y={1460} s={1.85} id="lk-k" outfit="robe" w={w} over={{ look: KING_L, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "half", brows: "angry", mouth: "frown", lookX: -0.4 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />}
        {mode === "march" && Array.from({ length: 10 }).map((_, i) => { const u = clamp01(i / 10 + t * 0.002); const x = 200 + u * 1040, y = 1180 - u * 520, s = 0.9 - u * 0.65; return <Actor key={i} a="watch" t={t + i * 5} x={x} y={y} s={s} id={`lk-s${i}`} outfit="robe" over={{ look: SOLDIER(i), shadow: false, face: { eyes: "dot", brows: "angry", mouth: "flat", lookX: 0.6 }, pose: { ...IDLE, legL: [-14 + Math.sin(t * 0.2 + i) * 14, 10], legR: [14 - Math.sin(t * 0.2 + i) * 14, 10] } }} />; })}
        {mode === "home" && <g>
          <path d="M0 860 L 1100 860 L 1100 900 L 0 900 Z" fill="#8a6a44" {...O(5)} />
          <Actor a="talk" t={t} x={520} y={1300} s={1.3} id="lk-k2" outfit="robe" over={{ look: KING_L, shadow: false, face: { eyes: "dot", brows: "up", mouth: "smile", lookX: -0.4 }, pose: IDLE }} />
          <Actor a="talk" t={t} x={1000} y={1320} s={1.3} id="lk-z" outfit="robe" flip w={w} over={{ look: ZHENG, shadow: false, face: { eyes: "half", brows: "one", mouth: "smirk", lookX: -0.6 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
        </g>}
        <Dust t={t} n={16} />
        <Grade id={`lk11${mode}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the giraffe: dock = in Bengal, a giraffe is led up the ramp onto a treasure ship while sailors stare; court = in the palace
 * a court painter paints it, officials bow; pr = the emperor beams beside it */
const Giraffe11: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "dock";
  if (mode === "dock") {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="gr11" sd={3} />
          <Push t={t} k={0.0005}>
            <Golden hz={520} />
            <Sea hz={520} t={t} />
            <g filter="url(#gr11)"><TShip x={1380} y={700} s={0.6} t={t} furl={1} seed={8} /></g>
            <path d="M0 860 L 1920 860 L 1920 1080 L 0 1080 Z" fill="#c9b08a" />
            <path d="M760 880 L 1100 700 L 1160 720 L 840 900 Z" fill="#8a6a44" {...O(5)} />
          </Push>
          <g transform={`translate(${720 + t * 0.6} ${900 - t * 0.3})`}><Giraffe t={t} s={0.95} /></g>
          {[[300, 1280, 1.1, 0], [520, 1300, 1.0, 1]].map(([x, y, s, i]) => <Actor key={i} a="talk" t={t + i * 9} x={x} y={y} s={s} id={`gr-s${i}`} outfit="robe" over={{ look: { hair: "topknot", hairC: "#1a1416", tunicC: i ? "#8a7a62" : "#5a6a7a", cloakC: "none", beard: i ? "stubble" : "none" }, shadow: false, face: { eyes: "wide", brows: "up", mouth: "o", lookX: 0.6, lookY: -0.6 }, pose: i === 1 ? { ...IDLE, armR: [150, 0] } : IDLE, handR: i === 1 ? "point" : "mitt" }} />)}
          <Dust t={t} n={14} />
          <Grade id="gr11d" warm={0.06} />
        </Svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="gc-in" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#c8603a" /><stop offset="1" stopColor="#2a0e0a" /></radialGradient></defs>
        <Push t={t} k={0.0006} cy={460}>
          <rect width={W} height={H} fill="url(#gc-in)" />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={140 + i * 320} y={0} width={70} height={900} fill="#8a1e18" {...O(5)} />)}
          <path d="M0 900 L 1920 900 L 1920 1080 L 0 1080 Z" fill="#6a2a1e" />
          {mode === "court" && <g transform="translate(1440 460)">
            <rect x={-230} y={-330} width={460} height={620} fill="#e8d8b0" {...O(8)} />
            <rect x={-200} y={-300} width={400} height={560} fill="#efe2bc" />
            <g transform="translate(-20 220)" opacity={ease(t / 30)}><Giraffe t={0} s={0.85} /></g>
            <rect x={-250} y={-350} width={500} height={30} rx={14} fill="#8a5a2a" {...O(4)} />
          </g>}
        </Push>
        <g transform={`translate(${mode === "court" ? 560 : 1180} 1000)`}><Giraffe t={t} s={1.05} /></g>
        {mode === "court" ? <g>
          <Actor a="talk" t={t} x={1060} y={1320} s={1.1} id="gc-p" outfit="robe" flip over={{ look: { helmet: "futou", helmetC: "#1e1c22", beard: "long", beardC: "#5a5550", age: 1, tunicC: "#3a6a4a", cloakC: "#f4efe2" }, shadow: false, face: { eyes: "dot", brows: "one", mouth: "flat", lookX: -0.6 }, pose: { ...IDLE, armR: [90, 40] } }} />
          {[[200, 1300], [380, 1320]].map(([x, y], i) => <Actor key={i} a="talk" t={t + i * 5} x={x} y={y} s={1.0} id={`gc-o${i}`} outfit="robe" over={{ look: { helmet: "futou", helmetC: "#1e1c22", beard: "short", beardC: "#1a1416", tunicC: i ? "#2f5a8a" : "#8a2a24", cloakC: "#f4efe2" }, shadow: false, face: { eyes: "closed", brows: "up", mouth: "flat" }, blink: true, pose: { ...IDLE, lean: 18, armL: [60, 60], armR: [60, 60] } }} />)}
        </g> : <Actor a="talk" t={t} x={700} y={1440} s={1.7} id="gc-e" outfit="robe" w={w} over={{ look: ZHUDI, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "happy", brows: "up", mouth: "grin", lookX: 0.7 }, pose: { ...IDLE, armR: [100, 10] }, handR: "open" }} />}
        <Dust t={t} n={20} />
        <Grade id={`gc11${mode}`} warm={0.04} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== how big were the ships?
/** the zhang on a ruler: 44 zhang marked off, then the metres range (125–138 m) */
const Zhang11: Tpl = ({ t, d }) => {
  const k = ease(t / (d * 0.6));
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="zg-l" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#7a5a3a" /><stop offset="1" stopColor="#140c08" /></radialGradient></defs>
        <Push t={t} k={0.0005}>
          <rect width={W} height={H} fill="url(#zg-l)" />
          <rect x={140} y={420} width={1640} height={140} rx={10} fill="#d9a441" {...O(8)} />
          {Array.from({ length: 45 }).map((_, i) => <line key={i} x1={180 + i * 35} y1={420} x2={180 + i * 35} y2={i % 5 === 0 ? 500 : 470} stroke={INK} strokeWidth={i % 5 === 0 ? 5 : 3} opacity={i / 44 <= k ? 1 : 0.15} />)}
          {[0, 10, 20, 30, 40].map((z) => <Txt key={z} x={180 + z * 35} y={540} s={30} c={INK} o={z / 44 <= k ? 1 : 0.2}>{z}</Txt>)}
          <Txt x={960} y={360} s={70} c="#ffd23f">44 ZHANG</Txt>
          <g opacity={ease((t - d * 0.6) / 12)}><Txt x={960} y={720} s={120} c="#fff">≈ 125–138 m</Txt><Txt x={960} y={800} s={40} c="#c9b48a">(depending on the length of a zhang)</Txt></g>
        </Push>
        <Dust t={t} n={20} />
        <Grade id="zg11" warm={0.04} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** "too big for wood?": a giant treasure ship in a heavy sea, the long hull sagging between two waves (exaggerated), planks
 * creaking open, red stress lines */
const Strain11: Tpl = ({ t }) => {
  const sag = Math.sin(t * 0.08) * 22;
  return (
    <AbsoluteFill>
      <Svg>
        <defs><linearGradient id="st-sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a4658" /><stop offset="1" stopColor="#8a96a4" /></linearGradient></defs>
        <Push t={t} k={0.0005}>
          <rect width={W} height={H} fill="url(#st-sky2)" />
          <rect x={0} y={640} width={W} height={440} fill="#2a4a62" />
          <path d={`M-100 ${760 - sag} Q 300 ${560 - sag} 700 ${780} Q 1100 ${980 + sag} 1500 ${780} Q 1800 ${600 - sag} 2100 ${740}`} fill="#2a4a62" stroke="#cfe4f0" strokeWidth={6} />
          <g transform="translate(960 800)">
            <g transform={`scale(1.05 ${1 + sag * 0.002})`}><TreasureShip t={t} seed={9} crew={false} /></g>
            {[-300, -100, 100, 300].map((x, i) => <path key={i} d={`M${x} -120 l 14 26 l -10 18 l 14 26`} stroke="#ff5a4a" strokeWidth={6} fill="none" opacity={0.5 + Math.abs(Math.sin(t * 0.2 + i)) * 0.5} />)}
          </g>
          <rect x={0} y={880} width={W} height={200} fill="#2a4a62" opacity={0.7} />
        </Push>
        <Grade id="st11" warm={0} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the schooner Wyoming (1909): six masts of white fore-and-aft sails (calm = launch day at Bath, Maine; storm = rolling in a
 * gale, spray, pumps spitting water over the side; no people shown) */
const Wyoming: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 6 }).map((_, i) => { const x = -380 + i * 150; return <g key={i}><line x1={x} y1={-120} x2={x} y2={-820} stroke="#4a3a2a" strokeWidth={8} /><path d={`M${x + 4} -800 L ${x + 130} -760 L ${x + 120} -150 L ${x + 4} -150 Z`} fill="#f2ecdc" stroke={INK} strokeWidth={4} /></g>; })}
    <path d="M-520 -130 L 480 -130 Q 560 -120 600 -150 L 560 -20 Q 520 30 400 34 L -440 34 Q -520 10 -520 -60 Z" fill="#2a2a2e" stroke={INK} strokeWidth={6} />
    <path d="M-510 -110 L 560 -110" stroke="#e8e0cc" strokeWidth={6} />
    <line x1={560} y1={-140} x2={760} y2={-260} stroke="#4a3a2a" strokeWidth={8} />
    <rect x={-700} y={14} width={1500} height={60} fill="#2a4a62" opacity={0.85} />
  </g>
);
const Wyoming11: Tpl = ({ t, d, p }) => {
  if (p.mode === "vs") {
    // same scale: Wyoming's ~100 m hull vs the legend's 130 m treasure ship
    const px = 1500 / 240, g = ease(t / (d * 0.5));
    return (
      <AbsoluteFill>
        <Svg>
          <Push t={t} k={0.0003}>
            <Golden hz={640} />
            <Sea hz={760} t={t} />
            <g transform={`translate(${120 + 50 * px} 930) scale(${(100 * px) / 1100})`}><Wyoming t={t} /></g>
            <g opacity={g}><g transform={`translate(${220 + 100 * px + 65 * px} 930) scale(${((130 * px) / 1000) * g})`}><TreasureShip t={t} seed={11} /></g></g>
            <Txt x={120 + 50 * px} y={460} s={52} c="#fff">WYOMING ~100 m</Txt>
            <Txt x={220 + 100 * px + 65 * px} y={260} s={60} c="#ff8a5a" o={g}>LEGEND 130+ m</Txt>
          </Push>
          <Grade id="wyvs" warm={0.05} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const storm = p.mode === "storm";
  const roll = storm ? Math.sin(t * 0.1) * 5 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0004}>
          {storm ? <g><rect width={W} height={H} fill="#2a3240" />{Array.from({ length: 70 }).map((_, i) => { const x = (rnd(i) * W + t * 10) % W, y = (rnd(i + 5) * H + t * 26) % H; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 36} stroke="#a8b8c8" strokeWidth={2} opacity={0.35} />; })}</g> : <Golden hz={640} />}
          <rect x={0} y={760} width={W} height={320} fill={storm ? "#1e3446" : "#3a6a86"} />
          <g transform={`translate(960 ${800 + (storm ? Math.sin(t * 0.12) * 20 : 0)}) rotate(${roll}) scale(0.78)`}><Wyoming t={t} /></g>
          {storm && Array.from({ length: 8 }).map((_, i) => { const u = ((t * 1.4 + i * 9) % 40) / 40; return <circle key={i} cx={760 + i * 60} cy={760 - Math.sin(u * Math.PI) * 120} r={8 + u * 10} fill="#cfe4f0" opacity={0.8 * (1 - u)} />; })}
          {storm && [0, 1].map((i) => { const u = ((t * 0.9 + i * 20) % 40) / 40; return <path key={`p${i}`} d={`M${700 + i * 500} 720 q -40 ${40 * u} -60 ${120 * u}`} stroke="#9fd3ee" strokeWidth={10} fill="none" opacity={0.9 - u} />; })}
          {!storm && <path d="M0 760 L 300 640 L 380 760 Z" fill="#6a7a5a" />}
          {p.mode === "ruler" && <g opacity={ease(t / 10)}><line x1={960 - 520 * 0.78} y1={860} x2={960 - 520 * 0.78 + 1120 * 0.78 * ease((t - 4) / 14)} y2={860} stroke="#ffd23f" strokeWidth={10} /><Txt x={960} y={330} s={80} c="#ffd23f">~100 m</Txt></g>}
        </Push>
        <Grade id={`wy11${storm ? 1 : 0}`} warm={storm ? 0 : 0.05} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the rudder post: post = an excavation pit in Nanjing, an 11 m timber lying in the mud, workers beside it for scale;
 * argue = a ruler from the post extends into a giant ship outline; guess = the outline flickers between big and small */
const Rudder11: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "post";
  const flick = mode === "guess" ? (Math.sin(t * 0.25) > 0 ? 1 : 0.55) : 1;
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0005} cy={560}>
          <Golden hz={420} />
          <path d="M0 420 L 1920 420 L 1920 1080 L 0 1080 Z" fill="#8a7a5a" />
          <path d="M160 620 L 1760 620 L 1680 980 L 240 980 Z" fill="#5a4632" {...O(8)} />
          {/* the timber: a long post with a wider blade-fitting at one end */}
          <g transform="translate(960 800)">
            <rect x={-620} y={-30} width={1100} height={60} rx={20} fill="#6a4a2a" {...O(7)} />
            <rect x={480} y={-60} width={160} height={120} rx={10} fill="#5a3a22" {...O(6)} />
            {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-600 + i * 110} y1={-26} x2={-560 + i * 110} y2={26} stroke="#4a2a1a" strokeWidth={3} />)}
          </g>
          {mode === "post" && <g><line x1={340} y1={700} x2={1600} y2={700} stroke="#ffd23f" strokeWidth={8} /><Txt x={960} y={670} s={60} c="#ffd23f">~11 m</Txt></g>}
          {mode !== "post" && <g opacity={ease(t / 12)} transform={`translate(960 470) scale(${flick * 0.85})`}>
            <g transform="scale(1.3)" opacity={0.6}><path d="M-500 -230 L -430 -230 Q -300 -150 0 -140 Q 330 -146 440 -200 L 520 -210 L 500 -100 Q 470 20 380 34 Q 0 60 -400 34 Q -480 10 -500 -60 Z" fill="none" stroke="#9fd3ee" strokeWidth={8} strokeDasharray="20 12" /></g>
            {mode === "guess" && <Txt x={0} y={-260} s={90} c="#ffd23f">?</Txt>}
          </g>}
        </Push>
        {mode === "post" && [[420, 980, 0.55, 0], [1500, 990, 0.5, 1]].map(([x, y, s, i]) => <Actor key={i} a="watch" t={t + i * 5} x={x} y={y} s={s} id={`rd${i}`} outfit="rower" over={{ look: { hair: "short", hairC: "#1a1416", tunicC: "#3a5a7a", cloakC: "none" }, shadow: false, face: { eyes: "wide", brows: "up", mouth: "o", lookX: i ? -0.6 : 0.6, lookY: 0.4 } }} />)}
        <Dust t={t} n={20} />
        <Grade id={`rd11${mode}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the verdict: the treasure ship at the realistic ~70 m sails proudly past the Santa María; a stamp "HUGE" */
const Verdict11: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Push t={t} k={0.0005}>
        <Golden hz={580} />
        <Sea hz={580} t={t} />
        <g transform="translate(300 860) scale(0.16)"><Caravel t={t} /></g>
        <g transform={`translate(${1100 + t * 0.6} 900) scale(0.6)`}><TreasureShip t={t} seed={10} /></g>
        <Haze y={600} o={0.25} />
      </Push>
      <g transform={`translate(1420 260) rotate(-8) scale(${0.6 + 0.4 * ease((t - 20) / 6)})`} opacity={ease((t - 20) / 6)}>
        <rect x={-230} y={-80} width={460} height={160} rx={20} fill="none" stroke="#c8302a" strokeWidth={14} />
        <Txt x={0} y={36} s={110} c="#c8302a">HUGE</Txt>
      </g>
      <Grade id="vd11" warm={0.06} />
    </Svg>
  </AbsoluteFill>
);

export const TEMPLATES11B: Record<string, Tpl> = {
  route11: Route11, gifts11: Gifts11, harbour11: Harbour11, marines11: Marines11, pirate11: Pirate11, lanka11: Lanka11, giraffe11: Giraffe11,
  zhang11: Zhang11, strain11: Strain11, wyoming11: Wyoming11, rudder11: Rudder11, verdict11: Verdict11,
};
export const _u11b = [Haze];
