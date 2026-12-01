// The Ship Guy: Salamis (video #9), part 2: the oracle's riddle, Athens burns, the argument, the trick.
// Athens burning and the smoke shots are quiet (no gags). The Salamis strait map lives here (StraitMap) and is reused in part 3.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { FACES, IDLE, POSES } from "./guy";
import { ramp, Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, T3, clamp01, pop } from "./templates3";
import { NightSky, rnd, YEL, RED, LAMP } from "./templates5";
import { DaySky, OpenSea } from "./templates6";
import { O, Txt, ease } from "./templates7";
import { AegeanMap, AEGEAN, AP, LAND, LAND_D, Place, TriTop, Trireme } from "./templates9";

// ================================================================== the Salamis strait (top view). Island bottom-left, Attica top + right.
export const SP: Record<string, [number, number]> = { EAST: [1560, 900], BAY: [640, 640], WEST: [300, 230], AEGALEOS: [1180, 300], PIRAEUS: [1620, 560], PSYTTALEIA: [1380, 760] };
export const StraitMap: React.FC<{ night?: boolean; t?: number }> = ({ night, t = 0 }) => {
  const land = night ? "#2a3326" : LAND, sea = night ? "#0f2440" : AEGEAN;
  return (
    <g>
      <rect width={W} height={H} fill={sea} />
      {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${(rnd(i) * W + t * 0.4) % W} ${rnd(i + 30) * H} q 14 -6 28 0`} stroke={night ? "#24476f" : "#8cc8e4"} strokeWidth={4} fill="none" />)}
      {/* Attica (mainland): across the top and down the right side */}
      <path d="M0 0 L 1920 0 L 1920 640 Q 1760 600 1660 520 Q 1520 440 1380 420 Q 1200 400 1040 360 Q 880 300 700 260 Q 520 200 380 150 Q 200 120 0 160 Z" fill={land} {...O(6)} />
      {/* Mount Aegaleos */}
      <path d="M980 360 Q 1100 200 1240 230 Q 1340 270 1380 420 Q 1200 400 1040 360 Z" fill={night ? "#3a4233" : LAND_D} {...O(4)} />
      {/* Salamis island: bottom-left, its eastern tip reaching into the strait */}
      <path d="M0 360 Q 200 300 380 360 Q 560 420 700 520 Q 860 600 1060 640 Q 1200 680 1240 760 Q 1120 820 900 800 Q 700 820 560 900 Q 400 1000 300 1080 L 0 1080 Z" fill={land} {...O(6)} />
      <ellipse cx={SP.PSYTTALEIA[0]} cy={SP.PSYTTALEIA[1]} rx={70} ry={30} fill={land} {...O(4)} />
    </g>
  );
};

// ================================================================== 3. the riddle
const Delphi9: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <DaySky hz={1080} />
      {/* the grey cliffs above Delphi */}
      <path d="M0 0 L 520 0 L 560 300 Q 500 520 380 700 L 0 760 Z" fill="#9aa0a0" {...O(6)} />
      <path d="M1920 0 L 1400 0 L 1360 280 Q 1420 520 1540 700 L 1920 760 Z" fill="#9aa0a0" {...O(6)} />
      {[120, 260, 1560, 1720].map((x, i) => <path key={i} d={`M${x} 40 L ${x + 30} 600`} stroke="#7a8080" strokeWidth={5} />)}
      {/* the temple of Apollo, close */}
      <g transform="translate(960 700)">
        <path d="M-470 -400 L 0 -540 L 470 -400 Z" fill="#f4f1e6" {...O(7)} />
        <path d="M-300 -420 L 0 -505 L 300 -420 Z" fill="#e8e3d6" />
        <rect x={-460} y={-400} width={920} height={44} fill="#f4f1e6" {...O(6)} />
        {Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={-430 + i * 118} y={-356} width={56} height={340} fill="#f4f1e6" {...O(5)} />{[0, 1, 2].map((q) => <line key={q} x1={-418 + i * 118 + q * 16} y1={-350} x2={-418 + i * 118 + q * 16} y2={-22} stroke="#d9d4c4" strokeWidth={4} />)}</g>)}
        {/* the dark doorway: smoke and a glow from the oracle's chamber */}
        <rect x={-90} y={-300} width={180} height={284} fill="#2a2420" {...O(5)} />
        <rect x={-90} y={-300} width={180} height={284} fill="#ffb03a" opacity={0.18 + 0.08 * Math.sin(t * 0.2)} />
        {[0, 1, 2].map((i) => { const u = ((t * 0.5 + i * 20) % 60) / 60; return <circle key={i} cx={Math.sin(t * 0.1 + i) * 20} cy={-120 - u * 300} r={30 + u * 60} fill="#c9cbc4" opacity={0.45 * (1 - u)} />; })}
        {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={-500 + i * 20} y={-16 + i * 28} width={1000 - i * 40} height={28} fill="#e8e3d6" {...O(4)} />)}
      </g>
      {/* an altar with a fire in front */}
      <g transform="translate(560 940)"><rect x={-90} y={-80} width={180} height={80} fill="#e8e3d6" {...O(5)} />{[0, 1, 2].map((i) => <path key={i} d={`M${-50 + i * 50} -80 q 14 ${-40 - Math.abs(Math.sin(t * 0.4 + i)) * 40} 28 0 Z`} fill={i % 2 ? "#ffb03a" : "#ff6a2a"} />)}</g>
      {/* the Athenian messengers climbing the steps with a gift */}
      <Actor a="talk" t={t} x={1180} y={1000} s={0.52} id="msgA" outfit="greek" w={w} over={{ face: { eyes: "dot", brows: "worried", mouth: "flat", lookY: -0.4 }, pose: { ...IDLE, armL: [80, 30], armR: [80, 30] } }} />
      <rect x={1214} y={800} width={70} height={52} rx={6} fill="#e0b13a" {...O(4)} />
      <Actor a="talk" t={t + 9} x={1420} y={1040} s={0.5} id="msgB" outfit="greek" over={{ face: { eyes: "dot", brows: "worried", mouth: "flat", lookY: -0.4 } }} />
      <Txt x={960} y={334} s={34} c="#8a7a5a">DELPHI</Txt>
    </Svg>
  </AbsoluteFill>
);

/** the Pythia's answer: Athens will burn / a wall of wood / divine Salamis */
const Oracle9: Tpl = ({ t, p }) => {
  const m = p.mode ?? "burn";
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#2a2420" />
        {/* the priestess on her tripod, vapour rising (left) */}
        <g transform="translate(380 820)">
          {[0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 20} -260 Q ${-60 + Math.sin(t * 0.1 + i) * 40} -420 ${-10 + i * 20} -560`} stroke="#9fb0a0" strokeWidth={16} fill="none" opacity={0.35} />)}
          <path d="M-90 0 L -40 -150 L 40 -150 L 90 0" stroke="#c98a3a" strokeWidth={12} fill="none" />
          <ellipse cx={0} cy={-150} rx={70} ry={16} fill="#c98a3a" {...O(5)} />
        </g>
        <Actor a="talk" t={t} x={380} y={700} s={0.5} id="pythia" outfit="greek" over={{ face: { eyes: "closed", brows: "up", mouth: "o" }, blink: true, pose: { ...IDLE, armL: [110, 30], armR: [110, 30] } }} />
        {/* the vision (right) */}
        <g transform="translate(1260 520)">
          <circle r={340} fill="#3a322a" stroke="#c98a3a" strokeWidth={10} />
          {m === "burn" && <g>
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-220 + i * 76} y={-60 - (i % 3) * 30} width={60} height={160 + (i % 3) * 30} fill="#5a4a3a" {...O(4)} />)}
            {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-220 + i * 46} -60 q 14 ${-50 - Math.abs(Math.sin(t * 0.4 + i)) * 60} 26 0 Z`} fill={i % 2 ? "#ffb03a" : "#ff6a2a"} />)}
          </g>}
          {m === "wall" && <g>
            {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-220 + i * 50} 140 L ${-220 + i * 50} -120 L ${-200 + i * 50} -150 L ${-180 + i * 50} -120 L ${-180 + i * 50} 140 Z`} fill="#a8692e" {...O(4)} />)}
            <rect x={-230} y={-30} width={470} height={20} fill="#7a4a1e" {...O(3)} />
            <circle r={300} fill={YEL} opacity={0.08 + 0.05 * Math.sin(t * 0.2)} />
          </g>}
          {m === "island" && <g>
            <path d="M-220 60 Q -100 -60 40 -40 Q 180 -30 220 60 Q 100 120 -100 110 Z" fill="#6f8a4f" {...O(6)} />
            <circle r={300} fill={YEL} opacity={0.1 + 0.06 * Math.sin(t * 0.2)} />
            <T3 x={0} y={220} size={60} color={YEL} s={pop(t, 8)}>SALAMIS</T3>
          </g>}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

