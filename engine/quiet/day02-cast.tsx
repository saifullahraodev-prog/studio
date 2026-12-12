// Day 2 cast on Day 1's Stick figure: older brother (white hero, short light hair, Dad's watch),
// younger brother (slate, messy dark hair, hoodie; 12 and 18), Dad (gray, grey hair, cardigan).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD } from "./kit";
import { Look } from "./people";
import { Stick } from "./day01-cast";

export const BRO: Look = { skin: "#ffffff", hair: "#aab0b6", style: "short", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" };
export const KID: Look = { skin: "#b8bdc2", hair: "#3a3f45", style: "messy", top: "#7a828a", bottom: "#4a4f55", shoe: "#8d939a" };
export const DAD2: Look = { skin: "#a9aeb3", hair: "#d4d8dc", style: "grey", top: "#5d6670", bottom: "#454a52", shoe: "#6b7178" };
export const KID_S = 0.82;
/** Head = circle (4,-440) r46, facing right. Neat short crop: full cap over the top + back, small fringe at the brow. */
export const HAIR_BRO = "M-41,-418 C-52,-462 -26,-494 10,-493 C32,-492 47,-484 45,-475 L38,-480 L32,-472 L26,-481 L19,-474 L13,-481 C0,-480 -16,-468 -26,-452 C-32,-442 -34,-428 -35,-414 Z";
/** Dad: thinning grey; hair round the back and sides, bare crown at the front. */
export const HAIR_DAD = "M-42,-412 C-54,-446 -40,-482 -8,-488 C4,-490 12,-488 16,-484 C2,-478 -8,-466 -14,-452 C-20,-438 -24,-424 -28,-408 Z";   // the younger brother at 12

const ARM_SHOW: [[number, number], [number, number]] = [[18, -296], [44, -226]];

export const D2CS_W = 2400, D2CS_H = 960;
export const Day02CastSheet: React.FC = () => {
  const cell = (i: number, label: string, el: React.ReactNode, sub?: string) => (
    <g key={i}>
      <rect x={30 + i * 395} y={90} width={365} height={700} rx={16} fill="#2a2e33" />
      <g transform={`translate(${30 + i * 395 + 182} 740)`}>{el}</g>
      <text x={30 + i * 395 + 182} y={834} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ddd">{label}</text>
      {sub && <text x={30 + i * 395 + 182} y={866} textAnchor="middle" fontFamily={BOLD} fontWeight={600} fontSize={19} fill="#999">{sub}</text>}
    </g>
  );
  // zoomed wrist: same figure, viewBox tight on the front wrist
  const zoom = (x: number, y: number, watch: number, label: string) => (
    <g>
      <svg x={x} y={y} width={300} height={300} viewBox="-30 -306 128 128">
        <rect x={-30} y={-306} width={128} height={128} fill="#3a3f45" />
        <Stick x={0} y={0} look={BRO} hairD={HAIR_BRO} armF={ARM_SHOW} watch={watch} />
      </svg>
      <rect x={x} y={y} width={300} height={300} fill="none" stroke="#666" strokeWidth={2} />
      <text x={x + 150} y={y + 334} textAnchor="middle" fontFamily={BOLD} fontWeight={700} fontSize={20} fill="#bbb">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D2CS_W} ${D2CS_H}`} width="100%" height="100%">
        <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 2 cast · older brother = white hero, younger brother + Dad = gray</text>
        {cell(0, "Older brother · 18–24", <Stick x={-10} y={0} s={1.2} look={BRO} hairD={HAIR_BRO} armF={ARM_SHOW} watch={1} eye="soft" />, "short light hair · Dad's watch")}
        {cell(1, "Older brother · now", <Stick x={-10} y={0} s={1.2} look={BRO} hairD={HAIR_BRO} armF={ARM_SHOW} watch={-1} eye="soft" brow={0.6} />, "bare wrist · strap mark")}
        {cell(2, "Younger brother · 18", <Stick x={0} y={0} s={1.2} flip look={KID} hood eye="open" brow={-1} armF={[[20, -290], [34, -220]]} />, "hoodie · angry at the hook")}
        {cell(3, "Younger brother · 12", <Stick x={50} y={0} s={1.2 * KID_S} flip look={KID} hood legs="sit" lean={16} tilt={18} eye="down" armF={[[70, -300], [122, -262]]} armB={[[64, -302], [116, -266]]} />, "homework at the table")}
        {cell(4, "Dad", <Stick x={-10} y={0} s={1.2} look={DAD2} hairD={HAIR_DAD} lean={5} tilt={4} eye="soft" brow={0.4} armF={[[22, -294], [52, -232]]} cardigan />, "grey hair · cardigan · shot 3 only")}
        <g>
          <rect x={30 + 5 * 395} y={90} width={365} height={700} rx={16} fill="#2a2e33" />
          {zoom(30 + 5 * 395 + 32, 110, 1, "age 18–24 · watch")}
          {zoom(30 + 5 * 395 + 32, 450, -1, "now · strap mark")}
          <text x={30 + 5 * 395 + 182} y={834} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ddd">The wrist, close up</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
