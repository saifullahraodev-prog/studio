// Day 7 ("GLOVES") final scenes, rendered silent one at a time for approval (owner 2026-12-17).
// Scene 1 (shots 01-04, ~14 s): the exchange (from the approved ExchangeTest, 1.5 s -> 7.5 s, drop included) ->
// the knockdown (approved KnockdownTest, up to just after the count "2") -> close on his face, the picture washes
// out to white, card "12 YEARS AGO".
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { MONO, W, H } from "./kit";
import { ExchangeTest } from "./day07-fight";
import { KnockdownTest, KO_COUNT0, koFrame } from "./day07-knock";
import { FaceCU } from "./day07-board";

const c01 = (v: number) => Math.min(1, Math.max(0, v));
const sm = (v: number) => { const c = c01(v); return c * c * (3 - 2 * c); };

const EX_FROM = 90, EX_LEN = 360;                                 // 6 s of the exchange
const KO_LEN = koFrame(KO_COUNT0 + 1 + 0.75);                     // knockdown through "2"
const WASH_LEN = 150;                                             // 2.5 s: face, wash, card
export const S1_FRAMES = EX_LEN + KO_LEN + WASH_LEN;

const Wash: React.FC = () => {
  const n = useCurrentFrame(), t = n / 60;
  const white = sm((t - 0.5) / 1.1), card = sm((t - 1.2) / 0.5);
  const push = 1 + 0.04 * t;                                      // a slow push in while it fades
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${540 * (1 - push)} ${1000 * (1 - push)}) scale(${push})`}><FaceCU open={false} /></g>
        <rect width={W} height={H} fill="#ffffff" opacity={white} />
        <text x={540} y={980} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={74} fill="#2a2e33" letterSpacing={10} opacity={card}>12 YEARS AGO</text>
      </svg>
    </AbsoluteFill>
  );
};

export const Day07Scene1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0e0f12" }}>
    <Sequence from={-EX_FROM} durationInFrames={EX_FROM + EX_LEN}><ExchangeTest /></Sequence>
    <Sequence from={EX_LEN} durationInFrames={KO_LEN}><KnockdownTest /></Sequence>
    <Sequence from={EX_LEN + KO_LEN} durationInFrames={WASH_LEN}><Wash /></Sequence>
  </AbsoluteFill>
);
