#!/usr/bin/env bash
# Generate the voice clips on your own machine, using its GPU (NVIDIA or Apple Silicon) if there is one.
# Needs uv (https://docs.astral.sh/uv/). The first run downloads a few GB of packages and models.
# Safe to stop with Ctrl-C and run again: finished lines are skipped. Prints no dialogue.
set -euo pipefail
cd "$(dirname "$0")/.."
VENV="$HOME/.cache/barnacle-voices-venv"
WORK="voice-work"
[ -f "$WORK/lines.json" ] || { echo "Missing $WORK/lines.json (see tools/generate_voices.py, 'lines' command)"; exit 1; }
[ -x "$VENV/bin/python" ] || uv venv --python 3.11 "$VENV"
uv pip install --python "$VENV/bin/python" chatterbox-tts faster-whisper "setuptools<81"
PYTHONDONTWRITEBYTECODE=1 PYTORCH_ENABLE_MPS_FALLBACK=1 "$VENV/bin/python" tools/generate_voices.py speak "$WORK"
echo "Done: $(ls "$WORK"/*.wav | grep -vc take) clips in $WORK/"
