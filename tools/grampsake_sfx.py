"""Grampsake sound kit: build natural Short sound tracks from REAL CC0 recordings (audio/LICENSES.md).
Rules: docs/grampsake/production-rules.md (no synthetic swooshes/pops/hums; distance = filter + echo; beds duck under emotion).
    from grampsake_sfx import *          (in tools/grampsake_<slug>_sfx.py)
    x = load("rain-on-puddle_s1290.ogg"); put(bed(x, 10, 2.0), t=12.3, g=0.5); finish("public/grampsake/<slug>/sfx.wav")"""
import subprocess, wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve, find_peaks, resample_poly

ROOT = Path(__file__).resolve().parents[1]
LIB = ROOT / "audio" / "library" / "cc0" / "bigsoundbank"
SR = 48000
rng = np.random.default_rng(1944)
_bus = {"L": None, "R": None}

def start(end_s):  # call once with the Short length (s)
    n = int(end_s * SR) + 2 * SR; _bus["L"] = np.zeros(n); _bus["R"] = np.zeros(n); _bus["end"] = end_s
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

def put(x, t, g=1.0, pan=0.0):  # place a sound at t seconds, gain g, pan -1 (left) .. 1 (right)
    L, R = _bus["L"], _bus["R"]; N = len(L); p = int(t * SR); x = x[: max(0, N - p)]
    if p >= N or len(x) == 0: return
    a = np.cos((pan + 1) * np.pi / 4); b = np.sin((pan + 1) * np.pi / 4)
    L[p: p + len(x)] += x * g * a * 1.414; R[p: p + len(x)] += x * g * b * 1.414
def bed(rec, a, d, fi=0.4, fo=0.6, hp=None):  # a looped-free slice of an ambience with fades
    x = seg(rec, a, d); x = filt(x, hp, None, 2) if hp else x; return fade(norm(x), fi, fo)
def finish(out_rel, boost_db=8):  # peak-normalise, gentle limiter, write 48 kHz stereo wav
    st = np.stack([_bus["L"], _bus["R"]], 1)[: int(_bus["end"] * SR)]; st = st / max(1e-9, np.abs(st).max()) * 0.89
    raw = ROOT / ".cache" / "tmp" / "gs-sfx-raw.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(raw), "wb") as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st * 32767).astype(np.int16).tobytes())
    out = ROOT / out_rel; out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", f"volume={boost_db}dB,alimiter=limit=0.85:attack=3:release=120:level=disabled,volume=-1.5dB", "-ar", "48000", "-ac", "2", str(out)], check=True)
    print("ok", out, f"{_bus['end']:.2f}s")
