import React from "react";
import { Composition, registerRoot } from "remotion";
import { InkCompare, InkFaces, InkPoses, InkTest, INK_TEST_FRAMES } from "./ink-sheet";
import { InkWardrobe } from "./ink-cast";
import { KfHook, KfOffice, KfRiver, KfVillage } from "./ink-kf";
const Tall: [string, React.FC][] = [["KfHook", KfHook], ["KfVillage", KfVillage], ["KfOffice", KfOffice], ["KfRiver", KfRiver]];
const All: [string, React.FC][] = [["InkCompare", InkCompare], ["InkPoses", InkPoses], ["InkFaces", InkFaces], ["InkWardrobe", InkWardrobe]];
registerRoot(() => <>{All.map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={60} width={1920} height={1080} />)}
  {Tall.map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={60} width={1080} height={1920} />)}
  <Composition id="InkTest" component={InkTest} durationInFrames={INK_TEST_FRAMES} fps={60} width={1920} height={1080} /></>);
