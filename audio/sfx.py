"""Procedural sound library: every sound is synthesised in code (no downloads,
no licences). 48 kHz float32 mono arrays in -1..1.

    whoosh hit boom crunch pop boing ding stamp fire tick
    music_bed(segments, duration)  -> light plucky comedy loop / tense pulse
"""
import numpy as np

SR = 48000
_rng = np.random.default_rng(7)


def _t(sec):
    return np.arange(int(sec * SR)) / SR


def _env(n, attack=0.005, release=0.2, sec=None):
    a = max(1, int(attack * SR))
    r = max(1, int(release * SR))
    e = np.ones(n)
    e[:a] = np.linspace(0, 1, a)
    if r < n:
        e[-r:] *= np.linspace(1, 0, r) ** 2
    return e


def _noise(n):
    return _rng.uniform(-1, 1, n)


def _movavg(x, k):
    """centred moving average via cumulative sum: O(n) (np.convolve is O(n*k), far too slow
    for minutes of audio)"""
    k = max(1, int(k))
    c = np.concatenate([[0.0], np.cumsum(x, dtype=np.float64)])
    h = k // 2
    i = np.arange(len(x))
    a = np.clip(i - h, 0, len(x))
    b = np.clip(i - h + k, 0, len(x))
    return (c[b] - c[a]) / np.maximum(b - a, 1)


def _lp(x, cutoff):
    # one-pole low-pass (cutoff may be an array for sweeps)
    if np.ndim(cutoff) == 0:
        try:
            from scipy.signal import lfilter  # fast path for a fixed cutoff
            a = float(np.exp(-2 * np.pi * float(cutoff) / SR))
            return lfilter([1 - a], [1, -a], np.asarray(x, dtype=float))
        except ImportError:
            pass
    c = np.broadcast_to(np.asarray(cutoff, dtype=float), x.shape)
    a = np.exp(-2 * np.pi * c / SR)
    y = np.empty_like(x)
    s = 0.0
    for i in range(len(x)):
        s = (1 - a[i]) * x[i] + a[i] * s
        y[i] = s
    return y


def _bp(x, lo, hi):
    return _lp(x, hi) - _lp(x, lo)


def _sine_sweep(f0, f1, sec, curve=1.0):
    t = _t(sec)
    f = f0 + (f1 - f0) * (t / sec) ** curve
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1
    return (x / m * peak).astype(np.float32)


# ── sounds ──────────────────────────────────────────────────────────────────
def whoosh(sec=0.38):
    n = int(sec * SR)
    t = np.linspace(0, 1, n)
    centre = 400 + 2600 * np.sin(np.pi * t) ** 1.5
    x = _bp(_noise(n), centre * 0.6, centre * 1.4)
    return norm(x * np.sin(np.pi * t) ** 2, 0.8)


def hit(sec=0.28):
    body = _sine_sweep(140, 45, sec, 0.4) * _env(int(sec * SR), 0.002, sec * 0.9)
    click = _lp(_noise(int(0.02 * SR)), 3000)
    body[: len(click)] += click * 0.6
    return norm(body, 0.95)


def boom(sec=1.4):
    n = int(sec * SR)
    low = _sine_sweep(70, 32, sec, 0.5) * np.exp(-_t(sec) * 2.2)
    rumble = _lp(_noise(n), 180) * np.exp(-_t(sec) * 1.6) * 3
    return norm(low + rumble, 0.95)


def crunch(sec=0.7):
    n = int(sec * SR)
    x = np.zeros(n)
    # cluster of cracks (ice breaking) + a heavy thump
    for _ in range(38):
        p = int(_rng.uniform(0, 0.45) * SR)
        L = int(_rng.uniform(0.004, 0.03) * SR)
        if p + L < n:
            x[p : p + L] += _lp(_noise(L), _rng.uniform(1500, 6000)) * _rng.uniform(0.3, 1)
    x += _sine_sweep(90, 38, sec, 0.5) * np.exp(-_t(sec) * 4) * 1.4
    return norm(x * _env(n, 0.001, 0.25), 0.95)


def pop(sec=0.09):
    return norm(_sine_sweep(520, 980, sec, 0.6) * _env(int(sec * SR), 0.001, 0.07), 0.7)


def boing(sec=0.55):
    t = _t(sec)
    f = 180 + 220 * (1 - np.exp(-t * 9)) + 35 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 3)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR)
    return norm(x * _env(len(t), 0.003, 0.35), 0.75)


def ding(sec=0.9):
    t = _t(sec)
    x = np.sin(2 * np.pi * 1318.5 * t) + 0.45 * np.sin(2 * np.pi * 2637 * t) + 0.2 * np.sin(2 * np.pi * 3950 * t)
    return norm(x * np.exp(-t * 4.5) * _env(len(t), 0.002, 0.1), 0.6)


def stamp(sec=0.22):
    body = _sine_sweep(180, 70, sec, 0.3) * np.exp(-_t(sec) * 18)
    click = _lp(_noise(int(0.015 * SR)), 5000)
    body[: len(click)] += click * 0.8
    return norm(body, 0.95)


def mgburst(sec=1.8, rate=11.0):
    """machine-gun burst: a fast train of sharp cracks with a low thump each, slightly uneven"""
    n = int(sec * SR)
    x = np.zeros(n)
    k = 0
    while True:
        p = max(0, int((k / rate + _rng.uniform(-0.006, 0.006)) * SR))
        if p + int(0.12 * SR) >= n:
            break
        L = int(0.12 * SR)
        crack = _lp(_noise(L), 5000) * np.exp(-_t(0.12) * 60)
        thump = _sine_sweep(110, 50, 0.12, 0.6) * np.exp(-_t(0.12) * 30)
        x[p : p + L] += (crack * 0.8 + thump * 0.7) * _rng.uniform(0.8, 1.0)
        k += 1
    return norm(x * _env(n, 0.002, 0.15), 0.95)


def fire(sec=1.6):
    n = int(sec * SR)
    x = _lp(_noise(n), 900) * 0.4
    for _ in range(60):
        p = int(_rng.uniform(0, sec - 0.02) * SR)
        L = int(0.006 * SR)
        x[p : p + L] += _noise(L) * _rng.uniform(0.2, 0.9)
    return norm(x * _env(n, 0.15, 0.4), 0.6)


def tick(sec=0.03):
    return norm(_lp(_noise(int(sec * SR)), 4000) * _env(int(sec * SR), 0.001, 0.02), 0.4)


def riser(sec=0.5):
    n = int(sec * SR)
    t = np.linspace(0, 1, n)
    centre = 300 + 3500 * t ** 2
    x = _bp(_noise(n), centre * 0.6, centre * 1.4) * t ** 2.2
    x[-int(0.01 * SR):] *= np.linspace(1, 0, int(0.01 * SR))
    return norm(x, 0.8)



# ── soft whooshes: 4 variants (length / pitch / brightness), picked in turn so they never repeat
def _whoosh_var(sec, lo, hi, seed):
    r = np.random.default_rng(seed)
    n = int(sec * SR)
    t = np.linspace(0, 1, n)
    centre = lo + (hi - lo) * np.sin(np.pi * t) ** 1.5
    x = _bp(r.uniform(-1, 1, n), centre * 0.7, centre * 1.3)
    x = _lp(x, 2500)  # airy, not hissy
    return norm(x * np.sin(np.pi * t) ** 2.5, 0.8)


