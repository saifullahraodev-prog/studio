// Emotional Shorts · Day 3 ("OVERNIGHT") · one long hook scene, then cuts locked to the song's beat.
// Script: videos/2026-12-12-day03-overnight/script.md. Song "ELECTROSOULS" used from 0:30.00:
// ~121 BPM (beat 0.49633 s), drop at video 9.17 s (white flash), calm part at beat 60 (back to now), end at beat 66.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { BOLD, W, H } from "./kit";
import { AlarmClock, Chair as KChair, SetRainStreet, Table as KTable } from "./day01-sets";
import { Stick } from "./day01-cast";
import { ClipCtx, useClip, walk, win, clamp01, ease, la, lerp } from "./people";
import { Bubble, Cool, Defs, Halo, Motes, Plate, Pop, breathe } from "./day01";
import { BAKER, Cane, EXTRAS, HAIR_BAKER, HAIR_OLD, OLDMAN, PASS_A, PASS_B } from "./day03-cast";
import { Basket, Bin, BreadBag, BreadSign, Coin, Coins, DoughBoard, FlourPuff, FlourSacks, FoldTable, ForRentCard, Ladder, Loaf, OvernightCaption, PaintCan, Brush, RentNotice, ShopKey, Tray } from "./day03-props";
import { MyShopNote, SetBakeryStreet, SetRoadside, SetShopInside, SetStudioFlat } from "./day03-sets";

/* ---------- beat grid ---------- */
export const D3_DROP = 9.17, D3_BEAT = 0.49633;
const fr = (t: number) => Math.round(t * 30);
const beatF = (k: number) => fr(D3_DROP + k * D3_BEAT);

/* ---------- posing helpers (same maths as Day 2) ---------- */
type Pt = [number, number];
type Arm = [Pt, Pt];
const lp = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const elb = (h: Pt, k = 1): Pt => {
  const S: Pt = [0, -368], dx = h[0] - S[0], dy = h[1] - S[1], L = Math.hypot(dx, dy) || 1;
  const b = Math.sqrt(Math.max(0, 80 * 80 - (L / 2) ** 2)) * k;
  return [(S[0] + h[0]) / 2 - (dy / L) * b, (S[1] + h[1]) / 2 + (dx / L) * b];
};
const armTo = (h: Pt, k = 1): Arm => [elb(h, k), h];
const toL = (x: number, G: number, s: number, flip: boolean, lean: number, w: Pt, off = 0): Pt => {
  const lx = ((w[0] - x) / s) * (flip ? -1 : 1), ly = (w[1] - G) / s - off;
  const a = (-lean * Math.PI) / 180, dx = lx, dy = ly + 214;
  return [dx * Math.cos(a) - dy * Math.sin(a), -214 + dx * Math.sin(a) + dy * Math.cos(a)];
};
const toW = (x: number, G: number, s: number, flip: boolean, lean: number, p: Pt, off = 0): Pt => {
  const a = (lean * Math.PI) / 180, dx = p[0], dy = p[1] + 214;
  const rx = dx * Math.cos(a) - dy * Math.sin(a), ry = -214 + dx * Math.sin(a) + dy * Math.cos(a);
  return [x + (flip ? -1 : 1) * rx * s, G + (ry + off) * s];
};
/** Arm whose hand lands on world point w. */
const reach = (x: number, G: number, s: number, flip: boolean, lean: number, w: Pt, k = 0.8, off = 0): Arm => armTo(toL(x, G, s, flip, lean, w, off), k);
const REST_F: Arm = [[6, -290], [8, -212]], REST_B: Arm = [[-6, -290], [-4, -212]];
const mouthW = (x: number, G: number, s: number, flip = false): Pt => [x + (flip ? -50 : 50) * s, G - 425 * s];
const Baker: React.FC<any> = (p) => <Stick eye="open" look={BAKER} hairD={HAIR_BAKER} bun apron {...p} />;
const P: React.FC<any> = (p) => <Stick eye="open" {...p} />;
const Walker: React.FC<{ x: number; G: number; s: number; f: number; look: any; flip?: boolean; sp?: number; [k: string]: any }> = ({ x, G, s, f, look, flip, sp = 0.3, ...rest }) => {
  const w = walk(f * sp);
  return <P x={x} y={G} s={s} look={look} flip={flip} legsCustom={w.legs} armF={w.armF} armB={w.armB} {...rest} />;
};

