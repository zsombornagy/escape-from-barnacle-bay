"""After a refactor: does the game still draw exactly the same frames as before it?

Usage: python tools/compare.py [REVISION]   (default HEAD; needs Playwright)

Draws a few hundred frames, each room early and late in the story, at several moments, partway
through each of its motions, as the boat leaves, and with people speaking, once from REVISION (unpacked from git into
a folder of its own) and once from the working tree, and lists any whose pixels differ.
"""
import io
import re
import subprocess
import sys
import tarfile
import tempfile
from pathlib import Path

from browser import ROOT, chromium, open_game

LATE = dict(cocoDown=1, coco=1, crabGone=1, bottle=1, stick=1, plugged=1, unchained=1, rod=1, boot=1, happy=1, fed=1, won=1, keyGiven=1)
SPEAKERS = (("pruitt", "dock"), ("seagull", "dock"), ("parrot", "tavern"), ("molly", "tavern"), ("hardtack", "tavern"),
            ("quibble", "shop"), ("barnaby", "jungle"), ("fennimore", "beach"))
# the ending: which room, where the boat is on its voyage (see js/game/ending.js), and the motion
ENDING = (("beach", "ashore", "boat budges"), ("beach", "afloat", "boat slides"), ("beach", "rowing", "rows out"), ("beach", "gone", "crab comes back"),
          ("beach", "gone", "crab waves"), ("sea", "in the fog", "rows in"), ("sea", "in the fog", "ship looms"), ("sea", "turning back", "rows off"),
          ("beach", "home", "supper"))
FRAME = """([id,flags,t,motion,part,who,way])=>{if(!ROOMS[id])return null;window.T0=t;state.room=id;state.flags={...flags};
  motions=motion?{[motion]:{start:t-part*1000,ms:1000}}:{};
  voyage=way||'ashore';crabBack=way==='gone';hero.hidden=!!way;speech=who?{who,t:'Ahoy there, matey! Mind the oars.',start:t-500,until:1e9,voiced:false,res(){}}:null;
  drawRoom(room(),t);drawRoom(room(),t);if(speech)drawSpeech();
  const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let h=0;for(let i=0;i<d.length;i++)h=Math.imul(h^d[i],16777619)>>>0;return h;}"""


def cases(page):
    # every motion the game starts, by name, in the room it's in: animate('name',ms) in js/game
    motions = {}
    for path in (ROOT / "js" / "game").rglob("*.js"):
        if path.name == "ending.js":
            continue
        room = path.parent.name if path.parent.parent.name == "rooms" else None
        for name in re.findall(r"animate\('([^']+)'", path.read_text()):
            motions.setdefault(room or "beach", set()).add(name)
    out = []
    for room in page.evaluate("Object.keys(ROOMS)"):
        for flags in ({}, LATE, dict(LATE, coco=0), dict(plugged=1)):
            out += [[room, flags, t, None, 0, None] for t in (5000, 12345, 20500, 33333, 47777)]
    for room, names in motions.items():
        out += [[room, {}, 9000, m, p, None] for m in sorted(names) for p in (0.02, 0.25, 0.5, 0.75, 0.99)]
    out += [[room, LATE, 9000, m, p, None, way] for room, way, m in ENDING for p in (0.02, 0.25, 0.5, 0.75, 0.99)]
    for who, room in SPEAKERS:
        out += [[room, {}, t, None, 0, who] for t in range(60000, 61000, 150)]
    return out


def frames(browser, root, todo=None):
    frozen = "window.T0=5000;window.requestAnimationFrame=()=>0;performance.now=()=>T0;"
    page = open_game(browser, root, frozen, viewport={"width": 960, "height": 800})
    page.evaluate("start(newState(),false);fade=0")
    todo = todo or cases(page)
    got = [page.evaluate(FRAME, c) for c in todo]
    if page.errors:
        print(root, page.errors[:3])
    page.close()
    return todo, got


def main(revision):
    with tempfile.TemporaryDirectory() as folder:
        archive = subprocess.run(["git", "archive", revision], cwd=ROOT, capture_output=True, check=True).stdout
        tarfile.open(fileobj=io.BytesIO(archive)).extractall(folder, filter="data")
        with chromium() as browser:
            todo, now = frames(browser, ROOT)
            _, before = frames(browser, Path(folder), todo)
    differ = [c for c, a, b in zip(todo, before, now) if a != b]
    print(f"{len(todo)} frames, {len(differ)} differ from {revision}")
    for c in differ[:20]:
        print("  ", c)
    return not differ


if __name__ == "__main__":
    sys.exit(0 if main(sys.argv[1] if len(sys.argv) > 1 else "HEAD") else 1)
