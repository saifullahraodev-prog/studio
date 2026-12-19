"""Day 8 (ONE MORE) sound: battlefield effects on the animation's own event times, the flashback almost silent,
the captain loud, the ending only wind. The song is optional until the owner supplies it.
Usage: python -I audio/quiet_day08_mix.py <out.wav> [song file] [song start second]
"""
import os, sys, wave, subprocess
import numpy as np
SR = 48000; LIB = "D:/shorts/_SoundLibrary/"; TOTAL = 50.6; N = int(round(TOTAL * SR))

def read_any(path, ss=0, t=None):
    cmd = ["ffmpeg", "-loglevel", "error", "-ss", str(ss)] + (["-t", str(t)] if t else []) + ["-i", path, "-ac", "2", "-ar", str(SR), "-f", "s16le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).reshape(-1, 2) / 32768.0
_c = {}
def snd(n):
    if n not in _c: _c[n] = read_any(LIB + n + ".wav")
    return _c[n]
def env(n, pts):
    """smoothstep between (second, gain) points: every volume change eases"""
    t = np.arange(n) / SR; g = np.full(n, float(pts[0][1]))
    for (a, p), (b, q) in zip(pts, pts[1:]):
        m = (t >= a) & (t < b); u = (t[m] - a) / max(1e-9, b - a); g[m] = p + (q - p) * u * u * (3 - 2 * u); g[t >= b] = q
    return g[:, None]
def low(x, fc):
    f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(np.fft.rfft(x, axis=0) / np.sqrt(1 + (f / fc) ** 4)[:, None], len(x), axis=0)
def pan(x, p): return x * np.array([min(1, 1 - p), min(1, 1 + p)])
sfx = np.zeros((N, 2))
def put(x, t, g=1.0, p=0.0):
    i = int(round(t * SR)); j = 0
    if i < 0: j, i = -i, 0
    x = x[j:j + N - i]; sfx[i:i + len(x)] += pan(x, p) * g
def bed(n, t0, t1, g, fi=0.3, fo=0.4, off=0.0, fc=None):
    L = int((t1 - t0) * SR); x = snd(n)[int(off * SR):]; x = np.tile(x, (L // len(x) + 1, 1))[:L]
    if fc: x = low(x, fc)
    put(x * env(L, [(0, 0), (fi, g), (t1 - t0 - fo, g), (t1 - t0, 0)]), t0)
def clip(n, t, d, g, off=0.0, p=0.0, fo=0.15):
    x = snd(n)[int(off * SR):int((off + d) * SR)]; D = len(x) / SR; put(x * env(len(x), [(0, 0), (0.02, 1), (D - fo, 1), (D, 0)]), t, g, p)
BY = np.argmax(np.abs(snd("bullet_by")).max(1)) / SR; BY2 = np.argmax(np.abs(snd("bullet_by2")).max(1)) / SR
_k = [0]
def whiz(t, g=0.16):                                   # the flyby is loudest as the streak crosses the middle
    _k[0] += 1; a = _k[0] % 3 != 0; put(snd("bullet_by" if a else "bullet_by2"), t + 0.08 - (BY if a else BY2), g, 0.35 * (-1) ** _k[0])
EV = []                                                # blasts, for the timing check
def shell(t, kind, g, p=0.0): EV.append(t); put(snd(kind), t, g, p)
S1, S2, S3, S4, S5, S6 = 0, 4, 15, 24, 37, 45

# v2 (owner: "too loud or messy", "not dramatic enough"): ONE lead sound per moment, the battle far behind it,
# near silence right before every big hit, and the hits themselves deeper.
BG, HERO = np.zeros((N, 2)), np.zeros((N, 2))
def bus(b):
    global sfx; sfx = b
def lead_in(n):                                        # start a deep sound on its attack, not on its fade-in
    x = snd(n); return x[max(0, int(np.argmax(np.abs(x).max(1) > .12 * np.abs(x).max())) - 120):]
SUB, BOOM = lead_in("sub_drop"), lead_in("boom_soft"); HITS = []
BLASTS = {"large": "blast_large", "field": "blast_field", "mortar": "blast_mortar", "grenade": "blast_grenade"}
def big(t, p=1.0, blast="large", hush=.28, back=1.3, floor=.08):
    """a big moment: hush -> blast + deep sub -> the world comes back slowly"""
    EV.append(t); HITS.append((t, hush, back, floor)); bus(HERO)
    if blast: put(snd(BLASTS[blast]), t, 1.25 * p); put(SUB, t, .28 * p)         # v3: real outdoor blasts, only a little added bass
    else: put(SUB, t, .55 * p); put(BOOM, t, .65 * p)
    bus(BG)
# v6 (owner: the human talking sounds were "too cringe"): no voices at the bubbles. TALK = pop | hiss | type | none
TALK = os.environ.get("TALK", "pop")
def say(t, words, g=1.0):
    """words = word count of each sentence in the bubble"""
    bus(HERO)
    if TALK == "pop": put(low(snd("pop_bubble"), 5000), t - .02, .50 * g)
    if TALK == "hiss":
        u = t
        for n in words:
            L = int((.14 + .13 * n) * SR); d = L / SR
            put(low(snd("radio_hiss")[:L], 5000) * env(L, [(0, 0), (.02, 1), (d - .07, .7), (d, 0)]), u, .40 * g); u += d + .16
    if TALK == "type":
        u, k = t, 0
        for n in words:
            for _ in range(n): put(low(snd("type_key%d" % (1 + k % 3)), 6000), u, (.34 if k % 2 else .42) * g); k += 1; u += .17
            u += .22
    bus(BG)
hb = snd("heartbeat"); sw = snd("swell_reverse"); W = snd("war_field"); WL = low(W, 800)
def heart(t0, d, g, fi=.3, fo=.4):
    L = int(d * SR); bus(HERO); put(hb[:L] * env(L, [(0, 0), (fi, g), (d - fo, g), (d, 0)]), t0); bus(BG)
def swell(t, g=.45, d=1.6):
    n = int(d * SR); bus(HERO); put(sw[-n:] * env(n, [(0, 0), (.5, 1), (d, 1)]), t - n / SR, g); bus(BG)
def war(t0, t1, pts, off):
    L = int((t1 - t0) * SR); put(WL[int(off * SR):int(off * SR) + L] * env(L, [(a - t0, g) for a, g in pts]), t0)
bus(BG)
# the battle is a far rumble now
war(0, 2.6, [(0, 0), (.1, .24), (1.2, .22), (2.6, 0)], 0)
war(15.5, 24.0, [(15.5, 0), (16.1, .20), (17.8, .18), (20.3, .10), (21.0, 0)], 16)
war(24.0, 37.4, [(24, .05), (24.2, .18), (28.3, .18), (28.7, .07), (31.9, .07), (32.1, .20), (35.3, .18), (35.6, 0)], 24)
war(39.5, 42.5, [(39.5, 0), (40.0, .20), (42.3, .20), (42.5, 0)], 48)

# v3b (owner): distant firing all through the war, so it presses on him. Bursts come closer together in the rescues;
# it ducks under every hush, thins out for the prayer, and is absent from the flashback, the slide and the ending.
GUN = [(.50, 1.05), (4.0, .75), (6.5, .7), (9.0, .72), (11.57, .7), (14.3, .55), (18.0, 1.6)]
def guns(t, g, i=0, p=0.0, fc=1700):
    a, d = GUN[i % len(GUN)]; x = low(snd("gun_far_bursts")[int(a * SR):int((a + d) * SR)], fc); x = x * env(len(x), [(0, 0), (.01, 1), (d - .08, 1), (d, 0)])
    for dt, k, q in ((0, 1, p), (.17, .34, -p), (.39, .20, p), (.71, .10, -p)): put(x, t + dt, g * k, q)
def shots(t, g, p=0.0): put(low(snd("guns_far"), 1300), t, g, p)
PLAN = [(.02, .5), (2.5, .16), (3.2, .13), (15.75, .42), (18.15, .34), (19.3, .34), (20.35, .22), (21.9, .10), (23.3, .10)]
t = 24.95; step = 1.25
while t < 35.2: PLAN.append((round(t, 2), .34 + .16 * (t - 24.95) / 10)); t += step; step = max(.7, step - .08)
PLAN += [(36.75, .20), (37.1, .22), (38.75, .26), (39.7, .34), (42.0, .34)]
for i, (t, g) in enumerate(PLAN): guns(t, 1.3 * g, i, .45 * (-1) ** i, 450 if 2.4 < t < 4 else 1700)
for i, (t, g) in enumerate(((.25, .30), (16.2, .25), (18.7, .22), (25.6, .28), (28.8, .22), (31.2, .24), (33.2, .28), (38.2, .18), (39.9, .22))): shots(t, g, .5 * (-1) ** (i + 1))

# scene 1: one bullet, one hit, then only his heart
clip("run_steps", 0, .55, .35); whiz(.46, .30); big(.62, .95, "mortar", back=2.5, floor=.05)
HERO *= env(N, [(0, 1), (.95, 1), (1.36, .12), (4.6, .12), (4.8, 1)])             # the blast sinks away so the shout is clear
bus(HERO); put(low(snd("cry_pain"), 6000), 1.38, 1.45, .2); bus(BG); print("voice 1.38-2.30")
heart(1.2, 2.8, 1.5, 1.5, .15); swell(4.0)

# scene 2: the flashback. Pen, rifle, six blows, nothing else
bed("wind_night", 4.0, 13.3, .34, 1.0, .5); clip("pencil_write", 4.2, .95, .75)
for t, p in ((7.06, .75), (8.30, .6)): bus(HERO); put(low(snd("punch_hit2"), 1800), t, .65 * p); put(BOOM, t, .5 * p); bus(BG)
say(7.24, (5,))                                         # "I won't touch a gun."
clip("cloth", 9.68, .5, .6, .5); bus(HERO); put(low(snd("body_fall"), 1400), 10.66, .55); put(BOOM, 10.66, .35)
for a, g in ((.86, .6), (1.16, .55), (1.46, .65), (1.72, .65), (1.94, .75), (2.14, 1.0)): put(low(snd("punch_hit"), 700), 11.1 + a, g); put(BOOM, 11.1 + a, .5 * g)
bus(BG); bed("wind_night", 13.5, 15.0, .20, .5, .2, 8); swell(14.95)

# scene 3: his heart carries him back; the shell; then the cliff is almost silent for the prayer
heart(15.0, 1.1, 1.3, .02, .5); clip("run_steps", S3 + .85, .42, .45, 1.0); whiz(S3 + 1.34, .22)
big(S3 + 2.2, 1.15, "large"); bus(HERO); put(snd("blast_grenade"), S3 + 2.2, .9); bus(BG); bed("wind_night", 18.0, 24.0, .26, .8, .15, 12); shell(20.10, "blast_far", .30, -.3)
bed("rope_creak", 21.2, 24.0, .5, .4, .12, 2); heart(22.4, 1.55, .5, .3, .1)
say(21.12, (3, 3), .75)                                 # "One more, God. Just one more."

# scene 4: one lead sound per cut
clip("drag_dirt", 24.0, .32, .8, .7); big(24.6, 1.0, "field", hush=.25); clip("drag_dirt", 26.0, .5, .55, 1.0)
clip("run_steps", 26.5, 2.0, .5, 3.0); shell(27.05, "blast_medium", .55, .3)
bed("rope_creak", 28.5, 30.05, .75, .1, .12, 10.3); bed("wind_night", 28.5, 30.2, .45, .2, .2, 14)
clip("rope_cinch", 30.5, .45, .8); clip("rope_cinch", 31.0, .5, .8, .8); bed("wind_night", 30.0, 32.05, .24, .2, .2, 20)
bed("mud_move", 32.0, 34.0, .45, .1, .08, 3); big(32.3, .9, "grenade", hush=.2, back=.9, floor=.2); whiz(33.4, .24)
bus(HERO)                                               # three fast cuts = three deep drum-like thumps, rising
for t, g in ((34.0, .6), (34.5, .75), (35.0, .95)): put(low(snd("blast_medium"), 900), t, g); put(BOOM, t, .6 * g); EV.append(t)
bus(BG); bed("rope_creak", 35.5, 35.9, .5, .05, .05, 14)
bus(HERO); clip("rope_cinch", 35.88, .28, .95, .2); put(snd("whoosh_soft"), 35.84, .45); bus(BG)
big(36.14, .55, blast=False, hush=.02); heart(36.3, .95, 1.3, .1, .15)

# scene 5: "Leave me." in near silence; his four shots; the shell; a silent slide; the ground
bed("wind_night", 37.0, 39.5, .20, .3, .3, 5); heart(38.5, 1.1, .45, .3, .4)
say(37.72, (2,))                                        # "Leave me."
clip("rope_cinch", 38.72, .5, .8); clip("drag_dirt", 39.2, .4, .6, .9)
bus(HERO)
for q in (1.95, 2.3, 2.62, 3.75): put(snd("rifle_shot"), 39.6 + q - 1.1, .72, .1); put(BOOM, 39.6 + q - 1.1, .30); EV.append(39.6 + q - 1.1)
bus(BG); clip("drag_dirt", 39.65, .45, .55, .8)
big(41.65, .7, "mortar", hush=.12, back=.4, floor=.2); big(42.40, 1.0, "field", hush=.1, back=.2, floor=.3)
bus(HERO); fade = env(N, [(0, 1), (42.75, 1), (43.15, .06), (43.5, .02), (43.78, .02), (43.80, 1)]); HERO *= fade           # the blast is sucked away
bed("wind_night", 42.9, 43.75, .55, .3, .08, 5); bus(BG)
big(43.81, .95, blast=False, hush=.02); bus(HERO); put(snd("body_fall"), 43.81, 1.0); bus(BG); heart(44.3, 1.5, .7, .2, .6)

# scene 6: wind, his hand being held, and nothing else
bed("wind_night", 44.6, 50.4, .46, 1.2, 1.4, 25); clip("cloth", 45.55, .6, .45, .3)

g = np.ones(N); tt = np.arange(N) / SR
for t, hush, back, fl in HITS:
    k = np.ones(N); m = (tt >= t - hush - .12) & (tt < t - hush); u = (tt[m] - t + hush + .12) / .12; k[m] = 1 - (1 - fl) * u * u * (3 - 2 * u)
    k[(tt >= t - hush) & (tt < t + .25)] = fl; m = (tt >= t + .25) & (tt < t + .25 + back); u = (tt[m] - t - .25) / back; k[m] = fl + (1 - fl) * u * u * (3 - 2 * u); g = np.minimum(g, k)
sfx = BG * g[:, None] + HERO

mus = np.zeros((N, 2)); has = len(sys.argv) > 2
if has:
    m = read_any(sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0, TOTAL)[:N]
    mus[:len(m)] = m * env(len(m), [(0, 0), (.25, 1), (TOTAL - 2.2, 1), (TOTAL - .15, 0)])
mix = (mus * .62 + sfx * (.75 if has else 1.0)) * .53
pk = np.abs(mix).max(); a = np.abs(mix); o = a > .75; mix[o] = np.sign(mix[o]) * (.75 + .2 * np.tanh((a[o] - .75) / .2))
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("peak before limit %.2f, limited %.3f%%" % (pk, 100 * o.mean()))
e = np.sqrt((sfx.mean(1)[:N // 480 * 480].reshape(-1, 480) ** 2).mean(1)); db = 20 * np.log10(e + 1e-5)
for t in sorted(EV):
    i = int(t * 100); print("%.2f: %d -> %d dB" % (t, db[max(0, i - 6):max(1, i)].mean(), db[i:i + 12].max()), end=" | ")
print("\nloudness per second:", " ".join("%d" % (20 * np.log10(np.sqrt((mix[s * SR:(s + 1) * SR] ** 2).mean()) + 1e-5)) for s in range(50)))
