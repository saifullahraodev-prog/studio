"""Day 7 (GLOVES) v2 sound (owner 2026-12-18): the flashback is now ONE grave scene in the rain, and the music is never
stopped: ELECTROSOULS plays once, straight through, from its 0:14. Effects: punches, falls, a crowd kept under the
music and the punches, the white flash, rain + thunder + his sob at the grave, heartbeat on the load, the KO.
Usage: python -I audio/quiet_day07v2_mix.py <out.wav>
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


SONG = LIB + "/music/electrosouls_hardx.mp3"
F = 60.0
S1, SG, S3 = 965, 363, 1513                       # scene 1 (fight + knockdown + white flash), the grave, scene 3
G3 = S1 + SG
TOTAL = (S1 + SG + S3) / F
N = int(round(TOTAL * SR)) + SR
mus = np.zeros((N, 2)); sfx = np.zeros((N, 2))
t3 = G3 / F; end3 = S3 / F

# ---------------- music: ONE pass, never stopped (owner v2) ----------------
# video 0 = song 0:14.141 (the beat phase the fight is built on). The soft part (0:30) opens the grave scene by itself;
# the drop (0:39.36) lands at video 25.22 = the ring close-up as his eyes open; it runs on through the comeback and
# fades out over the last seconds of the glove-to-the-sky ending.
m = read_any(SONG, 14.141, TOTAL + 0.5)
put(mus, m * env(len(m), [(0, 0), (0.25, 1), (TOTAL - 3.0, 1), (TOTAL - 0.2, 0)])[:, None], 0)

# ---------------- scene 1: the fight ----------------
P1, P2 = snd("punch_hit"), snd("punch_hit2")
def punch(t, power=1.0, blocked=False):
    if blocked: put(sfx, lowpass(P2, 1800), t, 0.30)
    else: put(sfx, P1 if power >= 1 else P2, t, 1.4 * (0.30 + 0.22 * min(1.6, power)))
import json
T = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".cache", "d7", "times.json")))
for fr, who, kind, res, pw in T["ex"]:
    if 90 <= fr < 450 and res in ("land", "block"):
        punch((fr - 90) / F, pw, res == "block")
KO = lambda f: (360 + f) / F
punch(KO(6), 0.6, True); punch(KO(28), 0.6, True)
punch(KO(97), 1.6); put(sfx, snd("boom_soft"), KO(97), 0.45)
put(sfx, snd("body_fall"), KO(232), 0.75)
mur = snd("crowd_murmur")
bed1 = np.tile(mur, (2, 1))[: int(13.8 * SR)]
put(sfx, bed1 * env(len(bed1), [(0, 0), (0.5, 0.08), (12.6, 0.08), (13.8, 0)])[:, None], 0)
cheer = snd("crowd_cheer")
put(sfx, cheer * env(len(cheer), [(0, 0), (0.15, 1), (3.5, 1), (4.3, 0)])[:, None], KO(110), 0.17)
sw = snd("swell_reverse"); put(sfx, sw, 13.75 - len(sw) / SR, 0.22)
put(sfx, snd("sub_drop"), 13.75, 0.30)

# ---------------- the grave (video 16.08 -> 22.13): heavy rain, far thunder, his soft sob ----------------
tg = S1 / F
rh = snd("rain_heavy")[: int(7.4 * SR)]
put(sfx, rh * env(len(rh), [(0, 0), (1.0, 0.45), (6.2, 0.45), (7.4, 0)])[:, None], tg - 0.6)
th = snd("thunder_far")[: int(6.5 * SR)]
put(sfx, th * env(len(th), [(0, 0), (0.3, 1), (5.0, 1), (6.5, 0)])[:, None], tg + 0.3, 0.35)
sob = snd("teen_sob"); put(sfx, lowpass(sob, 5000) * env(len(sob), [(0, 0), (0.1, 1), (1.6, 1), (2.0, 0)])[:, None], tg + 0.8, 0.30)
put(sfx, lowpass(sob, 5000) * env(len(sob), [(0, 0), (0.1, 1), (1.2, 1), (1.6, 0)])[:, None], tg + 3.9, 0.20)

# ---------------- scene 3: the ring ----------------
C = lambda f: t3 + (228 + f - 43) / F               # ComebackTest frame -> video seconds
mf = lowpass(mur[: int(3.6 * SR)], 500)
put(sfx, mf * env(len(mf), [(0, 0), (0.6, 0.30), (2.8, 0.30), (3.4, 0)])[:, None], t3)
hb0 = snd("heartbeat")[: int(3.3 * SR)]
put(sfx, hb0 * env(len(hb0), [(0, 0), (0.4, 0.25), (2.7, 0.25), (3.3, 0)])[:, None], t3)
put(sfx, cheer * env(len(cheer), [(0, 0), (0.4, 1), (3.2, 1), (4.3, 0)])[:, None], t3 + 3.0, 0.40)
bed3 = np.tile(mur, (3, 1))[: int(end3 * SR)]
put(sfx, bed3 * env(len(bed3), [(0, 0), (3.0, 0), (4.0, 0.08), (end3 - 2.5, 0.08), (end3, 0)])[:, None], t3)
cb = T["cb"]
punch(C(cb["RIVAL_LAND"]), 0.95)
for fr, kind, pw in cb["COMBO"]:
    punch(C(fr), pw)
hb = snd("heartbeat")
L = (655 - 535) / F
hbl = hb[: int((L + 0.6) * SR)]
put(sfx, hbl * env(len(hbl), [(0, 0), (0.3, 0.6), (L, 0.6), (L + 0.5, 0)])[:, None], C(535))
put(sfx, snd("whoosh_soft"), C(655) - 0.08, 0.5)
punch(C(664), 1.6); put(sfx, snd("boom_soft"), C(664), 0.6)
put(sfx, snd("body_fall"), C(816), 0.8)
cl = snd("crowd_cheer_long")
put(sfx, cl * env(len(cl), [(0, 0), (0.3, 1), (len(cl) / SR - 1.5, 1), (len(cl) / SR, 0)])[:, None], C(700), 0.9)

# ---------------- out ----------------
mix = (mus * 0.62 + sfx)[: int(round(TOTAL * SR))] * 0.44     # whole-mix level to about -14 LUFS (balance unchanged)
pk = np.max(np.abs(mix))
th0 = 0.85; a_ = np.abs(mix); over = a_ > th0
mix[over] = np.sign(mix[over]) * (th0 + (1 - th0) * np.tanh((a_[over] - th0) / (1 - th0)))
mix *= 0.93
out = sys.argv[1]
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print("wrote", out, round(TOTAL, 2), "s, peak before limit", round(pk, 3))
