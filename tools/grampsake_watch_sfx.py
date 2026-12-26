"""Grampsake Short #1 sound design v2: natural, physically modelled sounds (no cartoon swooshes / pops / risers).
No music: the owner adds ELECTROSOULS in YouTube's Shorts editor from 0:05.7.
The tick is the motif: silent while the watch is stopped, close and loud in the silent beat, back after the kid winds it.
Usage: python -I tools/grampsake_watch_sfx.py  ->  public/grampsake/watch/sfx.wav (stereo 48 kHz, -16 LUFS)."""
import subprocess, wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

ROOT = Path(__file__).resolve().parents[1]
SR = 48000
rng = np.random.default_rng(1944)
HB = 0.9375
UNITS = [3, 2, 3, 2, 3, 4, 3, 3, 3, 3, 5, 2, 6, 4, 4, 3, 3, 4]
ST = [sum(UNITS[:i]) * HB for i in range(len(UNITS))] + [sum(UNITS) * HB]
END = ST[-1]
N = int(END * SR) + SR

def filt(x, lo=None, hi=None, order=4):
    if lo and hi: sos = butter(order, [lo, hi], "bandpass", fs=SR, output="sos")
    elif lo: sos = butter(order, lo, "highpass", fs=SR, output="sos")
    else: sos = butter(order, hi, "lowpass", fs=SR, output="sos")
    return sosfilt(sos, x)
def noise(n): return rng.standard_normal(n)
def pink(n):  # 1/f noise via FFT shaping: softer, more natural than white
    X = np.fft.rfft(noise(n)); f = np.fft.rfftfreq(n, 1 / SR); f[0] = 1
    return np.fft.irfft(X / np.sqrt(f), n)
def norm(x, p=1.0): m = np.abs(x).max(); return x / m * p if m > 0 else x
def room(x, sec=1.2, wet=0.25, lo=200, hi=6000):  # small diffuse reverb (decaying noise impulse)
    n = int(sec * SR); ir = filt(noise(n), lo, hi) * np.exp(-np.linspace(0, 7, n))
    y = fftconvolve(x, ir)[: len(x)]; return x * (1 - wet) + norm(y, np.abs(x).max()) * wet

L = np.zeros(N); R = np.zeros(N)
def put(x, t, g=1.0, pan=0.0):
    p = int(t * SR); x = x[: max(0, N - p)]
    if p >= N or len(x) == 0: return
    a = np.cos((pan + 1) * np.pi / 4); b = np.sin((pan + 1) * np.pi / 4)
    L[p: p + len(x)] += x * g * a * 1.414; R[p: p + len(x)] += x * g * b * 1.414

# --- the watch: a real lever escapement, 6 beats/s (21,600 bph); tick and tock differ slightly ---
def tick(k):
    n = int(0.03 * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for f, a, d in [(3150, 1.0, 0.0022), (4620, 0.7, 0.0016), (6980, 0.45, 0.0011), (9800, 0.25, 0.0008)]:
        f *= (1.0 if k % 2 == 0 else 1.035) * (1 + 0.004 * rng.standard_normal())
        x += a * np.sin(2 * np.pi * f * tt + rng.uniform(0, 6)) * np.exp(-tt / d)
    m = int(0.0006 * SR); x[:m] += filt(noise(m * 4), 2000, None, 2)[:m] * 0.6
    j = int(0.0045 * SR); x[j:] += 0.35 * x[: n - j]  # the second click of the same beat (escape wheel)
    return x * (0.9 + 0.2 * rng.random())
def ticks(a, b, g, pan=0.0, rate=6.0):
    k = 0; t = a
    while t < b - 0.01: put(tick(k), t + 0.0015 * rng.standard_normal(), g, pan); k += 1; t += 1 / rate
def ratchet(a, b, g):  # winding the crown: click-wheel detents, uneven like a real thumb
    t = a
    while t < b:
        n = int(0.02 * SR); tt = np.arange(n) / SR
        x = (np.sin(2 * np.pi * 5200 * tt) + 0.6 * np.sin(2 * np.pi * 8100 * tt)) * np.exp(-tt / 0.0012) + filt(noise(n), 3000, None, 2) * np.exp(-tt / 0.0006) * 0.5
        put(x, t, g * (0.8 + 0.4 * rng.random())); t += 0.055 + 0.03 * rng.random()

# --- outdoor sounds ---
def wind(sec, gust=1.0):  # low roar + airy hiss, both moved by slow random gusts
    n = int(sec * SR); tt = np.arange(n) / SR
    env = 0.55 + 0.25 * np.sin(2 * np.pi * 0.11 * tt + 1) + 0.2 * np.sin(2 * np.pi * 0.047 * tt) * gust
    lo = filt(pink(n), 60, 500); hi = norm(filt(pink(n), 900, 3500), np.abs(lo).max()) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * tt + 2)) * 0.25
    return norm((lo + hi) * env, 0.5)
