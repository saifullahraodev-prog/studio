"""Grampsake Short #9 "The Storm Lantern" sound track (script.md, 33 shots, 93 beats = 56.94 s, engine/grampsake/lantern-beat.ts).
Song: the owner's "Zericxxn, vultury - MALEMO (Slowed)" (98 BPM), cut on bar lines: song beats 32-84 then 112-153 (30 ms crossfade),
muted from Short beat 56 (the light goes out) until the build at beat 60. Every hit below sits on a Short beat: at(b) = b * BEAT.
mix.wav = song + effects + voices; mix-sfx.wav = effects + voices only (Content ID claim possible on the song).
Real CC0 recordings only (tools/grampsake_sfx.py, audio/LICENSES.md).
Usage: python -I tools/grampsake_lantern_sfx.py  ->  public/grampsake/lantern/mix.wav + mix-sfx.wav  (-14 LUFS)"""
import re, subprocess, sys, wave
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from grampsake_sfx import *  # noqa: F401,F403
from grampsake_sfx import _bus
import numpy as np

BPM = 98.0; BEAT = 60 / BPM; T0 = 0.02; TOTAL_B = 93; END = TOTAL_B * BEAT
SEG = [(0, 32, 52), (52, 112, 41)]          # (short beat, song beat, beats)
b = lambda x: x * BEAT                      # Short beat -> seconds
start(END)
DUCK = []
def duck(a, z, db=-5): DUCK.append((a, z, db))
rng = np.random.default_rng(9)

# ---------------- sources ----------------
rain = load("rain-on-puddle_s1290.ogg"); wind = load("forest-wind-trees_s0904.ogg"); brook = load("brooklet_s0864.ogg"); sea = load("sea-waves_s0266.ogg")
spS = load("splash-small-1_s1529.ogg"); spB = load("splash-big-1_s1519.ogg"); bell = load("small-bell-1_s0292.ogg"); kids = load("children-in-the-street_s0370.ogg")
birds = load("birds-waking-4_s1906.ogg"); match = load("match-strike_s1271.flac"); fall = load("body-fall-1_s2452.ogg"); drops = load("drops-of-water-1_s1384.ogg")
wood = load("wooden-chair-falling-on-carpet_s0516.ogg"); heart = load("heart-beat-4_s1929.ogg"); breath = load("breathless-man_s1103.ogg"); boomF = load("explosion-far-away_s1023.ogg")
fireL = load("fire-foley-loop_s3322.flac"); crowd = load("crowd-50-60-people_s3515.ogg"); clock = load("clock-tic-tac-2_s2655.ogg"); window = load("window-open-close_s0039.ogg")
DIPS = [norm(g) for g in grains(spS, 0.3, 0.25, 0.01, 0.5, 0.01)] or [norm(spS[: int(0.6 * SR)])]
BEATS = [norm(g) for g in grains(heart, 0.4, 0.5, 0.01, 0.45, 0.01)] or [norm(heart[: int(0.5 * SR)])]
WOODS = [norm(g) for g in grains(wood, 0.35, 0.4, 0.01, 0.9, 0.01)] or [norm(wood[: int(1 * SR)])]
MATCH = [norm(g) for g in grains(match, 0.5, 1.0, 0.03, 1.2, 0.01)] or [norm(match[: int(1.2 * SR)])]
def stroke(t, g=0.3, pan=0.0, k=0):   # one oar catch: the blade bites (on the beat) + the drip off the recovery
    put(filt(pitch(DIPS[k % len(DIPS)], 0.85 + 0.05 * (k % 3)), 120, 9000), t - 0.02, g, pan)
    put(filt(seg(drops, 2 + (k % 9), 0.35), 400, 9000), t + 0.3, g * 0.25, pan)
def strokes(b0, b1, g=0.3, pan=0.0):
    for k, x in enumerate(np.arange(b0, b1, 1.0)): stroke(b(x), g, pan, k)
def thud(t, g=0.5, pan=0.0):          # wood hull against something
    put(filt(WOODS[0], 50, 3500), t, g, pan); put(filt(norm(fall), 40, 2500), t, g * 0.7, pan)
def storm(a, z, g=1.0):               # rain + wind + the moving flood water
    put(bed(filt(rain, 300, 12000), 3 + a % 20, z - a, 0.2, 0.4), a, 0.32 * g, -0.1)
    put(bed(filt(wind, 80, 6000), 20 + a % 60, z - a, 0.3, 0.5), a, 0.22 * g, 0.2)
    put(bed(filt(brook, 60, 3000), 5 + a % 30, z - a, 0.3, 0.5), a, 0.2 * g, 0.0)
    put(bed(filt(sea, 40, 900), 4 + a % 20, z - a, 0.3, 0.5), a, 0.2 * g, -0.2)