WHOOSHES = [lambda: _whoosh_var(0.30, 300, 1400, 1), lambda: _whoosh_var(0.36, 250, 1100, 2),
            lambda: _whoosh_var(0.26, 400, 1800, 3), lambda: _whoosh_var(0.40, 200, 900, 4)]


def _reverb(x, sec=1.6, wet=0.35):
    """cheap room/hull reverb: decaying noise convolution (FFT)"""
    n = int(sec * SR)
    ir = _rng.uniform(-1, 1, n) * np.exp(-_t(sec) * 4.5)
    ir = _lp(ir, 3000)
    L = len(x) + n
    y = np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)
    y = y / (np.max(np.abs(y)) or 1) * np.max(np.abs(x))
    return np.concatenate([x, np.zeros(n)]) * (1 - wet) + y * wet


def impact(sec=2.8):
    """big iceberg hit: crack cluster + deep boom + long hull groan, with a reverb tail,
    so the hit carries smoothly into the next shot instead of stopping dead"""
    n = int(sec * SR)
    x = np.zeros(n)
    c = crunch(0.7)
    x[: len(c)] += c * 0.9
    x += _sine_sweep(75, 30, sec, 0.45) * np.exp(-_t(sec) * 1.4) * 1.1  # boom
    x += _lp(_noise(n), 220) * np.exp(-_t(sec) * 1.1) * 2.2  # rumble
    # metal hull groan: slow detuned low saws, bandpassed
    t = _t(sec)
    g = np.zeros(n)
    for f0, d in [(62, 0.0), (64.5, 0.7), (93, 1.3)]:
        f = f0 * (1 + 0.04 * np.sin(2 * np.pi * 0.7 * t + d))
        ph = np.cumsum(f) / SR
        g += 2 * (ph % 1) - 1
    g = _bp(g, 80, 600) * np.clip((t - 0.15) / 0.4, 0, 1) * np.exp(-np.maximum(t - 0.6, 0) * 1.3)
    x += g * 0.9
    y = _reverb(x * _env(n, 0.001, 0.6), 1.4, 0.3)
    return norm(y, 0.95)


def scream(sec=1.8, seed=11):
    """distant crowd screams: several voices (glottal saw + vibrato + pitch glide) through
    'ah' / 'ee' vowel formants, staggered, with reverb (they are far away on deck)"""
    r = np.random.default_rng(seed)
    n = int(sec * SR)
    out = np.zeros(n)
    formants = {"ah": [(800, 1.0), (1150, 0.6), (2900, 0.25)], "ee": [(350, 0.8), (2300, 0.6), (3000, 0.3)], "eh": [(600, 1.0), (1900, 0.5), (2600, 0.25)]}
    for v in range(6):
        start = r.uniform(0, 0.45)
        dur = r.uniform(0.7, 1.25)
        m = int(dur * SR)
        t = _t(dur)
        base = r.choice([380.0, 450.0, 520.0, 300.0, 610.0])
        # rise fast, hold with vibrato, fall at the end
        f = base * (0.75 + 0.35 * np.clip(t / 0.12, 0, 1) - 0.3 * np.clip((t - dur * 0.7) / (dur * 0.3), 0, 1) ** 2)
        f *= 1 + 0.025 * np.sin(2 * np.pi * r.uniform(5.5, 7.5) * t) + 0.01 * r.uniform(-1, 1, m).cumsum() / np.sqrt(m)
        ph = np.cumsum(f) / SR
        src = (2 * (ph % 1) - 1) + _rng.uniform(-1, 1, m) * 0.25  # rough, breathy
        vowel = formants[r.choice(list(formants))]
        y = sum(_bp(src, fc * 0.88, fc * 1.12) * a for fc, a in vowel)
        y *= _env(m, 0.04, dur * 0.4) * r.uniform(0.5, 1.0)
        p0 = int(start * SR)
        L = min(m, n - p0)
        out[p0 : p0 + L] += y[:L]
    out = _lp(out, 3800)
    return norm(_reverb(out, 1.2, 0.45), 0.8)


SOUNDS = {"impact": impact, "scream": scream, "riser": riser, "whoosh": whoosh, "hit": hit, "boom": boom, "crunch": crunch, "pop": pop, "boing": boing, "ding": ding, "stamp": stamp, "fire": fire, "tick": tick, "mgburst": mgburst}
GAINS = {"impact": 1.0, "scream": 0.42, "riser": 0.3, "swish": 0.16, "whoosh": 0.22, "hit": 0.8, "boom": 0.9, "crunch": 0.95, "pop": 0.45, "boing": 0.5, "ding": 0.45, "stamp": 0.8, "fire": 0.35, "tick": 0.25, "mgburst": 0.55}


# ── music ───────────────────────────────────────────────────────────────────
def _pluck(freq, sec=0.5):
    # Karplus-Strong plucked string
    n = int(sec * SR)
    period = max(2, int(SR / freq))
    buf = _noise(period) * 0.5
    out = np.empty(n)
    for i in range(n):
        out[i] = buf[i % period]
        buf[i % period] = 0.5 * (buf[i % period] + buf[(i + 1) % period]) * 0.996
    return out


NOTE = lambda m: 440.0 * 2 ** ((m - 69) / 12)  # midi -> Hz


def _beds(duration, bpm=112):
    """Both moods rendered on ONE shared beat grid from t=0, so switching mood never
    restarts or shifts the rhythm. Returns (light, tense, step)."""
    step = 60 / bpm / 2  # eighth notes
    n = int(duration * SR) + SR
    light, tense = np.zeros(n), np.zeros(n)
    light_prog = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]  # C Am F G
    tense_prog = [[45, 48, 52], [45, 48, 51], [44, 48, 51], [43, 46, 50]]  # Am-ish chromatic walk
    cache = {}

    def get(key, make):
        if key not in cache:
            cache[key] = make()
        return cache[key]

    kick = lambda: _sine_sweep(110, 45, 0.16, 0.5) * np.exp(-_t(0.16) * 22) * 0.9
    hat = lambda: _bp(_noise(int(0.035 * SR)), 6000, 12000) * _env(int(0.035 * SR), 0.001, 0.03) * 0.35
    i, t = 0, 0.0
    while t < duration:
        bar = (i // 8) % 4
        # shared groove in both moods: soft kick on beats 1+3, hat on every eighth
        if i % 4 == 0:
            _add(light, get("k", kick), t)
            _add(tense, get("k", kick), t)
        h = get("h", hat) * (1.0 if i % 2 else 0.55)
        _add(light, h, t)
        _add(tense, h, t)
        # light: plucky arpeggio + bass on the bar
        ch = light_prog[bar]
        m = ch[[0, 2, 1, 2, 0, 2, 1, 2][i % 8]] + 12
        _add(light, get(("l", m), lambda: _pluck(NOTE(m), 0.45) * 0.5), t)
        if i % 8 == 0:
            _add(light, get(("b", ch[0]), lambda: _pluck(NOTE(ch[0] - 12), 0.9) * 0.9), t)
        # tense: driving low pulse on every eighth (accent on the beat) + a high tick
        ch = tense_prog[bar]
        m = ch[0] - 12
        pulse = get(("t", m), lambda: np.sin(2 * np.pi * NOTE(m) * _t(0.2)) * np.exp(-_t(0.2) * 11))
        _add(tense, pulse * (0.95 if i % 2 == 0 else 0.55), t)
        if i % 8 == 4:
            _add(tense, get(("tt", ch[2]), lambda: _pluck(NOTE(ch[2] + 12), 0.3) * 0.35), t)
        i += 1
        t += step
    # tense: a low sustained drone under the pulse, following the chord root, so the bed
    # never drops to silence between notes
    tt = np.arange(n) / SR
    bar_idx = ((tt / (step * 8)).astype(int)) % 4
    root = np.array([NOTE(c[0] - 12) for c in tense_prog])[bar_idx]
    k = int(0.08 * SR)
    root = _movavg(root, k)  # glide between chords
    ph = np.cumsum(root) / SR
    drone = (2 * (ph % 1) - 1) + (2 * ((ph * 1.004) % 1) - 1)
    drone = _lp(drone, 380) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.25 * tt))
    tense += drone * 0.22
    return light, tense, step


