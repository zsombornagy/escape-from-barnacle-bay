"""On a phone held upright (js/engine/phone.js), played with real touches."""
import pytest

from conftest import GAME

SIZES = {"iphone": (390, 664, 3), "small iphone": (375, 553, 2), "android": (360, 640, 3), "big android": (412, 780, 2.625)}


class Phone:
    """A page on a touchscreen. Walks and pauses are cut short; everything else is real."""

    def __init__(self, browser, size="iphone"):
        w, h, dpr = SIZES[size]
        self.context = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=dpr, has_touch=True, is_mobile=True)
        self.page = self.context.new_page()
        self.errors = []
        self.page.on("pageerror", lambda e: self.errors.append(str(e)))
        self.page.on("console", lambda m: self.errors.append(m.text) if m.type == "error" else None)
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

    def drag(self, dx):
        x = 195 - dx / 2
        self.finger("touchStart", (x, 60))
        for k in range(1, 6):
            self.finger("touchMove", (x + dx * k / 5, 60))
        self.finger("touchEnd")

    def settled(self):
        """Wait for the camera to come to rest."""
        self.page.wait_for_function("camera.resting", timeout=5000)

    def where(self, name):
        """Where the middle of a thing is on the page, and the columns in view."""
        return self("""n=>{const b=cv.getBoundingClientRect(),h=room().hotspots.find(h=>h.name===n&&visible(h)).box;
            return [b.left+(h[0]+h[2]/2-view.x)/view.w*b.width,b.top+(h[1]+h[3]/2)/H*b.height,b.width];}""", name)

    def see(self, name):
        for _ in range(8):
            self.settled()
            x, y, width = self.where(name)
            if 4 < x < width - 4:
                return x, y
            self.drag(200 if x < 0 else -200)
        raise AssertionError(f"{name} can't be brought into view")

    def tap(self, name):
        self.page.touchscreen.tap(*self.see(name))

    def verb(self, name):
        self.page.tap(f".verb >> text={name}")

    def item(self, id):
        self.page.tap(f".item[data-id={id}]")

    def do(self, *steps):
        for kind, name in steps:
            getattr(self, kind)(name)
            self.page.wait_for_timeout(40)
            if kind == "tap":   # let him get there before the next tap
                self.page.evaluate("hero.x=hero.tx;hero.y=hero.ty;0")
        self.idle()

    def answer(self, *picks):
        for pick in picks:
            self.page.wait_for_function("()=>{skipSpeech();return document.querySelector('#dialog .opt')&&$('dialog').style.display!=='none';}",
                                        polling=30, timeout=10000)
            self.page.tap(f".opt >> text={pick}")
        self.idle()

    def talk(self, name, *picks):
        self.tap(name)
        self.verb("Talk to")
        self.page.evaluate("hero.x=hero.tx;hero.y=hero.ty;0")
        self.answer(*picks)

    @property
    def items(self):
        return self("state.items")

    @property
    def sentence(self):
        return self.page.inner_text("#sentence")


@pytest.fixture
def phone(browser):
    p = Phone(browser)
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
    assert abs(scene["width"] - w) < 1
    assert abs(p("cv.width") - scene["width"] * dpr) < 1 and p("cv.height%150") == 0   # whole pixels, not stretched
    assert 140 < p("view.w") < 215
    for box in (b.bounding_box() for b in p.page.locator(".verb").all()):
        assert box["height"] >= 44 and box["width"] >= 44
    pockets = p.page.locator("#inv").bounding_box()
    assert pockets["y"] + pockets["height"] <= h
    p.context.close()
    assert not p.errors, p.errors


def test_tapping_a_thing_aims_at_it_and_a_verb_then_acts(phone):
    phone.do(("tap", "driftwood stick"))
    assert phone.sentence == "driftwood stick" and phone.items == []
    phone.do(("verb", "Pick up"))
    assert phone.items == ["stick"]
    assert phone.sentence == ""


def test_giving_works_thing_first_too(phone):
    phone("take('coconut')")
    phone.do(("tap", "crab"), ("verb", "Give"))
    assert phone.sentence == "Give ... to crab"
    phone.do(("item", "coconut"))
    assert phone("flags().crabGone") is True


def test_using_an_item_twice_uses_it_on_its_own(phone):
    phone("take('bottle')")
    phone.do(("item", "bottle"))
    assert phone.sentence == "bottle"
    phone.do(("verb", "Use"), ("item", "bottle"))
    assert phone.items == ["cork", "note"]


def test_the_same_verb_again_is_never_mind(phone):
    phone.verb("Push")
    assert phone("verb") == "push"
    phone.verb("Push")
    assert phone("verb") == "walk"


def test_holding_a_thing_looks_at_it(phone):
    x, y = phone.see("crab")
    phone.finger("touchStart", (x, y))
    phone.page.wait_for_timeout(700)
    phone.finger("touchEnd")
    phone.page.wait_for_timeout(100)
    assert phone("speech&&speech.who") == "fennimore"   # he says what he sees, and letting go doesn't skip it


def test_dragging_moves_the_camera_and_nothing_else(phone):
    before = phone("[view.x,hero.tx]")
    phone.drag(-120)
    after = phone("[view.x,hero.tx]")
    assert after[0] > before[0] + 30 and after[1] == before[1]
    phone.page.wait_for_timeout(400)
    assert abs(phone("view.x") - after[0]) < 1   # it stays where it was put
    phone("walkTo(60,134)")
    phone.page.wait_for_timeout(1200)
    assert phone("view.x") < after[0]             # until he walks


