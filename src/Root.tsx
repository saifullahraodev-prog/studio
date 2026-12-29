import { Composition } from "remotion";
import { Expression, FaceVariant, SHEET_H, SHEET_W } from "../engine/characters/face";
import { ActionPose, FaceOption, FaceVariants, Lineup, Turnaround } from "./compositions/CharacterSheets";
import { ResProps, verticalSize } from "../engine/look/units";
import { FaceSheet, FaceSheetProps } from "./compositions/FaceSheet";
import { FaceCheck, FaceCheckProps } from "./compositions/FaceCheck";
import { GLInfo } from "./compositions/GLInfo";
import { LookTest, LookTestProps } from "./compositions/LookTest";
import { calculateShortMetadata, Short, ShortProps } from "./compositions/Short";
import { calculateShortV2Metadata, ShortV2, ShortV2Props } from "./compositions/ShortV2";
import { calculateVideoMetadata, Video, VideoProps } from "./compositions/Video";
import { ShotPreview, ShotPreviewProps } from "./compositions/ShotPreview";
import { BlenderShort, BlenderShortProps, calculateBlenderShortMetadata } from "./compositions/BlenderShort";
import { StressTest } from "./compositions/StressTest";
import { StyleTest, StyleTestProps } from "./compositions/StyleTest";
import { TalkTest, TalkTestProps } from "./compositions/TalkTest";
import { ToonCubeTest } from "./compositions/ToonCubeTest";
import { WorldTest, WorldTestProps } from "./compositions/WorldTest";
import { SceneId, ShipGuyScene } from "../engine/shipguy/scenes";
import { calcShipGuy, ShipGuyBoard, ShipGuyProps, ShipGuyVideo } from "../engine/shipguy/Video";
import { ShipGuyThumb } from "../engine/shipguy/Thumb";
import { ShipLook } from "../engine/shipguy/ships_hd";
import { GuyLab, GuyLabProps, guyLabLength } from "../engine/shipguy/guyLab";
import { calcShipGuyShort, ShipGuyShort, ShortProps as ShipGuyShortProps } from "../engine/shipguy/Short";
// missing from repo: import { BackLab, BackLabProps } from "../engine/backwards/lab";
import { HowLab, HowLabProps } from "../engine/howwe/lab";
import { EATING_PLACEHOLDER, HowFrames, HowFramesProps } from "../engine/howwe/frames";
import { calcHowVideo, HowVideo, howVideoLength, HowVideoProps, Scene as HowScene } from "../engine/howwe/video";
import howDemo from "../engine/howwe/demo-scenes.json";
import { BH as QBH, BW as QBW, QuietBoard, QuietShot, QuietShotProps } from "../engine/quiet/shots";
import { SBH, SBW, StepsBoard, StepsShot, StepsShotProps } from "../engine/quiet/steps";
import { G_TOTAL, GBH, GBW, GrandpaBoard, GrandpaShot, GrandpaShotProps, GrandpaVideo, GrandpaVideoProps } from "../engine/quiet/grandpa";
import { D1_TOTAL, D1BH, D1BW, Day01Board, Day01Shot, Day01ShotProps, Day01Video, Day01VideoProps } from "../engine/quiet/day01";
import { CS_H, CS_W, Day01CastSheet } from "../engine/quiet/day01-cast";
import { D2SB_H, D2SB_W, Day02SetFull, Day02SetsBoard } from "../engine/quiet/day02-sets";
import { D3SB_H, D3SB_W, Day03SetFull, Day03SetsBoard } from "../engine/quiet/day03-sets";
import { D4SB_H, D4SB_W, Day04SetFull, Day04SetsBoard } from "../engine/quiet/day04-sets";
import { YSB_H, YSB_W, YearsSetFull, YearsSetsBoard } from "../engine/quiet/shelf-years-sets";
import { D5SB_H, D5SB_W, Day05SetFull, Day05SetsBoard } from "../engine/quiet/day05-sets";
import { D5IB_H, D5IB_W, Day05ItemsBoard } from "../engine/quiet/day05-props";
import { D5BH, D5BW, D5_FRAMES, Day05Board, Day05Shot, Day05Video } from "../engine/quiet/day05";
import { D6_FRAMES, Day06Set, Day06Video } from "../engine/quiet/day06";
import { D7SB_H, D7SB_W, Day07SetFull, Day07SetsBoard } from "../engine/quiet/day07-sets";
import { D7PB_H, D7PB_W, Day07PropsBoard } from "../engine/quiet/day07-props";
import { D7CS_H, D7CS_W, Day07CastSheet } from "../engine/quiet/day07-cast";
import { BoxRingTest, D7LB_H, D7LB_W, Day07LitBoard } from "../engine/quiet/day07-lit";
import { ExchangeTest } from "../engine/quiet/day07-fight";
import { KnockdownTest, KO_FRAMES } from "../engine/quiet/day07-knock";
import { ComebackTest, CB_FRAMES } from "../engine/quiet/day07-comeback";
import { Day07Shot } from "../engine/quiet/day07-board";
import { D8PB_H, D8PB_W, Day08PropsBoard } from "../engine/quiet/day08-props";
import { D8CS_H, D8CS_W, Day08CastSheet, Day08LitTest } from "../engine/quiet/day08-cast";
import { Day08Motion, D8M } from "../engine/quiet/day08-motion";
import { Day08Shot } from "../engine/quiet/day08-board";
import { D8S1_FRAMES, D8S2_FRAMES, D8S3_FRAMES, D8S4_FRAMES, D8S5_FRAMES, D8S6_FRAMES, Day08Scene1, Day08Scene2, Day08Scene3, Day08Scene4, Day08Scene5, Day08Scene6 } from "../engine/quiet/day08-scenes";
import { Day08SetFull } from "../engine/quiet/day08-sets";
import { Day09SetFull } from "../engine/quiet/day09-sets";
import { Day10SetFull } from "../engine/quiet/day10-sets";
import { Day11SetFull } from "../engine/quiet/day11-sets";
import { D11PB_H, D11PB_W, Day11PropsBoard } from "../engine/quiet/day11-props";
import { D11CS_H, D11CS_W, Day11CastSheet } from "../engine/quiet/day11-cast";
import { D11M, Day11Motion } from "../engine/quiet/day11-motion";
import { Day11End } from "../engine/quiet/day11-end";
import { Day11Flash } from "../engine/quiet/day11-flash";
import { Day12Sets } from "../engine/quiet/day12-sets";
import { D12M, Day12Motion } from "../engine/quiet/day12-motion";
import { LAB, LAB_FRAMES, LabShot, LabReel } from "../engine/quiet/lab-camera";
import { LAB2, LAB2_FRAMES, Lab2Shot, Lab2Reel } from "../engine/quiet/lab-camera2";
import { D13CS_H, D13CS_W, Day13CastSheet } from "../engine/quiet/day13-cast";
import { Day13Set, Day13BlastTest } from "../engine/quiet/day13-sets";
import { Day15Set } from "../engine/quiet/day15-sets";
import { Day16Set } from "../engine/quiet/day16-sets";
import { Day16Props } from "../engine/quiet/day16-props";
import { Day16Cast } from "../engine/quiet/day16-castboard";
import { Day16Shot, Day16Scene, sceneFrames16 } from "../engine/quiet/day16-scenes";
import { Day17Set } from "../engine/quiet/day17-sets";
import { Day18Set } from "../engine/quiet/day18-sets";
import { Day18Props } from "../engine/quiet/day18-props";
import { Day18Cast } from "../engine/quiet/day18-castboard";
import { ArrowTest18, ARROW_TEST_FRAMES18 } from "../engine/quiet/day18-arrowtest";
import { Day18Shot, Day18Scene, sceneFrames18 } from "../engine/quiet/day18-scenes";
import { Day17Props } from "../engine/quiet/day17-props";
import { Day17Cast } from "../engine/quiet/day17-castboard";
import { DanceTest17, DANCE_TEST_FRAMES17 } from "../engine/quiet/day17-dance";
import { Day17Shot, Day17Scene, sceneFrames17 } from "../engine/quiet/day17-scenes";
import { Day15Key, Day15Hook, D15_HOOK_FRAMES, Day15Scene2, D15_S2_FRAMES, Day15Scene3, D15_S3_FRAMES, Day15Scene4, D15_S4_FRAMES, Day15Scene5, D15_S5_FRAMES, Day15Scene6, D15_S6_FRAMES, Day15Scene7, D15_S7_FRAMES, Day15Scene8, D15_S8_FRAMES, Day15Full, D15_FULL_FRAMES } from "../engine/quiet/day15-scenes";
import { D13M, Day13Motion } from "../engine/quiet/day13-motion";
import { D12CS_H, D12CS_W, Day12CastSheet, D12CC_W, D12CC_H, Day12CastCompare } from "../engine/quiet/day12-cast";
import { D10PB_H, D10PB_W, Day10PropsBoard } from "../engine/quiet/day10-props";
import { D10CS_H, D10CS_W, Day10CastSheet } from "../engine/quiet/day10-cast";
import { D10KS_H, D10KS_W, Day10Key, Day10KeysSheet } from "../engine/quiet/day10-keys";
import { D10M, Day10Motion } from "../engine/quiet/day10-motion";
import { D9M_FRAMES, Day09Motion } from "../engine/quiet/day09-motion";
import { DEBUG_OVERLAY, Day09Film, FILM_FRAMES } from "../engine/quiet/day09-film";
import { Day07Grave, GRAVE_FRAMES } from "../engine/quiet/day07-grave";
import { Day07Scene1, S1_FRAMES, Day07Scene2, S2_FRAMES, Day07Scene3, S3_FRAMES } from "../engine/quiet/day07-scenes";
import { BT_FRAMES, BeatTest, BoxBeatTest, JumpBeatTest, RopeBeatTest, RunBeatTest, EXT_FRAMES, EXT_H, EXT_W, ExerciseTest } from "../engine/quiet/exercise-test";
import { D5CF_H, D5CF_W, D5CS_H, D5CS_W, Day05CastFaces, Day05CastSheet } from "../engine/quiet/day05-cast";
import { D4IB_H, D4IB_W, Day04ItemsBoard } from "../engine/quiet/day04-props";
import { D4CF_H, D4CF_W, D4CS_H, D4CS_W, D4RT_H, D4RT_W, Day04CastFaces, Day04CastSheet, Day04RunTest } from "../engine/quiet/day04-cast";
import { D4BH, D4BW, D4_FRAMES, Day04Board, Day04Shot, Day04Video } from "../engine/quiet/day04";
import { D3IB_H, D3IB_W, Day03ItemsBoard } from "../engine/quiet/day03-props";
import { D3CF_H, D3CF_W, D3CS_H, D3CS_W, Day03CastFaces, Day03CastSheet } from "../engine/quiet/day03-cast";
import { D3BH, D3BW, D3_TOTAL, Day03Board, Day03Shot, Day03Video } from "../engine/quiet/day03";
import { D2_TOTAL, D2BH, D2BW, Day02Board, Day02Shot, Day02ShotProps, Day02Video, Day02VideoProps } from "../engine/quiet/day02";
import { D2CS_H, D2CS_W, Day02CastSheet } from "../engine/quiet/day02-cast";
import { D2IB_H, D2IB_W, Day02ItemsBoard } from "../engine/quiet/day02-props";
import { BH as BrandBH, BW as BrandBW, ChannelBanner, ChannelLogo, ChannelWatermark, LOGO, WM } from "../engine/quiet/brand";
import { Day01ItemsBoard, Day01SetsBoard, IB_H, IB_W, SB_H, SB_W } from "../engine/quiet/day01-sets";

