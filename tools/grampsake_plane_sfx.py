"""Grampsake Short #3 "He sent 99 paper planes. She sent ONE." sound track (real CC0 recordings via tools/grampsake_sfx.py).
No music: the owner adds ELECTROSOULS in YouTube's Shorts editor from 0:15.1 (its break = our quiet 15.0-24.4 s, drop = her throw).
Event times follow engine/grampsake/plane.tsx (shot starts from plane-beat.ts).
Usage: python -I tools/grampsake_plane_sfx.py  ->  public/grampsake/plane/sfx.wav"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
import numpy as np

HB, BEAT = 0.9375, 0.46875
UNITS = [2, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2, 2, 1, 2, 1, 2, 1, 1, 1, 2, 2, 3, 2, 2, 3]
ST = [sum(UNITS[:i]) * HB for i in range(len(UNITS))] + [sum(UNITS) * HB]
D = [u * HB for u in UNITS]
END = ST[-1]
at = lambda i, u: ST[i] + u * D[i]          # shot i (0-based), fraction u of the shot
start(END)

# ---------------- sources ----------------
paper = load("paper-handling_s0785.ogg"); pencil = load("pencil-writing_s0221.ogg")
PAPER = [norm(g) for g in grains(paper, 0.3, 0.25, 0.02, 0.4, 0.01)]
KNOCK = [norm(filt(g, 300, 9000)) for g in grains(load("knock-glass-door_s0198.ogg"), 0.3, 0.08, 0.004, 0.18, 0.002)]
STEP = [norm(g) for g in grains(load("steps-slipper-tiles_s0179.ogg"), 0.3, 0.3, 0.01, 0.3, 0.01)]
lid = load("metal-box-lid_s0053.ogg"); win = load("window-open-close_s0039.ogg")
birds = load("birds-waking-4_s1906.ogg"); rain = load("rain-on-puddle_s1290.ogg"); clock = load("clock-tic-tac-2_s2655.ogg")
windrec = load("forest-wind-trees_s0904.ogg"); door = load("apartment-door-opening-2_s1703.ogg"); cup = norm(load("cup-on-a-table_s0627.ogg"))
print("grains: paper", len(PAPER), "knock", len(KNOCK), "step", len(STEP))
def rustle(t, g=0.4, pan=0.0, k=0, d=0.35):  # a short paper movement
    put(fade(PAPER[k % len(PAPER)][: int(d * SR)], 0.005, d * 0.5), t, g, pan)
def throw(t, pan=-0.5, g=0.22, k=0):         # the flick of a released plane (paper + a breath of air)
    rustle(t - 0.04, g, pan, k, 0.18); put(fade(filt(seg(windrec, 12 + k, 0.35), 900, 6000), 0.05, 0.2), t, g * 0.5, pan * 0.5)
def tap(t, g=0.32, pan=0.45, k=0, far=True):  # the plane's nose on her glass, across the courtyard
    x = KNOCK[k % len(KNOCK)]; x = filt(x, 500, 6000) if far else x; put(verb(x, 0.8, 0.25, 300, 7000), t, g, pan)
def scribble(t, d, g=0.5, a=21.5):           # pencil writing for d seconds
    put(fade(seg(pencil, a, d), 0.02, 0.08), t, g)

# ---------------- 1-2: now: the quiet room, a clock; the old plane turning in the kid's fingers ----------------
put(bed(clock, 2, ST[3], 0.3, 0.3), 0, 0.10, 0.3)
put(bed(filt(windrec, None, 500), 5, ST[2] + 0.2, 0.3, 0.15), 0, 0.08)
rustle(0.35, 0.25, 0.1, 1); rustle(1.25, 0.18, 0.1, 2)
rustle(ST[1] + 0.25, 0.25, -0.1, 3); rustle(ST[1] + 1.2, 0.15, -0.1, 4)   # grandpa smooths the wing
# ---------------- 3-12: 1955, the courtyard (birds in spring/summer, wind in autumn/winter) ----------------
put(bed(filt(birds, 300, 9000), 40, ST[9] - ST[2], 0.4, 0.4), ST[2], 0.10)
put(bed(filt(windrec, 100, 3000), 20, ST[12] - ST[9] + 0.3, 0.3, 0.3), ST[9], 0.20)
put(bed(filt(birds, 300, 9000), 120, ST[12] - ST[11] + 0.3, 0.2, 0.4), ST[11], 0.12)
# 4: insert: pencil "HI. I'M EDDIE.", then the fold
scribble(at(3, 0.02), 0.5 * D[3], 0.55); rustle(at(3, 0.6), 0.5, 0, 5, 0.3)
# 5: the first throw + tap
throw(ST[4] + 0.3, k=0); tap(ST[4] + 1.0, 0.34, k=0)
# 6: her card on the glass (close, no distance)
rustle(at(5, 0.3), 0.25, 0.1, 6, 0.25); put(filt(KNOCK[1], 200, 3000), at(5, 0.45), 0.12)
# 7: 2, 3 ("KNOCK KNOCK" = two taps) + her card
for k, r in enumerate([ST[6] - 0.25, ST[6] + 0.22]): throw(r, k=k + 1); tap(r + 0.7, 0.3, k=k + 1)
rustle(at(6, 0.62), 0.18, 0.3, 7, 0.2)
# 8: the dog plane taps her glass in close-up
tap(at(7, 0.55), 0.45, 0.1, 2, far=False)
# 9: 5, 6, 7 + BLUE
for k, r in enumerate([ST[8] - 0.45, ST[8] - 0.12, ST[8] + 0.2]): throw(r, k=k + 3); tap(r + 0.7, 0.28, k=k + 3)
rustle(at(8, 0.66), 0.18, 0.3, 8, 0.2)
# 10: autumn: a throw through the leaves
throw(ST[9] + 0.4, g=0.26, k=6); put(fade(filt(seg(windrec, 40, 1.2), 200, 5000), 0.1, 0.5), ST[9], 0.25, 0.2)
tap(ST[9] + 1.1, 0.28, k=6)
# 11: winter: her palm on the cold glass (a soft press)
put(filt(KNOCK[3], 150, 1500), at(10, 0.42), 0.1, 0.1)
# 12: 99 lands; "ROSE?"
throw(ST[11] - 0.35, k=7); tap(ST[11] + 0.35, 0.28, k=7)
# ---------------- 13-19: the quiet (no music) ----------------
room = bed(filt(windrec, None, 400), 70, ST[19] - ST[12], 0.3, 0.2); put(room, ST[12], 0.07)
# 13: the nurse pulls her blind down (across the courtyard: a slow cloth roll = paper slid slowly + a click)
put(fade(filt(pitch(seg(paper, 14.2, 1.6), 0.8), 200, 3000), 0.2, 0.5), at(12, 0.2), 0.16, 0.4)
put(filt(seg(win, 3.35, 0.4), 300, 4000), at(12, 0.75), 0.15, 0.4)
# 14: insert: he pencils "100"
scribble(at(13, 0.1), 0.6 * D[13], 0.6, 25.0)
# 15-17: rain, days pass, a clock in the dark ward
put(bed(filt(rain, 200, 8000), 2, ST[18] - ST[14] + 0.6, 0.5, 0.8), ST[14], 0.34)
put(bed(clock, 12, ST[18] - ST[15], 0.6, 0.5), ST[15], 0.13, -0.2)
# 18: dawn: the first birds, far away
put(bed(filt(birds, 400, 8000), 10, D[17] + 0.3, 0.5, 0.2), ST[17], 0.08)
# 19: the blind SNAPS up, then she lifts the sash
put(fade(pitch(seg(paper, 14.2, 0.6), 1.5), 0.0, 0.2), at(18, 0.18), 0.45, 0.1); put(seg(win, 3.35, 0.5), at(18, 0.255), 0.4, 0.1)
put(fade(seg(win, 0.45, 1.0), 0.01, 0.3), at(18, 0.62), 0.5, 0.1)
put(bed(filt(birds, 300, 9000), 200, D[18] * 0.75, 0.05, 0.1), at(18, 0.25), 0.12)
# ---------------- 20-24: DROP: her throw, the loop, the catch, the note, the corridor, the gate ----------------
put(bed(filt(birds, 300, 9000), 250, ST[24] - ST[19], 0.1, 0.4), ST[19], 0.14)
put(fade(seg(win, 0.45, 1.0), 0.01, 0.3), ST[19] + 0.02, 0.35, 0.3)          # her window flung up
throw(at(19, 0.2), 0.5, 0.32, 8)
put(fade(filt(seg(windrec, 60, 1.6), 600, 7000), 0.3, 0.5), at(19, 0.35), 0.22, 0.0)   # the plane rides the wind
put(fade(seg(win, 0.45, 1.0), 0.01, 0.3), at(19, 0.3), 0.3, -0.5)            # Eddie's window
rustle(at(20, 0.4), 0.55, -0.4, 9, 0.3)                                       # the catch: 100
rustle(at(21, 0.02), 0.6, 0, 10, 0.45); rustle(at(21, 0.2), 0.35, 0.1, 11, 0.3)   # unfolding the note
# 23: the corridor: his slippers on tiles + the crutch tip
for k, t in enumerate(np.arange(ST[22] + 0.06, ST[23], 0.27)):
    put(verb(STEP[k % len(STEP)], 0.9, 0.3), t, 0.4, -0.3 + 0.5 * (t - ST[22]))
    if k % 2: put(verb(filt(KNOCK[k % len(KNOCK)], 200, 2500), 0.9, 0.3), t + 0.05, 0.18)
# 24: the gate: spring birds louder, her footsteps on the path
for k, t in enumerate(np.arange(ST[23] + 0.1, at(23, 0.45), 0.36)): put(filt(STEP[(k + 2) % len(STEP)], 150, 4000), t, 0.22, 0.5 - 0.1 * k)
put(bed(filt(birds, 300, 9000), 300, D[23] + 0.3, 0.2, 0.4), ST[23], 0.2)
# 25-27: three photos (a photo slid onto the pile each)
for i in (24, 25, 26): rustle(ST[i] + 0.02, 0.32, 0.0, 12 + i, 0.25)
# ---------------- 28-33: now: room tone, clock, the door, the tin ----------------
put(bed(clock, 30, END - ST[27], 0.4, 0.8), ST[27], 0.08, 0.3)
put(bed(filt(windrec, None, 500), 90, END - ST[27], 0.6, 0.8), ST[27], 0.07)
put(fade(norm(door), 0.0, 0.8), ST[29] + 0.02, 0.3, -0.5)
for k, t in enumerate(np.arange(at(29, 0.12), ST[30] - 0.2, 0.5)): put(filt(STEP[k % len(STEP)], 100, 3000), t, 0.15, -0.4 + 0.1 * k)
put(fade(seg(lid, 0.12, 0.6), 0.005, 0.2), at(30, 0.05), 0.55)                 # the lid comes off
rustle(at(30, 0.35), 0.3, 0, 20, 0.4)                                          # planes shift inside
rustle(at(31, 0.34), 0.3, -0.1, 21, 0.3)                                       # plane No. 1 lifted out
put(pitch(cup, 1.1), at(31, 0.02), 0.08, 0.3)
throw(at(32, 0.5), 0.0, 0.3, 22)                                               # the kid's throw at the camera
finish("public/grampsake/plane/sfx.wav", 10)
