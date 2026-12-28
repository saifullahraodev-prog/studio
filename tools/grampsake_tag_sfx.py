"""Grampsake Short #6 "The Luggage Tag" sound track.
Song: "Amour plastique" (VIDEOCLUB, owner's file) 1:43.503 -> +53.8 s, baked into mix.wav.
A second file mix-sfx.wav has only the sound effects, so the owner can add the song in the Shorts editor instead
(a commercial release: a Content ID claim is likely on the baked-in version).
Real CC0 recordings only (tools/grampsake_sfx.py, audio/LICENSES.md). Shot starts follow engine/grampsake/tag-beat.ts.
Usage: python -I tools/grampsake_tag_sfx.py  ->  public/grampsake/tag/mix.wav + mix-sfx.wav  (-14 LUFS)"""
import re, subprocess, sys, wave
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
from grampsake_sfx import _bus
import numpy as np

BEAT = 0.5176; HB = 2 * BEAT; SONG_AT = 103.503
UNITS = [2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2]
D = [u * HB for u in UNITS]; ST = [sum(D[:i]) for i in range(len(D))]; END = sum(D)
at = lambda i, u: ST[i] + u * D[i]
start(END)
DUCK = []
def duck(a, b, db=-5): DUCK.append((a, b, db))

# ---------------- sources ----------------
siren = load("national-alert-signal-remalard-61_s3257.ogg"); train = load("steam-locomotive-passage_s3009.ogg")
cow = load("cow-moos-1_s0546.ogg"); hammer = load("nail-and-hammer-1_s0005.ogg"); horse = load("horse-walking-on-a-path_s1854.ogg")
sheep = norm(load("sheep-1_s2343.ogg")); bike = norm(load("bell-bike-1_s0028.ogg")); plane = load("passage-of-small-propeller-plane_s2478.ogg")
rooster = norm(load("song-of-rooster_s0283.ogg"))
boomF = load("explosion-far-away_s1023.ogg"); boom2 = load("explosion-2_s1808.ogg"); fire = load("fire-foley-loop_s3322.flac")
rain = load("rain-on-puddle_s1290.ogg"); clock = load("clock-tic-tac-2_s2655.ogg"); paper = load("paper-handling_s0785.ogg")
pencil = load("pencil-writing_s0221.ogg"); dbell = norm(load("doorbell-6_s2365.ogg")); door = load("apartment-door-opening-2_s1703.ogg")
birds = load("birds-waking-4_s1906.ogg"); crowd = load("crowd-50-60-people_s3515.ogg"); wind = load("forest-wind-trees_s0904.ogg")
drops = load("drops-of-water-1_s1384.ogg"); gravel = load("footsteps-gravel-3_s3202.ogg"); stairs = load("step-wooden-staircase-1_s3212.ogg")
cup = load("cup-on-a-table_s0627.ogg"); gate = load("window-open-close_s0039.ogg")
BOOMS = [norm(g) for g in grains(boomF, 0.35, 1.0, 0.03, 2.2, 0.02)] or [norm(boomF[: int(3 * SR)])]
TAPS = [norm(g) for g in grains(hammer, 0.4, 0.15, 0.005, 0.22, 0.004)]
DROPS = [norm(g) for g in grains(drops, 0.3, 0.08, 0.003, 0.12, 0.003)]
GRAV = [norm(g) for g in grains(gravel, 0.3, 0.25, 0.01, 0.3, 0.01)]
WOOD = [norm(g) for g in grains(stairs, 0.3, 0.25, 0.01, 0.3, 0.01)]
PAPER = [norm(g) for g in grains(paper, 0.3, 0.25, 0.02, 0.4, 0.01)]
MOO = [norm(g) for g in grains(cow, 0.4, 1.2, 0.05, 1.6, 0.05)] or [norm(cow[: int(2 * SR)])]
def rustle(t, g=0.3, k=0, d=0.35, pan=0.0): put(fade(PAPER[k % len(PAPER)][: int(d * SR)], 0.005, d * 0.5), t, g, pan)
def far_boom(t, g=0.16, k=0, pan=0.0, hi=900): put(filt(BOOMS[k % len(BOOMS)], 30, hi), t, g, pan)

