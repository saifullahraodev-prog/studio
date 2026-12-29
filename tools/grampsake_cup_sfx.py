"""Grampsake Short #7 "The Victory Cup" sound track.
Song: "smezir_2 (Slowed)" (ilyhiryu, owner's file) 0:03.028 -> +56.2 s, baked into mix.wav. It runs full through the party and the
bomber, CUTS TO SILENCE on the bomb (Short 0:43.06) and comes back muffled (low-passed, quiet) for Grandpa today (0:47.8).
mix-sfx.wav = effects + voices only (to add the song in the Shorts editor instead: a Content ID claim is possible if baked in).
Real CC0 recordings only (tools/grampsake_sfx.py, audio/LICENSES.md). Shot starts follow engine/grampsake/cup-beat.ts.
Usage: python -I tools/grampsake_cup_sfx.py  ->  public/grampsake/cup/mix.wav + mix-sfx.wav  (-14 LUFS)"""
import re, subprocess, sys, wave
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
from grampsake_sfx import _bus
import numpy as np

BEAT = 60 / 100.35; HB = 2 * BEAT; SONG_AT = 3.028
UNITS = [3, 3, 2, 1, 2, 1, 2, 1, 1, 2, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2, 3]
D = [u * HB for u in UNITS]; ST = [sum(D[:i]) for i in range(len(D))]; END = sum(D)
DROP, BOMB, BACK = ST[7], ST[21], ST[23]
at = lambda i, u: ST[i] + u * D[i]
start(END)
DUCK = []
def duck(a, b, db=-5): DUCK.append((a, b, db))

# ---------------- sources ----------------
clock = load("clock-tic-tac-2_s2655.ogg"); cup = load("cup-on-a-table_s0627.ogg"); wind = load("forest-wind-trees_s0904.ogg")
boomF = load("explosion-far-away_s1023.ogg"); boom2 = load("explosion-2_s1808.ogg"); rifle = load("rifle-shot-1_s2853.ogg")
crowd = load("crowd-50-60-people_s3515.ogg"); fire = load("fire-big-branching_s0987.flac"); match = load("match-strike_s1271.flac")
snow = load("steps-in-snow-3_s3363.ogg"); splash = load("splash-small-1_s1529.ogg")
pA = load("airplane-pass-1_s3004.ogg"); pB = load("airplane-pass-5_s3008.ogg"); gas = load("gasoline-fire-2_s1341.ogg")
yeah = load("shouts-and-applauses-of-teens-2_s0237.ogg"); clap = load("applause-from-40-people-7_s3523.ogg"); brook = load("brooklet_s0864.ogg")
tin = load("tin-can-1_s0246.ogg"); pour = load("cold-water-in-mug-1_s1156.ogg"); whis = load("plastic-whistle-1_s1017.ogg")
BOOMS = [norm(g) for g in grains(boomF, 0.35, 1.0, 0.03, 2.2, 0.02)] or [norm(boomF[: int(3 * SR)])]
SHOTS = [norm(g) for g in grains(rifle, 0.4, 0.5, 0.005, 1.2, 0.004)] or [norm(rifle[: int(1.2 * SR)])]
TINS = [norm(g) for g in grains(tin, 0.35, 0.06, 0.003, 0.35, 0.003)] or [norm(tin[: int(0.4 * SR)])]
STEPS = [norm(g) for g in grains(snow, 0.3, 0.25, 0.01, 0.3, 0.01)]
MEN = norm(pitch(yeah, 0.84))  # teens' "yeah!" a little lower = young soldiers
def far_boom(t, g=0.16, k=0, pan=0.0, hi=900): put(filt(BOOMS[k % len(BOOMS)], 30, hi), t, g, pan)
def glide(x, k0, k1):  # real whistle, its pitch sliding from k0 to k1 (resampling speed)
    sp = np.linspace(k0, k1, int(len(x) / max(k0, k1)))
    pos = np.cumsum(sp); pos = pos[pos < len(x) - 1]; i = pos.astype(int); f = pos - i
    return x[i] * (1 - f) + x[i + 1] * f
def clink(t, g=0.3, n=4, pan=0.0):  # tin cups knocking together: a quick cluster of tin hits
    for j in range(n): put(filt(pitch(TINS[j % len(TINS)], 1.25 + 0.12 * j), 400, 9000), t + 0.018 * j + 0.006 * (j % 2), g * (1 - 0.12 * j), pan + 0.15 * (j - n / 2) / n)

