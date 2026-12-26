# PROGRESS

## Stickbelievable: Short #28 Desmond Doss, true story behind Hacksaw Ridge (2026-12-25), SCRIPT APPROVED
- Owner picked the film; draft 1 (second person, rope hook) rejected; v2 built on the owner's hook ("refused to carry a gun... why? saving
  mattered more than taking life"); knot line removed by the owner, rest approved. 13 beats, 139 words, ~52 s + 2 s silence.
- Files: `videos/2026-12-27-sb-doss/{script.md,narration-for-voice.txt}` (fact check + sources). 
- Storyboard (2026-12-25, FOR APPROVAL): 13 shots in `engine/stick/doss-ink.tsx` + kit `doss-kit.tsx` (WWII uniforms, M1 helmets incl. medic cross, rifle, rope,
  two-loop sling, cliff + cargo net, smoke, shell bursts). Red only on the medic cross and the SAVED counter; no blood. Beat lengths are estimates
  until the voice arrives.
- Storyboard v2 (owner 2026-12-25: "change the tone to war story, add emotion, fix logic"): new sets in `engine/stick/doss-world.tsx` (overcast camp,
  lamp-lit barracks at night, canvas command tent, smoke/fire ridge going dusk -> night (flares) -> dawn), war grades `war`/`warnight` in cine.tsx,
  seven serious faces in ink.tsx (grim, pain, strain, exhausted, pray, guilt, relief), dirt/sweat/tear on faces; nobody smiles.
- Storyboard v3 (owner 2026-12-25: "add the scene where all 75 are saved, make colours bright, natural"): shot 11 opens on a wide
  aid station at first light with 75 rescued men (sitting, lying on litters, bandaged) + "ALL 75 SAVED"; clear blue skies, green hills
  with trees, grassy ground, soft blurred smoke, brighter barracks; shots 11-13 at dawn. Stills: `videos/2026-12-27-sb-doss/storyboard/storyboard.png` (`bash tools/doss-board.sh`). Next: owner approval + voice.
- 2026-12-25 owner sent the voice (57.5 s, 24 kHz; kept as `voice-source.wav`) -> `voice.wav` 48 kHz with the planned 1.0 s silence after the
  prayer (58.45 s; `voice-nopause.wav` kept). `words.json`: all 137 words match the script ("Save two" fixed to "Saved too"). Every shot key moved
  onto its word (`DOSS_D` = real beat lengths). Soundtrack `audio/music/doss-tension-to-rescuer.mp3` (Cinematic Tension under the war, silence
  for the prayer, Rescuer's heroic part from "For twelve hours"), half level, 46 sound events (blasts, rifle drop, boots, rope creaks, heartbeat,
  impact on "75 men"). New camera (owner: "perfect, natural, professional"): one designed move per shot (reveal pull-back, rack focus, slow
  push-ins on emotion words, tilts along the rope, tracking walk, crane down onto the 75, zoom-through loop); new opt-in camera options in
  ShortVideo.tsx: `hand` (handheld strength), `jolts` (damped bump on blasts), `mb` (motion-blur strength). Stills: `bash tools/doss-timed.sh`,
  full render `bash tools/doss-render.sh videos/2026-12-27-sb-doss/out/doss-short.mp4`.
- 2026-12-25 v4 (owner: "soundtrack not captivating; guns and bombing more realistic and continuous; war at night; wounded should look
  wounded, Doss too; the Bible looks sloppy; the not-one-bullet scene doesn't look good"): new track "Cinematic Epic" (Pixabay, not Content-ID
  registered; real trending songs would be claimed), edited so the full theme hits on the cliff. Shots 6-10 at NIGHT (moon, flares, far
  bursts behind the ridge, enemy muzzle flashes, two-way tracer crossfire, big close shell bursts with dirt + smoke + a light flash, list
  `DOSS_SHELLS` drives picture, camera bumps and sounds). Sounds: `warbed` (continuous rifle + MG + artillery) and `shell` in sfx.py.
  Wounds: opt-in `wound` on the Ink rig (field bandages on legs/arms/chest, slings, torn cloth, dirt, dark stains) + `Hurt` (head bandage,
  cut, soot); casualties writhe. Doss: dirty, torn trousers, cut cheek, bandaged forearm. Bible: `Bible2` held in both hands at the chest.
  Ending: sunrise with rays, Doss at the edge with only the rope, rifles in the mud; then his raw hands gripping the rope (loop kept).
- 2026-12-26 v5 (owner: drag by hands / legs / shoulders, natural lowering, 75 men all different, head bandages were on the eyes, sitting
  unnatural, Bible scene still wrong): shot 10 = three drags (rescue drag under the armpits, by the wrists, by the ankles; hold points computed
  from the casualty's body, Doss walks backwards bent into the load). `Hanging` rebuilt (faces the rock, sits in two snug thigh loops, knot at
  the chest, fists on the rope, boots walking down the wall, pendulum swing; `hangTop` gives the rope point); camera follows him down.
  Crowd: `GIX` varied soldiers (skins, hair, moustaches, cloth, helmet on / off / on the ground), injuries per man (forehead wrap ABOVE the
  brows on bare heads only, eye dressing, sling, leg, chest, arm, none), five ground-sitting poses (`SIT`). Bible: he sits on his footlocker,
  bent over the open Bible held in both hands.
- 2026-12-26 v6 (owner: Bible still held wrong, the climb not realistic, the lowering rope bends): the Bible rests open on his knees, drawn
  over both fists with his thumbs on the pages (`BK`); shot 6 = `ClimbFace` (a 22-degree rock slope with the cargo net lying on it) +
  `Climber` (leans into the slope, hand-foot-hand-foot holds planted on the net, limbs arc between holds); the lowered man now always hangs
  below the lip so the rope is straight from his hands over the edge to Doss.
- 2026-12-26 v7 FINAL candidate (owner: top climber climbs in the air; character size inconsistent): shot 6 rock face now runs up to y 560
  so every hold stays on the net, two climbers at scale 1.8; one size per shot for everyone on the same ground (S2 2.7, S5 2.5, S7 ~1.5,
  S8 lying man 2.1, S9 hanging man 2.1 = Doss, S10 casualties 1.65, S11 close 2.0/2.2, S12 both 2.0); S7 wounded spread so Doss kneels
  beside a man, not on him; S10 wrist drag pulls the arms over the man's head, Doss leaning back at full reach.
- 2026-12-26 v7 APPROVED by the owner as final. Cover `videos/2026-12-27-sb-doss/cover/cover-ink.png` (`DOSS_COVER`, entry
  `engine/stick/doss-cover.tsx`: the hook frame + "HE REFUSED A GUN / IN A WAR?"), upload sheet `videos/2026-12-27-sb-doss/upload.md`.

## Stickbelievable: Kingfisher (#27) rebuilt with the Ink stickman (2026-12-25), RENDERED, READY FOR OWNER REVIEW
- Owner approved the dressed look ("Rebuild Kingfisher"). All 14 shots redrawn in `engine/stick/kingfisher-ink.tsx`; same voice, same script, same length.
- Storyboard: `videos/2026-12-26-sb-kingfisher/storyboard/ink/`. Six sounds moved to match the new action, mix rebuilt.
- Checked: frames through every shot, four 60 fps clips (shots 2, 4, 9, 12), planted feet. Storyboard approved, then rendered.
- Video: `out/kingfisher-ink-short-v2.mp4` (50.9 s, 1080p60, 3054 frames, no black or frozen frames, -15.7 LUFS). Cover: `cover/cover-ink.png`.
- v2 (owner corrections 2026-12-25): tunnels redrawn as real openings INTO a mountain (`InkMountain`, 4 shots), binoculars held in both hands (`InkBino`).
  Upload sheet updated. Render again with `bash tools/kf-render.sh <out.mp4>` (about 4.5 minutes). NOT uploaded.

