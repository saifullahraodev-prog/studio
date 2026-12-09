// The Ship Guy #10 (Zheng He), Part 3 in look v2: why the voyages stopped, the last voyage, the decline, back to Columbus,
// and the end card. Quiet scenes for the death and the decline (no body shown).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { IDLE } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, clamp01, pop } from "./templates3";
import { rnd, RED, YEL } from "./templates5";
import { O, Txt, ease } from "./templates7";
import { Look } from "./looks";
import { Blur, Dust, Golden, Haze } from "./styletest";
import { Grade, Push, Sea } from "./templates10";
import { TriTop } from "./templates9";
import { Caravel, TreasureShip } from "./ships11";
import { ZHENG } from "./templates11";

const TShip: React.FC<{ x: number; y: number; s: number; t: number; flip?: boolean; masts?: number; furl?: number; seed?: number; crew?: boolean }> = ({ x, y, s, t, flip, masts = 7, furl = 0, seed = 0, crew }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><TreasureShip t={t} masts={masts} furl={furl} seed={seed} crew={crew ?? s > 0.25} /></g>
);
const XUANDE: Look = { helmet: "futou", helmetC: "#e0b13a", beard: "goatee", beardC: "#1a1416", stache: "thin", tunicC: "#d9a441", cloakC: "#f4efe2", armour: "#a8432f" };
const OLDZ: Look = { ...ZHENG, age: 2, brows: "thick" };
const OFFICIAL = (i: number): Look => ({ helmet: "futou", helmetC: "#1e1c22", beard: i % 3 === 2 ? "none" : "short", beardC: ["#1a1416", "#5a5550", "#2a1a14"][i % 3], stache: i % 2 ? "thin" : "none", tunicC: ["#3a6a4a", "#2f5a8a", "#8a2a24", "#5a4a7a"][i % 4], cloakC: "#f4efe2", age: i % 3 === 1 ? 2 : 0 });
const RedHall: React.FC<{ id: string; dim?: number }> = ({ id, dim = 0 }) => (
  <g>
    <defs><radialGradient id={id} cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#c8603a" /><stop offset="1" stopColor="#2a0e0a" /></radialGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={140 + i * 320} y={0} width={70} height={900} fill="#8a1e18" {...O(5)} />)}
    <path d="M0 900 L 1920 900 L 1920 1080 L 0 1080 Z" fill="#6a2a1e" />
    {dim > 0 && <rect width={W} height={H} fill="#140a0a" opacity={dim} />}
  </g>
);

// ================================================================== why did it stop?
/** 1424: the empty dragon throne, white mourning cloths, incense smoke curling up */
const Mourn11: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="mo11" sd={10} />
      <Push t={t} k={0.0006} cy={480}>
        <RedHall id="mo-h" dim={0.35} />
        <path d="M700 900 L 720 520 Q 960 440 1200 520 L 1220 900 Z" fill="#d9a441" {...O(10)} />
        <path d="M780 900 L 790 580 Q 960 520 1130 580 L 1140 900 Z" fill="#a8302a" />
        {[[260, 0], [1660, 1]].map(([x, i]) => <path key={i} d={`M${x - 60} 0 L ${x + 60} 0 L ${x + 50 + Math.sin(t * 0.04 + i) * 6} 700 L ${x - 50 + Math.sin(t * 0.04 + i) * 6} 700 Z`} fill="#efe9dc" opacity={0.9} />)}
        <rect x={900} y={860} width={120} height={40} fill="#5a3a22" {...O(4)} />
        <g filter="url(#mo11)">{Array.from({ length: 6 }).map((_, i) => { const u = ((t * 0.5 + i * 30) % 180) / 180; return <circle key={i} cx={960 + Math.sin(u * 6 + i) * 40} cy={850 - u * 600} r={20 + u * 60} fill="#d8d0c8" opacity={0.35 * (1 - u)} />; })}</g>
      </Push>
      <Dust t={t} n={20} />
      <Grade id="mo11" warm={0} v={0.7} />
    </Svg>
  </AbsoluteFill>
);

