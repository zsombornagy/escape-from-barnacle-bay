"""Check new voice clips by measure: does each sound like its speaker usually does?

Usage: python tools/voicecheck.py [ID ...]   (needs numpy and ffmpeg)

With no ids it checks the clips in assets/voice/ that are new or changed since the last commit.
Each clip's sound, its share of energy in six bands from the low voice to the hiss, is compared
with the speaker's other clips in voice-work/. The distance is in the speaker's own spread: most
clips are under 1; one past the speaker's usual 90% is marked, and is worth a listen (some are just
read in a different mood, as the line asks). The top band is there because a take sometimes comes back
without it, and sounds dull beside the others. A measure can't hear a wrong word or a slurred one.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voicelib.lines import line_id  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
WORK = ROOT / "voice-work"
BANDS = ((60, 250), (250, 1000), (1000, 4000), (4000, 8000), (8000, 10300), (10300, 12000))


def sound(wav):
    """The share of energy in each band, in dB, over the frames that aren't silence."""
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(wav), "-f", "s16le", "-ac", "1", "-ar", "24000", "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.int16) / 32768
    n = 1024
    frames = np.lib.stride_tricks.sliding_window_view(x, n)[::n // 2] * np.hanning(n)
    power = np.abs(np.fft.rfft(frames)) ** 2
    energy = power.sum(1)
    power = power[energy > energy.max() * 0.003].mean(0)
    hz = np.fft.rfftfreq(n, 1 / 24000)
    return np.array([10 * np.log10(power[(hz >= a) & (hz < b)].sum() / power.sum() + 1e-12) for a, b in BANDS])


def changed():
    out = subprocess.run(["git", "status", "--porcelain", "--", "assets/voice"], cwd=ROOT, capture_output=True, text=True).stdout
    return [Path(line[3:]).stem for line in out.splitlines() if line.endswith(".mp3")]


def main(ids):
    ids = ids or changed()
    if not ids:
        print("No new or changed clips: give their ids.")
        return
    about = {p.stem: json.loads(p.read_text()) for p in WORK.glob("*.json") if p.stem != "lines"}
    about = {i: a for i, a in about.items() if isinstance(a, dict) and (WORK / f"{i}.wav").exists()}
    text = {line_id(w, t): t for w, t in json.loads((WORK / "lines.json").read_text())}
    for who in sorted({about[i]["who"] for i in ids if i in about}):
        mine = [i for i in ids if about.get(i, {}).get("who") == who]
        others = np.array([sound(WORK / f"{i}.wav") for i, a in about.items() if a.get("who") == who and i not in ids])
        usual, spread = np.median(others, 0), others.std(0)
        far = lambda v: float(np.sqrt((((v - usual) / spread) ** 2).mean()))
        limit = np.percentile([far(v) for v in others], 90)
        print(f"{who}: usual 90% within {limit:.2f}")
        for i in mine:
            d = far(sound(WORK / f"{i}.wav"))
            print(f"  {i} {d:4.2f}{'  <- listen' if d > limit else ''}  {text.get(i, '')}")
    for i in ids:
        if i not in about:
            print(f"{i}: not in voice-work/")


if __name__ == "__main__":
    main(sys.argv[1:])
