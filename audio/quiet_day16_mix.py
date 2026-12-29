"""Day 16 (I WON'T LET GO) sound: ELECTROSOULS cut (song 29.985 -> 91.86 s minus 2 quiet bars = 58.125 s, 128 BPM) + small real sounds on the
animation's own event times (shot starts from engine/quiet/day16-beats.ts). No voices: bubbles get a soft pop.
Plan (2026-12-28): park = birds + the little bike's wheels, a riser into the drop (9.375), the bell as he rides off alone;
the montage = one real sound per cut ON the beat (pencil scratches, school bell, candles, kick, wind, engine + indicator,
ratchet, applause, the bus, the hook clank, the clock); the mug shatter muffles the song and it stays muffled down the
corridor run; the rehab room is quiet (soft part), shuffle steps every 2 beats, a riser into the loud return (54.375),
the last line, the song fades over the last bar.
Sounds: D:/New Studio/_SoundLibrary/<name>.wav (Pixabay Content License, see audio/LICENSES.md); kick, indicator,
glass shards = procedural.
Usage: python -I audio/quiet_day16_mix.py <out.wav> [sfxonly]
"""
import sys, subprocess, json, os
import numpy as np

SR = 48000; TOTAL = 58.125; N = int(TOTAL * SR)
LIB = "D:/New Studio/_SoundLibrary/"; MUSIC = "public/quiet/day16/music.wav"
BEAT = 0.46875; BAR = 4 * BEAT
SEC = [3.75, 3.75, 1.875, 3.75, 1.875] + [BAR / 4] * 4 + [BAR] * 12 + [BAR, 2 * BAR, BAR, 2 * BAR, 2 * BAR, 2 * BAR]
ST = list(np.cumsum([0] + SEC))           # ST[i] = video start of shot i (0-based), ST[27] = 58.125 (under a minute)
rng = np.random.default_rng(16)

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
# --- procedural bits
def kick(t, g=.5):          # a foot on a football: short low thump + a leather slap
    n = int(.25 * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (90 * tt + 160 * (1 - np.exp(-tt * 40)) / 40)) * np.exp(-tt * 22) + 0.35 * rng.standard_normal(n) * np.exp(-tt * 90)
    put("kit", np.stack([x, x], 1), t, g)
def tick(t, g=.18):         # the car's indicator
    n = int(.05 * SR); tt = np.arange(n) / SR; x = (np.sin(2 * np.pi * 1800 * tt) + .6 * np.sin(2 * np.pi * 3100 * tt)) * np.exp(-tt * 140)
    put("kit", np.stack([x, x], 1), t, g)
def shards(t, g=.5):        # glass/ceramic breaking: a bright noise crack + scattered pings settling
    n = int(1.4 * SR); tt = np.arange(n) / SR
    crack = high(np.stack([rng.standard_normal(n)] * 2, 1), 2500) * np.exp(-tt * 30)[:, None]
    put("kit", crack, t, g)
    for k in range(14):
        d = abs(rng.normal(0.12, 0.18)); f = rng.uniform(2600, 6800); m = int(.25 * SR); u = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * u) * np.exp(-u * rng.uniform(25, 45)) * rng.uniform(.15, .45)
        put("kit", np.stack([x, x], 1), t + d, g, rng.uniform(-.6, .6))

