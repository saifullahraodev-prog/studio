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

## Stickbelievable Shorts (2D stick channel)
- Rules: `docs/stickbelievable/shorts-playbook.md` (hook, pacing, loop, real music track, motion). From Short #17 (2026-12-15):
  **60 fps**, spring motion (`spr`/`mixS`/`act` in `engine/stick/motion.tsx`), no linear moves, characters never frozen.
  From Short #18 (2026-12-16): **rig v13 physics** (playbook 4c): `body: "v13"`, distance-driven `gait` (no skating feet), planted
  `stand`, automatic wrists + `holdAt` grips, `feel()` face timelines, anticipation -> action -> reaction (`ant`/`kick`/`fly`).
- Every new Short starts with a **creative pitch** (2-3 true-story options, hook line, why it travels) and the owner picks one
  before any script, art or sound is made.
- **CHARACTER (owner 2026-12-25, replaces "keep v14/v15"):** the original THIN stickman, rig v17 "Ink" (`engine/stick/ink*.tsx`, playbook 4g), dressed in full
  realistic slim clothes for the script; scenes brighter, closer and deeper.
- **GLOBAL PATCH RULES (owner 2026-12-24, permanent):** playbook 4f. Always: clean thumb / pinch / cuffs and real grip contact,
  mouths that move with brows + blink + head tilt on the beat, no foot sliding + ground-locked shadows, anticipation + arcs + lag on limbs and props.
  Self-check hands, feet, sync and continuity before showing anything.

## Channel 4: "Grampsake" (owner 2026-12-26; this folder D:/New channel/studio, branch channel/newchannel)
- Reference: @NeverStopirl. Emotional stickman Shorts about an ordinary old object ("The man is gone. The object is still here.").
  Both TRUE (fact-checked, sources in script.md, "Inspired by a true story") and made-up STORY Shorts are allowed.
- Same animation type as the reference: thin Ink stickman rig v17, floating name tags, big spaced dialogue text, dark moonlit
  scenes, one warm amber "memory light" on the hero object. Never: red scarf, the reference's titles ("Its Just an Old ___") or its objects.
- Rules: `docs/grampsake/channel-bible.md`. Setup texts: `docs/grampsake/channel-setup.md`. Ideas: `docs/grampsake/idea-bank.md`.
- Code: `engine/grampsake/{kit,brand,entry}.tsx`. Brand art: `node tools/grampsake-brand.mjs` -> `docs/grampsake/brand/`.
- **QUALITY RULES (owner 2026-12-26, permanent): `docs/grampsake/production-rules.md`**: 1080x1920 60 fps; sets inside `Cam bg=`;
  constant natural motion via `engine/grampsake/life.tsx` (`dr`, `tk`, `nod`, `Hang`, `SEAT`, `winder`); arms never cross faces;
  real CC0 recordings only via `tools/grampsake_sfx.py`; upload sheet `videos/<...>/upload.md` for every Short.
- **FINISH + PIPELINE (2026-12-31, ported from the owner's unsaid-stories-shorts repo):** one key light per shot + `Lit` on every
  figure, `MoBlur` on fast objects, `WhipBlur` on hard action cuts, `FilmFinish` grade (`engine/grampsake/finish.tsx`); render in
  parts with a frame-checked join (`node tools/gs-parts.mjs`), QC with `python -I tools/gs_qc.py`. Character designs unchanged.
