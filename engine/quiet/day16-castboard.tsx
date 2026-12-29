// Day 16 cast board (gate 5): page 0 = faces (every character x the expressions the story needs),
// page 1 = the bike lesson poses, page 2 = the rehab + goodbye poses. Plain light backdrops with a floor line.
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H } from "./kit";
import { LifeCtx } from "./motion";
import { Dad16, Son16, armTo16, riderOn16, Rider16, type Mouth16, S_KID16 } from "./day16-cast";
import { Bike16K } from "./day16-props";
import { Contact } from "./day01-sets";

type Pt = [number, number];
const Panel: React.FC<{ x: number; y: number; w: number; h: number; name: string; id: string; children: React.ReactNode; floor?: number; bg?: string }> = ({ x, y, w, h, name, id, children, floor, bg = "#eef3f6" }) => (
  <g>
    <defs><clipPath id={id}><rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={20} /></clipPath></defs>
    <g clipPath={`url(#${id})`}><rect x={x} y={y} width={w} height={h} fill={bg} />{floor !== undefined && <rect x={x} y={floor} width={w} height={y + h - floor} fill="#dfe6d2" />}{children}</g>
    <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={20} fill="none" stroke="#c9d2d8" strokeWidth={3} />
    <rect x={x + 20} y={y + h - 64} width={w - 40} height={44} rx={12} fill="#fff" opacity={0.85} />
    <text x={x + w / 2} y={y + h - 33} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={24} fill="#3a4450">{name}</text>
  </g>
);

const FACES: { name: string; el: (x: number, y: number) => React.ReactNode }[] = [
  { name: "Dad · smile", el: (x, y) => <Dad16 x={x} y={y} s={2.1} mouth="smile" eye="soft" brow={0.2} /> },
  { name: "Dad · laugh", el: (x, y) => <Dad16 x={x} y={y} s={2.1} mouth="laugh" eye="shut" brow={0.1} tilt={-8} /> },
  { name: "Dad · \"I won't.\"", el: (x, y) => <Dad16 x={x} y={y} s={2.1} mouth="smile" eye="open" brow={0.5} /> },
  { name: "Dad · worried", el: (x, y) => <Dad16 x={x} y={y} s={2.1} mouth="flat" eye="open" brow={0.9} /> },
  { name: "Old Dad · tired", el: (x, y) => <Dad16 old x={x} y={y} s={2.1} mouth="flat" eye="soft" brow={0.5} /> },
  { name: "Old Dad · scared", el: (x, y) => <Dad16 old x={x} y={y} s={2.1} mouth="o" eye="wide" brow={1} /> },
  { name: "Old Dad · smile", el: (x, y) => <Dad16 old x={x} y={y} s={2.1} mouth="smile" eye="soft" brow={0.3} /> },
  { name: "Old Dad · laugh", el: (x, y) => <Dad16 old x={x} y={y} s={2.1} mouth="laugh" eye="shut" brow={0.2} tilt={-8} /> },
  { name: "Kid · \"Don't let go!\"", el: (x, y) => <Son16 age="kid" x={x} y={y} s={2.1} mouth="o" eye="wide" brow={1} /> },
  { name: "Kid · grin", el: (x, y) => <Son16 age="kid" x={x} y={y} s={2.1} mouth="grin" eye="soft" brow={0.1} /> },
  { name: "Teen · cool smile", el: (x, y) => <Son16 age="teen" x={x} y={y} s={2.1} mouth="smile" eye="soft" brow={0.3} /> },
  { name: "Teen · nervous", el: (x, y) => <Son16 age="teen" x={x} y={y} s={2.1} mouth="flat" eye="open" brow={0.9} /> },
  { name: "Son · worried", el: (x, y) => <Son16 x={x} y={y} s={2.1} mouth="sad" eye="open" brow={1} /> },
  { name: "Son · \"I won't.\"", el: (x, y) => <Son16 x={x} y={y} s={2.1} mouth="smile" eye="soft" brow={0.6} /> },
  { name: "Son · tears + grin", el: (x, y) => <Son16 x={x} y={y} s={2.1} mouth="grin" eye="soft" brow={0.9} tear={1} /> },
  { name: "Son · crying", el: (x, y) => <Son16 x={x} y={y} s={2.1} mouth="cry" eye="shut" brow={1} tear={1} /> },
];

