"""Tidies how a line ends. The voice generator sometimes leaves a stray sound after it: an in-breath for a
sentence that never comes, chopped off with a click. And it often stops while the last sound is still loud."""
import array
import math
import re
import wave

STEP = 100          # steps per second
QUIET = 32          # dB below the speech that counts as silence
KEEP, FADE = 4, 3   # steps of the silence kept after the last word, and how many of them fade out
CHOPPED = 25        # dB below the speech: a line that ends louder than this didn't die away by itself
SOFTEN = 6          # steps over which such an ending dies away


def stray(levels, text):
    """The step where a line is really over, given its level in dB at each step; None if it ends well."""
    speech = sorted(levels)[-max(1, len(levels) // 10)]
    end = len(levels)
    while end and levels[end - 1] < speech - 45:
        end -= 1                                     # the silence at the very end
    start = end
    while start and levels[start - 1] >= speech - QUIET:
        start -= 1                                   # the last sound
    gap = start
    while gap and levels[gap - 1] < speech - QUIET:
        gap -= 1                                     # the silence before it
    silence, sound = start - gap, end - start
    # the t of "that" or the k of "mark" comes out late and short too, but not this late
    if re.search(r"[bdgkpt]e?\W*$", text.lower()) and silence < 15:
        return None
    return gap if gap and (sound <= 4 and silence >= 6 or sound <= 10 and silence >= 30) else None


def levels_of(data, rate):
    """The level in dB at each step."""
    n = rate // STEP
    return [10 * math.log10(max(1e-9, sum(x * x for x in data[k:k + n]) / n / 32768 ** 2))
            for k in range(0, len(data) - n + 1, n)]


def ending(levels):
    """The step where the silence at the very end starts, and how loud the last sound is beside the speech."""
    speech = sorted(levels)[-max(1, len(levels) // 10)]
    end = len(levels)
    while end and levels[end - 1] < speech - 45:
        end -= 1
    return end, max(levels[max(0, end - 2):end], default=-99) - speech


def chopped(path):
    """Whether a take stops while its last sound is still loud."""
    with wave.open(str(path)) as w:
        return ending(levels_of(array.array("h", w.readframes(w.getnframes())), w.getframerate()))[1] > -CHOPPED


def soften(data, rate):
    """Let the last sound of a line die away."""
    n = rate // STEP
    first, fade = max(0, ending(levels_of(data, rate))[0] - SOFTEN) * n, SOFTEN * n
    for i in range(first, len(data)):
        left = max(0, 1 - (i - first) / fade)
        data[i] = int(data[i] * left * left)         # squared: the thump of the cut is in the last steps


def tidy(path, text):
    """Cut the stray sound off the end of a take, if it has one. Returns whether it had."""
    with wave.open(str(path)) as w:
        params, rate, data = w.getparams(), w.getframerate(), array.array("h", w.readframes(w.getnframes()))
    n = rate // STEP
    over = stray(levels_of(data, rate), text)
    if over is None:
        return False
    data = data[:(over + KEEP) * n]
    fade = FADE * n
    for i in range(fade):
        data[-1 - i] = int(data[-1 - i] * i / fade)
    data.extend([0] * (rate // 20))                  # the same 50 ms of rest as every take
    with wave.open(str(path), "wb") as w:
        w.setparams(params)
        w.writeframes(data.tobytes())
    return True
