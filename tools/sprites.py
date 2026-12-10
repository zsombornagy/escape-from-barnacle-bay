"""Turn the sprite pictures in art/sprites/ into js/game/sprites.js, which the game loads.

Usage: python tools/sprites.py      (needs Pillow)

Draw sprites at the game's own scale (one pixel is one pixel), on a transparent background,
in the game's palette (the ramps in js/gfx/screen.js): a colour outside it is reported, since
the game would only snap it to the nearest palette colour anyway. The game reads the sprites
from a script rather than from the pictures, so it still runs when index.html is opened as a file.
"""
import re
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / "art" / "sprites"
OUT = ROOT / "js" / "game" / "sprites.js"
LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"


def palette():
    ramps = (ROOT / "js" / "gfx" / "screen.js").read_text().split("].map(r=>")[0]
    return set(re.findall(r"\b[0-9a-f]{6}\b", ramps))


def convert(path, pal):
    img = Image.open(path).convert("RGBA")
    colours, rows, strays = [], [], set()
    for y in range(img.height):
        row = ""
        for x in range(img.width):
            r, g, b, a = img.getpixel((x, y))
            if a < 128:
                row += "."
                continue
            c = f"{r:02x}{g:02x}{b:02x}"
            if c not in pal:
                strays.add(c)
            if c not in colours:
                colours.append(c)
            row += LETTERS[colours.index(c)]
        rows.append(row)
    if len(colours) > len(LETTERS):
        sys.exit(f"{path.name}: {len(colours)} colours, at most {len(LETTERS)}")
    for c in sorted(strays):
        print(f"{path.name}: #{c} is not in the palette")
    cols = ",".join(f"'#{c}'" for c in colours)
    body = "\n".join(f"  '{r}'," for r in rows)
    return f"defineSprite('{path.stem}',[{cols}],[\n{body}\n]);\n"


def main():
    pal = palette()
    parts = [convert(p, pal) for p in sorted(ART.glob("*.png"))]
    OUT.write_text('"use strict";\n\n/* Made by tools/sprites.py from art/sprites/*.png: change the pictures, then run it again. */\n\n'
                   + "\n".join(parts))
    print(f"wrote {OUT.relative_to(ROOT)}: {len(parts)} sprites")


if __name__ == "__main__":
    main()
