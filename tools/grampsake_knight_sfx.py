"""Grampsake Short #8 "The Tin Knight" v2 sound track (script-v2.md, 39 shots, 58.6 s).
Song: "X-COOL! (Instrumental Ultra Slowed)" (owner's file) 0:20.204 -> +58.62 s, baked into mix.wav. The song's own near-silences land on
the coil (Short 0:16.3-0:16.8) and on the recognition (Short 0:38.5-0:42.3); the beat slams back on the curtain flare (0:16.85) and on the way out (0:42.5).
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
UNITS = [3, 3, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 2.5, 2, 0.5, 1, 1, 1, 1, 3, 2, 1.5, 1, 1, 1.5, 3, 4, 4, 4.5, 2.5, 3, 3, 3, 3, 3, 2, 3, 3, 2]
D = [u * BEAT for u in UNITS]; ST = [sum(D[:i]) for i in range(len(D))]; END = sum(D)
at = lambda i, u: ST[i] + u * D[i]
BACK, SIL, OUT, TODAY = ST[15], ST[29], ST[31], ST[34]
start(END)
DUCK = []
def duck(a, b, db=-5): DUCK.append((a, b, db))
rng = np.random.default_rng(8)

# ---------------- sources ----------------
clock = load("clock-tic-tac-2_s2655.ogg"); tin = load("tin-can-1_s0246.ogg")
fire = load("fire-big-branching_s0987.flac"); fireL = load("fire-foley-loop_s3322.flac"); gas = load("gasoline-fire-2_s1341.ogg")
crowd = load("crowd-50-60-people_s3515.ogg"); yeah = load("shouts-and-applauses-of-teens-2_s0237.ogg"); boomF = load("explosion-far-away_s1023.ogg")
wood = load("wooden-chair-falling-on-carpet_s0516.ogg"); axe = load("ax-on-wood_s0536.ogg"); slam = load("door-slamming-1_s0103.ogg")
siren = load("vehicle-siren_s2731.ogg"); cough = load("man-cough-1_s0488.ogg"); heart = load("heart-beat-4_s1929.ogg"); breath = load("breathless-man_s1103.ogg")
bell = load("doorbell-6_s2365.ogg"); door = load("apartment-door-opening-2_s1703.ogg"); stair = load("step-wooden-staircase-1_s3212.ogg")
glass = load("glass-burst_s0148.ogg"); alarm = load("smoke-detector-alarm_s0800.ogg"); dial = load("french-dial-tone-call_s0767.ogg")
truck = load("truck-engine-2_s1443.ogg"); sbell = load("industrial-doorbell-3_s1923.ogg")
WOODS = [norm(g) for g in grains(wood, 0.35, 0.4, 0.01, 0.9, 0.01)] or [norm(wood[: int(1 * SR)])]
AXES = [norm(g) for g in grains(axe, 0.4, 0.5, 0.004, 0.6, 0.004)] or [norm(axe[: int(0.6 * SR)])]
COUGHS = [norm(g) for g in grains(cough, 0.3, 0.35, 0.02, 0.6, 0.02)] or [norm(cough[: int(0.6 * SR)])]
BEATS = [norm(g) for g in grains(heart, 0.4, 0.5, 0.01, 0.45, 0.01)] or [norm(heart[: int(0.5 * SR)])]
STEPS = [norm(g) for g in grains(stair, 0.3, 0.2, 0.008, 0.25, 0.008)]
TINS = [norm(g) for g in grains(tin, 0.35, 0.06, 0.003, 0.35, 0.003)] or [norm(tin[: int(0.4 * SR)])]
SLAM = norm(slam[: int(1.5 * SR)])
def crash(t, g=0.5, pan=0.0):  # a burning beam / lintel / door hitting the floor: low boom + wood + scattering debris
    put(filt(norm(seg(boomF, 0.2, 2.0)), 35, 900), t, g * 0.8, pan)
    for j in range(4): put(filt(pitch(WOODS[j % len(WOODS)], 0.78 + 0.08 * j), 60, 7000), t + 0.03 + 0.11 * j, g * (0.9 - 0.15 * j), pan + 0.2 * (j - 1.5) / 2)
def steps(a, b, dt, g=0.2, pan=0.0, lo=100, hi=6000):
    for j, t in enumerate(np.arange(a, b, dt)): put(filt(STEPS[j % len(STEPS)], lo, hi), t, g, pan)
def tink(t, g=0.16, pan=0.0): put(filt(pitch(TINS[0], 1.6), 800, 12000), t, g, pan)   # the tin knight's small metal clink
def coughs(ts, g=0.24, pan=0.0, lo=150):
    for k, t in enumerate(ts): put(filt(COUGHS[k % len(COUGHS)], lo, 7000), t, g, pan)
def roar(a, b, g, pan=0.0, lo=60, hi=9000, src=None, fi=0.05, fo=0.5):  # a fire bed between a and b
    put(bed(filt(src if src is not None else fire, lo, hi), 2 + (a % 7), b - a, fi, fo), a, g, pan)

# ---------------- hook, today ----------------
put(bed(clock, 4, ST[2] + 0.2, 0.3, 0.3), 0, 0.07, 0.3)
tink(at(1, 0.06))
# ---------------- montage A, 1968 street ----------------
put(filt(norm(glass), 300, 12000), ST[2] + 0.02, 0.45, 0.3)                                 # the window bursts
put(fade(filt(norm(seg(gas, 0.2, 1.2)), 80, 9000), 0.005, 0.6), ST[2], 0.4, 0.2)
roar(ST[2], ST[6], 0.3, -0.1)                                                                # the building roaring (outside)
put(bed(filt(crowd, 200, 5000), 4, ST[6] - ST[3] + 0.2, 0.05, 0.3), ST[3], 0.18, 0.0)       # neighbours shouting
coughs([at(3, 0.2), at(3, 0.6)], 0.2, 0.4)
steps(ST[3], ST[4], 0.15, 0.12, -0.3)
put(filt(WOODS[0], 60, 3000), at(5, 0.05), 0.22, -0.3)                                       # the bag drops on the cobbles
for k in range(3): put(filt(pitch(STEPS[k % len(STEPS)], 1.4), 200, 5000), at(5, 0.2 + 0.12 * k), 0.08, -0.2)   # apples rolling
steps(at(5, 0.15), ST[6], 0.13, 0.3, 0.1)                                                     # Sam sprints in
# ---------------- montage B, inside ----------------
roar(ST[6], ST[11], 0.34, 0.0, 50, 3500, fireL, 0.05, 0.3)                                   # inside: muffled, heavy
roar(ST[7], ST[11], 0.2, 0.2)
steps(ST[6], ST[7], 0.12, 0.3, 0.0, 60, 4000)                                                 # the stairs, two at a time
put(filt(SLAM, 50, 8000), at(7, 0.33), 0.5, 0.0); crash(at(7, 0.35), 0.25, 0.1)               # shoulder through the door
put(fade(filt(norm(seg(gas, 0.4, 1.6)), 80, 9000), 0.01, 0.7), at(7, 0.38), 0.4, 0.0)        # the room's fire swells at him
crash(at(9, 0.39), 0.62, 0.3)                                                                 # the beam, where they were
steps(ST[9], ST[10], 0.16, 0.28, -0.1)
crash(at(10, 0.3), 0.7, 0.0)                                                                  # the doorway collapses behind them
put(fade(filt(seg(yeah, 0.0, 2.2), 200, 9000), 0.05, 0.8), at(10, 0.6), 0.28, 0.1)           # the street cheers
# ---------------- the dip: street after, gift ----------------
roar(ST[11], ST[13], 0.12, -0.5, 80, 2500)                                                    # the fire behind, quieter
put(bed(filt(crowd, 200, 3500), 20, ST[13] - ST[11], 0.3, 0.6), ST[11], 0.07, 0.3)
steps(at(11, 0.1), at(11, 0.65), 0.17, 0.12, -0.5)                                            # the mother running
coughs([at(11, 0.5), at(11, 0.68), at(11, 0.84)], 0.22, 0.2)                                  # Sam coughs the smoke out
tink(at(12, 0.47), 0.2, 0.1)                                                                  # the knight in Sam's palm
# ---------------- 2008: the flat, the cause ----------------
put(bed(clock, 8, BACK - ST[13] + 0.2, 0.3, 0.2), ST[13], 0.09, 0.3)
put(bed(filt(fireL, 100, 600), 9, BACK - ST[13], 0.5, 0.1), ST[13], 0.03, -0.4)              # the heater's hum
put(fade(filt(seg(fireL, 2.0, 0.5), 2500, 12000), 0.1, 0.1), ST[14], 0.08, -0.3)              # a faint sizzle as the hem touches the bar
# ---------------- SLAM BACK: the curtain flares, the alarm ----------------
put(fade(filt(norm(seg(gas, 0.1, 2.5)), 60, 9000), 0.005, 1.4), BACK, 0.55, -0.3)            # the flare on the slam
roar(BACK, ST[21], 0.3, -0.2)
alarm_bed = bed(filt(alarm, 1200, 9000), 0.2, ST[21] - ST[17] + 0.1, 0.02, 0.2)
put(alarm_bed, ST[17], 0.14, 0.3)                                                             # the smoke alarm, from the close-up on
coughs([at(18, 0.5), at(18, 0.75)], 0.3, 0.0)                                                 # his eyes open, he coughs
tink(at(19, 0.06), 0.18, 0.2)                                                                 # he takes the knight first
put(fade(filt(seg(breath, 0.3, D[19]), 150, 6000), 0.2, 0.3), at(19, 0.2), 0.12, 0.0)
roar(at(19, 0.3), ST[21], 0.18, 0.5, 60, 2000, fireL)                                         # the fire in the hall, behind the door
steps(at(19, 0.62), at(19, 0.82), 0.3, 0.16, 0.2)
coughs([at(19, 0.75), at(19, 0.92)], 0.28, 0.1)
put(filt(WOODS[1 % len(WOODS)], 40, 1500), at(20, 0.4), 0.32, 0.1)                          # his body on the floor
put(filt(BEATS[0], 30, 800), at(20, 0.62), 0.4, 0.0)
put(fade(filt(seg(dial, 0.5, 1.2), 300, 3400), 0.02, 0.2), at(20, 0.72), 0.1, -0.5)         # J-cut: the neighbour dialling
# ---------------- montage D: the call ----------------
put(bed(filt(fire, 60, 1200), 12, ST[22] - ST[21] + 0.2, 0.1, 0.3), ST[21], 0.12, 0.4)       # muffled behind door 3B
put(bed(filt(alarm, 1500, 4000), 3, ST[22] - ST[21], 0.05, 0.2), ST[21], 0.04, 0.5)
put(fade(filt(norm(seg(sbell, 0.0, D[22] + 0.2)), 200, 9000), 0.005, 0.15), ST[22], 0.3, -0.2)   # the station bell
eng = filt(norm(seg(truck, 3.0, ST[25] - ST[22] + 0.4)), 40, 5000)
put(fade(eng, 0.1, 0.4) * np.linspace(0.6, 1.0, len(eng)), ST[22], 0.28, 0.0)               # the truck rolls out, pulls up
put(bed(filt(siren, 200, 5000), 4, ST[25] - ST[23] + 0.2, 0.1, 0.5), ST[23], 0.2, 0.4)       # siren as it arrives
put(fade(filt(seg(gas, 1.0, 0.4), 1500, 8000), 0.01, 0.15), at(23, 0.7), 0.12, 0.3)         # the brakes hiss
put(bed(filt(fire, 100, 2500), 30, ST[25] - ST[24], 0.2, 0.3), ST[24], 0.1, -0.5)            # the window burning above
# ---------------- the rescue ----------------
roar(ST[25], SIL, 0.3, 0.0)
put(bed(filt(alarm, 1200, 9000), 4.0, SIL - ST[25], 0.05, 0.5), ST[25], 0.07, 0.3)
put(filt(AXES[0], 80, 9000), at(25, 0.12) - 0.02, 0.6, 0.4)                                  # the first swing
put(filt(AXES[min(1, len(AXES) - 1)], 80, 9000), at(25, 0.36) - 0.02, 0.7, 0.4)              # the second: the door bursts in
put(filt(SLAM, 50, 8000), at(25, 0.36) + 0.02, 0.5, 0.4); crash(at(25, 0.38), 0.4, 0.4)
put(fade(filt(norm(seg(gas, 0.1, 2.0)), 60, 9000), 0.005, 1.0), at(25, 0.36), 0.42, 0.3)    # the fire roars in through the doorway
steps(at(25, 0.47), ST[26], 0.32, 0.26, 0.3, 60, 4000)                                         # heavy boots
br = filt(seg(breath, 0.0, SIL - ST[26] + 0.5), 120, 2500)                                     # Leo's breath inside the mask
put(fade(br, 0.3, 0.5), ST[26], 0.16, -0.1)
for k, u in enumerate((0.15, 0.4, 0.75)): put(fade(filt(seg(wood, 3.0 + k, 0.5), 60, 1200), 0.05, 0.3), at(27, 0.55 + 0.15 * k), 0.14, 0.1)   # the drag on the boards
tink(at(28, 0.36), 0.34, 0.1); tink(at(28, 0.36) + 0.09, 0.16, 0.12); tink(at(28, 0.36) + 0.17, 0.08, 0.14)   # the knight hits the floor
# ---------------- the silence: the recognition ----------------
roar(SIL - 0.4, OUT + 0.2, 0.05, 0.0, 60, 900, fireL, 0.6, 0.3)                              # the fire falls away (his ears)
put(fade(filt(seg(breath, 1.0, OUT - SIL), 120, 2200), 0.3, 0.4), SIL, 0.2, 0.0)
for t in (SIL + 0.3, SIL + 1.25, SIL + 2.2, SIL + 3.15): put(filt(BEATS[0], 30, 700), t, 0.38, 0.0)   # a slow heartbeat
tink(at(30, 0.4), 0.12, -0.1)                                                                  # the knight back in the old hand
# ---------------- beat back: out ----------------
put(fade(filt(norm(seg(gas, 0.2, 1.6)), 60, 9000), 0.005, 0.9), OUT, 0.45, 0.2)
roar(OUT, ST[32], 0.28, 0.3)
for k in range(3): put(fade(filt(seg(wood, 4.0 + k, 0.5), 60, 1200), 0.05, 0.3), at(31, 0.2 + 0.3 * k), 0.14, 0.2)
steps(OUT, ST[32], 0.36, 0.22, 0.3, 60, 4000)
put(bed(filt(siren, 300, 3000), 30, TODAY - ST[32], 0.3, 0.8), ST[32], 0.07, 0.6)            # the street: siren, a far fire, people
roar(ST[32], TODAY, 0.08, -0.6, 80, 2000)
put(bed(filt(crowd, 200, 3000), 30, TODAY - ST[32], 0.3, 0.8), ST[32], 0.05, -0.3)
put(fade(filt(seg(breath, 2.0, 1.2), 2000, 9000), 0.2, 0.4), at(32, 0.3), 0.06, -0.3)       # the oxygen mask hiss
# ---------------- today ----------------
put(bed(clock, 14, END - TODAY, 0.4, 1.0), TODAY, 0.07, 0.3)
put(filt(norm(bell), 200, 10000)[: int(2.2 * SR)], at(35, 0.0), 0.28, -0.4)                 # the doorbell
put(fade(filt(seg(door, 0.0, 1.6), 100, 8000), 0.01, 0.4), at(35, 0.08), 0.24, -0.5)        # the door opens
steps(at(35, 0.3), ST[36], 0.36, 0.14, -0.3)
steps(at(36, 0.02), at(36, 0.3), 0.15, 0.12, -0.1)                                            # the kid runs to him

# ---------------- voices (ElevenLabs premade, free plan) ----------------
# kid = Jessica +3, little Leo = Jessica +4, Grandpa = George, mother = Sarah, neighbour = Matilda, captain = Adam (radio), Leo = Brian
VDIR = ROOT / "videos" / "2027-01-02-gs-tin-knight" / "voices"
KIDS = {"01-kid": 3, "35-kid": 3, "36-kid": 3, "13-leo": 4}
# name, start, room (0 dry home, 1 room, 2 street, 3 radio, 4 mask, 5 phone after the cut, 6 whisper), gain
VOICES = [("01-kid", 0.05, 0, 0.85), ("02-grandpa", 2.25, 0, 1.0), ("05-mother", 5.9, 2, 1.0), ("13-leo", at(12, 0.18), 2, 0.85),
          ("22-neighbour", at(21, 0.02), 5, 0.9), ("25-captain", 26.1, 3, 0.8), ("27-leo", at(26, 0.1), 4, 1.0), ("31-leo", at(30, 0.5), 6, 0.6),
          ("34-leo", at(33, 0.3), 2, 1.0), ("35-kid", at(34, 0.02), 1, 0.85), ("36-kid", at(35, 0.55), 1, 1.0), ("37-leo", at(36, 0.2), 1, 0.95), ("38-grandpa", at(37, 0.25), 1, 1.0)]
vox = np.zeros(int(END * SR) + 4 * SR)
for nm, t0, room, gain in VOICES:
    k = KIDS.get(nm); af = ["-af", f"asetrate={round(44100 * 2 ** (k / 12))},aresample={SR},atempo={1 / 2 ** (k / 12):.4f}"] if k else []
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VDIR / f"{nm}.mp3"), *af, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768.0
    x = filt(x, 90, 12000); x = x / max(1e-9, np.abs(x).max())
    if room == 1: x = verb(x, 0.4, 0.08, 200, 6000)                                  # the living room
    if room == 2: x = verb(x, 0.8, 0.12, 200, 6000)                                  # a burning street
    if room == 3:                                                                      # radio: narrow band, a little grit, crackle
        x = np.tanh(filt(x, 450, 2800) * 3.0) / np.tanh(3.0); x = x + filt(rng.standard_normal(len(x)), 1500, 5000) * 0.02
    if room == 4: x = verb(filt(x, 120, 3600), 0.3, 0.1, 200, 3000)                  # through the mask
    if room == 5:                                                                      # her own voice in the hall, then the call on the line
        cut = int((ST[22] - t0) * SR); ph = filt(x, 350, 3300); n = int(0.08 * SR); w = np.clip((np.arange(len(x)) - cut) / n, 0, 1)
        x = verb(x, 0.5, 0.08, 200, 6000)[: len(x)] * (1 - w) + ph * w
    if room == 6: x = filt(x, 120, 9000)                                              # close, dry, quiet
    x = x * gain
    i0 = int(t0 * SR); vox[i0: i0 + len(x)] += x[: len(vox) - i0]
    duck(t0 - 0.05, t0 + len(x) / SR + 0.1, -13)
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
for nm, t0, _, _ in VOICES:
    ia = int((t0 - 0.05) * SR); ib2 = ia + int(2.6 * SR); gv[max(0, ia): ib2] = -6
gv = np.convolve(gv, np.ones(int(0.25 * SR)) / int(0.25 * SR), "same")
sfx = sfx * (10 ** (gv / 20))[:, None]
V = np.stack([vox, vox], 1)
write(0.42 * mus + 0.34 * sfx + 0.74 * V, "mix")
write(0.7 * sfx + 0.75 * V, "mix-sfx", "acompressor=threshold=-30dB:ratio=5:attack=4:release=160:makeup=6,alimiter=limit=0.7:level=disabled")
