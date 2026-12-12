"""Trimming the stray sound after a spoken line (tools/voicelib/tails.py)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
from voicelib.tails import stray  # noqa: E402

SPEECH = [-20] * 100


def test_a_click_after_silence_is_cut():
    assert stray(SPEECH + [-70] * 12 + [-40, -35] + [-90] * 5, "mourn his boot in peace?") == 100


def test_speech_is_left_alone():
    assert stray(SPEECH + [-90] * 5, "Go away.") is None
    assert stray(SPEECH + [-70] * 20 + [-22] * 30, "Oh. You.") is None      # a pause, then a word


def test_a_late_final_consonant_is_kept():
    assert stray(SPEECH + [-70] * 12 + [-40, -35], "That's me mark.") is None
