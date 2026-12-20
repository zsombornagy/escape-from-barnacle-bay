"""Every room drawn at a frozen moment, compared with the pictures in tests/golden/.
After a deliberate change to the art, run pytest with --update-golden and look at the new pictures."""
import base64
import io
from pathlib import Path

import pytest
from PIL import Image, ImageChops

GOLDEN = Path(__file__).resolve().parent / "golden"
LATE = {"cocoDown": True, "coco": True, "crabGone": True, "bottle": True, "stick": True, "plugged": True,
        "unchained": True, "rod": True, "boot": True, "happy": True, "fed": True, "won": True, "keyGiven": True}
SHOTS = {
    "beach": ("beach", {}, 112, 134, None),
    "beach-late": ("beach", LATE, 160, 130, ["fennimore", "Hole plugged. Chain off. Oars ready. Compass glowing."]),
    "dock": ("dock", {}, 60, 116, ["pruitt", "Dockmaster's office. State your business. Clearly, and in order."]),
    "dock-late": ("dock", LATE, 200, 118, None),
    "tavern": ("tavern", {}, 133, 118, None),
    "tavern-late": ("tavern", LATE, 150, 130, ["hardtack", "...What rhymes with 'humiliated'?"]),
    "shop": ("shop", {}, 30, 120, None),
    "shop-late": ("shop", LATE, 150, 126, None),
    "island": ("island", {}, 110, 83, None),
    "jungle": ("jungle", {}, 18, 124, None),
    "jungle-late": ("jungle", LATE, 140, 126, ["barnaby", "Me feet have never been warmer! What can I do for you, lad?"]),
}
# Different browsers smooth shapes slightly differently; allow a sliver of pixels to differ.
TOLERANCE = 0.002


@pytest.mark.parametrize("name", SHOTS)
def test_room_looks_the_same(game, request, name):
    url = game("(a)=>T.frame(...a)", list(SHOTS[name]))
    picture = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")
    path = GOLDEN / f"{name}.png"
    if request.config.getoption("--update-golden") or not path.exists():
        picture.save(path, optimize=True)
        pytest.skip(f"wrote {path.name}")
    golden = Image.open(path).convert("RGB")
    assert picture.size == golden.size
    diff = ImageChops.difference(picture, golden).convert("L").point(lambda v: 255 if v > 24 else 0)
    changed = sum(diff.histogram()[255:]) / (picture.width * picture.height)
    if changed > TOLERANCE:
        picture.save(GOLDEN.parent / f"failed-{name}.png")
        pytest.fail(f"{name}: {changed:.2%} of pixels changed; see tests/failed-{name}.png")
