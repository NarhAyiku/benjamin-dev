#!/usr/bin/env python3
"""Turn a photo into the ASCII portrait on the home page.

    python3 scripts/generate-portrait.py PHOTO MARTIAN_MONO_TTF

Writes two files that the Portrait component lines up cell for cell:
  client/src/components/home/portrait.txt   the characters
  client/public/portrait-colors.png         one pixel of colour per character

Each character is picked by shape, not just brightness: the one whose ink sits
where the light falls in that cell, so edges like the glasses stay crisp. The
idea comes from https://alexharri.com/blog/ascii-rendering.

OUTLINE keeps only Benjamin: everything outside it, including other people, is
dropped. Redraw OUTLINE and CROP for a different photo.
Needs Pillow, numpy and opencv-python. The font is at
https://github.com/google/fonts/tree/main/ofl/martianmono.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
TEXT = ROOT / "client/src/components/home/portrait.txt"
COLORS = ROOT / "client/public/portrait-colors.png"

COLUMNS = 140
LINE_HEIGHT = 0.8  # em
CELL_ASPECT = 0.6 / LINE_HEIGHT  # Martian Mono characters are 0.6em wide
CHARACTERS = "".join(map(chr, range(33, 127)))
SHAPE = (4, 6)  # points compared inside each cell, across and down
CONTRAST = 1.7  # above 1 exaggerates light and dark inside a cell
LEAST_INK = 0.45  # keeps dark areas filled with characters
CROP = (0, 196, 572, 800)
OUTLINE = [
    (345, 207), (410, 220), (455, 255), (480, 295), (530, 330), (563, 375),
    (555, 396), (494, 390), (497, 412), (495, 460), (490, 478), (476, 535),
    (446, 588), (412, 628), (372, 644), (368, 690), (430, 745), (468, 850),
    (500, 960), (512, 1024), (0, 1024), (0, 745), (70, 690), (150, 640),
    (185, 570), (215, 560), (222, 485), (195, 462), (186, 405), (200, 392),
    (199, 330), (225, 272), (275, 230),
]


def prepare(photo):
    """Sharpen and add a little colour without lightening the skin tone."""
    lab = cv2.cvtColor(np.asarray(photo), cv2.COLOR_RGB2LAB).astype(float)
    lab[..., 1:] = (lab[..., 1:] - 128) * 1.15 + 128
    rgb = cv2.cvtColor(lab.clip(0, 255).astype("uint8"), cv2.COLOR_LAB2RGB)
    soft = cv2.GaussianBlur(rgb, (0, 0), 5)
    return Image.fromarray(cv2.addWeighted(rgb, 1.7, soft, -0.7, 0))


def glyph_shapes(font_path):
    """Measure where each character's ink sits, as one row of SHAPE values."""
    size = 100
    font = ImageFont.truetype(font_path, size)
    font.set_variation_by_axes([800, 75])  # weight, width
    cell = (round(size * 0.6), round(size * LINE_HEIGHT))
    top, bottom = font.getbbox("H", anchor="ls")[1::2]
    baseline = cell[1] / 2 - (top + bottom) / 2
    rows = []
    for character in CHARACTERS:
        image = Image.new("L", cell)
        ImageDraw.Draw(image).text((0, baseline), character, 255, font, anchor="ls")
        rows.append(np.asarray(image.resize(SHAPE, Image.BOX), float).ravel() / 255)
    shapes = np.array(rows)
    return shapes / shapes.max()


def pick_characters(light, shapes):
    """For each cell, find the character whose shape best matches the light."""
    across, down = SHAPE
    rows, columns = light.height // down, light.width // across
    cells = np.asarray(light, float).reshape(rows, down, columns, across) / 255
    cells = cells.transpose(0, 2, 1, 3).reshape(rows * columns, -1)
    peak = cells.max(axis=1, keepdims=True) + 1e-6
    ink = LEAST_INK + (1 - LEAST_INK) * peak**0.7
    wanted = (cells / peak) ** CONTRAST * ink
    distance = ((wanted[:, None, :] - shapes[None]) ** 2).sum(axis=2)
    return np.array(list(CHARACTERS))[distance.argmin(axis=1)].reshape(rows, columns)


def main(photo_path, font_path):
    photo = Image.open(photo_path).convert("RGB")
    mask = Image.new("L", photo.size, 0)
    ImageDraw.Draw(mask).polygon(OUTLINE, fill=255)
    mask = mask.filter(ImageFilter.MinFilter(9))

    left, top, right, bottom = CROP
    rows = round(COLUMNS * (bottom - top) / (right - left) * CELL_ASPECT)
    grid = (COLUMNS, rows)
    ready = prepare(photo).crop(CROP)
    color = ready.resize(grid, Image.BOX)
    inside = mask.crop(CROP).resize(grid, Image.BOX)

    detail = (COLUMNS * SHAPE[0], rows * SHAPE[1])
    light = ImageOps.autocontrast(ImageOps.grayscale(ready), cutoff=1)
    picked = pick_characters(light.resize(detail, Image.LANCZOS), glyph_shapes(font_path))
    picked[np.asarray(inside) < 128] = " "
    TEXT.write_text("\n".join("".join(line) for line in picked) + "\n")

    # Gaps inside each character show the dark page, so brighten to compensate.
    lit = color.point(lambda value: min(255, int(255 * (value / 255) ** 0.85 * 1.12 + 14)))
    blank = Image.new("RGB", grid)
    solid = inside.point(lambda value: 255 if value >= 128 else 0)
    Image.composite(lit, blank, solid).quantize(96).save(COLORS, optimize=True)
    print(f"{COLUMNS} x {rows}, colours {COLORS.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(*sys.argv[1:])
