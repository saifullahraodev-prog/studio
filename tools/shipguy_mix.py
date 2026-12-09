"""The Ship Guy: mix voice + procedural music bed + sound effects for a timeline.

Usage: python -I tools/shipguy_mix.py <slug>
Reads public/shipguy/<slug>/timeline.json + voice.wav, writes public/shipguy/<slug>/mix.wav (-14 LUFS).
Music mood per beat comes from the beat's `music=` param (sticky until changed); default "investigate".
"""
import json
import re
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


# --- ambience beds (owner 2026-12-03, Salamis remake: "sound effects" need work): a quiet bed under every look-v2 shot,
# chosen by place (sea, crowd, mine, below deck, fire, room). Procedural, no music.
AMB_KIND = {"rail10": "sea", "twin10": "sea", "grim10": "sea", "ram10": "sea", "horizon10": "sea", "peoples10": "sea", "tri10": "sea",
            "pnyx10": "crowd", "them10": "crowd", "mine10": "cave", "hull10": "hull", "burn10": "fire", "xerxes10": "wind",
            "table10": "room", "three10": "room", "coin10": "wind",
            "delphi10": "wind", "oracle10": "room", "argue10": "crowd", "them10b": "crowd", "road10": "wind", "art10": "sea", "leave10": "sea",
            "acro10": "fire", "bay10": "sea", "council10": "room", "narrows10": "sea", "trick10": "room", "night10": "sea", "aristides10": "room",
            "dawn10": "sea", "throne10": "wind", "crowd10": "sea", "wind10": "wind", "charge10": "sea", "chaos10": "sea", "crash10": "sea",
            "wreck10": "sea", "artemisia10": "sea", "dusk10": "sea",
            "phalanx10": "wind", "theater10": "crowd", "piraeus10": "sea", "parth10": "wind", "wall10": "sea", "end10": "sea"}


