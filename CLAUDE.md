# studio: locked decisions (read first, every session)

You are the technical director and lead developer. The owner is not a programmer:
explain in plain language, show results as still images/contact sheets, keep
`PROGRESS.md` current, work in phases and STOP at every GATE for approval.
Ask before installing anything large, deleting files, or spending money.

## Channel
- Niche: **"Rules written in disaster"**: each video tells a famous disaster as the story of the
  safety rule / building code / insurance practice it created.
  Side series: **"Infrastructure X-ray"** (3D cutaways: ports, grids, dams) and **"City engineering"**.
- Audience: English-speaking adults 18–45 (US, UK, Canada).
- Format: second-person POV ("It's 1912. You are a stoker…"). Every video ends:
  **"…and that's why, today, ___."**
- Recurring narrator: **The Inspector** (safety inspector with clipboard) opens and closes every video.
- Every script: facts checked against reliable sources, sources listed in `script.md`.

## Visual style: Direction F, "Drawn face, 3D world"
- Bodies: chunky chibi 3D, ~2.5 heads tall, soft toon shading, **no outlines on 3D geometry**,
  oversized role-defining headgear, simple white cartoon gloves.
- Faces (updated 2026-11-08 by owner, look v0.2): **face Variant D "Comic"**: the whole round
  head is the face. Big white eyes with small dot pupils, expressive lids/brows, small mouth low on
  the face, no nose, ink outline around the head silhouette. Expressions + mouth shapes = sprite
  swaps (`engine/characters/face.tsx`). Owner asked to move closer to the reference channels;
  keep these marks that make it ours: warm off-white paper head (not flat white), **pen
  crosshatching** on the shadow side (not flat grey), features with slight relief/sheen, and
  character extras as real 3D props (Inspector's spectacles) or drawn details (soot, stubble).
- Bodies: soft realistic (PBR) materials (cloth, leather, brass, metal), white 4-finger gloves.
- World: softly realistic, strong depth of field. Far background = painted/AI backdrop image;
  near/mid ground = real 3D.
- Captions: small sentence subtitle near top + one huge keyword per beat in centre
  (bold rounded Google font, white with dark outline). Stay inside Shorts safe areas.
- Lighting presets per world: calm day, golden hour, storm, night.
- Look values live in ONE versioned file `engine/look/style-v0.x.json`; never change inside a video.

## Tech
- Node LTS + Remotion 4 + @remotion/three + react-three-fiber + three.js, TypeScript.
- Python 3 + FFmpeg (audio, mixing, joining, QC). faster-whisper for word timings.
- Characters: ~~code-built chibi bodies, no downloaded rigged models~~ (Phase 4) -> **CHANGED by owner 2026-11-10**:
  to match the reference, use **real 3D models + motion capture** (free CC0/CC-BY models for props and
  bodies, Mixamo mocap downloaded by the owner), loaded into the existing Remotion/three.js pipeline
  (no Blender). Our drawn Variant D faces stay on the heads. Code-built bodies remain as fallback.
- **RENDERER CHANGED by owner 2026-11-12: production moves to BLENDER** (after the 3-shot test,
  `docs/blender-test-plan.md`). Blender 4.5 LTS portable at `D:/Blender/Blender Foundation/Blender 4.5/blender.exe`,
  driven headless by Python (`blender/*.py`), Cycles on the Quadro P620 (CUDA). Scenes: `blender/studio_bl.py`
  (world, materials, camera), `blender/studio_chars.py` (chubby Mixamo soldier, bean-eye face R, steel helmets,
  gloves, weapons), `blender/studio_fx.py` (volumetric fire). Remotion stays for captions + sound on top of the
  Blender frames. Show stills for approval before any long render (~3 h per 20 s Short at 540x960).
- Sound: procedural SFX/music in `audio/sfx.py` + a small owner-approved CC0 pack for what code
  can't fake well (screams, crowds, ambience). List every downloaded file + licence in `audio/LICENSES.md`.
- Remotion licence: free for individuals / teams up to 3.
- Remotion agent skills are installed in `.agents/skills` (linked in `.claude/skills`): follow them.
  Key 3D rules: wrap 3D in `<ThreeCanvas width height>`; **never use `useFrame()`**; animate only from
  `useCurrentFrame()`; `<Sequence layout="none">` inside ThreeCanvas.

## Engine layout (Phase 2)
- Engine code lives in `engine/<area>/` (TypeScript); `src/` only holds the Remotion entry, `Root.tsx`
  and compositions. Binary assets (face sprite sheets, later backdrops/models) live in `public/`
  mirroring engine areas, loaded with `useStaticTexture()` (`engine/assets.ts`), which also forces
  the 3D redraw after loading (Remotion only redraws three.js on frame change).
- Look values: import `style` from `engine/look/style.tsx` (points at the current style JSON).
- Faces: drawn in `engine/characters/face.tsx`; after changing faces or adding a character run
  `node tools/make-faces.mjs` to regenerate `public/characters/faces/<id>-<variant>.png`.
- Every world shot uses `WorldShot` (backdrop → 3D → fx → grade → captions).
- Stills: `node tools/still.mjs <Comp> <out.png> key=value ... [--frame=N] [--rebundle]`.
  Rebundle after any code change.
- R3F: `meshToonMaterial` has no `flatShading`; use non-indexed geometry for faceted looks.

## Video pipeline (Phase 3)
1. `videos/<date>-<slug>/script.md` (owner-approved, sources listed) → `scenes.txt` (one [beat] per line:
   speaker, say, subtitle, keyword, cue, shot, preset, face).
2. `python -I tools/build_video.py videos/<date>-<slug> [--retts|--recording]`
   (set `HF_HUB_OFFLINE=1`): placeholder TTS per line (Windows voice) or owner's `voice.wav`,
   faster-whisper "small" word timings (decode with ffmpeg → numpy; PyAV mismatch), beat timing,
   keyword cue times, ambience bed + ducking, two-pass loudness to -14 LUFS → `scenes.json`,
   `mix.wav`, copied to `public/videos/<slug>/`.
3. `node tools/storyboard.mjs <slug> 720 --rebundle` → one still per beat (cheap framing check).
4. Render the `Short` composition (props file `{"slug": "...", "res": 720|1080}`), then QC:
   blackdetect/freezedetect, ebur128 loudness, contact sheet.
- Shot templates live in `engine/shots/templates.tsx` (data in, camera + focus + 3D out).
  New videos pick templates by name; add a template only when a story needs a new kind of shot.
- `WorldShot` includes a WarmUp step: fresh shots must draw before capture (else blank first frame).

## Engine conventions
- Lay out 2D overlays in **design pixels for 1080x1920** and convert with `useUnit()` (`src/ui/units.ts`).
- Vertical compositions take `res` prop: 720 (preview, default) or 1080 (final).
  Pass via file: `--props=engine/presets/res-1080.json` (inline JSON breaks on Windows).
- ~80% of shots from templates (data only), ~20% hand-crafted hero shots (hook, climax, ending).
- New characters only via the character bible; new places only from the world kit.
- Keep 10–20 golden frames in `golden/`; check every engine change against them:
  `node tools/golden.mjs check` (must pass before committing engine changes). Only run
  `node tools/golden.mjs approve` after the owner approves a new look/version.
- Approved look now: `engine/look/style-v1.4.json` (v1.3 + tall ~3-head bodies, owner-picked 2026-11-10).
- Storyboards are ACTION FIRST: follow `docs/storyboard-rules.md` (>= 80% action shots, held props, travelling bodies).
- First locked look: `engine/look/style-v1.0.json` (GATE 2, 2026-11-08). Never edit it; a look
  change means a new `style-v1.x.json` + owner approval + new golden frames.
  In use: `style-v1.2.json` (v1.1 word captions + pacing; v1.2 adds `interior` + `fire` presets).
- Edit files with the Edit/Write tools or Python (UTF-8). Do NOT use PowerShell Get-Content/
  Set-Content for source edits (Windows PowerShell 5.1 garbles non-ASCII characters).

## Hardware & rendering (measured Phase 1, 2026-11-08)
- Actual PC: i5-10300H (4C/8T), 15.6 GB RAM, Intel UHD + NVIDIA Quadro P620.
  (The kickoff brief listed an older PC; the measured values above are correct.)
- Default GL: `--gl=angle` → WebGL2 on the Intel UHD (hardware). Other modes fall back to
  software (Microsoft Basic Render / SwiftShader). NVIDIA is not used by headless Chrome yet.
- Default concurrency 2 (4 is no faster).
- ALL temp/cache/render on D: inside this project. Always render through `node tools/run.mjs …`
  (sets TEMP/TMP to `.cache/tmp`). Run `npm run cleanup` after every render.
- 720p previews, 1080p finals only. DOF must be switchable/fakeable cheaply.

## Folders
`engine/{look,characters,worlds,props,cameras,shots,fx,director,presets}`, `audio/{sfx,music}`,
`tools/`, `golden/`, `videos/<date>-<slug>/{script.md,voice.wav,words.json,scenes.txt,custom/,out/}`,
`src/` (Remotion entry + compositions + ui), `out/` (scratch renders, git-ignored).

## Git
Commit and push at every gate. Private repo: https://github.com/saifullahraodev-prog/studio
(`gh` at `C:\Program Files\GitHub CLI\gh.exe`, signed in as saifullahraodev-prog).

## Director mode (Phase 4)
- Scene files whose beats name a `place:` + `cast:` are directed automatically (`tools/director.py`);
  render with the `Video` composition (props file `{"slug": ..., "res": 720|1080}`).
- New places go in `engine/director/places.tsx` (spots, props + insert cameras, establishing views,
  camera `bounds`). Shot types live in `engine/director/shots.tsx`.
- Rebundle after every `build_video.py` run: the bundle copies `public/` (scenes.json, mix.wav).

## Locked decisions from revision 2 (owner review, 2026-11-10)
- **Faces:** keep Variant D "Comic" (owner re-confirmed after seeing paper-panel options E/F/G, which stay
  available in `face.tsx`). Faces must stay clean: NO pen hatching on heads (it aliased into stripes);
  `tools/facecheck.py` (all characters x all presets) runs inside `node tools/golden.mjs check`.
- **World realism:** stylised characters in a near-real world: CC0 photo textures on near/mid surfaces
  (`<Real tex=...>` in `engine/look/materials.tsx`, files in `public/textures/`), photographic CC0 skies per
  preset (`public/sky/`, `<HdrSky>`), strong lens blur on the face, film grade (desaturate, warm highlights,
  vignette, deterministic grain). Every asset + licence in `CREDITS.md`. Values live in `style-v1.3.json`.
- **Preview mode:** `{"quality":"preview"}` in the props file switches off lens blur, grain and MSAA.
- **Camera grammar** (`style.camera`): every shot drifts (handheld), quick push-in on every emphasised
  word, an extreme close-up / low / top-down every ~4-6 shots, motion blur on fast action (sideways moves,
  sprints); whips between places, camera moves within a place.
- **Subtitles:** big centre keyword (yellow for numbers/emphasis) + small sentence subtitle at the top
  (white on a dark box, synced, inside the Shorts safe area) for muted viewers.


## Channel 3: "How We Ended Up" (approved look 2026-11-15)
- Concept + plan: `../How-We-Ended-Up-Channel-Plan.md`. Visual spec: `docs/howwe-visual-direction.md`.
- Look **"The Gallery"**: daylight museum, split by a centre pillar (Here vs There / Then vs Now), equal plinths + label
  cards, period rooms in the Then tint, framed wall maps, one lights-down spotlight reveal per video. 16:9 long-form.
- 2D SVG in Remotion (no Blender/3D). Code: `engine/howwe/{kit,frames}.tsx`; values ONLY from `engine/howwe/style-v1.0.json`
  (never edit; changes = new version + owner approval + `node tools/golden.mjs approve howwe`).
- People: faceless "diorama figures", posture tells the story; costumes/objects drawn from documented references;
  split colours are tied to screen POSITION, never to a culture. AI images only for optional empty backdrop plates.
- Production kit: `docs/howwe-kit.md`. A video = scene list JSON -> `HowVideo` composition (templates in `engine/howwe/templates.tsx`,
  transitions cut/dolly/door only). Storyboard: `node tools/howwe_storyboard.mjs <scenes.json> <outDir>`. Full renders need owner OK.
- Retention-first: write a script (say with *emphasis* + `on` word triggers) -> `tools/howwe_build.py` -> `tools/howwe_mix.py` ->
  `tools/howwe_pacing.py` must pass R1-R5 (first hook <=3 s, no static gap >4 s) before any render.

## Unsaid Stories (quiet 2D Shorts, `engine/quiet/`): workflow + motion rules (owner, 2026-12-14)
Workflow gates, one episode at a time, STOP at each for approval:
1. **Creative pitch** (Step 1: hook line, story, reply/caption, 2–3 options) → 2. production pack
   (`D:/shorts/DayNN_<Name>/1_script/` + `videos/<date>-<slug>/script.md`) → 3. background sets →
   4. props → 5. cast → 6. shots + storyboard (check close-ups: feet, hands, props, faces) →
   7. silent render **scene by scene** (never the whole video at once: render one scene, send it, get approval, next) → 8. sound (send the audio ALONE first) → 9. final mp4 + `DayNN_<Name>_UPLOAD.md`
   (title, description, tags, pinned comment, settings, music note) in the episode folder.
- Look: white hero in a gray world, stickman cast (`day01-cast.tsx`), text bubbles only, no voice, 9:16.
  No synthetic noise beds. Commit + push at every gate; run `node tools/golden.mjs check` (background, ~9 min)
  before committing engine changes.
Scene grammar (`engine/quiet/beats.ts`, owner brief 2026-12-15), for every NEW episode:
- Plan every shot as a `SceneBeat` in `engine/quiet/dayNN-beats.ts` BEFORE staging it: `framing` WIDE | MED | CU,
  `camera` STATIC_DRIFT | SLOW_ZOOM | SHAKE_IMPACT, `tempo` DELIBERATE_SLOW | HEAVY_LOAD | BRISK_CUT, plus
  `propFocus`, `accentColor`, `audioNote` (and `key`, `actions`, `impact`, `crowd` where they apply).
- `node tools/beats-check.mjs engine/quiet/dayNN-beats.ts` must print OK (no ERROR) before the storyboard gate.
  It enforces: crowds/evacuations are left out or at most 2 figures, never rushing (slow, damped);
  key emotional/prop beats are a CU with SLOW_ZOOM or DELIBERATE_SLOW; no more than 2 actions in a WIDE shot
  (split into WIDE + CU). Tempo lengths and missing impact frames are warnings.
- Stage from the beat: `camFor(beat, at, durF)` gives the shot's cam keys, drift, impact shake and dissolve;
  carrying uses `loadStep(f)` (slower stride + a dip on every footfall). Day 5 (`day05-beats.ts`) is the worked example.
Motion (`engine/quiet/motion.ts`), for every NEW episode:
- Render at **60 fps** (`fps={OUT_FPS}`, `durationInFrames = total * 2`), but write scenes in **30 fps units**:
  the video passes `f = authorF(frame)` (half-frames), times in seconds go through `secF()`.
- Limbs, props, entrances: `sp(f, a, b)` (spring damping 16 / stiffness 120 / mass 0.85), never a plain linear
  ramp. Big gestures: `antic()` (small pull-back first). Multi-part actions: `stag(f, a, b, i)` torso 0 → head 1
  → arm 2 (4 rendered frames apart). Fades (opacity) keep `win()`. Travel at constant speed (walking, running,
  cars) stays linear: that is how real movement looks.
- Camera keys use `camEase` (bezier 0.25, 0.1, 0.25, 1.0).
- Wrap scenes in `<LifeCtx.Provider value={{ on: true, f }}>`: every Stick then breathes (chest, head follows)
  and blinks (4 rendered frames, about every 110, offset per figure). It is OFF by default, so finished
  episodes (Days 1–3) render exactly as before.
- Breathing arms: `value={{ on: true, f, limbs: true }}` also lets hands (and held props) drift with the breath;
  pass `pin="F"|"B"|"FB"` on a Stick for any hand that grips another person, a bar or the floor.
Motion library (owner training sessions 2026-12-15: build once, reuse in every new project; each piece was
approved on a test clip in `D:/shorts/_tests/`). Use these instead of hand-keying:
- **Walking:** `walkGait(t, { stride, lean, armSwing })` (`gait.ts`, via `people.tsx`): keyed heel-strike → loading →
  mid-stance → push-off → swing; returns legs/arms/lean/headTilt/footAngleF/B and `x` = foot-locked travel.
  Place `x = x0 + w.x * s` (never `f * speed`: feet would slide), pass `footAngleF/B` and `tilt={w.headTilt}`.
  Tired walk: `t = f / 38`, stride 0.85 (Day 5 1988 shot).
- **Pull-ups:** seen FROM THE FRONT (owner: both hands must show): `pullUpFront(t, opts)` + `<StickFront>` (`front.tsx`),
  hands locked on the bar. `pullUpCycle` = side view, only if a shot needs it.
- **Push-ups:** `pushUpCycle(t, opts)`: side view, pivots on the toes, palms locked, goes properly deep
  (chest about 10 cm off the floor, body level). t = 0 is the bottom.
- **Running to music:** `RunBeatTest` in `exercise-test.tsx` (approved): `runCycle(t, effort)` from `day04-cast.tsx`, footfalls at
  t = k/2. Jog = one footfall per beat (effort 0.45) for a build-up; sprint = two per beat (effort 1) from the drop, effort
  eased in over 1.5 beats. Travel = sum of `runStride(effort)` per frame (feet never slide); camera follows the runner.
- **Jumping:** `jumpBig(u, cycleS)` (stand, wind-up with arms back, push, real-gravity flight, toe-first landing) and
  `jumpHop(u, cycleS, cMax, TO)`; both LAND at u = 0, so put u = 0 on the beat (`JumpBeatTest`, approved).
- **Skipping rope:** seen FROM THE FRONT (`RopeBeatTest`, approved): `StickFront` hopping, rope loop through both handles,
  under the feet at the top of each hop (slaps the floor), drawn behind/in front by its side. A hop every 2 beats
  in a build-up, every beat after the drop.
- **Boxing / shadow-boxing:** `boxPose(tSec, script, { beat })` (`box.ts`, `BoxBeatTest`, approved 2026-12-17): side view,
  orthodox (lead = near side = Stick F). Guard, bounce down on every beat, and punches `jab | cross | hook | upper | duck`
  given as `{ t, kind }` where t = the IMPACT time (put it on the beat; doubles on the half-beat). Body drives each punch
  (lean, weight shift `dx`, back heel lifts on the cross); feet stay planted (place Stick at `x + p.dx * s`). Punching arm
  gets a faint smear via `torsoToWorld` + `p.hot`. Next fighting steps: heavy bag, defence, getting hit, two-person exchange.
- **Boxing v2 (approved 2026-12-17, Day 7):** `boxPose(t, script, { gloves: true })` = fighter's guard (lead glove out in
  front of the face, rear glove at the jaw), wide low stance, never still: springy bounce (low ON the beat), hips rock the
  weight over 2 beats with shoulders then head following, gloves circle small. Hips LEAD every punch (HIP_LEAD 0.04 s)
  and rock back after. Draw fighters with `Fighter` (`day07-cast.tsx`): far glove BEHIND the body, near glove in front,
  `Stick hands={false}` under gloves. Red gloves stay RED inside the `Past` grade (redraw them outside it).
