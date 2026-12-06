#!/usr/bin/env python3
"""Turn a photo into the black and white dithered portrait in the hero.

    python3 scripts/generate-portrait.py PHOTO

Writes client/public/portrait.png: one pixel per dot, four greys, with an
ordered (Bayer) dot grid blending between them, like the Select26 speakers:
https://onepagelove.com/section/speakers/select26

Change CROP and FACE_BOTTOM for a different photo.
Needs Pillow, numpy and opencv-python.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageOps

OUTPUT = Path(__file__).resolve().parent.parent / "client/public/portrait.png"
SIZE = (144, 192)  # dots, 3:4; portrait.css shows each one as 3 pixels
CROP = (228, 300, 1128, 1500)
GREYS = np.array([8, 68, 130, 200], "uint8")
FACE_BOTTOM = 0.6  # share of the height
BRIGHTEST_SKIN = 0.72  # shiny spots on the forehead and nose stay grey
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]])


def main(photo_path):
    photo = Image.open(photo_path).convert("RGB").crop(CROP)
    grey = cv2.createCLAHE(1.4, (4, 4)).apply(np.asarray(ImageOps.grayscale(photo)))
    sharp = cv2.addWeighted(grey, 1.6, cv2.GaussianBlur(grey, (0, 0), 7), -0.6, 0)
    light = cv2.resize(sharp, SIZE, interpolation=cv2.INTER_AREA) / 255

    columns, rows = SIZE
    color = cv2.resize(np.asarray(photo), SIZE, interpolation=cv2.INTER_AREA).astype(int)
    is_skin = color[..., 0] - color[..., 2] > 24  # the backdrop is neutral white
    is_face = is_skin & (np.arange(rows)[:, None] < rows * FACE_BOTTOM)
    light = np.where(is_face, np.minimum(light, BRIGHTEST_SKIN), light)

    grid = (np.tile(BAYER, (rows // 4, columns // 4)) + 0.5) / 16
    level = np.clip(np.floor(light * 3 + grid), 0, 3).astype(int)
    Image.fromarray(GREYS[level]).quantize(4).save(OUTPUT, optimize=True)
    print(f"{columns} x {rows} dots, {OUTPUT.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
