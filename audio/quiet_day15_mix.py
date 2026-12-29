"""Day 15 (TWO DOG TAGS) sound: the owner's song (55 s cut) + effects on the animation's own event times.
Plan (2026-12-27): kitchen = song on top + small real sounds (cups, pour, the tag chain); the flashback bleeds in under
shot 4 (distant guns, a swell into the white-out); the ramp slam on the drop (bt 9) opens the battle (bed + shells +
splashes + bullets, song a little lower); slow-mo muffle on Grandpa's hit; after the big blast (bt 22) the ears ring and
everything is muffled, then comes slowly back; SMASH CUT at bt 24: the battle stops dead, song low + soft, only the cup
slide, the tag on the table, the chair. No voices (bubbles only).
Sounds: D:/New Studio/_SoundLibrary/<name>.wav (Pixabay Content License, see audio/LICENSES.md).
Usage: python -I audio/quiet_day15_mix.py <out.wav> [nomusic|sfxonly]
"""
import sys, subprocess, json
import numpy as np

SR = 48000; TOTAL = 55.0; N = int(TOTAL * SR)
LIB = "D:/New Studio/_SoundLibrary/"; MUSIC = "public/quiet/day15/music.wav"
BEAT = 60 / 111.77; BAR = 4 * BEAT
def bt(bar, beat=1): return (bar - 1) * BAR + (beat - 1) * BEAT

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
def pan(x, p): return x * np.array([min(1, 1 - p), min(1, 1 + p)])
def onsets(n, thr=0.25, gap=0.25):
    """start times (s) of the separate hits inside a recording (splashes, steps, clinks)"""
    x = np.abs(snd(n)).max(1); k = int(0.01 * SR); e = np.array([x[i:i + k].max() for i in range(0, len(x) - k, k)])
    out, last = [], -9
    for i in range(1, len(e)):
        if e[i] > thr * e.max() and e[i - 1] <= thr * e.max() and i * 0.01 - last > gap: out.append(i * 0.01); last = i * 0.01
    return out or [0.0]

BUS = {k: np.zeros((N, 2)) for k in ("kit", "war", "fx")}
def put(bus, x, t, g=1.0, p=0.0):
    b = BUS[bus]; i = int(round(t * SR)); j = 0
    if i < 0: j, i = -i, 0
    x = x[j:j + N - i]; b[i:i + len(x)] += pan(x, p) * g
def lead(n):
    x = snd(n); return x[max(0, int(np.argmax(np.abs(x).max(1) > .12 * np.abs(x).max())) - 120):]
def clip(bus, n, t, d, g, off=None, p=0.0, fo=0.12, fc=None, rate=1.0):
    x = lead(n) if off is None else snd(n)[max(0, int(off * SR) - 120):]
    if rate != 1.0:   # pitch/speed change (slow-mo = lower + longer)
        idx = np.arange(0, len(x) - 1, rate); x = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    x = x[:int(d * SR)]
    if fc: x = low(x, fc)
    L = len(x) / SR; put(bus, x * env(len(x), [(0, 0), (0.004, 1), (max(0.005, L - fo), 1), (L, 0)])[:, None], t, g, p)
