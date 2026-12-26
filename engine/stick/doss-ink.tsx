// Stickbelievable Short #28: Desmond Doss, the true story behind Hacksaw Ridge (script approved 2026-12-25). Ink stickman, rig v17, real clothes.
// v2 (owner 2026-12-25): a WAR story tone (overcast camp, lamp-lit barracks, canvas tent, smoke / fire / night / dawn on the ridge, every set
// different), real emotion (nobody smiles: grim, fear, pain, strain, prayer, guilt, relief), and every shot follows the one before it.
// Red ONLY on Doss's medic cross and the SAVED counter; never blood (white bandages). Layout: design px = screen px at zoom 1. Captions y 380-560.
// Beat lengths are estimates (owner's ~2.65 words/s) until the voice arrives; every shot scales its keys to its real length with mk().
import React from "react";
import { fontFamily } from "../shipguy/scenes";
import { kk, lerp, ShotFn } from "./benz";
import { Screen } from "./cine";
import type { Light } from "./cine";
import { Bubble } from "./emu-kit";
import { Burst, Tag } from "./graham";
import type { InkExpr, InkKit, InkPose, InkWound } from "./ink";
import { Ink, InkHand, INKC, inkStand } from "./ink";
import { fc, Shade, WDefs } from "./ink-world";
import { InkHatArt } from "./ink-wear";
import { Barracks, Blast, Boot, BULLY, BULLY2, BULLY_HELMET, Bunk, Cliff, Coil, DOSS, DOSS_CAMP, GI, GIX, GLOVER, GLOVER_CAMP, RED, Rifle, Rope, SARGE, Smoke, Stump } from "./doss-kit";
import { Bible2, BlastLight, Crossfire, FarBursts, Hurt, MuzzleRow, NightBlast, SunRays } from "./doss-world";
import { Ash, Barracks2, Crate, Embers, FireGlow, Flare, Grime, Lantern, Mud, NightVeil, Poncho, Ridge, Sky2, Tent, Tracers, WFar, Wire, WMid, WNear } from "./doss-world";
import type { SkyK } from "./doss-world";
import { popS } from "./morgan";
import { act, fly, gait, kick, say, spr } from "./motion";
import { Tx } from "./saccharin-kit";
import type { Cam } from "./ShortVideo";
import { Counter } from "./sully-kit";

type V2 = [number, number];
const sn = Math.sin, ink = INKC.ink;
// real beat lengths from the owner's voice (2026-12-25, 30-fps units): every key below sits on its word
export const DOSS_D = [148, 132, 140, 120, 142, 140, 156, 112, 201, 95, 117, 106, 144];
export const DOSS_LINES = [
  "He refused to carry a gun in the middle of a war. Why?", "Because he believed saving a life mattered more than taking one.", "So he became a medic. The other soldiers threw shoes at him.",
  "His captain wanted him gone. But he told him...", "\"I will be right by your side, saving life while you take life.\"", "Then they climbed a cliff in Okinawa, straight into enemy fire.",
  "The others were driven back. Seventy-five wounded men were left on top.", "He stayed. No gun, and not enough rope.", "He lowered one man down. \"Please, Lord... help me get one more.\" (2 s silence)",
  "For twelve hours, he kept going back.", "Seventy-five men. Even some who had laughed at him.", "And the captain who wanted him gone? Saved too.", "Not one bullet. Just a rope. Do you know his name?"];
const mk = (i: number, d: number) => (f: number) => (f / DOSS_D[i]) * d;
const CounterAt: React.FC<{ v: number; t: number; pop: number; k?: number }> = ({ v, t, pop, k = 1 }) => <g transform="translate(905 700)"><Counter v={v} label="SAVED" s={0.62} pulse={Math.max(0, kick(t, pop)) * 0.8} k={k} c={RED} /></g>;
const face = (t: number, keys: [number, InkExpr][], ph = 0) => fc(t, keys, ph);
const sb = (x0: number, g: number, s: number, wx: number, wy: number): V2 => [(wx - x0) / s, (wy - g) / s];

// a figure lying on its back, head to the left; up = how far the upper body is raised (degrees)
// v4 (owner: "wounded soldiers should look more wounded"): every casualty gets real field dressings (WOUNDS cycles leg / chest / arm sling / head),
// dark dried stains (never bright red), torn cloth, soot; the hurt ones writhe a little instead of lying still
const WOUNDS: InkWound[] = [{ legR: 0.55, tear: true, dirt: 1 }, { chest: true, dirt: 1 }, { armR: 0.5, sling: true, dirt: 1 }, { legL: 0.5, legR: 0.6, dirt: 1, tear: true }, { chest: true, armL: 0.5, dirt: 1 }];
const wnd = (n: number) => WOUNDS[((n % WOUNDS.length) + WOUNDS.length) % WOUNDS.length];
const Lying: React.FC<{ id: string; x: number; y: number; s: number; t: number; kit: InkKit; f: InkExpr; up?: number; pose?: InkPose; look?: V2; ph?: number; band?: boolean; eye?: boolean; w?: InkWound; writhe?: number; flip?: boolean }> = ({ id, x, y, s, t, kit, f, up = 0, pose = {}, look = [2, -6], ph = 0, band, eye, w, writhe = 0, flip }) => {
  const wr = writhe * sn(t * 0.09 + ph * 1.7);
  return <g transform={`translate(${x} ${y - 15 * s}) rotate(${flip ? 90 - up - wr * 3 : -90 + up + wr * 3})`}><Ink id={id} x={0} y={0} s={s} t={t} kit={kit} flip={flip} pose={{ legR: [4 + wr * 10, 2 + wr * 14], legL: [-4, 6], armR: [14 + wr * 18, 10], armL: [-10, 16], ...pose }} {...face(t, [[0, f]], ph)} look={look} shadow={false} wound={w ?? wnd(ph)} headProp={<Hurt band={band} eye={eye} cut={ph % 2 === 1} look={look} />} /></g>; };
// a soldier hanging in the two-loop sling. v5 (owner: "the lowering looks sloppy"): he faces the rock (flip), sits in the two loops (one
// under each thigh, knot in front of his chest), both fists on the rope above the knot, boots walking down the rock face; the rope runs
// straight up from his hands; the whole body swings a little round the rope. (x, y) = his hips' ground point; returns the rope top point.
const HANG_KNOT: V2 = [62, -232], HANG_TOP: V2 = [66, -430];
const Hanging: React.FC<{ id: string; x: number; y: number; s: number; t: number; kit: InkKit; keys: [number, InkExpr][]; look?: V2; walk?: number; w?: InkWound }> = ({ id, x, y, s, t, kit, keys, look = [-4, -9], walk = 0, w }) => {
  const sw = 1.6 * sn(t * 0.05), st = sn(walk * 0.16), top: V2 = [x - HANG_TOP[0] * s, y + HANG_TOP[1] * s];
  // two snug loops, one round each thigh near the hip (the thigh runs forward-down at the legR angle), joined at the chest knot
  const loops = <g fill="none" strokeLinecap="round" strokeLinejoin="round">{[[30, -134, -32], [26, -126, -40]].map(([lx, ly, a], i) => {
      const d = `M${HANG_KNOT[0]} ${HANG_KNOT[1]} L${lx + 8} ${ly - 14}`;
      return <g key={i}><path d={d} stroke={ink} strokeWidth={8} /><path d={d} stroke="#D9BC80" strokeWidth={4.5} />
        <ellipse cx={lx} cy={ly} rx={9} ry={17} transform={`rotate(${a} ${lx} ${ly})`} stroke={ink} strokeWidth={8} /><ellipse cx={lx} cy={ly} rx={9} ry={17} transform={`rotate(${a} ${lx} ${ly})`} stroke="#D9BC80" strokeWidth={4.5} /></g>; })}
    <path d={`M${HANG_KNOT[0]} ${HANG_KNOT[1]} L${HANG_TOP[0]} ${HANG_TOP[1]}`} stroke={ink} strokeWidth={9} /><path d={`M${HANG_KNOT[0]} ${HANG_KNOT[1]} L${HANG_TOP[0]} ${HANG_TOP[1]}`} stroke="#D9BC80" strokeWidth={5} />
    <circle cx={HANG_KNOT[0]} cy={HANG_KNOT[1]} r={8} fill="#D9BC80" stroke={ink} strokeWidth={3} /></g>;
  return <g transform={`rotate(${sw} ${top[0]} ${top[1]})`}><Ink id={id} x={x} y={y} s={s} t={t} flip kit={kit} pose={{ lean: -2, hipY: 0, legR: [58, -52], legL: [50, -40], footR: [72, -24 - 26 * Math.max(0, st)], footL: [70, -40 - 26 * Math.max(0, -st)], tR: [HANG_TOP[0], -318], tL: [HANG_TOP[0], -276] }}
    {...face(t, keys, 1)} look={look} gripR="fist" gripL="fist" shadow={false} mid={loops} wound={w ?? { legR: 0.5, tear: true, dirt: 1 }} headProp={<Hurt cut look={look} />} /></g>; };
export const hangTop = (x: number, y: number, s: number): V2 => [x - HANG_TOP[0] * s, y + HANG_TOP[1] * s];

