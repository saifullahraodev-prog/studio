"""Day 7 (GLOVES) sound design (owner 2026-12-17). Minimal mix (owner rule): music + punches + one body fall per knockdown
+ a quiet crowd bed + the heartbeat on the load + rain in the rain shot.

Music = ELECTROSOULS (owner's file). The fight was choreographed on its 128 BPM grid (beats at 30.454 + k*0.46875 s,
drop 39.36). Owner's call for the flashback: the soft "ehhh" part A (song 30.1 -> 39.25, just before the drop),
looped once, and the music PAUSES while Mom cries (the empty-chair shot is silent). The fight track comes back on "6"
at song 32.53 so the drop lands exactly when the rival walks back in (as in the approved comeback test).
Every volume change eases in and out.

Timeline (frames at 60 fps): Scene 1 = 965 (exchange 0-360 = ExchangeTest 90-450, knockdown 360-815, wash 815-965),
Scene 2 = 1572 (shots 396 / 456 / 276 / 444), Scene 3 = 1513 (close-up 0-228, comeback = ComebackTest frame + 185).
Cue frames come from the engine (day07-fight EXCHANGE, KO_SFX, CB_SFX).
Usage: python -I audio/quiet_day07_mix.py <out.wav>
"""
import os
import sys
import wave
import subprocess
import numpy as np

SR = 48000
LIB = "D:/shorts/_SoundLibrary"
SONG = LIB + "/music/electrosouls_hardx.mp3"
F = 60.0
S1, S2, S3 = 965, 1572, 1513
G2, G3 = S1, S1 + S2                              # scene starts (frames)
TOTAL = (S1 + S2 + S3) / F
N = int(round(TOTAL * SR)) + SR


def read_any(path, ss=None, t=None):
    cmd = ["ffmpeg", "-loglevel", "error"]
    if ss is not None: cmd += ["-ss", str(ss)]
    if t is not None: cmd += ["-t", str(t)]
    cmd += ["-i", path, "-ac", "2", "-ar", str(SR), "-f", "s16le", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float64).reshape(-1, 2) / 32768


_c = {}
def snd(name):
    if name not in _c: _c[name] = read_any(os.path.join(LIB, name + ".wav"))
    return _c[name]


def env(n, pts):
    """piecewise smooth envelope over n samples; pts = [(sec, gain), ...] (smoothstep between points)"""
    t = np.arange(n) / SR
    g = np.full(n, float(pts[0][1]))           # float: an int start (0) used to round every fade to 0/1
    for (t0, a), (t1, b) in zip(pts, pts[1:]):
        m = (t >= t0) & (t < t1)
        u = (t[m] - t0) / max(1e-9, t1 - t0)
        g[m] = a + (b - a) * (u * u * (3 - 2 * u))
        g[t >= t1] = b
    return g


def lowpass(x, fc):
    a = 1 - np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x); s = np.zeros(2)
    for i in range(len(x)):
        s += a * (x[i] - s); y[i] = s
    return y


def put(buf, x, t, gain=1.0):
    i = int(round(t * SR))
    if i >= len(buf): return
    x = x[: len(buf) - i]
    buf[i:i + len(x)] += x * gain


mus = np.zeros((N, 2))
sfx = np.zeros((N, 2))

# ---------------- music ----------------
# Owner v5 (song time): the song plays from its 0:14 at video 0 (14.14, the same beat phase the fight was built on, so
# every punch still lands on a beat). Its soft part (0:30) arrives by itself as the flashback starts (video 16.1); it
# plays on for 24 s to song 0:38 and fades out. It picks up again from song 0:38 when the boy says "I'll win it for
# you, Dad." (bubble at video 37.58), straight on to the end. The resume point is nudged to 38.14 so the comeback punches
# stay on its beats. Every volume change eases.
SONG0 = 14.141
t_end1 = 38.0 - SONG0                              # = video 23.86, song 0:38
m1 = read_any(SONG, SONG0, t_end1 + 1.0)
put(mus, m1 * env(len(m1), [(0, 0), (0.25, 1), (20.6, 1), (t_end1 + 0.3, 0)])[:, None], 0)

t3 = G3 / F
end3 = S3 / F
t_room = (G2 + 396 + 456 + 276) / F               # the empty-chair shot starts (34.88)
t_line = t_room + 2.7                              # the boy's bubble
S_RES = 38.335                                     # owner v7: back in at video 42.0 (the ring), beat-matched
t_back = 42.0
m2 = read_any(SONG, S_RES, TOTAL - t_back + 1.0)
CBt = lambda f: t3 + (228 + f - 43) / F - t_back   # comeback frame -> seconds into this piece
load0, rel = CBt(535), CBt(655)
end2 = TOTAL - t_back
put(mus, m2 * env(len(m2), [(0, 0), (1.6, 0.95), (load0, 0.95), (load0 + 0.5, 0.55), (rel, 0.55), (rel + 0.05, 1.0),
                            (end2 - 3.0, 1.0), (end2 - 0.2, 0)])[:, None], t_back)

