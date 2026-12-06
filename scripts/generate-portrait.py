#!/usr/bin/env python3
"""Turn a studio photo into the dithered portrait in the hero card.

    python3 scripts/generate-portrait.py PHOTO

Writes client/public/portrait.png: one pixel per dot, four lavender tones, with
an ordered (Bayer) dot grid blending between them. The left side dissolves into
the card. The look follows the Select26 speaker portraits:
https://onepagelove.com/section/speakers/select26

Expects a plain white background. Change CROP for a different photo.
Needs Pillow, numpy and opencv-python.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter, ImageOps

OUTPUT = Path(__file__).resolve().parent.parent / "client/public/portrait.png"
SIZE = (150, 144)  # dots; home.css shows each one as a whole number of pixels
CROP = (73, 330, 1115, 1330)
TONES = [(20, 8, 48), (98, 48, 196), (170, 120, 255), (240, 226, 255)]
WHITE_TOLERANCE = 22
FACE_BOTTOM = 0.68  # share of the height
LEAST_BACKDROP = 0.34  # keeps black specks out of the background
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]])


def person_mask(photo):
    """Flood the white background in from the top edge; the rest is the person."""
    pixels = np.asarray(photo).copy()
    height, width = pixels.shape[:2]
    filled = np.zeros((height + 2, width + 2), "uint8")
    flags = 4 | 255 << 8 | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE
    tolerance = (WHITE_TOLERANCE,) * 3
    for x in (2, width // 2, width - 3):
        cv2.floodFill(pixels, filled, (x, 2), 0, tolerance, tolerance, flags)
    return Image.fromarray(255 - filled[1:-1, 1:-1]).filter(ImageFilter.MinFilter(5))


def tone_map(photo):
    """Even out the light a little. Skin stays in the darker half of the range."""
    gray = cv2.createCLAHE(1.8, (4, 4)).apply(np.asarray(ImageOps.grayscale(photo)))
    soft = cv2.GaussianBlur(gray, (0, 0), 9)
    sharp = cv2.addWeighted(gray, 1.6, soft, -0.6, 0)
    return cv2.resize(sharp, SIZE, interpolation=cv2.INTER_AREA) / 255


def main(photo_path):
    photo = Image.open(photo_path).convert("RGB").crop(CROP)
    person = np.asarray(person_mask(photo).resize(SIZE, Image.BOX)) > 127
    columns, rows = SIZE
    x = np.linspace(0, 1, columns)[None, :]
    y = np.linspace(0, 1, rows)[:, None]

    # Lighter behind the head, so dark hair keeps its outline.
    backdrop = np.clip(0.62 - 0.75 * np.hypot(x - 0.58, (y - 0.3) * 0.8), LEAST_BACKDROP, 1)
    figure = tone_map(photo) * 0.95
    # Shiny spots on the forehead and nose would turn into white blotches.
    figure = np.where(y < FACE_BOTTOM, np.minimum(figure, 0.66), figure)
    light = np.where(person, figure, backdrop)

    grid = (np.tile(BAYER, (rows // 4 + 1, columns // 4 + 1))[:rows, :columns] + 0.5) / 16
    level = np.clip(np.floor(light * (len(TONES) - 1) + grid), 0, len(TONES) - 1)
    fade = np.where(person, x / 0.2, (x - 0.04) / 0.42)

    image = np.zeros((rows, columns, 4), "uint8")
    image[..., :3] = np.array(TONES)[level.astype(int)]
    image[..., 3] = np.where(fade > grid, 255, 0)
    Image.fromarray(image).save(OUTPUT, optimize=True)
    print(f"{columns} x {rows} dots, {OUTPUT.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
