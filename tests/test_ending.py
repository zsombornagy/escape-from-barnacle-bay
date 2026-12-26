"""The ending (js/game/ending.js): he gets away, everybody has a last word, and the music comes to an end."""
import json

import pytest

READY = "()=>{const b=document.querySelectorAll('#momentList button');b[b.length-2].click();return scripts;}"
LAST = "()=>{document.querySelector('#momentList button:last-child').click();return scripts;}"


def test_everybody_has_a_last_word(game):
    game("()=>{window.seen=[];const say=speak;speak=(who,t)=>{seen.push([state.room,who]);return say(who,t);};}")
    game(LAST)
    order = []
    for pair in game("seen"):
        if not order or order[-1] != pair:
            order.append(pair)
    assert order == [["beach", "fennimore"], ["tavern", "hardtack"], ["tavern", "molly"], ["shop", "quibble"], ["jungle", "barnaby"], ["dock", "pruitt"],
                     ["dock", "seagull"], ["sea", "fennimore"], ["sea", "sailor"], ["sea", "fennimore"], ["sea", "sailor"],
                     ["sea", "fennimore"], ["sea", "sailor"], ["sea", "fennimore"], ["beach", "fennimore"], ["beach", "hardtack"], ["beach", "fennimore"]]
    assert game("ended") is True


@pytest.mark.parametrize("width,height", [(960, 800), (1600, 900), (1900, 700), (700, 700)])
def test_the_card_at_the_end_stays_in_the_sky_over_the_supper(live, width, height):
    live.set_viewport_size({"width": width, "height": height})
    live.evaluate("()=>{start(newState(),false);voyage='home';finish();}")
    live.wait_for_timeout(400)
    left, right, top, bottom = live.evaluate("""()=>{const r=cv.getBoundingClientRect(),p=document.querySelector('#end .panel').getBoundingClientRect();
        return [(p.left-r.left)/r.width,(p.right-r.left)/r.width,(p.top-r.top)/r.height,(p.bottom-r.top)/r.height];}""")
    assert 0 <= left < right <= 0.56 and 0 <= top < bottom <= 0.47


@pytest.mark.fast
def test_it_plays_through_and_the_next_game_starts_afresh(live):
    live.evaluate(READY)
    live.wait_for_function("canAct()")
    live.evaluate("""()=>{jumped=false;save();window.kept=localStorage.getItem(GAME.saveKey);window.tunes=[];window.ways=[];window.changed=false;
        runScript(()=>tryLaunch());
        window.watch=setInterval(()=>{if(speech)skipSpeech();
          if(tunes.at(-1)!==GAME.music())tunes.push(GAME.music());if(ways.at(-1)!==voyage)ways.push(voyage);
          if(!ended&&localStorage.getItem(GAME.saveKey)!==kept)changed=true;},20);0}""")
    live.wait_for_function("ended&&!busy", timeout=60000)
    assert live.evaluate("tunes") == ["beach", "leaving", "fog", "hush", "leaving", "hush", "finale"]
    assert live.evaluate("ways") == ["ashore", "afloat", "rowing", "gone", "in the fog", "at the ship", "turning back", "home"]
    assert live.evaluate("changed") is False, "leaving in the middle of it, he'd find the boat ready on the beach"
    assert live.evaluate("localStorage.getItem(GAME.saveKey)") is None
    assert live.is_visible("#end") and live.evaluate("Object.keys(motions)") == []
    assert not live.locator(".verb").first.is_visible()
    live.evaluate("clearInterval(watch)")
    live.click("#again")
    live.wait_for_function("!ended")
    assert live.evaluate("[state.room,voyage,GAME.music(),hero.hidden,crabBack,alongside]") == ["beach", "ashore", "beach", False, False, False]
    live.wait_for_function("speech")   # and it starts as ever
    assert json.loads(live.evaluate("JSON.stringify(state.items)")) == []


def test_he_hops_in_behind_the_near_side_of_the_boat(live):
    """He starts in front of the hull and lands behind it, and is over it as he changes sides."""
    live.evaluate(LAST.replace("return scripts;", ""))   # not waiting for the end of it
    live.wait_for_function("voyage==='afloat'&&during('hop')!==null", timeout=30000)
    y0, dy, height = live.evaluate("[hero.hop.y,hero.hop.dy,hero.hop.height]")
    boat = 95   # the layer it's drawn in
    assert y0 > boat > y0 + dy
    p = (boat - y0) / dy
    assert boat - 4 * height * p * (1 - p) < 78, "his feet are over the gunwale"


def test_the_crabs_claw_stays_on_as_it_waves(game):
    """Every row between the claw and the arm has something of it, however high the claw is."""
    gaps = game("""()=>{const main=ctx,c=newCanvas(60,40),out=[];ctx=c.getContext('2d');
        for(const dx of [-2,-1,0,1,2])for(const up of [0,1,2,3,4]){ctx.clearRect(0,0,60,40);paintCrab(30,30,{left:[dx,up]});
          for(let y=18-up;y<24;y++)if(!ctx.getImageData(18,y,10,1).data.some((v,i)=>i%4===3&&v>200))out.push([dx,up,y]);}
        ctx=main;return out;}""")
    assert gaps == []


def test_the_finale_is_played_once_and_stops(live):
    live.click("text=New Game")
    live.wait_for_function("Sound.debug.context&&Sound.debug.context.state==='running'", timeout=10000)
    notes = live.evaluate("""()=>{SONGS.finale.step=0.02;window.played=0;const bass=Synth.INSTRUMENTS.bass;
        Synth.INSTRUMENTS.bass=(...a)=>{if(tune==='finale')played++;return bass(...a);};tune='finale';
        return Synth.parse(SONGS.finale.voices[0].notes).filter(Boolean).length;}""")
    live.wait_for_function("n=>played>=n", arg=notes, timeout=10000)
    live.wait_for_timeout(1500)   # it would have come round again by now
    assert live.evaluate("played") == notes