/* ---------- the flat (shots M1-M3, M5, M6, M9-M12, flashes) ---------- */
const GF = 1720, SF = 2.0, BX = 430;       // baker at the counter
const DOUGH: Pt = [560, 1284];
const FlatPlate: React.FC<{ f: number; id: string; oven?: number; dark?: number }> = ({ f, id, oven = 0, dark = 0.12 }) => <Plate dark={dark}><SetStudioFlat f={f} id={id} oven={oven} /></Plate>;
const kneadArms = (f: number, lean: number, beat = 15): { F: Arm; B: Arm; k: number } => {
  const k = (1 + Math.sin((f / beat) * Math.PI * 2 - Math.PI / 2)) / 2;   // 0..1, one push per beat
  const dy = k * 18;
  return {
    F: reach(BX, GF, SF, false, lean, [DOUGH[0] + 30, DOUGH[1] - 50 + dy], 0.7),
    B: reach(BX, GF, SF, false, lean, [DOUGH[0] - 20, DOUGH[1] - 46 + dy], 0.7),
    k,
  };
};

/* =========================================================================================
   OPEN · one long scene (song 0:30 soft part): the line, the two passers-by, push in to her
   ========================================================================================= */
const GS = 1860, SP = 1.7, AX = 130, BXP = 320;
const GQ = 1700, SQ = 1.2;
const QX = [880, 1000, 1110];
const WIN = { x: 376, y: 976, w: 408, h: 438 };
const BakerInWindow: React.FC<{ f: number }> = ({ f }) => {
  const bx = 700, G = 1600, s = 1.15;
  const t = (f % 40) / 40;
  return (
    <g>
      <defs><clipPath id="d3win"><rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} /></clipPath></defs>
      <g clipPath="url(#d3win)">
        <Baker x={bx} y={G} s={s} flip eye="soft" tilt={10} lean={4 + breathe(f, 0.5)}
          armF={reach(bx, G, s, true, 4, [bx - 90, 1330 - Math.sin(t * Math.PI) * 14], 0.8)} armB={reach(bx, G, s, true, 4, [bx - 60, 1340], 0.8)} />
        <rect x={WIN.x} y={1340} width={WIN.w} height={80} fill="#8a6a4a" />
      </g>
      <line x1={580} y1={960} x2={580} y2={1430} stroke="#2a2f34" strokeWidth={10} />
    </g>
  );
};
const LINE_A = ["LOOK AT", "THAT LINE."], LINE_B = ["SHE JUST", "GOT LUCKY!"];
const Open: React.FC = () => {
  const { f } = useClip();
  const inA = clamp01(f / 50), inB = clamp01((f - 8) / 50);
  const ax = lerp(-160, AX, ease(inA)), bx = lerp(-60, BXP, ease(inB));
  const walkingA = f < 50, walkingB = f < 58;
  const pointA = win(f, 56, 70) * (1 - win(f, 150, 166));
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetBakeryStreet f={f} id="o1" mode="now" /></Plate>
      <BakerInWindow f={f} />
      {QX.map((x, i) => <P key={i} x={x} y={GQ + 20} s={SQ * 1.1} look={EXTRAS[i]} dim={0.92} flip eye={i === 1 ? "soft" : "open"} lean={breathe(f + i * 30, 0.6)} tilt={i === 2 ? -4 : 2} />)}
      <Halo id="o1h" x={600} y={1150} o={0.1} />
      {walkingA ? <Walker x={ax} G={GS} s={SP} f={f} look={PASS_A} /> :
        <P x={ax} y={GS} s={SP} look={PASS_A} tilt={-4} armF={la(REST_F, reach(ax, GS, SP, false, 0, [ax + 240, 1300], 0.9), pointA)} />}
      {walkingB ? <Walker x={bx} G={GS} s={SP} f={f + 7} look={PASS_B} /> :
        <P x={bx} y={GS} s={SP} look={PASS_B} eye="soft" tilt={win(f, 120, 140) * -6} />}
      <Pop t={win(f, 62, 74) * (1 - win(f, 168, 180))} cx={300} cy={760}>
        <Bubble x={40} y={640} w={440} lines={LINE_A} tail={mouthW(ax, GS, SP)} fs={48} />
      </Pop>
      <Pop t={win(f, 112, 124) * (1 - win(f, 214, 226))} cx={560} cy={700}>
        <Bubble x={300} y={560} w={560} lines={LINE_B} tail={mouthW(bx, GS, SP)} fs={48} />
      </Pop>
    </g>
  );
};

/* =========================================================================================
   FLASHBACKS
   ========================================================================================= */
