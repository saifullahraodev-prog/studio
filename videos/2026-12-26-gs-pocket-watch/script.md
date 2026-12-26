# Grampsake Short #1: "Grandpa stopped this watch on purpose..."

Status: **APPROVED by owner 2026-12-26** ("script is ok"). Final video v3 APPROVED for upload 2026-12-26 (`out/grampsake-01-pocket-watch-1080p60.mp4`). Story S1 from `docs/grampsake/idea-bank.md`, picked by the owner.
Type: **STORY** (made-up family). Description says "A short animated story." No real names, but the setting is a real, plausible one
(US infantry, Ardennes forest, winter 1944): olive uniforms, M1 helmets, snow, flares. Pocket watches were common then.

## The story in one line
A kid finds grandpa's watch stopped at 4:17. Grandpa stopped it on purpose: it belonged to the friend who saved his life
and asked him to "keep it ticking till I'm home". The friend never came home. Now the kid winds it again.

## Recipe check (channel bible section 2)
- **Frame 0:** the watch in the kid's hand, close, amber glow, hands at 4:17. No date card, no black screen.
- **Brush-off:** "your watch is broken" -> "It's not broken. I stopped it."
- **Promise line:** "Keep it ticking... till I'm home." / "I swear."
- **Second hook (~40%):** Eddie's mother gives the watch back to him.
- **Silent beat:** after "I swear": only the ticking and the snow, Eddie's hand goes still.
- **Turn:** the kid asks to wind it. The second hand moves again.
- **Loop:** last shot = the kid holding the watch, same framing as frame 0, now ticking.

## Beats (dialogue on screen, no narrator; ~53 s)
| # | Time | Place | Shot | Who | On-screen line |
|---|---|---|---|---|---|
| 1 | 0.0-2.6 | Living room, night | ECU: watch in the kid's fingers, second hand frozen at 4:17 | KID | GRANDPA... YOUR WATCH IS BROKEN. |
| 2 | 2.6-5.0 | Living room | Medium: grandpa in his armchair looks up from the lamp | GRANDPA | IT'S NOT BROKEN. |
| 3 | 5.0-7.4 | Living room | Two-shot, slow push | GRANDPA / KID | I STOPPED IT. / WHY? |
| 4 | 7.4-9.0 | Transition | Push into the watch face, white flash, snow blows in | | |
| 5 | 9.0-12.0 | Snowy forest, 1944, night | Wide: foxhole, two soldiers, breath steam. Name tags SOLDIER / EDDIE | EDDIE | MY DAD'S WATCH. |
| 6 | 12.0-15.0 | Foxhole | Close: Eddie winds it, a flare lights the sky | EDDIE | NEVER STOPPED ONCE. |
| 7 | 15.0-17.0 | Forest edge | Tracers, a shell whistle; the soldier stands frozen in the open | EDDIE | GET DOWN! |
| 8 | 17.0-20.0 | Forest edge | Eddie tackles him into the snow; the blast hits where he stood; Eddie is hurt | | |
| 9 | 20.0-23.5 | Foxhole | Close: Eddie presses the watch into his hand | EDDIE | KEEP IT TICKING... |
| 10 | 23.5-26.5 | Foxhole | Over-the-shoulder on the soldier | EDDIE / SOLDIER | ...TILL I'M HOME. / I SWEAR. |
| 11 | 26.5-29.5 | Foxhole | **Silent beat.** Snow falls, only the tick. Eddie's hand goes still | | |
| 12 | 29.5-34.0 | Montage | He winds it: in a trench in the rain, on a march, on the ship home | GRANDPA (present, as text) | I WOUND IT EVERY DAY. |
| 13 | 34.0-38.5 | A front porch, 1945, day | He holds the watch out to EDDIE'S MOM; she closes his hand around it | EDDIE'S MOM | HE WANTED YOU TO HAVE IT. |
| 14 | 38.5-42.0 | Living room | Grandpa, eyes down | GRANDPA | HE NEVER CAME HOME. SO I STOPPED IT. |
| 15 | 42.0-45.5 | Living room | The kid looks at the watch, then up | KID | CAN I KEEP IT TICKING NOW? |
| 16 | 45.5-49.5 | Living room | ECU: small fingers wind the crown; the second hand moves; the glow grows | GRANDPA | HE'D LIKE THAT. |
| 17 | 49.5-53.0 | Living room | Two-shot, the kid leans on grandpa. Card: "The man is gone. The watch is still here." | | |

Words on screen: ~60 (short lines, max 7 words each). Every shot moves: push-ins, snow, flare light, the tackle, the winding.

## Sound
- Sad piano + soft strings (needs a track: owner downloads one from Pixabay, or I pick from the library; listed in `audio/LICENSES.md`).
- The **tick** is the sound motif: missing in beat 1, loud in beat 11, back in beat 16.
- Light SFX: wind, distant guns, a shell whistle, a muffled blast (beat 8), boots in snow.

## Upload
- **Title:** `Grandpa stopped this watch on purpose...`
- **Description:** "He kept it ticking for a year. Then he stopped it. A short animated story." + `#shorts #grampsake #emotional #animation`
- **Pinned comment:** "What old thing do you still keep from your grandparents? 👇"

## New art needed (reuse first)
- Reused: GRANDPA, KID, SOLDIER, the pocket watch, Doss-kit snow-night pieces (flares, tracers, blasts, wounds, rifles).
- New: EDDIE (FRIEND kit + name), EDDIE'S MOM (1945 dress), armchair, snowy pine forest + foxhole, the porch, the watch close-up with moving hands.

## Music + timing (owner 2026-12-26: "use the trending ELECTROSOULS, make the stills according to rhythm")
- Track: **ELECTROSOULS** by HARDX, NX!ZE, HRXSTAL (https://www.youtube.com/watch?v=lE1XS2aiQKY). Commercial (Label Engine),
  so it is NOT downloaded or mixed in by us: the owner adds it in YouTube's Shorts editor ("Add sound") starting at **0:05.7**.
- Measured in the browser: **128 BPM** (beat 0.469 s, bar 1.875 s); build 0:06-0:30, near-silent break 0:30-0:39.4, drop 0:39.43.
- Every cut sits on a half bar (`engine/grampsake/beat.ts`). In the Short: build 0-24.4 s (home + flashback + attack),
  the song's silence 24.4-33.75 s (promise, Eddie dies, silent beat), the drop at 33.75 s (the years of winding, the porch, the kid winds it).
- New length: **56.25 s** (18 beats). Our render carries only the SFX + the tick, so it lines up when the song is added.
