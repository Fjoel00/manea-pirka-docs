"""Prepara derivados públicos con Pillow (no requerido para compilar Astro)."""

import json
from pathlib import Path

from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "entrega-web-hardware"
OUTPUT = ROOT / "public/assets/hardware"
MANIFEST = ROOT / "src/data/hardware-images.json"
PARTS = json.loads((SOURCE / "references/parts.json").read_text(encoding="utf-8"))


def redact_pcb(image, view):
    """Quita leyendas de pines/señales, conservando la geometría del render."""
    zones = {
        "front": [((731, 538, 983, 563), (719, 552)), ((1059, 538, 1252, 563), (1043, 552))],
        "back": [
            ((667, 632, 866, 657), (650, 645)),
            ((936, 632, 1192, 657), (932, 649)),
        ],
    }
    for box, sample in zones.get(view, []):
        # La serigrafía clara, incluidas sus aristas antialias, se reemplaza en
        # el bitmap final. Los pads y las pistas no se cubren con un overlay web.
        area = image.crop(box)
        mask = Image.new("L", area.size)
        mask.putdata([255 if min(r, g, b) >= 105 and a else 0 for r, g, b, a in area.getdata()])
        mask = mask.filter(ImageFilter.MaxFilter(5))
        image.paste(Image.new("RGBA", area.size, image.getpixel(sample)), box[:2], mask)
    if view == "back":
        # Estas leyendas se imprimen sobre pistas: cubrir rectángulos completos
        # evita que queden siluetas legibles con un color distinto al de la placa.
        substrate = image.getpixel((670, 1110))
        for x in range(1050, 1471, 70):
            image.paste(substrate, (x - 14, 678, x + 15, 800))
        for x in range(980, 1471, 70):
            image.paste(substrate, (x - 15, 839, x + 16, 928))
    return image


def export(folder, stem, quality, view=None, max_width=None):
    image = Image.open(SOURCE / folder / f"{stem}.png").convert("RGBA")
    if view:
        image = redact_pcb(image, view)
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
        manifest["pcb"][view] = export("pcb", f"pcb-{view}", 95, view)
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
