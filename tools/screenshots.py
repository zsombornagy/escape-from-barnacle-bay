"""Make the pictures and charts in docs/how-it-works.md from the game itself.

Usage: python tools/screenshots.py      (needs Playwright and Pillow; set CHROMIUM to use your own browser)

Writes docs/images/*.png (the moving picture is made by tools/trailer.py), and rewrites the charts between the <!-- chart:NAME --> markers in the doc.
"""
import base64
import io
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
from browser import chromium, open_game  # noqa: E402
from voicelib.lines import ROOT, line_id  # noqa: E402

OUT = ROOT / "docs" / "images"
DOC = ROOT / "docs" / "how-it-works.md"
NOW = 123456  # every picture is drawn at this moment, so they come out the same each time
CLOCK = f"window.__now={NOW};performance.now=()=>window.__now;window.requestAnimationFrame=cb=>1;"

# The pictures of the rooms in the README: where he stands, which way he faces, and who says what.
SCENES = [("beach", 218, 136, 1, "fennimore", "That coconut is just hanging there. Smugly."),
          ("dock", 226, 114, 1, "pruitt", "Dockmaster's office. State your business. Clearly, and in order."),
          ("tavern", 236, 116, 1, "molly", "Evening, love. You look like something the tide dragged in."),
          ("shop", 192, 118, 1, "quibble", "A customer! Welcome to Quibble's Curios. Everything's for sale, except what isn't."),
          ("jungle", 128, 124, 1, "barnaby", "Who's there?! Can't you read the sign? Go away! I'm in mourning!"),
          ("island", 118, 84, 1, None, None)]

# Draws in the page, one step of the frame at a time (see drawRoom in js/engine/game.js).
SHOT = r"""
window.Shot={
  setup(room,flags,x,y){
    state=newState();state.room=room;Object.assign(state.flags,flags||{});
    Object.assign(hero,{x,y,tx:x,ty:y,walking:false,face:1,hidden:false});fade=0;speech=null;
  },
  // upto: 'shapes' (drawn, before the palette), 'palette', 'lights', or 'final' (graded)
  scene(room,flags,x,y,upto){
    this.setup(room,flags,x,y);const r=ROOMS[room];
    ctx.clearRect(0,0,W,H);r.draw(window.__now);
    drawHero();paintLayers();
    if(upto==='shapes')return Screen.ctx.canvas.toDataURL();
    if(upto!=='palette')r.atmosphere(window.__now);
    cv.width=W*3;cv.height=H*3;view.scale=view.text=3;   // whatever the window's
    Screen.grade(upto==='final'?r.mood:null);Screen.present(0);
    return cv.toDataURL();
  },
  cast(ids){
    this.setup('beach',{},0,0);ctx.clearRect(0,0,W,H);ctx.fillStyle='#36323e';ctx.fillRect(0,0,W,H);
    ids.forEach((id,i)=>drawPerson(id,22+i*44,110,{face:1}));
    Screen.grade(null);cv.width=W*3;cv.height=H*3;view.scale=view.text=3;Screen.present(0);return cv.toDataURL();
  },
  icons(){return Object.keys(ITEMS).map(id=>[ITEMS[id].name,icon(id).toDataURL()]);},
};
"""


def image(url):
    return Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")


def bigger(img, k=3):
    return img.resize((img.width * k, img.height * k), Image.NEAREST)


def save(img, name):
    img.save(OUT / name, optimize=True)
    print("wrote", (OUT / name).relative_to(ROOT))


def strip(images, gap=8, background=(24, 20, 31)):
    w = sum(i.width for i in images) + gap * (len(images) - 1)
    out = Image.new("RGB", (w, max(i.height for i in images)), background)
    x = 0
    for i in images:
        out.paste(i, (x, 0))
        x += i.width + gap
    return out


def grid(images, columns, gap=8, background=(24, 20, 31)):
    rows = [images[i:i + columns] for i in range(0, len(images), columns)]
    lines = [strip(r, gap, background) for r in rows]
    out = Image.new("RGB", (max(l.width for l in lines), sum(l.height for l in lines) + gap * (len(lines) - 1)), background)
    y = 0
    for l in lines:
        out.paste(l, (0, y))
        y += l.height + gap
    return out