## Stickbelievable: thin stickman redesign, rig v17 "Ink" (2026-12-25), APPROVED
- Owner: the original stickman was thinner, bring it back and perfect it. Sheets + 8 s motion test: `docs/stickbelievable/design-v17/`.
- Owner then asked for full realistic clothes, and brighter, closer, deeper scenes. Shown as stills: `4-wardrobe.png` (Kingfisher + Sully casts)
  and `5-scenes-before-after.png` (4 Kingfisher shots). Not animated yet, no video changed. Next if approved: rebuild Kingfisher (#27) in this look.
- Foot-slide check: worst 0.54 px per frame at 1080p. No video uses it yet. If approved: update CLAUDE.md patch rules, then build the next Short on it.

## Stickbelievable: two reference Shorts analysed (2026-12-25)
- Owner shared "Why Straight Pipelines Dont Work" (4.4M) and "The First Spacewalk Didn't Happen the Way You Heard" (125K). Findings: playbook 2f.
- Main gaps: our frames are darker, emptier and much calmer. PROPOSED, waiting for the owner: a still test of 3 Kingfisher shots with the
  brighter, closer, layered framing (same characters). No engine or look change made.
- Sully (#26) re-rendered after the cabin fixes: 54.4 s, 1080p60, no black or frozen frames, -15.6 LUFS, with and without music.

## New: "How We Ended Up" channel (2026-11-15): look APPROVED, "The Gallery"
- Plan: `../How-We-Ended-Up-Channel-Plan.md`. Style bible draft: `docs/howwe-style-bible.md`.
- Stills: `docs/howwe/board.png` (all three side by side + feed-size check), `docs/howwe/look-{A,B,C}-{frame,thumb}.png`.
- Code: `engine/howwe/lab.tsx`, composition `HowLab` (looks A-D; view=museum shows C vs D).
- Owner Q&A done: code-built by Claude; simple faceless people; same style + era tint; medium detail; premium ->
  **daylight gallery + dark spotlight reveal**. Recommendation written: `docs/howwe-visual-direction.md` (D1 The Gallery).
- Style frames v0.1 BUILT (2026-11-15): `docs/howwe/frames/{board,gallery,period,map,reveal,people,thumb}.png`.
  Kit: `engine/howwe/kit.tsx` (tokens, Gallery/Pillar/Plinth/LabelCard/Headline/Subtitle/ThenTint/RoomSign, PlasterHand,
  faceless Figure with 7 outfits x 7 poses, placeholder WorldMap); frames: `engine/howwe/frames.tsx`, composition `HowFrames`.
  Each still renders in ~10-15 s. Costumes, dates, map geography and map data are PLACEHOLDERS.
- GATE PASSED 2026-11-15: owner APPROVED the Gallery style frames. Locked: `engine/howwe/style-v1.0.json` (kit reads it),
  golden frames `golden/howwe-*.png` (in `golden/manifest.json`, SSIM 1.000 vs approved stills).
- 2026-11-15: owner OK'd Natural Earth download. Raw GeoJSON in `public/howwe/naturalearth/` (credited in CREDITS.md);
  `tools/howwe_map.py 110m|50m` -> `engine/howwe/data/world-{110m,50m}.json` (Equal Earth). `WorldMap` in kit now uses
  real countries (`cats` by ISO A3), graticule + Equal Earth outline; `projectEE(lon,lat)` for routes/pins.
  Owner APPROVED the real-geography map room 2026-11-15 (`docs/howwe/frames/map.png`, golden `howwe-map` re-approved).
  Eating-culture colours are PLACEHOLDER data.
- 2026-11-15: production kit v0.1 BUILT (owner asked "build the kit first"): guide `docs/howwe-kit.md`.
  motion.tsx (TIMING, Cam), objects.tsx (10 objects, <Exhibit> stands on plinth top), rooms.tsx (europe1500, china1500,
  today; people loop), templates.tsx (exhibits, period, map, reveal, cardFlip, today, titleWall), video.tsx (HowVideo:
  scene list + cut/dolly/door transitions), demo-scenes.json (placeholder), tools/howwe_storyboard.mjs.
  Storyboard stills: `docs/howwe/kit-v0.1/{scenes,transitions}.png`. Golden howwe check passes. No sound yet.
- 2026-11-15: owner OK'd a preview render. `out/howwe/kit-demo-720p.mp4` (1280x720, 40.9 s, 1228 frames) rendered in
  105 s = ~2.6 s per second of video (concurrency 2) -> a 12-min video ~31 min at 720p (1080p estimate ~1 h, unmeasured).
  QC: no black / frozen frames; contact sheet `out/howwe/kit-demo-sheet.png`. HowVideo now scales to any output size:
  render 720p with `--width=1280 --height=720` (`--scale=0.6667` fails: 720.036 px height).
- 2026-11-15: SOUND KIT built (owner: "add sound kit first"): `audio/howwe_sfx.py` (12 sounds + room tone + music bed,
  all synthesised), `tools/howwe_mix.py` (auto cues from the scene list, music hush on reveal, voice ducking, two-pass
  loudness). Demo: 44 cues, -15.4 LUFS / -1.4 dBTP (no voice). Listen: `out/howwe/kit-demo-720p-sound.mp4` (sound laid
  on the existing render) + `out/howwe/sound-sampler.wav` (each sound once; labels in sound-sampler.txt).
  HowVideo has an `audio` prop.
- 2026-11-15 owner feedback on sound: "too loud, wrong mood, can be better, add some dummy audio". Done (v2):
  all SFX gains roughly halved; new music A "Gallery piano" (72 bpm Dm Bb F C) + B "Quiet curiosity" (pizz, 84 bpm);
  placeholder narration `tools/howwe_voice.py` (Piper Ryan) from each scene's `say`; music ducks under voice (~20 dB below).
  Previews: `out/howwe/kit-demo-720p-voice-music-{piano,pizz}.mp4`, sampler `out/howwe/sound-sampler-v2.wav` (+ .txt).
  Mixes -15.1 / -15.2 LUFS, -1.2 dBTP. 
- 2026-11-15 owner: "find the reference channels, see what music or sound they are using". Researched:
  `docs/howwe-sound-sources.md`. Kurzgesagt = custom score (Epic Mountain); TED-Ed = commissioned studios
  (Wonder Boy Audio, Camp Studio); Johnny Harris = Epidemic Sound + Musicbed + Soundstripe + composer Tom Fox;
  Wendover = sound designers. Nobody uses synthesized music. Recommendation: human-made music (YouTube Audio Library
  free now, Epidemic Sound ~$9.99/mo later). `howwe_mix.py --music <file>` now accepts a downloaded track.
- 2026-11-15: owner chose the free YouTube Audio Library; signed in to the built-in browser. Claude read all 660 tracks
  (all no-attribution licence), shortlisted 8 instrumentals by labels, owner OK'd download. Files in
  `audio/library/howwe/` (git-ignored), licences + track ids in `audio/LICENSES.md`. Mixer: mood beds by scene
  (curious/soft/sparse, 1.5 s crossfades, RMS-levelled, ~21 dB under voice); fast O(n) smoothing (was minutes, now 14 s).
  Compare: `out/howwe/kit-demo-720p-music-yt1.mp4` (Behold The Mystery / Snowfall / Laniakea) vs `-yt2.mp4`
  (Frame-Dragging / Fascination / inner_outer). Owner then said: "forget the music for now".
- 2026-11-15 owner: "focus on the pacing and the retention". Built retention-first pacing (guide in docs/howwe-kit.md):
  script -> `tools/howwe_build.py` (placeholder voice, faster-whisper word times, scenes sized to speech) -> word-synced
  visuals (exhibits/map fills/camera visits/split/flip/reveal/marks), word-by-word captions, *emphasis* keyword pops +
  camera punch + tick, re-hook chip; `tools/howwe_pacing.py` checks R1-R5. Demo v2 (`engine/howwe/demo2-script.json`,
  hook-first): 36.3 s, 34 visual changes, longest gap 3.7 s, first pop 2.2 s -> all PASS (v1 failed R2 at 5.3 s).
  Composition `HowVideoBuilt` {slug}. Storyboard `docs/howwe/retention-v2/`.
- 2026-11-15: owner OK'd render. `out/howwe/demo2-720p.mp4` (36.3 s, 1089 frames) in 114 s = ~3.1 s per second of video
  (overlays cost ~20% vs 2.6); QC: no black/frozen frames, -14.8 LUFS. Sheet `out/howwe/demo2-sheet.png`.
  Known small issues: map legend touches the caption bar after the final pull-back; exhibit label cards get clipped at the
  frame edge while the camera visits an exhibit.
- 2026-11-15 owner: "still missing something" (music test didn't fix it). Diagnosis: no real content + flat voice.
  Wrote the REAL fact-checked opening of video 1: `videos/2026-11-15-howwe-forks-opening/{script.json,sources.md}`
  (chopstick share via Q. E. Wang; Venetian golden fork, 11th c., clergyman's "natural forks" via Nat Geo; Coryat 1608
  "Furcifer"; Yinxu bronze chopsticks c.1200 BC; fuel = "one popular theory"). Kit: golden two-pronged fork `fork2`,
  cardFlip custom labels, map pins + routes on words, legend optional. Build: 65.4 s, 12 scenes, 53 visual changes,
  R1-R4 pass, R5 6.06 s (0.06 over, accepted). Storyboard `docs/howwe/forks-opening/`.
- 2026-11-16: rendered `out/howwe/forks-opening-720p.mp4` (65.4 s, 326 s render = ~5 s per second of video: the map
  scenes are the slow part). QC: no black/frozen frames, -14.8 LUFS. Sheet `out/howwe/forks-opening-sheet.png`.
  Seen: keyword pops cover the exhibit label cards ("GOLDEN", "THREE"). Owner: "Yes, much better" (real content was the gap).
- 2026-11-16: FULL SCRIPT v1 for video 1: `videos/2026-11-16-howwe-forks-full/` (make_script.py -> script.json,
  narration.txt [spoken words only, for CapCut TTS], script.md [readable], sources.md [27 claims, TODOs marked]).
  6 chapters, 40 scenes, 655 words; thesis "Who does the cutting?". New objects: fork3, knifeRound, pasta, flatbread
  (stand-in for injera). Placeholder build: 3:39, 203 visual changes, longest gap 3.9 s; R4 1.3 s = placeholder-voice
  pause on "1669"; R5 6.17 s. Checker now lists every gap > 4 s. Not rendered. Length is SHORT vs plan (10-16 min):
  Owner asked for a demo: rendered `out/howwe/forks-full-720p.mp4` (3:39, 506 s render = 2.3 s per second of video),
  QC ok (no black/frozen, -14.8 LUFS); sheet `out/howwe/forks-full-sheet.png`. Seen: many frames are empty plinths or
  white cards (exhibits appear on late words; lots of cardFlips) -> visual variety is the weak spot for a longer cut.
  Owner asked for the expanded version: `videos/2026-11-16-howwe-forks-8min/` (58 scenes, 1010 words, +11 sourced
  claims: Rome/Byzantium, bring-your-own-knife, Catherine de' Medici myth, American cut-and-switch, Coryat's walk,
  Han/Ming chopsticks, Korean silver legend, Japan funeral rules, gursha). New rooms japan/ethiopia/india + outfits
  kimono/habesha/kurta + gursha "feed" pose (PLACEHOLDERS), ghost exhibits (faint silhouette before reveal),
  script-level voiceScale (1.15 = natural ~150 wpm). Built: 6:06 (not 8:00), R2 gaps up to 5.3 s, R5 7.0 s.
  1-minute clip rendered (owner asked for 1 min, not the whole): `out/howwe/forks-8min-1min-clip.mp4` (4:03-5:03,
  160 s render, -14.6 LUFS, QC ok).
- 2026-11-17: owner gave a MASTER SCRIPTWRITING SYSTEM (saved: `docs/howwe-scriptwriting-system.md`): 1,400-2,100
  words, everyday opening + contradiction, But/Therefore, "The Story You Heard", 2+ sources per key claim, QC pass.
  Rewrote video 1 to it: `videos/2026-11-17-howwe-forks-v3/` (narration.txt 1,592 words ~10.5-11 min; script.md with
  structure + QC answers; sources.md 28 claims, 6 TODOs). Spine: "where does the cutting happen" (kitchen/table/bread);
  new surprise: Brace's overbite theory. Not built into scenes yet. WAITING: owner approves the script.
- NEXT (was): asset kits (map: done; reference-based costumes; object library;
  scene templates; motion + transitions), then video 1 script "Why Half the World Doesn't Use Forks".

## Current: Review 2 (owner, 2026-11-10): "movement too little, video not engaging"
- Reference compared frame by frame: `out/review2/analysis.md`, `out/review2/reference-vs-ours.png`.
- Step 1 DONE (story + animation + props):
  - Action-first storyboard rules `docs/storyboard-rules.md` + checker in build_video (Short #1 v2 scores
    50% action shots vs the 80% rule).
  - Skeleton: elbows + knees, longer arms, root motion (travel / jump height), squash & stretch, body turn.
  - Held props (`engine/props/HandProps.tsx`): oar, lantern, life jacket, rope, binoculars, telegram,
    rulebook, rifle, rocket, whistle, hammer (pose.holdL / holdR).
  - 14 new actions: jump, leap, stumble, shove, pushed, climbin, row, throw, binoculars, lantern, rocket,
    crouch, surge, runacross (`node tools/actions.mjs --v2` -> out/phase4/actions-v2.mp4).
  - Owner picked TALLEST bodies (~3 heads) -> style v1.4 (`body` legScale 2.1 / torsoScale 1.3 / armScale 1.4);
    old cut templates auto-lift their cameras; golden frames re-approved; face check 6/6.
- Demo built: `videos/2026-11-10-action-demo/out/action-demo-720p.mp4` (14 s, 7 shots, storyboard check
  100% action): crowd surge, officer shove, climb into boat with life jacket, distress rocket, stoker sprint with
  lantern, boat lowering, man leaping. New props: DeckBoat, RocketFlare. Night made brighter (moonlit blue).
  Perf fix: shared texture copies (heavy shots 9 s/still instead of timing out); delayRender timeout 120 s;
  texture/sky loaders release their hold on unmount.
- Lessons: with ~3-head bodies in a 9:16 frame, over-the-shoulder shots fail (the near head fills the frame);
  use 3/4 front-side or side views; keep 1.2 m+ between characters who interact.
- Next (waiting on owner feedback): dense sets, framing rules, bigger effects.

## Paused: Phase 5 (Long-form pipeline), started 2026-11-10
- Owner decisions: topic = Titanic, full story; format = 16:9 landscape; owner records the narration.
  Outline + phase plan: `videos/2026-11-10-titanic-full/outline.md` (waiting for owner approval).
- Owner accepted Short #1 v2 at 720p ("video is fine, no 1080p needed") and moved on. Style v1.3 is now the
  approved look (git tag `style-v1.3`); golden frames re-approved; face check 6/6 presets.

## Done: Short #1 revision 2 (owner review, 2026-11-09/10)
- Task 1 DONE: face stripes = pen hatching aliasing (not shadow acne). Hatching off on heads, anti-aliased
  where used, shadow bias raised, `tools/facecheck.py` (all characters x presets) runs inside golden check.
- Task 2 DONE: 3 paper-panel faces (E/F/G) shown; owner chose to KEEP face D "Comic".
- Task 3 DONE: CC0 textures + skies (CREDITS.md), stronger DOF, film grade, preview quality mode, style v1.3.
- Task 4 DONE: camera grammar in style v1.3 (handheld drift, key-word push, motion blur), eye XCUs, top-down.
- Task 5 DONE: top sentence subtitles.
- Task 6 DONE: POV script approved 2026-11-10 (all facts sourced). New shots: insp-tilt, boats-20, crowd-2200,
  officer-wave (new character `officer`), boat-away. 29.8 s, 22 cuts (avg 1.35 s).
- 720p preview: `videos/2026-11-10-titanic-lifeboats-v3/out/preview-720p.mp4`, -14.0 LUFS, no black/frozen frames.
  v1 vs v2 sheet: `out/rev2/v1-vs-v2.png`.
- Render cost (720p): old Short 172 s for 31.8 s = 5.4 s per second of video; revision 187 s for 29.8 s =
  6.3 s per second (+16%, textures/skies/grade). 1080p estimate ~12.9 s per second (~6.4 min).
- 2026-11-10: owner supplied the narration (`voice-original.wav`, 31.7 s). Recording mode now aligns the
  whole script to the audio at once (robust beat starts). Preview with owner voice:
  `out/preview-720p-myvoice.mp4` (32.0 s, -14.0 LUFS, render 187 s). Limiter lowered to -2 dB for the final.
- WAITING ON OWNER: approve preview -> 1080p final; approve style v1.3 look -> re-approve golden frames
  (golden check now differs by design: no hatching, textures, grade).

## Earlier: PAUSED by owner (2026-11-09) at GATE 4
Video production is on hold. Nothing is pending in the background. When resuming: owner reviews the
GATE 4 preview + style v1.2 lighting, then 1080p final, then Phase 5 (long-form pipeline).

### GATE 4 (2026-11-09): 3-minute test video rendered from the scene file alone, not yet reviewed

### GATE 4 result
- `videos/2026-11-09-triangle-fire/out/preview-720p.mp4`: 2:49, 34 beats, 97 director-chosen shots,
  -14.0 LUFS, peak -1.4 dBFS, no black/frozen frames. 720p render ~12 min (137 ms/frame).
  Golden 14/14. Owner to approve: the video, style v1.2 (interior + fire presets). 1080p final after approval.


### Phase 4 decisions (owner, 2026-11-09)
- Bodies: keep code-built chibi bodies (no CC0 rigged models).
- Sound: procedural + small CC0 pack (list files and sizes before downloading).
- GATE 4 test video (3 min): Triangle Shirtwaist Factory fire, 1911 (fire exits, doors, sprinklers).
  Script + sources first, owner approval before building.

### Phase 4 progress
- 2026-11-09: script approved. Step 1 characters built: worker (shirtwaist, long skirt, Gibson/bun/braid
  hair, lashes), firefighter (1910s leather helmet, axe), owner (bowler, mustache, watch chain),
  Frances Perkins (stylised, wide hat, notebook), judge (robe, gavel). Worker crowds vary hair
  style/colour, blouse, skirt, height (`makeCrowd({kind: "workers" | "mixed"})`).
  Review: `out/phase4/lineup.png`, `out/phase4/turnaround-worker.png` (composition `Lineup`).
  Golden 14/14.
- 2026-11-09: owner approved CC0 sound download. 8 BigSoundBank CC0 files (13 MB) in
  `audio/library/cc0/bigsoundbank/`: sewing machines x2, fire x2, match, crowd, street, bell.
  Licences: `audio/LICENSES.md`. Named in `audio/library.json`; usable as `fx=<name>` (beds loop
  with crossfade to any length). No adult screams available there (only children), so screams stay
  procedural.
- 2026-11-09: step 2 actions. 16 core actions in `engine/characters/gestures.ts` (`ACTIONS`):
  walk, run, talk, point, panic, fall (cartoon slip onto the back), carry, climb, cheer, shiver,
  sew, rattle (locked door), pushbar, wave, facepalm, cower. Pose gained `roll`, `legs`, `sink`.
  Review: `node tools/actions.mjs` -> `out/phase4/actions.mp4` (animated 4x4) + `actions.png`.
- 2026-11-09: step 3 worlds. `engine/worlds/factory/Factory.tsx` (garment loft: 5 long tables of
  belt-driven machines, seats via `factorySeats()`, scrap bins, window walls, cast-iron columns,
  locked "WASHINGTON PL." door with padlock; `fire`/`smoke` 0..1), `stairwell/Stairwell.tsx`
  (landing, locked door that can shake, stairs, stair hole lit by fire from below, elevator cage,
  window with fire escape), `street/Street.tsx` (10-storey loft facade, top floors burn, iron fire
  escape, taller university building next door, horse-drawn steam pumper, ladder truck whose ladder
  stops at the 7th floor, cobbles, lamps). Fire/smoke fx: `engine/fx/Fire.tsx`.
  New style file **v1.2** = v1.1 + presets `interior` and `fire` (existing presets untouched;
  owner reviews at GATE 4). Review: `out/phase4/worlds-review.png` (composition `WorldTest`).
- 2026-11-09: steps 4-6. **Music**: 6 themes on one shared beat grid (light, tense, somber,
  investigate, ragtime, hopeful), level-matched within 1 dB, equal-power cross-fades
  (`audio/sfx.py`; O(n) smoothing so long videos build fast). **Small sets**: today's office
  (EXIT door with push bar, sprinklers that spray, alarm, extinguisher) and a 1911 courtroom.
  **Places + generic shots**: `engine/director/places.tsx` (spots, props with insert cameras,
  establishing views, camera zones) and `engine/director/shots.tsx` (establish, wide, medium,
  close, low, top, two, ots, insert, pov; angle fallback for tight rooms, from behind when facing
  a wall). **Director**: `tools/director.py` (phrases -> shots: new place = establish, prop words
  = insert, emphasis = punch-in close, question = low, else rotation; explicit `shot:` overrides;
  tiny cuts folded) + `src/compositions/Video.tsx` (camera moves inside a place, whip/flash/fade
  between places). Music only changes where a beat says `music:`; ambience beds per place.
- Test video scene file: `videos/2026-11-09-triangle-fire/scenes.txt` -> 34 beats, 97 shots,
  2:49 (voice_scale 1.08 for long-form narration).

### Phase 4 plan (2026-11-09)
Script draft: `videos/2026-11-09-triangle-fire/script.md` (~3:00, 21 checked claims, 9 sources).
Build order (each step shown to the owner as stills):
1. **Characters**: worker (shirtwaist blouse, long skirt, hair bun/braid variants), 1911 firefighter
   (helmet), factory owner (suit, bowler), Frances Perkins (hat), judge. Crowd = random mix of
   hair, colours, heights (`makeCrowd` variants).
2. **Core actions** (code, frame-driven): walk, run, point, talk, panic (have) + fall, carry,
   climb, cheer, shiver; story extras: sew, rattle-door, push-bar.
   Tone rule: nobody is shown jumping or dying; those beats use empty windows, smoke, slow camera.
3. **Worlds**: factory floor (machines, tables, scrap bins, windows), stairwell + locked door +
   elevator cage + exterior fire escape, street (10-storey facade, horse-drawn engine, short
   ladder, crowd). Small sets: courtroom, commission office, today's office (exit door, sprinkler).
4. **Generic shot templates (8)**: establishing wide, two-shot, over-the-shoulder, prop insert,
   crowd wide, POV, low hero, top-down. Placed by actor/prop names, not hard-coded coordinates.
5. **Sound library**: `audio/library.json` name -> procedural or CC0 file (+ variants);
   **music themes 6**: comedy pluck, tense pulse (have) + somber piano, investigation, period
   ragtime-style, resolve/hopeful.
6. **Director**: scene file lists place + actors + lines; it picks shots automatically
   (new place -> establishing, emphasis -> punch-in, prop words -> insert, speaker -> two-shot)
   unless a `cut:` overrides; chapters for long videos.
7. **GATE 4**: render the 3-minute video from the scene file alone. Estimate: 720p preview
   ~16 min, 1080p final ~35 min.


### GATE 3 result (2026-11-09, passed)
- Owner approved preview v2c ("Good, continue"). Final: `videos/2026-11-08-titanic-lifeboats-v2/out/titanic-lifeboats-v2-1080p.mp4`
  (not in git; 29 MB) + contact sheet `...-1080p-contact.png`.
- QC: 1080x1920, 30 fps, 31.8 s (953 frames), no black/frozen frames, -14.0 LUFS, peak -1.4 dBFS.
- **Render time: 1080p final 353 s (370 ms/frame)**; 720p preview 172 s (180 ms/frame).
- Usage at gate: Claude Pro plan, 5-hour window 12% used, weekly 2% used; session context 18%.
- Open before Phase 4: code-built bodies vs CC0 rigged models; optional CC0 SFX pack (real scream);
  owner's own voice recording (`--recording`).


### Phase 3 status (2026-11-08)
- Short v1 done end-to-end from `videos/2026-11-08-titanic-lifeboats/scenes.txt`:
  placeholder TTS → faster-whisper timings → 9 shot templates → 720p preview → 1080p final.
- Render times: 720p preview 198 s (181 ms/frame); **1080p final 366 s (334 ms/frame)**, 1,094 frames.
  QC: 1080×1920 30 fps, 36.5 s, no black/frozen frames, -15.3 LUFS, -1.5 dBTP. Golden check 14/14.
- Usage at this point: Claude Pro plan, 5-hour window 16% used, weekly 11% used; this session's
  context ~57% (565k tokens).
- Owner feedback: delivery and reveal are boring vs. reference Short (IdUVd-PXeC8). Full
  frame-by-frame analysis + plan: `videos/2026-11-08-titanic-lifeboats/review-vs-reference.md`.
  Key gaps: ~7× fewer shots (every 4.1 s vs ~0.6 s), slower narration (2.5 vs 3.7 words/s), no
  hook, characters barely act, no inserts, no SFX, sentence captions instead of word-by-word.
- Waiting on owner: approve script v2 + plan (micro-beats, camera kit, gesture kit, word captions
  = style v1.1, CC0 SFX/music + Piper voice downloads).

## GATE 2 (passed 2026-11-08)

### GATE 2 result (2026-11-08)
- Owner approved the look → **`engine/look/style-v1.0.json` is LOCKED** (git tag `style-v1.0`).
  Face Variant D "Comic" + ink hatching + head outline; PBR bodies; real depth of field.
- **14 golden frames** in `golden/` (deck × 4 presets, close-ups × 4 presets, wide shot,
  2 turnarounds, talking frame, 2 face sheets), listed in `golden/manifest.json`.
- Golden checker: `node tools/golden.mjs check` re-renders and compares (SSIM ≥ 0.985), writes
  side-by-side diffs to `out/golden-report/`. Baseline re-check: 14/14 SSIM 1.0000 (renders are
  deterministic). `approve` overwrites the baseline: owner approval only.
- Still open: code-built bodies vs CC0 rigged models (decide before Phase 4).

### Next: Phase 3 (First Short)
1. Draft 25–40 s script "POV: you're on the Titanic. Why weren't there enough lifeboats?" with
   sources → owner approval before anything else.
2. Placeholder TTS voice + faster-whisper word timings.
3. Scene file → 720p preview → 1080p final → GATE 3 (record render time + usage).

---
## History: Phase 2 iterations

### Look v0.2 (2026-11-08, after owner feedback "variant A, but closer to the reference channels")
Owner chose face **Variant A**, but wants the look closer to the reference images (big round head,
bold face, realistic materials, strong lens blur) "with a unique addition". Built `style-v0.2.json`:
- Big sphere head; Variant A features 24% bigger/bolder; face is a paper card wrapped on the head.
- Realistic (PBR) materials: cloth weave, leather, brass, metal; soft environment reflections.
- White 4-finger cartoon gloves; brown leather cap for the stoker.
- Real depth of field (postprocessing), sky painted into the 3D background.
- Keyword caption moved lower (y 1330 of 1920) so it doesn't cover faces.
- **Unique addition candidates** (switchable in `style.face.shading`):
  hatch = pen crosshatching on the shadow side of head/face that follows the real light;
  rim = face is a raised paper card with an ink edge. Review: `out/look2/options-4.png`
  (plain / hatch / rim / both) and `out/look2/presets-4.png` (both, in 4 presets).
- **Owner chose BOTH** (hatch + rim). Feedback "drawing feels drawn on the face" → added:
  relief (features pressed slightly into the surface, lit by the scene), soft occlusion around
  features, a shared surface sheen, cleaner lines (wobble 0.6, grain 0.1), and the Inspector's
  glasses are now a real 3D wire prop on the face. Review: `out/look3/compare-face.png`
  (before | after) and `out/look3/after-4.png`.
- Owner then asked for faces like the reference channels ("the face gives emotion and a comedic
  vibe") → new **Variant D "Comic"** (now the default for both characters): whole head is the face,
  big white eyes + dot pupils, expressive lids/brows, bigger mouths, ink silhouette outline,
  hatching runs continuously over head and face. Review: `out/look4/expressions-3d.png`
  (8 expressions) and `out/look4/presets-4.png`.
- Not yet updated to v0.2 framing: `StyleTest`, `FaceVariants`, `Turnaround` compositions.

### GATE 2: owner decisions needed (earlier list; face variant answered: A)
1. **Face variant**: A "Ink Dot", B "Bean & Blush" or C "Woodcut" (or a mix, e.g. "A eyes + C brows").
2. **Approve the look** (or list changes) → I save it as `engine/look/style-v1.0.json` and copy the
   approved stills to `golden/` as the first golden frames.
3. **Bodies: code-built vs CC0 models.** For speed and a consistent look I built the chibi bodies
   from simple shapes in code instead of restyling Quaternius/Kenney models (the locked plan).
   Code-built bodies can be animated from code (walk, point, panic, …). CC0 rigged models would
   need a download (I'll ask first) and bring ready-made animations. Decide before Phase 4.

Review files: `out/gate2/` (not in git; regenerate with the commands below).
- `face-variants.png`: Inspector + stoker in each face variant
- `faces/*.png`: full sprite sheets (8 expressions × [resting mouth + 5 talking mouths])
- `turnaround-inspector.png`: front / 3/4 / side / back
- `style-grid.png`: rows = variants A/B/C, columns = day / golden / storm / night
- `style-<preset>-<variant>.png`: full-size 1080×1920 stills
- `safe-area-check.png`: red = areas covered by the YouTube Shorts UI
- `talk-test-720p.mp4` (+ contact sheet): lip-sync from word timings (fake timings for now)

### Done (Phase 2, 2026-11-08)
- Style file `engine/look/style-v0.1.json`: toon ramp, ink/paper colours, face panel size,
  fake DOF, caption layout + safe area, 4 lighting presets.
- Face system (`engine/characters/face.tsx`): 3 variants × 8 expressions × 6 mouth slots, drawn as
  SVG with ink wobble + paper grain, exported to sprite sheets by `node tools/make-faces.mjs`.
  Per-character extras: Inspector glasses; stoker soot + stubble.
- Character bible (`engine/characters/*.json` + `bible.ts`): Inspector, Stoker.
- Chibi body (`Character.tsx`): ~2.5 heads, rounded "marshmallow" head with flush face panel,
  toon shading, no outlines, oversized peaked cap / flat cap, white gloves, clipboard, shovel.
  Faces glow slightly in dark presets so they stay readable.
- Lip-sync (`lipsync.ts`): word timings → mouth shapes (vowel-driven, min hold 0.07 s).
- World kit: ship deck (planks, railing, hull, deckhouse with windows/doors, lifeboats on davits,
  raked funnels, ventilator, night lamps) + toon sea + painted sky backdrop (sun, moon, stars,
  clouds) + rain fx.
- Caption system (`engine/captions/Captions.tsx`): top subtitle + centre keyword pop, auto-fits
  inside the Shorts safe area; optional safe-area overlay.
- Shot layer stack (`engine/shots/WorldShot.tsx`): backdrop → 3D → rain → grade → captions.

### Measured
| Render | Time |
|---|---|
| One 1080×1920 style still (deck + 2 characters + shadows) | ~3.5–4.5 s incl. startup |
| Talk test, 150 frames (5 s) at 720p | 14.1 s total |

### Known limitations (fine for now)
- Backdrops are painted in code (gradient sky, clouds). Painted/AI images can replace them later.
- Depth of field is "fake" (blurred backdrop + fog). Real lens blur later if needed.
- Lip-sync tested with generated timings; real faster-whisper timings in Phase 3.

### Next (Phase 3, after GATE 2)
1. Draft the Titanic lifeboats Short script (25–40 s) with sources → owner approval.
2. Placeholder TTS voice + faster-whisper word timings.
3. Scene file → 720p preview → 1080p final → GATE 3.

### Phase 1 summary (2026-11-08)
- Toolchain: Node 24.22, Python 3.12.10, FFmpeg 9.0.2, Git 2.56, faster-whisper 1.2.1,
  Remotion 4.0.541 + three 0.180 + R3F 9.3. WebGL via `--gl=angle` on the Intel UHD GPU.
- Speed: heavy 1080p scene ~0.1 s/frame + ~7 s startup; 2 workers best.
- GitHub: private repo https://github.com/saifullahraodev-prog/studio

### Open (optional)
- Make headless Chrome use the NVIDIA Quadro P620 (Windows Settings → Display → Graphics → add
  `chrome-headless-shell.exe` → High performance). Owner must do this; then I re-run `npm run gltest`.

### Short v2 (2026-11-08): owner approved script v2 + plan
- New: style v1.1 (word-by-word captions, accent colour; v1.0 untouched, golden frames unchanged),
  Piper offline voice (`models/piper/en_US-ryan-high.onnx`, owner-approved download), script↔audio
  alignment for cues/captions, procedural SFX + music bed (`audio/sfx.py`, no downloads),
  gesture kit (12 gestures, `engine/characters/gestures.ts`), finger-counting gloves, camera kit
  (punch-in, push, wide-lens, dutch), 27 cut templates (`engine/shots/cuts.tsx`), `ShortV2`
  composition with whip-pan blur + flash transitions, new props (boiler room, crate, certificate +
  APPROVED stamp, rubber stamp, mini boats, 3D labels).
- Result (720p preview): 32.9 s, 28 cuts (one every 1.2 s vs 4.1 s in v1), 3.1 words/s,
  -14.0 LUFS, no black/frozen frames, render 158 s (160 ms/frame).
- Files: `videos/2026-11-08-titanic-lifeboats-v2/` (scenes.txt, script.md, out/preview-v2-720p.mp4).
- Next: owner review of v2 preview → tweaks → 1080p final → GATE 3.

### Short v2b (2026-11-09): owner: "audio lags, transitions not smooth, stoker -> crunch stutters"
Causes found (not internet, not A/V sync: audio and video both start at 0, lengths match):
1. Music restarted its beat at every mood change (5.3 s, 26.9 s) -> rhythm stumbled.
2. Heavy ducking (ratio 5, release 0.35 s) -> music pumped up in every voice gap.
3. 2.2 s of dead air from reveal pauses (1.1 s around "Then... CRUNCH").
4. Whip slid the picture off-screen over black; 0.3 s shots were almost all blur.
Fixes: one continuous beat grid for the music (kick + hat groove, moods cross-fade 0.35 s);
gentle slow ducking; pauses cut to 0.08-0.3 s and reveal lines snap onto the beat; a riser fills
the gap into CRUNCH; same-place shots now join with a 7-frame camera move (no cut); place changes
whip with both shots sliding together (no black). `cutSet()` in `engine/shots/cuts.tsx`.
Result (720p): 31.8 s, -14.0 LUFS, LRA 2.5 LU, no black/frozen frames, render 166 s. Golden 14/14.
File: `videos/2026-11-08-titanic-lifeboats-v2/out/preview-v2b-720p.mp4`.

### Short v2c (2026-11-09): owner: "whoosh too loud/repetitive; crash audio sounds cut; reference scream"
- Voice clips started/stopped on non-zero samples (tiny clicks at every line join, 3 in a row at
  the crash) -> 12 ms fade-in / 30 ms fade-out per line.
- Crash: new `impact` sound (crack + deep boom + hull groan + reverb tail, 2.8 s) bridges into
  the next shots; synthesized distant crowd `scream` 0.55 s after the hit. `fx=impact+scream`.
- Whooshes: half as loud, 4 rotating variants, and only where the picture whips to a new place
  (same-place camera moves are silent): 23 sound events instead of 27.
- Music: no ducking (steady level ~18 dB under the voice), low drone under the tense pulse,
  light/tense beds level-matched. Shared place map `engine/shots/sets.json`.
- Result: 31.8 s, -14.0 LUFS, LRA 2.0 LU, no black/frozen frames, render 172 s, golden 14/14.
  File: `videos/2026-11-08-titanic-lifeboats-v2/out/preview-v2c-720p.mp4`.
- Note: scream/impact are synthesized in code; a real CC0 recorded scream would sound better
  (needs a download -> ask owner).

## 2026-11-10: "The Flamethrower Trap" Short (dramatized, owner's voice)
- Follows the reference Short's story (owner decision), marked as dramatized in `script.md`.
- New: trench world (`engine/worlds/trench/Trench.tsx`), soldiers `tommy`/`enemy`/`flamer` (Brodie + steel
  helmets, webbing, fuel tanks), flamethrower lance, `TrenchProps.tsx` (machine gun, fire jet, muzzle flash,
  falling rifle), 8 new gestures, 11 action shots, `tr=hard` cut, `mgburst` sound, `fx=name:dur` crop.
- CC0 textures Ground054 + Fabric026 (ambientCG) added to `CREDITS.md`.
- Preview: `videos/2026-11-10-hooge-flamethrower/out/flamethrower-trap-720p.mp4` (21.2 s, -14.2 LUFS,
  11/11 action shots). Waiting for owner feedback.

## 2026-11-10: line-by-line workflow ("Trench Trap")
- Owner's new step: decide and build ONE narration line at a time (scenes per line chosen by the owner),
  preview each line, then record the whole voice at the end. Plan + status: `videos/2026-11-10-trench-trap/lines.md`.
- Line 1 "Enemy soldiers trap you in a trench." -> `enemies-advance` + `you-surrounded`; preview
  `out/line1-720p.mp4` (placeholder voice, 1.1 s cold-open `lead:`). Waiting for owner feedback.

## 2026-11-11: Trench Trap lines 1-6 done (three.js); Blender test started
- Lines 1-6 approved one by one, following the reference; line 7 (machine gun) paused by owner.
- Owner asked why it still differs from the reference: answer = assets + lighting/renderer (see chat).
- Blender 4.5.16 LTS (owner-downloaded, signature checked: Blender Foundation) unpacked portable to
  `D:\Blender\Blender Foundation\Blender 4.5lender.exe` (893 MB, no system install).
  Headless works; Cycles sees the Quadro P620 (CUDA/OptiX). First test (`blender/test_soldier.py`):
  chubby Mixamo soldier + move + photo sky + mud, 540x960: Cycles GPU 64 spp 16 s/frame,
  Eevee ~50 s first frame (shader compile). Next: docs/blender-test-plan.md Step 1 (the world).

## 2026-11-12: switch to Blender (owner decision)
- 3-shot Blender test done (`out/blender/blender-test-3shots.mp4`, compare sheet): Blender wins on world, light, fire;
  framing/character size/run stutter to fix. Owner: "Yes, switch to Blender".
- Plan: fix run stutter + foot sliding, body smoothing + cloth folds, bridge Blender frames into Remotion for
  captions/sound, then rebuild Trench Trap lines 1-6 (already approved in three.js) shot by shot, stills first.

## 2026-11-12: new project for the owner's live channel "The Ship Guy" (Option A, 2D)
- Owner picked Option A: their 2D stick-figure images + code-animated graphics (counters, maps, size bars),
  captions, SFX, music; 16:9 long-form. Separate from the 3D/Blender "Rules written in disaster" work.
- First video: "The Biggest Ship Ever Built Was Bombed — Then Came Back" (Seawise Giant), ~7:00.
  `videos/2026-11-12-seawise-giant/script.md` (draft v1, sources + fact notes) and `shots.md` (16 images for the owner).
- GATE passed 2026-11-12: owner approved script v1. Next: owner makes images + records voice.wav; I build the 2D
  composition + graphics, storyboard stills, 60 s test render (only after owner OK).
- 2026-11-12: owner asked me to draw the images myself (they supply audio). Owner's 11 stick-figure poses
  (`D:/YouTube_Production/TSG_001_Container_Ships/03_Assets/Stickmen`) cut out to transparent PNGs with
  `tools/cutout.py` -> `public/shipguy/stickmen/`. Code-drawn 2D art kit `engine/shipguy/art.tsx` (sky, sea,
  tanker, jets, missile, boom, flames, smoke, Petronas Towers, tiny workers) + 4 test scenes
  `engine/shipguy/scenes.tsx` (composition `ShipGuyScene`, 1920x1080). Review sheet:
  `videos/2026-11-12-seawise-giant/style-test-4-frames.png`. Plain narration for recording: `narration.txt`.
- GATE: waiting for owner OK on the drawn style + owner's voice recording.
- 2026-11-12: owner sent a CapCut TTS voice (`voice-source.mp3`). It also read the instructions + [section headings]
  from narration.txt aloud -> cut out (20.7 s + 3 leftovers, checked by re-transcribing each cut); clean
  `voice.wav` = 6:14 (raw kept as `voice-raw.wav`). 72 beats in `beats.txt` (template + caption + words), timed by
  `tools/shipguy_timeline.py`, mixed (voice + procedural music moods + SFX) by `tools/shipguy_mix.py` ->
  `public/shipguy/seawise/{timeline.json,mix.wav}`. 30 templates in `engine/shipguy/templates.tsx`; compositions
  `ShipGuyVideo` (full) and `ShipGuyBoard` (storyboard pages). Storyboard: `videos/2026-11-12-seawise-giant/storyboard/`.
- Lesson: narration files meant for TTS must contain ONLY the spoken words (no headings/instructions).
- Owner OK'd storyboard -> 60 s test (2.5 min render) -> owner OK'd full render. Fixes after QC: explosion fades,
  every shot drifts (scale 1->1.045 over the beat) so freezedetect finds no still >2 s.
- DONE 2026-11-12: `videos/2026-11-12-seawise-giant/out/seawise-giant-final.mp4` (1080p30, 6:15, -14.9 LUFS,
  0 black, 0 frozen; ~15 min render). Render: bundle, then `node tools/run.mjs render .cache/bundle ShipGuyVideo <out> --props=<{"slug":"seawise"}>`.

## 2026-11-12: The Ship Guy long-form #2 "Every Level of Ship Engine" (script draft v1)
- `videos/2026-11-12-ship-engines/script.md` (8 levels: outboard -> tug -> Wartsila 31 -> LM2500 -> Icon of the Seas
  -> Nimitz A4W -> RT-flex96C; sources + 11 fact notes) and `narration.txt` (spoken words ONLY, for CapCut TTS).
  1,017 words ~5:45 at the CapCut voice pace (~177 wpm measured on Seawise Giant).
- GATE passed 2026-11-12: owner approved script v1. Next: owner records voice (CapCut, narration.txt); I build new templates (engine cut-aways,
  piston/crankshaft, tug top-down, carrier plant) on the existing 2D pipeline.

## 2026-11-12: The Ship Guy long-form #3 "Ever Given in Suez" (script draft v1)
- Owner asked for a new 10–12 min video; picked The Ship Guy + Ever Given (2021 Suez blockage).
- `videos/2026-11-12-ever-given/script.md` (10 sections: hook, the ship, the canal, the grounding, the digger, the
  traffic jam, the salvage, why it happened (bank effect + Panama 2023 report), impounded, canal widening; sources +
  8 fact notes) and `narration.txt` (spoken words ONLY, for CapCut TTS). 1,967 words ~11:00 at ~177 wpm.
- GATE passed 2026-11-12: owner approved script v1. Next: owner records voice (CapCut, narration.txt); I build new
  templates (top-down canal + wedged ship, queue map, dredger cutaway, tug pull, bank-effect diagram) on the 2D pipeline.
- 2026-11-12: owner's CapCut voice for engines (5:45, clean: no headings read). 57 beats (`beats.txt`), 16 new templates
  in `engine/shipguy/templates2.tsx` (piston, crank, engine, rpm, ladder, outboard, tug, ropecars, ferry, destroyer,
  jet2ship, cruise, carrier, emma, direct, versus) + StatX icons. Timeline/mix: `public/shipguy/engines/`.
  Storyboard: `videos/2026-11-12-ship-engines/storyboard/`. GATE: waiting for owner OK -> 60 s test render.
- 2026-11-12: owner sent CapCut voice in 2 parts (part 1 = exactly 10:00 CapCut limit, cut cleanly between sections 8 and 9).
  CapCut mp3s have one broken 26 ms frame at many sentence pauses (harmless); decoded with gaps filled
  (`aresample=async=1`), joined with a 0.55 s pause -> `voice.wav` 10:57. `words.json` = 1,927 words (faster-whisper small).
- Owner asked for the Ship Guy to be animated (not the same still images). New code puppet `engine/shipguy/guy.tsx`
  (posable joints, face parts, blinks, talk mouth, hat pop-off, props, emotes, walk cycle, hand-drawn line wobble) +
  test lab `engine/shipguy/guyLab.tsx` (composition `GuyLab`, demos hello/shock/point/think/push/dig, `sheet=true` = contact
  sheet, `demo=model` = owner's images vs puppet). Stills in `videos/2026-11-12-ever-given/guy-test/`.
- Owner OK'd a test render: 6 GuyLab demos (~75 s render total) joined -> `videos/2026-11-12-ever-given/out/guy-test-all.mp4`
  (1080p30, 25.3 s, silent, no black/frozen stretches).
- 2026-11-13 owner: "move smoother" + "less outline wobble" -> pose easing = gentle bezier ease-in/out, no overshoot,
  every pose change 1.6x longer (`SLOW`), softer pop-ins, smaller walk bounce, calmer talk mouth; line wobble 1.2 px
  (was 2.6) changing every 8 frames (was 4). Mug now leaves the hand before the jump. -> `out/guy-test-v2.mp4`.
- 2026-11-13 owner (screenshots of v2): resting hands showed as black blobs in the middle of the vest. Fixed poses:
  point = free arm hangs at the side; hipWave = fist on the hip beside the vest; chin = elbow out, fist under the jaw, other
  arm relaxed (no arms across the chest). Rule for new poses: free hands never rest on the vest front.
  -> `out/guy-test-v3.mp4`. GATE: waiting for owner feedback on v3.
- DONE 2026-11-13: `videos/2026-11-12-ship-engines/out/ship-engines-final.mp4` (1080p30, 5:47, -14.5 LUFS, 0 black,
  0 frozen) + 3 thumbnails (`thumbnails/`), `ship-engines.en.srt` (124 cues), `youtube-upload.txt` (title, description,
  chapters, tags). Year cards (raw=1) no longer count up.
- NOTE: another session (Ever Given video) shares this repo and rebuilt `.cache/bundle` mid-render, which killed the
  first full render. Ship Guy renders now use their own bundle: `.cache/bundle-shipguy`
  (`node tools/run.mjs bundle src/index.ts --out-dir=.cache/bundle-shipguy`).
- 2026-11-13 owner: "Yes, plan full video" (puppet v3 approved). Plan draft v1: `beats.txt` (110 beats, every narration word
  in order, timed by `tools/shipguy_timeline.py` -> `public/shipguy/evergiven/timeline.json`, 10:59), `plan.md` (overview: gags,
  15 new templates: canal, side, guy, bridge, map, money, dial, tower, boxline, dredger, pools, moon, bankfx, report, lake;
  reused stat + endcard) and `plan-shots.md` (row per shot; Ship Guy in 74/110, 35 of them `corner=` reactions).
  GATE: waiting for owner approval of the plan. Templates not built yet.
- 2026-11-13 owner approved plan v1 -> BUILD: `engine/shipguy/templates3.tsx` (canal, side, guy, bridge + Ship Guy acting
  library `act()`, `CornerGuy`) and `templates3b.tsx` (map, money, dial, tower, boxline, dredger, pools, moon, bankfx, report,
  lake, endcard2). Puppet: outfits pilot/captain, props phone/hammer/rod, `talkFrom()` mouth driven by real word spans
  (timeline.json beats now carry `words`). `Tpl` gets optional `w`. Mixer: SFX for the new templates; mix.wav 658.7 s, -15.0 LUFS.
  Storyboard (7 pages, 1 still per shot at 60%): `videos/2026-11-12-ever-given/storyboard/`.
- 2026-11-13 owner OK'd storyboard -> 60 s test (`out/test-60s.mp4`, frames 0-1799, 104 s render, -15.2 LUFS, no black/frozen).
- 2026-11-13 owner on the test: "long still shots", Ship Guy "too static", "corner guy distracting". Fixes: 11 long shots
  split (121 beats, avg 5.4 s; hook question becomes a 3-shot montage); corner guy kept only for 3 gags (369 ships, $916M
  faint, deal cheer); host shots now change gesture at every spoken phrase (`phraseStarts`, `GEST` in templates3.tsx), nod
  with the words, shift weight, and cut in closer (1.38x) on every other phrase. Re-mixed; `out/test-60s-v2.mp4` (-15.2 LUFS,
  no black/frozen).
- DONE 2026-11-13: owner OK'd full render -> `videos/2026-11-12-ever-given/out/ever-given-final.mp4` (1080p30, 10:59,
  -15.0 LUFS, peak -4.4 dBFS, 0 black, 0 frozen; render 21 min; 240 MB). Extras 2026-11-13: `ever-given.en.srt` (255 cues, words match narration), `thumbnails/thumb-A/B/C.jpg`
  (`engine/shipguy/ThumbEG.tsx`, composition ShipGuyThumb v=EGA/EGB/EGC), `youtube-upload.txt` (title, chapters, sources, tags).
  Owner: thumbnails "not convincing" -> v2: hand-made 3D perspective aerial (`Aerial` in ThumbEG.tsx: ship with hull height,
  container stacks, bridge tower, queue to the horizon) = thumb-D (recommended) / thumb-F; redone bow+digger = thumb-E.
  Owner: "simple yet impactful, no 3D, keep the video format, high CTR" -> v3 flat: thumb-G "STUCK!" (ship jammed across
  the canal + big shocked Ship Guy, recommended) and thumb-H "MOVE!" (Ship Guy pushing the stuck hull).

## 2026-11-13: The Ship Guy long-form #4 "Every Level of Ship by Cost" (script draft v1)
- Owner picked the topic. `videos/2026-11-13-ship-cost/script.md` (9 levels: $2k jon boat -> V12 outboards -> used Damen
  tug EUR4-6M -> ULCS ~$242M -> LNG carrier ~$245M -> Azzam ~$600M (reported) -> Icon of the Seas ~$2B -> Virginia SSN
  ~$4.5-5B -> USS Gerald R. Ford ~$13B; 19 fact notes, 2026 prices) + `narration.txt` (spoken words only, ~5:13).
- GATE passed 2026-11-13: owner approved script v1. Next: owner records voice (CapCut, narration.txt).
- ERRATUM found for #2 (engines): narration says the 600 hp V12 outboard "weighs about as much as a small car"; it is
  ~570 kg (about half a small car). Not yet fixed in `ship-engines-final.mp4` (needs one re-voiced line + re-render).
- 2026-11-13: owner sent the CapCut voice for #4 (5:14, clean) and asked: "make it engaging, keep the music light, use
  sfx, retention to maximum" (saved as a standing rule in memory). Built for retention: 83 beats (avg 3.8 s, max 7 s),
  animated Ship Guy host (`guy` from templates3) on talking lines + climbing the price ladder, a swinging price tag with
  ka-ching on every price, light/hopeful music only, 199 sound events (was 83 on #2). New `engine/shipguy/templates4.tsx`
  (tag, pladder, vsyacht, permetre, stack, factory, listing, cold, slot, sub, kilo, fleet, endhire); `tools/shipguy_words.py`
  (permanent word-timing tool; the old one lived in .cache/tmp and got cleaned). Storyboard:
  `videos/2026-11-13-ship-cost/storyboard/`. GATE: waiting for owner OK -> 60 s test.
- NOTE for the Ever Given session: TEMPLATES3 registers `bridge`, which replaces Seawise Giant's `bridge` scene; re-rendering
  Seawise Giant would now show the Ever Given bridge for beats 13 and 36.
- 2026-11-13 owner on the 60 s test: boats look "very low effort and unrealistic". Owner chose direction A: all ships
  redrawn detailed in `engine/shipguy/ships_hd.tsx` (BoxShipHD, LngHD, YachtHD, CruiseHD, CarrierHD, SubHD, TugHD, JonHD,
  V12HD: gradients, plating, boot-top, antifouling, rust streaks, windows, lifeboats, railings, real ship parts). The old
  names in templates2 (BoxShip, TugArt, CruiseArt, CarrierArt, stat icon outboard, rear-view V12s) and templates4 now
  draw the HD ships, so every video that uses them gets the new look. Gallery composition `ShipLook`
  (`storyboard/ships-hd-gallery.png`). Storyboard re-rendered. GATE: owner OK -> new 60 s test.
- DONE 2026-11-13: `videos/2026-11-13-ship-cost/out/ship-cost-final.mp4` (1080p30, 5:15, -14.7 LUFS, 0 black, 0 frozen;
  detailed HD ships). Upload kit: 3 thumbnails (`thumbnails/`, compositions ShipGuyThumb v=cost1..3 in
  `engine/shipguy/ThumbCost.tsx`), `ship-cost.en.srt` (113 cues), `youtube-upload.txt` (title, description, 11 chapters,
  price list, sources, tags).

## 2026-11-13: second channel research, "BACKWARDS" (where things really come from)
- Owner picked the Backwards idea for a second channel; research only: `docs/channel-backwards-research.md`
  (competition, format rules, sourced topic bank, risks). Finding: topic proven (TED-Ed t-shirt 3.5M) but flooded by
  new low-view faceless channels; backwards + "twist stop" format unused. Suggested test: Apple + Fish Shorts.
- 2026-11-14: style bible draft `docs/backwards-style-bible.md`; owner picked look **A "Cardboard world"**.
  First stills built in code: `engine/backwards/{art,parcel,lab}.tsx` (kraft paper, tape, worn stamps, labels, cut-paper
  factory, lights/baubles; host "Parcel" with 7 poses + stamp progression), composition `BackLab` (view=sheet|frame|thumb).
  Review sheet `docs/backwards/backwards-look-A.png`. GATE: owner to approve look + host + thumbnail, choose channel name.

## 2026-11-16: The Ship Guy long-form #5 "The Tiny Mistake That Brought Down a Bridge" (Dali / Key Bridge, script draft v1)
- Owner picked The Ship Guy + Dali vs Baltimore Key Bridge. `videos/2026-11-16-dali-bridge/script.md` (8 sections, ~1,090 words ~6:10, sources,
  9 fact notes) + `narration.txt` (spoken words only). Hook built on the Seawise retention lesson: story + twist (a plastic
  label) with the story starting by ~0:35, no spec-sheet. Serious tone in the collapse sections (6 deaths, no gags).
- 2026-11-16 owner asked for 10-12 min -> script v2 expanded to ~1,950 words (~11:00) with researched beats: stopping/anchor +
  three ship lengths, the search, the 1980 Sunshine Skyway precedent (35 dead, origin of the 1991 rules), breakers in manual
  (58 s vs 10 s), finding the wire took a month, the port cut off + Chesapeake 1000 (CIA submarine past), temporary channels,
  the anthem-name buoy, Dali repaired in China and back in service Jan 2025. 14 fact notes.
- GATE passed 2026-11-16: owner approved script v2. Next: owner records voice (CapCut, narration.txt; CapCut cuts at 10:00, so
  expect 2 parts); I build the shot plan + new templates (night bridge, blackout cut-away, truss collapse, terminal block, crane).
- 2026-11-16: owner sent the CapCut voice in 2 parts (10:03 + 0:52), joined cleanly at "…responsible." -> `voice.wav` 10:56,
  `words.json` (1,931 words, matches the script apart from number spellings). Shot plan v1: `beats.txt` (161 beats, avg 4.1 s,
  every word in order) -> `public/shipguy/dali/timeline.json`; `plan.md` + `plan-shots.md` (Ship Guy in 74 shots, in-scene only;
  sections 3-4 quiet, no gags).
- 2026-11-16 owner approved the shot plan -> BUILD: `engine/shipguy/templates5.tsx` (night, truss + KeyBridge collapse, topd,
  dali [BoxShipHD named DALI, darkened with a CSS brightness filter], wheel) + `templates5b.tsx` (power, wire, anchor, radio,
  under, memorial, risk, skyway, ntsb, clocks, pump, port, crane, blast, price, usmap [real US outline], fort, route, endcard5).
  Puppet: shades + magnifier/label props; acts pinch/fold/salute/brake/ears/magnify/pushslide/cool/notes/sad; host bg=river.
  Mixer: music=quiet (light theme at 22%) + SFX for the new scenes (no comic sounds in the serious beats). mix.wav 657.1 s,
  -15.0 LUFS, 224 events. Storyboard 11 pages: `videos/2026-11-16-dali-bridge/storyboard/`.
- 2026-11-16 owner OK'd storyboard -> 60 s test `out/test-60s.mp4` (frames 0-1799, 132 s render, -15.3 LUFS, no black/frozen).
- 2026-11-16 owner on the test: "the start has some gaps", "add proper subtitles", rest awesome -> new `tools/shipguy_tighten.py`
  (CapCut pauses > 0.6 s cut to 0.4 s, 63 pauses / 28.4 s removed, originals kept as voice-raw.wav + words-raw.json;
  video now 10:28), new `tools/shipguy_subs.py` -> `public/shipguy/<slug>/subs.json`, drawn by `Subtitles` in Video.tsx
  (sentence cues, 1-2 lines, one yellow word at a time; loaded only if subs.json exists). Cut fade-in softened (no dark dip).
  30 s demo `out/demo-30s.mp4` (-15.4 LUFS, no black/frozen).
- DONE 2026-11-16: `videos/2026-11-16-dali-bridge/out/dali-bridge-final.mp4` (1080p30, 10:29, -15.0 LUFS, peak -4.3 dBFS,
  0 black, 0 frozen; render 31 min; 222 MB). Known cosmetic nits: one long subtitle cue falls back to a wide 2-line box
  ("And nobody went back…"), and the in-scene hint text in the wire scenes (y=900) sits just above the subtitle box.
  Upload kit 2026-11-16: `dali-bridge.en.srt` (233 cues, words match), thumbnails A "THIS?!" (recommended) / B "NO POWER" /
  C "4 MINUTES" (`engine/shipguy/ThumbDali.tsx`, ShipGuyThumb v=DA/DB/DC), `youtube-upload.txt` (title, 10 chapters, facts, sources, tags).

- 2026-11-16 owner on the final: "music too loud and annoying throughout", odd crew hats, "6 people died" visual not understandable,
  "some visuals don't make sense according to the audio". Fixes: `tools/shipguy_mix.py --tracks calm` = real YouTube Audio Library
  tracks (Laniakea tense / Behold The Mystery main / Snowfall quiet / Fascination hopeful), music at 0.075 + ducked ~6 dB under the
  voice (old code bed at 0.16, no ducking). New outfits in guy.tsx: pilot = dark PILOT jacket, no hat; officer = white shirt +
  shoulder boards; coverall = deck crew; road = lime vest + yellow hard hat (road workers no longer look like the Ship Guy).
  Full shot-vs-narration audit -> fixed shots 4 (deck crew fading), 6/126 (wire + label next to a fingertip), 11 (leaving the lit
  port), 25/68 (deck close-up `DeckCrew`), 73 (yellow hard hats + candles, broken bridge behind), 74-77 (real divers, 2x),
  127/140/141 (`TrussPiece` on the bow), 132 (crew cutting with torches). Stills in `videos/2026-11-16-dali-bridge/fixes/`,
  music sample `fixes/music-check.mp3`.
- 2026-11-16 owner: "remove the music and just focus on the video and sfx, nothing else is needed" -> `--tracks none`
  (voice + SFX only, -14.9 LUFS); standing rule for future Ship Guy videos. Sample `fixes/no-music-check.mp3`.
- DONE v2 2026-11-16: `videos/2026-11-16-dali-bridge/out/dali-bridge-final-v2.mp4` (no music, voice + SFX, fixed visuals;
  1080p30, 10:29, -15.0 LUFS, peak -4.3 dBFS, 0 black, 0 frozen; render 27 min; 225 MB). Use v2 for upload (v1 kept until owner says delete).

## 2026-11-20: The Ship Guy long-form #6 "Napoleon Surrendered to THIS Ship" (HMS Bellerophon, script draft v1)
- New machine setup (D:\Studio Project\studio): npm packages, Python 3.12, FFmpeg 9.0.2, faster-whisper 1.2.1 installed; Blender skipped.
  NOTE: `engine/backwards/` is missing from the repo, so `src/index.ts` fails to bundle; a 30 s demo was rendered from a local
  entry `out/demo/index.tsx` (ShipGuyVideo only) -> `out/demo-30s-shipcost.mp4` (1080p30, -14.8 LUFS, no black/frozen).
- Topic research (YouTube view counts 2026-11-20): Napoleon is hot (Epic History Waterloo 994K / 4 weeks, History Matters 1.5M / 13 days)
  but the Bellerophon surrender has almost no coverage (best 7.8K views). Owner picked it.
- `videos/2026-11-20-bellerophon/script.md` (9 sections, ~1,710 words ~9:30, 12 fact notes, sources; main source Maitland's own
  narrative 1826) + `narration.txt` (spoken words only). Voice + SFX only, no music. Hedged lines: chalkboard (secondary source only),
  drowning count (sources differ).
- GATE passed 2026-11-20: owner approved script v1, title A "Napoleon Surrendered to THIS Ship… Then 8,000 People Rowed Out
  to Stare". Next: owner records voice (CapCut, narration.txt; expect 2 parts if CapCut cuts at 10:00), then I build the shot plan.
- 2026-11-20 owner sent the voice (one file, 10:38, 24 kHz mono; original kept as `voice-source.wav`) -> `voice.wav` (48 kHz),
  `words.json` (faster-whisper small, 1,702 words; matches narration.txt apart from number spellings; one dropped word "British"
  at ~4:50). `shipguy_tighten.py`: 79 pauses > 0.6 s cut to 0.4 s, 28.2 s removed -> 10:10 (originals voice-raw.wav / words-raw.json).
  Voice loudness -19.3 LUFS (the mixer normalises later). Next: owner spot-check, then shot plan (beats.txt -> timeline.json).
- 2026-11-20 owner OK'd the voice -> shot plan v1: `beats.txt` (147 beats, avg 4.2 s, max 7.2 s, every word in order) ->
  `public/shipguy/bellerophon/timeline.json` (611 s); `plan.md` + `plan-shots.md` (Ship Guy in 27 shots as a time-traveller inside
  the scenes; quiet beats for the drowning and the farewell; voice + SFX only). Needs a new age-of-sail kit
  `engine/shipguy/templates6.tsx` (~25 scene types, Bellerophon 74 HD ship, Napoleon + Maitland characters).
  GATE passed 2026-11-20: owner approved the shot plan ("Approved, build it"). Next: build templates6 + characters, storyboard.
- 2026-11-20 BUILD: new age-of-sail kit `engine/shipguy/sail.tsx` (parametric SailShip: 74 / 120 / frigate / brig / sloop, falling
  masts, damage, open gun ports with faces, prison hulk; SternView with repaintable name; RowBoat, Mini crowd people, TopShip,
  TopBoat, flags uk/fr/dk/white), new 1815 outfits in `guy.tsx` (napoleon, rn, admiral, marine, tar, gent; existing outfits
  unchanged), `engine/shipguy/templates6.tsx` (26 scene types: port1815, barrel, rowout, bello, map1815 [old-style Atlantic map],
  nile, trafalgar, waterloo, nap, maitland, plans, letter, race, boarding, marines, cabin, stern, devon, crowd, painter, decision,
  cage, lawyer, farewell, hulk, endcard6), registered in templates.tsx; GuyT got a `prop=mitre` gag.
  Storyboard (10 pages, one still per shot): `videos/2026-11-20-bellerophon/storyboard/`, one round of fixes applied.
  NOTE: rendered through a local entry `out/sg/index.tsx` (src/Root.tsx cannot bundle while engine/backwards is missing).
  GATE passed 2026-11-20: owner approved the storyboard. Next: SFX mix (voice + SFX, no music), 60 s test.
  (golden.mjs check not run: it does not cover Ship Guy scenes and cannot bundle while engine/backwards is missing.)
- 2026-11-20 SOUND: new procedural 1815 sounds in `audio/sfx.py` (cannon, creak, knock, splash, oars, drumroll, shipbell, quill,
  sea_bed); `tools/shipguy_mix.py` got events6/beds6 for the video #6 templates (sea wash under sea/deck shots, the CC0 crowd
  recording under the Plymouth crowd, no whoosh on the quiet beats). scipy installed (fast filters). Mix: `--tracks none`
  (voice + SFX, no music), 611 s, 348 events, -15.0 LUFS, peak -1.4 dBFS.
  60 s test `videos/2026-11-20-bellerophon/out/test-60s.mp4` (frames 0-1799, 1:42 render, -14.9 LUFS, 0 black, 0 frozen).
  Owner OK on the test ("Yes, full render").
- DONE 2026-11-20: `videos/2026-11-20-bellerophon/out/bellerophon-final.mp4` (1080p30, 10:11, -15.0 LUFS, peak -4.4 dBFS,
  0 black, 0 frozen; render ~16 min; 304 MB; voice + SFX, no music, no burned-in subtitles). `bellerophon.en.srt` (207 cues)
  for YouTube. Not done yet: thumbnails, youtube-upload.txt.
- Upload kit 2026-11-20: thumbnails A "THE EMPEROR?!" (recommended) / B "HE GAVE UP?!" / C "8,000 PEOPLE"
  (`engine/shipguy/ThumbBello.tsx`, ShipGuyThumb v=BA/BB/BC; `thumbnails/thumb-A..C.jpg` 1280x720), `youtube-upload.txt`
  (title + 3 alternatives, 9 chapters, key facts, 8 sources, tags, SRT + end-screen notes).

## 2026-11-27: Rules Written in Disaster, long-form #1 "The Titanic Fix That Backfired" (SS Eastland, 1915), script v1
- Brief from the owner: `D:\THE SHIP GUY\claude-code-video2-eastland-prompt.md`. Branch `video/eastland` (from video/bellerophon).
- Research: `videos/2026-11-27-eastland/research.md` (every fact with 2+ sources or marked ⚠️; corrections to the brief:
  Peter Boyle was from SS Petoskey; nickname "Greyhound of the Lakes"; Roosevelt trip worded as "a secret wartime trip the
  papers called a fishing holiday"; no exact lifeboat count on screen; "over ten thousand tons" not "10,000 tons and upwards").
- Script v1: `videos/2026-11-27-eastland/script.md` (8 chapters, ~1,430 words ≈ 9:30, keywords per beat, re-hooks, Inspector
  opens/closes, "…and that's why, today, no passenger ship is allowed to sail until someone has measured how it balances.").
- OPEN QUESTION for GATE B: the locked 3D look needs Blender (not installed, owner asked to skip it) or the Mixamo body models
  (`public/models/` is git-ignored and missing on this PC). Options: get the models back, install Blender, or make this video in
  the working 2D Ship Guy-style pipeline.
- GATE A passed 2026-11-27: owner approved script v1, title A "This Ship Sank at the Dock. More Died Than on the Titanic."
  `narration.txt` written (spoken words only). Next: GATE B look decision + storyboard.
- 2026-11-27 owner chose the **2D Ship Guy-style pipeline** for this video (3D look needs Blender / Mixamo models, both missing).
  Built: 1915 outfits in `guy.tsx` (inspector [tan coat, tie, badge, spectacles, navy peaked cap per inspector.json], boater,
  lady, nurse, crew15, engineer15); `engine/shipguy/eastland.tsx` (EastlandSide [tall white decks, 2 funnels, lifeboats + rafts
  on top, crowd, Wilmette variant], EastlandEnd [the end-on view that shows list/roll, ballast-tank cut-away], EastlandCapsized,
  TitanicSide, ChicagoRiver 1915 backdrop); `engine/shipguy/templates7.tsx` (template `east` with 36 key shots).
  GATE B storyboard: `videos/2026-11-27-eastland/storyboard/shot-01..36.png` (1280x720) + `page-1..3.png` overview,
  shot list `storyboard-shots.txt`. GATE B: owner to approve the look and the shot list.
- 2026-11-27 owner review of GATE B: redrew shots 3, 5, 8, 9, 19, 20, 25, 26, 27, 35. Cold-open cutaway is now a real stern
  cross-section of the tall, narrow ship tied to the dock (hull, hold, 3 decks, funnel, lifeboats on davits, lamps hanging
  straight while the rooms tilt); new `EastlandCapsized` (white starboard side up with portholes + name, red bottom paint toward
  the dock, rudder, funnels/masts lying in the river, floating boats); new `SteamTug` (Kenosha) + `Ambulance1915`;
  `Water` band over the Titanic shots; toy-boat demo in a glass tank with ghost positions + arrows showing the motion;
  Roosevelt shot rebuilt (aboard the Wilmette at sunset, silhouette from behind in a wheelchair, fishing). Waiting for GATE B.
- Owner: Roosevelt must be in the stickman style. New puppet outfit `fdr` in `guy.tsx` (grey suit, navy boat cloak, grey
  fedora, pince-nez, cigarette holder); shot 35 shows him seated in a wooden wheelchair on big spoked wheels, smiling,
  fishing over the Wilmette's rail at sunset, a navy officer nearby.
- 2026-11-27 owner sent the Eastland voice (one file, 9:43, 24 kHz mono; kept as `voice-source.wav`; read from
  `narration-for-voice.txt`, numbers spelled out) -> `voice.wav` (48 kHz), `words.json` (faster-whisper small, 1,423 words;
  matches the script apart from number spellings; the timing tool missed 3 words after "Peter Boyle" at ~6:24 but the
  audio has them). `shipguy_tighten.py`: 67 pauses cut to 0.4 s, 27.0 s removed -> 9:16. Voice -21.3 LUFS (mixer normalises).
  Next: owner approves GATE B, then the full shot plan (beats.txt -> timeline.json) timed to this voice.
- 2026-11-27 GATE B approved by owner ("Approved, start plan"). Full shot plan v1: `videos/2026-11-27-eastland/plan.md` +
  `plan-shots.md` (148 shots, 9:18, avg 3.8 s, max 6.4 s), written in `plan-src.txt` (4 fields incl. "what we see") ->
  new `tools/shipguy_plan.py` writes `beats.txt`, runs `shipguy_timeline.py` (slug `eastland`) and writes `plan-shots.md`.
  Next: owner approves the plan, then build the new sets/variants in templates7.tsx.
- 2026-11-27 owner: shot plan approved ("Approved, build it"). New `engine/shipguy/templates8.tsx` (EastMore: every new set +
  variant of the 148-shot plan; `EastAll` falls back to the storyboard shots in templates7, registered as TEMPLATES8 `east`).
  templates7 helpers exported. All 148 shots checked on contact sheets (`ShipGuyBoard`, slug `eastland`) and fixed.
  Mixer: `events7/quiet7/beds7` in `tools/shipguy_mix.py` (318 sound events, river/lake water + crowd beds, quiet morning
  chapter without whooshes); `--tracks none` -> mix -15.5 LUFS. Next: 60 s test render (0:00-1:00, 720p) for the owner.
- 60 s test: `out/eastland-test60.mp4` (0:00-1:00, 1080p, ~2 min render; 720p via --width crops the fixed-size scene SVG, so
  Ship Guy renders stay 1080p). Subtitles: `shipguy_subs.py` -> 187 cues. QC: no black / frozen frames. Waiting for owner.
- 2026-11-27 owner: "Yes, full render". `out/eastland-final.mp4` (9:18, 1080p30, 315 MB, render 14 min). QC: no black / frozen
  frames, -15.5 LUFS, contact sheet checked. GATE C: owner to review the full video. Next (brief step 7): SRT, description with
  chapters + sources, 3 thumbnails, 3 vertical Shorts (cold open, toy-boat demo, Roosevelt twist).
- 2026-11-27 GATE C approved ("Approved, make extras"). Extras: `eastland.en.srt` (184 cues), `thumbnails/thumb-A..C.jpg`
  (`engine/shipguy/ThumbEast.tsx`, ShipGuyThumb v=EA/EB/EC), `youtube-upload.txt` (titles, description, chapters, sources, tags,
  Shorts text), 3 vertical Shorts in `shorts/` via new `tools/shipguy_short.py` (blurred 9:16 background + title):
  cold open 0:00-0:47, toy boat 3:37-4:06, Roosevelt twist 8:30-9:01 (~-15.7 LUFS). Eastland video #1 complete.


## New: "Stickbelievable" channel (2D stickman true stories, started 2026-11-30)
- Shorts test first (6 Shorts, 3/week), then 6-10 min long videos as the main uploads. Setup guide:
  `docs/stickman-channel-setup.md` (name @Stickbelievable, checked free; owner creates the channel + uploads branding).
- Character: **A "Scarf"** (crimson #D7263D scarf, two-hair cowlick), palette #F4F1EA / #1E1E1E + accent.
  Code: `engine/stick/{char,Sheet,Brand}.tsx`; branding in `docs/stickbelievable/branding/` (profile, banner, watermark).
- Test stories: `docs/stickbelievable/test-shorts-stories.md` (order: Morgan, Coover, Anderson, Graham, Epperson, Cochrane).
- Short #1 Garrett Morgan (`videos/2026-11-30-sb-garrett-morgan/`): GATE A script, GATE B 14-shot storyboard,
  owner voice -> `tools/stick_build.py` (timeline + SFX + ducked music, -14 LUFS) -> `StickShort` composition
  (`engine/stick/{morgan,ShortVideo}.tsx`: camera push-ins/whips/shake, live 2-3 word captions). Render ~2 min.
  QC: 60.3 s, no black/frozen frames, -16.3 LUFS. **GATE C approved 2026-11-30.** Upload sheet `upload.md`
  (title, description + sources, tags, settings, pinned comment), cover frame `cover/cover-recommended.png` (0:39).
  Next: owner uploads; Short #2 Harry Coover (super glue).
- Short #2 Harry Coover (`videos/2026-12-01-sb-harry-coover/`): art pass v2 (shaded clothes, lab coats, glasses, hair, Toon props),
  quieter music; rendered with the owner's voice (66 s, -14.6 LUFS), upload sheet done.
- Cinematic kit `engine/stick/cine.tsx` (light presets, depth blur / rack focus, haze, rays, glows, snow/rain/bokeh, grade).
- Short #3 Mary Anderson (`videos/2026-12-02-sb-mary-anderson/`): first cinematic Short; rendered (61.8 s), upload sheet done.
- Short #4 Bette Graham / Liquid Paper (`videos/2026-12-03-sb-bette-graham/`, 2026-12-03): owner asked for better objects,
  expressions, close-ups, actions, a stronger script and a smoother loop. Added `engine/stick/props.tsx` (typewriter, bottle,
  brushes, blender, desk, bin, clock, calendar, cheque, conveyor, close-up hands), char.tsx v4 (laugh/wink/scared/furious/sad/
  smug/starry, auto-blink, talking mouth, sweat/blush/vein/steam/tears/sparkle, curls, lashes, lips, pearls, apron, held props),
  shots cut inside each beat (wide -> close-up -> reaction), camera punch-ins + beat-fraction shakes, periodic drift.
  Loop: last line flows into line 1, shot 15 ends on shot 1's first frame (PSNR 48.8 dB), `"loop": true` in sfx.json
  makes stick_build end on the music beat grid with no silent tail. New sounds: typing, typebell, blender, crumple,
  phonering, chaching. Script + 35-frame storyboard + upload sheet done. Owner voice 2026-12-03 (64.5 s): rendered `out/bette-graham-short.mp4`
  (64.6 s, no black/frozen frames, -15.7 LUFS, last frame = first frame), cover 0:03 (FIRED!). Waiting for owner review.
- Short #5 Percy Spencer / the microwave (`videos/2026-12-03-sb-percy-spencer/`, 2026-12-03): owner asked for better-looking
  characters and objects, a camera that zooms and focuses on the character with the background blurred, a more gripping
  story, a stronger hook and a smoother loop. Added char.tsx v5 (opt-in kit fields: cloth sleeves/trousers, shoes, skin
  hands, soft-shaded heads with rim light + blush, soft shadows, navy/newsboy hats, shirt pocket), cine.tsx lens
  (`CamCtx` + `<Lyr z>`: blur grows with distance from the focus plane AND with zoom; `Waves`; `lab` + `sepia` lights),
  camera v2 in ShortVideo (`kf` keyframes [u,x,y,zoom] with hard cuts, `foc` rack-focus keys; storyboard stills now go
  through the camera). `engine/stick/spencer.tsx`: magnetron, melting candy bar, popcorn, kettle + egg splat, Radarange,
  microwave, dollar bills, 1912 newspaper, spool mill, navy ship; 15 shots. Loop: blurred zoom into his pocket hands over
  to shot 1 frame 0. Script + fact check + 35-frame storyboard + upload sheet done. Owner voice 2026-12-04 (73.5 s; "Pop" x3,
  transcript fixes magnetotron -> magnetron): cuts synced to the words, new sounds hum/popcorn/splat/rewind/wahwah (sad trombone
  on "$2"), rendered `out/percy-spencer-short.mp4` (73.7 s, no black/frozen frames, -15.3 LUFS, last frame = first frame).
  Cover 0:52 (SPLAT!), alt 1:08 ($2). Waiting for owner review.
- Short #6 Josephine Cochrane / the dishwasher (`videos/2026-12-05-sb-josephine-cochrane/`, 2026-12-05): owner said the
  Short #5 legs were very thick and one leg stuck out of the character; asked for pro zoom-ins/outs, better-looking characters
  and story objects, and the best script. Cause: cloth legs 1.75x + thick outline, and the front leg was drawn over the shirt
  hem. Fix = char.tsx v6 (opt-in `body: "v6"`; Shorts #1-5 unchanged): both legs under a shaped shirt (rounded shoulders,
  waist, hem) joined by a trouser seat, slim 1.22x trousers with a crease, smaller hands; new `gown` (floor-length Victorian
  skirt with bustle, legs hidden), `puff` sleeves, `lace` collar + brooch, `belt`, chef hat. Checked with a character lineup
  (debug shot index 15: stand / walk / run / shock). `engine/stick/cochrane-kit.tsx`: heirloom china that chips (masked notch
  + cracks + shards), teacups, plate stacks, a depth-sorted wheel of wire slots, the copper machine (X-ray cutaway with water
  jets), shed, 1880s dining room, night kitchen + wash tub, patent, 1893 fair (Ferris wheel, White City, crowds), hotel kitchen,
  1950s kitchen, lit-up town, modern dishwasher. `engine/stick/cochrane.tsx`: 15 shots with pull-back reveals, push-ins, a
  dolly zoom, a tilt up the debt tower, parallax tracking, rack focus; loop pushes into a plate in a modern dishwasher and lands
  on shot 1 frame 0. Script (189 words) + fact check + 35-frame storyboard + upload sheet done. Owner voice 2026-12-05 (79.6 s;
  ends "...because of her.", skips "a" in "on a wheel"; transcript fixes Cochran -> Cochrane, "$1" + ",500" merged): cuts and
  camera keys synced to the words, 91 sound events, rendered `out/josephine-cochrane-short.mp4` (79.9 s, no black/frozen
  frames, -15.5 LUFS, last frame = first frame). Cover 0:01 (CHIP!), alt 0:58 (PRIZE). Waiting for owner review.
- Short #7 Edouard Benedictus / safety glass (`videos/2026-12-05-sb-safety-glass/`, slug `safety-glass`, 2026-12-05): owner
  said the stickman looked a bit robotic, objects were a bit inconsistent, camera zooms were good but not perfect, and asked
  for better effects (bursting, cracking, spilling). char.tsx v7 (opt-in `body: "v7"`; Shorts #1-6 unchanged, #6 frame check
  37 dB vs its mp4): smooth curved limbs (`Tube` along a bent curve, no elbow/knee hinge), idle breathing/sway/arm drift per
  character, gas `mask`. Camera v7 in ShortVideo (`v7: true`, `kr` keys [u, lookX, lookY, zoom, roll]): look-at camera (real
  pans), quintic easing, roll, `hits` impact kicks (zoom punch + decaying shake + roll), `whips` at inner cuts, motion blur from
  camera speed. cine.tsx: parallax in `Lyr` for v7 cameras (far layers pan/zoom less; keep the subject layer at z = 0) and
  `<Screen>` for labels/stamps in screen space. `engine/stick/fx.tsx`: shared crack pattern (`crackGeo`), growing `CrackWeb`,
  `Shatter` (same pieces fly with spin/gravity/glitter), `Spill` (stream, drops, puddle), `Splash`, `Splat`, `DustPuff`,
  `ImpactFlash`, `Glints`, `ShineSweep`, `GasCloud`, `FallStreaks`. `engine/stick/benedictus-kit.tsx`: one design per object,
  screen-constant 5 px outlines (`lw(s)`), flask always 0.7 of the man: flask, lab room (Paris window), shelves, ladder, easel,
  piano, test panes, glass/plastic/glass stack, screw press, hammer, newspaper, 1905/1930/modern cars, driver's view, trench,
  Westminster, gavel, aerial roads. `engine/stick/benedictus.tsx`: 15 shots; loop = shot 15 ends with the flask tipping off
  the shelf (FallECU p -1..0), shot 1 lets it fall (p 0..1). Script (182 words) + fact check (EN Laminated glass + FR
  Benedictus) + storyboard (38 frames + lineup). Owner voice 2026-12-05 (73.8 s, word-for-word; transcript fixes lap -> lab,
  "Car rakers" -> Carmakers, War I -> One): cuts, impacts and camera keys synced to the words; new procedural sounds in
  audio/sfx.py (shatter, crackle, tinkle, pour, hiss, putt, piano); 95 sound events, 7 music moods; rendered
  `out/safety-glass-short.mp4` (74.2 s, no black/frozen frames, -14.9 LUFS, loop 34 dB below the caption). Cover 0:42 (split
  hammer test), alt 0:02 (SMASH!). Waiting for owner review.
- Short #8 Charles Goodyear / vulcanized rubber (`videos/2026-12-06-sb-goodyear/`, slug `goodyear`, 2026-12-06): Short #7
  got more viewers than the others; owner asked for more smoothness (camera, character design, more professional objects) and
  a story that keeps viewers in the loop. Camera v8 in ShortVideo (`v8: true` with `kr`): monotone cubic (PCHIP) through the
  keys, eases only at shot ends and cuts (keys < 0.004 apart), whip-pans overshoot and settle. char.tsx v8 (`body: "v8"`, implies
  v7): mitten hands with a thumb, turned along the forearm. fx.tsx heat/goo FX: `SteamRise`, `Sizzle`, `Shimmer`, `Drips`,
  `Boil`, `Strand` (stretch + snap), `Sparks`. `engine/stick/goodyear-kit.tsx` (material gradient + one shadow side + one
  highlight + contact shadow + 5 px outline): stove, rubber blob (melt/cure/poke/stretch), teacup, pot, spoon, jars, boot
  (melt/frost/crack), coat, mailbag, ball, hose, tire, kitchen, chair, table, books, cell + bars, pawn shop, shop front,
  factory, headstone, anvil, coin, IOU. `engine/stick/goodyear.tsx`: 14 shots; loop = shot 14 ends with the blob sliding off
  the spoon (StoveECU p -1..0), shot 1 lets it fall. Script (199 words, about 78 s) + fact check (W Charles Goodyear,
  Vulcanization, Goodyear Tire; ConnecticutHistory.org) + storyboard (54 frames + lineup, JPG). GATE: owner records the voice.
- 2026-12-06 Short #8 voice done: words fixed (schoolbooks, teacups, $200,000 spoken), all cuts/whips/impacts synced to the words, 6 new procedural sounds (sizzle, clang, bubble, squeak, coinroll, anvil), 138 sound events; render 90.3 s, QC clean (-15.8 LUFS, no black/freeze), covers + upload.md. Bursts moved below the captions after the frame check.
- Short #9 Wilson Greatbatch / the pacemaker (`videos/2026-12-07-sb-greatbatch/`, slug `greatbatch`, 2026-12-07): owner asked for an interesting story and the same good design. Facts from BTPM Heritage Moments + UB + Wikipedia + Lemelson (wrong resistor brown-black-green, $2,000, barn, pencil test, Henefelt 1960, bowling worker). Same char v8 / camera v8 / kit rules as Short #8; new props in `engine/stick/greatbatch-kit.tsx` (resistor, parts box, scope + phosphor trace, amber pacemaker, outside pacemaker cart, heart, dog, bed, pins, lab, barn); 14 shots + loop (hand into the parts box). Storyboard fixes before handover: pencil held in the fist, bed sheet hides legs, NO stamps above heads, crowd faces. GATE: owner records `narration-for-voice.txt`.
- 2026-12-07 Short #9 voice done: words fixed (ten-thousand-ohm, Chardack, Henefelt, $2,000 spoken), all cuts/whips/impacts synced to the words, 2 new procedural sounds (blip, heartbeat), 149 sound events; render 97.8 s, QC clean (-15.7 LUFS, no black/freeze, loop 22 dB), covers + upload.md. YES! burst moved below the caption after the frame check.
- Short #10 Bertha Benz / the first long car trip (`videos/2026-12-08-sb-bertha-benz/`, slug `bertha-benz`, 2026-12-08): owner asked for more professional art (accurate vehicles and buildings, better light/camera/blur, no sloppy characters, fix the hands that ended up on one side of the body). char v9 (`body: "v9"`): front + back shoulder (one arm on each side), 4-finger hands with grips (`Hand4`), rim light + cast shadow from `LightCtx`, beard, Victorian hat with hatpin, knee breeches; hand check mode (`CheckCtx`) rings any figure with both hands on one side unless `both`. `engine/stick/benz-kit.tsx`: 1888 Patent-Motorwagen drawn from photos (spoked wheels, leaf spring, flywheel, water tank, chain, brake block, tufted bench, tiller, brass lamp), Baden townhouses / half-timber / workshop / pharmacy / cobbler / telegraph, route map, patent paper. `engine/stick/benz.tsx` (cast, poses, light presets) + `benz-shots.tsx` (14 shots, loop = closed workshop doors at dawn). Script (14 lines) + fact check (Wikipedia Bertha Benz, Patent-Motorwagen, Memorial Route) + storyboard (36 frames, no hand-check rings). GATE: owner records `narration-for-voice.txt`.
- 2026-12-08 Short #10 voice done: words fixed (Mannheim, Wiesloch, Pforzheim, hatpin, "at a pharmacy"), all cuts/pop-ups/camera hits synced to the words, 2 new procedural sounds (sputter, morse), 92 sound events, 11 music segments; render 91.6 s, QC clean (-14.9 LUFS, no black/freeze, loop 22 dB), covers + upload.md. Memorial Route sign moved below the caption after the frame check.
- 2026-12-09 Stickbelievable review (`docs/stickbelievable-review-2026-12-09.md`): all 10 Shorts stall at 0.6-2.4K views (YouTube's test audience), 14 subs, no comments. Causes: calm loop frame as the first frame (no hook), Shorts grew from 60 to 98 s with slow narration (~146 wpm), crowded "invented by accident" topics (every Wikipedia-famous story now has 20+ AI Shorts at ~1K), nothing invites a comment, TikTok hashtags, channel page without the (already made) profile picture/banner and a description that promises videos that don't exist. New rules: cold open, 40-50 s, "you" format with a choice, big faces, end on a question + pinned comment, clean titles.
- Short #11 Elisha Otis / the safety elevator (`videos/2026-12-10-sb-otis/`, slug `otis`): first Short under the new rules (cold open on the axe under the rope, 119 words, "you" POV, ends "would you have stood on that platform?", loop). New `engine/stick/otis-kit.tsx` (demonstration tower with toothed racks + 3-leaf carriage spring + catches, catch ECU, axe, NY Crystal Palace interior, crowd, 1850s warehouse hoist, order book, cast-iron Haughwout store, modern shaft cutaway with governor + safety brakes, skyline) and `engine/stick/otis.tsx` (11 shots). Facts: Britannica + Wikipedia. GATE: owner records `narration-for-voice.txt` (faster read).
- Short #11 Otis finished with the owner's voice (43.8 s, ~166 wpm): cuts, camera keys and impacts synced to the words (`otis.tsx`), `sfx.json` mix, render `videos/2026-12-10-sb-otis/out/otis-short.mp4` (43.7 s, -15.0 LUFS, no black/frozen frames, loop matches), covers + upload sheet with pinned comment. Opening camera moved so the caption no longer covers Otis's face.
- 2026-12-10 Studio numbers for Shorts #8-#11 (review section 6): Goodyear/pacemaker kept 82-84% of viewers past the first second, Bertha/Otis only 68-70%; the difference is a first frame you can't read at a glance (wide shots, doors, small figures), not length. Otis's question ending got 0 comments -> endings now ask viewers to pick a side. Push to GitHub failed: this PC's GitHub login (Asadulhaq400) has no write access to saifullahraodev-prog/studio (owner to fix).
- Short #12 saccharin / Constantin Fahlberg (`videos/2026-12-11-sb-saccharin/`, slug `saccharin`): first Short with **char v10** (`kit.body: "v10"`: soft torso + head volume shading, hat-brim shadow, chin beard clear of the mouth, brighter sleeve highlight on dark cloth, white cuffs, heeled shoes, frock coats) and **kit rules v2** (`engine/stick/saccharin-kit.tsx`: see-through glass with specular streaks, liquids, bread roll with crust/score cuts/bitten crumb, porcelain, brass Bunsen burner, reagent bottles, lab wall + bench, wash stand, Victorian dining room, candle, journal, patent, letter, saccharin works, café, pink packet). 12 shots in `engine/stick/saccharin.tsx`; frame 1 = starry-eyed close-up with the bitten roll. Facts: Science History Institute + Wikipedia + Britannica. GATE: owner records `narration-for-voice.txt`.
- Short #12 saccharin finished with the owner's voice (60.0 s): cuts, camera keys and impacts synced to the words, `sfx.json` mix, render `videos/2026-12-11-sb-saccharin/out/saccharin-short.mp4` (60.8 s, -15.3 LUFS, no black/frozen frames), covers + upload sheet with a pick-a-side pinned comment. Rule learned: no impact blur in the first 3 s (keep the hook frame sharp).
- 2026-12-11 owner review of Short #12 (saccharin): 1.3K views then flat, 76% stayed (best hook since Goodyear), but ~27 s average view on a 61 s video (~44%). Owner: character design not OK (arm placement, irregular beard, sloppy fingers). Fixes: **char v11** (`body: "v11"`, `Glove` in `engine/stick/char.tsx`: one clean merged glove outline, even fingers, round palm; shoulders close to the neck; smooth jaw-line beard) + test sheet `engine/stick/char-sheet.tsx` (slug `sheet`). Short rules: <= 45 s, 9 beats, a second hook mid-video, no impact blur in the first 3 s.
- Short #13 the Slinky (Richard & Betty James) script + fact check + storyboard: `videos/2026-12-12-sb-slinky/`, kit `engine/stick/slinky-kit.tsx` (Coil, SlinkyWalk/Tumble/Stack, Gimbels store, ramp, till, dictionary, suitcase, bills, James Industries), shots `engine/stick/slinky.tsx`. GATE: owner voice.
- 2026-12-11 owner: v11 arm placement still not human. Fix in char v11: shoulders at the chest's outer corners (+-36 px, 8 px below the top), each arm hangs from the shoulder on the side it reaches toward (no accidental chest crossing), arms hanging outward fall close to the body (old splay x0.4). Slinky storyboard re-checked.
- Short #13 the Slinky finished with the owner's voice (45.8 s): cuts/camera/sounds synced to the words, render `videos/2026-12-12-sb-slinky/out/slinky-short.mp4` (46.6 s, -15.0 LUFS, no black/frozen frames), covers + upload sheet (pinned comment: Team Richard / Team Betty). Fixed after the first render: whisper 'study'->'steady' in words.json, Gimbels sign moved below the caption band, no empty first frame in the 300M shot.
- 2026-12-13 "train yourself": **Shorts playbook v1** `docs/stickbelievable/shorts-playbook.md` (every lesson from 13 Shorts + a results table to fill from Studio after each upload) and checker `tools/stick_lint.py` (beats, words, hook length, first caption key = the object, pick-a-side last line, numbers as words).
- Short #14 the Dassler brothers / Adidas vs Puma (`videos/2026-12-13-sb-dassler/`, slug `dassler`): script + fact check (Wikipedia x2 + HISTORY.com), kit `engine/stick/dassler-kit.tsx`, 9 shots `engine/stick/dassler.tsx` (blue = Adi/Adidas, red = Rudolf/Puma colour code), storyboard checked and fixed (3 rounds), lint passes. GATE: owner records `narration-for-voice.txt`.
- Short #14 the Dassler brothers finished with the owner's voice (47.5 s): cuts, stamps, tags, camera hits and sounds synced to the words, render `videos/2026-12-13-sb-dassler/out/dassler-short.mp4` (48.3 s, -15.1 LUFS, no black/frozen frames), covers + upload sheet (pinned: Adidas or Puma). Whisper fixes: Dossler->Dassler, Golden->gold in.
- 2026-12-13 owner: characters looked static. Dassler Short re-rendered with moving limbs (`walk`, `run`, `pull`, `idle`, `talk`, `crossTap` helpers in `engine/stick/dassler.tsx`: walk cycles with knee bend + arm swing, sprint cycle, tug of war, weight shifts, talking hands, foot taps). Timing, captions and sound unchanged; QC -15.1 LUFS, no black/frozen frames. Playbook rule added: nobody stands still.

## 2026-12-13: Short #15 (Stella Liebeck / hot coffee case), look upgrade
- Owner brief: cleaner faces (smaller mouths), smoother limbs + camera, professional depth blur, more realistic props, richer backgrounds, true story.
- Face v12 (`kit.face: "v12"` in char.tsx): small clean mouths for every expression, finer brows. Old Shorts unchanged (opt-in).
- `engine/stick/motion.tsx`: smooth walk/idle/talk/reach/seated/mix (no kinks, forearm follow-through, pose blending).
- Camera `smooth: true` (ShortVideo.tsx): half handheld, soft eased push-ins instead of shake hits, short slide whips.
- `coffee-kit.tsx` + `coffee.tsx`: 9 shots in far/mid/near depth layers (background blurred + hazy, subject sharp, foreground soft).
- Script + fact check: `videos/2026-12-14-sb-coffee/` (lint OK, 126 words). Storyboard checked. Waiting for: owner OK on the new look, the voice, sound choices.
- Voice in (52.5 s), cuts/camera/sounds synced, rendered + QC (53.3 s, -15.4 LUFS, no black/frozen frames), covers + upload sheet. Waiting: owner's view of the new look.

## 2026-12-14: Short #16 (Galloping Gertie), faster hooks + moving world
- Owner: last hook was cold and the story slow; wants more motion (water, fire, moving cars, bridges) and more accurate cars.
- Playbook + `stick_lint.py`: cold open at the climax, hook <= 14 words, 100-122 words read fast, lines <= 16 words, "the world moves" rule.
- `engine/stick/cars.tsx`: 1938 sedan, 1989 hatchback, 1938 truck built from real proportions (wheel wells, fenders, running boards, glass).
- `engine/stick/world.tsx`: flowing Water (waves, glints, whitecaps), Splash, Clouds, Wind, Fire, a suspension Bridge that gallops,
  twists (torsion, node at mid-span) and breaks, a Spaniel. `motion.tsx`: crawl, fallen.
- Short #16 script + fact check + storyboard in `videos/2026-12-15-sb-tacoma/`. Waiting for: the owner's voice.
- Voice in (45.9 s), synced, rendered + QC (46.7 s, -14.9 LUFS, clean), covers + upload sheet.
- v2 (owner fixes): real music track support in `stick_build.py` (`track` in sfx.json), Pixabay track downloaded with OK, seamless visual + audio loop, moving cars, workers on a shore, splashes at the impact points. Re-rendered 45.8 s, -15.0 LUFS, clean.

## Stickbelievable Short #17: Roy Sullivan (2026-12-15)
- Engine upgrade first (owner spec): 60 fps Shorts, spring motion, staggered gestures with wind-up, bezier glide camera, blinks ~1.8 s.
- Pitch: owner picked Roy Sullivan (lightning x7). Script + fact check done (122 words, hook 12, loops end->start). Waiting for voice.
- Voice in (51.1 s). Built `engine/stick/sullivan.tsx` + `sullivan-kit.tsx` (ridges, pines, bolts, flash, fire tower, truck, bear, rod, trout, water can, strike tally), ranger hat in char.tsx, thunder/zap/growl/rain in sfx.py. Pixabay track (owner-picked). Rendered at 60 fps: 51.2 s, -15.3 LUFS, clean, seamless loop.

## 2026-12-16: Stick rig v13 "real-world physics" (owner spec after Short #17), then Short #18
- Owner asked: natural arm/wrist arcs and grips, grounded walks with no sliding feet, faces synced to emotion, cause -> effect physics.
- Found in #17: walk cycle ran on a timer, not on distance travelled (feet skated); arms switched shoulders mid-swing (pop);
  hands fixed to the forearm; props never turned or swung with the hand; expressions swapped in one frame; the flying hat never landed.
- Built rig v13 (`body: "v13"`, old videos unchanged): foot IK + distance-driven `gait`, planted `stand`, fixed shoulders that lift
  overhead, automatic wrists (gravity droop + drag), `holdAt` hand/hang grips with pendulum swing, `feel()` face timelines (reaction
  blink, spring mouth, brow jump), `ant`/`crouch`/`kick`/`land`/`fly` for anticipation, impact and gravity. Rules: playbook 4c.
- Check reel `RigLab` (old on top, v13 below): walk, sprint + stop, carry a can, lightning strike, swing + hit.
- Short #18 Lawnchair Larry (owner-picked): voice 45.0 s, `engine/stick/larry.tsx` + `larry-kit.tsx` (lawn chair, 42-balloon cluster with pops,
  jugs, airliner, Jeep, poles + wires, ranch houses, palms, eye chart, museum case), wind/jet/pellet/siren/snap in sfx.py, Pixabay
  track "Quirky - Quirky Music" (owner-picked, not Content ID registered). 60 fps render: 44.7 s, -14.9 LUFS, clean, loops.
- 2026-12-17: Short #19 pitch (Violet Jessop / Mike the headless chicken / Juliane Koepcke); owner picked Violet Jessop. Script + fact check +
  narration in `videos/2026-12-18-sb-violet-jessop/` (131 words, ~45 s). Waiting for the owner's voice.
- Short #19 Violet Jessop (owner-picked): voice 44.1 s, `engine/stick/jessop.tsx` + `jessop-kit.tsx` (Olympic/Titanic/Britannic liners,
  HMS Hawke, iceberg, lifeboat in two parts, animated sea + front crest, underwater, propellers, mine, baby, tray, toothbrush, DISASTERS
  tally, nameplate), new nurse `veil` hat in char.tsx, Pixabay track "Soon May the Wellerman Come" (JuliusH, owner-picked, not Content ID).
  60 fps render: 44.2 s, -15.1 LUFS, clean, loops.
- Owner feedback on #19 (2026-12-18): a square outline over the ships (a straight mast-to-mast wire boxed the funnels). Fixed in
  `jessop-kit.tsx` (thin tapered masts, faint stays, no top wire; #19 not re-rendered yet). New playbook section 4d: prop sheet
  check for stray lines, gliding camera, follow-through on every move, curved silhouettes.
- Short #20 Agent Garbo (owner-picked from Garbo / Mike the Headless Chicken / Juliane Koepcke): script, fact check (Wikipedia, MI5,
  National WWII Museum, English Heritage) and narration in `videos/2026-12-19-sb-agent-garbo/` (149 words, ~48 s). Waiting for voice.
- Short #20 Agent Garbo built: voice 56.3 s, `engine/stick/garbo.tsx` + `garbo-kit.tsx` (medals: plain Iron Cross + MBE, Barcelona
  street, embassy door, Lisbon cafe, Glasgow dock + pub, MI5 office, money rain, fake-spy lineup, Channel map + spy radio, Calais
  dunes, split ceremony hall, Angola), prop check sheet `garbo-props.tsx`; rig: new `fedora`/`peaked`/`crown` hats + chest `badges`
  (char.tsx); ShortVideo: opt-in `cleanCuts` (no blur smear on cuts) and `lightTo`/`lightAt` (grade cross-fade for loops).
  Pixabay track "Spy parody-style music with plucked strings" (DesiFreeMusic, owner-picked, not Content ID). 60 fps render:
  56.3 s, -15.0 LUFS, clean, loops. `golden.mjs check` can't bundle (src/Root.tsx imports missing engine/backwards/lab, pre-existing);
  checked an old Short frame instead (Larry, PSNR 40 dB = unchanged).
- Short #21 The Great Emu War (1932): owner-picked pitch, script + fact check (Wikipedia, National Geographic, Australian Geographic), 10-beat narration (lint OK). Waiting for the owner's voice.
- Short #21 The Great Emu War built: voice 42.6 s, `engine/stick/emu.tsx` + `emu-kit.tsx` (running emu rig with distance-driven
  stride + IK legs, front/side head, flock; wheat belt, dam, Parliament; Lewis gun with flash/jam, scoreboard, bullet counter,
  emu-tank thought bubble), prop check sheet `emu-props.tsx`; rig: `slouch` + `farmer` hats (char.tsx); cars.tsx: `army32` open-tray
  truck. Pixabay track "Cartoon Bouncy Chase Antics" (alex-morgan, owner-picked, not Content ID). 60 fps render: 42.6 s, -14.7 LUFS,
  clean, loops. Old Shorts unchanged (Larry, Sullivan PSNR 40 dB).
- Analytics review (owner, 2026-12-19): Pacemaker/Goodyear kept 82-84% "stayed to watch" vs 59-66% for Larry/Jessop/Garbo. New playbook
  section 2b (hands-on-object question hook, no date / "This man..." opener, cause-effect arc, curious read, 40-90 s allowed);
  stick_lint.py enforces it. Short #21 re-cut to the 2b hook (41.0 s, -14.7 LUFS, clean, loops).
- Short #22 Apollo 13 (the box of tape and a sock) built to playbook 2b: voice 75.2 s, `engine/stick/apollo.tsx` (15 shots) +
  `apollo-kit.tsx` (lander cabin, CO2 light, square filter "mailbox" build stages, round socket, tape/sock/bag/manual/hose, rocket,
  spacecraft with the tank blast, Mission Control, Earth/Moon, parachutes, ocean), prop sheet `apollo-props.tsx`; char.tsx: `snoopy`
  headset cap. Pixabay track "Space Suspense - Cinematic Orchestral" (Luis_Humanoide, owner-picked, not Content ID). 60 fps render:
  75.0 s, -14.7 LUFS, clean, loops.
- Short #23 Teflon (the gas tank that was empty but still weighed full), the first playbook 2c Short (owner cap 60 s): voice 57.0 s,
  `engine/stick/teflon.tsx` (14 shots) + `teflon-kit.tsx` (steel tank with valve/cut-open/powder, lab scale EMPTY-FULL, powder
  trickle + pile, hacksaw, gas-to-solid molecule chain, white block, egg, acid drop, flame, frying pan with coat + TEFAL logo,
  TOP SECRET stamp, Oak Ridge pipe plant, monitor-top fridge, modern kitchen), prop sheet `teflon-props.tsx`. Music: YouTube Audio
  Library "Behold The Mystery" (Asher Fulero), re-downloaded from Studio with the owner's OK. 60 fps render: 57.1 s, -15.0 LUFS, clean, loops.
- Character art v14 (owner-approved 2026-12-22 after one round: thinner fingers, smaller hands, no ears, smaller shoes): `Glove14`,
  fuller sleeves/trousers with folds, smaller shoes, bigger eyes, cleaner hair, `PovArm`; sheet `docs/stickbelievable/design-v14/now-vs-new.png`.
- Short #24 Forssmann (the tube he pushed into his own heart, 1929), playlist "Would you?" (owner: alternate playlists daily): voice 56.4 s,
  `engine/stick/forssmann.tsx` (14 shots, v14 cast) + `forssmann-kit.tsx` (X-ray screen with a growing tube line, rubber tube coil,
  1929 hospital, desk + heart chart, arm map, stamps, glass instrument cabinet + keys, operating table + strap, swab, elbow close-up,
  staircase, X-ray room, surgeon's office, circus tent, calendar, medal, modern cath lab), prop sheet + designed cover in `forssmann-props.tsx`.
  Music: Pixabay "Spy parody plucked strings" at half level.
- Short #25 Kamkwamba (the windmill from junk, Malawi 2001-2002), playlist "Inventions with a twist"; owner asked for famous stories
  with a clear motive that helped people and that have a well-known movie (this one: Netflix's "The Boy Who Harnessed the Wind").
  Voice 57.9 s (sped up 2.5% to stay under 60 s), `engine/stick/windmill.tsx` (14 shots, Malawian v14 cast) + `windmill-kit.tsx`
  (bicycle wheel + dynamo + bulb, dry/green village with huts and maize, school, library + textbook, power chain, scrapyard, tractor fan,
  pipes, poles, pole tower + windmill head, leaves, phones + charging plank, pipe + channel, tap + bucket), prop sheet + cover in
  `windmill-props.tsx`. Music: Pixabay pizzicato at half level.
  Owner asked for a motivating trending track: main version now uses Pixabay "Uplifting Classical Orchestral" (MiroMaxMusic, from 0:53, lift on "The blades spin"); a no-music copy is made for adding a trending sound in the YouTube app.
- Playbook 2d (owner-shared viral reference, 2026-12-24): refused rule, live on-screen counter with tick sounds, one accent colour,
  a silent climax beat, "do you know his name?" ending. Applies from Short #26.
- Short #26 Flight 1549 ("208 seconds", New York 2009, film *Sully*), playlist "Would you?": owner picked it from 3 pitches.
  Script + fact check (Wikipedia, NTSB, FAA, Newsweek, CBS, AIN) in `videos/2026-12-25-sb-sully/`; 14 beats, 149 words + 2 s silence.
  Red seconds counter 208 -> 0, then people 0 -> 155; the captain is never named, the last line asks for his name.
  Voice 52.1 s + a 2 s silence inserted after "Brace for impact." (54.4 s). `engine/stick/sully.tsx` (14 shots, v14 cast, new "pilot" cap in
  `char.tsx`) + `sully-kit.tsx` (counter, winter sky, skyline, Hudson, generic jet, geese, feathers, cockpit with engine dials, thrust
  levers, side-stick, cabin + seat rows, control tower, red arrow, runway, choice map, ferry, blanket, vest, checklist, restart button,
  simulator, clipboard, cinema, clapper, "?"), prop sheet + cover in `sully-props.tsx`. Music bed `audio/music/sully-mix-tension-to-orchestral.mp3`
  (Pixabay tension -> silence -> orchestral lift on "floats") at half level; a no-music copy for a trending sound.
- Short #26 revision (owner 2026-12-24, "make it realistic"): real A320 profile (swept fin, slim wing + fence, engine on a pylon,
  cockpit windows, doors); cockpit seen from the glareshield with BOTH pilots seated in headsets (co-pilot reads the QRH and reaches the
  overhead panel, captain flies and talks, amber ENG DUAL FAILURE); cabin seen down the aisle with passengers seated and belted in rows,
  faces calm -> worried -> scared, two real brace positions; flight attendant shouting from her jumpseat; wing lying flat on the river
  with water at their feet, inflated horse-collar life jackets, shivering; one soundtrack from the first second (Pixabay "Rescuer",
  owner-picked). New code: `engine/stick/sully-kit2.tsx`, `sully-scenes.tsx`, `sully-cast.tsx`; char kit hat "headset".
- 2026-12-24 Character PATCH (owner GLOBAL PATCH RULES, playbook 4f): same v15 design, defects fixed only. Glove: tapered wrist instead
  of the boxy cuff, thumbs-up grows from the top of the fist and always points to the sky, pinch = curled index resting on the thumb tip,
  held props drawn between palm and fingers (fingers wrap in front). Face: `talk` can be `say(t0, t1)` -> blink on each new phrase, brows
  lift + head nods on open syllables, mouth shut between words; v15 blinks on all open-eyed faces. Shadow centred under the feet and
  shrinking when both feet leave the ground. Test sheet: `videos/2026-12-26-sb-kingfisher/storyboard/element-0..4.png`.
  (A v16 "grounded human" rig was tried first in `engine/stick/human.tsx`; owner chose to keep the design, so it stays opt-in only.)
- 2026-12-24 Short #27 storyboard (owner approved the character patch): kit `engine/stick/kingfisher-kit.tsx` (old blunt and new
  long-nose trains, hill tunnel + cutaway, shock burst, red NOISE meter, village, office gauges, kingfisher, owl + feather, owl-edge
  pantograph, lab tank + test pipe + scope, hand-held 500 nose model), shots `engine/stick/kingfisher.tsx` (14 beats, placeholder beat
  lengths until the voice), POV hand now takes a skin colour + a wrapped prop. Sheets: `videos/2026-12-26-sb-kingfisher/storyboard/storyboard-1-7.png`, `-8-14.png`.
- 2026-12-24 Short #27 storyboard fixes (owner: cat had no legs, binoculars not held realistically; check for anything else unrealistic):
  rig gets head-relative hand IK (`hR`/`hL` + `hk` blend in the pose, elbows hang below the reach line), `headProp` (drawn on the face)
  and `armsFront` (far arm drawn in front for two-hand jobs). Nakatsu now holds the binoculars at his eyes with both hands, eyepieces on
  his glasses; the cat stands on four legs and jumps with them stretched; the farmer covers his ears with flat hands (not his eyes);
  the kingfisher in beat 10 sits on a branch (was floating); lab models hang from release clamps before they drop; Nakatsu points at
  the tank; lab labels pinned next to the tank and pipe.
- 2026-12-24 Short #27 voice: owner's file (49.7 s, kept as `voice-source.wav`) -> `voice.wav` 48 kHz; all 152 words match the script;
  1 s silence inserted before "no boom" (50.9 s). Music: Quirky (MaksymMalko, already licensed) at 0.5, muted for the silent beat
  (new `music_holes` option in `stick_build.py`). Every shot retimed to the real words (boom on "boom", outline on "beak?", bubble on
  "faster", farmer jumps on "thunder", counters on "10 percent"/"less power"). 30 key-moment stills in `storyboard/stills-a.png` / `stills-b.png`.
- 2026-12-24 Short #27 rendered (owner OK on the timed stills): `out/kingfisher-short.mp4`, 50.9 s, 1080x1920, 60 fps; QC: 0 black,
  0 frozen, -15.8 LUFS (same as #26). Fixed after QC: caption "%" -> "percent". Designed cover `cover/cover-designed.png`
  ("WHY DOES THIS TRAIN HAVE A BEAK?", red "?" = the one accent), `upload.md` (question title, no hashtags, playlist "Inventions with a twist").
- 2026-12-24 Short #26 Sully realism pass 2 (owner: passengers sit wrongly, the cabin is far too big, windows far above the heads,
  arms/legs and every human/animal movement must be really animated, no sliding cut-outs). New `engine/stick/sully-cabin.tsx`:
  a true-perspective cabin sized for our characters (low ceiling, bins just above a standing head, windows beside the SEATED heads,
  4 rows at an even seat pitch so far rows hide behind nearer seat backs, ceiling light strip + passenger service units).
  `Seated`: seat back -> lap (cushion, foreshortened thighs, knees, shins, shoes, belt, armrests) -> upper body clipped at the hip;
  hands rest on the lap by IK, breathing, small shifts, a restless foot. Brace: hands travel from lap to the crown, or fold over the
  knees, one person a beat after another, then trembling. Flight attendant seated in her jumpseat gripping the harness, leaning into
  each shout. Captain walks the aisle with distance-driven steps (`aisleWalk`, feet planted), slows into the turn and walks away
  showing his back (`BackOfHead`). Wing evacuees walk out step by step (gait by distance) and settle into a shiver. Geese bob with
  each wing beat. Sheets: `videos/2026-12-25-sb-sully/storyboard-realism-1.png` / `-2.png`. Final re-render waits for owner OK.
- 2026-12-24 Short #26 owner notes: grey blankets behind the ferry-deck passengers read as a "thick thing" -> removed; seated legs read
  as thick blobs -> redrawn slim in the characters' own trouser width, gap between the legs, round knees turned a little to one side
  (thigh -> knee -> shin angle shows from the front), shins to shoes on the floor, slimmer seat belt.

## 2026-12-26: Channel 4 "Still Here" set up (GATE: owner approval of brand art + bible)
- Studio copied to D:/New channel/studio (branch channel/newchannel). Reference @NeverStopirl studied (70.2K subs, 28 Shorts, object stories win).
- Channel bible, YouTube setup sheet, 30-idea bank; profile picture, banner, watermark, cast sheet, sample Short frame in docs/stillhere/brand/.
- Next: owner approves look -> pitch + script Short #1 (S1 pocket watch suggested).

## 2026-12-26: Channel 4 renamed to **Grampsake** (@Grampsake)
- "Still Here" was taken. ~115 names checked on YouTube (handle free + no lookalike channel) and the web; Grampsake had zero matches.
- Folders now docs/grampsake, engine/grampsake, tools/grampsake-brand.mjs. Brand art re-rendered with the new wordmark.


## 2026-12-26 Grampsake Short #1 "Pocket watch": APPROVED by owner for upload
- Final: `videos/2026-12-26-gs-pocket-watch/out/grampsake-01-pocket-watch-1080p60.mp4` (1080x1920, 60 fps, 56.25 s), v3 = real CC0 sounds (BigSoundBank), grandpa arm fix.
- Music is NOT in the file: owner adds ELECTROSOULS in YouTube's Shorts editor from 0:05.7 (cuts are timed to its 128 BPM grid, `engine/grampsake/beat.ts`).
- Upload text: `videos/2026-12-26-gs-pocket-watch/script.md` (## Upload).
