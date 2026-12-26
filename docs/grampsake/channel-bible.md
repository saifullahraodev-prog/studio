# GRAMPSAKE: channel bible (v1.0, 2026-12-26)

Owner decisions (2026-12-26): name **Grampsake** (gramps + keepsake; first pick "Still Here" was taken); **both true and made-up stories**; **same kind of Shorts and animation
as the reference channel** (@NeverStopirl): thin white stickmen, name tags, dark moonlit scenes, dialogue on screen.
Workspace: `D:\New channel\studio`, branch `channel/newchannel`. Code: `engine/grampsake/`. Brand art: `docs/grampsake/brand/`.

## 1. The promise (one line)
**"The man is gone. The object is still here."** Every Short is about an ordinary old thing and the moment that made it priceless.

## 2. The story formula (every Short, 40-60 s)
| Part | Time | What happens |
|---|---|---|
| 1. The object | 0-3 s | A kid holds an old, worn thing. One line of dialogue: "Grandpa... what is this?" / "Can I throw this away?" |
| 2. The brush-off | 3-6 s | Someone (kid, dad, a buyer) calls it worthless: "It's just an old ___." |
| 3. The flashback | 6-40 s | Hard cut into the memory (night, war, sea, mine, fire). Grandpa is young. The object is in his hands. Something goes wrong. |
| 4. The turn | 40-50 s | The object saves a life, keeps a promise, or is the last thing someone gave him. One silent beat, music drops. |
| 5. Back home | 50-58 s | Present day. Grandpa (or his empty chair). The kid now holds the object differently. Final line, then a loop cut back to the first frame. |

Rules that come from what wins (reference channel + our own Studio numbers, playbook 2c):
- The **object is in someone's hands in frame 1**. No black screens, no dates, no "This man..." openers.
- **One object per Short**, named in the title. The object appears in every act.
- **One promise line** the whole Short hangs on ("You're going home. I promise.").
- Short dialogue lines (max 7 words), shown big on screen, not narrated.
- End frame matches the first frame so the Short loops.

### True vs made-up (both allowed, owner 2026-12-26)
- **True** (`type: true`): based on a documented event. Facts checked, sources in `script.md`. The last card says
  "Inspired by a true story". Grandpa is a stand-in, never a real person's name unless the facts are public and respectful.
- **Made-up** (`type: story`): a fictional family. Must still be *possible* (right uniforms, weapons, era). No real names,
  no claims of truth. Description says "A short animated story."
- Mix: about 1 true for every 2 made-up at the start; then follow the numbers.

## 3. Titles (our own formulas, never "Its Just an Old ___")
- "Grandpa never sold this ___..."
- "Don't throw away grandpa's ___"
- "The ___ that came home alone"
- "Why grandpa kept an old ___"
- "This ___ is still here. He isn't."
Keep it short, end with "...", one emoji max, no clickbait words in caps.

## 4. Look (same animation type as the reference, our own marks)
- **Characters:** the thin **Ink stickman, rig v17** (`engine/stick/ink.tsx`): white round heads, thin charcoal limbs, small
  real clothes. Faces stay simple: dot eyes + brows, small mouth, faces stay quiet most of the time (the reference uses almost no face).
  Global patch rules (playbook 4f) apply: real grips, planted feet, blinks, anticipation.
- **Name tags:** small spaced capitals floating above each character the first time they appear (GRANDPA, KID, SOLDIER).
  Our tag: white letters, thin **amber underline**, gentle fade in. (`engine/grampsake/kit.tsx` `NameTag`)
- **Dialogue:** big spaced white capitals near the speaker, word-by-word pop, a soft dark shadow. Max 3 lines.
- **Colours:** night blue world (`#0E1A30` -> `#2E4A78`), cold moonlight, and ONE warm colour: **amber `#F2B04A`**, the
  "memory light". The hero object always carries a faint amber glow. Present day = warm lamp; flashback = cold blue.
  No red scarf (the reference's mark), no bright daylight palettes.
- **Places:** present-day home (living room, attic, kitchen table); flashbacks: trench, snow camp, ship deck, mine, burning street.
  Reuse the Short #28 (Doss) kit: night battle, flares, smoke, fire glow, wounds, rope, rifles, helmets.
- **Transitions:** present -> past = slow push into the object + a white flash; past -> present = the object dissolves into the same object, older.

## 5. Sound
- Sad piano / soft strings under the whole Short, swells at the turn, silence for 1 beat right before the last line.
- Every track listed with its licence in `audio/LICENSES.md`. Light SFX only (wind, distant guns, a clock).
- No narrator by default (reference style). Option: owner's voice for the last line only.

## 6. Cast (character bible: new characters only through this table)
| Tag | Who | Look |
|---|---|---|
| GRANDPA | the old keeper of the object | white hair, moustache, glasses, brown cardigan, slight stoop |
| KID | the grandchild who finds it | small (0.72 scale), striped jumper, sneakers |
| SOLDIER | young grandpa in the flashback | helmet, olive uniform, boots (Doss kit) |
| FRIEND | the one who doesn't come home | helmet, slightly different olive, different hair |
| ENEMY OFFICER | the threat | long dark coat, peaked cap, no face lighting |
| GRANDMA / MOM | warmth at home | cardigan / sweater |

## 7. Output + schedule
- 1080x1920, 60 fps, 40-60 s, loudness -14 LUFS.
- Start: 1 Short a day for 14 days (test batch), then double down on the objects/eras that win.
- Every Short gets: `videos/<date>-sh-<slug>/` with script.md (+ sources if true), upload.md, cover.png.
