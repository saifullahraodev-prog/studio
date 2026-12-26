// GRAMPSAKE branding + look proofs: profile picture (800x800), banner (2560x1440, all-device safe box 1546x423 centred),
// watermark (150x150), cast sheet (1920x1080) and one sample Short frame (1080x1920).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Ink, inkStand } from "../stick/ink";
import { Rifle } from "../stick/doss-kit";
import { FRIEND, fontFamily, Glow, GRANDMA, GRANDPA, KID, NameTag, OFFICER, OldHelmet, PocketWatch, Say, SH, SOLDIER } from "./kit";

const NightSky: React.FC<{ w: number; h: number; id: string; moon?: [number, number]; stars?: number }> = ({ w, h, id, moon, stars = 60 }) => <g>
  <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SH.night0} /><stop offset="0.65" stopColor={SH.night1} /><stop offset="1" stopColor={SH.night2} /></linearGradient>
    <radialGradient id={`${id}mn`}><stop offset="0" stopColor={SH.moon} stopOpacity={0.55} /><stop offset="1" stopColor={SH.moon} stopOpacity={0} /></radialGradient></defs>
  <rect width={w} height={h} fill={`url(#${id}sk)`} />
  {Array.from({ length: stars }).map((_, i) => <circle key={i} cx={(i * 7919) % w} cy={(i * 3571) % (h * 0.6)} r={1.2 + (i % 3) * 0.8} fill="#fff" opacity={0.25 + (i % 4) * 0.12} />)}
  {moon && <><circle cx={moon[0]} cy={moon[1]} r={260} fill={`url(#${id}mn)`} /><circle cx={moon[0]} cy={moon[1]} r={62} fill={SH.moon} /><circle cx={moon[0] + 18} cy={moon[1] - 10} r={12} fill="#CBD3E2" /><circle cx={moon[0] - 20} cy={moon[1] + 18} r={8} fill="#CBD3E2" /></>}
</g>;

const Word: React.FC<{ x: number; y: number; size: number; o?: number }> = ({ x, y, size, o = 1 }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" letterSpacing={size * 0.16} opacity={o}
    stroke={SH.night0} strokeWidth={size * 0.12} strokeLinejoin="round" paintOrder="stroke fill">
    <tspan fill="#FFFFFF">GRAMP</tspan><tspan fill={SH.amber}>SAKE</tspan></text>;

// the round icon: the kid looking up at grandpa's glowing pocket watch (YouTube crops to a circle)
const Icon: React.FC<{ s: number; ring?: boolean }> = ({ s, ring = true }) => {
  return <svg width={s} height={s} viewBox="0 0 800 800">
    <defs><clipPath id="icc"><circle cx={400} cy={400} r={400} /></clipPath>
      <radialGradient id="icbg" cx="0.5" cy="0.42" r="0.7"><stop offset="0" stopColor={SH.night2} /><stop offset="1" stopColor={SH.night0} /></radialGradient></defs>
    <g clipPath="url(#icc)">
      <rect width={800} height={800} fill="url(#icbg)" />
      {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={(i * 7919) % 800} cy={(i * 3571) % 420} r={2 + (i % 3)} fill="#fff" opacity={0.35} />)}
      <g transform="translate(595 612)"><Glow id="ic" r={300} /></g>
      <Ink id="ick" x={230} y={1365} s={2.9} t={12} kit={KID} pose={{ ...inkStand(12, 0, { lean: -3 }), tR: [116, -318] }} face="curious" look={[6, 4]} gripR="pinch" shadow={false}
        hold={<PocketWatch s={0.62} t={40} />} />
    </g>
    {ring && <circle cx={400} cy={400} r={392} fill="none" stroke={SH.amber} strokeWidth={14} />}
  </svg>; };

