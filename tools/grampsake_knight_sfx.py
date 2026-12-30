"""Grampsake Short #8 "The Tin Knight" sound track.
Song: "X-COOL! (Instrumental Ultra Slowed)" (owner's file) 0:20.204 -> +35.17 s, baked into mix.wav. Its own near-silence (song 0:36.5-0:37.0)
lands on old Sam's fall (Short 0:16.3); the beat slams back on the axe (Short 0:16.85).
mix-sfx.wav = effects + voices only (to add the song in the Shorts editor instead: a Content ID claim is possible if baked in).
Real CC0 recordings only (tools/grampsake_sfx.py, audio/LICENSES.md). Shot starts follow engine/grampsake/knight-beat.ts.
Usage: python -I tools/grampsake_knight_sfx.py  ->  public/grampsake/knight/mix.wav + mix-sfx.wav  (-14 LUFS)"""
import re, subprocess, sys, wave
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
from grampsake_sfx import _bus
import numpy as np

BEAT = 60 / 81.88; SONG_AT = 20.204
UNITS = [3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 3, 2, 2, 3, 3, 3, 3]
D = [u * BEAT for u in UNITS]; ST = [sum(D[:i]) for i in range(len(D))]; END = sum(D)
BACK = ST[11]
at = lambda i, u: ST[i] + u * D[i]
start(END)
DUCK = []
def duck(a, b, db=-5): DUCK.append((a, b, db))

# ---------------- sources ----------------
clock = load("clock-tic-tac-2_s2655.ogg"); tin = load("tin-can-1_s0246.ogg"); wind = load("forest-wind-trees_s0904.ogg")
fire = load("fire-big-branching_s0987.flac"); fireL = load("fire-foley-loop_s3322.flac"); gas = load("gasoline-fire-2_s1341.ogg")
crowd = load("crowd-50-60-people_s3515.ogg"); yeah = load("shouts-and-applauses-of-teens-2_s0237.ogg"); boomF = load("explosion-far-away_s1023.ogg")
wood = load("wooden-chair-falling-on-carpet_s0516.ogg"); axe = load("ax-on-wood_s0536.ogg"); slam = load("door-slamming-1_s0103.ogg")
siren = load("vehicle-siren_s2731.ogg"); cough = load("man-cough-1_s0488.ogg"); heart = load("heart-beat-4_s1929.ogg"); breath = load("breathless-man_s1103.ogg")
bell = load("doorbell-6_s2365.ogg"); door = load("apartment-door-opening-2_s1703.ogg"); stair = load("step-wooden-staircase-1_s3212.ogg")
WOODS = [norm(g) for g in grains(wood, 0.35, 0.4, 0.01, 0.9, 0.01)] or [norm(wood[: int(1 * SR)])]
AXES = [norm(g) for g in grains(axe, 0.4, 0.5, 0.004, 0.6, 0.004)] or [norm(axe[: int(0.6 * SR)])]
COUGHS = [norm(g) for g in grains(cough, 0.3, 0.35, 0.02, 0.6, 0.02)] or [norm(cough[: int(0.6 * SR)])]
BEATS = [norm(g) for g in grains(heart, 0.4, 0.5, 0.01, 0.45, 0.01)] or [norm(heart[: int(0.5 * SR)])]
STEPS = [norm(g) for g in grains(stair, 0.3, 0.2, 0.008, 0.25, 0.008)]
TINS = [norm(g) for g in grains(tin, 0.35, 0.06, 0.003, 0.35, 0.003)] or [norm(tin[: int(0.4 * SR)])]
SLAM = norm(slam[: int(1.5 * SR)])
def crash(t, g=0.5, pan=0.0):  # a burning beam / lintel hitting the floor: low boom + wood + scattering debris
    put(filt(norm(seg(boomF, 0.2, 2.0)), 35, 900), t, g * 0.8, pan)
    for j in range(4): put(filt(pitch(WOODS[j % len(WOODS)], 0.78 + 0.08 * j), 60, 7000), t + 0.03 + 0.11 * j, g * (0.9 - 0.15 * j), pan + 0.2 * (j - 1.5) / 2)
def steps(a, b, dt, g=0.2, pan=0.0, lo=100, hi=6000):
    for j, t in enumerate(np.arange(a, b, dt)): put(filt(STEPS[j % len(STEPS)], lo, hi), t, g, pan)
def tink(t, g=0.16, pan=0.0): put(filt(pitch(TINS[0], 1.6), 800, 12000), t, g, pan)   # the tin knight's small metal clink

