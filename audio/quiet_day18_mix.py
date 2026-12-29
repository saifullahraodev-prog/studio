"""Day 18 (NOT ONE ARROW) sound: ilyhiryu "smezir_2 (Slowed)" cut (song 2.539 -> 55.28 s = 52.74 s, 100.1 BPM, 22 bars, one
shot per bar) + sounds on the animation's own event times (day18-scenes.tsx / day18-arrowtest.tsx; shot i starts at i * BAR).
Voices: the owner's ElevenLabs mp3s in Day18_NotOneArrow/3_audio/voices/<name>.mp3 are placed automatically when present
(the music ducks under each line); missing ones are listed and skipped.
Plan (2026-12-29):
  the build   = dawn wind + banners, shield rattle + the helmet slip, the sword rings out, a bow creaks ON every beat as each
                row draws, the sword clanks into the dirt (b1) and the armour thuds (b3), a sleeve grab
  the volley  = strings snap on LOOSE, a huge rising rush of arrows that HANGS in the song's silences, then the DROP:
                a thunk ON every beat and half-beat, the shafts buzz; the fly-by past his nose; the ring round his feet
  the cymbal  = a fire roar ON the cymbal, burning arrows land around him, one dirt footstep ON every beat
  the reveal  = a heartbeat ON the beats on the young archer; the flashback: the music goes soft and far (memory), birds,
                a village; a whoosh back into now; SHOOT HIM; the bow is lowered
  the payoff  = bows clatter row by row ON the beats, the general's bow creaks, CRACK + slow-mo (music ducks and dulls),
                armour clanks as the army kneels ON the beats, the boy's running steps, the song fades over the last bar
Sounds: D:/New Studio/_SoundLibrary/<name>.wav (Pixabay Content License, see audio/LICENSES.md); thunks, volley rush, fire,
string snap, heartbeat, wood crack, sword ring, clatter = procedural.
Usage: python -I audio/quiet_day18_mix.py <out.wav> [sfxonly|levels]
"""
import sys, subprocess, json, os
import numpy as np

SR = 48000; BEAT = 0.5993; BAR = 4 * BEAT; TOTAL = 22 * BAR; N = int(TOTAL * SR)
LIB = "D:/New Studio/_SoundLibrary/"; MUSIC = "public/quiet/day18/music.wav"; VOX = "D:/New Studio/Day18_NotOneArrow/3_audio/voices/"
ST = [i * BAR for i in range(23)]          # ST[i] = video start of shot i (0-based); ST[7] = the DROP, ST[11] = the cymbal
def b(k): return (k - 1) * BEAT
rng = np.random.default_rng(18)

def read_any(path):
    cmd = ["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "s16le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).reshape(-1, 2) / 32768.0
_c = {}
def snd(n):
    if n not in _c: x = read_any(LIB + n + ".wav"); _c[n] = x / max(1e-9, np.abs(x).max()) * .9   # every sound to the same peak
    return _c[n]
def env(n, pts):
    t = np.arange(n) / SR; g = np.full(n, float(pts[0][1]))
    for (a, p), (q_, q) in zip(pts, pts[1:]):
        m = (t >= a) & (t < q_); u = (t[m] - a) / max(1e-9, q_ - a); g[m] = p + (q - p) * u * u * (3 - 2 * u); g[t >= q_] = q
    return g
def low(x, fc):
    f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(np.fft.rfft(x, axis=0) / np.sqrt(1 + (f / fc) ** 4)[:, None], len(x), axis=0)
def high(x, fc):
    f = np.fft.rfftfreq(len(x), 1 / SR); h = (f / fc) ** 2 / np.sqrt(1 + (f / fc) ** 4); return np.fft.irfft(np.fft.rfft(x, axis=0) * h[:, None], len(x), axis=0)
def pan(x, p): return x * np.array([min(1, 1 - p), min(1, 1 + p)])
def st2(x): return np.stack([x, x], 1)

BUS = {k: np.zeros((N, 2)) for k in ("kit", "amb", "vox")}
def put(bus, x, t, g=1.0, p=0.0):
    bb = BUS[bus]; i = int(round(t * SR)); j = 0
    if i < 0: j, i = -i, 0
    if i >= N: return
    x = x[j:j + N - i]; bb[i:i + len(x)] += pan(x, p) * g
