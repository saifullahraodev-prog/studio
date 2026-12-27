// Grampsake Short #1, the full video: 18 shots on the music grid (beat.ts), 1080x1920, 60 fps, SFX + tick track.
// The song (ELECTROSOULS) is added by the owner in YouTube's Shorts editor from 0:05.7; it is not in this render.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { DUR_S, FPS, STARTS, TOTAL_S } from "./beat";
import { ShotSvg } from "./watch";
export const GS_FRAMES = Math.round(TOTAL_S * FPS);
const Shot: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = DUR_S[i] * FPS;
  // loop: the last 0.45 s of the end shot dissolve into frame 0 of shot 1
  const loop = i === 17 ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><ShotSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><ShotSvg i={0} t={0} d={DUR_S[0] * FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {STARTS.map((s, i) => { const a = Math.round(s * FPS), b = Math.round((s + DUR_S[i]) * FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot i={i} /></Sequence>; })}
  {sfx && <Audio src={staticFile("grampsake/watch/sfx.wav")} />}
</AbsoluteFill>;

// Grampsake Short #2 "The lake kept his skate": 17 shots on skate-beat.ts; song added by the owner in YouTube from 0:15.1.
import * as SKB from "./skate-beat";
import { SkateSvg } from "./skate";
export const GS2_FRAMES = Math.round(SKB.TOTAL_S * SKB.FPS);
const Shot2: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = SKB.DUR_S[i] * SKB.FPS, last = SKB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><SkateSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><SkateSvg i={0} t={0} d={SKB.DUR_S[0] * SKB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort2: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {SKB.STARTS.map((s, i) => { const a = Math.round(s * SKB.FPS), b = Math.round((s + SKB.DUR_S[i]) * SKB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot2 i={i} /></Sequence>; })}
  {sfx && <Audio src={staticFile("grampsake/skate/sfx.wav")} />}
</AbsoluteFill>;

// Grampsake Short #3 "He sent 99 paper planes": 33 shots on plane-beat.ts; song added by the owner in YouTube from 0:15.1.
import * as PLB from "./plane-beat";
import { PlaneSvg } from "./plane";
export const GS3_FRAMES = Math.round(PLB.TOTAL_S * PLB.FPS);
const Shot3: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = PLB.DUR_S[i] * PLB.FPS, last = PLB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><PlaneSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><PlaneSvg i={0} t={0} d={PLB.DUR_S[0] * PLB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort3: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {PLB.STARTS.map((s, i) => { const a = Math.round(s * PLB.FPS), b = Math.round((s + PLB.DUR_S[i]) * PLB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot3 i={i} /></Sequence>; })}
  {sfx && <Audio src={staticFile("grampsake/plane/sfx.wav")} />}
</AbsoluteFill>;