/** DAY 1 · 4:00, she sits up on the edge of the bed in the dark. */
const M1Alarm: React.FC = () => {
  const { f } = useClip();
  const up = win(f, 10, 30), off = win(f, 34, 44);
  const x = 300, G = 1690, s = 1.9;
  const lean = lerp(24, 8, up);
  return (
    <g>
      <Defs /><FlatPlate f={f} id="m1" dark={0.32} />
      <AlarmClock x={560} y={1712} s={0.95} t="4:00" on={f % 16 < 10 || off > 0.5 ? 1 : 0.2} />
      <Baker x={x} y={G} s={s} legs="sit" eye={up < 0.6 ? "shut" : "down"} brow={0.4} lean={lean + breathe(f, 0.5)} tilt={lerp(26, 12, up)}
        armF={la(REST_F, reach(x, G, s, false, lean, [540, 1650], 0.8, 105), off)} armB={reach(x, G, s, false, lean, [x + 70, 1560], 0.8, 105)} />
      <rect width={W} height={H} fill="#0a0e14" opacity={0.18} />
    </g>
  );
};
/** DAY 1 · kneading under one bulb, the MY SHOP note on the fridge. */
const Knead: React.FC<{ id: string; lean?: number; brow?: number; puff?: boolean; wrap?: boolean; oven?: number; tray?: boolean }> = ({ id, lean = 14, brow, puff, wrap, oven = 0, tray }) => {
  const { f } = useClip();
  const a = kneadArms(f, lean);
  return (
    <g>
      <Defs /><FlatPlate f={f} id={id} oven={oven} />
      {tray && <Tray x={760} y={1284} s={0.62} n={3} f={f} />}
      <DoughBoard x={DOUGH[0]} y={DOUGH[1]} s={0.72} knead={a.k} />
      <Baker x={BX} y={GF} s={SF} eye="down" brow={brow} lean={lean + a.k * 3} tilt={16} armF={a.F} armB={a.B} wrap={wrap} />
      {puff && <FlourPuff x={DOUGH[0] + 10} y={DOUGH[1] - 70} s={0.9} t={clamp01((f % 30) / 22)} />}
    </g>
  );
};
const M2Knead: React.FC = () => <Knead id="m2" />;
/** DAY 9 · first good loaves out of the oven. */
const M3Loaves: React.FC = () => {
  const { f } = useClip();
  const lift = win(f, 4, 24);
  const x = 380, lean = 4;
  const tray: Pt = [lp([600, 1470], [610, 1220], lift)[0], lp([600, 1470], [610, 1220], lift)[1]];
  return (
    <g>
      <Defs /><FlatPlate f={f} id="m3" oven={1} />
      <Baker x={x} y={GF} s={SF} eye={lift > 0.7 ? "soft" : "down"} tilt={lerp(16, -2, lift)} lean={lean + breathe(f, 0.4)}
        armF={reach(x, GF, SF, false, lean, [tray[0] + 70, tray[1] - 4], 0.7)} armB={reach(x, GF, SF, false, lean, [tray[0] - 70, tray[1] - 2], 0.7)} />
      <Tray x={tray[0]} y={tray[1]} s={0.72} n={3} />
      {lift > 0.6 && [0, 1, 2].map((i) => <path key={i} d={`M${tray[0] - 60 + i * 60},${tray[1] - 60} q-12,-24 0,-48 q12,-24 0,-48`} fill="none" stroke="#e8ecf0" strokeWidth={5} strokeLinecap="round" opacity={0.35 * (lift - 0.6) / 0.4} transform={`translate(0 ${-((f + i * 9) % 18)})`} />)}
    </g>
  );
};
/** DAY 15 · roadside table, people walk past without looking. */
const GR = 1700, SR = 1.8, TX = 600, TS = 1.3;
const TABLE_TOP = GR - 200 * TS;
const Roadside: React.FC<{ f: number; id: string; rain?: boolean }> = ({ f, id, rain }) => <Plate dark={rain ? 0.1 : 0.04}><SetRoadside f={f} id={id} rain={rain} /></Plate>;
const M4Table: React.FC = () => {
  const { f } = useClip();
  const bx = 870;
  return (
    <g>
      <Defs /><Roadside f={f} id="m4" />
      <BreadSign x={430} y={GR + 6} s={0.7} r={-4} />
      <FoldTable x={TX} y={GR} s={TS} />
      <Baker x={bx} y={GR} s={SR} flip eye="open" lean={breathe(f, 0.5)} tilt={4} armF={reach(bx, GR, SR, true, 0, [bx - 70, GR - 300], 0.8)} armB={reach(bx, GR, SR, true, 0, [bx - 50, GR - 310], 0.8)} />
      <Walker x={lerp(-140, 420, f / 60)} G={1880} s={2.0} f={f} look={EXTRAS[0]} dim={0.9} sp={0.32} />
    </g>
  );
};
/** DAY 37 · the burnt tray goes in the bin. */
const M5Burnt: React.FC = () => {
  const { f } = useClip();
  const tip = win(f, 4, 18);
  const x = 520, lean = 10;
  const tc: Pt = [300, 1360];
  return (
    <g>
      <Defs /><FlatPlate f={f} id="m5" oven={0.5} />
      <Bin x={230} y={1700} s={1.15} open={1} />
      <Baker x={x} y={GF} s={SF} flip eye="down" brow={1} tilt={18} lean={lean}
        armF={reach(x, GF, SF, true, lean, [tc[0] + 40, tc[1] - 6], 0.7)} armB={reach(x, GF, SF, true, lean, [tc[0] + 150, tc[1] - 20], 0.7)} />
      <Tray x={tc[0] + 90} y={tc[1]} s={0.7} r={-tip * 32} burnt={1} f={f} />
    </g>
  );
};
/** DAY 38 · tries again: a puff of flour. */
const M6Again: React.FC = () => <Knead id="m6" brow={-0.4} lean={16} puff />;
/** DAY 112 · rain at the table, packing up. */
const M7Rain: React.FC = () => {
  const { f } = useClip();
  const bx = 840, lean = 14;
  const lift = win(f, 10, 40);
  const bk: Pt = [lerp(700, 760, lift), lerp(TABLE_TOP, TABLE_TOP - 70, lift)];
  return (
    <g>
      <Defs /><Roadside f={f} id="m7" rain />
      <BreadSign x={430} y={GR + 6} s={0.7} r={-9} soaked={1} f={f} />
      <FoldTable x={TX} y={GR} s={TS} cloth={0.6} loaves={0} />
      <Baker x={bx} y={GR} s={SR} flip eye="down" brow={1} tilt={20} lean={lean + breathe(f, 0.5)}
        armF={reach(bx, GR, SR, true, lean, [bk[0] + 60, bk[1] - 150], 0.7)} armB={reach(bx, GR, SR, true, lean, [bk[0] - 60, bk[1] - 150], 0.7)} />
      <Basket x={bk[0]} y={bk[1]} s={0.95} n={4} />
      <rect width={W} height={H} fill="#1a2430" opacity={0.12} />
    </g>
  );
};
/** DAY 180 · walking home at night with the full, unsold basket. */
const M8Home: React.FC = () => {
  const { f } = useClip();
  const x = lerp(170, 560, f / 60), G = 1800, s = 1.9;
  const w = walk(f * 0.22, 0.7);
  return (
    <g>
      <Defs /><Plate dark={0.14}><SetRainStreet f={f} id="m8" rain={false} /></Plate>
      <Baker x={x} y={G} s={s} eye="down" brow={0.8} tilt={22} lean={6} legsCustom={w.legs} armB={w.armB}
        armF={[[22, -300], [40, -236]]} holdF={<Basket x={52} y={-150} s={0.6} n={4} />} />
      <Cool />
    </g>
  );
};
/** DAY 260 · coins next to the RENT notice (close). */
const M9Rent: React.FC = () => {
  const { f } = useClip();
  const push = win(f, 6, 20);
  return (
    <g>
      <Defs /><FlatPlate f={f} id="m9" />
      <KTable x={540} y={1720} w={760} h={330} />
      <RentNotice x={440} y={1290} s={1.1} r={-6} />
      <Coins x={lerp(700, 640, push)} y={1390} s={1.3} n={3} />
      <line x1={1120} y1={1300} x2={lerp(760, 700, push)} y2={1380} stroke="#121416" strokeWidth={38} strokeLinecap="round" />
      <line x1={1120} y1={1300} x2={lerp(760, 700, push)} y2={1380} stroke="#fff" strokeWidth={30} strokeLinecap="round" />
      <circle cx={lerp(760, 700, push)} cy={1380} r={22} fill="#fff" stroke="#121416" strokeWidth={7} />
    </g>
  );
};
/** DAY 261 · head in her hands at the table. */
const M10Hands: React.FC = () => {
  const { f } = useClip();
  const x = 360, G = 1720, s = 2.0, lean = 26;
  const head = toW(x, G, s, false, lean, [4, -440], 105);
  return (
    <g>
      <Defs /><FlatPlate f={f} id="m10" />
      <KChair x={x - 30} y={G} seat={105 * s} s={1} />
      <Baker x={x} y={G} s={s} legs="sit" eye="shut" brow={1} lean={lean + breathe(f, 0.6)} tilt={24}
        armF={reach(x, G, s, false, lean, [head[0] + 70, head[1] + 40], 0.9, 105)} armB={reach(x, G, s, false, lean, [head[0] + 40, head[1] + 70], 0.9, 105)} />
      <KTable x={700} y={G} w={520} h={300} />
      <RentNotice x={680} y={G - 300 - 6} s={0.45} r={-80} />
    </g>
  );
};
/** DAY 401 · asleep on the flour sacks, oven light glowing. */
const M11Asleep: React.FC = () => {
  const { f } = useClip();
  const x = 600, s = 2.0, G = 1700 + 18, lean = 18;
  const br = Math.sin(f * 0.09) * 1.5;
  return (
    <g>
      <Defs /><FlatPlate f={f} id="m11" oven={1} dark={0.22} />
      <FlourSacks x={x + 10} y={1720} s={1.2} />
      <Baker x={x} y={G - 20} s={s} legs="sit" eye="shut" lean={lean + br} tilt={30} armF={[[30, -284], [70, -230]]} armB={[[20, -288], [56, -236]]} />
      <rect width={W} height={H} fill="#0a0e14" opacity={0.12} />
    </g>
  );
};
/** DAY 512 · bandaged hand, still kneading (starts close on the hand). */
const M12Burn: React.FC = () => <Knead id="m12" brow={0.5} lean={14} wrap oven={0.6} tray />;
/** DAY 873 · the old man buys one loaf: her first regular. */
const M13Regular: React.FC = () => {
  const { f } = useClip();
  const bx = 870, ox = 330;
  const give = win(f, 8, 30);
  const bag: Pt = lp([bx - 150, GR - 330], [ox + 120, GR - 330], give);
  const smile = win(f, 30, 44);
  return (
    <g>
      <Defs /><Roadside f={f} id="m13" />
      <FoldTable x={TX} y={GR} s={TS} loaves={2} />
      <BreadSign x={430} y={GR + 6} s={0.6} r={-4} />
      <P x={ox} y={GR} s={SR} look={OLDMAN} hairD={HAIR_OLD} cap cardigan lean={8} tilt={4} eye="soft"
        armF={give > 0.85 ? reach(ox, GR, SR, false, 8, [bag[0] - 10, bag[1] - 230 * 0.6], 0.8) : reach(ox, GR, SR, false, 8, [ox + 110, GR - 380], 0.8)} armB={[[-6, -292], [-8, -220]]} />
      <Cane x={ox + 4 * SR - 70} y={GR - 238 * SR} len={238 * SR} />
      <Baker x={bx} y={GR} s={SR} flip eye={smile > 0.5 ? "soft" : "open"} tilt={lerp(6, -4, smile)} lean={2 + breathe(f, 0.4)}
        armF={give < 0.85 ? reach(bx, GR, SR, true, 2, [bag[0] + 10, bag[1] - 230 * 0.6], 0.8) : la(reach(bx, GR, SR, true, 2, [bag[0] + 10, bag[1] - 138], 0.8), REST_F, win(f, 34, 48))} />
      <BreadBag x={bag[0]} y={bag[1]} s={0.6} />
    </g>
  );
};
/** DAY 990 · a small queue at the table. */
const M14Queue: React.FC = () => {
  const { f } = useClip();
  const bx = 900;
  const hand = win(f, 10, 26) * (1 - win(f, 40, 54));
  return (
    <g>
      <Defs /><Roadside f={f} id="m14" />
      <FoldTable x={TX + 20} y={GR} s={TS} loaves={3} />
      {[0, 1, 2].map((i) => <P key={i} x={110 + i * 130} y={GR + 10} s={1.6} look={EXTRAS[i]} dim={0.92} eye={i === 0 ? "open" : "soft"} lean={breathe(f + i * 20, 0.5)} tilt={2} />)}
      <P x={430} y={GR} s={SR} look={OLDMAN} hairD={HAIR_OLD} cap cardigan lean={8} tilt={4} eye="soft" armB={[[-6, -292], [-8, -220]]} />
      <Baker x={bx} y={GR} s={SR} flip eye="soft" tilt={-2} lean={6 + breathe(f, 0.5)}
        armF={la(REST_F, reach(bx, GR, SR, true, 6, [640, GR - 340], 0.8), hand)} holdF={hand > 0.5 ? <Loaf x={-40} y={-206} s={0.55} /> : undefined} />
    </g>
  );
};
/** DAY 1,204 · the key, the FOR RENT card comes down. */
const M15Key: React.FC = () => {
  const { f } = useClip();
  const x = 840, G = 1760, s = 1.75;
  const pull = win(f, 4, 20);
  const card: Pt = lp([580, 1190], [x - 160, 1150], pull);
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetBakeryStreet f={f} id="m15" mode="empty" card={false} /></Plate>
      <ForRentCard x={card[0]} y={card[1]} s={1} r={lerp(-3, 10, pull)} />
      <Baker x={x} y={G} s={s} flip eye="open" tilt={-6} lean={2}
        armF={reach(x, G, s, true, 2, [card[0] + 100, card[1] + 10], 0.8)} armB={reach(x, G, s, true, 2, [x + 60, G - 620], 0.9)} />
      <ShopKey x={x + 66} y={G - 660} s={0.7} r={-10} />
    </g>
  );
};
/** DAY 1,230 · on the ladder, painting the awning orange. */
const M16Paint: React.FC = () => {
  const { f } = useClip();
  const p = lerp(0.35, 0.55, f / 30);
  const lx = 900, LG = 1780, ls = 1.25;
  const x = lx - 10, G = LG - 216, s = 1.55;
  const tip: Pt = [330 + 720 * p, 840 + Math.sin(f * 0.9) * 8];
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetBakeryStreet f={f} id="m16" mode="empty" card={false} painted={p} /></Plate>
      <Ladder x={lx} y={LG} s={ls} h={520} />
      <PaintCan x={lx + 120} y={LG} s={0.8} />
      <Baker x={x} y={G} s={s} flip={tip[0] < x} eye="open" tilt={-14} lean={-4}
        armF={reach(x, G, s, tip[0] < x, -4, [tip[0] + (tip[0] < x ? 40 : -40), tip[1] + 110], 0.9)} armB={REST_B} />
      <Brush x={tip[0] + (tip[0] < x ? 40 : -40)} y={tip[1] + 120} s={0.9} r={-90 + (tip[0] < x ? -18 : 18)} />
    </g>
  );
};
/** DAY 1,300 · the MY SHOP note goes up on the shop wall. */
const M17Note: React.FC = () => {
  const { f } = useClip();
  const x = 820, G = 1760, s = 1.9, lean = 2;
  const put = win(f, 6, 26), back = win(f, 34, 52);
  const note: Pt = lp([x + 90, 1200], [1010, 1010], put);
  const bx = lerp(x, x - 90, back);
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetShopInside f={f} id="m17" done note={false} /></Plate>
      <MyShopNote x={note[0]} y={note[1]} s={0.85} r={lerp(-10, 4, put)} />
      <Baker x={bx} y={G} s={s} eye={back > 0.5 ? "soft" : "open"} tilt={lerp(-6, -2, back)} lean={lean + breathe(f, 0.4)}
        armF={la(reach(bx, G, s, false, lean, [note[0] - 30, note[1] + 20], 0.8), REST_F, back)} armB={REST_B} />
    </g>
  );
};
/** Flashes (one beat each): hands kneading · oven door · a coin · the note. */
const FlashHands: React.FC = () => { const { f } = useClip(); const a = kneadArms(f * 2, 14); return (<g><Defs /><FlatPlate f={f} id="x1" /><DoughBoard x={DOUGH[0]} y={DOUGH[1]} s={0.72} knead={a.k} /><Baker x={BX} y={GF} s={SF} eye="down" lean={14 + a.k * 3} tilt={16} armF={a.F} armB={a.B} /></g>); };
const FlashOven: React.FC = () => { const { f } = useClip(); return (<g><Defs /><FlatPlate f={f} id="x2" oven={1} dark={0.1} /><Tray x={620} y={1530} s={0.6} n={3} /></g>); };
const FlashCoin: React.FC = () => { const { f } = useClip(); return (<g><rect width={W} height={H} fill="#1e2226" /><g transform={`translate(540 980) scale(${0.55 + 0.45 * Math.abs(Math.cos(f * 0.18))} 1)`}><Coin s={2.2} /></g></g>); };
const FlashNote: React.FC = () => <g><rect width={W} height={H} fill="#3a3532" /><MyShopNote x={540} y={980} s={3} r={-4} /></g>;

