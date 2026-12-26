"""Grampsake Short #2 "The lake kept his skate" sound track (real CC0 recordings via tools/grampsake_sfx.py).
No music: the owner adds ELECTROSOULS in YouTube's Shorts editor from 0:15.1 (its break = our silence 15.0-24.4 s, drop = "PULL!").
Usage: python -I tools/grampsake_skate_sfx.py  ->  public/grampsake/skate/sfx.wav"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
import numpy as np

HB, BEAT = 0.9375, 0.46875
UNITS = [2, 3, 2, 2, 3, 2, 2, 3, 5, 2, 5, 3, 3, 4, 3, 4, 3]
ST = [sum(UNITS[:i]) * HB for i in range(len(UNITS))] + [sum(UNITS) * HB]
END = ST[-1]
start(END)

# ---------------- sources ----------------
CRACK = [norm(g) for g in grains(np.concatenate([load("cracking-ice-1_s2205.ogg"), load("cracking-ice-2_s2206.ogg")]), 0.25, 0.08, 0.004, 0.35, 0.003)]
splashB = norm(load("splash-big-1_s1519.ogg")); splashS = norm(load("splash-small-1_s1529.ogg"))
rink = load("a-skating-class-2_s0393.ogg"); street = load("children-in-the-street_s0370.ogg"); breath = load("breathless-man_s1103.ogg")
heart = load("heart-beat-4_s1929.ogg"); drops = load("drops-of-water-1_s1384.ogg"); cup = norm(load("cup-on-a-table_s0627.ogg"))
fall = norm(filt(load("body-fall-1_s2452.ogg"), 40, 2500)); door = load("apartment-door-opening-2_s1703.ogg")
SNOW = [norm(g) for g in grains(load("steps-in-snow-3_s3363.ogg"), 0.3, 0.12, 0.03, 0.26, 0.01)]
windrec = load("forest-wind-trees_s0904.ogg"); searec = load("sea-waves_s0266.ogg")
print("grains: crack", len(CRACK), "snow", len(SNOW))
def crack(t, g, pan=0.0, k=0, low=False):
    x = CRACK[k % len(CRACK)]; put(verb(filt(x, 60, 3500) if low else x, 1.2, 0.35, 120, 6000), t, g, pan)
def under(x): return filt(x, None, 320, 4)  # heard from under the water

# ---------------- 1-2: the room, now (quiet: wind outside the window) ----------------
put(bed(filt(windrec, None, 500), 5, ST[2] + 0.2, 0.3, 0.15), 0, 0.12)
# ---------------- 3: the lake, 1963: skates + kids far off, then CRACK + splash ----------------
put(bed(filt(rink, 200, 7000), 3, 0.45, 0.02, 0.12), ST[2], 0.55)
put(bed(filt(street, 150, 3000), 6, 0.5, 0.02, 0.2), ST[2], 0.22, -0.3)
crack(ST[2] + 0.19, 0.9, 0.2, 0); crack(ST[2] + 0.3, 0.6, 0.3, 3)
put(verb(splashB, 1.0, 0.25), ST[2] + 0.34, 0.85, 0.25)
lake = bed(windrec, 30, ST[16] - ST[2] - 2 , 0.05, 0.4)          # lake wind, ducked to a whisper in the silence + under water
tl = np.arange(len(lake)) / SR + ST[2]
duck = np.interp(tl, [ST[2], ST[7], ST[7] + 0.6, ST[8], ST[9], ST[9] + 0.2, ST[10], ST[12], ST[12] + 1.0], [1, 1, 0.25, 0.08, 0.08, 0.35, 0.9, 0.7, 0.0])
put(lake * duck, ST[2], 0.34)
for k, t in enumerate(np.arange(ST[2] + 0.9, ST[7], 1.15)):     # Billy flailing in the hole
    put(fade(seg(splashS, 0.05 + (k % 3) * 0.3, 0.6), 0.01, 0.3), t, 0.18 + 0.04 * (k % 2), 0.4)
# ---------------- 4-6: Tommy dives flat, then a kid per beat: body on ice + a crack that grows louder ----------------
put(fall, ST[3] + 0.36, 0.55, -0.1); crack(ST[3] + 0.4, 0.45, 0.0, 1, True)
for j in range(1, 9):
    t = 8.44 + (j - 1) * BEAT + 0.2
    put(fall, t, 0.28 + 0.02 * j, -0.6 + 0.05 * j); put(SNOW[j % len(SNOW)], t + 0.02, 0.22)
    crack(t + 0.06, 0.28 + 0.06 * j, 0.3, j, j < 5)
crack(ST[5] + 1.0, 0.7, 0.2, 2)                                   # the edge as Tommy slides up
# ---------------- 7: the mitten slips: a small crack, then the silence ----------------
crack(ST[6] + 1.2, 0.55, 0.2, 5)
# ---------------- 8: SILENCE: Billy goes under (a muffled gulp), then a slow heartbeat ----------------
put(fade(filt(splashS, None, 1800), 0.0, 0.5), ST[7] + 0.12, 0.45, 0.2)
hb = under(bed(heart, 4, ST[10] - ST[7] - 0.7, 0.8, 0.4)); put(hb, ST[7] + 0.7, 0.75)
# ---------------- 9: under the ice: the arm plunges in, deep water rumble, bubbles ----------------
put(fade(filt(splashS, None, 2500), 0.0, 0.4), ST[8] + 0.04, 0.5)
put(under(bed(searec, 20, ST[9] - ST[8] + 0.3, 0.2, 0.4)), ST[8], 0.9)
put(under(seg(splashB, 0.3, 2.0)), ST[8] + 2.9, 0.35)             # Billy's hand rising: a dull swirl
# ---------------- 10: back above: just wind + his breath ----------------
put(bed(filt(breath, 120, 6000), 3, ST[10] - ST[9], 0.2, 0.1), ST[9], 0.2, -0.1)
# ---------------- 11: DROP "PULL!": Billy bursts out, the chain heaves on every beat ----------------
put(verb(splashB, 1.0, 0.2), ST[10] + 0.04, 1.0, 0.3)
for k in range(9):
    t = ST[10] + k * BEAT + 0.03
    put(SNOW[k % len(SNOW)], t, 0.45, -0.2); put(SNOW[(k + 3) % len(SNOW)], t + 0.05, 0.3, 0.3)
    if k % 2 == 0: crack(t + 0.1, 0.22, 0.4, k, True)
put(bed(filt(breath, 120, 6000), 8, ST[11] - ST[10] + 0.4, 0.3, 0.3), ST[10] + 0.3, 0.32)
put(bed(drops, 2, ST[12] - ST[10] - 1.0, 0.5, 0.6), ST[10] + 1.2, 0.22, 0.4)
# ---------------- 12: the shore: breathing, dripping, wind ----------------
put(bed(filt(breath, 120, 6000), 14, ST[12] - ST[11] + 0.3, 0.2, 0.4), ST[11], 0.34, 0.1)
# ---------------- 13-17: now: room tone, the door, a mug set down ----------------
put(bed(filt(windrec, None, 500), 50, END - ST[12], 0.6, 0.8), ST[12], 0.1)
put(fade(norm(door), 0.0, 0.8), ST[14] + 0.02, 0.3, -0.5)
put(cup, ST[15] + 1.75, 0.22, 0.1)          # the mug changes hands
put(pitch(cup, 1.4), ST[15] + 2.4, 0.3, 0.05)           # the clink
put(cup, ST[16] + 1.3, 0.12, -0.1)
finish("public/grampsake/skate/sfx.wav")