// ---------------------------------------------------------------- training camp, overcast (1)
const Camp: React.FC<{ id: string; t: number; g?: number }> = ({ id, t, g = 1400 }) => <g>
  <WFar id={`${id}f`} k="camp"><Sky2 k="camp" id={`${id}s`} t={t} sun={[860, 260]} /><Ridge k="camp" y={1080} /></WFar>
  <WMid id={`${id}m`} k="camp"><g transform="translate(0 70) scale(1 0.92)"><Barracks y={g} /></g><rect x={-900} y={600} width={2900} height={g - 520} fill="#A8C0D4" opacity={0.28} />
    {[0, 1, 2, 3, 4].map((i) => { const x = -200 + ((t * 3.2 + i * 230) % 1500), s = 0.72, y = g + 60; return <g key={i}><Ink id={`${id}r${i}`} x={x} y={y} s={s} t={t} kit={GI(i)} pose={{ ...gait((t * 3.2) / s + i * 40, { arms: 0.4 }), tR: [30, -220] }} face="grim" gripR="fist" />
      <g transform={`translate(${x + 30 * s} ${y - 220 * s}) rotate(-74) scale(${s * 0.9})`}><Rifle /></g></g>; })}</WMid>
  <path d={`M-900 ${g} Q 540 ${g - 30} 2000 ${g} V2700 H-900 Z`} fill="#C8B98A" stroke={ink} strokeWidth={5} /><path d={`M-900 ${g + 40} Q 540 ${g + 10} 2000 ${g + 40}`} fill="none" stroke="#9E8E68" strokeWidth={8} opacity={0.7} /></g>;

// 1. HOOK: an officer shoves a rifle at him in front of the drilling men; his open hands stay open; it drops in the dirt
const Hook: React.FC<{ t: number; d: number }> = ({ t, d }) => {
  const m = mk(0, d), push = spr(t, -12), shove = m(46), drop = shove + 6, G = 1990, S = 2.6, rx = lerp(300, 360, push) + 26 * spr(t, shove) * (t < drop ? 1 : 0);
  const r = fly(t, drop, [rx, 1470], [-0.6, -1.5], { g: 0.9, spin: -1.2 }), held = t < drop, ox = 220;
  const O = act(inkStand(t, 0.4, { lean: 6 + 6 * push }), inkStand(t, 0.4, { lean: -2, armR: [60, 50], armL: [-30, 90] }), t, drop + 2, 0.1);
  const opose: InkPose = held ? { ...O, tR: sb(ox, G, S, rx + 10, 1478), tL: sb(ox, G, S, rx + 196, 1466) } : O;
  const dp: InkPose = { ...inkStand(t, 0.7, { lean: -2 }), tR: [52 + 4 * sn(t * 0.05), -258 + 10 * kick(t, shove)], tL: [34, -246 + 8 * kick(t, shove)] };
  return <g><WDefs /><Camp id="d1" t={t} />
    <Shade x={300} y={G} rx={200} /><Shade x={860} y={G} rx={200} />
    {held && <g transform={`translate(${rx} 1470)`}><Rifle s={1.5} /></g>}
    <Ink id="d1o" x={ox} y={G} s={S} t={t} kit={{ ...SARGE, wear: { ...SARGE.wear!, hat: undefined }, hair: "side", hairC: "#3A2A20" }} pose={opose} {...face(t, [[0, "angry"], [drop + 2, "furious"]], 1)} talk={say(m(8), m(40), 0.3)(t) * 0.8 + say(drop + 4, m(100), 0.6)(t)} look={[8, 0]} gripR={held ? "fist" : "open"} gripL={held ? "fist" : "point"} shadow={false} />
    <Ink id="d1d" x={860} y={G} s={S} t={t} flip kit={DOSS_CAMP} pose={dp} {...face(t, [[0, "grim"], [shove, "worried"], [drop + 6, "grim"]], 2)} look={t > m(112) ? [2, 1] : [8, 1]} gripR="open" gripL="open" shadow={false} />
    {!held && r[1] < 2200 && <g transform={`translate(${r[0]} ${r[1]}) rotate(${r[2]})`}><Rifle s={1.5} /></g>}
  </g>;
};
const S1: ShotFn = ({ t, d }) => <Hook t={t} d={d} />;

// 2. that night: he reads his Bible by the lamp; the rifle he will not touch leans in the dark behind him
const BK: V2 = [80, -146];  // where the open Bible sits, in his body space (just above his knees)
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), G = 2300, S = 2.7, look: V2 = t > m(90) && t < m(104) ? [-6, 2] : [7, 10];
  return <g><WDefs /><Barracks2 id="d2" t={t} lamp={[880, 1180]}><g transform="translate(150 1640) rotate(-82)"><Rifle s={1.3} /></g></Barracks2>
    <g transform="translate(880 1640)"><Crate /></g>
    {/* v4 (owner: "the Bible looks sloppy"): a real open pocket Bible held in BOTH hands at the chest, tilted up to his eyes; his thumbs on the pages */}
    <g transform={`translate(${430 - 190 * S / 3.2} ${G - 340 * S / 3.2}) scale(${S / 3.2})`}><rect x={0} y={0} width={330} height={340} rx={8} fill="#5E4A30" stroke={ink} strokeWidth={8} /><rect x={-8} y={-14} width={346} height={34} rx={6} fill="#6E5838" stroke={ink} strokeWidth={7} />
      {[24, 306].map((x) => <rect key={x} x={x - 14} y={40} width={28} height={260} fill="#8A8676" stroke={ink} strokeWidth={4} opacity={0.8} />)}<rect x={140} y={22} width={50} height={36} rx={5} fill="#B9A66A" stroke={ink} strokeWidth={4} /></g>
    <Ink id="d2d" x={430} y={G} s={S} t={t} kit={DOSS_CAMP} pose={{ ...inkStand(t, 0.3, { lean: 18, tilt: 14, hipY: -43 }), footR: [74, 0], footL: [62, -2], tR: [BK[0] + 12, BK[1] + 12], tL: [BK[0] - 22, BK[1] + 18] }} {...face(t, [[0, "grim"], [m(90), "worried"], [m(104), "pray"]], 2)} look={look} gripR="fist" gripL="fist" shadow={false} />
    {/* v6 (owner: "hold the book correctly"): the open Bible rests on his knees, his hands under its lower corners, both thumbs on the pages */}
    <g transform={`translate(${430 + BK[0] * S} ${G + (BK[1] + 0.8 * sn(t * 0.05)) * S}) rotate(-18) scale(${S * 0.62})`}><Bible2 t={t} />
      {[[-50, 14, 20], [50, 14, -20]].map(([x, y, a]) => <ellipse key={x} cx={x} cy={y} rx={11} ry={6} transform={`rotate(${a} ${x} ${y})`} fill={INKC.paper} stroke={ink} strokeWidth={3.4} />)}</g>
    <NightVeil id="d2" k={0.3} light={[880, 1180]} r={700} />
    <Screen><Tag x={60} y={640} k={kk(t, m(94), m(104))} text="'THOU SHALT NOT KILL'" size={38} /></Screen></g>;
};

