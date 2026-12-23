// Day 10 ("LAST THOUGHT") lit KEY FRAMES: one still per shot, in the real sets, real camera, real light.
// Owner 2026-12-23: "focus on the character visual, the camera movement and angles ... more natural, and the lighting
// in the still frame so I have a better idea; keep all details which make the video stand out".
// Character light (Lit10), per figure:
//   form shade  the side AWAY from the key light darkens softly (sunset: warm-brown shade; night: cold blue shade)
//   rim         a thin edge of the key light's colour on the side facing it (sunset gold / fire orange)
//   bloom       the figure's own colours, blurred and screen-blended: the soft glow the channel uses
//   contact     a soft dark shadow where the body touches the grass/mud
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, W, H } from "./kit";
import { Vignette } from "./day01-sets";
import { HeroRimLight, MotivatedLight } from "./lighting";
import { SetGarden, SetGardenBokeh, SetField, SideCam, FieldLight10, MudFore, GrassFore, SUN_P, SUN10, TREE_X, Petals, GrassBlades, Branch, AshFall10 } from "./day10-sets";
import { Smoke as FireSmoke } from "./day05-sets";
import { RibbonBow, Flower, ChestWound, BloodPool, HelmetDown } from "./day10-props";
import { Person10, HeLies, SheLies, HER10, HERO10, HERO10N, SOLDIER10, HAIR_TOP10, SKIRT10, HAIR10 } from "./day10-cast";

type P = [number, number]; type Cam = { s: number; cx: number; cy: number };
const scr = (c: Cam, p: P): P => [W / 2 + c.s * (p[0] - c.cx), H / 2 + c.s * (p[1] - c.cy)];
const FIRE: P = [TREE_X - 40, 1250];
const SUNSET = { rim: "#ffd79a", shade: "#7a3f2c" }, NIGHT = { rim: "#ffa45a", shade: "#1d2c4a" };