# ---------------- 1-2 today ----------------
put(bed(clock, 4, ST[3] + 0.2, 0.3, 0.3), 0, 0.07, 0.3)
put(fade(filt(seg(cup, 0.0, 0.4), 100, 6000), 0.002, 0.2), at(1, 0.08), 0.18, 0.1)       # the cup changes hands
# ---------------- 3-6 1944, the field (the last shots of the battle die away) ----------------
put(bed(filt(wind, 150, 4000), 10, ST[7] - ST[2] + 0.5, 0.2, 0.6), ST[2], 0.10)
for k, (u, g) in enumerate(((0.1, 0.24), (0.45, 0.18), (0.85, 0.12))): far_boom(at(2, u), g, k, (-0.4, 0.3, -0.1)[k])
for k, u in enumerate((0.2, 0.7)): put(verb(filt(SHOTS[k % len(SHOTS)], 200, 3000), 1.2, 0.5), at(3, u), 0.10, (0.5, -0.4)[k])   # far rifle shots, fading
put(fade(filt(MEN, 150, 9000), 0.02, 0.8), at(4, 0.6), 0.22, -0.2)                        # 5: the boys start to cheer
put(fade(filt(MEN, 150, 9000), 0.02, 1.0), at(5, 0.02), 0.42, 0.1)                        # 6: out of the trench
put(fade(filt(seg(clap, 1.5, 3.5), 200, 8000), 0.3, 1.2), at(5, 0.2), 0.16, -0.2)
# ---------------- 7 the match ----------------
put(bed(filt(crowd, 150, 5000), 3, D[6] + 0.3, 0.3, 0.3), ST[6], 0.06)
put(filt(norm(match), 200, 10000), at(6, 0.5), 0.32, -0.2)
# ---------------- 8-15 THE DROP: the party ----------------
put(fade(filt(norm(seg(gas, 0.3, 3.0)), 60, 9000), 0.005, 1.5), DROP - 0.04, 0.55, 0.0)   # the bonfire roars up on the drop
put(fade(filt(MEN, 120, 9000), 0.01, 1.0), DROP, 0.5, -0.1)
put(fade(filt(seg(clap, 2.0, 5.0), 150, 9000), 0.1, 1.6), DROP + 0.1, 0.22, 0.2)
put(bed(filt(fire, 80, 7000), 4, ST[15] - DROP + 0.4, 0.3, 0.6), DROP, 0.16, -0.2)         # fire bed through the party
put(bed(filt(crowd, 150, 6000), 10, ST[15] - DROP + 0.4, 0.4, 0.6), DROP, 0.12, 0.2)      # the camp talking, laughing
clink(at(8, 0.38), 0.4, 5)                                                                 # 9: five cups
for k, u in enumerate((0.1, 0.6)): put(fade(filt(MEN, 150, 9000), 0.02, 0.6), at(9, u), 0.16, (-0.5, 0.5)[k])   # 10: dancing whoops
put(fade(filt(MEN, 150, 9000), 0.02, 0.6), at(10, 0.7), 0.2, 0.3)                         # 11: the arm-wrestle crowd
put(fade(filt(seg(pour, 0.4, D[11] + 0.3), 200, 9000), 0.05, 0.3), at(11, 0.05), 0.34, 0.1)   # 12: the pour
put(fade(filt(MEN, 120, 9000), 0.01, 1.0), at(12, 0.4), 0.42, 0.0); clink(at(12, 0.5), 0.26, 6, 0.1)   # 13: TO VICTORY!
for j, t in enumerate(np.arange(at(14, 0.55), at(14, 0.98), 0.36)): put(filt(STEPS[j % len(STEPS)], 100, 6000), t, 0.22, 0.4)     # 15: Eddie walks off
put(fade(filt(seg(tin, 0, 0.3), 200, 8000), 0.002, 0.15), at(14, 0.3), 0.18, -0.2)        # the bucket handle
# ---------------- 16-21 the stream, the bomber ----------------
put(bed(filt(brook, 120, 9000), 5, ST[21] - ST[15] + 0.2, 0.4, 0.05), ST[15], 0.26, 0.1)
put(bed(filt(crowd, 150, 1500), 30, ST[21] - ST[15], 0.4, 0.05), ST[15], 0.07, -0.6)      # the party, far away, muffled
for k, u in enumerate((0.3, 0.75)): put(fade(filt(MEN, 150, 1500), 0.02, 0.6), at(15, u) + k * 0.3, 0.06, -0.6)
put(filt(norm(splash), 200, 8000), at(15, 0.45), 0.2, 0.2)                                  # the bucket goes in
L = ST[21] - ST[16] + 0.3                                                                   # the bomber's drone: two prop recordings, low, growing
for k, (rec, pk, pan) in enumerate(((pA, 0.56, -0.3), (pB, 0.64, 0.3), (pA, 0.5, 0.0))):
    x = filt(pitch(rec, pk), 35, 2200); n = int(L * SR); y = np.zeros(n); m = len(x)
    for o in range(0, n, int(m * 0.6)):                                                     # overlap passes so it never stops
        z = fade(norm(x), 1.0, 1.5)[: n - o]; y[o: o + len(z)] += z
    env = np.linspace(0.15, 1.0, n) ** 1.6; env[int((at(17, 0.4) - ST[16]) * SR):] = np.maximum(env[int((at(17, 0.4) - ST[16]) * SR):], 0.9)
    put(norm(y) * env, ST[16], 0.16, pan)
