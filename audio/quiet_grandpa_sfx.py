"""'You'd Never Understand' (quiet grandpa Short): sound effects + mix. All synthesised, no music.
Cue times follow G_DUR in engine/quiet/grandpa.tsx (30 fps).
Usage: python -I audio/quiet_grandpa_sfx.py  -> public/quiet/grandpa/mix.wav (+ cues.txt)
"""
import os
import sys
import wave
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import numpy as np  # noqa: E402
from sfx import SR, _add, _noise, _t, norm  # noqa: E402
from howwe_sfx import _bpf, _decay, _lpf, _room, air, clink, footsteps, paper, roomtone, step, tock  # noqa: E402

ROOT = os.path.dirname(HERE)
G_DUR = [120, 90, 105, 105, 105, 105, 105, 105, 135, 165]
START = np.cumsum([0] + G_DUR[:-1]) / 30.0
TOTAL = sum(G_DUR) / 30.0
rng = np.random.default_rng(5)


def fade(x, a=0.3, r=0.4):
    n = len(x); e = np.ones(n)
    ai, ri = min(n, int(a * SR)), min(n, int(r * SR))
    e[:ai] = np.linspace(0, 1, ai); e[n - ri:] *= np.linspace(1, 0, ri)
    return x * e


def bed(sec, cutoff, level):
    return fade(_lpf(_noise(int(sec * SR)), cutoff), 0.25, 0.25) * level


def whistle(sec=1.4):
    t = _t(sec); vib = 1 + 0.006 * np.sin(2 * np.pi * 5.5 * t)
    x = sum(np.sin(2 * np.pi * f * vib * t) * a for f, a in [(698, 0.6), (880, 0.5), (1046, 0.3)])
    x += _bpf(_noise(len(t)), 600, 3000) * 0.25
    return norm(fade(x, 0.08, 0.5) * np.minimum(1, t * 4), 0.7)


def steam(sec=1.2):
    t = _t(sec)
    return norm(_bpf(_noise(len(t)), 1500, 9000) * np.exp(-t * 2.2) * np.minimum(1, t * 30), 0.6)


def scrape(sec=0.45):
    t = _t(sec)
    x = _bpf(_noise(len(t)), 900, 5000) * np.sin(np.pi * t / sec) ** 1.5
    return norm(x * (0.7 + 0.3 * np.sin(2 * np.pi * 37 * t)), 0.6)


def roar(sec):
    t = _t(sec)
    x = _lpf(_noise(len(t)), 180) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.9 * t)) + _bpf(_noise(len(t)), 200, 900) * 0.15
    return norm(fade(x, 0.3, 0.3), 0.8)


def crackle(sec, density=14):
    out = np.zeros(int(sec * SR))
    for _ in range(int(sec * density)):
        p = rng.integers(0, len(out) - 200)
        out[p:p + 60] += _bpf(_noise(60), 2000, 8000) * rng.uniform(0.2, 1)
    return norm(out + _lpf(_noise(len(out)), 300) * 0.05, 0.5)


def chain():
    out = np.zeros(int(1.0 * SR))
    for i, tt in enumerate([0, 0.09, 0.17, 0.31, 0.42]):
        _add(out, clink(i) * (0.9 - i * 0.12), tt)
    return norm(out, 0.6)


def beep():
    sec = 0.16; t = _t(sec)
    return norm(np.sin(2 * np.pi * 1046 * t) * fade(np.ones(len(t)), 0.005, 0.06), 0.4)


def thump(sec=0.3):
    t = _t(sec)
    return norm(np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18) + _lpf(_noise(len(t)), 400) * np.exp(-t * 25) * 0.5, 0.7)


def swell(sec=0.8, rev=False):
    x = air(sec)
    return x[::-1].copy() if rev else x


def chime(midi=76, sec=2.4):
    f = 440 * 2 ** ((midi - 69) / 12); t = _t(sec)
    x = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.01 * t) + 0.15 * np.sin(2 * np.pi * f * 3.0 * t)) * np.exp(-t * 2.2)
    return norm(x, 0.5)


