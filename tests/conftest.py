"""Runs the game in headless Chromium. Set CHROMIUM to use a browser of your own instead of
Playwright's (e.g. CHROMIUM=/usr/bin/chromium)."""
import os
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
GAME = (ROOT / "index.html").as_uri()

# Freezes time for the game: requestAnimationFrame and performance.now are taken over, so a
# test draws a frame with T.frame(now) and gets the same picture every time.
CLOCK = """
window.__now=0;performance.now=()=>window.__now;
window.requestAnimationFrame=cb=>{window.__frame=cb;return 1;};
"""

# Runs the game's clock four times as fast, for the tests that play long stretches of it in real
# time: its walks, motions and the pauses in its scripts are quicker, while the player's clicks and
# taps, and the waits that tell a tap from a double tap, stay real.
FAST = """
(()=>{const real=performance.now.bind(performance),t0=real(),k=4;
performance.now=()=>t0+(real()-t0)*k;
const timeout=setTimeout;window.setTimeout=(f,ms,...a)=>timeout(f,(ms||0)/(typeof busy!=='undefined'&&busy?k:1),...a);
const frame=requestAnimationFrame;window.requestAnimationFrame=cb=>frame(()=>cb(performance.now()));})();
"""


def pytest_addoption(parser):
    parser.addoption("--update-golden", action="store_true", help="rewrite tests/golden/*.png from the current game")


@pytest.fixture(scope="session")
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        yield b
        b.close()


def open_game(browser, frozen, fast=False):
    pg = browser.new_page(viewport={"width": 960, "height": 800})
    pg.errors = []
    pg.on("pageerror", lambda e: pg.errors.append(str(e)))
    if frozen:
        pg.add_init_script(CLOCK)
    if fast:
        pg.add_init_script(FAST)
    pg.goto(GAME)
    return pg


@pytest.fixture
def page(browser):
    """The game with time frozen (see CLOCK)."""
    pg = open_game(browser, frozen=True)
    yield pg
    pg.close()
    assert not pg.errors, pg.errors


@pytest.fixture
def live(browser, request):
    """The game running in real time, for playing it with the mouse and keyboard (four times as
    fast, for a test marked fast: see FAST)."""
    pg = open_game(browser, frozen=False, fast=request.node.get_closest_marker("fast") is not None)
    pg.evaluate("localStorage.clear()")
    pg.reload()
    yield pg
    pg.close()
    assert not pg.errors, pg.errors


@pytest.fixture(scope="session")
def explored(browser):
    """The whole game played through, every action in every reachable state (tools/explore.js),
    once for all the tests that look at it."""
    pg = open_game(browser, frozen=True)
    result = pg.evaluate((ROOT / "tools" / "explore.js").read_text())
    pg.close()
    assert not pg.errors, pg.errors
    return result


@pytest.fixture
def game(page):
    """The page with tests/harness.js loaded and a new game started; T is the helper object."""
    page.add_script_tag(path=str(ROOT / "tests" / "harness.js"))
    page.evaluate("T.newGame()")
    return Game(page)


class Game:
    def __init__(self, page):
        self.page = page

    def __call__(self, js, arg=None):
        return self.page.evaluate(js, arg)

    def act(self, verb, name, item=None):
        self.page.evaluate("([v,n,i])=>T.act(v,n,i)", [verb, name, item])

    def inv(self, verb, item, other=None):
        self.page.evaluate("([v,i,o])=>T.inv(v,i,o)", [verb, item, other])

    def talk(self, name, *picks):
        self.page.evaluate("([n,p])=>T.talk(n,...p)", [name, list(picks)])

    def go(self, *exits):
        """Leave by each of these in turn, e.g. the path out to the map and then a place on it."""
        for name in exits:
            self.act("walk", name)

    @property
    def state(self):
        return self.page.evaluate("T.state")

    @property
    def flags(self):
        return self.state["flags"]

    @property
    def inventory(self):
        return self.state["items"]

    def lines(self):
        return self.page.evaluate("T.lines()")
