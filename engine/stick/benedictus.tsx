// Stickbelievable Short #7: Edouard Benedictus and safety glass (vertical 1080x1920).
// Owner 2026-12-05: smoother stickman (v7: curved limbs + idle life, no robotic hinges), consistent objects (benedictus-kit:
// one design per object, screen-constant outlines), better camera (v7 look-at camera: smooth keys, roll, impact kicks,
// motion blur, parallax), and better FX (fx.tsx: crack webs that grow, real shattering, spills, splashes, dust, flashes).
// Loop: "...one flask that fell off a shelf. / This glass flask hit the floor..." Shot 15 ends on the flask tipping off the
// shelf edge (FallECU p -1 -> 0) and shot 1 starts on the same frame and lets it fall (p 0 -> 1).
import React from "react";
import { INK, Kit, Pose, Stick } from "./char";
import { Glow, LIGHT, Light, Lyr, Rays, Screen, Sky } from "./cine";
import { cl, ez, O, P, lerpP, popS, rnd, T, walkP } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { Doc } from "./cochrane-kit";
import { Clock, Hand } from "./props";
import { CrackWeb, DustPuff, FallStreaks, GasCloud, Glints, GLASS, ImpactFlash, ShineSweep, Spill, Splat, crackGeo } from "./fx";
import { AerialRoads, AMBER, BRASS, Car1905, Car1930, DriverView, Easel, Flask, Gavel, Glassware, Hammer, LabRoom, LAB_FLOOR, Ladder, LayerStack, Newspaper, Pane, Piano, Press, RED, SHELF_Y, Trench, WALL, Westminster, WOOD, WOOD_D } from "./benedictus-kit";
import type { Cam } from "./ShortVideo";

type ShotFn = React.FC<{ t: number; d: number }>;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const kk = (u: number, a: number, b: number) => ez((u - a) / (b - a));
const cutOf = (u: number, cuts: number[]) => { let i = 0; cuts.forEach((c) => { if (u >= c) i++; }); return i; };
// overshoot-and-settle (follow-through) 0..1
const spr = (q: number) => (q <= 0 ? 0 : 1 - Math.exp(-5 * q) * Math.cos(9 * q));
const eo = (x: number) => 1 - Math.pow(1 - cl(x), 3);

// ---------- cast (v7: smooth bodies) ----------
const V7 = { soft: true, body: "v7" as const, shoe: "#2E2420" };
export const BENE: Kit = { ...V7, coat: "lab", shirt: "#F3F1EA", sleeve: "#F3F1EA", pants: "#3A3A44", stache: true, hair: "side", hairC: "#3A2A20", bow: true };
const BENE_PAINT: Kit = { ...BENE, coat: undefined, shirt: "#5A6E8A", sleeve: "#5A6E8A", apron: "#E9DCC6" };
const BENE_SUIT: Kit = { ...BENE, coat: "suit", shirt: "#3B3733", sleeve: "#3B3733", tie: "#C8402E", bow: false };
const LADY1: Kit = { ...V7, gown: "#5B7A8C", shirt: "#5B7A8C", sleeve: "#5B7A8C", puff: true, hat: "lady", lips: true, lashes: true };
const LADY2: Kit = { ...V7, gown: "#8C5B6A", shirt: "#8C5B6A", sleeve: "#8C5B6A", puff: true, hat: "lady", lips: true, lashes: true, skin: "#D9B48F" };
const DRIVER: Kit = { ...V7, hat: "driver", stache: true, shirt: "#3B3733", sleeve: "#3B3733", pants: "#2A2D33" };
const BOSS: Kit = { ...V7, hat: "top", stache: true, shirt: "#2A2D33", coat: "suit", tie: "#6E2F45", sleeve: "#2A2D33", pants: "#2A2D33", skin: "#E8C9A8" };
const SOLDIER: Kit = { ...V7, hat: "army", shirt: "#7A7350", sleeve: "#7A7350", pants: "#6B6546", belt: "#4A3A2A", shoe: "#3A2E22" };
const SOLDIER_M: Kit = { ...SOLDIER, mask: true };
const MP: Kit = { ...V7, hat: "bowler", stache: true, shirt: "#33373F", coat: "suit", tie: "#2F5E8A", sleeve: "#33373F", pants: "#2A2D33" };
const ST = (o: { kit?: Kit; t: number; x: number; y: number; s: number; id: string; pose?: Partial<Pose> | Pose; expr?: any; fx?: any[]; look?: number; hold?: React.ReactNode; holdL?: React.ReactNode; flip?: boolean; talk?: number; shadow?: boolean }) =>
  <Stick trait="none" pose={P(o.pose ?? {})} expr={o.expr ?? "calm"} fx={o.fx} id={o.id} x={o.x} y={o.y} s={o.s} t={o.t} kit={o.kit ?? BENE} look={o.look} hold={o.hold} holdL={o.holdL} flip={o.flip} talk={o.talk} shadow={o.shadow} />;
// blend between two poses with easing (no pose snaps)
const PB = (a: Partial<Pose>, b: Partial<Pose>, k: number) => lerpP(P(a), P(b), ez(k));
const FREL = 0.7; // the hero flask, relative to the man holding it (same size in every shot)

// ---------- the fall (shared by shot 15's ending and shot 1's opening = the loop) ----------
// p -1..0: the flask tips over the shelf edge; 0..1: it falls to the floor (y 1500)
const FallECU: React.FC<{ t: number; p: number; id: string }> = ({ t, p, id }) => {
  const tip = cl(p + 1), fall = cl(p);
  const fy = 640 + fall * fall * 860, fx = p < 0 ? 470 + tip * 50 : 520 + fall * 40;
  const rot = p < 0 ? tip * tip * 30 : 30 + fall * 50 - (fall > 0.8 ? (fall - 0.8) * 400 : 0);
  return (
    <g>
      <Sky l="interior" id={`${id}-s`} />
      <Lyr id={`${id}-b`} z={2.6} haze={LIGHT.interior.haze}><g transform="translate(540 900) scale(1.8) translate(-330 -760)"><LabRoom t={t} id={`${id}-r`} /></g></Lyr>
      <Lyr id={`${id}-sh`} z={0.25}><rect x={-400} y={640} width={980} height={60} rx={6} fill={WOOD} {...O(5)} /><path d="M-400 652 H 570" stroke="#fff" strokeWidth={4} opacity={0.2} />
        <path d="M120 700 v 90 l 50 -90 Z" fill={WOOD_D} {...O(5)} /><Glassware x={260} y={640} s={2.4} kind={0} c="#B98A5A" /></Lyr>
      <Lyr id={`${id}-fl`} z={0}><rect x={-400} y={1500} width={1900} height={900} fill="#4A3324" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-400 ${1540 + i * i * 34} H 1500`} stroke="#3A281C" strokeWidth={6} />)}
        <path d="M-400 1500 H 1500" {...O(5)} /></Lyr>
      <FallStreaks x={fx} y={fy - 300} k={fall > 0.12 && fall < 0.97 ? 1 : 0} w={240} len={420} />
      <Flask x={fx} y={fy} s={3} id={`${id}-f`} rot={rot} />
    </g>
  );
};
// the flask on the floor after the drop (cracks growing from tau = 0)
const FloorFlask: React.FC<{ t: number; tau: number; id: string; push?: number }> = ({ t, tau, id }) => {
  const sq = tau < 0 ? 0 : Math.exp(-tau / 4) * Math.cos(tau * 0.9), k = tau < 0 ? 0 : eo(tau / 16);
  return (
    <g>
      <Sky l="interior" id={`${id}-s`} />
      <Lyr id={`${id}-b`} z={2.6} haze={LIGHT.interior.haze}><g transform="translate(540 900) scale(1.8) translate(-330 -760)"><LabRoom t={t} id={`${id}-r`} /></g></Lyr>
      <Lyr id={`${id}-fl`} z={0}><rect x={-400} y={1500} width={1900} height={900} fill="#4A3324" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-400 ${1540 + i * i * 34} H 1500`} stroke="#3A281C" strokeWidth={6} />)}
        <path d="M-400 1500 H 1500" {...O(5)} /></Lyr>
      <ellipse cx={560} cy={1506} rx={190} ry={22} fill="#000" opacity={0.25} />
      <Flask x={560} y={1500} s={3} id={`${id}-f`} rot={0} crack={k} sq={sq} />
      <ImpactFlash x={600} y={1420} k={tau / 10} r={220} />
      <DustPuff x={560} y={1500} k={tau / 34} s={1.3} />
    </g>
  );
};

