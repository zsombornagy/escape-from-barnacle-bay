"""Record the moving picture at the top of the README: a few moments of the game, really played.

Usage: python tools/trailer.py [OUT.gif]   (default docs/images/trailer.gif; needs Playwright, Pillow and ffmpeg)

The game runs on a clock that only moves on between two pictures, so the recording is smooth
however long each one takes, and comes out the same every time. The voices are off, so lines are
shown for as long as they take to read.
"""
import io
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

from browser import ROOT, chromium, open_game

SIZE = {"width": 640, "height": 520}   # the picture at 2x, with the verbs and pockets under it
STEP = 80   # milliseconds from one picture to the next
SETUP = """
localStorage.setItem('barnacle_bay_voice_v1','off');
let seed=7;Math.random=()=>(seed=seed*48271%2147483647)/2147483647;
"""
# A headless browser has no pointer to show, so the game's own is drawn where it would be.
POINTER = """()=>{
  const p=document.createElement('div');p.id='pointer';document.body.append(p);
  p.style.cssText='position:fixed;z-index:99;width:30px;height:30px;margin:-15px;pointer-events:none;background:'+
    getComputedStyle(cv).getPropertyValue('--cursor').replace(/ 15 15.*/,'');
}"""


class Recording:
    def __init__(self, page):
        self.page, self.frames, self.at = page, [], (420, 380)
        page.evaluate(POINTER)

    def run(self, ms):
        for _ in range(round(ms / STEP)):
            self.page.evaluate("([x,y])=>{const s=document.getElementById('pointer').style;s.left=x+'px';s.top=y+'px';}", self.at)
            self.page.clock.run_for(STEP)
            self.frames.append(Image.open(io.BytesIO(self.page.screenshot())).convert("RGB"))

    def until(self, condition, most=12000):
        for _ in range(round(most / STEP)):
            if self.page.evaluate(condition):
                return
            self.run(STEP)
        raise SystemExit(f"never happened: {condition}")

    def move(self, x, y, ms=600):
        """Slide the pointer there, slowing down as it arrives."""
        (x0, y0), n = self.at, round(ms / STEP)
        for i in range(1, n + 1):
            t = 1 - (1 - i / n) ** 2
            self.at = (x0 + (x - x0) * t, y0 + (y - y0) * t)
            self.page.mouse.move(*self.at)
            self.run(STEP)

    def point(self, name):
        """Slide it to the middle of something in the room."""
        x, y, w, h = self.page.evaluate("n=>room().hotspots.find(h=>h.name===n).box", name)
        self.move((x + w / 2) * 2, (y + h / 2) * 2)
        self.run(300)

    def click(self, button="left"):
        self.page.mouse.click(*self.at, button=button)

    def press(self, selector):
        """Slide it to a verb, or a line to say, and click it."""
        b = self.page.locator(selector).first.bounding_box()
        self.move(b["x"] + min(60, b["width"] / 2), b["y"] + b["height"] / 2)
        self.run(200)
        self.click()


def play(r):
    page = r.page
    page.evaluate("start(newState(),false);Object.assign(hero,{x:176,y:130,face:-1});fade=0;Object.assign(flags(),{seenTav:true,stick:true,rod:true});['stick','rod','biscuit'].forEach(take)")
    r.run(400)
    r.press("#verbs >> text=Talk to")
    r.point("crab")
    r.click()
    r.until("!!speech")
    r.run(3600)
    r.click()
    r.point("path to the docks")
    r.click()
    r.until("state.room==='island'")
    r.run(300)
    r.point("the docks")
    r.click()
    r.until("state.room==='dock'")
    r.run(300)
    r.point("Rusty Anchor tavern")
    r.click()
    r.until("state.room==='tavern'")
    r.run(300)
    r.point("Captain Hardtack")
    r.click("right")
    r.until("!!speech")
    r.until("choosing()")
    r.press("#dialog >> text=Who are you?")
    r.until("speech&&speech.who==='hardtack'")
    r.move(500, 400)
    r.run(4000)


def write(frames, out):
    """A GIF with one set of 256 colours for all of it, and in each picture only what changed."""
    with tempfile.TemporaryDirectory() as folder:
        for i, f in enumerate(frames):
            f.save(Path(folder) / f"{i:04}.png")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(1000 / STEP), "-i", f"{folder}/%04d.png",
                        "-lavfi", "split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle",
                        str(out)], check=True)


def main(out):
    with chromium() as browser:
        page = open_game(browser, script=SETUP, clock=True, viewport=SIZE)
        r = Recording(page)
        play(r)
        if page.errors:
            sys.exit(f"errors in the game: {page.errors[:3]}")
    write(r.frames, out)
    print(f"wrote {out}: {len(r.frames)} pictures, {len(r.frames) * STEP / 1000:.0f} s, {out.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "docs" / "images" / "trailer.gif")
