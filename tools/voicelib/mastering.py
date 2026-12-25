"""Turns the spoken takes into the game's clips: one loudness for all, no long pauses, mp3, and the manifest."""
import array
import json
import math
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor

from .elevenlabs import config
from .lines import ROOT, line_id
from .tails import chopped, soften

OUT = ROOT / "assets" / "voice"
MANIFEST = ROOT / "js" / "audio" / "voice-manifest.js"
LOUDNESS = -18.0  # LUFS, the same for every clip
# Some takes start in the middle of a sound, and the jump from silence is heard as a click.
START = "afade=t=in:d=0.008"
RATE = 24000
# The voices like to stop for a second after a full stop, which drags. A pause longer than PAUSE keeps
# only a quarter of what's over it, so that long pauses are still longer than short ones. In a line
# written with dots ("let me see...") the waiting is part of it: there a pause may be longer.
PAUSE, PAUSE_WITH_DOTS, REST = 0.28, 0.6, 0.25   # seconds, seconds, share
QUIET, EDGE, BLEND = -42, 0.06, 0.01   # dBFS that counts as a pause; seconds kept beside the words; seconds to join over
# Trim rumble, then even out loud and soft words within a line.
POLISH = "highpass=f=70,acompressor=threshold=-24dB:ratio=3:attack=5:release=120:makeup=1"


def loudness(args):
    """Integrated loudness in LUFS (EBU R128) of what ffmpeg makes from args."""
    log = subprocess.run(["ffmpeg", "-nostats", "-hide_banner", *args, "-af", POLISH + ",ebur128",
                          "-f", "null", "-"], capture_output=True, text=True, check=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", log)[-1])


def tighten(samples, longest):
    """Shorten the pauses inside a clip that last longer than longest, by taking out their quietest part."""
    n = RATE // 100   # steps of 10 ms
    power = [sum(s * s for s in samples[i:i + n]) / n for i in range(0, len(samples) - n + 1, n)]
    limit = (32768 * 10 ** (QUIET / 20)) ** 2
    out, kept, i, edge, blend = array.array("h"), 0, 0, round(EDGE * 100), round(BLEND * RATE)
    while i < len(power):
        j = i
        while j < len(power) and power[j] < limit:
            j += 1
        gone = math.floor((j - i - longest * 100) * (1 - REST))
        if 0 < i and j < len(power) and gone > 1:
            a = min(range(i + edge, j - edge - gone + 1), key=lambda k: sum(power[k:k + gone]))
            out += samples[kept:a * n]
            kept = (a + gone) * n
            for k in range(blend):   # fade from what comes before the cut to what comes after it
                k -= blend
                out[k] = round((out[k] * -k + samples[kept + k] * (blend + k)) / blend)
        i = max(j, i + 1)
    return out + samples[kept:]


def master(source, target, text=""):
    """Polish a take, bring it to exactly LOUDNESS with one fixed gain, catch peaks with a limiter,
    shorten its long pauses, and let a chopped ending die away. A fixed gain keeps the delivery intact, where loudnorm's automatic gain
    rides misjudge short lines."""
    gain = LOUDNESS - loudness(["-i", str(source)])
    pcm = ["-f", "s16le", "-ac", "1", "-ar", str(RATE)]
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(source), "-af",
                          f"{START},{POLISH},volume={gain:.2f}dB,alimiter=limit=0.84:attack=2:release=50:level=false",
                          *pcm, "-"], capture_output=True, check=True).stdout
    samples = tighten(array.array("h", raw), PAUSE_WITH_DOTS if "..." in text else PAUSE)
    if chopped(source):
        soften(samples, RATE)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *pcm, "-i", "-", "-b:a", "48k", str(target)],
                   input=samples.tobytes(), check=True)


def seconds(clip):
    """How long a clip lasts."""
    return round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                       str(clip)], capture_output=True, text=True, check=True).stdout), 2)


def build(work, again=False):
    """Master every take in the script into assets/voice/, drop clips no longer used, write the manifest.
    A clip already built from the same take is left alone, so a build after one new line is quick;
    again masters them all, after a change to how that's done.
    Lines of speakers without a voice (the seagull) have no takes, and go unvoiced."""
    OUT.mkdir(parents=True, exist_ok=True)
    clips, todo, voiced = {}, [], set(config()["voices"])
    for who, text in json.loads((work / "lines.json").read_text()):
        if who not in voiced:
            continue
        name = line_id(who, text)
        assert name not in clips, "hash collision"
        take, clip = work / f"{name}.wav", OUT / f"{name}.mp3"
        if again or not clip.exists() or clip.stat().st_mtime < take.stat().st_mtime:
            todo.append((take, clip, text))
        clips[name] = clip
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(lambda job: master(*job), todo))
        manifest = dict(zip(clips, pool.map(seconds, clips.values())))
    for old in OUT.glob("*.mp3"):
        if old.stem not in manifest:
            old.unlink()
    MANIFEST.write_text('"use strict";\n\n// Generated by tools/voice.py: clip id -> length in seconds.\n'
                        f"const VOICE_CLIPS={json.dumps(manifest, sort_keys=True, separators=(',', ':'))};\n")
    print(f"{len(manifest)} clips, {sum(manifest.values()) / 60:.1f} minutes of speech")
