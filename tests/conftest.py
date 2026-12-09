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


def pytest_addoption(parser):
    parser.addoption("--update-golden", action="store_true", help="rewrite tests/golden/*.png from the current game")


@pytest.fixture(scope="session")
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        yield b
        b.close()


@pytest.fixture
def page(browser):
    pg = browser.new_page(viewport={"width": 1100, "height": 800})
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.add_init_script(CLOCK)
    pg.goto(GAME)
    yield pg
    pg.close()
    assert not errors, errors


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

    def go(self, exit_name):
        self.act("walk", exit_name)

    @property
    def state(self):
        return self.page.evaluate("T.state")

    @property
    def flags(self):
        return self.state["f"]

    @property
    def inventory(self):
        return self.state["inv"]

    def lines(self):
        return self.page.evaluate("T.lines()")
