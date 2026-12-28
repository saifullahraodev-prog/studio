"""Grampsake Short #5 "The Harmonica" full sound track: the owner's song PULSE (YouTube Audio Library) 0:00-0:53.64
baked in, a code-built reed harmonica (owner OK 2026-12-28: no CC0 harmonica exists on BigSoundBank) for the
three-note call, real CC0 recordings for war, wind, steps, doors (tools/grampsake_sfx.py, audio/LICENSES.md).
Event times follow engine/grampsake/harmonica.tsx (shot starts from harmonica-beat.ts).
Usage: python -I tools/grampsake_harmonica_sfx.py  ->  public/grampsake/harmonica/mix.wav  (-14 LUFS)"""
import re, subprocess, sys, wave
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
from grampsake_sfx import _bus
import numpy as np

BEAT = 60 / 145; HB = 2 * BEAT; LEAD = 0.054
UNITS = [2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 4, 4, 6, 3, 2, 4.75]
D = [u * HB + (LEAD if i == 0 else 0) for i, u in enumerate(UNITS)]
ST = [sum(D[:i]) for i in range(len(D))]
END = sum(D)
at = lambda i, u: ST[i] + u * D[i]
snap = lambda t: LEAD + round((t - LEAD) / (BEAT / 2)) * (BEAT / 2)   # onto the song's half-beat grid
start(END)

# ---------------- the harmonica (reed synth in E: the song sits on E) ----------------
F = {"B4": 493.88, "E5": 659.26, "G#5": 830.61, "B5": 987.77, "E4": 329.63, "B3": 246.94}
def reed(f, d, vib=0.004, trem=0.0):
    n = int(d * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(f * (1 + vib * np.sin(2 * np.pi * 5.2 * t) * np.clip(t / 0.25, 0, 1))) / SR
    x = sum((1 / k ** 0.85) * (0.75 if k % 2 == 0 else 1.0) * np.sin(k * ph + 0.3 * k) for k in range(1, 14) if k * f < 12000)
    x += 0.18 * np.sin(ph * 2 / 3)                                  # the neighbouring hole a fifth below, faint
    x = np.tanh(1.6 * x) + 0.05 * filt(rng.standard_normal(n), 1200, 5000)  # reed bite + breath
    env = np.minimum(1, t / 0.035) * np.minimum(1, (d - t) / 0.08).clip(0) * (1 - trem * (0.5 + 0.5 * np.sin(2 * np.pi * 5.5 * t)))
    return filt(x * env, 180, 7000)
def call(t0, g=0.5, pan=0.0, far=False, notes=("B4", "E5", "B4"), lens=(0.5, 0.5, 1.6), oct_=1.0):
    t = snap(t0); post = t0 > 19.9
    if post: g *= 1.6                                                            # over the drop: keep the call on top
    for nm, L in zip(notes, lens):
        x = reed(F[nm] * oct_, L * BEAT, trem=0.25 if L > 1 else 0.0)
        x = verb(filt(x, 200, 2400), 2.2, 0.55) if far else verb(x, 1.0, 0.22)
        put(norm(x), t, g * (0.45 if far else 1.0), pan); duck(t, t + L * BEAT + 0.15, -11 if post else -7); t += L * BEAT
    return t
DUCK = []
def duck(a, b, db=-7): DUCK.append((a, b, db))

# ---------------- sources ----------------
boomF = load("explosion-far-away_s1023.ogg"); boom2 = load("explosion-2_s1808.ogg"); wind = load("forest-wind-trees_s0904.ogg")
fire = load("fire-foley-loop_s3322.flac"); snow = load("steps-in-snow-3_s3363.ogg"); stairs = load("step-wooden-staircase-1_s3212.ogg")
paper = load("paper-handling_s0785.ogg"); clock = load("clock-tic-tac-2_s2655.ogg"); dbell = norm(load("doorbell-6_s2365.ogg"))
door = load("apartment-door-opening-2_s1703.ogg"); box = load("metal-box-lid_s0053.ogg")
BOOMS = [norm(g) for g in grains(boomF, 0.35, 1.0, 0.03, 2.2, 0.02)] or [norm(boomF[: int(3 * SR)])]
SNOW = [norm(g) for g in grains(snow, 0.3, 0.3, 0.01, 0.35, 0.01)]
STAIR = [norm(g) for g in grains(stairs, 0.3, 0.25, 0.01, 0.3, 0.01)]
PAPER = [norm(g) for g in grains(paper, 0.3, 0.25, 0.02, 0.4, 0.01)]
def rustle(t, g=0.3, k=0, d=0.35, pan=0.0): put(fade(PAPER[k % len(PAPER)][: int(d * SR)], 0.005, d * 0.5), t, g, pan)

# distant shelling, timed to the visible bursts (harmonica-sets.tsx Shelling: burst i flashes when (t + 37 i + 11) / P wraps, P = 70 + 19 i)
def shelling(i_shot, g=0.16, n=5, toff=0, x0=-100, x1=1180, near=False):
    d = D[i_shot] * 60
    for b in (0, 2, 4) if n == 5 else range(n):
        P = 70 + 19 * b; m = np.ceil((0 + b * 37 + 11 + toff) / P)
        while True:
            tf = m * P - b * 37 - 11 - toff
            if tf >= d: break
            if tf >= 0:
                x = x0 + ((b * 0.618 + 0.13) % 1) * (x1 - x0); pan = float(np.clip((x - 540) / 700, -0.9, 0.9))
                s = BOOMS[(b + int(m)) % len(BOOMS)]
                put(filt(s, 30, 2600 if near else 900), ST[i_shot] + tf / 60 + 0.05, g * (2.2 if near else 1.0), pan)
            m += 1
NIGHT = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13]
for i in NIGHT: shelling(i, 0.14 if i != 7 else 0.09)
shelling(12, 0.3, n=3, toff=30, x0=380, x1=720, near=True)                   # 13: ATTACK AT DAWN: the shells come closer
put(filt(boom2, 30, 3000), at(12, 0.05), 0.35, 0.2)

