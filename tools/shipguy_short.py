"""Cut a vertical Short (1080x1920) from a finished 16:9 video: blurred full-height background, the video in the middle,
a two-line title on top and a "full video" line below. Audio = the video's own mix with short fades.

Usage: python -I tools/shipguy_short.py <in.mp4> <out.mp4> <start_s> <end_s> "<TITLE LINE 1>" "<TITLE LINE 2>" ["<bottom line>"]
"""
import subprocess
import sys

FONT = "C\\:/Windows/Fonts/arialbd.ttf"


def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace(":", "\\:").replace("'", "’").replace(",", "\\,")


def main(src, out, a, b, l1, l2, bottom="Full story on the channel"):
    a, b = float(a), float(b)
    dur = b - a
    fs = min(92, int(92 * 17 / max(len(l1), len(l2))))
    txt = (f"drawtext=fontfile='{FONT}':text='{esc(l1)}':fontsize={fs}:fontcolor=white:borderw=9:bordercolor=black:x=(w-text_w)/2:y=300,"
           f"drawtext=fontfile='{FONT}':text='{esc(l2)}':fontsize={fs}:fontcolor=#ffd23f:borderw=9:bordercolor=black:x=(w-text_w)/2:y=410,"
           f"drawtext=fontfile='{FONT}':text='{esc(bottom)}':fontsize=54:fontcolor=white:borderw=6:bordercolor=black:x=(w-text_w)/2:y=1430")
    fc = (f"[0:v]split=2[bg][fg];"
          f"[bg]scale=-2:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-0.12[bgb];"
          f"[fg]scale=1080:-2[fgs];"
          f"[bgb][fgs]overlay=(W-w)/2:(H-h)/2,{txt},fade=in:st=0:d=0.3,fade=out:st={dur - 0.4:.2f}:d=0.4[v];"
          f"[0:a]afade=in:st=0:d=0.3,afade=out:st={dur - 0.5:.2f}:d=0.5[aa]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{dur:.3f}", "-i", src, "-filter_complex", fc,
                    "-map", "[v]", "-map", "[aa]", "-c:v", "libx264", "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "192k", "-r", "30", out], check=True)
    print(f"{out}: {dur:.1f}s")


if __name__ == "__main__":
    main(*sys.argv[1:])
