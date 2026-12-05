# Stickbelievable Short #7: "The Flask That Wouldn't Break"

Channel: Stickbelievable · Short, 9:16, about 65 s (182 words), 15 beats
Status: script + storyboard ready, waiting for the owner's voice (narration-for-voice.txt)

**Title idea:** This Flask Shattered But Didn't Break. It's Why Your Windshield Saves Your Life.

## Why this story
- **Hook you can see:** a glass flask smashes on the floor... and not one piece falls out.
- **Built for effects:** falling, cracking, shattering, pouring, a car crash, gas, a stone hitting a windscreen.
- **Real stakes:** two women hurt by flying glass turn an accident into an invention.
- **Payoff in the viewer's own life:** the glass in front of every driver; a rock hits it, it cracks, it holds.
- **Loop:** "...one flask that fell off a shelf." → "This glass flask hit the floor and shattered."

## What's new in this Short (owner notes, 2026-12-05)
| Owner said | What changed |
|---|---|
| The stickman looks a bit robotic | **char v7**: arms and legs are smooth curved tubes (they bend in an arc, no hinge at the elbow/knee); everyone breathes, sways and drifts a little all the time; pose changes blend (eased) instead of snapping. Opt-in, so Shorts #1–6 render exactly as before. |
| Objects are a bit irregular / inconsistent | **benedictus-kit.tsx**: one design per object, reused in every shot (the flask, the lab, the panes, the cars). Fixed size rule: the flask is always 0.7 of the man next to it. Outlines are screen-constant (5 px) so a prop looks the same in a wide shot and a close-up. One palette: glass is always the same blue-white with white glints, the celluloid always amber. |
| Camera zoom in/out good but not perfect | **camera v7**: the camera now *aims* at a point (real pans at any zoom), moves ease in and out softer, can tilt (dutch angle), kicks on every impact (zoom punch + a shake that dies away + a small roll), gets automatic motion blur when it moves fast, and whip-pans between cuts. **Parallax**: background layers move and zoom less than the subject, so every push-in has depth. Labels and stamps are drawn on the screen, so camera moves never crop them. |
| Effects: bursting, cracking, spilling | **fx.tsx**: a crack web that grows (rays first, then rings snap in); real shattering (the SAME crack pieces fly apart with spin, gravity and glitter); spills (a stream that wobbles, breaks into drops and spreads into a puddle); splash crowns; paint splats; dust puffs; impact flashes with speed lines; shine sweeps across glass; a rolling gas cloud. All exact to the frame. |

## Script
| # | Narration | On screen | Camera / FX |
|---|---|---|---|
| 1 | This glass flask hit the floor and shattered. But not one piece fell out. | ECU: the flask falls past the shelf → SMASH on the floorboards, a crack web races across it → slow push: cracked all over, still whole, one loose shard trembles and stays | rides down with the fall (motion blur), impact kick; crack web, impact flash, dust |
| 2 | It's 1903, in Paris. Édouard Bénédictus is a chemist. And a painter. And a composer. | Crane down past the Eiffel Tower to the rooftops → he pours amber liquid into a flask (CHEMIST) → flicks paint at an Art Deco canvas (PAINTER) → plays the piano (COMPOSER) | crane + whip-pans between the three; pour stream, paint splat |
| 3 | One day, up a ladder in his lab, he knocks a flask off the shelf. | He climbs the ladder, reaches for a jar, BUMP, the flask wobbles and drops | push in to the shelf, then tilt down after the falling flask |
| 4 | Crack! A web of cracks... but the flask keeps its shape. | Floor macro in slow motion: CRACK!, the web spreads → he holds it up to the window light, starry-eyed | slow orbit (roll), impact kick; light rays |
| 5 | Why? It had held a celluloid solution, which dried into a thin, clear plastic film inside. | WHY? rewind streaks → EARLIER: amber celluloid solution poured into the flask → time-lapse clock, the liquid evaporates, a plastic film coats the glass | whip; pour + drops; evaporation wisps; shine sweep |
| 6 | The film glued every shard in place. | Cutaway: the cracked pieces try to fly out and the amber film snaps them back → he puts the cracked flask back on the shelf | elastic tug (overshoot-and-settle) |
| 7 | Then he hears about a car crash. Two women, badly hurt by flying glass. | A newspaper spins in: MOTOR-CAR SMASH → the picture comes alive: a 1905 car hits a post, the windscreen bursts, the passengers shield their faces → he reads it, horrified | spin-in, push into the photo, impact kick; shatter, flash, dust |
| 8 | He remembers the flask. He presses a plastic sheet between two sheets of glass. | Rack focus from his face to the cracked flask on the shelf → GLASS / PLASTIC / GLASS slide together → the screw press comes down | rack focus; exploded view |
| 9 | Hit it, and it cracks. But it doesn't explode into knives. | Split test, the same hammer blow: ORDINARY glass bursts into flying shards, HIS GLASS cracks and holds → push in: a shine sweeps across the cracked pane | double impact kick; shatter vs crack web |
| 10 | In 1909, he patents it. In 1911, he starts a company: Triplex. | Top-down patent (brevet No. 405.881, 1909), PATENTED stamp → the TRIPLEX works, sign drops in | stamp kick, whip, crane |
| 11 | Carmakers? Not interested. Not yet. | A carmaker in a top hat shakes his head and slides the glass back; NOT YET stamp; he slumps | stamp kick |
| 12 | Then World War One. His glass goes into gas mask eyepieces. | 1914–1918 trench, gas rolls in, the soldier pulls his mask on → ECU of an eyepiece: a stone hits it, it cracks... the eye blinks, it holds | whip, impact kick; gas cloud, crack web |
| 13 | In 1930, Britain makes safety glass windshields the law for new cars. | LONDON · 1930: the gavel slams the Road Traffic Act → a 1930 saloon rolls in, its windscreen glints: SAFETY GLASS | gavel kick, whip |
| 14 | Today, laminated glass sits in front of drivers all over the world. A rock hits it, it cracks, it holds. | Drone pull-back over roads full of cars (glints on every windscreen) → driver's view: a stone flies off a truck, hits, the crack spreads, it holds, a hand points at it | big pull-back with roll; rock in flight, impact kick, crack web |
| 15 | And it all started with one flask that fell off a shelf. | The quiet 1903 lab; push in to the flask on the shelf; it tips over the edge (= frame 1) | slow push in; seamless loop |

