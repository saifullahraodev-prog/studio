"""Day 3 (OVERNIGHT / LUCKY) sound design: the song ELECTROSOULS (HARDX) from 0:30.00 + light effects on the beat cuts.
Usage: python -I audio/quiet_day03_mix.py <song file> <out.wav> [--no-music]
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
# shot timing = engine/quiet/day03.tsx (beat grid: bar starts at 9.17 + k * 0.49633 s, frame-rounded)
DROP, BEAT = 9.17, 0.49633
SONG_AT = 30.0                       # video 0 = song 0:30.00
beatF = lambda k: int(round((DROP + k * BEAT) * 30))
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
def design():
    # 0  OPEN: the line outside the bakery, two passers-by, push in to her   0.0 - 9.17
    amb("crowd_murmur", 0.0, S[1] - 0.45, -9, fade=0.8)
    steps("footsteps_indoor", 0.15, 4, 0.42, -9, fall=1.5)
    place("pop_bubble", T(0, 50), +1, key=0.35)
    read_window(T(0, 50), T(0, 112), 0.25)
    place("pop_bubble", T(0, 120), +1, key=0.35)
    read_window(T(0, 120), T(0, 214), 0.25)
    place("shop_bell", T(0, 170), -10, fo=0.6)
    place("flash_shimmer", FLASH, -8, fo=0.6)                       # the drop + white flash
    # 1  DAY 1: 4:00 alarm
    place("alarm_beep", S[1] + 0.03, -3, dur=1.1, fo=0.2)
    place("cloth", T(1, 16), -9, dur=0.6, fo=0.3)
    # 2  DAY 1: kneading
    place("dough_thud", S[2] + 0.1, -5, dur=1.85, fo=0.2)
    # 3  DAY 9: first loaves out of the oven
    place("oven_open", S[3] + 0.02, -3)
    # 4  DAY 15: roadside, nobody stops
    amb("birds_day", S[4], S[5], -12, fade=0.2)
    place("car_pass", S[4] + 0.2, -10, fo=0.6)
    # 5  DAY 37: burnt tray into the bin
    place("tool_clank", T(5, 12), 0, key=0.3)
    # 6  DAY 38: again, flour puff
    place("dough_thud", S[6] + 0.05, -5, dur=0.9, fo=0.2)
    place("whoosh_soft", T(6, 2), -10)
    # 7  DAY 112: rain, packing up
    amb("rain_heavy", S[7], S[8], -7, fade=0.15)   # owner 2026-12-13: ~30% quieter
    # 8  DAY 180: walking home, unsold
    amb("wind_night", S[8], S[9], -10, fade=0.2)
    steps("footsteps_wet", S[8] + 0.1, 4, 0.48, -8)
    # 9  DAY 260: RENT DUE + coins
    place("coins_jar", T(9, 8), -2, key=0.3)
    # 10 DAY 261: head in hands
    place("sigh", T(10, 3), -1, dur=0.95, fo=0.3, key=0.3)
    # 11 DAY 401: asleep on the flour sacks
    place("clock_tick", S[11] + 0.05, -8, start=1.0, dur=1.85, fi=0.1, fo=0.3)
    # 12 DAY 512: bandaged, still kneading
    place("dough_thud", S[12] + 0.1, -5, dur=1.85, fo=0.2)
    # 13 DAY 873: first regular buys a loaf
    place("paper", T(13, 10), -6, start=0.4, dur=0.6, fi=0.05, fo=0.2)
    place("coins_jar", T(13, 34), -7)
    # 14 DAY 990: a small queue
    amb("crowd_murmur", S[14], S[15], -10, fade=0.2, start=6.0)
    # 15 DAY 1,204: FOR RENT comes down
    place("paper", T(15, 6), -4, start=0.4, dur=0.5, fi=0.05, fo=0.2)
    # 16 DAY 1,230: painting the awning
    place("cloth", S[16] + 0.05, -10, start=1.5, dur=0.9, fo=0.3)
    # 17 DAY 1,300: MY SHOP on the wall
    place("paper", T(17, 18), -4, start=0.4, dur=0.4, fi=0.05, fo=0.2)
    place("sparkle", T(17, 26), -10, fo=0.5)
    # 18-21 flashes: hands, oven, coin, the note
    place("dough_thud", S[18], -6, dur=0.45, fo=0.1)
    place("oven_open", S[19], -6, dur=0.45, fo=0.1)
    place("coins_jar", S[20], -5, dur=0.45, fo=0.1)
    place("paper", S[21], -6, start=0.4, dur=0.4, fi=0.02, fo=0.1)
    # 22 NOW: she hands the loaf over, he bites
    amb("crowd_murmur", S[22], TOTAL, -12, fade=0.4, start=12.0)
    place("paper", T(22, 8), -8, start=0.4, dur=0.5, fi=0.05, fo=0.2)
    place("bread_bite", T(22, 44), +2, key=0.6)   # owner 2026-12-13: ~30% quieter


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
    tmp = os.path.join(ROOT, ".cache", "music", "day03-pre.wav")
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
