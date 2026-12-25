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
    assert playing.inner_text("#sentence") == "Look at crab"
    playing.mouse.move(*centre(playing, "jungle path"))
    assert playing.inner_text("#sentence") == "Walk to jungle path"
    playing.mouse.move(*centre(playing, "crab"))
    playing.keyboard.press("d")
    assert playing.inner_text("#sentence") == "Push crab"
    playing.keyboard.press("c")
    assert playing.inner_text("#sentence") == "Walk to crab"
    playing.mouse.click(*centre(playing, "crab"))
    assert playing.evaluate("hero.walking&&!speech")


def test_the_verb_a_right_click_would_do_lights_up(playing):
    lit = lambda: playing.locator("#verbs .main").all_inner_texts()
    for name, verb in (("crab", "Look at"), ("driftwood stick", "Pick up"), ("dinghy", "Use"), ("jungle path", "Walk to")):
        playing.mouse.move(*centre(playing, name))
        assert lit() == [verb], name
    playing.keyboard.press("d")   # with a verb chosen, that's what counts
    assert lit() == []


def test_a_click_looks_at_things(playing):
    for name in ("crab", "driftwood stick"):
        playing.mouse.click(*centre(playing, name))
        playing.wait_for_function("speech&&speech.who==='fennimore'", timeout=250)   # at once
        until_idle(playing)
    assert playing.evaluate("state.items") == []


def test_a_right_click_does_the_main_verb(playing):
    playing.mouse.click(*centre(playing, "driftwood stick"), button="right")
    until_idle(playing)
    assert playing.evaluate("state.items") == ["stick"]


def test_he_reaches_for_what_he_picks_up(playing):
    playing.evaluate("window.seen=[];setInterval(()=>{const now=hero.pose+'/'+state.items.length;if(seen.at(-1)!==now)seen.push(now);},10);0")
    playing.mouse.click(*centre(playing, "driftwood stick"), button="right")
    playing.wait_for_function("speech", timeout=8000)
    playing.wait_for_function("seen.length>4&&seen.at(-1)==='/1'", timeout=2000)
    assert playing.evaluate("seen") == ["/0", "bend/0", "kneel/0", "kneel/1", "bend/1", "/1"]


def test_a_double_click_is_one_click(playing):
    playing.mouse.dblclick(*centre(playing, "driftwood stick"))   # the second click doesn't skip the line
    playing.wait_for_function("speech", timeout=3000)
    playing.wait_for_timeout(200)
    assert playing.evaluate("!!speech&&!state.items.length")


def test_right_clicking_an_item_starts_using_it(playing):
    playing.evaluate("take('coconut')")
    playing.click("#inv .item", button="right")
    playing.mouse.move(*centre(playing, "crab"))
    assert playing.inner_text("#sentence") == "Use coconut with crab"
    playing.click("#inv .item")   # itself again: on its own
    playing.wait_for_function("speech&&speech.t.includes('not hungry enough')", timeout=1000)


def test_right_clicking_the_bottle_opens_it(playing):
    playing.evaluate("take('bottle')")
    playing.hover("#inv .item")
    assert playing.locator("#verbs .main").all_inner_texts() == ["Open"]
    playing.click("#inv .item", button="right")
    until_idle(playing)
    assert playing.evaluate("state.items") == ["cork", "note"]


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
    assert playing.inner_text("#sentence") == "Talk to dockmaster"
    playing.wait_for_selector("#dialog .opt")  # he greets, then the choices appear


def test_picking_something_up_puts_it_in_the_pockets(playing):
    playing.click("text=Pick up")
    playing.mouse.click(*centre(playing, "driftwood stick"))
    until_idle(playing)
    assert playing.locator("#inv .item").all_inner_texts() == ["driftwood stick"]


def test_using_one_item_on_another_from_the_pockets(playing):
    playing.evaluate("take('bottle')")
    playing.click("#inv .item >> text=bottle", button="right")  # open it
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


@pytest.mark.parametrize("scene", ["wait(300).then(()=>take('key'))",
                                   "choose(['Yes.','Goodbye.'],1).then(()=>take('key'))"], ids=["waiting", "choosing"])
def test_starting_over_stops_what_was_going_on(playing, scene):
    playing.evaluate("s=>{window.confirm=()=>true;runScript(()=>(0,eval)(s));}", scene)
    playing.wait_for_function("busy")
    playing.wait_for_timeout(50)
    playing.evaluate("$('restart').onclick()")
    playing.mouse.click(*centre(playing, "crab"))
    playing.wait_for_timeout(500)
    assert playing.evaluate("state.items") == []


