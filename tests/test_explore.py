"""The whole game played through: every action in every reachable state (see tools/explore.js)."""


def test_every_state_is_reached_without_errors(explored):
    # the explorer stops with the room, action and state if any action fails
    assert explored["states"] > 10000, explored["states"]


def test_the_game_can_always_still_be_won(explored):
    """No dead ends: from every state you can get into, the boat can still leave."""
    assert not explored["stuck"], f"{explored['stuck']} states can't be won from, e.g. {explored['stuckExamples']}"


def test_every_action_says_or_does_something(explored):
    assert not explored["silent"], f"these do nothing at all: {explored['silent'][:10]}"