export const Day16Cast: React.FC<{ page?: number; f?: number }> = ({ page = 0, f = 30 }) => {
  const cw = W / 2, ch = H / 2;
  let body: React.ReactNode = null;
  if (page === 0) {
    const w = W / 4, h = H / 4;
    body = FACES.map((c, i) => { const x = (i % 4) * w, y = Math.floor(i / 4) * h;
      return <Panel key={i} x={x} y={y} w={w} h={h} name={c.name} id={`cf${i}`}>{c.el(x + w / 2 - 20, y + 220 + 440 * 2.1)}</Panel>; });
  }
  if (page === 1) {
    const G = ch - 110;
    // A · Dad runs beside, hand on the back of the saddle; the kid wobbles: "Don't let go!"
    const bxA = 300, bA = 1.0, crankA = 40, rA = riderOn16(bxA, G, bA, crankA);
    const dadA = { x: bxA - 150, y: G, s: 1 }, seatBack: Pt = [bxA - 86 * bA, G - 184 * bA];
    // B · riding alone, grinning; Dad far behind, both arms up
    const bxB = cw + 330, rB = riderOn16(bxB, G, 1.0, 200);
    // C · close: the hand on the saddle (the CU of shot 1 / 3)
    const bxC = 300, bC = 2.2, GC = H - 110, rC = riderOn16(bxC, GC, bC, 120, S_KID16 * 2.2);
    const dadC = { x: bxC - 330, y: GC, s: 2.2 }, seatC: Pt = [bxC - 86 * bC, GC - 184 * bC];
    body = <g>
      <Panel x={0} y={0} w={cw} h={ch} name="Dad holds the saddle, running beside" id="cp1" floor={G}>
        <Dad16 x={dadA.x} y={G} lean={8} legs="walk" mouth="smile" eye="soft" armF={armTo16(dadA, seatBack, 1)} armB={[[-30, -300], [-50, -230]]} pin="F" />
        <Rider16 bx={bxA} by={G} bs={bA} crank={crankA} spin={30} mouth="o" eye="wide" brow={1} />
      </Panel>
      <Panel x={cw} y={0} w={cw} h={ch} name="Riding alone · Dad cheers behind" id="cp2" floor={G}>
        <Dad16 x={cw + 110} y={G} s={0.7} mouth="laugh" eye="shut" armF={[[30, -430], [52, -520]]} armB={[[-20, -430], [-40, -520]]} />
        <Rider16 bx={bxB} by={G} crank={200} spin={120} mouth="grin" eye="soft" brow={0.1} />
      </Panel>
      <Panel x={0} y={ch} w={W} h={ch} name="Close: Dad's hand on the saddle, the red grips" id="cp3" floor={GC}>
        <Dad16 x={dadC.x} y={GC} s={2.2} lean={6} mouth="smile" eye="soft" armF={armTo16(dadC, seatC, 1)} pin="F" />
        <Rider16 bx={bxC} by={GC} bs={bC} s={S_KID16 * 2.2} crank={120} spin={60} mouth="o" eye="wide" brow={1} />
      </Panel>
    </g>;
  }
  if (page === 2) {
    const G = ch - 110, RAIL = G - 270;
    const rails = (x0: number, x1: number, y: number, c: string) => <g><rect x={x0} y={y - 10} width={x1 - x0} height={20} rx={10} fill={c} stroke="#121416" strokeWidth={4} />{[x0 + 20, x1 - 20].map((x) => <rect key={x} x={x - 10} y={y} width={20} height={G - y} fill="#9aa6ae" stroke="#121416" strokeWidth={3} />)}</g>;
    const dadP = { x: 230, y: G, s: 1, off: 10 }, dadH = { x: cw + 170, y: G, s: 1 }, sonH = { x: cw + 370, y: G, s: 1, flip: true };
    const meet: Pt = [cw + 270, G - 300];
    const dadW = { x: 170, y: ch + G, s: 1 }, sonW = { x: 420, y: ch + G, s: 1, flip: true };
    body = <g>
      <Panel x={0} y={0} w={cw} h={ch} name="Old Dad grips the parallel bars" id="cq1" floor={G}>
        {rails(40, cw - 40, RAIL - 10, "#a9b4bc")}
        <Dad16 old x={dadP.x} y={G} legsCustom={{ F: [[30, -110], [40, 0]], B: [[-10, -112], [-24, 0]], off: 10 }} mouth="flat" eye="open" brow={0.9}
          armF={armTo16(dadP, [dadP.x + 60, RAIL + 4], 1)} armB={armTo16(dadP, [dadP.x + 40, RAIL - 8], 1)} pin="FB" />
        {rails(40, cw - 40, RAIL + 6, "#d5dde2")}
      </Panel>
      <Panel x={cw} y={0} w={cw} h={ch} name={"\u201cDon't let go!\u201d \u00b7 \u201cI won't.\u201d"} id="cq2" floor={G}>
        <Dad16 old x={dadH.x} y={G} legs="walk" mouth="o" eye="wide" brow={1} armF={armTo16(dadH, meet, 1)} armB={armTo16(dadH, [meet[0] - 6, meet[1] + 14], 1)} pin="FB" />
        <Son16 x={sonH.x} y={G} flip mouth="smile" eye="soft" brow={0.6} armF={armTo16(sonH, [meet[0] + 4, meet[1] + 4], 1)} armB={armTo16(sonH, [meet[0] + 10, meet[1] + 16], 1)} pin="FB" />
      </Panel>
      <Panel x={0} y={ch} w={cw} h={ch} name="He walks alone · tears + grin" id="cq3" floor={ch + G}>
        <Dad16 old x={dadW.x} y={ch + G} legs="walk" mouth="laugh" eye="shut" brow={0.2} tilt={-6} armF={[[40, -300], [70, -250]]} armB={[[-30, -300], [-60, -250]]} />
        <Son16 x={sonW.x} y={ch + G} flip mouth="grin" eye="soft" brow={0.9} tear={1} armF={[[40, -300], [90, -340]]} armB={[[30, -300], [80, -330]]} />
      </Panel>
      <Panel x={cw} y={ch} w={cw} h={ch} name="The hug at the bus stop" id="cq4" floor={ch + G}>
        <Contact x={cw + 270} y={ch + G} w={320} o={0.35} />
        <Son16 x={cw + 330} y={ch + G} flip lean={5} tilt={-16} mouth="sad" eye="shut" brow={0.9}
          armF={armTo16({ x: cw + 330, y: ch + G, s: 1, flip: true }, [cw + 196, ch + G - 330], 1)} armB={armTo16({ x: cw + 330, y: ch + G, s: 1, flip: true }, [cw + 190, ch + G - 300], 1)} />
        <Dad16 x={cw + 205} y={ch + G} lean={5} tilt={-16} mouth="smile" eye="shut" brow={0.6}
          armF={armTo16({ x: cw + 205, y: ch + G, s: 1 }, [cw + 345, ch + G - 320], 1)} armB={armTo16({ x: cw + 205, y: ch + G, s: 1 }, [cw + 340, ch + G - 350], 1)} />
      </Panel>
    </g>;
  }
  if (page === 3) {
    const cw3 = W / 2, ch3 = H / 4;
    body = <g>{Array.from({ length: 8 }).map((_, i) => { const x = (i % 2) * cw3, y = Math.floor(i / 2) * ch3, c = i * 45;
      return <Panel key={i} x={x} y={y} w={cw3} h={ch3} name={`Pedal turn ${c}\u00b0`} id={`pd${i}`} floor={y + ch3 - 100}>
        <Rider16 bx={x + cw3 / 2 + 10} by={y + ch3 - 100} bs={1.15} s={S_KID16 * 1.15} crank={c} spin={c} mouth="grin" eye="soft" /></Panel>; })}</g>;
  }
  return (
    <AbsoluteFill style={{ background: "#dfe6ea" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      <LifeCtx.Provider value={{ on: true, f }}>{body}</LifeCtx.Provider>
    </svg></AbsoluteFill>
  );
};
