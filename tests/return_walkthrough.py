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
    # the second island: into the dream
    ("belly", "pick", "cup"),
    ("belly", "pick", "kettle"),
    ("belly", "pick", "wooden spoon"),
    ("belly", "pick", "blue flowers"),
    ("face", "use", "nose", "kettle"),
    ("item", "use", "cup", "flower"),
    ("item", "use", "flowercup", "hot"),
    ("ear", "pick", "glowing mushroom"),
    ("ear", "use", "mossy bed", "tea"),
    ("dream", "use", "door"),
    # light
    ("hand", "give", "Pim", "shroom"),
    ("face", "use", "eye", "lantern2"),
    # warmth
    ("belly", "pick", "tablecloth"),
    ("hand", "use", "flag", "cloth2"),
    ("feet", "use", "bare foot", "sock"),
    # and something to eat
    ("belly", "use", "crook", "spoon2"),
    ("face", "use", "beehive", "crook"),
    ("ear", "use", "mossy bed"),
    ("dream", "talk", "Bo", None, "a cook", "kind boy", "had soup"),
    ("hand", "use", "my boat"),
    # what comes next isn't there yet
    ("nextisland", "look", "horizon"),
]