def _rms(x):
    return float(np.sqrt(np.mean(x ** 2))) or 1.0


def _more_beds(duration, bpm=112):
    """Four more themes on the SAME eighth-note grid as _beds (t = 0, same bpm):
    somber (half-time piano + low pad, no drums), investigate (pizzicato walking bass + ticks),
    ragtime (1910s oom-pah: bass on 1/3, chord stabs on 2/4), hopeful (rising major arpeggio + pad)."""
    step = 60 / bpm / 2
    n = int(duration * SR) + SR
    beds = {k: np.zeros(n) for k in ("somber", "investigate", "ragtime", "hopeful")}
    cache = {}

    def get(key, make):
        if key not in cache:
            cache[key] = make()
        return cache[key]

    def piano(m, sec=1.6):
        # soft "felt piano": two detuned plucks, low-passed, long decay
        return _lp(_pluck(NOTE(m), sec) + _pluck(NOTE(m) * 1.003, sec) * 0.6, 1800) * 0.6

    som = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
    inv = [50, 53, 57, 60, 62, 60, 57, 53]  # D minor walking line
    rag = [[48, 52, 55], [53, 57, 60], [55, 59, 62], [48, 52, 55]]  # C F G C
    hop = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]  # C G Am F
    kick = lambda: _sine_sweep(110, 45, 0.16, 0.5) * np.exp(-_t(0.16) * 22) * 0.7
    tick = lambda: _bp(_noise(int(0.03 * SR)), 5000, 11000) * _env(int(0.03 * SR), 0.001, 0.025) * 0.3
    i, t = 0, 0.0
    while t < duration:
        bar = (i // 8) % 4
        # somber: one low note per half bar + a high answer, nothing on the off-beats
        if i % 4 == 0:
            ch = som[bar]
            m = ch[(i // 4) % 3]
            _add(beds["somber"], get(("sp", m), lambda: piano(m)), t)
            if i % 8 == 0:
                _add(beds["somber"], get(("sb", ch[0]), lambda: piano(ch[0] - 12, 2.4) * 1.2), t)
        # investigate: walking pizzicato on every beat, tick on off-beats
        if i % 2 == 0:
            m = inv[(i // 2) % 8] - 12
            _add(beds["investigate"], get(("ip", m), lambda: _lp(_pluck(NOTE(m), 0.25), 1400) * 1.2), t)
        else:
            _add(beds["investigate"], get("it", tick), t)
        # ragtime: oom (bass) on beats 1,3 / pah (chord) on 2,4 / syncopated melody plucks
        ch = rag[bar]
        if i % 4 == 0:
            m = ch[0] - 12 if i % 8 == 0 else ch[2] - 24
            _add(beds["ragtime"], get(("rb", m), lambda: _pluck(NOTE(m), 0.35) * 1.1), t)
        if i % 4 == 2:
            for m in ch:
                _add(beds["ragtime"], get(("rc", m), lambda: _pluck(NOTE(m + 12), 0.18) * 0.45), t)
        if i % 8 in (1, 3, 6):
            m = ch[(i // 3) % 3] + 24
            _add(beds["ragtime"], get(("rm", m), lambda: _pluck(NOTE(m), 0.3) * 0.4), t)
        # hopeful: rising arpeggio on every eighth + soft kick on beats 1 and 3
        ch = hop[bar]
        m = ch[i % 3] + 12 * (1 + (i % 8) // 3 % 2)
        _add(beds["hopeful"], get(("ha", m), lambda: _pluck(NOTE(m), 0.6) * 0.45), t)
        if i % 4 == 0:
            _add(beds["hopeful"], get("hk", kick), t)
        i += 1
        t += step
    # sustained pads under somber and hopeful (chord roots, slow swell)
    tt = np.arange(n) / SR
    bar_idx = ((tt / (step * 8)).astype(int)) % 4
    for name, prog, lvl in (("somber", som, 0.18), ("hopeful", hop, 0.12)):
        root = np.array([NOTE(c[0] - 12) for c in prog])[bar_idx]
        k = int(0.1 * SR)
        root = _movavg(root, k)
        ph = np.cumsum(root) / SR
        pad = np.sin(2 * np.pi * ph) + 0.5 * np.sin(2 * np.pi * ph * 1.5) + 0.3 * np.sin(2 * np.pi * ph * 2.002)
        beds[name] += _lp(pad, 900) * lvl * (0.8 + 0.2 * np.sin(2 * np.pi * 0.2 * tt))
    return beds


MOODS = ("light", "tense", "somber", "investigate", "ragtime", "hopeful")


def music_bed(segments, duration, xfade=0.45):
    """segments: [(start_sec, end_sec, mood)], mood in MOODS. All themes share one beat grid,
    so the groove never restarts; moods cross-fade (equal power) at segment edges.
    Every theme is level-matched (same RMS) so switching mood never jumps in loudness."""
    light, tense, _ = _beds(duration)
    beds = {"light": light, "tense": tense, **_more_beds(duration)}
    used = {m for _, _, m in segments} or {"light"}
    n = len(light)
    k = max(1, int(xfade * SR))
    weights = {}
    for m in used:
        w = np.zeros(n)
        for s0, s1, mm in segments:
            if mm == m:
                w[int(s0 * SR) : int(s1 * SR)] = 1.0
        if segments and segments[-1][2] == m:
            w[int(segments[-1][1] * SR) :] = 1.0
        weights[m] = _movavg(w, k)
    total = sum(weights.values()) + 1e-9
    out = np.zeros(n)
    for m in used:
        bed = beds.get(m, light)
        bed = bed / _rms(bed[: int(duration * SR)]) * 0.12
        out += bed * np.sqrt(np.clip(weights[m] / total, 0, 1))
    return norm(out[: int(duration * SR)], 0.8)


def beat_step(bpm=112):
    return 60 / bpm / 2


def _add(out, x, t):
    p = int(t * SR)
    if p >= len(out):
        return
    L = min(len(x), len(out) - p)
    out[p : p + L] += x[:L]


def render_events(events, duration):
    """events: [(time_sec, name)] or [(time_sec, name, gain)] -> mono track.
    'whoosh' / 'swish' rotate through 4 variants so repeats never sound the same."""
    out = np.zeros(int(duration * SR) + 3 * SR, dtype=np.float32)
    cache = {}
    k = 0
    for ev in events:
        t, name = ev[0], ev[1]
        g = ev[2] if len(ev) > 2 else 1.0
        if name in ("whoosh", "swish"):
            key = (name, k % len(WHOOSHES))
            k += 1
            if key not in cache:
                cache[key] = WHOOSHES[key[1]]() * GAINS[name]
        elif name in LIBRARY:
            dur = ev[3] if len(ev) > 3 else None
            key = (name, dur)
            if key not in cache:
                cache[key] = library_sound(name, dur)
        elif name in SOUNDS:
            dur = ev[3] if len(ev) > 3 else None  # optional length (s) for sounds that take one (hum, popcorn, ...)
            key = (name, dur)
            if key not in cache:
                cache[key] = (SOUNDS[name](dur) if dur else SOUNDS[name]()) * GAINS[name]
        else:
            continue
        _add(out, cache[key] * g, max(0.0, t))
    return out[: int(duration * SR) + SR]


# ── recorded library sounds (CC0 files, audio/library.json) ─────────────────
import json as _json
import subprocess as _sp
from pathlib import Path as _Path

_LIB_DIR = _Path(__file__).resolve().parent / "library"
LIBRARY = _json.loads((_Path(__file__).resolve().parent / "library.json").read_text(encoding="utf-8"))["sounds"]
_decoded = {}


def _decode(rel):
    """file -> mono float32 at SR (decoded once with ffmpeg)."""
    if rel not in _decoded:
        pcm = _sp.run(["ffmpeg", "-v", "error", "-i", str(_LIB_DIR / rel), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        _decoded[rel] = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
    return _decoded[rel]


def library_sound(name, dur=None):
    """A named library sound. Beds are looped (with a 1 s crossfade) or cropped to `dur`
    and faded in/out; one-shots use their configured slice."""
    e = LIBRARY[name]
    x = _decode(e["file"])
    if e["type"] == "oneshot":
        a = int(e.get("start", 0) * SR)
        y = x[a : a + int(e.get("dur", len(x) / SR) * SR)].copy()
    else:
        n = int((dur or 4.0) * SR)
        xf = SR
        y = x[:n].copy()
        while len(y) < n:  # loop with crossfade
            seg = x.copy()
            ramp = np.linspace(0, 1, xf, dtype=np.float32)
            y[-xf:] = y[-xf:] * (1 - ramp) + seg[:xf] * ramp
            y = np.concatenate([y, seg[xf:]])[:n]
    f = min(len(y) // 4, int(0.3 * SR))
    if f > 0:
        y[:f] *= np.linspace(0, 1, f, dtype=np.float32)
        y[-f:] *= np.linspace(1, 0, f, dtype=np.float32)
    peak = float(np.max(np.abs(y))) or 1.0
    return (y / peak * 0.9 * e.get("gain", 1.0)).astype(np.float32)


# ── age of sail (video #6, Bellerophon 1815) ────────────────────────────────
def cannon(sec=1.8):
    """ship's cannon: sharp crack + deep boom + a short smoky tail"""
    n = int(sec * SR)
    crack = _bp(_noise(int(0.05 * SR)), 900, 7000) * np.linspace(1, 0, int(0.05 * SR)) ** 2 * 1.6
    low = _sine_sweep(85, 30, sec, 0.45) * np.exp(-_t(sec) * 2.6) * 1.2
    rumble = _lp(_noise(n), 260) * np.exp(-_t(sec) * 2.0) * 3
    x = low + rumble
    x[: len(crack)] += crack
    return norm(_reverb(x, 1.2, 0.3)[:n], 0.95)


def creak(sec=1.3):
    """wooden hull / mast creak: stick-slip pulse train whose rate glides, through a woody band-pass"""
    n = int(sec * SR)
    t = _t(sec)
    rate = 70 + 60 * np.sin(np.pi * t / sec) + 15 * np.sin(2 * np.pi * 2.3 * t)
    phase = np.cumsum(rate) / SR
    pulses = (np.diff(np.floor(phase), prepend=0) > 0).astype(float) * (0.6 + 0.4 * _rng.uniform(0, 1, n))
    x = _bp(pulses + _noise(n) * 0.02, 250, 1600)
    return norm(x * np.sin(np.pi * t / sec) ** 1.5, 0.7)


def knock(sec=0.55):
    """two knocks on a wooden barrel"""
    out = np.zeros(int(sec * SR))
    for p in (0.0, 0.2):
        L = int(0.12 * SR)
        k = np.sin(2 * np.pi * 210 * _t(0.12)) * np.exp(-_t(0.12) * 45) + _lp(_noise(L), 2500) * np.exp(-_t(0.12) * 120) * 0.8
        a = int(p * SR)
        out[a : a + L] += k[: len(out) - a]
    return norm(out, 0.9)


def splash(sec=1.0):
    n = int(sec * SR)
    t = _t(sec)
    x = _bp(_noise(n), 400, 5000) * np.exp(-t * 5) * (1 - np.exp(-t * 80))
    x += _lp(_noise(n), 300) * np.exp(-t * 7) * 1.5
    return norm(x, 0.8)


def oars(sec=2.4):
    """rowing: two soft dips + drips"""
    out = np.zeros(int(sec * SR))
    for p in (0.05, 1.15):
        s = splash(0.7) * 0.6
        a = int(p * SR)
        out[a : a + len(s)] += s[: len(out) - a]
    return norm(out, 0.6)


def drumroll(sec=1.7):
    """military snare roll: crescendo, then one accent"""
    n = int(sec * SR)
    out = np.zeros(n)
    hits = np.arange(0, sec - 0.25, 1 / 26)
    for i, p in enumerate(hits):
        L = int(0.05 * SR)
        h = _bp(_noise(L), 1500, 8000) * np.exp(-_t(0.05) * 70) * (0.25 + 0.6 * p / sec)
        a = int(p * SR)
        out[a : a + L] += h
    a = int((sec - 0.25) * SR)
    acc = _bp(_noise(int(0.2 * SR)), 300, 8000) * np.exp(-_t(0.2) * 20) * 1.4
    out[a : a + len(acc)] += acc[: n - a]
    return norm(out, 0.85)


def shipbell(sec=1.8):
    """ship's bell, two strikes (inharmonic partials)"""
    out = np.zeros(int(sec * SR))
    for p in (0.0, 0.32):
        L = int((sec - p) * SR)
        tt = np.arange(L) / SR
        x = sum(a * np.sin(2 * np.pi * 880 * r * tt) * np.exp(-tt * d) for r, a, d in ((1, 1, 2.5), (2.41, 0.5, 4), (3.93, 0.3, 6), (5.4, 0.18, 8)))
        a = int(p * SR)
        out[a:] += x[: len(out) - a] * (1 if p == 0 else 0.8)
    return norm(out, 0.55)


def quill(sec=1.4):
    """quill / chalk scratching"""
    n = int(sec * SR)
    t = _t(sec)
    strokes = (np.sin(2 * np.pi * 3.1 * t) > 0.1) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7.3 * t)))
    x = _bp(_noise(n), 2500, 9000) * strokes
    return norm(x * _env(n, 0.02, 0.15), 0.5)


def sea_bed(duration, seed=3):
    """sea wash for the whole video: low-passed noise with slow swells (multiply by a level curve in the mixer)"""
    n = int(duration * SR)
    r = np.random.default_rng(seed)
    t = np.arange(n) / SR
    x = _lp(r.uniform(-1, 1, n), 700) * 1.0 + _lp(r.uniform(-1, 1, n), 2600) * 0.25
    swell = 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t) * np.sin(2 * np.pi * 0.047 * t + 1.3)
    return norm(x * swell, 0.5)


SOUNDS.update({"cannon": cannon, "creak": creak, "knock": knock, "splash": splash, "oars": oars, "drumroll": drumroll, "shipbell": shipbell, "quill": quill})
GAINS.update({"cannon": 0.85, "creak": 0.5, "knock": 0.7, "splash": 0.5, "oars": 0.4, "drumroll": 0.55, "shipbell": 0.45, "quill": 0.3})


# ── Stickbelievable Short #4 (office / kitchen sounds) ──────────────────────
def typing(sec=1.6, rate=11.0, seed=5):
    """Electric typewriter: irregular key strikes (bright click + body thump)."""
    rng = np.random.default_rng(seed)
    out = np.zeros(int(sec * SR))
    t = 0.0
    while t < sec - 0.05:
        n = int(0.05 * SR)
        click = _bp(_noise(n), 2500, 7000) * _env(n, 0.0005, 0.02) * (0.7 + 0.3 * rng.random())
        thump = np.sin(2 * np.pi * (180 + 60 * rng.random()) * _t(0.05)) * _env(n, 0.001, 0.03) * 0.5
        _add(out, click + thump, t)
        t += (1 / rate) * (0.6 + 0.8 * rng.random())
    return norm(out, 0.8)


def typebell(sec=1.2):
    """Carriage-return bell + the carriage sliding back."""
    b = np.zeros(int(sec * SR))
    tt = _t(0.9)
    bell = (np.sin(2 * np.pi * 2350 * tt) + 0.4 * np.sin(2 * np.pi * 5600 * tt)) * np.exp(-tt * 6)
    _add(b, bell * 0.7, 0)
    n = int(0.35 * SR)
    zip_ = _bp(_noise(n), 800, 3000) * _env(n, 0.01, 0.1) * 0.5
    _add(b, zip_, 0.25)
    return norm(b, 0.8)


def blender(sec=2.6):
    """Motor whine spinning up, a steady churn, then winding down."""
    tt = _t(sec)
    f = 140 + 90 * np.clip(tt / 0.4, 0, 1) - 60 * np.clip((tt - sec + 0.4) / 0.4, 0, 1)
    ph = 2 * np.pi * np.cumsum(f) / SR
    motor = np.sign(np.sin(ph)) * 0.25 + np.sin(ph * 2) * 0.3
    churn = _bp(_noise(len(tt)), 300, 1600) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * tt))
    env = np.clip(tt / 0.15, 0, 1) * np.clip((sec - tt) / 0.3, 0, 1)
    return norm(_lp(motor + churn * 0.6, 3000) * env, 0.8)


def crumple(sec=0.6, seed=8):
    rng = np.random.default_rng(seed)
    out = np.zeros(int(sec * SR))
    for _ in range(26):
        n = int(0.015 * SR)
        _add(out, _bp(_noise(n), 1500, 6000) * _env(n, 0.0005, 0.01) * rng.random(), rng.random() * (sec - 0.05))
    return norm(out, 0.7)


def phonering(sec=1.4):
    tt = _t(sec)
    trill = (np.sin(2 * np.pi * 1250 * tt) + np.sin(2 * np.pi * 1650 * tt)) * (np.sin(2 * np.pi * 20 * tt) > 0)
    return norm(trill * np.clip((sec - tt) / 0.1, 0, 1), 0.6)


def chaching(sec=1.3):
    out = np.zeros(int(sec * SR))
    _add(out, crunch(0.18) * 0.5, 0)
    tt = _t(1.0)
    for f0, at in ((2637, 0.12), (3520, 0.2)):
        _add(out, (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 2.7 * tt)) * np.exp(-tt * 5) * 0.6, at)
    return norm(out, 0.8)


SOUNDS.update({"typing": typing, "typebell": typebell, "blender": blender, "crumple": crumple, "phonering": phonering, "chaching": chaching})
GAINS.update({"typing": 0.35, "typebell": 0.4, "blender": 0.35, "crumple": 0.45, "phonering": 0.3, "chaching": 0.5})


# ── Stickbelievable Short #5 (lab / microwave sounds) ───────────────────────
def hum(sec=2.0):
    """Magnetron / transformer hum: 120 Hz buzz with harmonics and a slow wobble, soft edges."""
    tt = _t(sec)
    w = 1 + 0.15 * np.sin(2 * np.pi * 3 * tt)
    x = sum(np.sin(2 * np.pi * 120 * k * tt) / k for k in (1, 2, 3, 5)) * w + _bp(_noise(len(tt)), 2000, 6000) * 0.05
    return norm(x * np.clip(tt / 0.15, 0, 1) * np.clip((sec - tt) / 0.3, 0, 1), 0.7)


def popcorn(sec=1.8, seed=4):
    """A burst of kernels popping: sparse at first, then a flurry."""
    rng = np.random.default_rng(seed)
    out = np.zeros(int(sec * SR))
    t = 0.0
    while t < sec - 0.1:
        _add(out, pop(0.06 + 0.04 * rng.random()) * (0.5 + 0.5 * rng.random()), t)
        t += 0.02 + 0.22 * (1 - t / sec) * rng.random()
    return norm(out, 0.85)


def splat(sec=0.6):
    """Wet egg splat: a low thud + a squelchy band of noise."""
    n = int(sec * SR)
    tt = _t(sec)
    thud = np.sin(2 * np.pi * (90 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14)
    sq = _bp(_noise(n), 400, 2500) * np.exp(-tt * 9) * (1 + 0.6 * np.sin(2 * np.pi * 38 * tt))
    return norm(thud * 0.8 + sq * 0.7, 0.85)


def rewind(sec=0.9):
    """Tape rewind: a fast chirpy sweep with flutter."""
    tt = _t(sec)
    f = 600 + 2600 * (tt / sec) ** 0.6
    x = np.sin(2 * np.pi * np.cumsum(f * (1 + 0.08 * np.sin(2 * np.pi * 40 * tt))) / SR)
    return norm(_lp(np.sign(x) * 0.4 + x, 5000) * np.clip(tt / 0.05, 0, 1) * np.clip((sec - tt) / 0.1, 0, 1), 0.55)


def wahwah(sec=2.2):
    """Sad trombone: four falling notes, the last one wobbling."""
    out = np.zeros(int(sec * SR))
    for i, (f0, d) in enumerate(((311, 0.38), (294, 0.38), (277, 0.38), (262, 1.0))):
        tt = _t(d)
        vib = 1 + (0.03 * np.sin(2 * np.pi * 6 * tt) if i == 3 else 0)
        ph = 2 * np.pi * np.cumsum(f0 * vib) / SR
        x = sum(np.sin(ph * k) * a for k, a in ((1, 1), (2, 0.6), (3, 0.4), (4, 0.2)))
        _add(out, _lp(x, 1800) * _env(len(tt), 0.03, 0.12 if i < 3 else 0.5), i * 0.4)
    return norm(out, 0.7)


SOUNDS.update({"hum": hum, "popcorn": popcorn, "splat": splat, "rewind": rewind, "wahwah": wahwah})
GAINS.update({"hum": 0.25, "popcorn": 0.5, "splat": 0.7, "rewind": 0.35, "wahwah": 0.45})

SOUNDS["sea"] = lambda sec=3.0: sea_bed(sec)
GAINS["sea"] = 0.6


# ── Short #7 (safety glass): glass that breaks, glass that cracks, liquid, gas, an old car, piano ──────────────
def _ping(f, sec, decay):
    tt = _t(sec)
    return (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt)) * np.exp(-tt * decay)


def shatter(sec=1.6, seed=7):
    """Glass bursting: a hard crack, a bright noise burst, then many tinkling shards falling."""
    rng = np.random.default_rng(seed)
    n = int(sec * SR); tt = _t(sec); out = np.zeros(n)
    out += _bp(_noise(n), 2500, 9000) * np.exp(-tt * 18) * 1.2
    out += np.sin(2 * np.pi * (180 + 120 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 25) * 0.6
    for _ in range(70):
        t0 = 0.02 + rng.random() ** 1.6 * (sec - 0.3)
        _add(out, _ping(rng.uniform(2800, 8000), 0.12, rng.uniform(30, 60)) * rng.uniform(0.15, 0.5) * (1 - t0 / sec), t0)
    return norm(out, 0.85)


def crackle(sec=1.1, seed=3):
    """Glass/ice cracking that spreads: a snap, then a run of fast dry clicks getting quieter."""
    rng = np.random.default_rng(seed)
    n = int(sec * SR); out = np.zeros(n); tt = _t(sec)
    out += _bp(_noise(n), 1500, 7000) * np.exp(-tt * 45) * 1.3
    t = 0.0
    while t < sec - 0.05:
        k = _bp(_noise(int(0.012 * SR)), 2000, 8000) * np.hanning(int(0.012 * SR))
        _add(out, k * (1 - t / sec) * rng.uniform(0.4, 1.0), t)
        t += rng.uniform(0.008, 0.05) * (1 + t * 3)
    return norm(out, 0.8)


def tinkle(sec=0.8, seed=5):
    """A few small glass chimes (a glint, a loose shard)."""
    rng = np.random.default_rng(seed); out = np.zeros(int(sec * SR))
    for i in range(5):
        _add(out, _ping(rng.uniform(3000, 6500), 0.3, 18) * (0.9 - i * 0.12), i * 0.06 + rng.uniform(0, 0.03))
    return norm(out, 0.6)


def pour(sec=1.6, seed=2):
    """Liquid pouring: bubbly band-passed noise with gurgles."""
    rng = np.random.default_rng(seed); n = int(sec * SR); tt = _t(sec)
    x = _bp(_noise(n), 300, 2200) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * tt + 2 * np.sin(2 * np.pi * 1.3 * tt)))
    for _ in range(int(sec * 14)):
        f = rng.uniform(300, 900); g = _sine_sweep(f, f * 1.8, 0.05) * np.hanning(int(0.05 * SR)) * 0.5
        _add(x, g, rng.uniform(0, sec - 0.06))
    return norm(x * np.clip(tt / 0.08, 0, 1) * np.clip((sec - tt) / 0.2, 0, 1), 0.6)


def hiss(sec=2.5):
    """Gas hiss (soft, airy, swelling)."""
    tt = _t(sec)
    return norm(_bp(_noise(len(tt)), 1500, 6000) * np.clip(tt / 0.6, 0, 1) * np.clip((sec - tt) / 0.4, 0, 1), 0.5)


def putt(sec=2.0, rate=9.0):
    """An early motor car engine: putt-putt-putt."""
    n = int(sec * SR); out = np.zeros(n); tt = _t(0.07)
    for k in range(int(sec * rate)):
        p = (np.sin(2 * np.pi * 70 * tt) + _lp(_noise(len(tt)), 900) * 0.8) * np.exp(-tt * 40)
        _add(out, p * (0.8 + 0.2 * np.sin(k)), k / rate)
    return norm(out, 0.6)


def piano(sec=1.6):
    """A happy little piano run (four notes)."""
    out = np.zeros(int(sec * SR))
    for i, f in enumerate((523, 659, 784, 1047)):
        tt = _t(0.9)
        x = sum(np.sin(2 * np.pi * f * k * tt) * a for k, a in ((1, 1), (2, 0.35), (3, 0.15))) * np.exp(-tt * 5)
        _add(out, x * _env(len(tt), 0.004, 0.3), i * 0.14)
    return norm(out, 0.6)


SOUNDS.update({"shatter": shatter, "crackle": crackle, "tinkle": tinkle, "pour": pour, "hiss": hiss, "putt": putt, "piano": piano})
GAINS.update({"shatter": 0.75, "crackle": 0.6, "tinkle": 0.35, "pour": 0.4, "hiss": 0.3, "putt": 0.4, "piano": 0.4})


# ── Short #8 (Goodyear / rubber): hot stove, goo, metal ──────────────────────
def sizzle(sec=1.8, seed=4):
    """Something wet hitting a hot plate: a bright hiss that swells then fades, full of tiny fat pops."""
    rng = np.random.default_rng(seed); n = int(sec * SR); tt = _t(sec)
    out = _bp(_noise(n), 2500, 9000) * (np.clip(tt / 0.03, 0, 1) * np.exp(-tt * 1.6)) * 0.7
    for _ in range(int(sec * 70)):
        t0 = rng.random() ** 1.4 * (sec - 0.02); L = int(0.006 * SR)
        _add(out, _bp(_noise(L), 1500, 7000) * np.hanning(L) * rng.uniform(0.3, 1.0) * np.exp(-t0 * 1.2), t0)
    return norm(out, 0.7)


def clang(sec=1.6):
    """Iron bars slamming shut: a low metallic hit that rings and beats."""
    tt = _t(sec)
    x = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * dd) for f, a, dd in ((196, 1, 3), (203, 0.8, 3.2), (523, 0.5, 5), (811, 0.35, 7), (1290, 0.25, 9)))
    x += _bp(_noise(len(tt)), 800, 5000) * np.exp(-tt * 40) * 1.2
    return norm(x, 0.8)


def bubble(sec=1.6, seed=6):
    """Thick goo bubbling: low 'blup' pops at random."""
    rng = np.random.default_rng(seed); out = np.zeros(int(sec * SR)); t = 0.0
    while t < sec - 0.12:
        f = rng.uniform(140, 320); L = 0.09
        _add(out, _sine_sweep(f, f * 2.2, L, 0.6) * np.hanning(int(L * SR)) * rng.uniform(0.5, 1.0), t)
        t += rng.uniform(0.07, 0.22)
    return norm(out, 0.6)


def squeak(sec=0.5):
    """Rubber stretching / springing back: a short rising squeak."""
    tt = _t(sec); f = 520 + 600 * (tt / sec) ** 0.7
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + 0.5 * np.sin(2 * np.pi * 38 * tt))
    return norm(x * np.clip(tt / 0.03, 0, 1) * np.clip((sec - tt) / 0.12, 0, 1), 0.45)


