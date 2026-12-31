# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["piper-tts==1.9.3", "lameenc"]
# ///
"""Reads narration jobs as JSON on stdin, writes one MP3 each, and prints when each sentence starts."""

import json
import re
import sys
from pathlib import Path

import lameenc
from piper_tts import PiperVoice
from piper_tts.download_voices import download_voice

VOICE = "en_GB-cori-high"
CACHE = Path(".cache/piper")
PRONUNCIATION = json.loads(Path("scripts/pronunciation.json").read_text())
NAMES = re.compile(r"\b(" + "|".join(sorted(PRONUNCIATION, key=len, reverse=True)) + r")\b(’s\b)?(?:[)”]*([,;:.!?]))?")


def pronounced(text: str) -> str:
    """Swaps known names for Piper's raw phoneme blocks.

    Punctuation goes inside the block, because Piper drops it when it directly follows one.
    """
    return NAMES.sub(
        lambda m: f"[[{PRONUNCIATION[m[1]]}{'z' if m[2] else ''}{m[3] or ''}]]", text
    )


def main() -> None:
    jobs = json.load(sys.stdin)
    CACHE.mkdir(parents=True, exist_ok=True)
    download_voice(VOICE, CACHE)
    voice = PiperVoice.load(CACHE / f"{VOICE}.onnx")
    rate = voice.config.sample_rate
    silence = lambda seconds: bytes(2 * int(rate * seconds))

    starts = {}
    for job in jobs:
        pcm = bytearray()
        starts[job["out"]] = []
        for sentence in job["sentences"]:
            starts[job["out"]].append(round(len(pcm) / 2 / rate, 2))
            for chunk in voice.synthesize(pronounced(sentence["text"])):
                pcm += chunk.audio_int16_bytes
            pcm += silence(0.8 if sentence["endsParagraph"] else 0.35)

        encoder = lameenc.Encoder()
        encoder.set_bit_rate(48)
        encoder.set_in_sample_rate(rate)
        encoder.set_channels(1)
        encoder.set_quality(2)
        out = Path(job["out"])
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(encoder.encode(bytes(pcm)) + encoder.flush())
        print(f"{out}  {len(pcm) / 2 / rate:.0f}s", file=sys.stderr, flush=True)

    json.dump(starts, sys.stdout)


if __name__ == "__main__":
    main()
