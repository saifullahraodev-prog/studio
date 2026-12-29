# Day 18 · "NOT ONE ARROW" · production pack v1 (2026-12-29)

**Story in one line:** two armies face each other at dawn. The huge one rains arrows on the small one. An old man walks out,
drops his sword, and opens his arms. Hundreds of arrows fall around him, and not one touches him. Then we learn why: he
taught every one of those archers to shoot, and told them never to aim at an open heart.
**Last line:** *"How did they all miss?" / "They didn't miss."* Then the text **"He taught every one of them."**

**Look:** the usual Unsaid Stories world (stick figures, 9:16, 60 fps, one motivated light per set, rim light, contact shadows,
big characters with a close camera, feet on the ground). **This episode has voices** (your ElevenLabs lines, section 3), with a
small subtitle bubble under each line for people watching on mute.
**Light:** a low dawn sun behind the enemy ridge, so the archers are dark against a gold sky, and the arrow cloud blots out the sun.
**One colour: green, only on the village scarf.** The old man ties it on a child in the flashback. In the present, the young
archer wears it, and when the bows drop we see it on many of the archers: they all came from his village. Nothing else is green.
**Cast (new, `engine/quiet/day18-cast.tsx`):**
- **The old man**: the plain white hero. A short grey beard, a plain tunic, sandals. Light leather armour that he takes off.
  In the flashback: the same, but with a dark beard.
- **The boy**: about 13, a helmet too big for him that keeps slipping, a big round shield, a green scarf.
- **The general**: dark armour, a tall plume, a cape, a sword. He stands on a rock in front of his archers.
- **The young archer**: about 20, hood down, a quiver, the green scarf. As a child (flashback, about 8): the same face, a small bow.
- **The armies**: dark silhouette rows (helmets, spears, bows), not separate walking figures. They only move as whole rows:
  drawing, dropping bows, kneeling. Nobody rushes, which keeps to the crowd rule.

---

## 0 · Music and beat grid (measured, not by ear)

- **Song:** ilyhiryu, "smezir_2 (Slowed)". Your file is copied to `_SoundLibrary/music/smezir2_slowed_ilyhiryu.mp3`.
  **100.1 BPM** (measured on the kick drum): one beat = 0.599 s, one bar = 2.397 s. Bar lines in the song: 0.142 + k × 2.397 s.
- **The cut:** song **0:02.54 → 0:55.28** gives video **0:00 → 0:52.74** (22 bars). It fades out over the last bar.
  File: `3_audio/D18_music_52.7s.wav` (and `studio/public/quiet/day18/music.wav`).
- Every shot starts on a bar line, so every cut lands on the beat.

| Video time | Bars | The song (measured) | Use |
|---|---|---|---|
| **0.0** – 13.5 | 1–6 | Build, getting brighter all the time | The armies, the bows drawn, the old man walks out |
| 13.5 – 16.8 | 6–7 | **Stutters into silence** three times | "LOOSE!": the arrows hang in the sky; he opens his arms |
| **16.8** | 8 | **THE DROP** (heavy bass) | The arrows slam down around him on the beats |
| 16.8 – 52.7 | 8–22 | Steady and heavy to the end, **cymbal hit at 26.4** | Second volley on the cymbal, the reveal, the bows drop, the ending |

---

## 1 · Shot table (22 shots, one per bar · `studio/engine/quiet/day18-beats.ts` comes at the storyboard gate)

b1 to b4 are the four beats of the bar. "&" is the half-beat.

| # | Start | Bar | Shot | What happens (beat moments) | Voice / sound |
|---|---|---|---|---|---|
| 1 | 0.00 | 1 | **HOOK · WIDE** | Dawn. A small ragged line at the bottom; on the ridge, a wall of dark archers against the gold sun. Slow push in. Banners flap. | Wind, banners |
| 2 | 2.40 | 2 | **CU** · the boy | His hands shake on the big shield; the helmet slips over his eyes on b3 and he pushes it up. | **Boy:** "We're all going to die." |
| 3 | 4.79 | 3 | MED · the general | On his rock, cape blowing. He raises his sword on b1, and shouts on b3. | **General:** "ARCHERS!" |
| 4 | 7.19 | 4 | WIDE → CU | The bows are drawn **one row per beat** (b1–b4), then a close-up of a string creaking back on b4. | String creaks on each beat |
| 5 | 9.59 | 5 | MED · our line | The old man steps out past the boy. His sword drops into the dirt on b1, his armour on b3. | Two thuds |
| 6 | 11.99 | 6 | **CU** | The boy grabs his sleeve; the old man gently takes the hand off and looks back. | **Old man:** "Stay behind me." |
| 7 | 14.38 | 7 | WIDE, low behind him | **"LOOSE!"** on b1: a black cloud of arrows rises and covers the sun. In the song's silences they hang in the sky. On b3 he **opens his arms**, chest out, chin up. | **General:** "LOOSE!", the volley's whoosh, then silence |
| 8 | **16.78** | 8 | **DROP · WIDE** | **The arrows slam down** all around him on every beat and half-beat, dust bursting, the camera shaking. He doesn't move. | Thunks on the beats |
| 9 | 19.18 | 9 | **CU** · his face | Calm, eyes open. Arrows rain past behind him; one flies past his cheek on b3 and moves his beard. | Arrow fly-by |
| 10 | 21.57 | 10 | **CU** · his feet | The arrows stake the ground in a **perfect ring** around his sandals, one more on each beat. Not one inside. | Thunks |
| 11 | 23.97 | 11 | MED | The boy peeks over the shield, his jaw drops. The general shouts on b3. | **General:** "AGAIN!" |
| 12 | **26.37** | 12 | WIDE | **On the cymbal:** fire arrows. He walks forward **one step per beat**, arms still open, and the burning rain splits around him. | Fire whoosh, steps |
| 13 | 28.77 | 13 | **CU** · the young archer | His hands shake on the drawn string, sweat. The **green scarf** at his neck. | Heartbeat |
| 14 | 31.16 | 14 | FLASHBACK · MED (sepia) | Years ago, a village range. The old man (dark beard) fixes a little boy's elbow on the bow. | **Old man:** "Aim true." |
| 15 | 33.56 | 15 | FLASHBACK · **CU** | He puts his hand on the child's chest, then ties the green scarf around his neck on b3. | **Old man:** "But never at an open heart." |
| 16 | 35.96 | 16 | MED | White flash back to now. The general screams on b1. The young archer **lowers his bow** on b3. | **General:** "SHOOT HIM!" |
| 17 | 38.35 | 17 | WIDE | **The domino:** row by row, one row per beat, the bows drop. Green scarves everywhere in the rows. | Bows clatter on the beats |
| 18 | 40.75 | 18 | MED | The general rips a bow from an archer and draws it at the old man (b1), aims (b3). | Creak |
| 19 | 43.15 | 19 | **CU** | **Thwack:** on b1 the young archer's arrow splits the general's bow in his hands (short slow-mo). The general stumbles back. | Crack |
| 20 | 45.54 | 20 | WIDE | The whole enemy army **kneels**, one row per beat. The old man slowly lowers his arms. | Armour clanks |
| 21 | 47.94 | 21 | MED | The boy runs up to him on b1. The old man smiles on b3. | **Boy:** "How did they all miss?" / **Old man:** "They didn't miss." |
| 22 | 50.34 | 22 | WIDE, pulling up | Over the field: the ring of arrows around the spot where he stood. Text: **"He taught every one of them."** Fade to black. | The song fades out |

