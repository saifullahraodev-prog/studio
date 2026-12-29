// Day 17 cast board: page 0 = everyone full length, page 1 = faces + expressions, page 2 = the dance poses.
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H } from "./kit";
import { Contact } from "./day01-sets";
import { LifeCtx } from "./motion";
import { Walter17, Rose17, Nurse17, Girl17, holdPose, aloneHold, twirlPose, dipPose, ArmOver17, WALTER17, WALTEROLD17 } from "./day17-cast";
import { BEAT17 } from "./day17-beats";

const Cell: React.FC<{ x: number; y: number; w: number; h: number; name: string; floor?: number; children: React.ReactNode }> = ({ x, y, w, h, name, floor, children }) => (
  <g><rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={22} fill="#f3efe6" stroke="#c9d2d8" strokeWidth={3} />
    {floor !== undefined && <rect x={x + 10} y={floor} width={w - 20} height={y + h - 10 - floor} rx={0} fill="#e2d6bf" />}
    <defs><clipPath id={`cl${x}-${y}`}><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={20} /></clipPath></defs>
    <g clipPath={`url(#cl${x}-${y})`}>{children}</g>
    <rect x={x + 30} y={y + h - 74} width={w - 60} height={50} rx={14} fill="#fff" opacity={0.9} />
    <text x={x + w / 2} y={y + h - 38} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={28} fill="#3a4450">{name}</text></g>
);
const Sh: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 160 }) => <Contact x={x} y={y} w={w} o={0.45} />;