## Fact check
Sources: **E** = English Wikipedia, *Laminated glass* (read 2026-12-05) · **F** = French Wikipedia, *Édouard Bénédictus* (read 2026-12-05).

| Claim | Check | Source |
|---|---|---|
| Édouard Bénédictus (1878–1930), French; chemist, and also painter, decorator and composer | E: "French chemist Édouard Bénédictus (1878–1930)". F: "chimiste, décorateur, peintre et compositeur français" | E, F |
| 1903: a glass flask fell (F: dropped from a ladder) and did not break into pieces | E: "when dropped it shattered but did not break into pieces". F: dropped "d'une échelle", the jar "ne se brisait pas" | E, F |
| It had held a celluloid solution that coated the inside as a plastic film | E: the flask "had become coated with the plastic cellulose nitrate". F: it contained "une solution celluloïdique". We say it dried into a thin film (our wording joins the two) | E, F |
| He heard about a car accident where two women were badly hurt by glass | E: "after hearing about a car accident where two women were severely injured by glass debris" | E |
| Glass with plastic between the sheets | E: "two or more layers of glass with one or more thin polymer interlayers"; Triplex = "glass-plastic composite" | E |
| Patent 1909 | F: filed 25 Nov 1909. E: French patent 405,881 | E, F |
| 1911: Société du Verre Triplex | F: founded 7 July 1911. E: 1911 | E, F |
| Car makers not interested at first | E: "not immediately widely adopted by automobile manufacturers" | E |
| WWI gas mask eyepieces | E: "widely used in the eyepieces of gas masks during World War I" (no citation in the article) | E |
| 1930: UK law for safety-glass windshields on new cars | E: Road Traffic Act 1930 "required new cars to have safety-glass windshields" (not laminated specifically, so we say "safety glass") | E |
| Laminated glass in front of drivers today | E: "The most common use of laminated glass is automobile windshields" (we don't say "every car") | E |

**Not overclaimed:** an earlier English laminated windscreen patent existed (John Crewe Wood, 1905/06, E), so we never say "first ever"; we tell Bénédictus's own invention story.
**Dramatised on screen (not in the sources):** the BUMP from reaching for a jar, the newspaper's name and headline wording, the post the car hits, the carmaker in the office, the stone hitting the gas mask eyepiece, the split hammer test, the TRIPLEX sign, the modern rock hit.

## Sources
- https://en.wikipedia.org/wiki/Laminated_glass
- https://fr.wikipedia.org/wiki/%C3%89douard_B%C3%A9n%C3%A9dictus
