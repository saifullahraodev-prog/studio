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