@pytest.mark.parametrize("full", [False, True])
@pytest.mark.parametrize("w,h", [(1440, 790), (1920, 970), (2560, 1300), (1100, 1000), (1000, 600), (760, 560)])
def test_the_game_suits_the_window(playing, w, h, full):
    """Most of the window, with some air around it, or all of it when full screen; nothing needs scrolling."""
    playing.set_viewport_size({"width": w, "height": h})
    playing.evaluate("Object.keys(ITEMS).forEach(take)")
    if full:
        playing.keyboard.press("f")
        playing.wait_for_function("document.fullscreenElement")
    playing.wait_for_timeout(400)
    w, h = playing.evaluate("[innerWidth,innerHeight]")
    assert playing.evaluate("[document.documentElement.scrollWidth,document.documentElement.scrollHeight]") == [w, h]
    box = playing.locator("#c").bounding_box()
    assert abs(box["width"] / box["height"] - 320 / 150) < 0.01
    largest = min(w, (h - 220) * 320 / 150)
    assert abs(box["width"] - (largest if full else min(largest, max(960, largest * 0.7)))) < 2
    assert playing.evaluate("cv.width%320") == 0 and playing.evaluate("cv.width") >= box["width"] - 1   # sharp
    playing.click("#menu")
    for what in ("#verbs", "#inv", "#menu", "#bar"):
        b = playing.locator(what).bounding_box()
        assert b["x"] >= 0 and b["x"] + b["width"] <= w + 1 and b["y"] + b["height"] <= h + 1, what


@pytest.mark.parametrize("w,h", [(960, 670), (1100, 640), (1440, 900), (1920, 1080), (2560, 1300)])
def test_every_name_fits_in_the_pockets(playing, w, h):
    playing.set_viewport_size({"width": w, "height": h})
    playing.wait_for_timeout(200)
    assert playing.evaluate("""()=>{
        Object.keys(ITEMS).forEach(take);
        const gap=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--letter'));   // after the last letter
        return [...document.querySelectorAll('.item')].filter(e=>{
            const r=document.createRange();r.selectNodeContents(e);
            return r.getBoundingClientRect().right-gap>e.getBoundingClientRect().right;}).map(e=>e.textContent)}""") == []


def test_f_is_full_screen(playing):
    playing.evaluate("window.asked=0;document.documentElement.requestFullscreen=async()=>{asked++;};0")
    playing.keyboard.press("f")
    playing.click("#menu")
    playing.click("#full")
    assert playing.evaluate("asked") == 2


def test_the_settings_stay_out_of_the_way(playing):
    assert not playing.is_visible("#bar")
    playing.click("#menu")
    panel, button = (playing.locator(s).bounding_box() for s in ("#bar", "#menu"))
    assert 0 < button["y"] - panel["y"] - panel["height"] < 20   # right above its button
    playing.click("#mute")
    assert playing.evaluate("Sound.prefs.muted") and playing.is_visible("#bar")
    playing.mouse.click(300, 20)   # anywhere else closes them
    assert not playing.is_visible("#bar")


@pytest.mark.parametrize("w,h", [(1440, 790), (1920, 970), (1000, 600)])
def test_speech_and_choices_are_in_letters_of_one_size(playing, w, h):
    playing.set_viewport_size({"width": w, "height": h})
    playing.wait_for_timeout(400)
    playing.evaluate("choose(['Who are you?','Goodbye.'],1);0")
    speech = playing.evaluate("view.text/cv.width*cv.getBoundingClientRect().width")
    choice = playing.evaluate("parseFloat(getComputedStyle(document.querySelector('.opt')).fontSize)/10")
    assert 2.8 < choice < 3.4 and abs(speech - choice) < 0.01


@pytest.mark.parametrize("w,h", [(1440, 790), (1920, 970)])
def test_the_longest_list_of_choices_needs_no_scrolling(playing, w, h):
    """Six, one of them the longest there is, which takes two rows unless the window is large."""
    playing.set_viewport_size({"width": w, "height": h})
    playing.wait_for_timeout(400)
    playing.evaluate("choose(['I heard about that. It was a garden hose, and the hose won.',"
                     "'Who?','Why?','Where?','When?','Goodbye.'],5);0")
    assert playing.evaluate("$('dialog').scrollHeight<=$('dialog').clientHeight")


def test_every_choice_can_be_clicked_all_over(playing):
    playing.evaluate("choose(['Who are you?','Why so glum?','Goodbye.'],2);0")
    covered = playing.evaluate("""()=>[...document.querySelectorAll('.opt')].flatMap(b=>{
      const r=b.getBoundingClientRect(),by=[];
      for(const x of [r.left+5,r.left+r.width/2,r.right-5])for(const y of [r.top+2,r.top+r.height/2,r.bottom-2]){
        const e=document.elementFromPoint(x,y);if(e!==b)by.push([b.textContent,e.id||e.tagName]);}
      return by;})""")
    assert covered == []


@pytest.mark.parametrize("key,picked", [("Digit1", 0), ("Digit3", 2), ("Numpad2", 1)])
def test_a_number_key_picks_that_choice(playing, key, picked):
    playing.evaluate("window.picked=null;choose(['Who are you?','Why so glum?','Goodbye.'],2).then(i=>{picked=i});0")
    playing.keyboard.press("Digit7")  # there is no seventh
    assert playing.evaluate("picked") is None
    playing.keyboard.press(key)
    playing.wait_for_function("picked!==null")
    assert playing.evaluate("picked") == picked
    assert not playing.is_visible("#dialog .opt")
