"""Day 17 (THE LAST DANCE) sound: VIDEOCLUB "Amour plastique" cut (song 102.42 -> 156.33 s = 53.91 s, 120.2 BPM) + soft real
sounds on the animation's own event times (shot starts from engine/quiet/day17-beats.ts). No voices: bubbles get a soft pop.
Plan (2026-12-28):
  care home  = vinyl crackle under the needle drop, the clock strikes 3 ON the beats, slipper shuffles ON every dance beat,
               a shimmer for the ghost shoes, a riser into the montage (16 s)
  montage    = one real sound per cut: dance-hall crowd, the twirl whoosh, wedding bells + cheer + wings, the toaster pop,
               rain + splashes ON the beats, the girl's giggle + claps ON the beats, two soft hits for the cakes;
               the first sign: the song goes muffled (her memory slipping) and only opens again on the crash (32 s)
  her room   = a door creak, a bubble pop, then quiet; his room: the chair, the cat purrs
  corridor   = the song sounds like it comes from his room (muffled), slow steps; it opens fully when her slippers tap
  the end    = a riser into the last crash, the twirl, the song fades over the last bar
Sounds: D:/New Studio/_SoundLibrary/<name>.wav (Pixabay Content License, see audio/LICENSES.md);
vinyl crackle, clock chime, shimmer, bells, toaster pop, rain, claps, purr = procedural.
Usage: python -I audio/quiet_day17_mix.py <out.wav> [sfxonly]
"""
import sys, subprocess, json, os
import numpy as np

SR = 48000; BEAT = 60 / 120.2; BAR = 4 * BEAT; TOTAL = 27 * BAR; N = int(TOTAL * SR)
LIB = "D:/New Studio/_SoundLibrary/"; MUSIC = "public/quiet/day17/music.wav"
SEC = [BAR, BAR, 2 * BAR, BAR, BAR, 2 * BAR] + [BAR] * 6 + [BAR / 2, BAR / 2, BAR] + [BAR] * 4 + [2 * BAR, BAR, BAR] + [BAR] * 3
ST = list(np.cumsum([0] + SEC))           # ST[i] = video start of shot i (0-based); ST[25] = 53.91
rng = np.random.default_rng(17)

def read_any(path):
    cmd = ["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "s16le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).reshape(-1, 2) / 32768.0
_c = {}
def snd(n):
    if n not in _c: _c[n] = read_any(LIB + n + ".wav")
    return _c[n]
def env(n, pts):
    t = np.arange(n) / SR; g = np.full(n, float(pts[0][1]))
    for (a, p), (b, q) in zip(pts, pts[1:]):
        m = (t >= a) & (t < b); u = (t[m] - a) / max(1e-9, b - a); g[m] = p + (q - p) * u * u * (3 - 2 * u); g[t >= b] = q
    return g
def low(x, fc):
    f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(np.fft.rfft(x, axis=0) / np.sqrt(1 + (f / fc) ** 4)[:, None], len(x), axis=0)
def high(x, fc):
    f = np.fft.rfftfreq(len(x), 1 / SR); h = (f / fc) ** 2 / np.sqrt(1 + (f / fc) ** 4); return np.fft.irfft(np.fft.rfft(x, axis=0) * h[:, None], len(x), axis=0)
def pan(x, p): return x * np.array([min(1, 1 - p), min(1, 1 + p)])
def onsets(n, thr=0.25, gap=0.25):
    x = np.abs(snd(n)).max(1); k = int(0.01 * SR); e = np.array([x[i:i + k].max() for i in range(0, len(x) - k, k)])
    out, last = [], -9
    for i in range(1, len(e)):
        if e[i] > thr * e.max() and e[i - 1] <= thr * e.max() and i * 0.01 - last > gap: out.append(i * 0.01); last = i * 0.01
    return out or [0.0]

BUS = {k: np.zeros((N, 2)) for k in ("kit", "amb")}
def put(bus, x, t, g=1.0, p=0.0):
    b = BUS[bus]; i = int(round(t * SR)); j = 0
    if i < 0: j, i = -i, 0
    if i >= N: return
    x = x[j:j + N - i]; b[i:i + len(x)] += pan(x, p) * g
