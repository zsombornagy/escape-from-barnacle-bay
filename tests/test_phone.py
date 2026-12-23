"""On a phone, upright and on its side (js/engine/phone.js), played with real touches."""
import pytest

from conftest import FAST, GAME

SIZES = {"iphone": (390, 664, 3), "small iphone": (375, 553, 2), "android": (360, 640, 3), "big android": (412, 780, 2.625),
         "iphone sideways": (750, 342, 3), "iphone sideways with tabs": (734, 283, 3),
         "small iphone sideways": (667, 331, 2), "android sideways": (740, 300, 3)}


class Phone:
    """A page on a touchscreen. Walks and pauses are cut short; everything else is real."""

    def __init__(self, browser, size="iphone", fast=False):
        w, h, dpr = SIZES[size]
        self.context = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=dpr, has_touch=True, is_mobile=True)
        self.page = self.context.new_page()
        self.errors = []
        self.page.on("pageerror", lambda e: self.errors.append(str(e)))
        self.page.on("console", lambda m: self.errors.append(m.text) if m.type == "error" else None)
        if fast:
            self.page.add_init_script(FAST)
        self.page.goto(GAME)
        self.touch = self.context.new_cdp_session(self.page)

    def __call__(self, js, arg=None):
        return self.page.evaluate(js, arg)

    def new_game(self):
        self.page.tap("text=New Game")
        self.idle()

    def idle(self):
        self.page.wait_for_function("""()=>{skipSpeech();hero.x=hero.tx;hero.y=hero.ty;
            return !busy&&!hero.walking&&!speech&&fade===0;}""", polling=30, timeout=15000)

    def finger(self, kind, *points):
        self.touch.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y} for x, y in points]})

    def where(self, name):
        """Where the middle of a thing is on the page."""
        return self("""n=>{const b=cv.getBoundingClientRect(),h=room().hotspots.find(h=>h.name===n&&visible(h)).box;
            return [b.left+(h[0]+h[2]/2)/W*b.width,b.top+(h[1]+h[3]/2)/H*b.height];}""", name)

    def tap(self, name):
        self.page.touchscreen.tap(*self.where(name))

    def double_tap(self, name):
        self.page.wait_for_timeout(400)   # no person taps so soon after the last one
        x, y = self.where(name)
        for _ in range(2):
            self.finger("touchStart", (x, y))
            self.finger("touchEnd")

    def verb(self, name):
        self.page.tap(f".verb >> text={name}")

    def item(self, id):
        self.page.tap(f".item[data-id={id}]")

    def double_tap_item(self, id):
        self.item(id)
        self.item(id)

    def do(self, *steps):
        for kind, name in steps:
            getattr(self, kind)(name)
        self.idle()

    def answer(self, *picks):
        for pick in picks:
            self.page.wait_for_function("()=>{skipSpeech();return document.querySelector('#dialog .opt')&&$('dialog').style.display!=='none';}",
                                        polling=30, timeout=10000)
            self.page.tap(f".opt >> text={pick}")
        self.idle()

    def talk(self, name, *picks):
        self.double_tap(name)
        self.page.evaluate("hero.x=hero.tx;hero.y=hero.ty;0")
        self.answer(*picks)

    @property
    def items(self):
        return self("state.items")

    @property
    def sentence(self):
        return self.page.inner_text("#sentence")


@pytest.fixture
def phone(browser, request):
    p = Phone(browser, fast=request.node.get_closest_marker("fast") is not None)
    p.new_game()
    yield p
    p.context.close()
    assert not p.errors, p.errors


@pytest.mark.parametrize("size", SIZES)
def test_everything_fits(browser, size):
    p = Phone(browser, size)
    w, h, dpr = SIZES[size]
    button = p.page.locator("text=New Game").bounding_box()
    assert button["y"] + button["height"] <= h, "New Game is below the fold"
    p.new_game()
    p("Object.keys(ITEMS).forEach(take)")
    assert p("document.documentElement.scrollWidth") <= w and p("document.documentElement.scrollHeight") <= h
    scene = p.page.locator("#c").bounding_box()
    assert abs(scene["width"] / scene["height"] - 320 / 150) < 0.02
    assert scene["width"] > (w * 0.55 if w > h else w - 1)
    assert p("cv.width%320") == 0 and p("cv.width") >= scene["width"] * dpr - 1   # sharp
    assert p("view.text/cv.width*cv.clientWidth") > 1.5                           # speech is readable
    for box in (b.bounding_box() for b in p.page.locator(".verb").all()):
        assert box["height"] >= 44 and box["width"] >= 44
    pockets = p.page.locator("#inv").bounding_box()
    assert pockets["height"] >= 90 and pockets["y"] + pockets["height"] <= h
    p.context.close()
    assert not p.errors, p.errors


