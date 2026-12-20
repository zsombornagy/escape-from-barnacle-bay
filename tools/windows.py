"""Pictures of the page at window sizes from a small laptop to a big screen, for checking the layout.

Usage: python tools/windows.py [OUT.png]   (needs Playwright and Pillow; set CHROMIUM to use your own browser)

One picture of each: the dock with full pockets, the jungle with a conversation's choices and
speech showing, and the settings opened. Also reports any errors and any page that scrolls.
"""
import os
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
POCKETS = "['stick','cork','note','form','rod','boot','biscuit','key','oars','compass'].forEach(take)"
TALK = ("state.room='jungle';choose(['Who are you?','Why so glum?','Do you know Captain Hardtack?','Would you sign this form "
        "for me, please?','What is it like to live here alone?','Goodbye.'],5);busy=true;speech={who:'barnaby',t:'Me feet have "
        "never been warmer! What can I do for you, lad?',until:1e9,start:0,res(){}};updateSentence()")
CASES = [(1233, 587, ""), (1440, 790, ""), (1440, 790, TALK), (960, 800, ""), (1920, 970, ""), (1000, 600, "menu")]


def main(out):
    shots = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        for w, h, extra in CASES:
            page = browser.new_page(viewport={"width": w, "height": h})
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto((ROOT / "index.html").as_uri())
            page.evaluate(f"start(newState(),false);state.room='dock';{POCKETS};fade=0")
            if extra == "menu":
                page.click("#menu")
            elif extra:
                page.evaluate(extra + ";0")
            page.wait_for_timeout(1000)
            scroll = page.evaluate("[document.documentElement.scrollWidth>innerWidth,document.documentElement.scrollHeight>innerHeight]")
            print(f"{w}x{h} {extra[:4] or 'dock'}: {'scrolls ' if any(scroll) else ''}{errors[:2] or ''}")
            path = out.with_suffix(f".{len(shots)}.png")
            page.screenshot(path=path)
            shots.append(Image.open(path).convert("RGB"))
            path.unlink()
            page.close()
        browser.close()
    width = max(s.width for s in shots)
    rows = [shots[i:i + 2] for i in range(0, len(shots), 2)]
    sheet = Image.new("RGB", (width * 2 + 10, sum(max(s.height for s in row) + 10 for row in rows)), (90, 0, 0))
    y = 0
    for row in rows:
        for k, s in enumerate(row):
            sheet.paste(s, (k * (width + 10), y))
        y += max(s.height for s in row) + 10
    sheet.thumbnail((2400, 2400))
    sheet.save(out)
    print("wrote", out)


if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else "windows.png").resolve())
