// Look test for the dressed Ink stickman: four Short #27 moments rebuilt brighter, closer and deeper (playbook 2f).
// Recipe for every scene: far (hazy, blurred) -> middle landmark -> heroes, about 40% of the frame height -> a blurred object right at the lens.
// Clear band for captions: y 300-560. Red only on the noise meter and the BOOM.
import React from "react";
import { AbsoluteFill } from "remotion";
import { shadeOf } from "./char";
import { Burst } from "./graham";
import { Ink, InkHand, INKC, inkStand } from "./ink";
import { BOSS, FARMER, GRANNY, LAB_ENGINEER, NAKATSU_BIRDS, NAKATSU_WORK } from "./ink-cast";
import { Cat, Gauge, House, Kingfisher, NoiseMeter, NoseModel500, TeaCup, Train } from "./kingfisher-kit";

const ink = INKC.ink, sn = Math.sin;
const Defs: React.FC = () => <defs>
  {[["b2", 2.2], ["b5", 5], ["b10", 10], ["b18", 18]].map(([n, v]) => <filter key={n} id={n as string} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={v as number} /></filter>)}
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E9BEA" /><stop offset="0.6" stopColor="#A5DDFB" /><stop offset="1" stopColor="#F2FBFF" /></linearGradient>
  <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FE0F2" /><stop offset="0.35" stopColor="#38B3DC" /><stop offset="1" stopColor="#1478B4" /></linearGradient>
  <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A6E05C" /><stop offset="1" stopColor="#4FA83A" /></linearGradient>
  <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3D2" /><stop offset="1" stopColor="#F3D9A6" /></linearGradient>
  <radialGradient id="sun"><stop offset="0" stopColor="#FFFBE0" stopOpacity={0.95} /><stop offset="0.35" stopColor="#FFF0B0" stopOpacity={0.5} /><stop offset="1" stopColor="#FFF0B0" stopOpacity={0} /></radialGradient>
  <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6CC" stopOpacity={0.5} /><stop offset="1" stopColor="#FFF6CC" stopOpacity={0} /></linearGradient>