- **Two-fighter exchange (approved 2026-12-17, `day07-fight.tsx` ExchangeTest):** list blows as [beat, attacker, punch,
  land|block|duck|pull, power]; defenders get `hits` (head snap / block / body) or a duck/pull on the same beat. Pass
  `aim` so straight punches land at the OTHER's head height from the leaned shoulder (hero -34, 8%-bigger rival +18);
  the gap is solved so a full jab just touches the face. Landed = impact ring + streaks + sweat + small shake.
- **Knockdown (approved 2026-12-17, `day07-knock.tsx` KnockdownTest):** story time S is mapped to frames through a
  speed curve (0.25x slow-mo through hit + fall). `fallPose(u)` = snap (head back, arms fly up in FRONT, never over the
  face) -> stiff fall onto the back (lean to -90, off to 168) -> bounce/dust/shake; lying pose SUP_* is the get-up start.
  Blood = red drops with gravity from the mouth, splats on the canvas, trickle at the mouth. Ref walks in (walkGait),
  chops on each count; big white numbers. LitRing has a `back` slot for figures behind the fighters.
- **Comeback (approved 2026-12-17, `day07-comeback.tsx` ComebackTest):** get-up = keyframed poses LIE -> SIT (hand
  pushes the canvas) -> KNEE -> guard, blended with `blend()`. FOOTWORK: `feet(steps)` + `stepPose()` - steps are
  [beat, distance] in each fighter's own forward units; forward = lead foot first, backward = rear foot first, feet
  lift, body moves between; keep the sum of both fighters' steps so contact punches still meet at GAP. Owner wants
  DRAMA on the finisher: duck under a wild hook -> slow-mo LOAD (crouch, rear glove cocked low, tremble, vignette,
  heartbeat push-in) -> fast release -> ~0.35 s freeze with speed lines -> slow-mo fall. `makeFall(pose)` works for
  either fighter.
