"""SPOILERS: the whole of part two, step by step. Each step is (room, verb, thing[, item], *what he says)."""
STEPS = [
    # getting Quibble out of his shop
    ("tavern", "pick", "green feather"),
    ("dock", "use", "barrel", "feather"),
    ("dock", "pick", "crate of forms"),
    ("item", "use", "complaint", "quill", "Mr Quibble."),
    ("dock", "give", "Inspector Grimsby", "filled"),
    ("shop", "talk", "shrunken head"),
    # the fork
    ("tavern", "pick", "bent fork"),
    ("tavern", "talk", "Captain Hardtack", None, "REALLY wrestle", "Goodbye"),
    ("tavern", "use", "chair", "fork"),
    # the knife
    ("shop", "pick", "biscuit jar"),
    ("tavern", "give", "parrot", "biscuit"),
    ("wreck", "give", "Granny", "polly"),
    # the spoon
    ("beach", "pick", "fish bones"),
    ("graveyard", "give", "Mortimer", "bones"),
    ("beach", "pick", "coconut"),
    ("item", "use", "coconut", "spade"),
    ("beach", "use", "pot of soup", "bowl"),
    ("beach", "give", "Wilf", "soup"),
    ("lighthouse", "give", "Agatha", "log"),
    # the tomb
    ("graveyard", "use", "tomb door", "sfork"),
    ("graveyard", "use", "tomb door", "knife"),
    ("graveyard", "use", "tomb door", "spoon"),
    ("graveyard", "use", "tomb door", "percy"),
    ("crypt", "pick", "silver fork"),
    # the socks
    ("dock", "pick", "crate of forms"),
    ("ledge", "give", "goat", "complaint"),
    ("ledge", "use", "goat", "sfork"),
    ("lighthouse", "give", "Agatha", "wool"),
    ("jungle", "give", "Old Barnaby", "socks"),
    ("ledge", "use", "iron door", "key"),
    # the soup
    ("kitchen", "look", "recipe on the wall"),
    ("graveyard", "pick", "old lantern"),
    ("lighthouse", "use", "great lamp", "lantern"),
    ("dock", "talk", "Dockmaster Pruitt", None, "ever cry", "Goodbye"),
    ("dock", "talk", "Inspector Grimsby", None, "31-T", "Goodbye"),
    ("dock", "give", "Dockmaster Pruitt", "tearform"),
    ("dock", "use", "Dockmaster Pruitt", "ladle"),
    ("dock", "give", "Mr Quibble", "percy"),
    ("shop", "pick", "stuffed swordfish"),
    ("wreck", "talk", "Granny", None, "sing to him", "Goodbye"),
    ("tavern", "talk", "Captain Hardtack", None, "sing you something"),
    ("tavern", "pick", "shelf of bottles"),
    ("kitchen", "use", "fireplace", "flame"),
    ("kitchen", "use", "giant pot", "swordfish"),
    ("kitchen", "use", "giant pot", "tear"),
    ("kitchen", "use", "giant pot", "donot"),
    # the inspector
    ("kitchen", "talk", "Inspector Grimsby", None, "read it", "moment"),
    ("kitchen", "use", "fireplace", "ledger", "What island?", "never counted", "just weather"),
]
