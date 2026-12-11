"""The sound effects: made with ElevenLabs from a description, picked by ear, built into the game.

  python tools/sfx.py list                 # the sounds and what they're for (tools/sounds.json)
  python tools/sfx.py takes NAME... [--n 3] [--go]
                                           # new takes of each, in sfx-work/NAME-1.mp3 ...: listen, then
  python tools/sfx.py keep NAME N [--to S] # use take N (only its first S seconds): trimmed, evened out,
                                           # in assets/sfx/NAME.mp3
  python tools/sfx.py build                # write js/audio/sfx-data.js from assets/sfx/ (keep does this)

A sound is described in tools/sounds.json: what to ask for ("text") and about how long ("seconds").
Commands that spend credits only report the cost unless given --go. The game reads the sounds
from js/audio/sfx-data.js, as base64, so it still runs from disk; a sound not made yet is
synthesised instead.
"""
import argparse
import array
import base64
import json
import math
import re
import subprocess
import sys

from voicelib.elevenlabs import call, credits_left
from voicelib.lines import ROOT

SOUNDS = ROOT / "tools" / "sounds.json"
WORK = ROOT / "sfx-work"
OUT = ROOT / "assets" / "sfx"
DATA = ROOT / "js" / "audio" / "sfx-data.js"
LOUDNESS = -20.0          # LUFS: a little under the voices (-18), as they play under them
CREDITS_A_SECOND = 10     # what ElevenLabs charged for sound, as measured


def sounds():
    return json.loads(SOUNDS.read_text())


def takes(names, n, go):
    found = sounds()
    for name in names:
        if name not in found:
            sys.exit(f"No sound called {name}: see tools/sounds.json")
    cost = sum(round(found[name]["seconds"] * CREDITS_A_SECOND) * n for name in names)
    left, _ = credits_left()
    print(f"{n} take(s) each of {', '.join(names)}: about {cost} credits; {left} left")
    if not go:
        print("Nothing made yet: add --go to make them.")
        return
    WORK.mkdir(exist_ok=True)
    for name in names:
        first = 1 + len(list(WORK.glob(f"{name}-*.mp3")))   # new takes are added after the old ones
        for i in range(first, first + n):
            audio = call("POST", "/v1/sound-generation?output_format=mp3_44100_128",
                         {"text": found[name]["text"], "duration_seconds": found[name]["seconds"], "prompt_influence": 0.5})
            (WORK / f"{name}-{i}.mp3").write_bytes(audio)
            print(f"sfx-work/{name}-{i}.mp3")
    print(f"{credits_left()[0]} credits left")


def loudness(take, cut, filters):
    """Integrated loudness in LUFS of the take after filters."""
    log = subprocess.run(["ffmpeg", "-nostats", "-hide_banner", *cut, "-i", str(take), "-af", filters + "ebur128",
                          "-f", "null", "-"], capture_output=True, text=True, check=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", log)[-1])


RATE = 24000
MP3 = ["-ac", "1", "-ar", str(RATE), "-b:a", "48k"]
FADE, PAD = 1.5, 0.25     # a loop's end crossfades into its start over FADE s; PAD s of it either side


def keep(name, n, upto=None):
    """A one-off sound: silence trimmed off both ends, a short fade in and out so it never clicks,
    evened out to LOUDNESS. A loop (\"loop\" in sounds.json): evened out, its end crossfaded into
    its start so it repeats without a seam, with PAD s of the loop either side of it, as an mp3
    can begin with a few ms of padding; the game loops between PAD and PAD + the loop's length."""
    take = WORK / f"{name}-{n}.mp3"
    if not take.exists():
        sys.exit(f"No take {take.name} in sfx-work/")
    OUT.mkdir(parents=True, exist_ok=True)
    cut = ["-t", str(upto)] if upto else []
    target, meta = OUT / f"{name}.mp3", OUT / f"{name}.json"
    if sounds()[name].get("loop"):
        gain = LOUDNESS - loudness(take, cut, "")
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", *cut, "-i", str(take), "-af", f"volume={gain:.2f}dB",
                              "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-"], capture_output=True, check=True).stdout
        a, f, p = array.array("h", raw), int(FADE * RATE), int(PAD * RATE)
        # the loop: the take without its last FADE s, whose first FADE s fade in while the last fade out
        body = [a[k] * math.sin(k / f * math.pi / 2) + a[len(a) - f + k] * math.cos(k / f * math.pi / 2) for k in range(f)]
        body += a[f:len(a) - f]
        whole = body[-p:] + body + body[:p]
        pcm = array.array("h", (max(-32768, min(32767, round(v))) for v in whole)).tobytes()
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-i", "-",
                        *MP3, str(target)], input=pcm, check=True)
        loop = len(body) / RATE
        meta.write_text(json.dumps({"loop": [PAD, round(PAD + loop, 3)]}))
    else:
        trim = ("silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                "silenceremove=start_periods=1:start_threshold=-50dB,areverse,")
        gain = LOUDNESS - loudness(take, cut, trim)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *cut, "-i", str(take), "-af",
                        f"{trim}volume={gain:.2f}dB,afade=t=in:d=0.01,areverse,afade=t=in:d=0.03,areverse,"
                        "alimiter=limit=0.89:level=false", *MP3, str(target)], check=True)
        if meta.exists():
            meta.write_text("{}")
    print(f"assets/sfx/{name}.mp3 from take {n}" + (f", its first {upto} s" if upto else ""))
    build()


def build():
    data = {f.stem: base64.b64encode(f.read_bytes()).decode() for f in sorted(OUT.glob("*.mp3"))}
    meta = {f.stem: json.loads(f.read_text()) for f in sorted(OUT.glob("*.json"))}
    loops = {name: m["loop"] for name, m in meta.items() if "loop" in m}
    DATA.write_text('"use strict";\n\n// Generated by tools/sfx.py: sound name -> its mp3, base64, so the game can decode it\n'
                    "// from disk. Made with ElevenLabs from the descriptions in tools/sounds.json.\n"
                    f"const SFX_DATA={json.dumps(data, sort_keys=True, separators=(',', ':'))};\n"
                    "// Loops: where in the sound the loop starts and ends, in seconds.\n"
                    f"const SFX_LOOPS={json.dumps(loops, sort_keys=True, separators=(',', ':'))};\n")
    print(f"js/audio/sfx-data.js: {len(data)} sounds, {DATA.stat().st_size // 1024} KB")


def main(args):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("list")
    make = commands.add_parser("takes")
    make.add_argument("names", nargs="+")
    make.add_argument("--n", type=int, default=3)
    make.add_argument("--go", action="store_true")
    use = commands.add_parser("keep")
    use.add_argument("name")
    use.add_argument("take", type=int)
    use.add_argument("--to", type=float)
    commands.add_parser("build")
    a = parser.parse_args(args)
    if a.command == "list":
        for name, s in sounds().items():
            print(f"{name:10} {s['seconds']:>4} s  {s['use']}")
    elif a.command == "takes":
        takes(a.names, a.n, a.go)
    elif a.command == "keep":
        keep(a.name, a.take, a.to)
    else:
        build()


if __name__ == "__main__":
    main(sys.argv[1:])