def test_a_near_miss_counts(phone):
    assert phone("""()=>{const r=14*view.w/cv.clientWidth,h=room().hotspots.find(h=>h.name==='crab').box;
        return touched(h[0]+h[2]/2,h[1]-r).name;}""") == "crab"


def test_everything_can_be_touched_in_its_middle(phone):
    """The fingertip's reach never gives a thing's own middle to a neighbour."""
    wrong = phone("""()=>Object.keys(ROOMS).flatMap(r=>{state.room=r;return room().hotspots.filter(visible).flatMap(h=>{
        const [x,y]=middle(h),exact=hotspotAt(x,y),got=touched(x,y);
        return got===h||exact!==h?[]:[r+': '+h.name+' gives '+got.name];});})""")
    assert not wrong, wrong


def test_the_camera_shows_whoever_speaks(phone):
    phone("goTo('dock')")
    phone.idle()
    phone("hero.x=hero.tx=30;camera.drag(999);say('pruitt','Next!');0")
    phone.page.wait_for_timeout(1500)
    assert phone("view.x<CAST.pruitt.at[0]&&CAST.pruitt.at[0]<view.x+view.w")


def test_skipping_a_line_does_not_choose_an_answer(phone):
    """The tap that ends his greeting must not also count as leaving the conversation."""
    phone("goTo('dock')")
    phone.idle()
    phone("runScript(()=>CAST.pruitt.talk());0")
    phone.page.wait_for_function("speech")
    phone.page.touchscreen.tap(195, 60)
    phone.page.wait_for_selector("#dialog .opt")
    phone.page.wait_for_timeout(200)
    assert phone.page.is_visible("#dialog .opt")


def test_the_settings_open_and_close(phone):
    assert not phone.page.is_visible("#mute")
    phone.page.tap("#menu")
    phone.page.tap("#mute")
    assert phone("Sound.prefs.muted") is True
    phone.page.tap("#sentence", force=True)
    assert not phone.page.is_visible("#mute")


def test_the_whole_game_can_be_won_by_touch(phone):
    p = phone
    p.do(("tap", "driftwood stick"), ("verb", "Pick up"))
    p.do(("item", "stick"), ("verb", "Use"), ("tap", "palm tree"))
    p.do(("verb", "Pick up"), ("tap", "coconut"))
    p.do(("tap", "crab"), ("verb", "Give"), ("item", "coconut"))
    p.do(("tap", "bottle"), ("verb", "Pick up"))
    p.do(("item", "bottle"), ("verb", "Open"))
    p.do(("verb", "Look at"), ("item", "note"))
    p.do(("tap", "path to the docks"))
    p.do(("verb", "Pick up"), ("tap", "fishing rod"))
    p.do(("verb", "Use"), ("item", "rod"), ("tap", "water"))
    p.talk("Dockmaster Pruitt", "I need to leave", "Goodbye")
    p.do(("tap", "path to the beach"))
    p.do(("tap", "jungle path"))
    p.do(("tap", "old hermit"), ("verb", "Give"), ("item", "boot"))
    p.do(("tap", "old hermit"), ("verb", "Give"), ("item", "form"))
    p.talk("old hermit", "Do you know Captain Hardtack?", "Goodbye")
    p.do(("tap", "path to the beach"))
    p.do(("tap", "path to the docks"))
    p.do(("tap", "Quibble's Curios"))
    p.do(("verb", "Give"), ("item", "coin"), ("tap", "Mr Quibble"))
    p.do(("tap", "door"))
    p.do(("tap", "Rusty Anchor tavern"))
    p.do(("verb", "Give"), ("item", "biscuit"), ("tap", "parrot"))
    p.talk("Captain Hardtack", "Who are you?", "What's a Boast Battle?", "I challenge you", "garden hose",
           "trying so hard not to laugh", "running away", "Goodbye")
    assert "compass" in p.items
    p.do(("tap", "door"))
    p.do(("tap", "Dockmaster Pruitt"), ("verb", "Give"), ("item", "sform"))
    p.do(("tap", "path to the beach"))
    p.do(("item", "cork"), ("verb", "Use"), ("tap", "rowboat"))
    p.do(("tap", "padlock"), ("verb", "Use"), ("item", "key"))
    p.tap("rowboat")
    p.verb("Push")
    p.page.wait_for_function("()=>{hero.x=hero.tx;hero.y=hero.ty;if(!flags().launched)skipSpeech();return flags().launched;}", polling=30)
    p.page.wait_for_function("ended", timeout=10000)
    assert p.page.is_visible("#again")


def test_a_press_counts_where_the_finger_came_down(phone):
    """Even while the camera is still gliding across the room."""
    phone("state.seen={};camera.enter()")   # the first look across
    phone.page.wait_for_timeout(700)
    was = phone("view.x")
    phone.finger("touchStart", (195, 60))
    phone.page.wait_for_timeout(300)
    assert abs(phone("view.x") - was) < 25   # it stops under the finger
    phone.finger("touchEnd")


def test_tapping_beside_the_choices_says_goodbye(phone):
    phone("goTo('dock')")
    phone.idle()
    phone("runScript(()=>CAST.pruitt.talk());0")
    phone.page.wait_for_function("()=>{skipSpeech();return document.querySelector('#dialog .opt');}", polling=50)
    phone.page.touchscreen.tap(195, 60)
    phone.page.wait_for_function("()=>speech&&speech.t==='Goodbye.'", timeout=3000)
