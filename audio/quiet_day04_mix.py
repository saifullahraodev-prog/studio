"""Day 4 (FAST / the runner) sound design: the song ELECTROSOULS (HARDX) from 0:30.00 + light effects on the beat cuts.
Usage: python -I audio/quiet_day04_mix.py <song file> <out.wav> [--no-music]
Library: D:/shorts/_SoundLibrary/<name>.wav (one-shots peak -3 dBFS, ambiences -26 dBFS RMS).

Mix rules
- The song carries this one: its soft part is the hook, its drop lands on the white flash (9.17 s),
  its calm part starts exactly on "back to now" (38.95 s). Effects sit under it, a few poke through.
- One-off sounds land on the picture's action (shot start S[i] + offset).
- Master: gain to -14 LUFS, true-peak limit.
"""
import os
import sys
import wave
import subprocess
import numpy as np

SR = 48000
LIB = "D:/shorts/_SoundLibrary"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# shot timing = engine/quiet/day04.tsx (beat grid: 9.17 + k * 0.49633 s, rounded to 60 fps frames; scenes are authored in 30 fps units)
DROP, BEAT = 9.17, 0.49633
SONG_AT = 30.0                       # video 0 = song 0:30.00
beatF = lambda k: int(round((DROP + k * BEAT) * 60)) / 2
B0 = [None, 0, 4, 8, 12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 44, 48, 50, 52, 56, 57, 58, 59, 60]
S = np.array([0.0] + [beatF(b) / 30.0 for b in B0[1:]])
TOTAL = beatF(66) / 30.0
N = int(round(TOTAL * SR))
FLASH = S[1]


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
    floor = -40.0                       # music level assumed when the music is (near) silent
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
HOOK_FREEZE = 258 / 30          # 8.60 s: the frame freezes in the song's silence; every effect cuts here
STEP_HOOK = 11 / 30             # race pace in the hook: a footfall every 11 frames


def runs(t0, t1, every, rel_db, name="run_steps", fall=0.0, first=0):
    n = max(1, int((t1 - t0) / every + 0.5))
    steps(name, t0, n, every, rel_db, first=first, fall=fall)