/** halt = the new emperor rolls up the map of the voyages; ledger = officials over an abacus while the silver stack shrinks */
const Halt11: Tpl = ({ t, p, w }) => {
  const ledger = p.mode === "ledger";
  const k = ease(t / 30);
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0006} cy={480}>
          <RedHall id={`ha-h${ledger ? 1 : 0}`} />
          <path d="M120 900 L 1800 900 L 1920 1080 L 0 1080 Z" fill="#5a3420" {...O(8)} />
          {!ledger && <g transform="translate(960 950)"><rect x={-420 + 360 * k} y={-40} width={Math.max(40, 840 * (1 - k))} height={80} fill="#e8d8b0" {...O(5)} />{Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${-380 + i * 200 + 360 * k} -10 q 60 -30 120 0`} stroke="#c8302a" strokeWidth={4} fill="none" strokeDasharray="10 8" opacity={1 - k} />)}<rect x={420 - 30} y={-50} width={40} height={100} rx={16} fill="#8a5a2a" {...O(4)} /></g>}
          {ledger && <g>
            <g transform="translate(700 930)"><rect x={-160} y={-60} width={320} height={110} rx={8} fill="#6a4426" {...O(5)} />{Array.from({ length: 5 }).map((_, r) => <g key={r}><line x1={-140} y1={-40 + r * 20} x2={140} y2={-40 + r * 20} stroke="#3a2a1a" strokeWidth={3} />{Array.from({ length: 6 }).map((_, b) => <circle key={b} cx={-120 + b * 44 + (b < 2 ? Math.sin(t * 0.3 + r) * 10 : 0)} cy={-40 + r * 20} r={8} fill="#2a1a12" />)}</g>)}</g>
            {Array.from({ length: 6 }).map((_, i) => { const h = Math.max(1, Math.round((10 - i) * (1 - k * 0.8))); return <g key={i}>{Array.from({ length: h }).map((_, j) => <ellipse key={j} cx={1150 + i * 70} cy={940 - j * 14} rx={30} ry={9} fill="#d6dbe0" {...O(3)} />)}</g>; })}
          </g>}
        </Push>
        {!ledger ? <Actor a="talk" t={t} x={960} y={1300} s={1.35} id="ha-e" outfit="robe" w={w} over={{ look: { ...XUANDE, beard: "short", stache: "none", tunicC: "#d9a441" }, shadow: false, rot: Math.sin(t * 0.05) * 1, face: { eyes: "half", brows: "one", mouth: "flat", lookY: 0.5 }, pose: { ...IDLE, armL: [60, 40], armR: [60, 40] } }} />
          : [[320, 1360, 1.3, 0, false], [1600, 1360, 1.3, 1, true]].map(([x, y, s, i, fl]) => <Actor key={i as number} a="talk" t={t + (i as number) * 7} x={x as number} y={y as number} s={s as number} id={`ha-o${i}`} outfit="robe" flip={fl as boolean} w={w}
            over={{ look: OFFICIAL((i as number) + 1), shadow: false, rot: Math.sin(t * 0.05 + (i as number)) * 1.5, face: { eyes: "half", brows: "angry", mouth: "frown", lookX: fl ? -0.6 : 0.6, lookY: 0.4 }, pose: { ...IDLE, armR: [70, 50] }, handR: "point" }} />)}
        <Dust t={t} n={18} />
        <Grade id={`ha11${ledger ? 1 : 0}`} warm={0.03} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the north: mongols = horsemen on the steppe under a grey sky; wall = coins pour from the harbour to a wall being built */
const North11: Tpl = ({ t, p }) => {
  const wall = p.mode === "wall";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="no11" sd={3} />
        <Push t={t} k={0.0005}>
          <defs><linearGradient id="no-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a7480" /><stop offset="1" stopColor="#c8bca0" /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#no-sky)" />
          <path d="M0 600 Q 500 520 1000 580 Q 1500 520 1920 600 L 1920 1080 L 0 1080 Z" fill="#9a9070" />
          {!wall && <g filter="url(#no11)">{Array.from({ length: 22 }).map((_, i) => { const x = ((i * 97 + t * 3) % 2100) - 100, y = 640 + (i % 4) * 40; return <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={0} cy={-20} rx={34} ry={16} fill="#3a2a20" /><line x1={-24} y1={-8} x2={-28} y2={14} stroke="#3a2a20" strokeWidth={5} /><line x1={24} y1={-8} x2={28} y2={14} stroke="#3a2a20" strokeWidth={5} /><path d="M30 -30 l 16 -14 l 6 10 Z" fill="#3a2a20" /><circle cx={-4} cy={-50} r={10} fill="#5a4a3a" /><line x1={6} y1={-60} x2={20} y2={-110} stroke="#3a2a20" strokeWidth={3} /></g>; })}</g>}
          {wall && <g>
            <path d="M0 720 L 300 640 L 620 700 L 980 600 L 1340 680 L 1700 600 L 1920 640" stroke="#8a8070" strokeWidth={70} fill="none" />
            <path d="M0 720 L 300 640 L 620 700 L 980 600 L 1340 680 L 1700 600 L 1920 640" stroke={INK} strokeWidth={6} fill="none" transform="translate(0 -35)" />
            {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={i * 66} y={600 - (i % 6 === 0 ? 50 : 20) + Math.sin(i) * 20} width={i % 6 === 0 ? 50 : 26} height={i % 6 === 0 ? 70 : 24} fill="#8a8070" {...O(3)} />)}
            {Array.from({ length: 24 }).map((_, i) => { const u = ((t * 0.02 + i * 0.04) % 1); return <ellipse key={i} cx={200 + u * 1500} cy={1000 - u * 380 - Math.sin(u * Math.PI) * 120} rx={16} ry={6} fill="#d6dbe0" {...O(2)} />; })}
            <g transform="translate(140 980) scale(0.12)"><TreasureShip t={t} furl={1} crew={false} /></g>
          </g>}
        </Push>
        <Dust t={t} n={wall ? 20 : 50} />
        <Grade id={`no11${wall ? 1 : 0}`} warm={0.02} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** 1431: the young Xuande emperor hands down the order for one last voyage; an older Zheng He bows */
const Xuande11: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <Push t={t} k={0.0006} cy={440}>
        <RedHall id="xd-h" />
        <path d="M700 900 L 720 520 Q 960 440 1200 520 L 1220 900 Z" fill="#d9a441" {...O(10)} />
        <path d="M780 900 L 790 580 Q 960 520 1130 580 L 1140 900 Z" fill="#a8302a" />
      </Push>
      <Actor a="talk" t={t} x={1060} y={1300} s={1.35} id="xd-e" outfit="robe" w={w} over={{ look: XUANDE, shadow: false, face: { eyes: "dot", brows: "up", mouth: "smile", lookX: -0.6 }, pose: { ...IDLE, armL: [80, 30] }, handL: "open" }} />
      <Actor a="talk" t={t} x={520} y={1300} s={1.3} id="xd-z" outfit="robe" over={{ look: OLDZ, shadow: false, face: { eyes: "dot", brows: "up", mouth: "smile", lookX: 0.7, lookY: -0.3 }, pose: { ...IDLE, hipY: -60, lean: 14, armL: [60, 60], armR: [60, 60] } }} />
      <g transform={`translate(800 600) scale(${pop(t, 8)})`}><rect x={-90} y={-14} width={180} height={28} rx={14} fill="#8a5a2a" {...O(4)} /><rect x={-74} y={0} width={148} height={180} fill="#f2e6c8" {...O(4)} /><path d="M-50 40 h 100 M-50 80 h 80 M-50 120 h 100" stroke="#5a3a22" strokeWidth={6} /></g>
      <Dust t={t} n={20} />
      <Grade id="xd11" warm={0.03} v={0.6} />
    </Svg>
  </AbsoluteFill>
);

/** Changle, 1431: officers raise a carved stone tablet by the harbour; the inscription in columns */
const Tablet11: Tpl = ({ t }) => {
  const up = ease(t / 24);
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="tb11" sd={4} />
        <Push t={t} k={0.0005} cy={460}>
          <g filter="url(#tb11)"><Golden hz={560} /><Sea hz={560} t={t} />{Array.from({ length: 5 }).map((_, i) => <TShip key={i} x={200 + i * 380} y={620} s={0.16} t={t + i} furl={0.6} seed={i} crew={false} />)}</g>
          <path d="M0 760 Q 960 720 1920 770 L 1920 1080 L 0 1080 Z" fill="#a8946a" />
          <g transform={`translate(960 880) rotate(${(1 - up) * -70})`}>
            {/* a stele: rounded top carved with a dragon band, short columns of characters */}
            <path d="M-190 0 L -190 -330 Q -190 -430 0 -440 Q 190 -430 190 -330 L 190 0 Z" fill="#6e6a62" {...O(8)} />
            <path d="M-150 -340 Q 0 -410 150 -340" stroke="#4e4a44" strokeWidth={14} fill="none" />
            {Array.from({ length: 7 }).map((_, c) => <g key={c}>{Array.from({ length: 6 }).map((_, r) => <rect key={r} x={130 - c * 44} y={-290 + r * 44} width={20} height={20} rx={3} fill="#3e3a34" opacity={0.75} />)}</g>)}
          </g>
          <rect x={740} y={870} width={440} height={60} rx={10} fill="#5e5a52" {...O(5)} />
        </Push>
        {[[600, 1300, 1.0, 0], [1340, 1300, 1.0, 1]].map(([x, y, s, i]) => <Actor key={i} a="talk" t={t + i * 9} x={x} y={y} s={s} id={`tb-o${i}`} outfit="robe" flip={i === 1} over={{ look: i ? { ...OFFICIAL(1), helmet: "minghelm", armour: "#4a4a52" } : OLDZ, shadow: false, face: { eyes: "dot", brows: "up", mouth: "flat", lookX: i ? -0.6 : 0.6, lookY: -0.4 }, pose: { ...IDLE, armL: [120, 30], armR: [120, 30] } }} />)}
        <Dust t={t} n={20} />
        <Grade id="tb11" warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** "waves like mountains": a treasure ship at night under a towering wave, lightning */
const Wave11: Tpl = ({ t }) => {
  const rise = Math.sin(t * 0.05);
  const flash = t % 46 < 3;
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0008}>
          <rect width={W} height={H} fill="#141c2c" />
          <path d={`M-100 ${900 - rise * 30} Q 400 ${300 - rise * 60} 900 ${200 - rise * 40} Q 1300 ${180} 1500 ${400} Q 1700 ${620} 2100 ${700} L 2100 1200 L -100 1200 Z`} fill="#1e3a56" stroke="#6a9ab8" strokeWidth={8} />
          <path d={`M600 ${280 - rise * 40} q 120 -60 240 -40 q 80 20 120 80`} stroke="#e8f6fc" strokeWidth={14} fill="none" opacity={0.8} />
          <g transform={`translate(1100 ${860 + rise * 20}) rotate(${-6 + rise * 4}) scale(0.5)`}><TreasureShip t={t} seed={12} furl={0.5} crew={false} /></g>
          <rect x={0} y={900} width={W} height={180} fill="#162c44" />
          {flash && <path d="M300 0 L 260 160 L 320 180 L 240 400" stroke="#fff" strokeWidth={8} fill="none" />}
        </Push>
        {flash && <rect width={W} height={H} fill="#fff" opacity={0.3} />}
        <Grade id="wv11" warm={0} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the older Zheng He at the rail at dusk, grey in his brows, looking out to sea */
const OldZ11: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="oz11" sd={7} />
      <defs><linearGradient id="oz-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3450" /><stop offset="0.7" stopColor="#d8885a" /><stop offset="1" stopColor="#f0b070" /></linearGradient></defs>
      <Push t={t} k={0.0006} cy={440}>
        <g filter="url(#oz11)"><rect width={W} height={H} fill="url(#oz-sky)" /><rect x={0} y={620} width={W} height={460} fill="#3a4a6a" /></g>
        <rect x={-20} y={930} width={W + 40} height={200} fill="#4a2418" />
        <rect x={-20} y={910} width={W + 40} height={30} rx={8} fill="#7a3420" {...O(7)} />
      </Push>
      <Actor a="talk" t={t} x={900} y={1480} s={2.0} id="oz-z" outfit="robe" w={w} over={{ look: OLDZ, shadow: false, rot: Math.sin(t * 0.04) * 1, face: { eyes: "half", brows: "worried", mouth: "flat", lookX: 0.8 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
      <Dust t={t} n={14} />
      <Grade id="oz11" warm={0.04} v={0.65} />
    </Svg>
  </AbsoluteFill>
);

/** quiet: a single treasure ship at sunset with a lantern at the stern, far from home (the death is never shown) */
const LastSea11: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <defs><linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2440" /><stop offset="0.6" stopColor="#b8604a" /><stop offset="1" stopColor="#f0a060" /></linearGradient></defs>
      <Push t={t} k={0.0003}>
        <rect width={W} height={H} fill="url(#ls-sky)" />
        <circle cx={1300} cy={580} r={70} fill="#ffd8a0" />
        <rect x={0} y={620} width={W} height={460} fill="#3a3a52" />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={1300 - 40 - i * 6} y={632 + i * 26} width={80 + i * 12} height={4} fill="#ffd8a0" opacity={0.5 - i * 0.03} />)}
        <g transform={`translate(${700 + t * 0.4} 700) scale(0.26)`}><TreasureShip t={t * 0.6} seed={13} furl={0.3} crew={false} /></g>
        <circle cx={700 + t * 0.4 - 130} cy={630} r={14} fill="#ffcf6a" /><circle cx={700 + t * 0.4 - 130} cy={630} r={40} fill="#ffcf6a" opacity={0.2} />
      </Push>
      <Grade id="ls11" warm={0} v={0.6} />
    </Svg>
  </AbsoluteFill>
);

/** the decline: harbour = the big ships stay in port, sails furled, nobody aboard; rot = years later, the shipyard overgrown,
 * hulls rotting on the slipways; archive = an archive room, shelves with gaps where scrolls should be */
const Decline11: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "harbour";
  if (mode === "archive") {
    return (
      <AbsoluteFill>
        <Svg>
          <defs><radialGradient id="ar-l" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#7a5a3a" /><stop offset="1" stopColor="#120a06" /></radialGradient></defs>
          <Push t={t} k={0.0007}>
            <rect width={W} height={H} fill="url(#ar-l)" />
            {Array.from({ length: 5 }).map((_, r) => <g key={r}><rect x={160} y={160 + r * 160} width={1600} height={20} fill="#5a3a22" {...O(4)} />{Array.from({ length: 18 }).map((_, c) => { const gone = rnd(r * 18 + c) < 0.45; return gone ? <rect key={c} x={200 + c * 86} y={80 + r * 160} width={70} height={80} fill="none" stroke="#5a3a22" strokeWidth={2} strokeDasharray="6 6" opacity={0.6} /> : <g key={c}><rect x={210 + c * 86} y={90 + r * 160} width={50} height={70} rx={20} fill="#e8d8b0" {...O(3)} /><rect x={206 + c * 86} y={118 + r * 160} width={58} height={10} fill="#a8432f" /></g>; })}</g>)}
          </Push>
          <Dust t={t} n={60} />
          <Grade id="ar11" warm={0.04} v={0.7} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const rot = mode === "rot";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="dc11b" sd={2} />
        <Push t={t} k={0.0004}>
          <defs><linearGradient id="dc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={rot ? "#8a8a90" : "#9ab0c0"} /><stop offset="1" stopColor={rot ? "#c8c0a8" : "#e8dcc0"} /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#dc-sky)" />
          <rect x={0} y={600} width={W} height={480} fill={rot ? "#6a7a6a" : "#5a8aa0"} />
          {!rot && [[400, 760, 0.42], [1060, 720, 0.36], [1600, 780, 0.44]].map(([x, y, s], i) => <TShip key={i} x={x} y={y} s={s} t={0} furl={1} seed={i + 20} crew={false} />)}
          {rot && <g>
            {[[460, 820, 0.4], [1300, 800, 0.36]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M-500 -230 L -430 -230 Q -300 -150 0 -140 Q 330 -146 440 -200 L 520 -210 L 500 -100 Q 470 20 380 34 Q 0 60 -400 34 Q -480 10 -500 -60 Z" fill="#4a3a2e" stroke={INK} strokeWidth={6} />
              {Array.from({ length: 9 }).map((_, j) => <path key={j} d={`M${-420 + j * 100} -150 L ${-420 + j * 100} 30`} stroke="#2a2018" strokeWidth={18} />)}
              {Array.from({ length: 5 }).map((_, j) => <rect key={`h${j}`} x={-380 + j * 180} y={-120} width={100} height={70} fill="#8a9a7a" opacity={0.8} />)}
              <line x1={-60} y1={-140} x2={-160} y2={-500} stroke="#4a3a2e" strokeWidth={14} />
            </g>)}
            {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${rnd(i) * W} ${860 + rnd(i + 3) * 200} q 6 -${20 + rnd(i + 5) * 40} 12 0`} stroke="#4a6a3a" strokeWidth={5} fill="none" />)}
          </g>}
          <path d="M0 860 L 1920 860 L 1920 1080 L 0 1080 Z" fill={rot ? "#7a8a5a" : "#a8946a"} />
        </Push>
        <Dust t={t} n={20} />
        <Grade id={`dc11${mode}`} warm={rot ? 0 : 0.03} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== back to Columbus
