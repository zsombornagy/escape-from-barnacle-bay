"""After a refactor: does the game still draw exactly the same frames as before it?

Usage: python tools/compare.py [REVISION]   (default HEAD; needs Playwright)

Draws a few hundred frames, each room early and late in the story, at several moments, partway
through each of its motions, as the boat leaves, and with people speaking, once from REVISION (unpacked from git into
a folder of its own) and once from the working tree, and lists any whose pixels differ.
"""
import io
import os
import re
import subprocess
import sys
import tarfile
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
LATE = dict(cocoDown=1, coco=1, crabGone=1, bottle=1, stick=1, plugged=1, unchained=1, rod=1, boot=1, happy=1, fed=1, won=1, keyGiven=1)
SPEAKERS = (("pruitt", "dock"), ("seagull", "dock"), ("parrot", "tavern"), ("molly", "tavern"), ("hardtack", "tavern"),
            ("quibble", "shop"), ("barnaby", "jungle"), ("fennimore", "beach"))
FRAME = """([id,flags,t,motion,part,who])=>{window.T0=t;state.room=id;state.flags={...flags};hero.hidden=!!flags.launched;
  motions=motion?{[motion]:{start:t-part*1000,ms:1000}}:{};
  speech=who?{who,t:'Ahoy there, matey! Mind the oars.',start:t-500,until:1e9,voiced:false,res(){}}:null;
  drawRoom(room(),t);drawRoom(room(),t);if(speech)drawSpeech();
  const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let h=0;for(let i=0;i<d.length;i++)h=Math.imul(h^d[i],16777619)>>>0;return h;}"""


def cases(page):
    # every motion the game starts, by name, in the room it's in: animate('name',ms) in js/game
    motions = {}
    for path in (ROOT / "js" / "game").rglob("*.js"):
        room = path.parent.name if path.parent.parent.name == "rooms" else None
        for name in re.findall(r"animate\('([^']+)'", path.read_text()):
            motions.setdefault(room or "beach", set()).add(name)
    out = []
    for room in page.evaluate("Object.keys(ROOMS)"):
        for flags in ({}, LATE, dict(LATE, coco=0), dict(plugged=1)):
            out += [[room, flags, t, None, 0, None] for t in (5000, 12345, 20500, 33333, 47777)]
    for room, names in motions.items():
        out += [[room, {}, 9000, m, p, None] for m in sorted(names) for p in (0.02, 0.25, 0.5, 0.75, 0.99)]
    out += [["beach", dict(LATE, launched=1, boatT=9000 - ms), 9000, None, 0, None] for ms in range(100, 4600, 500)]   # the boat leaving
    for who, room in SPEAKERS:
        out += [[room, {}, t, None, 0, who] for t in range(60000, 61000, 150)]
    return out


def frames(browser, root, todo=None):
    page = browser.new_page(viewport={"width": 960, "height": 800})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script("window.T0=5000;window.requestAnimationFrame=()=>0;performance.now=()=>T0;")
    page.goto((root / "index.html").as_uri())
    page.evaluate("start(newState(),false);fade=0")
    todo = todo or cases(page)
    got = [page.evaluate(FRAME, c) for c in todo]
    if errors:
        print(root, errors[:3])
    page.close()
    return todo, got


def main(revision):
    with tempfile.TemporaryDirectory() as folder:
        archive = subprocess.run(["git", "archive", revision], cwd=ROOT, capture_output=True, check=True).stdout
        tarfile.open(fileobj=io.BytesIO(archive)).extractall(folder, filter="data")
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
            todo, now = frames(browser, ROOT)
            _, before = frames(browser, Path(folder), todo)
            browser.close()
    differ = [c for c, a, b in zip(todo, before, now) if a != b]
    print(f"{len(todo)} frames, {len(differ)} differ from {revision}")
    for c in differ[:20]:
        print("  ", c)
    return not differ


if __name__ == "__main__":
    sys.exit(0 if main(sys.argv[1] if len(sys.argv) > 1 else "HEAD") else 1)
