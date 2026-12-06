#!/usr/bin/env python3
"""
generate-ascii.py — convert a portrait photo into a recognizable ASCII
rendering for the portfolio hero.

Pipeline:
    1. Load the source image (EXIF-corrected).
    2. Detect the primary (largest) face using OpenCV's ResNet SSD DNN.
       Fall back to Haar cascade, then to a centered crop if no face found.
    3. Expand the bounding box asymmetrically (more up for hair/hats,
       a bit down for shoulders, sides for context) so the result looks
       like a proper headshot, not a floating face.
    4. Auto-contrast + mild edge enhance + grayscale.
    5. Resize to the target character grid (monospace cells are ~2:1 tall,
       so scale height by 0.5).
    6. Map each pixel through a 10-step luminance ramp (space → @).

Usage:
    scripts/generate-ascii.py [source.jpg] [output.txt] [width]

Defaults:
    source = pic.jpeg
    output = client/public/ascii_portrait.txt
    width  = 80

Dependencies:
    pillow, opencv-python-headless, numpy
    DNN model files at DNN_DIR (auto-downloaded by the caller if missing).

Run with: /tmp/ascii-venv/bin/python scripts/generate-ascii.py
or:       PATH to a venv that has the deps installed.
"""
from __future__ import annotations

import sys
from pathlib import Path
from typing import Optional, Tuple

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

try:
    import cv2  # type: ignore

    HAVE_CV2 = True
except ImportError:  # pragma: no cover
    HAVE_CV2 = False

try:
    from rembg import new_session, remove  # type: ignore

    HAVE_REMBG = True
    _REMBG_SESSION = None  # type: ignore
except ImportError:  # pragma: no cover
    HAVE_REMBG = False
    _REMBG_SESSION = None

# 7-step luminance ramp — indexed from DARK pixel (0) to LIGHT pixel (255).
# Deliberately few steps with big visual jumps so the result reads as a
# punchy, graphic portrait instead of a smudgy gradient.
CHARSET = "@%#*+:. "

DNN_DIR = Path("/tmp/dnn")
DNN_PROTO = DNN_DIR / "deploy.prototxt"
DNN_MODEL = DNN_DIR / "res10.caffemodel"

# Bounding-box expansion ratios relative to detected face box.
# Face detector returns a tight crop around forehead→chin. We add
# slack in each direction for cap, hair, neck, and shoulders — but
# each direction is CLIPPED against the nearest neighboring face so
# we never include bystanders.
PAD_TOP = 0.65     # cap / hair (more important — makes the cap visible)
PAD_BOTTOM = 0.35  # just a bit of neck + collar, not the whole torso
PAD_LEFT = 0.40    # ear + jawline
PAD_RIGHT = 0.40   # symmetric
# Safety gap between our crop and any neighboring face, in pixels.
NEIGHBOR_GAP_PX = 12


def _detect_faces_dnn(img_bgr) -> list[Tuple[int, int, int, int]]:
    """Return ALL detected face boxes (x1, y1, x2, y2), sorted by area desc."""
    if not DNN_PROTO.exists() or not DNN_MODEL.exists():
        return []
    net = cv2.dnn.readNetFromCaffe(str(DNN_PROTO), str(DNN_MODEL))
    h, w = img_bgr.shape[:2]
    blob = cv2.dnn.blobFromImage(
        cv2.resize(img_bgr, (300, 300)),
        scalefactor=1.0,
        size=(300, 300),
        mean=(104.0, 177.0, 123.0),
    )
    net.setInput(blob)
    detections = net.forward()

    results: list[Tuple[int, int, int, int, int]] = []
    for i in range(detections.shape[2]):
        confidence = float(detections[0, 0, i, 2])
        if confidence < 0.6:
            continue
        box = detections[0, 0, i, 3:7] * np.array([w, h, w, h])
        x1, y1, x2, y2 = box.astype(int).tolist()
        area = max(0, (x2 - x1) * (y2 - y1))
        results.append((area, x1, y1, x2, y2))
    results.sort(reverse=True)  # largest first
    return [(x1, y1, x2, y2) for _, x1, y1, x2, y2 in results]


def _detect_faces_haar(img_bgr) -> list[Tuple[int, int, int, int]]:
    gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)
    cascade_path = Path(cv2.data.haarcascades) / "haarcascade_frontalface_default.xml"
    cascade = cv2.CascadeClassifier(str(cascade_path))
    faces = cascade.detectMultiScale(gray, scaleFactor=1.05, minNeighbors=3, minSize=(60, 60))
    if len(faces) == 0:
        return []
    boxes = [(x, y, x + w, y + h) for (x, y, w, h) in faces.tolist()]
    boxes.sort(key=lambda b: -(b[2] - b[0]) * (b[3] - b[1]))
    return boxes


def detect_faces(img_pil: Image.Image) -> list[Tuple[int, int, int, int]]:
    """Return all face boxes in the image, sorted largest-first.
    Uses DNN first, Haar as fallback."""
    if not HAVE_CV2:
        return []
    img_bgr = cv2.cvtColor(np.asarray(img_pil.convert("RGB")), cv2.COLOR_RGB2BGR)
    boxes = _detect_faces_dnn(img_bgr)
    if not boxes:
        boxes = _detect_faces_haar(img_bgr)
    return boxes


