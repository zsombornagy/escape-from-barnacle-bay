"""Every verb on everything, in every room, at the start and near the end of the game."""
from test_story import learn_comebacks


def quiet_is_fine(room, verb, name, item, exits):
    """Walking, going through a way out, and picking an item for Use or Give say nothing."""
    return verb == "walk" or (room and name in exits and verb in ("open", "use") and not item) \
        or (not room and verb in ("use", "give") and not item)


def check(game, results):
    exits = set(game("T.exits()"))
    assert len(results) > 300
    for room, verb, name, item, said in results:
        assert said or quiet_is_fine(room, verb, name, item, exits), f"silence for {verb} {name} {item or ''} in {room}"
        for who, text in said:
            assert text.strip() and "undefined" not in text, (room, verb, name, item, text)


def test_everything_at_the_start(game):
    check(game, game("T.tryEverything()"))


def test_everything_with_full_pockets(game):
    learn_comebacks(game)
    check(game, game("T.tryEverything()"))