def snowstep(g=1.0):  # compressed snow crunch: dense grains, band-limited
    n = int(0.16 * SR); tt = np.arange(n) / SR; x = filt(noise(n), 700, 4500) * (rng.random(n) > 0.82)
    x = filt(x, None, 6000) * np.exp(-tt / 0.05) * np.minimum(1, tt / 0.008); x += norm(filt(noise(n), 60, 250), np.abs(x).max()) * np.exp(-tt / 0.03) * 0.6
    return norm(x, g)
def distant_shot():  # gunfire 300+ m away: the crack is gone, a dull thud plus the forest's echo
    n = int(0.9 * SR); tt = np.arange(n) / SR
    x = filt(noise(n), 80, 900) * np.exp(-tt / 0.035) + 0.4 * filt(noise(n), 60, 400) * np.exp(-tt / 0.25)
    return room(norm(x), 1.6, 0.45, 100, 2500)
def burst(t, n, g, pan, gap=0.11):
    for i in range(n): put(distant_shot(), t + i * gap * (0.85 + 0.3 * rng.random()), g * (0.7 + 0.3 * rng.random()), pan)
def shell_incoming(sec=0.9):  # a real shell "tears" the air: a noise band falling slowly, not a cartoon whistle
    n = int(sec * SR); tt = np.arange(n) / SR; x = np.zeros(n); seg = int(0.03 * SR)
    for i in range(0, n - seg, seg // 2):
        f = 2400 - 1600 * (i / n); x[i: i + seg] += filt(noise(seg * 3), f * 0.7, f * 1.3, 2)[seg: 2 * seg] * np.hanning(seg)
    return norm(x * (tt / sec) ** 1.6, 0.6)
def shell_blast(sec=4.0):  # close explosion: sub thump + body + debris falling into snow + long rolling echo
    n = int(sec * SR); tt = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 - 18 * tt) * tt) * np.exp(-tt / 0.35)
    body = norm(filt(noise(n), 40, 1800)) * np.exp(-tt / 0.18) * np.minimum(1, tt / 0.002)
    roll = norm(filt(pink(n), 30, 300)) * np.exp(-tt / 1.3) * 0.5
    debris = norm(filt(noise(n), 800, 5000)) * (rng.random(n) > 0.97) * np.exp(-(tt - 0.6) ** 2 / 0.3) * 0.25
    return norm(room(sub * 1.2 + body + roll + debris, 2.5, 0.35, 40, 3000), 1.0)
def thud(g=1.0):  # two bodies landing in deep snow
    n = int(0.5 * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * 70 * tt) * np.exp(-tt / 0.06) + norm(filt(noise(n), 300, 3000)) * (rng.random(n) > 0.7) * np.exp(-tt / 0.09) * 0.6
    return norm(x, g)
def rain(sec):  # steady rain on mud + canvas: band noise bed + thousands of small drops
    n = int(sec * SR); bed = norm(filt(pink(n), 400, 7000)) * 0.5
    drops = np.zeros(n); idx = rng.integers(0, n - 400, int(sec * 900))
    d = np.exp(-np.arange(300) / 40.0) * np.sin(np.arange(300) * 0.9)
    for i in idx: drops[i: i + 300] += d * rng.uniform(0.1, 1)
    return norm(bed + norm(filt(drops, 1500, 9000)) * 0.5, 0.6)
def sea(sec):  # open sea under a ship: low wash rising and falling with the swell
    n = int(sec * SR); tt = np.arange(n) / SR; env = 0.5 + 0.5 * np.sin(2 * np.pi * 0.22 * tt - 1.5)
    return norm(norm(filt(pink(n), 80, 1500)) * (0.3 + 0.7 * env) + norm(filt(pink(n), 2000, 6000)) * env ** 3 * 0.15, 0.6)
def boots(sec, rate=1.9):  # a column of men marching on a gravel road
    n = int(sec * SR); x = np.zeros(n); t = 0.0
    while t < sec - 0.2:
        for m in range(6):
            p = int((t + 0.02 * rng.standard_normal()) * SR)
            if 0 <= p < n - 6000:
                k = int(0.12 * SR); tt = np.arange(k) / SR
                st = norm(filt(noise(k), 200, 3000)) * (rng.random(k) > 0.6) * np.exp(-tt / 0.035) + np.sin(2 * np.pi * 90 * tt) * np.exp(-tt / 0.02) * 0.5
                x[p: p + k] += st * (0.4 + 0.6 * rng.random()) * (1.0 if m == 0 else 0.35)
        t += 1 / rate
    return norm(x, 0.6)
