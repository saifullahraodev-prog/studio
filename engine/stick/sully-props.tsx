// Short #26 (Flight 1549, "208 seconds") cast + prop check sheet (playbook 4d: every new drawing checked alone before any shot uses it).
// Cast in character art v14. The captain is never named on screen (playbook 2d.5: the last line asks for his name).
import React from "react";
import { PovArm } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { feel, stand } from "./motion";
import { Cabin, Pilots, WingEvac } from "./sully-scenes";
import { fontFamily } from "../shipguy/scenes";
import { ACC, ATCTower, Arrow, BigButton, Blanket, CabinBack, Checklist, ChoiceMap, Cinema, Clapper, Clipboard, Cockpit, Counter, Feather, Ferry, Goose,
  Jet, JetIcon, QMark, River, RiverFront, SeatRow, SideStick, Simulator, Skyline, Throttle, Vest, WinterSky } from "./sully-kit";

import { CAPTAIN, CONTROLLER, COPILOT, FA1, FA2, PAX, WHITE } from "./sully-cast";
export { CAPTAIN, CONTROLLER, COPILOT, FA1, FA2, PAX };

const PAPER = <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />;
const P1: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(540 300)"><Jet s={0.95} t={t} smoke={0.6} doors={1} /></g>
  <g transform="translate(240 620)"><Goose s={1.1} ph={t * 0.4} /></g><g transform="translate(420 600)"><Goose s={0.9} ph={t * 0.4 + 1} /></g>
  <Feather x={600} y={620} r={30} s={1.4} /><g transform="translate(860 640)"><JetIcon s={1.1} /></g>
  <g transform="translate(250 1000)"><Counter v={208} label="SECONDS" s={1} pulse={0.5} /></g>
  <g transform="translate(720 1000)"><Counter v="155/155" label="SAFE" s={0.9} /></g>
  <g transform="translate(220 1500)"><Throttle s={0.7} k={0.3} /></g><g transform="translate(470 1460)"><SideStick s={0.9} tilt={-8} /></g>
  <g transform="translate(800 1350)"><Checklist s={1.1} k={0.4} /></g><g transform="translate(800 1600)"><BigButton s={0.9} label="RESTART" /></g>
  <g transform="translate(200 2230)"><ATCTower s={0.5} t={t} k={1} /></g><g transform="translate(640 2150)"><Ferry s={0.6} t={t} /></g>
  <Arrow x0={400} y0={1950} cx={560} cy={1800} x1={760} y1={1900} k={1} w={22} />
</g>;
const P2: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(200 300)"><Blanket s={1} /></g><g transform="translate(400 300)"><Vest s={1.4} /></g>
  <g transform="translate(700 420)"><Clipboard s={0.7} title="35" n={5} /></g>
  <g transform="translate(250 900)"><Simulator s={0.6} t={t} /></g><g transform="translate(760 800)"><Clapper s={1} open={0.5} /></g>
  <g transform="translate(540 1300)"><QMark s={1} /></g>
  <PovArm x0={-120} y0={2100} x={300} y={1820} grip="hold" s={2.6} a={-30} sleeve={WHITE} />
  <PovArm x0={1200} y0={2100} x={760} y={1820} grip="fist" s={2.6} a={-150} th={1} sleeve={WHITE} />
</g>;
const P3: ShotFn = ({ t }) => <g>{PAPER}
  {ST({ t, x: 140, y: 900, s: 0.85, id: "c1", kit: CAPTAIN, expr: "determined", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 400, y: 900, s: 0.85, id: "c2", kit: COPILOT, expr: "worried", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 660, y: 900, s: 0.85, id: "c3", kit: CONTROLLER, expr: "shocked", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 920, y: 900, s: 0.85, id: "c4", kit: FA1, expr: "angry", pose: stand(t, 0.3, {}) })}
  {PAX.slice(0, 4).map((k, i) => ST({ t, x: 140 + i * 260, y: 1550, s: 0.85, id: `cp${i}`, kit: k, expr: (["scared", "worried", "shocked", "happy"] as const)[i], pose: stand(t, 0.3, {}) }))}
  {ST({ t, x: 270, y: 2200, s: 0.85, id: "c5", kit: FA2, expr: "calm", pose: stand(t, 0.3, {}) })}
  {PAX.slice(4).map((k, i) => ST({ t, x: 530 + i * 260, y: 2200, s: 0.85, id: `cq${i}`, kit: k, expr: "laugh", pose: stand(t, 0.3, {}) }))}
</g>;
const Head2: React.FC<{ y: number; size: number; c: string; children: string }> = ({ y, size, c, children }) =>
  <text x={540} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" fill={c} stroke="#1E1E1E" strokeWidth={size * 0.17} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>{children}</text>;
// the designed cover: the jet floating level on the grey river in front of the skyline, people on the wing in yellow vests, the captain
// big in the foreground looking back at it; the red counter "208" and a two-line headline
const COVER: ShotFn = () => <g>
  <WingEvac t={0} id="cv" ex={(i) => feel(0, [[-1e3, (["scared", "worried", "shocked", "scared", "worried"] as const)[i]]])} />
  <g transform="translate(860 760)"><Counter v={208} label="SECONDS" s={1.2} pulse={0.6} /></g>
  <rect x={-400} y={180} width={1880} height={380} fill="#0E1A2A" opacity={0.35} />
  <Head2 y={330} size={124} c="#FFFFFF">NO ENGINES.</Head2>
  <Head2 y={470} size={124} c={ACC}>ONE RIVER.</Head2>
</g>;
const bg = (B: (t: number) => React.ReactNode): ShotFn => ({ t }) => <g>{B(t)}</g>;
export const SULLY_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 }, { fn: P3 },
  { fn: ({ t }) => <Pilots t={t} id="pp" reach={0.9} flip={0.4} talkC={0.5} exC={feel(t, [[-1e3, "determined"]])} exF={feel(t, [[-1e3, "worried"]])} /> },
  { fn: ({ t }) => <Cabin t={t} id="pc1" ex={(i) => feel(t, [[-1e3, (["calm", "worried", "happy", "worried", "calm", "shocked"] as const)[i % 6]]])} /> },
  { fn: ({ t }) => <Cabin t={t} id="pc2" brace={1} ex={() => feel(t, [[-1e3, "scared"]])} fx={(i) => (i % 3 === 0 ? ["sweat"] : i % 3 === 1 ? ["tears"] : undefined)} /> },
  { fn: ({ t }) => <WingEvac t={t} id="pw" /> },
  { fn: bg((t) => <Cockpit id="pc" t={t} n1={0.1} warn={1} />) },
  { fn: COVER },
];
export { fontFamily };