// 3. the barracks at night: he kneels in prayer at his bunk; a man throws boots at his back and laughs
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), G = 1860, S = 2.3, th = [m(80), m(100)], hits = th.map((x) => x + 9), flinch = hits.reduce((a, h) => a + Math.max(0, kick(t, h)), 0), hurt = hits.some((h) => t > h && t < h + 14);
  const throwArm = (t0: number) => act(inkStand(t, 0.4, { armR: [-40, 70] }), inkStand(t, 0.4, { lean: 8, armR: [110, 20] }), t, t0, 0.2);
  const T = t < th[0] - 8 ? inkStand(t, 0.4, { armR: [-10, 30] }) : t < th[1] - 10 ? (t < th[0] + 14 ? throwArm(th[0]) : inkStand(t, 0.4, { armR: [-40, 70] })) : throwArm(th[1]);
  return <g><WDefs /><Barracks2 id="d3" t={t} lamp={[620, 760]} />
    <Bunk x={-160} y={1700} /><Bunk x={1060} y={1700} />
    <Shade x={430} y={G} rx={160} c="#1A0E06" /><Shade x={770} y={G} rx={150} c="#1A0E06" /><Shade x={990} y={G} rx={150} c="#1A0E06" />
    <Ink id="d3d" x={430} y={G} s={S} t={t} flip kit={DOSS_CAMP} pose={{ ...inkStand(t, 0.1, { lean: 12, tilt: 10 + 5 * flinch, hipY: -86 }), footR: [40, 0], footL: [-34, 0], tR: [36, -150], tL: [32, -142] }} face={hurt ? "pain" : "pray"} look={[4, 6]} gripR="fist" gripL="fist" shadow={false} talk={hurt ? 0 : say(m(4), d, 0.2, 0.3)(t) * 0.3} />
    <Ink id="d3b" x={770} y={G} s={S} t={t} flip kit={BULLY} pose={T} {...face(t, [[0, "smug"], [th[0] + 8, "laugh"], [m(92), "smug"], [th[1] + 8, "laugh"]], 1)} look={[8, 0]} gripR={t < th[0] - 2 || (t > th[0] + 2 && t < th[1] - 2) ? "fist" : "open"} shadow={false} />
    <Ink id="d3c" x={990} y={G} s={S} t={t} flip kit={BULLY2} pose={act(inkStand(t, 0.8, { armR: [-6, 14] }), inkStand(t, 0.8, { lean: -6, armR: [90, 20], armL: [-30, 100] }), t, th[0] + 6)} {...face(t, [[0, "smug"], [th[0] + 8, "laugh"]], 2)} look={[8, 0]} gripR={t > th[0] + 6 ? "point" : "rest"} gripL="fist" shadow={false} />
    {th.map((t0, i) => { if (t < t0) return null; const b = fly(t, t0, [700, 1360 - i * 30], [-24, -5], { g: 1.1, floor: G - 16, spin: -24, bounce: 0.3 }), hit = t > t0 + 9;
      const p = hit ? fly(t, t0 + 9, [484, 1360 - i * 30 + 10], [4, -2], { g: 1.1, floor: G - 16 - i * 4, spin: 14, bounce: 0.3 }) : b;
      return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]}) scale(1.6)`}><Boot /></g>; })}
    <NightVeil id="d3" k={0.3} light={[620, 900]} r={760} />
    <Screen><Tag x={60} y={640} k={kk(t, m(30), m(40))} text="ARMY MEDIC" size={44} /></Screen></g>;
};

// 4. the captain's tent: a transfer paper on the desk; he points at the tent flap; Doss stands to attention
const Paper: React.FC<{ text?: string }> = ({ text = "TRANSFER" }) => <g transform="rotate(-4)"><rect x={-80} y={-56} width={160} height={112} rx={4} fill="#F6F1E2" stroke={ink} strokeWidth={4} /><text x={0} y={-16} fontFamily={fontFamily} fontWeight={700} fontSize={24} textAnchor="middle" fill="#2A2A2A">{text}</text>{[6, 22, 38].map((y) => <path key={y} d={`M-56 ${y} h112`} stroke="#B8AE98" strokeWidth={3} />)}</g>;
const Desk: React.FC = () => <g><rect x={-260} y={-40} width={520} height={40} fill="#7A5A3A" stroke={ink} strokeWidth={6} /><path d="M-230 0 V200 M230 0 V200" stroke={ink} strokeWidth={20} /><path d="M-230 0 V200 M230 0 V200" stroke="#6A4A2E" strokeWidth={11} /></g>;
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), G = 1900, S = 2.5, pt = m(34);
  return <g><WDefs /><Tent id="d4" t={t} flap={60} />
    <g transform="translate(820 1600)"><Desk /><g transform="translate(-60 -70)"><Paper /></g></g>
    <Shade x={300} y={G} rx={190} c="#3A2A10" /><Shade x={770} y={G} rx={190} c="#3A2A10" />
    <Ink id="d4d" x={300} y={G} s={S} t={t} kit={DOSS_CAMP} pose={inkStand(t, 0.2, { armR: [-2, 4], armL: [2, 4] })} {...face(t, [[0, "grim"], [pt + 6, "worried"], [m(62), "grim"]], 2)} look={[8, -1]} talk={say(m(70), d, 0.4)(t) * 0.7} gripR="fist" gripL="fist" shadow={false} />
    <Ink id="d4c" x={760} y={G} s={S} t={t} flip kit={GLOVER_CAMP} pose={act(inkStand(t, 0.6, { armR: [-4, 14], armL: [-10, 16] }), inkStand(t, 0.6, { lean: 4, armR: [62, 34], armL: [-30, 98] }), t, pt, 0.2)} {...face(t, [[0, "angry"], [pt, "furious"], [m(64), "angry"]], 1)} talk={say(pt, m(64), 0.1)(t)} look={[9, 0]} gripR={t > pt ? "point" : "rest"} gripL="fist" shadow={false} />
    <Screen><Tag x={560} y={640} k={kk(t, m(6), m(14))} text="HIS CAPTAIN" size={42} /></Screen></g>;
};

// 5. closer, the other way round: Doss answers him; the captain's anger turns to doubt
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), G = 1960, S = 2.5;
  return <g><WDefs /><Tent id="d5" t={t} flap={1000} />
    <Shade x={300} y={G} rx={200} c="#3A2A10" /><Shade x={820} y={G} rx={200} c="#3A2A10" />
    <Ink id="d5c" x={300} y={G} s={S} t={t} kit={GLOVER_CAMP} pose={act(inkStand(t, 0.6, { armR: [-10, 30], armL: [-30, 98] }), inkStand(t, 0.6, { lean: -6, armR: [-8, 14], armL: [-14, 20] }), t, m(65))} {...face(t, [[0, "angry"], [m(65), "shocked"], [m(115), "worried"]], 1)} look={[9, -1]} gripL="fist" shadow={false} />
    <Ink id="d5d" x={830} y={G} s={S} t={t} flip kit={DOSS_CAMP} pose={act(inkStand(t, 0.2, { armR: [-6, 30] }), inkStand(t, 0.2, { lean: 5, armR: [40, 70], armL: [10, 20] }), t, m(24))} {...face(t, [[0, "grim"], [m(41), "determined"], [m(115), "grim"]], 2)} talk={say(m(2), m(118), 0.2)(t)} look={[9, -1]} gripR={t > m(24) ? "fist" : "rest"} gripL="fist" shadow={false} />
    <Screen><Bubble x={600} y={760} k={popS(t, m(6)) * 0.86} tx={210} ty={230}><Tx x={0} y={-62} size={34} w={900}>I'LL BE RIGHT BY YOUR SIDE,</Tx><Tx x={0} y={20} size={72} w={900}>SAVING LIFE</Tx><Tx x={0} y={84} size={36} w={900}>WHILE YOU TAKE LIFE.</Tx></Bubble></Screen></g>;
};

// ---------------------------------------------------------------- the ridge (6-13), v4 at NIGHT (owner 2026-12-25)
const DW1: InkWound = { dirt: 0.6 }, DW2: InkWound = { dirt: 1, tear: true }, DW3: InkWound = { dirt: 1.2, tear: true, armL: 0.55, stain: "#6E3424" };
const DH = (look: V2, o: { cut?: boolean; sweat?: number; tear?: number } = {}) => <Hurt look={look} cut={o.cut ?? true} soot={1.1} sweat={o.sweat ?? 1} tear={o.tear ?? 0} />;
// close shell bursts [t0, x, y, size] (30-fps units); the same list drives the camera jolts and the sounds (sfx.json)
type Sh = [number, number, number, number];
const Shells: React.FC<{ t: number; list: Sh[] }> = ({ t, list }) => <g>{list.map(([t0, x, y, k], i) => <NightBlast key={i} x={x} y={y} t={t} t0={t0} s={k * 1.45} />)}</g>;
export const DOSS_SHELLS: Sh[][] = [[], [], [], [], [],
  [[12, 300, 780, 0.6], [39, 760, 800, 0.8], [70, 160, 760, 0.6], [92, 980, 1700, 0.7], [108, 1040, 770, 0.9], [130, 520, 760, 0.6]],
  [[12, 300, 1380, 0.7], [40, 980, 1360, 0.75], [66, 820, 1340, 0.8], [92, 100, 1400, 0.7], [124, 1020, 1380, 0.8], [148, 520, 1320, 0.6]],
  [[15, 260, 1340, 0.7], [54, 1000, 1300, 0.7]],
  [[24, 1000, 1640, 0.5], [64, 160, 1660, 0.45]],
  [[20, 300, 1380, 0.7], [62, 920, 1360, 0.7]], [], [], []];
const NR = "#8C8696", NR2 = "#666072", NMUD = "#7C7658", NGR = "#6E6A52";
const Battle: React.FC<{ id: string; t: number; k?: SkyK; hy?: number; sun?: V2; fire?: number }> = ({ id, t, k = "night", hy = 1260, sun, fire = 1 }) => <WFar id={`${id}f`} k={k}>
  <Sky2 k={k} id={`${id}s`} t={t} sun={sun} />{k === "night" && <FarBursts t={t} y={hy - 40} />}{fire > 0 && <FireGlow x={600} y={hy - 60} t={t} o={fire} />}<Ridge k={k} y={hy} />{k === "night" && <MuzzleRow y={hy - 16} t={t} />}
  <Smoke x={-200} y={hy - 260} k={1.8} t={t} o={0.55} c={k === "night" ? "#5A6C94" : "#D2CCC2"} /><Smoke x={900} y={hy - 340} k={2.2} t={t * 0.7} o={0.5} c={k === "night" ? "#5A6C94" : "#C8C2B8"} /></WFar>;
const Splinter: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-18 0 L-14 -150 L-4 -190 L2 -160 L10 -200 L14 -150 L20 0 Z" fill="#4E3A26" stroke={ink} strokeWidth={5} strokeLinejoin="round" /><path d="M2 -120 L50 -170" stroke={ink} strokeWidth={10} strokeLinecap="round" /><path d="M2 -120 L50 -170" stroke="#4E3A26" strokeWidth={5} strokeLinecap="round" /></g>;
const ROCK = "#B8A688", ROCK2 = "#8E7A5E";

// 6. the escarpment. v6 (owner: "climbing is not drawn correctly; lean on the hill, climb naturally"): a real sloping rock face (about 22
// degrees off vertical) with the cargo net lying ON it; each man leans into the slope and climbs hand over hand: right hand, left foot,
// left hand, right foot, each hold planted on the net (no sliding), the moving limb arcing off the rock; the body rises smoothly between.
// v7 (owner: "this soldier is climbing in the air"): a taller face (top at 560) so every hand and boot stays on the net the whole shot,
// and the climbers are the same size as the men in the other battle shots (1.8)
const CK = 0.4, CXB = 330, CBOT = 1900, CTOP = 560;
const faceX = (y: number) => CXB + (CBOT - y) * CK;
const ClimbFace: React.FC<{ t: number }> = ({ t }) => { const pts = Array.from({ length: 13 }).map((_, i) => { const y = CTOP + ((CBOT - CTOP) * i) / 12; return `${faceX(y) + (i % 2 ? 9 : -5) + (i % 3) * 3} ${y}`; }).join(" L");
  const net = (o: number, i: number) => `M${faceX(CTOP) + o} ${CTOP - 6} Q ${faceX((CTOP + CBOT) / 2) + o - 6 + 2 * sn(t * 0.05 + i)} ${(CTOP + CBOT) / 2} ${faceX(CBOT) + o} ${CBOT}`;
  return <g strokeLinejoin="round">
    <path d={`M${faceX(CTOP) - 10} ${CTOP} L${pts} L${faceX(CBOT) - 20} ${CBOT + 80} H2400 V${CTOP - 30} Q 1400 ${CTOP - 50} ${faceX(CTOP) + 120} ${CTOP - 24} Z`} fill={NR} stroke={ink} strokeWidth={7} />
    {[0.12, 0.3, 0.47, 0.64, 0.82].map((v, i) => { const y = CTOP + (CBOT - CTOP) * v; return <path key={v} d={`M${faceX(y) + 6} ${y} Q ${faceX(y) + 220} ${y - 24 + i * 5} ${faceX(y) + 700} ${y - 30}`} fill="none" stroke={NR2} strokeWidth={7} strokeLinecap="round" />; })}
    <path d={`M${faceX(CTOP)} ${CTOP + 4} L${faceX(CBOT) + 6} ${CBOT} L${faceX(CBOT) + 90} ${CBOT} L${faceX(CTOP) + 70} ${CTOP + 4} Z`} fill={ink} opacity={0.14} />
    {[[0.22, 140], [0.45, 300], [0.6, 110], [0.86, 250]].map(([v, dx], i) => { const y = CTOP + (CBOT - CTOP) * v; return <path key={i} d={`M${faceX(y) + dx} ${y} l 50 -18 l 40 26 l -60 14 Z`} fill="#77707E" stroke={ink} strokeWidth={4} />; })}
    <path d={`M${faceX(CTOP) - 30} ${CTOP} Q ${faceX(CTOP) + 300} ${CTOP - 34} 2400 ${CTOP - 46}`} fill="none" stroke="#5E6A44" strokeWidth={16} strokeLinecap="round" />
    {/* the cargo net lying on the face: three long ropes along the rock and rungs every 46 px, knotted where they cross */}
    <g fill="none" stroke="#2E2A22" strokeLinecap="round">{[-4, -18, -32].map((o, i) => <path key={o} d={net(o, i)} strokeWidth={5} />)}
      {Array.from({ length: 29 }).map((_, i) => { const y = CTOP + 14 + i * 46; return <path key={i} d={`M${faceX(y) - 36} ${y + 4} L${faceX(y) + 2} ${y - 2}`} strokeWidth={4.5} />; })}</g>
    {[faceX(CTOP) - 10, faceX(CTOP) + 26].map((x) => <path key={x} d={`M${x} ${CTOP - 40} V${CTOP + 4}`} stroke="#4E3A26" strokeWidth={10} strokeLinecap="round" />)}</g>; };
const Climber: React.FC<{ id: string; t: number; kit: InkKit; y0: number; f: InkExpr; ph: number; doss?: boolean; v?: number }> = ({ id, t, kit, y0, f, ph, doss, v = 1.5 }) => {
  const S = 1.8, D = t * v + ph * 20, hy = y0 - D, X = faceX(hy) - 60 * S, Y = hy + 152 * S, step = 62 * S;
  const limb = (p: number, off: number, hand: boolean): V2 => { const c = D / step + p, fr = c - Math.floor(c), mv = fr < 0.4 ? 0.5 - 0.5 * Math.cos((Math.PI * fr) / 0.4) : 1, arc = fr < 0.4 ? sn((Math.PI * fr) / 0.4) : 0;
    const wy = y0 + off - (Math.floor(c) + mv - p) * step - (hand ? 0 : arc * 8); return [faceX(wy) - (hand ? 8 : 6) * S - arc * 18 * S, wy]; };
  const b = (w: V2) => sb(X, Y, S, w[0], w[1]), look: V2 = [7, -8];
  const pose: InkPose = { ...inkStand(t, ph, { lean: 24, tilt: -6 }), tR: b(limb(0, -165 * S, true)), footL: b(limb(0.25, 96 * S, false)), tL: b(limb(0.5, -165 * S, true)), footR: b(limb(0.75, 96 * S, false)) };
  return <Ink id={id} x={X} y={Y} s={S} t={t} kit={kit} pose={pose} {...face(t, [[0, f]], ph)} look={look} gripR="fist" gripL="fist" shadow={false}
    wound={doss ? DW1 : { dirt: 0.8 }} headProp={doss ? DH(look, { cut: false, sweat: 0.8 }) : <Grime k={0.8} sweat={0.8} look={look} />} />; };
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), sh = DOSS_SHELLS[5];
  return <g><WDefs /><Battle id="d6" t={t} hy={1300} sun={[900, 330]} />
    <Flare x={260} y={240} t={t} /><Crossfire t={t} y={520} n={8} />
    <ClimbFace t={t} />
    <Shells t={t} list={sh.filter((q) => q[2] < 1000)} />
    <Smoke x={760} y={CTOP - 60} k={1.1} t={t} o={0.8} c="#6A7090" />
    <path d={`M-900 ${CBOT} Q 400 ${CBOT - 20} 2000 ${CBOT + 10} V2700 H-900 Z`} fill={NGR} stroke={ink} strokeWidth={6} />
    <Climber id="d6c" t={t} kit={GIX(30, true)} y0={1150} f="scared" ph={0} v={1.5} />
    <Climber id="d62" t={t} kit={DOSS} y0={1720} f="grim" ph={1.1} v={1.5} doss />
    <Shells t={t} list={sh.filter((q) => q[2] >= 1000)} />
    <Ash t={t} /><Embers t={t} n={14} />
    <WNear id="d6n"><Smoke x={-120} y={2000} k={2.2} t={t} o={0.6} c="#5C6282" /></WNear>
    <NightVeil id="d6" k={0.5} light={[600, 900]} r={900} /><BlastLight t={t} at={sh.map((q) => q[0])} />
    <Screen><Tag x={60} y={640} k={kk(t, m(49), m(59))} text="OKINAWA · MAY 1945" size={40} /></Screen></g>;
};

// 7. on top: shells land, the others run back for the nets; the wounded lie in the mud; Doss kneels by the nearest one
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), G = 1500;
  const runner = (i: number, x0: number, sc: number) => { const x = x0 + t * (9 + i), dist = (x - x0) / sc; return <Ink key={i} id={`d7r${i}`} x={x} y={G + 20 + i * 30} s={sc} t={t} kit={GI(i + 4)} pose={gait(dist, { run: true, lean: 10 })} {...face(t, [[0, "scared"]], i)} look={[9, 0]} gripR="fist" gripL="fist" />; };
  const sh = DOSS_SHELLS[6];
  return <g><WDefs /><Battle id="d7" t={t} hy={1260} sun={[880, 380]} />
    <Flare x={640} y={200} t={t} /><Crossfire t={t} y={700} n={10} />
    <Shells t={t} list={sh} />
    <Mud g={G} t={t} c={NMUD} /><Splinter x={980} y={G + 20} k={1.2} /><Wire x={-80} y={G + 30} w={420} />
    {runner(0, 420, 1.5)}{runner(1, 220, 1.55)}{runner(2, 40, 1.5)}
    <Lying id="d7b" x={1300} y={1620} s={1.4} t={t} kit={GIX(2, false)} f="pain" ph={2} band writhe={1} />
    <Lying id="d7c" x={860} y={1930} s={1.55} t={t} kit={GI(3)} f="pain" up={4} ph={3} writhe={0.7} />
    <Lying id="d7a" x={800} y={1700} s={1.45} t={t} kit={GIX(11, true)} f="pain" up={6} pose={{ armR: [160, 10] }} ph={1} writhe={0.5} />
    <Ink id="d7d" x={150} y={1720} s={1.5} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.3, { lean: 30, hipY: -70 }), footR: [40, 0], footL: [-30, 0], tR: [120, -90], tL: [104, -80] }} {...face(t, [[0, "worried"], [m(100), "grim"]], 2)} look={[8, 7]} gripR="open" gripL="open" shadow={false} wound={DW2} headProp={DH([8, 7], { sweat: 0.7 })} />
    <Ash t={t} /><Embers t={t} n={18} />
    <WNear id="d7n"><Smoke x={900} y={2050} k={2} t={t} o={0.55} c="#5C6282" /></WNear>
    <NightVeil id="d7" k={0.45} light={[520, 1600]} r={900} /><BlastLight t={t} at={sh.map((q) => q[0])} />
    <Screen><Bubble x={420} y={1150} k={popS(t, m(100)) * 0.42 * (1 - kk(t, m(140), m(150)))} tx={60} ty={260}><Tx x={0} y={24} size={96} w={900}>MEDIC!</Tx></Bubble>
      <Tag x={560} y={640} k={kk(t, m(40), m(50)) * (1 - kk(t, m(118), m(128)))} text="75 WOUNDED LEFT" size={40} /></Screen></g>;
};

// 8. he kneels at the edge with the coil: the rope hangs short of the bottom; then his hands double it into two loops
const S8_CUT = 0.77;
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), q = d * S8_CUT, G = 1500, edge = 880;
  if (t < q) { const look: V2 = t < m(41) ? [6, 9] : [8, 2];
    return <g><WDefs /><Battle id="d8" t={t} hy={1300} sun={[860, 400]} /><Crossfire t={t} y={760} n={6} /><Shells t={t} list={DOSS_SHELLS[7]} />
    <Mud g={G} t={t} edge={edge} c={NMUD} />
    <Rope d={`M${edge - 90} ${G - 250} Q ${edge + 10} ${G - 120} ${edge + 6} ${G + 4} Q ${edge + 30} ${G + 180} ${edge + 44 + 4 * sn(t * 0.1)} ${G + 300}`} w={10} />
    <Shade x={edge - 170} y={G} rx={150} />
    <Ink id="d8d" x={edge - 170} y={G} s={2.2} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.3, { lean: 18, hipY: -46 }), tR: [74, -180], tL: [52, -160] }} {...face(t, [[0, "scared"], [m(41), "grim"]], 2)} look={look} gripR="fist" gripL="pinch" shadow={false} hold={<g transform="translate(10 6) rotate(70)"><Coil s={0.8} /></g>} wound={DW2} headProp={DH(look)} />
    <Lying id="d8a" x={360} y={1760} s={2.1} t={t} kit={GIX(5, false)} f="pain" up={8} ph={1} band writhe={0.8} />
    <Ash t={t} />
    <WNear id="d8n"><Smoke x={-80} y={2050} k={2} t={t} o={0.55} c="#5C6282" /></WNear>
    <NightVeil id="d8" k={0.45} light={[edge - 170, 1300]} r={800} /><BlastLight t={t} at={DOSS_SHELLS[7].map((q) => q[0])} />
    <Screen><Tag x={60} y={640} k={kk(t, m(71), m(80))} text="NOT ENOUGH ROPE" size={42} /></Screen></g>; }
  const u = t - q, k = Math.min(1, u / 14), k2 = kk(u, 8, 22), cx = 540, cy = 1180;
  return <g><WDefs /><Battle id="d8c" t={t} hy={1500} sun={[860, 600]} /><rect x={-900} y={1500} width={2900} height={1300} fill={NGR} />
    <Rope d={`M${cx - 30} 2300 Q ${cx - 40} 1700 ${cx - 14} 1330`} w={16} /><Rope d={`M${cx + 30} 2300 Q ${cx + 40} 1700 ${cx + 14} 1330`} w={16} />
    <Rope d={`M${cx - 14} 1330 C ${cx - 220 * k} ${cy - 20} ${cx - 260 * k} ${cy - 300 * k} ${cx - 40} ${cy - 250 * k} C ${cx} ${cy - 220 * k} ${cx} ${cy - 60} ${cx} 1330`} w={16} />
    <Rope d={`M${cx + 14} 1330 C ${cx + 220 * k2} ${cy - 10} ${cx + 270 * k2} ${cy - 290 * k2} ${cx + 40} ${cy - 250 * k2} C ${cx} ${cy - 220 * k2} ${cx} ${cy - 60} ${cx} 1330`} w={16} />
    <circle cx={cx} cy={1336} r={30} fill="#D9BC80" stroke={ink} strokeWidth={6} />
    {([[-1, 350, 1050, -60], [1, 730, 1050, 240]] as [number, number, number, number][]).map(([sd, x, y, a]) => <g key={sd}><path d={`M${sd < 0 ? -200 : 1280} 2100 L${x} ${y}`} stroke={ink} strokeWidth={96} strokeLinecap="round" /><path d={`M${sd < 0 ? -200 : 1280} 2100 L${x} ${y}`} stroke="#7B7D4E" strokeWidth={84} strokeLinecap="round" />
      <path d={`M${sd < 0 ? -60 : 1140} 1880 l 60 -40 M${sd < 0 ? 40 : 1040} 1700 l 50 -30`} stroke="#4A3A28" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) rotate(${a + 8 * sn(u * 0.2 + sd)}) scale(5.2)`}><InkHand grip="fist" th={sd} c="#D8CFC0" /></g>
      <g fill="#2E2620" opacity={0.3}><ellipse cx={x - sd * 10} cy={y + 30} rx={26} ry={12} /><ellipse cx={x + sd * 30} cy={y + 80} rx={14} ry={7} /></g></g>)}
    <Ash t={t} n={18} /><NightVeil id="d8c" k={0.4} light={[540, 1200]} r={700} />
  </g>;
};