# ---------------- hook, today (b0-6) ----------------
put(bed(filt(rain, 200, 3500), 40, b(6) + 0.3, 0.2, 0.3), 0, 0.2, 0.3)                  # rain on the window glass (inside)
put(filt(MATCH[0], 200, 12000), b(1) - 0.08, 0.32, -0.2)                                  # the match flares on b1
put(fade(filt(seg(fireL, 2, 2.4), 300, 6000), 0.1, 0.8), b(1) + 0.2, 0.06, -0.2)         # the wick takes
put(bed(clock, 4, b(6), 0.3, 0.3), 0, 0.05, 0.4)
# ---------------- 1962, the flood (b6-16) ----------------
storm(b(6) - 0.2, b(52) + 0.2)
put(filt(norm(spB), 40, 8000), b(6) - 0.05, 0.6, 0.0); put(filt(norm(seg(boomF, 0.2, 2)), 30, 500), b(6), 0.35)   # the wave breaks over the bank
thud(b(7), 0.4, -0.3)                                                                      # it hits the fence
put(filt(WOODS[1 % len(WOODS)], 200, 6000), b(8), 0.25, 0.1)                               # the rope comes off the post
thud(b(9), 0.45, 0.1); put(filt(DIPS[0], 100, 6000), b(9) + 0.03, 0.4, 0.1)                # he lands in the boat
thud(b(10), 0.3, 0.4)                                                                      # the fence goes under
strokes(11, 13, 0.36)
put(fade(filt(seg(wind, 60, 1.2), 300, 7000), 0.05, 0.5), b(13) - 0.1, 0.25, 0.3)           # a gust round the roof
thud(b(15), 0.5, -0.1)                                                                     # the boat bumps the wall
# ---------------- the choice (b16-32, breakdown) ----------------
for k, x in enumerate((17, 17.5, 18, 18.5)): put(verb(filt(pitch(norm(bell), 0.6), 300, 5000), 1.6, 0.5)[: int(1.6 * SR)], b(x), 0.12, -0.6)  # the school bell, far
put(bed(filt(kids, 400, 2500), 6, b(19) - b(16), 0.3, 0.6), b(16), 0.08, -0.6)            # small voices far downstream
for x in range(19, 32, 1): put(filt(BEATS[x % len(BEATS)], 30, 600), b(x), 0.32 if x % 2 else 0.22, 0.0)   # his heartbeat, on the beat
duck(b(16), b(31.8), -4)                                                                   # the storm steps back: we are inside his head
put(filt(WOODS[0], 40, 2500), b(28), 0.25, 0.3)                                            # her boot plants on the bow
# ---------------- THE DROP (b32): the shove ----------------
put(filt(norm(fall), 30, 4000), b(32) - 0.01, 0.85, 0.2); thud(b(32), 0.7, 0.0)
put(filt(norm(spB), 40, 9000), b(32) + 0.05, 0.6, -0.2)                                    # the boat spins into the current
put(fade(filt(seg(sea, 10, 1.6), 60, 2500), 0.02, 0.8), b(32), 0.4, -0.3)
put(filt(MATCH[0], 200, 12000), b(37) - 0.08, 0.3, 0.3)                                    # the wick catches on b37
put(fade(filt(seg(fireL, 5, 1.6), 300, 6000), 0.1, 0.6), b(37) + 0.1, 0.08, 0.3)
# ---------------- the rescue (b38-52) ----------------
strokes(38, 40, 0.36, -0.1)
thud(b(41), 0.35, 0.2)                                                                     # the child lands in the boat
put(bed(filt(kids, 300, 5000), 12, b(43) - b(40), 0.1, 0.4), b(40), 0.1, 0.2)
put(filt(DIPS[1 % len(DIPS)], 80, 9000), b(43) - 0.05, 0.5, -0.2); put(filt(seg(breath, 0.6, 0.5), 300, 6000), b(43) + 0.05, 0.15, -0.2)  # the slip + the catch
strokes(44, 45, 0.42)
thud(b(45), 0.75, 0.3); put(filt(norm(seg(boomF, 0.2, 1.5)), 30, 600), b(45), 0.4, 0.3)   # the trunk, on b45
put(fade(filt(seg(wood, 2, 1.0), 200, 4000), 0.05, 0.4), b(45) + 0.15, 0.2, 0.4)          # it scrapes past
put(bed(filt(crowd, 200, 4000), 10, b(49) - b(47), 0.2, 0.5), b(47), 0.14, -0.4)           # the church hill
put(bed(filt(fireL, 200, 5000), 12, b(49) - b(47), 0.2, 0.5), b(47), 0.06, -0.5)          # torches
strokes(51, 52, 0.36)
# ---------------- the light goes out (b52-69) ----------------
put(bed(filt(rain, 300, 12000), 50, b(60) - b(52), 0.1, 0.3), b(52), 0.32, -0.1)
put(bed(filt(wind, 80, 6000), 120, b(56) - b(52) + 0.3, 0.2, 0.4), b(52), 0.3, 0.2)
put(fade(filt(seg(wind, 150, 1.8), 200, 7000), 0.3, 0.6), b(53) - 0.3, 0.5, 0.3)          # the gust on b53
put(fade(filt(seg(breath, 3.0, 0.5), 400, 7000), 0.05, 0.3), b(56) - 0.15, 0.08, 0.0)     # the flame dies
put(bed(filt(rain, 600, 9000), 60, b(69) - b(56), 0.4, 0.2), b(56), 0.18, 0.0)            # then only the rain
put(bed(filt(sea, 40, 600), 30, b(69) - b(57), 0.6, 0.3), b(57), 0.18, 0.0)               # dark water lapping the boat
# ---------------- slam (b69): he rows to her voice ----------------
put(filt(norm(spB), 40, 9000), b(69) - 0.03, 0.65, 0.0)
strokes(70, 72, 0.42)
put(fade(filt(seg(breath, 1.0, b(72) - b(69)), 120, 4000), 0.1, 0.4), b(69), 0.14, 0.0)
storm(b(69), b(72) + 0.3, 0.8)
# ---------------- dawn (b72-82) ----------------
put(bed(filt(sea, 40, 1500), 12, b(82) - b(72), 0.8, 0.8), b(72), 0.14, -0.2)             # still water
put(bed(filt(birds, 800, 12000), 60, b(82) - b(72) + 0.4, 1.2, 0.8), b(72), 0.12, 0.3)    # the first birds
put(bed(filt(drops, 500, 9000), 3, b(82) - b(72), 0.5, 0.6), b(72), 0.06, 0.4)            # the roof dripping
put(bed(filt(kids, 300, 6000), 2, b(82) - b(80), 0.3, 0.6), b(80), 0.12, -0.3)            # the children cheering far off
# ---------------- today (b82-93) ----------------
put(bed(filt(rain, 200, 3500), 20, END - b(82), 0.3, 1.2), b(82), 0.2, 0.3)
put(bed(clock, 14, END - b(82), 0.4, 1.0), b(82), 0.05, 0.4)
put(verb(filt(pitch(norm(bell), 1.5), 800, 12000), 1.2, 0.4)[: int(2.2 * SR)], b(89), 0.06, 0.5)   # the far light comes on, on b89

