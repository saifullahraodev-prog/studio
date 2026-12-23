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
import { SetGarden, SetGardenBokeh, SetField, SideCam, FieldLight10, MudFore, GrassFore, SUN_P, SUN10, TREE_X } from "./day10-sets";
import { RibbonBow, Flower, ChestWound, BloodPool, HelmetDown } from "./day10-props";
import { Person10, HeLies, SheLies, HER10, HERO10, HERO10N, SOLDIER10, HAIR_TOP10, SKIRT10, HAIR10 } from "./day10-cast";

type P = [number, number]; type Cam = { s: number; cx: number; cy: number };
export const scr = (c: Cam, p: P): P => [W / 2 + c.s * (p[0] - c.cx), H / 2 + c.s * (p[1] - c.cy)];
export const FIRE: P = [TREE_X - 40, 1250];
export const SUNSET = { rim: "#ffd79a", shade: "#7a3f2c" }, NIGHT = { rim: "#ffa45a", shade: "#1d2c4a" };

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
export const LieShadow: React.FC<{ id: string; x: number; y: number; len?: number; dx?: number; o?: number }> = ({ id, x, y, len = 500, dx = 30, o = 0.42 }) => (
  <g><defs><filter id={`ls-${id}`} x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation={9} /></filter></defs>
    <ellipse cx={x + len / 2 + dx} cy={y + 4} rx={len * 0.55} ry={20} fill="#1a0f08" opacity={o} filter={`url(#ls-${id})`} /></g>
);
export const Dof: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => s <= 0 ? <>{children}</> : (
  <g><defs><filter id={`dof-${id}`} x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation={s} /></filter></defs><g filter={`url(#dof-${id})`}>{children}</g></g>
);
export const SunGlow: React.FC<{ id: string; c: Cam; k?: number }> = ({ id, c, k = 1 }) => { const [x, y] = scr(c, SUN_P); return <MotivatedLight id={`sg-${id}`} x={x} y={y} color={SUN10} core={0.01} pool={520 * Math.sqrt(c.s)} intensity={0.55 * k} />; };
export const FireGlow: React.FC<{ id: string; c: Cam; k?: number }> = ({ id, c, k = 1 }) => { const [x, y] = scr(c, FIRE); return <MotivatedLight id={`fg-${id}`} x={x} y={y} color="#ff8a3d" core={0.01} pool={560 * Math.sqrt(c.s)} intensity={0.5 * k} />; };
export const Caption: React.FC<{ id: string; text: string }> = ({ id, text }) => (
  <g><defs><filter id={`cs-${id}`} x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation={7} /></filter></defs>
    <text x={540} y={330} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={74} fill="#000" opacity={0.55} filter={`url(#cs-${id})`}>{text}</text>
    <text x={540} y={330} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={74} fill="#fffaf2">{text}</text></g>
);

/* the couple, placed once in the world so the garden and the battlefield frames match exactly */
export const LX = 315, LY = 1660;                                     // his feet; his head lands at (LX + 440, LY - 38)
export const C_LIE: Cam = { s: 2.3, cx: 600, cy: 1560 }, C_FACE: Cam = { s: 5, cx: 728, cy: 1596 };
export const C_HOOK: Cam = { s: 4, cx: 470, cy: 1250 }, C_SPIN: Cam = { s: 1.65, cx: 410, cy: 1450 }, C_WIDE: Cam = { s: 0.9, cx: 540, cy: 1060 };

export const herProps = { look: HER10, hairBack: true, lashes: true, blush: 1, skirt: SKIRT10, hairD: HAIR_TOP10 } as const;


/* ================= OVER HIS SHOULDER: camera on the grass by his head, she leans over him ================= */
export const C_OTS: Cam = { s: 4.2, cx: 760, cy: 1540 };
const SITLEGS = { F: [[-110, -250], [-220, -214]] as P[], B: [[-90, -240], [-200, -208]] as P[], off: 0 };
/** she props herself up beside him and leans over his face; (x, y) = her feet frame, hip on the ground at y - 214 */
export const HerLeaning: React.FC<{ x: number; y: number; eye?: "soft" | "open" }> = ({ x, y, eye = "soft" }) => (
  <Person10 x={x} y={y} {...herProps} lean={50} tilt={40} drape={-92} sway={0.3} eye={eye} mouth="grin"
    legsCustom={SITLEGS as never} armF={[[44, -236], [66, -178]]} armB={[[-12, -292], [-30, -214]]} />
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
  { name: "5 · She leans over him", t: "10.5–13.3 s", cam: "over his shoulder at grass height: his head soft in front, she smiles down at him", el: ({ id }) => (
    <g>
      <Dof id={id} s={4}><SideCam {...C_OTS}><SetGarden f={150} id={`${id}g`} /></SideCam></Dof>
      <SideCam {...C_OTS}><Lit10 id={`${id}w`} dir={[-1, -0.6]} {...SUNSET} u={1 / C_OTS.s}><HerLeaning x={587} y={1779} /></Lit10></SideCam>
      <Dof id={`${id}f`} s={3}><SideCam {...C_OTS}><Lit10 id={`${id}m`} dir={[-1, -0.6]} {...SUNSET} u={1 / C_OTS.s}><HeLies x={LX} y={LY} tilt={-10} mouth="grin" /></Lit10></SideCam></Dof>
      <SunGlow id={id} c={C_OTS} k={1.1} /><GrassFore f={150} o={0.7} /><Vignette id={`${id}v`} v={0.32} />
    </g>) },
  { name: "6 · HARD CUT (music stops)", t: "13.3–16.0 s", cam: "the same frame to the pixel: night, smoke, the space above him is empty", el: ({ id }) => (
    <g>
      <Dof id={id} s={4}><SideCam {...C_OTS}><SetField f={0} id={`${id}f`} /></SideCam></Dof>
      <Dof id={`${id}h`} s={3}><SideCam {...C_OTS}><Lit10 id={`${id}m`} dir={[1, -0.4]} {...NIGHT} u={1 / C_OTS.s} shadeO={0.55} bloom={0.2}><HeLies x={LX} y={LY} look={HERO10N} tilt={-10} mouth="flat" eye="open" dirt={1} mud={1} /></Lit10></SideCam></Dof>
      <FireGlow id={id} c={C_OTS} k={0.9} /><FieldLight10 f={0} /><MudFore f={0} o={0.5} />
    </g>) },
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
