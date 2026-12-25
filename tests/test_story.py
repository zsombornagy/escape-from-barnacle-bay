"""The story, played through the game's own actions."""
import re
from pathlib import Path

import pytest

GOODBYE = "Goodbye."
HARNESS = Path(__file__).resolve().parent / "harness.js"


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
    game.go("path to the docks", "the docks")
    game.act("pick", "fishing rod")
    for _ in range(3):   # seaweed, a fork, the boot
        assert "boot" not in game.inventory
        game.act("use", "water", "rod")
    game.talk("Dockmaster Pruitt", "I need to leave", GOODBYE)
    game.go("Rusty Anchor tavern")   # to hear of Captain Hardtack, or there's nothing to ask Barnaby
    game.go("door")
    game.go("path to the beach", "the beach")
    game.go("jungle path", "the jungle")
    game.act("give", "old hermit", "boot")
    game.act("give", "old hermit", "form")
    game.talk("old hermit", "Do you know the captain with the Boast Battles?", GOODBYE)
    game.go("path to the beach", "the beach")
    game.go("path to the docks", "the docks")
    game.go("Quibble's Curios")
    game.act("give", "Mr Quibble", "coin")
    game.go("door")
    game.go("Rusty Anchor tavern")
    game.act("give", "parrot", "biscuit")


def test_the_whole_game_can_be_won(game):
    learn_comebacks(game)
    assert {game.flags.get(k) for k in ("know_c1", "know_c2", "know_c3")} == {True}
    game.talk("Captain Hardtack", "Who are you?", "What's a Boast Battle?", "I challenge you", "garden hose",
              "trying so hard not to laugh", "running away")   # and that ends the conversation
    assert "compass" in game.inventory
    game.go("door")
    game.act("give", "Dockmaster Pruitt", "sform")
    assert {"key", "oars"} <= set(game.inventory)
    game.go("path to the beach", "the beach")
    game.act("use", "dinghy", "cork")
    game.act("use", "padlock", "key")
    game.act("push", "dinghy")
    assert game("ended") is True
    assert game.page.is_visible("#end")


def test_quibble_greets_his_first_customer_at_the_door(game):
    game.lines()
    game("goTo('shop')")
    assert [t[:11] for _, t in game.lines()] == ["A customer!"]
    game.talk("Mr Quibble", GOODBYE)
    assert game.lines()[0][0] == "fennimore"   # no second greeting
    game.go("door", "Quibble's Curios")
    assert game.lines() == []
    game.talk("Mr Quibble", GOODBYE)
    assert game.lines()[0][1].startswith("Back so soon?")


def test_quibble_remembers_his_welcome_after_a_reload(game, page):
    game("runScript(()=>goTo('shop'))")
    page.reload()
    page.click("text=Continue")
    page.add_script_tag(path=str(HARNESS))   # it went with the page
    game.talk("Mr Quibble", GOODBYE)
    assert not any(who == "quibble" for who, _ in game.lines()), "he has just welcomed you"


def test_quibble_notices_you_left_and_came_back(game):
    for room in ("shop", "dock", "shop"):
        game("r=>runScript(()=>goTo(r))", room)
    game.lines()
    game.talk("Mr Quibble", GOODBYE)
    assert ["quibble", "Back so soon? I knew you couldn't resist."] in [list(l) for l in game.lines()]


def test_the_boat_needs_everything(game):
    game.act("push", "dinghy")
    assert "hole" in game.lines()[-1][1]


def test_a_wrong_comeback_loses_the_battle(game):
    game("goTo('tavern')")
    game.talk("Captain Hardtack", "Who are you?", "What's a Boast Battle?", "I challenge you", {"not": ["garden hose"]})
    assert not game.flags.get("won")
    assert "compass" not in game.inventory


def test_the_battle_ends_the_conversation_even_with_questions_left(game):
    learn_comebacks(game)
    game("state.flags.knowBattle=true;goTo('tavern')")
    game.talk("Captain Hardtack", "I challenge you", {"not": ["garden hose"]})   # lost
    assert game.lines()[-1][1].startswith("Come back when")
    game.talk("Captain Hardtack", "I challenge you", "garden hose", "trying so hard not to laugh", "running away")
    assert game.lines()[-1] == ["fennimore", "Got the compass!"]


def hardtack_options(game, flags):
    """What you can ask Hardtack, knowing what the flags say."""
    return game("""async flags=>{Object.assign(state.flags,flags);let seen;const c=choose;
        choose=async l=>{seen=l;return l.length-1;};await T.act('talk','Captain Hardtack');choose=c;return seen;}""", flags)


def test_the_boast_battle_is_asked_about_only_once_heard_of(game):
    game("goTo('tavern')")   # Hardtack greets you with it on the way in
    heard = " ".join(hardtack_options(game, {}))
    assert "What's a Boast Battle?" in heard and "win" not in heard and "challenge" not in heard
    unheard = " ".join(hardtack_options(game, {"heardBattle": False}))
    assert "Boast Battle" not in unheard and "win" not in unheard
    known = " ".join(hardtack_options(game, {"knowBattle": True}))
    assert "What do I get if I win?" in known and "challenge" in known


def test_each_way_of_hearing_of_the_boast_battle(game):
    for room, who, ask in [("tavern", "Captain Hardtack", ["Who are you?"]), ("tavern", "Molly", ["What's the story with the big fellow in the hat?"]),
                           ("shop", "Mr Quibble", ["What do you sell?", "Five hundred doubloons for a compass?!"])]:
        game(f"state.flags.heardBattle=false;goTo('{room}')")
        game.talk(who, *ask, GOODBYE)
        assert game.flags.get("heardBattle"), who