# the gap without music (video 23.9 -> 37.6): the yard at dusk (faint birds) through the trade, the rain shot's rain
# (below), then the empty room: the clock and Mom's soft crying (crying continues under the line)
yd = snd("birds_day")[: int((t_room - 22.6 - 2.6) * SR)]
put(sfx, yd * env(len(yd), [(0, 0), (1.5, 0.18), (len(yd) / SR - 1.0, 0.18), (len(yd) / SR, 0)])[:, None], 22.6)
cry = snd("crying_soft")
put(sfx, cry * env(len(cry), [(0, 0), (0.6, 1), (len(cry) / SR - 1.2, 1), (len(cry) / SR, 0)])[:, None], t_room + 0.3, 0.55)
clk = np.tile(snd("clock_tick"), (3, 1))[: int((t3 - t_room + 0.4) * SR)]
put(sfx, clk * env(len(clk), [(0, 0), (1.0, 0.16), (2.6, 0.16), (4.0, 0.06), (len(clk) / SR - 0.6, 0.06), (len(clk) / SR, 0)])[:, None], t_room)

# ---------------- sound effects ----------------
P1, P2 = snd("punch_hit"), snd("punch_hit2")
def punch(t, power=1.0, blocked=False):
    if blocked: put(sfx, lowpass(P2, 1800), t, 0.30)
    else: put(sfx, P1 if power >= 1 else P2, t, 1.4 * (0.30 + 0.22 * min(1.6, power)))

# Scene 1 / exchange (ExchangeTest frames 90..450 -> scene frames -90)
import json
T = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".cache", "d7", "times.json")))
for fr, who, kind, res, pw in T["ex"]:
    if 90 <= fr < 450 and res in ("land", "block"):
        punch((fr - 90) / F, pw, res == "block")
# knockdown (KnockdownTest frames + 360): hero jab blocked, rival jab blocked, the uppercut, the fall
KO = lambda f: (360 + f) / F
punch(KO(6), 0.6, True); punch(KO(28), 0.6, True)
punch(KO(97), 1.6); put(sfx, snd("boom_soft"), KO(97), 0.45)
put(sfx, snd("body_fall"), KO(232), 0.75)
# the crowd: a low murmur bed under both ring scenes; a roar at the knockdown and at the knockout
mur = snd("crowd_murmur")
bed1 = np.tile(mur, (2, 1))[: int(13.8 * SR)]
put(sfx, bed1 * env(len(bed1), [(0, 0), (0.5, 0.08), (12.6, 0.08), (13.8, 0)])[:, None], 0)
cheer = snd("crowd_cheer")
put(sfx, cheer * env(len(cheer), [(0, 0), (0.15, 1), (3.5, 1), (4.3, 0)])[:, None], KO(110), 0.17)

# Scene 2: rain in the rain shot only
rain = snd("rain_light")
t_rain = (G2 + 396 + 456) / F
rn = rain[: int((276 / F + 0.6) * SR)]
put(sfx, rn * env(len(rn), [(0, 0), (0.4, 0.5), (276 / F - 0.3, 0.5), (276 / F + 0.6, 0)])[:, None], t_rain - 0.2)

# Scene 3: comeback (ComebackTest frame f -> scene-3 frame 228 + f - 43)
C = lambda f: t3 + (228 + f - 43) / F
bed3 = np.tile(mur, (3, 1))[: int(end3 * SR)]
put(sfx, bed3 * env(len(bed3), [(0, 0), (1.0, 0.08), (end3 - 2.5, 0.08), (end3, 0)])[:, None], t3)
cb = T["cb"]
punch(C(cb["RIVAL_LAND"]), 0.95)
for fr, kind, pw in cb["COMBO"]:
    punch(C(fr), pw)
hb = snd("heartbeat")
hbl = hb[: int(((655 - 535) / F + 0.6) * SR)]
put(sfx, hbl * env(len(hbl), [(0, 0), (0.3, 0.6), ((655 - 535) / F, 0.6), ((655 - 535) / F + 0.5, 0)])[:, None], C(535))
put(sfx, snd("whoosh_soft"), C(655) - 0.08, 0.5)
punch(C(664), 1.6); put(sfx, snd("boom_soft"), C(664), 0.6)
put(sfx, snd("body_fall"), C(816), 0.8)
cl = snd("crowd_cheer_long")
put(sfx, cl * env(len(cl), [(0, 0), (0.3, 1), (len(cl) / SR - 1.5, 1), (len(cl) / SR, 0)])[:, None], C(700), 0.9)