def main():
    out = np.zeros(int((TOTAL + 0.5) * SR))
    cues = []

    def add(name, x, t, g):
        _add(out, x * g, t); cues.append(f"{t:6.2f}s  {name}  ({g:.2f})")

    s = START
    # living-room tone under the present-day shots
    for i, dur in [(0, 6.99), (8, 10.2)]:
        add("room tone", bed(dur, 350, 1) * 0.0 + roomtone(dur) * fade(np.ones(int(dur * SR)), 0.3, 0.6), s[i], 0.06)
    for k in range(7):
        add("clock tock", tock(k), 0.5 + k * 1.0, 0.10)
    add("bubble pop", tock(9), s[0] + 0.22, 0.22)
    add("newspaper lowers", paper(), s[0] + 1.13, 0.30)
    add("clock tock (quiet room)", tock(3), s[1] + 0.6, 0.16)
    add("clock tock", tock(4), s[1] + 1.6, 0.16)
    add("memory swell", swell(0.9), s[2] - 0.75, 0.32)
    # 1962 station
    add("steam", steam(), s[2] + 0.05, 0.35)
    add("whistle", whistle(), s[2] + 0.5, 0.22)
    add("platform crowd air", bed(3.4, 900, 1), s[2], 0.05)
    for k in range(8):
        add("step", step(k), s[2] + 0.2 + k * 0.39, 0.28)
    # 1965 mill
    add("cut", swell(0.35), s[3] - 0.18, 0.22)
    add("furnace roar", roar(3.5), s[3], 0.32)
    for k in range(3):
        add("shovel scrape", scrape(), s[3] + 0.35 + k * 1.13, 0.40)
    add("sparks", crackle(3.4, 22), s[3], 0.10)
    # 1971 gates
    add("cut", swell(0.35), s[4] - 0.18, 0.22)
    add("wind", bed(3.5, 500, 1), s[4], 0.10)
    add("chain rattle", chain(), s[4] + 0.3, 0.35)
    for k in range(7):
        add("walking away", step(10 + k), s[4] + 0.1 + k * 0.42, 0.14 - k * 0.012)
    # 1974 dance
    add("cut", swell(0.35), s[5] - 0.18, 0.22)
    add("record crackle", crackle(3.5, 16), s[5], 0.16)
    for k in range(4):
        add("dance shuffle", step(20 + k), s[5] + 0.4 + k * 0.75, 0.10)
    # 2019 hospital
    add("cut", swell(0.35), s[6] - 0.18, 0.22)
    add("hospital hum", bed(3.5, 220, 1), s[6], 0.10)
    for k in range(4):
        add("monitor beep", beep(), s[6] + 0.3 + k * 0.85, 0.20)
    # 2021 kitchen
    add("cut", swell(0.35), s[7] - 0.18, 0.22)
    add("cup set down", clink(4), s[7] + 0.2, 0.25)
    for k in range(3):
        add("kitchen clock", tock(30 + k), s[7] + 0.8 + k * 1.0, 0.10)
    add("return swell", swell(0.9, rev=True), s[8] - 0.7, 0.30)
    # NOW
    add("sofa creak", thump(), s[8] + 0.55, 0.30)
    add("bubble pop", tock(12), s[8] + 1.35, 0.22)
    for k in range(5):
        add("clock tock", tock(40 + k), s[8] + 2.0 + k * 1.0, 0.08)
    add("lean in", thump(0.25), s[9] + 0.9, 0.18)
    add("final chime", chime(), s[9] + 2.4, 0.14)

    mix = _room(out, 0.9, 0.12)[: len(out)]
    mix = fade(mix, 0.02, 1.2)
    os.makedirs(os.path.join(ROOT, "public", "quiet", "grandpa"), exist_ok=True)
    raw = os.path.join(ROOT, ".cache", "tmp", "quiet-grandpa-raw.wav")
    dst = os.path.join(ROOT, "public", "quiet", "grandpa", "mix.wav")
    pcm = (norm(mix, 0.7) * 32767).astype(np.int16)
    with wave.open(raw, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", dst], check=True)
    with open(os.path.join(ROOT, "public", "quiet", "grandpa", "cues.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(cues))
    print(f"ok {dst} ({TOTAL:.2f}s, {len(cues)} cues)")


if __name__ == "__main__":
    main()