def test_barnaby_is_asked_about_hardtack_only_once_heard_of(game):
    game("goTo('jungle')")
    ask = """async()=>{let seen;const c=choose;choose=async l=>{seen=l;return l.length-1;};
        await T.act('talk','old hermit');choose=c;return seen.join(' ');}"""
    assert "Boast Battles" not in game(ask)
    game("state.flags.heardBattle=true")
    assert "Do you know the captain with the Boast Battles?" in game(ask)


def test_people_go_by_name_once_he_has_heard_it(game):
    called = """()=>Object.fromEntries(Object.values(ROOMS).flatMap(r=>r.hotspots)
        .filter(h=>h.person&&h.person!=='parrot').map(h=>[h.person,nameOf(h)]))"""
    assert game(called) == {"pruitt": "dockmaster", "hardtack": "loud pirate", "molly": "bartender",
                            "quibble": "Mr Quibble", "barnaby": "old hermit"}   # Quibble's is on his shop
    game("goTo('tavern')")
    game.talk("Molly", "Who are you?", "big fellow", "Almost undefeated?", "off this island", GOODBYE)
    assert game(called) == {"pruitt": "Dockmaster Pruitt", "hardtack": "Captain Hardtack", "molly": "Molly",
                            "quibble": "Mr Quibble", "barnaby": "Old Barnaby"}


def test_he_uses_no_name_before_he_has_heard_it(game):
    """Everything he can say about anything at the start, and on the way to finding the boot."""
    lines = game("""async()=>{state.items=['rod','boot','biscuit','coin'];
        return (await T.tryEverything()).flatMap(tried=>tried[4]);}""")
    game("goTo('dock');state.flags.rod=true;take('rod')")
    for _ in range(3):
        game.act("use", "water", "rod")
    his = [t for who, t in lines + game.lines() if who == "fennimore"]
    assert len(his) > 50
    assert not [t for t in his if re.search("Pruitt|Hardtack|Molly|Barnaby", t)]


def test_a_question_is_asked_once_in_a_conversation(game):
    """Then it's gone until the next one; and when only the goodbye is left, it says itself."""
    game("goTo('tavern')")
    game.lines()
    seen = """async pick=>{const seen=[],c=choose;choose=async l=>{seen.push(l);return pick?0:l.length-1;};
        await T.act('talk','Molly');choose=c;return seen;}"""
    offered = game(seen, True)   # always the first question, until there are none
    for n, (before, after) in enumerate(zip(offered, offered[1:])):
        assert before[0] not in [q for later in offered[n + 1:] for q in later]
    assert offered[-1] != [GOODBYE] and len(offered[-1]) == 2
    assert game.lines()[-1] == ["fennimore", GOODBYE]
    assert offered[0][0] in game(seen, False)[0]   # back again next time


def test_quibble_is_asked_about_his_wares_only_once_seen(game):
    game("goTo('shop')")
    ask = """async()=>{let seen;const c=choose;choose=async l=>{seen=l;return l.length-1;};
        await T.act('talk','Mr Quibble');choose=c;return seen.join(' ');}"""
    assert "compass" not in game(ask) and "biscuit" not in game(ask)
    game.act("look", "glass case")
    assert "compass" in game(ask) and "biscuit" not in game(ask)
    game.act("look", "biscuit jar")
    assert "biscuit" in game(ask)


def test_a_question_asked_again_gets_a_word_about_it(game):
    """In a later conversation, and only if the answer is the same one."""
    def ask(who, question):
        game.lines()
        game.talk(who, question, GOODBYE)
        lines = game.lines()
        asked = next(i for i, (w, t) in enumerate(lines) if w == "fennimore" and question in t)
        return [t for w, t in lines[asked + 1:-1]]
    game("goTo('tavern')")
    again = game("CAST.molly.again")
    first = ask("Molly", "What's good here?")
    assert [ask("Molly", "What's good here?") for _ in range(4)] == [[a] + first for a in (again * 2)[:4]]
    other = ask("Molly", "Does your parrot talk?")   # a first time for this one
    assert other[0] not in again
    game("goTo('jungle')")
    glum = ask("old hermit", "Why so glum?")
    game("state.flags.happy=true")
    cheered = ask("old hermit", "Why so glum?")
    assert cheered != glum and cheered[0] not in game("CAST.barnaby.again")
    game("state.flags.happy=false;state.flags.heardBattle=true")   # nor when he only refuses
    for question in ("Do you know the captain with the Boast Battles?",) * 2:
        assert ask("old hermit", question)[0] not in game("CAST.barnaby.again")
    game("goTo('shop')")   # some questions have just one that fits
    fits = game("CAST.quibble.again")[0]
    game.act("look", "glass case")
    for times in range(3):
        assert (ask("Mr Quibble", "Five hundred doubloons")[0] == fits) == (times > 0)
    game("goTo('tavern');state.flags.knowBattle=true")
    for _ in range(2):   # a challenge is not a question
        game.lines()
        game.talk("Captain Hardtack", "I challenge you", {"not": ["garden hose"]})
        assert not set(game("CAST.hardtack.again")) & {t for _, t in game.lines()}


def test_using_something_on_someone_gives_it_to_them(game):
    game("take('coin');goTo('shop')")
    game.act("use", "Mr Quibble", "coin")
    assert game.inventory == ["biscuit"]
    game("goTo('tavern')")
    game.act("use", "parrot", "biscuit")
    assert game.flags.get("fed")
    game("take('stick');take('coconut');goTo('beach')")
    game.lines()
    game.act("use", "crab", "stick")   # it has something of its own for this
    assert "poke" in game.lines()[0][1]
    game.act("use", "crab", "coconut")
    assert game.flags.get("crabGone")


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
