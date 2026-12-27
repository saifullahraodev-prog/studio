"""Grampsake Short #4 "Every day, half a sandwich was waiting in his desk" sound track (real CC0 recordings via tools/grampsake_sfx.py).
No music: the owner adds ELECTROSOULS in YouTube's Shorts editor from 0:15.1 (its break = our quiet 15.0-24.4 s, drop = "HALF IS ENOUGH.").
Event times follow engine/grampsake/lunch.tsx (shot starts from lunch-beat.ts).
Usage: python -I tools/grampsake_lunch_sfx.py  ->  public/grampsake/lunch/sfx.wav"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
import numpy as np

HB = 0.9375
UNITS = [2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 1, 1, 1, 1, 3, 3, 4, 2, 1, 3]
ST = [sum(UNITS[:i]) * HB for i in range(len(UNITS))] + [sum(UNITS) * HB]
D = [u * HB for u in UNITS]
END = ST[-1]
at = lambda i, u: ST[i] + u * D[i]
start(END)

# ---------------- sources ----------------
paper = load("paper-handling_s0785.ogg"); pencil = load("pencil-writing_s0221.ogg"); chalk = load("chalk-on-blackboard_s0541.ogg")
PAPER = [norm(g) for g in grains(paper, 0.3, 0.25, 0.02, 0.4, 0.01)]
STEP = [norm(g) for g in grains(load("steps-slipper-tiles_s0179.ogg"), 0.3, 0.3, 0.01, 0.3, 0.01)]
drawers = load("drawers-of-a-dresser_s0772.ogg"); tin = load("metal-box-lid_s0053.ogg"); bell = norm(load("small-bell-1_s0292.ogg")); dbell = norm(load("doorbell-6_s2365.ogg"))
kids = load("children-in-the-street_s0370.ogg"); birds = load("birds-waking-4_s1906.ogg"); rain = load("rain-on-puddle_s1290.ogg")
clock = load("clock-tic-tac-2_s2655.ogg"); windrec = load("forest-wind-trees_s0904.ogg"); fire = load("fire-foley-loop_s3322.flac")
door = load("apartment-door-opening-2_s1703.ogg"); cup = norm(load("cup-on-a-table_s0627.ogg"))
LIDS = [3.2, 9.15, 12.1, 15.15, 21.6, 27.75]
def rustle(t, g=0.4, pan=0.0, k=0, d=0.35): put(fade(PAPER[k % len(PAPER)][: int(d * SR)], 0.005, d * 0.5), t, g, pan)
def lid(t, g=0.5, k=0, pan=0.0):  # a wooden desk lid (a dresser drawer, cut short and darkened)
    put(fade(filt(seg(drawers, LIDS[k % len(LIDS)] - 0.05, 0.55), 80, 5000), 0.005, 0.25), t, g, pan)
def scribble(t, d, g=0.5, a=21.5): put(fade(seg(pencil, a, d), 0.02, 0.08), t, g)
def steps(a, b, dt=0.42, g=0.25, pan=0.0, k=0, room=True):
    for j, t in enumerate(np.arange(a, b, dt)):
        x = filt(STEP[(j + k) % len(STEP)], 90, 3500); put(verb(x, 0.9, 0.3) if room else x, t, g, pan)

# ---------------- 1-2: today, the kitchen: clock, morning birds outside, bread and paper ----------------
put(bed(clock, 4, ST[2] + 0.2, 0.3, 0.2), 0, 0.10, 0.3)
put(bed(filt(birds, 600, 9000), 20, ST[2] + 0.2, 0.3, 0.2), 0, 0.05, 0.4)
put(fade(filt(seg(paper, 3.0, 0.25), 200, 4000), 0.01, 0.1), at(0, 0.45), 0.22)      # top slice pressed down
put(pitch(cup, 1.3), at(0, 0.6), 0.06, -0.2)
rustle(ST[1] + 0.05, 0.4, 0, 1, 0.4); rustle(at(1, 0.28), 0.25, 0, 2, 0.3)              # the wrapped sandwich lifted
# ---------------- 3-13: 1952, the classroom: a murmur of children, the clock ----------------
put(bed(filt(kids, 150, 3500), 6, ST[13] - ST[2], 0.15, 0.3), ST[2], 0.07)
put(bed(clock, 20, ST[13] - ST[2], 0.15, 0.3), ST[2], 0.07, 0.3)
put(fade(seg(tin, 0.12, 0.5), 0.005, 0.2), at(2, 0.12), 0.35, 0.1)                  # 3: the tin opens: empty
put(fade(filt(seg(tin, 0.12, 0.4), 200, 6000), 0.002, 0.15), at(2, 0.72), 0.5, 0.1)  #    and snaps shut
rustle(at(3, 0.1), 0.25, -0.5, 3); rustle(at(3, 0.45), 0.2, 0.5, 4)                  # 4: the others unwrap
lid(at(4, 0.05), 0.5, 0); rustle(at(4, 0.4), 0.22, 0, 5, 0.25)                       # 5: the desk lid: EAT.
rustle(at(6, 0.15), 0.3, 0, 6, 0.3)                                                   # 7: the first bite
for j in range(3): lid(at(7, 0.33 * j), 0.32, j + 1)                                  # 8: 2 . 3 . 7
put(bed(filt(birds, 300, 9000), 60, D[8] + 0.2, 0.1, 0.2), ST[8], 0.14)               # 9: dawn, empty room
put(bed(filt(rain, 200, 8000), 4, D[9] + 0.2, 0.1, 0.2), ST[9], 0.3)                  # 10: rain
rustle(at(9, 0.25), 0.3, 0, 7, 0.3)
put(bed(filt(fire, 100, 6000), 3, D[10] + 0.1, 0.1, 0.1), ST[10], 0.12, 0.3)          # 11: the stove
scribble(at(10, 0.05), 0.75 * D[10], 0.55)
rustle(at(11, 0.05), 0.28, 0, 8, 0.3)                                                 # 12: the drawn smile
put(fade(seg(chalk, 9.1, D[12] * 0.7), 0.01, 0.1), at(12, 0.02), 0.4, -0.1)           # 13: LAST DAY OF SCHOOL
# ---------------- 14-18: the quiet ----------------
for j in range(6): put(verb(bell[: int(1.2 * SR)], 1.2, 0.3), at(13, 0.0) + 0.17 * j, 0.32 - 0.03 * j, -0.3)   # 14: the hand bell
put(fade(filt(seg(kids, 18, D[13] + 0.4), 150, 5000), 0.1, 1.0), at(13, 0.1), 0.18, 0.4)                       #     children run out
steps(at(13, 0.15), ST[14], 0.24, 0.16, 0.4, 0)
put(fade(norm(door), 0.0, 0.6), at(13, 0.62), 0.14, 0.6)
put(bed(clock, 40, ST[18] - ST[14], 0.4, 0.3), ST[14], 0.12, 0.2)                     # 15-18: an empty room, only the clock
put(bed(filt(windrec, None, 500), 30, ST[18] - ST[14], 0.4, 0.3), ST[14], 0.06)
steps(at(14, 0.1), at(14, 0.9), 0.45, 0.22, -0.2, 2)                                  # 15: Benny walks to Walt's desk
put(fade(filt(pitch(seg(paper, 6.0, 0.6), 0.9), 300, 7000), 0.01, 0.2), at(15, 0.1), 0.4)   # 16: the tear
rustle(at(15, 0.45), 0.35, 0, 9, 0.4); scribble(at(15, 0.7), 0.25 * D[15], 0.5, 24.0)
lid(at(16, 0.02), 0.3, 4); steps(at(16, 0.15), at(16, 0.6), 0.4, 0.22, 0.4, 4)        # 17: caught
# ---------------- 19-24: DROP ----------------
rustle(at(18, 0.05), 0.35, -0.2, 10, 0.35); rustle(at(18, 0.62), 0.3, 0.2, 11, 0.3)   # 19: he holds the half out; Walt takes it
put(bed(filt(birds, 300, 9000), 120, D[19] + 0.2, 0.1, 0.3), ST[19], 0.14)            # 20: the steps in the sun
put(bed(filt(kids, 300, 6000), 14, D[19], 0.2, 0.3), ST[19], 0.06, 0.5)
put(fade(filt(pitch(seg(paper, 6.0, 0.4), 1.0), 300, 7000), 0.01, 0.15), at(19, 0.18), 0.35)
for i in (20, 21, 22, 23): rustle(ST[i] + 0.02, 0.3, 0.0, 12 + i, 0.25)              # 21-24: four photos
# ---------------- 25-27: today: the kitchen, the doorbell, the swap ----------------
put(bed(clock, 60, ST[27] - ST[24], 0.3, 0.4), ST[24], 0.08, 0.3)
put(bed(filt(birds, 600, 9000), 90, ST[27] - ST[24], 0.3, 0.4), ST[24], 0.05, 0.4)
put(dbell, ST[25] - 0.05, 0.4, -0.5)                                                  # 26: the doorbell
steps(at(25, 0.0), at(25, 0.12), 0.35, 0.16, -0.3, 6, False)
put(fade(norm(door), 0.0, 0.8), at(25, 0.1), 0.3, -0.5)
put(bed(filt(windrec, 200, 4000), 120, D[25] * 0.8, 0.2, 0.4), at(25, 0.2), 0.08, -0.5)
rustle(at(26, 0.2), 0.35, -0.2, 13, 0.3); rustle(at(26, 0.36), 0.35, 0.2, 14, 0.3)    # 27: the swap
# ---------------- 28-30: today's classroom ----------------
put(bed(filt(kids, 150, 3500), 20, END - ST[27], 0.2, 0.8), ST[27], 0.06)
put(bed(clock, 50, END - ST[27], 0.2, 0.8), ST[27], 0.06, 0.3)
lid(at(28, 0.05), 0.5, 5)                                                             # 29: the kid lifts the lid
rustle(at(29, 0.1), 0.4, 0, 15, 0.4)                                                  # 30: the sandwich laid in
lid(at(29, 0.6), 0.35, 2)
finish("public/grampsake/lunch/sfx.wav", 10)
