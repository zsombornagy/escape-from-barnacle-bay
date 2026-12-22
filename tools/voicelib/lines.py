"""The script: every line the game can speak, found by exploring all reachable states in a headless
browser, and the id that names each line's clip."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def line_id(who, text):
    """32-bit FNV-1a over UTF-16 code units; must match lineId() in js/audio/voice.js."""
    h = 0x811C9DC5
    data = f"{who}|{text}".encode("utf-16-le")
    for i in range(0, len(data), 2):
        h = ((h ^ int.from_bytes(data[i:i + 2], "little")) * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


# plays the whole game in its page: see tools/explore.js
EXPLORE = (ROOT / "tools" / "explore.js").read_text()


def written_lines():
    """Lines spelled out in the source, including rare ones the explorer may not reach."""
    found = []
    for path in sorted(ROOT.glob("js/**/*.js")):
        found += re.findall(r"""say\('(\w+)',"([^"\\]*)"\)""", path.read_text())
    return found


def collect():
    """Every (speaker, line) pair. Uses Playwright's Chromium, or the browser named by $CHROMIUM."""
    from browser import chromium, open_game   # tools/browser.py
    with chromium() as browser:
        lines = open_game(browser).evaluate(EXPLORE)["lines"]
    return sorted({tuple(line) for line in lines} | set(written_lines()))