# ---- owner v8 (on the owner's own music track): fill the quiet stretch naturally, add small retention cues ----
G2s = G2 / F
# into the white "12 YEARS AGO" card: a soft reverse swell, then a low hit as the card lands
sw = snd("swell_reverse"); put(sfx, sw, 13.75 - len(sw) / SR, 0.22)
put(sfx, snd("sub_drop"), 13.75, 0.30)
# shot 05, the yard: the boy's cloth-wrapped jabs (tiny), the old bike ticking as Dad pushes it in
for tj in [0.3, 0.75, 1.0, 1.45, 1.9, 2.15]:
    put(sfx, lowpass(P2, 900), G2s + tj + 0.12, 0.07)
bk = snd("bike_ride"); put(sfx, bk * env(len(bk), [(0, 0), (0.3, 1), (len(bk) / SR - 0.6, 1), (len(bk) / SR, 0)])[:, None], G2s + 0.6, 0.16)
# shot 06, the trade: the bike walked away, Dad's steps back, the box set down, the lid, the gloves laced
s6 = G2s + 6.6
put(sfx, bk * env(len(bk), [(0, 0), (0.2, 1), (1.4, 0.4), (2.0, 0)])[:, None], s6 + 0.1, 0.14)
fs = snd("footsteps_indoor")[: int(1.3 * SR)]
put(sfx, lowpass(fs, 2500) * env(len(fs), [(0, 0), (0.2, 1), (1.0, 1), (1.3, 0)])[:, None], s6 + 2.35, 0.18)
put(sfx, snd("box_drop"), s6 + 3.95, 0.30)
put(sfx, snd("box_lift"), s6 + 4.15, 0.22)
cl6 = snd("cloth")[: int(1.6 * SR)]
put(sfx, cl6 * env(len(cl6), [(0, 0), (0.2, 1), (1.2, 1), (1.6, 0)])[:, None], s6 + 4.35, 0.18)
# shot 07, the rain walk: wet steps and a far, gentle thunder
s7 = G2s + 14.2
fw = snd("footsteps_wet")[: int(4.6 * SR)]
put(sfx, fw * env(len(fw), [(0, 0), (0.3, 1), (4.0, 1), (4.6, 0)])[:, None], s7, 0.20)
th = snd("thunder_far")[: int(6.0 * SR)]
put(sfx, th * env(len(th), [(0, 0), (0.3, 1), (4.5, 1), (6.0, 0)])[:, None], s7 + 0.4, 0.30)
# shot 08, the empty chair: the boy's soft steps to the doorway (the crying + clock are above)
s8 = G2s + 18.8
fb = snd("footsteps_indoor")[int(2.0 * SR): int(3.6 * SR)]
put(sfx, lowpass(fb, 2200) * env(len(fb), [(0, 0), (0.2, 1), (1.2, 1), (1.6, 0)])[:, None], s8 + 0.9, 0.14)
# scene 3 opening close-up ("6", Dad's line): the ring far away, a slow heartbeat; the crowd lifts as he stands
mf = lowpass(np.tile(snd("crowd_murmur"), (1, 1))[: int(4.0 * SR)], 500)
put(sfx, mf * env(len(mf), [(0, 0), (0.6, 0.30), (3.4, 0.30), (4.0, 0)])[:, None], t3)
hb0 = snd("heartbeat")[: int(3.6 * SR)]
put(sfx, hb0 * env(len(hb0), [(0, 0), (0.4, 0.25), (3.0, 0.25), (3.6, 0)])[:, None], t3)
cu = snd("crowd_cheer"); put(sfx, cu * env(len(cu), [(0, 0), (0.4, 1), (3.2, 1), (4.3, 0)])[:, None], 45.3, 0.40)

# ---------------- out ----------------
mix = mus * 0.62 + sfx
if len(sys.argv) > 2:                               # owner's own music track: keep it as is, lay the sound effects on it
    base = read_any(sys.argv[2])
    ref = read_any(SONG, 14.141, 15.0) * 0.62                     # what the effects were balanced against
    rb = np.sqrt(np.mean(base[: 15 * SR] ** 2)); rr = np.sqrt(np.mean(ref ** 2))
    k = 1.0; print("music level ratio", round(rb / rr, 3), "effects gain", k)
    # the no-music stretch (yard after the fade, the trade, the rain): the quiet sounds carry the picture, so lift them
    sfx *= env(len(sfx), [(0, 1), (23.0, 1), (24.4, 1.6), (34.4, 1.6), (35.0, 1)])[:, None]
    bb = np.zeros_like(sfx); bb[: min(len(base), len(bb))] = base[: len(bb)]
    mix = bb + sfx * k
mix = mix[: int(round(TOTAL * SR))]
pk = np.max(np.abs(mix))
th0 = 0.85                                          # soft limiter on peaks only: the music level is untouched
a_ = np.abs(mix); over = a_ > th0
mix[over] = np.sign(mix[over]) * (th0 + (1 - th0) * np.tanh((a_[over] - th0) / (1 - th0)))
mix *= 0.93
out = sys.argv[1]
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print("wrote", out, round(TOTAL, 2), "s, peak before limit", round(pk, 3))