// ============ SHOTS ============
// 1 HOOK: the fall (camera rides down with it) -> SMASH on the floor, a web of cracks -> slow push: not one piece fell out
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.27, 0.58]);
  if (c === 0) return <FallECU t={t} p={u / 0.27} id="s1a" />;
  const tau = t - 0.27 * d;
  if (c === 1) return <g><FloorFlask t={t} tau={tau} id="s1b" /><Burst x={800} y={1020} s={popS(t, 0.27 * d + 2) * 0.5} text="SMASH!" size={120} fill="#F6EEDB" color={INK} rot={8} /></g>;
  const v = (u - 0.58) / 0.42;
  return <g>
    <FloorFlask t={t} tau={60} id="s1c" />
    <Glints t={t} pts={[[480, 1300], [640, 1380], [560, 1200]]} s={1.2} />
    {/* one loose shard trembles... and stays */}
    <g transform={`translate(${Math.sin(t * 2.2) * 3 * (1 - v)} 0)`}><path d="M610 1400 l 34 -10 l -10 36 Z" fill={GLASS} {...O(3)} /></g>
  </g>;
};
// 2: Paris 1903 (crane down past the tower to the lab window) -> chemist (pours) -> painter (paint flick) -> composer (piano)
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.27, 0.58, 0.82]);
  if (c === 0) return <g>
    <Sky l="dawn" id="s2s" />
    <Lyr id="s2far" z={1.4} haze={LIGHT.dawn.haze}><g transform="translate(-280 -260) scale(1.5)"><rect x={0} y={1000} width={1080} height={900} fill="#9A8A98" /></g>
      <g transform="translate(250 1250)"><path d="M-6 -1000 L 6 -1000 L 30 -700 L 70 -420 L 110 -230 L 220 0 L 140 0 Q 0 -170 -140 0 L -220 0 L -110 -230 L -70 -420 L -30 -700 Z" fill="#6A6478" /><rect x={-90} y={-430} width={180} height={18} fill="#6A6478" /><rect x={-150} y={-240} width={300} height={22} fill="#6A6478" /></g></Lyr>
    <Lyr id="s2mid" z={0.9} haze={LIGHT.dawn.haze}>{Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`translate(${-120 + i * 210} ${1250 + (i % 2) * 60})`}>
      <rect x={0} y={0} width={190} height={900} fill={["#C9B79A", "#D9C8A8", "#BFAE90"][i % 3]} {...O(5)} /><path d="M-10 0 L 30 -90 H 160 L 200 0 Z" fill="#5A6070" {...O(5)} />
      <rect x={60} y={-140} width={24} height={60} fill="#8A5A44" {...O(4)} />{[0, 1, 2].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={30 + k * 80} y={60 + r * 140} width={50} height={80} fill={r === 1 && i === 3 ? "#FFD27A" : "#5A6E80"} {...O(4)} />))}</g>)}</Lyr>
    <Screen><Tag x={60} y={330} k={kk(u, 0.1, 0.25)} text="PARIS · 1903" size={52} /></Screen>
  </g>;
  if (c === 1) { const v = (u - 0.27) / 0.31;
    return <g>
      <Sky l="interior" id="s2s2" />
      <Lyr id="s2r" z={1.5} haze={LIGHT.interior.haze}><LabRoom t={t} id="s2lab" win="dawn" /></Lyr>
      <rect x={560} y={1720} width={600} height={40} fill={WOOD} {...O(5)} /><rect x={600} y={1760} width={520} height={400} fill={WOOD_D} {...O(5)} />
      {ST({ t, x: 400, y: 1900, s: 1.9, id: "s2b", expr: "determined", look: 6, pose: { lean: 4, armR: [lerp(70, 96, kk(v, 0, 0.2)), 0], armL: [40, 40] },
        hold: <g transform={`rotate(${lerp(-10, -70, kk(v, 0, 0.2))})`}><path d="M-22 -60 L 22 -60 L 26 0 L -26 0 Z" fill={GLASS} opacity={0.7} {...O(3)} /><path d="M-24 -26 L 24 -26 L 26 0 L -26 0 Z" fill={AMBER} /></g> })}
      <Flask x={760} y={1720} s={1.9 * FREL} id="s2f" liquid={kk(v, 0.3, 1) * 0.5} />
      <Spill x={735} y={1440} toY={1560} t={t} amt={kk(v, 0.18, 0.4)} stop={kk(v, 0.85, 1)} vx={12} w={14} puddle={0} id="s2sp" splash={false} />
      <Screen><Tag x={60} y={1080} k={kk(v, 0.05, 0.45)} text="ÉDOUARD BÉNÉDICTUS" size={46} /></Screen>
      <Screen><Tag x={60} y={1170} k={kk(v, 0.78, 0.98)} text="CHEMIST" size={46} /></Screen>
    </g>; }
  if (c === 2) { const v = (u - 0.58) / 0.24;
    return <g>
      <Sky l="interior" id="s2s3" />
      <Lyr id="s2r3" z={1.6} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.3) translate(-540 -960)"><LabRoom t={t} id="s2lab3" win="dawn" /></g></Lyr>
      <Easel x={700} y={1760} s={1.6} />
      <Splat x={690} y={1260} k={kk(v, 0.3, 0.7)} color="#E07A5F" s={1.1} />
      {ST({ t, x: 300, y: 1900, s: 1.8, id: "s2p", kit: BENE_PAINT, expr: "happy", look: 6, pose: PB({ armR: [150, 10] }, { armR: [70, 20], lean: 6 }, kk(v, 0.15, 0.35)),
        hold: <g transform="rotate(-30)"><rect x={-5} y={-90} width={10} height={100} rx={4} fill={WOOD} {...O(3)} /><path d="M-7 -90 Q 0 -120 7 -90 Z" fill="#E07A5F" {...O(3)} /></g> })}
      <Screen><Tag x={60} y={1170} k={kk(v, 0.25, 0.5)} text="PAINTER" size={46} /></Screen>
    </g>; }
  const v = (u - 0.82) / 0.18, key = Math.floor(t / 4) % 21;
  return <g>
    <Sky l="interior" id="s2s4" />
    <Lyr id="s2r4" z={1.6} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.3) translate(-540 -960)"><LabRoom t={t} id="s2lab4" win="dawn" /></g></Lyr>
    {ST({ t, x: 260, y: 1900, s: 1.8, id: "s2c", kit: BENE_SUIT, expr: "laugh", look: 6, pose: { lean: 10 + Math.sin(t * 0.5) * 4, tilt: Math.sin(t * 0.4) * 8, armR: [100 + Math.sin(t * 0.9) * 10, 20], armL: [80 + Math.cos(t * 0.9) * 10, 30] } })}
    <Piano x={680} y={1820} s={1.3} press={key} />
    {[0, 1, 2, 3].map((i) => { const q = ((t * 0.03 + i * 0.25) % 1); return <T key={i} x={560 + i * 60 + Math.sin(q * 8) * 30} y={1200 - q * 500} size={90} color={INK}>{i % 2 ? "♪" : "♫"}</T>; })}
    <Screen><Tag x={60} y={1170} k={kk(v, 0.15, 0.45)} text="COMPOSER" size={46} /></Screen>
  </g>;
};
// 3: up the ladder (camera pushes in on the shelf) -> he reaches for a jar -> the flask wobbles off (camera tilts down after it)
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, climb = kk(u, 0.02, 0.38), footY = lerp(LAB_FLOOR, 1130, climb) - Math.abs(Math.sin(climb * Math.PI * 4)) * 18;
  const reach = kk(u, 0.38, 0.5), bump = u > 0.5 ? Math.sin((u - 0.5) * 60) * Math.exp(-(u - 0.5) * 14) * 14 : 0;
  const fall = cl((u - 0.62) / 0.26), fy = SHELF_Y + fall * fall * 1150, frot = u < 0.62 ? bump + (u > 0.55 ? (u - 0.55) * 260 : 0) : 18 + fall * 160;
  const pose = climb < 1 && climb > 0 ? lerpP(P({ legL: [40, -70], legR: [-4, 4], armR: [160, 10], armL: [150, 20] }), P({ legL: [-4, 4], legR: [40, -70], armR: [150, 20], armL: [160, 10] }), (Math.sin(climb * Math.PI * 4) + 1) / 2)
    : P({ legL: [-4, 4], legR: [20, -30], armR: [lerp(150, 125, reach), lerp(20, 4, reach)], armL: [170, -10], lean: lerp(0, 10, reach) });
  const shock = u > 0.56;
  return (
    <g>
      <Sky l="interior" id="s3s" />
      <Lyr id="s3r" z={0} haze={LIGHT.interior.haze}><LabRoom t={t} id="s3lab" /></Lyr>
      <Ladder x={560} y={LAB_FLOOR} h={760} s={1.3} lean={-6} />
      {ST({ t, x: 660, y: footY, s: 1.45, id: "s3b", flip: true, expr: shock ? "shocked" : "calm", fx: shock ? ["sweat"] : [], look: shock ? -2 : 6, pose })}
      <g opacity={u < 0.97 ? 1 : 0}><Flask x={340 + (u > 0.55 ? (u - 0.55) * 260 : 0)} y={fy} s={1} id="s3f" rot={frot} /></g>
      <FallStreaks x={360} y={fy - 60} k={fall > 0.1 && fall < 0.95 ? 1 : 0} w={90} len={200} />
      {u > 0.5 && u < 0.62 && <Burst x={260} y={480} s={popS(t, 0.5 * d) * 0.32} text="BUMP" size={110} fill="#F6EEDB" color={INK} rot={-8} />}
    </g>
  );
};
// 4: floor macro in slow motion: CRACK, the web spreads -> he picks it up and holds it to the window light: it kept its shape
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.47]);
  if (c === 0) { const tau = (t - 0.02 * d) * 0.55; // slow motion
    return <g><FloorFlask t={t} tau={tau} id="s4a" />
      <Lyr id="s4l" z={1.2}><Ladder x={120} y={1500} h={900} s={1.6} lean={-4} /></Lyr>
      <Burst x={430} y={1040} s={popS(t, 0.02 * d) * 0.5} text="CRACK!" size={130} fill="#FFD23F" color={RED} rot={-8} /></g>; }
  const v = (u - 0.47) / 0.53;
  return (
    <g>
      <Sky l="interior" id="s4s2" />
      <Lyr id="s4r" z={2.0} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.5) translate(-760 -700)"><LabRoom t={t} id="s4lab" /></g></Lyr>
      <Rays id="s4ry" x={1000} y={300} angle={-30} spread={34} op={0.4} />
      {ST({ t, x: 470, y: 2380, s: 3.0, id: "s4b", expr: v < 0.35 ? "shocked" : "starry", fx: v > 0.5 ? ["sparkle"] : [], look: 8,
        pose: PB({ armR: [60, 40], armL: [-20, 20] }, { armR: [112, 36], armL: [-20, 20], tilt: 6 }, kk(v, 0, 0.3)),
        hold: <g transform={`translate(10 -10) rotate(${-8 + Math.sin(t * 0.1) * 4})`}><Flask x={0} y={60} s={FREL} id="s4hf" crack={1} shine={kk(v, 0.4, 0.8)} /></g> })}
      <Glow id="s4g" x={720} y={1150} r={260} color="#FFF4D6" op={0.35 * kk(v, 0.2, 0.6)} />
    </g>
  );
};
// 5: WHY? rewind -> weeks earlier: a celluloid solution poured into the flask -> time-lapse: it dries into a thin plastic film
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.12, 0.46]);
  if (c === 0) return <g>
    <FloorFlask t={t} tau={60} id="s5a" />
    <rect x={-300} y={-300} width={1700} height={2600} fill="#2A2A28" opacity={0.35} />
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-100} y={rnd(i) * 1920} width={1300} height={4 + rnd(i + 3) * 10} fill="#fff" opacity={0.25} transform={`translate(${((t * 80 + i * 300) % 1600) - 800} 0)`} />)}
    <T x={540} y={900} size={240} color="#F6EEDB" outline w={900}>WHY?</T>
  </g>;
  const lab = (id: string, zoom: number) => <Lyr id={id} z={1.8} haze={LIGHT.sepia.haze}><g transform={`translate(540 960) scale(${zoom}) translate(-810 -1300)`}><LabRoom t={t} id={`${id}-lab`} /></g></Lyr>;
  if (c === 1) { const v = (u - 0.12) / 0.34;
    return <g>
      <Sky l="sepia" id="s5s" />{lab("s5r", 1.8)}
      <rect x={-300} y={1500} width={1700} height={900} fill={WOOD} {...O(6)} />
      <Flask x={560} y={1520} s={4.2} id="s5f" liquid={kk(v, 0.25, 0.9) * 0.75} label={false} />
      <g transform={`translate(${880} ${640}) rotate(${lerp(-20, -112, kk(v, 0, 0.2))})`}><path d="M-60 -40 H 60 V 160 Q 60 190 30 190 H -30 Q -60 190 -60 160 Z" fill={GLASS} opacity={0.75} {...O(5)} /><path d="M-60 60 H 60 V 160 Q 60 190 30 190 H -30 Q -60 190 -60 160 Z" fill={AMBER} /><rect x={-30} y={-80} width={60} height={44} fill={GLASS} {...O(5)} /></g>
      <Spill x={700} y={600} toY={1100} t={t} amt={kk(v, 0.18, 0.5)} stop={kk(v, 0.85, 1)} vx={-120} w={30} puddle={0} id="s5sp" />
      <Screen><Tag x={60} y={330} k={kk(v, 0.05, 0.3)} text="EARLIER" size={44} /></Screen>
      <Screen><Tag x={60} y={1720} k={kk(v, 0.35, 0.65)} text="CELLULOID SOLUTION" size={44} /></Screen>
    </g>; }
  const v = (u - 0.46) / 0.54, lv = (1 - kk(v, 0.05, 0.7)) * 0.75;
  return <g>
    <Sky l="sepia" id="s5s3" />{lab("s5r3", 1.8)}
    <rect x={-300} y={1500} width={1700} height={900} fill={WOOD} {...O(6)} />
    <Clock x={880} y={420} r={110} h={v * 40} />
    <Flask x={560} y={1520} s={4.2} id="s5f3" liquid={lv} film={kk(v, 0.3, 0.9)} label={false} shine={kk(v, 0.75, 1)} />
    {Array.from({ length: 6 }).map((_, i) => { const q = (t * 0.03 + i / 6) % 1; return <path key={i} d={`M${500 + i * 24} ${1020 - q * 420} q 20 -30 0 -60 q -20 -30 0 -60`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={(1 - q) * 0.6 * (1 - kk(v, 0.6, 0.8))} />; })}
    <Screen><Tag x={60} y={1720} k={kk(v, 0.45, 0.8)} text="THIN PLASTIC FILM" size={44} /></Screen>
  </g>;
};
// 6: cutaway: the shards try to fly apart and the film snaps them back -> he puts the cracked flask back on the shelf
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.74]);
  if (c === 0) { const v = u / 0.74, geo = crackGeo(7), R = 420, cx = 540, cy = 1100;
    const tug = (i: number) => { const q = v * 3 - (rnd(i) * 0.6); const ph = q - Math.floor(q); return q < 0.3 ? 0 : (ph < 0.35 ? eo(ph / 0.35) : 1 - spr((ph - 0.35) * 2.2)) * 38; };
    return <g>
      <Sky l="interior" id="s6s" />
      <Lyr id="s6r" z={2.4} haze={LIGHT.interior.haze}><LabRoom t={t} id="s6lab" /></Lyr>
      <circle cx={cx} cy={cy} r={R + 30} fill={AMBER} opacity={0.9} {...O(6)} />
      <defs><clipPath id="s6c"><circle cx={cx} cy={cy} r={R} /></clipPath></defs>
      <g clipPath="url(#s6c)">{geo.cells.map((cel, i) => { const pts = cel.map((p) => [cx + p[0] * R, cy + p[1] * R]); const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
        const L = Math.hypot(mx - cx, my - cy) || 1, o = tug(i);
        return <g key={i} transform={`translate(${((mx - cx) / L) * o} ${((my - cy) / L) * o})`}>
          {o > 2 && <path d={`M${mx} ${my} L ${mx - ((mx - cx) / L) * o} ${my - ((my - cy) / L) * o}`} stroke={AMBER} strokeWidth={14} strokeLinecap="round" />}
          <path d={"M" + pts.map((p) => p.join(" ")).join(" L") + " Z"} fill={GLASS} opacity={0.85} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>; })}</g>
      <circle cx={cx} cy={cy} r={R + 30} fill="none" {...O(6)} />
      <Screen><Tag x={60} y={1720} k={kk(v, 0.05, 0.25)} text="PLASTIC FILM = GLUE" size={44} /></Screen>
      <Glints t={t} pts={[[400, 900], [690, 1250], [560, 760]]} />
    </g>; }
  const v = (u - 0.74) / 0.26;
  return <g>
    <Sky l="interior" id="s6s2" />
    <Lyr id="s6r2" z={0} haze={LIGHT.interior.haze}><LabRoom t={t} id="s6lab2" hero heroCrack={1} /></Lyr>
    {ST({ t, x: 560, y: LAB_FLOOR + 10, s: 1.5, id: "s6b", flip: true, expr: "smug", look: -6, pose: PB({ armR: [150, -30] }, { armR: [40, 20] }, kk(v, 0.1, 0.6)) })}
  </g>;
};
// 7: newspaper spins in -> the picture comes alive: a 1905 motor car hits a post, the windscreen bursts -> he reads, horrified
// v = 0..1 approach; th = frames since the hit (< 0 before); the glass flies in slow motion
const CarCrash: React.FC<{ t: number; v: number; id: string; th?: number }> = ({ t, v, id, th = -1 }) => {
  const moving = th < 0, x = moving ? lerp(120, 470, v) : 470 + spr(th / 12) * 6, tau = th < 0 ? 0 : th * 0.42 + 0.5;
  const bob = moving ? Math.sin(t * 0.9) * 4 : -Math.exp(-th / 5) * 22 * Math.cos(th * 0.9);
  const scared = !moving;
  return <g>
    <Sky l="day" id={`${id}-s`} />
    <Lyr id={`${id}-far`} z={1.6} haze={LIGHT.day.haze}><rect x={-400} y={1150} width={1900} height={300} fill="#9DB08A" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-200 + i * 380} cy={1160} r={170} fill="#7E9A72" />)}</Lyr>
    <rect x={-400} y={1400} width={1900} height={1000} fill="#B9A585" /><path d="M-400 1400 H 1500" {...O(5)} />
    {/* the post the car hits */}
    <g transform={`translate(860 1460) rotate(${scared ? -spr(th / 8) * 6 : 0})`}><rect x={-30} y={-520} width={60} height={520} fill={WOOD} {...O(6)} /><rect x={-80} y={-520} width={160} height={30} fill={WOOD_D} {...O(5)} /></g>
    <Car1905 x={x} y={1460} s={1.15} spin={moving ? t * 14 : 0} tau={tau} bob={bob}>
      {ST({ t, x: -230, y: -110, s: 0.62, id: `${id}-l2`, kit: LADY2, expr: scared ? "scared" : "happy", look: 6, shadow: false, pose: scared ? { lean: -18, armR: [150, 40], armL: [140, 30] } : { armR: [30, 30] } })}
      {ST({ t, x: -110, y: -110, s: 0.62, id: `${id}-l1`, kit: LADY1, expr: scared ? "scared" : "laugh", look: 6, shadow: false, pose: scared ? { lean: -20, tilt: -10, armR: [150, 30], armL: [130, 40] } : { armR: [40, 30] } })}
      {ST({ t, x: 30, y: -110, s: 0.62, id: `${id}-d`, kit: DRIVER, expr: scared ? "scared" : "happy", look: 6, shadow: false, pose: scared ? { lean: -14, armR: [150, -40], armL: [-150, 40] } : { armR: [80, 30] } })}
    </Car1905>
    {scared && <ImpactFlash x={x + 160} y={1170} k={th / 10} r={220} />}
    {scared && <DustPuff x={x + 330} y={1460} k={th / 45} s={1.2} color="#CDBB98" />}
  </g>;
};
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.2, 0.86]);
  if (c === 0) { const v = u / 0.2, k = eo(v * 1.3);
    return <g>
      <Sky l="interior" id="s7s" />
      <Lyr id="s7r" z={2.0} haze={LIGHT.interior.haze}><rect x={-400} y={-400} width={1900} height={2800} fill={WOOD} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-400 ${-200 + i * 220} H 1500`} stroke={WOOD_D} strokeWidth={8} />)}</Lyr>
      <Newspaper x={540} y={960} s={lerp(0.15, 1.35, k)} rot={lerp(-720, -4, k)} id="s7n"><g transform="translate(0 60) scale(0.52) translate(-560 -1250)"><CarCrash t={t} v={0.5} id="s7np" /></g><rect x={-280} y={-150} width={560} height={420} fill="#B8A57E" opacity={0.35} style={{ mixBlendMode: "multiply" }} /></Newspaper>
    </g>; }
  if (c === 1) { const v = (u - 0.2) / 0.56, hitU = 0.29;
    return <g><CarCrash t={t} v={cl((u - 0.2) / (hitU - 0.2))} th={u < hitU ? -1 : t - hitU * d} id="s7c" />
      <Screen><Tag x={60} y={330} k={kk(v, 0.02, 0.2)} text="A MOTOR-CAR CRASH" size={44} /></Screen></g>; }
  const v = (u - 0.86) / 0.14;
  return <g>
    <Sky l="interior" id="s7s3" />
    <Lyr id="s7r3" z={2.0} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.4) translate(-540 -760)"><LabRoom t={t} id="s7lab" /></g></Lyr>
    {ST({ t, x: 560, y: 2350, s: 2.9, id: "s7b", kit: BENE_SUIT, expr: "worried", fx: ["sweat"], look: -4, pose: { armR: [100, 50], armL: [100, 50], tilt: -6 } })}
    <Newspaper x={560} y={1900} s={0.75} rot={6} id="s7n3"><rect x={-300} y={-200} width={600} height={500} fill="#C8BB9A" /></Newspaper>
  </g>;
};
// 8: he remembers: rack focus from his face to the cracked flask on the shelf -> glass / plastic / glass come together -> the press
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.34, 0.9]);
  if (c === 0) { const v = u / 0.34;
    return <g>
      <Sky l="interior" id="s8s" />
      <Lyr id="s8r" z={1.6} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.9) translate(-330 -560)"><LabRoom t={t} id="s8lab" hero heroCrack={1} /></g>
        <Glints t={t} pts={[[540, 820], [600, 900]]} s={1.6} /></Lyr>
      <Lyr id="s8b" z={0}>{ST({ t, x: 760, y: 2500, s: 3.2, id: "s8bb", kit: BENE_SUIT, expr: v < 0.45 ? "worried" : "starry", fx: v > 0.55 ? ["sparkle"] : [], look: v < 0.45 ? 0 : -8, pose: { tilt: v < 0.45 ? -6 : -14, armR: [40, 40] } })}</Lyr>
    </g>; }
  if (c === 1) { const v = (u - 0.34) / 0.56;
    return <g>
      <Sky l="interior" id="s8s2" />
      <Lyr id="s8r2" z={2.2} haze={LIGHT.interior.haze}><LabRoom t={t} id="s8lab2" /></Lyr>
      <LayerStack x={470} y={1000} s={1.45} k={kk(v, 0.55, 0.97)} labels={kk(v, 0.2, 0.4)} />
      <Glints t={t} pts={[[300, 900], [640, 840]]} s={kk(v, 0.85, 1)} />
    </g>; }
  const v = (u - 0.9) / 0.1;
  return <g>
    <Sky l="interior" id="s8s3" />
    <Lyr id="s8r3" z={1.8} haze={LIGHT.interior.haze}><LabRoom t={t} id="s8lab3" /></Lyr>
    <Press x={560} y={1640} s={1.15} k={0.3 + 0.7 * eo(v * 2.5)}><LayerStack x={0} y={-130} s={0.6} k={1} /></Press>
    {ST({ t, x: 170, y: 1900, s: 1.6, id: "s8bp", expr: "determined", look: 6, pose: { lean: 10, armR: [150 + Math.sin(t * 0.6) * 10, -20], armL: [140, 0] } })}
  </g>;
};
// 9: split test, same hammer blow: ORDINARY glass bursts into flying shards, HIS glass cracks and holds -> push in on his
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.8]), hit = 0.06;
  if (c === 0) { const swing = u < hit ? lerp(-70, 10, ez(u / hit)) : 10 - spr((u - hit) * 5) * 8, tau = u < hit ? 0 : (t - hit * d) * 0.5 + 0.5;
    return <g>
      <Sky l="interior" id="s9s" />
      <Lyr id="s9r" z={2.2} haze={LIGHT.interior.haze}><LabRoom t={t} id="s9lab" /></Lyr>
      <rect x={530} y={-300} width={20} height={2600} fill={INK} />
      <Pane x={270} y={1050} w={340} h={470} id="s9a" laminated={false} tau={tau} ix={0} iy={-40} />
      <Pane x={810} y={1050} w={340} h={470} id="s9b" crack={u < hit ? 0 : eo((u - hit) / 0.14)} ix={0} iy={-40} />
      {[270, 810].map((x, i) => <g key={i} transform={`translate(${x + 230} 640)`}><Hand x={0} y={0} s={0.9} rot={200} grip="fist" c="#E8D2B6" arm={300} /><g transform="translate(-40 10)"><Hammer s={1} rot={-90 - swing} /></g></g>)}
      <g transform="translate(270 1500)"><rect x={-180} y={-46} width={360} height={70} rx={10} fill={INK} /><T x={0} y={4} size={40} color="#F6EEDB" w={900}>ORDINARY</T></g>
      <g transform="translate(810 1500)"><rect x={-180} y={-46} width={360} height={70} rx={10} fill={INK} /><T x={0} y={4} size={40} color="#F2B705" w={900}>HIS GLASS</T></g>
      {u > hit && <ImpactFlash x={270} y={1010} k={(t - hit * d) / 10} r={160} />}
      {u > hit && <ImpactFlash x={810} y={1010} k={(t - hit * d) / 10} r={160} />}
    </g>; }
  const v = (u - 0.8) / 0.2;
  return <g>
    <Sky l="interior" id="s9s2" />
    <Lyr id="s9r2" z={2.2} haze={LIGHT.interior.haze}><LabRoom t={t} id="s9lab2" /></Lyr>
    <Pane x={540} y={1000} w={560} h={760} id="s9c" crack={1} iy={-60} />
    <ShineSweep clip="s9c-pc" x0={260} x1={820} y0={620} y1={1380} k={kk(v, 0.2, 0.8)} />
    {ST({ t, x: 890, y: 2050, s: 1.9, id: "s9b", flip: true, expr: "smug", look: -6, pose: { armR: [100, 10], tilt: 6 } })}
  </g>;
};
// 10: the patent: top-down, PATENTED stamp slams -> 1911: the TRIPLEX works light up
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  if (c === 0) { const v = u / 0.4;
    return <g>
      <Sky l="interior" id="s10s" />
      <Lyr id="s10r" z={1.6}><rect x={-400} y={-400} width={1900} height={2800} fill={WOOD} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-400 ${-200 + i * 220} H 1500`} stroke={WOOD_D} strokeWidth={8} />)}</Lyr>
      <g transform={`translate(0 ${lerp(900, 0, eo(v * 3))})`}>
        <Doc x={540} y={980} w={760} h={1060} rot={-3}>
          <T x={0} y={-400} size={44} w={900}>BREVET D'INVENTION</T><T x={0} y={-340} size={30} w={700}>No. 405.881 · 1909</T>
          <T x={0} y={-280} size={34} w={800}>VERRE FEUILLETÉ</T><T x={0} y={-235} size={26} w={600}>(laminated glass)</T>
          <LayerStack x={-40} y={20} s={0.9} k={0.35} labels={0} />
          <T x={0} y={330} size={28} w={600}>É. BÉNÉDICTUS · PARIS</T>
        </Doc>
      </g>
      <Screen><Stamp x={700} y={1250} s={popS(t, 0.25 * d) * 0.9} text="PATENTED 1909" rot={-12} /></Screen>
    </g>; }
  const v = (u - 0.4) / 0.6;
  return <g>
    <Sky l="dawn" id="s10s2" />
    <Lyr id="s10far" z={1.8} haze={LIGHT.dawn.haze}><rect x={-400} y={1200} width={1900} height={300} fill="#9A8A98" /></Lyr>
    <rect x={-400} y={1500} width={1900} height={900} fill="#8A7E70" /><path d="M-400 1500 H 1500" {...O(5)} />
    <g transform="translate(540 1500)">
      <path d="M-420 0 V -420 L -280 -520 V -420 L -140 -520 V -420 L 0 -520 V -420 L 140 -520 V -420 L 280 -520 V -420 L 420 -520 V 0 Z" fill="#A85A44" {...O(6)} />
      {[-300, -100, 100, 300].map((x) => <rect key={x} x={x - 50} y={-330} width={100} height={130} fill={v > 0.15 ? "#FFD27A" : "#5A6E80"} {...O(5)} />)}
      <rect x={340} y={-760} width={60} height={300} fill="#8A4A38" {...O(5)} />
      <rect x={-60} y={-160} width={120} height={160} fill={WOOD_D} {...O(5)} />
      <g transform={`translate(0 ${lerp(-640, -580, spr((v - 0.7) * 3))}) scale(${popS(t, 0.83 * d)})`}><rect x={-260} y={-60} width={520} height={120} rx={14} fill={INK} /><T x={0} y={34} size={96} color="#F2B705" w={900}>TRIPLEX</T></g>
    </g>
    <DustPuff x={910} y={760} k={((t * 0.02) % 1)} s={0.8} color="#CFC8BA" rise={2} spread={0.4} />
    <Screen><Tag x={60} y={330} k={kk(v, 0.0, 0.15)} text="1911" size={52} /></Screen>
  </g>;
};
// 11: the carmaker: not interested. He slides the glass back. NOT YET.
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, shake = u > 0.3 && u < 0.62 ? Math.sin(t * 0.9) * 10 : 0;
  return <g>
    <Sky l="interior" id="s11s" />
    <Lyr id="s11r" z={1.6} haze={LIGHT.interior.haze}><rect x={-400} y={-400} width={1900} height={2800} fill="#6A4A3E" />
      <rect x={260} y={420} width={560} height={360} fill="#F6EEDB" {...O(6)} /><g transform="translate(540 700) scale(0.7)"><Car1905 x={0} y={0} s={1} /></g></Lyr>
    {ST({ t, x: 760, y: 1840, s: 1.9, id: "s11k", kit: BOSS, flip: true, expr: u > 0.25 ? "smug" : "calm", look: -6, pose: { tilt: shake, armR: u > 0.55 ? [60, 60] : [80, 40], armL: [60, 60] } })}
    <rect x={-100} y={1420} width={1300} height={120} fill={WOOD} {...O(6)} /><rect x={-100} y={1540} width={1300} height={600} fill={WOOD_D} {...O(6)} />
    <g transform={`translate(${lerp(560, 330, kk(u, 0.42, 0.6))} 1420)`}><Pane x={0} y={-140} w={200} h={260} id="s11p" crack={0.7} stand={false} /></g>
    {ST({ t, x: 250, y: 1980, s: 2.0, id: "s11b", kit: BENE_SUIT, expr: u > 0.72 ? "sad" : u > 0.35 ? "worried" : "happy", look: 6, pose: PB({ armR: [100, 20] }, { armR: [20, 10], tilt: -10 }, kk(u, 0.45, 0.8)) })}
    <Screen><Stamp x={540} y={760} s={popS(t, 0.71 * d) * 0.95} text="NOT YET" rot={-10} /></Screen>
  </g>;
};
// 12: WWI: gas rolls in, masks on -> ECU of an eyepiece: a stone hits it, it cracks... and holds
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.58]);
  if (c === 0) { const v = u / 0.58, on = v > 0.55;
    return <g>
      <Sky l="dawn" id="s12s" />
      <Lyr id="s12t" z={0.8} haze={LIGHT.dawn.haze}><Trench t={t} /></Lyr>
      <GasCloud t={t} cover={kk(v, 0, 1) * 0.9} y={1300} />
      {ST({ t, x: 540, y: 1980, s: 2.1, id: "s12s1", kit: on ? SOLDIER_M : SOLDIER, expr: on ? "determined" : "scared", fx: on ? [] : ["sweat"], look: -6,
        pose: on ? PB({ armR: [150, 30], armL: [150, 30] }, { armR: [20, 20], armL: [-20, 20] }, kk(v, 0.55, 0.8)) : PB({}, { armR: [150, 30], armL: [150, 30] }, kk(v, 0.3, 0.55)) })}
      <Screen><Tag x={60} y={330} k={kk(v, 0.05, 0.25)} text="1914 – 1918" size={52} /></Screen>
    </g>; }
  const v = (u - 0.58) / 0.42, hit = 0.38, ck = v < hit ? 0 : eo((v - hit) / 0.25), rock = v < hit ? v / hit : 1;
  return <g>
    <Sky l="dawn" id="s12s2" />
    <Lyr id="s12t2" z={2.4} haze={LIGHT.dawn.haze}><Trench t={t} /><GasCloud t={t} cover={1} y={1200} /></Lyr>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#6E6C52" opacity={0.0} />
    <g transform="translate(540 980)">
      <circle r={470} fill="#6E6C52" {...O(8)} />
      <defs><clipPath id="s12l"><circle r={330} /></clipPath></defs>
      <circle r={330} fill="#E8D2B6" />
      <g clipPath="url(#s12l)">
        <ellipse cx={0} cy={20} rx={180} ry={v > 0.42 && v < 0.5 ? 8 : 120} fill="#fff" {...O(8)} />
        {!(v > 0.42 && v < 0.5) && <g><circle cx={lerp(30, -10, kk(v, 0.3, 0.4))} cy={30} r={56} fill={INK} /><circle cx={lerp(48, 8, kk(v, 0.3, 0.4))} cy={10} r={16} fill="#fff" /></g>}
        <path d="M-200 -140 Q 0 -220 200 -150" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" transform={`translate(0 ${v > hit && v < 0.6 ? 30 : 0})`} />
        <circle r={330} fill="#BFE0EA" opacity={0.3} />
        <CrackWeb x={110} y={-90} r={300} k={ck} seed={5} lw={5} />
        <path d="M-210 -170 Q -120 -260 0 -270" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
      </g>
      <circle r={350} fill="none" stroke={BRASS} strokeWidth={44} /><circle r={374} fill="none" {...O(7)} /><circle r={328} fill="none" {...O(6)} />
    </g>
    {v < hit && <g transform={`translate(${lerp(1100, 650, rock)} ${lerp(500, 890, rock)}) scale(${lerp(0.4, 1.4, rock)}) rotate(${t * 20})`}><path d="M-30 -20 L 10 -34 L 36 -6 L 24 28 L -20 30 L -38 4 Z" fill="#7A6E5E" {...O(5)} /></g>}
    {v >= hit && <ImpactFlash x={650} y={890} k={(v - hit) * 7} r={220} />}
    <Screen><Tag x={60} y={1650} k={kk(v, 0.05, 0.3)} text="GAS MASK EYEPIECE" size={44} /></Screen>
  </g>;
};
// 13: London 1930: the gavel slams the Road Traffic Act -> a 1930 saloon rolls in, the windscreen glints: SAFETY GLASS
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.75]);
  if (c === 0) { const v = u / 0.75, slam = 0.9, gr = v < slam ? lerp(-50, 10, ez(v / slam)) : 10 - spr((v - slam) * 4) * 6;
    return <g>
      <Sky l="sunset" id="s13s" />
      <Lyr id="s13w" z={1.8} haze={LIGHT.sunset.haze}><Westminster /></Lyr>
      <Doc x={500} y={1300} w={720} h={640} rot={2}><T x={0} y={-200} size={40} w={900}>ROAD TRAFFIC ACT</T><T x={0} y={-140} size={60} w={900}>1930</T>
        <T x={0} y={-40} size={30} w={700}>NEW CARS: SAFETY GLASS</T><T x={0} y={4} size={30} w={700}>WINDSCREENS</T>
        <path d="M-260 120 H 260 M-260 170 H 200 M-260 220 H 240" stroke={INK} strokeWidth={8} opacity={0.25} /></Doc>
      <g transform="translate(860 1040)"><Gavel s={1.3} rot={gr} /></g>
      {v > slam && <ImpactFlash x={760} y={1200} k={(v - slam) * 6} r={180} />}
      <Screen><Tag x={60} y={330} k={kk(v, 0.05, 0.25)} text="LONDON · 1930" size={52} /></Screen>
    </g>; }
  const v = (u - 0.75) / 0.25, x = lerp(-500, 540, eo(v * 1.6));
  return <g>
    <Sky l="sunset" id="s13s2" />
    <Lyr id="s13w2" z={1.6} haze={LIGHT.sunset.haze}><g transform="translate(540 600) scale(0.8) translate(-540 -600)"><Westminster /></g></Lyr>
    <rect x={-400} y={1500} width={1900} height={900} fill="#5A5F66" /><path d="M-400 1500 H 1500" {...O(5)} />
    <Car1930 x={x} y={1560} s={1.3} spin={(1 - eo(v * 1.6)) * 300} glint={kk(v, 0.45, 0.65) - kk(v, 0.8, 0.95)} />
    <Glints t={t} pts={[[x + 80, 1240]]} s={kk(v, 0.5, 0.6) * 1.6} />
    <Screen><Tag x={60} y={1720} k={kk(v, 0.3, 0.6)} text="SAFETY GLASS" size={52} /></Screen>
  </g>;
};
// 14: TODAY: drone pull-back over roads full of cars -> driver's view: a stone flies off a truck, hits, cracks... and holds
const S14: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.56]);
  if (c === 0) return <g><AerialRoads t={t} /><Glints t={t} pts={[[300, 380], [700, 980], [880, 1560], [330, 1590], [870, 420]]} s={0.9} /><Screen><Tag x={60} y={330} k={kk(u, 0.04, 0.2)} text="TODAY" size={56} /></Screen></g>;
  const v = (u - 0.56) / 0.44, hit = 0.2, rock = cl(v / hit);
  return <g>
    <DriverView t={t} id="s14d" crack={v < hit ? 0 : eo((v - hit) / 0.3)} ix={600} iy={760} road={t * 0.03} />
    {v < hit && <g transform={`translate(${lerp(540, 600, rock)} ${lerp(880, 760, rock)}) scale(${lerp(0.15, 1.4, rock * rock)}) rotate(${t * 25})`}><path d="M-30 -20 L 10 -34 L 36 -6 L 24 28 L -20 30 L -38 4 Z" fill="#7A6E5E" {...O(5)} /></g>}
    {v >= hit && <ImpactFlash x={600} y={760} k={(t - 0.65 * d) / 10} r={220} />}
    {u > 0.86 && <g transform={`translate(880 1760) scale(${popS(t, 0.86 * d)})`}><Hand x={0} y={0} s={1.1} rot={-90} grip="point" c="#E8C9A8" arm={300} /></g>}
  </g>;
};
// 15: back to 1903, the quiet lab: push in to the flask on the shelf... it tips over the edge (= shot 1's first frame)
const S15: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.62]);
  if (c === 0) return <g>
    <Sky l="interior" id="s15s" />
    <Lyr id="s15r" z={0} haze={LIGHT.interior.haze}><LabRoom t={t} id="s15lab" hero /></Lyr>
    <Glints t={t} pts={[[330, 560]]} s={kk(u, 0.3, 0.45)} />
    <Lyr id="s15fg" z={-0.6}><Ladder x={600} y={LAB_FLOOR + 300} h={1500} s={1.6} lean={-6} /></Lyr>
  </g>;
  return <FallECU t={t} p={lerp(-1, 0, (u - 0.62) / 0.38)} id="s15e" />;
};

