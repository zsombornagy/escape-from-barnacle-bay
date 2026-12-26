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
    assert order == [["beach", "fennimore"], ["tavern", "hardtack"], ["tavern", "molly"], ["jungle", "barnaby"], ["dock", "pruitt"],
                     ["dock", "seagull"], ["sea", "fennimore"], ["sea", "sailor"], ["sea", "fennimore"], ["sea", "sailor"],
                     ["sea", "fennimore"], ["sea", "sailor"], ["sea", "fennimore"]]
    assert game("ended") is True


@pytest.mark.parametrize("width,height", [(960, 800), (1600, 900), (1900, 700), (700, 700)])
def test_the_card_at_the_end_leaves_the_ship_in_view(live, width, height):
    live.set_viewport_size({"width": width, "height": height})
    live.evaluate("()=>{start(newState(),false);state.room='sea';finish();}")
    live.wait_for_timeout(400)
    left, right, top, bottom = live.evaluate("""()=>{const r=cv.getBoundingClientRect(),p=document.querySelector('#end .panel').getBoundingClientRect();
        return [(p.left-r.left)/r.width,(p.right-r.left)/r.width,(p.top-r.top)/r.height,(p.bottom-r.top)/r.height];}""")
    assert 0 <= left < right <= 0.44 and 0 <= top < bottom <= 1


@pytest.mark.fast
def test_it_plays_through_and_the_next_game_starts_afresh(live):
    live.evaluate(READY)
    live.wait_for_function("canAct()")
    live.evaluate("""()=>{jumped=false;save();window.kept=localStorage.getItem(GAME.saveKey);window.tunes=[];window.ways=[];window.changed=false;
        runScript(()=>tryLaunch());
        window.watch=setInterval(()=>{if(speech)skipSpeech();
          if(tunes.at(-1)!==GAME.music())tunes.push(GAME.music());if(ways.at(-1)!==voyage)ways.push(voyage);
          if(!ended&&localStorage.getItem(GAME.saveKey)!==kept)changed=true;},20);0}""")
    live.wait_for_function("ended&&!busy", timeout=40000)
    assert live.evaluate("tunes") == ["beach", "leaving", "fog", "hush", "finale"]
    assert live.evaluate("ways") == ["ashore", "afloat", "rowing", "gone", "in the fog", "at the ship", "turning back"]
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


def test_the_finale_is_played_once_and_stops(live):
    live.click("text=New Game")
    live.wait_for_function("Sound.debug.context&&Sound.debug.context.state==='running'", timeout=10000)
    notes = live.evaluate("""()=>{SONGS.finale.step=0.02;window.played=0;const bass=Synth.INSTRUMENTS.bass;
        Synth.INSTRUMENTS.bass=(...a)=>{if(tune==='finale')played++;return bass(...a);};tune='finale';
        return Synth.parse(SONGS.finale.voices[0].notes).filter(Boolean).length;}""")
    live.wait_for_function("n=>played>=n", arg=notes, timeout=10000)
    live.wait_for_timeout(1500)   # it would have come round again by now
    assert live.evaluate("played") == notes
