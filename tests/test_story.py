"""The story, played through the game's own actions."""
import pytest

GOODBYE = "Goodbye."


def solve_beach(game):
    game.act("pick", "driftwood stick")
    game.act("use", "palm tree", "stick")
    game.act("pick", "coconut")
    game.act("give", "crab", "coconut")
    game.act("pick", "bottle")
    game.inv("open", "bottle")
    game.inv("look", "note")


def learn_comebacks(game):
    """The three comebacks, from the note, the parrot and Barnaby."""
    solve_beach(game)
    game.go("path to the docks")
    game.act("pick", "fishing rod")
    game.act("use", "water", "rod")
    game.talk("Dockmaster Pruitt", "I need to leave", GOODBYE)
    game.go("path to the beach")
    game.go("jungle path")
    game.act("give", "old hermit", "boot")
    game.act("give", "old hermit", "form")
    game.talk("old hermit", "Do you know Captain Hardtack?", GOODBYE)
    game.go("path to the beach")
    game.go("path to the docks")
    game.go("Quibble's Curios")
    game.act("give", "Mr Quibble", "coin")
    game.go("door")
    game.go("Rusty Anchor tavern")
    game.act("give", "parrot", "biscuit")


def test_the_whole_game_can_be_won(game):
    learn_comebacks(game)
    assert {game.flags.get(k) for k in ("know_c1", "know_c2", "know_c3")} == {True}
    game.talk("Captain Hardtack", "What's a Boast Battle?", "I challenge you", "garden hose",
              "trying so hard not to laugh", "running away", GOODBYE)
    assert "compass" in game.inventory
    game.go("door")
    game.act("give", "Dockmaster Pruitt", "sform")
    assert {"key", "oars"} <= set(game.inventory)
    game.go("path to the beach")
    game.act("use", "rowboat", "cork")
    game.act("use", "padlock", "key")
    game.act("push", "rowboat")
    assert game("ended") is True
    assert game.page.is_visible("#end")


def test_the_boat_needs_everything(game):
    game.act("push", "rowboat")
    assert "hole" in game.lines()[-1][1]


def test_a_wrong_comeback_loses_the_battle(game):
    game("goTo('tavern')")
    game.talk("Captain Hardtack", "What's a Boast Battle?", "I challenge you", {"not": ["garden hose"]}, GOODBYE)
    assert not game.flags.get("won")
    assert "compass" not in game.inventory


def test_no_challenge_before_the_rules_are_explained(game):
    game("goTo('tavern')")
    options = game("""async()=>{let seen;const c=choose;choose=async l=>{seen=l;return l.length-1;};
        await T.act('talk','Captain Hardtack');choose=c;return seen;}""")
    assert not any("challenge" in o for o in options)


def test_the_form_needs_a_happy_barnaby(game):
    game("take('form');goTo('jungle')")
    game.act("give", "old hermit", "form")
    assert "form" in game.inventory and "sform" not in game.inventory


def test_progress_survives_a_reload(game, page):
    solve_beach(game)
    page.evaluate("save()")
    page.reload()
    page.click("text=Continue")
    assert page.evaluate("state.items").count("note") == 1
    assert page.evaluate("state.flags.crabGone") is True


def test_a_save_from_before_the_refactor_still_loads(page):
    old = {"room": "dock", "inv": ["stick", "rod"], "f": {"stick": True, "rod": True}, "px": 150, "py": 116, "seen": {"x": 1}}
    page.evaluate("s=>localStorage.setItem('barnacle_bay_save_v1',JSON.stringify(s))", old)
    page.reload()
    page.click("text=Continue")
    assert page.evaluate("[state.room,state.items,state.flags.rod,hero.x]") == ["dock", ["stick", "rod"], True, 150]
