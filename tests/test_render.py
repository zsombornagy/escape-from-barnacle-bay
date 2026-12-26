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
    "sea": ("sea", {}, -60, 120, ["sailor", "Fennimore? We thought you were in the galley!"]),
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


@pytest.mark.parametrize("face", [1, -1])
@pytest.mark.parametrize("room,x,y", [("beach", 200, 130), ("dock", 116, 112), ("jungle", 236, 122)])
def test_the_hero_is_drawn_whole_and_facing_his_way(game, room, x, y, face):
    """Painted one colour, every pixel of him shows where it should, mirrored when he faces left,
    and nothing else of the room is moved about."""
    game("()=>T.newGame()")
    wrong = game("""([id,x,y,face])=>{state.room=id;speech=null;Object.assign(hero,{x,y,tx:x,ty:y,walking:false,face});fade=0;
      const c=spriteCanvas('fennimore'),keep=document.createElement('canvas');keep.width=c.width;keep.height=c.height;keep.getContext('2d').drawImage(c,0,0);
      const g=c.getContext('2d');g.globalCompositeOperation='source-in';g.fillStyle='#ff00ff';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';
      const show=Screen.present,grade=Screen.grade,light=Screen.light;let shot;
      Screen.light=()=>{};Screen.grade=()=>{};Screen.present=()=>{shot=Screen.ctx.getImageData(0,0,W,H).data;};
      hero.hidden=true;drawRoom(room(),2000);const without=shot;hero.hidden=false;drawRoom(room(),2000);
      Screen.present=show;Screen.grade=grade;Screen.light=light;g.clearRect(0,0,c.width,c.height);g.drawImage(keep,0,0);
      const ink=document.createElement('canvas');ink.width=W;ink.height=H;const k=ink.getContext('2d');
      if(face<0){k.translate(2*(x-9)+c.width,0);k.scale(-1,1);}k.drawImage(keep,x-9,y-c.height);const m=k.getImageData(0,0,W,H).data;
      let hidden=0,stray=0;
      for(let i=0;i<m.length;i+=4){const pink=shot[i]===255&&shot[i+1]===0&&shot[i+2]===255;
        if(m[i+3]&&!pink&&y-(i/4/W|0)>6)hidden++;   // his feet may be behind something low
        if(!m[i+3]&&(shot[i]!==without[i]||shot[i+1]!==without[i+1]||shot[i+2]!==without[i+2]))stray++;}
      return [hidden,stray];}""", [room, x, y, face])
    assert wrong[0] < 10 and wrong[1] < 60, wrong   # his shadow is the stray pixels he may add


def test_his_trousers_reach_up_to_his_jacket_in_every_pose():
    """Standing up with an arm out, he once had sand showing between his jacket and his knees."""
    from PIL import Image
    trousers = {(0x60, 0x30, 0x16, 255), (0x7a, 0x40, 0x1c, 255)}
    art = Path(__file__).resolve().parent.parent / "art" / "sprites" / "fennimore-poses.png"
    picture = Image.open(art).convert("RGBA")
    for pose in range(3):   # half, reach and up; in the others he bends or kneels
        for y in range(39, 47):
            row = [picture.getpixel((pose * 43 + x, y)) for x in range(43)]
            assert next(c for c in row if c[3]) in trousers, (pose, y)


def test_the_tow_rope_trails_after_the_boat(game):
    """As it slides into the water, the rope stays tied to the bow and drags behind it, never stretching."""
    game("()=>T.newGame()")
    ropes = game("""()=>{
      state.room='beach';Object.assign(flags(),{plugged:true,unchained:true});voyage='afloat';
      const paint=line,seen=[];
      for(const k of [0.02,0.4,0.7,1]){
        const parts=[];line=(...a)=>{if(a[4]==='#64492c')parts.push(a.slice(0,4));paint(...a);};
        motions={'boat slides':{start:performance.now()-1000*k,ms:1000}};drawRoom(room(),100000);line=paint;seen.push(parts);
      }
      motions={};voyage='ashore';return seen;}""")
    lengths = [((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5 for x0, y0, x1, y1 in ropes[0]]
    for parts in ropes:
        assert len(parts) == 3, "three lengths of rope"
        for i, (x0, y0, x1, y1) in enumerate(parts):
            assert ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5 <= lengths[i] + 0.1, "stretched"
    assert ropes[0][0][:2] == pytest.approx((102, 104), abs=0.5) and ropes[-1][0][:2] == pytest.approx((94, 79)), "tied to the bow"
    assert ropes[-1][-1][3] > 90, "and trails behind by the end"


def test_the_cork_is_in_the_dinghy_only_once_he_has_put_it_there(game):
    """The hole is a puzzle: it has to be seen until then."""
    game("()=>T.newGame()")
    at = """plugged=>{state.room='beach';flags().plugged=plugged;fade=0;drawRoom(room(),1000);
        return Math.max(...Screen.ctx.getImageData(59,112,1,1).data.slice(0,3));}"""
    assert game(at, False) < 60 and game(at, True) > 120
