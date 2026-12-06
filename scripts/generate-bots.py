#!/usr/bin/env python3
"""Render the robots that stand behind Benjamin in the hero.

    python3 scripts/generate-bots.py

Writes client/public/bots/*.png. Each file is a strip of FRAMES pictures of one
robot, turning its head from the viewer's left to right, in the same four-grey
dots as the portrait but dimmer. The robots are simple 3D shapes described by
distance functions and drawn by stepping along each ray until it hits one.
Needs Pillow and numpy. Takes a couple of minutes.
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

OUTPUT = Path(__file__).resolve().parent.parent / "client/public/bots"
SIZE = (112, 136)  # dots per frame
FRAMES = 13
TURN = np.radians(52)  # furthest head turn
DETAIL = 3  # rays per dot, each way
STEPS = 56
WORKERS = 3
GREYS = np.array([6, 48, 92, 140], "uint8")  # Benjamin's go up to 222
EYE_GREY = 205
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]])
SHELL, DARK, GLOW = 0, 1, 2


def ball(p, at, radius, squash=(1, 1, 1)):
    return (np.linalg.norm((p - at) / squash, axis=-1) - radius) * min(squash)


def box(p, at, half, rounding):
    q = np.abs(p - at) - (np.array(half) - rounding)
    outside = np.linalg.norm(np.maximum(q, 0), axis=-1)
    return outside + np.minimum(q.max(axis=-1), 0) - rounding


def rod(p, start, end, radius):
    start, end = np.array(start, float), np.array(end, float)
    along = np.clip((p - start) @ (end - start) / ((end - start) @ (end - start)), 0, 1)
    return np.linalg.norm(p - start - along[..., None] * (end - start), axis=-1) - radius


def mirrored(p):
    return np.concatenate([np.abs(p[..., :1]), p[..., 1:]], axis=-1)


def boxy_head(p):
    m = mirrored(p)
    return [
        (box(p, (0, 0.42, 0), (0.64, 0.48, 0.5), 0.2), SHELL),
        (box(p, (0, 0.44, 0.44), (0.5, 0.3, 0.12), 0.1), DARK),
        (ball(m, (0.21, 0.46, 0.56), 0.1, (1, 1, 0.4)), GLOW),
        (rod(m, (0.6, 0.42, 0), (0.76, 0.42, 0), 0.15), DARK),
        (rod(p, (0, 0.88, 0), (0, 1.14, 0), 0.035), DARK),
        (ball(p, (0, 1.2, 0), 0.085), GLOW),
    ]


def round_head(p):
    m = mirrored(p)
    return [
        (ball(p, (0, 0.44, 0), 0.62, (1, 0.94, 0.95)), SHELL),
        (ball(p, (0, 0.46, 0.14), 0.56, (0.98, 0.6, 0.98)), DARK),
        (rod(m, (0.19, 0.41, 0.62), (0.19, 0.51, 0.62), 0.062), GLOW),
        (ball(m, (0.62, 0.44, 0), 0.2, (0.5, 1, 1)), DARK),
    ]


def body(p):
    m = mirrored(p)
    return [
        (rod(p, (0, -0.2, 0), (0, 0, 0), 0.17), DARK),
        (box(p, (0, -0.8, 0), (0.6, 0.56, 0.4), 0.26), SHELL),
        (ball(m, (0.76, -0.5, 0), 0.2), DARK),
        (rod(m, (0.82, -0.6, 0), (0.92, -1.3, 0.05), 0.13), SHELL),
        (ball(p, (0, -0.68, 0.38), 0.11, (1, 1, 0.4)), DARK),
    ]


def turned(p, angle):
    cos, sin = np.cos(angle), np.sin(angle)
    x, y, z = np.moveaxis(p, -1, 0)
    return np.stack([x * cos - z * sin, y, x * sin + z * cos], axis=-1)


def scene(p, head, angle):
    parts = head(turned(p, angle)) + body(turned(p, angle * 0.3))
    distances = np.stack([distance for distance, _ in parts])
    nearest = distances.argmin(axis=0)
    return distances.min(axis=0), np.array([m for _, m in parts])[nearest]


def render(head, angle):
    """Return brightness, glow and coverage for one frame."""
    width, height = SIZE[0] * DETAIL, SIZE[1] * DETAIL
    x = np.linspace(-1.12, 1.12, width)
    y = np.linspace(1.36, -1.36, height)
    p = np.stack([*np.meshgrid(x, y), np.full((height, width), 2.0)], axis=-1)
    for _ in range(STEPS):
        p[..., 2] -= np.clip(scene(p, head, angle)[0], 0, 0.3) * 0.85
    distance, material = scene(p, head, angle)
    hit = distance < 0.02

    step = 0.004
    normal = np.stack(
        [scene(p + offset, head, angle)[0] - distance for offset in np.eye(3) * step],
        axis=-1,
    )
    normal /= np.linalg.norm(normal, axis=-1, keepdims=True) + 1e-9
    key = np.array([-0.5, 0.65, 0.57])
    diffuse = np.clip(normal @ key, 0, 1)
    shine = np.clip(normal @ np.array([-0.28, 0.37, 0.885]), 0, 1) ** 40
    rim = (1 - np.clip(normal[..., 2], 0, 1)) ** 3
    shell = 0.1 + 0.72 * diffuse + 0.5 * shine + 0.22 * rim
    dark = 0.02 + 0.1 * diffuse + 0.6 * shine + 0.12 * rim
    light = np.where(material == DARK, dark, shell)
    return light * hit, hit & (material == GLOW), hit


def shrink(values):
    rows, columns = SIZE[1], SIZE[0]
    return values.astype(float).reshape(rows, DETAIL, columns, DETAIL).mean(axis=(1, 3))


def draw(head, angle):
    light, glow, hit = (shrink(layer) for layer in render(head, angle))
    columns, rows = SIZE
    grid = (np.tile(BAYER, (rows // 4, columns // 4)) + 0.5) / 16
    fade = np.clip((1 - np.linspace(0, 1, rows)[:, None]) / 0.3, 0, 1)
    level = np.clip(np.floor(light * fade * 3 + grid), 0, 3).astype(int)
    grey = np.where(glow > 0.5, EYE_GREY, GREYS[level]).astype("uint8")
    alpha = np.where((hit > 0.5) & (fade > grid), 255, 0).astype("uint8")
    return np.dstack([grey, alpha])


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for name, head in (("boxy", boxy_head), ("round", round_head)):
        angles = np.linspace(-TURN, TURN, FRAMES)
        with ProcessPoolExecutor(WORKERS) as pool:
            frames = list(pool.map(draw, [head] * FRAMES, angles))
        strip = np.concatenate(frames, axis=1)
        path = OUTPUT / f"{name}.png"
        Image.fromarray(strip, "LA").save(path, optimize=True)
        print(f"{name}: {FRAMES} frames, {path.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