wl = filt(glide(filt(seg(whis, 2.0, 3.2), 300, 8000), 0.82, 0.42), 300, 6000)               # 20-21: the bomb's whistle, falling
wl = wl[: int((BOMB - at(19, 0.05)) * SR)]; wl = norm(wl) * np.linspace(0.3, 1.0, len(wl)) ** 1.5
put(fade(verb(wl, 0.9, 0.25), 0.05, 0.02), at(19, 0.05), 0.22, 0.1)
put(filt(norm(splash), 200, 8000), at(20, 0.22), 0.16, 0.4)                                 # 21: the bucket dropped
for j, t in enumerate(np.arange(at(20, 0.2), BOMB - 0.05, 0.19)): put(filt(STEPS[j % len(STEPS)], 100, 6000), t, 0.3, -0.1)       # running
# ---------------- 22-24 THE BOMB: one boom, then silence ----------------
HIT = np.zeros(int(END * SR) + 6 * SR)                                                      # the bomb on its own bus (louder than everything)
def hit(x, t, g): i = int(t * SR); HIT[i: i + len(x)] += x[: len(HIT) - i] * g
hit(filt(norm(boom2), 40, 7000), BOMB, 1.0)
hit(filt(BOOMS[0], 40, 1500), BOMB + 0.03, 0.8)
hit(fade(norm(filt(seg(boomF, 0.3, 5.0), 45, 1400)), 0.05, 3.0), BOMB + 0.25, 0.45)         # the rumble rolling away (audible on phones)
put(bed(filt(wind, 150, 2500), 40, BACK - BOMB + D[23] + 0.5, 2.0, 1.5), BOMB + 1.2, 0.10, -0.2)   # 23: only the wind
put(bed(filt(fire, 100, 3000), 30, D[22] + D[23], 0.8, 1.0), ST[22], 0.05, 0.4)            #      embers
put(fade(filt(seg(cup, 0.0, 0.4), 100, 5000), 0.002, 0.2), at(23, 0.15), 0.2, 0.0)          # 24: he lifts the cup from the ash
# ---------------- 25-26 today ----------------
put(bed(clock, 10, D[24] + D[25] + 0.2, 0.6, 0.8), ST[24], 0.06, 0.3)

# ---------------- voices (ElevenLabs premade, free plan): the kid = Jessica pitched up, Grandpa = George, Sarge = Harry, Tommy = Liam, Eddie = Will ----------------
VDIR = ROOT / "videos" / "2027-01-01-gs-victory-cup" / "voices"
VOICES = [("01-kid", 0.2, 0), ("02-grandpa", ST[1] + 0.05, 0), ("05-sarge", ST[4] + 0.08, 1), ("13-sarge", at(12, 0.12), 1), ("14-tommy", at(13, 0.22), 1),
          ("15-tommy", at(14, 0.04), 1), ("21-eddie", at(20, 0.22), 1), ("25-grandpa", at(24, 0.1), 0), ("26-grandpa", at(25, 0.02), 0)]
