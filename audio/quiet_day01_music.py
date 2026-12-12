"""Day 1 music pass: owner's song under the SFX mix, volume shaped to the story beats.
Usage: python -I audio/quiet_day01_music.py <song.wav 48k stereo> <out.wav>
Song offset puts the song's drop (15.40 s) on the white flash into the past (video 7.00 s).
"""
import os
import sys
import wave
import subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SR = 48000
TOTAL = 1494 / 30.0           # 49.8 s
OFFSET = 15.40 - 7.00         # song time at video 0

# (video seconds, gain dB relative to the song's own level). Linear-in-dB between points.
CURVE = [
    (0.00, -60), (1.20, -8),      # opening: the song's quiet intro, kept minimal under the line
    (6.70, -8), (7.00, 0),        # white flash = the drop
    (26.20, 0), (26.90, -3),      # AGE 33 "I already ate": tender dip
    (28.60, -3), (29.00, 0),      # AGE 36 back up
    (30.60, 0), (31.40, -4),      # AGE 38 birthday: soft hold
    (34.10, -4), (34.50, 0),      # AGE 41 last push
    (36.15, 0), (36.45, -24),     # flash back to NOW: near silence
    (37.70, -24), (39.20, -10),   # the pour: music returns softly
    (41.80, -10), (42.40, -13),   # the reply bubble: room to read
    (45.60, -13), (47.40, -5),    # his tear: gentle swell
    (48.40, -5), (49.80, -60),    # fade with the picture
]


def read(path):
    with wave.open(path) as w:
        ch, sr, n = w.getnchannels(), w.getframerate(), w.getnframes()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float64) / 32768
    assert sr == SR, f"{path}: expected {SR} Hz"
    x = x.reshape(-1, ch)
    return np.repeat(x, 2, axis=1) if ch == 1 else x[:, :2]


def main(song_path, out_path):
    n = int(TOTAL * SR)
    song = read(song_path)
    a = int(OFFSET * SR)
    mus = song[a:a + n]
    t = np.arange(n) / SR
    db = np.interp(t, [p[0] for p in CURVE], [p[1] for p in CURVE])
    # main section sits at about -22 dBFS RMS so the SFX (ticks, paper, steps) still read on top
    main = song[int(15.5 * SR):int(55 * SR)]
    k = 10 ** (-22 / 20) / np.sqrt(np.mean(main ** 2))
    mus = mus * k * (10 ** (db / 20))[:, None]
    sfx = read(os.path.join(ROOT, "public", "quiet", "day01", "mix.wav"))[:n]
    sfx = np.pad(sfx, ((0, n - len(sfx)), (0, 0)))
    mix = mus + sfx * 0.9
    raw = os.path.join(ROOT, ".cache", "music", "day01-music-raw.wav")
    pcm = (np.clip(mix / max(1.0, np.abs(mix).max() / 0.95), -1, 1) * 32767).astype(np.int16)
    with wave.open(raw, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), out_path], check=True)
    print(f"ok {out_path} ({TOTAL:.2f}s, song {OFFSET:.2f}s -> {OFFSET + TOTAL:.2f}s)")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
