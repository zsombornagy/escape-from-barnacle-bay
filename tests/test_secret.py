"""Part two, in secret/: it can be played to the end, whatever is tried on the way, and every line has its voice."""
import sys

import pytest
from conftest import ROOT
from secret_walkthrough import STEPS
from sequel import REACH, fumble_through, open_sequel, play, silent_lines

sys.path.insert(0, str(ROOT / "tools"))


@pytest.fixture
def two(browser):
    pg = open_sequel(browser, "secret")
    yield pg
    pg.close()
    assert not pg.errors, pg.errors


def test_it_can_be_played_to_the_end(two):
    two.evaluate("P.begin()")
    play(two, STEPS)
    assert two.evaluate("P.ended")


@pytest.mark.parametrize("seed", range(1, 13))
def test_nothing_that_is_tried_spoils_it(two, seed):
    """Fumble about between the steps: nothing goes wrong, and the story can still be finished."""
    fumble_through(two, STEPS, seed)


def test_every_line_has_its_voice(two):
    """What is said on the way is in the script the voices were made from, and has a clip."""
    from secret import UNVOICED
    assert not silent_lines(two, STEPS, "secret", UNVOICED)


def test_everything_can_be_clicked_and_walked_to(two):
    later = ["audit", "hardUp", "nut", "goatFed", "tombOpen", "kitchenOpen", "showdown", "spade"]
    last = ["closed", "granny", "audit", "reunited", "fish", "goatFed", "kitchenOpen", "tombOpen"]
    assert two.evaluate(REACH, [later, last]) == []
