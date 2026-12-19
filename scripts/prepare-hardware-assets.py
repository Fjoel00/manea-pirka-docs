"""Prepara derivados públicos con Pillow (no requerido para compilar Astro)."""

import json
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "entrega-web-hardware"
OUTPUT = ROOT / "public/assets/hardware"
MANIFEST = ROOT / "src/data/hardware-images.json"
PARTS = json.loads((SOURCE / "references/parts.json").read_text(encoding="utf-8"))
PCB_SOURCES = {
    "front": SOURCE / "pcb/05-pcb-3d-frente.png",
    "back": SOURCE / "pcb/05-pcb-layout-kicad.png",
    "perspective": SOURCE / "pcb/05-pcb-3d-isometrica.png",
}


def export(folder, stem, quality, max_width=None, source_path=None):
    path = source_path or SOURCE / folder / f"{stem}.png"
    image = Image.open(path).convert("RGBA")
    x0, y0, x1, y1 = image.getchannel("A").getbbox()
    cropped = image.crop((x0, y0, x1, y1))
    if max_width and cropped.width > max_width:
        cropped.thumbnail((max_width, cropped.height), Image.Resampling.LANCZOS)
    cropped.save(OUTPUT / f"{stem}.webp", "WEBP", quality=quality, method=6, exact=False)
    return {"x": x0, "y": y0, "width": x1 - x0, "height": y1 - y0}


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    manifest = {
        "assembled": export("pirka", "assembled", 94),
        "reference": export("pirka", "exploded-reference", 86, max_width=860),
        "parts": {},
        "pcb": {},
    }
    for part in sorted(PARTS["parts"], key=lambda item: item["zIndex"]):
        part_id = part["id"]
        manifest["parts"][part_id] = {
            **export("pirka", Path(part["file"]).stem, 92),
            "z": part["zIndex"],
            "dx": part["explodedOffset"]["x"],
            "dy": part["explodedOffset"]["y"],
        }
    for view in ("front", "back", "perspective"):
        manifest["pcb"][view] = export("pcb", f"pcb-{view}", 95, source_path=PCB_SOURCES[view])
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