- **Lighting is required on new work (owner: "lighting very important, premium look"):** one motivated source per set
  (`day07-light.tsx` RIGS: ring rig / sun / street lamp / bulb), every figure gets `Shadow` (floor or wall, from that
  source) and `Rim` = HeroRimLight + BLOOM glow (owner: "add glow in the character too"; hero 0.55, gray cast ~0.3-0.35).
  Light overlay (`RingLight` etc.) goes on top of everything. Use `lighting.tsx` pieces; never ship flat panels.
- **Fast things need motion blur** (owner: "does not feel smooth" at a true 60 fps): anything moving more than about
  30 px per frame (ropes, swung objects) is drawn at ~8 moments across half a frame, faint, newest solid
  (see `ropeGeo` + SHUTTER in `exercise-test.tsx`). Check speed per frame before blaming the frame rate.
- **Protagonist in tests and new work:** plain and bald (all white, no hair, no cap, no extras). Owner: keep it simple
  and ASK before adding anything to a scene (even floor marks were asked first, then approved).
- **Rep timing:** `repCurve` (drive, sticking point, squeeze, controlled lowering, `fatigue` adds hesitation + shake).
  To music: pass `curve` (e.g. `beatRep1` in `exercise-test.tsx`): owner's pick is ONE full rep per beat, top landing
  ON the beat, bottom on the "and". Find the beat grid by measuring the song (onset autocorrelation), not by ear.
  ELECTROSOULS = 128 BPM, beats at song 30.454 + k × 0.46875 s, drop slams at 39.36 s.
- Smoothness: the root `<svg>` gets `shapeRendering`/`textRendering="geometricPrecision"` (stops text shimmer
  in slow zooms). CSS `translate3d`/`will-change` do nothing here: Remotion screenshots every frame on its own,
  there is no GPU layer between frames.
