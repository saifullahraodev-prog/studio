# Day 16 · "I WON'T LET GO" · production pack v1.1 (2026-12-28)

**v1.1 (owner notes):** faster montage (16 cuts in the years section instead of 7, beat-flash height marks), bright clothes
(no black), a natural car shot, animals + more natural objects in every set.

**Story in one line:** a dad teaches his son to ride a bike ("Don't let go!" / "I won't.") and lets go. Thirty years
later the son teaches his dad to walk again after a stroke, with the same words, and lets go too.
**Last line:** *"He lied to me once. I lied back."*

**Look:** the usual Unsaid Stories world (white hero in a gray world, stick figures, text bubbles only, no voice, 9:16,
60 fps). One colour: the **red handlebar grips** of the little bike (shots 1, 2, 4, 5, 10 and the last shot).
**Cast** (`engine/quiet/day16-cast.tsx`): Dad = the plain white bald hero in a mustard sweater + jeans; older, a brown cardigan,
grey hair at the sides, glasses. Son = brown tuft, sky-blue T-shirt + khaki shorts; teen and grown up he keeps the tuft and the blue.
**Animals:** pigeons, ducks on the pond, two dogs (one plays in the football shot), cats (garage, kitchen), birds, a squirrel,
butterflies, goldfish. They idle in the background and react to the big moments (pigeons scatter, the cat bolts).

---

## 0 · Music and beat grid (measured, not by ear)

- **Song:** HARDX, NX!ZE, HRXSTAL, "ELECTROSOULS". File: `_SoundLibrary/HARDX, NX!ZE, HRXSTAL - ELECTROSOULS.mp3`
  (copy: `_SoundLibrary/music/electrosouls_hardx.mp3`). 128 BPM: one beat = 0.46875 s, one bar = 1.875 s.
- **The cut:** song **0:29.985 → 1:31.860** gives video **0:00.000 → 1:01.875** (33 bars). Song fades out over the last bar.
  File: `3_audio/D16_music_61.9s.wav` (and `studio/public/quiet/day16/music.wav`).
- Every shot starts on a bar line, so every cut lands on the beat. Bar *n* starts at (n − 1) × 1.875 s.

| Video time | Bars | Song part (measured loudness) | Use |
|---|---|---|---|
| 0.00 – 9.38 | 1–5 | **Soft** breakdown (about −19 dB) | The bike lesson, "Don't let go!" |
| **9.38** | **6** | **THE DROP** (song 0:39.36, about −2 dB) | Dad lets go: the kid rides alone |
| 9.38 – 39.38 | 6–21 | Loud | The years: every shot is another letting go, then the stroke |
| 39.38 – 54.38 | 22–29 | **Soft** again (about −7 dB) | The rehab room, the same words, the roles reversed |
| **54.38** | **30** | **Loud returns** | The son lets go: Dad walks on his own |
| 58.13 – 61.88 | 32–33 | Loud, fading out | The last line |

---

## 1 · Shot table (27 shots · `studio/engine/quiet/day16-beats.ts`, beats-check OK)

