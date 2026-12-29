# Day 17 · "THE LAST DANCE" · production pack v1 (2026-12-28)

**Story in one line:** every day at 3:00 an old man in a care home puts on a record and dances with nobody. We see 50
years of him dancing with his wife. She lives in the room next door now, and she doesn't know who he is. But when the
song reaches her, her feet remember.
**Last line:** *"She forgot my name. / She never forgot the steps."*

**Look:** the usual Unsaid Stories world (stick figures, text bubbles only, no voice, 9:16, 60 fps, bright clothes, one
motivated light per set, rim light). **One colour: red, only on Rose's feet**: her red dancing shoes when she's young, her red
slippers when she's old, and the faint "ghost" red shoes beside his slippers in shot 5. Nothing else in the video is red.
**Cast (new, `engine/quiet/day17-cast.tsx`):**
- **Walter**: the plain white hero. Young: dark quiff, a mustard shirt. Old: grey hair at the sides, glasses, a teal cardigan, brown slippers.
- **Rose**: a ponytail and a bright dress (sky blue at the dance hall, white at the wedding). Old: a grey bun, a lilac cardigan, red slippers.
- **The nurse**: mint scrubs, short dark hair. She's only ever in the doorway, one figure.
- **Their daughter**: about 5, pigtails, yellow dress (shot 12 only).
**Animals:** the care-home cat (on the bed, then on his lap, then jumps off), a bird at the window, doves at the wedding, a puppy
in the kitchen, the pigeons under the street lamp. They react to the big moments.

---

## 0 · Music and beat grid (measured, not by ear)

- **Song:** VIDEOCLUB, "Amour plastique". Your file is copied to `_SoundLibrary/music/amour_plastique_videoclub.mp3`.
  **120.2 BPM** (measured): one beat = 0.499 s, one bar = 1.997 s.
- **The cut:** song **1:42.42 → 2:36.33** gives video **0:00 → 0:53.91** (27 bars). The song starts on a crash, 0.6 s before 1:43, so
  the very first frame hits. It fades out over the last bar. File: `3_audio/D17_music_53.9s.wav` (and `studio/public/quiet/day17/music.wav`).
- Every shot starts on a bar line, so every cut lands on the beat.

| Video time | Bars | The song (measured) | Use |
|---|---|---|---|
| **0.0** – 16.0 | 1–8 | Opens on a **crash**, steady groove | Care home: he dances alone |
| 16.0 – 31.9 | 9–16 | Brighter, more synth | 50 years of dancing, a cut on every bar |
| **31.9** – 39.9 | 17–20 | **Big crash** | The room next door: "Who are you?" |
| 39.9 – 47.9 | 21–24 | Thinner, calmer | The music reaches her, and her feet remember |
| 47.9 – 53.9 | 25–27 | Lifts again, **crash at 49.9** | The last dance, the last line, fade |

---

## 1 · Shot table (25 shots · `studio/engine/quiet/day17-beats.ts`, beats-check OK)

