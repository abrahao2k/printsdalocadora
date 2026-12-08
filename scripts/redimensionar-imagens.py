from pathlib import Path
import sys

from PIL import Image


def resize_pngs(folder: Path, target_width: int = 600) -> None:
    for path in sorted(folder.glob("*.png")):
        with Image.open(path) as source:
            if source.width == target_width:
                continue

            height = max(1, round(source.height * target_width / source.width))
            has_alpha = "A" in source.getbands() or "transparency" in source.info
            image = source.convert("RGBA" if has_alpha else "RGB")
            resized = image.resize((target_width, height), Image.Resampling.LANCZOS)
            resized.save(path, format="PNG", optimize=True)
            print(f"Redimensionada: {path.name} ({source.width}x{source.height} -> {target_width}x{height})")


if __name__ == "__main__":
    image_folder = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("imagens")
    if not image_folder.is_dir():
        raise SystemExit(f"Pasta não encontrada: {image_folder}")
    resize_pngs(image_folder)
