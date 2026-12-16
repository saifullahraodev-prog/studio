// Day 6 · TREADMILL · shots + video (owner approved plan 2026-12-16; beats in day06-beats.ts).
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H } from "./kit";
import { Stick } from "./day01-cast";
import { runCycle } from "./day04-cast";
import { BELT_Y, LANES, LANE_H, LANE_S, Lane, RUN_X, Treadmill } from "./day06-sets";

/** Runner looks: plain and bald, one tone per lane (owner: protagonist plain and bald). */
export const RUNNER_LOOK = LANES.map((L, i) => ({
  skin: L.color, hair: L.color, style: "bald" as const,
  top: L.color, bottom: i === 0 ? "#e4e7ea" : i === 1 ? "#9ea4aa" : "#555b62", shoe: i === 0 ? "#c4c9ce" : i === 1 ? "#8d939a" : "#4a4f55",
}));

/** Set approval still: all three lanes, runners mid-stride, counters at the plan's 5 s values. */
export const Day06Set: React.FC = () => {
  const miles = [3.5, 2.5, 2.2], eff = [0.6, 0.5, 0.9], ph = [0.15, 0.4, 0.65];
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
        {[0, 1, 2].map((i) => {
          const r = runCycle(ph[i], eff[i]);
          return (
            <Lane key={i} y={i * LANE_H} i={i} miles={miles[i]}>
              <Treadmill id={`s${i}`} belt={i * 0.37} />
              <Stick x={RUN_X} y={BELT_Y} s={LANE_S} look={RUNNER_LOOK[i]} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} eye="open" />
              <Treadmill id={`s${i}f`} belt={0} front />
            </Lane>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