export const Day17Cast: React.FC<{ page?: number; f?: number }> = ({ page = 0, f = 30 }) => {
  const t = f / 30, cw = W / 2, ch = H / 4;
  let body: React.ReactNode = null;
  if (page === 0) {
    const row = (y: number, figs: [string, (x: number, y: number) => React.ReactNode][]) => figs.map(([name, el], i) => {
      const x = 135 + i * 270;
      return <g key={name}><Sh x={x} y={y} /> {el(x, y)}<text x={x} y={y + 70} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={30} fill="#3a4450">{name}</text></g>;
    });
    body = <g>
      <rect width={W} height={H} fill="#f3efe6" /><rect y={820} width={W} height={140} fill="#e2d6bf" /><rect y={1700} width={W} height={220} fill="#e2d6bf" />
      <text x={W / 2} y={90} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={46} fill="#3a4450">Day 17 cast · then and now</text>
      {row(830, [
        ["Walter, 1975", (x, y) => <Walter17 x={x} y={y} s={1.0} />],
        ["Rose, 1975", (x, y) => <Rose17 x={x} y={y} flip />],
        ["Rose, wedding", (x, y) => <Rose17 x={x} y={y} age="wed" flip />],
        ["Their girl", (x, y) => <Girl17 x={x} y={y} />],
      ])}
      {row(1710, [
        ["Walter, now", (x, y) => <Walter17 old x={x} y={y} lean={6} />],
        ["Rose, now", (x, y) => <Rose17 age="old" x={x} y={y} flip lean={4} mouth="flat" />],
        ["The nurse", (x, y) => <Nurse17 x={x} y={y} flip mouth="smile" />],
        ["Red = only her feet", (x, y) => <g><Rose17 x={x - 40} y={y} flip s={0.8} /><Rose17 age="old" x={x + 60} y={y} flip s={0.8} mouth="flat" /></g>],
      ])}
    </g>;
  } else if (page === 1) {
    const cells: [string, React.ReactNode][] = [
      ["Walter young · grin", <Walter17 x={cw / 2 - 20} y={1090} s={2.0} mouth="grin" />],
      ["Walter now · eyes closed, dancing", <Walter17 old x={cw * 1.5 - 20} y={1090} s={2.0} mouth="smile" eye="shut" />],
      ["Rose young · laughing", <Rose17 x={cw / 2 + 20} y={ch + 1090} s={2.0} flip mouth="laugh" eye="shut" swing={-8} />],
      ["Rose now · 'Who are you?'", <Rose17 age="old" x={cw * 1.5 + 20} y={ch + 1090} s={2.0} flip mouth="flat" eye="open" />],
      ["Walter now · his smile fades", <Walter17 old x={cw / 2 - 20} y={ch * 2 + 1090} s={2.0} mouth="sad" eye="down" brow={1} />],
      ["Rose now · her feet remember", <Rose17 age="old" x={cw * 1.5 + 20} y={ch * 2 + 1090} s={2.0} flip mouth="smile" eye="soft" />],
      ["Nurse · 'Every day at 3…'", <Nurse17 x={cw / 2 + 20} y={ch * 3 + 1090} s={2.0} flip mouth="o" brow={-0.4} />],
      ["Their girl · giggling", <Girl17 x={cw * 1.5} y={ch * 3 + 880} s={1.5} mouth="laugh" eye="shut" />],
    ];
    body = <g><rect width={W} height={H} fill="#dfe6ea" />{cells.map(([n, el], i) => <Cell key={i} x={(i % 2) * cw} y={Math.floor(i / 2) * ch} w={cw} h={ch} name={n}>{el}</Cell>)}</g>;
  } else {
    const fy = (i: number) => Math.floor(i / 2) * ch + ch - 96, cx = (i: number) => (i % 2) * cw + cw / 2, S = 0.7;
    const couple = (i: number, p: ReturnType<typeof holdPose>, ages: ["young" | "old", "young" | "wed" | "old"], mouths: ["smile" | "grin" | "laugh", "smile" | "laugh" | "grin"] = ["smile", "smile"]) =>
      <g><Sh x={p.wx} y={fy(i)} w={140} /><Sh x={p.rx} y={fy(i)} w={130} />
        <Walter17 old={ages[0] === "old"} {...p.w} mouth={mouths[0]} eye="soft" /><Rose17 age={ages[1]} {...p.r} mouth={mouths[1]} eye="soft" />
        <ArmOver17 p={p.w} top={(ages[0] === "old" ? WALTEROLD17 : WALTER17).top} /></g>;
    const tw = (i: number, u: number) => { const p = twirlPose(cx(i), fy(i), S, u); return <g><Sh x={p.wx} y={fy(i)} w={140} /><Sh x={p.rx} y={fy(i)} w={130} />
      <g transform={`translate(${p.rx} 0) scale(${p.cs} 1) translate(${-p.rx} 0)`}><Rose17 {...p.r} flare={p.flare} mouth="laugh" eye="shut" swing={-20 * Math.sin(u * Math.PI * 2)} /></g>
      <Walter17 {...p.w} mouth="grin" /></g>; };
    const dp = (i: number, k: number) => { const p = dipPose(cx(i), fy(i), S, k); return <g><Sh x={p.wx} y={fy(i)} w={140} /><Sh x={p.rx} y={fy(i)} w={130} /><Walter17 {...p.w} mouth="grin" /><Rose17 {...p.r} mouth="laugh" eye="shut" swing={-30 * k} /><ArmOver17 p={p.w} top={WALTER17.top} /></g>; };
    const cells: [string, React.ReactNode][] = [
      ["Closed hold", couple(0, holdPose(cx(0), fy(0), S), ["young", "young"])],
      ["Rock step: lands ON the beat", couple(1, holdPose(cx(1), fy(1), S, BEAT17 * 3 - 0.05), ["young", "young"], ["grin", "laugh"])],
      ["Twirl, a quarter turn", tw(2, 0.18)],
      ["Twirl, half way round", tw(3, 0.5)],
      ["The dip", dp(4, 1)],
      ["Wedding: the same hold", couple(5, holdPose(cx(5), fy(5), S, t), ["young", "wed"], ["smile", "grin"])],
      ["Walter alone: dancing with nobody", <g><Sh x={cx(6) - 50} y={fy(6)} w={140} /><Walter17 old {...aloneHold(cx(6), fy(6), S, t)} mouth="smile" eye="shut" /></g>],
      ["The last dance (now)", couple(7, holdPose(cx(7), fy(7), S, t, { old: true }), ["old", "old"], ["smile", "smile"])],
    ];
    body = <g><rect width={W} height={H} fill="#dfe6ea" />{cells.map(([n, el], i) => <Cell key={i} x={(i % 2) * cw} y={Math.floor(i / 2) * ch} w={cw} h={ch} name={n} floor={fy(i) - 10}>{el}</Cell>)}</g>;
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
      <LifeCtx.Provider value={{ on: false, f }}>{body}</LifeCtx.Provider>
    </svg></AbsoluteFill>
  );
};
