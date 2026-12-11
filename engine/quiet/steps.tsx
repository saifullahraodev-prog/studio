// "Nobody Tells You How Long Each Step Takes": 10 test stills, v0.2 (script: videos/2026-12-10-quiet-steps/script.md).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, MONO, rng, W, H } from "./kit";
import { Bubble2, Caption, Clock, Fig, FigProps, Glow, LOOKS, P, Soft, tone } from "./people";
import { S1b, S2b, S9b } from "./steps-hero";

/* ---------- small props ---------- */
const Desk: React.FC<{ x: number; w: number; top: number; floor: number; c?: string }> = ({ x, w, top, floor, c = "#8a6446" }) => (
  <g>
    <rect x={x + 18} y={top + 20} width={16} height={floor - top - 20} fill={tone(c, 0.7)} />
    <rect x={x + w - 34} y={top + 20} width={16} height={floor - top - 20} fill={tone(c, 0.7)} />
    <rect x={x} y={top} width={w} height={22} rx={4} fill={c} />
    <rect x={x} y={top + 16} width={w} height={6} fill="#000" opacity={0.15} />
  </g>
);
const Chair: React.FC<{ x: number; seat: number; floor: number; s: number; flip?: boolean; c?: string }> = ({ x, seat, floor, s, flip, c = "#4a3a30" }) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`} fill={c}>
    <rect x={-34 * s} y={seat} width={150 * s} height={16} rx={6} />
    <rect x={-28 * s} y={seat + 10} width={12} height={floor - seat - 10} />
    <rect x={100 * s} y={seat + 10} width={12} height={floor - seat - 10} />
    <rect x={-44 * s} y={seat - 200 * s} width={16} height={200 * s + 12} rx={6} />
  </g>
);
const Laptop: React.FC<{ x: number; y: number; dir: 1 | -1; id: string; glow?: boolean }> = ({ x, y, dir, id, glow = true }) => (
  <g>
    {glow && <Glow id={`${id}lg`} x={x - dir * 60} y={y - 100} r={260} c="#a9d4f5" o={0.35} />}
    <rect x={dir > 0 ? x - 150 : x} y={y - 9} width={150} height={9} rx={3} fill="#a7adb3" />
    <line x1={x} y1={y - 6} x2={x + dir * 32} y2={y - 172} stroke="#5d646b" strokeWidth={10} strokeLinecap="round" />
  </g>
);
const Lamp: React.FC<{ x: number; y: number; id: string; o?: number }> = ({ x, y, id, o = 0.45 }) => (
  <g>
    <ellipse cx={x} cy={y - 5} rx={30} ry={8} fill="#3d3d40" />
    <path d={`M${x},${y - 8} L${x - 20},${y - 150} L${x - 80},${y - 196}`} fill="none" stroke="#4a4a50" strokeWidth={8} strokeLinecap="round" />
    <path d={`M${x - 80},${y - 226} L${x - 138},${y - 158} L${x - 52},${y - 150} Z`} fill="#c9a14a" />
    <Glow id={`${id}lamp`} x={x - 110} y={y - 110} r={520} c="#ffc46b" o={o} />
  </g>
);
const Window: React.FC<{ x: number; y: number; w: number; h: number; id: string; top?: string; bot?: string; rain?: boolean; lights?: boolean }> = ({ x, y, w, h, id, top = "#101a30", bot = "#2a3b5c", rain, lights = true }) => {
  const r = rng(x + y);
  return (
    <g>
      <defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient>
        <clipPath id={`${id}c`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        {Array.from({ length: 9 }).map((_, i) => { const bw = w / 7, bh = h * (0.25 + r() * 0.35); return <rect key={i} x={x + i * bw * 0.9 - 20} y={y + h - bh} width={bw} height={bh} fill={tone(bot, 0.55)} />; })}
        {lights && Array.from({ length: 40 }).map((_, i) => <rect key={i} x={x + r() * w} y={y + h * (0.5 + r() * 0.5)} width={6} height={8} fill="#f6d68a" opacity={0.7} />)}
        {rain && Array.from({ length: 70 }).map((_, i) => { const a = x + r() * w, b = y + r() * h; return <line key={i} x1={a} y1={b} x2={a - 8} y2={b + 40} stroke="#cfe0f0" strokeWidth={2} opacity={0.35} />; })}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#2b2b30" strokeWidth={18} />
    </g>
  );
};
const Room: React.FC<{ wall: string; floor: number; fl: string }> = ({ wall, floor, fl }) => (
  <g>
    <rect width={W} height={H} fill={wall} />
    <rect y={floor} width={W} height={H - floor} fill={fl} />
    <rect y={floor - 14} width={W} height={14} fill={tone(wall, 0.75)} />
  </g>
);
const Chip: React.FC<{ x: number; y: number; t: string; c?: string; fg?: string }> = ({ x, y, t, c = "#c0392b", fg = "#fff" }) => {
  const w = t.length * 22 + 50;
  return <g><rect x={x - w / 2} y={y - 40} width={w} height={56} rx={28} fill={c} /><text x={x} y={y - 2} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={32} fill={fg} letterSpacing={2}>{t}</text></g>;
};

/* ---------- shots ---------- */
const S1: React.FC = () => {
  const F = 1540, s = 1.5, seat = F - 105 * s;
  return (
    <g>
      <Room wall="#1f2638" floor={F} fl="#2a2630" />
      <Window x={120} y={620} w={300} h={380} id="s1w" />
      <path d="M140,1000 L420,1000 L560,1540 L60,1540 Z" fill="#9fb4d8" opacity={0.08} />
      <rect x={80} y={seat} width={580} height={80} rx={20} fill="#3a4a6a" />
      <rect x={90} y={seat - 40} width={170} height={60} rx={26} fill="#c9cfdc" />
      <rect x={80} y={seat + 70} width={580} height={F - seat - 70} fill="#2c2a32" />
      <rect x={820} y={1330} width={190} height={F - 1330} rx={6} fill="#3a3340" />
      <rect x={850} y={1270} width={130} height={60} rx={8} fill="#141418" />
      <text x={915} y={1316} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={40} fill="#ff5a4a">2:14</text>
      <Glow id="s1clk" x={915} y={1300} r={90} c="#ff5a4a" o={0.25} />
      <Fig x={560} y={F} s={s} look={LOOKS.heroHome} legs="sit" lean={22} tilt={16}
        armB={[[66, -256], [56, -326]]} armF={[[70, -250], [62, -334]]}
        holdF={<g><rect x={46} y={-372} width={36} height={56} rx={6} fill="#111" /><rect x={50} y={-367} width={28} height={46} rx={3} fill="#cfe6ff" /></g>} />
      <Glow id="s1ph" x={720} y={1190} r={260} c="#bcdcff" o={0.35} />
      <Caption lines={["STUDY HARD.", "GET A JOB.", "BE HAPPY."]} sub="Nobody said how long each step takes." y={300} fs={72} />
      <Soft id="s1" v={0.6} />
    </g>
  );
};

const S2: React.FC = () => {
  const F = 1580, s = 1.45, top = F - 200 * s;
  return (
    <g>
      <Room wall="#384a44" floor={F} fl="#5b4636" />
      <Window x={560} y={560} w={260} h={300} id="s2w" lights={false} />
      <Clock x={240} y={700} r={70} h={11} m={40} />
      <Desk x={500} w={540} top={top} floor={F} />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={760 + ((i * 13) % 20) - 10} y={top - (i + 1) * 40} width={150 - (i % 3) * 14} height={40} rx={4} fill={["#8c3b3b", "#3e5f7a", "#c9a24f", "#5c7a4a", "#6d4a7a", "#d8cdb8", "#a3643e"][i % 7]} />)}
      <rect x={560} y={top - 4} width={150} height={6} fill="#f4f0e6" />
      <Lamp x={1010} y={top} id="s2" />
      <Chair x={380} seat={F - 105 * s} floor={F} s={s} />
      <Fig x={380} y={F} s={s} look={LOOKS.heroTeen} legs="sit" lean={12} tilt={14}
        armB={[[92, -300], [36, -408]]} armF={[[58, -282], [101, -332]]}
        holdF={<line x1={96} y1={-336} x2={126} y2={-366} stroke="#e0b030" strokeWidth={5} strokeLinecap="round" />} tie="#2f3b55" />
      <Caption step="STEP 1" lines={["STUDY HARD."]} y={290} />
      <Soft id="s2" />
    </g>
  );
};

const writer = (x: number, y: number, s: number, look: FigProps["look"], dim = 1): FigProps =>
  ({ x, y, s, look, dim, legs: "sit", lean: 22, tilt: 20, armB: [[40, -285], [75, -340]], armF: [[50, -290], [86, -347]] });
const ExamDesk: React.FC<{ x: number; y: number; s: number; dim?: number }> = ({ x, y, s, dim = 1 }) => (
  <g opacity={dim}>
    <Desk x={x + 100 * s} w={170 * s} top={y - 200 * s} floor={y} c="#9a7a58" />
    <rect x={x + 120 * s} y={y - 200 * s - 4} width={80 * s} height={5} fill="#f6f2ea" />
  </g>
);
const S3: React.FC = () => {
  const back = [140, 430, 720, 1010], front = [40, 420, 800];
  return (
    <g>
      <Room wall="#c9cfc4" floor={1180} fl="#a99c84" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={60 + i * 260} y={760} width={160} height={260} fill="#b9c4c6" />)}
      <Clock x={540} y={640} r={110} h={10} m={58} />
      {back.map((x, i) => <g key={i}><Chair x={x} seat={1180 - 105 * 0.85} floor={1180} s={0.85} c="#6d5d4d" /><ExamDesk x={x} y={1180} s={0.85} /><Fig {...writer(x, 1180, 0.85, [LOOKS.a, LOOKS.b, LOOKS.c, LOOKS.d][i], 0.8)} /></g>)}
      <Fig x={940} y={1390} s={1.05} flip look={LOOKS.boss1} legs="walk" armB={[[-20, -290], [-40, -230]]} armF={[[-18, -290], [-38, -228]]} />
      {front.map((x, i) => (
        <g key={i}>
          <Chair x={x} seat={1640 - 105 * 1.25} floor={1640} s={1.25} c="#5d4d3d" />
          <ExamDesk x={x} y={1640} s={1.25} />
          <Fig {...writer(x, 1640, 1.25, i === 1 ? LOOKS.heroTeen : [LOOKS.c, LOOKS.a][i ? 1 : 0], i === 1 ? 1 : 0.9)} />
        </g>
      ))}
      <Caption step="STEP 2" lines={["PASS THE EXAMS."]} y={290} />
      <Soft id="s3" v={0.4} />
    </g>
  );
};

const S4: React.FC = () => {
  const r = rng(9);
  return (
    <g>
      <defs><linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa3c9" /><stop offset="0.7" stopColor="#f2c48a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s4sky)" />
      <rect x={140} y={900} width={800} height={500} fill="#d8c9ad" />
      <path d="M100,900 L540,720 L980,900 Z" fill="#cbb995" />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={180 + i * 112} y={940} width={40} height={460} fill="#eadfc8" />)}
      <rect y={1400} width={W} height={H - 1400} fill="#7d9a5e" />
      {[90, 280, 700, 900].map((x, i) => <Fig key={i} x={x} y={1450} s={0.95} look={[LOOKS.a, LOOKS.b, LOOKS.c, LOOKS.d][i]} gown mortar={i !== 1} dim={0.75}
        armF={i % 2 ? [[30, -470], [44, -560]] : undefined} armB={i % 2 ? [[-30, -468], [-40, -556]] : undefined} />)}
      {Array.from({ length: 6 }).map((_, i) => { const x = 120 + r() * 840, y = 420 + r() * 380, a = r() * 60 - 30; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-40,0 L0,-14 L40,0 L0,14 Z" fill="#26262c" /><path d="M0,0 L18,22" stroke="#d6b54a" strokeWidth={3} /></g>; })}
      <Fig x={440} y={1620} s={1.45} look={LOOKS.heroTeen} legs="jump" gown tilt={-14}
        armF={[[34, -470], [52, -560]]} armB={[[-30, -468], [-48, -555]]} />
      <Fig x={850} y={1700} s={1.2} flip look={LOOKS.mom} armF={[[44, -300], [70, -352]]} armB={[[34, -302], [64, -356]]} />
      <Fig x={990} y={1710} s={1.25} flip look={LOOKS.dad} armF={[[44, -300], [70, -352]]} armB={[[34, -302], [64, -356]]} />
      {Array.from({ length: 70 }).map((_, i) => <rect key={i} x={r() * W} y={500 + r() * 1100} width={10} height={16} transform={`rotate(${r() * 90})`} fill={["#f3c454", "#e86a5a", "#6ab0e8", "#fff"][i % 4]} opacity={0.8} />)}
      <Caption step="STEP 3" lines={["GET THE DEGREE."]} y={290} />
      <Soft id="s4" v={0.3} />
    </g>
  );
};

const Email: React.FC<{ x: number; y: number; a: number; stamp?: boolean }> = ({ x, y, a, stamp }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={4} y={8} width={420} height={230} rx={14} fill="#000" opacity={0.2} />
    <rect width={420} height={230} rx={14} fill="#fbf8f2" />
    <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={28} fill="#2a2a30">Re: Your application</text>
    <text x={30} y={104} fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#7a7a80">Thank you for applying.</text>
    <text x={30} y={140} fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#7a7a80">Unfortunately, we have…</text>
    {[176, 200].map((yy) => <rect key={yy} x={30} y={yy} width={300} height={10} rx={5} fill="#e2ddd2" />)}
    {stamp && <g transform="translate(300 150) rotate(-14)"><rect x={-130} y={-40} width={260} height={74} rx={8} fill="none" stroke="#c0392b" strokeWidth={7} /><text x={0} y={14} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={44} fill="#c0392b" letterSpacing={4}>REJECTED</text></g>}
  </g>
);
const S5: React.FC = () => {
  const F = 1580, s = 1.45, top = F - 200 * s;
  return (
    <g>
      <Room wall="#3e4a52" floor={F} fl="#4d4038" />
      <Desk x={520} w={540} top={top} floor={F} />
      <Laptop x={780} y={top} dir={1} id="s5" />
      {[600, 660, 940].map((x, i) => <g key={i}><rect x={x} y={top - 54} width={40} height={54} rx={6} fill={["#e8e2d6", "#c46a4a", "#e8e2d6"][i]} /></g>)}
      <Chair x={350} seat={F - 105 * s} floor={F} s={s} />
      <Fig x={350} y={F} s={s} look={LOOKS.heroHoodie} legs="lounge" lean={-14} tilt={-6}
        armB={[[60, -440], [10, -474]]} armF={[[40, -292], [96, -258]]} />
      <Email x={470} y={560} a={8} /><Email x={440} y={610} a={-6} /><Email x={500} y={660} a={3} stamp />
      <Chip x={720} y={980} t="APPLICATION #47" />
      <Caption step="STEP 4" lines={["GET A JOB."]} y={290} />
      <Soft id="s5" v={0.55} />
    </g>
  );
};

const S6: React.FC = () => {
  const F = 1590, s = 1.45, top = F - 200 * s;
  return (
    <g>
      <Room wall="#dfe4e6" floor={F} fl="#9aa3a8" />
      <Window x={60} y={700} w={960} h={560} id="s6w" top="#a9c6e0" bot="#d9e6ef" lights={false} />
      <rect x={60} y={700} width={960} height={560} fill="#fff" opacity={0.25} />
      <Fig x={1000} y={F} s={1.4} flip look={LOOKS.boss2} armF={[[-10, -300], [-34, -318]]} armB={[[-6, -296], [-30, -312]]} />
      <Chair x={230} seat={F - 105 * s} floor={F} s={s} c="#2e3238" />
      <Chair x={830} seat={F - 105 * s} floor={F} s={s} flip c="#2e3238" />
      <Fig x={830} y={F} s={s} flip look={LOOKS.boss1} legs="sit" armF={[[64, -276], [100, -308]]} armB={[[54, -280], [92, -306]]} tie="#7a2e2e" />
      <Desk x={330} w={420} top={top} floor={F} c="#e9e6e0" />
      <Fig x={230} y={F} s={s} look={LOOKS.heroWork} legs="sit" armF={[[60, -270], [103, -310]]} armB={[[50, -272], [96, -306]]} tie="#4a3a6a"
        holdF={<rect x={90} y={-318} width={70} height={10} rx={2} fill="#3a6aa0" />} />
      <Chip x={W / 2} y={330} t="INTERVIEW #9" c="#2b2f38" />
      <Bubble2 x={110} y={430} w={860} lines={["WE NEED 3 YEARS", "OF EXPERIENCE."]} tail={[810, 1040]} fs={60} />
      <Soft id="s6" v={0.35} />
    </g>
  );
};

const S7: React.FC = () => {
  const F = 1760, s = 1.75;
  const crowd: { x: number; look: FigProps["look"]; flip?: boolean; up?: boolean }[] = [
    { x: 130, look: LOOKS.b, up: true }, { x: 330, look: LOOKS.a, flip: true }, { x: 760, look: LOOKS.c, flip: true, up: true }, { x: 940, look: LOOKS.d }, { x: 1080, look: LOOKS.boss2, flip: true },
  ];
  return (
    <g>
      <rect width={W} height={H} fill="#6f7b80" />
      <defs><linearGradient id="s7d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6f8f" /><stop offset="1" stopColor="#f0a868" /></linearGradient></defs>
      <rect x={0} y={560} width={W} height={420} fill="url(#s7d)" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 120 - 30} y={760 + ((i * 37) % 120)} width={90} height={300} fill="#4b5670" />)}
      {[0, 360, 720].map((x) => <rect key={x} x={x - 10} y={560} width={20} height={420} fill="#5a6468" />)}
      <rect y={980} width={W} height={F - 980} fill="#7d898e" />
      <rect y={F} width={W} height={H - F} fill="#454c50" />
      <line x1={0} y1={480} x2={W} y2={480} stroke="#c6ccce" strokeWidth={14} />
      {[150, 330, 540, 760, 960].map((x) => <g key={x}><line x1={x} y1={480} x2={x} y2={760} stroke="#d9d4ca" strokeWidth={6} /><path d={`M${x - 16},760 L${x + 16},760 L${x},790 Z`} fill="none" stroke="#d9d4ca" strokeWidth={6} /></g>)}
      {crowd.slice(0, 2).map((c, i) => <Fig key={i} x={c.x} y={F - 40} s={s * 0.95} flip={c.flip} look={c.look} dim={0.82} armF={c.up ? [[16, -460], [10, -548]] : undefined} />)}
      <Fig x={540} y={F + 20} s={s} look={LOOKS.heroWork} tie="#7a2e2e" tilt={18} armF={[[14, -462], [0, -552]]} armB={[[10, -290], [30, -232]]}
        holdB={<rect x={14} y={-246} width={50} height={110} rx={8} fill="#3a3028" />} />
      {crowd.slice(2).map((c, i) => <Fig key={i} x={c.x} y={F + 10} s={s * 1.02} flip={c.flip} look={c.look} dim={0.9} armF={c.up ? [[16, -460], [10, -548]] : [[30, -290], [54, -340]]}
        holdF={!c.up ? <rect x={44} y={-380} width={26} height={44} rx={4} fill="#151518" /> : undefined} />)}
      <Caption lines={["FINALLY.", "A JOB."]} y={300} fs={72} />
      <Soft id="s7" v={0.45} />
    </g>
  );
};

const S8: React.FC = () => {
  const F = 1620, s = 1.45, top = F - 200 * s;
  return (
    <g>
      <Room wall="#18202b" floor={F} fl="#232a33" />
      <Window x={60} y={560} w={960} h={520} id="s8w" top="#0c1220" bot="#1d2b44" rain />
      {[100, 360, 620, 880].map((x) => <g key={x}><rect x={x} y={1170} width={210} height={14} fill="#2c3440" /><rect x={x + 80} y={1080} width={10} height={90} fill="#2c3440" /><rect x={x + 30} y={1050} width={120} height={80} rx={6} fill="#262d38" /></g>)}
      <Clock x={900} y={460} r={58} h={9} m={47} face="#c9cdd4" />
      <Desk x={500} w={560} top={top} floor={F} c="#3a4350" />
      <rect x={700} y={top - 210} width={14} height={180} rx={4} fill="#3b3f46" />
      <rect x={690} y={top - 26} width={70} height={26} rx={4} fill="#3b3f46" />
      <Glow id="s8m" x={640} y={top - 120} r={330} c="#8ec5ff" o={0.4} />
      <Chair x={370} seat={F - 105 * s} floor={F} s={s} c="#2a2f38" />
      <Fig x={370} y={F} s={s} look={LOOKS.heroWork} legs="sit" lean={8} tilt={16} tie="#7a2e2e"
        armB={[[96, -302], [36, -410]]} armF={[[60, -280], [104, -316]]} />
      <Caption step="STEP 5" lines={["BE HAPPY?"]} y={290} />
      <Soft id="s8" v={0.6} />
    </g>
  );
};

const S9: React.FC = () => {
  const s = 1.5;
  return (
    <g>
      <rect width={W} height={H} fill="#141b26" />
      <rect x={0} y={420} width={W} height={1100} fill="#232c3a" />
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={70 + i * 260} y={480} width={170} height={220} fill="#f0d39a" opacity={i === 2 ? 0.55 : 0.12} />)}
      <rect x={300} y={860} width={480} height={640} fill="#f2d9a6" opacity={0.25} />
      <rect x={530} y={860} width={20} height={640} fill="#1c232e" />
      <rect y={1500} width={W} height={80} fill="#5b5f66" /><rect y={1580} width={W} height={80} fill="#4e5258" /><rect y={1660} width={W} height={H - 1660} fill="#2f3238" />
      <rect y={1500} width={W} height={6} fill="#7a7e85" /><rect y={1580} width={W} height={6} fill="#6a6e75" />
      <rect x={880} y={700} width={16} height={960} fill="#2a2e35" /><path d="M888,705 L960,705" stroke="#2a2e35" strokeWidth={12} />
      <Glow id="s9l" x={960} y={760} r={600} c="#ffd99a" o={0.35} />
      <rect x={250} y={1420} width={120} height={84} rx={12} fill="#2a2420" />
      <Fig x={430} y={1660} s={s} look={LOOKS.heroWork} legs="sit" lean={12} tilt={10}
        armF={[[44, -318], [8, -428]]} armB={[[44, -270], [100, -232]]}
        holdF={<rect x={-4} y={-460} width={22} height={52} rx={5} fill="#111" />} />
      <Chip x={250} y={520} t="MOM" c="#3d6b52" />
      <Bubble2 x={140} y={560} w={800} lines={["HAVE YOU EATEN", "TODAY?"]} tail={[470, 1090]} fs={62} />
      <Soft id="s9" v={0.6} />
    </g>
  );
};

const S10: React.FC = () => {
  const r = rng(21);
  const N = 9, sw = 120, base = 1860;
  const labels = ["STUDY", "EXAMS", "DEGREE", "JOB"];
  const s = (1500 - 1380) / 105;
  return (
    <g>
      <defs><linearGradient id="s10s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1128" /><stop offset="1" stopColor="#33416b" /></linearGradient>
        <linearGradient id="s10f" x1="0" y1="1" x2="1" y2="0"><stop offset="0.45" stopColor="#0b1128" stopOpacity={0} /><stop offset="1" stopColor="#0b1128" stopOpacity={0.85} /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s10s)" />
      {Array.from({ length: 90 }).map((_, i) => <circle key={i} cx={r() * W} cy={r() * 1300} r={1 + r() * 2.4} fill="#fff" opacity={0.3 + r() * 0.6} />)}
      {Array.from({ length: 12 }).map((_, i) => { const h = 160 + r() * 260, x = i * 95 - 20; return <g key={i}><rect x={x} y={1920 - h} width={92} height={h} fill="#1a2140" />{Array.from({ length: 10 }).map((_, j) => <rect key={j} x={x + 10 + (j % 3) * 26} y={1920 - h + 20 + Math.floor(j / 3) * 40} width={12} height={16} fill="#f6d68a" opacity={r() > 0.4 ? 0.7 : 0.1} />)}</g>; })}
      {Array.from({ length: N }).map((_, i) => {
        const x = i * sw, t = base - (i + 1) * sw;
        return (
          <g key={i} opacity={i < 4 ? 1 : Math.max(0.25, 1 - (i - 3) * 0.14)}>
            <rect x={x} y={t} width={sw + 1} height={H - t} fill="#d9cdb6" />
            <rect x={x} y={t} width={sw + 1} height={12} fill="#f1e8d6" />
            <rect x={x + sw - 4} y={t} width={5} height={H - t} fill="#000" opacity={0.08} />
            <text x={x + sw / 2} y={t + 66} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={i < 4 ? 24 : 34} fill={i < 4 ? "#5a4c3a" : "#9a8f7c"}>{labels[i] ?? "?"}</text>
          </g>
        );
      })}
      <rect width={W} height={H} fill="url(#s10f)" />
      {/* things left on the steps */}
      <rect x={30} y={1690} width={70} height={50} rx={10} fill="#2f3b55" />
      <line x1={140} y1={1614} x2={210} y2={1606} stroke="#e0b030" strokeWidth={6} strokeLinecap="round" />
      <path d="M244,1496 L276,1484 L308,1496 L276,1508 Z" fill="#26262c" />
      <Fig x={462} y={1500} s={s} flip look={LOOKS.heroWork} legs="sit" tilt={-20} tie="#7a2e2e"
        armF={[[54, -300], [44, -404]]} armB={[[50, -270], [98, -230]]}
        holdF={<ellipse cx={54} cy={-412} rx={20} ry={15} fill="#d9a35f" />} />
      <Glow id="s10g" x={420} y={1300} r={260} c="#ffd99a" o={0.18} />
      <Caption lines={["THE STEPS", "DON'T END."]} sub="So sit down sometimes. Look how far you came." y={300} fs={76} />
      <Soft id="s10" v={0.55} />
    </g>
  );
};

export const STEPS: { el: React.FC; t: string; label: string }[] = [
  { el: S1b, t: "0:00", label: "2:14 AM · the 3 steps" },
  { el: S2b, t: "0:03", label: "age 15 · study late" },
  { el: S3, t: "0:06", label: "exam hall" },
  { el: S4, t: "0:10", label: "graduation" },
  { el: S5, t: "0:13", label: "47 rejections" },
  { el: S6, t: "0:17", label: "the interview" },
  { el: S7, t: "0:20", label: "first job · packed train" },
  { el: S8, t: "0:23", label: "9:47 PM · alone at work" },
  { el: S9b, t: "0:27", label: "Mom calls" },
  { el: S10, t: "0:30", label: "the steps don't end" },
];

export type StepsShotProps = { shot: number };
export const StepsShot: React.FC<StepsShotProps> = ({ shot }) => {
  const S = STEPS[Math.max(0, Math.min(STEPS.length - 1, shot - 1))].el;
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S /></svg></AbsoluteFill>;
};
export const SBW = 1980, SBH = 1580;
export const StepsBoard: React.FC = () => {
  const cw = 360, ch = 640, g = 30;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${SBW} ${SBH}`} width="100%" height="100%">
        <text x={g} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">"Nobody Tells You How Long Each Step Takes" · stills v0.2 (faceless)</text>
        {STEPS.map((S, i) => {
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
export type { P };
