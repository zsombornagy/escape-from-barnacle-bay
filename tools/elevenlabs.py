"""Voice-over with ElevenLabs (https://elevenlabs.io): design voices, audition them, speak the script.

Voices and settings live in tools/voices.json; tools/voice_directions.json can rewrite how a line is
spoken (eleven_v3 tags like [laughs]) without changing the game text. The API key is read from ELEVENLABS_API_KEY or from
.elevenlabs-key in the project folder (git-ignored). Needs only ffmpeg and the Python standard library.
Clips go to the same work folder as the Chatterbox generator, so `generate_voices.py build` publishes them.

Usage:
  python tools/elevenlabs.py credits                      # credits used and left
  python tools/elevenlabs.py design WHO... [--describe TEXT] [--model ID] [--preview TEXT] # three more candidate voices each, in voice-samples/design/
  python tools/elevenlabs.py keep WHO N [--keep-old]      # save candidate N as WHO's voice, replacing (and deleting) the old one
  python tools/elevenlabs.py sample WORK_DIR [WHO...] [--go]   # a few real lines per voice, in voice-samples/lines/
  python tools/elevenlabs.py speak WORK_DIR [WHO...] [--go]    # every line that is new or changed
  python tools/elevenlabs.py redo WORK_DIR ID... [--go]    # speak those clips again, with another seed
`sample`, `speak` and `redo` only report what they would cost unless given --go. Prints no dialogue.
"""
import base64
import hashlib
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
import wave
from pathlib import Path

from generate_voices import line_id

ROOT = Path(__file__).resolve().parent.parent
CONFIG = Path(__file__).resolve().parent / "voices.json"
DIRECTIONS = Path(__file__).resolve().parent / "voice_directions.json"
SAMPLES = ROOT / "voice-samples"
API = "https://api.elevenlabs.io"
RATE = 24000


def api_key():
    key = os.environ.get("ELEVENLABS_API_KEY") or ""
    path = ROOT / ".elevenlabs-key"
    if not key and path.exists():
        key = path.read_text().strip()
    if not key:
        sys.exit("No API key: put it in .elevenlabs-key in the project folder, or set ELEVENLABS_API_KEY.")
    return key


def call(method, path, body=None):
    request = urllib.request.Request(API + path, method=method, headers={"xi-api-key": api_key()},
                                     data=None if body is None else json.dumps(body).encode())
    if body is not None:
        request.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(request, timeout=300) as response:
            data = response.read()
            return json.loads(data) if response.headers.get_content_type() == "application/json" else data
    except urllib.error.HTTPError as e:
        sys.exit(f"ElevenLabs refused {method} {path.split('?')[0]}: HTTP {e.code} {e.read().decode(errors='replace')[:500]}")


def config():
    return json.loads(CONFIG.read_text())


def save_config(cfg):
    CONFIG.write_text(json.dumps(cfg, indent=2, ensure_ascii=False) + "\n")


def credits_left():
    sub = call("GET", "/v1/user/subscription")
    return sub["character_limit"] - sub["character_count"], sub


def show_credits():
    left, sub = credits_left()
    print(f"{sub['tier']} plan: {sub['character_count']} of {sub['character_limit']} credits used, {left} left; "
          f"{sub.get('voice_slots_used', '?')} of {sub.get('voice_limit', '?')} voice slots used")


def to_mp3(source, target):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(source), str(target)], check=True)


def design(names, description=None, model=None, preview=None):
    """Adds three candidates per speaker, numbered after any already made."""
    cfg = config()
    folder = SAMPLES / "design"
    folder.mkdir(parents=True, exist_ok=True)
    for who in names:
        v = cfg["voices"][who]
        described = description or v["description"]
        result = call("POST", "/v1/text-to-voice/design?output_format=mp3_44100_128", {
            "voice_description": described, "text": preview or v["preview"], "model_id": model or cfg["design_model_id"]})
        listing = folder / f"{who}.json"
        made = json.loads(listing.read_text()) if listing.exists() else []
        made = [m if isinstance(m, dict) else {"id": m, "description": v["description"]} for m in made]
        first = len(made) + 1
        for candidate in result["previews"]:
            made.append({"id": candidate["generated_voice_id"], "description": described})
            (folder / f"{who}-{len(made)}.mp3").write_bytes(base64.b64decode(candidate["audio_base_64"]))
        listing.write_text(json.dumps(made, indent=1))
        print(f"{who}: candidates {first}..{len(made)} in voice-samples/design/")


