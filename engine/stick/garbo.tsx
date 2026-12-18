// Stickbelievable Short #20: Agent Garbo (Juan Pujol García), the double agent decorated by BOTH sides of WWII.
// Playbook 4d (owner feedback on #19): camera glides (cleanCuts, no mid-shot whips), every move blends (mixS/act) with
// follow-through, props checked alone on the garbo-props sheet. Ad-safe: no swastikas, no Hitler figure, plain grey uniforms.
// Loop: the medals left behind in Angola (shot 13) dissolve into the medals in his hands (shot 1).
import React from "react";
import { INK, Kit } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, fly, gait, kick, mixS, spr, stand } from "./motion";
import { Typewriter, Desk } from "./props";
import type { Cam } from "./ShortVideo";
import { AgentCard, Beach, Cafe, CafeTable, Chair, ChannelMap, Dock, Embassy, Envelope, Espresso, Folder, Glint, GreyRoom, GuideBook, HallGrey, HallRoyal, IronCross, Marker, MBE, Morse, NoCount, NoteRain,
  Office, Paper, Pint, Pub, Puff, Ranks, SpyCount, SpyRadio, Street, Tropic, Tumbleweed, WineBottle } from "./garbo-kit";

type PP = Partial<Pose>;
const sn = Math.sin;
// real beat lengths (30-fps units) from the voice; word marks are written in these units and scaled to the beat (storyboards use d=150)
const D = [112, 112, 104, 101, 146, 150, 118, 149, 128, 179, 128, 128, 134];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;

