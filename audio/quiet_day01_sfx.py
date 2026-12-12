"""Emotional Shorts Day 1 (Son -> Father): sound effects + room tone only. No voice, no music
(the creator adds music). Cue times follow DAY01 durations (script v3, 16 shots) in engine/quiet/day01.tsx (30 fps).
Usage: python -I audio/quiet_day01_sfx.py  -> public/quiet/day01/mix.wav (+ cues.txt)
"""
import os
import sys
import wave
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import numpy as np  # noqa: E402
from sfx import SR, _add, norm  # noqa: E402
from howwe_sfx import _room, clink, paper, roomtone, step, tock  # noqa: E402
from quiet_grandpa_sfx import beep, bed, fade, roar, scrape, steam, swell, thump  # noqa: E402

ROOT = os.path.dirname(HERE)
DUR = [135, 75, 96, 90, 84, 78, 90, 72, 72, 72, 60, 105, 60, 45, 240, 120]  # v3 + camera pass
S = np.cumsum([0] + DUR[:-1]) / 30.0
TOTAL = sum(DUR) / 30.0


def main():
    out = np.zeros(int((TOTAL + 0.3) * SR))
    cues = []

    # Continuous noise beds (hiss / hum) were removed on owner request 2026-12-11: only clean one-off sounds remain.
    BEDS = {"room tone", "night wind", "breath", "warehouse hum", "bus rumble", "rain", "restaurant murmur", "fridge hum", "street air", "engine steam"}

    def add(name, x, t, g):
        if name in BEDS:
            return
        _add(out, x * g, t); cues.append(f"{t:6.2f}s  {name}  ({g:.2f})")

    # 1-2 NOW: son's room at night, the line, push-in
    add("room tone", roomtone(7.0) * fade(np.ones(int(7.0 * SR)), 0.05, 0.4), S[0], 0.07)
    for k in range(6):
        add("clock tick", tock(k), S[0] + 0.4 + k * 1.0, 0.09)
    add("bubble pop", tock(9), S[0] + 0.30, 0.22)
    add("grip tightens", scrape(0.3), S[1] + 0.6, 0.12)
    add("whoosh to past", swell(1.2), S[1] + 1.3, 0.05)
    # 3 AGE 17 bus stop: cold wind
    add("night wind", bed(3.2, 400, 3), S[2], 0.10)
    add("breath", bed(0.6, 1500, 4) * fade(np.ones(int(0.6 * SR)), 0.2, 0.3), S[2] + 0.9, 0.05)
    # 4 AGE 18 the letter
    add("paper unfold", paper(), S[3] + 0.2, 0.22)
    add("paper fold", paper(), S[3] + 1.5, 0.28)
    add("set down", thump(0.12), S[3] + 2.1, 0.12)
    # 5 AGE 19 warehouse
    add("warehouse hum", roar(2.7), S[4], 0.18)
    for k in range(4):
        add("footstep", step(50 + k), S[4] + 0.2 + k * 0.6, 0.20)
    add("box creak", scrape(0.4), S[4] + 1.6, 0.12)
    # 6 AGE 22 night bus
    add("bus rumble", roar(2.7), S[5], 0.24)
    add("bus bump", thump(0.2), S[5] + 1.4, 0.16)
    # 7 AGE 24 rain, window murmur
    add("rain", bed(3.0, 3500, 6), S[6], 0.12)
    add("restaurant murmur", bed(1.6, 900, 7), S[6], 0.07)
    add("bread rustle", paper(), S[6] + 2.1, 0.12)
    # 8 AGE 27 car in the rain
    add("rain", bed(2.4, 3500, 8), S[7], 0.13)
    for k in range(5):
        add("hazard tick", tock(60 + k), S[7] + 0.2 + k * 0.8, 0.10)
    add("push strain", thump(0.3), S[7] + 0.9, 0.18)
    add("engine steam", steam(1.0), S[7] + 1.2, 0.10)
    # 9 AGE 30 2 AM kitchen, baby
    for k in range(3):
        add("clock tick", tock(70 + k), S[8] + 0.3 + k * 1.0, 0.09)
    add("fridge hum", bed(2.4, 180, 9), S[8], 0.06)
    # 10 AGE 33 one plate
    add("plate slide", scrape(0.7), S[9] + 0.35, 0.18)
    add("bubble pop", tock(13), S[9] + 1.15, 0.20)
    add("spoon clink", clink(11), S[9] + 1.8, 0.16)
    add("spoon clink", clink(12), S[9] + 2.3, 0.12)
    # 11 AGE 36 laid off
    add("street air", bed(2.0, 500, 10), S[10], 0.08)
    add("box set down", thump(0.2), S[10] + 0.2, 0.14)
    # 12 AGE 38 birthday, late
    add("room tone", roomtone(3.5), S[11], 0.06)
    add("jacket rustle", paper(), S[11] + 1.7, 0.16)
    # 13 AGE 41 3:15 alarm
    for k in range(3):
        add("alarm beep", beep(), S[12] + 0.1 + k * 0.22, 0.22)
    add("bed creak", thump(0.25), S[12] + 0.9, 0.16)
    add("button click", tock(20), S[12] + 1.6, 0.30)
    # 14-16 back to NOW: quiet, pour, the line, thermos set down, leaves
    add("soft air", swell(0.8), S[13] - 0.2, 0.04)
    add("room tone", roomtone(14.0) * fade(np.ones(int(14.0 * SR)), 0.02, 1.0), S[13], 0.08)
    for k in range(13):
        add("clock tick", tock(30 + k), S[13] + 0.5 + k * 1.0, 0.08)
    add("tea pour", steam(1.6), S[14] + 0.9, 0.16)
    add("thermos set down", clink(8), S[14] + 3.05, 0.22)
    for k in range(4):
        add("footstep", step(40 + k), S[14] + 2.95 + k * 0.3, 0.20)
    add("bubble pop", tock(12), S[14] + 4.3, 0.22)
    for k in range(5):
        add("footstep away", step(80 + k), S[15] + 0.4 + k * 0.45, 0.16 - k * 0.02)
    add("soft air", swell(0.9), S[15] + 3.0, 0.03)

    mix = out
    mix = fade(mix, 0.01, 0.6)
    d = os.path.join(ROOT, "public", "quiet", "day01")
    os.makedirs(d, exist_ok=True)
    raw = os.path.join(ROOT, ".cache", "tmp", "quiet-day01-raw.wav")
    dst = os.path.join(d, "mix.wav")
    pcm = (norm(mix, 0.7) * 32767).astype(np.int16)
    with wave.open(raw, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", "highpass=f=60", "-ar", "48000", dst], check=True)
    with open(os.path.join(d, "cues.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(cues))
    print(f"ok {dst} ({TOTAL:.2f}s, {len(cues)} cues)")


if __name__ == "__main__":
    main()