def coinroll(sec=2.0):
    """A coin rolling on stone, then spinning flat (the rattle speeds up and stops)."""
    out = np.zeros(int(sec * SR)); roll = sec * 0.55; t = 0.0
    while t < roll:
        _add(out, _ping(2400 + 300 * np.sin(t * 9), 0.05, 80) * 0.35, t); t += 0.045
    t, gap = roll, 0.09
    while gap > 0.008 and t < sec - 0.05:
        _add(out, _ping(3100, 0.04, 90) * 0.6, t); t += gap; gap *= 0.86
    return norm(out, 0.55)


def anvil(sec=1.4):
    """A hammer on an anvil: a bright ringing 'ting'."""
    tt = _t(sec)
    x = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * dd) for f, a, dd in ((1180, 1, 4), (2950, 0.6, 6), (4400, 0.35, 9)))
    return norm(x + _bp(_noise(len(tt)), 2000, 8000) * np.exp(-tt * 60), 0.7)


SOUNDS.update({"sizzle": sizzle, "clang": clang, "bubble": bubble, "squeak": squeak, "coinroll": coinroll, "anvil": anvil})
GAINS.update({"sizzle": 0.45, "clang": 0.7, "bubble": 0.4, "squeak": 0.35, "coinroll": 0.45, "anvil": 0.45})


