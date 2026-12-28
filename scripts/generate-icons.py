#!/usr/bin/env python3
"""Rasterize the LevelLine Pros brand mark into favicon and app icons."""

import io
import struct
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SLATE = (0x12, 0x18, 0x20, 255)
COPPER = (0xC5, 0x6A, 0x2D, 255)
AMBER = (0xD0, 0x89, 0x3A, 255)
SAND = (0xF6, 0xF1, 0xEA, 255)


def rounded_rect(draw: ImageDraw.ImageDraw, box, radius: int, fill) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def draw_mark(size: int) -> Image.Image:
    scale = size / 512
    image = Image.new("RGBA", (size, size), SLATE)
    draw = ImageDraw.Draw(image)

    def s(value: float) -> int:
        return max(1, round(value * scale))

    rounded_rect(draw, (s(118), s(168), s(162), s(364)), s(8), COPPER)
    rounded_rect(draw, (s(350), s(168), s(394), s(364)), s(8), COPPER)
    rounded_rect(draw, (s(78), s(214), s(434), s(278)), s(16), COPPER)
    rounded_rect(draw, (s(188), s(228), s(324), s(264)), s(18), SLATE)
    cx, cy, r = s(256), s(246), s(13)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=AMBER)
    rounded_rect(draw, (s(96), s(372), s(416), s(412)), s(8), SAND)
    return image


def save_png(image: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, format="PNG", optimize=True)


def png_bytes(image: Image.Image) -> bytes:
    buffer = io.BytesIO()
    image.save(buffer, format="PNG", optimize=True)
    return buffer.getvalue()


def save_ico(images: list[Image.Image], path: Path) -> None:
    """Write a multi-size ICO with PNG-compressed frames (16/32/48)."""
    frames = [(image.size[0], png_bytes(image)) for image in images]
    offset = 6 + 16 * len(frames)
    entries = bytearray()
    payload = bytearray()
    for size, data in frames:
        entries.extend(
            struct.pack(
                "<BBBBHHII",
                size if size < 256 else 0,
                size if size < 256 else 0,
                0,
                0,
                1,
                32,
                len(data),
                offset,
            )
        )
        payload.extend(data)
        offset += len(data)
    path.write_bytes(struct.pack("<HHH", 0, 1, len(frames)) + entries + payload)


def main() -> None:
    master = draw_mark(512)
    icon_512 = master
    icon_192 = master.resize((192, 192), Image.Resampling.LANCZOS)
    apple = master.resize((180, 180), Image.Resampling.LANCZOS)
    ico_sizes = [master.resize((size, size), Image.Resampling.LANCZOS) for size in (16, 32, 48)]

    save_png(icon_512, ROOT / "src/app/icon.png")
    save_png(apple, ROOT / "src/app/apple-icon.png")
    save_png(icon_192, ROOT / "public/icon-192.png")
    save_png(icon_512, ROOT / "public/icon-512.png")

    save_ico(ico_sizes, ROOT / "src/app/favicon.ico")
    print(f"wrote icons under {ROOT}")


if __name__ == "__main__":
    main()
