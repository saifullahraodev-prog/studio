# Stickbelievable Short #9: "The Wrong Part That Saved Millions"

Channel: Stickbelievable · Short, 9:16, about 85-90 s (215 words), 14 beats · slug `greatbatch`
Status: script + storyboard ready (GATE: owner records the voice from `narration-for-voice.txt`)

**Title ideas:** He Grabbed the Wrong Part… and Invented the Pacemaker · One Wrong Color Stripe Saved Millions of Hearts · The Mistake Inside Millions of Chests

## Why this story
- **Hook you can see:** a hand grabs one tiny resistor from a box, and the machine starts beating like a heart.
- **Same formula as the Shorts that did well (accident → struggle → twist):** a mistake, a lonely idea, a barn, a wife who tests it with a pencil, an old man who keeps blacking out, then a factory worker who's still bowling 30 years later.
- **Built for our effects:** the glowing scope trace, the beating heart, bursts (TAP!, STRIKE!, YES!), whips and the X-ray.
- **Loop:** "...All because he grabbed the wrong part." → "He reached into a box for one tiny part..." (shot 14 ends on the hand reaching into the box, shot 1 starts there).

## Design (owner 2026-12-07: "keep the good design consistent")
Nothing new in the look. The cast uses char v8 (smooth limbs, mitten hands), the camera uses v8 (glides through its keys, whips settle), and the props follow the Short #8 kit rules: one material gradient, one shadow side, one highlight, a contact shadow and the same 5 px outline. The barn even uses the same cast-iron stove as Short #8. New props are in `engine/stick/greatbatch-kit.tsx`:
- the resistor with real colour stripes;
- the parts box;
- the 1950s oscilloscope with a live phosphor trace;
- the amber pacemaker with its batteries showing through;
- the outside pacemaker on a cart;
- a cartoon heart, a dog, a hospital bed and bowling pins;
- the lab and barn rooms.

## Script
| # | Narration | On screen | Camera / FX |
|---|---|---|---|
| 1 | He reached into a box for one tiny part and grabbed the wrong one. Then his machine started to beat, like a heart. | ECU: a hand pinches a resistor out of the box; a red ring on its green stripe ("THE WRONG ONE") → the scope screen fills the frame: flat, then BLIP, BLIP → the blips run down a wire into a beating heart | push in on the pinch; whip to the CRT, flash on the first blip |
| 2 | It's 1956, Buffalo, New York. Engineer Wilson Greatbatch is building a machine to record heart sounds. | Snow on a research building (1956 · BUFFALO, NEW YORK) → Wilson at his bench, soldering next to his scope; a little heart with sound waves | crane down, whip inside |
| 3 | He needs a ten-thousand-ohm resistor. He grabs one a hundred times too big. One wrong color stripe. | Engineering paper: 10,000 Ω = brown 1, black 0, orange ×1,000 → 1,000,000 Ω slides in (green ×100,000), "×100!" → NEEDED vs GRABBED, red ring on the green stripe | push in to the stripe |
| 4 | The circuit blips. A tiny pulse, a second of silence, another pulse. Over and over. | He solders it in, the scope blips and he jumps → the CRT: PULSE … "1 SECOND" … pulse | whip to the screen, hits on the pulses |
| 5 | He stares at it and realizes: this could drive a heart. | Close-up of his face lit green, his eyes turn to stars → the blip travels down a wire into a heart that beats on every pulse | slow push |
| 6 | Back then, pacemakers sat outside the body, as big as a radio. | A 1950s patient wired to a box on a cart, plugged into the wall ("OUTSIDE THE BODY") → the box next to a table radio: "=" | push; radio drops in |
| 7 | For almost two years, nobody wants his idea. Then a surgeon, William Chardack, says yes. | Calendar 1956 → 1958 → three suits, NO NO NO stamps → Dr. Chardack (VA hospital) takes the little box: handshake, "YES!" | whips; YES kick |
| 8 | He quits his job, takes his savings, two thousand dollars, and builds pacemakers by hand in his barn. | He walks out of Taber Instrument Corp. with a box → a hand takes the $2,000 bundle → the barn: wood stove, hanging bulb, soldering sparks, little pacemakers lining up | whips; slow push in the barn |
| 9 | His wife tests them by tapping them with a pencil. | Eleanor with a pencil, Wilson sweating → ECU: TAP! TAP! TAP! on the pacemaker, it keeps blinking ("STILL WORKING") | kicks on each tap |
| 10 | First, a dog. The little box keeps its heart in rhythm. | 1958, THE FIRST TEST: a happy dog between Wilson and Chardack → close: an X-ray circle on its chest, the heart beating with the box, the monitor steady | gentle push |
| 11 | 1960. Frank Henefelt, seventy-seven, keeps blacking out. His heart can't keep the beat. | At home with his cane (1960 · FRANK HENEFELT, 77) → he sways, the screen darkens, he falls → the CRT: an erratic trace | roll on the fall, whip to the screen |
| 12 | Surgeons put the box inside his body. His pulse comes back, strong and steady. He goes home. | X-ray: the box slides in, its wire reaches the heart and the heart starts beating evenly (JUNE 1960) → sitting up in bed, the monitor steady → he walks out of Millard Fillmore Hospital, waving | slow push; whip outside |
| 13 | Another patient, a young factory worker, joins a bowling team. Thirty years later, he's still going strong. | A young worker walks to the factory, a little heart blinking on his chest → bowling: STRIKE! → 30 YEARS LATER, grey-haired: STRIKE! again | ball tracking, strike kicks |
| 14 | Today, hundreds of thousands of people get a pacemaker every year. All because he grabbed the wrong part. | TODAY: a crowd, little hearts blinking everywhere → back to the box: the hand reaches in (= frame 1) | pull back, then whip to the box; seamless loop |

