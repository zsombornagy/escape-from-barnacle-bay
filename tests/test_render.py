"""Every room drawn at a frozen moment, compared with the pictures in tests/golden/.
After a deliberate change to the art, run pytest with --update-golden and look at the new pictures."""
import base64
import io
from pathlib import Path

import pytest
from PIL import Image, ImageChops

GOLDEN = Path(__file__).resolve().parent / "golden"
LATE = {"cocoDown": True, "coco": True, "crabGone": True, "bottle": True, "stick": True, "plugged": True,
        "unchained": True, "rod": True, "boot": True, "happy": True, "fed": True, "won": True, "keyGiven": True}
SHOTS = {
    "beach": ("beach", {}, 112, 134, None),
    "beach-late": ("beach", LATE, 160, 130, ["fennimore", "Hole plugged. Chain off. Oars ready. Compass glowing."]),
    "dock": ("dock", {}, 60, 116, ["pruitt", "Dockmaster's office. State your business. Clearly, and in order."]),
    "dock-late": ("dock", LATE, 200, 118, None),
    "tavern": ("tavern", {}, 133, 118, None),
    "tavern-late": ("tavern", LATE, 150, 130, ["hardtack", "...What rhymes with 'humiliated'?"]),
    "shop": ("shop", {}, 30, 120, None),
    "shop-late": ("shop", LATE, 150, 126, None),
    "island": ("island", {}, 110, 83, None),
    "jungle": ("jungle", {}, 18, 124, None),
    "jungle-late": ("jungle", LATE, 140, 126, ["barnaby", "Me feet have never been warmer! What can I do for you, lad?"]),
}
# Different browsers smooth shapes slightly differently; allow a sliver of pixels to differ.
TOLERANCE = 0.002


@pytest.mark.parametrize("name", SHOTS)
def test_room_looks_the_same(game, request, name):
    url = game("(a)=>T.frame(...a)", list(SHOTS[name]))
    picture = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")
    path = GOLDEN / f"{name}.png"
    if request.config.getoption("--update-golden") or not path.exists():
        picture.save(path, optimize=True)
        pytest.skip(f"wrote {path.name}")
    golden = Image.open(path).convert("RGB")
    assert picture.size == golden.size
    diff = ImageChops.difference(picture, golden).convert("L").point(lambda v: 255 if v > 24 else 0)
    changed = sum(diff.histogram()[255:]) / (picture.width * picture.height)
    if changed > TOLERANCE:
        picture.save(GOLDEN.parent / f"failed-{name}.png")
        pytest.fail(f"{name}: {changed:.2%} of pixels changed; see tests/failed-{name}.png")


def test_the_lamps_leave_the_hero_his_own_colours(game):
    """The lights are behind him: his hat and apron are the same by the dock's lantern as away from it."""
    game("()=>T.newGame()")
    shades = game("""()=>{
      state.room='dock';speech=null;hero.walking=false;hero.face=1;
      const at=x=>{Object.assign(hero,{x,y:112,tx:x,ty:112});fade=0;drawRoom(room(),1000);
        const seen=[];for(const dy of [52,48,30,25,20,15])seen.push([...Screen.ctx.getImageData(x+(dy>40?-3:2),112-dy,1,1).data].join());return seen;};
      return [at(170),at(116),at(90),at(259)];}""")
    assert all(s == shades[0] for s in shades), shades


@pytest.mark.parametrize("room,spots", [("dock", [(116, 112), (259, 110), (245, 114)]), ("jungle", [(225, 124), (236, 122), (232, 120)])])
def test_no_light_falls_on_him_even_where_he_is_the_colour_of_the_ground(game, room, spots):
    """By the hut his trousers are the brown of the path: none of his pixels may be lit all the same."""
    game("()=>T.newGame()")
    lit = game("""([id,spots])=>{state.room=id;speech=null;hero.walking=false;hero.face=1;const seen=[];
      for(const [x,y] of spots){
        const shot=on=>{Object.assign(hero,{x,y,tx:x,ty:y});fade=0;const l=Screen.light;if(!on)Screen.light=()=>{};drawRoom(room(),2000);Screen.light=l;return Screen.ctx.getImageData(0,0,W,H).data;};
        const a=shot(false),b=shot(true),ink=document.createElement('canvas');ink.width=W;ink.height=H;
        ink.getContext('2d').drawImage(spriteCanvas('fennimore'),x-9,y-59);const m=ink.getContext('2d').getImageData(0,0,W,H).data;
        let n=0;for(let i=0;i<a.length;i+=4)if(m[i+3]&&(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2]))n++;seen.push(n);}
      return seen;}""", [room, spots])
    assert lit == [0] * len(spots)