# ================= 1-5 · the park =================
bed("amb", "birds_day", 0, ST[5], .32, fi=.6, fo=.3)
bed("kit", "bike_ride", 0.3, ST[4] + 1.6, .16, fi=1.0, fo=.6)          # the wheels + chain, all through the lesson
pop(BAR); pop(BAR + 2 * BEAT)                                           # "Don't let go!" / "I won't."
clip("kit", "riser", ST[3] - 4.0, 4.0, .35, fo=.05)                     # into the drop (9.375)
clip("kit", "whoosh_soft", ST[3] - .15, 1.0, .35)
clip("kit", "bike_bell", ST[3] + 1.0, 1.2, .28, p=.3)                   # ding! as he rides off alone
pop(ST[4] + .12); clip("kit", "kid_laugh", ST[4] + .25, 1.6, .32, fo=.5)   # "You let go!!"
# ================= 6-9 · the height marks: a pencil scratch ON every beat =================
for k in range(4): clip("kit", "pencil_write", ST[5 + k] + .02, .32, .55, off=.4 + .5 * k, fo=.08)
# ================= 10 · school gate =================
clip("kit", "shop_bell", ST[9], 1.6, .3, fo=.6); bed("amb", "birds_day", ST[9], ST[10], .2, fi=.1, fo=.2, off=9)
# ================= 11 · birthday: the blow ON b3, a laugh =================
clip("kit", "whoosh_soft", ST[10] + 2 * BEAT - .1, .8, .45, fc=2500); clip("kit", "kid_laugh", ST[10] + 3 * BEAT, 1.0, .28, off=1.0)
# ================= 12-13 · football + kite =================
bed("amb", "birds_day", ST[11], ST[13], .25, fi=.1, fo=.2, off=15)
kick(ST[11] + .01, .55); clip("kit", "kid_laugh", ST[11] + .8, 1.0, .25)
bed("amb", "wind_night", ST[12], ST[13], .45, fi=.2, fo=.25, off=6, fc=1800); clip("kit", "whoosh_soft", ST[12] + .5, 1.0, .35)
# ================= 14 · driving: engine + the indicator on the beats =================
clip("amb", "car_pass", ST[13], BAR, .3, fc=1200, fo=.3)
for k in range(4): tick(ST[13] + k * BEAT); tick(ST[13] + k * BEAT + .23, .12)
# ================= 15 · garage: ratchet clicks, the fist bump ON b3 =================
clip("kit", "ratchet", ST[14], 2 * BEAT - .1, .4, fo=.05); clip("kit", "cloth", ST[14] + 2 * BEAT - .05, .4, .3)
kick(ST[14] + 2 * BEAT, .18)
# ================= 16 · graduation: the cap toss ON b3, applause =================
clip("kit", "whoosh_soft", ST[15] + 2 * BEAT - .05, .9, .4); clip("amb", "applause_cheer", ST[15] + .2, BAR - .1, .35, off=1.0, fo=.4)
# ================= 17 · leaving: the bus, doors =================
clip("amb", "bus_stop", ST[16], BAR + .2, .4, off=14.0, fo=.5)
# ================= 18-19 · the bike on the hook, the clock =================
clip("kit", "tool_clank", ST[17] + .05, 1.2, .45)
bed("kit", "clock_tick", ST[18], ST[19] + .2, .45, fi=.05, fo=.25)
# ================= 20 · the mug: shatters (t + 0.14), the song drops out of focus =================
HIT = ST[19] + .14
clip("kit", "mug_set", HIT - .01, .5, .7); shards(HIT, .55); clip("kit", "boom_soft", HIT, 1.8, .35, fc=400)
# ================= 21 · the corridor run =================
hit("kit", "run_steps", ST[20], BAR, .45, k=3, fo=.2)
# ================= 22-27 · the rehab room =================
pop(ST[22] + BAR); pop(ST[23] + .25)                                    # "Don't let go!" / "I won't."
for k in range(int((ST[26] + BAR - ST[23]) / (2 * BEAT))):             # a shuffle step every 2 beats
    hit("kit", "footsteps_indoor", ST[23] + k * 2 * BEAT, .45, .3 if ST[23] + k * 2 * BEAT < ST[25] else .4, k=k, fo=.15)
clip("kit", "riser", ST[25] - 3.5, 3.5, .3, fo=.05)                     # into the loud return (54.375)
clip("kit", "kid_laugh", ST[25] + 1.3, 1.4, .18, fc=3000)
clip("kit", "whoosh_soft", ST[26] + .15, .8, .2, fc=2000); clip("kit", "whoosh_soft", ST[26] + 4 * BEAT + .15, .8, .25, fc=2000)

# ---------------- MIX ----------------
mus = read_any(MUSIC); CUT = (int(41.25 * SR), int(45.0 * SR))   # 2 quiet rehab bars out (bar 24 ~ bar 22: seamless)
xf = int(0.012 * SR); r = np.linspace(0, 1, xf)[:, None]                  # 12 ms crossfade at the splice (no click)
mus = np.concatenate([mus[:CUT[0]], mus[CUT[0]:CUT[0] + xf] * (1 - r) + mus[CUT[1]:CUT[1] + xf] * r, mus[CUT[1] + xf:]])[:N]; mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
g = env(N, [(0, .92), (HIT - .02, .92), (HIT, .6), (ST[21] - .3, .65), (ST[21], .95), (TOTAL, .95)])
wet = env(N, [(0, 0), (HIT - .01, 0), (HIT + .02, 1), (ST[21] - .5, .8), (ST[21] - .02, 0)])
music = (mus * (1 - wet)[:, None] + low(mus, 550) * wet[:, None]) * g[:, None]
mode = sys.argv[2] if len(sys.argv) > 2 else ""
mixd = BUS["kit"] + BUS["amb"] if mode == "sfxonly" else music + BUS["kit"] + BUS["amb"]
mixd *= env(N, [(0, 0), (0.02, 1), (TOTAL - BAR, 1), (TOTAL, 0)])[:, None]
mixd /= max(1e-9, np.abs(mixd).max()) / 0.95
out = sys.argv[1]; raw = out + ".raw.wav"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", raw], input=mixd.astype(np.float32).tobytes(), check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", af, "-ar", str(SR), out], check=True)
os.remove(raw); print("ok", out, "input", m["input_i"], "LUFS")