def test_turning_the_phone_keeps_the_game_going(phone):
    phone("take('cork')")
    phone.page.set_viewport_size({"width": 750, "height": 342})
    phone.page.wait_for_function("document.documentElement.classList.contains('sideways')")
    phone.do(("verb", "Pick up"), ("tap", "driftwood stick"))
    assert phone.items == ["cork", "stick"]
    phone.page.set_viewport_size({"width": 390, "height": 664})
    phone.page.wait_for_function("!document.documentElement.classList.contains('sideways')")
    phone.tap("path to the docks")
    assert phone.sentence == "Walk to path to the docks"


def test_turning_back_and_forth_always_gives_the_same_layout(browser):
    """Even if the browser never says it was resized at the right moment, as an iPhone may not."""
    p = Phone(browser)
    p.page.add_init_script("addEventListener('resize',e=>e.stopImmediatePropagation(),true)")
    p.page.reload()
    p.new_game()
    p("['cork','stick','form'].forEach(take)")
    seen = {}
    for _ in range(3):
        for w, h in ((390, 664), (750, 342)):
            p.page.set_viewport_size({"width": w, "height": h})
            p.page.wait_for_timeout(600)
            now = p("""()=>[document.documentElement.className,cv.width,view.text,...['#wrap','#c','#line','#ui','#inv'].map(s=>{
                const r=document.querySelector(s).getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join();})]""")
            assert now[3] == f"0,0,{w},{h}"
            assert seen.setdefault(w, now) == now
            p("scrollTo(50,200)")
            assert p("[scrollX,scrollY]") == [0, 0]   # nowhere to slip to
    assert "sideways" in seen[750][0] and "sideways" not in seen[390][0]
    p.context.close()
    assert not p.errors, p.errors


def test_a_tap_on_the_floor_walks_there(phone):
    assert phone("touched(90,140)") is None
    phone.page.touchscreen.tap(*phone("(()=>{const b=cv.getBoundingClientRect();return [b.left+90/W*b.width,b.top+140/H*b.height];})()"))
    assert phone("hero.walking") and abs(phone("hero.tx") - 90) < 1
    phone.idle()
    assert phone.sentence == ""


def test_a_tap_looks_at_things(phone):
    for name in ("crab", "driftwood stick"):
        phone.tap(name)
        phone.page.wait_for_function("speech&&speech.who==='fennimore'", timeout=3000)
        phone.idle()
    assert phone.sentence == "" and phone.items == []


def test_a_double_tap_does_the_main_verb(phone):
    phone.double_tap("driftwood stick")
    phone.idle()
    assert phone.items == ["stick"]
    phone.double_tap("crab")
    phone.page.wait_for_function("speech&&speech.who==='fennimore'", timeout=3000)
    phone("goTo('dock')")
    phone.idle()
    phone.double_tap("Dockmaster Pruitt")
    phone("hero.x=hero.tx;hero.y=hero.ty;0")
    phone.page.wait_for_function("speech&&speech.who==='pruitt'", timeout=3000)


def test_a_double_tap_does_a_chosen_verb_once(phone):
    phone.verb("Pick up")
    phone.double_tap("driftwood stick")
    phone.idle()
    assert phone.items == ["stick"]


def test_sliding_a_finger_names_things_and_acts_where_it_lifts(phone):
    phone.verb("Pick up")
    phone.finger("touchStart", phone.where("crab"))
    assert phone.sentence == "Pick up crab"
    phone.finger("touchMove", phone.where("driftwood stick"))
    assert phone.sentence == "Pick up driftwood stick"
    phone.finger("touchEnd")
    phone.idle()
    assert phone.items == ["stick"]


def test_items_take_one_tap_to_look_and_two_to_use(phone):
    phone("take('bottle')")
    phone.item("bottle")
    phone.page.wait_for_function("speech", timeout=3000)
    assert phone.items == ["bottle"]
    phone.idle()
    phone("for(let i=0;i<2;i++)document.querySelector('.item').click();0")
    phone.idle()
    assert phone.items == ["cork", "note"]
    phone("for(let i=0;i<2;i++)document.querySelector('.item[data-id=cork]').click();0")
    assert phone.sentence == "Use cork with"


def test_a_near_miss_counts(phone):
    assert phone("""()=>{const r=6*W/cv.clientWidth,h=room().hotspots.find(h=>h.name==='crab').box;
        return touched(h[0]+h[2]/2,h[1]-r).name;}""") == "crab"


def test_everything_can_be_touched_in_its_middle(phone):
    """The fingertip's reach never gives a thing's own middle to a neighbour."""
    wrong = phone("""()=>Object.keys(ROOMS).flatMap(r=>{state.room=r;return room().hotspots.filter(visible).flatMap(h=>{
        const x=h.box[0]+h.box[2]/2,y=h.box[1]+h.box[3]/2,exact=hotspotAt(x,y),got=touched(x,y);
        return got===h||exact!==h?[]:[r+': '+h.name+' gives '+got.name];});})""")
    assert not wrong, wrong


