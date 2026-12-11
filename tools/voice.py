"""The voice-over: find the lines, speak the new or changed ones with ElevenLabs, build the clips.

After changing any game text, run:
  python tools/voice.py update          # what it would cost; add --go to speak and build

Or step by step:
  python tools/voice.py lines           # collect the script from the game (needs Playwright)
  python tools/voice.py speak [WHO...] [--go]   # speak every line that is new or changed
  python tools/voice.py build           # master the takes into assets/voice/ and write the manifest
  python tools/voice.py mouths          # measure the clips for the speakers' mouths (build does this too)

Casting and auditioning:
  python tools/voice.py credits                    # credits used and left
  python tools/voice.py design WHO... [--describe TEXT] [--model ID] [--preview TEXT]
                                                    # three candidate voices each, in voice-samples/design/
  python tools/voice.py keep WHO N [--keep-old]    # make candidate N WHO's voice
  python tools/voice.py sample [WHO...] [--go]     # a few real lines per voice, in voice-samples/lines/
  python tools/voice.py redo ID... [--go]          # speak those clips again, with another seed

Takes are kept in voice-work/ (git-ignored). Commands that spend credits only report the cost
unless given --go. Nothing prints dialogue, so running these spoils nothing.
"""
import json
import sys

from voicelib import elevenlabs, mouths
from voicelib.lines import ROOT, collect
from voicelib.mastering import build

WORK = ROOT / "voice-work"


def lines():
    WORK.mkdir(exist_ok=True)
    found = collect()
    (WORK / "lines.json").write_text(json.dumps(found))
    print(len(found), "lines")


def main(command, rest):
    go = "--go" in rest
    if command == "lines":
        lines()
    elif command == "speak":
        elevenlabs.speak(WORK, rest)
    elif command == "build":
        build(WORK)
        mouths.build()
    elif command == "mouths":
        mouths.build()
    elif command == "update":
        lines()
        elevenlabs.speak(WORK, rest)
        if go:
            build(WORK)
            mouths.build()
    elif command == "credits":
        elevenlabs.show_credits()
    elif command == "design":
        opts = {k: rest[rest.index("--" + k) + 1] for k in ("describe", "model", "preview") if "--" + k in rest}
        names = [a for a in rest if not a.startswith("--") and a not in opts.values()]
        if not names:
            sys.exit("Name the speakers to design, e.g. P hard barn")
        elevenlabs.design(names, opts.get("describe"), opts.get("model"), opts.get("preview"))
    elif command == "keep":
        elevenlabs.keep(rest[0], int(rest[1]), "--keep-old" in rest)
    elif command == "sample":
        elevenlabs.sample(WORK, rest)
    elif command == "redo":
        elevenlabs.redo(WORK, [a for a in rest if a != "--go"], go)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "", sys.argv[2:])
