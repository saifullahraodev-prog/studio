"""Day 5 (SCARS) sound design: Adele "Skyfall" from 3:35.00 + effects for every memory.
Usage: python -I audio/quiet_day05_mix.py <song file> <out.wav> [--no-music]
Library: D:/shorts/_SoundLibrary/<name>.wav (one-shots peak -3 dBFS, ambiences -26 dBFS RMS).

Music shape (owner 2026-12-15): starts at 3:35 softly under the hook, rises to full when the flashback starts,
a little higher for the fast montage, then comes down when the flashback ends (back to the living room).
"""
import os
import sys
import wave
import subprocess
import numpy as np

SR = 48000
LIB = "D:/shorts/_SoundLibrary"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SONG_AT = 3 * 60 + 35.0              # video 0 = song 3:35.00 (owner 2026-12-15)
# shot starts (s) = engine/quiet/day05.tsx DAY05 table
S = np.array([0, 5, 6.8, 9, 11, 13.9, 15.2, 16.1, 17, 19.5, 22, 24, 24.71, 25.43, 26.14, 26.85, 27.56, 28.28, 29.58, 30.29, 31, 33.2, 35])   # upgrade pass 2026-12-15
TOTAL = 38.0
N = int(round(TOTAL * SR))
FLASH, MONT, BACK = 5.0, 24.0, 31.0


def T(i, f):
    """Video time (s) of frame f in shot i."""
    return S[i] + f / 30.0


def read_any(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float64).reshape(-1, 2) / 32768


_cache = {}


def snd(name):
    if name not in _cache:
        _cache[name] = read_any(os.path.join(LIB, name + ".wav"))
    return _cache[name]


def fades(x, fi=0.005, fo=0.05):
    x = x.copy()
    a, b = min(len(x), int(fi * SR)), min(len(x), int(fo * SR))
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x


def onsets(name, thr_db=-24, gap=0.18):
    """Start times of separate hits in a file (e.g. single footsteps)."""
    x = np.abs(snd(name)).max(1)
    w = int(0.01 * SR); n = len(x) // w
    e = 20 * np.log10(x[: n * w].reshape(n, w).max(1) + 1e-9)
    out, last = [], -9
    for i in range(1, n):
        t = i * 0.01
        if e[i] > thr_db and e[i - 1] <= thr_db and t - last > gap:
            out.append(t); last = t
    return out


mix = np.zeros((N, 2))
duck = np.zeros(N)          # 0..1: how much the music should step aside
log = []


CUES = []


def place(name, t, rel_db, start=0.0, dur=None, fi=0.005, fo=0.06, key=0.0, pan=0.0):
    """rel_db = how loud this sound sits against the music at that moment (+ above, - below)."""
    x = snd(name)[int(start * SR):]
    if dur is not None: x = x[:int(dur * SR)]
    x = fades(x, fi, fo)
    if pan: x = x * np.array([1 - max(0, pan), 1 + min(0, pan)])
    a = int(t * SR)
    if a >= N: return
    CUES.append(dict(name=name, t=t, rel=rel_db, x=x, amb=dur is not None and dur > 2.0 and fi >= 0.3))
    if key:  # music steps aside under this sound
        b = min(N, a + min(len(x), int(0.8 * SR)))
        duck[a:b] = np.maximum(duck[a:b], key)


def _rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)