# ---------------- 1-2 today ----------------
put(bed(clock, 4, ST[2] + 0.2, 0.3, 0.3), 0, 0.07, 0.3)
put(fade(filt(seg(cup, 0.0, 0.4), 100, 6000), 0.002, 0.2), at(1, 0.1), 0.18, 0.1)          # the frame changes hands
# ---------------- 3 the raid ----------------
put(bed(filt(siren, 120, 4000), 8, D[2] + 0.6, 0.15, 0.5), ST[2], 0.34, -0.3)           # the air-raid siren wails over the city
for k, u in enumerate((0.15, 0.55, 0.85)): far_boom(at(2, u), 0.22, k, (-0.5, 0.4, -0.1)[k])
put(filt(boom2, 30, 1600), at(2, 0.4), 0.18, 0.3)
# ---------------- 4-5 the station + train ----------------
put(bed(filt(crowd, 150, 6000), 4, D[3] + 0.2, 0.15, 0.3), ST[3], 0.13)
put(bed(filt(train, 80, 7000), 2, D[3] + 0.3, 0.2, 0.3), ST[3], 0.12, 0.4)                # the engine waiting, hissing
put(bed(filt(train, 60, 7000), 14, D[4] + 0.5, 0.15, 0.6), ST[4], 0.32, 0.2)             # the train pulls away
# ---------------- 6-7 rain at the farm ----------------
put(bed(filt(rain, 100, 9000), 2, D[5] + D[6] + 0.3, 0.12, 0.5), ST[5], 0.20)
for j, t in enumerate(np.arange(at(6, 0.05), at(6, 0.35), 0.4)): put(filt(GRAV[j % len(GRAV)], 100, 5000), t, 0.22, 0.3)   # the farmer's boots
# ---------------- 8-14 the days ----------------
put(bed(filt(wind, 150, 3000), 20, ST[13] - ST[7], 0.2, 0.4), ST[7], 0.04)
for j, t in enumerate(np.arange(at(9, 0.15), at(9, 0.75), 0.38)): put(filt(WOOD[j % len(WOOD)], 80, 5000), t, 0.2, 0.4)   # 10: steps on the stair
put(fade(filt(seg(cup, 0.0, 0.4), 100, 6000), 0.002, 0.2), at(9, 0.3), 0.2, 0.2)        #     the plate set down
put(fade(MOO[0], 0.02, 0.5), at(10, 0.2), 0.2, 0.5)                                       # 11: the cow outside
put(rooster, at(10, 0.0), 0.08, -0.6)
for j, t in enumerate(np.arange(at(11, 0.2), at(11, 0.95), BEAT / 2)): put(filt(DROPS[j % len(DROPS)], 300, 6000), t, 0.22, 0.1)   # 12: milk into the pail, on the half beat
put(fade(MOO[1 % len(MOO)], 0.02, 0.5), at(11, 0.65), 0.12, 0.5)
put(bed(filt(fire, 100, 5000), 4, D[12] + D[13] + 0.2, 0.2, 0.4), ST[12], 0.12, 0.3)
for j, t in enumerate(np.arange(at(12, 0.1), at(12, 0.95), BEAT)): put(filt(TAPS[j % len(TAPS)], 150, 8000), t, 0.32, 0.2)        # 13: hammer on the beat
put(fade(filt(seg(cup, 0.0, 0.3), 80, 4000), 0.002, 0.15), at(13, 0.4), 0.18, -0.2)     # 14: the lamp set on the boards
# ---------------- 15-16 cart + lamb ----------------
put(bed(filt(horse, 60, 8000), 6, D[14] + 0.3, 0.2, 0.4), ST[14], 0.34, 0.2)
put(bed(filt(birds, 300, 9000), 3, D[14] + D[15] + 0.3, 0.3, 0.5), ST[14], 0.10, -0.2)
put(sheep, at(15, 0.25), 0.2, 0.3); put(sheep, at(15, 0.7), 0.15, 0.35)
# ---------------- 17 the letters stop ----------------
rustle(at(16, 0.1), 0.25, 3, 0.4)
put(bed(filt(wind, 150, 4000), 60, D[16] + 0.2, 0.3, 0.5), ST[16], 0.08)
# ---------------- 18-20 the night raid ----------------
for k, (pk, off, pan) in enumerate(((0.62, 0.0, -0.4), (0.55, 0.9, 0.1), (0.68, 1.7, 0.5))):     # three bombers' drone, pitched low
    x = pitch(filt(plane, 40, 2500), pk); x = x[: int((D[17] + D[18] + 0.6) * SR)]
    put(fade(norm(x), 0.6, 1.0), ST[17] - 0.3 + off * 0.3, 0.13, pan)
put(bed(filt(siren, 100, 2500), 40, D[17] + 0.4, 0.4, 0.6), ST[17], 0.08, -0.6)          # a far siren from the town
for k, u in enumerate((0.3, 0.8)): far_boom(at(17, u), 0.14, k + 3, (-0.4, 0.3)[k])
for k, u in enumerate((0.2, 0.75)): far_boom(at(18, u), 0.12, k + 5, (0.4, -0.3)[k])
for k in range(2): far_boom(ST[19] + k * 2 * BEAT + 0.02, 0.3, k + 7, 0.0, 600)          # 20: the cellar shakes on every boom (Dust k in tag.tsx)
put(bed(filt(fire, 100, 2500), 30, D[19] + 0.2, 0.2, 0.3), ST[19], 0.05, 0.4)            #     the lamp flame
# ---------------- 21-25 the letter, the name ----------------
put(bike, at(20, 0.05), 0.26, 0.5)
put(fade(filt(seg(gate, 0.0, 0.8), 100, 6000), 0.005, 0.3), at(20, 0.25), 0.2, 0.3)
put(bed(filt(birds, 300, 9000), 30, D[20] + 0.2, 0.3, 0.4), ST[20], 0.05, -0.3)
rustle(at(20, 0.55), 0.3, 6, 0.35)
rustle(at(21, 0.05), 0.28, 8, 0.45)
put(bed(clock, 10, D[21] + D[22] + 0.2, 0.3, 0.5), ST[21], 0.07, 0.4)
put(bed(filt(fire, 100, 4000), 20, D[21] + D[22] + D[24] + 0.2, 0.3, 0.4), ST[21], 0.07, 0.4)
put(fade(filt(seg(pencil, 0.3, D[23] * 0.85), 300, 9000), 0.05, 0.3), at(23, 0.05), 0.42, 0.0)   # 24: the pencil strikes + writes
duck(ST[21], ST[25], -3)                                                                 # the quiet part: the song steps back a little
# ---------------- 26-29 a life, today ----------------
for i in (25, 26): rustle(ST[i] + 0.02, 0.26, 10 + i, 0.3)
put(dbell, at(27, 0.02), 0.42, -0.6)
put(fade(norm(door), 0.0, 0.8), at(27, 0.12), 0.3, -0.6)
put(bed(clock, 30, D[28] + 0.1, 0.3, 0.6), ST[28], 0.05, 0.3)

