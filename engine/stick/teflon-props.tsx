// Prop sheet check for Short #23 (playbook 4d): every new teflon-kit drawing alone, big, on plain paper, so stray lines / box
// outlines / gaps show up BEFORE any shot uses them. Registered as slug "teflon-props" (render with StickBoard, one page per entry).
import React from "react";
import type { Kit } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { stand } from "./motion";
import { Tx } from "./saccharin-kit";
import { Lab } from "./greatbatch-kit";
import { Kitchen50 } from "./cochrane-kit";
import { AcidDrop, Block, Brush, Burner, Chain, Dropper, Egg, Flame, Fridge30, FryingPan, Hacksaw, ModernKitchen, Plant, PowderPile,
  Scale, SecretStamp, SteelTank, Trickle } from "./teflon-kit";

const Lbl: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <Tx x={x} y={y} size={30} w={460} c="#8A2A2E">{t}</Tx>;
const PAPER = <rect x={-200} y={-200} width={1480} height={2320} fill="#FBF8EE" />;
const V = { soft: true, body: "v13" as const, face: "v12" as const };
export const PLUNKETT: Kit = { ...V, coat: "lab", shirt: "#F3F1EA", sleeve: "#F3F1EA", pants: "#3A3A44", tie: "#2F4A6E", hair: "side", hairC: "#2A2220", shoe: "#2A2220", cuffs: "#F3F1EA" };
export const REBOK: Kit = { ...PLUNKETT, tie: "#8A2A2E", hair: "crew", hairC: "#6A4A2A" };
export const GREG: Kit = { ...V, shirt: "#5A7EA8", sleeve: "#5A7EA8", pants: "#4A4A50", belt: "#2A2A2E", hair: "side", hairC: "#3A2A1E", stache: true, shoe: "#2A2220", cuffs: "#5A7EA8" };
export const WORKER: Kit = { ...V, shirt: "#6E6A4E", sleeve: "#6E6A4E", pants: "#4A4838", belt: "#2A2A2E", hat: "flat", hair: "crew", hairC: "#3A2A1E", shoe: "#2A2220", cuffs: "#6E6A4E" };
const P1: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(200 820)"><SteelTank s={0.9} /></g><Lbl x={200} y={880} t="tank" />
  <g transform="translate(540 820)"><SteelTank s={0.9} valve={0.5} frost={1} /></g><Lbl x={540} y={880} t="valve + frost" />
  <g transform="translate(880 820)"><SteelTank s={0.9} cut={1} powder={1} /></g><Lbl x={880} y={880} t="cut open" />
  <g transform="translate(300 1420)"><Scale s={0.9} k={0} /></g><Lbl x={300} y={1470} t="scale EMPTY" />
  <g transform="translate(780 1420)"><Scale s={0.9} k={1} glow={1} /></g><Lbl x={780} y={1470} t="scale FULL" />
  <Trickle x={200} y={1600} len={300} k={1} t={t} /><PowderPile x={200} y={1980} k={1} s={0.8} />
  <g transform="translate(700 1800)"><Hacksaw s={0.8} /></g>
</g>;
const P2: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(540 380)"><Chain k={0} t={t} s={0.8} /></g><g transform="translate(540 820)"><Chain k={1} t={t} s={0.8} /></g>
  <g transform="translate(300 1300)"><Block s={0.9} /></g><g transform="translate(780 1180)"><Egg s={1} /></g>
  <AcidDrop x={700} y={1400} k={0.6} /><AcidDrop x={860} y={1400} k={1.4} /><g transform="translate(980 1400)"><Dropper s={0.8} /></g>
  <g transform="translate(260 1900)"><Burner s={1} /></g><Flame x={260} y={1740} t={t} s={0.8} />
  <g transform="translate(700 1750)"><Fridge30 s={0.55} /></g><g transform="translate(940 1900)"><Brush s={1} /></g>
</g>;
const P3: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(400 400)"><FryingPan s={0.9} coat={0} /></g><g transform="translate(400 860)"><FryingPan s={0.9} coat={1} logo={1} /></g>
  <SecretStamp x={540} y={1300} k={1} s={0.8} />
  {ST({ t, x: 200, y: 1980, s: 0.9, id: "pp1", kit: PLUNKETT, expr: "shocked", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 450, y: 1980, s: 0.9, id: "pp2", kit: REBOK, expr: "determined", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 700, y: 1980, s: 0.9, id: "pp3", kit: GREG, expr: "happy", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 940, y: 1980, s: 0.9, id: "pp4", kit: WORKER, expr: "determined", pose: stand(t, 0.3, {}) })}
</g>;
const bg = (B: (t: number) => React.ReactNode): ShotFn => ({ t }) => <g>{B(t)}</g>;
export const TEFLON_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 }, { fn: P3 },
  { fn: bg((t) => <Lab t={t} id="tpl" />) }, { fn: bg((t) => <Plant t={t} seal={1} />) }, { fn: bg((t) => <ModernKitchen t={t} />) },
  { fn: bg((t) => <Kitchen50 t={t} id="tpk" />) },
];