# ── Short #9 (Greatbatch / pacemaker): scope blip, heartbeat ─────────────────
def blip(sec=0.18):
    """An oscilloscope / monitor blip: a short clean beep with a soft click."""
    tt = _t(sec)
    x = np.sin(2 * np.pi * 1320 * tt) * np.exp(-tt * 22) + 0.3 * np.sin(2 * np.pi * 2640 * tt) * np.exp(-tt * 40)
    return norm(x * np.clip(tt / 0.003, 0, 1), 0.5)


def heartbeat(sec=0.7):
    """A soft 'lub-dub': two low thumps."""
    out = np.zeros(int(sec * SR))
    for p, f, a in ((0.0, 62, 1.0), (0.2, 74, 0.75)):
        tt = _t(0.22)
        x = np.sin(2 * np.pi * (f + 30 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 18) + _lp(_noise(len(tt)), 200) * np.exp(-tt * 30) * 0.4
        _add(out, x * a, p)
    return norm(out, 0.8)


SOUNDS.update({"blip": blip, "heartbeat": heartbeat})
GAINS.update({"blip": 0.35, "heartbeat": 0.7})


# ── Short #10 (Bertha Benz / first long car trip): dying engine, telegraph ──
def sputter(sec=1.4):
    """An early engine coughing and dying: putts that slow down, miss, and stop."""
    n = int(sec * SR); out = np.zeros(n); tt = _t(0.08); p0, k = 0.0, 0
    while p0 < sec - 0.1:
        if k not in (3, 5, 8):  # misfires
            x = (np.sin(2 * np.pi * (70 - k * 2) * tt) + _lp(_noise(len(tt)), 900) * 0.9) * np.exp(-tt * 35)
            _add(out, x * max(0.2, 1 - p0 / sec), p0)
        p0 += 0.09 + k * 0.025; k += 1
    return norm(out, 0.6)


def morse(sec=1.2):
    """A telegraph key: short and long clicky beeps."""
    out = np.zeros(int(sec * SR)); p = 0.0
    for L in (0.05, 0.05, 0.14, 0.05, 0.14, 0.14, 0.05, 0.05):
        if p + L > sec:
            break
        tt = _t(L)
        _add(out, np.sin(2 * np.pi * 760 * tt) * np.clip(tt / 0.004, 0, 1) * np.clip((L - tt) / 0.004, 0, 1), p)
        p += L + 0.06
    return norm(out, 0.45)


SOUNDS.update({"sputter": sputter, "morse": morse})
GAINS.update({"sputter": 0.5, "morse": 0.25})


# ── Short #17 (Roy Sullivan, lightning x7): thunder, electric zap, bear growl, rain bed ──
def thunder(sec=3.2, seed=21):
    """A close strike: a sharp tearing crack, then a long rolling rumble that swells and fades (with reverb)."""
    rng = np.random.default_rng(seed)
    n = int(sec * SR); tt = _t(sec); out = np.zeros(n)
    crack = _bp(_noise(n), 900, 9000) * np.exp(-tt * 28) * 1.6
    for i in range(6):  # a ripple of crack fragments (the "tearing" sound)
        p = rng.uniform(0.0, 0.18)
        k = int(0.05 * SR); _add(crack, _bp(_noise(k), 1200, 8000) * np.hanning(k) * rng.uniform(0.4, 1.0), p)
    env = np.clip(tt / 0.25, 0, 1) * np.exp(-tt * 1.1)
    roll = 1 + 0.5 * np.sin(2 * np.pi * 1.7 * tt) * np.sin(2 * np.pi * 0.6 * tt + 1)
    rumble = _lp(_noise(n), 140) * 9 * env * roll + _bp(_noise(n), 60, 400) * 2.5 * env * roll
    out = crack + rumble
    return norm(_reverb(out, 1.8, 0.3)[:n], 0.95)


def zap(sec=0.7, seed=9):
    """Electricity: a buzzing 120 Hz arc with crackles and a hot sizzle tail."""
    rng = np.random.default_rng(seed)
    n = int(sec * SR); tt = _t(sec)
    buzz = np.sign(np.sin(2 * np.pi * 120 * tt + 3 * np.sin(2 * np.pi * 9 * tt))) * 0.35 * np.exp(-tt * 5)
    hissy = _bp(_noise(n), 2500, 10000) * np.exp(-tt * 4) * 0.8
    out = buzz + hissy
    p = 0.0
    while p < sec * 0.7:
        k = int(0.006 * SR); _add(out, _noise(k) * rng.uniform(0.6, 1.4), p); p += rng.uniform(0.006, 0.04)
    return norm(out * _env(n, 0.002, 0.15), 0.8)


def growl(sec=1.4):
    """A bear growl: a low rough voice (sawtooth with jitter + breath noise) through a moving vowel filter."""
    n = int(sec * SR); tt = _t(sec)
    f = 70 + 18 * np.sin(2 * np.pi * 1.3 * tt) + 6 * _lp(_noise(n), 30) * 20
    ph = np.cumsum(f) / SR
    saw = 2 * (ph % 1) - 1
    voice = _bp(saw + _noise(n) * 0.5, 150, 900 + 400 * np.sin(2 * np.pi * 0.9 * tt))
    env = np.clip(tt / 0.15, 0, 1) * np.clip((sec - tt) / 0.35, 0, 1) * (0.8 + 0.2 * np.sin(2 * np.pi * 7 * tt))
    return norm(voice * env, 0.8)


def rain(sec=4.0):
    """Steady rain: soft wide noise with random drop ticks."""
    n = int(sec * SR); rng = np.random.default_rng(31)
    out = _bp(_noise(n), 400, 6000) * 0.35
    for p in rng.uniform(0, sec - 0.01, int(sec * 60)):
        k = int(0.004 * SR); _add(out, _bp(_noise(k), 2000, 9000) * rng.uniform(0.2, 0.7), p)
    return norm(out * _env(n, 0.4, 0.6), 0.6)


SOUNDS.update({"thunder": thunder, "zap": zap, "growl": growl, "rain": rain})
GAINS.update({"thunder": 0.9, "zap": 0.55, "growl": 0.6, "rain": 0.22})


# ── Short #18 (Lawnchair Larry): high-altitude wind, jet airliner pass, pellet gun, police siren, rope snap ──
def wind(sec=4.0, seed=41):
    """High, cold wind: a hollow band of noise that gusts slowly (good under the whole flight)."""
    n = int(sec * SR); tt = _t(sec)
    gust = 0.55 + 0.45 * np.sin(2 * np.pi * 0.23 * tt + 1) * np.sin(2 * np.pi * 0.11 * tt)
    whistle = _bp(_noise(n), 700 + 0 * tt, 1500) * 0.5 * gust ** 2
    body = _bp(_noise(n), 120, 900) * gust
    return norm((body + whistle) * _env(n, 0.6, 0.8), 0.6)


def jet(sec=3.0):
    """A jet airliner passing: rising-then-falling roar with a whining turbine tone (doppler)."""
    n = int(sec * SR); tt = _t(sec); m = tt / sec
    env = np.exp(-((m - 0.45) / 0.22) ** 2)
    roar = _bp(_noise(n), 150, 2500) * env * 1.2
    f = 1800 * (1.12 - 0.24 * m)
    whine = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.08 * env
    return norm(roar + whine, 0.85)


def pellet(sec=0.25):
    """A pellet / air gun: a short dry 'pfft' crack with a tiny metallic click."""
    n = int(sec * SR); tt = _t(sec)
    puff = _bp(_noise(n), 800, 6000) * np.exp(-tt * 40)
    click = np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt * 120) * 0.4
    return norm(puff + click, 0.8)