def bed(bus, n, t0, t1, g, fi=0.3, fo=0.4, off=0.0, fc=None):
    L = int((t1 - t0) * SR); x = snd(n)[int(off * SR):]; x = np.tile(x, (L // len(x) + 1, 1))[:L]
    if fc: x = low(x, fc)
    put(bus, x * env(L, [(0, 0), (fi, g), (t1 - t0 - fo, g), (t1 - t0, 0)])[:, None], t0)
HITS = {}
def hit(bus, n, t, d, g, k=0, **kw):
    """one separate hit k from a multi-hit recording"""
    o = HITS.setdefault(n, onsets(n)); clip(bus, n, t, d, g, off=o[k % len(o)], **kw)
def pop(t): clip("kit", "pop_bubble", t, .3, .22)
def chain(t, g=.25, k=0, p=0.0): hit("kit", "watch_clasp", t - .01, .35, g, k, p=p, fo=.15)
def cloth(t, g=.3, k=0, bus="war"): hit(bus, "cloth", t - .05, .5, g, k, fo=.2)
def boom(t, g): clip("war", "boom_soft", t, 2.4, g); clip("war", "sub_drop", t, 2.6, g * .8)

# ---------------- KITCHEN (0 - 17.2) ----------------
chain(0.25, .22, 0); chain(0.62, .16, 1)                     # tags lifted off the chest (spring from 0.2 s)
pop(bt(2))                                                   # "Grandpa... why do you wear TWO?"
b1 = bt(3, 2); clip("kit", "mug_set", b1 - .02, 1.0, .45)   # cup 1 set down ON bar 3 b2
clip("kit", "mug_set", b1 + .6, .6, .18, fc=3000)            # his hand takes the pot
clip("kit", "pour_tea", bt(4, 1), .72, .5, off=0.9, fo=.15)  # pour cup 1
clip("kit", "pour_tea", bt(4, 3), .66, .45, off=1.6, fo=.15) # pour cup 2
clip("kit", "mug_set", bt(5) - .16, .8, .35, fc=4000)        # pot back down
pop(bt(5, 3))                                                # "This one isn't mine."
chain(bt(6) - .05, .3, 2); chain(bt(6) + .12, .14, 3)        # the tag turns to show the red thread (lands ON bt 6)
pop(bt(7))                                                   # "We were nineteen."
# the war bleeds into the kitchen under shot 4, then a swell into the white-out
bed("war", "gun_far_bursts", bt(7), bt(9) - .1, .22, fi=2.5, fo=.05, fc=900)
sw = lead("shell_near")[:int(1.9 * SR)][::-1]; sw = low(sw, 2500)
put("war", sw * env(len(sw), [(0, 0), (1.5, 1), (1.9, 1)])[:, None], bt(9) - 1.9, .35)

# ---------------- THE BEACH (17.2 - 49.4) ----------------
SLAM = bt(9)
clip("war", "shell_hard", SLAM, 2.2, .9); boom(SLAM, .7)     # the ramp slams down ON the drop
hit("war", "water_splash", SLAM + .04, 1.0, .55, 0)
bed("war", "war_field", SLAM, bt(24), .55, fi=.05, fo=.02)   # the battle, all the way to the smash cut
bed("war", "wade_water", SLAM, bt(10), .25, fi=.3, fo=.2, fc=2000)   # sea slapping the boat
cloth(bt(9, 3), .35, 0); cloth(bt(9, 4), .3, 1)              # Tommy, then Grandpa rise
clip("war", "bullet_by", bt(9, 2) + .2, .8, .35, p=.5)
# shot 6 wade: one footfall per beat, each a splash
for k in range(5): hit("war", "water_splash", bt(10) + k * BEAT, .55, .5 - .04 * k, k + 1, p=-.15 + .08 * k)
bed("war", "wade_water", bt(10), bt(11), .35, fi=.1, fo=.1)
clip("war", "bullet_by2", bt(10, 3) + .1, .6, .35, p=-.6)
# shot 7 the shell: dive, land
clip("war", "shell_near", bt(11), 3.0, .95); boom(bt(11), .6)
clip("war", "body_fall", bt(11, 3), .8, .55, p=-.2); clip("war", "body_fall", bt(11, 3) + .05, .8, .45, p=.2)
# shot 8 behind the hedgehog: the two taps on the tag, "STAY BEHIND ME!"
chain(bt(12), .3, 4); chain(bt(12) + BEAT / 2, .25, 5); pop(bt(12, 2))
clip("war", "rifle_far", bt(12, 3), 1.5, .4, p=.6)
# shot 9 sprint: two footfalls per beat
st = HITS.setdefault("run_steps", onsets("run_steps", .3, .15))
for k in range(8): clip("war", "run_steps", bt(13) + k * BEAT / 2, .25, .4, off=st[k % len(st)], fo=.08, p=.1 * (-1) ** k)
clip("war", "bullet_by", bt(13, 2) + .1, .8, .4, p=-.5); clip("war", "bullet_by2", bt(13, 4), .6, .35, p=.6)
# shot 10 Grandpa is hit: crack, then hit-stop + slow-mo (low, slow sounds) to the landing ON bt(14,4)
clip("fx", "rifle_far", bt(14), 1.2, .7); clip("fx", "bullet_by2", bt(14) - .05, .5, .5)
clip("fx", "body_fall", bt(14, 4), 1.4, .7, rate=.6, fc=1800); clip("fx", "sub_drop", bt(14, 4), 2.0, .5)
clip("fx", "drag_dirt", bt(14, 2), 1.2, .15, rate=.5, fc=1200)   # the rifle tumbling, slowed
# shot 11 POV: Tommy turns, runs back
cloth(bt(15, 2), .35, 2)
for k in range(5): clip("war", "run_steps", bt(15, 2) + .12 + k * BEAT / 2, .25, .25 + .05 * k, off=st[(k + 3) % len(st)], fo=.08)
# shot 12 the drag: one pull per beat
dg = HITS.setdefault("drag_dirt", onsets("drag_dirt", .3, .3))
for k in range(4): clip("war", "drag_dirt", bt(16) + k * BEAT - .03, .5, .5, off=dg[k % len(dg)], fo=.15)
# shot 13 close blast, Tommy knocked down and back up
clip("war", "blast_large", bt(17), 3.0, .9); boom(bt(17), .65); cloth(bt(17, 4) - .2, .35, 3)
# shot 14 haul over the lip, land in the crater
for k in range(2): clip("war", "drag_dirt", bt(18) + k * BEAT - .03, .5, .5, off=dg[(k + 2) % len(dg)], fo=.15)
clip("war", "body_fall", bt(18, 3), .9, .6); clip("war", "drag_dirt", bt(18, 3) + .05, .7, .25, off=dg[0])
# shot 15 sleeve grab + head shake (quieter: a held moment)
cloth(bt(19), .35, 4); cloth(bt(19, 3), .2, 5)
clip("war", "shell_hard", bt(19, 2), 2.0, .25, fc=700)       # a far shell, muffled by the crater
# shot 16 the swap: yank, press, "Give it back to me later."
cloth(bt(20), .4, 0); chain(bt(20) + .03, .3, 6); chain(bt(20, 3), .35, 7); chain(bt(20, 3) + .1, .15, 8); pop(bt(20, 4))
# shot 17 Tommy climbs out and runs into the smoke
cloth(bt(21) + .3, .35, 1)
for k in range(6): clip("war", "run_steps", bt(21) + .85 + k * BEAT / 2, .25, .42 - .065 * k, off=st[(k + 5) % len(st)], fo=.08, p=-.1 * k)
cloth(bt(21, 2), .3, 2); clip("war", "bullet_by", bt(21, 3), .8, .4, p=-.6)
# shot 18 THE blast where he went: the biggest sound in the video
BIG = bt(22)
clip("fx", "blast_large", BIG, 4.0, 1.0); clip("fx", "blast_far", BIG, 5.0, .6); boom(BIG, .9)
pop(bt(22, 2) + .05)                                         # "TOMMY!!"
# shot 19 the fist: small clinks of the trembling tag
for k in range(4): chain(bt(23) + .35 + k * .62, .09, 9 + k)

# ---------------- KITCHEN, NOW (49.4 - 55) ----------------
B2, B3 = bt(24, 2), bt(24, 3)
chain(B2 - .04, .22, 2); chain(B2 + .1, .12, 3)              # the fist opens on the tag
clip("kit", "glass_slide", B2 + .1, B3 - B2 - .05, .4, fo=.1) # the cup slides to the empty chair
clip("kit", "mug_set", B3 - .02, .8, .35)                    # ...and lands ON b3
chain(B3 + .2, .18, 0, p=.1)                                 # the tag laid beside it
clip("kit", "chair_creak", bt(25) - .05, 1.1, .4, fo=.4)     # the kid pulls the chair out
pop(bt(25, 3))                                               # "Still waiting to give it back."

# ---------------- MIX ----------------
mus = read_any(MUSIC)[:N]; mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
t = np.arange(N) / SR
# song level: full in the kitchen, a little lower in the battle, sunk under the ringing, low + soft at the end
g = env(N, [(0, .95), (SLAM - .05, .95), (SLAM, .62), (BIG - .01, .62), (BIG + .05, .2), (bt(23) + .5, .22), (bt(24) - .02, .5),
            (bt(24), .42), (TOTAL, .42)])
# muffle (low-pass) the song: slow-mo on the hit, the ringing after the big blast, and the kitchen ending (the music falls away)
mlow = low(mus, 650)
wet = env(N, [(0, 0), (bt(14), 0), (bt(14) + .05, .85), (bt(14, 4), .85), (bt(14, 4) + .4, 0), (BIG, 0), (BIG + .05, 1), (bt(23) + 1, 1),
              (bt(24) - .05, .3), (bt(24), .55), (TOTAL, .55)])
music = (mus * (1 - wet)[:, None] + mlow * wet[:, None]) * g[:, None]
# the battle bus: hard cut at the smash cut, ducked + muffled through the slow-mo and the ringing, then creeping back
war = BUS["war"]; wlow = low(war, 500)
ww = env(N, [(0, 0), (bt(14), 0), (bt(14) + .05, 1), (bt(14, 4), 1), (bt(14, 4) + .4, 0), (BIG, 0), (BIG + .05, 1), (bt(23) + 1.2, 1), (bt(24), .5)])
wg = env(N, [(0, 1), (bt(14), 1), (bt(14) + .05, .45), (bt(14, 4), .45), (bt(14, 4) + .4, 1), (BIG, 1), (BIG + .05, .25), (bt(23), .3),
             (bt(24) - .3, .55), (bt(24) - .005, .55), (bt(24), 0)])
war = (war * (1 - ww)[:, None] + wlow * ww[:, None]) * wg[:, None]
# the ears ring after the big blast (procedural: one high tone, slowly fading, a little beating)
ring = 0.06 * np.sin(2 * np.pi * 3150 * t) * (1 + .15 * np.sin(2 * np.pi * 3.1 * t)) * env(N, [(0, 0), (BIG + .1, 0), (BIG + .35, 1), (bt(23) + 1.5, .5), (bt(24) - .05, .12), (bt(24), 0)])
fx = BUS["fx"]
mode = sys.argv[2] if len(sys.argv) > 2 else ""
mixd = (BUS["kit"] + war + fx + ring[:, None]) if mode in ("nomusic", "sfxonly") else (music + BUS["kit"] + war + fx + ring[:, None])
mixd *= env(N, [(0, 0), (0.02, 1), (TOTAL - 1.2, 1), (TOTAL, 0)])[:, None]
mixd /= max(1e-9, np.abs(mixd).max()) / 0.95
out = sys.argv[1]; raw = out + ".raw.wav"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", raw], input=mixd.astype(np.float32).tobytes(), check=True)
# two-pass loudness to -14 LUFS, true peak -1.5
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", af, "-ar", str(SR), out], check=True)
import os; os.remove(raw); print("ok", out, "input", m["input_i"], "LUFS")