def room_tone(sec):  # a quiet old living room at night: very faint low hum of the house
    n = int(sec * SR); return norm(filt(pink(n), 40, 400), 0.2)
def door(g=1.0):  # a wooden front door opening: latch click + soft hinge groan (low, short)
    n = int(1.0 * SR); tt = np.arange(n) / SR
    latch = np.zeros(n); k = int(0.03 * SR); latch[:k] = np.sin(2 * np.pi * 1800 * tt[:k]) * np.exp(-tt[:k] / 0.004)
    f = 180 + 40 * np.sin(2 * np.pi * 2.5 * tt); hinge = np.sin(2 * np.pi * np.cumsum(f) / SR) * norm(filt(noise(n), None, 900)) * np.exp(-(tt - 0.45) ** 2 / 0.06) * 0.6
    return norm(room(latch + hinge, 0.8, 0.3), g)
def memory_swell(sec=1.6):  # into the past: a soft airy swell (no riser)
    n = int(sec * SR); tt = np.arange(n) / SR
    x = norm(filt(pink(n), 300, 4000)) * np.sin(np.pi * np.minimum(1, tt / sec)) ** 2
    return norm(room(x, 2.0, 0.6), 0.5)

# ---------------- the timeline ----------------
put(room_tone(ST[4]), 0, 0.012); put(room_tone(END - ST[14]), ST[14], 0.012)
put(memory_swell(1.7), ST[3] + 0.15, 0.35)
w = wind(ST[12] - ST[4] + 1.0); tw = np.arange(len(w)) / SR + ST[4] - 0.3
w *= np.clip((tw - ST[4] + 0.3) / 0.8, 0, 1) * np.clip((ST[12] + 0.6 - tw) / 0.9, 0, 1) * np.where(tw > ST[9], 0.35, 1.0)
put(w, ST[4] - 0.3, 0.30)          # forest wind 1944; drops away in the silent beat so the tick carries it
ticks(ST[4], ST[6], 0.20, 0.2)                              # Eddie's watch running, close
ratchet(ST[5] + 0.3, ST[5] + 1.4, 0.18)                     # he winds it
burst(ST[5] + 2.6, 3, 0.22, -0.6)                           # far-off fire starts before the attack
burst(ST[6] + 0.15, 5, 0.45, 0.5); burst(ST[6] + 1.2, 4, 0.40, -0.4, 0.09); burst(ST[6] + 2.1, 6, 0.5, 0.3, 0.08)
for i, tt in enumerate(np.arange(ST[6] + 0.2, ST[6] + 1.25, 0.29)): put(snowstep(0.5), tt, 0.5, 0.4 - i * 0.08)  # Eddie sprinting
put(shell_incoming(1.0), ST[7] - 0.75, 0.45, 0.3)
put(shell_blast(), ST[7] + 0.16, 1.0, 0.25)
put(thud(0.8), ST[7] + 0.33, 0.7)
burst(ST[8] + 0.6, 3, 0.12, -0.7)                           # the fight moves away
ticks(ST[8], ST[12], 0.32)                                  # the promise + the silent beat: only the tick, close
ticks(ST[12], ST[13], 0.16)                                 # the years
put(rain(HB * 2 + 0.3), ST[12], 0.35)
put(boots(HB * 2 + 0.2), ST[12] + HB * 2, 0.45)
put(sea(HB * 2 + 0.6), ST[12] + HB * 4, 0.45)
put(door(0.6), ST[13] + 0.05, 0.4, 0.4)
ratchet(ST[16] + 0.35, ST[16] + 1.55, 0.30)                 # the kid winds it
ticks(ST[16] + 1.65, END, 0.26)                             # and it runs again

st = np.stack([L, R], 1)[: int(END * SR)]
st = st / max(1e-9, np.abs(st).max()) * 0.9
raw = ROOT / ".cache" / "tmp" / "gs-watch-sfx-raw.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(raw), "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st * 32767).astype(np.int16).tobytes())
out = ROOT / "public" / "grampsake" / "watch" / "sfx.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", "volume=9dB,alimiter=limit=0.85:attack=3:release=120:level=disabled,volume=-1.5dB", "-ar", "48000", "-ac", "2", str(out)], check=True)
print("ok", out, f"{END:.2f}s")