def lead(n):
    x = snd(n); return x[max(0, int(np.argmax(np.abs(x).max(1) > .12 * np.abs(x).max())) - 120):]
def clip(bus, n, t, d, g, off=None, p=0.0, fo=0.12, fc=None):
    x = lead(n) if off is None else snd(n)[max(0, int(off * SR) - 120):]
    x = x[:int(d * SR)]
    if fc: x = low(x, fc)
    L = len(x) / SR; put(bus, x * env(len(x), [(0, 0), (0.004, 1), (max(0.005, L - fo), 1), (L, 0)])[:, None], t, g, p)
def bed(bus, n, t0, t1, g, fi=0.3, fo=0.4, off=0.0, fc=None):
    L = int((t1 - t0) * SR); x = snd(n)[int(off * SR):]; x = np.tile(x, (L // len(x) + 1, 1))[:L]
    if fc: x = low(x, fc)
    put(bus, x * env(L, [(0, 0), (fi, g), (t1 - t0 - fo, g), (t1 - t0, 0)])[:, None], t0)
HITS = {}
def hit(bus, n, t, d, g, k=0, **kw):
    o = HITS.setdefault(n, onsets(n)); clip(bus, n, t, d, g, off=o[k % len(o)], **kw)
def pop(t, g=.2): clip("kit", "pop_bubble", t, .3, g)
def st2(x): return np.stack([x, x], 1)
# --- procedural bits
def crackle(t0, t1, g=.12):          # vinyl: soft hiss + sparse clicks
    n = int((t1 - t0) * SR); x = low(high(st2(rng.standard_normal(n)), 3000), 9000) * .05
    for _ in range(int((t1 - t0) * 14)):
        i = rng.integers(0, n - 200); x[i:i + 60] += st2(rng.standard_normal(60) * np.exp(-np.arange(60) / 8)) * rng.uniform(.3, 1)
    put("amb", x * env(n, [(0, 0), (.05, 1), (t1 - t0 - .8, 1), (t1 - t0, 0)])[:, None], t0, g)
def thump(t, g=.3, f0=70):           # a soft low knock (needle drop, a foot, a cat landing)
    n = int(.25 * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (f0 * tt + 120 * (1 - np.exp(-tt * 40)) / 40)) * np.exp(-tt * 26) + .2 * rng.standard_normal(n) * np.exp(-tt * 120)
    put("kit", st2(x), t, g)
def bell(t, f, g=.25, d=2.4, p=0.0):  # a struck bell: inharmonic partials, slow decay
    n = int(d * SR); tt = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * k) for r, a, k in [(1, 1, 1.6), (2.0, .5, 2.4), (2.76, .35, 3.2), (5.4, .2, 5), (.5, .3, 1.2)])
    x *= 1 - np.exp(-tt * 400); put("kit", st2(x) * .3, t, g, p)
def shimmer(t, g=.2):                # the ghost shoes: a rising, soft sparkle
    for k, f in enumerate([1568, 1976, 2349, 2637, 3136]): bell(t + k * .09, f, g * (.8 - .1 * k), 1.6, p=-.4 + .2 * k)
def toaster(t, g=.45):               # the spring lever + the toast jumping
    n = int(.4 * SR); tt = np.arange(n) / SR
    click = rng.standard_normal(n) * np.exp(-tt * 260); boing = np.sin(2 * np.pi * (520 * tt + 80 * np.sin(2 * np.pi * 18 * tt) / (2 * np.pi * 18))) * np.exp(-tt * 9) * .5
    put("kit", st2(high(st2(click), 1500)[:, 0] + boing), t, g); thump(t + .01, .2, 110)