</defs>;
const Cloud: React.FC<{ x: number; y: number; k: number; o?: number }> = ({ x, y, k, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}><path d="M-130 30 Q -150 -10 -100 -20 Q -90 -70 -30 -60 Q 0 -100 50 -66 Q 100 -76 108 -26 Q 150 -16 132 30 Z" fill="#fff" /><path d="M-130 30 Q -10 10 132 30 Q 120 40 0 40 Q -120 42 -130 30 Z" fill="#CFE8F6" /></g>;
const Sky: React.FC<{ sun?: [number, number] }> = ({ sun = [900, 180] }) => <g><rect width={1080} height={1920} fill="url(#sky)" /><Cloud x={210} y={230} k={1.15} /><Cloud x={760} y={420} k={0.75} o={0.9} /><circle cx={sun[0]} cy={sun[1]} r={620} fill="url(#sun)" /></g>;
const Hills: React.FC<{ y: number }> = ({ y }) => <g>
  <path d={`M0 ${y} V${y - 200} L170 ${y - 390} L330 ${y - 230} L560 ${y - 470} L790 ${y - 220} L930 ${y - 330} L1080 ${y - 210} V${y} Z`} fill="#9CCBE8" /><path d={`M560 ${y - 470} L486 ${y - 392} L530 ${y - 402} L560 ${y - 372} L600 ${y - 410} L636 ${y - 398} Z M170 ${y - 390} L128 ${y - 343} L166 ${y - 352} L208 ${y - 352} Z`} fill="#fff" opacity={0.9} />
  <path d={`M0 ${y} V${y - 120} Q 180 ${y - 240} 400 ${y - 130} T 800 ${y - 150} T 1080 ${y - 120} V${y} Z`} fill="#7CC98E" /></g>;
const Tree: React.FC<{ x: number; y: number; k: number; c?: string }> = ({ x, y, k, c = "#4FAE4A" }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-9 0 L-6 -90 H6 L10 0 Z" fill="#8A5E3A" stroke={ink} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-80 -90 Q -110 -150 -56 -180 Q -40 -250 20 -234 Q 82 -232 80 -170 Q 116 -120 70 -88 Q 0 -60 -80 -90 Z" fill={c} stroke={ink} strokeWidth={5} /><path d="M-58 -168 Q -36 -222 14 -218" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><path d="M-70 -98 Q 0 -72 72 -98 Q 60 -128 0 -118 Q -50 -114 -70 -98 Z" fill={ink} opacity={0.13} /></g>;
const Tufts: React.FC<{ y: number; n?: number; s?: number; c?: string }> = ({ y, n = 9, s = 1, c = "#3F9132" }) => <g fill="none" stroke={c} strokeWidth={6 * s} strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const x = 40 + (i * 1080) / n + (i % 3) * 26, yy = y + (i % 4) * 34 * s; return <path key={i} d={`M${x} ${yy} q ${-6 * s} ${-16 * s} ${-14 * s} ${-26 * s} M${x + 8 * s} ${yy} q 0 ${-20 * s} 2 ${-34 * s} M${x + 16 * s} ${yy} q ${6 * s} ${-14 * s} ${14 * s} ${-24 * s}`} />; })}</g>;
// objects right at the lens: big and soft
const LensLeaves: React.FC<{ x: number; y: number; k: number; r?: number; c?: string }> = ({ x, y, k, r = 0, c = "#3E9A3A" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} filter="url(#b10)">{[-64, -36, -8, 20, 48].map((a, i) => <path key={a} transform={`rotate(${a})`} d="M0 0 Q -46 -110 0 -240 Q 46 -110 0 0 Z" fill={i % 2 ? c : shadeOf(c, 1.18)} />)}</g>;
const LensFlowers: React.FC<{ x: number; y: number; k: number; c?: string }> = ({ x, y, k, c = "#FFD23E" }) => <g transform={`translate(${x} ${y}) scale(${k})`} filter="url(#b10)">{[[0, 0, 1], [120, 50, 0.8], [-110, 70, 0.75]].map(([a, b, q], i) => <g key={i} transform={`translate(${a} ${b}) scale(${q})`}><path d="M0 0 Q 10 110 -6 260" stroke="#4CA63C" strokeWidth={16} fill="none" />{[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={0} cy={-38} rx={24} ry={36} transform={`rotate(${d})`} fill="#fff" />)}<circle r={22} fill={c} /></g>)}</g>;
const Rays: React.FC<{ x: number; a?: number }> = ({ x, a = 24 }) => <g transform={`translate(${x} -80) rotate(${a})`} filter="url(#b18)">{[[-300, 120], [-90, 70], [110, 150]].map(([q, w]) => <path key={q} d={`M${q} 0 h${w} l${w * 0.8} 1900 h${-w * 2.4} Z`} fill="url(#ray)" opacity={0.6} />)}</g>;
const Shade: React.FC<{ x: number; y: number; rx: number; c?: string }> = ({ x, y, rx, c = "#123A16" }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.13} fill={c} opacity={0.26} filter="url(#b5)" />;
const Page: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1080 1920"><Defs /><rect width={1080} height={1920} fill="url(#sky)" />{children}</svg></AbsoluteFill>;
const Glint: React.FC<{ y: number; n?: number }> = ({ y, n = 16 }) => <g stroke="#fff" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => <path key={i} d={`M${(i * 211) % 1040} ${y + i * 24} h${30 + (i % 4) * 26 + i * 3}`} strokeWidth={4 + i * 0.35} opacity={0.65 - i * 0.02} />)}</g>;

