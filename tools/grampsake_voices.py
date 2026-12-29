"""Grampsake voice lines from ElevenLabs (free plan: premade voices, mp3_44100_128, credit 'Voices: ElevenLabs (elevenlabs.io)').
    python -I tools/grampsake_voices.py videos/<slug>/voices/lines.json [name ...]
lines.json: [{"name": "02-grandpa", "voice": "<voice_id>", "text": "...", "stability": 0.45, "style": 0.3, "speed": 1.0}, ...]
The key is read from .env (ELEVENLABS_API_KEY) and never printed. Existing mp3s are kept unless named on the command line."""
import json, sys, subprocess, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
env = dict(l.split("=", 1) for l in (ROOT / ".env").read_text().splitlines() if "=" in l and not l.lstrip().startswith("#"))
KEY = env["ELEVENLABS_API_KEY"].strip().strip('"')
spec = Path(sys.argv[1]); only = set(sys.argv[2:])
for L in json.loads(spec.read_text(encoding="utf-8")):
    out = spec.parent / f"{L['name']}.mp3"
    if out.exists() and L["name"] not in only: continue
    body = {"text": L["text"], "model_id": L.get("model", "eleven_multilingual_v2"),
            "voice_settings": {"stability": L.get("stability", 0.45), "similarity_boost": L.get("similarity", 0.8), "style": L.get("style", 0.3),
                               "use_speaker_boost": True, "speed": L.get("speed", 1.0)}}
    rq = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{L['voice']}?output_format=mp3_44100_128", data=json.dumps(body).encode(),
                                headers={"xi-api-key": KEY, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    out.write_bytes(urllib.request.urlopen(rq).read())
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)], capture_output=True, text=True).stdout.strip()
    print(f"{out.name}  {float(d):.2f} s  \"{L['text']}\"")