/* =========================================================================================
   END · back to now: the same line, she hands bread to the passer-by, he takes a bite
   ========================================================================================= */
const End: React.FC = () => {
  const { f } = useClip();
  const bx = 930, G = 1730, s = 1.6;
  const give = win(f, 4, 24), bite = win(f, 40, 52);
  const px = 640, PG = 1800, ps = 1.75;
  const loaf: Pt = give < 1 ? lp([bx - 130, G - 360], [px + 90, PG - 380], give) : lp([px + 90, PG - 380], [px + 70, PG - 700], win(f, 30, 42));
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetBakeryStreet f={f} id="e1" mode="now" /></Plate>
      {[250, 380].map((x, i) => <P key={i} x={x} y={GQ + 40} s={1.35} look={EXTRAS[i]} dim={0.92} eye="open" lean={breathe(f + i * 30, 0.6)} />)}
      <P x={120} y={GQ + 60} s={1.4} look={PASS_A} dim={0.95} eye="soft" />
      <Baker x={bx} y={G} s={s} flip eye="soft" tilt={-4} lean={4 + breathe(f, 0.4)}
        armF={give < 1 ? reach(bx, G, s, true, 4, [loaf[0] + 20, loaf[1]], 0.8) : la(reach(bx, G, s, true, 4, [px + 110, PG - 380], 0.8), REST_F, win(f, 26, 40))} />
      <P x={px} y={PG} s={ps} look={PASS_B} eye={bite > 0.4 ? "shut" : "soft"} tilt={lerp(0, -8, bite)}
        armF={give < 1 ? reach(px, PG, ps, false, 0, [loaf[0] - 10, loaf[1]], 0.8) : reach(px, PG, ps, false, 0, [loaf[0] - 10, loaf[1]], 0.9)} />
      <Loaf x={loaf[0]} y={loaf[1] + 20} s={0.7} r={give >= 1 ? -30 * win(f, 30, 42) : -4} bite={bite} />
      <Motes seed={33} o={0.12} />
    </g>
  );
};