// Vertical compositions take a `res` prop: 720 for previews (default), 1080 for finals.
// Final render: --props=engine/presets/res-1080.json
const vertical = {
  fps: 30,
  width: 720,
  height: 1280,
  defaultProps: { res: 720 } as ResProps,
  calculateMetadata: ({ props }: { props: ResProps }) => verticalSize(props.res),
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="ToonCubeTest" component={ToonCubeTest} durationInFrames={150} {...vertical} />
      <Composition id="StressTest" component={StressTest} durationInFrames={60} {...vertical} />
      <Composition
        id="FaceSheet"
        component={FaceSheet}
        durationInFrames={1}
        fps={30}
        width={SHEET_W}
        height={SHEET_H}
        defaultProps={{ character: "inspector", variant: "A" } as FaceSheetProps}
      />
      <Composition
        id="FaceVariants"
        component={FaceVariants}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ expression: "happy" as Expression, stokerExpression: "worried" as Expression }}
      />
      <Composition
        id="Turnaround"
        component={Turnaround}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ character: "inspector", variant: "D" as FaceVariant }}
      />
      <Composition
        id="StyleTest"
        component={StyleTest}
        durationInFrames={90}
        {...vertical}
        defaultProps={{ res: 720, preset: "day", variant: "D", safeArea: false } as StyleTestProps}
        calculateMetadata={({ props }: { props: StyleTestProps }) => verticalSize(props.res)}
      />
      <Composition
        id="TalkTest"
        component={TalkTest}
        durationInFrames={150}
        {...vertical}
        defaultProps={{ res: 720, variant: "D" } as TalkTestProps}
        calculateMetadata={({ props }: { props: TalkTestProps }) => verticalSize(props.res)}
      />
      <Composition
        id="LookTest"
        component={LookTest}
        durationInFrames={90}
        {...vertical}
        defaultProps={{ res: 720, option: "both", preset: "day", shot: "closeup", expression: "shocked" } as LookTestProps}
        calculateMetadata={({ props }: { props: LookTestProps }) => verticalSize(props.res)}
      />
      <Composition
        id="Short"
        component={Short}
        durationInFrames={300}
        fps={30}
        width={720}
        height={1280}
        defaultProps={{ res: 720, slug: "titanic-lifeboats" } as ShortProps}
        calculateMetadata={calculateShortMetadata}
      />
      <Composition
        id="ShortV2"
        component={ShortV2}
        durationInFrames={300}
        fps={30}
        width={720}
        height={1280}
        defaultProps={{ res: 720, slug: "titanic-lifeboats-v2" } as ShortV2Props}
        calculateMetadata={calculateShortV2Metadata}
      />
      <Composition
        id="BlenderShort"
        component={BlenderShort}
        durationInFrames={300}
        fps={30}
        width={720}
        height={1280}
        defaultProps={{ res: 720, slug: "trench-trap" } as BlenderShortProps}
        calculateMetadata={calculateBlenderShortMetadata}
      />
      <Composition
        id="Lineup"
        component={Lineup}
        durationInFrames={1}
        fps={30}
        width={2400}
        height={1200}
        defaultProps={{ ids: ["inspector", "worker", "perkins", "firefighter", "owner", "judge", "stoker"], crowd: true }}
      />
      <Composition id="ActionPose" component={ActionPose} durationInFrames={48} fps={30} width={400} height={480} defaultProps={{ action: "walk", character: "worker" }} />
      <Composition
        id="WorldTest"
        component={WorldTest}
        durationInFrames={90}
        {...vertical}
        defaultProps={{ res: 720, world: "factory", view: 0, preset: "interior", fire: 0, smoke: 0, people: true } as WorldTestProps}
        calculateMetadata={({ props }: { props: WorldTestProps }) => verticalSize(props.res)}
      />
      <Composition
        id="Video"
        component={Video}
        durationInFrames={300}
        fps={30}
        width={720}
        height={1280}
        defaultProps={{ res: 720, slug: "triangle-fire" } as VideoProps}
        calculateMetadata={calculateVideoMetadata}
      />
      <Composition id="FaceCheck" component={FaceCheck} durationInFrames={1} fps={30} width={2400} height={600} defaultProps={{ preset: "day", hatch: true } as FaceCheckProps} />
      <Composition id="FaceOption" component={FaceOption} durationInFrames={1} fps={30} width={1200} height={900} defaultProps={{ variant: "E" as FaceVariant }} />
      <Composition
        id="ShotPreview"
        component={ShotPreview}
        durationInFrames={90}
        {...vertical}
        defaultProps={{ res: 720, shot: "insp-eyes", preset: "night", face: "shocked" } as ShotPreviewProps}
        calculateMetadata={({ props }: { props: ShotPreviewProps }) => verticalSize(props.res)}
      />
      <Composition id="GLInfo" component={GLInfo} durationInFrames={1} fps={30} width={1600} height={240} />
      <Composition
        id="ShipGuyScene"
        component={ShipGuyScene}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ scene: "attack" as SceneId }}
      />
      <Composition
        id="ShipGuyVideo"
        component={ShipGuyVideo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ slug: "seawise" } as ShipGuyProps}
        calculateMetadata={calcShipGuy}
      />
      <Composition
        id="ShipGuyShort"
        component={ShipGuyShort}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ slug: "seawise" } as ShipGuyShortProps}
        calculateMetadata={calcShipGuyShort}
      />
      <Composition id="GuyLab" component={GuyLab} durationInFrames={150} fps={30} width={1920} height={1080}
        defaultProps={{ demo: "hello" } as GuyLabProps}
        calculateMetadata={async ({ props }) => ({ durationInFrames: props.sheet || props.demo === "model" ? 1 : guyLabLength(props.demo) })} />
      <Composition id="ShipLook" component={ShipLook} durationInFrames={1} fps={30} width={1920} height={1080} />
      {/* missing from repo: <Composition id="BackLab" component={BackLab} durationInFrames={90} fps={30} width={1920} height={1080} defaultProps={{ view: "sheet" } as BackLabProps} /> */}
      <Composition id="QuietShot" component={QuietShot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 } as QuietShotProps} />
      <Composition id="QuietBoard" component={QuietBoard} durationInFrames={1} fps={30} width={QBW} height={QBH} />
      <Composition id="StepsShot" component={StepsShot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 } as StepsShotProps} />
      <Composition id="StepsBoard" component={StepsBoard} durationInFrames={1} fps={30} width={SBW} height={SBH} />
      <Composition id="GrandpaShot" component={GrandpaShot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 } as GrandpaShotProps} />
      <Composition id="GrandpaVideo" component={GrandpaVideo} durationInFrames={G_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ audio: "" } as GrandpaVideoProps} />
      <Composition id="GrandpaBoard" component={GrandpaBoard} durationInFrames={1} fps={30} width={GBW} height={GBH} />
      <Composition id="Day01Shot" component={Day01Shot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 } as Day01ShotProps} />
      <Composition id="Day01Video" component={Day01Video} durationInFrames={D1_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ audio: "" } as Day01VideoProps} />
      <Composition id="Day01Board" component={Day01Board} durationInFrames={1} fps={30} width={D1BW} height={D1BH} />
      <Composition id="Day01Sets" component={Day01SetsBoard} durationInFrames={1} fps={30} width={SB_W} height={SB_H} />
      <Composition id="Day01Cast" component={Day01CastSheet} durationInFrames={1} fps={30} width={CS_W} height={CS_H} />
      <Composition id="Day02Sets" component={Day02SetsBoard} durationInFrames={1} fps={30} width={D2SB_W} height={D2SB_H} />
      <Composition id="Day02SetFull" component={Day02SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day03Sets" component={Day03SetsBoard} durationInFrames={1} fps={30} width={D3SB_W} height={D3SB_H} />
      <Composition id="Day03SetFull" component={Day03SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="ShelfYearsSets" component={YearsSetsBoard} durationInFrames={1} fps={30} width={YSB_W} height={YSB_H} />
      <Composition id="ShelfYearsSetFull" component={YearsSetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day05Sets" component={Day05SetsBoard} durationInFrames={1} fps={30} width={D5SB_W} height={D5SB_H} />
      <Composition id="Day05Board" component={Day05Board} durationInFrames={1} fps={30} width={D5BW} height={D5BH} />
      <Composition id="Day05Shot" component={Day05Shot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 }} />
      <Composition id="Day06Video" component={Day06Video} durationInFrames={D6_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day06Set" component={Day06Set} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="Day07Sets" component={Day07SetsBoard} durationInFrames={1} fps={30} width={D7SB_W} height={D7SB_H} />
      <Composition id="Day07SetFull" component={Day07SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day07Props" component={Day07PropsBoard} durationInFrames={1} fps={30} width={D7PB_W} height={D7PB_H} />
      <Composition id="Day07Cast" component={Day07CastSheet} durationInFrames={1} fps={30} width={D7CS_W} height={D7CS_H} />
      <Composition id="Day07Lit" component={Day07LitBoard} durationInFrames={1} fps={30} width={D7LB_W} height={D7LB_H} />
      <Composition id="BoxRingTest" component={BoxRingTest} durationInFrames={BT_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="ExchangeTest" component={ExchangeTest} durationInFrames={BT_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day07Scene1" component={Day07Scene1} durationInFrames={S1_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day07Scene2" component={Day07Scene2} durationInFrames={S2_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day07Scene3" component={Day07Scene3} durationInFrames={S3_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day08Props" component={Day08PropsBoard} durationInFrames={1} fps={30} width={D8PB_W} height={D8PB_H} />
      <Composition id="Day08Cast" component={Day08CastSheet} durationInFrames={1} fps={30} width={D8CS_W} height={D8CS_H} />
      <Composition id="Day08LitTest" component={Day08LitTest} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      {D8M.map((m, i) => <Composition key={m.id} id={`Day08Motion-${m.id}`} component={Day08Motion} durationInFrames={m.frames} fps={60} width={1080} height={1920} defaultProps={{ i }} />)}
      <Composition id="Day08Shot" component={Day08Shot} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ i: 1 }} />
      <Composition id="Day08Scene1" component={Day08Scene1} durationInFrames={D8S1_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day08Scene2" component={Day08Scene2} durationInFrames={D8S2_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day08Scene3" component={Day08Scene3} durationInFrames={D8S3_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day08Scene5" component={Day08Scene5} durationInFrames={D8S5_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day08Scene6" component={Day08Scene6} durationInFrames={D8S6_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day08Scene4" component={Day08Scene4} durationInFrames={D8S4_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day08SetFull" component={Day08SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day09SetFull" component={Day09SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0, cast: true }} />
      <Composition id="Day10SetFull" component={Day10SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day11SetFull" component={Day11SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day11Props" component={Day11PropsBoard} durationInFrames={1} fps={30} width={D11PB_W} height={D11PB_H} />
      <Composition id="Day11Cast" component={Day11CastSheet} durationInFrames={1} fps={30} width={D11CS_W} height={D11CS_H} />
      <Composition id="Day11End" component={Day11End} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day11Flash" component={Day11Flash} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day12CastCompare" component={Day12CastCompare} durationInFrames={1} fps={30} width={D12CC_W} height={D12CC_H} />
      {D13M.map((m, i) => <Composition key={m.id} id={`Day13Motion-${m.id}`} component={Day13Motion} durationInFrames={m.frames * 2} fps={60} width={1080} height={1920} defaultProps={{ i }} />)}
      <Composition id="Day13BlastTest" component={Day13BlastTest} durationInFrames={1} fps={30} width={2400} height={900} />
      <Composition id="Day13Set" component={Day13Set} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day15Set" component={Day15Set} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ i: 0, scale: false }} />
      <Composition id="Day16Set" component={Day16Set} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ i: 0, scale: false }} />
      <Composition id="Day18Set" component={Day18Set} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ i: 0, scale: false, f: 30, label: false, close: false }} />
      <Composition id="Day18Props" component={Day18Props} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ f: 30 }} />
      <Composition id="Day18Cast" component={Day18Cast} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ page: 0, f: 30 }} />
      <Composition id="ArrowTest18" component={ArrowTest18} durationInFrames={ARROW_TEST_FRAMES18} fps={60} width={1080} height={1920} />
      <Composition id="Day18Shot" component={Day18Shot} durationInFrames={144} fps={60} width={1080} height={1920} defaultProps={{ i: 0, label: false } as { i: number; t?: number; label?: boolean }} />
      <Composition id="Day18Scene" component={Day18Scene} fps={60} width={1080} height={1920} durationInFrames={900} defaultProps={{ a: 0, b: 6 }}
        calculateMetadata={({ props }) => ({ durationInFrames: sceneFrames18(props.a, props.b) })} />
      <Composition id="Day17Set" component={Day17Set} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ i: 0, scale: false, f: 30, label: false, close: false }} />
      <Composition id="Day17Props" component={Day17Props} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ f: 30 }} />
      <Composition id="Day17Cast" component={Day17Cast} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ page: 0, f: 30 }} />
      <Composition id="Day17Shot" component={Day17Shot} durationInFrames={240} fps={60} width={1080} height={1920} defaultProps={{ i: 0, label: false } as { i: number; t?: number; label?: boolean }} />
      <Composition id="Day17Scene" component={Day17Scene} fps={60} width={1080} height={1920} durationInFrames={900} defaultProps={{ a: 0, b: 6 }}
        calculateMetadata={({ props }) => ({ durationInFrames: sceneFrames17(props.a, props.b) })} />
      <Composition id="DanceTest17" component={DanceTest17} durationInFrames={DANCE_TEST_FRAMES17} fps={60} width={1080} height={1920} />
      <Composition id="Day16Props" component={Day16Props} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ f: 30, page: 0 }} />
      <Composition id="Day16Shot" component={Day16Shot} durationInFrames={225} fps={60} width={1080} height={1920} defaultProps={{ i: 0, label: false } as { i: number; t?: number; label?: boolean }} />
      <Composition id="Day16Scene" component={Day16Scene} fps={60} width={1080} height={1920} durationInFrames={900} defaultProps={{ a: 0, b: 5 }}
        calculateMetadata={({ props }) => ({ durationInFrames: sceneFrames16(props.a, props.b) })} />
      <Composition id="Day16Cast" component={Day16Cast} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{ page: 0, f: 30 }} />
      <Composition id="Day15Key" component={Day15Key} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day15Hook" component={Day15Hook} durationInFrames={D15_HOOK_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Scene2" component={Day15Scene2} durationInFrames={D15_S2_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Scene3" component={Day15Scene3} durationInFrames={D15_S3_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Scene4" component={Day15Scene4} durationInFrames={D15_S4_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Scene5" component={Day15Scene5} durationInFrames={D15_S5_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Scene6" component={Day15Scene6} durationInFrames={D15_S6_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Scene7" component={Day15Scene7} durationInFrames={D15_S7_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Scene8" component={Day15Scene8} durationInFrames={D15_S8_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day15Full" component={Day15Full} durationInFrames={D15_FULL_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day13Cast" component={Day13CastSheet} durationInFrames={1} fps={30} width={D13CS_W} height={D13CS_H} />
      <Composition id="Day12Cast" component={Day12CastSheet} durationInFrames={1} fps={30} width={D12CS_W} height={D12CS_H} />
      <Composition id="Lab2Reel" component={Lab2Reel} durationInFrames={LAB2_FRAMES} fps={60} width={1080} height={1920} />
      {LAB2.map((m, i) => <Composition key={m.id} id={`Lab2-${m.id}`} component={Lab2Shot} durationInFrames={Math.round(m.secs * 60)} fps={60} width={1080} height={1920} defaultProps={{ i }} />)}
      <Composition id="LabReel" component={LabReel} durationInFrames={LAB_FRAMES} fps={60} width={1080} height={1920} />
      {LAB.map((m, i) => <Composition key={m.id} id={`Lab-${m.id}`} component={LabShot} durationInFrames={Math.round(m.secs * 60)} fps={60} width={1080} height={1920} defaultProps={{ i }} />)}
      {D12M.map((m, i) => <Composition key={m.id} id={`Day12Motion-${m.id}`} component={Day12Motion} durationInFrames={m.frames * 2} fps={60} width={1080} height={1920} defaultProps={{ i }} />)}
      <Composition id="Day12Sets" component={Day12Sets} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      {D11M.map((m, i) => <Composition key={m.id} id={`Day11Motion-${m.id}`} component={Day11Motion} durationInFrames={m.frames * 2} fps={60} width={1080} height={1920} defaultProps={{ i }} />)}
      <Composition id="Day10Props" component={Day10PropsBoard} durationInFrames={1} fps={30} width={D10PB_W} height={D10PB_H} />
      <Composition id="Day10Cast" component={Day10CastSheet} durationInFrames={1} fps={30} width={D10CS_W} height={D10CS_H} />
      <Composition id="Day10Key" component={Day10Key} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day10Keys" component={Day10KeysSheet} durationInFrames={1} fps={30} width={D10KS_W} height={D10KS_H} />
      {D10M.map((m, i) => <Composition key={m.id} id={`Day10Motion-${m.id}`} component={Day10Motion} durationInFrames={m.frames * 2} fps={60} width={1080} height={1920} defaultProps={{ i }} />)}
      <Composition id="Day09Motion" component={Day09Motion} durationInFrames={D9M_FRAMES} fps={60} width={1080} height={1920} defaultProps={{ only: -1 }} />
      <Composition id="Day09Film" component={Day09Film} durationInFrames={FILM_FRAMES} fps={60} width={1080} height={1920} defaultProps={{ debug: DEBUG_OVERLAY, from: 0 }} />
      <Composition id="Day07Grave" component={Day07Grave} durationInFrames={GRAVE_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day07Shot" component={Day07Shot} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ i: 1 }} />
      <Composition id="ComebackTest" component={ComebackTest} durationInFrames={CB_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="KnockdownTest" component={KnockdownTest} durationInFrames={KO_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="BoxBeatTest" component={BoxBeatTest} durationInFrames={BT_FRAMES} fps={60} width={EXT_W} height={EXT_H} />
      <Composition id="RopeBeatTest" component={RopeBeatTest} durationInFrames={BT_FRAMES} fps={60} width={EXT_W} height={EXT_H} />
      <Composition id="JumpBeatTest" component={JumpBeatTest} durationInFrames={BT_FRAMES} fps={60} width={EXT_W} height={EXT_H} />
      <Composition id="RunBeatTest" component={RunBeatTest} durationInFrames={BT_FRAMES} fps={60} width={EXT_W} height={EXT_H} />
      <Composition id="BeatTest" component={BeatTest} durationInFrames={BT_FRAMES} fps={60} width={EXT_W} height={EXT_H} />
      <Composition id="ExerciseTest" component={ExerciseTest} durationInFrames={EXT_FRAMES} fps={60} width={EXT_W} height={EXT_H} />
      <Composition id="Day05Video" component={Day05Video} durationInFrames={D5_FRAMES} fps={60} width={1080} height={1920} defaultProps={{}} />
      <Composition id="Day05Cast" component={Day05CastSheet} durationInFrames={1} fps={30} width={D5CS_W} height={D5CS_H} />
      <Composition id="Day05CastFaces" component={Day05CastFaces} durationInFrames={1} fps={30} width={D5CF_W} height={D5CF_H} />
      <Composition id="Day05Items" component={Day05ItemsBoard} durationInFrames={1} fps={30} width={D5IB_W} height={D5IB_H} />
      <Composition id="Day05SetFull" component={Day05SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day04Sets" component={Day04SetsBoard} durationInFrames={1} fps={30} width={D4SB_W} height={D4SB_H} />
      <Composition id="Day04SetFull" component={Day04SetFull} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Composition id="Day04Items" component={Day04ItemsBoard} durationInFrames={1} fps={30} width={D4IB_W} height={D4IB_H} />
      <Composition id="Day04Cast" component={Day04CastSheet} durationInFrames={1} fps={30} width={D4CS_W} height={D4CS_H} />
      <Composition id="Day04CastFaces" component={Day04CastFaces} durationInFrames={1} fps={30} width={D4CF_W} height={D4CF_H} />
      <Composition id="Day04RunTest" component={Day04RunTest} durationInFrames={1} fps={30} width={D4RT_W} height={D4RT_H} />
      <Composition id="Day04Video" component={Day04Video} durationInFrames={D4_FRAMES} fps={60} width={1080} height={1920} />
      <Composition id="Day04Shot" component={Day04Shot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 }} />
      <Composition id="Day04Board" component={Day04Board} durationInFrames={1} fps={30} width={D4BW} height={D4BH} />
      <Composition id="Day03Items" component={Day03ItemsBoard} durationInFrames={1} fps={30} width={D3IB_W} height={D3IB_H} />
      <Composition id="Day03Cast" component={Day03CastSheet} durationInFrames={1} fps={30} width={D3CS_W} height={D3CS_H} />
      <Composition id="Day03CastFaces" component={Day03CastFaces} durationInFrames={1} fps={30} width={D3CF_W} height={D3CF_H} />
      <Composition id="Day03Video" component={Day03Video} durationInFrames={D3_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ audio: "" }} />
      <Composition id="Day03Shot" component={Day03Shot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 }} />
      <Composition id="Day03Board" component={Day03Board} durationInFrames={1} fps={30} width={D3BW} height={D3BH} />
      <Composition id="Day02Video" component={Day02Video} durationInFrames={D2_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ audio: "" } as Day02VideoProps} />
      <Composition id="Day02Shot" component={Day02Shot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ shot: 1 } as Day02ShotProps} />
      <Composition id="Day02Board" component={Day02Board} durationInFrames={1} fps={30} width={D2BW} height={D2BH} />
      <Composition id="Day02Cast" component={Day02CastSheet} durationInFrames={1} fps={30} width={D2CS_W} height={D2CS_H} />
      <Composition id="Day02Items" component={Day02ItemsBoard} durationInFrames={1} fps={30} width={D2IB_W} height={D2IB_H} />
      <Composition id="ChannelLogo" component={ChannelLogo} durationInFrames={1} fps={30} width={LOGO} height={LOGO} />
      <Composition id="ChannelBanner" component={ChannelBanner} durationInFrames={1} fps={30} width={BrandBW} height={BrandBH} defaultProps={{ guides: false }} />
      <Composition id="ChannelWatermark" component={ChannelWatermark} durationInFrames={1} fps={30} width={WM} height={WM} />
      <Composition id="Day01Items" component={Day01ItemsBoard} durationInFrames={1} fps={30} width={IB_W} height={IB_H} />
      <Composition id="HowLab" component={HowLab} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ look: "A", view: "board" } as HowLabProps} />
      <Composition id="HowFrames" component={HowFrames} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ view: "board" } as HowFramesProps} />
      <Composition id="HowVideo" component={HowVideo} durationInFrames={30} fps={30} width={1920} height={1080}
        defaultProps={{ scenes: howDemo.scenes as HowScene[], cats: { EATING_PLACEHOLDER }, audio: "howwe/kit-demo/mix.wav" } as HowVideoProps}
        calculateMetadata={async ({ props }) => ({ durationInFrames: howVideoLength(props.scenes) })} />
      <Composition id="HowVideoBuilt" component={HowVideo} durationInFrames={30} fps={30} width={1920} height={1080}
        defaultProps={{ slug: "demo2", scenes: [], cats: { EATING_PLACEHOLDER } } as HowVideoProps}
        calculateMetadata={calcHowVideo} />
      <Composition id="ShipGuyThumb" component={ShipGuyThumb} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ v: "A" }} />
      <Composition
        id="ShipGuyBoard"
        component={ShipGuyBoard}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ slug: "seawise", page: 0 } as ShipGuyProps}
        calculateMetadata={async (a) => ({ ...(await calcShipGuy(a)), durationInFrames: 1 })}
      />
    </>
  );
};