# ---------------- beds ----------------
put(bed(clock, 4, ST[2] + 0.3, 0.3, 0.3), 0, 0.07, 0.3)                       # 1-2 today: the living-room clock
put(bed(filt(wind, 150, 5000), 5, ST[17] - ST[2], 0.4, 0.8), ST[2], 0.10)     # 3-17 the front: wind
put(bed(filt(wind, 150, 7000), 40, D[7] + 0.3, 0.1, 0.2), ST[7], 0.16, 0.3)   # 8 the storm, louder
put(bed(filt(fire, 100, 5000), 10, D[12] + 0.2, 0.1, 0.2), ST[12], 0.16)      # 13 fire behind the orders
put(bed(filt(fire, 100, 3000), 30, D[5] + 0.1, 0.1, 0.1), ST[5], 0.05, -0.4)  # 6 Emil's candle (a small flame)
put(bed(filt(wind, 150, 4000), 70, ST[19] - ST[17], 0.3, 0.6), ST[17], 0.06)  # 18-19 the quiet field
put(bed(clock, 20, END - ST[25], 0.4, 0.8), ST[25], 0.06, 0.3)                # 26-31 today again

# ---------------- the harmonica calls ----------------
call(at(2, 0.5), 0.5, -0.15)                                                  # 3: Tom plays three notes
call(at(4, 0.05), 0.5, 0.35, far=True)                                        # 5: ...and THEIR trench answers
call(at(5, 0.2), 0.42, 0.15)                                                  # 6: Emil, close
for k in range(3): call(at(6, k / 3), 0.32, -0.1, notes=("B4", "E5"), lens=(0.5, 0.5))   # 7: 2 . 3 . 7
call(at(7, 0.0), 0.45, -0.2); call(at(7, 0.38), 0.5, 0.4, far=True)           # 8: through the storm
call(at(8, 0.0), 0.45, -0.2, notes=("E5", "G#5", "B5"), lens=(0.5, 0.5, 1.0)); call(at(8, 0.4), 0.5, 0.4, far=True, notes=("E5", "G#5", "B5"), lens=(0.5, 0.5, 1.0))  # 9: a carol
call(at(10, 0.5), 0.3, 0.1, notes=("B4", "E5"), lens=(0.5, 1.0))              # 11: the new man tries it
call(at(11, 0.0), 0.45, -0.2); call(at(11, 0.4), 0.5, 0.4, far=True)          # 12: night 40
call(at(13, 0.02), 0.45, -0.1)                                                # 14: the last one... no answer
duck(at(13, 0.4), ST[14] + 0.6, -9)                                           #     the song drops back: silence
for k in range(2):                                                            # 19: TOGETHER, on the drop
    call(at(18, k * 0.5), 0.5, -0.25); call(at(18, k * 0.5), 0.42, 0.25, oct_=0.5)
