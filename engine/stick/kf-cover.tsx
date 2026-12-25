// Cover still of Short #27 (quick bundle, no audio)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { StickBeat } from "./ShortVideo";
registerRoot(() => <Composition id="KfCover" component={(() => <StickBeat slug="kingfisher-cover" i={0} t={75} d={150} />) as any} durationInFrames={1} fps={30} width={1080} height={1920} />);
