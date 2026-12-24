"""Stickbelievable: time a Short's beats to the voice, then build the sound mix.

Usage: python -I tools/stick_build.py videos/<date>-<slug> <slug>
Needs: narration-for-voice.txt (one beat per line after the 2-line header + blank), voice.wav, words.json,
       sfx.json (optional: per beat list of [offset_s, name, gain] and a "music" mood per beat;
       "track": "audio/music/<file>" uses a real (licensed) music track instead of the procedural moods,
       "track_start": seconds into the track, "track_gain": level multiplier (default 1),
 "music_holes": [[t0, t1]] seconds where the music is muted for a silent beat).
Writes public/stick/<slug>/{timeline.json, voice.wav, mix.wav}.
Music: sfx.music_bed moods, kept low and ducked under the voice (sidechain from the voice level).
SFX: softened (gentle low-pass), placed in a small room (short reverb) and dipped under speech so they blend.
Loudness -14 LUFS.
"""
import json
import re
import shutil
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "audio"))
import sfx  # noqa: E402

SR = sfx.SR
FPS = 60  # default from 2026-12-15 (owner: 60 fps smoothness); old videos pin "fps": 30 in sfx.json
TAIL = 0.8  # seconds of picture after the last word
MUSIC_GAP, MUSIC_UNDER = 0.085, 0.035  # music level between lines / under the voice
FX_GAIN = 0.34


def read_wav(p: Path) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0


def write_wav(p: Path, x: np.ndarray):
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


def toks(s: str):
    return [w for w in re.split(r"\s+", s.replace("...", " ").replace("…", " ").strip()) if w]


