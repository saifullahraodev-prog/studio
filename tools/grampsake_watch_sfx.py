"""Grampsake Short #1 sound effects (no music: the owner adds ELECTROSOULS in YouTube from 0:05.7).
The tick is the motif: missing while the watch is stopped, loud in the silent beat, back after the kid winds it.
Usage: python -I tools/grampsake_watch_sfx.py  ->  public/grampsake/watch/sfx.wav (-18 LUFS, sits under the song)."""
import subprocess, sys, wave
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "audio"))
import numpy as np
import sfx

HB = 0.9375
UNITS = [3, 2, 3, 2, 3, 4, 3, 3, 3, 3, 5, 2, 6, 4, 4, 3, 3, 4]
ST = [sum(UNITS[:i]) * HB for i in range(len(UNITS))]
END = sum(UNITS) * HB
ev = []
def ticks(a, b, rate=5.0, g=0.4):
    t = a
    while t < b:
        ev.append((t, "tick", g * (1.0 if int((t - a) * rate) % 2 == 0 else 0.8)))
        t += 1 / rate
# 1-4 home: the watch is silent; a riser + whoosh into the flash
ev += [(ST[3] + 0.1, "riser", 0.6), (ST[3] + 1.25, "whoosh", 0.9)]
# 5-6 foxhole: the watch runs; a flare pops up
ticks(ST[4], ST[6], g=0.35)
ev += [(ST[5] + 1.6, "pop", 0.5), (ST[5] + 1.7, "hiss", 0.35, 1.6)]
# 7-8 the attack: machine guns, the shell, the tackle
ev += [(ST[6] + 0.25, "mgburst", 0.6), (ST[6] + 1.35, "mgburst", 0.5), (ST[6] + 1.9, "shell", 0.8)]
ev += [(ST[7] + 0.17, "impact", 1.0), (ST[7] + 0.5, "crunch", 0.6)]
# 9-12 the promise and the silent beat: only the tick (louder)
ticks(ST[8], ST[12], g=0.55)
# 13 the years (drop): rain / march / sea under the tick
ticks(ST[12], ST[13], g=0.3)
ev += [(ST[12], "rain", 0.35, 1.9), (ST[12] + 1.875 * 2, "sea", 0.35, 1.9)]
# 14 porch: the door
ev += [(ST[13] + 0.1, "creak", 0.5)]
# 17 the kid winds the crown (ratchet clicks), then it ticks again to the end
t = ST[16] + 0.4
while t < ST[16] + 1.5:
    ev.append((t, "tick", 0.55)); t += 0.075
ticks(ST[16] + 1.6, END, g=0.45)
x = sfx.render_events(ev, END)[: int(END * sfx.SR)]
# beds: wind in the forest (9-33.75 s), softer during the silent beat
n = len(x); tt = np.arange(n) / sfx.SR
w = sfx.SOUNDS["wind"](END) if "wind" in sfx.SOUNDS else np.zeros(n)
w = np.resize(np.asarray(w, dtype=np.float32), n)
env = np.clip((tt - ST[4]) / 0.6, 0, 1) * np.clip((ST[12] - tt) / 0.8, 0, 1) * np.where((tt > ST[9]) & (tt < ST[12]), 0.55, 1.0)
x = x + w * env * 0.35
x = x / max(1e-6, np.abs(x).max()) * 0.9
raw = ROOT / ".cache" / "tmp" / "gs-watch-sfx-raw.wav"; raw.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(raw), "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(sfx.SR); f.writeframes((x * 32767).astype(np.int16).tobytes())
out = ROOT / "public" / "grampsake" / "watch" / "sfx.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", "loudnorm=I=-18:TP=-2:LRA=11", "-ar", "48000", "-ac", "2", str(out)], check=True)
print("ok", out, f"{END:.2f}s", len(ev), "events")
