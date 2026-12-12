// Day 3 ("OVERNIGHT") props, drawn alone first (sets -> items -> placement). Origins are noted per item.
// Accent: ORANGE only on the awning, the MY SHOP note and the orange paint. Bread is a muted warm tan.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, MONO } from "./kit";
import { AlarmClock, INKC, ink } from "./day01-sets";
import { MyShopNote, ORANGE, ORANGE2, ORANGE_D } from "./day03-sets";

const PAPER = "#f4f1ea", BREAD = "#c79a62", CRUST = "#8a6438", BURNT = "#2b2420", WOOD = "#8a6a4a", WOOD_D = "#6a5038";

/** One loaf. Origin = bottom-centre. burnt 0..1, bite 0..1 (a bite out of the right end). */
export const Loaf: React.FC<{ x?: number; y?: number; s?: number; r?: number; burnt?: number; bite?: number }> = ({ x = 0, y = 0, s = 1, r = 0, burnt = 0, bite = 0 }) => {
  const c = burnt > 0.5 ? BURNT : BREAD;
  const id = React.useId().replace(/:/g, "");
  const br = 20 * bite, LOAF = "M-44,0 C-48,-40 48,-40 44,0 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {bite > 0 && <defs>
        <mask id={`bm${id}`}><rect x={-80} y={-80} width={160} height={120} fill="#fff" /><circle cx={46} cy={-14} r={br} fill="#000" /></mask>
        <clipPath id={`bc${id}`}><path d={LOAF} /></clipPath>
      </defs>}
      <g mask={bite > 0 ? `url(#bm${id})` : undefined}>
        <path d={LOAF} fill={c} {...ink(3)} />
        {bite > 0 && <circle cx={46} cy={-14} r={br + 7} fill="#f3e6cc" clipPath={`url(#bc${id})`} />}
        {burnt <= 0.5 && <path d="M-22,-22 l8,10 M-2,-26 l8,10 M18,-22 l7,9" stroke={CRUST} strokeWidth={4} strokeLinecap="round" />}
      </g>
    </g>
  );
};
/** Wooden board with a lump of dough. Origin = bottom-centre (sits on the counter). knead 0..1 squashes the dough. */
export const DoughBoard: React.FC<{ x?: number; y?: number; s?: number; knead?: number }> = ({ x = 0, y = 0, s = 1, knead = 0 }) => {
  const sx = 1 + knead * 0.35, sy = 1 - knead * 0.35;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-150} y={-20} width={300} height={20} rx={6} fill={WOOD} {...ink(4)} />
      <g transform={`translate(0 -20) scale(${sx} ${sy})`}><path d="M-70,0 C-80,-60 80,-60 70,0 Z" fill="#efe6d4" {...ink(4)} /><path d="M-30,-30 q14,-8 26,0" stroke="#d8ccb4" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
      {[[-110, -26], [96, -24], [120, -30]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill="#fff" opacity={0.7} />)}
    </g>
  );
};
/** Baking tray with loaves. Origin = bottom-centre. burnt 0..1 (black loaves + smoke). */
export const Tray: React.FC<{ x?: number; y?: number; s?: number; r?: number; burnt?: number; n?: number; f?: number }> = ({ x = 0, y = 0, s = 1, r = 0, burnt = 0, n = 3, f = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-14} width={300} height={14} rx={4} fill="#9aa0a6" {...ink(4)} />
    {Array.from({ length: n }).map((_, i) => <Loaf key={i} x={-100 + i * (200 / Math.max(1, n - 1))} y={-14} s={0.85} burnt={burnt} />)}
    {burnt > 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M${-80 + i * 80},-50 q-16,-30 0,-60 q16,-30 0,-60`} fill="none" stroke="#9aa0a6" strokeWidth={6} strokeLinecap="round" opacity={0.5 - ((f * 0.03 + i * 0.3) % 1) * 0.4} transform={`translate(0 ${-((f * 1.2 + i * 20) % 40)})`} />)}
  </g>
);
/** Kitchen pedal bin. Origin = bottom-centre. open 0..1 tips the lid back. */
export const Bin: React.FC<{ x?: number; y?: number; s?: number; open?: number }> = ({ x = 0, y = 0, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70,-220 L70,-220 L60,0 L-60,0 Z" fill="#5c6268" {...ink(5)} />
    <line x1={-40} y1={-190} x2={-34} y2={-20} stroke="#4a5057" strokeWidth={5} /><line x1={40} y1={-190} x2={34} y2={-20} stroke="#4a5057" strokeWidth={5} />
    <rect x={-30} y={-10} width={60} height={12} rx={4} fill="#3a3f45" {...ink(3)} />
    <g transform={`translate(70 -224) rotate(${-open * 100})`}><path d="M-146,0 Q-73,-30 0,0 Z" fill="#6b7178" {...ink(4)} /></g>
  </g>
);
/** Puff of flour. Origin = centre. t 0..1 grows and fades. */
export const FlourPuff: React.FC<{ x?: number; y?: number; s?: number; t?: number }> = ({ x = 0, y = 0, s = 1, t = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.5 + t)})`} opacity={1 - t * 0.85}>
    {[[0, 0, 60], [-60, 10, 42], [58, 14, 46], [-24, -44, 40], [34, -40, 36], [-80, -30, 24], [84, -26, 26]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#f4f1ea" opacity={0.85} />)}
    {Array.from({ length: 10 }).map((_, i) => <circle key={`d${i}`} cx={Math.cos(i * 0.63) * 110} cy={Math.sin(i * 0.63) * 70} r={4} fill="#fff" opacity={0.8} />)}
  </g>
);
/** Folding table. Origin = bottom-centre; tabletop at y = -h. cloth 0..1 = how much bread is under the cloth. */
export const FoldTable: React.FC<{ x?: number; y?: number; s?: number; w?: number; h?: number; cloth?: number; loaves?: number }> = ({ x = 0, y = 0, s = 1, w = 380, h = 200, cloth = 1, loaves = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M${-w / 2 + 30},${-h + 18} L${w / 2 - 40},0 M${w / 2 - 30},${-h + 18} L${-w / 2 + 40},0`} stroke="#3a3f45" strokeWidth={10} strokeLinecap="round" />
    <rect x={-w / 2} y={-h} width={w} height={20} rx={4} fill="#c9cdd1" {...ink(4)} />
    {cloth > 0 && <path d={`M${-w / 2 + 30},${-h} C${-w / 2 + 40},${-h - 70 * cloth} ${w / 2 - 140},${-h - 80 * cloth} ${w / 2 - 110},${-h} Z`} fill="#e8e4da" {...ink(4)} />}
    {cloth > 0 && <path d={`M${-w / 2 + 70},${-h - 20} l20,0 M${-w / 2 + 120},${-h - 34} l20,0`} stroke="#b9b4a8" strokeWidth={3} />}
    {Array.from({ length: loaves }).map((_, i) => <Loaf key={i} x={w / 2 - 80 - i * 30} y={-h} s={0.55} r={i * 6 - 6} />)}
  </g>
);
/** Cardboard sign. Origin = bottom-centre. soaked 0..1 darkens, sags and drips. */
export const BreadSign: React.FC<{ x?: number; y?: number; s?: number; r?: number; soaked?: number; f?: number }> = ({ x = 0, y = 0, s = 1, r = 0, soaked = 0, f = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M-100,0 L-100,-140 L100,-140 L100,0 Q0,${-14 * soaked} -100,0 Z`} fill={soaked > 0.5 ? "#8a7458" : "#b89c74"} {...ink(4)} />
    <text x={0} y={-92} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={30} fill={INKC} opacity={1 - soaked * 0.35} transform={`skewY(${soaked * 4})`}>FRESH</text>
    <text x={0} y={-48} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={30} fill={INKC} opacity={1 - soaked * 0.35} transform={`skewY(${soaked * 4})`}>BREAD</text>
    {soaked > 0 && [-60, -10, 50].map((a, i) => <path key={i} d={`M${a},-40 l0,${18 + ((f + i * 7) % 20)}`} stroke={INKC} strokeWidth={4} strokeLinecap="round" opacity={0.45 * soaked} />)}
  </g>
);
/** Wicker basket of loaves. Origin = bottom-centre; handle top at about -190. */
export const Basket: React.FC<{ x?: number; y?: number; s?: number; r?: number; n?: number }> = ({ x = 0, y = 0, s = 1, r = 0, n = 4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80,-90 Q0,-260 80,-90" fill="none" stroke={WOOD_D} strokeWidth={12} strokeLinecap="round" />
    {Array.from({ length: n }).map((_, i) => <Loaf key={i} x={-48 + i * (96 / Math.max(1, n - 1))} y={-84} s={0.6} r={i * 12 - 18} />)}
    <path d="M-96,-90 L96,-90 L76,0 L-76,0 Z" fill="#a8845a" {...ink(4)} />
    {[-60, -24, 12, 48].map((a, i) => <line key={i} x1={a} y1={-88} x2={a + 6} y2={-4} stroke={WOOD_D} strokeWidth={4} />)}
    {[-62, -32].map((b, i) => <line key={`h${i}`} x1={-90} y1={b} x2={90} y2={b} stroke={WOOD_D} strokeWidth={4} />)}
  </g>
);
/** RENT DUE notice. Origin = centre. */
export const RentNotice: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={240} fill={PAPER} {...ink(4)} />
    <text x={0} y={-74} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#b8423a">RENT</text>
    <text x={0} y={-38} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#b8423a">DUE</text>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-64} y={-6 + i * 26} width={i === 3 ? 70 : 128} height={10} rx={4} fill="#c9c4b8" />)}
  </g>
);
/** A few coins. Origin = bottom-centre (on the table). */
export const Coins: React.FC<{ x?: number; y?: number; s?: number; n?: number }> = ({ x = 0, y = 0, s = 1, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => { const cx = (i % 3) * 34 - 34 + (i > 2 ? 17 : 0), cy = i > 2 ? -10 : 0; return <ellipse key={i} cx={cx} cy={cy - 6} rx={18} ry={7} fill="#b9bec4" {...ink(3)} />; })}
  </g>
);
/** One coin, face on (for the beat flash). Origin = centre. */
export const Coin: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#b9bec4" {...ink(5)} /><circle r={54} fill="none" stroke="#8c939a" strokeWidth={4} />
    <text x={0} y={18} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={54} fill="#6b7178">1</text>
  </g>
);
/** Stack of flour sacks she falls asleep on. Origin = bottom-centre; seat top at about -190. */
export const FlourSacks: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-80, 0], [80, 0], [0, -100]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}>
      <path d="M-90,0 C-100,-40 -96,-90 -80,-104 L80,-104 C96,-90 100,-40 90,0 Z" fill="#d8cfbd" {...ink(4)} />
      <text x={0} y={-42} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#8a8070">FLOUR</text>
    </g>)}
  </g>
);
/** Bandaged hand (insert / close-up). Origin = centre. */
export const WrappedHand: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-24} width={70} height={48} fill="#fff" {...ink(4)} />
    <circle cx={10} cy={0} r={44} fill="#fff" {...ink(4)} />
    <defs><clipPath id="d3hand"><circle cx={10} cy={0} r={42} /></clipPath></defs>
    <g clipPath="url(#d3hand)">{[-14, 6, 26].map((a, i) => <path key={i} d={`M${a - 20},-50 L${a + 16},50`} stroke="#d5d9dd" strokeWidth={12} />)}</g>
    <path d="M-28,-38 C-8,-50 24,-48 40,-30 M-28,38 C-8,50 24,48 40,30" fill="none" {...ink(3)} />
    <circle cx={22} cy={-10} r={6} fill="#d9a49a" opacity={0.7} />
  </g>
);
/** Paper bread bag with a baguette sticking out. Origin = bottom-centre. */
export const BreadBag: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-10,-130 C-14,-200 30,-210 34,-140" fill={BREAD} {...ink(3)} />
    <path d="M-50,0 L-56,-130 L56,-130 L50,0 Z" fill="#cfb48c" {...ink(4)} />
    <path d="M-56,-130 L-40,-118 L-24,-130 L-8,-118 L8,-130 L24,-118 L40,-130 L56,-118" fill="none" stroke="#a88e68" strokeWidth={3} />
  </g>
);
/** Shop key with a tag. Origin = centre of the ring. */
export const ShopKey: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={26} fill="none" stroke="#c9cdd1" strokeWidth={8} />
    <circle cx={0} cy={50} r={22} fill="#c9cdd1" {...ink(3)} /><circle cx={0} cy={50} r={8} fill="#2a2e33" />
    <rect x={-6} y={70} width={12} height={90} fill="#c9cdd1" {...ink(3)} />
    <path d="M6,124 l16,0 l0,10 l-8,0 l0,10 l8,0 l0,10 l-16,0" fill="#c9cdd1" {...ink(3)} />
    <g transform="translate(-60 -10) rotate(-12)"><rect x={-40} y={-22} width={80} height={44} rx={8} fill={PAPER} {...ink(3)} /><text x={0} y={9} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill={INKC}>SHOP</text></g>
  </g>
);
/** FOR RENT card she takes off the window. Origin = centre. */
export const ForRentCard: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-60} width={240} height={120} fill="#e8ecf0" {...ink(4)} />
    <text x={0} y={-8} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={40} fill={INKC}>FOR</text>
    <text x={0} y={36} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={40} fill={INKC}>RENT</text>
  </g>
);
/** A-frame ladder. Origin = bottom-centre; top step at -h. */
export const Ladder: React.FC<{ x?: number; y?: number; s?: number; h?: number }> = ({ x = 0, y = 0, s = 1, h = 520 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-90,0 L-20,${-h} M90,0 L20,${-h}`} stroke="#9aa0a6" strokeWidth={14} strokeLinecap="round" />
    {Array.from({ length: 5 }).map((_, i) => { const k = (i + 1) / 6, yy = -h * k, half = 90 - 70 * k; return <line key={i} x1={-half} y1={yy} x2={half} y2={yy} stroke="#9aa0a6" strokeWidth={10} strokeLinecap="round" />; })}
    <rect x={-34} y={-h - 16} width={68} height={20} rx={4} fill="#7a8086" {...ink(3)} />
  </g>
);
/** Tin of orange paint. Origin = bottom-centre. */
export const PaintCan: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50,-120 Q0,-190 50,-120" fill="none" stroke="#5c6268" strokeWidth={5} />
    <rect x={-56} y={-120} width={112} height={120} rx={8} fill="#9aa0a6" {...ink(4)} />
    <ellipse cx={0} cy={-120} rx={56} ry={14} fill={ORANGE} {...ink(3)} />
    <path d="M-40,-112 l0,40 q6,10 12,0 l0,-30" fill={ORANGE} />
    <rect x={-40} y={-70} width={80} height={40} rx={4} fill={PAPER} />
  </g>
);
/** Paint brush with orange on the tip. Origin = handle end; points right. */
export const Brush: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={0} y={-9} width={90} height={18} rx={8} fill={WOOD} {...ink(3)} />
    <rect x={88} y={-16} width={24} height={32} fill="#c9cdd1" {...ink(3)} />
    <path d="M112,-16 L150,-14 L156,0 L150,14 L112,16 Z" fill={ORANGE} {...ink(3)} />
  </g>
);
/** On-screen caption: OVERNIGHT (top centre) + the day counter tag. Screen-fixed, 1080 wide. */
export const OvernightCaption: React.FC<{ day?: string; o?: number; big?: boolean }> = ({ day, o = 1, big = false }) => (
  <g opacity={o}>
    <text x={540} y={210} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={big ? 92 : 64} letterSpacing={big ? 18 : 14} fill="#f2f2f2" stroke="#000" strokeOpacity={0.35} strokeWidth={6} {...{ paintOrder: "stroke" }}>OVERNIGHT</text>
    {day && <g><rect x={540 - 120} y={240} width={240} height={64} rx={32} fill="#111418" opacity={0.82} stroke="#f2f2f2" strokeWidth={3} /><text x={540} y={284} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#f2f2f2">{day}</text></g>}
  </g>
);

/* ---------- board ---------- */
export const D3IB_W = 2040, D3IB_H = 1340;
export const Day03ItemsBoard: React.FC = () => {
  const cell = (x: number, y: number, label: string, el: React.ReactNode, w = 300, h = 320) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#2a2e33" />
      <g transform={`translate(${x + w / 2} ${y + h - 50})`}>{el}</g>
      <text x={x + w / 2} y={y + h + 34} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{label}</text>
    </g>
  );
  const C = (i: number) => 30 + i * 335;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D3IB_W} ${D3IB_H}`} width="100%" height="100%">
        <text x={30} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 3 · OVERNIGHT · Step 2 · individual items (drawn alone, before placing)</text>
        {cell(C(0), 90, "alarm 4:00 · dough board", <g><AlarmClock x={0} y={-150} s={1.1} t="4:00" /><DoughBoard y={0} s={0.85} knead={0.4} /></g>)}
        {cell(C(1), 90, "tray · good / burnt", <g><Tray y={-170} s={0.8} /><Tray y={0} s={0.8} burnt={1} f={10} /></g>)}
        {cell(C(2), 90, "bin (lid open) · flour puff", <g><Bin x={-70} s={0.9} open={1} /><FlourPuff x={80} y={-120} s={0.7} t={0.3} /></g>)}
        {cell(C(3), 90, "folding table · cloth", <FoldTable s={0.72} />)}
        {cell(C(4), 90, "sign · dry / soaked", <g><BreadSign x={-70} s={0.62} /><BreadSign x={72} s={0.62} soaked={1} r={4} f={5} /></g>)}
        {cell(C(5), 90, "basket of unsold bread", <Basket s={0.95} />, 290)}
        {cell(C(0), 500, "RENT DUE · coins", <g><RentNotice x={-40} y={-130} s={0.9} r={-5} /><Coins x={80} y={-10} s={1.1} n={4} /></g>)}
        {cell(C(1), 500, "flour sacks (she sleeps here)", <FlourSacks s={0.85} />)}
        {cell(C(2), 500, "bandaged hand · bread bag", <g><WrappedHand x={-40} y={-170} s={0.8} /><BreadBag x={60} y={0} s={0.8} r={4} /></g>)}
        {cell(C(3), 500, "shop key · FOR RENT card", <g><ShopKey x={80} y={-200} s={0.8} r={20} /><ForRentCard x={-40} y={-50} s={0.8} r={-6} /></g>)}
        {cell(C(4), 500, "ladder · orange paint · brush", <g><Ladder x={-60} s={0.48} /><PaintCan x={80} s={0.75} /><Brush x={30} y={-200} s={0.8} r={-20} /></g>)}
        {cell(C(5), 500, "loaf · bitten · coin · note", <g><Loaf x={-90} y={-170} s={1.1} /><Loaf x={60} y={-170} s={1.1} bite={1} /><Coin x={-70} y={-60} s={0.6} /><MyShopNote x={70} y={-60} s={0.9} /></g>, 290)}
        {cell(C(0), 910, "on-screen caption + day counter (screen-fixed)", <g transform="translate(-459 -290) scale(0.85)"><rect x={0} y={130} width={1080} height={200} fill="#3a3f45" /><OvernightCaption day="DAY 1,460" /></g>, 1000, 330)}
        {cell(C(3), 910, "colour key: orange = the dream (only)", <g>{[ORANGE, ORANGE2, ORANGE_D].map((c, i) => <rect key={i} x={-320 + i * 120} y={-200} width={100} height={100} rx={10} fill={c} {...ink(3)} />)}{["#e8e4da", "#9aa0a6", "#5c6268", "#2a2e33"].map((c, i) => <rect key={`g${i}`} x={60 + i * 70} y={-200} width={60} height={100} rx={8} fill={c} {...ink(2)} />)}<text x={0} y={-50} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#aaa">everything else stays gray</text></g>, 670, 330)}
      </svg>
    </AbsoluteFill>
  );
};
