"""Day 11 (COME HOME) sound on the approved rough cut v2 (57.77 s): effects on the animation's own event times.
Owner's plan (2026-12-25): ELECTROSOULS, soft under the hook + letter, the DROP on the lock-in (12.97 s), it drives the
charge / grenade / assault and CUTS DEAD when the shell lands (37.52 s); a clean high ring + muffled world for the struggle;
a newborn cry over the white; the hospital with the soft part back, low-passed, a little swell on the hug, out with the black.
Day 8 rules: one lead sound per moment, the battle far behind it, near-silence before the big hits, no voices.
Usage: python -I audio/quiet_day11_mix.py <out.wav> [nomusic]
"""
import sys, wave, subprocess
import numpy as np
SR = 48000; LIB = "D:/shorts/_SoundLibrary/"; TOTAL = 59.4667; N = int(round(TOTAL * SR))
# clip starts in the cut: hook, letter, lockin, charge, grenade, assault, fakedeath, ending
O_HOOK, O_LET, O_LOCK, O_CH, O_GR, O_AS, O_FD, O_END = 0, 2.7667, 16.5667, 22.2667, 27.7667, 35.3667, 40.3667, 48.6667
FL0 = O_LET + 7.4; FL1 = FL0 + 5.4                    # v3: her flashback inside part 1 (the song's soft 'ehh' opens on it)
EW = lambda x: x / 1.5 if x < 1.5 else x - 0.5        # the ending's first second runs 1.5x (cut to fit 60 s)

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
BG, HERO, MUF = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros((N, 2))
cur = [BG]
def bus(b): cur[0] = b
def put(x, t, g=1.0, p=0.0):
    b = cur[0]; i = int(round(t * SR)); j = 0
    if i < 0: j, i = -i, 0
    x = x[j:j + N - i]; b[i:i + len(x)] += pan(x, p) * g
