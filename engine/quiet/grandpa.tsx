// "You'd Never Understand": the reference Short's story in our faceless v0.3 look (script: videos/2026-12-10-quiet-grandpa/script.md).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { BOLD, Past, rng, W, H, YearTag } from "./kit";
import { Arm, Bubble2, Caption, ClipCtx, Clock, Fig, Glow, la, lerp, LOOKS, Soft, tone, useClip, walk, win, clamp01, ease } from "./people";
import { BookRow, Curtain, NightWin } from "./steps-hero";

/* ---------- set pieces ---------- */
const Living: React.FC<{ F: number }> = ({ F }) => (
  <g>
    <rect width={W} height={H} fill="#5a463c" />
    {Array.from({ length: 18 }).map((_, i) => <rect key={i} x={i * 60} y={0} width={30} height={F} fill="#fff" opacity={0.025} />)}
    <rect y={F - 260} width={W} height={260} fill="#4a3a32" />
    <rect y={F - 266} width={W} height={10} fill="#6b5446" />
    <rect y={F} width={W} height={H - F} fill="#6b4a34" />
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={F + 26 + i * i * 7} x2={W} y2={F + 26 + i * i * 7} stroke="#5a3d2a" strokeWidth={3} />)}
    <rect y={F - 14} width={W} height={14} fill="#3a2c24" />
    <ellipse cx={540} cy={F + 70} rx={420} ry={50} fill="#8a3e3a" opacity={0.75} />
    <ellipse cx={540} cy={F + 70} rx={380} ry={38} fill="none" stroke="#d8b070" strokeWidth={4} opacity={0.5} />
  </g>
);
/** Framed wedding photo: two tiny figures. */
const Wedding: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={4} fill="#8a6a3a" />
    <rect x={x} y={y} width={w} height={h} fill="#cdb894" />
    <g transform={`translate(${x + w * 0.38} ${y + h * 0.98}) scale(${h / 560})`}><Fig x={0} y={0} look={LOOKS.youngG} shadow={false} armF={[[40, -290], [70, -250]]} /></g>
    <g transform={`translate(${x + w * 0.62} ${y + h * 0.98}) scale(${h / 560})`}><Fig x={0} y={0} flip look={{ ...LOOKS.grandmaYoung, top: "#f2ece0" }} gown="#f2ece0" shadow={false} armF={[[40, -290], [70, -250]]} /></g>
    <rect x={x} y={y} width={w} height={h} fill="#7a5a30" opacity={0.15} />
  </g>
);
const Sofa: React.FC<{ x: number; w: number; seat: number; F: number; back: "L" | "R"; c?: string }> = ({ x, w, seat, F, back, c = "#5d7a8c" }) => (
  <g>
    <rect x={back === "R" ? x + w - 70 : x} y={seat - 250} width={70} height={F - seat + 250 - 20} rx={30} fill={tone(c, 0.82)} />
    <rect x={x} y={seat - 10} width={w} height={F - seat - 10} rx={22} fill={c} />
    <rect x={x} y={seat - 16} width={w} height={34} rx={16} fill={tone(c, 1.12)} />
    <rect x={back === "R" ? x - 10 : x + w - 50} y={seat - 90} width={60} height={F - seat + 70} rx={26} fill={tone(c, 0.92)} />
    {[x + 40, x + w - 60].map((lx) => <rect key={lx} x={lx} y={F - 22} width={16} height={22} fill="#2a2018" />)}
  </g>
);
const Armchair: React.FC<{ x: number; seat: number; F: number; s: number; c?: string }> = ({ x, seat, F, s, c = "#7a4a3a" }) => (
  <g>
    <rect x={x - 80 * s} y={seat - 270 * s} width={70 * s} height={F - seat + 270 * s - 20} rx={30} fill={tone(c, 0.82)} />
    <rect x={x - 70 * s} y={seat - 10} width={210 * s} height={F - seat - 10} rx={22} fill={c} />
    <rect x={x - 70 * s} y={seat - 16} width={200 * s} height={30} rx={14} fill={tone(c, 1.12)} />
    <rect x={x + 100 * s} y={seat - 70 * s} width={50 * s} height={F - seat + 70 * s - 20} rx={22} fill={tone(c, 0.92)} />
  </g>
);
const FloorLamp: React.FC<{ x: number; F: number; id: string }> = ({ x, F, id }) => (
  <g>
    <rect x={x - 5} y={F - 640} width={10} height={640} fill="#2a2420" />
    <ellipse cx={x} cy={F - 4} rx={50} ry={10} fill="#2a2420" />
    <path d={`M${x - 70},${F - 640} L${x + 70},${F - 640} L${x + 50},${F - 760} L${x - 50},${F - 760} Z`} fill="#e8c98a" />
    <Glow id={id} x={x} y={F - 620} r={600} c="#ffc46b" o={0.4} />
  </g>
);
/** Sepia memory grade. */
const Sepia: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs><filter id={`${id}sep`} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0.39 0.69 0.17 0 0.02  0.35 0.62 0.15 0 0.01  0.27 0.48 0.12 0 0  0 0 0 1 0" /></filter></defs>
    <g filter={`url(#${id}sep)`}>{children}</g>
  </g>
);