# ---------------- 1-2 today ----------------
put(bed(clock, 4, ST[2] + 0.2, 0.3, 0.3), 0, 0.07, 0.3)
tink(at(1, 0.06))
# ---------------- 3-7 1968, the fire (full energy) ----------------
F0, F1 = ST[2], ST[9]
put(bed(filt(fire, 60, 9000), 2, F1 - F0 + 0.4, 0.05, 0.8), F0, 0.34, -0.1)                # the building roaring
put(bed(filt(gas, 60, 8000), 1, ST[7] - F0, 0.05, 0.6), F0, 0.16, 0.25)
put(bed(filt(crowd, 200, 5000), 4, ST[4] - F0 + 0.2, 0.05, 0.4), F0, 0.18, 0.0)            # 3: neighbours shouting
put(fade(filt(seg(yeah, 0.2, 1.6), 300, 6000), 0.02, 0.5), at(2, 0.1), 0.06, 0.5)
steps(at(2, 0.0), ST[3], 0.17, 0.12, 0.4)                                                   # people running out
put(filt(WOODS[0], 60, 3000), at(3, 0.2), 0.22, -0.3)                                       # 4: the bag drops on the cobbles
steps(at(3, 0.22), ST[4], 0.15, 0.3, 0.1)                                                   #    Sam sprints in
put(fade(filt(norm(seg(gas, 0.2, 1.4)), 80, 9000), 0.01, 0.6), ST[4], 0.4, 0.0)             # 5: inside, the fire swells
crash(at(4, 0.44), 0.62, -0.4)                                                              #    the burning beam
put(fade(filt(norm(seg(gas, 0.6, 1.6)), 80, 9000), 0.01, 0.8), ST[5], 0.45, 0.0)            # 6: through the flames
steps(ST[5], ST[6] + 0.2, 0.16, 0.28, 0.2)
crash(at(6, 0.42), 0.7, 0.0)                                                                # 7: the doorway collapses behind him
put(fade(filt(seg(yeah, 0.0, 2.2), 200, 9000), 0.05, 0.8), at(6, 0.62), 0.3, 0.1)           #    the street cheers
# ---------------- 8-11 the gift, 50 years later, the fall ----------------
put(bed(filt(fire, 80, 2500), 10, D[7] + 0.2, 0.3, 0.6), ST[7], 0.12, -0.5)                  # 8: the fire behind, quieter
tink(at(7, 0.47), 0.2, 0.1)                                                                 #    the knight in Sam's palm
put(bed(clock, 8, D[8] + D[9] + 0.2, 0.3, 0.6), ST[8], 0.08, 0.3)                            # 9: the flat at night
_fb = bed(filt(fireL, 100, 4000), 2, D[8] + D[9] + D[10], 1.0, 0.1); put(_fb * np.linspace(0.2, 1.0, len(_fb)), ST[8], 0.2, 0.4)   # 9-11: the fire grows behind the door
for k, u in enumerate((0.12, 0.5, 0.82)): put(filt(COUGHS[k % len(COUGHS)], 150, 7000), at(9, u), 0.26, 0.0)   # 10: he wakes coughing
put(filt(BEATS[0], 30, 800), at(10, 0.1), 0.5, 0.0)                                         # 11: one heartbeat
put(filt(WOODS[1 % len(WOODS)], 40, 1500), at(10, 0.42), 0.3, -0.1)                         #     his body on the floor
# ---------------- 12-17 THE BEAT SLAMS BACK ----------------
put(filt(AXES[0], 80, 9000), BACK - 0.02, 0.7, 0.3)                                         # 12: the axe through the door
put(filt(SLAM, 50, 8000), BACK + 0.02, 0.55, 0.3)
crash(BACK + 0.06, 0.35, 0.3)
put(fade(filt(norm(seg(gas, 0.1, 2.5)), 60, 9000), 0.005, 1.2), BACK, 0.5, 0.2)            #     the fire roars in through the doorway
put(bed(filt(fire, 60, 9000), 6, ST[13] - BACK + 0.3, 0.05, 0.6), BACK, 0.3, 0.0)
steps(at(11, 0.38), ST[12], 0.3, 0.3, 0.3, 60, 4000)                                        #     heavy boots
put(fade(filt(seg(breath, 0.3, D[12] + 0.3), 150, 6000), 0.1, 0.4), ST[12], 0.18, -0.1)     # 13: old Sam gasping, out through the fire
steps(ST[12], ST[13], 0.34, 0.3, 0.0, 60, 4000)
S0 = ST[13]
put(bed(filt(siren, 200, 5000), 8, ST[16] - S0 + 0.3, 0.4, 1.0), S0, 0.14, 0.6)            # 14-16: the street, the siren
put(bed(filt(fire, 80, 2000), 20, ST[16] - S0, 0.4, 0.8), S0, 0.1, -0.6)
put(fade(filt(norm(seg(gas, 0.2, 0.9)), 200, 6000), 0.15, 0.5), at(15, 0.45), 0.22, 0.0)    # 16: the match-cut whoosh
put(bed(filt(siren, 300, 2500), 40, D[16] + 0.3, 0.3, 0.8), ST[16], 0.05, 0.6)
tink(at(16, 0.3), 0.18)                                                                     # 17: the melted knight in his hand
# ---------------- 18-21 today ----------------
put(bed(clock, 14, END - ST[17], 0.4, 1.0), ST[17], 0.07, 0.3)
put(filt(norm(bell), 200, 10000)[: int(2.2 * SR)], at(18, 0.0), 0.28, -0.4)                # 19: the doorbell
put(fade(filt(seg(door, 0.0, 1.6), 100, 8000), 0.01, 0.4), at(18, 0.08), 0.24, -0.5)        #     the door opens
steps(at(18, 0.2), at(18, 0.5), 0.36, 0.14, -0.3)
steps(at(18, 0.38), at(18, 0.72), 0.15, 0.12, 0.2)                                          #     the kid runs to him

