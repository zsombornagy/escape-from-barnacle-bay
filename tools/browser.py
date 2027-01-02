"""The game open in a headless browser, for the tools that look at it or play it.

    with chromium() as browser:
        page = open_game(browser, viewport={"width": 960, "height": 800})

It's Playwright's own Chromium, or the browser named by $CHROMIUM (e.g. CHROMIUM=/usr/bin/chromium).
"""
import os
from contextlib import contextmanager
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


@contextmanager
def chromium():
    from playwright.sync_api import sync_playwright   # here, so that a tool can do its other work without it
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None)
        try:
            yield browser
        finally:
            browser.close()


def open_game(browser, root=ROOT, script=None, clock=False, **options):
    """A page with the game loaded. script runs before the game's own; with clock, time
    only passes when page.clock is told to run; options are the page's. What goes wrong in the page is
    listed in page.errors."""
    page = browser.new_page(**options)
    page.errors = []
    page.on("pageerror", lambda e: page.errors.append(str(e)))
    if clock:
        page.clock.install(time=0)
    if script:
        page.add_init_script(script)
    page.goto((Path(root) / "index.html").as_uri())
    if clock:
        page.clock.pause_at(5)   # installed, it still runs by itself; 5 seconds in, so after the page has loaded
    return page
