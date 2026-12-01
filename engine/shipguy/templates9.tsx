// The Ship Guy: scene templates for "How 370 Greek Ships Beat an Empire's Navy" (Battle of Salamis, video #9), part 1
// (hook, the silver, Themistocles and the empire, the trireme). Ancient world kit: Trireme (side), TriTop (top view), Aegean + empire maps.
// A war story: people are simple figures, no gore; the Ship Guy reacts only in explainer shots, always on land or a quay.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { FACES, IDLE, POSES } from "./guy";
import { ramp, Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, T3, clamp01, pop } from "./templates3";
import { rnd, YEL, RED } from "./templates5";
import { DaySky, OpenSea } from "./templates6";
import { O, Txt, ease } from "./templates7";

export const GR = "#2a2420", GR_TRIM = "#b8432f", PE = "#6b4a2a", PE_TRIM = "#2f6fb0", BRONZE = "#c98a3a", LAND = "#d8c79a", LAND_D = "#b8a878", AEGEAN = "#3a83ad";

// ================================================================== the trireme, side view (stern left, bow right, waterline y = 0, design 1000)
export const Trireme: React.FC<{ L?: number; t?: number; side?: "gr" | "pe"; sail?: number; oars?: number; xray?: number; water?: boolean; eye?: boolean; tall?: boolean }> = ({ L = 1200, t = 0, side = "gr", sail = 0, oars = 1, xray = 0, water = true, eye = true, tall = false }) => {
  const k = L / 1000, sw = (w: number) => w / k;
  const hull = side === "gr" ? GR : PE, trim = side === "gr" ? GR_TRIM : PE_TRIM;
  const stroke = Math.sin(t * 0.35);
  return (
    <g transform={`scale(${k})`}>
      {/* oars: three banks, moving together */}
      {oars > 0 && [0, 1, 2].map((r) => Array.from({ length: 27 }).map((_, i) => {
        const x = 150 + i * 26 + r * 8, y = -28 - r * 16;
        const a = 22 + stroke * 16;
        return <line key={`${r}-${i}`} x1={x} y1={y} x2={x - Math.sin((a * Math.PI) / 180) * 120} y2={y + Math.cos((a * Math.PI) / 180) * 120} stroke="#8a6a3a" strokeWidth={sw(3)} opacity={oars} />;
      }))}
      {/* hull: long and low, stern curling up into a fan (aphlaston), bow with a bronze ram at the waterline */}
      <path d="M60 -30 Q 40 -40 30 -90 Q 26 -130 60 -150 Q 44 -110 62 -76 Q 74 -58 96 -52 L 900 -60 Q 940 -60 950 -40 L 960 -10 L 900 8 L 120 8 Q 80 6 60 -30 Z" fill={hull} {...O(sw(5))} />
      <path d="M90 -52 L 905 -58" stroke={trim} strokeWidth={sw(8)} />
      <path d="M110 -40 L 900 -44" stroke="#e8dcc0" strokeWidth={sw(3)} />
      {/* outrigger box for the top rowers */}
      <rect x={140} y={-78} width={720} height={20} fill={side === "gr" ? "#3a322a" : "#7a5a3a"} {...O(sw(3))} />
      {Array.from({ length: 27 }).map((_, i) => <circle key={i} cx={154 + i * 26} cy={-68} r={4} fill="#1a1612" />)}
      {/* bronze ram */}
      <path d="M950 -16 L 1010 -6 L 950 6 Z" fill={BRONZE} {...O(sw(4))} />
      <path d="M960 -8 L 1000 -6" stroke="#f2c27a" strokeWidth={sw(3)} />
      {/* painted eye on the bow */}
      {eye && <g transform="translate(905 -32)"><ellipse rx={20} ry={11} fill="#f4f1e6" {...O(sw(3))} /><circle r={7} fill={side === "gr" ? "#2f6fb0" : RED} /><circle r={3} fill={INK} /></g>}
      {/* Persian/Phoenician ships: higher decks with a raised bulwark hung with shields */}
      {tall && <g><rect x={150} y={-130} width={720} height={66} fill={side === "gr" ? GR : PE} {...O(sw(4))} />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={180 + i * 58} cy={-98} r={20} fill={i % 2 ? PE_TRIM : "#e0b13a"} {...O(sw(3))} />)}</g>}
      {/* deck + small stern cabin for the helmsman */}
      <path d="M100 -60 L 880 -66" stroke="#8a6a3a" strokeWidth={sw(6)} />
      <path d="M86 -60 L 120 -96 L 160 -96 L 170 -62" fill={hull} {...O(sw(3))} />
      {/* mast + square sail */}
      {sail > 0 && <g opacity={sail}>
        <line x1={520} y1={-66} x2={520} y2={-66 - 260 * sail} stroke="#6a4a2a" strokeWidth={sw(8)} />
        <line x1={420} y1={-300 * sail} x2={620} y2={-300 * sail} stroke="#6a4a2a" strokeWidth={sw(6)} />
        <path d={`M430 ${-296 * sail} Q 520 ${-250 * sail + 20} 610 ${-296 * sail} L 600 ${-110 * sail} Q 520 ${-90 * sail} 440 ${-110 * sail} Z`} fill="#efe6cc" {...O(sw(4))} />
        {side === "gr" && <path d={`M480 ${-250 * sail} L 560 ${-150 * sail}`} stroke={GR_TRIM} strokeWidth={sw(10)} />}
      </g>}
      {/* x-ray: three levels of rowers inside */}
      {xray > 0 && <g opacity={xray}>
        <path d="M100 -58 L 900 -60 L 948 -40 L 950 -10 L 900 6 L 120 6 Q 90 0 100 -58 Z" fill="#f2e6c8" />
        {[0, 1, 2].map((r) => Array.from({ length: 27 }).map((_, i) => {
          const x = 156 + i * 26 + r * 8, y = -10 - r * 18, lean = stroke * 4;
          return <g key={`x${r}-${i}`}><circle cx={x + lean} cy={y - 8} r={5} fill={["#c94a3a", "#3a73b8", "#e0a23b"][r]} {...O(sw(1.5))} /><line x1={x + lean} y1={y - 3} x2={x} y2={y + 4} stroke={INK} strokeWidth={sw(2.5)} /></g>;
        }))}
        {[0, 1, 2].map((r) => <line key={r} x1={130} y1={-2 - r * 18} x2={900} y2={-2 - r * 18} stroke="#b8a878" strokeWidth={sw(2)} />)}
      </g>}
      {water && <g><rect x={-60} y={4} width={1140} height={60} fill={AEGEAN} opacity={0.94} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${(i * 140 + t * 1.2) % 1100 - 40} ${22 + (i % 3) * 12} q 14 -5 28 0 t 28 0`} stroke="#bfe6f5" strokeWidth={sw(3)} fill="none" />)}</g>}
    </g>
  );
};

/** trireme from above (bow right), length 1000, centre (0,0) */
export const TriTop: React.FC<{ s?: number; side?: "gr" | "pe"; t?: number; oars?: boolean; broken?: number }> = ({ s = 1, side = "gr", t = 0, oars = true, broken = 0 }) => {
  const hull = side === "gr" ? GR : PE, trim = side === "gr" ? GR_TRIM : PE_TRIM;
  const st = Math.sin(t * 0.35) * 10;
  return (
    <g transform={`scale(${s})`}>
      {oars && [-1, 1].map((sd) => Array.from({ length: 14 }).map((_, i) => <line key={`${sd}${i}`} x1={-360 + i * 52} y1={sd * 84} x2={-360 + i * 52 - 40 + st} y2={sd * 190} stroke="#c9a87a" strokeWidth={16} />))}
      <path d="M-480 -76 Q -510 0 -480 76 L 380 92 Q 470 56 500 0 Q 470 -56 380 -92 Z" fill={hull} {...O(14)} />
      <path d="M-440 -40 L 360 -48 L 360 48 L -440 40 Z" fill={side === "gr" ? "#6a5a48" : "#a8845a"} />
      <path d="M-450 -62 L 380 -74 M-450 62 L 380 74" stroke={trim} strokeWidth={18} />
      <path d="M490 -10 L 560 0 L 490 10 Z" fill={BRONZE} {...O(6)} />
      {broken > 0 && <path d="M-40 -64 l 30 50 l -20 30 l 40 48" stroke="#f4f1e6" strokeWidth={14 * broken} fill="none" />}
    </g>
  );
};

// ================================================================== maps (stylised)
/** the Aegean: Greece left, Asia Minor right. Key places in screen pixels. */
export const AP: Record<string, [number, number]> = { ATHENS: [760, 640], SALAMIS: [712, 668], AEGINA: [716, 760], MARATHON: [830, 580], THERMOPYLAE: [640, 420], ARTEMISIUM: [760, 380], ISTHMUS: [620, 690], TROEZEN: [650, 820], HELLESPONT: [1340, 170], SARDIS: [1560, 560], DELPHI: [560, 520] };
export const AegeanMap: React.FC<{ t?: number; dim?: boolean }> = ({ dim }) => (
  <g>
    <rect width={W} height={H} fill={AEGEAN} />
    {/* mainland Greece + Thrace across the top */}
    <path d="M0 0 L 1300 0 Q 1320 100 1300 150 Q 1100 190 960 230 Q 840 260 780 330 Q 740 380 800 420 Q 840 470 800 520 Q 860 560 880 620 Q 820 660 760 660 Q 700 640 660 680 Q 600 700 560 680 Q 480 660 420 640 Q 300 620 200 650 Q 100 660 0 640 Z" fill={LAND} {...O(6)} />
    {/* the Peloponnese */}
    <path d="M560 690 Q 640 700 690 760 Q 700 840 660 900 Q 620 980 560 1000 Q 500 960 470 1020 Q 400 1000 380 920 Q 340 860 300 820 Q 340 760 420 740 Q 500 700 560 690 Z" fill={LAND} {...O(6)} />
    {/* Asia Minor on the right */}
    <path d="M1920 0 L 1360 0 Q 1340 120 1400 200 Q 1360 300 1440 360 Q 1400 440 1460 500 Q 1420 600 1480 680 Q 1460 780 1540 860 Q 1600 960 1700 1080 L 1920 1080 Z" fill={LAND} {...O(6)} />
    {/* Euboea, islands */}
    <path d="M760 360 Q 880 380 960 470 Q 980 520 940 530 Q 860 460 780 420 Z" fill={LAND_D} {...O(5)} />
    <ellipse cx={712} cy={668} rx={34} ry={20} fill={LAND_D} {...O(4)} />
    <ellipse cx={716} cy={760} rx={26} ry={18} fill={LAND_D} {...O(4)} />
    {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={980 + rnd(i) * 360} cy={620 + rnd(i + 9) * 300} rx={14 + rnd(i + 3) * 20} ry={10 + rnd(i + 5) * 10} fill={LAND_D} {...O(3)} />)}
    {dim && <rect width={W} height={H} fill="#000" opacity={0.2} />}
  </g>
);
export const Place: React.FC<{ n: string; label?: string; o?: number; c?: string; below?: boolean; size?: number }> = ({ n, label, o = 1, c = RED, below, size = 40 }) => {
  const [x, y] = AP[n];
  return <g opacity={o}><circle cx={x} cy={y} r={13} fill={c} {...O(4)} /><T3 x={x} y={below ? y + 60 : y - 24} size={size}>{label ?? n}</T3></g>;
};

/** the whole empire: Greece small at the left, Persia filling to India */
const EmpireMap: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <rect width={W} height={H} fill="#3a83ad" />
    <path d="M0 120 L 1920 120 L 1920 1080 L 0 1080 Z" fill={LAND} />
    <path d="M0 520 Q 200 560 380 520 Q 520 600 560 760 Q 600 900 700 1080 L 0 1080 Z" fill="#3a83ad" {...O(6)} />
    <path d="M800 1080 Q 820 900 900 820 Q 980 900 1000 1080 Z" fill="#3a83ad" {...O(5)} />
    <path d="M1300 1080 Q 1340 820 1460 760 Q 1560 820 1600 1080 Z" fill="#3a83ad" {...O(5)} />
    <path d="M940 380 Q 1020 300 1100 360 Q 1060 440 980 440 Z" fill="#3a83ad" {...O(4)} />
    {/* the empire spreading out from Persia */}
    <g opacity={k}>
      <path d="M360 260 Q 620 180 900 220 Q 1300 200 1700 300 Q 1820 420 1720 600 Q 1600 700 1500 740 Q 1300 700 1180 800 Q 1000 760 900 820 Q 780 900 700 1000 Q 600 900 560 760 Q 520 620 420 560 Q 360 440 360 260 Z" fill="#b8432f" opacity={0.55} {...O(5)} />
    </g>
    <circle cx={250} cy={420} r={14} fill={YEL} {...O(4)} /><T3 x={250} y={390} size={40}>GREECE</T3>
    <T3 x={640} y={900} size={40} o={ramp(k * 30, 6, 12)}>EGYPT</T3>
    <T3 x={1640} y={520} size={40} o={ramp(k * 30, 18, 24)}>INDIA</T3>
    <T3 x={1120} y={540} size={56} color={YEL} o={ramp(k * 30, 10, 16)}>PERSIAN EMPIRE</T3>
  </g>
);

// ================================================================== templates
/** two fleets: 370 vs 1,000+ / the flip / the peoples of the Persian fleet */
const Fleets9: Tpl = ({ t, d, p }) => {
  const m = p.mode ?? "vs";
  const ng = Math.round(ease((t - 2) / 20) * 370), np = Math.round(ease((t - 6) / 24) * 1000);
  if (m === "peoples") {
    const st = Number(p.stage ?? "0");
    const groups: [string, string][] = [["PHOENICIANS", "#2f6fb0"], ["EGYPTIANS", "#e0a23b"], ["IONIAN GREEKS", "#4f8a5b"]];
    return (
      <AbsoluteFill>
        <Svg>
          <rect width={W} height={H} fill={AEGEAN} />
          {Array.from({ length: 45 }).map((_, i) => {
            const g = i % 3, c = Math.floor(i / 3);
            const hl = st === 0 ? true : st === 1 ? g === 0 : g > 0;
            return <g key={i} transform={`translate(${230 + g * 560 + (c % 3) * 150} ${330 + Math.floor(c / 3) * 130 + Math.sin(t * 0.1 + i) * 3})`} opacity={hl ? 1 : 0.25}><g transform="scale(0.13)"><TriTop side="pe" t={t + i} /></g><rect x={-60} y={-40} width={120} height={12} rx={4} fill={st === 0 ? PE_TRIM : groups[g][1]} {...O(2)} /></g>;
          })}
          {st > 0 && groups.map(([lab, c], g) => (st === 1 ? g === 0 : g > 0) && <g key={lab} transform={`translate(${380 + g * 560} 220) scale(${pop(t, 4 + (g - 1) * 14)})`}><rect x={-200} y={-46} width={400} height={92} rx={18} fill={c} {...O(6)} /><Txt x={0} y={18} s={44} c="#fff">{lab}</Txt></g>)}
        </Svg>
      </AbsoluteFill>
    );
  }
  const flip = m === "flip";
  const k = flip ? ease((t - 6) / 24) : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill={AEGEAN} />
        {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${(rnd(i) * W + t * 0.6) % W} ${rnd(i + 30) * H} q 14 -6 28 0`} stroke="#8cc8e4" strokeWidth={4} fill="none" />)}
        {/* Greek fleet on the left: a few ships */}
        {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${200 + (i % 2) * 260} ${380 + Math.floor(i / 2) * 170})`}><g transform="scale(0.2)"><TriTop t={t + i} /></g></g>)}
        {/* Persian fleet on the right: packed */}
        {Array.from({ length: 42 }).map((_, i) => {
          const x = 860 + (i % 7) * 150, y = 360 + Math.floor(i / 7) * 110, wreck = flip && rnd(i) < k * 0.8;
          return <g key={i} transform={`translate(${x + (wreck ? rnd(i + 2) * 30 : 0)} ${y + (wreck ? 40 * k : 0)}) rotate(${180 + (wreck ? (rnd(i + 4) - 0.5) * 120 * k : 0)})`} opacity={wreck ? 1 - k * 0.6 : 1}><g transform="scale(0.14)"><TriTop side="pe" t={t + i} broken={wreck ? 1 : 0} /></g></g>;
        })}
        <g transform="translate(330 250)"><rect x={-170} y={-60} width={340} height={120} rx={16} fill="#0b1426" {...O(6)} /><text x={0} y={30} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={84} fill="#f4f1e6">{flip ? "~370" : ng}</text></g>
        <g transform="translate(1340 250)"><rect x={-220} y={-60} width={440} height={120} rx={16} fill="#0b1426" {...O(6)} /><text x={0} y={30} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={84} fill={RED}>{flip ? "1,000+" : np >= 1000 ? "1,000+" : np}</text></g>
        {flip && <g transform={`translate(400 900) scale(${pop(t, d * 0.6)})`}><rect x={-260} y={-60} width={520} height={120} rx={16} fill="#3f9a4f" {...O(6)} /><Txt x={0} y={22} s={56} c="#fff">LOST: ~40</Txt></g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** the odds: three checks and a scale tipping toward the Persians */
const Odds9: Tpl = ({ t, d, w }) => {
  const items: [string, boolean][] = [["SAME SHIPS", true], ["FEWER SHIPS", false], ["CITY BURNED", false]];
  const tip = ease((t - d * 0.55) / 16) * 18;
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#f2ead8" />
        {items.map(([lab, ok], i) => (
          <g key={lab} transform={`translate(380 ${300 + i * 170}) scale(${pop(t, 4 + (i * d) / 4.5)})`}>
            <circle cx={-170} r={48} fill={ok ? "#3f9a4f" : RED} {...O(6)} />
            {ok ? <path d="M-192 0 L -176 16 L -150 -16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /> : <path d="M-190 -20 L -150 20 M-150 -20 L -190 20" stroke="#fff" strokeWidth={10} strokeLinecap="round" />}
            <Txt x={-100} y={18} s={52} a="start">{lab}</Txt>
          </g>
        ))}
        {/* balance scale */}
        <g transform="translate(1300 600)">
          <rect x={-14} y={-260} width={28} height={300} fill="#8a6a3a" {...O(5)} />
          <rect x={-120} y={40} width={240} height={30} rx={8} fill="#8a6a3a" {...O(5)} />
          <g transform={`rotate(${tip} 0 -260)`}>
            <rect x={-320} y={-270} width={640} height={20} rx={8} fill="#8a6a3a" {...O(5)} />
            {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 300} -250) rotate(${-tip})`}><line x1={0} y1={0} x2={0} y2={110} stroke={INK} strokeWidth={4} /><path d="M-100 110 L 100 110 Q 80 160 0 160 Q -80 160 -100 110 Z" fill="#e0b13a" {...O(5)} />
              {Array.from({ length: sd < 0 ? 2 : 6 }).map((_, i) => <g key={i} transform={`translate(${-60 + (i % 3) * 60} ${96 - Math.floor(i / 3) * 24}) scale(0.06)`}><TriTop side={sd < 0 ? "gr" : "pe"} oars={false} /></g>)}
              <T3 x={0} y={210} size={34}>{sd < 0 ? "GREEKS" : "PERSIANS"}</T3></g>)}
          </g>
        </g>
        <Actor a="worried" t={t} x={1740} y={1060} s={0.5} id="odds9" w={w} />
      </Svg>
    </AbsoluteFill>
  );
};

