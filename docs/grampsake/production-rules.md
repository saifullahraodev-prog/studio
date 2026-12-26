# Grampsake production rules (owner feedback on Short #1, 2026-12-26: permanent)

Every new Grampsake Short follows these. They come from the owner's corrections on Short #1 ("Pocket watch").
Self-check every rule on stills BEFORE showing anything to the owner.

## Output
- **1080x1920, 60 fps**, high quality (`--crf=16 --jpeg-quality=95`, AAC 320k). 40-60 s.
- Music: a trending track the owner names. If it is commercial we do NOT download it: measure its BPM + structure in the
  browser, cut every shot on its bars (`engine/grampsake/beat.ts`), and the owner adds it in YouTube's Shorts editor at the
  start time we give. Our render carries only the sound effects.

## Placement (no floating people)
- The set is ALWAYS drawn inside the camera: `<Cam ... bg={<Set />}>`. Never draw a set outside `Cam`
  (that made people float above floors and porches when the camera zoomed).
- Feet stand on the floor line `G` of their set. Seated people sit on something real (chair, crate, bench).
- Two characters never overlap; nobody is squeezed into furniture. Frame heads fully, no edge cuts.
- The camera never shows the edge of a set (sets span x -800..1900).

## Motion (nothing is ever a still)
- Every character moves in every frame: breathing, hand drift (`dr`), weight shift, head tilt.
- Mouths move on every line they speak (`tk`), with small head nods on speech (`nod`).
- Real actions, not poses: lift, shake, wind, reach, hand over, run with `gait()` (no skating; scroll the ground with the walk).
- Faces blend between expressions (`face(t, [[frame, expr], ...])`) and blink.
- **Arms never cross the face or come out of the mouth.** Hands to the face only from the outside and only when it reads
  clearly; otherwise use calm gestures (hand on knee, thumb rub, squeeze, open palm toward the other person).
- Props obey gravity: hanging objects hang straight down from the fingers (`HW` = held, world-space), with a soft swing after moves.
- Camera: smooth push-ins, gentle handheld drift, a small zoom kick on the music's beat (none in the song's silence).

## Sound (natural, never sloppy)
- **Real CC0 recordings only** (BigSoundBank first; every file + page in `audio/LICENSES.md`).
  No synthetic swooshes, pops, risers or buzzy hums.
- Cut single events (ticks, clicks, footsteps) out of recordings and re-time them to the picture (`tools/grampsake_sfx.py`).
- Distance is real: far sounds are filtered and echoed, close sounds are dry.
- Beds (wind, rain, sea) duck under the emotional moments so the hero sound carries them.
- Ask the owner before downloading new files (name, source, size).

## Design quality
- No sloppy shapes: clean outlines, objects held with real grip contact, props at believable sizes.
- Check hands, feet, sync and continuity on a contact sheet (3 frames per shot) before the full render.

## Pipeline for a new Short
1. Creative pitch (2-3 original options) -> owner picks.
2. `videos/<date>-gs-<slug>/script.md` (beats, lines, sound notes, sources if TRUE) -> owner approves.
3. Beat grid in `beat.ts`-style units; shots built from `engine/grampsake/life.tsx` helpers + set kits.
4. Storyboard stills: `node tools/grampsake-board.mjs <outDir>` -> contact sheet -> owner check.
5. Sound: `python -I tools/grampsake_<slug>_sfx.py` (uses `tools/grampsake_sfx.py`).
6. Render: bundle `engine/grampsake/entry.tsx`, render the Short composition at 1080p60, QC (blackdetect/freezedetect,
   ebur128), contact sheet, then send.
7. Upload sheet `videos/<...>/upload.md` (title, description, tags, hashtags, pinned comment).

## Upload sheet (SEO) for every Short: `videos/<...>/upload.md`
- Before writing it, search YouTube for the topic: avoid titles that are already used; find the angle nobody uses.
- Title <= 60 characters: "Grandpa"/the object first + a mystery or promise + one emoji (😢 / 💔). No dates or clock times.
- Description: line 1 = the hook (searchable words), line 2-3 = the setting, then the comment question + subscribe line,
  then 6-8 hashtags (first three: #shorts + 2 topic tags), then the BigSoundBank credit.
- Tags: 12-16 search phrases (topic, era, object, "emotional story", "animated story", "grampsake").
- Settings: not made for kids, Film & Animation, synthetic content = No, post 5-7 pm US Eastern, cover frame named.
- Template: `videos/2026-12-26-gs-pocket-watch/upload.md`.