/** the empty ocean: ghost outlines of the treasure fleet fade away while the Santa María's three small ships sail in */
const Empty11: Tpl = ({ t, d }) => {
  const fade = 1 - ease(t / (d * 0.7));
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0004}>
          <defs><linearGradient id="em-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a98a8" /><stop offset="1" stopColor="#d0d6da" /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#em-sky)" />
          <rect x={0} y={560} width={W} height={520} fill="#4a6a80" />
          <g opacity={fade * 0.45}>{Array.from({ length: 12 }).map((_, i) => <TShip key={i} x={((i * 171) % 1900) + 40} y={600 + (i % 3) * 40} s={0.12 + (i % 3) * 0.04} t={t} seed={i} crew={false} />)}</g>
          {[[300, 860, 0.3], [560, 820, 0.22], [760, 840, 0.24]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + t * 0.8} ${y}) scale(${s})`}><Caravel t={t + i * 7} seed={i} /></g>)}
        </Push>
        <Grade id="em11" warm={0} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Calicut, 1498: da Gama's four small ships enter the harbour (arrive); ghost = the giant treasure fleet appears faintly in the
 * same water, dwarfing them (fade = the ghosts dissolve) */
const Gama11: Tpl = ({ t, d, p }) => {
  const mode = p.mode ?? "arrive";
  const ghost = mode === "ghost" ? ease(t / 20) * 0.5 : mode === "fade" ? 0.5 * (1 - ease(t / (d * 0.8))) : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0004}>
          <Golden hz={560} />
          <Sea hz={560} t={t} />
          {/* Calicut: palms, white walls */}
          <path d="M1100 560 L 1920 520 L 1920 620 L 1100 600 Z" fill="#7a9a5a" />
          {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={1180 + i * 120} y={530} width={80} height={50} fill="#efe6d2" {...O(3)} /><path d={`M${1300 + i * 120} 560 q 10 -80 30 -120`} stroke="#5a4a2a" strokeWidth={6} fill="none" />{[0, 1, 2].map((j) => <path key={j} d={`M${1330 + i * 120} 440 q ${-40 + j * 40} -10 ${-60 + j * 60} 20`} stroke="#3a6a2a" strokeWidth={8} fill="none" />)}</g>)}
          {ghost > 0 && <g opacity={ghost}>{[[300, 760, 0.5], [900, 720, 0.42], [1500, 780, 0.55]].map(([x, y, s], i) => <TShip key={i} x={x} y={y} s={s} t={t} seed={i + 30} furl={1} crew={false} />)}</g>}
          {[[300, 900, 0.17], [520, 880, 0.15], [720, 910, 0.16], [900, 890, 0.14]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + t * 0.6} ${y}) scale(${s})`}><Caravel t={t + i * 9} seed={i + 4} /></g>)}
        </Push>
        <Dust t={t} n={12} />
        <Grade id={`gm11${mode}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** forgotten: the voyage map, its red routes fading one by one until only the blank sea is left */
const Forgot11: Tpl = ({ t, d }) => {
  const k = ease(t / (d * 0.8));
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="fg-l" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#6a4a2a" /><stop offset="1" stopColor="#120a06" /></radialGradient></defs>
        <Push t={t} k={0.0005}>
          <rect width={W} height={H} fill="url(#fg-l)" />
          <rect x={120} y={110} width={1680} height={860} rx={12} fill="#9ec4d0" {...O(8)} />
          <path d="M120 420 L 420 380 L 520 560 L 470 760 L 400 970 L 120 970 Z M440 260 L 740 280 L 680 420 L 560 500 L 470 420 Z M760 300 L 1040 300 L 1000 480 L 940 620 L 860 470 Z M1240 300 L 1480 340 L 1560 520 L 1420 560 L 1360 640 L 1300 470 Z M1480 110 L 1800 110 L 1800 560 L 1600 520 L 1560 400 L 1500 300 Z" fill="#d8c8a0" {...O(4)} />
          {Array.from({ length: 7 }).map((_, i) => { const tgt: [number, number][] = [[1520, 480], [1350, 700], [1040, 640], [930, 560], [700, 330], [560, 520], [420, 820]]; const o = clamp01(1 - k * 7 + i); return <path key={i} d={`M1640 300 Q ${(1640 + tgt[i][0]) / 2} ${Math.max(300, tgt[i][1]) + 160 + i * 14} ${tgt[i][0]} ${tgt[i][1]}`} stroke="#c8302a" strokeWidth={5} fill="none" strokeDasharray="14 10" opacity={o * 0.85} />; })}
          <rect x={120} y={110} width={1680} height={860} rx={12} fill="#e8d8b0" opacity={k * 0.35} />
        </Push>
        <Dust t={t} n={30} />
        <Grade id="fg11" warm={0.04} v={0.65} />
      </Svg>
    </AbsoluteFill>
  );
};

/** end card (same layout as video #9, so the YouTube end-screen elements line up): left = the Salamis video, right = SUBSCRIBE */
const Endcard11: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <rect width={W} height={H} fill="#f3f1ea" />
      <g transform={`translate(560 470) scale(${pop(t, 4)})`}>
        <rect x={-430} y={-250} width={860} height={500} rx={24} fill="#2f7aa6" {...O(10)} />
        <g transform="translate(-160 60) scale(0.5)"><TriTop /></g>
        <g transform="translate(170 60) rotate(-90) scale(0.5)"><TriTop side="pe" broken={1} /></g>
        <g transform="translate(0 -150) rotate(-4)"><rect x={-260} y={-56} width={520} height={112} rx={14} fill={YEL} {...O(6)} /><Txt x={0} y={22} s={60}>370 vs 1,000+</Txt></g>
      </g>
      <g transform={`translate(1450 ${520 + Math.sin(t * 0.2) * 4})`}>
        <rect x={-300} y={-60} width={600} height={120} rx={60} fill={RED} {...O(8)} />
        <Txt x={0} y={22} s={64} c="#fff">SUBSCRIBE</Txt>
      </g>
      <Actor a="point" t={t} x={1450} y={1060} s={0.55} id="end11" w={w} flip outfit="robe" over={{ look: ZHENG }} />
    </Svg>
  </AbsoluteFill>
);

export const TEMPLATES11C: Record<string, Tpl> = {
  mourn11: Mourn11, halt11: Halt11, north11: North11, xuande11: Xuande11, tablet11: Tablet11, wave11: Wave11, oldz11: OldZ11,
  lastsea11: LastSea11, decline11: Decline11, empty11: Empty11, gama11: Gama11, forgot11: Forgot11, endcard11: Endcard11,
};
export const _u11c = [Haze, H];