/** three cards: SILVER · RIDDLE · TRICK (mode one: card 1 comes forward) */
const Cards9: Tpl = ({ t, d, p, w }) => {
  const one = p.mode === "one";
  const labs = ["SILVER", "RIDDLE", "TRICK"];
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#1d2a3a" />
        {labs.map((lab, i) => {
          const at = one ? 0 : 6 + (i * (d - 20)) / 3;
          const flip = one ? 1 : ease((t - at) / 10);
          const focus = one && i === 0 ? ease(t / 20) : 0, fade = one && i > 0 ? 1 - ease(t / 14) : 1;
          return (
            <g key={lab} transform={`translate(${420 + i * 540 + focus * 540} ${560}) scale(${(1 + focus * 0.6) * (one ? 1 : Math.max(0.01, Math.abs(Math.cos((1 - flip) * Math.PI / 2))))}, ${1 + focus * 0.6})`} opacity={fade}>
              <rect x={-200} y={-260} width={400} height={520} rx={24} fill={flip > 0.5 ? "#f4f1e6" : "#3a4a62"} {...O(8)} />
              {flip > 0.5 && <g>
                <text x={0} y={-150} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={70} fill="#9aa4ad">{i + 1}</text>
                {i === 0 && <g transform="translate(0 20)">{Array.from({ length: 6 }).map((_, q) => <ellipse key={q} cx={-40 + (q % 3) * 40} cy={30 - Math.floor(q / 3) * 26} rx={36} ry={14} fill="#c9cfd5" {...O(4)} />)}</g>}
                {i === 1 && <g transform="translate(0 20)"><rect x={-110} y={-60} width={220} height={130} rx={10} fill="#e8d6a6" {...O(5)} /><T3 x={0} y={40} size={110} color={YEL}>?</T3></g>}
                {i === 2 && <g transform="translate(0 30)"><path d="M-110 30 Q -60 -40 0 -10 Q 60 20 110 -40" stroke="#5a3a2a" strokeWidth={10} fill="none" /><rect x={-40} y={-10} width={80} height={56} rx={6} fill="#e8d6a6" {...O(5)} /><path d="M-40 -10 L 0 20 L 40 -10" stroke={INK} strokeWidth={4} fill="none" /></g>}
                <Txt x={0} y={200} s={60}>{lab}</Txt>
              </g>}
            </g>
          );
        })}
        {!one && <Actor a="point" t={t} x={1780} y={1080} s={0.45} id="cards9" w={w} over={{ flip: true }} />}
      </Svg>
    </AbsoluteFill>
  );
};