## Fact check
Sources: **B** = Buffalo Toronto Public Media, "Heritage Moments: A Clarence engineer and the invention that saved millions of lives" (J. Z. Klein, 2016) · **U** = University at Buffalo, "Internal Pacemaker" (research highlights) · **W** = English Wikipedia, *Wilson Greatbatch* · **L** = Lemelson-MIT, *Wilson Greatbatch* · **P** = English Wikipedia, *Artificial cardiac pacemaker*. All read 2026-12-07.

| Claim | Check | Source |
|---|---|---|
| 1956, Buffalo, building a machine to record heart sounds | U: "In 1956, while building an oscillator to record heart sounds"; B: 1956, an assistant professor at UB, at a chronic disease research centre on Main Street | U, B, L |
| He grabbed the wrong resistor | B: reached for a brown-black-orange resistor but pulled out a brown-black-green one; U, L: "a resistor with the wrong resistance" | B, U, L |
| 10,000 ohms needed, 100 times too big | B: "a 1,000-kiloohm resistor rather than a 10-kiloohm" (1,000,000 ÷ 10,000 = 100) | B |
| One wrong colour stripe | brown-black-orange vs brown-black-green: only the third band differs | B |
| It pulsed like a heartbeat, over and over | U: "It began to pulse at a steady pace, a sound similar to that made by a properly beating heart" | U, L |
| "A pulse, a second of silence, another pulse" | a cardiology history quoted in search results: pulse 1.8 ms, then 1 s pause, repeated. **Not on a page we read in full**, so on screen we only say "1 SECOND" between the blips (matches U's "steady pace") | (search summary) |
| He realised it could drive a heart | B quotes him: "this was exactly what was needed to drive a heart" | B |
| Pacemakers then were outside the body, as big as a radio | B: "pacemakers existed, but they were external, the size of a small portable radio" (L says "the size of a television set"; we follow B) | B, L, P |
| Nobody shared his enthusiasm for almost two years, then Chardack | B: "nobody shared his enthusiasm until almost two years later, when he explained his idea to Dr. William Chardack, chief of surgery at the Veterans Administration Hospital" | B, U |
| He quit his job and used his $2,000 savings | B: quit his job at Taber Instrument Corporation; "Setting aside all his savings, $2,000" | B |
| Built them by hand in his barn | B: "he hand-assembled the pacemakers in the barn behind his home in Clarence"; U: "Working in the barn behind his home" | B, U |
| His wife tested them by tapping them with a pencil | B: Eleanor "tested them in the house, literally by tapping on them with a pencil" | B |
| First a dog | B: "Within three weeks, Chardack and his medical team had implanted a pacemaker Greatbatch built into a dog"; U: two years of experimental work on dogs | B, U |
| 1960, Frank Henefelt, 77, blacking out | B: "In June 1960 at Millard Fillmore Hospital ... Frank Henefelt, a 77-year-old with a heartbeat so irregular it caused blackouts and falls" | B, P |
| Pulse strong and steady, he went home | B: "his pulse strong and steady, Henefelt went home" (he lived another 18 months; B, P) | B, P |
| A young factory worker joined a bowling team, still going strong 30 years later | B: "a young factory worker ... got a new job, joined a bowling team, and was still going strong when Greatbatch met him again 30 years later" | B |
| Hundreds of thousands get a pacemaker every year | B: "some 600,000 pacemakers were being implanted in patients every year" (2011) | B |

**Not overclaimed:** the first fully implanted pacemaker was in Sweden in 1958 (Elmqvist and Senning; P), so we never say Greatbatch made "the first" one. We only tell his story. The size line follows B ("radio"), not L ("television set").
**Dramatised on screen (not in the sources):**
- the moment he grabs the part and the box it comes from;
- his jump at the first blip and the green light on his face;
- the three suits saying NO and the handshake;
- the Taber building, the walk out with a box and the cash bundle;
- the dog's look and the X-ray views;
- Henefelt's fall at home (B says his blackouts caused falls);
- the factory name, the bowling alley and the crowd.

## Sources
- https://www.btpm.org/heritage-moments/2016-03-28/heritage-moments-a-clarence-engineer-and-the-invention-that-saved-millions-of-lives
- https://www.buffalo.edu/research/about-us/units.host.html/content/shared/smbs/research_highlights/pacemaker.detail.html
- https://en.wikipedia.org/wiki/Wilson_Greatbatch
- https://lemelson.mit.edu/resources/wilson-greatbatch
- https://en.wikipedia.org/wiki/Artificial_cardiac_pacemaker