// 9. dusk: he lowers the first man down the cliff, the rope round a stump, praying; then 2 s of silence: only the rope and the counter
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), G = 1500, edge = 640, low = kk(t, m(10), m(150)), my = lerp(2320, 2900, low), hs = 2.1, mx = edge + 30 + 72 * hs, pr = m(76), hit = m(157), top = hangTop(mx, my, hs);
  const pull = 6 * sn(t * 0.22) * (low > 0 && low < 1 ? 1 : 0), look: V2 = t > pr ? [2, -9] : [8, 6];
  const dp: InkPose = { ...inkStand(t, 0.2, { lean: -14, hipY: -14 }), footR: [40, 0], footL: [-46, 0], tR: [88 + pull * 0.4, -210], tL: [56 + pull * 0.4, -196] };
  const hx = 330 + 2.1 * 80, hy = G - 2.1 * 205;
  return <g><WDefs /><Battle id="d9" t={t} hy={1700} sun={[860, 760]} fire={0.8} /><Flare x={900} y={300} t={t * 0.6} /><Shells t={t} list={DOSS_SHELLS[8]} />
    <Smoke x={980} y={1900} k={1.6} t={t} o={0.6} c="#5C6282" />
    <Rope d={`M${top[0]} ${top[1]} L${edge + 6} ${G + 3}`} w={9} />
    <Hanging id="d9m" x={mx} y={my} s={hs} t={t} kit={GIX(12, true)} keys={[[0, "scared"], [m(80), "pain"]]} walk={low * 120} look={[-6, -6]} />
    <path d={`M-900 ${G} Q 200 ${G - 20} ${edge} ${G} L${edge + 30} 2700 H-900 Z`} fill={NGR} stroke={ink} strokeWidth={6} strokeLinejoin="round" /><path d={`M${edge} ${G} L${edge + 30} 2700 H${edge - 150} Z`} fill="#000" opacity={0.2} />
    {[1700, 1880, 2080, 2280, 2480].map((y, i) => <path key={y} d={`M${edge + 4 + (y - G) * 0.0136} ${y} l -70 ${i % 2 ? 14 : -10} m 30 6 l -40 30`} stroke="#4A4250" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
    {[[180, 1640], [430, 1760], [260, 1900]].map(([x, y]) => <path key={x} d={`M${x} ${y} l 60 -14 l 40 20 l -70 10 Z`} fill="#B8A688" stroke={ink} strokeWidth={4} />)}
    <g transform={`translate(120 ${G + 4})`}><Stump s={1.3} /></g>
    <Rope d={`M${edge + 8} ${G + 4} L${hx} ${hy}`} w={9} /><Rope d={`M${hx - 20} ${hy + 6} Q 300 ${G - 200} 168 ${G - 72} Q 120 ${G - 52} 80 ${G - 78}`} w={9} />
    <Shade x={330} y={G} rx={150} />
    <Ink id="d9d" x={330} y={G} s={2.1} t={t} kit={DOSS} pose={dp} {...face(t, [[0, "strain"], [pr - 2, "pray"], [m(160), "exhausted"]], 2)} look={look} talk={say(pr, m(160), 0.2, 0.3)(t) * 0.45} gripR="fist" gripL="fist" shadow={false} wound={DW3} headProp={DH(look)} />
    <Ash t={t} n={16} /><NightVeil id="d9" k={0.45} light={[400, 1300]} r={800} />
    <Screen><CounterAt v={t > hit ? 1 : 0} t={t} pop={hit} k={spr(t, m(4))} /></Screen></g>;
};

// 10. twelve hours. v5 (owner: "show him dragging soldiers with his hands, by their legs, by their shoulders, natural"): three quick drags,
// three different men, one per third: (1) the rescue drag, his hands hooked under the man's armpits from behind, upper body lifted;
// (2) by both wrists, the man's arms stretched over his head; (3) by the ankles, legs lifted. Doss always walks BACKWARDS, knees bent,
// leaning into the load; his hands sit exactly on the man's armpits / wrists / ankles (the hold point is computed from the man's body).
const rot = (a: number, v: V2): V2 => { const r = (a * Math.PI) / 180, c = Math.cos(r), q = Math.sin(r); return [v[0] * c - v[1] * q, v[0] * q + v[1] * c]; };
type DragM = { up: number; flip: boolean; hold: V2; pose: InkPose; reach: number; lean: number; hipY: number; kit: InkKit; w: InkWound; band?: boolean; f: InkExpr };
const DRAGS: DragM[] = [
  { up: 32, flip: false, hold: [16, -226], pose: { armR: [150, -40], armL: [140, -30], legR: [6, 2], legL: [-4, 4] }, reach: 92, lean: 34, hipY: -40, kit: GIX(81, false), w: { legR: 0.55, tear: true, dirt: 1 }, band: true, f: "pain" },
  { up: 12, flip: false, hold: [30, -378], pose: { tR: [30, -378], tL: [24, -372], legR: [8, 4], legL: [-6, 6] }, reach: 138, lean: 40, hipY: -40, kit: GIX(82, true), w: { chest: true, dirt: 1 }, f: "pain" },
  { up: 0, flip: true, hold: [92, -46], pose: { footR: [96, -44], footL: [88, -40], armR: [170, 10], armL: [160, 20] }, reach: 94, lean: 22, hipY: -22, kit: GIX(83, true), w: { armL: 0.5, sling: false, dirt: 1 }, f: "exhausted" }];
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), n3 = d / 3, ph = Math.min(2, Math.floor(t / n3)), u = (t - ph * n3) / n3, G = 1520, S = 1.85, cs = 1.65, Gd = G + 20, ly = G + 34;
  const M = DRAGS[ph], dx = lerp(640, 360, spr(u * n3, 0) * 0.15 + u * 0.85), n = Math.round(lerp(1, 62, Math.min(1, t / m(80))));
  const off = M.flip ? rot(90 - M.up, [-cs * M.hold[0], cs * M.hold[1]]) : rot(-90 + M.up, [cs * M.hold[0], cs * M.hold[1]]);
  const W: V2 = [dx + M.reach * S, ly - 15 * cs + off[1]], lx = W[0] - off[0], tug = 4 * sn(u * Math.PI * 6);
  const pose: InkPose = { ...gait(-(640 - dx) / S * 1.2, { lean: M.lean }), lean: M.lean + tug * 0.6, hipY: M.hipY, tR: sb(dx, Gd, S, W[0] + 6, W[1] + tug), tL: sb(dx, Gd, S, W[0] - 8, W[1] + 4 + tug) };
  const look: V2 = [9, 6];
  const man = <Lying id={`d10m${ph}`} x={lx} y={ly + 2 * tug * 0.2} s={cs} t={t} kit={M.kit} f={M.f} up={M.up} pose={M.pose} band={M.band} w={M.w} flip={M.flip} ph={ph + 2} look={M.flip ? [2, -6] : [-2, -8]} />;
  return <g><WDefs /><Battle id="d10" t={t} hy={1290} sun={[lerp(860, 300, t / d), 380]} fire={1} /><Crossfire t={t} y={640} n={7} /><Shells t={t} list={DOSS_SHELLS[9]} />
    <Mud g={G} t={t} c={NMUD} /><Splinter x={1180} y={G + 10} k={1.1} />
    <Flare x={700} y={200} t={t} />
    <path d={`M${lx - 40} ${ly + 2} L${lx + (M.flip ? 520 : -520)} ${ly + 2}`} stroke="#4E4A34" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
    {ph > 0 && man}
    <Shade x={dx} y={Gd} rx={140} />
    <Ink id="d10d" x={dx} y={Gd} s={S} t={t} kit={DOSS} pose={pose} {...face(t, [[0, "strain"], [n3 - 4, "exhausted"], [n3 + 4, "strain"], [2 * n3 - 4, "exhausted"], [2 * n3 + 4, "strain"]], 2)} look={look} gripR="fist" gripL="fist" shadow={false} wound={DW3} headProp={DH(look)} />
    {ph === 0 && man}
    <Embers t={t} n={20} /><NightVeil id="d10" k={0.45} light={[dx + 200, 1300]} r={850} /><BlastLight t={t} at={DOSS_SHELLS[9].map((q) => q[0])} />
    <Screen><Tag x={60} y={640} k={kk(t, m(12), m(20))} text="12 HOURS" size={46} /><CounterAt v={n} t={t} pop={-99} /></Screen></g>;
};

