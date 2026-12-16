"""Day 6 (TREADMILL) sound design: ELECTROSOULS + treadmill belts, footfalls on the beat, the quit, the toll, the collapse.
Usage: python -I audio/quiet_day06_mix.py <song file> <out.wav> [--no-music]
Library: D:/shorts/_SoundLibrary/<name>.wav (one-shots peak -3 dBFS, ambiences -26 dBFS RMS).

Timing = engine/quiet/day06.tsx: video 0 = song 37.485 s (4-beat standing pre-roll over the riser), the drop and the
take-off land at PRE = 1.875 s. 128 BPM: beats at PRE + k * BEAT. Music shape: riser under the reasons, full from the
drop, thins under the toll, SILENCE when his knees hit (only the belts and his breath), returns softly at the payoff.
Every volume change eases in and out (owner rule).
"""
import os
import sys
import wave
import subprocess
import numpy as np

SR = 48000
LIB = "D:/shorts/_SoundLibrary"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BEAT = 60 / 128
PRE = 4 * BEAT
SONG_AT = 39.36 - PRE
TOTAL = PRE + 36
N = int(round(TOTAL * SR))
V = lambda m: PRE + m                       # music seconds (the TSX timeline) -> video seconds
B = lambda b: PRE + b * BEAT                # beat number -> video seconds
CUT = [0, B(11), B(30), B(51)]
TOLL, C4 = 30 * BEAT, 51 * BEAT
MQ = dict(stumble=7.5, grab=8.2, halt=9.6, sit0=9.9, sit1=11.1)
OC = dict(buckle=C4 + 0.45, knees=C4 + 0.85, hands=C4 + 1.35, prone=C4 + 1.9, payoff=30.0)
# bubble pop times (video s) = LINES in day06.tsx
POPS = [0.25, 0.5, 0.75,
        CUT[2] - 4.0, CUT[2] - 3.75, V(MQ["sit0"] + 0.3),
        CUT[3] - 4.0, CUT[3] - 3.75, CUT[3] - 3.5,
        V(31.0), V(31.5)]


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
duck = np.zeros(N)
log = []
CUES = []


def place(name, t, rel_db, start=0.0, dur=None, fi=0.005, fo=0.06, key=0.0, pan=0.0, x=None, amb=None):
    """rel_db = how loud this sound sits against the music at that moment. x = a ready-made array instead of a file."""
    x = (snd(name) if x is None else x)[int(start * SR):]
    if dur is not None: x = x[:int(dur * SR)]
    x = fades(x, fi, fo)
    if pan: x = x * np.array([1 - max(0, pan), 1 + min(0, pan)])
    a = int(t * SR)
    if a >= N: return
    CUES.append(dict(name=name, t=t, rel=rel_db, x=x, amb=(dur is not None and dur > 2.0 and fi >= 0.3) if amb is None else amb))
    if key:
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


def read_window(t0, t1, amount):
    a, b = int(t0 * SR), int(t1 * SR)
    duck[a:b] = np.maximum(duck[a:b], amount)


def varispeed(x, rate):
    """Play x with a speed that changes over time (rate per output sample, 1 = normal): a motor winding down."""
    pos = np.cumsum(rate); pos = pos[pos < len(x) - 1]
    i = pos.astype(int); f = (pos - i)[:, None]
    return x[i] * (1 - f) + x[i + 1] * f


# ---------------- footfalls (same phase maths as day06.tsx: a footfall on every t = k/2) ----------------
def obs_falls():
    out = [B(b) for b in range(2, 8)]                                   # jog with DISCIPLINE: one per beat
    k = 16
    while B(k / 2) < V(OC["buckle"]): out.append(B(k / 2)); k += 1      # sprint cadence from beat 8: two per beat
    return out


def dis_falls():
    return [B(b) for b in range(2, 77)]


def mot_falls():
    out = [B(1 + k / 2) for k in range(0, 14)]                           # burst: two per beat from beat 1
    out += [B(b) for b in range(8, 17) if B(b) < V(MQ["stumble"])]      # tiring: one per beat
    return out


