"""Day 12 (KEPT ME HUMAN) sound on the approved silent preview v1 (58.57 s): effects on the animation's own event times.
Owner's plan (2026-12-27): ELECTROSOULS loud through hook / chase / pile-on (ducked under the bubble); near-silent flashback
(soft song low-passed, the monitor, the flatline); the look = near-silence + one heartbeat; the DROP on the break-free drives
the pencil fight; music cut under "That dog kept me human."; a scream in the black; soft song + rain for the walk-away.
One song, unedited from the hook to the bubble: video 0 = song 10.83, so its own quiet bar lands on the look and the drop on the break-free.
Usage: python -I audio/quiet_day12_mix.py <out.wav> [nomusic]
"""
import sys, wave, subprocess
import numpy as np
SR = 48000; LIB = "D:/shorts/_SoundLibrary/"; TOTAL = 58.5667; N = int(round(TOTAL * SR))
D = [5.6333, 4.1667, 7.5, 9.3667, 1.8667, 5.6333, 11.2667, 5.6333, 1.8667, 5.6333]
O = np.concatenate([[0], np.cumsum(D)])
O_HOOK, O_CH, O_PILE, O_FL, O_LOOK, O_BRK, O_PEN, O_RUN, O_BLK, O_WALK = O[:10]

def read_any(path, ss=0, t=None):
    cmd = ["ffmpeg", "-loglevel", "error", "-ss", str(ss)] + (["-t", str(t)] if t else []) + ["-i", path, "-ac", "2", "-ar", str(SR), "-f", "s16le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).reshape(-1, 2) / 32768.0
_c = {}
def snd(n):
    if n not in _c: _c[n] = read_any(LIB + n + ".wav")
    return _c[n]
def env(n, pts):
    t = np.arange(n) / SR; g = np.full(n, float(pts[0][1]))
    for (a, p), (b, q) in zip(pts, pts[1:]):
        m = (t >= a) & (t < b); u = (t[m] - a) / max(1e-9, b - a); g[m] = p + (q - p) * u * u * (3 - 2 * u); g[t >= b] = q
    return g[:, None]
def low(x, fc):
    f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(np.fft.rfft(x, axis=0) / np.sqrt(1 + (f / fc) ** 4)[:, None], len(x), axis=0)
def pan(x, p): return x * np.array([min(1, 1 - p), min(1, 1 + p)])
BG, HERO = np.zeros((N, 2)), np.zeros((N, 2))
cur = [HERO]
def put(x, t, g=1.0, p=0.0):
    b = cur[0]; i = int(round(t * SR)); j = 0
    if i < 0: j, i = -i, 0
    x = x[j:j + N - i]; b[i:i + len(x)] += pan(x, p) * g
def bed(n, t0, t1, g, fi=0.3, fo=0.4, off=0.0, fc=None):
    L = int((t1 - t0) * SR); x = snd(n)[int(off * SR):]; x = np.tile(x, (L // len(x) + 1, 1))[:L]
    if fc: x = low(x, fc)
    put(x * env(L, [(0, 0), (fi, g), (t1 - t0 - fo, g), (t1 - t0, 0)]), t0)
def lead(n):
    x = snd(n); return x[max(0, int(np.argmax(np.abs(x).max(1) > .12 * np.abs(x).max())) - 120):]
def clip(n, t, d, g, off=None, p=0.0, fo=0.12, fc=None):
    x = lead(n) if off is None else snd(n)[int(off * SR):]
    x = x[:int(d * SR)]
    if fc: x = low(x, fc)
    L = len(x) / SR; put(x * env(len(x), [(0, 0), (0.005, 1), (L - fo, 1), (L, 0)]), t, g, p)
SUB, BOOM = lead("sub_drop"), lead("boom_soft")
HITS = []
def gun(t, g=.85, p=0.0):
    HITS.append(t); clip("pistol_shot", t, .9, g, p=p, fo=.3); put(BOOM, t, .22 * g)
def casing(t, p=0.0): clip("tool_clank", t, .14, .10, p=p, fc=6000, fo=.05); clip("tool_clank", t + .11, .1, .06, p=p, fc=6000, fo=.05)
def fall(t, g=.6, p=0.0): clip("body_fall", t, .7, g, p=p, fc=2600)
def punch(t, g=.9, crack=False, p=0.0):
    HITS.append(t); clip("punch_hit" if len(HITS) % 2 else "punch_hit2", t, .4, g, p=p); put(BOOM, t, .3 * g)
    if crack: clip("bone_crack", t + .01, .5, .55 * g, p=p)
def stab(t, g=.8, p=0.0): HITS.append(t); clip("knife_stab", t - .02, .45, g, p=p); put(BOOM, t, .15)
def whoosh(t, g=.3, p=0.0): clip("whoosh_soft", t - .18, .45, g, p=p)
def pop(t): clip("pop_bubble", t, .3, .28)
def steps(t0, t1, gap, g, n="footsteps_indoor", ph=0):
    t, k = t0, ph
    while t < t1: clip(n, t, .26, g * (1 if k % 2 else .8), off=.3 + .27 * (k % 4), p=.12 * (-1) ** k); t += gap; k += 1

# ---------------- 1 hook (0-5.63). story->real: slow-mo x0.35 over real 0.5-1.0
hk = lambda s: s if s < .5 else .5 + (s - .5) / .35 if s < .675 else s + .325
for t in (.06, .16, .30): clip("light_switch", O_HOOK + t, .12, .22, fc=5000)          # the neon stutters on
gun(hk(.55), 1.0); casing(hk(.55) + .9, .2); fall(hk(1.29), .55, .2)
clip("door_open", hk(1.15) - .05, .5, .55, p=-.4)                                        # G2 bursts out behind him
whoosh(hk(1.6), .3); punch(hk(1.72), .8)                                                 # block + elbow
gun(hk(1.95), .9, -.2); fall(hk(2.69), .5, -.3)
clip("door_open", hk(2.25), .45, .35, p=.4)
gun(hk(2.6), .8, .3); gun(hk(2.75), .8, .3); casing(hk(2.9), -.1); fall(hk(3.49), .45, .4)
steps(hk(3.15), O_CH, .21, .35, "run_steps")                                              # both running
# ---------------- 2 chase (5.63-9.80). warp: story 0.45-1.25 over 1.2 s real
C = O_CH; cw = lambda s: s if s < .45 else .45 + (s - .45) * 1.5 if s < 1.25 else 1.65 + (s - 1.25)
steps(C, C + cw(.5), .2, .35, "run_steps")
clip("cloth", C + cw(.55), .4, .45); whoosh(C + cw(.9), .4)
HITS.append(C + cw(1.12)); clip("box_drop", C + cw(1.12), .5, .8, fc=1500); put(SUB, C + cw(1.12), .3); fall(C + cw(1.12) + .02, .7)
gun(C + cw(1.55), .85, .2); fall(C + cw(2.29), .45, .3)
clip("gun_click", C + cw(2.6), .3, .65); clip("gun_click", C + cw(2.6) + .3, .3, .5)       # empty
clip("tool_clank", C + cw(2.95) + .3, .25, .3, fc=3000)                                   # drops the pistol
steps(C + cw(3.0), O_PILE + .3, .2, .35, "run_steps")
# ---------------- 3 pile-on (9.80-17.30). warp [[0,0],[.5,.5],[2.8,2],[5.9,4.4],[7.5,5.625]]
P0 = O_PILE
def pw(s):
    K = [(0, 0), (.5, .5), (2.8, 2.0), (5.9, 4.4), (7.5, 5.625)]
    for (r0, s0), (r1, s1) in zip(K, K[1:]):
        if s <= s1: return r0 + (r1 - r0) * (s - s0) / (s1 - s0)
    return 7.5
clip("door_open", P0 + pw(.22), .6, .7, p=-.3); steps(P0 + pw(.3), P0 + pw(.95), .14, .28, "run_steps")
punch(P0 + pw(.85), .85); clip("cloth", P0 + pw(1.0), .5, .6); clip("cloth", P0 + pw(1.2), .5, .5)
HITS.append(P0 + pw(1.8)); fall(P0 + pw(1.8), .9); put(SUB, P0 + pw(1.8), .3); clip("panting", P0 + pw(1.9), 1.6, .3, off=0)
steps(P0 + pw(2.2), P0 + pw(2.75), .5, .25)                                                # the runner strolls back
whoosh(P0 + pw(4.5), .3)
# ---------------- 4 flashback (17.30-26.67): no corridor; the monitor, the box, the puppy, the flatline, the lick
F = O_FL
def fw(s):
    K = [(0, 0), (1.6, 1.2), (2.5, 1.9), (3.0, 2.3), (4.2, 3.2), (4.3, 3.3), (5.6, 4.4), (6.1, 4.9), (6.7, 4.97), (7.4, 5.55), (8.0, 5.9), (8.35, 6.35), (8.95, 6.9), (9.375, 7.5)]
    for (r0, s0), (r1, s1) in zip(K, K[1:]):
        if s <= s1: return r0 + (r1 - r0) * (s - s0) / (s1 - s0)
    return 9.375
FLAT = F + fw(5.47)
ts = np.arange(N) / SR
def beep(t, g=.06, d=.11):
    n = int(d * SR); x = np.sin(2 * np.pi * 1000 * np.arange(n) / SR)[:, None] * env(n, [(0, 0), (.004, 1), (d - .02, 1), (d, 0)]); put(np.repeat(x, 2, 1), t, g)
t = F + .5
while t < FLAT: beep(t); t += .85                                                         # her monitor, steady
n = int((FLAT + 2.0 - FLAT) * SR); fl = np.sin(2 * np.pi * 1000 * np.arange(n) / SR)[:, None] * env(n, [(0, 0), (.01, 1), (1.4, 1), (2.0, 0)]); put(np.repeat(fl, 2, 1), FLAT, .055)
clip("box_drop", F + fw(1.3), .35, .18, fc=1800); clip("cloth", F + fw(1.35), .4, .2)
clip("puppy_whimper", F + fw(1.9), 1.2, .32, off=0.2)                                     # the puppy pops up
clip("paper", F + fw(2.35), .4, .2)
clip("cloth", F + fw(3.35), .5, .25); clip("puppy_whimper", F + fw(4.0), .9, .25, off=2.6)
clip("cloth", F + fw(4.6), .5, .2); clip("cloth", F + fw(5.2), .6, .18)                 # her hand on his arm, then slipping
clip("puppy_whimper", F + fw(6.0), 1.3, .3, off=4.6)                                      # the lick
clip("exhale_soft", F + fw(6.3), 1.2, .3)
# ---------------- 5 the look (26.67-28.53): near-silence, one heartbeat, the fist
hb = lead("heartbeat"); put(hb[:int(1.1 * SR)] * env(int(1.1 * SR), [(0, 0), (.02, 1), (.9, 1), (1.1, 0)]), O_LOOK + .25, .9)
clip("cloth", O_LOOK + 1.4, .4, .45)
sw = snd("swell_reverse"); n = int(1.3 * SR); put(sw[-n:] * env(n, [(0, 0), (.5, 1), (1.3, 1)]), O_BRK - 1.3, .5)
# ---------------- 6 break free (28.53-34.17): on the drop
B = O_BRK; HITS.append(B); put(SUB, B, .45)
punch(B + .22, 1.0); fall(B + .9, .55, .3)
clip("cloth", B + .4, .4, .55); punch(B + .64, .9, True); fall(B + 1.25, .5, -.3)
clip("cloth", B + 1.28, .3, .5); punch(B + 1.45, .95, True)
clip("tool_clank", B + 2.0, .3, .35, fc=3500, p=-.4); clip("tool_clank", B + 2.25, .2, .25, fc=3500, p=-.5)   # the pistol skids away
fall(B + 2.1, .5, -.4)
steps(B + 1.3, B + 2.0, .14, .3, "run_steps")
whoosh(B + 2.35, .45); HITS.append(B + 2.65); clip("box_drop", B + 2.65, .5, .9, fc=1500); put(SUB, B + 2.65, .35); fall(B + 2.67, .8)
steps(B + 2.9, B + 3.6, .16, .25, "run_steps")                                           # the runner flees
steps(B + 3.0, B + 3.4, .3, .25)
clip("pencil_write", B + 3.62, .12, .5, off=.2, fo=.04)                                   # pencil off the desk
clip("door_open", B + 3.45, .5, .5, p=-.5); steps(B + 3.6, B + 4.3, .17, .25, "run_steps")
whoosh(B + 4.9, .25)
# ---------------- 7 pencil fight (34.17-45.43): same table as the animation (P12_WARP)
def p12():
    HT = [.77, 1.47, 2.92, 3.6, 3.92, 5.88, 6.6]; out = [(0, 0)]; r = 0; hs = set()
    for i in range(1, 939):
        s = i / 100; near = any(abs(s - h) < .2 for h in HT); r += .01 / (.55 if near else .9)
        h = next((h for h in HT if h not in hs and s >= h), None)
        if h is not None: hs.add(h); out.append((r, s)); r += .09
        out.append((r, s))
    k = 11.25 / r; return [(a * k, b) for a, b in out]
TAB = p12()
def pr(s): return next(a for a, b in TAB if b >= s - 1e-9)
Q = O_PEN
whoosh(Q + pr(.35), .4)                                                                   # G1 swings
stab(Q + pr(.77), .9)
punch(Q + pr(1.47), 1.0, True); fall(Q + pr(2.24), .6, -.3)
steps(Q + pr(2.4), Q + pr(2.62), .12, .3, "run_steps"); clip("cloth", Q + pr(2.6), .4, .5)
stab(Q + pr(2.92), .85)
punch(Q + pr(3.6), .9); punch(Q + pr(3.92), 1.0, True); fall(Q + pr(4.5), .65, .2)
steps(Q + pr(5.0), Q + pr(5.38), .12, .3, "run_steps"); whoosh(Q + pr(5.42), .45)
clip("cloth", Q + pr(5.72), .3, .5); stab(Q + pr(5.88), .9); clip("tool_clank", Q + pr(5.88), .2, .4, fc=900)     # through the hand into the desk
clip("tool_clank", Q + pr(6.15), .3, .4, fc=4000)                                         # the knife hits the floor
HITS.append(Q + pr(6.6)); clip("box_drop", Q + pr(6.6), .5, 1.0, fc=1200); clip("bone_crack", Q + pr(6.61), .5, .7); put(SUB, Q + pr(6.6), .4)
fall(Q + pr(7.7), .6, -.2)
clip("panting", Q + pr(7.4), 1.6, .35, off=1.0)
clip("type_key1", Q + pr(8.0), .2, .35)                                                   # the pencil hits the floor
# ---------------- 8 the runner (45.43-51.07)
R = O_RUN
bed("rain_light", R, O_WALK + 5.6, .4, .6, .8)                                          # the rainy window, through to the end
steps(R + .1, R + 2.0, .56, .42)
clip("watch_clasp", R + 1.55, .25, .5, fc=6000); clip("watch_clasp", R + 2.5, .2, .35, fc=6000)   # the collar lands; picked up
clip("cloth", R + 2.05, .5, .35); clip("cloth", R + 2.85, .5, .3)
# ---------------- 9 black (51.07-52.93): the scream, cut short
clip("scream_man", O_BLK + .75, 1.0, .75, fo=.05); clip("body_fall", O_BLK + 1.6, .6, .25, fc=1500)
# ---------------- 10 walk away (52.93-58.57)
steps(O_WALK + .9, O_WALK + 5.2, .66, .38)
clip("watch_clasp", O_WALK + 3.3, .2, .3, fc=6000)                                        # the tag on the collar swings

# ---------------- the guards cry out when they're hurt (owner 2026-12-27): short, varied, never under a bubble
def ow(n, t, g=.5, p=0.0, d=1.2, rate=1.0):
    x = lead(n)[:int(d * SR)]
    if rate != 1.0: idx = np.arange(0, len(x) - 1, rate); x = x[idx.astype(int)]
    L = len(x) / SR; put(x * env(len(x), [(0, 0), (.005, 1), (L - .15, 1), (L, 0)]), t, g, p)
ow("pain_hurt", hk(.55) + .06, .35, .2, rate=1.05); ow("pain_hurt", hk(1.72) + .04, .4, -.3, rate=.95); ow("pain_hurt", hk(1.95) + .05, .3, -.2, rate=1.1)
ow("pain_hurt", hk(2.75) + .05, .28, .3, rate=.9)
ow("pain_hurt", C + cw(1.12) + .05, .45, rate=.92); ow("pain_groan", C + cw(1.12) + .5, .22, -.2, d=1.0); ow("pain_hurt", C + cw(1.55) + .05, .3, .2, rate=1.08)
ow("pain_hurt", P0 + pw(.85) + .05, .4, .2, rate=1.0)
clip("d12_hero_roar", B + .02, 1.6, .75, off=0, fo=.4)                                # his roar as he breaks free (owner pick: roar B = pain_scream1 pitched down)
ow("pain_hurt", B + .24, .45, .3, rate=.95); ow("pain_hurt", B + .66, .45, -.3, rate=1.1); ow("pain_scream2", B + 1.47, .3, -.2, d=.7, rate=1.05)
ow("pain_groan", B + 2.7, .3, -.3, d=1.3)
ow("pain_scream1", Q + pr(.79), .55, -.2, d=1.1)                                         # the foot
ow("pain_choke", Q + pr(1.5), .45, -.3, d=1.3)                                           # the throat
ow("pain_scream2", Q + pr(2.94), .5, -.1, d=1.0, rate=.95)                               # the forearm
ow("pain_hurt", Q + pr(3.62), .5, rate=.9); ow("pain_hurt", Q + pr(3.94), .45, rate=1.05)
ow("pain_scream1", Q + pr(5.9), .5, -.1, d=1.3, rate=.92)                                # the hand to the desk
ow("pain_hurt", Q + pr(6.62), .4, rate=.85); ow("pain_groan", Q + pr(7.6), .25, -.4, d=1.6)

# ---------------- the spoken lines (owner 2026-12-27, ElevenLabs): runner = smug, hero = cold revenge; no bubble pops now
AUD = "D:/shorts/Day12_Dog/3_audio/"
def room(x, g):
    x = x / np.abs(x).max() * .6; y = x.copy()
    for d, k in ((.045, .16), (.095, .08)): n = int(d * SR); y[n:] += x[:-n] * k
    return y * g
VR = read_any(AUD + "voice_runner.mp3")
put(room(VR[:int(4.42 * SR)], .85), O_PILE + pw(2.9) - .9)                               # "Heh. All this... for a stupid dog?"
VH = read_any(AUD + "voice_hero.mp3"); k0, k1 = int(1.55 * SR), int(1.80 * SR)
VH = np.concatenate([VH[:k0], VH[k1:]])                                                  # a shorter pause after "That dog..."
put(room(VH, 1.0) + low(room(VH, .35), 180), O_RUN + 3.05)                               # "That dog... kept me human."

# hush the music a touch under the big hits
g = np.ones(N)
for t0 in HITS:
    k = np.ones(N); m = (ts >= t0 - .02) & (ts < t0 + .6); k[m] = .55 + .45 * ((ts[m] - t0 + .02) / .62) ** 2; g = np.minimum(g, k)
sfx = HERO

# ---------------- music
SONG = LIB + "music/electrosouls_hardx.mp3"; has = "nomusic" not in sys.argv; mus = np.zeros((N, 2))
if has:
    a = read_any(SONG, 0, 100); P = lambda t: int(round(t * SR))
    def lay(v0, s0, v1, fi, fo):
        L = P(v1 - v0); y = a[P(s0):P(s0) + L].copy(); e = np.ones(L)
        if fi: e[:P(fi)] = np.sin(np.linspace(0, np.pi / 2, P(fi)))
        if fo: e[-P(fo):] = np.cos(np.linspace(0, np.pi / 2, P(fo)))
        mus[P(v0):P(v0) + L] += (y * e[:, None])[:max(0, N - P(v0))]
    S0 = 39.36 - O_BRK                                    # one unedited take: the drop lands on the break-free
    CUT = O_RUN + 3.0                                     # out before "That dog... kept me human."
    lay(0, S0, CUT, .02, .25)
    lay(O_WALK + .6, 30.10, TOTAL, 1.2, .6)               # the soft part again for the walk-away
    BUB = O_PILE + pw(2.9)
    full = env(N, [(0, .95), (BUB - 1.3, .95), (BUB - .9, .32), (O_FL - .5, .32), (O_FL - .1, .8), (O_FL + .6, .62), (O_LOOK - .3, .55), (O_LOOK, .3), (O_BRK - .02, .3), (O_BRK, 1.15), (O_RUN, 1.0), (O_RUN + 2.0, .6), (O_WALK, .85), (TOTAL, .85)])
    dull = env(N, [(0, 0), (O_FL - .3, 0), (O_FL + .5, 1), (O_BRK - .02, 1), (O_BRK, 0), (O_RUN, 0), (O_RUN + 1.5, .5), (O_WALK, .8), (TOTAL, .8)])
    mus = mus * (1 - dull * .9) * full + low(mus, 500) * dull * full
    mus *= g[:, None]
mix = (mus * .5 + sfx * .95) * (.55 if has else .62)
pk = np.abs(mix).max(); aa = np.abs(mix); o = aa > .66; mix[o] = np.sign(mix[o]) * (.66 + .18 * np.tanh((aa[o] - .66) / .18))
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("peak before limit %.2f, limited %.3f%%" % (pk, 100 * o.mean()))
print("loudness per second:", " ".join("%d" % (20 * np.log10(np.sqrt((mix[s * SR:(s + 1) * SR] ** 2).mean()) + 1e-5)) for s in range(int(TOTAL))))
