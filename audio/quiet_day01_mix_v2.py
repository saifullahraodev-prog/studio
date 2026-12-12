"""Day 1 sound design v2: real sound library + owner's song, shaped to the story.
Usage: python -I audio/quiet_day01_mix_v2.py <song file> <out.wav> [--no-music]
Library: D:/shorts/_SoundLibrary/<name>.wav (one-shots peak -3 dBFS, ambiences -26 dBFS RMS).

Mix rules
- One-off sounds land on the picture's action (shot start S[i] + offset).
- Ambience only inside its own scene, quiet, with fades: never a constant hiss.
- Music: song drop on the white flash (7.0 s); volume follows the story curve and
  ducks briefly under key sounds and while a text bubble is being read.
- Master: gain to -14 LUFS, true-peak limit -1.5 dB.
"""
import os
import sys
import wave
import subprocess
import numpy as np

SR = 48000
LIB = "D:/shorts/_SoundLibrary"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DUR = [135, 75, 96, 90, 84, 78, 90, 72, 72, 72, 60, 105, 60, 45, 240, 120]
S = np.cumsum([0] + DUR[:-1]) / 30.0
TOTAL = sum(DUR) / 30.0
N = int(round(TOTAL * SR))

FLASH = 7.0          # white flash into the past
SONG_DROP = 15.40    # where the song's beat drops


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
def design():
    # 0  hook: son at laptop, clock, the line                         0.0 - 4.5
    place("clock_tick", 0.15, -4, dur=6.7, fi=0.4, fo=0.4)
    place("keyboard", 0.10, -8, dur=1.6, fi=0.2, fo=0.4, pan=0.3)
    place("pop_bubble", S[0] + 0.30, +2, key=0.5)
    # 1  push in on Dad, tension builds into the flash                4.5 - 7.0
    place("heartbeat", S[1] + 0.4, -3, dur=2.0, fi=0.3, fo=0.3)
    place("swell_reverse", FLASH - 5.4 + 0.05, -4, fo=0.02)        # ends right on the flash
    place("boom_soft", FLASH, -3)
    place("flash_shimmer", FLASH, -9, fo=0.6)
    # 2  AGE 17 night bus stop                                        7.0 - 10.2
    amb("wind_night", S[2], S[3] + 0.3, -10, fade=0.6)
    place("car_pass", S[2] + 1.3, -5, pan=-0.3)
    # 3  AGE 18 the acceptance letter: he only holds it, then sets it down (owner: no tearing/folding)
    place("paper", S[3] + 0.25, -7, start=0.4, dur=0.7, fi=0.12, fo=0.3)    # soft rustle in his hands
    place("paper", S[3] + 2.05, -8, start=1.38, dur=0.4, fi=0.02, fo=0.2)    # quiet set-down
    # 4  AGE 19 warehouse, lifting boxes                              13.2 - 16.0
    steps("footsteps_indoor", S[4] + 0.2, 4, 0.6, -1)
    place("box_lift", S[4] + 1.5, +3, key=0.4)
    place("box_drop", S[4] + 2.3, +3, key=0.4)
    # 5  AGE 22 night bus home                                        16.0 - 18.6
    amb("bus_stop", S[5], S[6] + 0.2, -8, fade=0.4, start=6.0)
    amb("city_night", S[5], S[6] + 0.2, -12, fade=0.4)
    # 6  AGE 24 rain, restaurant window, the bread                    18.6 - 21.6
    amb("rain_light", S[6] - 0.2, S[7] + 0.4, -9, fade=0.5)
    amb("restaurant", S[6], S[6] + 2.0, -12, fade=0.5)
    place("paper", S[6] + 2.05, +2, start=0.4, dur=0.8, key=0.4)  # bread wrapper
    # 7  AGE 27 car breaks down in the rain                           21.6 - 24.0
    amb("rain_heavy", S[7], S[8] + 0.1, -7, fade=0.4)
    place("car_engine_fail", S[7] + 0.25, +6, dur=2.2, fo=0.4, key=0.45)
    place("thunder_far", S[7] + 1.0, -5, dur=2.6, fo=1.0)
    # 8  AGE 30 the baby, late night kitchen                          24.0 - 26.4
    place("clock_tick", S[8] + 0.1, -6, start=1.0, dur=2.3, fi=0.3, fo=0.3)
    place("baby_coo", S[8] + 0.5, +1, start=2.0, dur=1.6, fi=0.1, fo=0.4, key=0.4)
    # 9  AGE 33 "I already ate"                                       26.4 - 28.8
    place("mug_set", S[9] + 0.35, +3, key=0.4)                     # plate slid across
    place("pop_bubble", S[9] + 1.15, +2, key=0.5)
    read_window(S[9] + 1.15, S[10], 0.35)
    # 10 AGE 36 laid off, box in hands                                28.8 - 30.8
    amb("city_night", S[10], S[11] + 0.2, -12, fade=0.4, start=10.0)
    place("box_drop", S[10] + 0.2, +2, key=0.4)
    place("sigh", S[10] + 0.8, +5, dur=1.6, fo=0.3, key=0.5)
    # 11 AGE 38 missed birthday, home late                            30.8 - 34.3
    place("door_close", S[11] + 0.2, +1, key=0.4)
    place("clock_tick", S[11] + 0.6, -6, start=2.0, dur=2.8, fi=0.3, fo=0.5)
    place("paper", S[11] + 1.7, -1, start=3.0, dur=0.7)            # jacket rustle
    # 12 AGE 41 3:15 alarm                                            34.3 - 36.3
    place("alarm_beep", S[12] + 0.1, +6, dur=1.4, fo=0.1, key=0.7)
    place("chair_creak", S[12] + 0.9, 0, dur=0.7)
    place("light_switch", S[12] + 1.6, +3, key=0.5)
    # 13 flash back to now                                            36.3 - 37.8
    place("whoosh_soft", S[13] - 0.35, -6)
    place("clock_tick", S[13] + 0.3, -2, dur=8.5, fi=0.5, fo=1.5)
    # 14 the pour, the reply                                          37.8 - 45.8
    place("pour_tea", S[14] + 0.9, +3, dur=2.0, fi=0.1, fo=0.4, key=0.5)
    steps("footsteps_indoor", S[14] + 2.85, 2, 0.32, 0, first=4)
    place("mug_set", S[14] + 3.05, +3, key=0.5)                    # thermos set on desk
    place("pop_bubble", S[14] + 128 / 30, +2, key=0.5)
    # 15 Dad leaves, son's tear                                       45.8 - 49.8
    steps("footsteps_indoor", S[15] + 0.4, 4, 0.45, -1, first=8, fall=2.5)
    place("door_close", S[15] + 2.4, -6)