/* ---------- shots (animated: each reads its clip time; stills use the end pose) ---------- */
const Pop: React.FC<{ t: number; cx: number; cy: number; children: React.ReactNode }> = ({ t, cx, cy, children }) => (
  <g opacity={clamp01(t * 1.6)} transform={`translate(${cx} ${cy}) scale(${0.7 + 0.3 * t}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Year: React.FC<{ t: string }> = ({ t }) => {
  const { f } = useClip();
  return <g transform={`translate(${-260 * (1 - win(f, 2, 12))} 0)`}><YearTag t={t} /></g>;
};

const G1: React.FC = () => {
  const { f } = useClip();
  const F = 1680, s = 1.7, seat = F - 105 * s;
  const t = win(f, 34, 58);
  const fF: Arm = [[56, -290], [104, -300]], fB: Arm = [[46, -292], [96, -306]];
  const aF = la([[60, -330], [92, -420]], fF, t), aB = la([[50, -332], [84, -426]], fB, t);
  const dx = aF[1][0] - fF[1][0], dy = aF[1][1] - fF[1][1];
  return (
    <g>
      <Living F={F} />
      <NightWin x={690} y={640} w={320} h={360} id="g1w" />
      <Curtain x={640} y={610} w={100} h={440} c="#8a5a4a" /><Curtain x={1060} y={610} w={100} h={440} c="#8a5a4a" flip />
      <Wedding x={110} y={760} w={190} h={240} />
      <rect x={330} y={880} width={130} height={110} rx={4} fill="#8a6a3a" /><rect x={340} y={890} width={110} height={90} fill="#a8b8a0" />
      <FloorLamp x={520} F={F} id="g1l" />
      <Armchair x={250} seat={seat} F={F} s={s} />
      <Fig x={250} y={F} s={s} look={LOOKS.grandpa} legs="sit" tilt={lerp(-2, 6, t)} armF={aF} armB={aB}
        holdF={<g transform={`translate(${dx} ${dy})`}><rect x={92} y={-360} width={96} height={130} rx={4} fill="#e8e2d2" transform="rotate(-8 140 -300)" />{[0, 1, 2, 3].map((i) => <rect key={i} x={104} y={-344 + i * 26} width={66} height={8} fill="#b9b1a0" transform="rotate(-8 140 -300)" />)}</g>} />
      <Sofa x={600} w={480} seat={seat} F={F} back="R" />
      <rect x={880} y={seat - 120} width={140} height={110} rx={30} fill="#d8b070" transform={`rotate(-12 950 ${seat - 60})`} />
      <Fig x={830} y={F} s={s} flip look={LOOKS.girl} legs="sit" lean={14 + Math.sin(f * 0.12) * 1.5} tilt={18 - win(f, 6, 16) * 10 + win(f, 40, 60) * 10}
        armF={[[70, -250], [112, -240]]} armB={[[64, -254], [106, -246]]} />
      <Pop t={win(f, 6, 16)} cx={800} cy={600}>
        <Bubble2 x={90} y={300} w={900} lines={["GRANDPA, YOU'D NEVER", "UNDERSTAND WHAT", "I'M GOING THROUGH."]} tail={[800, 1030]} fs={56} />
      </Pop>
      <Soft id="g1" v={0.55} />
    </g>
  );
};

const G2: React.FC = () => {
  const { f, d } = useClip();
  const F = 2060, s = 2.7, seat = F - 105 * s;
  const p = clamp01(f / d);
  return (
    <g>
      <Living F={F} />
      <Wedding x={600} y={560} w={300} h={380} />
      <Glow id="g2l" x={1000} y={700} r={700} c="#ffc46b" o={0.35} />
      <Armchair x={360} seat={seat} F={F} s={s} />
      <Fig x={360} y={F} s={s} look={LOOKS.grandpa} legs="sit" lean={lerp(2, 6, ease(p))} tilt={lerp(4, 16, ease(p))}
        armF={[[50, -280], [100, -228]]} armB={[[40, -282], [92, -232]]}
        holdF={<rect x={60} y={-252} width={90} height={26} rx={3} fill="#e8e2d2" />} />
      {!useClip().still && <rect width={W} height={H} fill="#b8c0c8" opacity={win(f, d - 22, d) * 0.5} />}
      <Soft id="g2" v={0.7} />
    </g>
  );
};

const G3: React.FC = () => {
  const { f, d } = useClip();
  const F = 1560, s = 1.55;
  const p = clamp01(f / d);
  const w = walk(f * 0.27, 0.9);
  const sa: Arm = [[w.armB[0][0] * 0.3, w.armB[0][1]], [w.armB[1][0] * 0.3, w.armB[1][1]]];
  return (
    <g>
      <Past id="g3">
        <rect width={W} height={H} fill="#b8c0c4" />
        <rect x={0} y={380} width={W} height={120} fill="#5a5a5e" />
        {[80, 400, 720, 1040].map((x) => <rect key={x} x={x} y={500} width={22} height={F - 500} fill="#4a4a4e" />)}
        <rect x={600} y={820} width={500} height={720} rx={30} fill="#4a5a52" />
        {[640, 780, 920].map((x) => <rect key={x} x={x} y={900} width={110} height={160} rx={10} fill="#cfd6d8" />)}
        <rect x={980} y={880} width={80} height={480} rx={8} fill="#3a463f" />
        <rect x={600} y={1460} width={500} height={30} fill="#2a2e2c" />
        {[[720, 760, 90], [860, 700, 120], [980, 640, 140]].map(([x, y, r], i) => { const k = ((f * 0.8 + i * 30) % 90) / 90; return <circle key={i} cx={x + k * 40} cy={y - k * 120} r={r * (0.8 + k * 0.5)} fill="#eceeee" opacity={0.75 * (1 - k * 0.6)} />; })}
        <rect y={F} width={W} height={60} fill="#8d8a84" /><rect y={F + 60} width={W} height={H - F - 60} fill="#3a3a3c" />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 120} y={F + 100} width={80} height={16} fill="#5a4a3a" />)}
        <Fig x={180} y={F} s={1.45} look={LOOKS.mother62} gown={LOOKS.mother62.top} armF={[[30, -460], [44 + Math.sin(f * 0.35) * 26, -545]]}
          holdF={<g transform={`translate(${Math.sin(f * 0.35) * 26} 0)`}><path d="M44,-548 L80,-560 L60,-510 Z" fill="#f4f0e6" /></g>} />
        <Fig x={lerp(380, 600, p)} y={F} s={s} look={LOOKS.youngG} tilt={-6} legsCustom={w.legs} armF={w.armF} armB={sa}
          holdB={<g transform={`translate(${sa[1][0] + 2} ${sa[1][1] + 206})`}><rect x={-40} y={-206} width={84} height={66} rx={6} fill="#6a4a32" /><rect x={-12} y={-214} width={28} height={12} rx={4} fill="#3a2a20" /></g>} />
      </Past>
      <rect width={W} height={H} fill="#fff" opacity={1 - win(f, 0, 12)} />
      <Year t="1962" />
      <Soft id="g3" v={0.45} />
    </g>
  );
};

const G4: React.FC = () => {
  const { f } = useClip();
  const r = rng(12 + Math.floor(f / 2));
  const F = 1580, s = 1.55;
  const q = Math.sin((f / 34) * Math.PI * 2);
  return (
    <g>
      <Past id="g4">
        <rect width={W} height={H} fill="#2a2c30" />
        {[0, 1, 2].map((i) => <g key={i}><rect x={0} y={420 + i * 160} width={W} height={20} fill="#3a3c40" />{Array.from({ length: 8 }).map((_, j) => <line key={j} x1={j * 140} y1={420 + i * 160} x2={j * 140 + 140} y2={580 + i * 160} stroke="#3a3c40" strokeWidth={8} />)}</g>)}
        <rect y={F} width={W} height={H - F} fill="#1e1f22" />
        <rect x={740} y={940} width={360} height={640} fill="#5a4038" />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={740} y1={980 + i * 50} x2={1100} y2={980 + i * 50} stroke="#3a2a24" strokeWidth={4} />)}
        <path d={`M60,${F} C120,${F - 150} 300,${F - 170} 380,${F} Z`} fill="#121214" />
        <Fig x={130} y={F - 10} s={1.2} look={LOOKS.b} dim={0.6} tilt={Math.sin(f * 0.05) * 3} />
        <Fig x={430} y={F} s={s} look={LOOKS.youngG} legs="walk" lean={18 + q * 9} tilt={8 + q * 3}
          armF={[[50 + q * 12, -300], [110 + q * 22, -282 + q * 10]]} armB={[[30 + q * 10, -296], [70 + q * 20, -262 + q * 8]]}
          holdB={<g transform={`translate(${q * 20} ${q * 8})`}><line x1={20} y1={-240} x2={190} y2={-300} stroke="#6a5a48" strokeWidth={10} strokeLinecap="round" /><path d="M186,-318 L236,-330 L244,-286 L196,-276 Z" fill="#5a5c60" /><ellipse cx={220} cy={-312} rx={20} ry={8} fill="#111" /></g>} />
      </Past>
      <path d="M800,1580 L800,1220 C800,1120 1040,1120 1040,1220 L1040,1580 Z" fill="#ff8a2a" />
      <path d="M830,1580 L830,1250 C830,1170 1010,1170 1010,1250 L1010,1580 Z" fill="#ffcf6a" opacity={0.85 + Math.sin(f * 0.9) * 0.15} />
      <Glow id="g4f" x={860} y={1300} r={620} c="#ff8a2a" o={0.42 + Math.sin(f * 0.7) * 0.06} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={640 + r() * 300} cy={1000 + r() * 500} r={2 + r() * 4} fill="#ffd27a" opacity={0.8} />)}
      <Year t="1965" />
      <Soft id="g4" v={0.6} />
    </g>
  );
};

const G5: React.FC = () => {
  const { f, d } = useClip();
  const F = 1600, s = 1.55;
  const p = clamp01(f / d);
  const w1 = walk(f * 0.25, 0.8), w2 = walk(f * 0.25 + 1.7, 0.8);
  return (
    <g>
      <Past id="g5">
        <rect width={W} height={H} fill="#9aa2a8" />
        <rect x={380} y={560} width={700} height={500} fill="#5c6064" />
        <rect x={900} y={280} width={70} height={300} fill="#4c5054" />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={420 + i * 110} y={620} width={70} height={90} fill="#3e4246" />)}
        <rect y={1040} width={W} height={F - 1040} fill="#7d8286" />
        <rect x={420} y={880} width={660} height={20} fill="#3a3c40" />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={430 + i * 48} y={880} width={10} height={F - 880} fill="#3a3c40" />)}
        <rect x={420} y={1240} width={660} height={14} fill="#3a3c40" />
        <path d="M700,1180 C730,1260 790,1260 820,1180" fill="none" stroke="#2a2a2c" strokeWidth={10} />
        <rect x={738} y={1240} width={44} height={40} rx={6} fill="#2a2a2c" />
        <rect x={620} y={1000} width={300} height={140} rx={6} fill="#efeae0" />
        <text x={770} y={1092} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={70} fill="#8a2a22" letterSpacing={6}>CLOSED</text>
        <rect y={F} width={W} height={H - F} fill="#55595e" />
        {[[180, 1700], [520, 1780], [880, 1690]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={110} ry={12} fill="#c8d0d6" opacity={0.35} />)}
        <Fig x={lerp(200, 40, p)} y={F + 30} s={1.3} flip look={LOOKS.b} legsCustom={w1.legs} armF={w1.armF} armB={w1.armB} dim={0.7} />
        <Fig x={lerp(330, 170, p)} y={F + 10} s={1.25} flip look={LOOKS.d} legsCustom={w2.legs} armF={w2.armF} armB={w2.armB} dim={0.7} />
        <Fig x={420} y={F + 120} s={s} look={LOOKS.youngG} tilt={lerp(4, 16, ease(p))}
          armF={[[10, -290], [14, -210]]} holdF={<g><rect x={-20} y={-212} width={80} height={50} rx={8} fill="#8a8e92" /><path d="M0,-212 Q20,-236 40,-212" fill="none" stroke="#5a5e62" strokeWidth={6} /></g>} />
      </Past>
      <Year t="1971" />
      <Soft id="g5" v={0.45} />
    </g>
  );
};

const G6: React.FC = () => {
  const { f } = useClip();
  const F = 1640, s = 1.6;
  const r = rng(3);
  const sw = Math.sin(f * 0.09) * 16, tw = Math.sin(f * 0.09 + 0.6) * 3;
  return (
    <g>
      <Sepia id="g6">
        <rect width={W} height={H} fill="#8a6a52" />
        <rect y={F} width={W} height={H - F} fill="#5a3e2c" />
        <path d="M0,520 Q270,600 540,530 Q810,600 1080,520" fill="none" stroke="#3a2a20" strokeWidth={3} />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={40 + i * 76} cy={548 + Math.sin(i * 0.9) * 20} r={10} fill="#ffe8b0" opacity={0.7 + 0.3 * Math.sin(f * 0.2 + i)} />)}
        <rect x={760} y={640} width={240} height={300} fill="#3a4a5a" /><rect x={760} y={640} width={240} height={300} fill="none" stroke="#d8c8a8" strokeWidth={12} />
        <rect x={60} y={1300} width={200} height={20} fill="#6a4a32" /><rect x={80} y={1320} width={14} height={F - 1320} fill="#4a3424" /><rect x={226} y={1320} width={14} height={F - 1320} fill="#4a3424" />
        <rect x={80} y={1240} width={160} height={60} rx={6} fill="#4a3a30" />
        <g transform={`rotate(${f * 6} 150 1240)`}><ellipse cx={150} cy={1240} rx={64} ry={12} fill="#1a1a1a" /><circle cx={190} cy={1240} r={4} fill="#6a5a4a" /></g>
        <line x1={200} y1={1236} x2={230} y2={1200} stroke="#c0b090" strokeWidth={4} />
        {[[300, 1150], [340, 1110], [380, 1140]].map(([x, y], i) => { const k = ((f + i * 25) % 75) / 75; return <text key={i} x={x + k * 60} y={y - k * 120} fontSize={40} fill="#3a2a20" opacity={1 - k}>♪</text>; })}
        <g transform={`translate(${sw} 0)`}>
          <Fig x={430} y={F} s={s} look={LOOKS.youngG} tilt={-6 + tw}
            armF={[[60, -330], [110, -380]]} armB={[[70, -290], [140, -280]]} />
          <Fig x={700} y={F} s={s} flip look={LOOKS.grandmaYoung} gown="#b07080" tilt={-6 - tw}
            armF={[[40, -330], [59, -380]]} armB={[[90, -400], [158, -384]]} />
        </g>
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={r() * W} cy={(500 + r() * 1100 - f * 0.6) % 1600 + 300} r={2 + r() * 3} fill="#fff4d8" opacity={0.25} />)}
        <Glow id="g6l" x={540} y={900} r={700} c="#ffd99a" o={0.3} />
      </Sepia>
      <Year t="1974" />
      <Soft id="g6" v={0.55} />
    </g>
  );
};

const G7: React.FC = () => {
  const { f, d } = useClip();
  const F = 1640, s = 1.6, seat = F - 105 * s;
  const p = clamp01(f / d);
  const beat = (f * 4) % 200;
  return (
    <g>
      <Past id="g7">
        <rect width={W} height={H} fill="#cdd6d6" />
        <rect y={F} width={W} height={H - F} fill="#9aa4a4" />
        <rect x={140} y={560} width={360} height={420} fill="#e8eef0" />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={140} y={570 + i * 41} width={360} height={14} fill="#b8c2c4" />)}
        <rect x={700} y={700} width={220} height={150} rx={10} fill="#3a4448" />
        <defs><clipPath id="g7mon"><rect x={708} y={706} width={204} height={138} rx={6} /></clipPath></defs>
        <g clipPath="url(#g7mon)"><g transform={`translate(${-beat} 0)`}><path d="M720,780 L770,780 L790,730 L810,830 L830,770 L920,770 L970,780 L990,730 L1010,830 L1030,770 L1120,770" fill="none" stroke="#e8f0f0" strokeWidth={5} /></g></g>
        <rect x={1020} y={800} width={10} height={840} fill="#8a9496" /><rect x={990} y={800} width={70} height={110} rx={14} fill="#e0eaee" />
        <rect x={500} y={1380} width={560} height={60} rx={14} fill="#eef2f2" />
        <rect x={510} y={1440} width={20} height={F - 1440} fill="#8a9496" /><rect x={1030} y={1440} width={20} height={F - 1440} fill="#8a9496" />
        <rect x={1020} y={1200} width={30} height={200} rx={10} fill="#8a9496" />
        <ellipse cx={940} cy={1360} rx={90} ry={34} fill="#ffffff" />
        <ellipse cx={940} cy={1328} rx={34} ry={38} fill="#d8a888" />
        <path d="M904,1320 C904,1290 940,1282 970,1296 C984,1308 978,1330 970,1334 C960,1310 930,1304 904,1320 Z" fill="#c8c4bc" />
        <path d={`M520,1384 C560,${1330 - Math.sin(f * 0.15) * 4} 700,${1330 - Math.sin(f * 0.15) * 4} 760,1350 C820,1330 900,1350 900,1384 Z`} fill="#b8c8d0" />
        <ellipse cx={610} cy={1376} rx={16} ry={11} fill="#d8a888" />
        <rect x={220} y={seat} width={190} height={16} rx={6} fill="#6a7476" /><rect x={230} y={seat} width={12} height={F - seat} fill="#6a7476" /><rect x={390} y={seat} width={12} height={F - seat} fill="#6a7476" />
        <Fig x={300} y={F} s={s} look={LOOKS.midG} legs="sit" lean={lerp(12, 18, ease(p))} tilt={lerp(10, 20, ease(p))}
          armF={[[110, -300], [196, -262]]} armB={[[60, -280], [110, -240]]} />
      </Past>
      <Year t="2019" />
      <Soft id="g7" v={0.5} />
    </g>
  );
};

const Cup: React.FC<{ x: number; y: number; steam?: number }> = ({ x, y, steam }) => (
  <g><rect x={x - 22} y={y - 46} width={44} height={46} rx={6} fill="#e8e2d6" /><path d={`M${x + 20},${y - 36} C${x + 40},${y - 36} ${x + 40},${y - 12} ${x + 20},${y - 12}`} fill="none" stroke="#e8e2d6" strokeWidth={6} />
    {steam !== undefined && [0, 1].map((i) => { const k = ((steam + i * 30) % 60) / 60; return <path key={i} d={`M${x + (i ? 8 : -6)},${y - 56 - k * 40} c-10,-16 10,-30 0,-46`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.45 * (1 - k)} />; })}</g>
);
const G8: React.FC = () => {
  const { f, d } = useClip();
  const F = 1660, s = 1.6, top = F - 200 * s, seat = F - 105 * s;
  const p = clamp01(f / d);
  return (
    <g>
      <Past id="g8">
        <rect width={W} height={H} fill="#4a4e52" />
        <rect y={F} width={W} height={H - F} fill="#3a3a3c" />
        <NightWin x={600} y={600} w={300} h={340} id="g8w" />
        <Clock x={220} y={720} r={60} h={11} m={20 + p * 2} />
        <rect x={140} y={860} width={14} height={60} fill="#2a2a2c" /><path d="M120,920 C110,1040 180,1080 190,920 Z" fill="#7a6a72" />
        <line x1={600} y1={0} x2={600} y2={980} stroke="#2a2a2c" strokeWidth={4} />
        <path d="M540,980 L660,980 L630,940 L570,940 Z" fill="#c8b890" />
        <Glow id="g8l" x={600} y={1200} r={520} c="#ffe2a8" o={0.35} />
        <rect x={280} y={top} width={620} height={24} rx={4} fill="#8a6a4a" />
        <rect x={300} y={top + 24} width={18} height={F - top - 24} fill="#6a4e36" /><rect x={862} y={top + 24} width={18} height={F - top - 24} fill="#6a4e36" />
        <Cup x={395} y={top} steam={f} /><Cup x={770} y={top} />
        <g fill="#5a4030"><rect x={860} y={seat} width={170} height={16} rx={6} /><rect x={870} y={seat} width={12} height={F - seat} /><rect x={1000} y={seat} width={12} height={F - seat} /><rect x={1012} y={seat - 300} width={16} height={316} rx={6} /></g>
        <g fill="#5a4030"><rect x={160} y={seat} width={170} height={16} rx={6} /><rect x={170} y={seat} width={12} height={F - seat} /><rect x={300} y={seat} width={12} height={F - seat} /><rect x={150} y={seat - 300} width={16} height={316} rx={6} /></g>
        <Fig x={230} y={F} s={s} look={LOOKS.grandpa} legs="sit" lean={10} tilt={lerp(4, 16, ease(p))}
          armF={[[62, -282], [106, -312]]} armB={[[54, -286], [98, -316]]} />
      </Past>
      <Year t="2021" />
      {!useClip().still && <rect width={W} height={H} fill="#ffd9a0" opacity={win(f, d - 16, d) * 0.6} />}
      <Soft id="g8" v={0.6} />
    </g>
  );
};

const G9: React.FC = () => {
  const { f } = useClip();
  const F = 1680, s = 1.7, seat = F - 105 * s;
  const t = win(f, 12, 42);
  return (
    <g>
      <Living F={F} />
      <NightWin x={690} y={640} w={320} h={360} id="g9w" />
      <Curtain x={640} y={610} w={100} h={440} c="#8a5a4a" /><Curtain x={1060} y={610} w={100} h={440} c="#8a5a4a" flip />
      <FloorLamp x={140} F={F} id="g9l" />
      <Sofa x={600} w={480} seat={seat} F={F} back="R" />
      <rect x={250} y={seat} width={260} height={F - seat} rx={20} fill="#7a4a3a" />
      <rect x={250} y={seat - 10} width={260} height={30} rx={14} fill="#8a5a48" />
      <Fig x={850} y={F} s={s} flip look={LOOKS.girl} legs="sit" lean={lerp(14, 10, t)} tilt={lerp(18, 4, win(f, 50, 80))}
        armF={[[70, -250], [112, -240]]} armB={[[64, -254], [106, -246]]} />
      <Fig x={400} y={F} s={s} look={LOOKS.grandpa} legs="sit" lean={lerp(2, 16, t)} tilt={lerp(10, 4, t)}
        armF={la([[56, -280], [104, -234]], [[100, -300], [180, -262]], t)} armB={[[56, -276], [104, -232]]} />
      <rect width={W} height={H} fill="#ffd9a0" opacity={(1 - win(f, 0, 14)) * 0.6} />
      <Pop t={win(f, 40, 50)} cx={440} cy={600}>
        <Bubble2 x={90} y={300} w={900} lines={["MAYBE I WON'T UNDERSTAND.", "BUT I'M HERE.", "TELL ME."]} tail={[440, 1040]} fs={56} />
      </Pop>
      <Soft id="g9" v={0.55} />
    </g>
  );
};

const G10: React.FC = () => {
  const { f } = useClip();
  const F = 1720, s = 1.6, seat = F - 105 * s;
  const t = win(f, 8, 50), h = win(f, 30, 70);
  return (
    <g>
      <Living F={F} />
      <Wedding x={420} y={700} w={240} h={300} />
      <rect x={180} y={820} width={140} height={120} rx={4} fill="#8a6a3a" /><rect x={190} y={830} width={120} height={100} fill="#a8b8a0" />
      <rect x={760} y={800} width={110} height={150} rx={4} fill="#8a6a3a" /><rect x={770} y={810} width={90} height={130} fill="#b8a0a8" />
      <FloorLamp x={980} F={F} id="g10l" />
      <Sofa x={150} w={700} seat={seat} F={F} back="R" />
      <Fig x={600} y={F} s={s} flip look={LOOKS.girl} legs="sit" lean={lerp(4, -14, t)} tilt={lerp(6, -24, t)}
        armF={[[60, -270], [104, -236]]} armB={[[56, -274], [98, -240]]} />
      <Fig x={800} y={F} s={s} flip look={LOOKS.grandpa} legs="sit" tilt={lerp(0, 10, h)}
        armF={la([[50, -280], [100, -236]], [[50, -330], [86, -372]], h)} armB={[[50, -280], [100, -236]]} />
      <g opacity={win(f, 70, 95)}><Caption lines={["EVERYONE YOU LOVE", "CARRIES A STORY"]} sub="they never told you about." y={300} fs={70} /></g>
      {!useClip().still && <rect width={W} height={H} fill="#000" opacity={win(f, 140, 165)} />}
      <Soft id="g10" v={0.55} />
    </g>
  );
};

export const GRANDPA: { el: React.FC; t: string; label: string }[] = [
  { el: G1, t: "0:00", label: "NOW · \"you'd never understand\"" },
  { el: G2, t: "0:04", label: "NOW · Grandpa goes quiet" },
  { el: G3, t: "0:07", label: "1962 · leaving home at 16" },
  { el: G4, t: "0:10", label: "1965 · the steel mill" },
  { el: G5, t: "0:14", label: "1971 · the mill closes" },
  { el: G6, t: "0:17", label: "1974 · dancing with Grandma" },
  { el: G7, t: "0:21", label: "2019 · the hospital" },
  { el: G8, t: "0:24", label: "2021 · two cups, one chair" },
  { el: G9, t: "0:28", label: "NOW · \"tell me\"" },
  { el: G10, t: "0:32", label: "NOW · together" },
];

export const G_DUR = [120, 90, 105, 105, 105, 105, 105, 105, 135, 165];
export const G_TOTAL = G_DUR.reduce((a, b) => a + b, 0);
export type GrandpaVideoProps = { audio?: string };
/** The whole Short: shots back to back, slow camera push-in per shot, optional mix. */
export const GrandpaVideo: React.FC<GrandpaVideoProps> = ({ audio }) => {
  const frame = useCurrentFrame();
  let i = 0, start = 0;
  while (i < G_DUR.length - 1 && frame >= start + G_DUR[i]) { start += G_DUR[i]; i++; }
  const f = frame - start, d = G_DUR[i];
  const S = GRANDPA[i].el;
  const z = 1 + 0.05 * (f / d);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ClipCtx.Provider value={{ f, d, still: false }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
          <g transform={`translate(540 1150) scale(${z}) translate(-540 -1150)`}><S /></g>
        </svg>
      </ClipCtx.Provider>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};

export type GrandpaShotProps = { shot: number };
export const GrandpaShot: React.FC<GrandpaShotProps> = ({ shot }) => {
  const S = GRANDPA[Math.max(0, Math.min(GRANDPA.length - 1, shot - 1))].el;
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S /></svg></AbsoluteFill>;
};
export const GBW = 1980, GBH = 1580;
export const GrandpaBoard: React.FC = () => {
  const cw = 360, ch = 640, g = 30;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${GBW} ${GBH}`} width="100%" height="100%">
        <text x={g} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">"You'd Never Understand" · stills v0.1 (the reference story, our look)</text>
        {GRANDPA.map((S, i) => {
          const x = g + (i % 5) * (cw + g), y = 90 + Math.floor(i / 5) * (ch + 100);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 36} fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ffd27a">{i + 1} · {S.t}</text>
              <text x={x} y={y + ch + 68} fontFamily={BOLD} fontWeight={800} fontSize={20} fill="#ccc">{S.label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const _unused = BookRow;
export type { Arm };
