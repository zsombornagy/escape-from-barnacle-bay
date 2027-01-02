"""The island from above: walking along the paths between the three places."""
import pytest

PLACES = {"the beach": "beach", "the docks": "dock", "the jungle": "jungle"}


def test_every_way_out_of_doors_leads_to_the_map(game):
    for room, ways in (("beach", ["jungle path", "path to the docks"]), ("dock", ["path to the beach"]), ("jungle", ["path to the beach"])):
        for way in ways:
            game(f"goTo('{room}')")
            game.go(way)
            assert game.state["room"] == "island"


def test_he_keeps_to_the_paths(game):
    """From anywhere to anywhere, each step of the way lies on a path, and it takes the short way."""
    off = game("""()=>{const paths=ROOMS.island.paths,bad=[];
      const ends=[...ROOMS.island.hotspots.map(h=>h.stand),[10,10],[310,140],[160,120],[134,76],[100,82],[200,64]];
      for(const a of ends)for(const b of ends){
        const way=routeAlong(paths,a,b);let length=0;
        way.forEach((p,i)=>{if(i){const q=way[i-1];length+=far(p,q);for(let t=0;t<=1;t+=0.1){const m=[q[0]+(p[0]-q[0])*t,q[1]+(p[1]-q[1])*t];if(far(ontoPath(paths,m).at,m)>0.01)bad.push([a,b,m]);}}});
        if(far(way[0],ontoPath(paths,a).at)>0.01||far(way.at(-1),ontoPath(paths,b).at)>0.01||length>260)bad.push([a,b,length]);
      }
      return bad;}""")
    assert off == []


def test_he_comes_in_from_where_he_came(game):
    arrive = lambda: game("[state.room,Math.round(hero.x),Math.round(hero.y)]")
    game.go("path to the docks", "the docks")
    assert arrive() == ["dock", 14, 116]
    game.go("path to the beach", "the beach")
    assert arrive()[1] > 290   # by the sign to the docks
    game("Object.assign(hero,{x:204,y:118})")
    game.go("jungle path", "the beach")   # thought better of it
    assert arrive() == ["beach", 204, 118]


@pytest.mark.fast
@pytest.mark.parametrize("start", PLACES)
def test_walking_there(live, start):
    """Played with the mouse: a click on a place walks there and goes in; one on the sea only walks."""
    box = live.locator("#c").bounding_box()
    click = lambda x, y: live.mouse.click(box["x"] + x / 320 * box["width"], box["y"] + y / 150 * box["height"])
    for name, room in PLACES.items():
        live.evaluate("([room])=>{start(newState(),false);state.room=room;goTo('island');}", [PLACES[start]])
        live.mouse.move(0, 0)
        click(140, 140)
        live.wait_for_function("hero.walking")
        live.wait_for_function("!hero.walking&&!busy", timeout=8000)
        assert live.evaluate("state.room") == "island"
        x, y, w, h = live.evaluate("n=>room().hotspots.find(h=>h.name===n).box", name)
        click(x + w / 2, y + h / 2)
        live.wait_for_function("r=>state.room===r&&!busy", arg=room, timeout=10000)


def test_on_the_map_there_are_no_verbs_no_pockets_and_no_names(live):
    """Where the docks' name used to be written, there is none."""
    live.evaluate("start(newState(),false);take('stick');goTo('island')")
    live.wait_for_function("document.documentElement.classList.contains('map')")
    assert not live.is_visible(".verb >> text=Push")
    assert not live.is_visible(".item")
    live.keyboard.press("KeyD")   # Push, elsewhere
    assert live.evaluate("verb") == "walk"
    live.evaluate("speech=null;fade=0;Screen.out.clearRect(0,0,cv.width,cv.height);frame(performance.now())")
    names = live.evaluate("""()=>{const b=[236,44],r=cv.width/W,d=Screen.out.getImageData(b[0]*r-20,b[1]*r,40,6*view.text).data;
      let white=0;for(let i=0;i<d.length;i+=4)if(d[i]>220&&d[i+1]>220&&d[i+2]>220)white++;return white;}""")
    assert names == 0
    live.evaluate("goTo('dock')")
    live.wait_for_function("!document.documentElement.classList.contains('map')")
    assert live.is_visible(".verb >> text=Push")
    assert live.is_visible(".item")


@pytest.mark.parametrize("room,x", [("beach", 319), ("dock", 0), ("jungle", 0)])
def test_the_whole_side_of_a_scene_leads_to_the_map(game, room, x):
    """From the top to the bottom, not only where the path is."""
    ways = game("""([r,x])=>{state.room=r;Object.keys(state.flags).forEach(f=>state.flags[f]=false);
        return [...Array(H).keys()].map(y=>hotspotAt(x,y)?.exit);}""", [room, x])
    assert set(ways) == {"island"}