# story curve for the music (video seconds, dB)
CURVE = [
    (0.00, -60), (0.80, +9),      # the line: song's soft intro (itself ~20 dB under the drop)
    (4.50, +10), (6.60, +13),     # push-in: slowly leaning in
    (6.95, +13), (7.00, 0),        # the flash = the drop
    (26.20, 0), (26.80, -4),      # "I already ate"
    (28.60, -4), (28.90, -1),     # laid off
    (30.60, -1), (31.20, -5),     # missed birthday: softer
    (34.10, -5), (34.40, -1),     # 3:15 alarm: last push
    (36.10, -1), (36.45, -26),    # back to now: near silence
    (37.80, -26), (39.40, -8),    # the pour: music returns softly
    (41.80, -8), (42.30, -10),    # the reply: room to read
    (45.40, -10), (47.30, -3),    # his tear: swell
    (48.30, -3), (49.80, -60),    # fade with the picture
]


def music(song_path):
    song = read_any(song_path)
    off = SONG_DROP - FLASH
    m = song[int(off * SR): int(off * SR) + N]
    m = np.pad(m, ((0, N - len(m)), (0, 0)))
    body = song[int(15.5 * SR): int(55 * SR)]
    m = m * (10 ** (-21 / 20) / np.sqrt(np.mean(body ** 2)))
    t = np.arange(N) / SR
    db = np.interp(t, [p[0] for p in CURVE], [p[1] for p in CURVE])
    # smooth ducking: fast down (40 ms), slow back (400 ms), up to -5 dB
    d = duck.copy(); a_dn, a_up = np.exp(-1 / (0.04 * SR)), np.exp(-1 / (0.4 * SR))
    y = np.empty_like(d); v = 0.0
    for i in range(0, N, 48):          # 1 ms steps
        tgt = d[i:i + 48].max()
        k = a_dn ** 48 if tgt > v else a_up ** 48
        v = tgt + (v - tgt) * k
        y[i:i + 48] = v
    db = db - 5.0 * y
    return m * (10 ** (db / 20))[:, None]


def master(x, out_path):
    tmp = os.path.join(ROOT, ".cache", "music", "day01-v2-pre.wav")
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
    mix[:] *= 0.9                     # owner 2026-12-12: all effects about 10% down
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