def siren(sec=2.0):
    """A police siren (wail) at a little distance."""
    n = int(sec * SR); tt = _t(sec)
    f = 950 + 350 * np.sin(2 * np.pi * 0.9 * tt - 1.2)
    ph = np.cumsum(f) / SR
    tone = np.sin(2 * np.pi * ph) * 0.6 + np.sin(4 * np.pi * ph) * 0.15
    return norm(_lp(tone, 3500) * _env(n, 0.15, 0.5), 0.6)


def snap(sec=0.5):
    """A rope snapping under load: a sharp crack plus a fast whip-whoosh."""
    n = int(sec * SR); tt = _t(sec)
    crack = _bp(_noise(n), 1500, 9000) * np.exp(-tt * 60) * 1.4
    whip = _bp(_noise(n), 300, 3000) * np.exp(-((tt - 0.08) / 0.05) ** 2) * 0.7
    thud = np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 25) * 0.5
    return norm(crack + whip + thud, 0.9)


SOUNDS.update({"wind": wind, "jet": jet, "pellet": pellet, "siren": siren, "snap": snap})
GAINS.update({"wind": 0.3, "jet": 0.5, "pellet": 0.6, "siren": 0.3, "snap": 0.8})


# ---- Short #28 Doss v4 (owner 2026-12-25: "guns fire and bombing more realistic and continuous")
def _crack(L=0.09, bright=6500, k=70):
    """one rifle shot: supersonic crack + body thump + a short slap-back off the cliff"""
    c = _lp(_noise(int(L * SR)), bright) * np.exp(-_t(L) * k)
    b = _sine_sweep(140, 55, L, 0.6) * np.exp(-_t(L) * 34) * 0.8
    x = c + b
    e = np.zeros(int(0.14 * SR) + len(x))
    e[: len(x)] += x
    d = int(0.09 * SR)
    e[d : d + len(x)] += _lp(x, 2500) * 0.25
    return e