// ---------- cast (rig v13 + face v12) ----------
const V = { soft: true, body: "v13" as const, face: "v12" as const, cuffs: "#F4F0E6" };
const GARBO: Kit = { ...V, shirt: "#C9B184", sleeve: "#C9B184", pants: "#4A4238", frock: true, belt: "#7A6646", tie: "#7A2A2E", hat: "fedora", hair: "side", hairC: "#2A1E16", stache: true, shoe: "#2A2420" };
const GARBO_IC: Kit = { ...GARBO, badges: <IronCross /> };
const GARBO_MBE: Kit = { ...GARBO, badges: <MBE /> };
const GARBO_BOTH: Kit = { ...GARBO, badges: <g><g transform="translate(-50 0)"><IronCross /></g><g transform="translate(50 0)"><MBE /></g></g> };
const OFFICER: Kit = { ...V, shirt: "#6E747A", sleeve: "#6E747A", pants: "#5A6066", frock: true, belt: "#2A2A2A", hat: "peaked", hair: "crew", hairC: "#5A4A3A", shoe: "#111111" };
const DIPLOMAT: Kit = { ...V, shirt: "#2A2A30", sleeve: "#2A2A30", pants: "#2A2A30", coat: "suit", tie: "#8A2A2E", hat: "bowler", hair: "side", hairC: "#6A6A6A", stache: true, shoe: "#111111" };
const HARRIS: Kit = { ...V, shirt: "#3E4A5A", sleeve: "#3E4A5A", pants: "#3E4A5A", coat: "suit", tie: "#8A2A2E", glasses: true, hair: "side", hairC: "#1E1612", shoe: "#111111" };
const KING: Kit = { ...V, shirt: "#9A1E26", sleeve: "#9A1E26", pants: "#1E2638", belt: "#C9A04A", hat: "crown", hair: "side", hairC: "#6A4A2A", medal: true, shoe: "#111111" };
const DOCKER: Kit = { ...V, shirt: "#5A6A7A", sleeve: "#5A6A7A", pants: "#3A3A3A", hat: "flat", hair: "crew", hairC: "#8A3A1E", stache: true, shoe: "#2A2A2A" };
const BRIT1: Kit = { ...V, shirt: "#7A5A3A", sleeve: "#7A5A3A", pants: "#3A3A3A", hat: "flat", hair: "crew", hairC: "#3A2A1E", shoe: "#2A2A2A" };
const BRIT2: Kit = { ...V, shirt: "#3A5A3A", sleeve: "#3A5A3A", pants: "#2E2E2E", hair: "bald", stache: true, shoe: "#2A2A2A" };
const BRIT3: Kit = { ...V, shirt: "#8A3A3A", sleeve: "#8A3A3A", pants: "#3A3A3A", hat: "newsboy", hair: "curls", hairC: "#C8902E", shoe: "#2A2A2A" };
const WIDOW: Kit = { ...V, gown: "#1E1E24", shirt: "#1E1E24", sleeve: "#1E1E24", hat: "lady", hair: "bun", hairC: "#2A1E16", lips: true, lashes: true, pearls: true, shoe: "#1E1A1A" };
const SPIES: Kit[] = [
  { ...V, shirt: "#EDEDE6", sleeve: "#EDEDE6", pants: "#1E2638", hat: "navy", hair: "crew", hairC: "#5A3A22", shoe: "#111111" },
  { ...V, shirt: "#5A4A3A", sleeve: "#5A4A3A", pants: "#3A3028", hat: "miner", hair: "crew", hairC: "#2A1E16", stache: true, shoe: "#2A2A2A" },
  { ...V, shirt: "#2E4A7A", sleeve: "#2E4A7A", pants: "#3A3A3A", hat: "cap", hair: "curls", hairC: "#1E1612", glasses: true, shoe: "#2A2A2A" },
  { ...V, shirt: "#F4F0E6", sleeve: "#1E1E22", pants: "#1E1E22", bow: true, hair: "side", hairC: "#1E1612", stache: true, shoe: "#111111" },
  { ...V, gown: "#7A3A5A", shirt: "#7A3A5A", sleeve: "#7A3A5A", hat: "lady", hair: "bun", hairC: "#8A4A2A", lips: true, lashes: true, shoe: "#2A1E1A" },
  { ...V, shirt: "#6A7A4A", sleeve: "#6A7A4A", pants: "#4A4A3A", hat: "flat", hair: "crew", hairC: "#C8902E", beard: "#C8902E", shoe: "#2A2A2A" },
  { ...V, shirt: "#4A3A5A", sleeve: "#4A3A5A", pants: "#2E2E2E", hat: "top", hair: "side", hairC: "#6A6A6A", stache: true, shoe: "#111111" },
];
const SEAT: PP = { hipY: -60, lean: -2, tilt: 2, legL: [80, -85], legR: [86, -90] };
// walk from x0 to x1 between t0 and t1 (distance-driven gait, planted stop with a little brake)
const walkTo = (tt: number, x0: number, x1: number, t0: number, t1: number, s: number, base: PP = {}) => {
  const X = (q: number) => lerp(x0, x1, kk(q, t0, t1)), g = gait(Math.abs(X(tt) - x0) / s), f = gait(Math.abs(x1 - x0) / s);
  const st = stand(tt, 0.3, { ...base, footL: [f.footL![0], -7], footR: [f.footR![0], -7] }), k = kick(tt, t1, 0.3, 0.14);
  return { x: X(tt), pose: tt < t1 ? { ...g, ...base, armL: base.armL ?? g.armL, armR: base.armR ?? g.armR } : { ...st, lean: (st.lean ?? 0) - 5 * k } };
};
const pulse = (t: number, t0: number, len = 5) => (t < t0 || t > t0 + len * 2 ? 0 : sn(((t - t0) / (len * 2)) * Math.PI));
// soft paper backdrop with a spotlight (cold open / end card)
const Noir: React.FC<{ t: number }> = ({ t }) => <g>
  <defs><radialGradient id="noir-g" cx="0.5" cy="0.55" r="0.6"><stop offset="0" stopColor="#4A5A78" /><stop offset="0.6" stopColor="#1E2638" /><stop offset="1" stopColor="#0E1220" /></radialGradient></defs>
  <rect x={-900} y={-900} width={2900} height={3800} fill="url(#noir-g)" />
  {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-900 ${300 + i * 130} H 2000`} stroke="#26304A" strokeWidth={6} opacity={0.6} />)}
  <ellipse cx={540} cy={1770} rx={420} ry={60} fill="#FFE9A8" opacity={0.1 + 0.02 * sn(t * 0.05)} />
  <rect x={-900} y={1760} width={2900} height={1200} fill="#141A28" />
</g>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: This spy got medals | from BOTH sides of World War Two.   Night, a spotlight; Garbo dangles a medal from each hand
// (they swing from his fingers), lifts them on "medals", spreads them to both sides on "BOTH", winks.
const S1: ShotFn = ({ t, d }) => {
  const m = mk(0, d), u = t / d;
  const A: PP = { armL: [46, 70], armR: [40, 76] }, B: PP = { armL: [92, 40], armR: [86, 46] }, W: PP = { armL: [88, 10], armR: [-82, -14], lean: -3 };
  const P = (tt: number): PP => { const a = stand(tt, 0.3, A); return act(act(a, stand(tt, 0.3, B), tt, m(26)), stand(tt, 0.3, W), tt, m(47), 0.12); };
  const fe = feel(t, [[-1e3, "smug"], [m(48), "happy"], [m(70), "wink"]]);
  return <Lit l="night">
    <Noir t={t} />
    <Lyr id="s1m" z={0}>{ST({ t, x: 540, y: 1760, s: 1.45, id: "s1g", kit: GARBO, ...fe, look: t > m(66) ? 0 : 5, gr: "hold", gl: "hold", pose: P(t), motion: P,
      path: () => [540, 1760], holdAt: "hang", holdLAt: "hang", hold: <MBE s={0.75} />, holdL: <IronCross s={0.75} /> })}</Lyr>
    <Screen><Burst x={540} y={590} s={popS(t, m(52)) * 0.42} text="BOTH SIDES!" size={92} />
      <Glint x={300} y={1180} k={(t - m(30)) / 14} s={1.2} /><Glint x={790} y={1220} k={(t - m(36)) / 14} s={1.2} />
      <Tag x={60} y={1850} k={kk(u, 0.62, 0.72)} text="WWII DOUBLE AGENT" size={44} /></Screen>
  </Lit>;
};
// 2. Juan Pujol. | Spanish. | He hated Hitler's regime.   Barcelona street: he strolls in reading the paper, stops, reads the headline,
// gets angry, crumples it and tosses it away (it arcs off and bounces).
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), u = t / d, stopT = m(34);
  const W = (tt: number) => walkTo(tt, 140, 470, 0, stopT, 1.3, { armR: [44, 70], armL: [36, 76] });
  const P = (tt: number): PP => { const w = W(tt).pose; if (tt < stopT) return w;
    const read = stand(tt, 0.3, { armR: [58, 62], armL: [50, 68] }), mad = stand(tt, 0.3, { armR: [62, 96], armL: [54, 100], lean: 4, tilt: 4 });
    const toss = stand(tt, 0.3, { armR: [150, 20], armL: [20, 30], lean: -4 }), after = stand(tt, 0.3, { armR: [30, 40], armL: [16, 30], tilt: -3 });
    return act(act(act(mixS(w, read, tt, stopT), mad, tt, m(66)), toss, tt, m(84), 0.16), after, tt, m(96)); };
  const fe = feel(t, [[-1e3, "calm"], [m(44), "worried"], [m(66), "angry"], [m(84), "furious"], [m(98), "determined"]]);
  const crumple = kk(t, m(70), m(84));
  const x = W(t).x, held = t < m(86);
  const [bx, by, br] = fly(t, m(86), [x + 150, 1150], [14, -16], { g: 1.2, floor: 1700, bounce: 0.35, spin: 18 });
  return <Lit l="morning">
    <Lyr id="s2b" z={0.35}><Street y={1700} t={t} /></Lyr>
    <Lyr id="s2m" z={0}>
      {ST({ t, x, y: 1740, s: 1.3, id: "s2g", kit: GARBO, ...fe, look: t > m(40) ? 4 : 6, gr: "hold", gl: "hold", pose: P(t), motion: P, path: (tt) => [W(tt).x, 1740], holdAt: "fixed",
        hold: held ? <g transform="translate(70 -40)"><Paper s={0.42} head="HITLER INVADES" sub="WAR IN EUROPE" crumple={crumple} /></g> : undefined })}
      {!held && <g transform={`translate(${bx} ${by}) rotate(${br})`}><Paper s={0.55} head="" crumple={1} /></g>}</Lyr>
    <Screen><Tag x={60} y={1580} k={kk(t, m(10), m(22))} text="JUAN PUJOL" size={56} /><Tag x={60} y={1690} k={kk(t, m(38), m(50))} text="BARCELONA, SPAIN" size={40} /></Screen>
  </Lit>;
};
// 3. He offers to spy for Britain. | Three times. | They say no.   British Embassy: knock-knock, the door opens, a diplomat shakes his
// head, SLAM. Three times; the third slam blows Garbo's hat off. NO NO NO stamps count up.
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), u = t / d;
  const cyc: [number, number, number][] = [[m(4), m(14), m(30)], [m(36), m(42), m(55)], [m(60), m(66), m(80)]]; // knock, open, slam
  const open = cyc.reduce((o, [, op, sl]) => Math.max(o, t < sl ? kk(t, op, op + 6) : Math.max(0, 1 - spr(t, sl))), 0);
  const slams = cyc.filter(([, , sl]) => t >= sl).length;
  const knock = cyc.reduce((k, [kn]) => k + pulse(t, kn, 2.5) + pulse(t, kn + 6, 2.5), 0);
  const P = (tt: number): PP => { const kn = cyc.reduce((k, [k0]) => k + pulse(tt, k0, 2.5) + pulse(tt, k0 + 6, 2.5), 0);
    const base = stand(tt, 0.3, { armR: [70 + 14 * kn, 70 - 30 * kn], armL: [10, 14] });
    return act(base, stand(tt, 0.3, { armR: [20, 30], armL: [10, 14], lean: -6, tilt: -6 }), tt, m(80), 0.1); };
  const DP = (tt: number): PP => stand(tt, 0.3, { armL: [10, 10], armR: [12, 20], tilt: 6 * sn(tt * 0.5) * (open > 0.6 ? 1 : 0) });
  const fe = feel(t, [[-1e3, "happy"], [m(30), "worried"], [m(56), "angry"], [m(80), "shocked"], [m(92), "furious"]]);
  const hatOff = t > m(80);
  const [hx, hy, hr] = fly(t, m(80), [802, 1150], [9, -15], { g: 1.0, floor: 1735, bounce: 0.3, spin: 14 });
  return <Lit l="morning">
    <Lyr id="s3b" z={0}>
      <Embassy y={1740} open={open}>
        {open > 0.05 && ST({ t, x: 470, y: 1740, s: 1.15, id: "s3d", kit: DIPLOMAT, expr: open > 0.5 ? "smug" : "calm", look: 6, pose: DP(t), motion: DP })}
      </Embassy>
      {ST({ t, x: 800, y: 1740, s: 1.3, id: "s3g", kit: hatOff ? { ...GARBO, hat: undefined } : GARBO, ...fe, flip: true, look: 6, gr: knock > 0.1 ? "fist" : "rest", pose: P(t), motion: P })}
      {hatOff && <g transform={`translate(${hx} ${hy}) rotate(${hr}) scale(1.3)`}><g transform="translate(0 60)"><HatOnly /></g></g>}
    </Lyr>
    <Screen><NoCount x={540} y={1840} n={slams} k={kk(t, m(28), m(34))} /></Screen>
  </Lit>;
};
// a loose fedora (same drawing as the rig's hat art) for the blown-off hat
const HatOnly: React.FC = () => <g>
  <path d="M-104 -34 Q -96 -52 -60 -50 L 66 -52 Q 104 -50 112 -30 Q 70 -40 0 -40 Q -60 -40 -104 -34 Z" fill="#4A4038" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-62 -50 Q -70 -112 -24 -118 Q 0 -104 22 -118 Q 70 -112 66 -52 Z" fill="#5A4E44" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-63 -66 Q 2 -74 67 -66 L 66 -52 Q 2 -60 -62 -50 Z" fill="#2A2420" /></g>;
// 4. So he becomes a German spy instead... | on purpose.   Grey office: a German officer and Garbo shake hands (reach, pump, let go);
// on "on purpose" Garbo turns to us and winks; the officer beams, none the wiser.
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), u = t / d;
  const shake = (tt: number) => (tt > m(24) && tt < m(50) ? sn((tt - m(24)) * 0.55) * (1 - kk(tt, m(40), m(50))) : 0);
  const OP = (tt: number): PP => act(stand(tt, 0.3, { armR: [14, 10], armL: [10, 12] }), stand(tt, 0.3, { armR: [66 + 8 * shake(tt), 12], armL: [10, 12], lean: 4 }), tt, m(8), 0.12);
  const OP2 = (tt: number): PP => act(OP(tt), stand(tt, 0.3, { armR: [20, 30], armL: [10, 12], tilt: 4 }), tt, m(54), 0.12);
  const GP = (tt: number): PP => act(stand(tt, 0.3, { armR: [14, 10], armL: [10, 12] }), stand(tt, 0.3, { armR: [66 + 8 * shake(tt), 12], armL: [10, 12], lean: 4 }), tt, m(10), 0.12);
  const GP2 = (tt: number): PP => act(GP(tt), stand(tt, 0.3, { armR: [96, 150], armL: [12, 14], lean: -2 }), tt, m(56), 0.12);
  const fe = feel(t, [[-1e3, "happy"], [m(66), "wink"]]);
  return <Lit l="inside">
    <Lyr id="s4b" z={0.3}><GreyRoom y={1740} t={t} /></Lyr>
    <Lyr id="s4m" z={0}>
      {ST({ t, x: 395, y: 1740, s: 1.3, id: "s4o", kit: OFFICER, ...feel(t, [[-1e3, "calm"], [m(20), "happy"]]), look: 6, gr: "open", pose: OP2(t), motion: OP2 })}
      {ST({ t, x: 685, y: 1740, s: 1.3, id: "s4g", kit: GARBO, ...fe, flip: true, look: t > m(62) ? 0 : 6, gr: t > m(56) ? "point" : "open", pose: GP2(t), motion: GP2 })}
    </Lyr>
    <Screen><Tag x={60} y={1850} k={kk(t, m(26), m(38))} text="NEW GERMAN SPY" size={44} /><Burst x={540} y={640} s={popS(t, m(68)) * 0.45} text="ON PURPOSE!" size={92} /></Screen>
  </Lit>;
};
// 5. He never goes to Britain. | He sits in Lisbon with a guidebook, | and makes it all up.   Lisbon cafe terrace: Garbo at a
// little table, a GUIDE TO BRITAIN propped open, coffee steaming; he reads, then types "reports" fast, then leans back smug.
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), u = t / d;
  const typing = (tt: number) => (tt > m(80) && tt < m(122) ? 1 : 0);
  const P = (tt: number): PP => { const ty = typing(tt), b = sn(tt * 1.3), c = sn(tt * 1.3 + 1.6);
    const read: PP = { ...SEAT, armR: [46, 60], armL: [40, 70], tilt: 6 + 2 * sn(tt * 0.05) };
    const type: PP = { ...SEAT, armR: [62 + 6 * b * ty, 54 - 10 * b * ty], armL: [56 + 6 * c * ty, 60 - 10 * c * ty], lean: 6 };
    const back: PP = { ...SEAT, armR: [150, 150], armL: [140, 156], lean: -10, tilt: -6 };
    return act(act(read, type, tt, m(76), 0.1), back, tt, m(124), 0.14); };
  const fe = feel(t, [[-1e3, "calm"], [m(46), "determined"], [m(110), "smug"]]);
  const sheet = kk(t, m(84), m(122));
  return <Lit l="morning">
    <Lyr id="s5b" z={0.35}><Cafe y={1740} t={t} tram={0} /></Lyr>
    <Lyr id="s5m" z={0}>
      <Chair x={500} y={1740} s={0.85} />
      {ST({ t, x: 520, y: 1740, s: 1.2, id: "s5g", kit: GARBO, ...fe, look: t > m(112) ? 0 : 4, gr: typing(t) ? "point" : "rest", gl: "rest", pose: P(t), motion: P })}
      <CafeTable x={790} y={1470} s={1} />
      <Typewriter x={740} y={1462} s={0.55} id="s5tw" press={typing(t) ? Math.floor(t * 0.7) % 3 : -1} car={sheet} paper={<g />} />
      <g transform={`translate(740 ${1370 - 120 * sheet})`} opacity={sheet > 0.02 ? 1 : 0}><rect x={-70} y={-60} width={140} height={120} fill="#FBF8EE" stroke={INK} strokeWidth={4} /><path d="M-50 -30 H 50 M-50 -6 H 40 M-50 18 H 50" stroke="#8A8478" strokeWidth={5} /></g>
      <g transform="translate(930 1460)"><GuideBook s={0.9} open={kk(t, m(40), m(50))} rot={-6} /></g>
      <g transform="translate(640 1462)"><Espresso s={0.8} t={t} /></g></Lyr>
    <Screen><Tag x={60} y={1850} k={kk(t, m(56), m(66))} text="LISBON, PORTUGAL" size={44} /><Burst x={540} y={640} s={popS(t, m(108)) * 0.45} text="ALL MADE UP!" size={92} /></Screen>
  </Lit>;
};
// 6. His Glasgow agent "would do anything for a litre of wine." | Brits drink pints.   A Glasgow docker hugging a huge 1-litre bottle
// with stars in his eyes; the camera slides right into a pub where three Brits raise their pints at us.
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), u = t / d;
  const DP = (tt: number): PP => act(stand(tt, 0.3, { armR: [30, 60], armL: [26, 64] }), stand(tt, 0.3, { armR: [50, 96], armL: [44, 100], tilt: 8 * sn(tt * 0.12), lean: 3 }), tt, m(36), 0.12);
  const raise = (i: number) => (tt: number): PP => act(stand(tt, 0.3 + i, { armR: [30, 70], armL: [10, 14] }), stand(tt, 0.3 + i, { armR: [96, 74], armL: [12, 16], tilt: -4 }), tt, m(110) + i * 3, 0.12);
  return <Lit l="morning">
    <Lyr id="s6b" z={0}><Dock y={1740} t={t} x0={-300} /><Pub y={1740} x0={1290} /></Lyr>
    <Lyr id="s6m" z={0}>
      {ST({ t, x: 420, y: 1740, s: 1.3, id: "s6d", kit: DOCKER, ...feel(t, [[-1e3, "happy"], [m(44), "starry"]]), look: 4, gr: "hold", gl: "hold", pose: DP(t), motion: DP, holdAt: "fixed",
        hold: <g transform="translate(40 120) rotate(-8)"><WineBottle s={0.95} /></g> })}
      {[1560, 1830, 2100].map((x, i) => { const P = raise(i); return <React.Fragment key={i}>{ST({ t, x, y: 1740, s: 1.15, id: `s6p${i}`, kit: [BRIT1, BRIT2, BRIT3][i], ...feel(t, [[-1e3, "calm"], [m(112) + i * 3, "happy"]]), look: 0, flip: i === 2, gr: "hold", pose: P(t), motion: P, holdAt: "fixed",
        hold: <g transform="translate(0 40)"><Pint s={0.8} /></g> })}</React.Fragment>; })}
      <path d="M1290 -900 V 1740" stroke="#3A2618" strokeWidth={30} />
    </Lyr>
    <Screen><Tag x={60} y={1850} k={kk(t, m(4), m(14)) * (1 - kk(t, m(88), m(94)))} text="GARBO'S 'REPORT'" size={44} />
      <Burst x={540} y={640} s={popS(t, m(121)) * 0.45} text="PINTS!" size={110} /></Screen>
  </Lit>;
};
// 7. The British notice. | MI5 hires him. | Codename: Garbo.   MI5 office: an officer reads an intercepted report (eyebrows up),
// slides a folder across the desk; Garbo stops it with one hand, it flips open: CODENAME GARBO.
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), u = t / d;
  const HP = (tt: number): PP => act(stand(tt, 0.3, { armR: [58, 70], armL: [50, 76] }), stand(tt, 0.3, { armR: [84, 10], armL: [12, 14], lean: 8 }), tt, m(52), 0.12);
  const HP2 = (tt: number): PP => act(HP(tt), stand(tt, 0.3, { armR: [20, 30], armL: [12, 14], tilt: 4 }), tt, m(80), 0.1);
  const GP = (tt: number): PP => act(stand(tt, 0.3, { armR: [14, 10], armL: [10, 12] }), stand(tt, 0.3, { armR: [60, 30], armL: [10, 12], lean: 4 }), tt, m(64), 0.12);
  const fx = lerp(430, 640, spr(t, m(58))), open = kk(t, m(84), m(94));
  return <Lit l="inside">
    <Lyr id="s7b" z={0.3}><Office y={1740} t={t} /></Lyr>
    <Lyr id="s7m" z={0}>
      {ST({ t, x: 330, y: 1740, s: 1.25, id: "s7h", kit: HARRIS, ...feel(t, [[-1e3, "calm"], [m(12), "shocked"], [m(36), "happy"]]), look: t < m(46) ? 2 : 6, gr: "hold", gl: "hold",
        pose: HP2(t), motion: HP2, holdAt: "fixed", hold: t < m(50) ? <g transform="translate(60 -50)"><Paper s={0.36} head="TOP SECRET" sub="REPORT FROM 'LONDON'" name="ABWEHR" /></g> : undefined })}
      {ST({ t, x: 790, y: 1740, s: 1.25, id: "s7g", kit: GARBO, ...feel(t, [[-1e3, "calm"], [m(66), "happy"], [m(100), "smug"]]), flip: true, look: 6, gr: "open", pose: GP(t), motion: GP })}
      <Desk x={150} y={1545} w={780} h={200} id="s7desk" wood="#6A4A30" />
      <g transform={`translate(${fx} 1545)`}><Folder s={0.75} open={open}>
        <g transform="rotate(-8)"><rect x={-120} y={-150} width={240} height={110} rx={10} fill="none" stroke="#C8302A" strokeWidth={8} opacity={open} />
          <text x={0} y={-84} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={44} fill="#C8302A" opacity={open}>GARBO</text></g></Folder></g>
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(100)) * 0.45} text="CODENAME: GARBO" size={78} /></Screen>
  </Lit>;
};
// 8. He invents twenty-seven fake spies. | The Germans pay all of them.   Garbo sketches the air with a pencil and invented agents
// pop up one by one behind him (sailor, miner, student, waiter, lady...); the counter races to 27; German money rains on them all.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), u = t / d;
  const GP = (tt: number): PP => stand(tt, 0.3, { armR: [80 + 30 * sn(tt * 0.35) * (tt > m(20) && tt < m(76) ? 1 : 0), 40], armL: [12, 14] });
  const GP2 = (tt: number): PP => act(GP(tt), stand(tt, 0.3, { armR: [20, 30], armL: [12, 14], lean: -3 }), tt, m(80), 0.12);
  const slots: [number, number, number][] = [[520, 1500, 0.72], [700, 1500, 0.72], [880, 1500, 0.72], [1040, 1500, 0.72], [600, 1760, 0.85], [800, 1760, 0.85], [990, 1760, 0.85]];
  return <Lit l="inside">
    <Lyr id="s8b" z={0.3}><Office y={1740} t={t} /></Lyr>
    <Lyr id="s8m" z={0}>
      {slots.map(([x, y, s], i) => { const t0 = m(24) + i * 6.5, k = popS(t, t0); if (k <= 0) return null;
        const happy = t > m(102) + i * 2;
        const P = (tt: number): PP => happy ? stand(tt, 0.3 + i, { armR: [150, 30], armL: [140, 36] }) : stand(tt, 0.3 + i, { armR: [12, 10], armL: [10, 12] });
        return <g key={i} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{ST({ t, x, y, s, id: `s8s${i}`, kit: SPIES[i], expr: happy ? "laugh" : "smug", look: i % 2 ? 2 : 6, flip: true, gr: happy ? "open" : "rest", gl: happy ? "open" : "rest", pose: P(t), motion: P })}</g>; })}
      {ST({ t, x: 250, y: 1760, s: 1.25, id: "s8g", kit: GARBO, ...feel(t, [[-1e3, "determined"], [m(76), "smug"]]), look: 6, gr: "hold", pose: GP2(t), motion: GP2, holdAt: "hand",
        hold: <g><path d="M0 0 L 70 0" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M0 0 L 66 0" stroke="#F2C230" strokeWidth={8} strokeLinecap="round" /></g> })}
      <NoteRain t={t} t0={m(100)} x0={420} x1={1100} floor={1770} n={24} />
    </Lyr>
    <Screen><SpyCount x={540} y={660} k={kk(t, m(18), m(26))} t={t} t0={m(26)} t1={m(70)} n={27} /></Screen>
  </Lit>;
};
// 9. One fake spy "dies". | The Germans pay his widow a pension.   Poof: an invented agent vanishes; an obituary drops in; his (equally
// invented) widow sniffles, then catches a PENSION envelope and perks right up.
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), u = t / d, gone = t > m(26);
  const WP = (tt: number): PP => act(stand(tt, 0.3, { armR: [96, 150], armL: [10, 12], tilt: 8 }), stand(tt, 0.3, { armR: [70, 50], armL: [12, 14] }), tt, m(76), 0.1);
  const WP2 = (tt: number): PP => act(WP(tt), stand(tt, 0.3, { armR: [130, 40], armL: [20, 20], tilt: -6 }), tt, m(98), 0.12);
  const [ex, ey, er] = fly(t, m(64), [-120, 1080], [17, -10], { g: 0.55, floor: 1310, bounce: 0, spin: 2, drag: 0.02 });
  const caught = t > m(80);
  const [px, py, pr] = fly(t, m(30), [760, -200], [0, 0], { g: 0.9, floor: 1060, bounce: 0.15, spin: 1 });
  return <Lit l="inside">
    <Lyr id="s9b" z={0.3}><Office y={1740} t={t} /></Lyr>
    <Lyr id="s9m" z={0}>
      {!gone && ST({ t, x: 560, y: 1740, s: 1.2, id: "s9a", kit: SPIES[0], expr: "smug", look: 2, pose: stand(t, 0.4, { armR: [12, 10], armL: [10, 12] }) })}
      <Puff x={560} y={1350} k={(t - m(26)) / 22} s={1.4} />
      {t > m(38) && <g opacity={kk(t, m(38), m(46))}>{ST({ t, x: 380, y: 1740, s: 1.2, id: "s9w", kit: WIDOW, ...feel(t, [[-1e3, "sad"], [m(98), "happy"], [m(110), "wink"]]), fx: t < m(96) ? ["tears"] : [], look: t > m(104) ? 0 : 6,
        gr: caught ? "hold" : "rest", pose: WP2(t), motion: WP2, holdAt: "fixed", hold: caught ? <g transform="translate(50 -40) rotate(-10)"><Envelope s={0.55} /></g> : undefined })}</g>}
      {!caught && t > m(64) && <g transform={`translate(${Math.min(ex, 520)} ${ey}) rotate(${er})`}><Envelope s={0.7} /></g>}
      {t > m(30) && <g transform={`translate(${px} ${py}) rotate(${6 + pr})`}><Paper s={0.62} head="OBITUARY" sub="AGENT DIES, AGED 37" name="LIVERPOOL DAILY" /></g>}
    </Lyr>
    <Screen><Tag x={60} y={1850} k={kk(t, m(108), m(118))} text="SHE WAS FAKE TOO" size={44} /></Screen>
  </Lit>;
};
// 10. 1944. | He tells the Germans: Normandy is a trick. | The real attack comes at Calais.   Night room: Garbo taps the radio
// key (morse floats up), the camera glides up to the wall map: an arrow to NORMANDY gets crossed out, a big red one swings to CALAIS.
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), u = t / d;
  const tap = (tt: number) => (tt > m(40) && tt < m(150) ? Math.max(0, sn(tt * 0.9)) : 0);
  const GP = (tt: number): PP => ({ ...SEAT, armR: [74 + 6 * tap(tt), 26 - 10 * tap(tt)], armL: [62, 34], lean: 8 });
  return <Lit l="night">
    <rect x={-900} y={-900} width={2900} height={3800} fill="#2A3346" />
    <Lyr id="s10b" z={0.2}><g transform="translate(560 820)"><ChannelMap s={0.78} t={t} fake={kk(t, m(64), m(90))} cross={kk(t, m(100), m(106))} real={kk(t, m(118), m(150))} /></g></Lyr>
    <Lyr id="s10m" z={0}>
      <rect x={-900} y={1740} width={2900} height={1200} fill="#1E2434" />
      <Chair x={655} y={1740} s={0.8} flip />
      {ST({ t, x: 640, y: 1740, s: 1.15, id: "s10g", kit: GARBO, ...feel(t, [[-1e3, "determined"], [m(104), "sly"], [m(150), "smug"]]), flip: true, look: t > m(60) && t < m(150) ? -6 : 4, gr: "point", pose: GP(t), motion: GP })}
      <path d="M140 1740 V 1590 M500 1740 V 1590" stroke="#5A3E28" strokeWidth={22} strokeLinecap="round" /><rect x={110} y={1570} width={420} height={34} rx={8} fill="#7A5A3A" stroke={INK} strokeWidth={5} />
      <g transform="translate(290 1570)"><SpyRadio s={0.75} beep={tap(t)} key={tap(t)} /></g>
      <Morse x={290} y={1410} t={t} t0={m(42)} t1={m(150)} />
      <circle cx={700} cy={1200} r={420} fill="#FFE9A8" opacity={0.05} />
    </Lyr>
    <Screen><Tag x={60} y={1850} k={kk(t, m(0), m(10)) * (1 - kk(t, m(44), m(52)))} text="JUNE 1944" size={52} /></Screen>
  </Lit>;
};
// 11. They believe him. | Twenty-one divisions wait at Calais... for nobody.   Calais dunes: rows and rows of soldiers staring at an
// empty sea; two officers with binoculars; days pass (sun dips), a tumbleweed rolls through.
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), u = t / d;
  const OP = (i: number) => (tt: number): PP => { const look = stand(tt, 0.3 + i, { armR: [70, 120], armL: [64, 126] }); const bored = stand(tt, 0.3 + i, { armR: [10, 12], armL: [8, 10], tilt: 10, lean: 3, hipY: -6 });
    return act(look, bored, tt, m(70) + i * 6, 0.1); };
  const tw = lerp(-200, 1400, kk(t, m(84), m(128)));
  return <Lit l="morning">
    <Lyr id="s11b" z={0.4}><Beach y={1740} t={t} /><Ranks y={1230} x0={-200} x1={1300} rows={4} s={0.62} t={t} /></Lyr>
    <Lyr id="s11m" z={0}>
      {[0, 1].map((i) => { const P = OP(i); return <React.Fragment key={i}>{ST({ t, x: 300 + i * 420, y: 1760, s: 1.2, id: `s11o${i}`, kit: OFFICER, ...feel(t, [[-1e3, "determined"], [m(70) + i * 6, "worried"], [m(96), "sad"]]), flip: true, look: 6, gr: "hold", gl: "hold", pose: P(t), motion: P, holdAt: "fixed",
        hold: t < m(70) + i * 6 ? <g transform="translate(30 -40)"><rect x={-10} y={-20} width={46} height={30} rx={8} fill="#2A2A2A" stroke={INK} strokeWidth={4} /><rect x={-10} y={10} width={46} height={30} rx={8} fill="#2A2A2A" stroke={INK} strokeWidth={4} /></g> : undefined })}</React.Fragment>; })}
      <Tumbleweed x={tw} y={1760} s={1} t={t} />
    </Lyr>
    <Screen><Tag x={60} y={1850} k={kk(t, m(26), m(36))} text="21 DIVISIONS" size={52} /><Burst x={540} y={640} s={popS(t, m(94)) * 0.45} text="FOR NOBODY" size={92} /></Screen>
  </Lit>;
};
// 12. The Germans give him the Iron Cross. | The King gives him an MBE.   Split hall: left a German officer pins the Iron Cross on
// Garbo; right the King pins the MBE. The camera glides from one ceremony to the other, then pulls back to see both.
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d), u = t / d;
  const pin = (t0: number) => (tt: number): PP => act(act(stand(tt, 0.3, { armR: [14, 10], armL: [10, 12] }), stand(tt, 0.3, { armR: [76, 60], armL: [10, 12], lean: 6 }), tt, t0, 0.12),
    stand(tt, 0.3, { armR: [16, 20], armL: [10, 12] }), tt, t0 + 14, 0.1);
  const OP = pin(m(18)), KP = pin(m(80));
  const GP = (tt: number): PP => stand(tt, 0.3, { armR: [-22, -10], armL: [-14, -8], lean: -3, tilt: -3 }); // arms back: chest (and the medal) on show
  return <Lit l="inside">
    <Lyr id="s12b" z={0}><HallGrey y={1740} x0={-300} w={840} /><HallRoyal y={1740} x0={540} w={900} />
      <path d="M540 -900 L 520 200 L 556 600 L 524 1000 L 552 1400 L 530 1800 L 540 2900 L 560 2900 L 560 -900 Z" fill="#FBF8EE" stroke={INK} strokeWidth={5} /></Lyr>
    <Lyr id="s12m" z={0}>
      {ST({ t, x: 130, y: 1740, s: 1.15, id: "s12o", kit: OFFICER, expr: "calm", look: 6, gr: "hold", pose: OP(t), motion: OP })}
      {ST({ t, x: 380, y: 1740, s: 1.15, id: "s12g1", kit: t > m(32) ? GARBO_IC : GARBO, ...feel(t, [[-1e3, "calm"], [m(34), "smug"]]), flip: true, look: 6, pose: GP(t), motion: GP })}
      {ST({ t, x: 710, y: 1740, s: 1.15, id: "s12g2", kit: t > m(94) ? GARBO_MBE : GARBO, ...feel(t, [[-1e3, "calm"], [m(96), "happy"]]), look: 6, pose: GP(t), motion: GP })}
      {ST({ t, x: 950, y: 1740, s: 1.15, id: "s12k", kit: KING, expr: "calm", flip: true, look: 6, gr: "hold", pose: KP(t), motion: KP })}
    </Lyr>
    <Screen><Tag x={40} y={1850} k={kk(t, m(6), m(16))} text="GERMANY · JULY 1944" size={34} /><Tag x={560} y={1850} k={kk(t, m(66), m(76))} text="BRITAIN · NOV 1944" size={34} />
      <Glint x={350} y={1200} k={(t - m(34)) / 14} /><Glint x={760} y={1200} k={(t - m(96)) / 14} /></Screen>
  </Lit>;
};
// 13. Then he fakes his own death, and vanishes. | Medals from both sides.   Angola 1949: Garbo plants an R.I.P. marker for himself,
// winks, tiptoes off; the camera settles on the two medals he left on the crate. LOOP: they dissolve into shot 1's medals.
const LOOP_AT = 0.84;
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), u = t / d, mix = kk(u, LOOP_AT, 0.97);
  const W = (tt: number) => walkTo(tt, 470, 1400, m(40), m(64), 1.25, { lean: 8, armR: [40, 90], armL: [36, 96] });
  const P = (tt: number): PP => tt < m(40) ? act(stand(tt, 0.3, { armR: [70, 40], armL: [60, 44], lean: 6 }), stand(tt, 0.3, { armR: [100, 150], armL: [12, 14] }), tt, m(24), 0.12) : W(tt).pose;
  return <Lit l="dawn">
    <g opacity={1 - mix}>
      <Lyr id="s13b" z={0.3}><Tropic y={1740} t={t} /></Lyr>
      <Lyr id="s13m" z={0}>
        <g transform="translate(700 1742)"><Marker s={1.2} /></g>
        <g transform="translate(260 1742)"><rect x={-110} y={-120} width={220} height={120} rx={10} fill="#A0784A" stroke={INK} strokeWidth={6} /><path d="M-110 -60 H 110" stroke="#7A5A34" strokeWidth={6} />
          <g transform="translate(-50 -200)"><IronCross s={0.8} /></g><g transform="translate(50 -200)"><MBE s={0.8} /></g></g>
        {W(t).x < 1300 && ST({ t, x: W(t).x, y: 1740, s: 1.25, id: "s13g", kit: GARBO, ...feel(t, [[-1e3, "determined"], [m(26), "wink"], [m(40), "sly"]]), look: t > m(24) && t < m(40) ? 0 : 6, gr: "fist", pose: P(t), motion: P, path: (tt) => [W(tt).x, 1740] })}
      </Lyr>
      <Screen><Tag x={60} y={1850} k={kk(t, m(30), m(40)) * (1 - kk(u, 0.8, 0.84))} text="ANGOLA · 1949" size={48} />
        <Glint x={210} y={1600} k={(t - m(70)) / 14} s={1.2} /><Glint x={310} y={1610} k={(t - m(76)) / 14} s={1.2} /></Screen>
    </g>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={S1_D} /></g>}
  </Lit>;
};
const S1_D = 112;

export const GARBO_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "night" }, { fn: S2, light: "day" }, { fn: S3, light: "day" }, { fn: S4, light: "interior" }, { fn: S5, light: "day" },
  { fn: S6, light: "day" }, { fn: S7, light: "interior" }, { fn: S8, light: "interior" }, { fn: S9, light: "interior" }, { fn: S10, light: "night" },
  { fn: S11, light: "day" }, { fn: S12, light: "interior" }, { fn: S13, light: "sunset", lightTo: "night", lightAt: [LOOP_AT, 0.97] },
];
type K5 = [number, number, number, number, number];
// cleanCuts: no motion-blur smear on cuts; few whips (only into a new place), gentle push-ins
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 540, 1300, 1.35, 0];
export const GARBO_CAMS: Cam[] = [
  C([S1K, [1, 540, 1290, 1.2, 0]], [], [0.45], true),
  C([[0, 420, 1320, 1.15, 0], [1, 540, 1330, 1.25, 0]], [0], [0.6]),
  C([[0, 600, 1300, 1.1, 0], [1, 600, 1320, 1.2, 0]], [0], [0.29, 0.53, 0.77]),
  C([[0, 540, 1320, 1.15, 0], [1, 545, 1310, 1.25, 0]], [0], [0.67]),
  C([[0, 680, 1330, 1.12, 0], [1, 690, 1320, 1.22, 0]], [0], [0.74]),
  C([[0, 460, 1320, 1.15, 0], [0.58, 480, 1320, 1.18, 0], [0.7, 1830, 1320, 1.15, 0], [1, 1830, 1310, 1.22, 0]], [0], [0.8]),
  C([[0, 540, 1320, 1.12, 0], [1, 560, 1320, 1.22, 0]], [0], [0.85]),
  C([[0, 620, 1340, 1.05, 0], [1, 630, 1340, 1.12, 0]], [0], [0.22, 0.67]),
  C([[0, 560, 1320, 1.12, 0], [1, 540, 1310, 1.2, 0]], [], [0.2, 0.77]),
  C([[0, 560, 1380, 1.2, 0], [0.34, 560, 1370, 1.2, 0], [0.56, 560, 1000, 1.1, 0], [1, 570, 1010, 1.18, 0]], [0], [0.58, 0.85]),
  C([[0, 520, 1320, 1.1, 0], [1, 560, 1330, 1.2, 0]], [0], [0.2, 0.74]),
  C([[0, 260, 1330, 1.35, 0], [0.42, 270, 1330, 1.35, 0], [0.58, 820, 1330, 1.35, 0], [0.84, 820, 1330, 1.35, 0], [1, 540, 1300, 1.05, 0]], [0], [0.26, 0.76]),
  C([[0, 520, 1320, 1.12, 0], [0.45, 540, 1320, 1.15, 0], [0.7, 280, 1560, 1.5, 0], [0.84, 280, 1560, 1.55, 0], [1, ...S1K.slice(1)] as K5], [0], [0.12], false),
];
export const GARBO_KEYS: string[][] = [
  ["spy", "medals", "both", "sides", "war"], ["juan", "pujol", "spanish", "hated", "hitler's", "regime"], ["offers", "britain", "three", "times", "no"],
  ["german", "spy", "instead", "purpose"], ["never", "britain", "lisbon", "guidebook", "makes", "up"], ["glasgow", "anything", "litre", "wine", "brits", "pints"],
  ["british", "notice", "mi5", "hires", "codename", "garbo"], ["invents", "twenty-seven", "fake", "spies", "germans", "pay", "all"], ["fake", "dies", "widow", "pension"],
  ["1944", "germans", "normandy", "trick", "real", "attack", "calais"], ["believe", "twenty-one", "divisions", "wait", "calais", "nobody"],
  ["iron", "cross", "king", "mbe"], ["fakes", "death", "vanishes", "medals", "both", "sides"],
];
