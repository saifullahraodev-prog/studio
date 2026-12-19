// Prop sheet check for Short #22 (playbook 4d): every new apollo-kit drawing alone, big, on plain paper, so stray lines / box
// outlines / gaps show up BEFORE any shot uses them. Registered as slug "apollo-props" (render with StickBoard, one page per entry).
import React from "react";
import type { Kit } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { stand } from "./motion";
import { Tx } from "./saccharin-kit";
import { Bag, Breath, BuiltFor, Chutes, Earth, Gauge, Hatch, Hose, LMCabin, Manual, MissionControl, Moon, Ocean, Rocket, RoundCan, RoundHole,
  Ship, Sock, SpaceBg, SquareCan, SUIT, TapeRoll, WarnLight, Waves } from "./apollo-kit";

const Lbl: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <Tx x={x} y={y} size={30} w={460} c="#8A2A2E">{t}</Tx>;
const PAPER = <rect x={-200} y={-200} width={1480} height={2320} fill="#FBF8EE" />;
const V = { soft: true, body: "v13" as const, face: "v12" as const, cuffs: SUIT };
export const PATCH = <g><circle r={22} fill="#1E3A6E" stroke="#1E1E22" strokeWidth={3} /><path d="M-12 8 L 0 -14 L 12 8 Z" fill="#F4F0E6" /></g>;
export const ASTRO: Kit = { ...V, shirt: SUIT, sleeve: SUIT, pants: SUIT, belt: "#B9B6AC", hat: "snoopy", shoe: "#D9D6CC", badges: PATCH };
export const SMYLIE: Kit = { ...V, shirt: "#F4F2EC", sleeve: "#F4F2EC", pants: "#5A5E66", belt: "#2A2A2E", tie: "#2A3A5A", hair: "crew", hairC: "#4A3A2A", glasses: true, shoe: "#2A2220", cuffs: "#F4F2EC" };
export const ENG: Kit = { ...SMYLIE, tie: "#8A2A2E", glasses: false, hair: "side", hairC: "#6A4A2A" };
const P1: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(220 260)"><SquareCan s={0.6} /></g><Lbl x={220} y={400} t="square (CM)" />
  <g transform="translate(560 260)"><RoundCan s={0.75} /></g><Lbl x={560} y={400} t="round (LM)" />
  <g transform="translate(880 260)"><RoundHole s={0.5} /></g><Lbl x={880} y={400} t="round hole" />
  <g transform="translate(220 640)"><SquareCan s={0.55} bag={1} cover={1} /></g><Lbl x={220} y={820} t="bag+cover" />
  <g transform="translate(560 640)"><SquareCan s={0.55} bag={1} cover={1} tape={1} hose={1} /></g><Lbl x={560} y={820} t="+tape+hose" />
  <g transform="translate(880 640)"><SquareCan s={0.55} bag={1} cover={1} tape={1} hose={1} sock={1} /></g><Lbl x={880} y={820} t="mailbox (all)" />
  <g transform="translate(200 1060)"><TapeRoll s={0.8} pull={1} /></g><g transform="translate(560 1060)"><Sock s={0.8} /></g><g transform="translate(880 1060)"><Bag s={0.8} /></g>
  <g transform="translate(200 1460)"><Manual s={0.8} /></g><g transform="translate(560 1460)"><Hose s={0.8} /></g><g transform="translate(880 1460)"><Gauge s={0.8} k={0.9} /></g>
  <WarnLight x={220} y={1800} on={1} t={4} /><WarnLight x={520} y={1800} on={0} t={0} />
  <Breath x={760} y={1860} k={0.3} s={1.2} co2 /><Breath x={940} y={1860} k={0.3} s={1.2} />
</g>;
const P2: ShotFn = ({ t }) => <g>{PAPER}
  {ST({ t, x: 200, y: 900, s: 1.1, id: "pa1", kit: ASTRO, expr: "worried", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 540, y: 900, s: 1.1, id: "pa2", kit: ASTRO, expr: "determined", flip: true, pose: stand(t, 0.3, { armR: [60, 40] }) })}
  {ST({ t, x: 880, y: 900, s: 1.1, id: "pa3", kit: ASTRO, expr: "happy", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 300, y: 1800, s: 1.1, id: "pa4", kit: SMYLIE, expr: "determined", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 760, y: 1800, s: 1.1, id: "pa5", kit: ENG, expr: "worried", pose: stand(t, 0.3, {}) })}
</g>;
const P3: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(180 1100)"><Rocket s={0.8} fire={1} t={t} /></g>
  <g transform="translate(700 300)"><Ship s={0.55} t={t} /></g>
  <g transform="translate(700 700)"><Ship s={0.55} t={t} boom={0.4} vent={1} /></g>
  <g transform="translate(720 1650)"><Chutes s={0.55} t={t} /></g>
  <Earth x={600} y={1100} r={140} t={t} /><Moon x={920} y={1100} r={70} />
</g>;
const P4: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(540 300)"><BuiltFor s={1} x={0} /></g>
  <g transform="translate(540 800)"><BuiltFor s={1} x={1} /></g>
  <g transform="translate(300 1500)"><Hatch s={0.8} /></g>
  <Waves x0={600} y0={1500} x1={1000} y1={1300} t={t} />
</g>;
const bg = (B: (t: number) => React.ReactNode): ShotFn => ({ t }) => <g>{B(t)}</g>;
export const APOLLO_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 }, { fn: P3 }, { fn: P4 },
  { fn: bg((t) => <LMCabin t={t} />) }, { fn: bg((t) => <MissionControl y={1800} t={t} />) },
  { fn: bg((t) => <g><SpaceBg t={t} /><Earth x={540} y={1300} r={420} t={t} /></g>) },
  { fn: bg((t) => <g><rect x={-300} y={-300} width={1680} height={2520} fill="#9EC9EE" /><Ocean y={1300} t={t} /><g transform="translate(540 1000)"><Chutes s={0.8} t={t} /></g></g>) },
];
