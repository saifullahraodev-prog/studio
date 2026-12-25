// Small entry with only the Kingfisher Short (quick bundle): KfShort = the real video, KfBoard = stills of real video frames with captions
import React from "react";
import { Composition, registerRoot, Sequence, useCurrentFrame } from "remotion";
import { calcStickShort, StickShort } from "./ShortVideo";
type P = { slug: string; at: [number, number][]; beats?: { from: number; dur: number }[] };
const Board: React.FC<P> = (p) => { const f = useCurrentFrame(), [i, u] = p.at[f], b = p.beats![i]; return <Sequence key={f} layout="none" from={f - Math.min(b.from + b.dur - 1, Math.round(b.from + b.dur * u))}><StickShort {...(p as any)} /></Sequence>; };
registerRoot(() => <><Composition id="KfShort" component={StickShort as any} durationInFrames={300} fps={60} width={1080} height={1920} defaultProps={{ slug: "kingfisher" } as any} calculateMetadata={calcStickShort as any} />
  <Composition id="KfBoard" component={Board as any} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ slug: "kingfisher", at: [[0, 0]] } as any} calculateMetadata={async (a: any) => ({ ...(await (calcStickShort as any)(a)), durationInFrames: a.props.at.length })} /></>);
