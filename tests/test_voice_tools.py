"""The recordings' long pauses are shortened, and nothing else about them is touched."""
import array
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
from voicelib.mastering import PAUSE, RATE, tighten  # noqa: E402


def sound(*parts):
    """Tones and silences by turns, each so many seconds long."""
    return array.array("h", (round(9000 * math.sin(i / 9)) if n % 2 == 0 else 0
                             for n, long in enumerate(parts) for i in range(round(long * RATE))))


def test_a_long_pause_is_shortened():
    short = tighten(sound(0.5, 1.0, 0.5), PAUSE)
    assert 1.4 < len(short) / RATE < 1.55
    loud = lambda s: sum(1 for v in s if v)
    assert loud(short) == loud(sound(0.5, 1.0, 0.5))


def test_short_pauses_and_the_ends_are_left_alone():
    for parts in [(0.5, 0.25, 0.5), (0.4,), (0, 0.8, 0.5, 0.8)]:
        assert tighten(sound(*parts), PAUSE) == sound(*parts)


def test_a_longer_pause_stays_longer():
    assert len(tighten(sound(0.5, 1.2, 0.5), PAUSE)) > len(tighten(sound(0.5, 0.6, 0.5), PAUSE))