def keep(who, n, keep_old=False):
    """Saves candidate n as the speaker's voice, deleting the voice it replaces unless asked to keep it."""
    cfg = config()
    v = cfg["voices"][who]
    made = json.loads((SAMPLES / "design" / f"{who}.json").read_text())
    made = [m if isinstance(m, dict) else {"id": m, "description": v["description"]} for m in made]
    chosen = made[n - 1]
    saved = call("POST", "/v1/text-to-voice", {
        "voice_name": v["name"], "voice_description": chosen["description"], "generated_voice_id": chosen["id"],
        "played_not_selected_voice_ids": [m["id"] for m in made if m is not chosen]})
    old = v["voice_id"]
    v["voice_id"], v["description"] = saved["voice_id"], chosen["description"]
    save_config(cfg)
    if old and not keep_old:
        call("DELETE", f"/v1/voices/{old}")
    print(f"{who}: saved candidate {n} as '{v['name']}'" + (f", old voice {old} kept" if keep_old else ", old voice deleted" if old else ""))


def directions():
    """Game text -> what to send instead, e.g. with eleven_v3 tags such as [laughs]. Unused entries are harmless."""
    return json.loads(DIRECTIONS.read_text()) if DIRECTIONS.exists() else {}


def plain(text):
    """The game text made speakable: stage sounds and capitals are read as words."""
    text = text.replace("*", "").replace("7-B", "seven B").replace("—", ", ")
    # Short shouted words could be spelled out letter by letter; longer ones keep their capitals for emphasis.
    text = re.sub(r"\b[A-Z]{2,4}\b", lambda m: m.group().capitalize(), text)
    return re.sub(r"\s+", " ", text).strip()


def spoken(text):
    return directions().get(text) or plain(text)


def settings(cfg, who):
    v = cfg["voices"][who]
    return {"model_id": v.get("model_id", cfg["model_id"]), **cfg["settings"], **v.get("settings", {})}


def fingerprint(cfg, who, said):
    """Changes whenever a line's voice, settings or spoken form change, so it is spoken again."""
    v = cfg["voices"][who]
    data = json.dumps([v["voice_id"], settings(cfg, who), v.get("pitch", 0), said], sort_keys=True)
    return hashlib.sha1(data.encode()).hexdigest()[:12]


def tts(cfg, who, said, target, seed=7):
    """Speak one line (already in spoken form) into a trimmed mono WAV and return its length in seconds."""
    v, s = cfg["voices"][who], settings(cfg, who)
    model = s.pop("model_id")
    pcm = call("POST", f"/v1/text-to-speech/{v['voice_id']}?output_format=pcm_{RATE}", {
        "text": said, "model_id": model, "voice_settings": s, "seed": seed})
    raw = target.with_suffix(".raw")
    raw.write_bytes(pcm)
    trim = "silenceremove=start_periods=1:start_threshold=-50dB"
    filters = [trim, "areverse", trim, "areverse", "apad=pad_dur=0.05"]
    if v.get("pitch"):  # semitones; keeps the length
        ratio = 2 ** (v["pitch"] / 12)
        filters = [f"asetrate={RATE * ratio:.0f}", f"aresample={RATE}", f"atempo={1 / ratio:.5f}"] + filters
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", str(raw),
                    "-af", ",".join(filters), str(target)], check=True)
    raw.unlink()
    with wave.open(str(target)) as w:
        return w.getnframes() / w.getframerate()


def ready(cfg, names):
    missing = [w for w in names if not cfg["voices"][w]["voice_id"]]
    if missing:
        sys.exit(f"No voice chosen yet for: {', '.join(missing)} (use design and keep first)")


