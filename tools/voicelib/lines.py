"""The script: every line the game can speak, found by exploring all reachable states in a headless
browser, and the id that names each line's clip."""
import os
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


NARRATION = "card=>narrationText(card)"


def written_lines():
    """Lines spelled out in the source, including rare ones the explorer may not reach."""
    found = []
    for path in sorted(ROOT.glob("js/**/*.js")):
        found += re.findall(r"""say\('(\w+)',"([^"\\]*)"\)""", path.read_text())
    return found


def collect():
    """Every (speaker, line) pair. Uses Playwright's Chromium, or the browser named by $CHROMIUM."""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        page = browser.new_page()
        page.goto((ROOT / "index.html").as_uri())
        lines = page.evaluate(EXPLORE)["lines"]
        cards = {("narrator", page.evaluate(NARRATION, card)) for card in ("title", "end")}
        browser.close()
    return sorted({tuple(line) for line in lines} | set(written_lines()) | cards)
