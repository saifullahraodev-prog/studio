// Day 18 cast board: page 0 = everyone full length, page 1 = faces + expressions, page 2 = poses, page 3 = the army rows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H } from "./kit";
import { Contact } from "./day01-sets";
import { LifeCtx } from "./motion";
import { Old18, Boy18, General18, Archer18, OldFront18, drawPose, BowFor18, ArmyRow18, S_BOY18, S_GEN18, S_ARCH18, S_KID18 } from "./day18-cast";
import { Sword18 } from "./day18-props";

const Cell: React.FC<{ x: number; y: number; w: number; h: number; name: string; floor?: number; bg?: string; children: React.ReactNode }> = ({ x, y, w, h, name, floor, bg = "#f3ead8", children }) => (
  <g><rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={22} fill={bg} stroke="#d6c4a2" strokeWidth={3} />
    {floor !== undefined && <rect x={x + 10} y={floor} width={w - 20} height={y + h - 10 - floor} fill="#dcc49a" />}
    <defs><clipPath id={`cl${x}-${y}`}><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={20} /></clipPath></defs>
    <g clipPath={`url(#cl${x}-${y})`}>{children}</g>
    <rect x={x + 30} y={y + h - 74} width={w - 60} height={50} rx={14} fill="#fff" opacity={0.9} />
    <text x={x + w / 2} y={y + h - 38} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={27} fill="#4a3a2a">{name}</text></g>
);
const Sh: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 160 }) => <Contact x={x} y={y} w={w} o={0.45} />;