def _expand_box(
    box: Tuple[int, int, int, int],
    img_w: int,
    img_h: int,
    others: list[Tuple[int, int, int, int]],
) -> Tuple[int, int, int, int]:
    """Expand the face box by PAD_* ratios, but clip against neighboring
    face boxes (bystanders) so we never include them."""
    x1, y1, x2, y2 = box
    w = x2 - x1
    h = y2 - y1

    # Start with the padded box.
    new_x1 = max(0, int(x1 - w * PAD_LEFT))
    new_y1 = max(0, int(y1 - h * PAD_TOP))
    new_x2 = min(img_w, int(x2 + w * PAD_RIGHT))
    new_y2 = min(img_h, int(y2 + h * PAD_BOTTOM))

    # For each bystander face, pull our crop back so it doesn't overlap.
    for ox1, oy1, ox2, oy2 in others:
        # Only care if this bystander would actually be inside our padded box.
        if ox2 < new_x1 or ox1 > new_x2 or oy2 < new_y1 or oy1 > new_y2:
            continue

        # Decide which direction the bystander lies relative to OUR face,
        # then clip that side.
        if ox2 < x1:           # bystander entirely left of our face
            new_x1 = max(new_x1, ox2 + NEIGHBOR_GAP_PX)
        elif ox1 > x2:         # bystander entirely right of our face
            new_x2 = min(new_x2, ox1 - NEIGHBOR_GAP_PX)
        if oy2 < y1:           # bystander entirely above
            new_y1 = max(new_y1, oy2 + NEIGHBOR_GAP_PX)
        elif oy1 > y2:         # bystander entirely below
            new_y2 = min(new_y2, oy1 - NEIGHBOR_GAP_PX)

    return (new_x1, new_y1, new_x2, new_y2)


def _centered_crop(img: Image.Image) -> Image.Image:
    """Fallback crop when face detection is unavailable. Takes the
    upper-middle rectangle (most portraits put the face there)."""
    w, h = img.size
    cw = int(w * 0.7)
    ch = int(h * 0.7)
    cx = int(w * 0.5)
    cy = int(h * 0.4)
    return img.crop((
        max(0, cx - cw // 2),
        max(0, cy - ch // 2),
        min(w, cx + cw // 2),
        min(h, cy + ch // 2),
    ))


def _remove_background(rgb: Image.Image) -> Image.Image:
    """Isolate the subject using u2net_human_seg, then composite onto
    white so pixels outside the subject become max-luminance (space glyph)."""
    global _REMBG_SESSION  # noqa: PLW0603
    if not HAVE_REMBG:
        return rgb
    if _REMBG_SESSION is None:
        _REMBG_SESSION = new_session("u2net_human_seg")
    rgba = remove(rgb, session=_REMBG_SESSION)
    if rgba.mode != "RGBA":
        return rgba.convert("RGB")
    white = Image.new("RGB", rgba.size, (255, 255, 255))
    white.paste(rgba, (0, 0), rgba)
    return white


def pic_to_ascii(src: Path, out: Path, width: int = 80) -> None:
    img = ImageOps.exif_transpose(Image.open(src))
    img_w, img_h = img.size

    # 1. Crop to just the primary face + surrounding headshot area,
    #    using any other detected faces as exclusion zones.
    all_faces = detect_faces(img)
    if all_faces:
        primary = all_faces[0]
        others = all_faces[1:]
        expanded = _expand_box(primary, img_w, img_h, others)
        print(f"primary face: {primary}")
        for b in others:
            print(f"  bystander: {b}")
        print(f"expanded + clipped crop: {expanded}")
        img = img.crop(expanded)
    else:
        print("no face detected, falling back to centered crop")
        img = _centered_crop(img)

    # 2. Remove the background so only the subject renders as glyphs.
    #    Everything else becomes pure white → space in the final output.
    if HAVE_REMBG:
        print("removing background via u2net_human_seg…")
        img = _remove_background(img.convert("RGB"))
    else:
        print("rembg unavailable — keeping background")

    # 3. Grayscale + aggressive auto-contrast (cut outliers both ends).
    img = img.convert("L")
    img = ImageOps.autocontrast(img, cutoff=(4, 2))

    # 4. Unsharp-mask to crisp up eyes, brows, mouth.
    img = img.filter(ImageFilter.UnsharpMask(radius=2, percent=220, threshold=3))

    # 5. Posterize to 5 levels so the output reads as a graphic portrait
    #    instead of a smudgy gradient.
    img = ImageOps.posterize(img, 3)  # 2^3 = 8 levels per channel

    # 6. Final contrast punch.
    img = ImageEnhance.Contrast(img).enhance(1.30)
    img = ImageEnhance.Brightness(img).enhance(1.02)

    # 5. Resize to the character grid. Monospace cells are ~2:1 tall,
    #    so multiply height by 0.5 to preserve aspect.
    aspect = img.height / img.width
    new_h = max(1, int(width * aspect * 0.5))
    img = img.resize((width, new_h), Image.Resampling.LANCZOS)

    # 6. Luminance ramp → characters.
    pixels = np.asarray(img, dtype=np.uint8).flatten()
    ramp_len = len(CHARSET) - 1
    mapped = np.clip((pixels / 255.0 * ramp_len + 0.5).astype(int), 0, ramp_len)

    lines = []
    for row in range(new_h):
        start = row * width
        row_chars = "".join(CHARSET[int(c)] for c in mapped[start : start + width])
        lines.append(row_chars.rstrip())

    # Strip empty rows at top and bottom (pure-background bands).
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()

    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"wrote: {out} ({len(lines)} lines, {width} cols)")


def main() -> None:
    src = Path(sys.argv[1] if len(sys.argv) > 1 else "pic.jpeg")
    out = Path(sys.argv[2] if len(sys.argv) > 2 else "client/public/ascii_portrait.txt")
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 80

    if not src.exists():
        print(f"error: source image '{src}' not found", file=sys.stderr)
        sys.exit(1)

    pic_to_ascii(src, out, width)


if __name__ == "__main__":
    main()
