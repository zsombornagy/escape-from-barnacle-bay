"""The list, on F4, of moments of the story to jump to (js/engine/moments.js, js/game/moments.js)."""
import json

from test_story import GOODBYE, solve_beach

SAVED = "localStorage.getItem(GAME.saveKey)"


def as_it_is(state):
    """What matters of a game: where, what he carries, the flags set, and who he has met."""
    return (state["room"], sorted(state["items"]), sorted(k for k, v in state["flags"].items() if v),
            sorted(k for k in state["seen"] if k.startswith(("name/", "hi-"))))


def test_each_moment_is_one_the_story_gets_to(game):
    played = [as_it_is(game.state)]
    solve_beach(game)
    played.append(as_it_is(game.state))
    game.go("path to the docks", "the docks")
    game.act("pick", "fishing rod")
    for _ in range(3):
        game.act("use", "water", "rod")
    game.talk("Dockmaster Pruitt", "I need to leave", GOODBYE)
    played.append(as_it_is(game.state))
    game.go("Rusty Anchor tavern", "door", "path to the beach", "the beach", "jungle path", "the jungle")
    game.act("give", "old hermit", "boot")
    game.act("give", "old hermit", "form")
    game.talk("old hermit", "Do you know the captain with the Boast Battles?", GOODBYE)
    played.append(as_it_is(game.state))
    game.go("path to the beach", "the beach", "path to the docks", "the docks", "Quibble's Curios")
    game.act("give", "Mr Quibble", "coin")
    game.go("door", "Rusty Anchor tavern")
    game.act("give", "parrot", "biscuit")
    played.append(as_it_is(game.state))
    game.talk("Captain Hardtack", "Who are you?", "What's a Boast Battle?", "I challenge you", "garden hose",
              "trying so hard not to laugh", "running away")
    game.go("door")
    played.append(as_it_is(game.state))
    game.act("give", "Dockmaster Pruitt", "sform")
    game.go("path to the beach", "the beach")
    game.act("use", "dinghy", "cork")
    game.act("use", "padlock", "key")
    played.append(as_it_is(game.state))

    moments = game("GAME.moments.map(m=>m.name)")
    assert len(moments) == len(played) + 1   # and the last is the ending
    for i, name in enumerate(moments[:-1]):
        game("i=>{GAME.moments[i].play=null;document.querySelectorAll('#momentList button')[i].click();return scripts;}", i)
        assert as_it_is(game.state) == played[i], name
        assert game("free([hero.x,hero.y],solids())"), f"{name}: he stands in something"
    game("()=>{document.querySelector('#momentList button:last-child').click();return scripts;}")
    assert game("ended") is True


def test_a_jump_leaves_the_saved_game_alone(live):
    live.goto(live.url + "?debug")
    live.evaluate("()=>{const s=newState();s.items=['fork'];start(s,false);save();}")
    own = live.evaluate(SAVED)
    live.keyboard.press("F4")
    assert live.is_visible("#moments") and not live.is_visible("#jumpedNote")
    live.keyboard.press("5")
    assert not live.is_visible("#moments")
    live.wait_for_function("canAct()")
    assert live.evaluate("state.room") == "tavern" and live.locator(".item", has_text="compass").count() == 0
    live.evaluate("()=>{save();finish();}")   # neither going on nor getting to the end touches it
    assert live.evaluate(SAVED) == own
    live.click("#again")
    live.click("text=Continue")
    assert live.evaluate("state.items") == ["fork"]
    live.wait_for_function("canAct()")
    live.evaluate("save()")
    assert json.loads(live.evaluate(SAVED))["items"] == ["fork"]


def test_a_jump_works_in_the_middle_of_anything(live):
    """While somebody talks, or offers lines to say: what was going on is dropped."""
    live.goto(live.url + "?debug")
    live.click("text=New Game")
    live.wait_for_function("!!speech")
    live.keyboard.press("F4")
    live.keyboard.press("4")
    live.wait_for_function("canAct()")
    assert live.evaluate("state.room") == "jungle"
    live.evaluate("runScript(()=>CAST.barnaby.talk());0")
    live.wait_for_function("!!speech")
    live.keyboard.press("Escape")
    live.wait_for_selector(".opt")
    live.keyboard.press("F4")
    live.click("#momentList >> text=All set to leave")
    live.wait_for_function("canAct()")
    assert live.evaluate("state.room") == "beach"
    assert live.is_visible("#ui") and not live.is_visible("#dialog")
    live.keyboard.press("F4")
    live.click("#ownGame")
    live.wait_for_selector("#title")