def spend(jobs, go):
    """jobs: list of (who, spoken_text, wav_path, done_callback[, seed]). Asks for --go before spending credits."""
    needed = sum(len(job[1]) for job in jobs)
    left, _ = credits_left()
    print(f"{len(jobs)} lines, about {needed} credits; {left} credits left")
    if not jobs or not go:
        if jobs:
            print("Nothing spoken yet: add --go to generate them.")
        return
    if needed > left:
        sys.exit("Not enough credits for all of them.")
    cfg = config()
    for n, (who, said, path, done, *seed) in enumerate(jobs, 1):
        seconds = tts(cfg, who, said, path, *seed)
        done(seconds)
        print(f"{n}/{len(jobs)} {who} {seconds:.1f}s", flush=True)


def redo(work, ids, go):
    """Speak the given clips again with the next seed, for takes that came out wrong."""
    cfg = config()
    jobs = []
    for who, text in json.loads((work / "lines.json").read_text()):
        name = line_id(who, text)
        if name not in ids:
            continue
        meta = work / f"{name}.json"
        info = json.loads(meta.read_text())
        seed = info.get("seed", 7) + 1

        def done(seconds, meta=meta, info=info, seed=seed):
            meta.write_text(json.dumps({**info, "seed": seed, "seconds": round(seconds, 2)}))
        jobs.append((who, spoken(text), work / f"{name}.wav", done, seed))
    spend(jobs, go)


def speakers(cfg, args):
    return [a for a in args if a in cfg["voices"]] or list(cfg["voices"])


def sample(work, args):
    cfg = config()
    names = speakers(cfg, args)
    ready(cfg, names)
    lines = json.loads((work / "lines.json").read_text())
    folder = SAMPLES / "lines"
    folder.mkdir(parents=True, exist_ok=True)
    jobs = []
    for who in names:
        theirs = sorted((t for w, t in lines if w == who), key=len)
        # A short, a middling and a long line, to hear the voice in different moods.
        picks = sorted({theirs[0], theirs[len(theirs) // 2], theirs[-1]}, key=len) if theirs else []
        takes = [(f"{who}-{n}", spoken(text)) for n, text in enumerate(picks, 1)]
        # Lines with directions, spoken both ways, to hear whether the directions help.
        directed = [t for t in theirs if t in directions()]
        for n, text in enumerate(directed, 1):
            takes += [(f"{who}-fx{n}-plain", plain(text)), (f"{who}-fx{n}-directed", spoken(text))]
        for stem, said in takes:
            wav = folder / f"{stem}.wav"
            jobs.append((who, said, wav, lambda _, wav=wav: (to_mp3(wav, wav.with_suffix(".mp3")), wav.unlink())))
    spend(jobs, "--go" in args)
    if "--go" in args:
        print("Samples in voice-samples/lines/")


def speak(work, args):
    cfg = config()
    names = speakers(cfg, args)
    lines = [(w, t) for w, t in json.loads((work / "lines.json").read_text()) if w in names]
    ready(cfg, sorted({w for w, _ in lines}))
    jobs = []
    for who, text in lines:
        said = spoken(text)
        name, mark = line_id(who, text), fingerprint(cfg, who, said)
        meta = work / f"{name}.json"
        if meta.exists() and json.loads(meta.read_text()).get("voice") == mark:
            continue

        def done(seconds, meta=meta, who=who, mark=mark):
            meta.write_text(json.dumps({"who": who, "engine": "elevenlabs", "voice": mark, "seconds": round(seconds, 2)}))
        jobs.append((who, said, work / f"{name}.wav", done))
    spend(jobs, "--go" in args)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    command, rest = sys.argv[1], sys.argv[2:]
    if command == "credits":
        show_credits()
    elif command == "design":
        # Optional: --describe "a different description", --model eleven_multilingual_ttv_v2, --preview "text to read"
        opts = {k: rest[rest.index("--" + k) + 1] for k in ("describe", "model", "preview") if "--" + k in rest}
        names = [a for a in rest if not a.startswith("--") and a not in opts.values()]
        design(names or sys.exit("Name the speakers to design, e.g. P hard barn"), opts.get("describe"), opts.get("model"), opts.get("preview"))
    elif command == "keep":
        keep(rest[0], int(rest[1]), "--keep-old" in rest)
    elif command == "redo":
        redo(Path(rest[0]), [a for a in rest[1:] if a != "--go"], "--go" in rest)
    elif command in ("sample", "speak"):
        work = Path(rest[0])
        (sample if command == "sample" else speak)(work, rest[1:])
    else:
        sys.exit(__doc__)