def rain(t0, t1, g=.3):
    n = int((t1 - t0) * SR); x = low(high(np.stack([rng.standard_normal(n), rng.standard_normal(n)], 1), 900), 7000) * .25
    for _ in range(int((t1 - t0) * 60)):
        i = rng.integers(0, n - 400); u = np.arange(400) / SR; x[i:i + 400] += st2(np.sin(2 * np.pi * rng.uniform(2500, 5000) * u) * np.exp(-u * 300)) * rng.uniform(.05, .2)
    put("amb", x * env(n, [(0, 0), (.15, 1), (t1 - t0 - .25, 1), (t1 - t0, 0)])[:, None], t0, g)
def clap(t, g=.3):
    n = int(.12 * SR); tt = np.arange(n) / SR; x = high(st2(rng.standard_normal(n) * np.exp(-tt * 60)), 900)
    put("kit", x, t, g, .35)
def purr(t0, t1, g=.25):             # the cat: a low rumble, 25 Hz flutter, in and out with its breath
    n = int((t1 - t0) * SR); tt = np.arange(n) / SR
    x = low(st2(rng.standard_normal(n)), 220)[:, 0] * (0.55 + 0.45 * np.sin(2 * np.pi * 25 * tt)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.9 * tt) ** 2)
    put("amb", st2(x) * env(n, [(0, 0), (.3, 1), (t1 - t0 - .3, 1), (t1 - t0, 0)])[:, None] * 3, t0, g)
def shuffle(t, g=.16, k=0): hit("kit", "footsteps_indoor", t - .03, .32, g, k=k, fc=1600, fo=.12)
def step(t, g=.2, k=0): hit("kit", "footsteps_indoor", t, .3, g, k=k, fc=2400, fo=.1)

# ================= 1-6 · the care home =================
crackle(0, ST[6], .5)
thump(.1, .35, 60)                                                     # the needle drops ON the crash
for k in range(3): bell(ST[1] + k * BEAT, 523.25, .22, 2.2)            # the clock strikes three
clip("kit", "chair_creak", ST[1] + .5, .9, .28, fo=.3)                 # he gets up out of the armchair
clip("kit", "cloth", ST[1] + .95, .4, .18)                             # the bow
for k in range(int((ST[6] - ST[2]) / BEAT)):                           # his slippers, ON every dance beat
    tb = ST[2] + k * BEAT
    if not (ST[3] <= tb < ST[4]): shuffle(tb, .2 if ST[4] <= tb < ST[5] else .14, k)
