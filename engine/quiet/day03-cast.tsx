// Day 3 ("OVERNIGHT") cast on Day 1's Stick figure.
// The baker = white hero (hair tied back in a bun, work apron). Everyone else is gray:
// two passers-by (the hook), the old man (her first regular), queue extras.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Look } from "./people";
import { Stick } from "./day01-cast";
import { Loaf, BreadBag } from "./day03-props";

export const BAKER: Look = { skin: "#ffffff", hair: "#8c939a", style: "short", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" };
export const PASS_A: Look = { skin: "#b8bdc2", hair: "#3a3f45", style: "short", top: "#6b7178", bottom: "#4a4f55", shoe: "#8d939a" };
export const PASS_B: Look = { skin: "#a9aeb3", hair: "#5c6268", style: "messy", top: "#4f565d", bottom: "#3a3f45", shoe: "#7a8086" };
export const OLDMAN: Look = { skin: "#a9aeb3", hair: "#d4d8dc", style: "grey", top: "#5d6670", bottom: "#454a52", shoe: "#6b7178" };
export const EXTRAS: Look[] = [
  { skin: "#9aa0a6", hair: "#4a4f55", style: "short", top: "#5c6268", bottom: "#3f454b", shoe: "#6b7178" },
  { skin: "#a3a9ae", hair: "#6b7178", style: "messy", top: "#6b7178", bottom: "#4a4f55", shoe: "#7a8086" },
  { skin: "#8f969c", hair: "#3a3f45", style: "short", top: "#4a5057", bottom: "#33383d", shoe: "#5c6268" },
];
/** Head = circle (4,-440) r46, facing right. Swept back from the forehead into the bun; nothing over the eyes. */
/** Old man under a cap: only grey hair at the back of the head. */
export const HAIR_OLD = "M-44,-424 C-50,-444 -46,-458 -38,-464 L-26,-452 C-32,-442 -34,-430 -34,-418 Z";
export const HAIR_BAKER = "M-40,-418 C-52,-462 -24,-494 12,-493 C34,-492 48,-482 48,-472 C34,-478 16,-478 2,-472 C-14,-464 -26,-448 -32,-420 Z";
/** Walking cane. Origin = the hand; reaches the ground at +len. */
export const Cane: React.FC<{ x: number; y: number; len?: number }> = ({ x, y, len = 200 }) => (
  <g><path d={`M${x - 14},${y - 6} Q${x - 14},${y - 22} ${x},${y - 20} Q${x + 8},${y - 18} ${x + 6},${y}`} fill="none" stroke="#121416" strokeWidth={11} strokeLinecap="round" />
    <path d={`M${x - 14},${y - 6} Q${x - 14},${y - 22} ${x},${y - 20} Q${x + 8},${y - 18} ${x + 6},${y}`} fill="none" stroke="#7a6048" strokeWidth={6} strokeLinecap="round" />
    <line x1={x + 6} y1={y} x2={x + 10} y2={y + len} stroke="#121416" strokeWidth={11} strokeLinecap="round" /><line x1={x + 6} y1={y} x2={x + 10} y2={y + len} stroke="#7a6048" strokeWidth={6} strokeLinecap="round" /></g>
);
const Baker: React.FC<Omit<React.ComponentProps<typeof Stick>, "look">> = (p) => <Stick look={BAKER} hairD={HAIR_BAKER} bun apron {...p} />;
export { Baker };

export const D3CS_W = 2420, D3CS_H = 980;
export const Day03CastSheet: React.FC = () => {
  const cell = (i: number, label: string, el: React.ReactNode, sub?: string, w = 1) => (
    <g key={i}>
      <rect x={30 + i * 340} y={90} width={310 * w + (w - 1) * 30} height={700} rx={16} fill="#2a2e33" />
      <g transform={`translate(${30 + i * 340 + (310 * w + (w - 1) * 30) / 2} 740)`}>{el}</g>
      <text x={30 + i * 340 + (310 * w + (w - 1) * 30) / 2} y={834} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ddd">{label}</text>
      {sub && <text x={30 + i * 340 + (310 * w + (w - 1) * 30) / 2} y={866} textAnchor="middle" fontFamily={BOLD} fontWeight={600} fontSize={19} fill="#999">{sub}</text>}
    </g>
  );
  const face = (x: number, y: number, el: React.ReactNode, label: string) => (
    <g>
      <svg x={x} y={y} width={260} height={260} viewBox="-80 -530 160 160"><rect x={-80} y={-530} width={160} height={160} fill="#3a3f45" />{el}</svg>
      <rect x={x} y={y} width={260} height={260} fill="none" stroke="#666" strokeWidth={2} />
      <text x={x + 130} y={y + 292} textAnchor="middle" fontFamily={BOLD} fontWeight={700} fontSize={19} fill="#bbb">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D3CS_W} ${D3CS_H}`} width="100%" height="100%">
        <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 3 · OVERNIGHT · cast · the baker = white hero, everyone else gray</text>
        {cell(0, "The baker · now", <Baker x={-20} y={0} s={1.15} eye="soft" armF={[[30, -300], [66, -250]]} holdF={<Loaf x={70} y={-236} s={0.7} r={-8} />} />, "bun · apron · day 1,460")}
        {cell(1, "The baker · tired", <Baker x={-20} y={0} s={1.15} eye="down" brow={0.9} tilt={14} lean={6} armF={[[14, -292], [20, -214]]} />, "days 37 – 590")}
        {cell(2, "Bandaged hand", <Baker x={-20} y={0} s={1.15} eye="open" brow={0.5} wrap armF={[[40, -300], [84, -330]]} />, "day 512 · burnt on a tray")}
        {cell(3, "Passer-by 1", <Stick x={-10} y={0} s={1.15} look={PASS_A} eye="open" armF={[[36, -300], [80, -340]]} />, "\"LOOK AT THAT LINE.\"")}
        {cell(4, "Passer-by 2", <Stick x={-10} y={0} s={1.15} look={PASS_B} eye="soft" armF={[[10, -292], [14, -214]]} />, "\"OVERNIGHT SUCCESS, HUH?\"")}
        {cell(5, "The old man", <g><Stick x={-20} y={0} s={1.15} look={OLDMAN} hairD={HAIR_OLD} cap cardigan lean={9} tilt={6} eye="soft" armF={[[30, -296], [56, -240]]} holdB={<BreadBag x={-8} y={-108} s={0.55} />} armB={[[-6, -292], [-8, -200]]} /><Cane x={45} y={-268} len={262} /></g>, "flat cap · cane · first regular")}
        {cell(6, "Queue extras", <g>{EXTRAS.map((L, i) => <Stick key={i} x={-90 + i * 80} y={0} s={0.82} look={L} dim={0.9} eye={i === 1 ? "soft" : "open"} />)}</g>, "gray · always in the background")}
        <g>
          <rect x={30} y={900} width={0} height={0} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Close-up sheet: faces + hands at large size (hair, bun, apron, bandage, cap). */
export const D3CF_W = 1400, D3CF_H = 420;
export const Day03CastFaces: React.FC = () => {
  const box = (i: number, vb: string, el: React.ReactNode, label: string) => (
    <g key={i}>
      <svg x={20 + i * 345} y={20} width={330} height={330} viewBox={vb}><rect x={-1000} y={-1000} width={3000} height={3000} fill="#3a3f45" />{el}</svg>
      <text x={20 + i * 345 + 165} y={390} textAnchor="middle" fontFamily={BOLD} fontWeight={700} fontSize={22} fill="#ccc">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D3CF_W} ${D3CF_H}`} width="100%" height="100%">
        {box(0, "-90 -540 180 180", <Baker x={0} y={0} eye="soft" />, "baker · hair + bun")}
        {box(1, "-70 -400 200 200", <Baker x={0} y={0} eye="soft" armF={[[30, -300], [66, -250]]} />, "baker · apron")}
        {box(2, "-10 -400 160 160", <Baker x={0} y={0} wrap armF={[[40, -300], [84, -330]]} />, "bandaged hand")}
        {box(3, "-90 -540 200 200", <Stick x={0} y={0} look={OLDMAN} hairD={HAIR_OLD} cap cardigan tilt={6} eye="soft" />, "old man · cap")}
      </svg>
    </AbsoluteFill>
  );
};