def lead(n):
    x = snd(n); return x[max(0, int(np.argmax(np.abs(x).max(1) > .12 * np.abs(x).max())) - 120):]
def clip(bus, n, t, d, g, off=None, p=0.0, fo=0.12, fc=None, hc=None):
    x = lead(n) if off is None else snd(n)[max(0, int(off * SR) - 120):]
    x = x[:int(d * SR)]
    if fc: x = low(x, fc)
    if hc: x = high(x, hc)
    L = len(x) / SR; put(bus, x * env(len(x), [(0, 0), (0.004, 1), (max(0.005, L - fo), 1), (L, 0)])[:, None], t, g, p)
def bed(bus, n, t0, t1, g, fi=0.3, fo=0.4, off=0.0, fc=None):
    L = int((t1 - t0) * SR); x = snd(n)[int(off * SR):]; x = np.tile(x, (L // len(x) + 1, 1))[:L]
    if fc: x = low(x, fc)
    put(bus, x * env(L, [(0, 0), (fi, g), (t1 - t0 - fo, g), (t1 - t0, 0)])[:, None], t0)

# ---------------- procedural pieces ----------------
def thump(t, g=.3, f0=70, d=.25):          # a low knock
    n = int(d * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (f0 * tt + 120 * (1 - np.exp(-tt * 40)) / 40)) * np.exp(-tt * 26) + .2 * rng.standard_normal(n) * np.exp(-tt * 120)
    put("kit", st2(x), t, g)
def thunk(t, g=.5, p=0.0, fire=False):    # an arrow into dry dirt: tick + thud + the shaft buzzing (wobble 9e^-6t sin 48t)
    n = int(.5 * SR); tt = np.arange(n) / SR
    tick = high(st2(rng.standard_normal(n) * np.exp(-tt * 700)), 2500)[:, 0] * .8
    thud = np.sin(2 * np.pi * (rng.uniform(85, 120) * tt)) * np.exp(-tt * 38) * .9
    dirt = low(st2(rng.standard_normal(n) * np.exp(-tt * 45)), 1800)[:, 0] * .5
    f = rng.uniform(150, 210); buzz = np.sin(2 * np.pi * f * tt) * np.abs(np.sin(2 * np.pi * 24 * tt)) * np.exp(-tt * 6) * .18
    x = tick + thud + dirt + buzz
    if fire: x += low(st2(rng.standard_normal(n)), 900)[:, 0] * np.exp(-tt * 5) * .25
    put("kit", st2(x), t, g, p)
def snap(t, g=.4, p=0.0):                 # a bow string released
    n = int(.35 * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * 95 * tt) * np.exp(-tt * 22) + .4 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 30) + high(st2(rng.standard_normal(n) * np.exp(-tt * 300)), 1500)[:, 0] * .5
    put("kit", st2(x), t, g, p)
def rush(t0, t1, peak, g=.5, hang=None):  # a swarm of arrows: band noise swelling to `peak`, flutter; optional hang [(a,b,level)]
    n = int((t1 - t0) * SR); tt = np.arange(n) / SR
    x = high(low(np.stack([rng.standard_normal(n), rng.standard_normal(n)], 1), 2600), 500)
    x *= (0.75 + 0.25 * np.sin(2 * np.pi * 17 * tt))[:, None] * (0.8 + 0.2 * np.sin(2 * np.pi * 7.3 * tt + 1))[:, None]
    pts = [(0, 0), (peak - t0, 1)] + (hang or []) + [(t1 - t0, 0)]
    put("amb", x * env(n, pts)[:, None], t0, g)
def flyby(t, g=.5, p=-.3):                # one arrow past the ear: a fast swish, doppler down
    n = int(.45 * SR); tt = np.arange(n) / SR; c = .18
    e = np.exp(-((tt - c) / .05) ** 2); x = high(low(st2(rng.standard_normal(n)), 4000), 900)[:, 0] * e
    x += np.sin(2 * np.pi * (900 * tt - 1200 * np.maximum(0, tt - c) ** 2)) * e * .2
    put("kit", st2(x), t - c, g, p)
def roar(t0, d, g=.5):                    # the fire: a low roar with crackles
    n = int(d * SR); tt = np.arange(n) / SR
    x = low(np.stack([rng.standard_normal(n), rng.standard_normal(n)], 1), 500) * 1.5
    for _ in range(int(d * 40)):
        i = rng.integers(0, n - 300); x[i:i + 300] += st2(rng.standard_normal(300) * np.exp(-np.arange(300) / 30)) * rng.uniform(.1, .5)
    put("amb", x * env(n, [(0, 0), (.08, 1), (d * .5, .55), (d, 0)])[:, None], t0, g)
def heart(t, g=.5):                       # lub-dub
    for dt, a in ((0, 1), (.16, .65)):
        n = int(.22 * SR); tt = np.arange(n) / SR
        put("kit", st2(low(st2(np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 22)), 180)[:, 0]), t + dt, g * a)
