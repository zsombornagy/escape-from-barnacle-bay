"""The voice-over of a later game, in a folder of its own: part two, in secret/, unless --game says another. Its lines are read straight from its files: whatever is in
double quotes is spoken, by whoever the call it's in names (tell, say, greet, of), or else by the hero.

  python tools/secret.py lines          # collect the script; prints how much is new
  python tools/secret.py speak          # speak what's new or changed (spends credits)
  python tools/secret.py build          # master the takes into secret/assets/voice/ and write the manifest
  python tools/secret.py redo ID...     # speak those clips again, with another seed
  python tools/secret.py --game FOLDER lines   # the same for the game in that folder

Lines that an earlier game already has are taken from there. Nothing here prints dialogue.
"""
import json
import re
import shutil
import sys
from concurrent.futures import ThreadPoolExecutor

from voicelib import elevenlabs, mastering, mouths
from voicelib.lines import ROOT, line_id

FIRST = ROOT / "voice-work"
GAME, WORK, EARLIER = ROOT / "secret", FIRST / "secret", [FIRST]   # its folder, its takes, and those of the games before it
SPEAKING = ("tell", "say", "greet", "of")
UNVOICED = {"goat", "seagull", "goose", "owl", "kitten", "sheep", "dog", "crow"}
TOKEN = re.compile(r"""//[^\n]*|/\*.*?\*/|"(?:[^"\\]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`|\w+\s*\(|again:\[|[()\[\]]""", re.S)
CAST = re.compile(r"(?:defineCharacter|recast)\('(\w+)'")


def use_game(folder):
    """Work on the game in that folder from here on."""
    global GAME, WORK, EARLIER
    if not (ROOT / folder / "index.html").is_file():
        sys.exit(f"There's no game in {folder}/")
    GAME, WORK = ROOT / folder, FIRST / folder
    EARLIER = [FIRST] if folder == "secret" else [FIRST, FIRST / "secret"]


def spoken(source, cast, hero="fennimore"):
    """Every (speaker, line) in one of the game's files."""
    found, stack = [], [("", hero)]   # what's open: the bracket or call, and who speaks in it
    who_defined = hero
    for m in TOKEN.finditer(source):
        t = m.group()
        if t.startswith(("//", "/*", "`")):
            continue
        if t[0] == '"':
            found.append((stack[-1][1], json.loads(t)))
        elif t[0] == "'":
            name = t[1:-1]
            if stack[-1][0] in SPEAKING and name in cast:
                stack[-1] = (stack[-1][0], name)
            elif stack[-1][0] in ("defineCharacter", "recast"):
                who_defined = name if name in cast else who_defined
        elif t == "again:[":
            stack.append(("[", who_defined))
        elif t[-1] == "(" and len(t) > 1:
            call = t[:-1].strip()
            stack.append((call, hero if call in SPEAKING or call in ("defineCharacter", "recast", "conversation") else stack[-1][1]))
        elif t in "([":
            stack.append((t, stack[-1][1]))
        else:
            stack.pop()
    assert len(stack) == 1, "brackets don't match"
    return found


def collect():
    """The lines in its files, and those it takes over from the first game: the general answers and the again lines."""
    from browser import chromium
    with chromium() as browser:
        page = browser.new_page()
        page.goto((GAME / "index.html").as_uri())
        cast, borrowed = page.evaluate("""()=>{const out=[],hero=t=>{if(typeof t==='string')out.push(['fennimore',t]);else for(const k in t)hero(t[k]);};
          hero(REPLIES);for(const id in CAST)for(const t of CAST[id].again||[])out.push([id,t]);return [Object.keys(CAST),out];}""")
    lines = {tuple(b) for b in borrowed}
    for path in sorted(GAME.glob("js/**/*.js")):
        if path.parent.name != "polish" and not path.name.startswith(("voice-", "music")):   # notes are in double quotes too
            lines |= set(spoken(path.read_text(), cast))
    return sorted(l for l in lines if l[0] not in UNVOICED)


def said(text):
    """What to send for a line: as in the first game, and form numbers read as "twelve C"."""
    return re.sub(r"(\d+)-([A-Z])\b", r"\1 \2", elevenlabs.spoken(text))


def lines():
    WORK.mkdir(parents=True, exist_ok=True)
    found = collect()
    cfg, new = elevenlabs.config(), []
    for who, text in found:
        name = line_id(who, text)
        for ext in ("wav", "json"):   # an earlier game may have it already
            for before in EARLIER:
                if (before / f"{name}.{ext}").exists() and not (WORK / f"{name}.{ext}").exists():
                    shutil.copy2(before / f"{name}.{ext}", WORK / f"{name}.{ext}")
        if not (WORK / f"{name}.wav").exists():
            new.append((who, text))
    (WORK / "lines.json").write_text(json.dumps(found))
    print(f"{len(found)} lines, {sum(len(t) for _, t in found)} characters; "
          f"{len(new)} to speak, about {sum(len(said(t)) for _, t in new)} credits")
    unknown = sorted({w for w, _ in found} - set(cfg["voices"]))
    if unknown:
        print("no voice yet:", ", ".join(unknown))
    return new


def speak(todo, seed=7):
    cfg = elevenlabs.config()

    def one(line):
        who, text = line
        words, name = said(text), line_id(who, text)
        seconds = elevenlabs.tts(cfg, who, words, WORK / f"{name}.wav", seed)
        (WORK / f"{name}.json").write_text(json.dumps({"who": who, "engine": "elevenlabs", "seed": seed,
            "voice": elevenlabs.fingerprint(cfg, who, words), "seconds": round(seconds, 2)}))
    with ThreadPoolExecutor(3) as pool:   # as many at a time as the plan allows
        for n, _ in enumerate(pool.map(one, todo), 1):
            if n % 25 == 0 or n == len(todo):
                print(f"{n}/{len(todo)}", flush=True)


def main(command, rest):
    mastering.OUT, mastering.MANIFEST = GAME / "assets" / "voice", GAME / "js" / "voice-manifest.js"
    mouths.CLIPS, mouths.OUT = mastering.OUT, GAME / "js" / "voice-mouths.js"
    if command == "lines":
        lines()
    elif command == "speak":
        speak(lines())
    elif command == "build":
        mastering.build(WORK)
        mouths.build()
    elif command == "redo":
        for who, text in json.loads((WORK / "lines.json").read_text()):
            meta = WORK / f"{line_id(who, text)}.json"
            if meta.stem in rest:
                speak([(who, text)], json.loads(meta.read_text()).get("seed", 7) + 1)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    if sys.argv[1:2] == ["--game"]:
        use_game(sys.argv[2] if len(sys.argv) > 2 else "")
        del sys.argv[1:3]
    main(sys.argv[1] if len(sys.argv) > 1 else "", sys.argv[2:])