def test_skipping_a_line_does_not_choose_an_answer(phone):
    """The tap that ends his greeting must not also count as leaving the conversation."""
    phone("goTo('dock')")
    phone.idle()
    phone("runScript(()=>CAST.pruitt.talk());0")
    phone.page.wait_for_function("speech")
    phone.page.touchscreen.tap(195, 90)
    phone.page.wait_for_selector("#dialog .opt")
    phone.page.wait_for_timeout(200)
    assert phone.page.is_visible("#dialog .opt")


def test_the_settings_open_and_close(phone):
    assert not phone.page.is_visible("#mute")
    phone.page.tap("#menu")
    phone.page.tap("#mute")
    assert phone("Sound.prefs.muted") is True
    phone.page.touchscreen.tap(195, 245)
    assert not phone.page.is_visible("#mute")


@pytest.mark.fast
def test_the_whole_game_can_be_won_by_touch(phone):
    p = phone
    p.do(("double_tap", "driftwood stick"))
    p.do(("verb", "Use"), ("item", "stick"), ("tap", "palm tree"))
    p.do(("verb", "Pick up"), ("tap", "coconut"))
    p.do(("verb", "Give"), ("item", "coconut"), ("tap", "crab"))
    p.do(("double_tap", "bottle"))
    p.do(("verb", "Open"), ("item", "bottle"))
    p.do(("verb", "Look at"), ("item", "note"))
    p.do(("tap", "path to the docks"))
    p.do(("tap", "the docks"))
    p.do(("verb", "Pick up"), ("tap", "fishing rod"))
    for _ in range(3):   # seaweed, a fork, the boot
        p.do(("double_tap_item", "rod"), ("tap", "water"))
    p.talk("Dockmaster Pruitt", "I need to leave", "Goodbye")
    p.do(("tap", "Rusty Anchor tavern"))
    p.do(("tap", "door"))
    p.do(("tap", "path to the beach"))
    p.do(("tap", "the beach"))
    p.do(("tap", "jungle path"))
    p.do(("tap", "the jungle"))
    p.do(("verb", "Give"), ("item", "boot"), ("tap", "old hermit"))
    p.do(("verb", "Give"), ("item", "form"), ("tap", "old hermit"))
    p.talk("old hermit", "Do you know the captain with the Boast Battles?", "Goodbye")
    p.do(("tap", "path to the beach"))
    p.do(("tap", "the beach"))
    p.do(("tap", "path to the docks"))
    p.do(("tap", "the docks"))
    p.do(("tap", "Quibble's Curios"))
    p.do(("verb", "Give"), ("item", "coin"), ("tap", "Mr Quibble"))
    p.do(("tap", "door"))
    p.do(("tap", "Rusty Anchor tavern"))
    p.do(("verb", "Give"), ("item", "biscuit"), ("tap", "parrot"))
    p.talk("Captain Hardtack", "Who are you?", "What's a Boast Battle?", "I challenge you", "garden hose",
           "trying so hard not to laugh", "running away")
    assert "compass" in p.items
    p.do(("tap", "door"))
    p.do(("verb", "Give"), ("item", "sform"), ("tap", "Dockmaster Pruitt"))
    p.do(("tap", "path to the beach"))
    p.do(("tap", "the beach"))
    p.do(("verb", "Use"), ("item", "cork"), ("tap", "dinghy"))
    p.do(("verb", "Use"), ("item", "key"), ("tap", "padlock"))
    p.verb("Push")
    p.tap("dinghy")
    p.page.wait_for_function("()=>{hero.x=hero.tx;hero.y=hero.ty;if(!flags().launched)skipSpeech();return flags().launched;}", polling=30)
    p.page.wait_for_function("ended", timeout=10000)
    assert p.page.is_visible("#again")


def test_tapping_beside_the_choices_says_goodbye(phone):
    phone("goTo('dock')")
    phone.idle()
    phone("runScript(()=>CAST.pruitt.talk());0")
    phone.page.wait_for_function("()=>{skipSpeech();return document.querySelector('#dialog .opt');}", polling=50)
    phone.page.touchscreen.tap(195, 90)
    phone.page.wait_for_function("()=>speech&&speech.t==='Goodbye.'", timeout=3000)


def test_a_tap_anywhere_skips_what_is_said_and_does_nothing_more(phone):
    phone("take('cork')")
    for spot in (".verb >> text=Push", ".item[data-id=cork]", "#sentence", "#top"):
        phone("runScript(()=>heroSays('One thing after another.'));0")
        phone.page.wait_for_function("speech")
        box = phone.page.locator(spot).bounding_box()   # the verbs and items are still there, faded
        phone.page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        phone.page.wait_for_function("!speech&&!busy", timeout=800)
        phone.page.wait_for_timeout(350)
        assert phone("[verb,speech]") == ["walk", None], spot
