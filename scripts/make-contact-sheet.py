#!/usr/bin/env python3
"""Create private, paginated contact sheets for supplied image directories.

The default output stays below ``.work/`` because source screenshots can contain
names, email addresses, profile photos, class names, or other personal data.
Install the only dependency with ``python3 -m pip install Pillow``.
"""

from __future__ import annotations

import argparse
import math
import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont, ImageOps, UnidentifiedImageError
except ImportError as exc:  # pragma: no cover - exercised only without Pillow
    raise SystemExit(
        "Pillow가 필요합니다. `python3 -m pip install Pillow` 후 다시 실행하세요."
    ) from exc


SUPPORTED_SUFFIXES = {
    ".avif",
    ".bmp",
    ".gif",
    ".jpeg",
    ".jpg",
    ".png",
    ".tif",
    ".tiff",
    ".webp",
}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="이미지를 작은 미리보기로 모아 개인정보 검토용 연락처 시트를 만듭니다."
    )
    parser.add_argument(
        "inputs",
        nargs="+",
        type=Path,
        help="이미지 파일 또는 재귀 탐색할 디렉터리",
    )
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=Path(".work/contact-sheets/contact-sheet.png"),
        help="출력 PNG 경로(여러 페이지면 -001, -002가 붙음)",
    )
    parser.add_argument("--columns", type=int, default=4, help="한 행의 열 수")
    parser.add_argument("--rows", type=int, default=5, help="한 페이지의 행 수")
    parser.add_argument("--thumb-width", type=int, default=320, help="썸네일 폭(px)")
    parser.add_argument("--thumb-height", type=int, default=200, help="썸네일 높이(px)")
    parser.add_argument(
        "--allow-public-output",
        action="store_true",
        help="assets/ 아래 출력 차단을 해제(개인정보 검토 후에만 사용)",
    )
    return parser.parse_args()


def collect_images(inputs: list[Path]) -> list[Path]:
    paths: set[Path] = set()
    for item in inputs:
        if not item.exists():
            print(f"경고: 경로가 없습니다: {item}", file=sys.stderr)
            continue
        candidates = item.rglob("*") if item.is_dir() else (item,)
        for candidate in candidates:
            if candidate.is_file() and candidate.suffix.lower() in SUPPORTED_SUFFIXES:
                paths.add(candidate)
    return sorted(paths, key=lambda path: str(path).casefold())


def is_within(path: Path, parent: Path) -> bool:
    try:
        path.resolve().relative_to(parent.resolve())
    except ValueError:
        return False
    return True


def page_path(base: Path, page_number: int, page_count: int) -> Path:
    if page_count == 1:
        return base
    return base.with_name(f"{base.stem}-{page_number:03d}{base.suffix}")


def fit_label(draw: ImageDraw.ImageDraw, text: str, width: int, font: ImageFont.ImageFont) -> str:
    if draw.textlength(text, font=font) <= width:
        return text
    ellipsis = "..."
    while text and draw.textlength(text + ellipsis, font=font) > width:
        text = text[:-1]
    return text + ellipsis


def render_tile(
    image_path: Path,
    index: int,
    thumb_size: tuple[int, int],
    label_height: int,
    font: ImageFont.ImageFont,
) -> Image.Image:
    thumb_width, thumb_height = thumb_size
    tile = Image.new("RGB", (thumb_width, thumb_height + label_height), "white")
    draw = ImageDraw.Draw(tile)
    try:
        with Image.open(image_path) as source:
            frame_count = getattr(source, "n_frames", 1)
            frame_index = frame_count // 2 if frame_count > 1 else 0
            source.seek(frame_index)
            source = ImageOps.exif_transpose(source).convert("RGB")
            preview = ImageOps.contain(source, thumb_size)
            x = (thumb_width - preview.width) // 2
            y = (thumb_height - preview.height) // 2
            tile.paste(preview, (x, y))
            dimensions = f"{source.width}x{source.height}"
            if frame_count > 1:
                dimensions += f" · frame {frame_index + 1}/{frame_count}"
    except (OSError, UnidentifiedImageError, ValueError) as exc:
        draw.rectangle((0, 0, thumb_width - 1, thumb_height - 1), outline="#b91c1c", width=3)
        draw.text((10, 10), "미리보기 실패", fill="#b91c1c", font=font)
        dimensions = type(exc).__name__

    draw.line((0, thumb_height, thumb_width, thumb_height), fill="#cbd5e1", width=1)
    label = f"{index:03d}  {image_path.name}"
    draw.text(
        (8, thumb_height + 7),
        fit_label(draw, label, thumb_width - 16, font),
        fill="#111827",
        font=font,
    )
    draw.text(
        (8, thumb_height + 25),
        fit_label(draw, dimensions, thumb_width - 16, font),
        fill="#4b5563",
        font=font,
    )
    draw.rectangle((0, 0, tile.width - 1, tile.height - 1), outline="#94a3b8", width=1)
    return tile


def main() -> int:
    args = parse_args()
    numeric_values = (args.columns, args.rows, args.thumb_width, args.thumb_height)
    if any(value < 1 for value in numeric_values):
        raise SystemExit("열·행·썸네일 크기는 모두 1 이상이어야 합니다.")

    output = args.output
    if output.suffix.lower() != ".png":
        raise SystemExit("출력 파일 확장자는 .png여야 합니다.")
    if is_within(output, Path("assets")) and not args.allow_public_output:
        raise SystemExit(
            "개인정보 노출 방지를 위해 assets/ 출력은 기본 차단됩니다. "
            "검토가 끝났다면 --allow-public-output을 명시하세요."
        )

    images = collect_images(args.inputs)
    if not images:
        raise SystemExit("지원되는 이미지 파일을 찾지 못했습니다.")

    output.parent.mkdir(parents=True, exist_ok=True)
    font = ImageFont.load_default()
    label_height = 48
    gutter = 16
    header_height = 46
    per_page = args.columns * args.rows
    page_count = math.ceil(len(images) / per_page)
    sheet_width = gutter + args.columns * (args.thumb_width + gutter)
    sheet_height = header_height + args.rows * (args.thumb_height + label_height + gutter)

    for page_index in range(page_count):
        start = page_index * per_page
        current = images[start : start + per_page]
        sheet = Image.new("RGB", (sheet_width, sheet_height), "#f8fafc")
        draw = ImageDraw.Draw(sheet)
        draw.text(
            (gutter, 14),
            f"개인정보 검토용 · {page_index + 1}/{page_count} · {len(images)} files",
            fill="#111827",
            font=font,
        )
        for local_index, image_path in enumerate(current):
            row, column = divmod(local_index, args.columns)
            x = gutter + column * (args.thumb_width + gutter)
            y = header_height + row * (args.thumb_height + label_height + gutter)
            tile = render_tile(
                image_path,
                start + local_index + 1,
                (args.thumb_width, args.thumb_height),
                label_height,
                font,
            )
            sheet.paste(tile, (x, y))
        destination = page_path(output, page_index + 1, page_count)
        sheet.save(destination, "PNG", optimize=True)
        print(destination)

    print(
        "주의: 생성 파일은 개인정보 검토용입니다. 공개 전 이름·이메일·사진·학급명을 확인하세요.",
        file=sys.stderr,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