def crack(t, g=.8):                       # the bow splitting: a sharp wooden crack + a splinter tail
    n = int(.9 * SR); tt = np.arange(n) / SR
    x = high(st2(rng.standard_normal(n) * np.exp(-tt * 90)), 700)[:, 0] * 1.2 + np.sin(2 * np.pi * 160 * tt) * np.exp(-tt * 30) * .8
    for _ in range(14):
        i = rng.integers(int(.02 * SR), int(.35 * SR)); x[i:i + 200] += rng.standard_normal(200) * np.exp(-np.arange(200) / 25) * rng.uniform(.2, .6)
    put("kit", st2(x), t, g)
def ring(t, g=.25, f=2200):               # the sword: a bright metal ring
    n = int(1.4 * SR); tt = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * k) for r, a, k in [(1, 1, 3), (1.51, .5, 4), (2.34, .3, 6)])
    x *= 1 - np.exp(-tt * 200); put("kit", st2(x) * .25, t, g)
def clatter(t, g=.35, k=6, spread=.18):   # wooden bows hitting the ground, a few at a time
    for j in range(k):
        n = int(.18 * SR); tt = np.arange(n) / SR; f = rng.uniform(300, 650)
        x = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 45) + high(st2(rng.standard_normal(n) * np.exp(-tt * 120)), 1200)[:, 0] * .5
        put("kit", st2(x), t + rng.uniform(0, spread), g * rng.uniform(.5, 1), rng.uniform(-.6, .6))
def dirtstep(t, g=.4):
    n = int(.25 * SR); tt = np.arange(n) / SR
    x = low(st2(rng.standard_normal(n) * np.exp(-tt * 30)), 1400)[:, 0] + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 30) * .6
    put("kit", st2(x), t, g)
def creak(t, d, g, k=0): clip("kit", "chair_creak", t, d, g, off=0.3 + 1.7 * (k % 4), fc=3500, fo=.15)   # the bow drawn
def metal(t, g=.3, fc=None): clip("kit", "tool_clank", t, .6, g, fc=fc, fo=.2)

# ================= 1-6 · the build =================
bed("amb", "wind_night", 0, ST[7] + .2, .35, fi=.8, fo=.5, off=3.0)
for k in range(3): clip("kit", "cloth", ST[0] + .4 + k * .7, .6, .12, off=.2 * k, p=.4)        # the banners
for k in range(8): clip("kit", "tool_clank", ST[1] + k * .29, .12, .05, fc=2500)                # the shield rattles in his hands
metal(ST[1] + b(3) - .03, .28)                                                                   # the helmet slips
ring(ST[2] + .15, .55); clip("kit", "whoosh_soft", ST[2] - .05, .5, .25)                        # the sword up
for k in range(4): creak(ST[3] + b(k + 1) - .15, .55, .22 + .07 * k, k)                         # each row draws ON its beat
thump(ST[3] + b(4) + .05, .25, 55)
clip("kit", "whoosh_soft", ST[4] + .05, .3, .12, fc=3000); metal(ST[4] + .33, .45); thump(ST[4] + .33, .2, 90)   # sword into dirt
clip("kit", "cloth", ST[4] + b(3) - .15, .4, .25); clip("kit", "body_fall", ST[4] + b(3) + .15, .6, .4, fo=.25)  # armour off + down
clip("kit", "cloth", ST[5] + .02, .4, .25)                                                       # he grabs the sleeve
clip("kit", "cloth", ST[5] + b(2), .4, .2, off=.5)
# ================= 7-11 · LOOSE, the silence, the DROP =================
for k in range(7): snap(ST[6] + .02 + k * .025, .22, p=-.6 + .2 * k)                            # every string at once
rush(ST[6], ST[7] + .15, ST[6] + .9, .55, hang=[(1.4, .45), (2.2, .6), (3.6, .55)])             # the cloud, hanging in the silence
for j in range(8):                                                                               # the drop: ON every beat + half
    tj = ST[7] + j * BEAT / 2; kk = 9 if j == 0 else (3 if j % 2 else 5)
    for q in range(kk): thunk(tj + rng.uniform(-.02, .02), .55 if q == 0 else .22, p=rng.uniform(-.7, .7))
