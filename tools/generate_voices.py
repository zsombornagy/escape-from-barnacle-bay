"""Generate the voice-over with Chatterbox (https://github.com/resemble-ai/chatterbox).

Needs: pip install chatterbox-tts faster-whisper playwright "setuptools<81", plus ffmpeg and Chromium.
Every take is checked with speech-to-text; bad takes are retried and stray noises trimmed.

Usage:
  python tools/generate_voices.py lines  WORK_DIR [CHROMIUM_PATH]   # collect the script
  python tools/generate_voices.py speak  WORK_DIR [PART PARTS]      # slow; safe to stop and resume
  python tools/generate_voices.py build  WORK_DIR                   # write mp3s and the manifest
Prints counts only, so running it spoils nothing.
"""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "voice"
MANIFEST = ROOT / "js" / "audio" / "voice-manifest.js"
REFS = Path(__file__).resolve().parent / "voice_refs"
GOOD_ENOUGH = 0.85
CALM_SPEAKERS = {"pru", "quib"}


def line_id(who, text):
    """32-bit FNV-1a over UTF-16 code units; must match lineId() in js/audio/voice.js."""
    h = 0x811C9DC5
    data = f"{who}|{text}".encode("utf-16-le")
    for i in range(0, len(data), 2):
        h = ((h ^ int.from_bytes(data[i:i + 2], "little")) * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def pronounceable(text):
    text = text.replace("*", "").replace("7-B", "seven B").replace("—", ", ").replace("...", ", ")
    # Shouted words would otherwise be spelled out letter by letter.
    text = re.sub(r"\b[A-Z]{2,}\b", lambda m: m.group().lower(), text)
    text = re.sub(r"\s+", " ", re.sub(r"^[\s,']+|'+$", "", text)).replace(" ,", ",")
    return text[:1].upper() + text[1:]


def words(text):
    text = text.lower().replace("seven", "7").replace("-", " ")
    return re.sub(r"[^a-z0-9 ]", "", text).split()


def delivery(who, text, attempt):
    """(exaggeration, cfg_weight): dramatic for exclamations, backing off if a take goes wrong."""
    if who == "narrator":
        base = 0.9
    elif "!" in text:
        base = 1.2
    else:
        base = 0.7 if who in CALM_SPEAKERS else 0.95
    return max(0.5, base - 0.15 * attempt), 0.3 + 0.05 * attempt


def speak(work, part, parts):
    import librosa
    import soundfile as sf
    import torch
    from chatterbox.tts import ChatterboxTTS
    from faster_whisper import WhisperModel
    from huggingface_hub import snapshot_download

    torch.set_num_threads(max(1, 12 // parts))
    device = "cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu"
    print("generating on", device, flush=True)
    files = ["ve.safetensors", "t3_cfg.safetensors", "s3gen.safetensors", "tokenizer.json", "conds.pt"]
    tts = ChatterboxTTS.from_local(snapshot_download("ResembleAI/chatterbox", allow_patterns=files), device)
    asr = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
    lines = json.loads((work / "lines.json").read_text())
    mine = sorted(lines[part::parts])  # grouped by speaker, so each reference is prepared rarely
    prepared = {}
    for n, (who, text) in enumerate(mine, 1):
        name = line_id(who, text)
        if (work / f"{name}.json").exists():
            continue
        said, best = pronounceable(text), None
        ref = REFS / f"{'P' if who == 'narrator' else who}.flac"
        for attempt in range(4):
            torch.manual_seed(7 + attempt * 101)
            exaggeration, cfg = delivery(who, text, attempt)
            if ref not in prepared:
                tts.prepare_conditionals(str(ref), exaggeration=exaggeration)
                prepared[ref] = tts.conds
            tts.conds = prepared[ref]
            audio = tts.generate(said, exaggeration=exaggeration, cfg_weight=cfg, temperature=0.8).squeeze(0).cpu().numpy()
            take = work / f"take.{part}.wav"
            sf.write(take, audio, tts.sr)
            segments, _ = asr.transcribe(str(take), word_timestamps=True)
            heard = [w for s in segments for w in s.words]
            pairs = [(t, w.end) for w in heard for t in words(w.word)]
            want, got = words(said), [t for t, _ in pairs]
            blocks = [b for b in difflib.SequenceMatcher(None, want, got, autojunk=False).get_matching_blocks() if b.size]
            # Cut off anything babbled after the last expected word.
            if blocks:
                last = blocks[-1]
                end = last.b + last.size
                if last.a + last.size == len(want) and end < len(got):
                    audio = audio[:int((pairs[end - 1][1] + 0.25) * tts.sr)]
                    got = got[:end]
            score = difflib.SequenceMatcher(None, "".join(want), "".join(got), autojunk=False).ratio()
            # Very long audio for the text usually means a stuck or rambling take.
            if len(audio) / tts.sr > 3 + 0.14 * len(said):
                score -= 0.3
            if best is None or score > best[0]:
                best = (score, audio, attempt)
            if score >= GOOD_ENOUGH:
                break
        score, audio, attempt = best
        audio, _ = librosa.effects.trim(audio, top_db=45)
        if who == "parrot":
            audio = librosa.effects.pitch_shift(audio, sr=tts.sr, n_steps=5)
        sf.write(work / f"{name}.wav", audio, tts.sr)
        (work / f"{name}.json").write_text(json.dumps({"who": who, "score": round(score, 3), "attempts": attempt + 1,
                                                       "seconds": round(len(audio) / tts.sr, 2)}))
        print(f"part {part}: {n}/{len(mine)} score {score:.2f}", flush=True)


LOUDNESS = -18.0  # LUFS, the same for every clip
# Trim rumble, then even out loud and soft words within a line.
POLISH = "highpass=f=70,acompressor=threshold=-24dB:ratio=3:attack=5:release=120:makeup=1"


def loudness(args):
    """Integrated loudness in LUFS (EBU R128) of what ffmpeg makes from args."""
    log = subprocess.run(["ffmpeg", "-nostats", "-hide_banner", *args, "-af", POLISH + ",ebur128",
                          "-f", "null", "-"], capture_output=True, text=True, check=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", log)[-1])


def master(source, target):
    """Polish a take, bring it to exactly LOUDNESS with one fixed gain, and catch peaks with a limiter.
    A fixed gain keeps the delivery intact, where loudnorm's automatic gain rides misjudge short lines."""
    gain = LOUDNESS - loudness(["-i", str(source)])
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(source), "-af",
                    f"{POLISH},volume={gain:.2f}dB,alimiter=limit=0.84:attack=2:release=50:level=false",
                    "-ac", "1", "-ar", "24000", "-b:a", "48k", str(target)], check=True)


def build(work):
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for who, text in json.loads((work / "lines.json").read_text()):
        name = line_id(who, text)
        assert name not in manifest, "hash collision"
        info = json.loads((work / f"{name}.json").read_text())
        master(work / f"{name}.wav", OUT / f"{name}.mp3")
        manifest[name] = info["seconds"]
    for old in OUT.glob("*.mp3"):
        if old.stem not in manifest:
            old.unlink()
    MANIFEST.write_text('"use strict";\n\n// Generated by tools/generate_voices.py: clip id -> length in seconds.\n'
                        f"const VOICE_CLIPS={json.dumps(manifest, sort_keys=True, separators=(',', ':'))};\n")
    print(f"{len(manifest)} clips, {sum(manifest.values()) / 60:.1f} minutes of speech")


if __name__ == "__main__":
    command, work = sys.argv[1], Path(sys.argv[2])
    work.mkdir(parents=True, exist_ok=True)
    if command == "lines":
        from collect_lines import collect  # needs playwright
        found = collect(sys.argv[3] if len(sys.argv) > 3 else None)
        (work / "lines.json").write_text(json.dumps(found))
        print(len(found), "lines")
    elif command == "speak":
        speak(work, *(map(int, sys.argv[3:5]) if len(sys.argv) > 4 else (0, 1)))
    elif command == "build":
        build(work)
