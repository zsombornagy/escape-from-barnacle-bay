"""A picture of where the hero can walk in each room: the floor's top and bottom (green), what
stands on it to walk round (blue boxes, already widened by his feet), and every place he stands
(red), on a grid of 10 pixels. For placing a room's solid patches and stands.

Usage: python tools/floors.py [OUT.png] [late]   (needs Playwright and Pillow)

With late, the rooms are as they are near the end of the game (the crab gone, and so on).
"""
import os
import sys
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
ROOMS = ("beach", "dock", "jungle", "tavern", "shop")
LATE = "Object.assign(state.flags,{crabGone:true,bottle:true,stick:true,rod:true,cocoDown:true,happy:true,unchained:true})"
K, TOP = 4, 80   # 4 times the game's size, from row 80 down: the floors are all below it


def main(out, late):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        page = browser.new_page(viewport={"width": 960, "height": 800})
        page.goto((ROOT / "index.html").as_uri())
        page.evaluate(f"start(newState(),false);fade=0;hero.hidden=true;{LATE if late else ''}")
        sheet = Image.new("RGB", (2 * 960 + 10, 3 * 210 + 20))
        for i, room in enumerate(ROOMS):
            page.evaluate("r=>{state.room=r}", room)
            page.wait_for_timeout(400)
            page.locator("#c").screenshot(path=out)
            img = Image.open(out).convert("RGB").resize((320 * K, 150 * K), Image.NEAREST).crop((0, TOP * K, 320 * K, 150 * K))
            d = ImageDraw.Draw(img)
            for x in range(0, 320, 10):
                d.line([(x * K, 0), (x * K, img.height if x % 50 == 0 else 6)], fill=(255, 255, 255) if x % 50 == 0 else (200, 200, 200))
            for y in range(TOP, 150, 10):
                d.line([(0, (y - TOP) * K), (img.width, (y - TOP) * K)], fill=(110, 110, 110))
            floor, stands, solid = page.evaluate("""()=>[room().floor,
                [...room().hotspots.filter(visible).flatMap(h=>[h.stand,...Object.values(h.standFor||{})]),...Object.values(room().entrances)],
                solids()]""")
            for y in floor:
                d.line([(0, (y - TOP) * K), (img.width, (y - TOP) * K)], fill=(0, 255, 0))
            for x0, y0, x1, y1 in solid:
                d.rectangle([x0 * K, (y0 - TOP) * K, x1 * K, (y1 - TOP) * K], outline=(0, 255, 255), width=2)
            for x, y in (s[:2] for s in stands):
                d.ellipse([x * K - 5, (y - TOP) * K - 5, x * K + 5, (y - TOP) * K + 5], fill=(255, 0, 0))
            sheet.paste(img.resize((960, 210)), ((i % 2) * 970, (i // 2) * 220))
        browser.close()
    sheet.save(out)
    print("wrote", out)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "late"]
    main(Path(args[0] if args else "floors.png").resolve(), "late" in sys.argv[1:])