**Why it holds:**
- A threat in the first 2 s (a wall of archers, "We're all going to die").
- The song's silences hold the arrows in the sky.
- The drop is the impossible image: a ring of arrows and not one hit.
- The green scarf is a clue that viewers can catch before the flashback.
- The domino of dropped bows is very replayable.
- "They didn't miss" turns the whole video around in three words, so people watch it again.

---

## 2 · New pieces to build (I'll reuse what we have where I can)

- **Arrows:** a volley as a cloud (hundreds of small arrows, motion blur, real flight arcs), arrows sticking into the ground at an
  angle (a small dust puff and a wobble when they land), fire arrows (a small flame trail), the arrow fly-by in shot 9.
- **Army rows:** silhouette rows that can draw bows, drop bows and kneel, row by row on the beat.
- **Poses:** drawing a bow (front and side), opening the arms wide with the chest out, taking off the armour, kneeling.
- **Sets:** the dawn battlefield (low view and high view), the general's rock, the sepia village range (flashback).
- **A test clip first:** the volley + the arrow ring + the old man with open arms, timed to the drop, before the storyboard.

## 3 · The voice lines (you make these in ElevenLabs)

Make each line as its own mp3 and put it in `Day18_NotOneArrow/3_audio/voices/` with the file name below. I'll time each one to its
beat, add a little battlefield echo, and keep the music under it. Make two or three takes of a line if you like; I'll pick the best fit.
Settings that usually work: model **Eleven v3** (or Multilingual v2), stability about **35–45** for the shouts and **50–60** for the
calm lines, and leave style low.

| File | Who | Line | How it should sound |
|---|---|---|---|
| `boy_1.mp3` | Boy (about 13) | "We're all going to die." | Scared, a shaky whisper, holding back tears |
| `general_1.mp3` | General | "ARCHERS!" | Deep, harsh, a commanding shout across a field |
| `old_1.mp3` | Old man | "Stay behind me." | Calm, low, warm, unafraid. Quiet, not a shout |
| `general_2.mp3` | General | "LOOSE!" | A big, sharp shout, cut off short |
| `general_3.mp3` | General | "AGAIN!" | Angry, not believing what he sees |
| `old_2.mp3` | Old man (younger, flashback) | "Aim true." | Kind, patient teacher, a little smile |
| `old_3.mp3` | Old man (younger, flashback) | "But never at an open heart." | Soft and serious, close to the child |
| `general_4.mp3` | General | "SHOOT HIM!" | Furious, voice cracking, almost a scream |
| `boy_2.mp3` | Boy | "How did they all miss?" | Breathless, amazed |
| `old_4.mp3` | Old man | "They didn't miss." | Quiet, tired, a smile you can hear |

The last text, **"He taught every one of them."**, is on screen only, with no voice.

## 4 · Questions for you (I'll ask before adding anything)

1. **Fire arrows (shot 12):** OK, or keep all the arrows plain?
2. **No one gets hurt:** no arrow hits anybody in the whole video, and there's no blood. OK?
3. **The old man's flashback:** sepia with a dark beard, like the Day 17 montage. OK?
4. **Arrow sounds:** our library has whooshes and thuds but no real arrow sounds. At the sound gate I may ask to download 3–4 free
   (Pixabay) arrow sounds: a volley whoosh, a thunk into the ground, a fly-by, a bow creak.

## 5 · Next steps (one gate at a time)

Sets → props (bows, arrows, quivers, the sword, the armour, the shield, the scarf) → cast + the arrow test clip → storyboard →
scene-by-scene silent renders → sound with your voices (sent on its own first) → final + upload sheet.
