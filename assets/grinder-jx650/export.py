"""Export responsive WebP files from the reviewed Imagegen masters (Pillow required)."""
import json
from pathlib import Path
from PIL import Image, PngImagePlugin

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "assets/grinder-jx650"
prompts = json.loads((ASSETS / "prompts.json").read_text())
prompt_by_name = {item["name"]: item for item in prompts}


def export(key, master_name, manifest, directory, hero=False):
    old = manifest[key]
    master = ASSETS / (master_name + ".png")
    with Image.open(master) as source:
        image = source.convert("RGB")
    width, height = image.size
    # Metadata preserves provenance; pixel content is not retouched or upscaled.
    metadata = PngImagePlugin.PngInfo()
    metadata.add_text("generation:prompt", prompt_by_name[master_name]["prompt"])
    metadata.add_text("generation:tool", "built-in image_gen")
    image.save(master, pnginfo=metadata)
    widths = sorted({min(item["width"], width) for item in old["variants"]} | {width}, reverse=True)
    if not hero:
        widths = [width] + sorted(w for w in widths if w < width)
    variants = []
    for w in widths:
        h = round(height * w / width)
        name = f"{key}-jx650-{w}.webp" if hero or w != width else f"{key}-jx650.webp"
        image.resize((w, h), Image.Resampling.LANCZOS).save(directory / name, "WEBP", quality=89, method=6)
        variants.append({"file": name, "width": w, "height": h})
    for item in old["variants"]:
        previous = directory / item["file"]
        if previous.name not in {item["file"] for item in variants}:
            previous.unlink(missing_ok=True)
    record = {"variants": variants, "master": str(master.relative_to(ROOT)),
              "origin": "ImageGen", "reference": "assets/grinder-jx650/prompts.json"}
    if hero:
        record.update(width=width, height=height)
        record["variants"].sort(key=lambda item: item["width"])
    else:
        record["prompt"] = prompt_by_name[master_name]["prompt"]
    manifest[key] = record
    print(key, f"{width}x{height}", len(variants), "WebP files")


premium_path = ROOT / "data/premium-media.json"
premium = json.loads(premium_path.read_text())
for key in ["grinder", "grinder-dark", "grinder-card", "station", "station-mobile"]:
    export(key, key, premium, ROOT / "public/images/premium")
premium_path.write_text(json.dumps(premium, ensure_ascii=False, indent=2) + "\n")

hero_path = ROOT / "data/hero-media.json"
heroes = json.loads(hero_path.read_text())
for key in ["grinder", "grinder-mobile", "equipment", "equipment-mobile"]:
    export(key, "hero-" + key, heroes, ROOT / "public/images/heroes", hero=True)
hero_path.write_text(json.dumps(heroes, ensure_ascii=False, indent=2) + "\n")