def main(vdir: str, slug: str):
    vd = ROOT / vdir
    lines = [l.strip() for l in (vd / "narration-for-voice.txt").read_text(encoding="utf-8").splitlines()[3:] if l.strip()]
    words = json.loads((vd / "words.json").read_text(encoding="utf-8"))
    counts = [len(toks(l)) for l in lines]
    if sum(counts) != len(words):
        print(f"warning: script has {sum(counts)} words, voice transcript has {len(words)}; matching by text")
    beats, k = [], 0
    for i, c in enumerate(counts):
        ws = words[k:k + c]
        beats.append({"i": i, "start": ws[0]["start"], "words": [{"w": w["word"], "s": w["start"], "e": w["end"]} for w in ws]})
        k += c
    voice = read_wav(vd / "voice.wav")
    plan = json.loads((vd / "sfx.json").read_text(encoding="utf-8")) if (vd / "sfx.json").exists() else {}
    loop = bool(plan.get("loop"))
    global FPS
    FPS = int(plan.get("fps", FPS))
    dur = len(voice) / SR + TAIL
    if loop:
        # loop Shorts (owner 2026-12-03: "the loop should be much smoother"): no tail of silence; the picture ends a breath
        # after the last word and the length lands on the music's beat grid, so the groove carries straight into the start
        step = sfx.beat_step()
        dur = np.ceil((words[-1]["end"] + 0.22) / step) * step
    for i, b in enumerate(beats):
        # a beat starts a little before its first word, ends where the next one starts
        b["start"] = 0.0 if i == 0 else max(0.0, b["start"] - 0.12)
    for i, b in enumerate(beats):
        b["end"] = beats[i + 1]["start"] if i + 1 < len(beats) else dur
        b["from"] = round(b["start"] * FPS)
        b["dur"] = round(b["end"] * FPS) - b["from"]
    frames = round(dur * FPS)
    pub = ROOT / "public" / "stick" / slug
    pub.mkdir(parents=True, exist_ok=True)
    (pub / "timeline.json").write_text(json.dumps({"fps": FPS, "frames": frames, "beats": beats}, indent=1), encoding="utf-8")
    shutil.copy(vd / "voice.wav", pub / "voice.wav")

    # ---- sound
    n = int(dur * SR)
    voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]
    ev, segs = [], []
    for b in beats:
        bp = plan.get(str(b["i"] + 1), {})
        if not isinstance(bp, dict):
            continue
        for off, name, g, *rest in bp.get("fx", []):  # optional 4th value: length (s) for library sounds
            ev.append((b["start"] + off, name, g, *rest))
        mood = bp.get("music", segs[-1][2] if segs else "tense")
        if segs and segs[-1][2] == mood:
            segs[-1] = (segs[-1][0], b["end"], mood)
        else:
            segs.append((b["start"], b["end"], mood))
    fx = sfx.render_events(ev, dur)[:n]
    fx = np.pad(fx, (0, max(0, n - len(fx))))
    gap, under = MUSIC_GAP, MUSIC_UNDER
    if plan.get("track"):
        # owner 2026-12-15: "the background track is boring": a real track, louder in the gaps, normalised by RMS.
        # Loop Shorts: the first 0.6 s cross-fades with the track just after the end, so the end flows into the start.
        tr = read_wav(ROOT / plan["track"])
        st = int(float(plan.get("track_start", 0)) * SR)
        L = int(0.6 * SR)
        need = st + n + L
        if len(tr) < need:
            tr = np.tile(tr, int(np.ceil(need / max(1, len(tr)))) + 1)
        seg = tr[st:st + n + L].astype(np.float32)
        music = seg[:n].copy()
        if loop:
            ramp = np.linspace(0, 1, L, dtype=np.float32)
            music[:L] = music[:L] * ramp + seg[n:n + L] * (1 - ramp)
        else:
            f = int(0.05 * SR); music[:f] *= np.linspace(0, 1, f)
            f = int(1.2 * SR); music[-f:] *= np.linspace(1, 0, f)
        rms = np.sqrt(np.mean(music ** 2)) + 1e-6
        music = music * (0.18 / rms) * float(plan.get("track_gain", 1.0))
        gap, under = 0.42, 0.17  # voice speech RMS ~0.1: music ~11 dB under the words, ~3 dB under in the gaps
    else:
        music = sfx.music_bed(segs, dur)[:n]
    music = np.pad(music, (0, max(0, n - len(music))))
    # "music_holes": [[t0, t1], ...] seconds: the music drops out (fast 0.12 s fades) for a planned silent beat
    for h0, h1 in plan.get("music_holes", []):
        a0, a1, fd = int(h0 * SR), int(h1 * SR), int(0.12 * SR)
        env = np.ones(n, np.float32); env[a0:a1] = 0
        env[max(0, a0 - fd):a0] = np.linspace(1, 0, a0 - max(0, a0 - fd)); env[a1:a1 + fd] = np.linspace(0, 1, len(env[a1:a1 + fd]))
        music = music * env
    # duck: music drops under speech, comes back up in the gaps (60 ms window, 250 ms smoothing)
    win = int(0.06 * SR)
    lvl = np.sqrt(np.convolve(voice ** 2, np.ones(win) / win, mode="same"))
    speech = (lvl > 0.02).astype(np.float32)
    sm = int(0.25 * SR)
    speech = np.convolve(speech, np.ones(sm) / sm, mode="same")
    sp = np.clip(speech, 0, 1)
    duck = gap - (gap - under) * sp  # owner 2026-12-01: music was too loud
    # owner 2026-12-01: SFX should blend: take the edge off, give them a shared small room, dip them under the voice
    fx = sfx._lp(fx, 6500)
    fx = sfx._reverb(fx, 0.5, 0.22)[:n]
    fx = fx * (1.0 - 0.35 * sp)
    mix = voice * 1.0 + music * duck + fx * FX_GAIN
    if loop:  # 8 ms edge ramps: no click where the end meets the start
        r = int(0.008 * SR)
        mix[:r] *= np.linspace(0, 1, r); mix[-r:] *= np.linspace(1, 0, r)
    tmp = pub / "mix-raw.wav"
    write_wav(tmp, mix / max(1.0, np.abs(mix).max()))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), str(pub / "mix.wav")], check=True)
    tmp.unlink()
    print(f"{len(beats)} beats, {frames} frames ({dur:.1f}s), {len(ev)} sound events, {len(segs)} music segments")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