def bed(n, t0, t1, g, fi=0.3, fo=0.4, off=0.0, fc=None):
    L = int((t1 - t0) * SR); x = snd(n)[int(off * SR):]; x = np.tile(x, (L // len(x) + 1, 1))[:L]
    if fc: x = low(x, fc)
    put(x * env(L, [(0, 0), (fi, g), (t1 - t0 - fo, g), (t1 - t0, 0)]), t0)
def clip(n, t, d, g, off=0.0, p=0.0, fo=0.15, fc=None):
    x = snd(n)[int(off * SR):int((off + d) * SR)]
    if fc: x = low(x, fc)
    D = len(x) / SR; put(x * env(len(x), [(0, 0), (0.02, 1), (D - fo, 1), (D, 0)]), t, g, p)
def lead_in(n):
    x = snd(n); return x[max(0, int(np.argmax(np.abs(x).max(1) > .12 * np.abs(x).max())) - 120):]
SUB, BOOM = lead_in("sub_drop"), lead_in("boom_soft")
BY = np.argmax(np.abs(snd("bullet_by")).max(1)) / SR; BY2 = np.argmax(np.abs(snd("bullet_by2")).max(1)) / SR
_k = [0]
def whiz(t, g=0.16):
    _k[0] += 1; a = _k[0] % 3 != 0; put(snd("bullet_by" if a else "bullet_by2"), t + 0.08 - (BY if a else BY2), g, 0.35 * (-1) ** _k[0])
HITS, EV = [], []
BL = {"large": "blast_large", "field": "blast_field", "mortar": "blast_mortar", "grenade": "blast_grenade", "medium": "blast_medium"}
def big(t, p=1.0, blast="large", hush=.22, back=1.0, floor=.12, pn=0.0):
    """a big moment: the background hushes, the blast + a little sub, the world comes back"""
    EV.append(t); HITS.append((t, hush, back, floor)); keep = cur[0]; bus(HERO)
    put(snd(BL[blast]), t, 1.2 * p, pn); put(SUB, t, .26 * p); bus(keep)
def rim(t, p, pn):                                    # a round / shell slamming the pit rim above them
    EV.append(t); keep = cur[0]; bus(HERO); put(snd("blast_field"), t, .85 * p, pn); put(BOOM, t, .35 * p); bus(keep)
def rifle(t, g=.8, p=.1, fc=None):
    keep = cur[0]; bus(HERO); x = snd("rifle_shot"); x = low(x, fc) if fc else x; put(x, t, g, p); put(BOOM, t, .18 * g); bus(keep); EV.append(t)
def burst(t, g=.55, p=-.3, n=3, gap=.09):
    for j in range(n): rifle(t + j * gap, g * (1 - .1 * j), p, 5200)
hb = snd("heartbeat"); sw = snd("swell_reverse"); WL = low(snd("war_field"), 800)
def heart(t0, d, g, fi=.3, fo=.4):
    L = int(d * SR); keep = cur[0]; bus(HERO); put(hb[:L] * env(L, [(0, 0), (fi, g), (d - fo, g), (d, 0)]), t0); bus(keep)
def swell(t, g=.45, d=1.6):
    n = int(d * SR); keep = cur[0]; bus(HERO); put(sw[-n:] * env(n, [(0, 0), (.5, 1), (d, 1)]), t - n / SR, g); bus(keep)
def war(t0, t1, pts, off):
    L = int((t1 - t0) * SR); put(WL[int(off * SR):int(off * SR) + L] * env(L, [(a - t0, g) for a, g in pts]), t0)
GUN = [(.50, 1.05), (4.0, .75), (6.5, .7), (9.0, .72), (11.57, .7), (14.3, .55)]
def mg(t, g, i=0, p=.4, fc=1900):                     # the tower's MG, distant bursts
    a, d = GUN[i % len(GUN)]; x = low(snd("gun_far_bursts")[int(a * SR):int((a + d) * SR)], fc); x = x * env(len(x), [(0, 0), (.01, 1), (d - .08, 1), (d, 0)])
    put(x, t, g, p); put(x, t + .19, g * .3, -p)

SHELL = O_FD + 0.75                                   # v3: the late enemy's shot that "kills" him (was a shell)
bus(BG)
# ---------------- the war bed: far rumble + the tower's MG pressing on them, never on top of the lead sound
war(0, SHELL, [(0, 0), (.08, .18), (2.7, .16), (3.4, .08), (FL0 - .3, .07), (FL0 + .2, 0), (FL1 - .1, 0), (FL1 + .4, .08), (O_LOCK - .4, .12), (O_LOCK, .24), (O_GR, .22), (O_GR + 5, .24), (O_AS, .20), (SHELL - .05, .20), (SHELL, 0)], 2)
t, i = .05, 0
while t < O_GR + 4.86:                                # the MG keeps hammering until the grenade takes the tower
    if FL0 - .3 < t < FL1 + .3: t = FL1 + .3; continue   # nothing of the war inside her memory
    q = t < O_LET + .4 or O_LOCK - .3 < t                   # quieter while he reads
    mg(t, (.24 if t < O_LET + .4 else .40 if q else .08) * (1.15 if t > O_CH else 1), i, .45 * (-1) ** i, 1900 if q else 800); t += 1.05 if q else 2.2; i += 1

# ---------------- hook (0-2.77): rounds overhead, three hits on the rim, everyone ducks
big(O_LET - 2.05, 1.0, "large", hush=.25, back=.6, floor=.15, pn=.15)   # v3 hook: the shell right above his face
keep = cur[0]; bus(HERO); put(snd("shell_near"), O_LET - 2.07, .55, .1); bus(keep)
for h, p, pn in ((-1.15, .5, -.55), (-0.55, .36, .5)): rim(O_LET + h, p, pn)
for tw in (.55, 2.05): whiz(tw, .09)
# ---------------- 1 letter (2.77-12.97): the battle thins around him; paper; the photo; the line
for h, p in ((0.35, .45), (2.1, .28), (6.6, .14)): rim(O_LET + h, p, .55 * (-1) ** int(h * 3))
L = O_LET
clip("envelope", L + 3.25, .5, .5); clip("paper", L + 4.55, .35, .55, .1)
clip("paper", L + 6.95, .5, .35, .4)
heart(L + 5.0, 2.5, .6, 1.2, .5)                      # the photo: his heart comes up under the music
# the flashback: no war; a soft morning, the pen on paper, the envelope; a soft whoosh in and out
keep = cur[0]; bus(HERO)
clip("whoosh_soft", FL0 - .15, .6, .28); clip("whoosh_soft", FL1 - .2, .55, .22)
bed("birds_day", FL0 + .1, FL1 - .05, .16, .5, .3)
clip("paper", FL0 + 1.35, .4, .3); clip("pencil_write", FL0 + 1.6, 1.1, .42); clip("cloth", FL0 + 2.75, .4, .2)
clip("pencil_write", FL0 + 3.85, 1.0, .5, .6)
bus(keep)
for h, p in ((8.4, .2),): rim(FL1 + h - 8.0, p, .5)
swell(O_LOCK, .55, 1.9)                               # pulls into the drop
# ---------------- 2 lock-in (12.97-18.67): the drop; letter away, rifle, mag, bolt, the grab, the climb
K = O_LOCK
for h, p, pn in ((.5, .8, .6), (1.7, .7, -.6), (3.1, .75, .6), (4.4, .7, -.6)): rim(K + h, p, pn)
clip("paper", K + .15, .35, .5); clip("cloth", K + .75, .45, .5)
clip("tool_clank", K + 1.25, .3, .45, fc=3500); clip("ratchet", K + 2.02, .14, .8, fc=5000)
clip("ratchet", K + 2.32, .12, .7, .1, fc=4000); clip("ratchet", K + 2.5, .12, .75, .2, fc=4000)
clip("cloth", K + 2.62, .45, .7, .1); clip("cloth", K + 3.58, .4, .8, .3)
clip("drag_dirt", K + 3.8, .5, .55); clip("mud_move", K + 4.4, .6, .5, 1.0); clip("drag_dirt", K + 5.0, .35, .5, .6)
clip("run_steps", K + 5.3, .45, .55, 1.0)
# ---------------- 3 charge (18.67-24.17): sprint + 3 shots, slam into cover behind the tank, 2 more, empty, the rifle butt
C = O_CH
clip("run_steps", C, 1.6, .6, 2.0)
for s in (0.12, 0.59, 1.06): rifle(C + s, .75, .15)
clip("drag_dirt", C + 1.5, .4, .7, .3); clip("tool_clank", C + 1.62, .25, .35, fc=1200)
for tw in (1.8, 2.05, 2.25): whiz(C + tw, .18)
for s in (2.55, 3.02): rifle(C + s, .8, .1)
clip("ratchet", C + 3.5, .08, .28, .1, fc=2600, fo=.03)   # empty: a small dry click (v2, owner: v1 too loud)
clip("run_steps", C + 3.85, .4, .45, 1.2)
keep = cur[0]; bus(HERO); put(low(snd("punch_hit"), 1500), C + 4.22, 1.0); put(BOOM, C + 4.22, .4); bus(keep)
clip("body_fall", C + 4.55, .7, .55, fc=1800)
# ---------------- 4 grenade (24.17-31.77): teammate's bursts, the dash, the pin, the throw, the blast, the tower falls
G = O_GR
for b in range(5): burst(G + .05 + b * .55, .42, -.35)
clip("run_steps", G + .6, 1.4, .55, 3.0)
S4 = 1.9636 - .65                                     # grenade clip's beat clock: T = t - S4
clip("watch_clasp", G + S4 + 1.45, .25, .9, fc=5000)  # the pin
clip("whoosh_soft", G + S4 + 2.5, .5, .55)
BOOM4, IMP4 = G + S4 + 3.55, G + S4 + 3.55 + 1.35
big(BOOM4, 1.05, "grenade", hush=.35, back=.7, floor=.08); keep = cur[0]; bus(HERO); put(snd("blast_large"), BOOM4, .6); bus(keep)
clip("rope_creak", BOOM4 + .4, .9, .6); clip("tool_clank", BOOM4 + .9, .3, .4, fc=1500)
big(IMP4, .75, "medium", hush=.05, back=.9, floor=.25); keep = cur[0]; bus(HERO); put(low(snd("box_drop"), 1200), IMP4, .9); put(low(snd("body_fall"), 1200), IMP4 + .12, .6); bus(keep)
bed("fire_crackle", BOOM4 + .3, O_AS + 5.0, .22, .6, .4)
# ---------------- 5 assault (31.77-36.77): his sprint, the teammate drops the three
A = O_AS
clip("run_steps", A + .5, 3.0, .55, 1.0)
for s in (.5, .62, 1.05): rifle(A + s, .38, -.4, 5000)
for th in (2.0, 2.75, 3.5):
    for d in (-.2, -.1, 0): rifle(A + th + d - .08, .45, -.4, 5000)
    clip("body_fall", A + th + .35, .6, .35, fc=1500)
clip("drag_dirt", A + 3.5, .4, .55, .3)
heart(A + 4.0, 1.2, .55, .3, .2)
# ---------------- 6 fake death (36.77-45.27): the shell; then a clean ringing tone over a muffled world
bus(HERO)
clip("cloth", O_FD + .25, .4, .3, p=.5)               # the wounded enemy props himself up (v4)
put(snd("rifle_shot"), SHELL, 1.25, .35); put(BOOM, SHELL, .5); put(SUB, SHELL, .3); EV.append(SHELL)
bus(MUF)                                              # everything after the shot is heard through the ringing (low-passed)
clip("body_fall", SHELL + .3, .7, 1.0); clip("tool_clank", SHELL + .55, .3, .4)
for q in (1.05, 1.14, 1.23): clip("rifle_shot", O_FD + q, .5, .7, p=-.5)   # the teammate's burst
clip("body_fall", O_FD + 1.45, .7, .6, p=.4)          # the enemy goes down
bed("war_field", SHELL + .2, O_FD + 7.6, .55, .6, 1.2, 10)
heart(SHELL + .6, O_FD + 8.0 - SHELL - .6, 1.5, .5, 1.6)
for a, d, g in ((1.9, .8, .55), (2.95, .75, .55), (3.7, .45, .5), (4.15, .75, .7)): clip("cloth", O_FD + a, d, g, .2)
bed("panting", O_FD + 1.6, O_FD + 7.0, .45, .4, 1.0)
clip("paper", O_FD + 5.85, .5, .5); clip("run_steps", O_FD + 4.6, 1.6, .5, 1.5)
bus(BG)
ts = np.arange(N) / SR                                # the ring: a clean high whistle (owner OK'd), slightly beating
ring = (np.sin(2 * np.pi * 3850 * ts) + .35 * np.sin(2 * np.pi * 3862 * ts)) * .055
ring = ring[:, None] * env(N, [(0, 0), (SHELL + .15, 0), (SHELL + .7, 1), (O_FD + 5.2, .8), (O_FD + 7.6, 0), (TOTAL, 0)])
# the newborn cry over the white: from far, then clearer as the hospital fades in
bus(HERO); cry = snd("baby_cry")[:int(4.2 * SR)]; put(low(cry, 2500) * env(len(cry), [(0, 0), (.6, .6), (2.6, 1), (3.6, .6), (4.2, 0)]), O_FD + 7.25, .55); bus(BG)
# ---------------- 7 hospital (45.27-57.77): room tone, the doors, the chair, his cane, the cane drop, the hug
E = O_END
# no room tone: office_room.wav has people talking in it (owner v2)
clip("door_open", E + EW(1.25), .9, .38)
clip("door_close", E + EW(6.0), .9, .25)
clip("cloth", E + EW(4.3), .5, .25)
step, k = E + EW(5.75), 0                                 # the limp: uneven, faster and faster, the cane tap on the good side
while step < E + EW(8.0):
    clip("footsteps_indoor", step, .28, .30 if k % 2 else .20, .3 + .3 * (k % 3))
    if step < E + EW(7.1) and k % 2 == 0: clip("tool_clank", step + .05, .1, .10, fc=2000)
    step += max(.34, .62 - .05 * k) + (.08 if k % 2 else 0); k += 1
clip("tool_clank", E + EW(7.52), .3, .30, fc=1600)   # the cane hits the floor
clip("cloth", E + EW(8.05), .6, .35)                    # down on his knees
clip("baby_coo", E + EW(9.7), 1.4, .22)

# background hush under the big hits
g = np.ones(N)
for t0, hush, back, fl in HITS:
    k = np.ones(N); m = (ts >= t0 - hush - .12) & (ts < t0 - hush); u = (ts[m] - t0 + hush + .12) / .12; k[m] = 1 - (1 - fl) * u * u * (3 - 2 * u)
    k[(ts >= t0 - hush) & (ts < t0 + .25)] = fl; m = (ts >= t0 + .25) & (ts < t0 + .25 + back); u = (ts[m] - t0 - .25) / back; k[m] = fl + (1 - fl) * u * u * (3 - 2 * u); g = np.minimum(g, k)
sfx = BG * g[:, None] + HERO + low(MUF, 420) * 1.4 + ring

# ---------------- music: one song, not edited before the shell. video 0 = song 26.39 so the drop (song 39.36) hits the lock-in
SONG = LIB + "music/electrosouls_hardx.mp3"; has = "nomusic" not in sys.argv; mus = np.zeros((N, 2))
if has:
    a = read_any(SONG, 0, 80); P = lambda t: int(round(t * SR))
    def lay(v0, s0, v1, fi, fo):
        L = P(v1 - v0); y = a[P(s0):P(s0) + L].copy(); e = np.ones(L)
        if fi: e[:P(fi)] = np.sin(np.linspace(0, np.pi / 2, P(fi)))
        if fo: e[-P(fo):] = np.cos(np.linspace(0, np.pi / 2, P(fo)))
        mus[P(v0):P(v0) + L] += (y * e[:, None])[:max(0, N - P(v0))]
    S0 = 30.10 - FL0                                    # v3: the soft 'ehh' (song 30.10) opens exactly on her flashback
    lay(0, S0, O_LOCK + .03, .05, .06); lay(O_LOCK - .03, 39.36 - .03, SHELL + .03, .06, .04)   # the drop on the lock-in; cut dead on the shot
    # the hospital: the soft part again (song 30.10), one bar repeated so it ends before the next drop
    # no music after the white flash (owner v2)
    full = env(N, [(0, .8), (2.4, .8), (3.2, .45), (FL0 - .3, .40), (FL0 + .3, 1.0), (FL1 - .2, .95), (FL1 + .2, .42), (O_LOCK - .02, .36), (O_LOCK, 1.3), (SHELL, 1.25), (SHELL + .01, 0), (TOTAL, 0)])
    dull = env(N, [(0, .0), (2.4, .0), (3.2, .35), (FL0 - .3, .65), (FL0 + .3, 0), (FL1 - .2, 0), (FL1 + .2, .6), (O_LOCK - .02, .6), (O_LOCK, 0), (TOTAL, 0)])
    mus = mus * (full - dull * full * .9) + low(mus, 450) * full * dull
    mus *= (1 - .45 * (1 - g))[:, None]
mix = (mus * .47 + sfx * .95) * (.54 if has else .60)
pk = np.abs(mix).max(); aa = np.abs(mix); o = aa > .66; mix[o] = np.sign(mix[o]) * (.66 + .18 * np.tanh((aa[o] - .66) / .18))
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("peak before limit %.2f, limited %.3f%%" % (pk, 100 * o.mean()))
print("loudness per second:", " ".join("%d" % (20 * np.log10(np.sqrt((mix[s * SR:(s + 1) * SR] ** 2).mean()) + 1e-5)) for s in range(int(TOTAL))))
