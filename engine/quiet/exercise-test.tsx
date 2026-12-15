// Check clip for the exercise helpers: pull-ups (left) and push-ups (right), 2 reps each, 60 fps (30-fps author time).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Stick } from "./day01-cast";
import { authorF } from "./motion";
import { pullUpCycle, pushUpCycle, PULLUP_BAR_Y } from "./exercise";
import { GP_FATHER } from "./day05-cast";

export const EXT_W = 1920, EXT_H = 1080, EXT_FRAMES = 2 * 2 * 72;   // 2 reps x 72 author frames (2.4 s a rep), at 60 fps
export const ExerciseTest: React.FC = () => {
  const f = authorF(useCurrentFrame()), REP = 72, t = f / REP, s = 1.1;
  const pu = pullUpCycle(t, { fatigue: t > 1 ? 0.8 : 0.2 });
  const BAR_Y = 260, BAR_X = 470, py = BAR_Y - PULLUP_BAR_Y * s, px = BAR_X - pu.handX[0] * s;
  const ps = pushUpCycle(t, { fatigue: t > 1 ? 0.8 : 0.2 });
  const FLOOR = 930, TOE_X = 1180;
  return (
    <AbsoluteFill style={{ background: "#2f3338" }}>
      <svg viewBox={`0 0 ${EXT_W} ${EXT_H}`} width="100%" height="100%">
        <rect x={0} y={FLOOR} width={EXT_W} height={EXT_H - FLOOR} fill="#24272b" />
        <line x1={0} y1={FLOOR} x2={EXT_W} y2={FLOOR} stroke="#8d939a" strokeWidth={4} />
        {/* pull-up frame: two posts and the bar (the bar is drawn under the hands) */}
        <rect x={250} y={BAR_Y - 20} width={16} height={FLOOR - BAR_Y + 20} fill="#5b6168" />
        <rect x={680} y={BAR_Y - 20} width={16} height={FLOOR - BAR_Y + 20} fill="#5b6168" />
        <rect x={240} y={BAR_Y - 9} width={470} height={18} rx={9} fill="#9aa1a8" stroke="#16181b" strokeWidth={4} />
        <Stick x={px} y={py} s={s} look={GP_FATHER} legsCustom={pu.legs} armF={pu.armF} armB={pu.armB} lean={pu.lean} tilt={pu.tilt}
          footAngleF={pu.footAngleF} footAngleB={pu.footAngleB} eye="open" brow={0.8} />
        <Stick x={TOE_X + ps.x * s} y={FLOOR} s={s} look={GP_FATHER} legsCustom={ps.legs} armF={ps.armF} armB={ps.armB} lean={ps.lean} tilt={ps.tilt}
          footAngleF={ps.footAngleF} footAngleB={ps.footAngleB} eye="open" brow={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
