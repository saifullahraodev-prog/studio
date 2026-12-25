# Stickbelievable Shorts playbook (v1, 2026-12-13)

This is everything the first 13 Shorts taught us, in one place. Every new Short is checked against it before the owner records the voice. After every upload, the Studio numbers go into the results table at the bottom, and any rule they prove wrong gets changed here.

**Machine check:** `python -I tools/stick_lint.py videos/<dir> <slug>` checks the narration and caption keys (rules marked ⚙).

## 1. Topic and angle
- **A real person + a turn nobody expects + something at stake.** It must be true and checked against at least 2 sources, which are listed in `script.md`.
- **Pick-a-side ending, built into the story** (Team A / Team B, "Adidas or Puma?"), so the comment takes one word.
  - Otis's "would you have stood there?" got 0 comments.
  - A forced side is weak; the best stories already have two sides (two brothers, a husband vs a wife, a maker vs a seller).
- **Prefer a famous *thing* with an unknown *story*.** Viewers know the object (a brand, a toy, a sweetener), but not the people behind it. That gives a "wait, what?" without needing a big build-up.
- Avoid the crowded "invented by accident" topics (microwave, super glue, sticky notes…). If a topic is crowded, the angle has to be new.
- Leave out claims only one weak source has, and legends that aren't in our sources (for example the Dassler air-raid line). Say in the description what is dramatised.

## 2. The first 2 seconds (this is where the battle is won)
- **Cold open = start at the most dramatic moment** (owner 2026-12-14: "the hook was cold"). Frame 1 is the climax already
  happening (the bridge twisting, the cup tipping), in the present tense, then line 2 jumps back to the start ("Washington, 1940.").
  Never open on a calm pose with a prop.
- **Frame 1 is already moving:** the camera is mid-move, the world is moving (water, wind, wheels), a sound hit on frame 0
  and the first word on frame 1 (the trim leaves no silence at the start).
- ⚙ **Line 1 names the object and the twist**, in 14 words or fewer.
- ⚙ **The first big caption word is that object** (SHOE, SPRING, RUBBER): `KEYS[0][0]` must appear in the first 8 words.
- **Frame 1 is one readable close-up:** one big object or one or two big faces, warm and bright, high contrast.
  - No wide shots, doors, empty rooms or tiny figures.
  - Owner's data: the resistor and stove openings kept 82-84% of viewers; the wide hall and closed doors kept 68-70%.
- **Something moves in frame 1** (a pull, a flip, a fall). No impact blur or camera hit in the first 3 s, so the hook frame stays sharp.
- Faces sit in the middle third of the screen. Keep the top quarter clear, because the captions live at about y 300-560 on screen.

## 2b. What the Studio numbers say (owner analytics review 2026-12-19, applies from Short #21)
"Stayed to watch" is decided in the first ~1.5 s, and it decides whether YouTube keeps pushing a Short after the first test batch.
Every Short since #18 got a ~1K test spike and then stopped.
- **Best: Goodyear 83.8%, Pacemaker 82.2%.** About 47 s watched per view.
- **Last three: Larry 59.0%, Jessop 66.3%, Garbo 63.5%.** About 16-23 s watched per view.

What the winners did and the losers didn't:
1. **Frame 0 = hands doing something to an object, close up.** For example, a hand digging through a box of resistors.
   - The losers opened on one character standing in the middle of the frame, posing with a prop.
   - The winners show no posing character and no date.
2. **Line 1 asks a question; it does not give the answer.**
   - Good: "He grabbed the wrong part. Then his machine started to beat, like a heart." (what part? what machine?)
   - Bad: "This man is sixteen thousand feet up. In a lawn chair." That is the whole story in line 1, so there is no reason to stay.
3. ⚙ **Never open with a date** ("In 1932…"): put the date on screen.
   ⚙ **Never open with the "This man / woman / spy…" trivia template**: people recognise it and swipe.
4. **A cause-and-effect story with stakes beats a list of funny facts.**
   - Pacemaker: a mistake → nobody wants it → a barn → a dog → a dying man walks home → millions of people today.
   - Recent Shorts were "and then… and then…" lists of quirks.
