"""Grampsake Short #1 "Pocket watch" sound track v3 (real CC0 recordings via tools/grampsake_sfx.py).
No music: the owner adds ELECTROSOULS in YouTube's Shorts editor from 0:05.7.
Usage: python -I tools/grampsake_watch_sfx.py  ->  public/grampsake/watch/sfx.wav"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
from grampsake_sfx import rng
import numpy as np

HB = 0.9375
UNITS = [3, 2, 3, 2, 3, 4, 3, 3, 3, 3, 5, 2, 6, 4, 4, 3, 3, 4]
ST = [sum(UNITS[:i]) * HB for i in range(len(UNITS))] + [sum(UNITS) * HB]
END = ST[-1]
F = 60  # video fps
start(END)

# ---------------- sources ----------------
clock = load("tictac-clock-2_s2655.ogg")
TICKS = [norm(filt(pitch(g, 1.22), 900, None, 2)) for g in grains(seg(clock, 0, 20), 0.35, 0.15, 0.006, 0.09)]  # smaller, brighter: a pocket watch
RAT = [norm(filt(g, 600, None, 2)) for g in grains(load("small-ratchet_s0794.ogg"), 0.25, 0.05, 0.004, 0.06)]
SNOW = [norm(g) for g in grains(load("steps-in-snow-3_s3363.ogg"), 0.3, 0.12, 0.03, 0.26, 0.01)]
GRAVEL = [norm(g) for g in grains(load("footsteps-gravel-3_s3202.ogg"), 0.25, 0.3, 0.03, 0.3, 0.01)]
rifle = load("rifle-shot-1_s2853.ogg"); boomfar = load("explosion-far-away_s1023.ogg"); boomnear = load("explosion-2_s1808.ogg")
fall = load("body-fall-1_s2452.ogg"); door = load("apartment-door-opening-2_s1703.ogg")
windrec = load("forest-wind-trees_s0904.ogg"); rainrec = load("rain-on-puddle_s1290.ogg"); searec = load("sea-waves_s0266.ogg")
print("grains: ticks", len(TICKS), "ratchet", len(RAT), "snow", len(SNOW), "gravel", len(GRAVEL))

def ticks(a, b, g, pan=0.0, rate=6.0):
    k = 0; t = a
    while t < b - 0.02:
        put(TICKS[k % len(TICKS)] * (1.0 if k % 2 == 0 else 0.82), t + 0.002 * rng.standard_normal(), g, pan); k += 1; t += 1 / rate
def wind_up(a, b, g):  # thumb turning the crown: uneven detent clicks
    t = a; i = 0
    while t < b: put(RAT[i % len(RAT)], t, g * (0.75 + 0.4 * rng.random())); i += 1; t += 0.06 + 0.035 * rng.random()
def far_shot(g, pan, t):  # rifle fire a few hundred metres off: top end gone, longer echo
    put(verb(norm(filt(rifle, 60, 2200)), 1.8, 0.45, 100, 2500), t, g, pan)
def burst(t, n, g, pan, gap=0.12):
    for i in range(n): far_shot(g * (0.7 + 0.3 * rng.random()), pan + 0.1 * rng.standard_normal(), t + i * gap * (0.8 + 0.4 * rng.random()))
def blast():  # close shell: the near explosion's crack + the distant one's rolling tail (pitched down) + space
    near = norm(boomnear); tail = norm(filt(pitch(boomfar, 0.8), 30, 3000))
    x = np.zeros(int(0.1 * SR) + len(tail)); x[: len(near)] += near; x[int(0.02 * SR): int(0.02 * SR) + len(tail)] += tail * 0.9
    return norm(verb(x, 2.5, 0.3, 40, 3000))

# ---------------- the timeline ----------------
# 4: into the memory: the forest wind arrives reversed and swells, then snaps into the 1944 night
sw = bed(windrec, 40, 1.8, 0.0, 0.0)[::-1]; sw *= np.linspace(0, 1, len(sw)) ** 2; put(fade(sw, 0.3, 0.05), ST[3] + 0.1, 0.55)
# 5-12: the snowy forest at night, ducked in the silent beat so the tick carries it
w = bed(windrec, 60, ST[12] - ST[4] + 1.2, 0.3, 1.0); tw = np.arange(len(w)) / SR + ST[4] - 0.2
w *= np.where(tw > ST[9], 0.4, 1.0); put(w, ST[4] - 0.2, 0.42)
ticks(ST[4], ST[6], 0.22, 0.25)                               # Eddie's watch, close
wind_up(ST[5] + 0.3, ST[5] + 1.5, 0.22)                       # he winds it
put(verb(norm(filt(boomfar, 30, 1500)), 2.0, 0.4), ST[5] + 2.2, 0.28, -0.6)   # far-off shelling before the attack
burst(ST[5] + 2.9, 3, 0.2, -0.5)
# 7: fire breaks out over the treeline; Eddie sprints in through the snow
burst(ST[6] + 0.1, 5, 0.42, 0.5); burst(ST[6] + 1.15, 4, 0.38, -0.4, 0.1); burst(ST[6] + 2.05, 6, 0.46, 0.3, 0.09)
for i in range(4): put(SNOW[(i * 3) % len(SNOW)], ST[6] + (i * 0.27 + 0.02) , 0.42 * (0.7 + 0.1 * i), 0.5 - 0.12 * i)
# 8: the shell tears in, lands; both men hit the snow
put(blast(), ST[7] + 0.12, 1.0, 0.25)
put(norm(filt(fall, 40, 2500)), ST[7] + 0.26, 0.55); put(SNOW[1], ST[7] + 0.3, 0.5); put(SNOW[5 % len(SNOW)], ST[7] + 0.42, 0.35)
burst(ST[8] + 0.8, 3, 0.1, -0.7)                              # the fight moves off
# 9-12: the promise, Eddie's hand going still, alone: only the tick, close
ticks(ST[8], ST[12], 0.34)
# 13 DROP, the years: rain on the trench / boots on a road / the sea under the ship, the tick under them
ticks(ST[12], ST[13], 0.16)
put(bed(rainrec, 10, HB * 2 + 0.35, 0.1, 0.3), ST[12], 0.62)
step = 35 / F  # the soldier's gait: one footfall every 35 frames
for i in range(int(HB * 2 / step) + 1):
    t = ST[12] + HB * 2 + i * step
    put(GRAVEL[i % len(GRAVEL)], t, 0.32, 0.05)
    for j, (dt, gg, pp) in enumerate([(0.09, 0.2, -0.5), (0.17, 0.16, 0.55), (0.26, 0.12, -0.2)]):  # the column behind him
        put(GRAVEL[(i + 3 * j + 1) % len(GRAVEL)], t + dt + 0.02 * rng.standard_normal(), gg, pp)
put(bed(searec, 12, HB * 2 + 0.7, 0.15, 0.5), ST[12] + HB * 4, 0.5)
# 14: the porch: the old door opens
put(fade(norm(door), 0.0, 0.8), ST[13] + 0.02, 0.32, 0.4)
# 17: the kid winds the crown, and it runs again to the end
wind_up(ST[16] + 0.35, ST[16] + 1.55, 0.34)
ticks(ST[16] + 1.65, END, 0.36)

finish("public/grampsake/watch/sfx.wav")
