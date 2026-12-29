"""The music page (music/): it lists every tune of the first two games, and plays them as the games do."""
import pytest

from conftest import ROOT


@pytest.fixture
def music(browser):
    pg = browser.new_page(viewport={"width": 1100, "height": 800})
    pg.errors = []
    pg.on("pageerror", lambda e: pg.errors.append(str(e)))
    pg.goto((ROOT / "music" / "index.html").as_uri())
    yield pg
    pg.close()
    assert not pg.errors, pg.errors


def playing(pg, name):
    pg.wait_for_function("n=>document.getElementById('status').textContent.startsWith(n)&&Sound.debug.track?.i>3", arg=name, timeout=10000)


def test_every_tune_is_listed(music):
    assert music.evaluate("NAMES.filter(n=>!TUNES[n])") == []
    assert music.evaluate("Object.keys(TUNES).filter(n=>!SONGS[n])") == []
    assert music.locator(".tune").count() == music.evaluate("NAMES.length")


def test_phrases_exist_and_voices_stay_in_step(music):
    """The phrases to compare are there, and a tune varied for the ideas has equally long voices."""
    for tune, voice, first, last in music.evaluate("Object.values(PHRASES).flat().map(p=>p.slice(0,4))"):
        assert music.evaluate("([t,v])=>barsOf(SONGS[t].voices[v].notes).length", [tune, voice]) >= last >= first
    uneven = music.evaluate("""Object.keys(TUNES).filter(id=>TUNES[id].swap).filter(id=>
        new Set(varied(id).song.voices.map(v=>Synth.parse(v.notes).length)).size!==1)""")
    assert uneven == []


def test_play_mute_change_and_stop(music):
    music.click("#tune-tavern .play")
    playing(music, "The Rusty Anchor")
    assert music.evaluate("Sound.debug.track.voices.map(v=>v.events.some(Boolean))") == [True] * 4
    music.click("#tune-tavern .voice >> nth=2")
    assert music.evaluate("Sound.debug.track.voices.map(v=>v.events.some(Boolean))") == [True, True, False, True]
    music.click("#player [value=try]")   # it starts again, and the concertina stays off, on either instrument
    playing(music, "The Rusty Anchor: as it is")
    assert music.evaluate("Sound.debug.track.voices.map(v=>v.events.some(Boolean))") == [True, True, False, True, False]
    music.click("#clips-home .play >> nth=3")
    playing(music, "In the fog")
    assert music.locator(".play.on").count() == 1
    music.click("#stop")
    music.wait_for_function("Sound.debug.track===null")
    assert music.locator(".play.on").count() == 0


def test_every_tune_plays(music):
    for tune in music.evaluate("NAMES"):
        music.click(f"#tune-{tune} .play")
        music.wait_for_function("Sound.debug.track?.name===now?.key&&now.started", timeout=10000)
        music.wait_for_timeout(120)


def test_nothing_sticks_out_on_a_phone(music):
    music.set_viewport_size({"width": 375, "height": 700})
    assert music.evaluate("document.documentElement.scrollWidth") <= 375