5. **Read it curious and warm, then build.** "FAST and punchy" from the first word sounds like every other trivia channel.
6. ~~⚙ **Longer is allowed (40-90 s)**~~ (replaced by 2c: owner caps Shorts at 60 s) when the story has an arc: the 90-100 s winners held about 50% to the end.
   The 42-s rule in section 3 was not backed by the data and is relaxed. The lint now allows 8-16 beats, 100-240 words.
7. ⚙ **The pick-a-side last line is optional**: it got about 0 comments either way. An earned payoff line ("All because he grabbed
   the wrong part.") that echoes the hook also loops well.
Test plan: the next 2 Shorts follow 2b exactly, and their "stayed" % goes into the table in section 8 before more rules change.

## 2c. Full Studio read: the object recipe (owner decision 2026-12-21, applies from Short #23)
Claude read all 21 Shorts in Studio (`docs/stickbelievable/studio-numbers-2026-12-21.md`).
Only 79-84% "stayed" Shorts got past the ~1.1-1.4K test batch: Rubber 83.8%, Pacemaker 82.2%, Flask 79.1%.
All three are **an object doing something impossible**. The bottom ones are "amazing person" stories (lawn chair, lightning,
spy, Titanic nurse, emus: 43-66%) whose top viewers were 13-17. Hashtags made no difference.
**Owner rule: every Short stays under 60 s.** Everything else follows the data:
1. **Story:** an OBJECT does something impossible or unexpected (flask, rubber, wrong part, sock). No "amazing person"
   stories, no internet-famous meme stories (people already know the ending).
2. **Frame 0:** hands holding or working the object, close up. No posing figure. No date or place tag in the first 3 s.
3. **Line 1:** show the impossible result and leave the "how?" open ("This flask shattered… and not one piece fell out.").
   Never give the ending ("…and lost").
4. **Shape (50-58 s, 10-14 beats):** impossible result → the problem → a failed try → the accident or twist → the fix →
   "and that's why, today…" → payoff line that echoes the hook (loops). One picture per beat; cut the fact list, not the arc.
5. **Read:** curious and warm, then build. No sports-commentator speed from the first word.
6. ⚙ **Lint:** 8-14 beats, 110-155 words (fails above 155 ≈ 58 s at the owner's ~2.65 words/s), hook ≤ 20 words,
   warns if the hook ends on an outcome word (lost / won / died / survived / saved / failed).

## 2d. The counter recipe (owner-shared viral reference 2026-12-24, applies from Short #26)
Reference: "He went to war without a gun. He saved about 75 men." (Unsaid Stories, `youtube.com/watch?v=6kWH96p2z8o`).
We could only confirm the title, not its numbers, so these are rules to test, not proven ones.
It uses five mechanics. We already have the cold-open stakes (2) and the payoff line (2c.4). We now add:
1. **A rule the hero refuses to break, said by beat 2.** Example: "I won't touch a gun."
   - It gives the story its motive and the viewer a side to take. For "Would you?" Shorts, the rule is the dilemma.
2. **A live on-screen counter for the whole middle.** It shows lives saved, seconds left, altitude, attempts or money.
   - Each tick gets its own sound (a click, a thud or a bell) and a small pop.
   - It turns the story into a progress bar, so the viewer stays to see the final number.
   - The counter speeds up into the climax.
   - The final number is the "second hook" from section 3.
3. **One accent colour.** The counter and the one key object share a single strong colour (red or yellow) that nothing else uses.
   - The v14 art and the light presets stay as they are. A full black-and-white look would be a look change, so it needs the owner's OK first.
4. **One beat with no voice at the climax**, 1.5-2.5 s long. Only sound effects and the counter play.
   - Words stay at 110-155 (2c), so trim one explaining line to make room.
5. **End on a "do you know who?" question instead of pick-a-side.**
   - The famous name, or the film, is held back until the last line or left for the comments.
   - Example: "Do you know his name? 👇"
   - This tests the comment problem in section 8: pick-a-side and "would you" endings got about 0 comments.
   - People comment a name they know quickly, because it shows they knew it.
   - The pinned comment says the same.
What stays: 2c (the object or the act doing the impossible, hands at frame 0, no date in the first 3 s, line 1 leaves the "how?" open) and the 60 s cap.

## 2e. Breakout read (public numbers checked 2026-12-24, applies from Short #27)
**What the numbers show:**
- **Our channel:** 25 subscribers, and every Short sits at 1.0-1.35K views (the Emus Short got 115).
- **The reference channel, Unsaid Stories:** it started 2026-12-14 and its other 9 Shorts also sit at 1-4K. Only the Doss Short broke out, with 808K views in 3 days.
- **Another stick channel, CaveMore:** about 4 Shorts a day, most around 1K, with outliers at 10K ("He Sold His Best Friend for $40") and 31K (Bradbury, "Why Was He Last On Purpose?").
- **24 animated "invention" or "true story" Shorts from Dec 22-24:** 2 to 6K views, median about 900. The niche is flooded with new channels, and "accidental invention" topics (microwave, Slinky, vending machine) are already being made every day.

**What it means:**
- The flat ~1.1K is YouTube's first test batch for each Short, not bots. It is the same for every new channel.
- A Short only leaves that batch when the test viewers don't swipe away and watch to the end.
- Breakouts are rare outliers. More good uploads mean more chances.

**What the breakouts share (the Doss video, read frame by frame):**
1. **A human hero making a moral choice, counted:** 75 men saved, or staying last on purpose. Not clever-invention trivia.
2. **No narrator.** It's music plus 4-5 tiny speech bubbles ("MEDIC!", "I won't touch a gun.", "One more, God. Just one more.", "Leave me."), so it plays in every language with the sound off.
3. **It opens in the middle of the action** (battlefield, "MEDIC!"), then flashes back to why (he refused a gun, was bullied, signed up anyway), then the long rescue with the counter.
4. **The look:** a near-grey world, the hero glowing white, and red used only for blood, the rope and the counter. Plain stick bodies, but smoke, depth and lighting make it feel like a film.
5. **The ending:** one quiet line of text ("He never fired a shot."). The name is held for the comments ("Do you know who he was?").
6. **Packaging:** the title is the whole story in one line with a number, and has no hashtags. The description reads like a short poem, with the hashtags at the end. Category: Film & Animation.

**What we change:**
- **Topics:** pitch human hero or underdog stories with a big counted result first (lives saved, impossible comeback). Use invention stories only when the twist is huge and not already flooding the feed.
- **Test a silent cut:** for each Short, also make a no-narration cut (the real track, 4-6 speech bubbles, the counter, one end line), and compare stayed % and views.
- **Hashtags:** none in titles, 3-5 at the end of the description.
- **Category:** test Film & Animation instead of Education.
- **Ending:** drop the "And that's why, today…" lecture line from Shorts and end on one quiet line plus the name question.

### 2e-2. Studio read (owner signed in, 2026-12-24, last 28 days, 26 Shorts)
**Not bots:**
- 95.9% of views come from the Shorts feed and 2.0% from search.
- Viewers are spread over 40+ countries (US 32.5%, India 6.8%, UK 6.2%, Philippines 6.1%, Canada 3.8%), each with a similar 62-78% stayed rate.
- Totals: 31.7K views, 18.9K engaged views, 1,024 likes, +26 subscribers.

**The real problems:**
- **Shares: 12 in total, across all 26 Shorts.** Comments: 22.
  - Shares are the strongest signal for reaching more people, and we get almost none. Nobody feels "I have to send this to someone".
- **Stayed to watch:** 70.1% on average.
  - The best were pacemaker 82.2%, rubber 83.7% and flask 79.1%, and even those stopped at 2.0-2.5K.
  - Lowest: emus 44.4%, lawn chair 59.0%, bridge 61.9%.
- **Average % viewed:** 65.1%. Shorts that break out usually go past 100%, because people rewatch the loop.
- **Titles all end in 4-7 hashtags** ("#animation #inventions #funny #shorts #fyp #viral #foryou").

**What Studio's Research tab says our viewers watch** ("Shorts getting more views than usual"): almost all are a **"Why did someone do this odd thing?" question with a clever trick behind it**, from small channels:
- "Why New Yorkers Open Their Windows in the Middle of Winter" (16.5K subs, 8.4M views)
- "He scribbled on his CPU with a pencil… and it got 50% faster" (26K subs, 20M)
- "Why Britain's power grid fears half-time" (8.5M)
- "How The Roman Odometer Worked" (4.6M)
- "Why Straight Pipelines Dont Work" (4.3M)
- "The Prisoner Who Watered His Wall…" (4M)
- "Russia Guarded an Empty Lawn for 60 Years" (3.6M)
- "Why He Started the Olympic Sprint on His Knees" (2M)
- "His Soap Box Car Hid A Secret MAGNET" (2.2M)
- "She Went to War Disguised as Her Brother" (7.2M)
- The closest to us is SlowMo Med (1.4K subs): "Why He Filled a Perfectly Flat Road With Curves" (342K) and "She Left Her Tank Half Empty… and Won" (32K).

**Rules from this (they combine with the 2e list above):**
1. **Title:** a plain question or claim of 5-9 words about an odd choice or object ("Why he…", "How a… worked", "He did X… and Y"), with **no hashtags in the title**.
2. **The story:** the payoff is a trick the viewer can repeat to a friend in one sentence. That's what gets shares. Test every pitch against "would someone send this to a friend?"
3. **The loop:** the last frame leads back into the first question, so people rewatch (aim for more than 100% average viewed).
4. **Two kinds of story to test side by side:**
   - (a) clever-trick "why" stories, which match what our current audience watches;
   - (b) a silent counted hero, like the Doss reference.
   - Both keep the object close-up hook from 2c.

## 2f. Two owner-shared references, frame by frame (2026-12-25, PROPOSED: owner has not approved the look changes yet)
Techniques only. We never copy their characters, drawings, scripts or topics, and our v14/v15 character design stays as it is (4f).
- **A: "Why Straight Pipelines Dont Work"**, What If history (11.5K subs), 75 s, 4.4M views, 61.6K likes. `youtube.com/watch?v=pW9a7QB9Vls`
- **B: "The First Spacewalk Didn't Happen the Way You Heard"**, Seon (1.28K subs), 68 s, 125K views in 5 days. `youtube.com/watch?v=NS4127MrYT4`

**Both are outliers.** The other 40 listed Shorts on channel A have 1.4K-69K views (median about 9K); the other 22 on channel B have 22-25K (median about 2K).
So the style alone does not make a hit. The audio was not heard: script notes come from YouTube's automatic transcript, music and sound effects are unchecked.

**Movement, measured the same way on all four** (average picture change between samples 0.3 s apart; higher = more happening):
| Short | Median change | Frozen samples |
|---|---|---|
| B Spacewalk | 34.5 | 0 of 228 |
| A Pipelines | 12.5 | 3 of 248 |
| Our Sully | 4.7 | 0 of 180 |
| Our Kingfisher | 4.0 | 11 of 169 |
A busy background raises this number, so read it as a rough guide, not a score.

**Script (A is the model):**
1. **Line 1 is an odd action, not a question about a fact:** "She welded her pipeline crooked." The reason stays hidden until about 0:29.
2. **Two people, two ways, one test.** Right-but-mocked against wrong-but-popular. The viewer picks a side and waits for the proof.
   In A the twins are invented (its description says so). Ours must be real rivals, or clearly labelled as made up.
3. **One comic detail per person** (he irons his socks, he plays her accordion), and the detail returns in the climax (the pipe squeezes like the accordion).
4. **Escalation ladder:** June it kinks, July the mail truck jumps, August cows walk under it. Same problem, bigger each time, one picture each.
5. **The real fact comes about two-thirds in** (Alaska, 2002), in its own sepia look, so true and invented parts never mix.
6. **The payoff is a picture, not a lecture:** the bragging line comes back as he is launched on the geyser.
7. **B's version:** the famous story first, then "the footage showed something else", then the true one, ending on a five-word line.
8. Short spoken sentences, one new picture each.

**Picture:**
1. **Bright and clean.** Saturated sky and grass. Our dark vignette and grey-blue wash look dull beside them.
2. **The hero fills the frame.** Faces are often a quarter to a third of the frame width. Ours are often under a sixth, with an empty half below.
3. **Depth in three layers:** blurred flowers or a prop in front, the hero in the middle, a landmark behind (the orange factory is in most outdoor shots, so you always know where you are).
4. **One bold colour per side,** on clothes, clamps and labels.
5. **Camera variety:** close-up, top-down map, along-the-pipe perspective, crowd, single object on a sunburst.

**Movement and faces:**
1. **The object acts too:** it kinks, humps, squeezes and bursts. Not only the people move.
2. **Contact and consequence:** the truck hits the bump, tilts, sheds letters, lands, and the letters keep falling.
3. **Face changes on the key word** (B: worried, shocked mouth, eyes squeezed shut for the dive, smug at the end), about one clear expression per phrase.
4. **B's camera travels through one connected place** instead of cutting; the pose changes during the move.
5. Small word pops tied to the action (ZIG!, BOING!, WHEE!).

**Not adopted:** their character designs, B's AI-painted backgrounds, their 68-75 s length (owner cap is 60 s), invented people shown as real.
**Conflict to settle:** 4d asks for a gliding camera. We keep the glide and get the energy from more cuts, bigger poses and moving objects, not from camera jerks.

## 3. Length and pacing
- ⚙ **(relaxed by 2b) 9-10 beats, 100-122 words, about 42 s, read fast** was the old rule; now 40-90 s if the story has an arc. One idea per beat; cut any line that only explains.
  Short #15 read at 2.3 words/s and felt slow: the aim is 2.6+. If the voice comes in slower, speed it up to at most 1.1x
  (ffmpeg `atempo`) before transcribing. Average beat <= 5 s.
- ⚙ **No line over 16 words.**
- **A second hook around 40-50%**: a crack, a stamp, a number reveal, a twist. The saccharin Short lost viewers in the middle (~44% watched).
- **A cut or a big move every 2-3 s.** Every shot has motion: walking, pulling, typing tags, a camera push.
- ⚙ **Numbers are written as the voice should say them** ("Four hundred", "1948" is OK as a year). Whisper splits "400" oddly.
- ⚙ **The last line is the pick-a-side question:** it ends with "?" and contains " or ".

## 4. Look and characters (char v11)
- Use char v11 (`body: "v11"`): clean glove hands, shoulders at the chest corners, arms hang close to the body. Check every new pose on the storyboard; the owner rejects "not humanly proper" arms.
- **Nobody stands still** (owner 2026-12-13): walkers use a real walk cycle (legs swing, knees bend, arms swing against the legs), runners a sprint cycle, people standing shift their weight and move their hands while talking, crossed arms tap a foot. Use the motion helpers in `engine/stick/dassler.tsx` (`walk`, `run`, `pull`, `idle`, `talk`, `crossTap`); never a fixed pose for a whole shot.
- **Big faces:** in most shots the characters fill at least a third of the frame height.
- **A colour code per side**, used in every shot (clothes, signs, backgrounds), so the story reads with the sound off.
- **The world moves, never a still picture** (owner 2026-12-14): rivers and sea flow (`engine/stick/world.tsx` `Water`),
  clouds drift, wind streaks, fire flickers, car wheels turn and bodies bounce on the suspension, bridges sway. Every
  background has at least one moving thing.
- **Vehicles come from `engine/stick/cars.tsx`** (true proportions from reference side views: wheel arches round the
  wheels, wheelbase and overhangs, glass line, lights, bumpers). No hand-drawn one-off cars.
- Faces must never be covered by props, hands, stamps or tags. The storyboard check rings (red dashes) flag overlaps.
- Props follow kit rules v2: a material gradient, a shadow side, a hard highlight, a contact shadow, 5 px outlines.
- No real logos, no hate symbols; names as plain text only.

## 4b. Motion smoothness (owner spec 2026-12-15, applies from Short #17)
- **60 fps.** `stick_build.py` builds at 60 fps by default (old videos pin `"fps": 30` in sfx.json). Shot code keeps writing
  time in 30-fps units (`t`); at 60 fps the player samples each unit twice, so timings stay the same and motion is twice as fluid.
  Never use `t` as an integer (no `t % n === 0`, no array index by `t`). A 60 fps render takes about twice as long.
- **No linear motion.** Limbs, props and entrances use `spr(t, t0)` / `mixS(a, b, t, t0)` (spring: damping 16, stiffness 120,
  mass 0.85) from `engine/stick/motion.tsx`; Burst pops (`popS`) are springs too. Use `kk` (ease in/out) only for slow processes.
- **Big gestures use `act(a, b, t, t0)`:** torso first, head ~3.5 frames later, arms ~7 frames later, with a short wind-up of
  the arms the other way just before they move.
- **Slow-zoom anchor shots** (pick ~3 per Short: hook, turn, ending): camera `glide: true` with two keys = bezier(0.25, 0.1, 0.25, 1).
- **Always alive:** characters breathe, sway and blink by themselves (~every 1.8 s, 4 frames); never set `kit.still` on a talking cast member.
- translate3d / will-change were evaluated and NOT used: every frame is one SVG drawn fresh at sub-pixel precision, so there is no
  browser compositing jitter to fix, and will-change can make Chrome reuse a blurry bitmap during zooms.

## 4c. Real-world movement physics (owner spec 2026-12-16, rig v13, applies from Short #18)
Cast kits use `body: "v13"`. Check reel: `RigLab` composition (`engine/stick/rig-lab.tsx`, old rig on top, v13 below).
- **Feet never skate.** Anyone who travels walks or runs with `gait(dist, {run?})`, where `dist` = distance actually travelled
  in body units (`(x - x0) / s`). Legs are solved by IK to planted ankle targets: heel strike, flat foot, heel lift, toe push-off,
  swing; hips are highest over the standing foot. Standing characters use `stand(t, ph, base)`: feet stay put, the weight drifts
  through the hips and knees. Stopping = the feet freeze where they landed (`stand(..., {footL, footR})`), and the body brakes (`kick`).
  Old `walk(t)` / `hurry(t)` / `idle(t)` stay only for old videos.
- **Hands and arms.** v13 shoulders are fixed (no side switch mid-swing) and rise when the arm goes overhead; arms swing against the
  legs with the forearm trailing. Wrists are automatic: loose hands droop with gravity and drag behind a fast forearm (pass
  `motion={(tt) => pose}` so the rig can see where the arm was a moment ago); fists stay firm. Held props: `holdAt: "hand"` (turns
  with the fist: bats, branches, rods, tools; prop's +x = out of the fist, a handle runs along -y through the grip) or `holdAt: "hang"`
  (buckets, cans, lanterns hang from the hand and swing from the real hand + body acceleration; also pass `path`). Use the `hold` grip.
- **Faces follow the action.** Expressions come from `feel(t, [[t0, expr], ...])` spread into the character: a reaction blink on every
  change, the mouth grows in on a spring (gasp opens, grin widens) and breathes, brows jump on surprise / pull down on anger and settle.
  Typical arcs: calm -> shocked -> scared (pain) -> worried -> happy (relief); determined -> angry -> furious (effort) -> happy.
  Never a hard expression swap on a cut-free shot, never a mouth that moves when nothing is happening.
- **Cause -> effect.** Every action = anticipation (`ant`, `crouch`: wind up, crouch, lean back, slow), action (fast spring),
  follow-through past the target, settle. Every impact gets a reaction: `kick(t, t0)` jolts the body (knees buckle, torso snaps back,
  arms fly up a beat later and come down slowly). Things knocked loose (hats, cans, tools, splashes) use `fly(t, t0, p, v, {floor})`:
  gravity, slowing spin, bounces that lose energy, then they lie still. Nothing floats, nothing stops dead in mid-air.

## 4d. Clean drawings + smoother feel (owner feedback 2026-12-18 on Short #19, applies from Short #20)
- **Prop sheet check before any shot is built.** Every new kit drawing (ships, vehicles, buildings, machines) is rendered alone,
  big, on a plain background, and checked for stray lines: no wire, rope or rail may join two uprights in a straight line that
  reads as a box or frame around the object (#19's liners had a mast-to-mast wire that boxed the funnels). Rigging, cables and
  ropes = thin, light, slightly sagging, never the same ink weight as the outline.
- **Camera glides, it doesn't jerk.** No more mid-shot whip cuts with heavy blur (max 1 per Short, only on a real shock beat);
  within a shot the camera eases between keys (`glide`), push-ins are gentle (zoom change <= 0.15 per beat).
- **Overlap on every move.** Head, hair, hat, skirt/coat hem and loose hands follow the body a few frames late and settle
  (follow-through), so no part of a body starts or stops at the same instant as the rest. Pose changes always blend
  (`mixS`/`act`), never a key-to-key snap.
- **Softer silhouettes.** Skirts, coats and props use curved edges (Q/C paths), not straight-edged polygons.

## 4e. Character art v14 (owner 2026-12-22, applies from Short #24)
Cast kits use `body: "v14"` (same physics as v13, new drawing). Sheet: `docs/stickbelievable/design-v14/now-vs-new.png`
(`design14` slug, `engine/stick/design14.tsx`).
- **Hands:** `Glove14`, classic cartoon glove with a rolled cuff, thin separate fingers, a clear thumb (wrapped over the knuckles
  in a fist), three stitch lines, shadow side + highlight. Body hands at scale 1.14 (owner: thinner fingers, a little smaller).
- **Arms:** fuller sleeves with a cuff band and a cloth fold inside the bent elbow. Close-up "your hands" shots use `PovArm`.
- **Legs:** fuller trousers with a hem and a fold behind a bent knee; smaller rounded shoes with a sole, so the gap between the feet shows.
- **Face:** eyes 12% bigger, cleaner outlined side-part hair. **No ears** (owner).

 (before handing over the voice text)
Render with `bash out/<slug>-board.sh` (StickBoard, 2-3 samples per shot), then check every frame:
1. Is every face fully in frame, nothing cut off at the edges, and clear of the caption band?
2. Is every face clear of other heads, props and stamps?
3. Does every hand actually hold or touch what it should? No floating props, no high-fives by accident.
4. Can the hook frame be read in half a second?
5. Are the tags (typed labels) not on top of faces or each other?
6. Does each cut show something new?

## 4f. GLOBAL PATCH RULES (owner 2026-12-24, permanent, every video; replaces the same day's v16 redesign request)
(2026-12-25: the design is now the Ink stickman, 4g. The five defect rules below still apply.)
**Keep the exact same character design. No redesign.** Do not change the identity, face style, head-to-body ratio, glasses,
white top, grey far arm, trousers, shoes or the overall 2D look (rig v14/v15). Fix only these defects:
1. **Hands and cuffs:** keep the hand style. No flat horizontal THUMB bar, no broken or overlapping PINCH, no boxy or misaligned
   cuffs, and the fingers must close around held props (real grip contact).
2. **Mouth and face sync:** keep the eyes, glasses and head shape. No static or random mouths: the mouth shape goes with the brows,
   a blink and a head tilt on the beat.
3. **Feet and grounding:** keep the legs and shoes. Feet never slide on the floor unless the character is slipping; the contact
   shadow stays locked to the ground.
4. **Movement and follow-through:** keep the silhouette. Slight anticipation, arcs and lag on limbs and props, instead of rigid
   whole-body tilts or frozen arms.
5. **Self-check before showing anything:** hands and grips, feet on the ground, faces in sync, continuity frame to frame.
(The v16 "grounded human" rig in `engine/stick/human.tsx` stays opt-in only, `body: "v16"`; do not use it unless the owner asks.)

## 4g. The Ink stickman, rig v17 (owner 2026-12-25: "get back the stickman... take the design perfection to next level"). APPROVED 2026-12-25
The owner approved the dressed look by asking for Kingfisher (#27) to be rebuilt in it. It replaces the "keep the v14/v15 design" part of 4f; the defect rules in 4f still apply.
- **Quick check tool:** `bash tools/kf-board.sh "[[beat,position],...]"` makes real video frames with captions (about 30 s for 40 stills).
- **Look:** the original Scarf stickman: thin charcoal limbs, round paper head, crimson scarf, two-hair cowlick. No ears, small hands, small shoes.
- **Code:** `engine/stick/ink.tsx` (`<Ink>`), poses from `motion.tsx`, standing with `inkStand()`. Old rigs and old videos are untouched.
- **Faces** are numbers: `faceAt(t, [[0, "calm"], [40, "shocked"]])` melts one expression into the next.
- **Other people** use the same stickman with one or two marks: hair, hat, glasses, tie, skirt, skin tone.
- **Clothes (owner 2026-12-25: "full cloths ... that they realistically have"):** every character wears what their job, year and season call for.
  `engine/stick/ink-wear.tsx` (`wear` on the kit), casts in `ink-cast.tsx`. Slim cut, so the thin stickman still shows. Typical clothing, not claimed as documented.
- **Scenes: brighter, closer, deeper.** Saturated daylight, no dark vignette; heroes about half the frame height; hazy far layer, landmark in the middle,
  heroes, one soft blurred object at the lens. Captions keep y 300-560. Examples: `ink-kf.tsx`.
- **Openings go INTO things (owner 2026-12-25):** tunnels, doors and caves sit inside the hill or wall: slope closing in round the edge, a visible inner wall, darker with depth.
  Never a box stuck on the side. Use `InkMountain` (`ink-world.tsx`). **Held props:** fingers wrap over the object and the thumb goes under it; for binoculars use `InkBino`.
- **Checks:** `bash tools/ink-sheets.sh` (sheets), `node tools/ink-feet.mjs` (planted feet must move under 0.8 px per frame).

## 6. After the voice arrives
- Trim the silences → transcribe the words → fix the word list until its count matches the narration (whisper slips: "study"/"steady", split numbers).
- Move the cuts, the camera keys and the sounds onto the words they belong to.
- Render, then QC: blackdetect/freezedetect, -14 to -15 LUFS, a contact sheet. Then the covers.
- **Watch the whole render once for text under the captions** (the Gimbels sign was hidden there).

## 7. Upload
- **Title:** one person (or two) + one mistake or risk, a cliffhanger with "…", no hashtags in the title.
- **Description:** the story in 3 short paragraphs, the question, the sources, a dramatised note, then `#shorts #history` + one topic tag.
- **Pinned comment:** the pick-a-side question with 👇, posted and pinned right after publishing.
- **Cover:** the hook frame (0:00).

## 8. Results (fill in from YouTube Studio after ~48 h)
| # | Short | Length | Views | Stayed | Avg viewed | Comments | Lesson |
|---|---|---|---|---|---|---|---|
| 8 | Goodyear | 91 s | 2.2K | 83.8% | ~48% | 0 | a readable object close-up hooks |
| 9 | Pacemaker | 98 s | 2.4K | 82.2% | ~50% | 0 | same |
| 10 | Bertha Benz | 92 s | 1.2K | 70.0% | ~38% | 0 | closed doors in frame 1 lose people |
| 11 | Otis | 44 s | 1.4K | 67.9% | ~40% | 0 | a wide hall with tiny figures fails; "would you" gets no comments |
| 12 | Saccharin | 61 s | 1.3K | 76% | ~44% | ? | the close-up hook works; the middle sags → shorter, second hook |
| 13 | Slinky | 46 s | | | | | first char v11 + 45 s rules |
| 14 | Dassler | ~45 s | | | | | first playbook v1 Short: built-in pick-a-side |
| 18 | Lawnchair Larry | 45 s | 1.3K | 59.0% | ~51% (23 s) | ? | "This man is 16,000 ft up" gives the payoff away; a posing figure in frame 0 |
| 19 | Violet Jessop | 44 s | 1.3K | 66.3% | ~35% (16 s) | ? | "This woman survived…" template; a standing figure |
| 20 | Agent Garbo | 57 s | 1.0K | 63.5% | ~35% (20 s) | ? | "This spy got…" template; a posing figure with medals |
| 21 | Emu War | 41 s | 106 (day 1; typical 894) | 43.4% | not enough data | ? | worst so far: line 1 gives the ending ("...and lost") on a meme-famous story; wide posing shot at frame 0, "1932" tag on screen at 0.5 s; title repeats the spoiler; posted with #inventions #viral #fyp |
| 22 | Apollo 13 sock box | 75 s | | | | | first full 2b Short: hands + object question hook, arc, curious read |
| 23 | Teflon empty tank | 57 s | | | | | first 2c Short: object does the impossible, hands + tank on a scale at frame 0, under 60 s |
| 24 | Forssmann tube into his heart | 56.5 s | | | | | first v14 art Short; "Would you?" playlist; designed cover |
| 25 | Kamkwamba windmill from junk | 57.9 s | | | | | "Inventions with a twist"; true story behind a Netflix film; designed cover |
| 26 | Flight 1549, 208 seconds | 54.4 s | | | | | first 2d counter Short; "Would you?"; name-guess ending (test: comments) |
