#!/usr/bin/env python3
"""Turn a studio photo into the black and white dithered portrait in the hero.

    python3 scripts/generate-portrait.py PHOTO

Writes client/public/portrait.png: one pixel per dot, four greys, with an
ordered (Bayer) dot grid blending between them, like the Select26 speakers:
https://onepagelove.com/section/speakers/select26
The background is transparent, and the light falls away towards the bottom
until no dots are left.

Expects a plain white background. Change CROP, FACE and the light settings for
a different photo. Needs Pillow, numpy and opencv-python.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

OUTPUT = Path(__file__).resolve().parent.parent / "client/public/portrait.png"
SIZE = (300, 288)  # dots; portrait.css shows each one as 2 pixels
CROP = (42, 300, 1292, 1500)
GREYS = np.array([6, 72, 142, 222], "uint8")
WHITE_TOLERANCE = 22
EDGE = 9  # photo pixels of white glow to trim from his outline
FACE = (0.505, 0.34)  # centre of the face, as shares of width and height
BRIGHTEST = 0.74  # highlights level off here instead of turning into blotches
FADE = (0.66, 0.99)  # shares of the height where the light starts and ends
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]])


def person_mask(photo):
    """Flood the white background in from the top edge; the rest is the person."""
    height, width = photo.shape[:2]
    filled = np.zeros((height + 2, width + 2), "uint8")
    flags = 4 | 255 << 8 | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE
    tolerance = (WHITE_TOLERANCE,) * 3
    for x in (2, width // 2, width - 3):
        cv2.floodFill(photo.copy(), filled, (x, 2), 0, tolerance, tolerance, flags)
    return cv2.medianBlur(255 - filled[1:-1, 1:-1], 9)


def trim_glow(grey, mask):
    """Spread his own tones outwards, over the white backdrop and the glow it
    leaves on his outline. Otherwise sharpening draws a white line around him."""
    core = cv2.erode(mask, np.ones((EDGE * 2 + 1,) * 2, "uint8"))
    labels = cv2.distanceTransformWithLabels(
        255 - core, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL
    )[1]
    nearest = np.zeros(labels.max() + 1, "uint8")
    nearest[labels[core > 0]] = grey[core > 0]
    spread = nearest[labels]
    return np.where(core > 0, grey, cv2.GaussianBlur(spread, (0, 0), 2))


def light_the_face(grey):
    """Even out the tones, sharpen the features and put a soft light on him."""
    tone = cv2.createCLAHE(1.3, (3, 3)).apply(grey).astype(float) / 255
    for radius, amount in ((4, 0.7), (16, 0.35)):
        tone += amount * (tone - cv2.GaussianBlur(tone, (0, 0), radius))
    tone = np.clip(tone, 0, 1) ** 1.45

    height, width = grey.shape
    y, x = np.mgrid[0:height, 0:width] / np.array([height, width])[:, None, None]
    distance = np.hypot((x - FACE[0]) * 1.3, y - FACE[1])
    tone *= 1.08 - 0.5 * np.clip(distance - 0.18, 0, 1)
    knee = BRIGHTEST - 0.2
    return np.where(tone > knee, knee + 0.2 * np.tanh((tone - knee) / 0.2), tone)


def main(photo_path):
    left, top, right, bottom = CROP
    photo = cv2.imread(photo_path)[top:bottom, left:right]
    mask = person_mask(photo)
    grey = trim_glow(cv2.cvtColor(photo, cv2.COLOR_BGR2GRAY), mask)
    light = cv2.resize(light_the_face(grey), SIZE, interpolation=cv2.INTER_AREA)

    columns, rows = SIZE
    y = np.linspace(0, 1, rows)[:, None]
    fade = np.clip((FADE[1] - y) / (FADE[1] - FADE[0]), 0, 1)
    fade = fade * fade * (3 - 2 * fade)
    grid = (np.tile(BAYER, (rows // 4, columns // 4)) + 0.5) / 16
    level = np.clip(np.floor(light * fade * 3 + grid), 0, 3).astype(int)

    inside = cv2.resize(cv2.erode(mask, np.ones((5, 5))), SIZE, interpolation=cv2.INTER_AREA)
    # In the fade, black dots go clear so the dust shows between them.
    is_clear = (inside < 128) | ((level == 0) & (fade < grid))
    image = np.dstack([GREYS[level], np.where(is_clear, 0, 255).astype("uint8")])
    Image.fromarray(image, "LA").save(OUTPUT, optimize=True)
    print(f"{columns} x {rows} dots, {OUTPUT.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