// 11. first light at the foot of the cliff: ALL 75 men he brought down, seventy-five figures, sitting, lying on litters, bandaged; the counter
// reaches 75. Then closer: the man who threw the boots looks up at the cliff; a tear.
const S11_CUT = 0.5;
// v5 (owner: "the 75 look the same, bandages on their eyes, the sitting is not natural"): every man is different (GIX: skin, hair, moustache,
// cloth shade, helmet on / off / on the ground beside him) and has his own injury; sitters sit ON the ground (hips down, knees up) in five
// real resting poses: hugging his knees, leaning back on his hands, slumped with legs out, head in his hands, a wounded leg stretched out
type SitK = "knees" | "back" | "slump" | "head" | "leg";
type Inj = "band" | "eye" | "sling" | "leg" | "chest" | "arm" | "none";
const SIT = (t: number, ph: number, k: SitK): InkPose => { const b = (o: InkPose) => inkStand(t, ph, { hipY: -131, ...o });
  switch (k) {
    case "knees": return { ...b({ lean: 14, tilt: 6 }), footR: [56, 0], footL: [66, -2], tR: [62, -80], tL: [54, -74] };
    case "back": return { ...b({ lean: -16, tilt: -4 }), footR: [58, 0], footL: [150, -2], tR: [-44, -4], tL: [-56, -4] };
    case "slump": return { ...b({ lean: 22, tilt: 14 }), footR: [128, 0], footL: [140, -2], tR: [70, -36], tL: [60, -30] };
    case "head": return { ...b({ lean: 28, tilt: 16 }), footR: [54, 0], footL: [64, -2], hR: [36, -26], hL: [26, -20] };
    default: return { ...b({ lean: -8 }), footR: [150, 0], footL: [58, -2], tR: [-42, -4], tL: [62, -82] };
  } };