/** the Laurium silver mine: miners, a vein of silver bursts out */
const Mine9: Tpl = ({ t }) => {
  const hit = t > 20;
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#2a2420" />
        <path d="M0 0 L 1920 0 L 1920 140 Q 1400 220 960 180 Q 500 150 0 240 Z" fill="#3a322a" />
        <path d="M0 1080 L 1920 1080 L 1920 900 Q 1400 860 960 880 Q 500 900 0 860 Z" fill="#3a322a" />
        {[300, 980, 1600].map((x) => <g key={x}><rect x={x - 12} y={180} width={24} height={700} fill="#6a4a2a" {...O(4)} /><circle cx={x + 40} cy={300} r={16} fill="#ffb03a" /><circle cx={x + 40} cy={300} r={60} fill="#ffb03a" opacity={0.15} /></g>)}
        {/* the rock face with a silver vein */}
        <path d="M1100 260 Q 1300 300 1420 480 Q 1480 640 1400 860 L 1920 860 L 1920 200 Z" fill="#4a423a" {...O(6)} />
        <path d="M1320 360 Q 1400 480 1380 600 Q 1420 700 1460 820" stroke="#d9dde0" strokeWidth={hit ? 26 : 10} fill="none" opacity={hit ? 1 : 0.5} />
        {hit && Array.from({ length: 14 }).map((_, i) => { const u = clamp01((t - 20) / 20); return <path key={i} d={`M${1380 + Math.cos(i) * u * 220} ${560 + Math.sin(i * 1.7) * u * 220} l 8 -18 l 8 18 l -8 18 Z`} fill="#f4f6f8" opacity={1 - u * 0.5} />; })}
        <Actor a="dig" t={t} x={1180} y={880} s={0.55} id="mine9" outfit="rower" over={{ face: hit ? FACES.amazed : FACES.confident }} />
        <Actor a="watch" t={t + 9} x={700} y={880} s={0.5} id="mine9b" outfit="rower" over={{ face: hit ? { eyes: "wide", brows: "up", mouth: "o", lookX: 1 } : FACES.happy }} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the agora: share the silver out (10 drachmas each) / "No. Build ships." and the vote */
const Coins9: Tpl = ({ t, d, p, w }) => {
  const no = p.mode === "no";
  const morph = no ? ease((t - d * 0.3) / 24) : 0;
  const vote = no ? ramp(t, d * 0.75, d * 0.85) : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <DaySky hz={700} />
        <rect x={0} y={700} width={W} height={380} fill="#d8c79a" />
        {/* columns of a stoa behind */}
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={120 + i * 210} y={300} width={40} height={400} fill="#f4f1e6" {...O(4)} />)}
        <rect x={80} y={260} width={1800} height={50} fill="#f4f1e6" {...O(5)} />
        {/* the pile of silver becomes a row of ships */}
        <g opacity={1 - morph}>{Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={960 + ((i % 6) - 2.5) * 46 + (Math.floor(i / 6) % 2) * 20} cy={740 - Math.floor(i / 6) * 26} rx={32} ry={12} fill="#c9cfd5" {...O(3)} />)}</g>
        {morph > 0 && Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${520 + i * 180} ${620}) scale(${0.16 * morph})`}><Trireme L={1000} t={t} water={false} /></g>)}
        {!no && <g transform="translate(960 470)"><rect x={-300} y={-60} width={600} height={120} rx={16} fill="#0b1426" {...O(6)} /><text x={0} y={30} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={70} fill={YEL}>10 DRACHMAS</text></g>}
        {no && <g transform={`translate(960 430) scale(${pop(t, 4)})`}><rect x={-240} y={-70} width={480} height={140} rx={16} fill={RED} {...O(8)} /><Txt x={0} y={32} s={96} c="#fff">NO.</Txt></g>}
        {no && morph > 0.6 && <T3 x={960} y={560} size={60} color={YEL}>200 WARSHIPS</T3>}
        {/* the crowd */}
        {Array.from({ length: 9 }).map((_, i) => (
          <Actor key={i} a={no ? "watch" : "cheer"} t={t + i * 7} x={120 + i * 200 + (i > 3 ? 120 : 0)} y={1060} s={0.32} id={`crowd${i}`} outfit="greek"
            over={no ? { pose: vote > 0 && i % 4 !== 3 ? { ...IDLE, armR: [140, -20] } : IDLE, face: FACES.happy, hat: { dx: 0, dy: 0, rot: 0 } } : { hat: { dx: 0, dy: 0, rot: 0 } }} />
        ))}
        {no && <Actor a="point" t={t} x={960} y={1000} s={0.5} id="them9a" outfit="greek" w={w} over={{ pose: { ...IDLE, armR: [140, -20] }, handR: "open", face: { eyes: "dot", brows: "angry", mouth: "teeth" } }} />}
      </Svg>
    </AbsoluteFill>
  );
};

/** Themistocles: portrait card with three tags */
const Them9: Tpl = ({ t, d, w }) => (
  <AbsoluteFill>
    <Svg>
      <rect width={W} height={H} fill="#e8d6a6" />
      <rect x={420} y={120} width={620} height={860} rx={20} fill="#f4f1e6" stroke="#8a6a3a" strokeWidth={14} />
      <Actor a="talk" t={t} x={730} y={940} s={0.95} id="them9" outfit="greek" w={w} over={{ face: { eyes: "half", brows: "one", mouth: "smirk", lookX: 0.6 } }} />
      {["AMBITIOUS", "CLEVER", "PERSUASIVE"].map((lab, i) => <g key={lab} transform={`translate(1420 ${330 + i * 170}) rotate(${-3 + i * 2}) scale(${pop(t, 8 + (i * d) / 4)})`}><rect x={-230} y={-56} width={460} height={112} rx={18} fill={[YEL, "#9fd3ee", "#f4b8a8"][i]} {...O(6)} /><Txt x={0} y={20} s={56}>{lab}</Txt></g>)}
    </Svg>
  </AbsoluteFill>
);

/** maps: Aegina / the empire / Marathon / the invasion */
const Map9: Tpl = ({ t, d, p }) => {
  const m = p.mode ?? "aegina";
  if (m === "empire") return <AbsoluteFill><Svg><EmpireMap k={ease(t / Math.max(30, d * 0.6))} /></Svg></AbsoluteFill>;
  const k = ease(t / Math.max(30, d * 0.8));
  return (
    <AbsoluteFill>
      <Svg>
        <AegeanMap t={t} />
        <Place n="ATHENS" below />
        {m === "aegina" && <g><Place n="AEGINA" label="AEGINA" below o={ramp(t, 4, 10)} /><path d={`M800 640 Q ${900 + k * 300} 560 ${1000 + k * 520} 520`} stroke={YEL} strokeWidth={10} fill="none" strokeDasharray="20 14" opacity={ramp(t, d * 0.5, d * 0.6)} /><T3 x={1580} y={480} size={60} color={YEL} o={ramp(t, d * 0.7, d * 0.8)}>PERSIA →</T3></g>}
        {m === "marathon" && <g><Place n="MARATHON" o={ramp(t, 2, 8)} />{Array.from({ length: 6 }).map((_, i) => { const u = k < 0.5 ? k * 2 : 2 - k * 2; return <g key={i} transform={`translate(${900 + u * -60 + (i % 3) * 40} ${560 + Math.floor(i / 3) * 40}) rotate(180) scale(0.05)`}><TriTop side="pe" oars={false} /></g>; })}{k > 0.5 && <path d="M880 560 Q 1100 480 1300 440" stroke={RED} strokeWidth={10} fill="none" strokeDasharray="20 12" />}</g>}
        {m === "invade" && <g>
          <path d={`M1560 560 Q 1420 300 1340 170 Q 1200 130 1050 220 Q 900 300 720 400`} stroke={RED} strokeWidth={16} fill="none" strokeDasharray={`${k * 2000} 3000`} />
          {Array.from({ length: 10 }).map((_, i) => { const u = clamp01(k - i * 0.04); const x = 1300 - u * 520 + (i % 2) * 30, y = 260 + u * 160 + (i % 3) * 30; return <g key={i} transform={`translate(${x} ${y}) rotate(160) scale(0.045)`} opacity={u > 0 ? 1 : 0}><TriTop side="pe" oars={false} /></g>; })}
          <Place n="HELLESPONT" o={ramp(t, 4, 10)} size={32} />
        </g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** Xerxes on his throne, the army behind */
const Xerxes9: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <rect width={W} height={H} fill="#e8c88a" />
      <rect x={0} y={760} width={W} height={320} fill="#c9a86a" />
      {/* rows of spears and soldiers far behind */}
      {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 30 }).map((__, i) => <g key={`${r}-${i}`} transform={`translate(${(i * 70 + r * 35 + t * (r + 1) * 0.4) % 2000 - 40} ${520 + r * 50})`} opacity={0.55 + r * 0.12}><line x1={0} y1={-90} x2={0} y2={20} stroke="#6a4a2a" strokeWidth={4} /><circle cy={-10} r={12} fill="#8a6a4a" /><rect x={-10} y={0} width={20} height={34} fill="#7a5a8a" /></g>))}
      {/* the throne */}
      <rect x={760} y={480} width={400} height={480} rx={16} fill="#e0b13a" {...O(8)} />
      <rect x={720} y={760} width={480} height={80} rx={10} fill="#c9962a" {...O(6)} />
      <Actor a="talk" t={t} x={960} y={1000} s={0.75} id="xerxes9" outfit="king" w={w} over={{ face: { eyes: "half", brows: "angry", mouth: "smirk" }, pose: { ...IDLE, armL: [40, -40], armR: [40, -40] } }} />
    </Svg>
  </AbsoluteFill>
);

/** counting the Persian fleet: Herodotus' 1,207 / modern estimates */
const Count9: Tpl = ({ t, d, p, w }) => {
  const modern = p.mode === "modern";
  const n = Math.round(ease((t - 4) / Math.max(30, d * 0.7)) * 1207);
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#f2ead8" />
        {!modern && <g>
          <g transform="translate(560 520)"><rect x={-260} y={-320} width={520} height={640} rx={14} fill="#e8d6a6" {...O(7)} /><Txt x={0} y={-220} s={46}>HERODOTUS</Txt><Txt x={0} y={-170} s={30} c="#6a4a2a">HISTORIES, BOOK 7</Txt>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-200} y={-120 + i * 50} width={400 - (i % 3) * 60} height={14} rx={6} fill="#c9b98a" />)}</g>
          <g transform="translate(1320 470)"><rect x={-330} y={-100} width={660} height={200} rx={20} fill="#0b1426" {...O(6)} /><text x={0} y={46} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={150} fill={RED}>{n.toLocaleString("en-US")}</text></g>
          <Actor a="shock" t={Math.max(0, t - d * 0.6)} x={1320} y={1060} s={0.45} id="count9" w={w} />
        </g>}
        {modern && <g>
          {[["HERODOTUS", 1207, "#c98a8a"], ["MODERN ESTIMATE", 700, RED], ["GREEKS", 370, "#2f6fb0"]].map(([lab, v, c], i) => {
            const k = ease((t - 4 - i * 10) / 16);
            return <g key={lab as string} transform={`translate(260 ${300 + i * 210})`}>
              <rect x={0} y={-50} width={((v as number) / 1207) * 1200 * k} height={100} rx={10} fill={c as string} {...O(5)} />
              <Txt x={0} y={-66} s={40} a="start">{lab as string}</Txt>
              <Txt x={((v as number) / 1207) * 1200 * k + 24} y={20} s={50} a="start">{i === 1 ? "600–800?" : (v as number).toLocaleString("en-US")}</Txt>
            </g>;
          })}
        </g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** the trireme: title / x-ray (3 levels, 35 m, 170) / sail then oars / the bronze ram */
const Tri9: Tpl = ({ t, d, p, w }) => {
  const m = p.mode ?? "title";
  const hz = 660;
  if (m === "ram") {
    return (
      <AbsoluteFill>
        <Svg>
          <DaySky hz={hz} />
          <OpenSea t={t} y={hz} />
          <g transform={`translate(${-1700 + Math.sin(t * 0.05) * 10} ${hz + 40}) scale(2.6)`}><Trireme L={1000} t={t} /></g>
          <circle cx={920} cy={hz + 24} r={60 + Math.sin(t * 0.3) * 8} fill="none" stroke={YEL} strokeWidth={10} opacity={ramp(t, 8, 14)} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${860 + i * 30} ${hz - 40 - i * 20} l 14 -24`} stroke="#fff" strokeWidth={6} opacity={0.5 + 0.5 * Math.sin(t * 0.4 + i)} />)}
        </Svg>
      </AbsoluteFill>
    );
  }
  const xr = m === "xray" ? ramp(t, 4, 14) : 0;
  const sailK = m === "sail" ? 1 - ease((t - d * 0.45) / 16) : m === "title" ? 1 : 0;
  const oarsK = m === "sail" ? ramp(t, d * 0.55, d * 0.7) : 1;
  return (
    <AbsoluteFill>
      <Svg>
        <DaySky hz={hz} />
        <OpenSea t={t} y={hz} />
        <g transform={`translate(${260 - (m === "title" ? t * 0.6 : 0)} ${hz + 10})`}><Trireme L={1400} t={t} sail={sailK} xray={xr} oars={oarsK} /></g>
        {m === "xray" && <g>
          {(() => { const lk = ease((t - d * 0.3) / 20); return <g><line x1={260} y1={300} x2={260 + 1414 * lk} y2={300} stroke={YEL} strokeWidth={10} /><line x1={260} y1={270} x2={260} y2={330} stroke={YEL} strokeWidth={10} />{lk > 0.98 && <line x1={1674} y1={270} x2={1674} y2={330} stroke={YEL} strokeWidth={10} />}<T3 x={960} y={260} size={70} color={YEL} s={pop(t, d * 0.3 + 18)}>≈ 35 m</T3></g>; })()}
          <g transform={`translate(1640 160) scale(${pop(t, d * 0.65)})`}><rect x={-200} y={-60} width={400} height={120} rx={16} fill="#0b1426" {...O(6)} /><text x={0} y={30} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={70} fill={YEL}>~170</text></g>
        </g>}
        {m === "xray" && <Actor a="point" t={t} x={1800} y={1080} s={0.4} id="tri9" w={w} over={{ flip: true }} />}
      </Svg>
    </AbsoluteFill>
  );
};