def design():
    # 0  HOOK: marathon finish, crowd behind the barriers; he runs past; two bubbles; slow-mo run-in; freeze
    amb("crowd_cheer_long", 0.0, HOOK_FREEZE, -10, fade=0.6, start=1.6)
    amb("crowd_murmur", 0.0, HOOK_FREEZE, -14, fade=0.6)
    runs(0.15, 95 / 30, STEP_HOOK, -10)                                # shot A: tracking him
    place("whoosh_soft", T(0, 104), -6)                               # shot B: he flashes past the spectators
    runs(T(0, 100), T(0, 116), STEP_HOOK, -8, first=3)
    place("pop_bubble", T(0, 118), +1, key=0.35)
    read_window(T(0, 118), T(0, 166), 0.25)
    place("pop_bubble", T(0, 168), +1, key=0.35)
    read_window(T(0, 168), T(0, 226), 0.25)
    runs(T(0, 236), HOOK_FREEZE - 0.1, 0.6, -6, first=5)              # shot C: slow-motion strides into the freeze
    place("flash_shimmer", FLASH, -8, fo=0.6)                          # the drop + white flash
    # 1  DAY 1: 5:00 alarm, he slaps it off
    place("alarm_beep", S[1] + 0.03, -3, dur=0.42, fo=0.05)          # owner 2026-12-14: no slap click on top of the alarm
    place("cloth", T(1, 30), -10, dur=0.6, fo=0.3)
    # 2  DAY 1: heavy jog in, grabs the lamp post, panting
    runs(S[2] + 0.05, T(2, 28), 0.36, -7, fall=1.0)
    place("panting", T(2, 26), -4, start=0.3, dur=1.6, fo=0.4)
    # 3  DAY 6: the flyer on the fridge, the marker circles the date
    place("paper", T(3, 4), -6, start=0.4, dur=0.5, fi=0.05, fo=0.2)
    place("pencil_write", T(3, 16), -6, dur=0.8, fo=0.2)
    # 4  DAY 19: rain; a car hits the puddle and drenches him
    amb("rain_heavy", S[4], S[5], -9, fade=0.15)
    runs(S[4] + 0.05, S[5], 0.33, -10, name="footsteps_wet")
    place("car_splash", S[4], -4, start=13.0, dur=1.9, fi=0.2, fo=0.5)
    place("water_splash", T(4, 23), -1, start=0.4, dur=1.0, fo=0.4, key=0.4)
    # 5  DAY 33: park, kids on bikes zoom past
    amb("birds_day", S[5], S[6], -12, fade=0.15)
    place("bike_ride", S[5] + 0.1, -6, dur=0.85, fo=0.3)
    place("bike_bell", T(5, 8), -6)
    # 6  DAY 34: he speeds up anyway (steps get quicker)
    for k, t in enumerate([0.04, 0.34, 0.6, 0.82]):
        place("run_steps", S[6] + t, -8 + k, start=max(0, onsets("run_steps")[k + 6] - 0.01), dur=0.3, fo=0.08)
    # 7  DAY 70: snow at night, steady run, breath
    amb("wind_night", S[7], S[8], -12, fade=0.2)
    runs(S[7] + 0.05, S[8], 0.38, -8, name="snow_steps")
    # 8  DAY 120: first 5K, last in; the banner swings down; he stops
    amb("wind_night", S[8], S[9], -16, fade=0.2, start=6.0)
    place("whoosh_soft", T(8, 7), -8)
    runs(S[8] + 0.05, T(8, 32), 0.4, -9, fall=1.5)
    place("panting", T(8, 34), -8, start=4.0, dur=1.1, fo=0.4)
    # 9  DAY 180: ice pack on the knee, flinch
    place("glass_slide", T(9, 9), -8, dur=0.4, fo=0.15)
    place("sigh", T(9, 14), -4, dur=0.7, fo=0.3)
    # 10 DAY 181: ties his laces, tugs them tight
    place("cloth", S[10] + 0.05, -10, start=1.5, dur=0.5, fo=0.2)
    place("zipper", T(10, 20), -8, dur=0.25, fo=0.1)
    # 11 DAY 300: up the hill, stops on top, chest heaving
    amb("birds_day", S[11], S[12], -12, fade=0.2, start=4.0)
    runs(S[11] + 0.05, T(11, 32), 0.34, -9)
    place("panting", T(11, 36), -8, start=7.0, dur=0.9, fo=0.3)
    # 12 DAY 420: the awl punches a new hole in the belt
    place("stamp", T(12, 30), -2, key=0.3)
    # 13 DAY 600: the worn pair goes on the hook
    place("cloth", T(13, 22), -10, start=0.5, dur=0.5, fo=0.2)
    place("box_drop", T(13, 38), -12, dur=0.4, fo=0.15)
    # 14 DAY 750: leading the club at dawn
    amb("birds_day", S[14], S[15], -14, fade=0.2, start=8.0)
    runs(S[14] + 0.05, S[15], 0.3, -9)
    runs(S[14] + 0.2, S[15], 0.3, -14, first=7)
    # 15 DAY 900: the last safety pin through the bib
    place("watch_clasp", T(15, 9), -4)
    # 16 DAY 1,000: a medal over his head
    amb("crowd_murmur", S[16], S[17], -12, fade=0.2, start=6.0)
    place("sparkle", T(16, 14), -10, fo=0.5)
    # 17 DAY 1,060: tick on the flyer: the race is tomorrow
    place("pencil_write", T(17, 16), -6, dur=0.7, fo=0.2)
    # 18-21 flashes: alarm, wet road, breath in snow, the old shoes
    place("alarm_beep", S[18], -5, dur=0.45, fo=0.1)
    place("footsteps_wet", S[19], -6, start=max(0, onsets("footsteps_wet")[0] - 0.01), dur=0.45, fo=0.1)
    place("snow_steps", S[20], -6, start=max(0, onsets("snow_steps")[0] - 0.01), dur=0.45, fo=0.1)
    place("whoosh_soft", S[21], -10, dur=0.45, fo=0.1)
    # 22 NOW: the freeze releases, he breaks the tape, the crowd erupts, the two spectators clap
    runs(S[22] + 0.02, T(22, 36), STEP_HOOK, -8, fall=1.0, first=2)
    place("tape_snap", T(22, 12), +1, key=0.4)
    place("crowd_cheer", T(22, 12), -3, fo=0.8)
    amb("crowd_cheer_long", T(22, 14), TOTAL, -7, fade=0.5, start=4.0)
    amb("applause_cheer", T(22, 44), TOTAL, -8, fade=0.4, start=1.2)


# music level vs its own body (dB); the song's own dynamics do the story
CURVE = [
    (0.00, -60), (0.35, +6), (8.45, +6), (9.10, 0),   # lift the soft hook part a little; drop at full body
    (TOTAL - 0.7, 0), (TOTAL, -60),       # fade with the picture
]


def music(song_path):
    song = read_any(song_path)
    m = song[int(SONG_AT * SR): int(SONG_AT * SR) + N]
    m = np.pad(m, ((0, N - len(m)), (0, 0)))
    body = song[int((SONG_AT + DROP) * SR): int((SONG_AT + 38.9) * SR)]
    m = m * (10 ** (-21 / 20) / np.sqrt(np.mean(body ** 2)))
    t = np.arange(N) / SR
    db = np.interp(t, [p[0] for p in CURVE], [p[1] for p in CURVE])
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
    tmp = os.path.join(ROOT, ".cache", "music", "day04-pre.wav")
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