def _amb(kind: str, n: int, seed: int) -> np.ndarray:
    rng = np.random.default_rng(seed)
    t = np.arange(n) / SR
    noise = rng.uniform(-1, 1, n)
    if kind == "sea":
        swell = 0.75 + 0.25 * np.sin(2 * np.pi * 0.06 * t + seed)
        x = sfx._lp(sfx._lp(noise, 260), 260) * swell
    elif kind == "wind":
        x = sfx._bp(noise, 180, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t + seed))
    elif kind == "crowd":
        x = np.zeros(n)
        for v in range(6):
            syl = np.abs(np.sin(2 * np.pi * rng.uniform(2.5, 4.5) * t + rng.uniform(0, 6))) ** 3
            x += sfx._bp(rng.uniform(-1, 1, n), rng.uniform(250, 450), rng.uniform(1400, 2600)) * syl
    elif kind == "cave":
        x = sfx._lp(noise, 110)
        for _ in range(max(1, n // (SR * 2))):
            p0 = int(rng.uniform(0, max(1, n - SR * 0.3)))
            L = int(0.25 * SR)
            x[p0:p0 + L] += np.sin(2 * np.pi * rng.uniform(900, 1500) * np.arange(L) / SR) * np.exp(-np.arange(L) / (0.04 * SR)) * 0.08
    elif kind == "hull":
        x = sfx._lp(noise, 260)
        for k in range(int(n / SR)):
            p0 = int((0.4 + k) * SR)
            if p0 + int(0.35 * SR) < n:
                L = int(0.35 * SR); u = np.arange(L) / SR
                x[p0:p0 + L] += np.sin(2 * np.pi * (240 - 120 * u / 0.35) * u) * np.exp(-u / 0.12) * 0.25  # wood creak
                x[p0:p0 + L] += sfx._lp(rng.uniform(-1, 1, L), 140) * np.exp(-u / 0.05) * 2.0  # oar thump
    elif kind == "fire":
        x = sfx._lp(noise, 700) * 0.5
        for _ in range(int(n / SR * 30)):
            p0 = int(rng.uniform(0, max(1, n - 300)))
            x[p0:p0 + 200] += rng.uniform(-1, 1, 200) * rng.uniform(0.2, 0.8)
        x += sfx._bp(rng.uniform(-1, 1, n), 150, 600) * 0.6
    else:  # room: candle-lit quiet
        x = sfx._lp(noise, 160)
    r = np.sqrt(np.mean(x ** 2)) or 1
    return (x / r).astype(np.float32)


def ambience(tl: dict, n: int) -> np.ndarray:
    fps = tl["fps"]
    out = np.zeros(n, dtype=np.float32)
    fade = int(0.3 * SR)
    for i, b in enumerate(tl["beats"]):
        kind = AMB_KIND.get(b["tpl"])
        if not kind:
            continue
        a = int(b["from"] / fps * SR); e = min(n, int((b["from"] + b["dur"]) / fps * SR) + fade)
        if e <= a:
            continue
        seg = _amb(kind, e - a, i)
        env = np.ones(e - a, dtype=np.float32)
        f = min(fade, (e - a) // 2)
        env[:f] = np.linspace(0, 1, f); env[-f:] = np.linspace(1, 0, f)
        out[a:e] += seg * env * {"sea": 0.022, "wind": 0.025, "crowd": 0.03, "cave": 0.04, "hull": 0.04, "fire": 0.04, "room": 0.015}[kind]
    return out


# --- look-v2 transitions (owner 2026-12-04: "the whooshes are too consistent, repetitive"): a different sound for each kind of
# cut, with random length/pitch/level per cut, and silence on plain cuts. v2_trans mirrors v2Trans in engine/shipguy/Video.tsx.
QUIET_V2 = ("burn10", "wreck10", "dusk10")


def v2_trans(i, tpl, prev):
    if i == 0 or not prev:
        return "none"
    if tpl in QUIET_V2 or prev in QUIET_V2 or tpl == prev:
        return "cut"
    h = (i * 37 + 11) % 10
    return "cut" if h < 3 else "zin" if h < 6 else "zout" if h < 8 else "slide"


def _sweep(sec, f0, f1, shape, seed):
    r = np.random.default_rng(seed)
    n = int(sec * SR); u = np.linspace(0, 1, n)
    centre = f0 + (f1 - f0) * u ** 1.4
    x = sfx._bp(r.uniform(-1, 1, n), centre * 0.7, centre * 1.35)
    x = sfx._lp(x, 3000)
    env = u ** 2.2 * (1 - u ** 12) if shape == "rise" else (1 - u) ** 2.4 * np.minimum(1, u * 30) if shape == "fall" else np.sin(np.pi * u) ** 2
    y = x * env
    return (y / (np.max(np.abs(y)) or 1)).astype(np.float32)


def trans_track(tl, n):
    fps = tl["fps"]; beats = tl["beats"]
    out = np.zeros(n, dtype=np.float32)
    for i, b in enumerate(beats):
        if not re.match(r"^[a-z]+1[01][a-d]?$", b["tpl"]):
            continue
        kind = v2_trans(i, b["tpl"], beats[i - 1]["tpl"] if i else None)
        if kind in ("none", "cut"):
            continue
        r = np.random.default_rng(1000 + i)
        t0 = b["from"] / fps
        if kind == "zin":    # air rushing in, peaking right on the cut
            sec = r.uniform(0.32, 0.55); s = _sweep(sec, r.uniform(250, 500), r.uniform(1600, 3200), "rise", i); start = t0 - sec * 0.9
        elif kind == "zout":  # a puff that opens out and falls away after the cut
            sec = r.uniform(0.4, 0.7); s = _sweep(sec, r.uniform(1400, 2600), r.uniform(200, 400), "fall", i); start = t0 - 0.03
        else:                 # quick sideways swish
            sec = r.uniform(0.18, 0.28); s = _sweep(sec, r.uniform(700, 1100), r.uniform(1800, 2800), "mid", i); start = t0 - sec * 0.5
        g = r.uniform(0.022, 0.038)
        a = max(0, int(start * SR)); e = min(n, a + len(s))
        out[a:e] += s[: e - a] * g
    return out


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
        if tpl == "table10":  # remake (look v2): a map/diagram from video #9 on a table -> that template's sound
            tpl = p.get("of", "map9")
        if i > 0:
            # carrier video: the Forrestal part is quiet (a soft cut sound only, no comic sounds)
            quiet8 = tpl in ("drift8", "lifeboat8", "ladder8", "rescue8", "captain8", "dawn8", "diver8", "empty8") or (tpl == "night8" and p.get("mode") == "quiet") or (tpl == "list8" and p.get("mode") in ("deg", "high", "walls")) or tpl in ("wreck9", "dusk9") or (tpl == "athens9" and p.get("mode") in ("burn", "smoke")) or tpl in ("burn10", "wreck10", "dusk10")
            v2 = bool(re.match(r"^[a-z]+1[01][a-d]?$", b["tpl"]))
            if not v2:
                ev.append((t0, "whoosh", 0.15 if tpl in ("forrestal", "fremantle") or quiet8 else 0.45))
            # look v2: the transition sound comes from trans_track() (varied, not on every cut)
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
        # --- carrier templates (video #6)
        st = p.get("step") or p.get("mode") or p.get("view") or ""
        if tpl == "jetside" and st == "fly" or tpl == "plane" and p.get("kind") == "growler":
            ev.append((t0, "jet", 0.4))
        if tpl == "jetside" and st == "touch":
            ev.append((t0 + 0.45, "hit", 0.8)); ev.append((t0 + 0.55, "jet", 0.6))
        if tpl == "jetside" and st == "grab":
            for k in range(5): ev.append((t0 + 0.6 + k * 0.4, "tick", 0.7))
        if tpl == "jetside" and st == "climb":
            ev.append((t0, "jet", 0.5))
        if tpl == "throttle":
            ev.append((t0 + 0.27, "stamp", 0.6)); ev.append((t0 + 0.3, "jet", 0.7))
        if tpl == "cockpit" and (p.get("ring") == "1" or st == "box"):
            ev.append((t0 + 0.35, "ding", 0.3))
        if tpl == "cv" and st in ("length", "weight", "xray"):
            ev.append((t0 + 0.15, "riser", 0.35)); ev.append((t0 + 0.9, "pop", 0.6))
        if tpl == "cv" and st in ("two", "town", "helps", "title"):
            ev.append((t0 + 0.4, "pop", 0.5))
        if tpl == "cv" and st == "speed":
            ev.append((t0 + 0.2, "boing", 0.35))
        if tpl == "eiffel":
            ev.append((t0 + 0.3, "riser", 0.4)); ev.append((t0 + 1.2, "ding", 0.5))
        if tpl == "group":
            ev.append((t0 + 0.3, "pop", 0.45))
            if st == "escorts": ev.append((t0 + 1.5, "hit", 0.35))
        if tpl == "deck":
            for k in range(4): ev.append((t0 + 0.1 + k * 0.15, "pop", 0.4))
        if tpl == "plane":
            ev.append((t0 + 0.4, "ding", 0.3))
        if tpl == "runway" and st in ("compare", "short"):
            ev.append((t0 + 0.5, "boing", 0.3))
        if tpl == "cat":
            if st == "hold": ev.append((t0, "jet", 0.45))
            if st == "jbd": ev.append((t0 + 0.2, "crunch", 0.25))
            if st == "shooter": ev.append((t0 + 0.8, "ding", 0.35))
            if st == "launch": ev.append((t0 + 0.4, "hiss", 0.8)); ev.append((t0 + 0.45, "jet", 0.6)); ev.append((t0 + 0.6, "boing", 0.3))
            if st == "speed": ev.append((t0 + 0.1, "riser", 0.4)); ev.append((t0 + 2.1, "ding", 0.5))
            if st == "steam": ev.append((t0 + 0.7, "hiss", 0.6))
            if st in ("track", "hook", "check"): ev.append((t0 + 0.3, "pop", 0.45))
        if tpl == "emals":
            ev.append((t0 + 0.3, "zap", 0.6))
        if tpl == "wind":
            ev.append((t0 + 0.2, "whoosh", 0.35))
        if tpl == "meatball":
            ev.append((t0 + 0.3, "ding", 0.3))
        if tpl == "lso" and p.get("talk") == "1":
            ev.append((t0 + 0.3, "pop", 0.45))
        if tpl == "wires":
            if st in ("top", "count", "aim", "margin"): ev.append((t0 + 0.3, "pop", 0.45))
            if st == "catch": ev.append((t0 + 0.9, "hit", 0.7)); ev.append((t0 + 1.1, "twang", 0.8))
            if st == "below": ev.append((t0 + 0.4, "hiss", 0.5))
            if st == "stop": ev.append((t0 + 0.2, "twang", 0.5))
            if st == "pile": ev.append((t0 + 0.1, "twang", 0.7)); ev.append((t0 + 0.6, "boing", 0.45)); ev.append((t0 + 0.9, "crunch", 0.3))
            if st == "beat":
                for k in range(3): ev.append((t0 + 0.2 + k * 0.45, "hit", 0.35))
            if st == "inspect": ev.append((t0 + 0.6, "ding", 0.35))
        if tpl == "bolter":
            if st == "miss": ev.append((t0 + 0.6, "hit", 0.4)); ev.append((t0 + 0.9, "jet", 0.5))
            if p.get("label") == "1": ev.append((t0 + 0.15, "stamp", 0.8))
            if st == "low": ev.append((t0 + 1.6, "boom", 0.35))
            if st == "go": ev.append((t0 + 0.2, "jet", 0.6))
        if tpl == "angled":
            ev.append((t0 + 0.3, "ding", 0.35))
        if tpl == "barricade":
            ev.append((t0 + 0.3, "riser" if p.get("step") == "1" else "crunch", 0.35))
        if tpl == "flightdeck":
            ev.append((t0, "jet", 0.3))
        if tpl in ("jersey", "jerseys"):
            ev.append((t0 + 0.2, "pop", 0.5))
            if tpl == "jersey" and p.get("c") == "purple": ev.append((t0 + 1.4, "boing", 0.3))
        if tpl in ("island", "cycle"):
            ev.append((t0 + 0.4, "ding", 0.3))
        if tpl in ("hangar", "elevator"):
            ev.append((t0 + 0.3, "pop", 0.45))
            if tpl == "elevator" and p.get("step") == "2": ev.append((t0 + 0.4, "riser", 0.35))
        if tpl == "reactor":
            ev.append((t0 + 0.2, "zap" if st in ("ford", "ford2", "emals") else "pop", 0.45))
            if st == "steam": ev.append((t0 + 0.3, "hiss", 0.5))
        if tpl == "unrep":
            ev.append((t0 + 0.3, "pop", 0.45))
            if st == "2": ev.append((t0, "jet", 0.35))
        if tpl == "town":
            if st in ("meals", "water", "litres"): ev.append((t0 + 0.15, "riser", 0.35)); ev.append((t0 + 1.2, "ding", 0.45))
            elif st == "bunks": ev.append((t0 + 1.4, "boing", 0.45))
            elif st == "extras":
                for k in range(4): ev.append((t0 + k * (b["dur"] / fps) / 4, "pop", 0.5))
            else: ev.append((t0 + 0.3, "pop", 0.4))
        if tpl == "ford":
            if st == "commission": ev.append((t0 + 0.7, "pop", 0.5)); ev.append((t0 + 0.8, "ding", 0.5))
            if st == "cost": ev.append((t0 + 0.15, "stamp", 0.7)); ev.append((t0 + 0.5, "boing", 0.35))
            if st in ("parts1", "parts2"): ev.append((t0 + 0.2, "ding", 0.35)); ev.append((t0 + 1.0, "ding", 0.35))
            if st == "goal": ev.append((t0, "jet", 0.35))
        if tpl == "sorties":
            if st in ("160", "270"): ev.append((t0 + 0.1, "riser", 0.4)); ev.append((t0 + 1.3, "ding", 0.45))
            else: ev.append((t0 + 0.2, "stamp", 0.7))
        if tpl == "finale":
            if st == "stop": ev.append((t0 + 0.2, "ding", 0.5))
            if st == "sum":
                for k in range(3): ev.append((t0 + 0.7 + k * 1.33, "pop", 0.55))
            if st == "job": ev.append((t0 + 0.2, "jet", 0.4))
        if tpl == "endcard6":
            ev.append((t0 + 0.2, "ding", 0.5))
        if tpl == "guy" and p.get("act") == "think":
            ev.append((t0 + 0.25, "pop", 0.4))
        # --- Felicity Ace templates (video #7). Fremantle Highway (a crew member died) gets no comic sounds.
        if tpl == "pc":
            if st == "hook": ev.append((t0 + 0.4, "pop", 0.5)); ev.append((t0 + 0.8, "pop", 0.45)); ev.append((t0 + 1.2, "pop", 0.45))
            if st == "sink": ev.append((t0 + 0.4, "boom", 0.35))
            if st == "storm": ev.append((t0 + 0.2, "crunch", 0.2))
            if st in ("shoebox", "xray", "ramp"): ev.append((t0 + 0.3, "pop", 0.45))
            if p.get("cam") == "length": ev.append((t0 + 0.2, "riser", 0.35)); ev.append((t0 + 1.0, "ding", 0.45))
        if tpl == "bridge7" and p.get("alarm") == "1":
            for k in range(4): ev.append((t0 + 0.1 + k * 0.4, "tick", 0.9))
            ev.append((t0 + 0.2, "hit", 0.5))
        if tpl in ("price7", "court7"):
            ev.append((t0 + 0.4, "stamp", 0.7)); ev.append((t0 + 0.7, "boing", 0.3))
        if tpl in ("ev7", "parade", "lash", "route7"):
            ev.append((t0 + 0.15, "riser", 0.3)); ev.append((t0 + 0.9, "pop", 0.5))
            if tpl == "ev7" and p.get("n") is None: ev.append((t0 + 0.4, "zap", 0.4))
        if tpl == "rounds":
            for k in range(3): ev.append((t0 + 0.6 + k * (b["dur"] / fps) / 3, "ding", 0.35))
        if tpl == "deckmap":
            ev.append((t0 + 0.2, "hit" if st == "alarm" else "pop", 0.45))
        if tpl in ("lookaft", "radio7"):
            ev.append((t0 + 0.4, "pop", 0.4))
        if tpl == "door7":
            if st == "door": ev.append((t0 + 1.0, "crunch", 0.25))
            if st in ("open", "pops"): ev.append((t0, "fire_bed", 0.35, b["dur"] / fps)); ev.append((t0 + 0.5, "hit", 0.35))
            if st == "pops":
                for k in range(3): ev.append((t0 + 0.8 + k * 0.7, "pop", 0.6))
            if st == "shut": ev.append((t0 + 0.2, "hit", 0.6))
            if st == "black": ev.append((t0 + 0.1, "boom", 0.2))
        if tpl == "cool7": ev.append((t0 + 0.3, "hiss", 0.5))
        if tpl == "foam":
            if st in ("how", "grow"): ev.append((t0 + 0.3, "hiss", 0.4)); ev.append((t0 + 0.6, "pop", 0.45))
            if st == "bath": ev.append((t0 + 0.5, "boing", 0.4)); ev.append((t0 + 1.4, "pop", 0.5))
            if st in ("pump", "tank"): ev.append((t0 + 0.3, "jet", 0.25))
            if st == "fans": ev.append((t0 + 0.4, "ding", 0.4)); ev.append((t0 + 0.9, "hit", 0.5))
            if st == "dribble": ev.append((t0 + 0.6, "boing", 0.35))
            if st == "breakers":
                for k in range(4): ev.append((t0 + 0.4 + k * 0.5, "tick", 0.8))
        if tpl == "abandon":
            if st == "call":
                for k in range(3): ev.append((t0 + k * 0.35, "hit", 0.45))
            else: ev.append((t0 + 0.4, "stamp", 0.5))
        if tpl == "rescue":
            if st == "call":
                for k in range(3): ev.append((t0 + 0.2 + k * 0.4, "ding", 0.35))
            if st in ("tanker", "ladder", "heli"): ev.append((t0 + 0.3, "pop", 0.45))
            if st == "ladder": ev.append((t0 + (b["dur"] / fps) * 0.8, "ding", 0.5))
            if st == "adrift": ev.append((t0, "fire_bed", 0.25, b["dur"] / fps))
        if tpl == "why7":
            if st in ("open", "spread", "many"): ev.append((t0 + 0.3, "pop", 0.45))
            if st == "burn":
                for k in range(4): ev.append((t0 + 0.3 + k * 0.5, "pop", 0.5))
            if st in ("battery", "chain"):
                for k in range(3): ev.append((t0 + 0.3 + k * 0.5, "zap", 0.45))
            if st == "relight": ev.append((t0 + 1.7, "boom", 0.35)); ev.append((t0 + 1.8, "boing", 0.3))
            if st == "report": ev.append((t0 + 0.4, "stamp", 0.8))
            if st == "report2": ev.append((t0 + 0.2, "pop", 0.5)); ev.append((t0 + 0.9, "pop", 0.5))
        if tpl == "xiamen":
            if st in ("port", "used", "ntsb", "battery"): ev.append((t0 + 0.4, "ding", 0.3))
            if st == "spark": ev.append((t0 + 0.2, "zap", 0.6)); ev.append((t0 + 1.0, "fire", 0.3))
            if st == "fire": ev.append((t0, "fire_bed", 0.25, b["dur"] / fps))
            if st == "loss": ev.append((t0 + 0.5, "stamp", 0.8))
            if st == "scale": ev.append((t0 + 0.3, "boing", 0.3))
        if tpl == "salvage":
            if st in ("team", "plane", "board"): ev.append((t0 + 0.3, "pop", 0.45))
            if st == "spray": ev.append((t0 + 0.2, "hiss", 0.5))
            if st == "days":
                for k in range(4): ev.append((t0 + 0.2 * (k + 1) * 1.5, "tick", 0.7))
            if st == "tow": ev.append((t0 + 0.4, "twang", 0.4))
            if st == "lean": ev.append((t0 + 0.8, "crunch", 0.3))
            if st == "cars": ev.append((t0 + 0.2, "boom", 0.25))
            if st in ("oil", "sat"): ev.append((t0 + 0.4, "ding", 0.3))
        if tpl == "bill":
            if st == "receipt": ev.append((t0 + 0.2, "riser", 0.3)); ev.append((t0 + 0.6, "boing", 0.35))
            if st in ("showroom", "seafloor"): ev.append((t0 + 0.4, "pop", 0.4))
            if st == "lambo": ev.append((t0 + 0.4, "hit", 0.3))
            if st == "factory": ev.append((t0 + 0.3, "ding", 0.45)); ev.append((t0 + 1.0, "pop", 0.45))
        if tpl == "case":
            if st in ("ruling",): ev.append((t0 + 0.4, "hit", 0.6)); ev.append((t0 + 0.7, "stamp", 0.8))
            elif st in ("causes",):
                for k in range(3): ev.append((t0 + 0.3 + k * (b["dur"] / fps - 1) / 3, "pop", 0.5))
            elif st in ("notproven", "lawsuit"): ev.append((t0 + 0.3, "stamp", 0.6))
            elif st == "shrug": ev.append((t0 + 0.4, "boing", 0.35))
            else: ev.append((t0 + 0.4, "pop", 0.4))
        if tpl == "rules": ev.append((t0 + 0.4, "ding", 0.35))
        if tpl == "future": ev.append((t0 + 0.3, "zap", 0.3)); ev.append((t0 + 1.2, "ding", 0.4))
        if tpl == "endcard7": ev.append((t0 + 0.2, "ding", 0.5))
        # --- Costa Concordia templates (video #8). 32 people died: the abandon-ship / rescue / memorial / diver beats get
        # only the soft cut sound (quiet8 above), never comic sounds (no boing in serious beats).
        if tpl == "bill8": ev.append((t0 + 0.5, "stamp", 0.7)); (p.get("stage") == "2") and ev.append((t0 + 0.8, "boing", 0.3))
        if tpl == "wreck8": ev.append((t0 + 0.4, "pop", 0.45)); (st == "x") and ev.append((t0 + 1.4, "pop", 0.45))
        if tpl == "roll8": ev.append((t0 + 0.2, "crunch", 0.25))
        if tpl == "map8" or tpl == "tow8": ev.append((t0 + 0.4, "ding", 0.3))
        if tpl == "liner8" and st in ("len", "pax", "xray", "built"): ev.append((t0 + 0.15, "riser", 0.3)); ev.append((t0 + 0.9, "pop", 0.45))
        if tpl == "count8": ev.append((t0 + 0.15, "riser", 0.3)); ev.append((t0 + 2.0, "ding", 0.4))
        if tpl == "pass8" and st == "half": ev.append((t0 + 0.4, "ding", 0.35))
        if tpl == "speed8": ev.append((t0 + 0.2, "riser", 0.35))
        if tpl == "report8": ev.append((t0 + 0.3, "stamp" if p.get("n", "0") == "0" else "pop", 0.6))
        if tpl == "rocks8": ev.append((t0 + 0.3, "hit", 0.35))
        if tpl == "impact8" and st == "hit": ev.append((t0 + 0.05, "impact", 0.8)); ev.append((t0 + 0.3, "crunch", 0.5))
        if tpl == "gash8": ev.append((t0 + 0.3, "crunch", 0.3)); ev.append((t0 + 0.6, "hiss", 0.4))
        if tpl == "comp8" and st in ("one", "five", "deck", "spill"): ev.append((t0 + 0.3, "hiss", 0.35))
        if tpl == "comp8" and st == "heart":
            for k in range(3): ev.append((t0 + 0.3 + k * (b["dur"] / fps) / 3.5, "pop", 0.45))
        if tpl == "power8" and st == "out": ev.append((t0 + 0.35, "hit", 0.45))
        if tpl == "power8" and st == "flicker":
            for k in range(3): ev.append((t0 + 0.3 + k * 0.6, "zap", 0.25))
        if tpl == "clock8":
            if st == "tick":
                for k in range(6): ev.append((t0 + 0.3 + k * 0.5, "tick", 0.7))
            else: ev.append((t0 + 0.3, "ding" if st != "alarm" else "hit", 0.35))
        if tpl == "shore8": ev.append((t0 + 0.4, "ding", 0.3))
        if tpl == "aground8" and st == "shelf": ev.append((t0 + 0.5, "crunch", 0.25))
        if tpl in ("site8", "fuel8", "team8", "choice8") and st != "mess": ev.append((t0 + 0.4, "pop", 0.4))
        if tpl == "title8": ev.append((t0 + 0.2, "riser", 0.35)); ev.append((t0 + 0.7, "stamp", 0.7))
        if tpl == "barrel8": ev.append((t0 + 0.4, "pop" if st != "ship" else "boing", 0.4))
        if tpl == "parb8":
            if st in ("bags", "plats", "sponsons", "chains"): ev.append((t0 + 0.4, "pop", 0.45)); ev.append((t0 + 1.2, "hammer" if False else "pop", 0.35))
            if st == "start": ev.append((t0 + 0.3, "ding", 0.4))
            if st == "stuck":
                for k in range(3): ev.append((t0 + 0.5 + k * 1.0, "crunch", 0.2))
            if st == "free": ev.append((t0 + (b["dur"] / fps) * 0.6, "crunch", 0.6))
            if st == "turn":
                for k in range(4): ev.append((t0 + 0.3 + k * 0.7, "tick", 0.6))
            if st == "flood": ev.append((t0 + 0.4, "hiss", 0.45))
            if st == "upright": ev.append((t0 + 0.3, "ding", 0.55))
            if st == "rust": ev.append((t0 + 0.3, "hit", 0.35))
        if tpl == "float8": ev.append((t0 + 0.4, "hiss" if st == "rise" else "pop", 0.4))
        if tpl == "yard8": ev.append((t0 + 0.4, "ding", 0.4))
        if tpl == "cost8": ev.append((t0 + 0.5, "stamp" if st != "bill" else "riser", 0.6))
        if tpl == "court8": ev.append((t0 + 0.6, "hit", 0.45)); (st == "upheld") and ev.append((t0 + 0.9, "stamp", 0.7))
        if tpl == "find8" and p.get("n", "0") != "0": ev.append((t0 + 0.3, "stamp", 0.6))
        if tpl == "endcard8": ev.append((t0 + 0.2, "ding", 0.5))
        # --- Salamis templates (video #9). Athens burning, the wreckage and dusk are quiet (soft cut only, via quiet8 above).
        if tpl == "fleets9": ev.append((t0 + 0.2, "riser", 0.3)); ev.append((t0 + 1.0, "boom" if st == "flip" else "pop", 0.4))
        if tpl == "odds9":
            for k in range(3): ev.append((t0 + 0.3 + k * (b["dur"] / fps) / 4.5, "ding" if k == 0 else "hit", 0.35))
        if tpl == "cards9":
            for k in range(3 if st != "one" else 1): ev.append((t0 + 0.3 + k * (b["dur"] / fps - 0.6) / 3, "pop", 0.45))
        if tpl == "mine9": ev.append((t0 + 0.6, "crunch", 0.3)); ev.append((t0 + 0.9, "ding", 0.45))
        if tpl == "coins9": ev.append((t0 + 0.3, "stamp" if st == "no" else "ding", 0.55))
        if tpl in ("them9", "xerxes9", "delphi9", "bay9", "league9"): ev.append((t0 + 0.4, "pop", 0.4))
        if tpl in ("map9", "map9b", "retreat9", "tow8x"): ev.append((t0 + 0.4, "ding", 0.3))
        if tpl == "count9": ev.append((t0 + 0.15, "riser", 0.35)); ev.append((t0 + 1.4, "boing" if st == "" else "pop", 0.3))
        if tpl == "tri9": ev.append((t0 + 0.3, "pop" if st != "ram" else "ding", 0.4))
        if tpl == "ram9" or tpl == "ramming9": ev.append((t0 + (b["dur"] / fps) * (0.45 if tpl == "ramming9" else 0.6), "crunch", 0.6)); ev.append((t0 + (b["dur"] / fps) * 0.47, "impact", 0.5))
        if tpl == "rowers9":
            for k in range(4): ev.append((t0 + 0.4 + k * 0.9, "tick", 0.5))
        if tpl == "oracle9": ev.append((t0 + 0.4, "hiss", 0.3))
        if tpl == "riddle9": ev.append((t0 + 0.4, "pop" if st != "ships" else "ding", 0.4))
        if tpl == "art9" and st == "storm": ev.append((t0 + 0.2, "boom", 0.35))
        if tpl == "council9": ev.append((t0 + 0.3, "hit" if st == "threat" else "pop", 0.35))
        if tpl == "narrow9": ev.append((t0 + 0.4, "ding", 0.35))
        if tpl == "trick9": ev.append((t0 + 0.4, "pop" if st != "msg" else "hiss", 0.35))
        if tpl == "night9" and st == "row":
            for k in range(4): ev.append((t0 + 0.4 + k * 0.8, "tick", 0.5))
        if tpl == "aristides9" and st == "news": ev.append((t0 + 0.3, "hit", 0.45))
        if tpl == "throne9": ev.append((t0 + 0.4, "pop", 0.35))
        if tpl == "jam9" or tpl == "chaos9": ev.append((t0 + 0.6, "crunch", 0.3))
        if tpl == "sortie9": ev.append((t0 + 0.3, "riser", 0.4))
        if tpl == "wind9": ev.append((t0 + 0.2, "hiss", 0.35))
        if tpl == "artemisia9" and st == "ram": ev.append((t0 + (b["dur"] / fps) * 0.55, "crunch", 0.55))
        if tpl == "losses9": ev.append((t0 + 0.6, "stamp" if st == "est" else "pop", 0.55))
        if tpl == "plataea9": ev.append((t0 + 0.4, "hit" if st == "over" else "pop", 0.4))
        if tpl == "play9": ev.append((t0 + 0.4, "ding", 0.35))
        if tpl == "parthenon9":
            for k in range(3): ev.append((t0 + 0.3 + k * 0.5, "pop", 0.35))
        if tpl == "coin9": ev.append((t0 + 0.2, "whoosh", 0.4)); ev.append((t0 + 0.6, "ding", 0.5))
        if tpl == "wall9": ev.append((t0 + (b["dur"] / fps) * 0.5, "riser", 0.4)); ev.append((t0 + (b["dur"] / fps) * 0.68, "ding", 0.5))
        if tpl == "end9": ev.append((t0 + 0.4, "pop", 0.35))
        if tpl == "endcard9": ev.append((t0 + 0.2, "ding", 0.5))
        # --- Salamis remake (look v2, templates10). burn10 is quiet (soft cut only, via quiet8 above).
        dd = b["dur"] / fps
        if tpl == "rail10" and st == "many": ev.append((t0 + 0.1, "riser", 0.4)); ev.append((t0 + dd * 0.6, "boom", 0.3))
        if tpl == "ram10": hit_t = min(18, b["dur"] * 0.35) / fps; ev.append((t0 + hit_t - 0.05, "impact", 0.7)); ev.append((t0 + hit_t, "crunch", 0.6))
        if tpl == "three10":
            for k in range(3): ev.append((t0 + dd * (0.3 + k * 0.22), "pop", 0.4))
        if tpl == "coin10":
            if st == "ten":
                for k in range(10): ev.append((t0 + (4 + k * max(2.5, b["dur"] * 0.6 / 10) + 8) / fps, "tick", 0.8))
            else: ev.append((t0 + 0.3, "ding", 0.5))
        if tpl == "mine10": (st != "rich") and ev.append((t0 + dd * 0.55, "crunch", 0.45)); ev.append((t0 + (dd * 0.6 if st != "rich" else 0.4), "ding", 0.45))
        if tpl == "pnyx10" and st == "stand": ev.append((t0 + 0.3, "stamp", 0.45))
        if tpl == "horizon10": ev.append((t0 + 0.15, "riser", 0.35 if st == "count" else 0.2))
        if tpl == "tri10" and st == "ram": ev.append((t0 + 0.3, "hiss", 0.35))
        # Part 2 (templates10b): only real sounds (storm thunder, the fist on the table, the stamp of "no choice")
        if tpl == "art10" and st == "storm":
            for k in range(int(dd / 1.6) + 1): ev.append((t0 + 0.1 + k * 1.6, "boom", 0.35))
        if tpl == "council10" and st == "threat": ev.append((t0 + 20 / fps, "hit", 0.6))
        if tpl == "council10" and st == "fight": ev.append((t0 + 0.3, "stamp", 0.5))
        if tpl == "acro10" and st == "burn": ev.append((t0 + 0.2, "fire", 0.5))
        # Part 3 (templates10c): the battle
        if tpl == "charge10": ev.append((t0 + 0.1, "riser", 0.45))
        if tpl == "crash10": hit_t = min(24, b["dur"] * 0.45) / fps; ev.append((t0 + hit_t, "crunch", 0.65)); ev.append((t0 + hit_t, "impact", 0.5))
        if tpl == "chaos10": ev.append((t0 + 0.5, "crunch", 0.35)); ev.append((t0 + 1.6, "hit", 0.3))
        # Part 4 (templates10d)
        if tpl == "phalanx10" and st != "over": ev.append((t0 + 0.4, "stamp", 0.4)); ev.append((t0 + 1.4, "stamp", 0.35))
        if tpl == "wall10": ev.append((t0 + (b["dur"] / fps) * 0.5, "riser", 0.35))
        # Zheng He (#10, templates11/11b/11c): real sounds only; the capture, the death and the decline stay quiet
        if tpl == "coup11": ev.append((t0 + 0.3, "fire", 0.4))
        if tpl == "pirate11" and st == "strike": ev.append((t0 + 0.4, "boom", 0.3)); ev.append((t0 + 1.0, "crunch", 0.35))
        if tpl == "wave11": ev.append((t0 + 0.2, "boom", 0.35)); ev.append((t0 + 1.5, "boom", 0.25))
        if tpl == "wyoming11" and st == "storm": ev.append((t0 + 0.3, "boom", 0.3))
        if tpl == "strain11": ev.append((t0 + 0.6, "crunch", 0.25))
        if tpl == "xray11" and st == "bulk": ev.append((t0 + 0.5, "hiss", 0.3))
        if tpl == "compare11" or tpl == "verdict11": ev.append((t0 + 0.3, "riser", 0.25))
        if tpl == "verdict11": ev.append((t0 + 20 / fps, "stamp", 0.5))
        if tpl == "book11" and st == "dust": ev.append((t0 + 6 / fps, "stamp", 0.45))
        if tpl == "numbers11": ev.append((t0 + 0.3, "ding", 0.3))
        if tpl == "hull10":
            for k in range(int(dd / 1.0)): ev.append((t0 + 0.4 + k * 1.0, "tick", 0.5))
    fx = sfx.render_events(ev, dur)[:n]
    fx = np.pad(fx, (0, max(0, n - len(fx))))

    if tracks == "none":
        # owner 2026-11-16: "remove the music, just the video and sfx" -> voice + sound effects only
        # owner 2026-12-04: the procedural ambience beds sounded "like something electric" -> removed (voice + SFX only)
        mix = voice * 1.0 + fx * 0.3 + trans_track(tl, len(voice))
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
