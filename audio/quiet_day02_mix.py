"""Day 2 (brothers) sound design: real sound library + a Pixabay piano/guitar track, shaped to the story.
Usage: python -I audio/quiet_day02_mix.py <song file> <out.wav> [--no-music]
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
# shot timing = engine/quiet/day02.tsx (dur in the shot's own frames, k = owner's slow-down)
DUR = [135, 75, 96, 90, 78, 78, 84, 72, 90, 66, 90, 66, 45, 240, 135]
K = [1.12, 1, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1, 1, 1.12]
REAL = [int(np.floor(d * k + 0.5)) for d, k in zip(DUR, K)]
S = np.cumsum([0] + REAL[:-1]) / 30.0
TOTAL = sum(REAL) / 30.0
N = int(round(TOTAL * SR))

FLASH = S[2]         # white flash into the past (7.53 s)
SONG_DROP = 15.40    # owner 2026-12-12: same song as Day 1 (.cache/music/song.wav); its beat drops at 15.4 s


def T(i, f):
    """Video time (s) of frame f in shot i's own timing."""
    return S[i] + f * K[i] / 30.0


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
    # 0  NOW: the kid zips his suitcase, the line                     0.0 - 5.0
    amb("city_night", 0.0, S[2], -16, fade=0.6)
    place("zipper", T(0, 8), -3, key=0.3)
    place("zipper", T(0, 40), -5, start=0.15, fo=0.3)
    place("pop_bubble", T(0, 8), +2, key=0.5)
    read_window(T(0, 8), S[1] + 0.4, 0.35)
    # 1  push in on the bare wrist, into the flash                    5.0 - 7.5
    place("heartbeat", S[1] + 0.2, -4, dur=2.2, fi=0.3, fo=0.3)
    place("swell_reverse", FLASH - 5.4 + 0.05, -4, fo=0.02)        # ends right on the flash
    place("boom_soft", FLASH, -4)
    place("flash_shimmer", FLASH, -10, fo=0.6)
    # 2  AGE 18: Dad fastens his watch on him                         7.5 - 11.7
    amb("birds_day", S[2], S[4] + 0.3, -16, fade=0.6)
    place("watch_tick", T(2, 0), -10, dur=1.6, fi=0.3, fo=0.5)
    place("cloth", T(2, 12), -8, dur=0.8, fo=0.3)
    place("watch_clasp", T(2, 37), +3, key=0.5)
    # 3  AGE 18: the acceptance letter goes in the drawer             11.7 - 15.6
    place("paper", T(3, 14), -6, start=0.4, dur=0.7, fi=0.1, fo=0.3)
    place("drawer_open", T(3, 46), 0, key=0.4)
    place("paper", T(3, 58), -9, start=1.38, dur=0.4, fi=0.02, fo=0.2)
    place("drawer_close", T(3, 65), +2, key=0.5)
    # 4  AGE 19: under the car                                        15.6 - 19.0
    amb("garage_room", S[4], S[5] + 0.2, -12, fade=0.4)
    place("ratchet", T(4, 6), -3, dur=2.6, fo=0.4, key=0.3)
    place("sparkle", T(4, 36), -12, fo=0.5)                        # the watch catches the work light
    # 5  AGE 20: delivery bike in the rain                            19.0 - 22.3
    amb("rain_heavy", S[5] - 0.2, S[6] + 0.3, -8, fade=0.4)
    for j in range(3):
        place("bike_ride", S[5] + 0.1 + j * 1.1, -8, dur=1.1, fi=0.05, fo=0.2)
    place("bike_bell", T(5, 44), -4, fo=0.4)
    # 6  AGE 21: asleep over the math book, late                      22.3 - 26.0
    amb("wind_night", S[6], S[7] + 0.2, -16, fade=0.5)
    place("clock_tick", S[6] + 0.1, -6, start=1.0, dur=3.4, fi=0.3, fo=0.4)
    place("sigh", T(6, 40), -6, dur=1.6, fo=0.4)                   # slow sleeping breath
    # 7  AGE 22: a note into the HIS COLLEGE jar                      26.0 - 29.1
    place("paper", T(7, 6), -6, start=0.4, dur=0.5, fi=0.05, fo=0.2)
    place("coins_jar", T(7, 19), 0, key=0.4)
    place("jar_set", T(7, 60), +1, key=0.4)
    # 8  AGE 24: "I GOT IN!!" through the door, quiet fist pump       29.1 - 33.0
    place("pop_bubble", T(8, 16), +2, key=0.5)
    read_window(T(8, 16), T(8, 50), 0.3)
    place("whoosh_soft", T(8, 51), -8)
    place("cloth", T(8, 52), -9, start=1.0, dur=0.6, fo=0.3)
    # 9  AGE 24: counting the cash, not enough                        33.0 - 35.9
    place("money_count", T(9, 2), +1, dur=T(9, 36) - T(9, 2), fo=0.25, key=0.3)
    place("clock_tick", T(9, 30), -8, start=3.0, dur=1.6, fi=0.3, fo=0.4)
    place("sigh", T(9, 46), +3, start=3.0, dur=1.6, fo=0.4, key=0.5)
    # 10 AGE 24: the pawn shop, the watch goes across the glass       35.9 - 39.8
    place("shop_bell", S[10] + 0.05, -6, fo=0.6)
    place("watch_tick", S[10] + 0.3, -10, start=4.0, dur=T(10, 60) - S[10] - 0.3, fi=0.4, fo=0.3)
    place("watch_clasp", T(10, 25), +2, key=0.5)                   # the clasp opens
    place("glass_slide", T(10, 31), +1, key=0.4)
    place("glass_slide", T(10, 59), -5, start=0.2)
    place("paper", T(10, 71), -6, start=0.4, dur=0.5, fi=0.05, fo=0.2)  # pawn ticket
    # 11 AGE 24: the bank, PAID                                       39.8 - 42.6
    amb("bank_room", S[11], S[12], -14, fade=0.4)
    place("paper", T(11, 4), -7, start=0.4, dur=0.6, fi=0.05, fo=0.2)
    place("stamp", T(11, 22), +5, key=0.6)
    # 12 back to NOW (quiet)                                          42.6 - 44.1
    place("whoosh_soft", S[12] - 0.35, -6)
    amb("city_night", S[12], TOTAL, -16, fade=0.8, start=6.0)
    # 13 he carries the suitcase down; the reply                      44.1 - 52.1
    steps("footsteps_indoor", T(13, 6), 3, 0.45, -2)
    place("cloth", T(13, 50), -6, dur=0.7, fo=0.3)
    place("cloth", T(13, 60), -5, start=1.5, dur=0.6, fo=0.3)         # lifts it
    steps("footsteps_indoor", T(13, 84), 4, 0.42, -1, first=4)
    place("suitcase_down", T(13, 127), +3, key=0.5)
    place("handle_extend", T(13, 141), +1, key=0.5)
    place("pop_bubble", T(13, 145), +2, key=0.5)
    read_window(T(13, 145), S[14], 0.35)
    # 14 the kid sees the bare wrist; the memory; the tear            52.1 - 57.2
    place("watch_tick", T(14, 46), -12, start=6.0, dur=T(14, 92) - T(14, 46), fi=0.4, fo=0.4)
    place("flash_shimmer", T(14, 44), -14, fo=0.8)


# story curve for the music (video seconds, dB vs the song's body level)
CURVE = [
    (0.00, -60), (0.80, +9),                  # the line: song's soft intro (itself ~20 dB under the drop)
    (S[1], +10), (FLASH - 0.15, +13),         # push-in: leaning in
    (FLASH, 0),                               # the flash = the lift
    (S[9], 0), (S[9] + 0.5, -3),              # not enough: a step down
    (S[11], -3), (T(11, 22), 0),              # PAID: back up
    (S[12] - 0.2, 0), (S[12] + 0.3, -26),     # back to now: near silence
    (S[13] + 0.6, -26), (S[13] + 2.4, -8),    # he carries it: music returns softly
    (S[14] - 0.4, -8), (T(14, 60), -3),       # the memory + tear: swell
    (TOTAL - 1.6, -3), (TOTAL, -60),           # fade with the picture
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
    tmp = os.path.join(ROOT, ".cache", "music", "day02-pre.wav")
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