export const Day18Cast: React.FC<{ page?: number; f?: number }> = ({ page = 0, f = 30 }) => {
  const cw = W / 2, ch = H / 4;
  let body: React.ReactNode = null;
  if (page === 0) {
    const row = (y: number, figs: [string, (x: number, y: number) => React.ReactNode][]) => figs.map(([name, el], i) => {
      const x = 180 + i * 360;
      return <g key={name}><Sh x={x} y={y} /> {el(x, y)}<text x={x} y={y + 70} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={30} fill="#4a3a2a">{name}</text></g>;
    });
    body = <g>
      <rect width={W} height={H} fill="#f3ead8" /><rect y={820} width={W} height={140} fill="#dcc49a" /><rect y={1700} width={W} height={220} fill="#dcc49a" />
      <text x={W / 2} y={90} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={46} fill="#4a3a2a">Day 18 cast · green = only the scarf</text>
      {row(830, [
        ["The old man", (x, y) => <Old18 x={x} y={y} f={f} />],
        ["The boy", (x, y) => <Boy18 x={x} y={y} s={S_BOY18} f={f} />],
        ["The general", (x, y) => <General18 x={x} y={y} s={S_GEN18} f={f} flip />],
      ])}
      {row(1710, [
        ["The old man, years ago", (x, y) => <Old18 young x={x} y={y} mouth="smile" />],
        ["The young archer", (x, y) => <Archer18 x={x} y={y} s={S_ARCH18} f={f} flip />],
        ["The archer as a boy", (x, y) => <Archer18 kid x={x} y={y} s={S_KID18} f={f} mouth="grin" />],
      ])}
    </g>;
  } else if (page === 1) {
    const Y = 1090;
    const cells: [string, React.ReactNode][] = [
      ["Old man · calm, unafraid", <Old18 x={cw / 2 - 20} y={Y} s={2.0} mouth="flat" eye="soft" />],
      ["Old man · 'They didn't miss.'", <Old18 x={cw * 1.5 - 20} y={Y} s={2.0} mouth="smile" eye="soft" armour={false} />],
      ["Boy · 'We're all going to die.'", <Boy18 x={cw / 2 - 10} y={ch + Y - 40} s={1.75} mouth="cry" eye="open" brow={-0.6} slip={0.35} f={f} />],
      ["Boy · 'How did they all miss?'", <Boy18 x={cw * 1.5 - 10} y={ch + Y - 40} s={1.75} mouth="o" eye="open" brow={-0.8} shield={false} f={f} />],
      ["General · 'LOOSE!'", <General18 x={cw / 2 + 30} y={ch * 2 + Y + 20} s={1.9} mouth="laugh" eye="open" flip f={f} />],
      ["Young archer · hands shaking", <Archer18 x={cw * 1.5 + 30} y={ch * 2 + Y} s={2.0} mouth="sad" eye="down" brow={-0.5} flip f={f} />],
      ["Years ago · 'Aim true.'", <Old18 young x={cw / 2 - 20} y={ch * 3 + Y} s={2.0} mouth="smile" eye="soft" />],
      ["The archer as a boy · grin", <Archer18 kid x={cw * 1.5} y={ch * 3 + 880} s={1.5} mouth="grin" eye="open" f={f} />],
    ];
    body = <g><rect width={W} height={H} fill="#e9dcc4" />{cells.map(([n, el], i) => <Cell key={i} x={(i % 2) * cw} y={Math.floor(i / 2) * ch} w={cw} h={ch} name={n}>{el}</Cell>)}</g>;
  } else if (page === 2) {
    const fy = (i: number) => Math.floor(i / 2) * ch + ch - 96, cx = (i: number) => (i % 2) * cw + cw / 2;
    const archer = (i: number, d: number, aim = 0) => { const dp = drawPose(cx(i) - 70, fy(i), 0.72, d, { aim }); return <g><Sh x={cx(i) - 70} y={fy(i)} w={150} /><Archer18 {...dp.p} f={f} mouth="flat" /><BowFor18 dp={dp} d={d} s={0.6} f={f} /></g>; };
    const cells: [string, React.ReactNode][] = [
      ["Archer: bow up, arrow nocked", archer(0, 0.08)],
      ["Archer: full draw (string at the cheek)", archer(1, 1)],
      ["Volley: full draw, aimed high", archer(2, 1, 38)],
      ["General draws a bow himself", (() => { const dp = drawPose(cx(3) + 90, fy(3), 0.68, 0.9, { flip: true, aim: 4 }); return <g><Sh x={cx(3) + 90} y={fy(3)} w={150} /><General18 {...dp.p} s={0.68 * 1.08 / 1.08} mouth="flat" f={f} /><BowFor18 dp={dp} d={0.9} s={0.56} dark /></g>; })()],
      ["Old man: arms open (from the front)", <g><Sh x={cx(4)} y={fy(4)} w={170} /><OldFront18 x={cx(4)} y={fy(4)} s={0.72} open={1} chin={0.6} /></g>],
      ["...and from behind (shot 7)", <g><Sh x={cx(5)} y={fy(5)} w={170} /><OldFront18 x={cx(5)} y={fy(5)} s={0.72} open={1} back /></g>],
      ["Old man walks out, armour on", <g><Sh x={cx(6)} y={fy(6)} w={150} /><OldFront18 x={cx(6)} y={fy(6)} s={0.72} open={0} armour /></g>],
      ["Boy behind his shield", <g><Sh x={cx(7)} y={fy(7)} w={140} /><Boy18 x={cx(7)} y={fy(7)} s={0.72 * S_BOY18} mouth="sad" brow={-0.6} f={f} /></g>],
    ];
    body = <g><rect width={W} height={H} fill="#e9dcc4" />{cells.map(([n, el], i) => <Cell key={i} x={(i % 2) * cw} y={Math.floor(i / 2) * ch} w={cw} h={ch} name={n} floor={fy(i) - 10}>{el}</Cell>)}</g>;
  } else {
    const rh = H / 4, row = (i: number) => i * rh;
    const band = (i: number, name: string, el: React.ReactNode) => <Cell key={i} x={0} y={row(i)} w={W} h={rh} name={name} bg="#f0b470"><rect x={10} y={row(i) + 10} width={W - 20} height={rh * 0.55} fill="#f6c88a" />{el}</Cell>;
    body = <g><rect width={W} height={H} fill="#e9dcc4" />
      {band(0, "Army row standing (bows down), banners", <ArmyRow18 x0={40} x1={W - 40} y={row(0) + 340} n={9} s={0.42} seed={3} flip banners={2} f={f} up={0} />)}
      {band(1, "Bows drawn for the volley (the row ripples, not robots)", <ArmyRow18 x0={40} x1={W - 40} y={row(1) + 340} n={9} s={0.42} seed={4} flip d={0.85} aim={38} />)}
      {band(2, "Bows dropped · green scarves show in the rows", <ArmyRow18 x0={40} x1={W - 40} y={row(2) + 340} n={9} s={0.42} seed={5} flip drop={1} scarfEvery={2} />)}
      {band(3, "Village folk (farm weapons, no green but the scarf)", <ArmyRow18 x0={40} x1={W - 40} y={row(3) + 340} n={9} s={0.42} seed={6} c="#4a3a30" up={0} />)}
    </g>;
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
      <LifeCtx.Provider value={{ on: false, f }}>{body}</LifeCtx.Provider>
    </svg></AbsoluteFill>
  );
};