thump(ST[7], .5, 45, .6)
rush(ST[8], ST[9], ST[8] + .3, .25, hang=[(1.5, .7)])                                           # rain past behind his face
flyby(ST[8] + b(3), .7, p=.2)                                                                    # one past his nose
for k in range(8): thunk(ST[9] + k * BEAT / 2, .6, p=(-1) ** k * .4)                            # the ring round his feet
clip("kit", "tool_clank", ST[10] + .15, .3, .12, fc=1800)                                       # the boy's shield edge
# ================= 12-16 · the cymbal, the reveal =================
roar(ST[11], 2.4, .7); clip("kit", "whoosh_soft", ST[11] - .1, 1.0, .5); thump(ST[11], .5, 40, .7)
for q in range(26): thunk(ST[11] + .25 + rng.uniform(0, 1.2), .18, p=rng.uniform(-.8, .8), fire=True)   # burning arrows land
for k in range(4): dirtstep(ST[11] + b(k + 1) + .02, .35)                                       # one step ON every beat
for k in range(4): heart(ST[12] + b(k + 1), .55)                                                # the archer's heartbeat
creak(ST[12] + .1, 2.2, .12, 2)
clip("kit", "whoosh_soft", ST[13] - .15, 1.0, .35)                                               # into the memory
bed("amb", "birds_day", ST[13], ST[15], .25, fi=.4, fo=.3, off=4.0)
clip("kit", "cloth", ST[14] + .25, .4, .2); clip("kit", "cloth", ST[14] + b(3) - .05, .6, .28, off=.6)   # hand to chest, the scarf
clip("kit", "whoosh_soft", ST[15] - .1, .8, .45); thump(ST[15], .35, 50, .5)                     # the white flash back
creak(ST[15] + b(3) - .1, .5, .18, 1); clip("kit", "cloth", ST[15] + b(3) + .1, .4, .2)           # the bow lowered
# ================= 17-22 · the payoff =================
for k in range(4): clatter(ST[16] + b(k + 1) + .18, .32 + .05 * k, k=5 + k)                     # row by row, ON the beats
clip("kit", "cloth", ST[17] + .1, .4, .3); clip("kit", "whoosh_soft", ST[17] + .05, .4, .2, fc=3000)   # he rips the bow away
creak(ST[17] + b(3) - .2, 1.0, .42, 3)
clip("kit", "whoosh_soft", ST[18] - .05, .25, .35, hc=1200)                                     # the arrow in
crack(ST[18] + .1, .6); thump(ST[18] + .1, .45, 38, .9); clip("kit", "boom_soft", ST[18] + .1, 1.6, .22, fo=.6)
for k in range(4):                                                                               # the army kneels ON the beats
    tk = ST[19] + b(k + 1) + .15
    for q in range(4): clip("kit", "tool_clank", tk + rng.uniform(0, .12), .4, .24, fc=2500, p=rng.uniform(-.6, .6))
    clip("kit", "cloth", tk, .4, .16, off=.3 * k)