# ---------------- voices (ElevenLabs premade, free plan) ----------------
# kid = Jessica +3, Grandpa = George, young Tom = Liam, Rosie 12 = Laura +3, teacher = Matilda, the children = Jessica/Laura/Sarah +4 together
VDIR = ROOT / "videos" / "2027-01-04-gs-storm-lantern" / "voices"
PITCH = {"01-kid": 3, "31-kid": 3, "07-rosie": 3, "12-rosie": 3, "13-rosie": 3, "26-rosie": 3, "29-rosie": 3}
for n in ("24", "25"):
    for c in "abc": PITCH[f"{n}-kids-{c}"] = 4
# name, start (s), room (0 inside, 1 storm, 2 far child, 3 children far on the hill, 4 dawn), gain
VOICES = [("01-kid", 0.05, 0, 0.85), ("02-grandpa", None, 0, 1.0), ("07-rosie", b(13) + 0.02, 1, 0.9), ("10-tom", 12.1, 1, 0.9),
          ("12-rosie", b(32) + 0.06, 1, 1.0), ("13-rosie", 22.15, 1, 0.95), ("15-teacher", 24.55, 1, 0.85),
          ("24-kids-a", b(61) - 0.05, 3, 0.8), ("24-kids-b", b(61) - 0.02, 3, 0.7), ("24-kids-c", b(61) + 0.01, 3, 0.7),
          ("25-kids-a", b(65) - 0.05, 3, 1.0), ("25-kids-b", b(65) - 0.01, 3, 0.9), ("25-kids-c", b(65) + 0.02, 3, 0.9),
          ("26-rosie", b(68) + 0.06, 2, 0.7), ("29-rosie", 47.3, 4, 0.85), ("29-tom", 48.25, 4, 0.9),
          ("31-kid", 50.4, 0, 0.85), ("32-grandpa", 52.5, 0, 1.0), ("33-grandpa", 55.35, 0, 1.0)]
vox = np.zeros(int(END * SR) + 4 * SR)
def trim(x, thr=0.02):
    e = np.convolve(np.abs(x), np.ones(480) / 480, "same"); i = np.where(e > thr * e.max())[0]
    return x[max(0, i[0] - 960): i[-1] + 2400] if len(i) else x