/** ramming: top view; one ship rams another / the faster one turns and hits */
const Ram9: Tpl = ({ t, d, p }) => {
  const turn = p.mode === "turn";
  const k = ease((t - 4) / Math.max(30, d * 0.6));
  const hit = k > 0.95;
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill={AEGEAN} />
        {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(rnd(i) * W + t * 0.6) % W} ${rnd(i + 30) * H} q 14 -6 28 0`} stroke="#8cc8e4" strokeWidth={4} fill="none" />)}
        {/* the target, broadside */}
        <g transform={`translate(1150 ${560 + (hit ? Math.min(20, (t - d * 0.6) * 0.6) : 0)}) rotate(${turn ? 90 - k * 30 : 90 + (hit ? 6 : 0)}) scale(0.45)`}><TriTop side="pe" t={t} broken={hit ? 1 : 0} /></g>
        {/* the attacker */}
        {(() => {
          const a = turn ? -40 + k * 40 : 0;
          const x = turn ? 360 + k * 600 : 200 + k * 680, y = turn ? 820 - k * 260 : 560;
          return <g transform={`translate(${x} ${y}) rotate(${a}) scale(0.45)`}><TriTop t={t * 2} /></g>;
        })()}
        {hit && <g>{Array.from({ length: 10 }).map((_, i) => { const u = clamp01((t - d * 0.6) / 20); return <rect key={i} x={1120 + Math.cos(i * 0.7) * u * 200} y={560 + Math.sin(i * 1.3) * u * 160} width={24} height={8} fill="#8a6a3a" transform={`rotate(${i * 40} ${1120 + Math.cos(i * 0.7) * u * 200} ${560 + Math.sin(i * 1.3) * u * 160})`} />; })}</g>}
        {turn && ["SPEED", "ORDER", "ROOM TO TURN"].map((lab, i) => <g key={lab} transform={`translate(${380 + i * 560} 300) scale(${pop(t, 6 + i * 14)})`}><rect x={-220} y={-50} width={440} height={100} rx={18} fill="#f4f1e6" {...O(6)} /><Txt x={0} y={18} s={48}>{lab}</Txt></g>)}
      </Svg>
    </AbsoluteFill>
  );
};

/** the rowers: free men (cut-away, three levels pulling together) / the flute player keeping time */
const Rowers9: Tpl = ({ t, d, p, w }) => {
  const flute = p.mode === "flute";
  const beat = Math.sin(t * 0.35);
  if (!flute) {
    // free men, many of them the poorest citizens: they walk from the poor quarter, along the quay and up the plank onto the trireme
    return (
      <AbsoluteFill>
        <Svg>
          <DaySky hz={640} />
          {/* the poor quarter on the hill: small mud-brick houses */}
          <path d="M1100 640 Q 1400 420 1920 380 L 1920 640 Z" fill="#c9b98a" {...O(5)} />
          {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${1260 + (i % 5) * 130} ${560 - Math.floor(i / 5) * 90 - (i % 5) * 18})`}><rect x={-44} y={-60} width={88} height={60} fill={["#b8a07a", "#a8906a", "#c9b08a"][i % 3]} {...O(4)} /><rect x={-12} y={-34} width={24} height={34} fill="#5a4a3a" /><path d="M-52 -60 L 52 -60" stroke="#8a6a4a" strokeWidth={10} /></g>)}
          <g transform={`translate(1580 300) scale(${pop(t, 8)})`}><rect x={-250} y={-46} width={500} height={92} rx={16} fill="#f4f1e6" {...O(6)} /><Txt x={0} y={18} s={44}>THE POOREST CITIZENS</Txt></g>
          <rect x={0} y={640} width={W} height={440} fill={AEGEAN} />
          <rect x={1040} y={720} width={880} height={360} fill="#a8aaa4" {...O(6)} />
          <rect x={1040} y={720} width={880} height={16} fill="#c9cbc4" />
          <g transform="translate(60 760)"><Trireme L={1000} t={0} oars={0} water={false} /></g>
          <path d="M960 708 L 1060 728" stroke="#8a6a3a" strokeWidth={14} />
          {/* the rowers walking down from the houses, along the quay, up the plank */}
          {Array.from({ length: 7 }).map((_, i) => {
            const u = ((t * 0.9 + i * 60) % 420) / 420;
            const x = 1860 - u * 900, y = u < 0.9 ? 722 : 722 - (u - 0.9) * 140;
            return <Actor key={i} a="talk" t={t + i * 5} x={x} y={y} s={0.36} id={`brd${i}`} outfit="rower" w={w} over={{ flip: true, face: { eyes: "dot", brows: "none", mouth: "smile", lookX: -1 }, pose: { ...IDLE, armR: [30 + Math.sin(t * 0.3 + i) * 20, 10], armL: [-30 - Math.sin(t * 0.3 + i) * 20, 10] } }} />;
          })}
          <g transform={`translate(440 540) scale(${pop(t, d * 0.5)})`}><rect x={-200} y={-46} width={400} height={92} rx={16} fill={YEL} {...O(6)} /><Txt x={0} y={18} s={48}>NOT SLAVES</Txt></g>
        </Svg>
      </AbsoluteFill>
    );
  }
  // the cross-section of a trireme: three levels of rowers per side, every oar moving on the same beat; the flute player keeps time on deck
  const cx = 960, wl = 780;
  const seats: [number, number, number, number][] = [[520, 470, 380, 476], [610, 600, 455, 612], [680, 712, 548, 740]]; // rower x,y + oar port x,y (left side)
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#bcd9ea" />
        <rect x={0} y={wl} width={W} height={H - wl} fill={AEGEAN} />
        {/* oars first (behind the hull), both sides, all on the beat */}
        {[-1, 1].map((sd) => seats.map(([rx, ry, px, py], i) => {
          const hx = sd < 0 ? rx - 30 : 2 * cx - rx + 30, hy = ry - 30, ox = sd < 0 ? px : 2 * cx - px;
          const ang = Math.atan2(py - hy, ox - hx) + sd * beat * 0.16;
          const L = 520;
          return <line key={`${sd}${i}`} x1={hx} y1={hy} x2={ox + Math.cos(ang) * L} y2={py + Math.sin(ang) * L} stroke="#a8784a" strokeWidth={14} strokeLinecap="round" />;
        }))}
        {/* hull section with outriggers and the deck */}
        <path d={`M400 420 L 1520 420 L 1520 470 Q 1500 760 1220 880 Q 960 960 700 880 Q 420 760 400 470 Z`} fill="#3a322a" {...O(8)} />
        <path d={`M430 440 L 1490 440 Q 1470 740 1210 850 Q 960 930 710 850 Q 450 740 430 440 Z`} fill="#e8d6a6" />
        {[-1, 1].map((sd) => <rect key={sd} x={sd < 0 ? 340 : 1500} y={448} width={80} height={44} fill="#5a4a3a" {...O(5)} />)}
        <rect x={380} y={404} width={1160} height={26} fill="#8a6a3a" {...O(5)} />
        {/* the rowers, three per side, facing the stern */}
        {[-1, 1].map((sd) => seats.map(([rx, ry], i) => (
          <Actor key={`r${sd}${i}`} a="talk" t={t} x={sd < 0 ? rx : 2 * cx - rx} y={ry + 40} s={0.3} id={`cs${sd}${i}`} outfit="rower"
            over={{ flip: sd > 0, pose: { ...IDLE, hipY: -96, legL: [-80, -6], legR: [-74, -10], armL: [80 + beat * 25, 20], armR: [80 + beat * 25, 20], lean: beat * 10 }, shadow: false, feet: "fwd", face: { eyes: "dot", brows: "angry", mouth: "flat" } }} />
        )))}
        <T3 x={300} y={330} size={34} o={ramp(t, 6, 12)}>TOP</T3><T3 x={300} y={600} size={34} o={ramp(t, 10, 16)}>MIDDLE</T3><T3 x={360} y={760} size={34} o={ramp(t, 14, 20)}>BOTTOM</T3>
        <rect x={0} y={wl} width={W} height={H - wl} fill={AEGEAN} opacity={0.55} />
        {/* the flute player on deck */}
        <Actor a="talk" t={t} x={cx} y={404} s={0.42} id="flute9" outfit="greek" over={{ pose: { ...IDLE, armL: [50, 70], armR: [50, 70] }, face: { eyes: "closed", brows: "up", mouth: "o" }, blink: true }} />
        <path d={`M${cx - 6} 262 L ${cx - 40} 340 M${cx + 10} 262 L ${cx + 44} 340`} stroke="#c9a23a" strokeWidth={8} strokeLinecap="round" />
        {[0, 1, 2].map((i) => { const u = ((t * 0.35 + i * 6) % 18) / 18; return <circle key={i} cx={cx} cy={230} r={110 + u * 240} fill="none" stroke={YEL} strokeWidth={6} opacity={(1 - u) * 0.8} />; })}
        <g transform="translate(1680 200)"><rect x={-170} y={-56} width={340} height={112} rx={18} fill="#0b1426" {...O(6)} /><text x={0} y={22} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill={YEL}>{beat > 0 ? "PULL" : "· · ·"}</text></g>
      </Svg>
    </AbsoluteFill>
  );
};

export const TEMPLATES9: Record<string, Tpl> = {
  fleets9: Fleets9, odds9: Odds9, cards9: Cards9, mine9: Mine9, coins9: Coins9, them9: Them9, map9: Map9, xerxes9: Xerxes9, count9: Count9,
  tri9: Tri9, ram9: Ram9, rowers9: Rowers9,
};
export const _u9 = [POSES];
