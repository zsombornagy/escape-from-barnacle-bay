"""The sounds: every recording decodes, and every sound plays, recorded or synthesised."""
import pytest

# every ambient sound, coming every tenth of a second, and surf and wind looping
EVERYTHING = "{surf:0.1,wind:0.05,cricket:0.1,gull:0.1,creak:0.1,buoy:0.1,bird:0.1}"


@pytest.fixture
def audible(live):
    live.click("text=New Game")   # a click, so the browser lets audio start
    live.wait_for_function("Sound.debug.context&&Sound.debug.context.state==='running'", timeout=10000)
    return live


def test_every_recording_decodes(audible):
    audible.wait_for_function("Object.keys(Sound.debug.samples).length===Object.keys(SFX_DATA).length", timeout=10000)
    for name, seconds in audible.evaluate("Object.entries(Sound.debug.samples).map(([k,b])=>[k,b.duration])"):
        assert seconds > 0.1, f"{name} is only {seconds:.2f} s: empty?"
    for name, (start, end) in audible.evaluate("Object.entries(SFX_LOOPS)"):
        assert 0 < start < end <= audible.evaluate("n=>Sound.debug.samples[n].duration", name), name


@pytest.mark.parametrize("recorded", [True, False])
def test_every_sound_plays(audible, recorded):
    audible.wait_for_function("Object.keys(Sound.debug.samples).length===Object.keys(SFX_DATA).length", timeout=10000)
    if not recorded:   # forget the recordings: everything falls back to its synthesised stand-in
        audible.evaluate("for(const k in Sound.debug.samples)delete Sound.debug.samples[k]")
    audible.evaluate(f"SONGS.dock.ambience={EVERYTHING};goTo('dock')")   # the game plays the room's song
    audible.wait_for_timeout(1500)
    audible.evaluate("for(const k in SFX_DATA)if(!SFX_LOOPS[k])Sound.sfx(k)")   # every one-off sound, as an effect
    audible.wait_for_timeout(300)
    assert not audible.errors, audible.errors