const injW = (i: Inj): InkWound => i === "sling" ? { armR: 0.5, sling: true, dirt: 1 } : i === "leg" ? { legR: 0.62, tear: true, dirt: 1 } : i === "chest" ? { chest: true, dirt: 1 } : i === "arm" ? { armL: 0.55, dirt: 1 } : { dirt: 1 };
type Seat = { x: number; y: number; s: number; kind: "sit" | "lie" | "stand"; sk: SitK; inj: Inj; helm: 0 | 1 | 2; f: InkExpr; flip: boolean; n: number };
const SEATS: Seat[] = (() => { const out: Seat[] = []; const fs: InkExpr[] = ["exhausted", "pain", "relief", "sad", "worried", "grim", "calm"];
  const SK: SitK[] = ["knees", "back", "slump", "head", "knees", "back", "slump"], IJ: Inj[] = ["band", "sling", "none", "chest", "arm", "eye", "none", "leg", "sling", "band", "arm", "none"];
  const row = (n: number, y: number, s: number, x0: number, x1: number, kind: Seat["kind"], off: number) => { for (let i = 0; i < n; i++) { const k = out.length, h = (k * 2654435761) >>> 0;
    const inj = IJ[(h >>> 5) % IJ.length], sk: SitK = inj === "leg" ? "leg" : SK[(h >>> 9) % SK.length], helm = inj === "band" || inj === "eye" ? 1 : ((h >>> 13) % 5 < 3 ? 0 : (h >>> 13) % 5 === 3 ? 2 : 1);
    out.push({ x: x0 + ((x1 - x0) * (i + ((k * 7) % 5) * 0.12)) / n, y: y + ((k * 37) % 3) * 10 * s, s, kind: kind === "sit" && k % 9 === 4 ? "stand" : kind, sk, inj, helm: helm as 0 | 1 | 2,
      f: fs[(k * 5 + off) % fs.length], flip: (h >>> 17) % 2 === 1, n: k }); } };
  row(30, 1505, 0.4, -40, 860, "sit", 0); row(22, 1610, 0.56, -60, 900, "sit", 1); row(13, 1770, 0.78, -80, 960, "sit", 2); row(6, 1920, 0.82, -30, 1120, "lie", 3); row(4, 1800, 0.8, 120, 1100, "stand", 4);
  return out.sort((a, b) => a.y - b.y); })();