vox = np.zeros(int(END * SR) + 4 * SR)
for nm, t0, out in VOICES:
    kid = ["-af", f"asetrate={round(44100 * 2 ** (3 / 12))},aresample={SR},atempo={1 / 2 ** (3 / 12):.4f}"] if nm.endswith("kid") else []   # Jessica +3 semitones = a child
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VDIR / f"{nm}.mp3"), *kid, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768.0
    x = filt(x, 90, 12000); x = x / max(1e-9, np.abs(x).max())
    if out: x = verb(x, 0.7, 0.12, 200, 6000)                                               # outdoors: a touch of open air
    i0 = int(t0 * SR); vox[i0: i0 + len(x)] += x
    duck(t0 - 0.05, t0 + len(x) / SR + 0.1, -8)
vox = vox[: int(END * SR)]

# ---------------- music + mixes ----------------
def lufs(path):
    m = subprocess.run(["ffmpeg", "-v", "info", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1])
def write(mix, name, pre=""):
    raw = ROOT / ".cache" / "tmp" / f"gs-cup-{name}.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
    mix = mix / max(1e-9, np.abs(mix).max()) * 0.89
    with wave.open(str(raw), "wb") as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
    if pre:
        cmp = raw.with_name(raw.stem + "-c.wav"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", pre, str(cmp)], check=True); raw = cmp
    I = lufs(raw); out = ROOT / "public" / "grampsake" / "cup" / f"{name}.wav"; out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", f"volume={-14 - I:.2f}dB,aresample=192000,alimiter=limit={0.66 if pre else 0.84}:attack={1 if pre else 3}:release=120:level=disabled,aresample=48000", "-ar", "48000", "-ac", "2", str(out)], check=True)
    print("ok", out, f"{END:.2f}s, raw {I} LUFS")

song = ROOT / "music" / "ilyhiryu - smezir_2 (Slowed).mp3"
pcm = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{SONG_AT:.3f}", "-i", str(song), "-f", "s16le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
mus = np.frombuffer(pcm, np.int16).astype(np.float64).reshape(-1, 2) / 32768.0
N = int(END * SR); mus = mus[:N]
if len(mus) < N: mus = np.vstack([mus, np.zeros((N - len(mus), 2))])
g = np.zeros(N)
for a, b, db in DUCK:
    ia, ib = int(a * SR), int(b * SR); g[max(0, ia): ib] = np.minimum(g[max(0, ia): ib], db)
k = int(0.3 * SR); g = np.convolve(g, np.ones(k) / k, "same")
mus *= (10 ** (g / 20))[:, None]
# the bomb: hard cut to silence; back at BACK muffled (low-passed, -5 dB), fading in
ib, ik = int((BOMB - 0.01) * SR), int(BACK * SR)
mus[ib:ik] = 0
back = np.stack([filt(mus[ik:, 0], None, 950, 4), filt(mus[ik:, 1], None, 950, 4)], 1) * 10 ** (-5 / 20)
nf = int(1.8 * SR); back[:nf] *= (np.linspace(0, 1, nf) ** 2)[:, None]; mus[ik:] = back
mus[: int(0.03 * SR)] *= np.linspace(0, 1, int(0.03 * SR))[:, None]
mus[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))[:, None]
mus = mus / max(1e-9, np.abs(mus[:ib]).max())
sfx = np.stack([_bus["L"], _bus["R"]], 1)[:N]
sfx = sfx / max(1e-9, np.abs(sfx).max())
gv = np.zeros(N)                                                              # effects step back under the voices too
for nm, t0, _ in VOICES:
    ia = int((t0 - 0.05) * SR); ib2 = ia + int(2.5 * SR); gv[max(0, ia): ib2] = -6
gv = np.convolve(gv, np.ones(int(0.25 * SR)) / int(0.25 * SR), "same")
sfx = sfx * (10 ** (gv / 20))[:, None]
V = np.stack([vox, vox], 1); H = np.stack([HIT[:N], HIT[:N]], 1) / max(1e-9, np.abs(HIT).max())
write(0.42 * mus + 0.36 * sfx + 0.62 * V + 0.8 * H, "mix")
write(0.7 * sfx + 0.75 * V + 0.9 * H, "mix-sfx", "acompressor=threshold=-30dB:ratio=5:attack=4:release=160:makeup=6,alimiter=limit=0.7:level=disabled")