bed("amb", "wind_night", ST[19], TOTAL, .22, fi=1.0, fo=1.5, off=12.0)
for k in range(7): dirtstep(ST[20] + .05 + k * .17, .22)                                        # the boy runs up
# ---------------- voices (the owner's ElevenLabs lines, placed when the files exist) ----------------
VOICES = [("boy_1", ST[1] + .15), ("general_1", ST[2] + b(3) - .05), ("old_1", ST[5] + b(2) + .3), ("general_2", ST[6]),
          ("general_3", ST[10] + b(3) - .05), ("old_2", ST[13] + b(2) + .2), ("old_3", ST[14] + .35), ("general_4", ST[15] + .05),
          ("boy_2", ST[20] + .2), ("old_4", ST[20] + b(3) + .15)]
VOPT = {"general_2": (.65, 1.0),   # keep only the first "LOOSE!" (the take shouts it twice), cut short
        "boy_2": (None, 1.12)}     # a touch quicker so the old man's answer never steps on it
duck = np.zeros(N); missing = []
for name, t in VOICES:
    path = next((VOX + name + e for e in (".mp3", ".wav", ".m4a") if os.path.exists(VOX + name + e)), None)
    if not path: missing.append(name); continue
    cut, tempo = VOPT.get(name, (None, 1.0))
    if tempo != 1.0:                                                     # pitch-safe speed-up through ffmpeg atempo
        tmp = os.path.join(os.environ.get("TEMP", "."), f"d18_{name}_tempo.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-af", f"atempo={tempo}", tmp], check=True); path = tmp
    v = read_any(path); a = np.abs(v).max(1); v = v[max(0, int(np.argmax(a > .05 * a.max())) - 240):]   # trim leading silence
    if cut: n = int(cut * SR); v = v[:n].copy(); f = int(.04 * SR); v[-f:] *= np.linspace(1, 0, f)[:, None]
    v = v / max(1e-9, np.sqrt(np.mean(v ** 2))) * .12; put("vox", v, t)
    i0, i1 = int(t * SR), min(N, int(t * SR) + len(v)); duck[max(0, i0 - int(.08 * SR)):i1] = 1
if missing: print("voices not found yet:", ", ".join(missing))
k = int(.12 * SR); duck = np.convolve(duck, np.ones(k) / k, "same")

# ---------------- MIX ----------------
KIT, AMB = 2.0, 1.4
mus = read_any(MUSIC)[:N]; mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
# the flashback (shots 14-15): soft + far; the slow-mo after the split (shot 19): dull + down
wet = env(N, [(0, 0), (ST[13] - .05, 0), (ST[13] + .3, .8), (ST[15] - .1, .8), (ST[15], 0), (ST[18] + .1, 0), (ST[18] + .2, .9), (ST[18] + 1.6, .9), (ST[19], 0)])
g = env(N, [(0, .95), (ST[13], .95), (ST[13] + .3, .7), (ST[15] - .1, .7), (ST[15], .95), (ST[18] + .1, .95), (ST[18] + .2, .55), (ST[18] + 1.6, .6), (ST[19], .95), (TOTAL, .95)])
g = g * (1 - .45 * duck)
music = (mus * (1 - wet)[:, None] + low(mus, 700) * wet[:, None]) * g[:, None]
mode = sys.argv[2] if len(sys.argv) > 2 else ""
fx = BUS["kit"] * KIT + BUS["amb"] * AMB
if mode == "levels":
    db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    for i in range(22):
        a_, b_ = int(i * BAR * SR), int((i + 1) * BAR * SR); print(i + 1, round(db(music[a_:b_]), 1), round(db(fx[a_:b_]), 1), round(db(fx[a_:b_]) - db(music[a_:b_]), 1))
    sys.exit()
mixd = fx + BUS["vox"] if mode == "sfxonly" else music + fx + BUS["vox"]
mixd *= env(N, [(0, 0), (0.01, 1), (TOTAL - .02, 1), (TOTAL, 0)])[:, None]
mixd /= max(1e-9, np.abs(mixd).max()) / 0.95
out = sys.argv[1]; raw = out + ".raw.wav"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", raw], input=mixd.astype(np.float32).tobytes(), check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", af, "-ar", str(SR), out], check=True)
os.remove(raw); print("ok", out, "input", m["input_i"], "LUFS")
