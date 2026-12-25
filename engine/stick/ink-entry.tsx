import React from "react";
import { Composition, registerRoot } from "remotion";
import { InkCompare, InkFaces, InkPoses, InkTest, INK_TEST_FRAMES } from "./ink-sheet";
const All = [InkCompare, InkPoses, InkFaces];
registerRoot(() => <>{["InkCompare", "InkPoses", "InkFaces"].map((id, i) => <Composition key={id} id={id} component={All[i]} durationInFrames={1} fps={60} width={1920} height={1080} />)}
  <Composition id="InkTest" component={InkTest} durationInFrames={INK_TEST_FRAMES} fps={60} width={1920} height={1080} /></>);