for k, tw in enumerate([.25, .7, 1.15, 1.55]): step(ST[2] + tw, .12, k + 3)   # the nurse walks into the doorway
pop(ST[3] + .1)                                                        # "Every day at 3..."
shimmer(ST[4] + .2, .22)                                               # the ghost shoes appear
clip("kit", "riser", ST[6] - 4.0, 4.0, .32, fo=.05)                    # into the bright part (16 s)
clip("kit", "whoosh_soft", ST[6] - .2, 1.0, .3)
# ================= 7-15 · fifty years =================
clip("amb", "applause_cheer", ST[6], BAR, .12, off=6.0, fc=700, fo=.4)      # a dance-hall crowd, far away
clip("kit", "whoosh_soft", ST[7] - .05, .9, .3, fc=3000); clip("kit", "whoosh_soft", ST[7] + 3 * BEAT - .05, .6, .22, fc=3000)
for k, f in enumerate([659.25, 523.25, 587.33, 392.0]): bell(ST[8] + k * BEAT, f, .2, 2.0, p=.3)   # wedding bells
clip("amb", "applause_cheer", ST[8] + 2 * BEAT - .1, 2 * BEAT + .2, .3, off=1.0, fo=.3)
hit("kit", "cloth", ST[8] + 2 * BEAT, .5, .3); hit("kit", "cloth", ST[8] + 2 * BEAT + .15, .5, .25, k=1)   # wings
toaster(ST[9] + 2 * BEAT - .02); clip("kit", "kid_laugh", ST[9] + 2 * BEAT + .25, .9, .14, fc=2500)    # her laugh at the pop
rain(ST[10], ST[11] + .1, .3)
clip("kit", "whoosh_soft", ST[10] + .05, .8, .35)                       # the umbrella flies
for k in range(1, 4): hit("kit", "water_splash", ST[10] + k * BEAT, .35, .2, k=k, fo=.15)
clip("kit", "kid_laugh", ST[11] + .2, 1.6, .3, fo=.4)
for k in range(4): clap(ST[11] + k * BEAT, .32)
thump(ST[12], .14, 55); clip("kit", "whoosh_soft", ST[12] - .08, .5, .2)  # flash: 25
thump(ST[13], .14, 50); clip("kit", "whoosh_soft", ST[13] - .08, .5, .2)  # flash: 50
# ================= 16-19 · the room next door =================
clip("kit", "chair_creak", ST[15] + .05, 1.0, .25, fc=2500, fo=.4)    # her door
for k, tw in enumerate([.3, .75, 1.2]): step(ST[15] + tw, .14, k)
pop(ST[16] + .05)                                                      # "Who are you?"
clip("kit", "chair_creak", ST[18] + .05, .8, .22, fo=.3)               # he sits down, alone
thump(ST[18] + 1.35, .12, 90); purr(ST[18] + 1.4, ST[19] + .6, .4)
# ================= 20-22 · the music reaches her =================
for k in range(6): step(ST[19] + .2 + k * .47, .13, k); step(ST[19] + .42 + k * .47, .1, k + 7)
for k in range(2): step(ST[20] + k * BEAT, 1.6, k)                      # her slippers tap ON the beat
for k in range(2, 4): shuffle(ST[20] + k * BEAT, 1.0, k)                # ... then the step
hit("kit", "cloth", ST[21] + .8, .4, .2); thump(ST[21] + 1.2, .1, 100)  # the cat jumps off
# ================= 23-25 · the last dance =================
clip("kit", "chair_creak", ST[22] + .2, .8, .24, fo=.3)               # he stands
clip("kit", "riser", ST[23] - 2.0, 2.0, .26, fo=.05)
clip("kit", "whoosh_soft", ST[23] - .05, .9, .26, fc=3000)            # the twirl ON the crash
for k in range(int((TOTAL - ST[22] - BAR) / BEAT)):
    tb = ST[22] + k * BEAT
    if not (ST[23] <= tb < ST[23] + 2 * BEAT): shuffle(tb, .12, k)

# ---------------- MIX ----------------
mus = read_any(MUSIC)[:N]; mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
# the music: muffled while her memory slips (shot 15) until the crash; "from his room" through shots 19-20, open when she taps
wet = env(N, [(0, 0), (ST[14] + BEAT, 0), (ST[14] + 1.6 * BEAT, .85), (ST[15] - .03, .85), (ST[15], 0),
              (ST[18] + .5, 0), (ST[19], .6), (ST[20] - .3, .6), (ST[20] + .25, 0)])
g = env(N, [(0, .95), (ST[14] + BEAT, .95), (ST[14] + 1.6 * BEAT, .75), (ST[15] - .03, .75), (ST[15], .95), (ST[19], .8), (ST[20] + .25, .95), (TOTAL, .95)])
music = (mus * (1 - wet)[:, None] + low(mus, 600) * wet[:, None]) * g[:, None]
mode = sys.argv[2] if len(sys.argv) > 2 else ""
if mode == "levels":
    fx = BUS["kit"] + BUS["amb"]; db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    for k in range(27):
        a, b = int(k * BAR * SR), int((k + 1) * BAR * SR); print(k, round(db(music[a:b]), 1), round(db(fx[a:b]), 1), round(db(fx[a:b]) - db(music[a:b]), 1))
    sys.exit()
mixd = BUS["kit"] + BUS["amb"] if mode == "sfxonly" else music + BUS["kit"] + BUS["amb"]
mixd *= env(N, [(0, 0), (0.01, 1), (TOTAL - BAR, 1), (TOTAL, 0)])[:, None]
mixd /= max(1e-9, np.abs(mixd).max()) / 0.95
out = sys.argv[1]; raw = out + ".raw.wav"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", raw], input=mixd.astype(np.float32).tobytes(), check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", af, "-ar", str(SR), out], check=True)
os.remove(raw); print("ok", out, "input", m["input_i"], "LUFS")
