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

# ---- the battlefield under everything that is war; lower at the cliff, under his prayer and for "Leave me."
W = snd("war_field")
def war(t0, t1, pts, off):
    L = int((t1 - t0) * SR); put(W[int(off * SR):int(off * SR) + L] * env(L, [(a - t0, g) for a, g in pts]), t0)
full = [(0, 0), (0.12, .34), (2.35, .34), (2.9, .05), (4.0, 0)]
war(0, 4, full, 0)
L = int(2.0 * SR); put(low(W[int(2.2 * SR):int(2.2 * SR) + L], 350) * env(L, [(0, 0), (.5, .5), (1.4, .5), (1.8, 0)]), 2.2)          # the world goes dull in his head
L = int(1.0 * SR); put(low(W[:L], 350) * env(L, [(0, 0), (.25, .45), (.5, .45), (1.0, 0)]), S3)
war(15.4, 37.0, [(15.4, 0), (15.9, .32), (17.8, .32), (18.3, .2), (20.6, .2), (21.2, .07), (23.7, .07), (24.1, .30), (28.4, .30), (28.7, .16), (31.9, .16), (32.1, .34), (35.4, .34), (35.8, .10), (37, .10)], 16)
war(37.0, 43.8, [(37, .10), (37.4, .13), (39.4, .13), (39.8, .32), (42.4, .32), (43.1, .15), (43.8, 0)], 48)

# ---- scene 1: the man ahead goes down, his breath and heart
for a in (.04, .3, .54, 1.1, 1.6, 2.1): whiz(S1 + a)
shell(.12, "shell_mid", .40, -.4); shell(.62, "shell_near", .75, .4); shell(1.75, "shell_far", .40, -.4); put(snd("body_fall"), .95, .5, .3)
clip("run_steps", 0, .8, .35)
hb = snd("heartbeat"); put(hb[:int(2.9 * SR)] * env(int(2.9 * SR), [(0, 0), (.9, .75), (2.5, .85), (2.9, 0)]), 1.25)
pa = snd("panting"); put(pa[:int(2.6 * SR)] * env(int(2.6 * SR), [(0, 0), (.6, .30), (2.1, .30), (2.6, 0)]), 1.4)
sw = snd("swell_reverse"); n = int(1.6 * SR); put(sw[-n:] * env(n, [(0, 0), (.5, 1), (1.6, 1)]), 4.0 - n / SR, .35)

# ---- scene 2: the flashback, small dry sounds only
bed("wind_night", 4.0, 15.0, .26, 1.0, .6)
clip("pencil_write", 4.2, .95, .75); clip("paper", 5.35, .7, .30)
for t, g in ((7.06, .42), (8.30, .36)): put(low(snd("punch_hit2"), 2500), t, g)
clip("cloth", 6.85, .5, .22)
clip("footsteps_indoor", 9.2, .55, .30); clip("cloth", 9.68, .5, .45, .5); clip("cloth", 10.14, .4, .3, 1.2)
put(snd("whoosh_soft"), 10.52, .35); put(low(snd("body_fall"), 1800), 10.72, .30)
for a, g in ((.86, .55), (1.16, .5), (1.46, .55), (1.72, .5), (1.94, .55), (2.14, .6)): put(low(snd("punch_hit"), 750), 11.1 + a, g * .95)
clip("cloth", 13.65, 1.1, .75, 2.0)
put(sw[-n:] * env(n, [(0, 0), (.5, 1), (1.6, 1)]), 14.95 - n / SR, .35)

# ---- scene 3: back to the war, the cliff, the prayer
put(hb[:int(1.3 * SR)] * env(int(1.3 * SR), [(0, .8), (.6, .7), (1.3, 0)]), 15.0)
for a in (.7, .9, 1.12, 1.34, 1.62, 1.9, 2.4): whiz(S3 + a)
shell(S3 + .98, "shell_mid", .45, .4); shell(S3 + 2.2, "shell_near", .9, -.2); put(snd("body_fall"), S3 + 1.62, .3, -.5)
clip("run_steps", S3 + .85, .42, .4, 1.0); clip("drag_dirt", S3 + 1.15, .35, .5, .8)
C = 17.9
for a in (.3, 1.2, 1.75, 2.5): whiz(C + a, .12)
shell(C + .9, "shell_far", .45, -.5); shell(C + 2.2, "shell_far", .40, -.2); bed("rope_creak", C, 20.8, .16, .3, .3, 12)
clip("cloth", C + 2.15, .6, .30, 3.0)
bed("wind_night", 17.9, 24.1, .16, .5, .4, 12); bed("rope_creak", 20.8, 24.0, .34, .2, .25, 2)