const Crowd: React.FC<{ t: number; show: number }> = ({ t, show }) => <g>{SEATS.map((p) => { if (p.n >= show) return null; const look: V2 = p.kind === "stand" ? [6, 2] : p.sk === "head" ? [4, 9] : [p.flip ? -4 : 5, 3];
  const kit = GIX(p.n + 40, p.helm === 0), hp = <Hurt band={p.inj === "band"} eye={p.inj === "eye"} cut={p.n % 3 === 0} look={look} />;
  if (p.kind === "lie") return <g key={p.n}><g transform={`translate(${p.x - 180 * p.s} ${p.y + 6}) scale(${p.s})`}><path d="M-20 0 H460" stroke={ink} strokeWidth={14} strokeLinecap="round" /><path d="M-20 0 H460" stroke="#9A7A4A" strokeWidth={8} strokeLinecap="round" /><rect x={0} y={-12} width={440} height={14} fill="#8A9260" stroke={ink} strokeWidth={4} /></g>
    <Lying id={`c11${p.n}`} x={p.x + 60 * p.s} y={p.y - 4} s={p.s} t={t} kit={kit} f={p.f} up={4} ph={p.n} band={p.inj === "band"} eye={p.inj === "eye"} w={injW(p.inj === "none" ? "chest" : p.inj)} writhe={0.3} />
    <g transform={`translate(${p.x + 40 * p.s} ${p.y - 30 * p.s})`}><path d={`M${-160 * p.s} 0 Q 0 ${-40 * p.s} ${140 * p.s} -4 L${150 * p.s} ${20 * p.s} H${-170 * p.s} Z`} fill="#6E7448" stroke={ink} strokeWidth={4} strokeLinejoin="round" opacity={0.95} /></g></g>;
  const pose: InkPose = p.kind === "stand" ? inkStand(t, p.n, { armR: [-6, 14], armL: [6, 14], lean: p.inj === "leg" ? 6 : 0 }) : SIT(t, p.n, p.sk);
  const hx = p.flip ? -1 : 1;
  return <g key={p.n}><Shade x={p.x + (p.kind === "sit" ? hx * 40 * p.s : 0)} y={p.y} rx={(p.kind === "sit" ? 150 : 110) * p.s} />
    {p.helm === 2 && <g transform={`translate(${p.x - hx * 110 * p.s} ${p.y + 6 * p.s}) scale(${0.8 * p.s}) rotate(${hx * 10})`}><g transform="translate(0 26)"><InkHatArt hat="helmet" c="#5F6A3C" /></g></g>}
    <Ink id={`c11${p.n}`} x={p.x} y={p.y} s={p.s} t={t} flip={p.flip} kit={kit} pose={pose} {...face(t, [[0, p.f]], p.n)} look={look} shadow={false} wound={injW(p.inj)} headProp={hp} gripR={p.sk === "back" ? "open" : "rest"} gripL={p.sk === "back" ? "open" : "rest"} /></g>; })}</g>;
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), q = d * S11_CUT, show = Math.round(lerp(62, 75, kk(t, m(0), m(17)))), done = m(19);
  if (t < q) return <g><WDefs /><Battle id="d11" t={t} k="dawn" hy={1300} sun={[180, 1040]} fire={0} />
    <Cliff fx={880} top={640} bottom={1500} lean={-50} t={t} c="#B8A688" c2="#8E7A5E" />
    <g transform="translate(910 640) scale(0.36)"><Ink id="d11t" x={0} y={0} s={1} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.4, { lean: 30, hipY: -30 }), tR: [104, -110], tL: [94, -100] }} face="exhausted" gripR="fist" gripL="fist" shadow={false} wound={DW3} /></g>
    <Rope d={`M950 602 Q ${930 + 4 * sn(t * 0.06)} 1000 916 1480`} w={6} />
    <path d={`M-900 1480 Q 400 1460 2000 1490 V2700 H-900 Z`} fill="#A6A46A" stroke={ink} strokeWidth={6} />
    <path d="M-900 1490 Q 400 1470 2000 1500 V1540 Q 400 1510 -900 1530 Z" fill="#8AA854" opacity={0.6} />
    <Crowd t={t} show={show} />
    <Ash t={t} n={8} />
    <Screen><CounterAt v={show} t={t} pop={done} /><Burst x={460} y={760} s={popS(t, done) * 0.6} text="ALL 75 SAVED" size={96} rot={-5} fill="#FFFFFF" color={RED} /></Screen></g>;
  const G = 1720, look: V2 = t > q + 16 ? [9, -9] : [5, 3];

  return <g><WDefs /><Battle id="d11b" t={t} k="dawn" hy={1300} sun={[200, 1000]} fire={0} />
    <Cliff fx={820} top={520} bottom={G} lean={-60} t={t} c="#B8A688" c2="#8E7A5E" />
    <path d={`M-900 ${G} Q 400 ${G - 20} 2000 ${G + 10} V2700 H-900 Z`} fill="#A6A46A" stroke={ink} strokeWidth={6} />
    <Shade x={260} y={G + 60} rx={190} /><Ink id="d11c" x={230} y={G + 60} s={2.0} t={t} kit={GIX(7, false)} pose={SIT(t, 1, "back")} {...face(t, [[0, "exhausted"]], 2)} look={[6, 2]} shadow={false} wound={{ armR: 0.5, sling: true, dirt: 1 }} headProp={<Hurt band look={[6, 2]} />} gripL="open" gripR="open" />
    <Shade x={720} y={G + 190} rx={210} />
    <Ink id="d11bb" x={680} y={G + 190} s={2.2} t={t} kit={BULLY_HELMET} pose={SIT(t, 3, "knees")} {...face(t, [[0, "exhausted"], [q + 12, "guilt"], [m(100), "sad"]], 3)} look={look} shadow={false} wound={{ legR: 0.5, tear: true, dirt: 1 }} headProp={<Hurt cut look={look} tear={kk(t, q + 30, q + 60)} />} />
    <Screen><CounterAt v={75} t={t} pop={-99} /></Screen></g>;
};

// 12. first light: the captain who wanted him gone hangs in the loops and looks up at the medic lowering him
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d), E = 1320, wall = 420, SC = 2.0, cy = lerp(2110, 2210, kk(t, 0, d)), cx = 640, look: V2 = [6, 9];
  return <g><WDefs /><Battle id="d12" t={t} k="dawn" hy={1700} sun={[860, 1300]} fire={0} />
    <Smoke x={900} y={1700} k={1.4} t={t} o={0.4} c="#E0D6CC" />
    <path d={`M-900 ${E} H${wall} L${wall + 30} 2700 H-900 Z`} fill="#A89676" stroke={ink} strokeWidth={7} strokeLinejoin="round" />
    {[1450, 1700, 1980, 2240].map((y, i) => <path key={y} d={`M${wall + 6 * (i % 2)} ${y} q -160 -20 -420 0`} fill="none" stroke="#867458" strokeWidth={7} strokeLinecap="round" />)}
    <Rope d={`M${hangTop(wall + 40 + 72 * SC, cy, SC)[0]} ${hangTop(wall + 40 + 72 * SC, cy, SC)[1]} L${wall - 120 + 104 * SC} ${E - 118 * SC}`} w={9} />
    <Hanging id="d12c" x={wall + 40 + 72 * SC} y={cy} s={SC} t={t} kit={GLOVER} keys={[[0, "shocked"], [m(44), "worried"], [m(71), "relief"]]} look={[-5, -9]} />
    <Ink id="d12d" x={wall - 120} y={E} s={SC} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.4, { lean: 36, hipY: -36 }), tR: [104, -118], tL: [94, -104] }} {...face(t, [[0, "strain"], [m(74), "exhausted"]], 2)} look={look} gripR="fist" gripL="fist" shadow={false} wound={DW3} headProp={DH(look)} />
    <Screen><Tag x={600} y={640} k={kk(t, m(12), m(22)) * (1 - kk(t, m(52), m(60)))} text="HIS CAPTAIN" size={42} /><CounterAt v={75} t={t} pop={-99} /></Screen></g>;
};

// 13. v4 (owner: "the not-one-bullet scene doesn't look good"): sunrise over the ridge, the battle is over. "Not one bullet": he stands at the
// edge against the sun, no rifle, the rope coiled in his hand; other men's rifles lie in the mud at his feet. "Just a rope": close on his
// two raw, dirty hands gripping the frayed rope, backlit. "Do you know his name?": a red "?"; the push-in lands on the first frame (loop).
const S13_CUT = 0.41, LOOP_AT = 0.9;
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), u = t / d, mix = kk(u, LOOP_AT, 0.99), q = d * S13_CUT, G = 1560, look: V2 = [9, -2], sun: V2 = [800, 1290];
  const wide = <g><WDefs /><Battle id="d13" t={t} k="dawn" hy={1360} sun={sun} fire={0} /><SunRays x={sun[0]} y={sun[1]} t={t} />
    <Smoke x={-300} y={1300} k={2} t={t * 0.5} o={0.3} c="#F2D8BE" />
    <Mud g={G} t={t} edge={980} c="#8E8458" />
    <g transform={`translate(170 ${G + 70}) rotate(-6)`}><Rifle s={1.3} /></g><g transform={`translate(80 ${G + 150}) rotate(9)`}><Rifle s={1.4} /></g>
    <Shade x={600} y={G + 6} rx={150} />
    <Ink id="d13d" x={600} y={G + 6} s={2.3} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.25, { lean: 4, tilt: 4, armL: [10, 14] }), tR: [40, -110] }} {...face(t, [[0, "exhausted"], [m(27), "sad"]], 2)} look={look} gripR="fist" gripL="open" shadow={false}
      wound={DW3} headProp={DH(look, { sweat: 0.4 })} hold={<g transform="translate(6 30) rotate(-90)"><Coil s={1.2} /><Rope d="M-10 20 Q 20 60 4 120" w={8} /></g>} />
    <rect x={-900} y={-700} width={2900} height={3400} fill="#FFB070" opacity={0.08} style={{ mixBlendMode: "screen" }} />
    <Ash t={t} n={10} /></g>;
  // the hands: fists round the rope at the height of the rifle in shot 1, so the push-in carries straight into the loop
  const hands = <g><WDefs /><Battle id="d13h" t={t} k="dawn" hy={1760} sun={[540, 1250]} fire={0} /><SunRays x={540} y={1250} t={t} o={0.8} /><rect x={-900} y={1700} width={2900} height={1100} fill="#867C54" />
    <Rope d={`M-300 ${1418 + 4 * sn(t * 0.05)} Q 200 1400 540 1410 T 1400 1402`} w={22} />
    {[[-1, 30], [1, -30]].map(([sd, o]) => <path key={sd} d={`M${sd < 0 ? -300 : 1380} ${1418 + o * 0.1} l ${sd * -18} -16 m 0 16 l ${sd * -22} 10`} stroke="#C9A86A" strokeWidth={6} strokeLinecap="round" />)}
    {([[-1, 380, 1470, -84], [1, 700, 1470, -96]] as [number, number, number, number][]).map(([sd, x, y, a]) => <g key={sd}>
      <path d={`M${sd < 0 ? 40 : 1040} 2400 L${x} ${y + 70}`} stroke={ink} strokeWidth={104} strokeLinecap="round" /><path d={`M${sd < 0 ? 40 : 1040} 2400 L${x} ${y + 70}`} stroke="#6E704A" strokeWidth={92} strokeLinecap="round" />
      {sd < 0 && <g transform={`translate(${x - 60} ${y + 330}) rotate(${-68})`}><rect x={-60} y={-52} width={120} height={104} rx={10} fill="#F4F1E8" stroke={ink} strokeWidth={5} /><path d="M-24 -50 L-14 50 M20 -50 L30 50" stroke="#BDB6A6" strokeWidth={4} /><ellipse cx={6} cy={4} rx={18} ry={13} fill="#6E3424" opacity={0.8} /></g>}
      <g transform={`translate(${x} ${y}) rotate(${a + 2 * sn(t * 0.08 + sd)}) scale(6.4)`}><InkHand grip="fist" th={sd} c="#E0D2BE" /></g>
      <g fill="#3A2E22" opacity={0.32}><ellipse cx={x + sd * 18} cy={y - 34} rx={26} ry={11} /><ellipse cx={x - sd * 26} cy={y + 40} rx={14} ry={7} /></g>
      <path d={`M${x - 30} ${y - 10} l 22 8 M${x - 22} ${y + 4} l 18 6`} stroke="#8A3A2A" strokeWidth={4} strokeLinecap="round" opacity={0.75} /></g>)}
    <rect x={-900} y={-700} width={2900} height={3400} fill="#FFB070" opacity={0.08} style={{ mixBlendMode: "screen" }} /><Ash t={t} n={8} /></g>;
  return <g>{mix < 1 && (t < q ? wide : hands)}
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={DOSS_D[0]} /></g>}
    {mix < 1 && <Screen><text x={540} y={880} fontFamily={fontFamily} fontWeight={700} fontSize={260 * popS(t, m(102))} textAnchor="middle" fill={RED} stroke={ink} strokeWidth={22} paintOrder="stroke fill" strokeLinejoin="round" opacity={1 - mix}>?</text></Screen>}</g>;
};