prev_end = 0.0
TIMES = {}
for nm, t0, room, gain in VOICES:
    k = PITCH.get(nm); af = ["-af", f"asetrate={round(44100 * 2 ** (k / 12))},aresample={SR},atempo={1 / 2 ** (k / 12):.4f}"] if k else []
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VDIR / f"{nm}.mp3"), *af, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768.0
    x = trim(filt(x, 90, 12000)); x = x / max(1e-9, np.abs(x).max())
    if t0 is None: t0 = prev_end + 0.12                                            # Grandpa answers straight after the kid
    if room == 1: x = verb(x, 0.9, 0.12, 200, 6000)                                # outside in the storm
    if room == 2: x = verb(filt(x, 300, 3200), 2.2, 0.55, 300, 3000)              # far away across black water
    if room == 3: x = verb(filt(x, 200, 6000), 1.6, 0.3, 200, 5000)               # the hill, shouting out over the river
    if room == 4: x = verb(x, 0.6, 0.08, 200, 6000)
    x = x * gain
    i0 = int(t0 * SR); vox[i0: i0 + len(x)] += x[: len(vox) - i0]
    prev_end = t0 + len(x) / SR; TIMES[nm] = (round(t0, 2), round(prev_end, 2))
    duck(t0 - 0.05, prev_end + 0.1, -9 if room == 3 else -12)
vox = vox[: int(END * SR)]
print("voices:", TIMES)

# ---------------- music + mixes ----------------
def lufs(path):
    m = subprocess.run(["ffmpeg", "-v", "info", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1])
def write(mix, name, pre=""):
    raw = ROOT / ".cache" / "tmp" / f"gs-lantern-{name}.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
    mix = mix / max(1e-9, np.abs(mix).max()) * 0.89
    with wave.open(str(raw), "wb") as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype(np.int16).tobytes())
    if pre:
        cmp = raw.with_name(raw.stem + "-c.wav"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", pre, str(cmp)], check=True); raw = cmp
    I = lufs(raw); out = ROOT / "public" / "grampsake" / "lantern" / f"{name}.wav"; out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", f"volume={-14 - I:.2f}dB,aresample=192000,alimiter=limit={0.66 if pre else 0.84}:attack={1 if pre else 3}:release=120:level=disabled,aresample=48000", "-ar", "48000", "-ac", "2", str(out)], check=True)
    print("ok", out, f"{END:.2f}s, raw {I} LUFS")

song = Path("D:/New Studio/_SoundLibrary/Zericxxn, vultury - MALEMO (Slowed).mp3")
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(song), "-f", "s16le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
full = np.frombuffer(pcm, np.int16).astype(np.float64).reshape(-1, 2) / 32768.0
N = int(END * SR); mus = np.zeros((N + SR, 2)); xf = int(0.03 * SR)
for sb, songb, nb in SEG:
    a = int((T0 + songb * BEAT) * SR); n = int(nb * BEAT * SR) + xf; piece = full[a: a + n].copy(); o = int(sb * BEAT * SR)
    piece[:xf] *= np.linspace(0, 1, xf)[:, None]; piece[-xf:] *= np.linspace(1, 0, xf)[:, None]
    mus[o: o + len(piece)] += piece[: len(mus) - o]
mus = mus[:N]
g = np.zeros(N)
for a, z, db in DUCK:
    ia, ib = int(a * SR), int(z * SR); g[max(0, ia): ib] = np.minimum(g[max(0, ia): ib], db)
k = int(0.3 * SR); g = np.convolve(g, np.ones(k) / k, "same")
mus *= (10 ** (g / 20))[:, None]
m0, m1 = int(b(56) * SR), int(b(60) * SR); r = int(0.25 * SR)                  # the song dies with the flame, back with the build
mus[m0 - r: m0] *= np.linspace(1, 0, r)[:, None] ** 2; mus[m0: m1] = 0; mus[m1: m1 + int(0.06 * SR)] *= np.linspace(0, 1, int(0.06 * SR))[:, None]
mus[-int(2.2 * SR):] *= (np.linspace(1, 0, int(2.2 * SR)) ** 1.5)[:, None]
mus = mus / max(1e-9, np.abs(mus).max())
sfx = np.stack([_bus["L"], _bus["R"]], 1)[:N]
sfx = sfx / max(1e-9, np.abs(sfx).max())
gv = np.zeros(N)
for nm, (t0, t1) in TIMES.items():
    gv[max(0, int((t0 - 0.05) * SR)): int((t1 + 0.1) * SR)] = -6
gv = np.convolve(gv, np.ones(int(0.25 * SR)) / int(0.25 * SR), "same")
sfx = sfx * (10 ** (gv / 20))[:, None]
V = np.stack([vox, vox], 1)
write(0.42 * mus + 0.36 * sfx + 0.74 * V, "mix")
write(0.7 * sfx + 0.75 * V, "mix-sfx", "acompressor=threshold=-30dB:ratio=5:attack=4:release=160:makeup=6,alimiter=limit=0.7:level=disabled")