def render(mus):
    """Auto-level every cue against the music bed where it plays, then mix."""
    floor = -28.0                       # music level assumed when the music is (near) silent (keeps the quiet reply audible)
    for c in CUES:
        x, a = c["x"], int(c["t"] * SR)
        b = min(N, a + len(x)); x = x[: b - a]
        if c["amb"]:
            x_db = _rms_db(x); win = mus[a:b]
        else:                           # loudest 0.1 s of the sound vs music over its first second
            w = int(0.1 * SR); st = int(0.02 * SR)
            x_db = max(_rms_db(x[i:i + w]) for i in range(0, max(1, len(x) - w + 1), st))
            win = mus[a:min(b, a + SR)] if b > a else mus[a:a + 1]
        m_db = max(_rms_db(win), floor)
        g = float(np.clip(m_db + c["rel"] - x_db, -40, 24))
        y = x * 10 ** (g / 20)
        if not c["amb"]:                # tame the spike (peaks <= body + 7 dB), then top the body back up; repeat
            tgt = m_db + c["rel"]
            for _ in range(4):
                thr = 10 ** ((tgt + 7) / 20)
                blk = int(0.002 * SR); nb = -(-len(y) // blk)
                env = np.pad(np.abs(y).max(1), (0, nb * blk - len(y))).reshape(nb, blk).max(1)
                gr = np.minimum(1.0, thr / (env + 1e-12))
                for i in range(1, nb):    # release ~40 ms
                    gr[i] = min(gr[i], gr[i - 1] + (1 - gr[i - 1]) * 0.05)
                y = y * np.repeat(gr, blk)[:len(y), None]
                w = int(0.1 * SR); st = int(0.02 * SR)
                body = max(_rms_db(y[i:i + w]) for i in range(0, max(1, len(y) - w + 1), st))
                y = y * 10 ** (np.clip(tgt - body, -12, 12) / 20)
            g = 20 * np.log10(np.abs(y).max() / (np.abs(x).max() + 1e-12) + 1e-12)
        mix[a:b] += y
        log.append(f"{c['t']:6.2f}s  {c['name']:18s} {c['rel']:+4.0f} vs music  (music {m_db:6.1f} dB, gain {g:+5.1f})")


def amb(name, t0, t1, rel_db, fade=0.5, start=0.0):
    place(name, t0, rel_db, start=start, dur=t1 - t0, fi=fade, fo=fade)


def steps(name, t0, count, every, rel_db, first=0, key=0.0, fall=0.0):
    on = onsets(name)
    for k in range(count):
        o = on[(first + k) % len(on)]
        place(name, t0 + k * every, rel_db - k * fall, start=max(0, o - 0.01), dur=0.32, fo=0.08, key=key)


def read_window(t0, t1, amount):
    a, b = int(t0 * SR), int(t1 * SR)
    duck[a:b] = np.maximum(duck[a:b], amount)


# ---------------- cue sheet ----------------
def runs(t0, t1, every, rel_db, name="run_steps", fall=0.0, first=0):
    n = max(1, int((t1 - t0) / every + 0.5))
    steps(name, t0, n, every, rel_db, first=first, fall=fall)


def design():
    # 0 HOOK (2026): living room, clock ticking, the teen's line pops up; white flash into 1956
    amb("clock_tick", 0.0, FLASH, -16, fade=0.4)
    place("pop_bubble", T(0, 36), +1, key=0.35)
    place("teen_sob", T(0, 40), -3, fi=0.15, fo=0.6)                 # owner 2026-12-15: the teen's hurt while he says it
    place("sigh", T(0, 96), -6, dur=0.8, fo=0.4)
    read_window(T(0, 36), T(0, 110), 0.25)
    place("chair_creak", T(0, 108), -10, dur=0.7, fo=0.3)
    # 1-3 RIVER (1956): wide wade; close-up: her hand slips under, he grabs it, hauls her out; the bank
    amb("river_flow", S[1], S[4], -9, fade=0.3)
    amb("fire_crackle", S[1], S[4], -20, fade=0.4, start=10.0)      # the village burning far behind
    place("water_splash", T(2, 9), -1, start=0.4, dur=1.0, fo=0.4, key=0.4)        # her hand goes under
    place("water_splash", T(2, 20), -4, start=2.0, dur=0.6, fo=0.3)                 # his hand plunges in: the grab
    place("water_splash", T(2, 46), -3, start=0.4, dur=0.9, fo=0.4, key=0.3)        # hauled out
    place("panting", S[3] + 0.1, -5, start=0.3, dur=1.7, fo=0.5)
    # 4-7 FIRE (1971): two workers jog out, smoke builds, he runs in; carries his friend out; knees; the burn
    amb("fire_roar", S[4], S[8], -7, fade=0.3)
    amb("fire_crackle", S[4], S[8], -12, fade=0.3)
    amb("crowd_murmur", S[4], T(4, 50), -16, fade=0.3)
    runs(S[4] + 0.1, T(4, 44), 0.4, -9)                                # the two workers jogging out
    runs(T(4, 52), T(4, 84), 0.36, -7, first=4)                        # his run in
    place("whoosh_soft", T(4, 74), -4)                                 # the flare swallows him
    runs(S[5] + 0.1, S[6] - 0.1, 0.5, -7, first=8, fall=0.5)           # slow heavy steps with the friend
    place("panting", S[5] + 0.3, -6, start=4.0, dur=1.2, fo=0.4)
    place("dough_thud", T(6, 9), -4, key=0.3)                          # down on his knees
    place("sigh", T(6, 14), -4, dur=0.8, fo=0.3)
    amb("fire_crackle", S[7], S[8], -6, fade=0.15, start=4.0)          # close on the smoking burn
    # 8-10 FLOOD (1979): water fills the room, the baby lifted; dissolve to the roof in the rain; dissolve to dawn
    amb("flood_rush", S[8], S[9] + 0.5, -8, fade=0.3)
    place("wade_water", S[8] + 0.2, -6, dur=2.0, fo=0.4)
    place("baby_cry", T(8, 20), -8, dur=1.6, fo=0.5)
    amb("rain_heavy", S[9] - 0.2, S[10] + 0.5, -8, fade=0.5)
    amb("flood_rush", S[9], S[10], -14, fade=0.3, start=6.0)
    place("thunder_far", T(9, 31), -6, dur=2.0, fo=0.8)
    place("baby_coo", T(9, 40), -12, start=3.0, dur=1.2, fo=0.4)
    amb("rain_light", S[10], S[11], -14, fade=0.5)                     # dawn drizzle
    place("paper", T(10, 18), -8, start=0.4, dur=0.5, fi=0.05, fo=0.2)  # wiping the photo
    # 11-19 MONTAGE: one short sound on each flash (the 2009 grave is held longer)
    place("rain_light", S[11], -10, dur=0.7, fi=0.05, fo=0.2)          # 1979 asleep in the car
    place("snow_steps", S[12] + 0.1, -9, start=0.2, dur=0.55, fo=0.2)  # 1980 the queue
    place("tool_clank", S[13] + 0.2, -8, dur=0.45, fo=0.2)             # 1983 the brick goes down
    place("footsteps_indoor", S[14] + 0.05, -9, dur=0.65, fo=0.2)      # 1988 second shift
    place("church_bell", S[15], -6, dur=0.72, fo=0.3)                  # 1995 the wedding
    place("heart_monitor", S[16], -6, dur=0.7, fo=0.15)                # 2008 the hospital
    place("rain_light", S[17], -7, dur=1.3, fi=0.25, fo=0.3)           # 2009 the grave, rain on the umbrella
    place("baby_coo", S[18] + 0.05, -8, start=1.0, dur=0.65, fo=0.2)   # 2010 the newborn
    place("clock_tick", S[19], -12, dur=0.7, fo=0.2)                   # 2026 back in the room
    # 20-22 REPLY (2026): he sits down on the floor, the sleeve slides back, his reply pops up
    amb("clock_tick", BACK, TOTAL, -18, fade=0.5, start=1.0)
    place("chair_creak", S[20] + 0.15, -10, dur=0.8, fo=0.3)
    place("cloth", T(21, 10), -6, dur=0.8, fo=0.3)
    place("pop_bubble", T(22, 18), +1, key=0.35)
    read_window(T(22, 18), T(22, 70), 0.25)
    place("sigh", T(22, 64), -10, dur=0.8, fo=0.4)


# music level vs its own body (dB), the owner's shape
CURVE = [   # owner 2026-12-15: every change eases in and out, no jumps
    (0.00, -40), (1.5, -9), (FLASH - 2.4, -9), (FLASH + 2.0, 0),      # soft under the hook, swells into the flashback
    (MONT - 1.5, 0), (MONT + 1.5, +3),                                 # a little higher for the montage
    (BACK - 0.2, +3), (BACK + 2.6, -40),                               # owner: eases out completely while Grandpa sits down
    (TOTAL, -40),                                                      # the reply plays in the quiet room
]


def eased(t):
    """Curve with a smooth S-shaped ease between every pair of points (no corners)."""
    xs, ys = np.array([p[0] for p in CURVE]), np.array([p[1] for p in CURVE])
    k = np.clip(np.searchsorted(xs, t, side="right") - 1, 0, len(xs) - 2)
    u = np.clip((t - xs[k]) / (xs[k + 1] - xs[k]), 0, 1)
    u = u * u * (3 - 2 * u)
    return ys[k] + (ys[k + 1] - ys[k]) * u


def music(song_path):
    song = read_any(song_path)
    m = song[int(SONG_AT * SR): int(SONG_AT * SR) + N]
    m = np.pad(m, ((0, N - len(m)), (0, 0)))
    body = song[int((SONG_AT + FLASH) * SR): int((SONG_AT + BACK) * SR)]
    m = m * (10 ** (-21 / 20) / np.sqrt(np.mean(body ** 2)))
    t = np.arange(N) / SR
    db = eased(t)
    d = duck.copy(); a_dn, a_up = np.exp(-1 / (0.04 * SR)), np.exp(-1 / (0.4 * SR))
    y = np.empty_like(d); v = 0.0
    for i in range(0, N, 48):
        tgt = d[i:i + 48].max()
        k = a_dn ** 48 if tgt > v else a_up ** 48
        v = tgt + (v - tgt) * k
        y[i:i + 48] = v
    db = db - 5.0 * y
    return m * (10 ** (db / 20))[:, None]


def master(x, out_path):
    tmp = os.path.join(ROOT, ".cache", "music", "day05-pre.wav")
    os.makedirs(os.path.dirname(tmp), exist_ok=True)
    pk = np.abs(x).max(); x = x / max(pk / 0.5, 1e-9)
    with wave.open(tmp, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", tmp, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    i_lufs = float([l for l in r.splitlines() if l.strip().startswith("I:")][-1].split()[1])
    g = -14.0 - i_lufs
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-af",
                    f"volume={g:.2f}dB,alimiter=limit=0.76:attack=2:release=80:level=disabled",
                    "-ar", str(SR), out_path], check=True)
    return i_lufs, g


def main():
    song_path, out_path = sys.argv[1], sys.argv[2]
    no_music = "--no-music" in sys.argv
    design()
    mus = music(song_path)
    render(mus)
    mix[:] *= 0.9                     # same effect level the owner chose for Day 1
    fx = mix.copy()
    full = fx + (0 if no_music else mus)
    i_lufs, g = master(full, out_path)
    stem = out_path.replace(".wav", "_SFX-only.wav")
    sub = fx * (10 ** (g / 20)) / max(np.abs(full).max() / 0.5, 1e-9)
    with wave.open(stem, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(sub, -1, 1) * 32767).astype(np.int16).tobytes())
    open(out_path.replace(".wav", "_cues.txt"), "w", encoding="utf-8").write("\n".join(sorted(log)) + "\n")
    print(f"ok {out_path}  {len(log)} cues  pre {i_lufs:.1f} LUFS, gain {g:+.1f} dB")


if __name__ == "__main__":
    main()