| # | Start | Bars | Shot | What happens (beat moments) | Sound |
|---|---|---|---|---|---|
| 1 | 0.00 | 1–2 | **HOOK · CU** | Small hands wobble on the **red grips**; Dad's big hand holds the back of the seat. Bubbles: kid **"Don't let go!"** on bar 2 b1 (1.88), Dad **"I won't."** on bar 2 b3 (2.81). | Soft song, chain ticking |
| 2 | 3.75 | 3–4 | WIDE · park path, afternoon sun | Dad jogs beside the wobbling bike, hand on the seat; the pedals go round once every 2 beats. | Footsteps, chain |
| 3 | 7.50 | 5 | **CU** | Dad's fingers slowly open off the seat. | Riser into the drop |
| 4 | **9.38** | 6–7 | WIDE · **THE DROP** | The bike rides off alone and speeds up; Dad stops, hands on his knees, laughing. Leaves blow past. | The drop, wheel whirr |
| 5 | 13.13 | 8 | CU | The kid looks back, sees Dad far behind, wobbles, grins: **"You let go!!"** | |
| 6–9 | 15.00 | 9 | **CU · flash cuts, one per beat** | The kitchen door frame: a pencil mark over the boy's head, **"3"** (b1), then he's taller, **"5"** (b2), **"7"** (b3), **"10"** (b4). | Pencil scratch on each beat |
| 10 | 16.88 | 10 | WIDE · school gate | Dad lets go of the small hand; the boy runs in with a backpack and waves once. Pigeons flutter off the roof. | School bell |
| 11 | 18.75 | 11 | MED · kitchen | Birthday: a **"7"** cake on the table. He blows the candles out **on b3** (19.69); Dad cheers; the cat jumps. | Blow + party horn |
| 12 | 20.63 | 12 | WIDE · park | Football: Dad in goal between two jumpers, the boy scores **on b1**; the dog chases the ball. | Kick, bark |
| 13 | 22.50 | 13 | WIDE · park, sky | Kite: Dad lets go of the string, the kite soars, the boy holds on, beaming. | Wind whoosh |
| 14 | 24.38 | 14 | MED · car driving at us | Driving lesson: the teen at the wheel; Dad's hand lets go of the wheel. | Engine, indicator ticks on the beat |
| 15 | 26.25 | 15 | MED · garage | Teen and Dad fix a scooter together; fist bump **on b3** (27.19); the sleeping cat looks up. | Ratchet clicks |
| 16 | 28.13 | 16 | WIDE · graduation | The cap is thrown **on b3** (29.06); Dad claps on the beats; pigeons scatter. No crowd. | Whoosh, claps |
| 17 | 30.00 | 17 | **CU** · bus stop | The hug: Dad's hands let go of his son's back. | Bus doors hiss |
| 18 | 31.88 | 18 | **CU** · garage | Older Dad hangs the little **red bike** on the empty hook and touches a red grip. | Hook clank |
| 19 | 33.75 | 19 | **CU** · kitchen | Old Dad's fingers touch the top pencil mark, **"18"**. His hand starts to shake as it reaches for his mug. | The clock ticks |
| 20 | 35.63 | 20 | CU · impact | The mug drops and **shatters on b1** (35.63); the cat bolts; quick fade to dark. We never see him fall. | Shatter, song muffled |
| 21 | 37.50 | 21 | WIDE · hospital corridor | The grown son runs down the corridor past the fish tank, a step on every beat. | Running steps |
| 22 | **39.38** | 22–23 | WIDE · rehab room | Soft again. Old Dad grips the parallel bars, legs weak; the son stands in front of him. | Quiet room |
| 23 | 43.13 | 24–25 | **CU** | The son takes Dad's hands off the bars and holds them. Dad: **"Don't let go!"** on bar 25 b1 (45.00). | |
| 24 | 46.88 | 26–27 | **CU** | The son: **"I won't."** on bar 26 b1 (46.88). He walks backwards; Dad shuffles a step every 2 beats. | Shuffle steps |
| 25 | 50.63 | 28–29 | **CU** | The son's fingers slowly open: the mirror of shot 3. | Riser |
| 26 | **54.38** | 30–31 | WIDE · **LOUD RETURNS** | Dad walks on his own: 4 steps, one every 2 beats. The son backs away, beaming. Dad notices and laughs: **"You let go!"** on bar 31 b1 (56.25). | The return, steps on the beats |
| 27 | 58.13 | 32–33 | **CU** | The son, tears and a grin, with Dad walking soft-focus behind him: **"He lied to me once. I lied back."** on bar 32 b1. Fade to black. | Song fades out |

---

## 2 · Questions for you (I'll ask before adding anything)

1. **The stroke:** I show it only as the shaking hand and the mug shattering, then the hospital. Is that OK, or do you want it even softer, for example a phone ringing instead?
2. **Red grips:** the little bike's red grips are the one colour in the video. Should the son bring one grip to the rehab room and put it in Dad's hand in the last shot?
3. **Old Dad:** grey stubble, small round glasses and a cardigan. Is that OK, or should he be plainer?

## 3 · Next steps (one gate at a time)

Sets (park path, school gate, car, graduation lawn, bus stop, garage, kitchen, hospital corridor, rehab room)
→ props (bike with red grips, mug, cap, backpack, parallel bars) → cast → storyboard → scene-by-scene silent renders
→ sound (sent on its own first) → final + upload sheet.
