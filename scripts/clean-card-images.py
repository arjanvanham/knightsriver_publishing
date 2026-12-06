"""Recreate card previews without publisher/contact footers. Requires Pillow.

Run from any directory: python3 scripts/clean-card-images.py
The original JPEGs are archived outside public/ and are never overwritten.
"""

import json
from pathlib import Path

from PIL import Image, ImageChops


ROOT = Path(__file__).resolve().parents[1]
BOXES = json.loads((ROOT / "scripts/card-image-cleanup.json").read_text())

for name, box in BOXES.items():
    original = Image.open(ROOT / "docs/source-card-images" / name).convert("RGB")
    edited = original.copy()
    edited.paste((255, 255, 255), tuple(box))
    output = ROOT / "public/images" / name.replace(".jpg", "-clean.png")
    edited.save(output, optimize=True)

    # Check the saved asset, including PNG round-trip: no changed pixels outside
    # the reviewed footer rectangle, and a completely white replacement region.
    saved = Image.open(output).convert("RGB")
    assert saved.size == original.size, name
    difference = ImageChops.difference(original, saved)
    difference.paste((0, 0, 0), tuple(box))
    assert difference.getbbox() is None, f"Pixels changed outside footer: {name}"
    assert saved.crop(tuple(box)).getextrema() == ((255, 255),) * 3, name

print(f"Saved and verified {len(BOXES)} images; all pixels outside footers unchanged.")