const Banner: React.FC = () => { const W = 2560, H = 1440, sx = (W - 1546) / 2, sy = (H - 423) / 2, gy = sy + 400, cx = sx + 773;
  return <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <defs><linearGradient id="bngr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2A2230" /><stop offset="0.45" stopColor="#252536" /><stop offset="0.62" stopColor="#1E3054" /><stop offset="1" stopColor="#22385E" /></linearGradient></defs>
    <NightSky w={W} h={H} id="bn" moon={[sx + 1500, sy - 90]} stars={140} />
    <rect x={0} y={gy} width={W} height={H - gy} fill="url(#bngr)" /><path d={`M0 ${gy} H${W}`} stroke="#3A3A52" strokeWidth={5} />
    {/* right: the memory, cold and faded */}
    <g opacity={0.55}>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${sx + 1140 + i * 230} ${gy + 2} l34 -62 M${sx + 1174 + i * 230} ${gy + 2} l-34 -62`} stroke="#3A5482" strokeWidth={7} strokeLinecap="round" />)}
      <Ink id="bns" x={sx + 1300} y={gy} s={0.85} t={30} kit={SOLDIER} pose={{ ...inkStand(30, 1, { lean: 6 }), tR: [52, -168], tL: [30, -150] }} face="grim" gripR="fist" gripL="fist" shadow={false}
        hold={<g transform="rotate(-62)"><Rifle s={0.9} /></g>} />
      <Ink id="bnf" x={sx + 1450} y={gy} s={0.82} t={44} flip kit={FRIEND} pose={inkStand(44, 2, { armR: [30, 40] })} face="worried" shadow={false} />
    </g>
    <NameTag x={sx + 1300} y={gy - 372} label="SOLDIER" o={0.75} /><NameTag x={sx + 1450} y={gy - 360} label="FRIEND" o={0.75} />
    {/* left: the present, warm lamp */}
    <g transform={`translate(${sx + 40} ${gy - 280})`}><Glow id="bnl" r={380} c={SH.lamp} o={0.5} /></g>
    <path d={`M${sx + 40} ${gy} V${gy - 250} M${sx - 4} ${gy - 250} H${sx + 84} L${sx + 62} ${gy - 312} H${sx + 18} Z`} stroke={SH.ink} strokeWidth={6} fill="#E8C88A" strokeLinejoin="round" />
    <Ink id="bng" x={sx + 170} y={gy} s={0.85} t={8} kit={GRANDPA} pose={{ ...inkStand(8, 0, { lean: 7 }), tR: [66, -140] }} face="sad" look={[4, 2]} gripR="open" />
    <Ink id="bnk" x={sx + 300} y={gy} s={0.62} t={20} flip kit={KID} pose={{ ...inkStand(20, 1), tR: [62, -250] }} face="curious" look={[-4, 3]} gripR="pinch" hold={<PocketWatch s={0.75} t={20} />} />
    <g transform={`translate(${sx + 262} ${gy - 120})`}><Glow id="bnw" r={110} /></g>
    <NameTag x={sx + 170} y={gy - 372} label="GRANDPA" /><NameTag x={sx + 300} y={gy - 278} label="KID" />
    {/* title in the middle of the safe box */}
    <Word x={cx + 20} y={sy + 196} size={110} />
    <text x={cx} y={sy + 272} fontFamily={fontFamily} fontWeight={700} fontSize={38} fill="#DDE5F2" textAnchor="middle" letterSpacing={4}>OLD THINGS. THE STORIES THEY KEEP.</text>
    <text x={cx} y={sy + 330} fontFamily={fontFamily} fontWeight={600} fontSize={30} fill={SH.amber} textAnchor="middle" letterSpacing={3}>NEW SHORT EVERY DAY</text>
  </svg>; };

export const GrampsakeBrand: React.FC<{ v: "icon" | "banner" | "mark" | "bannerSafe" }> = ({ v }) => {
  if (v === "icon") return <AbsoluteFill style={{ background: SH.night0 }}><Icon s={800} ring={false} /></AbsoluteFill>;
  if (v === "mark") return <AbsoluteFill><Icon s={150} /></AbsoluteFill>;
  return <AbsoluteFill style={{ background: SH.night0 }}><Banner />
    {v === "bannerSafe" && <svg width={2560} height={1440} style={{ position: "absolute", inset: 0 }}>
      <rect x={507} y={508.5} width={1546} height={423} fill="none" stroke="#5FE0C8" strokeWidth={6} strokeDasharray="20 14" />
      <text x={520} y={495} fontFamily={fontFamily} fontWeight={700} fontSize={36} fill="#5FE0C8">PHONE + EVERY DEVICE SEES ONLY THIS BOX</text></svg>}
  </AbsoluteFill>;
};

// cast sheet: the character bible, drawn
const CAST: [string, string, typeof GRANDPA, number, any, any][] = [
  ["GRANDPA", "cardigan, glasses, white hair", GRANDPA, 1, "calm", { lean: 6 }],
  ["KID", "striped jumper, 0.72 size", KID, 0.72, "curious", {}],
  ["GRANDMA", "cardigan, skirt", GRANDMA, 0.96, "happy", {}],
  ["SOLDIER", "young grandpa, helmet", SOLDIER, 1, "determined", {}],
  ["FRIEND", "the one who stays", FRIEND, 1, "worried", {}],
  ["ENEMY OFFICER", "long coat, peaked cap", OFFICER, 1.04, "angry", {}],
];
export const GrampsakeCast: React.FC = () => <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1920 1080">
  <NightSky w={1920} h={1080} id="cs" moon={[1720, 150]} />
  <rect x={0} y={800} width={1920} height={280} fill="#1E2C48" /><path d="M0 800 H1920" stroke="#33466E" strokeWidth={6} />
  <Word x={960} y={120} size={84} />
  <text x={960} y={175} fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#C8D2E4" textAnchor="middle" letterSpacing={3}>CAST SHEET v1.0 (Ink rig v17)</text>
  {CAST.map(([n, d, k, s, e, p], i) => { const x = 180 + i * 312; return <g key={n}>
    <Ink id={`cs${i}`} x={x} y={800} s={s * 1.1} t={i * 13} kit={k} pose={inkStand(i * 13, i, p)} face={e} />
    <NameTag x={x} y={800 - 470 * s} label={n} />
    <text x={x} y={860} fontFamily={fontFamily} fontWeight={600} fontSize={22} fill="#C8D2E4" textAnchor="middle">{d}</text></g>; })}
  <g transform="translate(1560 880)"><g transform="translate(0 120)"><Glow id="csw" r={110} /></g><PocketWatch s={1.3} t={30} /></g>
  <g transform="translate(1780 1010)"><OldHelmet s={0.9} /></g>
  <text x={1670} y={1066} fontFamily={fontFamily} fontWeight={600} fontSize={20} fill={SH.amber} textAnchor="middle">hero objects glow amber</text>
</svg></AbsoluteFill>;

// one sample Short frame (the hook): kid holds grandpa's watch at night by the window
export const GrampsakeFrame: React.FC = () => { const G = 1640;
  return <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#1A2238" />
    <rect x={560} y={330} width={420} height={560} fill="#0E1A30" stroke="#3A3040" strokeWidth={18} />
    <svg x={560} y={330} width={420} height={560} viewBox="0 0 420 560"><NightSky w={420} h={560} id="fw" moon={[290, 150]} stars={20} /></svg>
    <path d="M770 330 V890 M560 610 H980" stroke="#3A3040" strokeWidth={12} />
    <path d="M300 0 V300" stroke={SH.ink} strokeWidth={5} /><path d="M260 300 H340 L322 340 H278 Z" fill="#3A3530" stroke={SH.ink} strokeWidth={4} />
    <g transform="translate(300 360)"><Glow id="fl" r={520} c={SH.lamp} o={0.55} /></g>
    <rect x={0} y={G} width={1080} height={420} fill="#2A2230" /><path d={`M0 ${G} H1080`} stroke="#3E3246" strokeWidth={8} />
    <rect x={620} y={G - 210} width={360} height={24} fill="#5A3E2C" stroke={SH.ink} strokeWidth={5} /><path d={`M650 ${G - 186} V${G} M950 ${G - 186} V${G}`} stroke={SH.ink} strokeWidth={10} />
    <Ink id="fg" x={790} y={G} s={1.95} t={10} flip kit={GRANDPA} pose={{ ...inkStand(10, 0, { lean: 8 }), tR: [40, -110] }} face="sad" look={[-4, 2]} gripR="rest" />
    <Ink id="fk" x={320} y={G} s={1.4} t={26} kit={KID} pose={{ ...inkStand(26, 1), tR: [74, -262] }} face="curious" look={[5, 2]} gripR="pinch"
      hold={<PocketWatch s={0.95} t={26} swing={62} />} />
    <g transform={`translate(440 ${G - 220})`}><Glow id="fwg" r={170} /></g>
    <NameTag x={790} y={G - 870} label="GRANDPA" /><NameTag x={320} y={G - 630} label="KID" />
    <Say x={540} y={560} lines={["GRANDPA...", "WHAT IS THIS?"]} />
  </svg></AbsoluteFill>; };
