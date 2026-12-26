> SUPERSEDED 2026-12-26: owner picked **Still Here**, true + made-up stories, reference animation type. See `docs/stillhere/channel-bible.md`.

# New channel plan (DRAFT v0.1, 2026-12-26, waiting for owner approval)

Workspace: `D:\New channel\studio` (a full copy of the studio engine, git branch `channel/newchannel`).
The original studio at `D:\Studio Project\studio` is untouched.

## 1. What the reference channel does (@NeverStopirl, "NEVER STOP", checked 2026-12-26)

- 70.2K subscribers, 28 uploads, **Shorts only**.
- Top Shorts: "Its Just an Old Pistol...." 9.5M, "Just an Old Hat..." 4.2M, "Just an Old Blanket...." 3.9M,
  "Its Just an Old Painting" 3.7M, "Its Just an Old Rifle" 3.1M, Crown 2.6M, Radio 2.3M, Bag, Sword, Goggles, Rope, Chain, Lantern, Whistle.
- **The formula:** a kid finds an old object at home and asks "Grandpa... what is this?". Flashback to war (night, snow,
  searchlights, trenches), where the object saved someone or kept a promise ("You're going home. I promise.").
  Back in the present, the kid understands. The title calls the object "just an old ___", and the story proves it isn't.
- Smaller side topic: motivation / discipline ("It was never luck..", "Never Let Comfort Control You"): 100K-2.7M, weaker than the object stories.
- **Look:** thin white stickmen with round heads (almost no face), small dark costume pieces (helmets, caps, coats),
  floating name tags above each character (GRANDPA, KID, SOLDIER, ENEMY OFFICER), dark blue moonlit scenes with warm lamp light,
  big spaced white dialogue text, sad piano / orchestral music.

**What wins:** one object, one emotional promise, a grandparent-grandchild frame, war or hardship, a twist about why the object matters.
This matches what our own analytics already said (playbook 2c: "object-in-hands question hooks + story arcs win, 82%").

## 2. Our channel (proposal)

- **Niche:** emotional "heirloom" stories: an ordinary old object and the person who kept it, told in under 60 s.
- **Our own twist (so we are not a copy):**
  1. Every story is inspired by a **real, documented** event (WWI, WWII, Korea, Titanic, Dust Bowl, mine disasters, famous rescues)
     with sources in `script.md`, and the last card says "Inspired by a true story: ___". The reference channel is fiction.
  2. Not only war: also firefighters, sailors, miners, doctors, mothers, immigrants. Wider audience, more topics.
  3. Our own mascot and colours (the reference uses a red scarf, we never do).
  4. Our own title formula (we do NOT reuse "Its Just an Old ___"). Options: "Grandpa kept this ___ for 60 years", "Why grandpa never sold this ___", "Don't throw away grandpa's ___".
- **Format:** vertical Shorts, 40-60 s, 60 fps, 1080x1920. Long videos later, only after Shorts show traction.
- **Audience:** English-speaking, 18-45, US/UK/Canada (same as the studio).

## 3. How we make it (reused engine, nothing new to install)

- Characters: our approved thin **Ink stickman rig v17** (`engine/stick/ink*.tsx`, playbook 4g), already used for the WWII medic Short #28 (Doss):
  night battle, fire, wounds, rope, Bible, all built. That Short is the closest thing to this look and becomes our starting kit.
- Scenes: Remotion 2D (no Blender), the same pipeline as Stickbelievable Shorts: script -> voice -> word timings -> storyboard stills -> owner OK -> render.
- New pieces to build for this channel:
  - floating name tags above characters (our style),
  - a "present day" home set (attic, living room, lamp) and a cross-fade into the flashback,
  - an old-object close-up shot (the hero object glows slightly when the kid holds it),
  - our channel mascot + avatar + banner.
- Music: emotional piano / strings from our CC0 / Pixabay library (every file listed in `audio/LICENSES.md`).

## 4. Owner decisions needed (GATE 0)

1. Channel name and handle (options below).
2. The twist: true stories (recommended) or fiction like the reference?
3. Which first story (pitches below).
4. Voice: your recorded voice, or captions + music only (the reference uses on-screen dialogue only, no narrator).

### Name ideas
- **"Grandpa Kept It"**
- **"Old Things, Real Stories"**
- **"The Heirloom"**
- **"Still Here"** (the object is still here, the man is not)

### First Short pitches (all true stories)
- **A. The Bible that stopped a bullet (WWII).** Several soldiers really survived because a pocket Bible or cigarette case stopped a bullet.
  Hook: kid holds a small book with a hole in it: "Grandpa... why does your book have a hole?"
- **B. The harmonica of Christmas 1914 (WWI truce).** Soldiers on both sides sang and played across no man's land.
  Hook: "Grandpa, why won't you let anyone play this?"
- **C. The Titanic lifeboat that went back.** Officer Harold Lowe rowed lifeboat 14 back into the dark water and pulled survivors out.
  The heirloom object (an oar, a lantern) is chosen after the fact check.
  Hook: "It's just an oar." "No. This oar went back when nobody else did."

(Facts in each pitch are checked against reliable sources before any script is written.)