/** light on a figure; u = 1 / camera zoom so edges stay the same width on screen */
export const Lit10: React.FC<{ id: string; dir: P; rim: string; shade: string; u?: number; rimS?: number; shadeO?: number; bloom?: number; children: React.ReactNode }> = ({ id, dir, rim, shade, u = 1, rimS = 0.75, shadeO = 0.4, bloom = 0.35, children }) => {
  const L = Math.hypot(dir[0], dir[1]) || 1, ux = dir[0] / L, uy = dir[1] / L, d = 18 * u;
  return (
    <g>
      <defs>
        <filter id={`fs-${id}`} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dx={ux * d} dy={uy * d} result="o" />
          <feComposite in="SourceAlpha" in2="o" operator="out" result="e" />
          <feGaussianBlur in="e" stdDeviation={8 * u} result="eb" />
          <feComposite in="eb" in2="SourceAlpha" operator="in" result="ei" />
          <feFlood floodColor={shade} floodOpacity={shadeO} />
          <feComposite in2="ei" operator="in" result="sh" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sh" /></feMerge>
        </filter>
        <filter id={`fb-${id}`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation={10 * u} result="a" /><feGaussianBlur in="SourceGraphic" stdDeviation={28 * u} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="a" /></feMerge></filter>
      </defs>
      <HeroRimLight id={`r-${id}`} color={rim} dir={dir} strength={rimS} width={6 * u} ink={4 * u}><g filter={`url(#fs-${id})`}>{children}</g></HeroRimLight>
      {bloom > 0 && <g style={{ mixBlendMode: "screen" }} opacity={bloom} filter={`url(#fb-${id})`}>{children}</g>}
    </g>
  );
};
/** soft contact shadow under a body lying on the ground (world units) */
const LieShadow: React.FC<{ id: string; x: number; y: number; len?: number; dx?: number; o?: number }> = ({ id, x, y, len = 500, dx = 30, o = 0.42 }) => (
  <g><defs><filter id={`ls-${id}`} x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation={9} /></filter></defs>
    <ellipse cx={x + len / 2 + dx} cy={y + 4} rx={len * 0.55} ry={20} fill="#1a0f08" opacity={o} filter={`url(#ls-${id})`} /></g>
);
const Dof: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => s <= 0 ? <>{children}</> : (
  <g><defs><filter id={`dof-${id}`} x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation={s} /></filter></defs><g filter={`url(#dof-${id})`}>{children}</g></g>
);
const SunGlow: React.FC<{ id: string; c: Cam; k?: number }> = ({ id, c, k = 1 }) => { const [x, y] = scr(c, SUN_P); return <MotivatedLight id={`sg-${id}`} x={x} y={y} color={SUN10} core={0.01} pool={520 * Math.sqrt(c.s)} intensity={0.55 * k} />; };
const FireGlow: React.FC<{ id: string; c: Cam; k?: number }> = ({ id, c, k = 1 }) => { const [x, y] = scr(c, FIRE); return <MotivatedLight id={`fg-${id}`} x={x} y={y} color="#ff8a3d" core={0.01} pool={560 * Math.sqrt(c.s)} intensity={0.5 * k} />; };
const Caption: React.FC<{ id: string; text: string }> = ({ id, text }) => (
  <g><defs><filter id={`cs-${id}`} x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation={7} /></filter></defs>
    <text x={540} y={330} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={74} fill="#000" opacity={0.55} filter={`url(#cs-${id})`}>{text}</text>
    <text x={540} y={330} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={74} fill="#fffaf2">{text}</text></g>
);

/* the couple, placed once in the world so the garden and the battlefield frames match exactly */
const LX = 315, LY = 1660;                                     // his feet; his head lands at (LX + 440, LY - 38)
const C_LIE: Cam = { s: 2.3, cx: 600, cy: 1560 }, C_FACE: Cam = { s: 5, cx: 728, cy: 1596 };
const C_HOOK: Cam = { s: 4, cx: 470, cy: 1250 }, C_SPIN: Cam = { s: 1.65, cx: 410, cy: 1450 }, C_WIDE: Cam = { s: 0.9, cx: 540, cy: 1060 };

const herProps = { look: HER10, hairBack: true, lashes: true, blush: 1, skirt: SKIRT10, hairD: HAIR_TOP10 } as const;


/* ================= POV: through his eyes, lying on his back, looking up ================= */
const INK = "#121416";
/** grass blades leaning in from the bottom and both sides of the frame, out of focus (we lie IN the grass) */
const PovEdges: React.FC<{ id: string; night?: boolean; f?: number }> = ({ id, night, f = 0 }) => {
  const c1 = night ? "#151a22" : "#2c5a28", c2 = night ? "#232a35" : "#4f8c3c";
  const row = (k: number) => <g key={k}><GrassBlades y={H + 40} n={40} seed={71 + k} h={440} c={c1} f={f} /><GrassBlades y={H + 40} n={18} seed={81 + k} h={300} c={c2} f={f} /></g>;
  return (
    <g><defs><filter id={`pe-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={12} /></filter></defs>
      <g filter={`url(#pe-${id})`}>
        {row(0)}
        <g transform={`translate(0 ${H}) rotate(-90) scale(1.78 1)`}>{row(1)}</g>
        <g transform={`translate(${W} 0) rotate(90) scale(1.78 1)`}>{row(2)}</g>
      </g></g>
  );
};
/** her face seen from below, leaning over him: front view, hair falling toward us around her face */
const HerAbove: React.FC<{ id: string }> = ({ id }) => {
  const cx = 520, cy = 860, R = 300;
  return (
    <g transform={`rotate(-10 ${cx} ${cy})`}>
      {/* her shoulder and blouse going off the left edge */}
      <path d="M-120,1500 C40,1240 220,1120 380,1130 L420,1300 C300,1340 160,1500 60,1760 Z" fill={HER10.top} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {/* hair hanging down toward us on both sides: behind the face */}
      <path d={`M${cx - 250},${cy - 230} C${cx - 400},${cy} ${cx - 380},${cy + 380} ${cx - 300},${cy + 640} Q${cx - 250},${cy + 600} ${cx - 220},${cy + 650} Q${cx - 190},${cy + 590} ${cx - 160},${cy + 630} C${cx - 190},${cy + 380} ${cx - 220},${cy + 150} ${cx - 160},${cy - 100} Z`} fill={HAIR10} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${cx + 250},${cy - 230} C${cx + 400},${cy} ${cx + 390},${cy + 360} ${cx + 320},${cy + 620} Q${cx + 270},${cy + 580} ${cx + 240},${cy + 630} Q${cx + 205},${cy + 570} ${cx + 175},${cy + 610} C${cx + 210},${cy + 360} ${cx + 230},${cy + 150} ${cx + 160},${cy - 100} Z`} fill={HAIR10} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={R} fill={HER10.skin} stroke={INK} strokeWidth={10} />
      {/* soft side-swept fringe */}
      <path d={`M${cx - 296},${cy - 40} C${cx - 330},${cy - 300} ${cx - 120},${cy - 380} ${cx + 40},${cy - 360} C${cx + 220},${cy - 340} ${cx + 330},${cy - 200} ${cx + 296},${cy - 20} C${cx + 250},${cy - 150} ${cx + 160},${cy - 210} ${cx + 60},${cy - 220} C${cx - 20},${cy - 150} ${cx - 140},${cy - 120} ${cx - 220},${cy - 160} C${cx - 250},${cy - 120} ${cx - 280},${cy - 80} ${cx - 296},${cy - 40} Z`} fill={HAIR10} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${cx - 200},${cy - 290} C${cx - 120},${cy - 330} ${cx},${cy - 330} ${cx + 80},${cy - 300} M${cx + 120},${cy - 300} C${cx + 200},${cy - 270} ${cx + 250},${cy - 200} ${cx + 260},${cy - 130}`} stroke="#a8714f" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* face: laughing closed eyes, blush, open smile */}
      <g stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round"><path d={`M${cx - 150},${cy + 10} q50,-60 100,0`} /><path d={`M${cx + 50},${cy + 10} q50,-60 100,0`} />
        <path d={`M${cx - 150},${cy + 6} l-20,-12 M${cx + 150},${cy + 6} l20,-12`} strokeWidth={8} /></g>
      <ellipse cx={cx - 175} cy={cy + 85} rx={52} ry={28} fill="#f08f9f" opacity={0.5} /><ellipse cx={cx + 175} cy={cy + 85} rx={52} ry={28} fill="#f08f9f" opacity={0.5} />
      <path d={`M${cx - 85},${cy + 110} Q${cx},${cy + 128} ${cx + 85},${cy + 110} Q${cx + 66},${cy + 205} ${cx},${cy + 208} Q${cx - 66},${cy + 205} ${cx - 85},${cy + 110} Z`} fill="#ffffff" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${cx - 40},${cy + 182} Q${cx},${cy + 168} ${cx + 40},${cy + 182} Q${cx},${cy + 206} ${cx - 40},${cy + 182} Z`} fill="#e9858f" />
    </g>
  );
};
/** his own arm reaching up into the frame from the bottom right, ribbon on the wrist */
const MyHand: React.FC<{ night?: boolean }> = ({ night }) => (
  <g>
    <path d="M1240,2040 L860,1230" stroke={INK} strokeWidth={196} strokeLinecap="round" />
    <path d="M1240,2040 L860,1230" stroke="#ffffff" strokeWidth={176} strokeLinecap="round" />
    <path d="M1240,2040 L1010,1560" stroke={INK} strokeWidth={232} strokeLinecap="round" />
    <path d="M1240,2040 L1010,1560" stroke={night ? HERO10N.top : "#e3e6e8"} strokeWidth={212} strokeLinecap="round" />
    <circle cx={822} cy={1130} r={104} fill="#ffffff" stroke={INK} strokeWidth={10} />
    {night && <g><ellipse cx={800} cy={1150} rx={60} ry={34} fill="#b3121c" opacity={0.85} transform="rotate(-30 800 1150)" /><circle cx={862} cy={1080} r={16} fill="#b3121c" /><ellipse cx={960} cy={1420} rx={40} ry={22} fill="#5b4f45" opacity={0.6} /></g>}
    <RibbonBow x={900} y={1300} r={-64} s={6} mud={night ? 1 : 0} />
  </g>
);
const PovGarden: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs><linearGradient id={`ps-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c58fa6" /><stop offset="0.5" stopColor="#f3b48e" /><stop offset="1" stopColor="#ffdca2" /></linearGradient>
      <filter id={`pb-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={5} /></filter></defs>
    <rect width={W} height={H} fill={`url(#ps-${id})`} />
    <MotivatedLight id={`${id}sun`} x={330} y={330} color="#fff1c6" core={0.01} pool={900} intensity={0.9} />
    <g filter={`url(#pb-${id})`}><Branch x={1180} y={120} a={160} s={1.3} seed={3} /><Branch x={-140} y={260} a={-10} s={1.1} seed={8} /></g>
    <Petals f={40} n={26} s={2} seed={23} />
    <Lit10 id={`${id}h`} dir={[-0.6, -1]} {...SUNSET} u={1} shadeO={0.32} bloom={0.25}><HerAbove id={id} /></Lit10>
    <Lit10 id={`${id}m`} dir={[-0.6, -1]} {...SUNSET} u={1} shadeO={0.32} bloom={0.25}><MyHand /></Lit10>
    <PovEdges id={id} f={40} /><Vignette id={`${id}v`} v={0.35} />
  </g>
);
const PovNight: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs><linearGradient id={`ps-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05080f" /><stop offset="0.6" stopColor="#111a29" /><stop offset="1" stopColor="#2a2633" /></linearGradient>
      <radialGradient id={`pf-${id}`}><stop offset="0" stopColor="#ff8a3d" stopOpacity={0.75} /><stop offset="0.5" stopColor="#c4502a" stopOpacity={0.3} /><stop offset="1" stopColor="#c4502a" stopOpacity={0} /></radialGradient></defs>
    <rect width={W} height={H} fill={`url(#ps-${id})`} />
    <ellipse cx={0} cy={1920} rx={950} ry={760} fill={`url(#pf-${id})`} style={{ mixBlendMode: "screen" }} />
    <MotivatedLight id={`${id}fire`} x={40} y={1760} color="#ff8a3d" core={0.01} pool={1300} intensity={1} /><MotivatedLight id={`${id}fire2`} x={1080} y={300} color="#ff9a4a" core={0.01} pool={700} intensity={0.35} />
    <g opacity={1} style={{ mixBlendMode: "screen" }}><FireSmoke id={`${id}s1`} x={300} y={1500} s={2.2} f={20} /><FireSmoke id={`${id}s2`} x={820} y={900} s={2.6} f={50} /></g>
    <AshFall10 f={30} n={80} />
    <Lit10 id={`${id}m`} dir={[-1, 0.6]} {...NIGHT} u={1} shadeO={0.55} bloom={0.15}><MyHand night /></Lit10>
    <PovEdges id={id} night f={0} />
    <rect width={W} height={H} fill="#34507a" opacity={0.2} style={{ mixBlendMode: "multiply" }} /><Vignette id={`${id}v`} v={0.5} />
  </g>
);

export type Key = { name: string; t: string; cam: string; el: React.FC<{ id: string }> };
export const KEYS: Key[] = [
  { name: "1 · Hook: her laugh", t: "0.0–3.0 s", cam: "low, close, sun behind her; slow push-in", el: ({ id }) => (
    <g>
      <Dof id={id} s={7}><SideCam {...C_HOOK}><SetGarden f={30} id={`${id}g`} /></SideCam></Dof>
      <SideCam {...C_HOOK}><Lit10 id={`${id}h`} dir={[-1, -0.3]} {...SUNSET} u={1 / C_HOOK.s}>
        <Person10 x={430} y={1660} {...herProps} sway={1} drape={-10} eye="shut" happy mouth="grin" tilt={-10} armF={[[30, -300], [70, -250]]} />
      </Lit10></SideCam>
      <SunGlow id={id} c={C_HOOK} k={1.2} /><GrassFore f={30} o={0.6} /><Vignette id={`${id}v`} v={0.35} />
      <Caption id={id} text="Everything was perfect." />
    </g>) },
  { name: "2 · The spin", t: "3.0–6.0 s", cam: "side view, sun between their heads; camera slowly circles", el: ({ id }) => (
    <g>
      <SideCam {...C_SPIN}><SetGarden f={60} id={`${id}g`} />
        {[[300, 1], [520, -1]].map(([x, k]) => <ellipse key={x} cx={x + 40} cy={1700} rx={130} ry={26} fill="#2a1a0e" opacity={0.3} />)}
        <Lit10 id={`${id}m`} dir={[-0.4, -1]} {...SUNSET} u={1 / C_SPIN.s}><Person10 x={300} y={1660} look={HERO10} eye="shut" happy mouth="grin" lean={-7} tilt={-8} armF={[[52, -300], [108, -318]]} /></Lit10>
        <Lit10 id={`${id}w`} dir={[0.4, -1]} {...SUNSET} u={1 / C_SPIN.s}><Person10 x={520} y={1660} flip {...herProps} sway={1.4} drape={-30} eye="shut" happy mouth="grin" lean={-7} tilt={-10} armF={[[52, -300], [108, -318]]} /></Lit10>
      </SideCam>
      <SunGlow id={id} c={C_SPIN} k={1.1} /><Vignette id={`${id}v`} v={0.3} />
    </g>) },
  { name: "3 · The ribbon", t: "6.0–8.0 s", cam: "insert close-up, background melted into sunset bokeh", el: ({ id }) => (
    <g>
      <SetGardenBokeh f={30} id={`${id}b`} />
      <Lit10 id={`${id}r`} dir={[-0.6, -1]} {...SUNSET} u={0.4}>
        <g>
          {/* his forearm across the frame from the right, sleeve rolled back; her hands come up from below and pull the bow */}
          <path d="M1200,1010 L560,1000 Q500,1000 500,1060 Q500,1120 560,1120 L1200,1140 Z" fill="#ffffff" stroke="#121416" strokeWidth={9} strokeLinejoin="round" />
          <path d="M1200,996 L900,1002 Q884,1074 900,1142 L1200,1150 Z" fill="#e3e6e8" stroke="#121416" strokeWidth={9} strokeLinejoin="round" />
          <circle cx={450} cy={1058} r={78} fill="#ffffff" stroke="#121416" strokeWidth={9} />
          <RibbonBow x={640} y={1060} r={-84} s={4.6} />
          {[[[360, 1980], [566, 1180]], [[920, 1980], [736, 1186]]].map(([a, b], k) => <g key={k}>
            <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke="#121416" strokeWidth={122} strokeLinecap="round" /><path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke={HER10.top} strokeWidth={104} strokeLinecap="round" />
            <path d={`M${a[0]},${a[1]} L${(a[0] + b[0] * 2) / 3},${(a[1] + b[1] * 2) / 3}`} stroke="#eadfd2" strokeWidth={40} strokeLinecap="round" opacity={0.6} transform="translate(30 0)" />
            <circle cx={b[0]} cy={b[1] - 20} r={60} fill={HER10.skin} stroke="#121416" strokeWidth={9} /></g>)}
        </g>
      </Lit10>
      <MotivatedLight id={`${id}k`} x={260} y={420} color={SUN10} core={0.01} pool={900} intensity={0.5} /><Vignette id={`${id}v`} v={0.35} />
    </g>) },
  { name: "4 · Lying in the grass", t: "8.0–10.5 s", cam: "low side view at grass height; slow push-in", el: ({ id }) => (
    <g>
      <Dof id={id} s={1.5}><SideCam {...C_LIE}><SetGarden f={90} id={`${id}g`} /></SideCam></Dof>
      <SideCam {...C_LIE}>
        <LieShadow id={`${id}a`} x={LX} y={LY} /><LieShadow id={`${id}b`} x={LX - 70} y={LY - 60} o={0.25} />
        <Lit10 id={`${id}w`} dir={[-1, -0.6]} {...SUNSET} u={1 / C_LIE.s}><SheLies x={LX + 10} y={LY - 26} /></Lit10>
        <Lit10 id={`${id}m`} dir={[-1, -0.6]} {...SUNSET} u={1 / C_LIE.s}><HeLies x={LX} y={LY} tilt={-28} /></Lit10>
        <Flower x={LX + 340} y={LY - 90} r={-35} s={1} />
      </SideCam>
      <SunGlow id={id} c={C_LIE} /><GrassFore f={90} /><Vignette id={`${id}v`} v={0.32} />
    </g>) },
  { name: "5 · Through his eyes", t: "10.5–13.3 s", cam: "his POV lying in the grass: she leans over and laughs; his hand reaches for her cheek", el: ({ id }) => <PovGarden id={id} /> },
  { name: "6 · HARD CUT (music stops)", t: "13.3–16.0 s", cam: "the same POV to the pixel: night sky, smoke, his bloody hand, nobody there", el: ({ id }) => <PovNight id={id} /> },
  { name: "7 · He understands", t: "16.0–19.0 s", cam: "close on his face, the same angle as the garden; he stares up", el: ({ id }) => (
    <g>
      <Dof id={id} s={6}><SideCam {...C_FACE}><SetField f={0} id={`${id}f`} /></SideCam></Dof>
      <SideCam {...C_FACE}>
        <Lit10 id={`${id}m`} dir={[1, -0.4]} {...NIGHT} u={1 / C_FACE.s} shadeO={0.55} bloom={0.2}><HeLies x={LX} y={LY} look={HERO10N} tilt={-14} mouth="flat" eye="open" dirt={1} mud={1} brow={0.4} /></Lit10>
      </SideCam>
      <FireGlow id={id} c={C_FACE} k={0.7} /><FieldLight10 f={0} /><MudFore f={0} o={0.5} />
    </g>) },
  { name: "8 · Her place is empty", t: "19–23 s", cam: "the lying frame again, night; slow drift down to the ribbon", el: ({ id }) => (
    <g>
      <Dof id={id} s={1.5}><SideCam {...C_LIE}><SetField f={40} id={`${id}f`} /></SideCam></Dof>
      <SideCam {...C_LIE}>
        <LieShadow id={`${id}a`} x={LX} y={LY} o={0.5} />
        <BloodPool x={LX + 320} y={LY + 4} k={1} w={110} />
        <HelmetDown x={LX + 120} y={LY + 30} r={-12} s={1} />
        <Lit10 id={`${id}m`} dir={[1, -0.4]} {...NIGHT} u={1 / C_LIE.s} shadeO={0.55} bloom={0.2}><HeLies x={LX} y={LY} look={HERO10N} tilt={-14} mouth="flat" eye="open" dirt={1} mud={1} holdM={<ChestWound k={1} />} /></Lit10>
      </SideCam>
      <FireGlow id={id} c={C_LIE} /><FieldLight10 f={40} /><MudFore f={40} />
    </g>) },
  { name: "9 · Pull-back over the fallen", t: "23–29 s", cam: "rises and pulls back to the wide; fades to black", el: ({ id }) => (
    <g>
      <SideCam {...C_WIDE}><SetField f={80} id={`${id}f`} />
        {([[-260, 1820, 1, false], [760, 1770, 1.05, true], [880, 2080, 1.15, false], [-60, 2130, 1.2, true]] as [number, number, number, boolean][]).map(([x, y, s, fl], i) => (
          <g key={i} transform={fl ? `translate(${2 * x + 490 * s} 0) scale(-1 1)` : undefined}>
            <LieShadow id={`${id}s${i}`} x={x} y={y} len={490 * s} o={0.5} />
            <Lit10 id={`${id}d${i}`} dir={[1, -0.4]} {...NIGHT} u={1} shadeO={0.5} bloom={0}><HeLies x={x} y={y} s={s} look={SOLDIER10} ribbon={false} mouth="flat" eye="shut" /></Lit10>
            <HelmetDown x={x + 560 * s} y={y + 10} r={20} s={s} />
          </g>))}
        <LieShadow id={`${id}a`} x={LX} y={LY} o={0.5} /><BloodPool x={LX + 320} y={LY + 4} k={1} w={110} />
        <Lit10 id={`${id}m`} dir={[1, -0.4]} {...NIGHT} u={1} shadeO={0.5} bloom={0.25}><HeLies x={LX} y={LY} look={HERO10N} tilt={-14} mouth="flat" eye="open" mud={1} holdM={<ChestWound k={1} />} /></Lit10>
        <HelmetDown x={LX + 120} y={LY + 30} r={-12} s={1} />
      </SideCam>
      <FireGlow id={id} c={C_WIDE} k={1.2} /><FieldLight10 f={80} />
    </g>) },
];
void HAIR10;

export const Day10Key: React.FC<{ i: number }> = ({ i }) => { const K = KEYS[i]; return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision"><K.el id={`k${i}`} /></svg></AbsoluteFill>; };
export const D10KS_W = 2840, D10KS_H = 2300;
/** all key frames on one sheet, 4 across, with time + camera notes */
export const Day10KeysSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#1c1f22" }}><svg viewBox={`0 0 ${D10KS_W} ${D10KS_H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
    <text x={40} y={64} fontFamily={BOLD} fontWeight={800} fontSize={40} fill="#f1f3f4">Day 10 · LAST THOUGHT · lit key frames (one per shot)</text>
    {KEYS.map((K, i) => { const x = 40 + (i % 5) * 560, y = 100 + Math.floor(i / 5) * 1100; return (
      <g key={i}>
        <svg x={x} y={y} width={540} height={960} viewBox={`0 0 ${W} ${H}`}><rect width={W} height={H} fill="#000" /><K.el id={`s${i}`} /></svg>
        <text x={x} y={y + 1000} fontFamily={BOLD} fontWeight={800} fontSize={27} fill="#f1f3f4">{K.name} <tspan fill="#ffb36b">{K.t}</tspan></text>
        <text x={x} y={y + 1036} fontFamily={BOLD} fontWeight={600} fontSize={17} fill="#b9bec4">{K.cam}</text>
      </g>); })}
  </svg></AbsoluteFill>
);