/** the argument about the riddle: a fence on the Acropolis? / the ships! / "divine" means good news */
const Riddle9: Tpl = ({ t, d, p, w }) => {
  const m = p.mode ?? "fence";
  if (m === "divine") {
    return (
      <AbsoluteFill>
        <Svg>
          <rect width={W} height={H} fill="#f2ead8" />
          <g transform="translate(760 520)"><rect x={-420} y={-260} width={840} height={520} rx={20} fill="#e8d6a6" {...O(8)} /><Txt x={0} y={-150} s={50} c="#6a4a2a">"…SALAMIS, ISLE</Txt>
            <g transform={`scale(${1 + 0.05 * Math.sin(t * 0.2)})`}><rect x={-230} y={-80} width={460} height={130} rx={14} fill={YEL} {...O(6)} /><Txt x={0} y={14} s={90}>DIVINE</Txt></g>
            <Txt x={0} y={150} s={50} c="#6a4a2a">…"</Txt></g>
          <g transform={`translate(1500 360) scale(${pop(t, d * 0.55)})`} opacity={0.85}><rect x={-200} y={-60} width={400} height={120} rx={14} fill="#3a322a" {...O(6)} /><Txt x={0} y={20} s={56} c="#9aa4ad">CURSED</Txt><path d="M-180 -40 L 180 40" stroke={RED} strokeWidth={14} /></g>
          <Actor a="fingerup" t={t} x={1500} y={1060} s={0.55} id="riddleT" outfit="greek" w={w} over={{ face: { eyes: "dot", brows: "up", mouth: "smirk" } }} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const ships = m === "ships";
  const k = ships ? ease((t - 8) / 24) : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <DaySky hz={760} />
        <rect x={0} y={760} width={W} height={320} fill={AEGEAN} />
        {/* the Acropolis rock with temples */}
        <path d="M200 760 Q 260 520 520 480 L 1040 480 Q 1220 520 1260 760 Z" fill="#b8a878" {...O(6)} />
        <g transform="translate(720 480)"><path d="M-160 -110 L 0 -170 L 160 -110 Z" fill="#f4f1e6" {...O(5)} />{Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-150 + i * 70} y={-110} width={22} height={110} fill="#f4f1e6" {...O(3)} />)}</g>
        {/* the wooden wall: a fence around the top... that turns into a row of ships on the water */}
        {Array.from({ length: 16 }).map((_, i) => {
          const x0 = 520 + i * 34, y0 = 482, x1 = 140 + i * 110, y1 = 860;
          const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
          return k < 0.6 ? <path key={i} d={`M${x - 14} ${y} L ${x - 14} ${y - 90} L ${x} ${y - 110} L ${x + 14} ${y - 90} L ${x + 14} ${y} Z`} fill="#a8692e" {...O(4)} opacity={1 - k} />
            : <g key={i} transform={`translate(${x} ${y}) scale(0.09)`} opacity={k}><TriTop t={t + i} /></g>;
        })}
        {!ships && <T3 x={1500} y={480} size={220} color={YEL} s={pop(t, 10)}>?</T3>}
        {ships && <g transform={`translate(1500 300) scale(${pop(t, 30)})`}><rect x={-300} y={-60} width={600} height={120} rx={16} fill="#f4f1e6" {...O(6)} /><Txt x={0} y={22} s={52}>WOODEN WALL = SHIPS</Txt></g>}
        <Actor a={ships ? "point" : "think"} t={t} x={1620} y={740} s={0.5} id="riddle9" outfit={ships ? "greek" : undefined} w={w} over={ships ? { flip: true } : undefined} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== 4. Athens burns
const Map9b: Tpl = ({ t, d, p }) => {
  const m = p.mode ?? "thermo";
  const k = ease(t / Math.max(30, d * 0.8));
  return (
    <AbsoluteFill>
      <Svg>
        <AegeanMap t={t} />
        <Place n="ATHENS" below />
        {m === "thermo" && <g>
          <Place n="THERMOPYLAE" o={ramp(t, 2, 8)} />
          <path d={`M${560} ${260} Q 600 340 640 420`} stroke={RED} strokeWidth={18} fill="none" strokeDasharray={`${clamp01(k * 2) * 300} 600`} />
          <path d={`M640 420 Q 700 540 760 630`} stroke={RED} strokeWidth={18} fill="none" strokeDasharray={`${clamp01(k * 2 - 1) * 400} 600`} />
          {k > 0.4 && <g transform="translate(640 420)"><path d="M-30 -30 L 30 30 M30 -30 L -30 30" stroke={YEL} strokeWidth={12} /></g>}
        </g>}
        {m === "back" && <g>
          <Place n="ARTEMISIUM" o={1} />
          {Array.from({ length: 6 }).map((_, i) => { const x = 780 - k * 60 + (i % 3) * 30, y = 400 + k * 260 + Math.floor(i / 3) * 30; return <g key={i} transform={`translate(${x} ${y}) rotate(110) scale(0.05)`}><TriTop t={t} oars={false} /></g>; })}
          {Array.from({ length: 12 }).map((_, i) => <g key={`p${i}`} transform={`translate(${900 + (i % 4) * 40} ${300 + Math.floor(i / 4) * 40}) rotate(150) scale(0.05)`}><TriTop side="pe" oars={false} /></g>)}
        </g>}
        {m === "evac" && <g>
          {(["SALAMIS", "AEGINA", "TROEZEN"] as const).map((n, i) => { const [x, y] = AP[n]; const u = clamp01(k * 1.6 - i * 0.25); return <g key={n}>
            <path d={`M760 650 Q ${(760 + x) / 2} ${Math.max(650, y) + 30} ${x} ${y}`} stroke={YEL} strokeWidth={8} fill="none" strokeDasharray="16 12" opacity={u > 0 ? 1 : 0} />
            <g transform={`translate(${760 + (x - 760) * u} ${650 + (y - 650) * u})`} opacity={u > 0 && u < 1 ? 1 : 0}><path d="M-22 0 Q -22 -10 -12 -12 L 14 -12 Q 24 -10 24 0 Q 0 8 -22 0 Z" fill="#a8692e" {...O(3)} /></g>
            <Place n={n} o={ramp(t, 4 + i * 10, 8 + i * 10)} below={n !== "SALAMIS"} size={34} c="#3f9a4f" />
          </g>; })}
        </g>}
        {m === "isthmus" && <g>
          <Place n="SALAMIS" size={34} c="#2f6fb0" />
          <Place n="ISTHMUS" label="THE ISTHMUS" below o={ramp(t, 4, 10)} size={34} />
          <path d="M700 680 Q 660 700 630 700" stroke={YEL} strokeWidth={12} fill="none" strokeDasharray={`${k * 140} 300`} />
          <T3 x={500} y={900} size={40} color={YEL} o={ramp(t, 10, 16)}>PELOPONNESE</T3>
        </g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** Artemisium: three days of fighting / the storm */
const Art9: Tpl = ({ t, d, p }) => {
  const storm = p.mode === "storm";
  if (storm) {
    const n = Math.round(ease((t - d * 0.5) / 20) * 400);
    return (
      <AbsoluteFill>
        <Svg>
          <rect width={W} height={H} fill="#3a4250" />
          {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={(rnd(i) * W + t * 8) % W} y1={(rnd(i + 9) * H + t * 24) % H} x2={(rnd(i) * W + t * 8) % W - 12} y2={(rnd(i + 9) * H + t * 24) % H + 36} stroke="#c9d3df" strokeWidth={3} opacity={0.6} />)}
          {t % 50 < 3 && <rect width={W} height={H} fill="#fff" opacity={0.3} />}
          <OpenSea t={t * 3} y={620} />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${i * 340 - ((t * 5) % 340)} 640 q 85 ${-80 - Math.sin(t * 0.1 + i) * 40} 170 0 t 170 0`} fill="#3f6f99" stroke="#fff" strokeWidth={5} />)}
          {Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${300 + i * 330} ${660 + Math.sin(t * 0.15 + i) * 20}) rotate(${Math.sin(t * 0.1 + i) * 25 + (i % 2 ? 160 : 20)}) scale(0.25)`}><TriTop side="pe" t={t} broken={i % 2} oars={false} /></g>)}
          <g transform="translate(960 300)"><rect x={-240} y={-70} width={480} height={140} rx={16} fill="#0b1426" {...O(6)} /><text x={0} y={36} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={96} fill={RED}>{n}</text></g>
        </Svg>
      </AbsoluteFill>
    );
  }
  const day = 1 + Math.min(2, Math.floor((t / Math.max(1, d)) * 3));
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill={AEGEAN} />
        <path d="M0 0 L 700 0 Q 600 200 640 300 Q 540 360 0 380 Z" fill={LAND} {...O(6)} />
        {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${780 + (i % 4) * 120 + Math.sin(t * 0.1 + i) * 30} ${420 + Math.floor(i / 4) * 150})`}><g transform={`rotate(${180 + Math.sin(t * 0.05 + i) * 30}) scale(0.16)`}><TriTop side="pe" t={t} /></g></g>)}
        {Array.from({ length: 6 }).map((_, i) => <g key={`g${i}`} transform={`translate(${380 + (i % 3) * 130 + Math.sin(t * 0.1 + i) * 20} ${520 + Math.floor(i / 3) * 160})`}><g transform={`rotate(${Math.sin(t * 0.05 + i) * 30}) scale(0.16)`}><TriTop t={t} /></g></g>)}
        <T3 x={420} y={300} size={44} o={0.9}>ARTEMISIUM</T3>
        <g transform="translate(1600 220)"><rect x={-180} y={-60} width={360} height={120} rx={16} fill="#0b1426" {...O(6)} /><text x={0} y={26} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill={YEL}>{`DAY ${day}`}</text></g>
      </Svg>
    </AbsoluteFill>
  );
};

/** Athens: families leave / the Acropolis burns (quiet) / the smoke seen from Salamis (quiet) */
const Athens9: Tpl = ({ t, d, p }) => {
  const m = p.mode ?? "leave";
  if (m === "smoke") {
    return (
      <AbsoluteFill>
        <Svg>
          <defs><linearGradient id="sm9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a6a6a" /><stop offset="1" stopColor="#d9b89a" /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#sm9)" />
          <path d="M600 600 Q 900 520 1300 560 Q 1500 580 1700 600 L 1700 620 L 600 620 Z" fill="#6a5a4a" />
          {Array.from({ length: 10 }).map((_, i) => { const u = ((t * 0.4 + i * 30) % 300) / 300; return <circle key={i} cx={1150 + Math.sin(i) * 40 + u * 120} cy={560 - u * 500} r={40 + u * 120} fill="#3a3436" opacity={0.6 * (1 - u)} />; })}
          <rect x={0} y={620} width={W} height={200} fill="#6a8aa0" />
          <path d="M0 820 Q 600 780 1200 820 Q 1600 840 1920 800 L 1920 1080 L 0 1080 Z" fill="#c9b98a" {...O(5)} />
          {Array.from({ length: 7 }).map((_, i) => <Actor key={i} a="watch" t={t + i * 5} x={300 + i * 210} y={980 + (i % 2) * 20} s={0.36} id={`sm${i}`} outfit="greek" over={{ face: { eyes: "dot", brows: "worried", mouth: "flat", lookY: -0.3 }, pose: { ...IDLE }, flip: true }} />)}
        </Svg>
      </AbsoluteFill>
    );
  }
  if (m === "burn") {
    return (
      <AbsoluteFill>
        <Svg>
          <rect width={W} height={H} fill="#4a3a3a" />
          {Array.from({ length: 14 }).map((_, i) => { const u = ((t * 0.5 + i * 22) % 300) / 300; return <circle key={i} cx={700 + (i % 7) * 90 + u * 80} cy={420 - u * 420} r={50 + u * 130} fill="#2a2426" opacity={0.7 * (1 - u)} />; })}
          <path d="M200 1080 Q 260 620 600 560 L 1320 560 Q 1660 620 1720 1080 Z" fill="#8a7a5a" {...O(6)} />
          <g transform="translate(960 560)"><path d="M-300 -200 L 0 -300 L 300 -200 Z" fill="#c9c3b0" {...O(5)} />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-290 + i * 80} y={-200} width={30} height={200} fill="#c9c3b0" {...O(3)} />)}</g>
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${680 + i * 50} 560 q 18 ${-70 - Math.abs(Math.sin(t * 0.35 + i)) * 90} 36 0 Z`} fill={i % 2 ? "#ffb03a" : "#ff6a2a"} />)}
          <rect width={W} height={H} fill="#000" opacity={0.15} />
        </Svg>
      </AbsoluteFill>
    );
  }
  // leave: families with bundles walk to the boats at the harbour
  return (
    <AbsoluteFill>
      <Svg>
        <DaySky hz={700} />
        <rect x={0} y={700} width={1300} height={380} fill="#d8c79a" />
        <rect x={1300} y={700} width={620} height={380} fill={AEGEAN} />
        <rect x={1280} y={690} width={40} height={390} fill="#8a6a3a" {...O(4)} />
        {Array.from({ length: 4 }).map((_, i) => <g key={i} transform={`translate(${1420 + i * 130} ${780 + (i % 2) * 90})`}><path d="M-60 0 Q -60 -24 -36 -28 L 40 -28 Q 64 -24 64 0 Q 0 14 -60 0 Z" fill="#a8692e" {...O(4)} /></g>)}
        {Array.from({ length: 4 }).map((_, i) => <g key={i}><rect x={80 + i * 260} y={420} width={200} height={280} fill="#f2e6c8" {...O(5)} /><rect x={150 + i * 260} y={560} width={60} height={140} fill="#8a6a3a" {...O(3)} /></g>)}
        {Array.from({ length: 8 }).map((_, i) => { const x = ((t * 2.2 + i * 160) % 1300); return <g key={i}><Actor a="talk" t={t + i * 6} x={x} y={1000 - (i % 2) * 40} s={i % 3 === 2 ? 0.22 : 0.34} id={`fam${i}`} outfit="greek" over={{ face: { eyes: "dot", brows: "worried", mouth: "flat", lookX: 1 }, pose: { ...IDLE, armR: [60, 60] } }} /><rect x={x + 16} y={880 - (i % 2) * 40} width={40} height={34} rx={8} fill="#c9a87a" {...O(3)} /></g>; })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== 5. the argument
const Bay9: Tpl = ({ t, d }) => {
  // Herodotus 8.43-48 (+8.1 for Corinth and Megara): the contingents at Salamis, 378 in all
  const rows: [string, number, string][] = [["ATHENS", 180, "#2f6fb0"], ["CORINTH", 40, "#c94a3a"], ["AEGINA", 30, "#4f8a5b"], ["MEGARA", 20, "#e0a23b"], ["SPARTA", 16, "#8a5aa8"], ["OTHERS", 92, "#9aa4ad"]];
  const k = ease((t - 4) / Math.max(30, d * 0.7));
  const n = Math.round(k * 378);
  return (
    <AbsoluteFill>
      <Svg>
        <DaySky hz={520} />
        {/* the mainland across the strait */}
        <path d="M0 520 Q 300 420 700 450 Q 1000 400 1300 440 Q 1600 420 1920 470 L 1920 520 Z" fill="#b8a878" {...O(5)} />
        <rect x={0} y={520} width={W} height={560} fill={AEGEAN} />
        {/* rows of triremes in the bay, far to near, each with its city colour on the stern */}
        {[0, 1, 2].map((r) => Array.from({ length: 7 - r }).map((_, i) => {
          const sc = [0.2, 0.28, 0.4][r], y = [600, 700, 860][r], x = -120 + i * (r === 2 ? 470 : r === 1 ? 330 : 260) + (r % 2) * 120;
          const c = rows[(i + r * 2) % 5][2];
          return <g key={`${r}${i}`} transform={`translate(${x} ${y + Math.sin(t * 0.1 + i) * 3})`}><Trireme L={1000 * sc} t={t + i * 3} oars={0.6} water={false} /><rect x={30 * sc * 3} y={-140 * sc} width={60 * sc} height={40 * sc} fill={c} {...O(3)} /></g>;
        }))}
        <rect x={0} y={900} width={W} height={180} fill="#d8c79a" {...O(5)} />
        {/* the contingents panel */}
        <g transform="translate(1340 150)">
          <rect x={-40} y={-50} width={600} height={560} rx={20} fill="#0b1426" opacity={0.88} {...O(6)} />
          {rows.map(([lab, v, c], i) => {
            const kk = clamp01(k * 1.6 - i * 0.1);
            return <g key={lab} transform={`translate(0 ${10 + i * 66})`}>
              <Txt x={0} y={20} s={32} c="#f4f1e6" a="start">{lab}</Txt>
              <rect x={180} y={-6} width={(v / 180) * 260 * kk} height={34} rx={6} fill={c} {...O(3)} />
              <Txt x={190 + (v / 180) * 260 * kk} y={22} s={30} c="#f4f1e6" a="start">{kk > 0.9 ? String(v) : ""}</Txt>
            </g>;
          })}
          <line x1={0} y1={420} x2={520} y2={420} stroke="#5a636c" strokeWidth={4} />
          <text x={260} y={485} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill={YEL}>{n}</text>
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

/** the commanders' council: arguing / the threat / staying / no choice */
const Council9: Tpl = ({ t, d, p, w }) => {
  const m = p.mode ?? "argue";
  const xs = [360, 640, 1280, 1560];
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#c9a87a" />
        <path d="M0 0 L 960 -120 L 1920 0 L 1920 300 Q 960 200 0 300 Z" fill="#e8d6a6" {...O(6)} />
        <rect x={0} y={820} width={W} height={260} fill="#8a6a3a" />
        <rect x={420} y={760} width={1080} height={70} rx={10} fill="#6a4a2a" {...O(6)} />
        {xs.map((x, i) => <Actor key={i} a={m === "stay" ? "fold" : m === "fight" ? "cheer" : "talk"} t={t + i * 7} x={x} y={1000} s={0.5} id={`cm${i}`} outfit="greek" w={w}
          over={m === "fight" ? { face: { eyes: "dot", brows: "angry", mouth: "teeth" }, hat: { dx: 0, dy: 0, rot: 0 } } : m === "stay" ? { face: { eyes: "half", brows: "worried", mouth: "flat" } } : { face: { eyes: "dot", brows: "angry", mouth: i % 2 ? "teeth" : "o", lookX: i < 2 ? 1 : -1 }, pose: { ...IDLE, armR: [80 + Math.sin(t * 0.4 + i) * 30, 20] } }} />)}
        <Actor a={m === "threat" ? "wag" : m === "fight" ? "cheer" : "talk"} t={t} x={960} y={980} s={0.62} id="themC" outfit="greek" w={w}
          over={m === "threat" ? { face: { eyes: "dot", brows: "angry", mouth: "teeth" } } : m === "fight" ? { face: { eyes: "dot", brows: "angry", mouth: "grin" }, hat: { dx: 0, dy: 0, rot: 0 } } : { face: { eyes: "half", brows: "one", mouth: "flat" } }} />
        {m === "argue" && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${xs[i] + (i < 2 ? 140 : -140)} ${470 + (i % 2) * 60}) scale(${pop(t, 2 + i * 5)})`}><path d="M-110 -50 Q -110 -90 -70 -90 L 80 -90 Q 120 -90 120 -50 Q 120 -10 80 -10 L 0 -10 L -30 20 L -20 -10 L -70 -10 Q -110 -10 -110 -50 Z" fill="#f4f1e6" {...O(5)} /><Txt x={5} y={-34} s={44} c={RED}>{["!!", "?!", "NO!", "#@!"][i]}</Txt></g>)}
        {m === "threat" && <g transform={`translate(1500 330) scale(${pop(t, d * 0.55)})`}><rect x={-300} y={-110} width={600} height={220} rx={20} fill={AEGEAN} {...O(6)} />{Array.from({ length: 4 }).map((_, i) => { const u = clamp01((t - d * 0.6) / 30); return <g key={i} transform={`translate(${-180 + i * 50 + u * 300} ${-20 + (i % 2) * 40}) scale(0.06)`}><TriTop t={t} oars={false} /></g>; })}<Txt x={0} y={90} s={40} c="#fff">→ A NEW CITY</Txt></g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** why the narrows: open water (surrounded) vs the strait (only a few can fight) */
const Narrow9: Tpl = ({ t, d, p }) => {
  const strait = p.mode === "strait";
  const k = ease((t - 4) / Math.max(30, d * 0.6));
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill={AEGEAN} />
        {strait && <g><path d="M0 0 L 1920 0 L 1920 360 Q 960 420 0 360 Z" fill={LAND} {...O(6)} /><path d="M0 1080 L 1920 1080 L 1920 720 Q 960 660 0 720 Z" fill={LAND} {...O(6)} /></g>}
        {!strait && <g>
          {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${880 + (i % 3) * 90} ${480 + Math.floor(i / 3) * 110}) rotate(0) scale(0.13)`}><TriTop t={t} /></g>)}
          {Array.from({ length: 20 }).map((_, i) => { const a = (i / 20) * Math.PI * 2, r = 620 - k * 260; return <g key={i} transform={`translate(${970 + Math.cos(a) * r} ${540 + Math.sin(a) * r * 0.62}) rotate(${(a * 180) / Math.PI + 180}) scale(0.13)`}><TriTop side="pe" t={t + i} /></g>; })}
        </g>}
        {strait && <g>
          {Array.from({ length: 4 }).map((_, i) => <g key={i} transform={`translate(${760} ${430 + i * 75}) scale(0.13)`}><TriTop t={t} /></g>)}
          {Array.from({ length: 24 }).map((_, i) => { const c = Math.floor(i / 4), r = i % 4; return <g key={i} transform={`translate(${1120 + c * 140 - k * 120} ${430 + r * 75}) rotate(180) scale(0.13)`} opacity={c === 0 ? 1 : 0.6}><TriTop side="pe" t={t + i} /></g>; })}
          <g opacity={ramp(t, d * 0.5, d * 0.6)}><rect x={1060} y={400} width={160} height={300} fill="none" stroke={YEL} strokeWidth={8} strokeDasharray="20 12" /><T3 x={1140} y={780} size={36} color={YEL}>ONLY THESE CAN FIGHT</T3></g>
        </g>}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== 6. the trick
const Trick9: Tpl = ({ t, d, p, w }) => {
  const m = p.mode ?? "think";
  if (m === "think") {
    // night outside the commanders' tents: Themistocles looks back at them; his thought bubble shows the fleet sailing away... then the risky idea (a small boat + a message)
    const idea = t > d * 0.55;
    return (
      <AbsoluteFill>
        <Svg>
          <NightSky t={t} />
          <rect x={0} y={700} width={W} height={380} fill="#2a2a24" />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1060 + i * 230} 720)`}>
            <path d="M-110 0 L 0 -170 L 110 0 Z" fill="#c9a87a" {...O(5)} /><path d="M-26 0 L 0 -60 L 26 0 Z" fill={LAMP} opacity={0.85} />
            <circle cx={0} cy={-60} r={90} fill={LAMP} opacity={0.08} />
          </g>)}
          <Actor a="talk" t={t} x={500} y={1020} s={0.7} id="themT" outfit="greek" w={w} over={{ flip: false, face: { eyes: "half", brows: "angry", mouth: "flat", lookX: 1 } }} />
          {/* thought bubble */}
          <g transform="translate(560 330)">
            <circle cx={-40} cy={300} r={14} fill="#f4f1e6" {...O(4)} /><circle cx={-10} cy={250} r={22} fill="#f4f1e6" {...O(4)} />
            <ellipse cx={60} cy={60} rx={330} ry={190} fill="#f4f1e6" {...O(6)} />
            {!idea && <g>
              {Array.from({ length: 4 }).map((_, i) => { const u = clamp01((t - i * 6) / 60); return <g key={i} transform={`translate(${-160 + u * 300 + (i % 2) * 50} ${-10 + i * 42}) scale(0.13)`}><TriTop t={t} oars={false} /></g>; })}
              <path d="M260 60 l 40 0 m -16 -14 l 16 14 l -16 14" stroke={INK} strokeWidth={8} fill="none" />
              <g transform={`translate(60 60) scale(${pop(t, d * 0.3)})`}><path d="M-120 -100 L 120 100 M120 -100 L -120 100" stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={0.85} /></g>
            </g>}
            {idea && <g transform={`scale(${pop(t, d * 0.55)})`}>
              <path d="M-140 80 Q -140 50 -110 46 L 0 46 Q 30 50 30 80 Q -50 96 -140 80 Z" fill="#5a4a3a" {...O(5)} transform="translate(0 0)" />
              <rect x={-90} y={10} width={60} height={40} rx={4} fill="#e8d6a6" {...O(4)} />
              <path d="M60 40 l 120 0 m -24 -16 l 24 16 l -24 16" stroke={INK} strokeWidth={8} fill="none" />
              {Array.from({ length: 4 }).map((_, i) => <g key={i} transform={`translate(${260 + (i % 2) * 50} ${-10 + i * 36}) rotate(180) scale(0.09)`}><TriTop side="pe" oars={false} /></g>)}
              <Txt x={60} y={-60} s={40} c={RED}>RISKY</Txt>
            </g>}
          </g>
        </Svg>
      </AbsoluteFill>
    );
  }
  if (m === "boat") {
    const k = ease(t / Math.max(40, d));
    return (
      <AbsoluteFill>
        <Svg>
          <NightSky t={t} />
          <rect x={0} y={560} width={W} height={520} fill="#0f2440" />
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={1300 + (i % 7) * 80} cy={600 + Math.floor(i / 7) * 40} r={5} fill={LAMP} opacity={0.8} />)}
          <g transform={`translate(${200 + k * 900} ${760 - k * 120})`}>
            <path d="M-110 0 Q -110 -30 -70 -34 L 80 -34 Q 120 -30 120 0 Q 0 20 -110 0 Z" fill="#5a4a3a" {...O(5)} />
            <Actor a="row" t={t} x={0} y={-10} s={0.3} id="sic" outfit="rower" over={{ pose: { ...IDLE, hipY: -96, legL: [-80, -6], legR: [-74, -10], armL: [70 + Math.sin(t * 0.3) * 25, 10], armR: [70 + Math.sin(t * 0.3) * 25, 10] }, shadow: false, feet: "fwd", face: { eyes: "dot", brows: "worried", mouth: "flat", lookX: 1 } }} />
            <line x1={20} y1={-30} x2={110 + Math.sin(t * 0.3) * 30} y2={30} stroke="#c9a87a" strokeWidth={8} />
            <rect x={-80} y={-60} width={40} height={26} rx={4} fill="#e8d6a6" {...O(3)} />
          </g>
        </Svg>
      </AbsoluteFill>
    );
  }
  if (m === "msg") {
    const k = ease((t - 2) / 16);
    return (
      <AbsoluteFill>
        <Svg>
          <rect width={W} height={H} fill="#1d2025" />
          <g transform={`translate(960 540) scale(${0.6 + k * 0.4})`}>
            <rect x={-600} y={-300} width={1200} height={600} rx={20} fill="#e8d6a6" {...O(10)} />
            <rect x={-640} y={-320} width={60} height={640} rx={30} fill="#c9a87a" {...O(6)} /><rect x={580} y={-320} width={60} height={640} rx={30} fill="#c9a87a" {...O(6)} />
            <Txt x={0} y={-110} s={74} c="#5a3a2a" o={ramp(t, 8, 14)}>THE GREEKS ARE SCARED.</Txt>
            <Txt x={0} y={10} s={74} c="#5a3a2a" o={ramp(t, d * 0.35, d * 0.42)}>THEY WILL RUN TONIGHT.</Txt>
            <Txt x={0} y={150} s={74} c={RED} o={ramp(t, d * 0.65, d * 0.72)}>TRAP THEM NOW.</Txt>
          </g>
        </Svg>
      </AbsoluteFill>
    );
  }
  // believe: Xerxes reads it and smiles
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#e8c88a" />
        <rect x={700} y={420} width={520} height={560} rx={16} fill="#e0b13a" {...O(8)} />
        <Actor a="talk" t={t} x={960} y={1020} s={0.72} id="xerxesB" outfit="king" w={w} over={{ face: { eyes: "half", brows: "one", mouth: "smirk" }, pose: { ...IDLE, armR: [80, 40] } }} />
        <g transform={`translate(1110 660) rotate(-10)`}><rect x={-50} y={-70} width={100} height={140} rx={8} fill="#e8d6a6" {...O(5)} /></g>
        <g transform={`translate(1460 360) scale(${pop(t, 10)})`}><circle r={90} fill="#3f9a4f" {...O(6)} /><path d="M-40 0 L -10 30 L 44 -30" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
      </Svg>
    </AbsoluteFill>
  );
};

/** that night: Persian ships block the exits / crews rowing and waiting all night */
const Night9: Tpl = ({ t, d, p }) => {
  if (p.mode === "row") {
    const hrs = Math.floor(ease(t / Math.max(30, d)) * 8);
    return (
      <AbsoluteFill>
        <Svg>
          <NightSky t={t} />
          <rect x={0} y={640} width={W} height={440} fill="#0f2440" />
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><line x1={240 + i * 300} y1={760} x2={400 + i * 300 + Math.sin(t * 0.2) * 20} y2={900} stroke="#8a6a3a" strokeWidth={10} />
            <Actor a="row" t={t + i * 4} x={240 + i * 300} y={800} s={0.36} id={`pr${i}`} outfit="rower" over={{ pose: { ...IDLE, hipY: -96, legL: [-80, -6], legR: [-74, -10], armL: [70 + Math.sin(t * 0.2) * 15, 10], armR: [70 + Math.sin(t * 0.2) * 15, 10], tilt: 10 }, shadow: false, feet: "fwd", face: { eyes: "half", brows: "worried", mouth: "wavy" } }} /></g>)}
          <rect x={0} y={800} width={W} height={60} fill="#3a2a1e" {...O(4)} />
          <g transform="translate(1640 200)"><rect x={-180} y={-60} width={360} height={120} rx={16} fill="#0b1426" {...O(6)} /><text x={0} y={26} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill={YEL}>{`+${hrs} HRS`}</text></g>
        </Svg>
      </AbsoluteFill>
    );
  }
  const k = ease((t - 4) / Math.max(30, d * 0.7));
  return (
    <AbsoluteFill>
      <Svg>
        <StraitMap night t={t} />
        {Array.from({ length: 10 }).map((_, i) => <g key={i} transform={`translate(${420 + (i % 5) * 60} ${520 + Math.floor(i / 5) * 50}) rotate(-20) scale(0.09)`}><TriTop t={t} oars={false} /></g>)}
        {/* east exit: a line of Persian ships across it */}
        {Array.from({ length: 8 }).map((_, i) => <g key={`e${i}`} transform={`translate(${1700 - k * 300 + i * 10} ${560 + i * 50}) rotate(200) scale(0.09)`}><TriTop side="pe" t={t} oars={false} /></g>)}
        {/* west exit: a squadron sent round the island */}
        {Array.from({ length: 5 }).map((_, i) => { const u = clamp01(k * 1.2 - i * 0.05); return <g key={`w${i}`} transform={`translate(${200 + u * 60 + i * 30} ${980 - u * 700}) rotate(-80) scale(0.09)`} opacity={u > 0 ? 1 : 0}><TriTop side="pe" t={t} oars={false} /></g>; })}
        <g opacity={ramp(t, d * 0.6, d * 0.7)}><path d="M1500 420 L 1500 1000" stroke={RED} strokeWidth={10} strokeDasharray="20 12" /><path d="M120 300 L 420 260" stroke={RED} strokeWidth={10} strokeDasharray="20 12" /></g>
      </Svg>
    </AbsoluteFill>
  );
};

/** Aristides slips through the blockade / brings the news */
const Aristides9: Tpl = ({ t, d, p, w }) => {
  if (p.mode === "news") {
    return (
      <AbsoluteFill>
        <Svg>
          <rect width={W} height={H} fill="#1d2430" />
          <circle cx={960} cy={560} r={420} fill={LAMP} opacity={0.08} />
          <rect x={0} y={820} width={W} height={260} fill="#3a2a1e" />
          <Actor a="point" t={t} x={760} y={1000} s={0.6} id="arist" outfit="greek" w={w} over={{ face: { eyes: "dot", brows: "worried", mouth: "teeth" } }} />
          <Actor a="shock" t={Math.max(0, t - d * 0.6)} x={1240} y={1000} s={0.55} id="themN" outfit="greek" over={{ flip: true, hat: { dx: 0, dy: 0, rot: 0 } }} />
          <g transform={`translate(760 380) scale(${pop(t, 8)})`}><path d="M-260 -80 Q -260 -140 -200 -140 L 220 -140 Q 280 -140 280 -80 Q 280 -20 220 -20 L 20 -20 L -20 30 L -10 -20 L -200 -20 Q -260 -20 -260 -80 Z" fill="#f4f1e6" {...O(6)} /><Txt x={10} y={-64} s={56}>NO WAY OUT!</Txt></g>
        </Svg>
      </AbsoluteFill>
    );
  }
  const k = ease(t / Math.max(40, d));
  return (
    <AbsoluteFill>
      <Svg>
        <StraitMap night t={t} />
        {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${1400 + i * 10} ${560 + i * 50}) rotate(200) scale(0.06)`}><TriTop side="pe" t={t} oars={false} /></g>)}
        <g transform={`translate(${1800 - k * 1100} ${700 - k * 120}) scale(2.2)`}><path d="M-30 0 Q -30 -12 -18 -14 L 20 -14 Q 32 -12 32 0 Q 0 6 -30 0 Z" fill="#c9a87a" {...O(3)} /><circle cx={0} cy={-26} r={8} fill="#f2d9b8" {...O(2)} /></g>
        <g opacity={ramp(t, d * 0.6, d * 0.7)} transform="translate(640 600)"><circle r={60} fill={LAMP} opacity={0.25} /><T3 x={0} y={-80} size={40} color={LAMP}>GREEK CAMP</T3></g>
      </Svg>
    </AbsoluteFill>
  );
};

export const TEMPLATES9B: Record<string, Tpl> = {
  delphi9: Delphi9, oracle9: Oracle9, riddle9: Riddle9, map9b: Map9b, art9: Art9, athens9: Athens9, bay9: Bay9, council9: Council9, narrow9: Narrow9,
  trick9: Trick9, night9: Night9, aristides9: Aristides9,
};
export const _u9b = [FACES, POSES, W, H];
