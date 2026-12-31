"""Grampsake final-file QC (ported from the Unsaid Stories "checks before sending" list).

    python -I tools/gs_qc.py <video.mp4> [--frames=N] [--out=<dir>] [--still=<s>]

Checks and prints PASS/FAIL for each:
  format     1080x1920, 60 fps, frame count (if --frames given)
  black      no black part (blackdetect d>=0.1 s)
  frozen     no frozen part (freezedetect >= --still seconds, default 0.6 s; the silent hold shots may need more)
  loudness   integrated -14 LUFS +/-1, true peak below -1 dBTP
Writes to <dir> (default: next to the video, folder qc/):
  sheet.png  contact sheet of the whole film (one frame per second)
  cuts.png   a close sheet around every detected cut: 2 frames before, the cut, 2 frames after (judges continuity + whip blur)
Says plainly what it does not check: hands, feet, faces and captions still need the full-size crops by eye.
"""
import json
import re
import subprocess
import sys
from pathlib import Path


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        sys.exit(2)
    vid = Path(a[0])
    opt = {k[2:]: v for k, _, v in (x.partition("=") for x in a[1:])}
    want = int(opt.get("frames", 0))
    still = float(opt.get("still", 0.6))
    out = Path(opt.get("out", vid.parent / "qc"))
    out.mkdir(parents=True, exist_ok=True)
    ok = True

    def say(name, good, msg):
        nonlocal ok
        ok &= good
        print(f"{'PASS' if good else 'FAIL'}  {name:9s} {msg}")

    pr = json.loads(run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries",
                         "stream=width,height,r_frame_rate,nb_read_packets", "-of", "json", str(vid)]).stdout)["streams"][0]
    n, fps = int(pr["nb_read_packets"]), pr["r_frame_rate"]
    good = pr["width"] == 1080 and pr["height"] == 1920 and fps == "60/1" and (not want or n == want)
    say("format", good, f"{pr['width']}x{pr['height']} {fps} fps, {n} frames" + (f" (want {want})" if want else ""))

    r = run(["ffmpeg", "-v", "info", "-i", str(vid), "-vf", f"blackdetect=d=0.1:pix_th=0.06,freezedetect=n=0.0008:d={still}", "-an", "-f", "null", "-"]).stderr
    blacks = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", r)
    freezes = re.findall(r"freeze_start: ([\d.]+)", r)
    say("black", not blacks, ", ".join(f"{s}-{e}s" for s, e in blacks) or "none")
    say("frozen", not freezes, ", ".join(f"{s}s" for s in freezes) or f"none >= {still}s")

    r = run(["ffmpeg", "-v", "info", "-i", str(vid), "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"]).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", r)
    P = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)
    if I:
        li, tp = float(I[-1]), float(P[-1]) if P else 0.0
        say("loudness", abs(li + 14) <= 1 and tp < -1, f"{li:.1f} LUFS, true peak {tp:.1f} dBTP")
    else:
        say("loudness", False, "no audio stream")

    dur = n / 60
    cols = 8
    rows = max(1, -(-int(dur) // cols))
    run(["ffmpeg", "-v", "error", "-y", "-i", str(vid), "-vf", f"fps=1,scale=180:-2,tile={cols}x{rows}:padding=4", "-frames:v", "1", str(out / "sheet.png")])

    # cuts: scene-change detection, then 5 frames around each one
    r = run(["ffmpeg", "-v", "info", "-i", str(vid), "-vf", "select='gt(scene,0.28)',showinfo", "-an", "-f", "null", "-"]).stderr
    cuts = [int(x) for x in re.findall(r"n:\s*\d+\s+pts:\s*(\d+)", r)]
    tb = re.search(r"time_base:\s*(\d+)/(\d+)", r)
    if tb and cuts:
        num, den = int(tb.group(1)), int(tb.group(2))
        frames = sorted({round(p * num / den * 60) for p in cuts})
        pick = "+".join(f"between(n,{f - 2},{f + 2})" for f in frames[:40])
        e = run(["ffmpeg", "-v", "error", "-y", "-i", str(vid), "-vf", f"select='{pick}',scale=150:-2,tile=5x{min(40, len(frames))}:padding=3",
                 "-fps_mode", "vfr", "-frames:v", "1", str(out / "cuts.png")]).stderr
        if e.strip():
            print("WARN  cuts      " + e.strip().splitlines()[-1])
        print(f"INFO  cuts      {len(frames)} detected -> {out / 'cuts.png'}")
    print(f"INFO  sheet     {out / 'sheet.png'}")
    print("NOT CHECKED: hands, feet, props, faces and captions at full size (crop the key frames and look).")
    print("RESULT", "PASS" if ok else "FAIL")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
