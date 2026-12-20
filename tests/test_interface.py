"""Playing with the mouse and keyboard, in real time."""
import pytest


def at(page, x, y):
    """Page coordinates of a point in the game's 320x150 picture."""
    box = page.locator("#c").bounding_box()
    return box["x"] + x / 320 * box["width"], box["y"] + y / 150 * box["height"]


def centre(page, name):
    x, y, w, h = page.evaluate("n=>room().hotspots.find(h=>h.name===n).box", name)
    return at(page, x + w / 2, y + h / 2)


def until_idle(page):
    """Skip every line and wait until no script is running."""
    page.wait_for_function("()=>{skipSpeech();return !busy&&!hero.walking&&!speech;}", polling=50, timeout=15000)


@pytest.fixture
def playing(live):
    live.click("text=New Game")
    until_idle(live)
    return live


def test_continue_appears_once_there_is_a_save(live):
    assert not live.is_visible("text=Continue")
    live.click("text=New Game")
    until_idle(live)
    live.reload()
    assert live.is_visible("text=Continue")


def test_the_sentence_line_follows_the_pointer_and_the_verb(playing):
    playing.mouse.move(*centre(playing, "crab"))
    assert playing.inner_text("#sentence") == "Walk to crab"
    playing.keyboard.press("s")
    assert playing.inner_text("#sentence") == "Look at crab"


def test_the_verb_keys_are_laid_out_like_the_verbs(playing):
    """QWE / ASD / ZXC pick the verb in the same place in the 3x3 grid."""
    order = playing.evaluate("VERBS.map(([id])=>id)")
    for key, verb in zip("qweasdzxc", order):
        playing.keyboard.press(key)
        assert playing.evaluate("verb") == verb, key


def test_right_click_shows_what_it_will_do_while_walking(playing):
    playing.evaluate("goTo('dock')")
    until_idle(playing)
    x, y = centre(playing, "Dockmaster Pruitt")
    playing.mouse.move(x, y)
    playing.mouse.click(x, y, button="right")
    assert playing.inner_text("#sentence") == "Talk to Dockmaster Pruitt"
    playing.wait_for_selector("#dialog .opt")  # he greets, then the choices appear


def test_picking_something_up_puts_it_in_the_pockets(playing):
    playing.click("text=Pick up")
    playing.mouse.click(*centre(playing, "driftwood stick"))
    until_idle(playing)
    assert playing.locator("#inv .item").all_inner_texts() == ["driftwood stick"]


def test_using_one_item_on_another_from_the_pockets(playing):
    playing.evaluate("take('bottle')")
    playing.click("#inv .item >> text=bottle")
    playing.dblclick("#inv .item >> text=bottle")  # use it on its own: open it
    until_idle(playing)
    assert playing.locator("#inv .item").all_inner_texts() == ["cork", "soggy note"]
    playing.click("text=Use")
    playing.click("#inv .item >> text=cork")
    assert playing.inner_text("#sentence").startswith("Use cork with")


def test_clicking_away_from_the_choices_says_goodbye(playing):
    playing.evaluate("goTo('dock')")
    until_idle(playing)
    x, y = centre(playing, "Dockmaster Pruitt")
    playing.mouse.click(x, y, button="right")
    playing.wait_for_selector("#dialog .opt")
    playing.mouse.click(*at(playing, 60, 40))   # somewhere in the scene, away from the lines
    playing.wait_for_function("()=>speech&&speech.t==='Goodbye.'", timeout=3000)
    assert not playing.is_visible("#dialog .opt")