# ---------------- voices (ElevenLabs premade voices, free plan: Grandpa = George, Mr Harlow = Daniel) ----------------
VDIR = ROOT / "videos" / "2026-12-31-gs-luggage-tag" / "voices"
VOICES = [("02-grandpa", ST[1] + 0.1), ("07-harlow", ST[6] + 0.05), ("17-grandpa", at(16, 0.1)), ("19-harlow", at(18, 0.45)),
          ("25-harlow", at(24, 0.05)), ("29-grandpa", at(28, 0.15))]
vox = np.zeros(int(END * SR) + SR)
for nm, t0 in VOICES:
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VDIR / f"{nm}.mp3"), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768.0
    x = filt(x, 90, 12000); x = x / max(1e-9, np.abs(x).max())
    i0 = int(t0 * SR); vox[i0: i0 + len(x)] += x[: len(vox) - i0]
    duck(t0 - 0.05, t0 + len(x) / SR + 0.1, -9)
vox = vox[: int(END * SR)]

# ---------------- music + mixes ----------------
def lufs(path):
    m = subprocess.run(["ffmpeg", "-v", "info", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1])
def write(mix, name, pre=""):
    raw = ROOT / ".cache" / "tmp" / f"gs-tag-{name}.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
    mix = mix / max(1e-9, np.abs(mix).max()) * 0.89
    with wave.open(str(raw), "wb") as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
    if pre:
        cmp = raw.with_name(raw.stem + "-c.wav"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", pre, str(cmp)], check=True); raw = cmp
    I = lufs(raw); out = ROOT / "public" / "grampsake" / "tag" / f"{name}.wav"; out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", f"volume={-14 - I:.2f}dB,aresample=192000,alimiter=limit={0.66 if pre else 0.84}:attack={1 if pre else 3}:release=120:level=disabled,aresample=48000", "-ar", "48000", "-ac", "2", str(out)], check=True)
    print("ok", out, f"{END:.2f}s, raw {I} LUFS")

song = ROOT / "music" / "VIDEOCLUB - Amour plastique (clip officiel) (1).mp3"
pcm = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{SONG_AT:.3f}", "-i", str(song), "-f", "s16le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
mus = np.frombuffer(pcm, np.int16).astype(np.float64).reshape(-1, 2) / 32768.0
N = int(END * SR); mus = mus[:N]
if len(mus) < N: mus = np.vstack([mus, np.zeros((N - len(mus), 2))])
g = np.zeros(N)
for a, b, db in DUCK:
    ia, ib = int(a * SR), int(b * SR); g[max(0, ia): ib] = np.minimum(g[max(0, ia): ib], db)
k = int(0.3 * SR); g = np.convolve(g, np.ones(k) / k, "same")
mus *= (10 ** (g / 20))[:, None]
mus[: int(0.03 * SR)] *= np.linspace(0, 1, int(0.03 * SR))[:, None]
mus[-int(0.6 * SR):] *= np.linspace(1, 0, int(0.6 * SR))[:, None]
sfx = np.stack([_bus["L"], _bus["R"]], 1)[:N]
sfx = sfx / max(1e-9, np.abs(sfx).max())
gv = np.zeros(N)                                                              # effects step back under the voices too
for nm, t0 in VOICES:
    ia = int((t0 - 0.05) * SR); ib = ia + int(3.3 * SR); gv[max(0, ia): ib] = -6
gv = np.convolve(gv, np.ones(int(0.25 * SR)) / int(0.25 * SR), "same")
sfx = sfx * (10 ** (gv / 20))[:, None]
V = np.stack([vox, vox], 1)
write(0.40 * mus / max(1e-9, np.abs(mus).max()) + 0.36 * sfx + 0.62 * V, "mix")
write(0.7 * sfx + 0.75 * V, "mix-sfx", "acompressor=threshold=-30dB:ratio=5:attack=4:release=160:makeup=6,alimiter=limit=0.7:level=disabled")