| # | Start | Bars | Shot | What happens (beat moments) | Sound |
|---|---|---|---|---|---|
| 1 | 0.00 | 1 | **HOOK · CU** | The needle drops onto a spinning record **on the crash**. | Crash, vinyl crackle |
| 2 | 2.00 | 2 | MED · his room | The clock says **3:00**. Old Walter gets up from his armchair, bows to the empty chair, and holds out his hand on b3. | Clock chime |
| 3 | 3.99 | 3–4 | WIDE · his room | He dances with nobody, arms held around the air, a sway step **on every beat**, a slow turn. The nurse stops in the doorway with a tray; the cat watches from the bed. | Slipper shuffles |
| 4 | 7.99 | 5 | CU | The nurse, puzzled. Small bubble: **"Every day at 3…"** | |
| 5 | 9.98 | 6 | **CU · feet** | His brown slippers do the step. A faint pair of **red shoes** fades in beside them and steps with him. | Soft shimmer |
| 6 | 11.98 | 7–8 | **CU** | He dips the empty air, eyes closed, smiling. Slow push-in to his face; a white flash on the last beat takes us back in time. | Riser |
| 7 | **15.97** | 9 | WIDE · dance hall, 1975 | A glitter ball. Young Walter crosses the floor and holds out his hand (the same gesture as shot 2). Young Rose, **red shoes**, laughs and takes it on b3. | Whoosh |
| 8 | 17.97 | 10 | MED | Their first twirl: she spins under his arm **on b1**, and the red shoes flash. We cut in the middle of the spin… | Whoosh |
| 9 | 19.97 | 11 | MED · wedding | …and the spin ends at their wedding, her veil flying. Confetti and doves on b3. | Bells, doves |
| 10 | 21.96 | 12 | MED · tiny kitchen | They dance while cooking; the toast **pops on b3** and smokes; the puppy bounces. | Toaster pop, yap |
| 11 | 23.96 | 13 | WIDE · street lamp, night rain | He throws the umbrella away on b1; they dance, the puddles splash on the beats. | Rain, splashes |
| 12 | 25.96 | 14 | MED · living room | The **same record player** as shot 1. Their little girl dances standing on his feet; Rose claps on the beats. | Giggle, claps |
| 13 | 27.95 | 15 (½) | CU · flash | A **"25"** cake, and the same dip. | Hit |
| 14 | 28.95 | 15 (½) | CU · flash | A **"50"** cake, both grey now, the same dip. | Hit |
| 15 | 29.95 | 16 | **CU** | Old Rose stops in the middle of a step and looks at her hand, lost. | The song keeps going |
| 16 | **31.95** | 17 | WIDE · her room | **On the crash:** the care home again, the room next door. Old Rose in a chair by the window, **red slippers**. Walter comes in smiling, holding a flower. | Crash, door |
| 17 | 33.94 | 18 | **CU** | Rose looks at him, polite and blank: **"Who are you?"** on b1. | Bubble pop |
| 18 | 35.94 | 19 | **CU** | His smile fades. He lowers the flower. She turns back to the window. | |
| 19 | 37.94 | 20 | MED · his room | He sits back down. The record is still spinning, the flower is on the table, and the cat climbs onto his lap. | Purr |
| 20 | **39.93** | 21–22 | WIDE · corridor | Calm part. The nurse walks Rose slowly past his open door. The music spills out. **Rose stops.** | Slow steps |
| 21 | 43.93 | 23 | **CU · feet** | Her red slippers tap on the beat, then do the step: the mirror of shot 5. | Taps on the beats |
| 22 | 45.92 | 24 | **CU** | Rose in his doorway holds out her hand: his gesture, now hers. He looks up; the cat jumps off. | |
| 23 | **47.92** | 25 | MED | The lift. He takes her hand and stands; they sway. The nurse in the doorway puts her hand over her mouth. | The lift |
| 24 | **49.92** | 26 | WIDE | The twirl **on the crash**, the red slippers flash. Text: **"She forgot my name."** (b1), **"She never forgot the steps."** (b3). | Crash |
| 25 | 51.91 | 27 | **CU** | Cheek to cheek, eyes closed, both lines still on screen. Fade to black. | Song fades out |

**Why it holds:** a mystery in the first 3 s (why is he dancing with nobody?), the ghost red shoes as a clue, a fast montage
where each cut continues the same move (the dopamine part), the hard turn on the crash, and the payoff on the lift. The
red shoes / red slippers let viewers work out who Rose is a second before he does, so they rewatch.

---

## 2 · New pieces to build (I'll reuse what we have where I can)

- **Dancing to the beat** (new, for the motion library): a couple's hold, a sway step on every beat, a twirl under the arm
  that lands on a beat, a dip on the bar line, and the same moves danced alone (his arms around nobody). I'll show it on a test clip first.
- Sets: his care-home room, her room next door + the corridor, a 1975 dance hall, a wedding, a tiny kitchen, a rainy street at night,
  their living room (with the same record player).

## 3 · Questions for you (I'll ask before adding anything)

1. **Dementia:** I show it only as "Who are you?" and the lost look in shot 15. No hospital, no signs on the doors. Is that OK?
2. **Names:** Walter and Rose never appear on screen. Should we show "Walter & Rose" on the wedding cake, or keep them nameless?
3. **The daughter (shot 12):** is she OK, or should that bar be another dance moment of just the two of them?

## 4 · Next steps (one gate at a time)

Sets → props (record player, records, flower, umbrella, cakes, toaster, tray) → cast + the dance test clip → storyboard →
scene-by-scene silent renders → sound (sent on its own first) → final + upload sheet.
