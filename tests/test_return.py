"""Part three, in return/: it can be played to the end, whatever is tried on the way, and its chapters
leave behind what they should."""
import sys

import pytest
from conftest import ROOT
from return_walkthrough import STEPS
from sequel import REACH, TINY, fumble_through, open_sequel, play, silent_lines

sys.path.insert(0, str(ROOT / "tools"))


@pytest.fixture
def three(browser):
    pg = open_sequel(browser, "return")
    yield pg
    pg.close()
    assert not pg.errors, pg.errors


def test_it_can_be_played_to_the_end(three):
    three.evaluate("P.begin()")
    play(three, STEPS)
    assert three.evaluate("P.ended")


@pytest.mark.parametrize("seed", range(1, 13))
def test_nothing_that_is_tried_spoils_it(three, seed):
    fumble_through(three, STEPS, seed)


def test_every_line_has_its_voice(three):
    from secret import UNVOICED
    assert not silent_lines(three, STEPS, "return", UNVOICED)


def test_everything_can_be_clicked_and_walked_to(three):
    one = ["gooseFed", "towerKey", "towerOpen", "odoWet", "umbrella", "anchor", "bucket", "ovenAnchor", "hatGiven", "crumbs", "owls", "weight", "cog"]
    two = ["dreamt", "cupT", "kettleT", "spoonT", "clothT", "sockT", "clothFlag", "crookT", "sun", "warm", "fed", "handOpen", "lanternT", "shroom"]
    assert three.evaluate(REACH, [["gooseFed", "odoWet", "sun"], one + ["fed"], one + ["noon"] + two,
        ["pumpkinOn", "dogHelps", "crabDown", "tubFull", "turnipOut", "tapOpen"], ["pumpkinOn", "dogHelps", "crabDown", "tubFull", "turnipOut", "tapOpen", "ringOn", "glassesT", "moleSpecs", "moleReads", "sisters", "boatFree", "trowelT", "canT", "boneDug"],
        ["showing", "drumOn", "shellT", "buttonT"], ["showDone", "drumOn"],
        ["bowSeen", "pickFree", "sheetT"], ["bowSeen", "pickT", "sailOn", "saltT", "kettleT5"]]) == []


def test_nothing_is_too_small_to_find(three):
    """At every step of the story, everything there is a big enough target."""
    three.evaluate("P.begin()")
    bad = set(three.evaluate(TINY))
    for step in STEPS[:-1]:
        play(three, [step])
        bad |= set(three.evaluate(TINY))
    assert not bad


def test_every_room_can_be_drawn(three):
    """The title, and then a frame of each room, with him in it."""
    three.evaluate("()=>{window.__now=1000;__frame(1000);P.begin();}")
    three.evaluate("()=>{for(const id in ROOMS)for(const t of [2000,9000]){state.room=id;hero.hidden=false;window.__now=t;__frame(t);}}")


def test_no_room_belongs_to_two_chapters(three):
    """The doors of one chapter never lead to the rooms of another: there's no way back, and none ahead."""
    assert three.evaluate("""()=>{const reach=c=>{const got=new Set([c.room]),todo=[c.room];
        while(todo.length)for(const h of ROOMS[todo.pop()].hotspots)if(h.exit&&!got.has(h.exit)){got.add(h.exit);todo.push(h.exit);}return [...got];};
      const all=CHAPTERS.flatMap(reach);return all.filter((r,i)=>all.indexOf(r)!==i);}""") == []


def test_leaving_a_chapter_empties_the_pockets(three):
    """Only what the chapter says is kept comes along."""
    three.evaluate("P.begin()")
    got = three.evaluate("""async()=>{const all=[];
      for(let i=0;i<CHAPTERS.length-1;i++){state.items=Object.keys(ITEMS);await runScript(nextChapter);all.push([[...state.items].sort(),[...CHAPTERS[i].keeps||[]].sort()]);}
      return all;}""")
    assert all(has == keeps for has, keeps in got)


def test_an_opening_that_was_cut_short_is_shown_again(three):
    """The page may be closed at the end of a chapter: the next one then opens from its beginning."""
    three.evaluate("P.begin()")
    first, again, after = three.evaluate("""async()=>{
      let shown=0;const was=CHAPTERS[1].opening;CHAPTERS[1].opening=async()=>{shown++;};
      state.items=[];await runScript(nextChapter);const first=shown,saved=JSON.parse(JSON.stringify(state));
      start(JSON.parse(JSON.stringify(saved)),false);await scripts;const after=shown;
      saved.flags.opened=0;start(saved,false);await scripts;const again=shown;CHAPTERS[1].opening=was;return [first,again,after];}""")
    assert (first, after, again) == (1, 1, 2)


def test_each_game_has_a_save_of_its_own(browser):
    keys = []
    for folder in ("secret", "return"):
        pg = open_sequel(browser, folder)
        keys.append(pg.evaluate("GAME.saveKey"))
        pg.close()
    assert len({*keys, "barnacle_bay_save_v1"}) == 3
