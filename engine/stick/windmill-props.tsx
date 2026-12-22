// Short #25 (Kamkwamba windmill) cast + prop check sheet (playbook 4d: every new drawing checked alone before any shot uses it).
// Cast in character art v14. Malawian cast: warm brown skin tones (the v14 gloves stay white, as on every character).
import React from "react";
import type { Kit } from "./char";
import { PovArm } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { stand } from "./motion";
import { Tx } from "./saccharin-kit";
import { fontFamily } from "../shipguy/scenes";
import { BikeWheel, Book, Bulb, ChargeBoard, Channel, Envelope, Leaves, Library, MaizeRow, Mat, MillHead, Phone, Pipes, Plates, Poles, Pour,
  PowerChain, School, Scrapyard, Tap, Tower, TractorFan, Village, Wire } from "./windmill-kit";

const V = { soft: true, body: "v14" as const, face: "v12" as const, shoe: "#3A2A22" };
export const WILLIAM: Kit = { ...V, skin: "#7A4E34", shirt: "#C9663A", sleeve: "#C9663A", cuffs: "#C9663A", pants: "#5A5244", hair: "crew", hairC: "#1A1410" };
export const MOTHER: Kit = { ...V, skin: "#6E4430", dress: "#3E7A8E", shirt: "#3E7A8E", sleeve: "#3E7A8E", cuffs: "#3E7A8E", hair: "bun", hairC: "#1A1410", lips: true, lashes: true };
export const SISTER: Kit = { ...V, skin: "#7E5038", dress: "#D9A03A", shirt: "#D9A03A", sleeve: "#D9A03A", cuffs: "#D9A03A", hair: "curls", hairC: "#1A1410", lips: true, lashes: true };
export const FATHER: Kit = { ...V, skin: "#5E3A28", shirt: "#6A7A4A", sleeve: "#6A7A4A", cuffs: "#6A7A4A", pants: "#3E3A34", hair: "crew", hairC: "#2A2220", stache: true };
export const TEACHER: Kit = { ...V, skin: "#5A3826", shirt: "#F3F1EA", sleeve: "#F3F1EA", cuffs: "#F3F1EA", pants: "#3A3A44", tie: "#2E4A8E", hair: "bald", hairC: "#2A2220", glasses: true };
export const NEIGH1: Kit = { ...V, skin: "#6A4230", shirt: "#4A6A9A", sleeve: "#4A6A9A", cuffs: "#4A6A9A", pants: "#3E3A34", hair: "crew", hairC: "#1A1410" };
export const NEIGH2: Kit = { ...V, skin: "#84563C", dress: "#9A3A5A", shirt: "#9A3A5A", sleeve: "#9A3A5A", cuffs: "#9A3A5A", hair: "bun", hairC: "#1A1410", lips: true, lashes: true };
export const NEIGH3: Kit = { ...V, skin: "#5E3A28", shirt: "#E0C060", sleeve: "#E0C060", cuffs: "#E0C060", pants: "#4A4A44", hair: "bald", hairC: "#2A2220", stache: true };

const PAPER = <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />;
const Lbl: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <Tx x={x} y={y} size={30} w={900} c="#5E646C">{t}</Tx>;
const P1: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(320 420)"><BikeWheel s={0.7} spin={t * 3} /></g><Lbl x={320} y={650} t="broken bicycle wheel + dynamo" />
  <Wire d="M470 290 Q 640 200 760 300" /><g transform="translate(780 300)"><Bulb s={0.9} glow={0.5 + 0.5 * Math.sin(t * 0.1)} t={t} /></g>
  <g transform="translate(260 900)"><TractorFan s={0.9} rot={t} /></g><Lbl x={260} y={1080} t="tractor fan" />
  <g transform="translate(760 880)"><Pipes s={0.8} rot={-10} /></g><Lbl x={760} y={1000} t="plastic pipes" />
  <g transform="translate(540 1200)"><Poles s={0.9} rot={-4} /></g><Lbl x={540} y={1290} t="blue-gum poles" />
  <g transform="translate(300 1600)"><MillHead s={0.7} spin={t * 4} blur={0.3} /></g><Lbl x={300} y={1830} t="windmill head" />
  <g transform="translate(780 1900) scale(0.62)"><Tower /><g transform="translate(0 -980)"><MillHead s={0.9} spin={t * 4} /></g></g>
