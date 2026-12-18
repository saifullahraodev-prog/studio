// Prop sheet check for Short #20 (playbook 4d): every new garbo-kit drawing alone, big, on plain paper, so stray lines / box
// outlines / gaps show up BEFORE any shot uses them. Registered as slug "garbo-props" (render with StickBoard, one page per shot).
import React from "react";
import type { ShotFn } from "./benz";
import { Beach, CafeTable, ChannelMap, Envelope, Espresso, Folder, GuideBook, IronCross, Marker, MBE, NoCount, Note, Paper, Pint, SpyCount, SpyRadio, Tumbleweed, WineBottle, Ranks, Embassy, Street, Cafe, Dock, Pub, Office, GreyRoom, HallGrey, HallRoyal, Tropic } from "./garbo-kit";
import { Tx } from "./saccharin-kit";

const Lbl: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <Tx x={x} y={y} size={30} w={400} c="#8A2A2E">{t}</Tx>;
const P1: ShotFn = ({ t }) => <g><rect x={-200} y={-200} width={1480} height={2320} fill="#FBF8EE" />
  <g transform="translate(200 160)"><IronCross s={2.2} /></g><Lbl x={200} y={560} t="IronCross" />
  <g transform="translate(620 160)"><MBE s={2.2} /></g><Lbl x={620} y={560} t="MBE" />
  <g transform="translate(250 900)"><GuideBook s={2} /></g><g transform="translate(700 900)"><GuideBook s={2} open={1} /></g><Lbl x={480} y={960} t="GuideBook closed/open" />
  <g transform="translate(200 1250)"><Espresso s={2} t={t} /></g><g transform="translate(560 1300)"><WineBottle s={1} /></g><g transform="translate(860 1300)"><Pint s={1.4} /></g>
  <Lbl x={540} y={1370} t="Espresso / WineBottle / Pint" />
  <g transform="translate(300 1700)"><Note s={2} /></g><g transform="translate(760 1700)"><Envelope s={1.6} /></g>
  <SpyCount x={540} y={1880} k={1} t={t} t0={0} t1={1} n={27} />
</g>;
const P2: ShotFn = ({ t }) => <g><rect x={-200} y={-200} width={1480} height={2320} fill="#FBF8EE" />
  <g transform="translate(540 420)"><ChannelMap s={1} t={t} fake={1} real={1} cross={1} /></g>
  <g transform="translate(300 1180)"><SpyRadio s={1.2} beep={1} key={1} /></g><g transform="translate(820 1180)"><Folder s={1.2} open={0} /></g>
  <g transform="translate(300 1600)"><Paper s={1} head="HITLER INVADES" sub="WAR IN EUROPE" /></g><g transform="translate(800 1600)"><Paper s={1} head="x" crumple={1} /></g>
  <g transform="translate(160 1900)"><Marker s={1} /></g><g transform="translate(520 1840)"><Tumbleweed s={1} t={t} x={0} y={0} /></g><g transform="translate(840 1880)"><CafeTable s={0.8} x={0} y={-260} /></g>
  <NoCount x={540} y={880} n={3} k={0.8} />
</g>;
const bg = (B: React.ReactNode): ShotFn => () => <g>{B}</g>;
export const GARBO_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 },
  { fn: bg(<Street y={1700} t={0} />) }, { fn: bg(<Embassy y={1700} open={0.5} />) }, { fn: bg(<GreyRoom y={1700} t={0} />) },
  { fn: bg(<Cafe y={1700} t={0} tram={0.4} />) }, { fn: bg(<g><Dock y={1700} t={0} x0={-300} /></g>) }, { fn: bg(<Pub y={1700} x0={-300} />) },
  { fn: bg(<Office y={1700} t={0} />) }, { fn: bg(<g><Beach y={1700} t={0} /><Ranks y={1180} x0={-100} x1={1200} rows={3} s={0.7} t={0} /></g>) },
  { fn: bg(<g><HallGrey y={1700} x0={-200} w={740} /><HallRoyal y={1700} x0={540} w={740} /></g>) }, { fn: bg(<Tropic y={1700} t={0} />) },
];