// 1. Hook: beak against train nose, held by an engineer's hand
export const KfHook: React.FC = () => <Page>
  <g filter="url(#b10)"><Sky /><Hills y={840} /><rect y={830} width={1080} height={1100} fill="url(#river)" /><Glint y={900} n={30} />
    <path d="M-20 1920 V1350 Q 200 1270 420 1440 T 700 1920 Z" fill="#6DC14D" /><Tree x={140} y={900} k={1.5} /><Tree x={960} y={880} k={1.2} c="#63BE52" /></g>
  <g filter="url(#b18)">{[[150, 1120, 60], [900, 1160, 74], [760, 1560, 50], [300, 1660, 84], [980, 1700, 60]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#FFFBE0" opacity={0.4} />)}</g><Rays x={980} a={28} />
  <g transform="translate(560 1078)"><path d="M-640 30 Q -100 -14 300 6 Q 460 14 640 -30 L 640 6 Q 400 60 260 44 Q -100 30 -640 84 Z" fill="#8A5E3A" stroke={ink} strokeWidth={9} strokeLinejoin="round" /><path d="M-600 50 Q -100 8 280 26" fill="none" stroke="#D9A56E" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
    {[[-430, 30, -40], [330, 14, 38], [430, 24, 150]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0 Q -46 -74 0 -150 Q 46 -74 0 0 Z" fill="#66C04A" stroke={ink} strokeWidth={7} /><path d="M0 -8 V-126" stroke={ink} strokeWidth={4} opacity={0.4} /></g>)}</g>
  <ellipse cx={470} cy={1092} rx={150} ry={14} fill={ink} opacity={0.25} filter="url(#b5)" />
  <g transform="translate(455 908)"><Kingfisher s={3.5} t={10} /></g>
  {/* model on a stick, in a hand with a real sleeve: jacket cuff, then shirt cuff, then the wrist */}
  <g transform="translate(262 1690) rotate(-24) scale(7)">
    <InkHand grip="hold" part="back" />
    <g transform="translate(13 0) rotate(24)"><path d="M0 28 V-46" stroke={ink} strokeWidth={8.4} strokeLinecap="round" /><path d="M0 28 V-46" stroke="#C98F52" strokeWidth={5.6} strokeLinecap="round" /><path d="M-1.4 24 V-40" stroke="#fff" strokeWidth={1.2} strokeLinecap="round" opacity={0.5} /></g>
    <InkHand grip="hold" part="front" />
    <path d="M-1 -5.5 L-9 -7 V7 L-1 5.5 Z" fill={ink} /><path d="M-6 -8.6 L-15 -10 V10 L-6 8.6 Z" fill="#FBFAF5" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" /><path d="M-12 -11.5 Q -60 -15 -110 -22 V26 Q -60 15 -12 11.5 Z" fill="#8FB3CC" stroke={ink} strokeWidth={1.6} strokeLinejoin="round" /><path d="M-13 4 Q -60 6 -110 10 V26 Q -60 15 -12 11.5 Z" fill={ink} opacity={0.14} /><path d="M-20 -11.8 V11.8" stroke={ink} strokeWidth={0.9} opacity={0.6} /><path d="M-34 -8 q 8 5 5 13 M-48 -6 q 6 5 3 10" fill="none" stroke={ink} strokeWidth={0.9} opacity={0.5} strokeLinecap="round" /></g>
  <g transform="translate(486 1342)"><NoseModel500 s={4} /></g>
  <LensLeaves x={1090} y={1960} k={1.5} r={-30} /><LensLeaves x={-30} y={250} k={0.9} r={125} />
</Page>;

// 2. The village, right on "BOOM"
export const KfVillage: React.FC = () => <Page>
  <g filter="url(#b5)"><Sky sun={[180, 200]} /><Hills y={1130} /></g>
  <g filter="url(#b2)"><path d="M-40 1330 V930 Q 40 740 260 760 Q 470 790 500 1010 L520 1330 Z" fill="#5DB24B" stroke={ink} strokeWidth={6} /><path d="M20 940 Q 90 800 240 806" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.3} />
    <path d="M330 1330 V1110 Q 330 1010 420 1010 Q 510 1010 510 1110 V1330 Z" fill="#CFC8BA" stroke={ink} strokeWidth={6} /><path d="M356 1330 V1116 Q 356 1036 424 1036 Q 492 1036 492 1116 V1330 Z" fill="#23242B" />
    <clipPath id="tun"><path d="M356 700 H1200 V1400 H356 Z" /></clipPath><g clipPath="url(#tun)" transform="translate(0 0)"><g transform="translate(560 1322) scale(0.92)"><Train kind="old" t={4} cars={0} panto={false} /></g></g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${590 + i * 60} ${1090 - i * 34} Q ${690 + i * 82} 1220 ${590 + i * 60} ${1350 + i * 20}`} fill="none" stroke="#fff" strokeWidth={20 - i * 5} strokeLinecap="round" opacity={0.85 - i * 0.2} />)}
    <g transform="translate(905 1360) scale(1.12)"><House rattle={1} t={3} /></g><Tree x={700} y={1350} k={0.8} /></g>
  <path d="M0 1330 Q 540 1290 1080 1330 V1920 H0 Z" fill="url(#grass)" stroke={ink} strokeWidth={5} /><path d="M380 1330 Q 440 1560 240 1920 H800 Q 700 1560 640 1326 Z" fill="#F0DDAE" opacity={0.85} /><Tufts y={1420} n={8} />
  <Rays x={260} a={-22} />
  <Shade x={268} y={1788} rx={150} /><Shade x={804} y={1808} rx={150} /><Shade x={540} y={1730} rx={64} />
  <g transform="translate(540 1722) scale(1.8)"><Cat jump={0.42} /></g>
  <Ink id="gr" x={262} y={1782} s={2.1} t={8} kit={GRANNY} pose={{ ...inkStand(8, 0.2, { lean: -9, armR: [82, 44], armL: [-34, 118] }) }} face="shocked" gripR="open" gripL="fist" shadow={false} look={[6, -1]} />
  <g transform="translate(556 1378) rotate(28) scale(2)"><TeaCup spill={0.7} /></g>
  <Ink id="fa" x={812} y={1802} s={2.1} t={5} flip kit={FARMER} pose={{ ...inkStand(5, 0.6, { lean: 4, hipY: -8 }), hR: [-60, 12], hL: [64, 8] }} face="scared" gripR="open" gripL="open" shadow={false} look={[5, 1]} />
  <Burst x={560} y={800} s={0.62} text="BOOM!" size={120} rot={-7} /><g transform="translate(950 690) scale(0.5)"><NoiseMeter v={1} shake={4} /></g>
  <LensFlowers x={90} y={1800} k={1.15} /><LensFlowers x={1010} y={1850} k={1} />
</Page>;

// 3. The office: "FASTER!"
export const KfOffice: React.FC = () => <Page>
  <rect width={1080} height={1920} fill="url(#wall)" />
  <g filter="url(#b5)"><rect x={-40} y={600} width={500} height={600} fill="#8FD3F5" stroke={ink} strokeWidth={12} /><clipPath id="win"><rect x={-36} y={606} width={490} height={590} /></clipPath><g clipPath="url(#win)"><g transform="translate(-120 250) scale(0.75)"><Hills y={1210} /></g><rect x={-40} y={1130} width={520} height={80} fill="#7CC95A" /><g transform="translate(410 1140) scale(0.5)"><Train kind="old" t={2} cars={1} panto={false} /></g></g><path d="M210 600 V1200 M-40 860 H460" stroke={ink} strokeWidth={12} /><path d="M-40 600 h500 v600 h-500" fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} /></g>
  <g filter="url(#b2)"><rect x={492} y={610} width={560} height={300} rx={18} fill="#FFFDF5" stroke={ink} strokeWidth={9} /><g transform="translate(632 764)"><Gauge v={0.8} label="SPEED" s={1} /></g><g transform="translate(908 764)"><Gauge v={0.95} label="NOISE" s={1} hot /></g></g>
  <path d="M0 1480 H1080 V1920 H0 Z" fill="#C98F52" /><path d="M0 1480 H1080" stroke={ink} strokeWidth={7} />{[1560, 1660, 1790].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#A8723C" strokeWidth={5} />)}
  <path d="M-60 1200 L470 1200 L880 1920 L120 1920 Z" fill="#FFF6CC" opacity={0.32} filter="url(#b18)" />
  <Shade x={220} y={1820} rx={170} c="#3A1E08" /><Shade x={634} y={1698} rx={130} c="#3A1E08" /><Shade x={880} y={1844} rx={170} c="#3A1E08" />
  <Ink id="lb" x={640} y={1690} s={1.55} t={9} flip kit={LAB_ENGINEER} pose={inkStand(9, 0.9, { armR: [-8, 22], armL: [14, 22] })} face="worried" gripR="fist" gripL="fist" shadow={false} look={[7, 0]} />
  <Ink id="bo" x={196} y={1812} s={2.4} t={12} kit={BOSS} pose={inkStand(12, 0.3, { lean: 6, armR: [48, 62], armL: [-36, 100] })} face={"furious"} gripR="point" gripL="fist" shadow={false} look={[8, 0]} />
  <Ink id="na" x={880} y={1836} s={2.4} t={7} flip kit={NAKATSU_WORK} pose={inkStand(7, 0.6, { lean: -4, armR: [26, 112], armL: [-30, 100] })} face="worried" gripR="open" gripL="fist" shadow={false} look={[6, -1]} />
  <g filter="url(#b10)"><path d="M-40 1920 V1840 H620 L680 1920 Z" fill="#8A5E3A" /><path d="M60 1858 L330 1846 L350 1900 L50 1912 Z" fill="#fff" /><path d="M90 1874 L300 1864" stroke="#7FA9CC" strokeWidth={8} /><path d="M440 1730 h110 v130 h-110 Z" fill="#46B0A0" /><path d="M550 1760 q 60 0 50 40 q -8 34 -50 30" fill="none" stroke="#46B0A0" strokeWidth={18} /></g>
</Page>;

// 4. The river bank: the engineer who watched birds
const Bino: React.FC = () => <g transform="translate(-40 -11) scale(1.2)">{[0, 1].map((i) => <g key={i} transform={`translate(${i ? 0 : 16} ${i ? 5 : -11})`}><path d="M8 -11 H48 L56 -15 H76 V15 H56 L48 11 H8 Z" fill={i ? "#3A3F4A" : "#262A33"} stroke={ink} strokeWidth={4} strokeLinejoin="round" /><rect x={0} y={-10} width={11} height={20} rx={3} fill="#15161B" stroke={ink} strokeWidth={3} /><ellipse cx={76} cy={0} rx={6} ry={14.5} fill="#7FD0F2" stroke={ink} strokeWidth={3.4} /><path d="M16 -6 H44" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.35} /></g>)}</g>;
export const KfRiver: React.FC = () => <Page>
  <g filter="url(#b5)"><Sky /><Hills y={1060} /></g>
  <g filter="url(#b2)"><Tree x={90} y={1085} k={0.95} /><Tree x={250} y={1075} k={0.7} c="#63BE52" /><Tree x={600} y={1072} k={0.55} /><path d="M0 1070 Q 540 1040 1080 1070 V1110 H0 Z" fill="#7CC95A" /></g>
  <rect y={1096} width={1080} height={824} fill="url(#river)" /><Glint y={1130} />
  <path d="M0 1570 Q 300 1500 640 1610 Q 880 1690 1080 1740 V1920 H0 Z" fill="url(#grass)" stroke={ink} strokeWidth={6} /><path d="M0 1590 Q 300 1520 640 1630" fill="none" stroke="#DDF7A0" strokeWidth={10} opacity={0.7} /><Tufts y={1690} n={8} s={1.2} /><Rays x={960} a={30} />
  <g transform="translate(860 1236)"><path d="M260 -40 Q 60 -20 -130 34 L-120 52 Q 80 14 260 14 Z" fill="#8A5E3A" stroke={ink} strokeWidth={6} strokeLinejoin="round" /><path d="M110 -14 Q 120 -90 190 -100 Q 184 -30 110 -14 Z" fill="#66C04A" stroke={ink} strokeWidth={5} /><g transform="translate(-14 -68) scale(-1 1)"><Kingfisher s={1.55} t={6} /></g></g>
  <Shade x={370} y={1808} rx={190} />
  <Ink id="nb" x={360} y={1800} s={2.7} t={6} kit={NAKATSU_BIRDS} pose={{ ...inkStand(6, 0.4, { lean: 5 }), hR: [26, 19], hL: [40, 12] }} face="calm" gripR="hold" gripL="hold" shadow={false} headProp={<Bino />} />
  <LensLeaves x={1070} y={1950} k={1.25} r={-28} /><g filter="url(#b10)" fill="none" stroke="#7DB63F" strokeWidth={22} strokeLinecap="round">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-10 + i * 46} 1940 Q ${6 + i * 50 + 10 * sn(i)} 1700 ${-40 + i * 74} ${1500 + (i % 2) * 90}`} />)}</g>
</Page>;
