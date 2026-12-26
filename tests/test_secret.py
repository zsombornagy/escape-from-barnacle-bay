"""Part two, in secret/: it can be played to the end, whatever is tried on the way, and every line has its voice."""
import json
import sys

import pytest
from conftest import CLOCK, ROOT
from secret_walkthrough import STEPS

sys.path.insert(0, str(ROOT / "tools"))
PAGE = (ROOT / "secret" / "index.html").as_uri()
PLAYER = (ROOT / "tests" / "secret_player.js").read_text()


@pytest.fixture
def two(browser):
    pg = browser.new_page(viewport={"width": 960, "height": 800})
    pg.errors = []
    pg.on("pageerror", lambda e: pg.errors.append(str(e)))
    pg.add_init_script(CLOCK)
    pg.goto(PAGE)
    pg.evaluate(PLAYER)
    yield pg
    pg.close()
    assert not pg.errors, pg.errors


def play(pg, steps, skip=False):
    """Do the steps in turn. With skip, those that can't be done now are left out: they've been done already."""
    for step in steps:
        done = pg.evaluate("s=>P.step(s)", list(step))
        assert done or skip, f"can't {step} with {pg.evaluate('P.items')}, {pg.evaluate('P.flags')}"


def test_it_can_be_played_to_the_end(two):
    two.evaluate("P.begin()")
    play(two, STEPS)
    assert two.evaluate("P.ended")


@pytest.mark.parametrize("seed", range(1, 13))
def test_nothing_that_is_tried_spoils_it(two, seed):
    """Fumble about between the steps: nothing goes wrong, and the story can still be finished."""
    two.evaluate("s=>P.begin(s)", seed)
    for step in STEPS:
        two.evaluate("n=>P.fumble(n)", 40)
        if two.evaluate("P.ended"):
            return
        two.evaluate("s=>P.step(s).catch(e=>{if(!/no way|no choice/.test(e))throw e;})", list(step))
    for _ in range(4):   # and then straight on, with what's left
        for step in STEPS:
            if not two.evaluate("P.ended"):
                two.evaluate("s=>P.step(s).catch(e=>{if(!/no way|no choice/.test(e))throw e;})", list(step))
    assert two.evaluate("P.ended"), (two.evaluate("P.items"), two.evaluate("P.flags"))


def test_every_line_has_its_voice(two):
    """What is said on the way is in the script the voices were made from, and has a clip."""
    from secret import UNVOICED
    clips = set(two.evaluate("Object.keys(VOICE_CLIPS)"))
    silent = set()
    for seed in (101, 102):
        two.evaluate("s=>P.begin(s)", seed)
        for step in STEPS:
            two.evaluate("n=>P.fumble(n)", 60)
            two.evaluate("s=>P.step(s).catch(()=>{})", list(step))
    for who, text, name in two.evaluate("P.said.map(([w,t])=>[w,t,Voice.lineId(w,t)])"):
        if who not in UNVOICED and name not in clips:
            silent.add((who, text))
    assert not silent
    assert clips == {f.stem for f in (ROOT / "secret/assets/voice").glob("*.mp3")}


REACH = """()=>{const bad=[];start(newState(),false);
  const later=['audit','hardUp','nut','goatFed','tombOpen','kitchenOpen','showdown','spade'],last=['closed','granny','audit','reunited','fish','goatFed','kitchenOpen','tombOpen'];
  for(const set of [[],later,last])for(const id in ROOMS){
    const r=ROOMS[id];state.room=id;state.flags=Object.fromEntries(set.map(f=>[f,true]));if(!r.hotspots.length)continue;
    const all=r.paths?[]:solids();
    for(const h of r.hotspots.filter(visible)){
      const [x,y,w,t]=h.box;let n=0;
      if(!r.paths&&!free(h.stand,all))bad.push(`${id}: he can't stand at ${h.name}`);
      for(let i=0;i<w;i++)for(let j=0;j<t;j++)if(hotspotAt(x+i,y+j)===h)n++;
      if(n<60)bad.push(`${id}: ${h.name} is behind something: ${n} pixels to click`);
    }}
  return bad;}"""


def test_everything_can_be_clicked_and_walked_to(two):
    assert two.evaluate(REACH) == []
