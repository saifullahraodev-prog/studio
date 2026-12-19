// Prop sheet check for Short #21 (playbook 4d): every new emu-kit drawing alone, big, on plain paper, so stray lines / box
// outlines / gaps show up BEFORE any shot uses them. Registered as slug "emu-props" (render with StickBoard, one page per entry).
import React from "react";
import type { Kit } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { stand } from "./motion";
import { Car } from "./cars";
import { AmmoBox, Bubble, BulletRow, Dam, DirtHit, DispatchBox, Emu, EmuTank, Feather, Flock, HelpSign, LewisGun, Parliament, Score, Speed, Wheatbelt, WhiteFlag } from "./emu-kit";
import { Tx } from "./saccharin-kit";

const Lbl: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <Tx x={x} y={y} size={30} w={460} c="#8A2A2E">{t}</Tx>;
const PAPER = <rect x={-200} y={-200} width={1480} height={2320} fill="#FBF8EE" />;
const V = { soft: true, body: "v13" as const, face: "v12" as const, cuffs: "#F4F0E6" };
const SOLDIER: Kit = { ...V, shirt: "#8E7E56", sleeve: "#8E7E56", pants: "#7A6C4A", belt: "#5A4428", hat: "slouch", hair: "crew", hairC: "#5A3A22", shoe: "#3A2A1E" };
const MAJOR: Kit = { ...SOLDIER, hat: "peaked", stache: true, tie: "#6A5A3A" };
const FARMER: Kit = { ...V, shirt: "#C9D2DA", sleeve: "#C9D2DA", pants: "#5A5042", belt: "#5A3A22", hat: "farmer", hair: "crew", hairC: "#8A5A30", beard: "#8A5A30", shoe: "#4A3020" };
// P1: the emu in every state the shots use
const P1: ShotFn = ({ t }) => <g>{PAPER}
  <Emu x={220} y={560} s={0.75} t={t} id="pe1" /><Lbl x={220} y={610} t="stand" />
  <Emu x={560} y={560} s={0.75} t={t} id="pe2" dist={60} run={1} /><Lbl x={560} y={610} t="run a" />
  <Emu x={880} y={560} s={0.75} t={t} id="pe3" dist={260} run={1} /><Lbl x={880} y={610} t="run b" />
  <Emu x={220} y={1120} s={0.75} t={t} id="pe4" peck={1} /><Lbl x={220} y={1170} t="peck" />
  <Emu x={560} y={1120} s={0.75} t={t} id="pe5" look={1} expr="smug" /><Lbl x={560} y={1170} t="look (front) smug" />
  <Emu x={880} y={1120} s={0.75} t={t} id="pe6" kick={0.5} expr="angry" /><Lbl x={880} y={1170} t="kick angry" />
  <Emu x={220} y={1680} s={0.75} t={t} id="pe7" expr="shock" dist={130} run={0.4} /><Lbl x={220} y={1730} t="walk shock" />
  <Emu x={560} y={1680} s={0.75} t={t} id="pe8" medal expr="happy" /><Lbl x={560} y={1730} t="medal happy" />
  <Emu x={880} y={1680} s={0.75} t={t} id="pe9" look={1} expr="wink" /><Lbl x={880} y={1730} t="front wink" />
</g>;
// P2: the big close-up head (frame 1) + a flock
const P2: ShotFn = ({ t }) => <g>{PAPER}
  <Emu x={460} y={1500} s={2.1} t={t} id="pf1" look={1} expr="calm" />
  <Flock t={t} n={9} x0={-50} x1={1100} y0={1700} y1={1950} s={0.45} dist={(i) => 80 * i} idp="pff" />
</g>;
// P3: weapons, signs, counters
const P3: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(160 220)"><LewisGun s={1.2} /></g><Lbl x={400} y={330} t="LewisGun" />
  <g transform="translate(160 520)"><LewisGun s={1.2} flash={1} /></g>
  <g transform="translate(160 820)"><LewisGun s={1.2} jam={0.7} t={t} /></g><Lbl x={400} y={930} t="flash / jam" />
  <g transform="translate(200 1300)"><HelpSign s={0.9} /></g><g transform="translate(470 1300)"><WhiteFlag s={1} t={t} /></g>
  <g transform="translate(830 1300)"><AmmoBox s={1} /></g>
  <Score x={540} y={1450} k={1} emus={3} /><BulletRow x={540} y={1640} k={1} />
  <DirtHit x={200} y={1880} k={0.4} /><Feather x={420} y={1760} k={0.3} /><Speed x={900} y={1860} k={1} />
</g>;
// P4: truck with the gun crew, bubble with the emu tank, people in the new hats
const P4: ShotFn = ({ t }) => <g>{PAPER}
  <Car x={540} y={720} s={1.1} id="pt1" kind="army32" part="back" t={t} />
  {ST({ t, x: 380, y: 520, s: 1, id: "pts", kit: SOLDIER, pose: stand(t, 0.3, { armR: [60, 30], armL: [50, 30] }) })}
  <g transform="translate(330 440)"><LewisGun s={0.7} bipod={false} /></g>
  <Car x={540} y={720} s={1.1} id="pt1" kind="army32" part="front" t={t} />
  <g transform="translate(960 640)"><WhiteFlag s={0.8} t={t} /></g>
  <Bubble x={540} y={1100} k={1} s={0.9}><EmuTank s={0.6} t={t} /></Bubble>
  {ST({ t, x: 200, y: 1880, s: 1.1, id: "pa", kit: SOLDIER, expr: "determined", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 540, y: 1880, s: 1.1, id: "pb", kit: MAJOR, expr: "smug", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 880, y: 1880, s: 1.1, id: "pc", kit: FARMER, expr: "worried", pose: stand(t, 0.3, {}) })}
</g>;
const bg = (B: (t: number) => React.ReactNode): ShotFn => ({ t }) => <g><rect x={-200} y={-200} width={1480} height={2320} fill="#B9D3E4" />{B(t)}</g>;
export const EMU_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 }, { fn: P3 }, { fn: P4 },
  { fn: bg((t) => <Wheatbelt y={1700} t={t} />) }, { fn: bg((t) => <Wheatbelt y={1700} t={t} eaten={0.6} />) },
  { fn: bg((t) => <Dam y={1700} t={t} />) }, { fn: bg((t) => <g><Parliament y={1700} t={t} /><DispatchBox x={540} y={1700} /></g>) },
];
