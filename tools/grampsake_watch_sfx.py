"""Grampsake Short #1 sound design v3: built from REAL CC0 recordings (BigSoundBank, audio/LICENSES.md).
No music: the owner adds ELECTROSOULS in YouTube's Shorts editor from 0:05.7.
The tick is the motif: silent while the watch is stopped, close in the silent beat, back after the kid winds it.
Single ticks / ratchet clicks / footsteps are cut out of the recordings and re-timed to the picture.
Usage: python -I tools/grampsake_watch_sfx.py  ->  public/grampsake/watch/sfx.wav (stereo 48 kHz)."""
import subprocess, wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve, find_peaks, resample_poly

ROOT = Path(__file__).resolve().parents[1]
LIB = ROOT / "audio" / "library" / "cc0" / "bigsoundbank"
SR = 48000
rng = np.random.default_rng(1944)
HB = 0.9375
UNITS = [3, 2, 3, 2, 3, 4, 3, 3, 3, 3, 5, 2, 6, 4, 4, 3, 3, 4]
ST = [sum(UNITS[:i]) * HB for i in range(len(UNITS))] + [sum(UNITS) * HB]
END = ST[-1]
N = int(END * SR) + 2 * SR
F = 60  # video fps (for frame-timed events)

def load(name):
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(LIB / name), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.int16).astype(np.float64) / 32768.0
def filt(x, lo=None, hi=None, order=4):
    if lo and hi: sos = butter(order, [lo, hi], "bandpass", fs=SR, output="sos")
    elif lo: sos = butter(order, lo, "highpass", fs=SR, output="sos")
    else: sos = butter(order, hi, "lowpass", fs=SR, output="sos")
    return sosfilt(sos, x)
def norm(x, p=1.0): m = np.abs(x).max(); return x / m * p if m > 0 else x
def fade(x, a=0.05, b=0.2):
    x = x.copy(); na, nb = int(a * SR), int(b * SR)
    if na: x[:na] *= np.linspace(0, 1, na) ** 2
    if nb: x[-nb:] *= np.linspace(1, 0, nb) ** 2
    return x
def seg(x, a, d): return x[int(a * SR): int((a + d) * SR)]
def pitch(x, k): return resample_poly(x, 100, int(round(100 * k)))  # k > 1 = higher + shorter
def verb(x, sec=1.5, wet=0.3, lo=150, hi=5000):  # diffuse space (outdoor / room)
    n = int(sec * SR); ir = filt(rng.standard_normal(n), lo, hi) * np.exp(-np.linspace(0, 6, n))
    y = fftconvolve(x, ir)[: len(x) + n // 2]; z = np.zeros(len(y)); z[: len(x)] = x * (1 - wet)
    return z + norm(y, np.abs(x).max() * 0.8) * wet
def grains(x, thr=0.3, dist=0.1, pre=0.012, dur=0.14, smooth=0.004):  # cut single events out of a recording
    e = np.convolve(np.abs(x), np.ones(int(smooth * SR)) / int(smooth * SR), "same")
    p, _ = find_peaks(e, height=e.max() * thr, distance=int(dist * SR))
    return [fade(seg(x, max(0, q / SR - pre), dur), 0.002, dur * 0.5) for q in p if q / SR > pre and q / SR + dur < len(x) / SR]

L = np.zeros(N); R = np.zeros(N)
def put(x, t, g=1.0, pan=0.0):
    p = int(t * SR); x = x[: max(0, N - p)]
    if p >= N or len(x) == 0: return
    a = np.cos((pan + 1) * np.pi / 4); b = np.sin((pan + 1) * np.pi / 4)
    L[p: p + len(x)] += x * g * a * 1.414; R[p: p + len(x)] += x * g * b * 1.414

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
def bed(rec, a, d, fi=0.4, fo=0.6, hp=None): x = seg(rec, a, d); x = filt(x, hp, None, 2) if hp else x; return fade(norm(x), fi, fo)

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

st = np.stack([L, R], 1)[: int(END * SR)]
st = st / max(1e-9, np.abs(st).max()) * 0.89
raw = ROOT / ".cache" / "tmp" / "gs-watch-sfx-raw.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(raw), "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st * 32767).astype(np.int16).tobytes())
out = ROOT / "public" / "grampsake" / "watch" / "sfx.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", "volume=8dB,alimiter=limit=0.85:attack=3:release=120:level=disabled,volume=-1.5dB", "-ar", "48000", "-ac", "2", str(out)], check=True)
print("ok", out, f"{END:.2f}s")
