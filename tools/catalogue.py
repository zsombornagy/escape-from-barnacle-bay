"""Make docs/art.md: every room, object, character, animal, walk cycle and item in the game,
drawn by the game itself and named.

Usage: python tools/catalogue.py      (needs Playwright and Pillow; set CHROMIUM to use your own browser)

Writes docs/art.md and the pictures in docs/art/. Run it again after changing the art.
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
from browser import chromium, open_game  # noqa: E402
from screenshots import CLOCK, NOW, SHOT, ROOT, image, strip, grid  # noqa: E402

OUT = ROOT / "docs" / "art"
DOC = ROOT / "docs" / "art.md"
G = 3  # the game's pictures come out at 3x
BG = (54, 50, 62)
LATE = {"cocoDown": True, "coco": True, "crabGone": True, "bottle": True, "stick": True, "plugged": True,
        "unchained": True, "rod": True, "boot": True, "happy": True, "fed": True, "won": True, "keyGiven": True}
ROOM_NAMES = {"beach": "The beach", "dock": "The dock", "tavern": "The tavern", "shop": "Quibble's shop",
              "jungle": "Barnaby's clearing in the jungle", "island": "The map of the island", "sea": "Out at sea, in the fog"}

# In the page: a room without Fennimore, its hotspots, and one character on a plain background.
ART = r"""
window.Art={
  room(room,flags){
    Shot.setup(room,flags,0,0);hero.hidden=true;const r=ROOMS[room];
    ctx.clearRect(0,0,W,H);r.draw(window.__now);paintLayers();r.atmosphere(window.__now);
    Screen.grade(r.mood);cv.width=W*3;cv.height=H*3;view.scale=view.text=3;Screen.present(0);return cv.toDataURL();
  },
  spots(room,flags){
    Shot.setup(room,flags,0,0);
    return ROOMS[room].hotspots.filter(h=>!h.when||h.when()).map(h=>({name:h.name,box:h.box,exit:h.exit||null}));
  },
  person(id,opts,open){ // open: how far the mouth is open, 0-2, as if they were speaking
    Shot.setup('beach',{},0,0);const mouth=window.mouthOpen;window.mouthOpen=()=>open||0;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#36323e';ctx.fillRect(0,0,W,H);
    drawPerson(id,40,100,opts);window.mouthOpen=mouth;Screen.grade(null);cv.width=W*3;cv.height=H*3;view.scale=view.text=3;Screen.present(0);return cv.toDataURL();
  },
  cast(){return Object.keys(CAST).filter(id=>SPRITES[id]).map(id=>[id,CAST[id].name,!!CAST[id].walk]);},
  items(){return Object.keys(ITEMS).map(id=>[id,ITEMS[id].name,icon(id).toDataURL()]);},
};
"""


def small(url):
    """A picture from the game, back at one pixel per game pixel."""
    return image(url).resize((320, 150), Image.NEAREST)


def big(img, k):
    return img.resize((img.width * k, img.height * k), Image.NEAREST)


def gif(frames, name, ms):
    frames[0].save(OUT / name, save_all=True, append_images=frames[1:], duration=ms, loop=0, optimize=True)


def save(img, name):
    img.save(OUT / name, optimize=True)
    return f"art/{name}"


def labelled(img, text, background=(24, 20, 31)):
    out = Image.new("RGB", (max(img.width, 6 * len(text) + 12), img.height + 20), background)
    out.paste(img, (0, 20))
    ImageDraw.Draw(out).text((6, 4), text, fill=(230, 230, 230))
    return out


def flag_sets():
    """Flag sets to look for a hotspot in: the start, the end, and one step either side of each."""
    sets = [{}, LATE]
    for k in LATE:
        sets.append({k: True})
        sets.append({j: v for j, v in LATE.items() if j != k})
    return sets


def changed_spots(start, late, spots):
    """The places where two pictures of a room differ: each a box around one cluster of changed
    pixels (with a margin), and the names of the hotspots that hold a good share of its changes."""
    diff = ImageChops.difference(start.convert("RGB"), late.convert("RGB")).convert("L").point(lambda v: 255 if v > 24 else 0)
    grown = diff.filter(ImageFilter.MaxFilter(9))   # changes close together count as one
    w, h = grown.size
    px, changed, seen, found = grown.load(), diff.load(), set(), []
    for y in range(h):
        for x in range(w):
            if px[x, y] and (x, y) not in seen:
                todo, xs, ys = [(x, y)], [], []
                seen.add((x, y))
                while todo:
                    cx, cy = todo.pop()
                    xs.append(cx); ys.append(cy)
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < w and 0 <= ny < h and px[nx, ny] and (nx, ny) not in seen:
                            seen.add((nx, ny)); todo.append((nx, ny))
                box = (max(min(xs) - 2, 0), max(min(ys) - 2, 0), min(max(xs) + 3, w), min(max(ys) + 3, h))
                hits = [(cx, cy) for cx, cy in zip(xs, ys) if changed[cx, cy]]
                def share(s):
                    bx, by, bw, bh = s["box"]
                    return sum(bx <= cx < bx + bw and by <= cy < by + bh for cx, cy in hits) / max(len(hits), 1)
                names = [s["name"] for s in sorted(spots, key=share, reverse=True) if share(s) >= 0.2]
                found.append((", ".join(names) or "elsewhere", box))
    return sorted(found, key=lambda f: (f[1][0], f[1][1]))


def rooms_section(page, md):
    md.append("## Rooms\n")
    md.append("Each room drawn without Fennimore, as it is at the start of the game; below it, close-ups of "
              "whatever looks different near the end. On the map, each box is a hotspot: something with a "
              "name that can be looked at or used. Dashed boxes are ways out of the room. A box shows on the "
              "map if the hotspot is there at the start or near the end.\n")
    objects = []
    for room, title in ROOM_NAMES.items():
        start, late = (small(page.evaluate("a=>Art.room(...a)", [room, f])) for f in ({}, LATE))
        spots = {}
        for f in ({}, LATE):
            for s in page.evaluate("a=>Art.spots(...a)", [room, f]):
                spots.setdefault(s["name"], s)
        k = 3
        plan = big(start, k)
        d = ImageDraw.Draw(plan)
        for s in spots.values():
            x, y, w, h = (v * k for v in s["box"])
            colour = (120, 220, 255) if s["exit"] else (255, 230, 90)
            if s["exit"]:
                for i in range(x, x + w, 8):
                    d.line([(i, y), (min(i + 4, x + w), y)], fill=colour)
                    d.line([(i, y + h - 1), (min(i + 4, x + w), y + h - 1)], fill=colour)
                for i in range(y, y + h, 8):
                    d.line([(x, i), (x, min(i + 4, y + h))], fill=colour)
                    d.line([(x + w - 1, i), (x + w - 1, min(i + 4, y + h))], fill=colour)
            else:
                d.rectangle([x, y, x + w - 1, y + h - 1], outline=colour)
            tw = 6 * len(s["name"]) + 4
            tx, ty = min(max(x, 0), plan.width - tw), max(y - 12, 0)
            d.rectangle([tx, ty, tx + tw, ty + 11], fill=(24, 20, 31))
            d.text((tx + 2, ty), s["name"], fill=colour)
        md.append(f"### {title} (`{room}`)\n")
        if not spots:   # nothing to do there
            md.append(f"Drawn in `js/game/rooms/{room}/art.js`. Only the ending is played here (`js/game/ending.js`).\n")
            md.append(f"![{title}]({save(big(start, 2), f'room-{room}.png')})\n")
            continue
        md.append(f"Drawn in `js/game/rooms/{room}/art.js`; its hotspots are in `js/game/rooms/{room}/room.js`.\n")
        md.append(f"![{title} at the start]({save(big(start, 2), f'room-{room}.png')})\n")
        changes = changed_spots(start, late, list(spots.values()))
        if changes:
            md.append("What looks different near the end:\n\n| | At the start | Near the end |\n|---|---|---|")
            for i, (name, box) in enumerate(changes, 1):
                md.append(f"| {name} | ![{name} at the start]({save(big(start.crop(box), 4), f'change-{room}-{i}.png')}) "
                          f"| ![{name} near the end]({save(big(late.crop(box), 4), f'change-{room}-{i}-late.png')}) |")
            md.append("")
        else:
            md.append("Nothing here looks different near the end.\n")
        md.append(f"![The hotspots: {title}]({save(plan, f'map-{room}.png')})\n")
        # every hotspot, cut out of the room in a state where it's there
        for name in page.evaluate("r=>ROOMS[r].hotspots.map(h=>h.name)", room):
            for f in flag_sets():
                found = [s for s in page.evaluate("a=>Art.spots(...a)", [room, f]) if s["name"] == name]
                if found:
                    objects.append((room, found[0], f))
                    break
    return objects


def objects_section(page, md, objects):
    md.append("## Objects\n")
    md.append("Every hotspot, cut out of its room. A few only appear partway through the game; they "
              "are shown at a moment when they're there.\n")
    shots = {}
    for room, _, f in objects:
        key = (room, tuple(sorted(f)))
        if key not in shots:
            shots[key] = small(page.evaluate("a=>Art.room(...a)", [room, f]))
    for room, title in ROOM_NAMES.items():
        if not any(r == room for r, _, _ in objects):
            continue
        md.append(f"### {title}\n")
        md.append("| Name | Picture | Kind |\n|---|---|---|")
        for r, s, f in objects:
            if r != room:
                continue
            x, y, w, h = s["box"]
            pad = 2
            crop = shots[(room, tuple(sorted(f)))].crop((max(x - pad, 0), max(y - pad, 0), min(x + w + pad, 320), min(y + h + pad, 150)))
            k = max(1, min(6, 120 // max(crop.height, 1), 360 // max(crop.width, 1)))
            slug = s["name"].replace(" ", "-").replace("'", "")
            to = ROOM_NAMES.get(s["exit"], "")
            kind = ("way to " + ("t" + to[1:] if to.startswith("The ") else to)) if s["exit"] else "object"
            md.append(f"| {s['name']} | ![{s['name']}]({save(big(crop, k), f'object-{room}-{slug}.png')}) | {kind} |")
        md.append("")


def characters_section(page, md):
    md.append("## Characters\n")
    md.append("Each character is a sprite: a small picture drawn by hand in `art/sprites/<id>.png`, "
              "turned into code by `tools/sprites.py`. The game draws the blink and the talking mouth "
              "on top. Characters face right and are mirrored to face left. Their designs come from "
              "the concept art in `art/concept/characters.png`.\n")
    md.append("| Character | Facing right | Facing left | Blinking | Talking |\n|---|---|---|---|---|")
    for id, name, _ in page.evaluate("Art.cast()"):
        def person(opts, open=0, now=NOW):
            page.evaluate(f"window.__now={now}")
            return small(page.evaluate("a=>Art.person(...a)", [id, opts, open])).crop((12, 24, 68, 104))
        right = person({"face": 1})
        if id == "seagull":   # it only perches and screams, its beak drawn by the dock: no turning, blinking or mouth
            md.append(f"| **{name}** (`{id}`) | ![{name}]({save(big(right, 3), f'char-{id}.png')}) | | | |")
            continue
        left = person({"face": -1})
        # a moment when the eye is closed: drawPerson blinks while (now+x*97)%3700 < 140, at x=40
        blink = person({"face": 1}, now=3700 * 40 - 40 * 97 + 50)
        talk = [big(person({"face": 1}, open), 3) for open in (0, 2, 1)]   # shut, wide, a little
        gif(talk, f"talk-{id}.gif", 140)
        md.append(f"| **{name}** (`{id}`) | ![{name}]({save(big(right, 3), f'char-{id}.png')}) "
                  f"| ![{name} facing left]({save(big(left, 3), f'char-{id}-left.png')}) "
                  f"| ![{name} blinking]({save(big(blink, 3), f'char-{id}-blink.png')}) "
                  f"| ![{name} talking](art/talk-{id}.gif) |")
    page.evaluate(f"window.__now={NOW}")
    booted = small(page.evaluate("a=>Art.person(...a)", ["barnaby", {"face": 1, "sprite": "barnaby-booted"}, 0])).crop((12, 24, 68, 104))
    md.append(f"| **Old Barnaby, with the boot** (`barnaby-booted`) | ![Barnaby with the boot]({save(big(booted, 3), 'char-barnaby-booted.png')}) | | | |")
    md.append("")


def walk_section(page, md):
    n, step_px, speed = page.evaluate("[WALK_FRAMES,WALK_STEP,WALK_SPEED]")
    step = step_px / (n / 2)          # how far the body moves in one frame
    ms = round(step / speed)          # how long a frame lasts at walking speed
    md.append("## The walk cycle\n")
    md.append(f"Only Fennimore walks. The walk has {n} frames, three a step: contact (the front heel lands, "
              "the back heel lifts), passing (the back leg swings by, knee forward) and reaching (its toe up, "
              "about to land), first for one leg and then the other. The arms swing against the legs. Each "
              "frame is drawn in two sprites: the legs, whole from the hip, in `art/sprites/fennimore-legs.png`, "
              "and over them the body, apron and arms, in `art/sprites/fennimore-walk.png`; the body is a pixel "
              "lower as each foot lands. The frame follows the distance walked: a "
              f"new one every {step:g} pixels, which at his speed of {speed * 1000:g} pixels a second is every "
              f"{ms} ms. In each frame the foot on the ground moves back almost as far as the body moves "
              "on, so it hardly slides. The red line is the point the game moves along.\n")
    frames = []
    for f in range(n + 1):
        page.evaluate(f"window.__now={NOW}")
        frames.append(small(page.evaluate("a=>Art.person(...a)", ["fennimore", {"face": 1, "frame": f}, False])).crop((20, 30, 60, 104)))
    tiles = []
    for i, fr in enumerate(frames):
        t = big(fr, 5)
        ImageDraw.Draw(t).line([(20 * 5 + 2, 0), (20 * 5 + 2, t.height)], fill=(255, 80, 80))
        tiles.append(labelled(t, "standing" if i == 0 else f"frame {i}"))
    md.append(f"![Standing and the walking frames]({save(grid(tiles, 5), 'walk-frames.png')})\n")
    legs = Image.open(ROOT / "art" / "sprites" / "fennimore-legs.png").convert("RGBA")
    flat = Image.new("RGBA", legs.size, BG + (255,))
    flat.alpha_composite(legs)
    body = Image.open(ROOT / "art" / "sprites" / "fennimore-walk.png").convert("RGBA")
    both = Image.new("RGBA", (body.width, body.height + legs.height + 4), BG + (255,))
    both.alpha_composite(body)
    both.alpha_composite(legs, (0, body.height + 4))
    md.append(f"The two sprites, all {n} frames side by side: the body, and below it the legs (which start at the hip, behind the apron):\n\n![The walking sprites]({save(big(both.convert('RGB'), 5), 'walk-legs.png')})\n")
    gif([big(f, 4) for f in frames[1:]], "walk.gif", ms)
    # moving, as in the game
    count = 2 * n
    width = int(40 + step * count)
    moving = []
    for i in range(count):
        c = Image.new("RGB", (width, frames[0].height), BG)
        c.paste(frames[i % n + 1], (round(step * i), 0))
        d = ImageDraw.Draw(c)
        for gx in range(0, width, 2):
            d.point((gx, frames[0].height - 1), fill=(150, 150, 170) if gx % 10 == 0 else (90, 90, 110))
        moving.append(big(c, 3))
    gif(moving, "walk-moving.gif", ms)
    md.append("| In place | Moving, at the game's speed |\n|---|---|\n"
              "| ![The walk in place](art/walk.gif) | ![The walk moving](art/walk-moving.gif) |\n")
    film = [labelled(m, f"frame {i % n + 1}, {step * i:g} px on") for i, m in enumerate(moving[:n + 1])]
    md.append("One cycle frame by frame (the ticks on the ground are 2 pixels apart, the bright ones 10). "
              "A foot on the ground stays near the same tick while it's down:\n")
    md.append(f"![The walk, frame by frame]({save(grid(film, 3), 'walk-film.png')})\n")


def animals_section(page, md):
    md.append("## Animals\n")
    md.append("The animals are sprites too, moved by the room's code. Shown in their rooms, at the game's speed.\n")
    animals = [("Polly, the parrot", "parrot", "tavern", {}, (160, 40, 220, 82), 100, 30),
               ("The crab", "crab", "beach", {}, (126, 96, 176, 132), 100, 30),
               ("The seagull", "seagull", "dock", {}, (280, 74, 320, 106), 150, 24)]
    md.append("| Animal | Sprite | In the room |\n|---|---|---|")
    for name, sprite, room, flags, box, ms, n in animals:
        frames = []
        for i in range(n):
            page.evaluate(f"window.__now={NOW + i * ms}")
            frames.append(big(small(page.evaluate("a=>Art.room(...a)", [room, flags])).crop(box), 4))
        gif(frames, f"animal-{sprite}.gif", ms)
        src = Image.open(ROOT / "art" / "sprites" / f"{sprite}.png").convert("RGBA")
        flat = Image.new("RGBA", src.size, BG + (255,))
        flat.alpha_composite(src)
        md.append(f"| {name} (`{sprite}`) | ![{name} sprite]({save(big(flat.convert('RGB'), 5), f'sprite-{sprite}.png')}) "
                  f"| ![{name} moving](art/animal-{sprite}.gif) |")
    page.evaluate(f"window.__now={NOW}")
    md.append("")


def items_section(page, md):
    md.append("## Items\n")
    md.append("The things Fennimore can carry, as they appear in his pockets. Each icon is a few "
              "rectangles in `js/game/items.js`.\n")
    md.append("| Item | Icon |\n|---|---|")
    for id, name, url in page.evaluate("Art.items()"):
        img = image(url).convert("RGB")
        md.append(f"| {name} (`{id}`) | ![{name}]({save(big(img, 5), f'item-{id}.png')}) |")
    md.append("")


def sources_section(md):
    md.append("## Sprite sources\n")
    md.append("The hand-drawn sources in `art/sprites/`, at five times their size. Edit these, then run "
              "`python tools/sprites.py`.\n")
    tiles = []
    for p in sorted((ROOT / "art" / "sprites").glob("*.png")):
        src = Image.open(p).convert("RGBA")
        flat = Image.new("RGBA", src.size, BG + (255,))
        flat.alpha_composite(src)
        tiles.append(labelled(big(flat.convert("RGB"), 5), p.name))
    md.append(f"![Every sprite source]({save(grid(tiles, 6), 'sprites.png')})\n")
    md.append("The concept art they were drawn from is `art/concept/characters.png`.\n")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    md = ["# The art of Escape from Barnacle Bay\n",
          "Everything the game draws, named: rooms, the objects in them, characters, the walk, animals "
          "and items. Made from the game itself by `python tools/catalogue.py`, so run that again after "
          "changing the art. How the drawing works is in [how-it-works.md](how-it-works.md).\n",
          "- [Rooms](#rooms)\n- [Objects](#objects)\n- [Characters](#characters)\n- [The walk cycle](#the-walk-cycle)\n"
          "- [Animals](#animals)\n- [Items](#items)\n- [Sprite sources](#sprite-sources)\n"]
    with chromium() as browser:
        page = open_game(browser, script=CLOCK, viewport={"width": 960, "height": 800})   # the picture at 3x
        page.add_script_tag(content=SHOT)
        page.add_script_tag(content=ART)
        objects = rooms_section(page, md)
        objects_section(page, md, objects)
        characters_section(page, md)
        walk_section(page, md)
        animals_section(page, md)
        items_section(page, md)
    sources_section(md)
    DOC.write_text("\n".join(md))
    print("wrote", DOC.relative_to(ROOT), "and", len(list(OUT.iterdir())), "pictures in", OUT.relative_to(ROOT))


if __name__ == "__main__":
    main()