</g>;
const P2: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(300 260)"><Mat s={0.8} /></g>
  <g transform="translate(760 260)"><Plates s={0.8} k={2} /></g>
  <g transform="translate(250 560)"><Envelope s={1.4} /></g>
  <g transform="translate(700 600)"><Book s={0.9} open={1} t={t} /></g>
  <g transform="translate(260 760)"><Book s={0.6} open={0} /></g>
  <g transform="translate(540 1220)"><PowerChain s={0.75} k={4} t={t} /></g>
  <g transform="translate(220 1700)"><Phone s={1.2} charge={0.6} /></g>
  <g transform="translate(640 1640)"><ChargeBoard s={0.7} k={1} t={t} /></g>
  <g transform="translate(300 2050)"><Pour k={1} t={t} s={0.8} /></g>
  <g transform="translate(560 2150)"><Channel w={300} k={0.7} t={t} /></g>
  <g transform="translate(900 2250)"><Tap s={0.7} k={1} t={t} /></g>
  <MaizeRow y={2240} n={3} green={1} t={t} s={0.6} x0={60} dx={90} />
</g>;
const P3: ShotFn = ({ t }) => <g>{PAPER}
  {ST({ t, x: 140, y: 900, s: 0.85, id: "ww", kit: WILLIAM, expr: "determined", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 400, y: 900, s: 0.85, id: "wm", kit: MOTHER, expr: "worried", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 660, y: 900, s: 0.85, id: "ws", kit: SISTER, expr: "happy", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 920, y: 900, s: 0.85, id: "wf", kit: FATHER, expr: "sad", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 140, y: 1550, s: 0.85, id: "wt", kit: TEACHER, expr: "sad", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 400, y: 1550, s: 0.85, id: "wn1", kit: NEIGH1, expr: "laugh", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 660, y: 1550, s: 0.85, id: "wn2", kit: NEIGH2, expr: "smug", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 920, y: 1550, s: 0.85, id: "wn3", kit: NEIGH3, expr: "laugh", pose: stand(t, 0.3, {}) })}
  <PovArm x0={-120} y0={2100} x={300} y={1820} grip="hold" s={2.6} a={-30} sleeve="#C9663A" />
</g>;
// the designed cover (1080x1920, text inside the Shorts safe area): sunset village, the pole windmill spinning, a glowing bulb on
// its wire; William in front holding the broken bicycle wheel up, proud; two-line headline at the top
const Head2: React.FC<{ y: number; size: number; c: string; children: string }> = ({ y, size, c, children }) =>
  <text x={540} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" fill={c} stroke="#1E1E1E" strokeWidth={size * 0.17} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>{children}</text>;
const COVER: ShotFn = () => <g>{/* wheel drawn before William so his hand rests on its rim */}
  <Village t={0} floor={1560} green={0.5} dusk={0.6} lit={1} />
  <g transform="translate(760 1640) scale(1.05)"><Tower /></g>
  <g transform={`translate(768 ${1640 - 980 * 1.05 - 24})`}><MillHead s={0.75} spin={20} blur={0.25} /></g>
  <Wire d="M770 640 C 640 720 620 820 620 1000" />
  <g transform="translate(620 1000)"><Bulb s={1.3} glow={1} t={0} /></g>
  <g transform="translate(160 1800)"><BikeWheel s={0.5} spin={10} dynamo={false} /></g>
  {ST({ t: 0, x: 330, y: 1960, s: 1.55, id: "cvw", kit: WILLIAM, expr: "laugh", look: 4, pose: { ...stand(0, 0.2, {}), armR: [-40, -24], armL: [140, 10] }, gr: "open", gl: "point" })}
  <Head2 y={300} size={118} c="#FFFFFF">HE MADE POWER</Head2>
  <Head2 y={440} size={130} c="#F2B705">FROM JUNK</Head2>
</g>;
const bg = (B: (t: number) => React.ReactNode): ShotFn => ({ t }) => <g>{B(t)}</g>;
export const WINDMILL_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 }, { fn: P3 },
  { fn: bg((t) => <Village t={t} />) }, { fn: bg((t) => <School t={t} />) }, { fn: bg((t) => <Library t={t} />) },
  { fn: bg((t) => <Scrapyard t={t} />) }, { fn: bg((t) => <g><Village t={t} green={1} /><Leaves t={t} wind={1} /></g>) },
  { fn: bg((t) => <Village t={t} green={1} dusk={1} lit={1} />) }, { fn: COVER },
];
export { fontFamily };
