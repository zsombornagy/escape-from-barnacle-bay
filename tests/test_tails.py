"""No stray sounds round a spoken line: after it (tools/voicelib/tails.py), or as it starts (mastering.py)."""
import array
import math
import shutil
import subprocess
import sys
import wave
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
from voicelib.mastering import master  # noqa: E402
from voicelib.tails import soften, stray  # noqa: E402

SPEECH = [-20] * 100


def test_a_click_after_silence_is_cut():
    assert stray(SPEECH + [-70] * 12 + [-40, -35] + [-90] * 5, "mourn his boot in peace?") == 100


def test_speech_is_left_alone():
    assert stray(SPEECH + [-90] * 5, "Go away.") is None
    assert stray(SPEECH + [-70] * 20 + [-22] * 30, "Oh. You.") is None      # a pause, then a word


def test_a_late_final_consonant_is_kept():
    assert stray(SPEECH + [-70] * 12 + [-40, -35], "That's me mark.") is None


def hum(steps):
    """A hum in steps of 10 ms, and then silence."""
    return array.array("h", [int(12000 * math.sin(i * 0.05)) for i in range(steps * 240)] + [0] * 1200)


def test_a_line_that_stops_while_loud_dies_away():
    sound = hum(100)
    before = sound[:]
    soften(sound, 24000)
    assert sound[:94 * 240] == before[:94 * 240], "it touched more than the ending"
    assert max(map(abs, sound[99 * 240:])) < 12000 * 0.03, "it still stops dead"
    assert max(map(abs, sound[95 * 240:96 * 240])) > 12000 * 0.5, "the last sound is gone"


def test_a_faint_hiss_after_the_last_sound_doesnt_count_as_the_end():
    sound = hum(100)[:24000] + array.array("h", [100, -100] * 480) + array.array("h", [0] * 1200)
    soften(sound, 24000)
    assert max(map(abs, sound[99 * 240:])) < 12000 * 0.03, "it still stops dead"


def test_a_short_last_sound_is_kept():
    """The t of "it", 20 ms long after a moment of silence."""
    sound = hum(100)[:24000] + array.array("h", [0] * 1920) + hum(100)[:480] + array.array("h", [0] * 1200)
    before = sound[:]
    soften(sound, 24000)
    assert sound[:25920] == before[:25920], "it touched the word before"
    assert max(map(abs, sound[25920:26160])) > 12000 * 0.7, "the last sound is gone"


@pytest.mark.skipif(not shutil.which("ffmpeg"), reason="needs ffmpeg")
def test_a_take_that_starts_mid_sound_has_no_click(tmp_path):
    take, clip = tmp_path / "take.wav", tmp_path / "clip.mp3"
    with wave.open(str(take), "wb") as w:   # a hum, already at its loudest in the first sample
        w.setparams((1, 2, 24000, 0, "NONE", ""))
        w.writeframes(array.array("h", (int(12000 * math.cos(i * 0.04)) for i in range(48000))).tobytes())
    master(take, clip)
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(clip), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    sound = array.array("h", raw)
    steps = [abs(b - a) for a, b in zip(sound, sound[1:])]
    assert max(steps[:480]) < 2 * max(steps[12000:24000]), "it jumps at the start"
