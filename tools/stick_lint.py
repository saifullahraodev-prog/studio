"""Check a Stickbelievable Short against the playbook (docs/stickbelievable/shorts-playbook.md) before the voice is recorded.

usage: python -I tools/stick_lint.py videos/<dir> <slug>
Reads <dir>/narration-for-voice.txt (3 header lines, then one spoken line per beat) and the KEYS table in
engine/stick/<file>.tsx (the file that exports <NAME>_KEYS registered for <slug> in ShortVideo.tsx).
Exit code 1 if any rule fails; warnings don't fail.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def words(s: str):
    return re.findall(r"[A-Za-z0-9'’]+", s)


def keys_for(slug: str):
    sv = (ROOT / "engine/stick/ShortVideo.tsx").read_text(encoding="utf-8")
    m = re.search(r'^\s*"?' + re.escape(slug) + r'"?\s*:\s*([A-Z_]+_KEYS)', sv, re.M)
    if not m:
        return None
    name = m.group(1)
    imp = re.search(r"import \{[^}]*\b" + name + r"\b[^}]*\} from \"\./([^\"]+)\"", sv)
    if not imp:
        return None
    src = (ROOT / "engine/stick" / (imp.group(1) + ".tsx")).read_text(encoding="utf-8")
    body = re.search(name + r"[^=]*=\s*\[(.*?)\];", src, re.S)
    if not body:
        return None
    return [re.findall(r'"([^"]+)"', row) for row in re.findall(r"\[([^\[\]]*)\]", body.group(1))]


def main(vdir: str, slug: str) -> int:
    lines = (Path(vdir) / "narration-for-voice.txt").read_text(encoding="utf-8").splitlines()[3:]
    lines = [l.strip() for l in lines if l.strip()]
    fails, warns = [], []
    n = len(lines)
    total = sum(len(words(l)) for l in lines)
    # playbook 2c (owner 2026-12-21): every Short under 60 s; the owner reads ~2.65 words/s, so 155 words ~ 58 s.
    if not 8 <= n <= 14:
        fails.append(f"{n} beats (want 8-14)")
    if not 110 <= total <= 155:
        fails.append(f"{total} words (want 110-155: 42-58 s, owner cap 60 s)")
    hook = lines[0].lower() if lines else ""
    if re.match(r"(in |on |by )?(the )?(\d{4}|january|february|march|april|may|june|july|august|september|october|november|december)\b", hook):
        fails.append("hook starts with a date: put the date on screen, open on the action (playbook 2b)")
    if re.match(r"this (man|woman|guy|girl|spy|kid|person|boy|lady)\b", hook):
        fails.append("hook starts 'This man/woman...': the trivia template people swipe; open on an action + a question (playbook 2b)")
    if lines and len(words(lines[0])) > 20:
        fails.append(f"hook line has {len(words(lines[0]))} words (want <= 20: one impossible result + an open 'how?')")
    if re.search(r"\b(lost|won|died|survived|saved|failed|win|lose)\W*$", hook):
        warns.append("hook ends on an outcome word: does it give the ending away? leave the 'how?' open (playbook 2c)")
    for i, l in enumerate(lines, 1):
        if i > 1 and len(words(l)) > 20:
            fails.append(f"line {i} has {len(words(l))} words (want <= 20)")
        for num in re.findall(r"\b\d+\b", l):
            if not re.fullmatch(r"1[0-9]{3}|20[0-9]{2}", num):
                warns.append(f"line {i}: '{num}' - write numbers as spoken words (only years as digits)")
    last = lines[-1] if lines else ""
    if not last.endswith("?") or " or " not in f" {last.lower()} ":
        warns.append("last line is not a pick-a-side question (optional since playbook 2b: an earned payoff line is fine)")
    keys = keys_for(slug)
    if keys is None:
        warns.append(f"no KEYS found for slug '{slug}' in ShortVideo.tsx")
    else:
        if len(keys) != n:
            fails.append(f"KEYS has {len(keys)} rows but the narration has {n} lines")
        if keys and keys[0]:
            first8 = [w.lower() for w in words(lines[0])[:8]]
            if keys[0][0].lower() not in first8:
                fails.append(f"first caption key '{keys[0][0]}' is not in the first 8 words of the hook")
        for i, (row, l) in enumerate(zip(keys, lines), 1):
            lw = [w.lower().strip("'’") for w in words(l)]
            for k in row:
                if k.lower() not in lw:
                    warns.append(f"line {i}: key '{k}' is not a word of the line")
    print(f"{slug}: {n} beats, {total} words (~{total / 2.65:.0f} s at the owner's pace)")
    for w in warns:
        print("  warn:", w)
    for f in fails:
        print("  FAIL:", f)
    print("  OK: playbook checks passed" if not fails else f"  {len(fails)} rule(s) failed")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
