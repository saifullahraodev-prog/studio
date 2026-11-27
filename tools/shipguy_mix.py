"""The Ship Guy: mix voice + procedural music bed + sound effects for a timeline.

Usage: python -I tools/shipguy_mix.py <slug>
Reads public/shipguy/<slug>/timeline.json + voice.wav, writes public/shipguy/<slug>/mix.wav (-14 LUFS).
Music mood per beat comes from the beat's `music=` param (sticky until changed); default "investigate".
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "audio"))
import sfx  # noqa: E402

SR = sfx.SR


def read_wav(p: Path) -> np.ndarray:
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0


def write_wav(p: Path, x: np.ndarray):
    y = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())


TRACKS_DIR = ROOT / "audio" / "library" / "howwe"  # YouTube Audio Library tracks (licence in audio/LICENSES.md)
TRACK_SETS = {
    # owner 2026-11-16: "the music is too loud and annoying" -> real, calm tracks instead of the code-made bed
    "calm": {"tense": "sparse-Laniakea - The Grey Room, Density & Time.mp3", "main": "curious-Behold The Mystery - Asher Fulero.mp3",
             "quiet": "soft-Snowfall - Asher Fulero.mp3", "hopeful": "soft-Fascination - Gregory Allison.mp3"},
}
MOOD_TO_TRACK = {"tense": "tense", "investigate": "main", "light": "main", "ragtime": "main", "somber": "quiet", "quiet": "quiet", "hopeful": "hopeful"}


def track_bed(path: Path, n: int) -> np.ndarray:
    """a music file looped (2 s crossfade) or trimmed to n samples, levelled by RMS."""
    x = read_wav(path)
    xf = 2 * SR
    y = x[:n].copy()
    while len(y) < n:
        r = np.linspace(0, 1, xf, dtype=np.float32)
        y[-xf:] = y[-xf:] * (1 - r) + x[:xf] * r
        y = np.concatenate([y, x[xf:]])[:n]
    rms = float(np.sqrt(np.mean(y.astype(np.float64) ** 2))) or 1.0
    return y * (0.16 / rms)


def real_music(segs, dur: float, voice: np.ndarray, set_name: str) -> np.ndarray:
    n = int(dur * SR)
    files = TRACK_SETS[set_name]
    beds = {k: track_bed(TRACKS_DIR / f, n) for k, f in files.items()}
    w = {k: np.zeros(n, dtype=np.float32) for k in beds}
    level = np.zeros(n, dtype=np.float32)
    for s0, s1, m in segs:
        k = MOOD_TO_TRACK.get(m, "main")
        a, b = int(s0 * SR), int(s1 * SR)
        w[k][a:b] = 1.0
        level[a:b] = 0.45 if m == "quiet" else 1.0  # the serious part: soft track, even lower
    k = int(1.5 * SR)

    def smooth(x: np.ndarray, kk: int = k) -> np.ndarray:  # centred moving average via cumulative sum (fast)
        c = np.cumsum(np.concatenate([np.zeros(1), x.astype(np.float64)]))
        i = np.arange(len(x)); lo = np.clip(i - kk // 2, 0, len(x)); hi = np.clip(i + kk // 2, 0, len(x))
        return ((c[hi] - c[lo]) / np.maximum(1, hi - lo)).astype(np.float32)
    out = sum(beds[m] * smooth(w[m]) for m in beds) * smooth(level)
    # duck under the voice (about -6 dB while speaking)
    env = smooth(np.abs(voice), int(0.25 * SR))
    duck = 1 - 0.5 * np.clip(env / ((np.max(env) * 0.2) or 1), 0, 1)
    out = out * duck
    f = int(1.0 * SR)
    out[:f] *= np.linspace(0, 1, f); out[-2 * f:] *= np.linspace(1, 0, 2 * f)
    return out.astype(np.float32)


# ================================================================== video #6 (Bellerophon 1815)
TPL6 = {"port1815", "barrel", "rowout", "bello", "map1815", "nile", "trafalgar", "waterloo", "nap", "maitland", "plans", "letter", "race",
        "boarding", "marines", "cabin", "stern", "devon", "crowd", "painter", "decision", "cage", "lawyer", "farewell", "hulk", "endcard6"}


def quiet6(tpl: str, p: dict) -> bool:
    """the respectful beats: the drowning, France disappearing, the farewell, the candle (no whoosh, no gags)"""
    st = p.get("step") or p.get("view") or ""
    return (tpl == "crowd" and st == "calm") or (tpl == "stern") or (tpl == "farewell" and st in ("arms", "thanks", "down", "ports", "hat", "candle"))


def events6(tpl: str, p: dict, t0: float, sec: float) -> list:
    if tpl not in TPL6:
        return []
    st = p.get("step") or p.get("view") or p.get("state") or p.get("mode") or p.get("act") or p.get("place") or ""
    e = []

    def add(dt, name, g=1.0, *extra):
        e.append((t0 + dt, name, g, *extra))
    if tpl == "port1815":
        if st == "night": add(0.6, "shipbell", 0.5)
        if st == "window": add(0.3, "creak", 0.6)
        if st == "block": add(0.4, "creak", 0.6); add(sec * 0.7, "hit", 0.4)
        if st == "frigates": add(0.3, "ding", 0.3)
    elif tpl == "barrel":
        if st in ("hold", "ballast", "search", "prep"): add(0.3, "creak", 0.7)
        if st == "tubes":
            for k in range(3):
                add(0.1 + k * 0.67, "knock", 0.9)
            add(sec * 0.5, "pop", 0.6)
        if st == "cross": add(0.1, "quill", 0.8); add(0.4, "stamp", 0.8)
        if st == "prep": add(sec * 0.55, "hit", 0.5)
        if st == "lid": add(0.3, "creak", 0.8); add(0.9, "pop", 0.7); add(sec * 0.8, "knock", 0.5)
        if st == "danish": add(0.3, "shipbell", 0.3)
    elif tpl == "rowout":
        if st in ("dawn", "flag", "envoys", "brig", "end"): add(0.2, "oars", 0.8)
        if st == "brigsail": add(0.3, "creak", 0.5)
    elif tpl == "bello":
        if st == "launch": add(0.2, "creak", 0.8); add(sec * 0.7, "splash", 0.9); e.append((t0, "crowd_bed", 0.5, sec))
        if st == "guns":
            for k in range(8):
                add(0.2 + k * sec * 0.08, "tick", 0.8)
            add(sec * 0.8, "ding", 0.5)
        if st == "crew": add(0.1, "riser", 0.35); add(sec * 0.8, "pop", 0.6)
        if st == "paint": add(0.2, "quill", 0.7)
        if st == "calendar":
            for k in range(4):
                add(0.3 + k * 0.5, "tick", 0.7)
        if st in ("old", "dock"): add(0.3, "creak", 0.9)
        if st == "scars": add(0.4, "pop", 0.5)
        if st == "name": add(0.3, "ding", 0.35)
    elif tpl == "nile":
        if st == "anchor":
            for k, dt in enumerate((0.3, 1.1, 1.8, 2.6)):
                if dt < sec: add(dt, "cannon", 0.8 - k * 0.1)
        if st == "size": add(0.1, "riser", 0.4); add(sec * 0.7, "pop", 0.6)
        if st == "masts":
            add(0.2, "cannon", 0.6)
            for k in range(3):
                add(0.6 + (6 + k * 10) / 30, "crunch", 0.6)
        if st == "drift": e.append((t0, "fire_bed", 0.5, sec)); add(0.3, "creak", 0.6)
        if st == "blast": add(10 / 30, "impact", 1.0)
        if st == "egypt": add(0.4, "boom", 0.35)
    elif tpl == "trafalgar":
        add(0.2, "cannon", 0.5); add(1.4, "cannon", 0.35)
    elif tpl == "waterloo":
        if st == "crown": add(0.5, "boing", 0.35); add(1.2, "hit", 0.5)
        else: add(0.2, "riser", 0.35); add(sec * 0.55 + 0.1, "boom", 0.6)
    elif tpl == "nap":
        add(0.3, "pop", 0.5)
    elif tpl == "maitland":
        if st in ("scope", "north"): add(0.4, "ding", 0.35)
        if st == "no": add(0.15, "hit", 0.6)
        if st == "point": add(0.3, "pop", 0.5)
    elif tpl == "plans":
        if st in ("1", "2", "3"): add(0.05, "quill", 0.7); add(0.2, "pop", 0.6)
        if st == "3": add(0.2, "boing", 0.4)
        if st == "savary": add(0.3, "pop", 0.5)
    elif tpl == "letter":
        if st == "quill": add(0.2, "quill", 0.9); add(1.6, "quill", 0.8); add(sec * 0.88, "stamp", 0.8)
        if st == "words":
            for k in range(3):
                add((4 + k * 14) / 30, "pop", 0.7)
        if st in ("greek", "law"): add(0.4, "ding", 0.35)
    elif tpl == "race":
        if st == "split": add(0.1, "riser", 0.45)
        if st == "credit": add(0.3, "ding", 0.5)
        if st == "nowind": add(0.4, "boing", 0.45)
        if st == "barge": add(0.1, "oars", 1.0); add(1.3, "oars", 0.9)
    elif tpl == "boarding":
        if st == "climb": add(0.3, "creak", 0.7)
        if st == "rule": add(0.4, "stamp", 0.8)
        if st == "watch":
            for k in range(4):
                add(0.2 + k * 0.4, "tick", 0.8)
    elif tpl == "marines":
        if st == "line": add(0.2, "drumroll", 0.8)
        if st == "drill":
            for k in range(int(sec / 0.67)):
                add(0.2 + k * 0.67, "stamp", 0.5)
        if st == "twist": add(0.4, "crunch", 0.35); add(0.7, "boing", 0.3)
        if st == "dream": add(0.1, "riser", 0.4); add(sec * 0.8, "ding", 0.5)
    elif tpl == "cabin":
        add(0.4, "ding", 0.25)
    elif tpl == "devon":
        if st == "brixham": add(0.5, "shipbell", 0.5)
        if st == "fruit": add(0.4, "pop", 0.5)
        if st == "whisper": add(sec * 0.45, "boing", 0.5); add(sec * 0.6, "oars", 0.9)
    elif tpl == "map1815":
        add(0.5, "ding", 0.3)
    elif tpl == "crowd":
        if st == "top":
            add(0.1, "riser", 0.35)
            for k in range(10):
                add(0.3 + k * sec * 0.08, "tick", 0.6)
            add(sec * 0.86, "ding", 0.5)
        if st == "boat":
            for k in range(8):
                add(0.2 + k * 0.12, "pop", 0.5)
        if st == "wide": add(0.1, "riser", 0.4); add(sec * 0.72, "ding", 0.5)
        if st == "paper": add(0.3, "stamp", 0.7)
        if st == "board": add(sec * 0.75, "boing", 0.35)
        if st == "ram": add(sec * 0.6, "crunch", 0.5)
        if st == "calm": add(sec * 0.45, "splash", 0.4)
        if st == "sign": add(0.3, "pop", 0.5)
    elif tpl == "painter":
        if st == "sketch": add(0.3, "quill", 0.6)
        else: add(0.3, "ding", 0.45)
    elif tpl == "decision":
        if st == "name": add(0.25, "stamp", 0.9)
        if st == "list":
            for k in range(3):
                add((4 + k * 12) / 30, "pop", 0.6)
        if st == "general": add(0.3, "quill", 0.5)
    elif tpl == "lawyer":
        if st == "chase": add(0.1, "oars", 0.6); add(0.3, "boing", 0.35); add(1.5, "boing", 0.3)
        if st == "note": add(0.2, "quill", 0.7)
        if st == "anchor":
            for k in range(14):
                add(0.2 + k * 0.12, "tick", 0.9)
        if st == "sail": add(0.3, "creak", 0.6)
        if st == "court": add(0.4, "stamp", 0.5)
    elif tpl == "farewell":
        if st == "wait":
            for k in range(6):
                add(0.2 + k * 0.3, "tick", 0.7)
        if st == "tap":
            for k in range(4):
                add(0.2 + k * 0.33, "tick", 0.6)
        if st == "tea": add(0.4, "ding", 0.25)
        if st == "arms": add(0.2, "drumroll", 0.6)
        if st in ("ships", "north"): add(0.4, "shipbell", 0.35)
        if st == "voyage": add(0.3, "ding", 0.3)
    elif tpl == "hulk":
        if st in ("paint", "captivity"): add(0.3, "quill", 0.4)
        if st == "waterloo": add(0.5, "boing", 0.4)
        if st == "breakup": add(0.4, "crunch", 0.6); add(1.6, "crunch", 0.5)
        if st == "prison": add(0.3, "creak", 0.7)
        if st == "head": add(0.4, "ding", 0.35)
    elif tpl == "endcard6":
        add(0.3, "ding", 0.5)
    return e


SEA6 = {"port1815": 0.9, "rowout": 1.0, "bello": 0.9, "nile": 0.7, "trafalgar": 0.5, "race": 1.0, "boarding": 0.5, "marines": 0.4, "stern": 1.0,
        "devon": 0.9, "crowd": 0.8, "painter": 0.8, "lawyer": 0.7, "farewell": 0.8, "hulk": 0.5, "endcard6": 0.8, "maitland": 0.4, "barrel": 0.25, "cabin": 0.3}
CROWD6 = {"hats": 0.6, "sign": 0.6, "guards": 0.5, "wide": 0.7, "bow": 0.6, "stern": 0.6, "cheer": 0.9, "board": 0.6, "crush": 0.7, "ram": 0.7, "top": 0.5, "boat": 0.5, "dusk": 0.25}
NO_SEA6 = {"map1815", "letter", "plans", "decision", "waterloo", "nap"}


def beds6(tl: dict, fps: int, dur: float, n: int) -> np.ndarray:
    """sea wash under the sea / on-deck shots, the crowd under the Plymouth shots (level curves smoothed over 1 s)"""
    sea_l = np.zeros(n, dtype=np.float32)
    crowd_l = np.zeros(n, dtype=np.float32)
    for b in tl["beats"]:
        a, z = int(b["from"] / fps * SR), int((b["from"] + b["dur"]) / fps * SR)
        tpl, p = b["tpl"], b["p"]
        st = p.get("step") or p.get("view") or p.get("state") or ""
        lv = SEA6.get(tpl, 0.0)
        if tpl in NO_SEA6 or (tpl == "crowd" and st == "paper") or (tpl == "farewell" and st in ("voyage", "candle")) \
                or (tpl == "port1815" and st == "window") or (tpl == "hulk" and st in ("piece", "head", "breakup")):
            lv = 0.0
        sea_l[a:z] = lv
        if tpl == "crowd":
            crowd_l[a:z] = CROWD6.get(st, 0.0)
    k = SR

    def smooth(x):
        c = np.cumsum(np.concatenate([np.zeros(1), x.astype(np.float64)]))
        i = np.arange(len(x))
        lo = np.clip(i - k // 2, 0, len(x))
        hi = np.clip(i + k // 2, 0, len(x))
        return ((c[hi] - c[lo]) / np.maximum(1, hi - lo)).astype(np.float32)
    sea = sfx.sea_bed(dur)[:n]
    out = np.pad(sea, (0, max(0, n - len(sea)))) * smooth(sea_l) * 0.55
    if crowd_l.max() > 0:
        crowd = sfx.library_sound("crowd_bed", dur)[:n]
        crowd = np.pad(crowd, (0, max(0, n - len(crowd))))
        out = out + crowd * smooth(crowd_l) * 0.5
    return out.astype(np.float32)


# --- Rules Written in Disaster #1 (Eastland, template "east" with s=<set> v=<variant>): voice + SFX only, no music
QUIET7 = {"sinking/", "boats20/noseat", "roll/over", "capsized/", "capsized/wide", "capsized/inside", "capsized/depth", "kenosha/", "kenosha/step",
          "repa/", "repa/ambulance", "boyle/", "boyle/memorial", "empty/", "empty/families", "office/ask", "money/families"}


def key7(p: dict) -> str:
    return f"{p.get('s', '')}/{p.get('v', '')}"


def quiet7(tpl: str, p: dict) -> bool:
    return tpl == "east" and key7(p) in QUIET7


def events7(tpl: str, p: dict, t0: float, sec: float) -> list:
    if tpl != "east":
        return []
    k, s = key7(p), p.get("s", "")
    e = []

    def add(dt, name, g=1.0, *extra):
        e.append((t0 + dt, name, g, *extra))
    stamps = {"office/legal": 10 / 30, "court/jury": 14 / 30, "court/nobody": 16 / 30, "money/ruling": 8 / 30, "y1912/1906": 6 / 30,
              "crane/license": sec * 0.6, "incline/add": sec * 0.7, "court/judge": sec * 0.4, "pass/stamp": 0.2}
    if k in stamps: add(stamps[k], "stamp", 0.9)
    if k == "suspects/all":
        for i in range(5): add(0.2 + i * 0.17, "stamp", 0.7)
    if k == "incline/5yr":
        for i in range(4): add(i * sec / 4 + 0.2, "stamp", 0.6)
    if k == "slam/": add(0.5, "hit", 0.9)
    if s in ("tilt", "cutaway"): add(0.2, "creak", 0.9); add(sec * 0.5, "creak", 0.6)
    if k == "cutaway/": add(0.8, "crunch", 0.25)
    if s == "roll" and k != "roll/over": add(0.2, "creak", 0.55)
    if k == "roll/": add(0.2, "creak", 0.9); add(sec * 0.6, "creak", 0.7)
    if k == "roll/over": add(0.1, "creak", 0.8); add(sec * 0.75, "splash", 0.6)
    if k == "roll/water": add(0.3, "splash", 0.3)
    if s in ("y1904", "y1912") and k != "y1912/1906": add(0.3, "creak", 0.6)
    if k == "y1904/hoses": add(0.2, "splash", 0.5)
    if k in ("ballast/wait", "clock/", "clock/710", "calendar/", "next/hour", "money/"):
        for i in range(int(sec / 0.5)): add(0.1 + i * 0.5, "tick", 0.5)
    if k == "clock/710": add(sec * 0.75, "hit", 0.5)
    if k == "clock/": add(0.2, "shipbell", 0.3)
    if s == "engine":
        for i in range(int(sec / 0.45)): add(0.05 + i * 0.45 * (1 + (0.25 * i if k == "engine/stop" else 0)), "knock", 0.35)
    if k == "engine/stop": add(0.15, "ding", 0.6); add(0.35, "ding", 0.6)
    if k == "boats20/":
        for i in range(20): add(0.05 + i * 0.07, "tick", 0.6)
    if k in ("boats20/seats", "boats20/crowd"): add(0.1, "riser", 0.35); add(sec * 0.8, "pop", 0.6)
    if k == "never/":
        for i in range(3): add(0.13 + i * 0.33, "pop", 0.7)
    if k == "toylow/": add(1.0, "splash", 0.35); add(1.7, "splash", 0.2)
    if k == "toyhigh/": add(1.0, "splash", 0.3); add(2.4, "splash", 0.7)
    if k == "storm/": add(0.4, "boom", 0.35)
    if k == "storm/no": add(0.1, "hit", 0.7)
    if s == "crane" or s == "raise": add(0.3, "creak", 0.6)
    if s == "concrete": add(0.3, "crunch", 0.35)
    if k == "court/judge": add(0.35, "knock", 0.9); add(0.7, "knock", 0.9)
    if k in ("greyhound/", "meet/sail"): add(0.1, "riser", 0.3)
    if k == "greyhound/scale": add(sec * 0.5, "boing", 0.4)
    if k in ("suspects/", "office/guess"):
        for i in range(5): add(0.13 + i * 0.27, "pop", 0.5)
    if k in ("suspects/1", "suspects/2", "suspects/3", "suspects/4", "suspects/5", "suspects/missing"): add(0.1, "pop", 0.6)
    if k == "calendar/": add(0.1, "quill", 0.3)
    if k == "law/" or k == "law/arrive": add(0.3, "quill", 0.6)
    if k == "law/boats":
        for i in range(12): add(0.13 + i * 0.1, "pop", 0.4)
    if s in ("lakemap",): add(0.2, "quill", 0.5)
    if s == "wilmette" and k != "wilmette/contrast": add(0.3, "shipbell", 0.35)
    if k == "wilmette/train": add(0.2, "drumroll", 0.35)
    if k == "fdr/paper": add(0.1, "whoosh", 0.4)
    if k == "kenosha/": add(0.4, "shipbell", 0.25)
    if k == "next/hour": add(sec * 0.6, "boom", 0.4)
    return e


RIVER7 = {"deck", "tilt", "reveal", "picnic", "board", "clock", "fiveships", "roll", "capsized", "kenosha", "boyle", "empty", "crane", "crew", "cutaway", "repa", "raise", "depth"}
SEA7 = {"split", "davits", "tons", "sinking", "y1904", "y1912", "incline", "pass", "wilmette", "fdr", "next", "meet", "greyhound", "toylow", "toyhigh", "ballast"}
CROWD7 = {"deck": 0.6, "tilt": 0.5, "reveal": 0.6, "picnic": 0.7, "board": 0.5, "clock": 0.4, "fiveships": 0.4, "hawthorne": 0.3, "y1904": 0.5, "roll": 0.25, "boats20": 0.0}


def beds7(tl: dict, fps: int, dur: float, n: int) -> np.ndarray:
    """river / lake water under the dock and sea shots, a crowd murmur under the busy picnic shots (smoothed over 1 s)"""
    sea_l = np.zeros(n, dtype=np.float32)
    crowd_l = np.zeros(n, dtype=np.float32)
    for b in tl["beats"]:
        if b["tpl"] != "east":
            continue
        a, z = int(b["from"] / fps * SR), int((b["from"] + b["dur"]) / fps * SR)
        s, v = b["p"].get("s", ""), b["p"].get("v", "")
        sea_l[a:z] = 0.55 if s in RIVER7 else 0.8 if s in SEA7 and v not in ("decks", "point", "calc", "load", "where", "question", "tools") else 0.0
        lv = CROWD7.get(s, 0.0)
        if s == "meet" and v in ("crowd", "sunny"): lv = 0.5
        if s == "roll" and v == "over": lv = 0.0
        if s == "picnic" and v == "basket": lv = 0.0
        crowd_l[a:z] = lv
    k = SR

    def smooth(x):
        c = np.cumsum(np.concatenate([np.zeros(1), x.astype(np.float64)]))
        i = np.arange(len(x))
        lo = np.clip(i - k // 2, 0, len(x))
        hi = np.clip(i + k // 2, 0, len(x))
        return ((c[hi] - c[lo]) / np.maximum(1, hi - lo)).astype(np.float32)
    sea = sfx.sea_bed(dur)[:n]
    out = np.pad(sea, (0, max(0, n - len(sea)))) * smooth(sea_l) * 0.5
    crowd = sfx.library_sound("crowd_bed", dur)[:n]
    crowd = np.pad(crowd, (0, max(0, n - len(crowd))))
    return (out + crowd * smooth(crowd_l) * 0.45).astype(np.float32)


def main(slug: str, tracks: str = ""):
    pub = ROOT / "public" / "shipguy" / slug
    tl = json.loads((pub / "timeline.json").read_text(encoding="utf-8"))
    fps = tl["fps"]
    dur = tl["frames"] / fps
    voice = read_wav(pub / "voice.wav")
    n = int(dur * SR)
    voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]

    # music: segments from the sticky music= param
    segs, mood = [], "investigate"
    for b in tl["beats"]:
        mood = b["p"].get("music", mood)
        s0, s1 = b["from"] / fps, (b["from"] + b["dur"]) / fps
        if segs and segs[-1][2] == mood:
            segs[-1] = (segs[-1][0], s1, mood)
        else:
            segs.append((s0, s1, mood))
    # "quiet" (video #5, the serious part): the light theme, played very low
    segs_raw = list(segs)
    quiet = [(s0, s1) for s0, s1, m in segs if m == "quiet"]
    segs = [(s0, s1, "light" if m == "quiet" else m) for s0, s1, m in segs]
    music = sfx.music_bed(segs, dur) if not tracks else np.zeros(1, dtype=np.float32)
    for s0, s1 in (quiet if not tracks else []):
        a, b = int(s0 * SR), int(s1 * SR)
        ramp_n = int(1.5 * SR)
        env = np.ones(b - a, dtype=np.float32) * 0.22
        env[:ramp_n] = np.linspace(1.0, 0.22, min(ramp_n, b - a))[: len(env[:ramp_n])]
        music[a:b] *= env[: len(music[a:b])]

    # sound effects
    ev = []
    for i, b in enumerate(tl["beats"]):
        t0 = b["from"] / fps
        tpl, p = b["tpl"], b["p"]
        if i > 0 and not quiet6(tpl, p) and not quiet7(tpl, p):
            ev.append((t0, "whoosh", 0.45))
        if tpl == "attack":
            ev.append((t0 + 1.2, "impact", 0.9))
        if tpl == "sea" and p.get("state") == "fire":
            ev.append((t0, "fire_bed", 0.5, b["dur"] / fps))
        if p.get("stamp") and p.get("stamp") != "0":
            ev.append((t0 + b["dur"] / fps * 0.15, "stamp", 0.9))
        if tpl == "stat":
            ev.append((t0 + 0.15, "riser", 0.4)); ev.append((t0 + 1.15, "pop", 0.8))
        if tpl in ("names", "card", "batillus", "gates"):
            ev.append((t0 + 0.4, "ding", 0.35))
        if tpl == "bridge" and p.get("shake") == "1":
            ev.append((t0, "crunch", 0.5))
        if tpl == "lengthen" and p.get("phase") == "3":
            ev.append((t0 + 0.2, "ding", 0.5))
        # --- Dali templates (video #5). Serious beats (radio/under/memorial) get no comic sounds.
        if tpl == "truss" and p.get("mode") == "hit":
            ev.append((t0 + 0.1, "impact", 0.55))
        if tpl == "truss" and p.get("mode") == "collapse":
            ev.append((t0 + 0.4, "crunch", 0.35))
        if tpl == "night" and p.get("state") in ("dark", "flicker") or tpl == "wheel" and p.get("act") in ("dark", "dark2"):
            ev.append((t0 + 0.4, "hit", 0.35))
        if tpl == "wire" and p.get("step") == "loose":
            ev.append((t0 + 0.7, "pop", 0.6))
        if tpl in ("price", "clocks") or (tpl == "dali" and p.get("scene") in ("stack", "weight")) or (tpl == "port" and p.get("step") in ("cars", "pile")):
            ev.append((t0 + 0.15, "riser", 0.35)); ev.append((t0 + 1.2, "pop", 0.6))
        if tpl == "blast" and p.get("step") == "2":
            ev.append((t0 + 0.35, "boom", 0.7))
        if tpl in ("power", "route", "usmap", "fort", "ntsb", "pump") or (tpl == "wire" and p.get("step") in ("labels", "wrong", "half", "wall")):
            ev.append((t0 + 0.4, "ding", 0.28))
        if p.get("act") in ("brake", "pushslide", "cool", "ears") or p.get("guy") in ("push", "pushslide") or (tpl == "crane" and p.get("step") == "secret"):
            ev.append((t0 + 0.3, "boing", 0.35))
        if tpl == "anchor" and p.get("step") == "drop":
            ev.append((t0 + 0.5, "crunch", 0.3))
        # --- Ever Given templates (video #3)
        sec = b["dur"] / fps
        if tpl == "canal" and p.get("impact") == "1":
            ev.append((t0 + 0.1, "impact", 0.8))
        if tpl == "canal" and p.get("state") == "free":
            ev.append((t0 + sec * 0.5, "ding", 0.5))
        if tpl == "bridge" and p.get("act") == "impact":
            ev.append((t0 + 0.4, "impact", 0.9)); ev.append((t0 + 0.9, "crunch", 0.5))
        if tpl == "dial":
            ev.append((t0 + 0.2, "riser", 0.3))
        if tpl == "money" and p.get("mode") in ("day", "pct"):
            ev.append((t0 + 0.15, "riser", 0.4)); ev.append((t0 + 1.4, "pop", 0.7))
        if tpl == "money" and p.get("mode") == "invoice":
            ev.append((t0 + 0.3, "pop", 0.6))
            if p.get("step") == "3":
                ev.append((t0 + 0.25, "stamp", 0.9)); ev.append((t0 + 0.9, "ding", 0.45))
        if tpl in ("map", "boxline", "pools", "tower", "moon") or (tpl == "side" and p.get("scene") in ("flags", "stack", "pitches")):
            ev.append((t0 + 0.5, "ding", 0.3))
        if tpl == "report" and p.get("step") in ("2", "3", "4"):
            ev.append((t0 + 0.25, "stamp", 0.6))
        if tpl == "side" and p.get("scene") == "cheer":
            ev.append((t0, "crowd_bed", 0.55, sec))
        if tpl == "side" and p.get("scene") in ("digger", "digging", "push", "bow"):
            ev.append((t0 + 0.3, "boing", 0.25))
        if p.get("guy") == "shock" or p.get("act") == "shock" or p.get("corner") in ("shock", "faint"):
            ev.append((t0 + 0.35, "boing", 0.35))
        if p.get("act") == "laugh":
            ev.append((t0 + 0.2, "pop", 0.4))
        # --- Ship cost templates (video #4): a sound on every reveal (owner: retention first)
        if tpl == "tag":
            ev.append((t0 + 0.42, "pop", 0.8)); ev.append((t0 + 0.5, "ding", 0.55))
        if tpl == "pladder":
            ev.append((t0, "riser", 0.3)); ev.append((t0 + 0.3, "boing", 0.25)); ev.append((t0 + 0.55, "pop", 0.5))
        if tpl == "vsyacht":
            ev.append((t0 + 0.5, "hit", 0.45) if p.get("mode") == "scale" else (t0 + 0.3, "riser", 0.3))
        if tpl == "permetre":
            ev.append((t0 + 0.1, "riser", 0.35)); ev.append((t0 + 0.9, "pop", 0.5))
            if p.get("mode") == "both":
                ev.append((t0 + 1.7, "ding", 0.5))
        if tpl == "stack":
            for k in range(3):
                ev.append((t0 + k * 0.33, "pop", 0.6))
            ev.append((t0 + 1.15, "ding", 0.5))
        if tpl == "listing":
            ev.append((t0 + 0.1, "pop", 0.5)); ev.append((t0 + 0.75, "ding", 0.55))
        if tpl == "cold":
            m = p.get("mode")
            if m == "temp": ev.append((t0 + 0.1, "riser", 0.4))
            if m == "crack": ev.append((t0 + 0.4, "crunch", 0.6))
            if m == "fuel": ev.append((t0 + 0.3, "fire", 0.35))
            if m == "cut": ev.append((t0 + 0.8, "pop", 0.4))
        if tpl == "slot":
            ev.append((t0 + 0.5, "pop", 0.6)); ev.append((t0 + 0.75, "ding", 0.5))
        if tpl == "kilo":
            ev.append((t0 + 0.1, "pop", 0.5)); ev.append((t0 + 0.55, "stamp", 0.8))
        if tpl == "fleet":
            ev.append((t0 + 0.1, "riser", 0.4))
            for k in range(6):
                ev.append((t0 + 0.2 + k * 0.22, "tick", 0.6))
            ev.append((t0 + 1.5, "ding", 0.5))
        if tpl == "sub" and p.get("cut") != "1":
            ev.append((t0 + 0.1, "boom", 0.3))
        if p.get("act") == "amazed":
            ev.append((t0 + 0.15, "pop", 0.45))
        if tpl == "endhire":
            ev.append((t0 + 0.2, "ding", 0.5))
        # --- Bellerophon templates (video #6, 1815): voice + SFX only, quiet beats get no comic sounds
        ev += events6(tpl, p, t0, sec)
        ev += events7(tpl, p, t0, sec)
    fx = sfx.render_events(ev, dur)[:n]
    fx = np.pad(fx, (0, max(0, n - len(fx))))
    if any(b["tpl"] in TPL6 for b in tl["beats"]):
        fx = fx + beds6(tl, fps, dur, n)
    if any(b["tpl"] == "east" for b in tl["beats"]):
        fx = fx + beds7(tl, fps, dur, n)

    if tracks == "none":
        # owner 2026-11-16: "remove the music, just the video and sfx" -> voice + sound effects only
        mix = voice * 1.0 + fx * 0.3
    elif tracks:
        music = real_music(segs_raw, dur, voice, tracks)
        mix = voice * 1.0 + music * 0.075 + fx * 0.3   # real tracks, well under the voice
    else:
        mix = voice * 1.0 + music * 0.16 + fx * 0.35
    tmp = pub / "mix-raw.wav"
    write_wav(tmp, mix / max(1.0, np.abs(mix).max()))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), str(pub / "mix.wav")], check=True)
    tmp.unlink()
    print(f"mix.wav: {dur:.1f}s, {len(segs)} music segments, {len(ev)} sound events")


if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], a[a.index("--tracks") + 1] if "--tracks" in a else "")