def warbed(sec=10.0):
    """continuous battlefield: scattered rifle fire left/right of near-far, machine-gun bursts every ~1.5 s,
    distant artillery thuds and a low war rumble; no gaps longer than ~0.4 s"""
    n = int(sec * SR)
    x = np.zeros(n + int(2 * SR))
    tt = 0.0
    while tt < sec:  # rifle fire
        far = _rng.uniform() < 0.6
        c = _crack(bright=3000 if far else 6500) * (_rng.uniform(0.15, 0.35) if far else _rng.uniform(0.4, 0.7))
        p = int(tt * SR)
        x[p : p + len(c)] += c
        tt += _rng.uniform(0.08, 0.45)
    tt = _rng.uniform(0.2, 0.8)
    while tt < sec:  # machine-gun bursts
        L = _rng.uniform(0.6, 1.6)
        b = mgburst(L, rate=_rng.uniform(9, 13)) * _rng.uniform(0.25, 0.55)
        if _rng.uniform() < 0.5:
            b = _lp(b, 2600)
        p = int(tt * SR)
        x[p : p + len(b)] += b
        tt += L + _rng.uniform(0.3, 1.4)
    tt = _rng.uniform(0.5, 1.5)
    while tt < sec:  # distant artillery
        b = _lp(boom(1.8), 400) * _rng.uniform(0.35, 0.6)
        p = int(tt * SR)
        x[p : p + len(b)] += b
        tt += _rng.uniform(1.4, 3.0)
    x = x[:n] + _lp(_noise(n), 120) * 0.5  # rumble
    e = np.ones(n)
    f = int(0.25 * SR)
    e[:f] = np.linspace(0, 1, f)
    e[-f:] = np.linspace(1, 0, f)
    return norm(x * e, 0.9)


def shell(sec=2.4):
    """a shell landing close: incoming whistle tail, sharp crack, deep boom, dirt raining down, ringing reverb"""
    n = int(sec * SR)
    x = np.zeros(n)
    c = _crack(0.06, 9000, 50) * 1.2
    x[: len(c)] += c
    x += _sine_sweep(90, 28, sec, 0.4) * np.exp(-_t(sec) * 2.4) * 1.3
    x += _lp(_noise(n), 300) * np.exp(-_t(sec) * 2.0) * 2.6
    debris = np.zeros(n)  # clods and stones falling 0.3-1.4 s
    for _ in range(60):
        p = int(_rng.uniform(0.25, 1.4) * SR)
        L = int(0.03 * SR)
        if p + L < n:
            debris[p : p + L] += _lp(_noise(L), 3500) * np.exp(-_t(0.03) * 120) * _rng.uniform(0.1, 0.4)
    x += debris
    return norm(_reverb(x, 1.2, 0.3)[:n], 0.95)


SOUNDS.update({"warbed": warbed, "shell": shell})
GAINS.update({"warbed": 0.42, "shell": 1.0})