const LINEUP: ShotFn = ({ t }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    {[BENE, BENE_PAINT, BENE_SUIT, DRIVER].map((k, i) => ST({ t, x: 150 + i * 260, y: 900, s: 0.95, id: `ln${i}`, kit: k, expr: ["happy", "determined", "smug", "laugh"][i], pose: [{}, { armR: [120, 30] }, { armR: [60, 60], armL: [-40, 40] }, { armR: [150, -30], armL: [-60, 60] }][i] }))}
    {[LADY1, LADY2, BOSS, SOLDIER_M].map((k, i) => ST({ t, x: 150 + i * 260, y: 1600, s: 0.95, id: `lm${i}`, kit: k, expr: ["laugh", "worried", "smug", "determined"][i], pose: [{ armR: [100, 30] }, {}, { armR: [70, 50] }, walkP(t, 8)][i] }))}
    <Flask x={540} y={1840} s={0.95 * FREL} id="lnf" crack={1} />
  </g>
);

export const BENE_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "interior" }, { fn: S2, light: "interior" }, { fn: S3, light: "interior" }, { fn: S4, light: "interior" }, { fn: S5, light: "sepia" },
  { fn: S6, light: "interior" }, { fn: S7, light: "day" }, { fn: S8, light: "interior" }, { fn: S9, light: "interior" }, { fn: S10, light: "interior" },
  { fn: S11, light: "interior" }, { fn: S12, light: "lab" }, { fn: S13, light: "sunset" }, { fn: S14, light: "day" }, { fn: S15, light: "interior" }, { fn: LINEUP },
];

