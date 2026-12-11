"""The voice-over: every line the game can speak has a clip, and the clips match the manifest."""
import json
import re
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from voicelib.lines import EXPLORE, NARRATION, line_id  # noqa: E402


def voiced():
    """The speakers who have a voice; the seagull only screams (a sound effect, see js/audio/sound.js)."""
    return set(json.loads((ROOT / "tools" / "voices.json").read_text())["voices"])


def manifest():
    text = (ROOT / "js" / "audio" / "voice-manifest.js").read_text()
    return json.loads(re.search(r"=(\{.*\});", text).group(1))


@pytest.mark.parametrize("who,text", [("fennimore", "Hello."), ("narrator", "Fennimore — “quoted” ... café"), ("hardtack", "HAR!")])
def test_clip_names_agree_between_python_and_the_game(page, who, text):
    assert page.evaluate("([w,t])=>Voice.lineId(w,t)", [who, text]) == line_id(who, text)


def test_manifest_and_clip_files_match():
    files = {p.stem for p in (ROOT / "assets" / "voice").glob("*.mp3")}
    assert files == set(manifest())


@pytest.mark.slow
def test_every_line_has_a_clip(page):
    lines = page.evaluate(EXPLORE) + [["narrator", page.evaluate(NARRATION, card)] for card in ("title", "end")]
    clips = manifest()
    missing = [(who, text) for who, text in lines if who in voiced() and line_id(who, text) not in clips]
    assert len(lines) > 400
    assert not missing, f"{len(missing)} lines have no clip, e.g. {missing[:3]}"