def step_closeup(before, after, w=240, h=135, zoom=2):
    """Before and after, side by side, for the w x h part of a 960 x 450 frame where the most
    pixels change, shown zoom times larger."""
    changed = ImageChops.difference(before, after).convert("L").point(lambda v: 255 if v > 2 else 0)
    cells = changed.resize((changed.width // 15, changed.height // 15), Image.BOX)  # how much changes per 15 px cell
    cw, ch = w // 15, h // 15
    _, i, j = max((sum(cells.getpixel((i + u, j + v)) for u in range(cw) for v in range(ch)), i, j)
                  for i in range(cells.width - cw + 1) for j in range(cells.height - ch + 1))
    box = (i * 15, j * 15, i * 15 + w, j * 15 + h)
    return strip([img.crop(box).resize((w * zoom, h * zoom), Image.NEAREST) for img in (before, after)], 10)


def split(before, after):
    """The left half of before beside the right half of after, with a thin line between them."""
    out = before.copy()
    half = before.width // 2
    out.paste(after.crop((half, 0, after.width, after.height)), (half, 0))
    ImageDraw.Draw(out).line([(half, 0), (half, out.height)], fill=(255, 255, 255), width=2)
    return out


def palette_chart(page):
    """The palette's ramps, as the scenes paint with them."""
    ramps = page.evaluate("Screen.ramps")
    sw = 24
    img = Image.new("RGB", (max(len(r) for r in ramps) * sw, len(ramps) * sw), (24, 20, 31))
    d = ImageDraw.Draw(img)
    for y, ramp in enumerate(ramps):
        for x, c in enumerate(ramp):
            d.rectangle([x * sw, y * sw, x * sw + sw - 1, y * sw + sw - 1], fill=tuple(c))
    save(img, "palette.png")


def grades_chart(page):
    """Each room's grade, shown on the grey ramp, where a tint is easiest to see: the greys as
    painted, then as the room shows them, and the hues the room's shadows and highlights lean to."""
    rooms = page.evaluate("Object.keys(ROOMS)")
    grey = page.evaluate("Screen.ramps[0]")
    sw, gap, label, chip = 32, 6, 70, 56
    rows = [("painted", grey, None)] + [(r, page.evaluate("r=>Screen.graded(ROOMS[r].mood).slice(0,%d)" % len(grey), r),
                                         page.evaluate("r=>ROOMS[r].mood", r)) for r in rooms]
    width = label + len(grey) * sw + 2 * (gap * 2 + chip)
    img = Image.new("RGB", (width, 20 + len(rows) * (sw + gap)), (24, 20, 31))
    d = ImageDraw.Draw(img)
    x_chips = label + len(grey) * sw + gap * 2
    d.text((x_chips, 4), "shadows", fill=(200, 200, 210))
    d.text((x_chips + chip + gap * 2, 4), "highlights", fill=(200, 200, 210))
    for k, (name, colours, mood) in enumerate(rows):
        y = 20 + k * (sw + gap)
        d.text((4, y + sw // 2 - 6), name, fill=(220, 220, 230))
        for x, c in enumerate(colours):
            d.rectangle([label + x * sw, y, label + x * sw + sw - 1, y + sw - 1], fill=tuple(c))
        if mood:
            for n, key in enumerate(("shadow", "light")):
                cx = x_chips + n * (chip + gap * 2)
                d.rectangle([cx, y, cx + chip - 1, y + sw - 1], fill=tuple(mood[key]))
    save(img, "grades.png")


def shot(page, selector, name):
    """Screenshot selector at the same moment of the game's clock every time, so the waves, fireflies
    and idle poses don't make the picture differ on every run; then let the clock run on."""
    page.evaluate(f"""window.__real=window.__real||[performance.now.bind(performance),requestAnimationFrame.bind(window)];
                     performance.now=()=>{NOW};requestAnimationFrame=cb=>window.__real[1](()=>cb({NOW}))""")
    page.wait_for_timeout(150)   # a few frames, drawn at that moment
    page.locator(selector).first.screenshot(path=str(OUT / name))
    page.evaluate("[performance.now,requestAnimationFrame]=window.__real")
    print(f"wrote docs/images/{name}")


def interface_shots(browser):
    page = open_game(browser, viewport={"width": 960, "height": 626})   # the picture at 3x, and nothing above it
    page.wait_for_timeout(300)
    shot(page, ".panel", "title.png")
    page.click("text=New Game")
    page.wait_for_function("()=>{skipSpeech();return !busy&&!speech;}", polling=50)
    page.evaluate("['stick','bottle','rod','coin'].forEach(i=>take(i));flags().rod=true;goTo('dock')")  # as if picked up
    page.wait_for_function("()=>{skipSpeech();return !busy&&!speech&&fade===0;}", polling=50)
    box = page.locator("#c").bounding_box()
    page.click("text=Use")
    page.click("#inv .item >> text=fishing rod")
    page.mouse.move(box["x"] + 150 / 320 * box["width"], box["y"] + 140 / 150 * box["height"])
    page.wait_for_timeout(200)
    shot(page, "#wrap", "interface.png")
    page.keyboard.press("Escape")
    page.evaluate("resetVerb();const h=room().hotspots.find(h=>h.person==='pruitt');Object.assign(hero,{x:h.stand[0],y:h.stand[1],tx:h.stand[0],ty:h.stand[1],face:1});runScript(()=>perform('talk',h));0")
    page.wait_for_selector("#dialog .opt")
    shot(page, "#wrap", "conversation.png")
    page.evaluate("stopChoosing()")
    for room, x, y, face, who, line in SCENES:
        page.evaluate("""([room,x,y,face,who,t])=>{
          start(newState(),false);state.room=room;fade=0;busy=true;Object.assign(hero,{x,y,tx:x,ty:y,face});
          speech=who&&{who,t,start:0,until:Infinity,res(){}};}""", [room, x, y, face, who, line])
        shot(page, "#c", f"room-{room}.png")
    page.close()


def chart(name, body):
    """Replace the chart between <!-- chart:name --> and <!-- /chart:name --> in the doc."""
    if not DOC.exists():
        return
    text = DOC.read_text()
    new = f"<!-- chart:{name} -->\n```mermaid\n{body}\n```\n<!-- /chart:{name} -->"
    text, n = re.subn(rf"<!-- chart:{name} -->.*?<!-- /chart:{name} -->", lambda _: new, text, flags=re.S)
    if n:
        DOC.write_text(text)
        print("chart", name)


def bars(title, labels, values, axis):
    return ("xychart-beta\n" f'  title "{title}"\n' f"  x-axis [{', '.join(json.dumps(l) for l in labels)}]\n"
            f'  y-axis "{axis}"\n' f"  bar [{', '.join(str(v) for v in values)}]")


def charts():
    # how much code each part of the game is
    parts = {"engine": "js/engine", "graphics": "js/gfx", "audio": "js/audio", "rooms": "js/game/rooms",
             "cast": "js/game/cast", "other game": "js/game"}
    sizes = {}
    for label, folder in parts.items():
        files = [p for p in (ROOT / folder).rglob("*.js") if p.name not in ("voice-manifest.js", "voice-mouths.js", "sfx-data.js")]
        if label == "other game":
            files = [p for p in files if p.parent == ROOT / folder]
        sizes[label] = round(sum(p.stat().st_size for p in files) / 1024)
    chart("code", bars("Code by part (KB)", list(sizes), list(sizes.values()), "KB"))
    # the voice-over, per speaker (needs the script from tools/voice.py lines)
    script = ROOT / "voice-work" / "lines.json"
    manifest = json.loads(re.search(r"=(\{.*\});", (ROOT / "js/audio/voice-manifest.js").read_text()).group(1))
    if script.exists():
        seconds, count = {}, {}
        for who, text in json.loads(script.read_text()):
            s = manifest.get(line_id(who, text))
            if s:
                seconds[who] = seconds.get(who, 0) + s
                count[who] = count.get(who, 0) + 1
        order = sorted(seconds, key=seconds.get, reverse=True)
        chart("voice", bars("Voice-over per speaker (minutes)", order, [round(seconds[w] / 60, 1) for w in order], "minutes"))
        chart("lines", bars("Lines per speaker", order, [count[w] for w in order], "lines"))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with chromium() as browser:
        page = open_game(browser, script=CLOCK, viewport={"width": 960, "height": 800})   # the picture at 3x
        page.add_script_tag(content=SHOT)
        # each step of a frame, close up where it changes the picture most
        for name, room, (x, y), before, after in [("palette", "beach", (112, 134), "shapes", "palette"),
                                                  ("light", "tavern", (150, 130), "palette", "lights"),
                                                  ("grade", "dock", (180, 116), "lights", "final")]:
            a, b = (image(page.evaluate("a=>Shot.scene(...a)", [room, {}, x, y, s])) for s in (before, after))
            if name == "grade":  # too subtle for a close-up: show the whole room, half and half
                save(split(a, b), "grade-split.png")
            else:
                save(step_closeup(bigger(a) if before == "shapes" else a, b), f"step-{name}.png")
        # the people you talk to; the seagull only screams, and the picture fits seven
        ids = page.evaluate("Object.keys(CAST).filter(id=>SPRITES[id]&&id!=='seagull')")
        cast = image(page.evaluate("ids=>Shot.cast(ids)", ids)).crop((0, 30 * 3, (len(ids) * 44 + 4) * 3, 118 * 3))
        save(cast, "cast.png")
        icons = [bigger(image(u).convert("RGBA").convert("RGB"), 5) for _, u in page.evaluate("Shot.icons()")]
        save(strip(icons, 6, (54, 50, 62)), "items.png")
        palette_chart(page)
        grades_chart(page)
        page.close()
        interface_shots(browser)
    charts()


if __name__ == "__main__":
    main()