call(at(22, 0.1), 0.28, -0.2, notes=("E5", "B4", "E5"), lens=(0.5, 0.5, 1.0)) # 23: their kids
call(at(23, 0.1), 0.3, 0.2, notes=("E5", "G#5", "B5"), lens=(0.5, 0.5, 1.0))  # 24: the wedding
call(at(26, 0.55), 0.5, -0.5)                                                 # 27: OLD EMIL at the door
call(at(27, 0.03), 0.5, 0.2)                                                  # 28: Grandpa answers
call(at(30, 0.05), 0.45, -0.2, lens=(0.5, 0.5, 1.2))                          # 31: the kid plays...
call(at(30, 0.45), 0.5, 0.3, lens=(0.5, 0.5, 1.6))                            #     ...and Emil answers

# ---------------- foley ----------------
rustle(at(12, 0.05), 0.4, 2, 0.4)                                             # 13: the orders unfold
for j, t in enumerate(np.arange(at(15, 0.1), at(15, 0.55), 0.36)): put(verb(filt(SNOW[j % len(SNOW)], 150, 3000), 1.5, 0.5), t, 0.10, 0.2)   # 16: Emil climbs out, far
put(fade(filt(seg(box, 0.1, 0.4), 100, 3000), 0.003, 0.2), at(16, 0.3), 0.3, -0.3)                 # 17: the rifle against the sandbags
for j, t in enumerate(np.arange(at(16, 0.36), at(16, 0.98), 0.27)): put(filt(STAIR[j % len(STAIR)], 80, 5000), t, 0.32, -0.1)       #     the ladder rungs
for j, t in enumerate(np.arange(at(17, 0.0), at(17, 0.2), 0.3)): put(filt(SNOW[(j + 3) % len(SNOW)], 100, 6000), t, 0.2, (-0.3, 0.3)[j % 2])  # 18: boots in the snow
for i in range(19, 25): rustle(ST[i] + 0.03, 0.25, 4 + i, 0.3)                                      # 20-25: photos
put(dbell, at(26, 0.0), 0.4, -0.6)                                                                  # 27: the doorbell
put(fade(norm(door), 0.0, 0.8), at(26, 0.08), 0.3, -0.6)
put(bed(filt(wind, 200, 4000), 100, D[26] * 0.7, 0.2, 0.4), at(26, 0.15), 0.06, -0.6)

# ---------------- music + mix ----------------
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ROOT / "music" / "PULSE.mp3"), "-f", "s16le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
mus = np.frombuffer(pcm, np.int16).astype(np.float64).reshape(-1, 2) / 32768.0
N = int(END * SR); mus = mus[:N]
if len(mus) < N: mus = np.vstack([mus, np.zeros((N - len(mus), 2))])
g = np.zeros(N)                                                               # duck envelope (dB)
for a, b, db in DUCK:
    ia, ib = int(a * SR), int(b * SR); g[max(0, ia): ib] = np.minimum(g[max(0, ia): ib], db)
k = int(0.12 * SR); g = np.convolve(g, np.ones(k) / k, "same")
mus *= (10 ** (g / 20))[:, None]
mus[-int(0.25 * SR):] *= np.linspace(1, 0, int(0.25 * SR))[:, None]
sfx = np.stack([_bus["L"], _bus["R"]], 1)[:N]
mix = 0.32 * mus + 0.55 * sfx / max(1e-9, np.abs(sfx).max())
raw = ROOT / ".cache" / "tmp" / "gs-harm-raw.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
mix = mix / max(1e-9, np.abs(mix).max()) * 0.89
with wave.open(str(raw), "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
m = subprocess.run(["ffmpeg", "-v", "info", "-nostats", "-i", str(raw), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1])
out = ROOT / "public" / "grampsake" / "harmonica" / "mix.wav"; out.parent.mkdir(parents=True, exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", f"volume={-14 - I:.2f}dB,alimiter=limit=0.84:attack=3:release=120:level=disabled", "-ar", "48000", "-ac", "2", str(out)], check=True)
print("ok", out, f"{END:.2f}s, raw {I} LUFS")
