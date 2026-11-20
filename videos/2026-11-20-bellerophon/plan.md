# Bellerophon: full video plan (draft v1, for your approval)

**Napoleon Surrendered to THIS Ship… Then 8,000 People Rowed Out to Stare** · 16:9 · 10:11 · your voice (one file, pauses tightened, checked word by word)

- **147 shots**, 4.2 s each on average (longest 7.2 s), cut exactly on your voice. A sound effect on every cut and reveal.
- **Voice + sound effects only, no music** (your rule for Ship Guy videos).
- Every shot, row by row: [plan-shots.md](plan-shots.md) (time, caption, what we see).
- The machine-readable version is [beats.txt](beats.txt) (one line per shot); it is already timed to your voice in
  `public/shipguy/bellerophon/timeline.json`.

## How it keeps people watching

1. **The hook is two strange pictures, not dates:** Napoleon hidden in a barrel breathing through tubes, then a sea of
   rowing boats around one warship. The story starts at 0:48.
2. **The twist is planted early and paid off at the end:** this exact ship fought the French at the Nile (right beside
   L'Orient when it blew up) and at Trafalgar. At the end the navy takes her name away… to give it to HMS *Waterloo*.
3. **Fast montages where the script lists things:** the escape plans A / B / C on a chalkboard; the crowd counter
   1,000 boats × 8 = 8,000 people.
4. **The Ship Guy is a time-traveller inside the story** (27 shots): knocks on the barrel ("Hello?"), lifts the lid and
   finds a tiny bicorne, stands with his own tiny telescope next to Maitland, blows at the brig's floppy sails, taps his
   watch at 6:00 ("too early, sorry"), stands in the marines' line, watches the crowd with binoculars, holds up a
   bishop's mitre at "Archbishop?", facepalms at HMS *Waterloo*.
5. **Respect where it matters:** the drowning in the crowd (6:50) and the farewell (8:52–9:24) are quiet, slow shots with
   no gags and only natural sounds (water, wind, a drum roll for the marines).

## The 9 parts (times from your recording)

| part | starts | feel |
|---|---|---|
| 0. Hook | 0:00 | mystery |
| 1. The Billy Ruffian | 0:48 | proud, action (the Nile at night) |
| 2. Trapped at Rochefort | 1:56 | cat and mouse, funny (the barrel) |
| 3. The deal | 3:12 | tense race at dawn, then awkward-funny |
| 4. Life on board | 4:52 | curious, then quiet (France disappears) |
| 5. The celebrity | 5:38 | crazy crowd, one quiet beat |
| 6. Worse than a cage | 7:12 | drama, then farce (the lawyer chase) |
| 7. The last goodbye | 8:27 | quiet, respectful |
| 8. What happened to the Billy Ruffian | 9:24 | twist, warm ending |

## What I need to build (new for this story: the age of sail)

All earlier Ship Guy scenes are modern (container ships, bridges, engines), so this video needs a new set of
**1815 scenes** in a new file `engine/shipguy/templates6.tsx`, in the same detailed hand-drawn style as the HD ships:

- **New ships:** the Bellerophon (two-deck 74-gun ship of the line, with gun ports, rigging, sails, the stern windows and
  gold name), L'Orient (bigger, three decks), a French frigate, a small brig, a Danish sloop, rowing barges, a sea of
  little rowing boats, the Northumberland, the prison hulk.
- **New people:** **Napoleon** (grey coat, bicorne hat, hand in waistcoat) and **Captain Maitland** (navy captain's coat),
  plus Royal Marines in red coats, sailors in 1815 clothes, and crowd people in top hats and bonnets. They are built from
  the same puppet as the Ship Guy, so they move and talk the same way.
- **Scene types:** `port1815` (Rochefort by night/day), `bello` (the Bellerophon in many views), `barrel` (the barrel plan),
  `plans` (chalkboard), `rowout`, `nile` (night battle + explosion), `trafalgar`, `waterloo`, `map1815` (old-style sea
  maps), `maitland`, `nap`, `letter`, `race` (split screen), `boarding`, `marines`, `cabin`, `stern`, `devon`, `crowd`
  (the boats, top-down and close), `painter`, `decision`, `cage`, `lawyer` (the chase), `farewell`, `hulk`, `endcard6`.
- **Reused:** `guy` (the Ship Guy host shots on paper) for 11 talking shots.
- **Sound:** new sea-and-sail effects (creaking timber, ropes, cannon, distant crowd, oars, ship's bell, drum roll).

## Steps from here (I stop for your OK at each ★)

1. ★ **You approve this plan.** Changes are cheap now (swap a picture, add or cut Ship Guy gags).
2. I build the scenes, the two characters and the sound mix. This is the biggest step: about 25 new scene types.
3. ★ **Storyboard:** one still per shot (about 10 pages), so you can check every picture before anything is rendered.
4. ★ **60-second test render** (a couple of minutes to render).
5. ★ **Full render:** about 25–30 minutes, then checks, thumbnails, subtitles and the upload text.