# ---- scene 4: the rescues
for a in (1.0, 1.65): whiz(S4 + a)
shell(24.6, "shell_near", .95, .2); shell(25.25, "shell_far", .4, -.5)
clip("drag_dirt", 24.0, .55, .7, .7); put(snd("body_fall"), 24.78, .28); clip("drag_dirt", 26.0, .5, .55, 1.0)
clip("run_steps", 26.5, 2.0, .42, 3.0)
for a, k, g, p in ((.1, "shell_far", .4, -.4), (.55, "shell_mid", .65, .4), (1.45, "shell_mid", .45, -.4)): shell(26.5 + a, k, g, p)
for a in (.1, .8, 1.2, 1.6): whiz(26.5 + a)
bed("rope_creak", 28.5, 30.05, .42, .1, .12, 6); bed("wind_night", 28.5, 32.1, .30, .3, .3, 20)
clip("rope_cinch", 30.5, .45, .8); clip("rope_cinch", 31.0, .5, .8, .8); shell(30.7, "shell_far", .40, -.5); clip("cloth", 31.3, .4, .6, 1.5)
bed("mud_move", 32.0, 34.05, .42, .1, .1, 3); shell(32.3, "shell_near", .8, .4); shell(33.3, "shell_mid", .5, -.4)
for i in range(0, 13, 2): whiz(32 + .15 * i, .15)
shell(34.0, "shell_hard", .5, .3); clip("run_steps", 34.0, .5, .42, 5.0); clip("drag_dirt", 34.5, .5, .75, .8); bed("mud_move", 35.0, 35.55, .42, .05, .08, 8); shell(35.4, "shell_mid", .45, -.4)
whiz(35.1)
bed("rope_creak", 35.5, 37.05, .45, .06, .2, 14); clip("rope_cinch", 35.88, .3, .8, .2); put(snd("whoosh_soft"), 35.84, .4); put(low(snd("punch_hit2"), 1500), 36.14, .4)
hbs = snd("heartbeat"); L = int(1.2 * SR); put(hbs[:L] * env(L, [(0, 0), (.3, .6), (.9, .6), (1.2, 0)]), 35.9)

# ---- scene 5: the captain
shell(37.3, "shell_far", .30, .5); clip("run_steps", 37.0, .35, .35, 2.0); whiz(38.1, .10); clip("rope_cinch", 38.72, .5, .55); clip("drag_dirt", 39.2, .45, .6, .9)
for q in (1.95, 2.3, 2.62, 3.75): put(snd("rifle_shot"), 39.6 + q - 1.1, .62, .15)
for q in (1.55, 1.85, 2.25, 3.2, 3.5): put(snd("rifle_far"), 39.6 + q - 1.1, .28, .5); whiz(39.6 + q - 1.1, .12)
for a in (0, .62, 1.24, 1.86, 2.48): clip("drag_dirt", 39.6 + a, .32, .45, .7 + .4 * a, -.1)
shell(41.65, "shell_near", .95, -.3); shell(42.40, "shell_hard", .7)
bed("rope_creak", 42.45, 43.6, .55, .08, .1, 10); clip("wind_night", 42.6, 1.15, .45, 5, 0, .12)
EV.append(43.81); put(snd("body_fall"), 43.81, .95); put(snd("boom_soft"), 43.81, .6)

# ---- scene 6: the ending, only wind and cloth
bed("wind_night", 43.7, 50.4, .50, 1.0, 1.4, 25)
L = int(1.6 * SR); put(pa[int(4 * SR):int(4 * SR) + L] * env(L, [(0, 0), (.4, .16), (1.0, .16), (1.6, 0)]), 44.2)
clip("cloth", 45.55, .6, .5, .3); clip("cloth", 46.1, .5, .42, 3.4)
for i, a in enumerate((2.15, 2.6, 2.94, 3.3)): clip("cloth", 45 + a + .1, .55, .26, .4 * i + .5, .5 * (-1) ** i)

mus = np.zeros((N, 2)); has = len(sys.argv) > 2
if has:
    m = read_any(sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0, TOTAL)[:N]
    mus[:len(m)] = m * env(len(m), [(0, 0), (.25, 1), (TOTAL - 2.2, 1), (TOTAL - .15, 0)])
mix = (mus * .62 + sfx * (.75 if has else 1.0)) * .8
pk = np.abs(mix).max(); a = np.abs(mix); o = a > .75; mix[o] = np.sign(mix[o]) * (.75 + .2 * np.tanh((a[o] - .75) / .2))
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("peak before limit %.2f, limited %.3f%%" % (pk, 100 * o.mean()))
e = np.sqrt((sfx.mean(1)[:N // 480 * 480].reshape(-1, 480) ** 2).mean(1)); db = 20 * np.log10(e + 1e-5)
for t in sorted(EV):
    i = int(t * 100); print("%.2f: %d -> %d dB" % (t, db[max(0, i - 6):max(1, i)].mean(), db[i:i + 12].max()), end=" | ")
print("\nloudness per second:", " ".join("%d" % (20 * np.log10(np.sqrt((mix[s * SR:(s + 1) * SR] ** 2).mean()) + 1e-5)) for s in range(50)))
