// Cover still of Short #28 Doss (quick bundle, no audio)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { StickBeat } from "./ShortVideo";
registerRoot(() => <Composition id="DossCover" component={(() => <StickBeat slug="doss-cover" i={0} t={75} d={150} />) as any} durationInFrames={1} fps={30} width={1080} height={1920} />);
