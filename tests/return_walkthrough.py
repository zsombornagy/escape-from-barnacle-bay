"""SPOILERS: the whole of part three, step by step. Each step is (room, verb, thing[, item], *what he says)."""
STEPS = [
    # the first island: the way into the tower
    ("bakery", "pick", "crumbs"),
    ("square", "give", "goose", "crumbs"),
    ("square", "pick", "key"),
    ("square", "use", "tower door", "towerkey"),
    # the cog
    ("workshop", "pick", "middle cog"),
    ("tower", "use", "empty axle", "cogM"),
    # the weight
    ("quay", "pick", "anchor"),
    ("bakery", "use", "bucket", "anchor"),
    ("quay", "use", "pump", "bucket"),
    ("tower", "use", "hook", "water"),
    # the owls
    ("quay", "push", "pump"),
    ("quay", "pick", "umbrella"),
    ("square", "give", "the Mayor", "umbrella"),
    ("tower", "use", "window", "hat"),
    ("tower", "push", "pendulum"),
    ("quay", "use", "my boat"),
    # what comes next isn't there yet
    ("nextisland", "look", "horizon"),
]
