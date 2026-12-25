"""Fishing off the quay: what comes up, what he keeps, and what he says about it."""


def fish(game, times):
    said = []
    for _ in range(times):
        game.act("use", "water", "rod")
        said.append(game.lines()[-1][1])
    return said


def go_fishing(game):
    game("goTo('dock')")
    game.act("pick", "fishing rod")
    game.lines()


def test_he_keeps_the_junk_and_the_boot(game):
    go_fishing(game)
    fish(game, 3)
    assert game.inventory == ["rod", "seaweed", "fork", "boot"]


def test_after_the_boot_come_a_tin_and_some_bones_to_keep(game):
    go_fishing(game)
    fish(game, 5)
    assert game.inventory == ["rod", "seaweed", "fork", "boot", "tin", "bones"]


def test_then_he_says_something_new_each_time_and_keeps_nothing_more(game):
    go_fishing(game)
    fish(game, 5)
    carried = game.inventory
    said = fish(game, 7)
    assert len(set(said)) == 7, said
    assert game.inventory == carried


def test_a_game_from_before_he_kept_things_can_still_fish_them_up(game):
    go_fishing(game)
    game("Object.assign(state.flags,{seaweed:true,fork:true,boot:true})")
    fish(game, 4)
    assert game.inventory == ["rod", "seaweed", "fork", "tin", "bones"]


def test_the_picture_on_the_hook_is_what_he_talks_about(game):
    go_fishing(game)
    for line in fish(game, 2) + fish(game, 10)[1:]:   # all but the boot
        assert any(word in line.lower() for word in ("seaweed", "tin", "fish", "fork")), line


def test_pruitt_offers_his_rod_only_once(game):
    game("goTo('dock')")
    game.talk("Dockmaster Pruitt", "Is that your fishing rod?", "Goodbye.")
    game.lines()
    game.act("pick", "fishing rod")
    assert [t for who, t in game.lines() if who == "pruitt"] == ["At last. I've been trying to lose that thing for thirty years."]


def test_pruitt_lets_him_take_the_rod_unasked(game):
    game("goTo('dock')")
    game.lines()
    game.act("pick", "fishing rod")
    assert game.lines()[0][1].startswith("Take it if you like.")


def test_the_rod_and_the_barrel_can_both_be_clicked(game):
    game("goTo('dock')")
    assert game("[[212,75],[219,104],[204,100],[198,92]].map(([x,y])=>hotspotAt(x,y).name)") == ["fishing rod", "fishing rod", "barrel", "barrel"]