# ---------------- voices (ElevenLabs premade, free plan): kid = Jessica +3, little Leo = Jessica +4, Grandpa = George, mother = Sarah, Leo = Brian ----------------
VDIR = ROOT / "videos" / "2027-01-02-gs-tin-knight" / "voices"
KIDS = {"01-kid": 3, "19-kid": 3, "08-leo": 4}
VOICES = [("01-kid", at(0, 0.03), 0), ("02-grandpa", at(1, 0.08), 0), ("03-mother", at(2, 0.08), 2), ("08-leo", at(7, 0.18), 2),
          ("15-leo", at(14, 0.38), 2), ("18-grandpa", at(17, 0.04), 0), ("19-kid", at(18, 0.5), 1), ("20-grandpa", at(19, 0.25), 0)]
vox = np.zeros(int(END * SR) + 4 * SR)
for nm, t0, room in VOICES:
    k = KIDS.get(nm); af = ["-af", f"asetrate={round(44100 * 2 ** (k / 12))},aresample={SR},atempo={1 / 2 ** (k / 12):.4f}"] if k else []
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VDIR / f"{nm}.mp3"), *af, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768.0
    x = filt(x, 90, 12000); x = x / max(1e-9, np.abs(x).max())
    if room == 1: x = verb(x, 0.4, 0.08, 200, 6000)        # the living room
    if room == 2: x = verb(x, 0.8, 0.12, 200, 6000)        # outdoors / a burning street
    i0 = int(t0 * SR); vox[i0: i0 + len(x)] += x
    duck(t0 - 0.05, t0 + len(x) / SR + 0.1, -12)
vox = vox[: int(END * SR)]

# ---------------- music + mixes ----------------
def lufs(path):
    m = subprocess.run(["ffmpeg", "-v", "info", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1])
def write(mix, name, pre=""):
    raw = ROOT / ".cache" / "tmp" / f"gs-knight-{name}.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
    mix = mix / max(1e-9, np.abs(mix).max()) * 0.89
    with wave.open(str(raw), "wb") as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
    if pre:
        cmp = raw.with_name(raw.stem + "-c.wav"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", pre, str(cmp)], check=True); raw = cmp
    I = lufs(raw); out = ROOT / "public" / "grampsake" / "knight" / f"{name}.wav"; out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", f"volume={-14 - I:.2f}dB,aresample=192000,alimiter=limit={0.66 if pre else 0.84}:attack={1 if pre else 3}:release=120:level=disabled,aresample=48000", "-ar", "48000", "-ac", "2", str(out)], check=True)
    print("ok", out, f"{END:.2f}s, raw {I} LUFS")

song = ROOT / "music" / "X-COOL! (Instrumental Ultra Slowed).mp3"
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
mus[-int(1.6 * SR):] *= (np.linspace(1, 0, int(1.6 * SR)) ** 1.5)[:, None]
mus = mus / max(1e-9, np.abs(mus).max())
sfx = np.stack([_bus["L"], _bus["R"]], 1)[:N]
sfx = sfx / max(1e-9, np.abs(sfx).max())
gv = np.zeros(N)                                                              # effects step back under the voices too
for nm, t0, _ in VOICES:
    ia = int((t0 - 0.05) * SR); ib2 = ia + int(2.4 * SR); gv[max(0, ia): ib2] = -6
gv = np.convolve(gv, np.ones(int(0.25 * SR)) / int(0.25 * SR), "same")
sfx = sfx * (10 ** (gv / 20))[:, None]
V = np.stack([vox, vox], 1)
write(0.42 * mus + 0.34 * sfx + 0.74 * V, "mix")
write(0.7 * sfx + 0.75 * V, "mix-sfx", "acompressor=threshold=-30dB:ratio=5:attack=4:release=160:makeup=6,alimiter=limit=0.7:level=disabled")