const LIGHTS: Light[] = ["bright", "interior", "interior", "interior", "interior", "warnight", "warnight", "warnight", "warnight", "warnight", "dawn", "dawn", "dawn"];
export const DOSS_SHOTS: { fn: ShotFn; light?: Light }[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13].map((fn, i) => ({ fn, light: LIGHTS[i] }));
type K5 = [number, number, number, number, number];
// v2 cameras (owner 2026-12-25: "perfect, natural, professional camera moves, smooth and realistic"): every shot is one designed
// move timed to the voice: reveal pull-backs, slow push-ins on faces at the emotional word, tilts that follow the rope, a tracking
// shot that walks with him, a crane down onto the 75 men, rack focus from a prop to a face, real bumps on every blast, stronger
// handheld in battle and almost none in the quiet moments. Cuts inside a shot = keys < 0.004 apart (no blur on the cut).
type CO = { hits?: number[]; glide?: boolean; hand?: number; jolts?: number[]; foc?: [number, number][]; whip?: boolean; mb?: number };
const C = (kr: K5[], o: CO = {}): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips: [], hits: o.hits ?? [], glide: o.glide, hand: o.hand ?? 0.45, jolts: o.jolts, foc: o.foc, whip: o.whip, mb: o.mb } as Cam);
const L1: K5 = [0, 540, 1470, 1.85, 0];  // the first frame (the rifle between their hands); the last shot ends on it for the loop
const at = (f: number, i: number) => f / DOSS_D[i];
export const DOSS_CAMS: Cam[] = [
  // 1 extreme close on the rifle, pull back to reveal both men on "gun", drift, then snap in on his face for "Why?"
  C([L1, [at(40, 0), 560, 1290, 1.2, 0], [at(100, 0), 620, 1250, 1.12, -0.5], [at(116, 0), 840, 1170, 1.5, 0], [1, 856, 1160, 1.6, 0]], { hand: 0.35 }),
  // 2 rack focus: the rifle in the dark, then onto him reading; slow push to his face on "taking one"
  C([[0, 200, 1560, 1.5, 0], [at(40, 1), 540, 1620, 1.12, 0], [at(88, 1), 520, 1560, 1.16, 0], [1, 500, 1500, 1.36, 0]], { foc: [[0, 0.45], [at(34, 1), 0.45], [at(52, 1), 0], [1, 0]], hand: 0.3 }),
  // 3 close on him praying, slide right to the laughing men, wide as the boots fly, push into his face when they hit
  C([[0, 420, 1250, 1.3, 0], [at(66, 2), 820, 1150, 1.14, 0], [at(84, 2), 700, 1190, 1.04, 0], [at(108, 2), 460, 1300, 1.4, 0], [1, 440, 1310, 1.52, 0]], { jolts: [at(89, 2), at(109, 2)], hand: 0.4 }),
  // 4 the TRANSFER paper, tilt up to the captain as he points, out to the two-shot, push on Doss for "But he told him"
  C([[0, 770, 1120, 1.62, 0], [at(34, 3), 760, 1130, 1.38, 0], [at(64, 3), 540, 1200, 1.05, 0], [1, 330, 1100, 1.38, 0]], { hand: 0.35 }),
  // 5 slow push on Doss as he speaks; cut to the captain's face on "saving life"
  C([[0, 680, 880, 1.22, 0], [at(64, 4), 707, 840, 1.32, 0], [at(64.4, 4), 392, 840, 1.4, 0], [1, 380, 830, 1.5, 0]], { hand: 0.35 }),
  // 6 into the battle: start at the bottom of the net and tilt up with the climbers to the burning top; bumps on both blasts
  C([[0, 420, 1480, 1.22, -0.8], [at(80, 5), 560, 1180, 1.06, -0.4], [1, 620, 1000, 1.0, 0]], { whip: true, jolts: DOSS_SHELLS[5].map((q) => at(q[0], 5)), hand: 1.2 }),
  // 7 chaos wide on the retreat, then down to the wounded on "wounded men", then onto Doss kneeling by them
  C([[0, 540, 1120, 1.0, 0.8], [at(62, 6), 560, 1180, 1.04, 0], [at(96, 6), 660, 1640, 1.18, 0], [at(140, 6), 330, 1400, 1.32, -0.5], [1, 300, 1380, 1.38, 0]], { jolts: DOSS_SHELLS[6].map((q) => at(q[0], 6)), hand: 1.3 }),
  // 8 close on him at the edge, tilt down the cliff along the rope to its short end, cut to his hands tying the two loops
  C([[0, 700, 900, 1.3, 0], [at(40, 7), 720, 980, 1.22, 0], [at(78, 7), 880, 1650, 1.36, 0], [S8_CUT - 0.0035, 890, 1700, 1.42, 0], [S8_CUT, 540, 1180, 1.0, 0], [1, 540, 1200, 1.12, 0]], { jolts: DOSS_SHELLS[7].map((q) => at(q[0], 7)), hand: 0.8 }),
  // 9 his strain, tilt down with the man he lowers, back to his face for the prayer (slow push), then the silence: pull back wide
  C([[0, 400, 1040, 1.25, 0], [at(36, 8), 690, 1720, 1.1, 0], [at(68, 8), 700, 1900, 1.1, 0], [at(86, 8), 400, 960, 1.4, 0], [at(152, 8), 360, 900, 1.56, 0], [at(186, 8), 540, 1350, 1.0, 0], [1, 540, 1360, 1.0, 0]], { hand: 0.3 }),
  // 10 tracking shot: the camera walks with him as he drags each man; sunset turns to night
  C([[0, 930, 1270, 1.0, 0], [0.33, 660, 1275, 1.04, 0], [0.3335, 910, 1260, 1.06, 0], [0.664, 640, 1265, 1.1, 0], [0.6675, 900, 1250, 1.02, 0], [1, 630, 1255, 1.06, 0]], { hand: 0.7, mb: 0.2, jolts: DOSS_SHELLS[9].map((q) => at(q[0], 9)) }),
  // 11 crane down from him on the cliff top onto all 75 men; slow push; cut to the man who laughed, push on his tear
  C([[0, 900, 780, 1.5, 0], [at(20, 10), 540, 1350, 1.0, 0], [S11_CUT - 0.0035, 520, 1420, 1.06, 0], [S11_CUT, 620, 1300, 1.2, 0], [1, 660, 1370, 1.48, 0]], { hand: 0.35 }),
  // 12 the captain's face looking up, tilt up the rope to Doss, back down to the captain's relief on "Saved too"
  C([[0, 680, 1430, 1.4, 0], [at(44, 11), 420, 1200, 1.1, 0], [1, 650, 1380, 1.32, 0]], { hand: 0.35 }),
  // 13 a slow pull back on him alone at dawn; cut to his empty hands; push in through them into the first frame (loop)
  C([[0, 640, 1060, 1.4, 0], [S13_CUT - 0.0035, 620, 1180, 1.0, 0], [S13_CUT, 540, 1420, 1.04, 0], [0.8, 540, 1450, 1.3, 0], [0.975, ...L1.slice(1)] as K5, [1, ...L1.slice(1)] as K5], { hand: 0.3 }),
];
export const DOSS_KEYS: string[][] = [
  ["gun", "war", "why"], ["saving", "life", "taking"], ["medic", "shoes"], ["captain", "gone"], ["side", "saving", "life"], ["cliff", "okinawa", "fire"],
  ["back", "seventy-five", "wounded"], ["stayed", "no", "gun", "rope"], ["one", "lord", "more"], ["twelve", "hours"], ["seventy-five", "laughed"], ["captain", "saved"], ["bullet", "rope", "name"]];

// cover still (owner approved v7 2026-12-26): the hook frame, the rifle pushed at his open hands, with the first line as the question
const CoverHead: React.FC<{ y: number; size: number; c?: string; children: React.ReactNode }> = ({ y, size, c = "#FFFFFF", children }) =>
  <text x={540} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" fill={c} stroke="#1E1E1E"
    strokeWidth={size * 0.17} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>{children}</text>;
export const DOSS_COVER: { fn: ShotFn; light?: Light }[] = [{ light: "bright", fn: () => <g>
  <g transform="translate(-90 -400) scale(1.17)"><Hook t={40} d={DOSS_D[0]} /></g>
  <rect x={-400} y={230} width={1880} height={420} fill="#0E1A2A" opacity={0.42} />
  <CoverHead y={400} size={84}>HE REFUSED A GUN</CoverHead>
  <CoverHead y={575} size={128}>IN A WAR<tspan fill={RED}>?</tspan></CoverHead>
</g> }];