/* ---------- timeline ---------- */
type Key = [number, number, number, number];
type Shot = { el: React.FC; b0: number; b1: number; cam: Key[]; day: string; label: string; tr?: "cut" | "flash"; caption?: number; count?: [number, number] };
const OPEN_END = -1;   // marker
export const DAY03: Shot[] = [
  { el: Open, b0: OPEN_END, b1: 0, cam: [[0, 540, 1060, 1.0], [60, 520, 1120, 1.06], [170, 520, 1180, 1.14], [215, 600, 1170, 1.5], [262, 600, 1170, 2.25], [300, 600, 1170, 2.3]], day: "", label: "OPEN · the line" },
  { el: M1Alarm, b0: 0, b1: 4, cam: [[0, 400, 1380, 1.55], [60, 410, 1370, 1.45]], day: "DAY 1", label: "4:00 alarm", tr: "flash" },
  { el: M2Knead, b0: 4, b1: 8, cam: [[0, 640, 1180, 1.45], [60, 620, 1180, 1.55]], day: "DAY 1", label: "kneading · the note" },
  { el: M3Loaves, b0: 8, b1: 12, cam: [[0, 520, 1230, 1.38], [60, 520, 1225, 1.42]], day: "DAY 9", label: "first loaves" },
  { el: M4Table, b0: 12, b1: 16, cam: [[0, 600, 1340, 1.25], [60, 620, 1340, 1.3]], day: "DAY 15", label: "roadside · nobody stops" },
  { el: M5Burnt, b0: 16, b1: 18, cam: [[0, 380, 1210, 1.45], [30, 380, 1210, 1.5]], day: "DAY 37", label: "burnt tray" },
  { el: M6Again, b0: 18, b1: 20, cam: [[0, 560, 1170, 1.75], [30, 560, 1170, 1.82]], day: "DAY 38", label: "again · flour puff" },
  { el: M7Rain, b0: 20, b1: 24, cam: [[0, 640, 1320, 1.35], [60, 660, 1320, 1.42]], day: "DAY 112", label: "rain · packing up" },
  { el: M8Home, b0: 24, b1: 28, cam: [[0, 360, 1340, 1.4], [60, 480, 1340, 1.4]], day: "DAY 180", label: "walk home, unsold" },
  { el: M9Rent, b0: 28, b1: 30, cam: [[0, 540, 1330, 2.2], [30, 540, 1330, 2.35]], day: "DAY 260", label: "RENT DUE" },
  { el: M10Hands, b0: 30, b1: 32, cam: [[0, 420, 1260, 1.9], [30, 420, 1260, 2.0]], day: "DAY 261", label: "head in hands" },
  { el: M11Asleep, b0: 32, b1: 36, cam: [[0, 600, 1360, 1.6], [60, 600, 1340, 1.75]], day: "DAY 401", label: "asleep on flour" },
  { el: M12Burn, b0: 36, b1: 40, cam: [[0, 610, 1190, 3.0], [26, 600, 1190, 2.6], [60, 600, 1200, 1.6]], day: "DAY 512", label: "bandaged · still kneading" },
  { el: M13Regular, b0: 40, b1: 44, cam: [[0, 600, 1320, 1.3], [60, 600, 1320, 1.34]], day: "DAY 873", label: "first regular" },
  { el: M14Queue, b0: 44, b1: 48, cam: [[0, 520, 1320, 1.2], [60, 540, 1320, 1.24]], day: "DAY 990", label: "a small queue" },
  { el: M15Key, b0: 48, b1: 50, cam: [[0, 640, 1150, 1.5], [30, 640, 1150, 1.6]], day: "DAY 1,204", label: "FOR RENT comes down" },
  { el: M16Paint, b0: 50, b1: 52, cam: [[0, 700, 1120, 1.4], [30, 700, 1120, 1.46]], day: "DAY 1,230", label: "painting it orange" },
  { el: M17Note, b0: 52, b1: 56, cam: [[0, 860, 1250, 1.45], [60, 820, 1260, 1.4]], day: "DAY 1,300", label: "MY SHOP on the wall" },
  { el: FlashHands, b0: 56, b1: 57, cam: [[0, 560, 1220, 3.0], [15, 560, 1220, 3.2]], day: "", label: "flash · hands", count: [1301, 1340] },
  { el: FlashOven, b0: 57, b1: 58, cam: [[0, 620, 1475, 3.0], [15, 620, 1475, 3.2]], day: "", label: "flash · oven", count: [1341, 1390] },
  { el: FlashCoin, b0: 58, b1: 59, cam: [[0, 540, 980, 1.0], [15, 540, 980, 1.05]], day: "", label: "flash · coin", count: [1391, 1440] },
  { el: FlashNote, b0: 59, b1: 60, cam: [[0, 540, 980, 1.0], [15, 540, 980, 1.05]], day: "", label: "flash · the note", count: [1441, 1459] },
  { el: End, b0: 60, b1: 66, cam: [[0, 700, 1320, 1.6], [50, 700, 1320, 1.66], [89, 700, 1320, 1.7]], day: "DAY 1,460", label: "NOW · the bite" },
];
const startF = (S: Shot) => (S.b0 === OPEN_END ? 0 : beatF(S.b0));
export const d3Dur = (i: number) => beatF(DAY03[i].b1) - startF(DAY03[i]);
export const D3_TOTAL = beatF(66);
const camAt = (i: number, f: number): [number, number, number] => {
  const K = DAY03[i].cam;
  let k = 0;
  while (k < K.length - 1 && f > K[k + 1][0]) k++;
  const A = K[k], B = K[Math.min(k + 1, K.length - 1)];
  const t = B[0] === A[0] ? 1 : ease(clamp01((f - A[0]) / (B[0] - A[0])));
  const punch = i > 0 ? 1 + 0.05 * (1 - win(f, 0, 7)) : 1;          // small punch-in on every beat cut
  const z = lerp(A[3], B[3], t) * punch;
  const hw = W / (2 * z), hh = H / (2 * z);
  const x = Math.min(W - hw, Math.max(hw, lerp(A[1], B[1], t)));
  const y = Math.min(H - hh, Math.max(hh, lerp(A[2], B[2], t)));
  return [x, y, z];
};
const camT = (i: number, f: number) => { const [x, y, z] = camAt(i, f); return `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-x} ${-y})`; };
const fmt = (n: number) => n.toLocaleString("en-US");
/** Caption + day counter, screen-fixed. */
const Overlay: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const S = DAY03[i];
  if (i === 0) return <OvernightCaption o={win(f, 222, 246)} />;
  const day = S.count ? `DAY ${fmt(Math.round(lerp(S.count[0], S.count[1], clamp01(f / d3Dur(i)))))}` : S.day;
  const pop = 1 + 0.08 * (1 - win(f, 0, 6));
  return <g transform={`translate(540 272) scale(${pop}) translate(-540 -272)`}><OvernightCaption day={day} /></g>;
};
const Framed: React.FC<{ i: number; f: number; still?: boolean }> = ({ i, f, still = false }) => {
  const S = DAY03[i];
  return (
    <ClipCtx.Provider value={{ f, d: d3Dur(i), still }}>
      <g transform={camT(i, f)}><S.el /></g><Overlay i={i} f={f} />
    </ClipCtx.Provider>
  );
};
export type Day03VideoProps = { audio?: string };
export const Day03Video: React.FC<Day03VideoProps> = ({ audio }) => {
  const frame = useCurrentFrame();
  let i = 0;
  while (i < DAY03.length - 1 && frame >= beatF(DAY03[i].b1)) i++;
  const f = frame - startF(DAY03[i]), S = DAY03[i];
  const fade = win(frame, D3_TOTAL - 20, D3_TOTAL - 1);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Framed i={i} f={f} />
        {S.tr === "flash" && <rect width={W} height={H} fill="#fff" opacity={1 - win(f, 0, 12)} />}
        {i === 0 && <rect width={W} height={H} fill="#fff" opacity={win(f, 268, 275) * 0.9} />}
        <rect width={W} height={H} fill="#000" opacity={fade} />
      </svg>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
export type Day03ShotProps = { shot: number; frame?: number };
export const Day03Shot: React.FC<Day03ShotProps> = ({ shot, frame }) => {
  const i = Math.max(0, Math.min(DAY03.length - 1, shot - 1));
  const f = frame ?? Math.round(d3Dur(i) * 0.6);
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><Framed i={i} f={f} still /></svg></AbsoluteFill>;
};
export const D3BW = 2040, D3BH = 2540;
const BOARD_F = [200, 40, 30, 40, 40, 16, 18, 40, 40, 20, 20, 40, 50, 40, 40, 20, 20, 40, 8, 8, 4, 8, 60];
export const Day03Board: React.FC = () => {
  const cw = 300, ch = 533, g = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D3BW} ${D3BH}`} width="100%" height="100%">
        <text x={g} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 3 · OVERNIGHT · 23 shots on the beat · stills as framed in the video</text>
        {DAY03.map((S, i) => {
          const x = g + (i % 6) * (cw + 30), y = 80 + Math.floor(i / 6) * (ch + 80);
          const t0 = startF(S) / 30;
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><Framed i={i} f={BOARD_F[i]} still /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 30} fontFamily={BOLD} fontWeight={800} fontSize={20} fill="#ccc">{i + 1} · {t0.toFixed(1)}s · {S.label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
