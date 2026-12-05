"""Make one synthetic reference voice per character with Kokoro, for Chatterbox to imitate.

Needs: pip install kokoro-onnx soundfile. Model files come from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0

Usage: python tools/make_voice_refs.py MODEL_DIR
"""
import sys
from pathlib import Path

import soundfile as sf
from kokoro_onnx import Kokoro

OUT = Path(__file__).resolve().parent / "voice_refs"
VOICES = {"P": "bm_george", "pru": "bm_lewis", "molly": "bf_emma", "hard": "am_onyx",
          "parrot": "af_sky", "quib": "bm_fable", "barn": "am_santa"}
TEXT = ("Well now, what a morning this has turned out to be! I never expected to see weather like it. "
        "Come along, sit down, and let me tell you exactly what happened.")

model = Path(sys.argv[1])
kokoro = Kokoro(str(model / "kokoro-v1.0.onnx"), str(model / "voices-v1.0.bin"))
OUT.mkdir(exist_ok=True)
for who, voice in VOICES.items():
    audio, rate = kokoro.create(TEXT, voice=voice, lang="en-gb" if voice[0] == "b" else "en-us")
    sf.write(OUT / f"{who}.flac", audio, rate)