def design():
    hum = snd("treadmill_hum")
    # PRE-ROLL: three idle belts, the three reasons pop up
    amb("treadmill_hum", 0.0, CUT[1], -16, fade=0.3)
    for t in POPS: place("pop_bubble", t, +1, key=0.3)
    read_window(0.25, PRE + 3.6, 0.2)
    # FOOTFALLS on the beat: DISCIPLINE even and soft, MOTIVATION's burst, OBSESSION louder and harder over time
    on = onsets("run_steps")
    for j, t in enumerate(dis_falls()):
        place("run_steps", t, -13, start=max(0, on[j % len(on)] - 0.01), dur=0.28, fo=0.08, pan=-0.15)
    for j, t in enumerate(mot_falls()):
        place("run_steps", t, -11 - 4 * (t > B(8)), start=max(0, on[(j + 3) % len(on)] - 0.01), dur=0.28, fo=0.08, pan=0.2)
    for j, t in enumerate(obs_falls()):
        close = CUT[2] <= t < V(19.0)                                    # the feet close-up: you hear every step
        rel = -6 if close else -10 + 3 * (t > CUT[2])
        place("run_steps", t, rel, start=max(0, on[(j + 7) % len(on)] - 0.01), dur=0.3, fo=0.08)
        if t > CUT[2] and j % 3 == 1:                                    # the weak leg scuffs
            place("footsteps_indoor", t + 0.04, rel - 4, dur=0.25, fo=0.1)
    # BELTS through the run
    amb("treadmill_hum", CUT[1], CUT[3], -15, fade=0.4, start=4.0)
    # MOTIVATION quits: stumble, grabs the rail, beep, his belt winds down, sits
    place("footsteps_indoor", V(MQ["stumble"]), -6, dur=0.35, fo=0.15)
    place("cloth", V(MQ["grab"]) - 0.1, -8, dur=0.5, fo=0.2)
    place("alarm_beep", V(MQ["grab"]), -10, dur=0.22, fo=0.08)
    n = int((MQ["halt"] - MQ["grab"] + 0.6) * SR)
    u = np.linspace(0, 1, n); rate = np.clip(1 - u * u * (3 - 2 * u), 0.18, 1)
    wind = varispeed(hum[int(10 * SR):], rate)
    wind = wind * np.linspace(1, 0, len(wind))[:, None] ** 1.5
    place("belt_wind_down", V(MQ["grab"]), -10, x=wind, fo=0.3, amb=True)
    place("cloth", V(MQ["sit0"]) + 0.3, -8, dur=0.8, fo=0.3)
    place("sigh", V(MQ["sit1"]) - 0.2, -6, dur=0.9, fo=0.4)
    # THE TOLL: ragged breath and his heart under the close-up
    place("panting", CUT[2] + 0.1, -5, start=0.3, dur=9.6, fi=0.4, fo=0.8, amb=True)
    place("heartbeat", CUT[2] + 0.2, -10, dur=9.5, fi=0.6, fo=0.8, amb=True)
    # THE COLLAPSE: music cuts out; only the belts, his breath and the hits
    amb("treadmill_hum", CUT[3], TOTAL, +4, fade=0.3, start=12.0)
    place("dough_thud", V(OC["knees"]), +3, key=0.5)                     # knees on the belt
    place("box_drop", V(OC["knees"]) + 0.02, -2, dur=0.5, fo=0.2)
    place("sub_drop", V(OC["knees"]), -4, dur=1.2, fo=0.5)
    place("dough_thud", V(OC["hands"]), -3)                              # hands slap down
    place("dough_thud", V(OC["prone"]) - 0.15, -2)                       # chest down
    place("panting", V(OC["knees"]) + 0.3, +2, start=4.0, dur=TOTAL - V(OC["knees"]) - 0.3, fi=0.3, fo=1.0, amb=True)
    place("heartbeat", V(OC["knees"]) + 0.5, -2, start=1.0, dur=V(OC["payoff"]) - V(OC["knees"]), fi=0.5, fo=1.5, amb=True)
    k = 0
    while V(OC["prone"]) + k * 2 * BEAT < TOTAL - 0.5:                   # each arm pull: a palm slap and a drag
        t = V(OC["prone"]) + k * 2 * BEAT
        place("dough_thud", t, -6 - (k % 2), key=0.0)
        place("cloth", t + 0.05, -7, dur=0.7, fo=0.3)
        k += 1
    read_window(V(31.0), TOTAL, 0.2)


# music level vs its own body (dB)
CURVE = [
    (0.0, -1), (PRE - 0.15, -1), (PRE + 0.05, 0),                     # the riser under the reasons (already soft in the song), then the drop
    (CUT[2] - 0.2, 0), (CUT[2] + 1.0, -5),                             # thins under the toll
    (CUT[3] - 0.25, -5), (CUT[3] + 0.05, -60),                         # silence as his legs go
    (V(OC["payoff"]) - 0.1, -60), (V(OC["payoff"]) + 1.6, -3),         # the softer section returns for the payoff
    (TOTAL - 1.4, -3), (TOTAL, -40),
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
    body = song[int((SONG_AT + PRE) * SR): int((SONG_AT + CUT[3]) * SR)]
    m = m * (10 ** (-21 / 20) / np.sqrt(np.mean(body ** 2)))
    t = np.arange(N) / SR
    db = eased(t)
    d = duck.copy(); a_dn, a_up = np.exp(-1 / (0.04 * SR)), np.exp(-1 / (0.4 * SR))
    y = np.empty_like(d); v = 0.0
    for i in range(0, N, 48):
        tgt = d[i:i + 48].max()
        kk = a_dn ** 48 if tgt > v else a_up ** 48
        v = tgt + (v - tgt) * kk
        y[i:i + 48] = v
    db = db - 5.0 * y
    return m * (10 ** (db / 20))[:, None]


def master(x, out_path):
    tmp = os.path.join(ROOT, ".cache", "music", "day06-pre.wav")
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