// cameras (v7 look-at: [u, lookX, lookY, zoom, roll]). Shot 1 starts and shot 15 ends on the SAME key (seamless loop).
const K0: [number, number, number, number, number] = [0, 540, 900, 1.0, 0];
export const BENE_CAMS: Cam[] = [
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.27], kr: [K0, [0.26, 540, 1180, 1.06, 3], [0.27, 560, 1280, 1.15, 0], [0.57, 560, 1330, 1.3, -2], [0.58, 560, 1300, 1.25, 0], [1, 560, 1380, 1.75, -5]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, whips: [0.27, 0.58, 0.82], kr: [[0, 540, 520, 1.25, 0], [0.26, 600, 980, 1.0, 0], [0.27, 600, 1300, 1.25, 0], [0.58, 640, 1400, 1.35, 2], [0.581, 520, 1300, 1.2, 0], [0.82, 560, 1320, 1.3, 0], [0.821, 480, 1350, 1.2, 0], [1, 500, 1350, 1.32, -2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.5], kr: [[0, 540, 1150, 1.0, 0], [0.38, 520, 950, 1.15, 0], [0.52, 420, 720, 1.7, -3], [0.6, 420, 760, 1.7, -2], [0.86, 400, 1500, 1.5, 3], [1, 400, 1560, 1.5, 3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.02], kr: [[0, 560, 1330, 1.3, 4], [0.46, 560, 1360, 1.6, -5], [0.47, 520, 1200, 1.1, 0], [0.75, 560, 1180, 1.25, 0], [1, 600, 1150, 1.45, 3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, whips: [0.12], kr: [[0, 560, 1300, 1.4, 0], [0.12, 560, 1200, 1.2, 0], [0.121, 640, 1000, 1.0, 0], [0.46, 600, 1150, 1.2, 0], [0.461, 560, 1250, 1.25, 0], [1, 560, 1250, 1.7, -3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, kr: [[0, 540, 1100, 1.25, 0], [0.73, 540, 1100, 1.0, 3], [0.74, 420, 900, 1.4, 0], [1, 480, 1050, 1.1, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.29], whips: [0.86], kr: [[0, 540, 960, 1.0, 0], [0.19, 540, 1020, 1.2, 0], [0.2, 540, 1240, 1.3, 0], [0.28, 560, 1240, 1.2, 0], [0.34, 680, 1160, 1.45, 4], [0.86, 600, 1200, 1.25, 0], [0.861, 560, 1500, 1.1, 0], [1, 560, 1450, 1.3, -3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, whips: [0.9], hits: [0.92], kr: [[0, 620, 1350, 1.2, 0], [0.34, 600, 1250, 1.35, -2], [0.341, 540, 1000, 1.05, 0], [0.9, 560, 1000, 1.28, 3], [0.901, 540, 1150, 1.0, 0], [1, 540, 1150, 1.12, 0]],
    foc: [[0, 0], [0.08, 0], [0.2, 1.6], [0.34, 1.6], [0.341, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.06], kr: [[0, 540, 1050, 1.0, 0], [0.05, 540, 1050, 1.08, 0], [0.8, 640, 1050, 1.2, 2], [0.801, 540, 1050, 1.0, 0], [1, 560, 1000, 1.3, -3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.25, 0.84], whips: [0.4], kr: [[0, 540, 980, 1.05, -4], [0.25, 600, 1100, 1.2, 0], [0.4, 640, 1180, 1.35, 2], [0.401, 540, 1300, 1.25, 0], [1, 540, 1050, 1.0, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.71], kr: [[0, 540, 1200, 1.0, 0], [0.4, 480, 1300, 1.15, 0], [0.71, 540, 1000, 1.1, 0], [1, 400, 1400, 1.35, -3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.74], whips: [0.58], kr: [[0, 540, 1300, 1.0, 0], [0.58, 540, 1350, 1.3, 2], [0.581, 540, 980, 1.0, 0], [0.74, 580, 950, 1.15, 0], [1, 560, 960, 1.35, -3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.68], whips: [0.75], kr: [[0, 540, 700, 1.0, 0], [0.68, 600, 1150, 1.25, 0], [0.75, 640, 1200, 1.35, -3], [0.751, 400, 1300, 1.2, 0], [1, 600, 1300, 1.3, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, hits: [0.65], kr: [[0, 540, 960, 2.0, 0], [0.56, 540, 960, 1.0, 8], [0.561, 540, 1000, 1.0, 0], [0.65, 590, 820, 1.25, 0], [1, 580, 860, 1.4, -3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, kr: [[0, 540, 1100, 1.0, 0], [0.61, 360, 620, 2.6, -3], [0.62, 540, 900, 1.0, 0], [1, 540, 900, 1.0, 0]] },
];

// words lit in the caption colour (lower case, letters/digits only: "Bénédictus" -> "bndictus")
export const BENE_KEYS: string[][] = [["flask", "shattered", "not", "one", "piece"], ["1903", "paris", "douard", "edouard", "bndictus", "benedictus", "chemist", "painter", "composer"],
  ["ladder", "flask", "shelf"], ["crack", "web", "cracks", "shape"], ["why", "celluloid", "plastic", "film"], ["film", "glued", "every", "shard"],
  ["car", "crash", "two", "women", "flying", "glass"], ["remembers", "flask", "plastic", "sheet", "glass"], ["cracks", "knives"],
  ["1909", "patents", "1911", "triplex"], ["carmakers", "not", "interested", "yet"], ["world", "war", "one", "gas", "mask", "eyepieces"],
  ["1930", "britain", "law"], ["today", "drivers", "world", "rock", "cracks", "holds"], ["one", "flask", "shelf"]];
