"""Read-only audit of local layout, texture and upstream metadata (Python 3.10+)."""
import argparse
import csv
import hashlib
import json
import struct
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SAMPLES = (
    "xmenu/xmenu_top_00_sch", "pokelist/pokelist_top_00_sch", "option/option_top_00_sch",
    "bag/bag_top_00_sch", "pokedex/pokedex_top_sch", "pokedex/pokedex_bg",
    "pokedex/pokedex_list", "pokedex/pokedex_details",
)


def png_size(path):
    with path.open("rb") as f:
        header = f.read(24)
    if header[:16] != b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR":
        raise ValueError("invalid PNG header")
    w, h = struct.unpack_from(">II", header, 16)
    if not w or not h:
        raise ValueError("zero dimension")
    return w, h


def layout_size(path):
    """Verify the section boundaries and read lyt1 canvas size, not pane geometry."""
    data = path.read_bytes()
    if data[:6] != b"FLYT\xff\xfe":
        raise ValueError("unrecognized FLYT format or endianness")
    start, _, length, count = struct.unpack_from("<HIIH", data, 6)
    if start < 20 or length != len(data):
        raise ValueError("invalid header or file length")
    canvas = None
    for _ in range(count):
        tag, size = struct.unpack_from("<4sI", data, start)
        if size < 8 or start + size > length:
            raise ValueError("invalid section length")
        if tag == b"lyt1":
            if size < 20 or canvas is not None:
                raise ValueError("invalid lyt1")
            canvas = struct.unpack_from("<ff", data, start + 12)
        start += size
    if start != length or canvas is None or not all(v > 0 for v in canvas):
        raise ValueError("invalid section count or missing canvas")
    return canvas


def audit(root, details=False):
    base = root / "reference/ui_assets"
    screens = root / "reference/screenshot"
    upstream = root / "upstream"
    issues = []

    def rows(name):
        with (base / name).open(encoding="utf-8-sig", newline="") as f:
            result = list(csv.DictReader(f))
        duplicates = len(result) - len({tuple(row.values()) for row in result})
        print(name, "rows", len(result), "duplicate rows", duplicates)
        if duplicates or not result:
            issues.append(f"{name}: empty or duplicated rows")
        return result

    def index(records, key):
        values = {r[key]: r for r in records if r[key]}
        if len(values) != sum(bool(r[key]) for r in records):
            issues.append(f"duplicate nonempty {key} keys")
        return values

    def compare(label, expected, actual):
        delta = expected ^ actual
        if delta:
            issues.append(f"{label}: {len(delta)} differences, e.g. {sorted(delta)[:3]}")

    def inspect(folder, pattern, reader):
        sizes = {}
        for file in sorted(folder.rglob(pattern)):
            key = file.relative_to(folder).as_posix()
            try:
                sizes[key] = reader(file)
            except (ValueError, OSError, struct.error) as exc:
                issues.append(f"{key}: {exc}")
        if not sizes:
            issues.append(f"no {pattern} in {folder.name}")
        return sizes

    layouts = rows("layouts_index.csv")
    catalog = rows("catalog.csv")
    links = rows("layout_texture_map.csv")
    by_layout = index(layouts, "layout")
    by_png = index(catalog, "png")
    canvas = inspect(base / "layouts", "*.bflyt", layout_size)
    images = inspect(base, "*.png", png_size)
    shots = inspect(screens, "*.png", png_size)
    print("layouts", len(canvas), Counter(canvas.values()))
    print("PNGs", len(images), Counter(k.split("/")[0] for k in images))
    print("screenshots", len(shots), Counter(shots.values()))
    print("language suffix _sch", sum(r["layout"].split("/")[1].endswith("_sch") for r in layouts))
    compare("layout paths", set(by_layout), set(canvas))
    primary = {k for k in images if k.startswith(("ui/", "icons/"))}
    compare("catalog paths", set(by_png), primary)
    for table, sizes in ((by_layout, canvas), (by_png, images)):
        for key, r in table.items():
            if sizes.get(key) != (float(r["width"]), float(r["height"])):
                issues.append(f"dimensions or path mismatch: {key}")

    expected = {(r["layout"], t) for r in layouts for t in r["textures"].split()}
    mapped = {(r["layout"], r["texture"]) for r in links}
    compare("layout and texture pairs", expected, mapped)
    if len(mapped) != len(links):
        issues.append("non-unique layout and texture pair")
    for r in links:
        if r["png"] and by_png.get(r["png"], {}).get("texture") != r["texture"]:
            issues.append(f"incorrect catalog mapping: {r}")
    used = {r["png"] for r in links if r["png"]}
    refs = {r["layout"] for r in links}
    print("layouts with / without texture rows", len(refs), len(set(canvas) - refs))
    print("distinct linked PNGs / other catalog PNGs", len(used), len(primary - used))
    for group, records in (("catalog", catalog), ("mapping", links)):
        blanks = [r for r in records if not r["png"]]
        print(group, "blank paths", len(blanks), Counter(r["texture"] for r in blanks))
        if details:
            for row in blanks:
                print("BLANK", group, row)
    for folder in SAMPLES:
        prefix = folder + "/"
        matching = [r for r in links if r["layout"].startswith(prefix)]
        count = sum(key.startswith(prefix) for key in canvas)
        unique = {r["png"] for r in matching if r["png"]}
        missing = sum(not r["png"] for r in matching)
        print(folder, "layouts / links / unique PNGs / blanks", count, len(matching), len(unique), missing)
        if not count or not matching or missing:
            issues.append(f"sample needs review: {folder}")

    meta = json.loads((upstream / "source.json").read_text(encoding="utf-8"))
    script = (upstream / "pkm-hud.js").read_bytes()
    if hashlib.sha256(script).hexdigest() != meta["sha256"]:
        issues.append("upstream SHA-256 mismatch")
    if ("PK_VER='" + meta["version"] + "'").encode() not in script:
        issues.append("upstream version mismatch")
    packages = list(upstream.glob("*-v" + meta["version"] + ".json"))
    if len(packages) != 1 or json.loads(packages[0].read_text(encoding="utf-8-sig"))["content"].encode() != script:
        issues.append("missing, ambiguous or inconsistent import package")
    print("upstream", meta["version"], "issues", len(issues))
    for issue in issues[:20]:
        print("ERROR", issue, file=sys.stderr)
    return int(bool(issues))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--details", action="store_true", help="print each blank PNG mapping")
    args = parser.parse_args()
    try:
        sys.exit(audit(ROOT, args.details))
    except (OSError, ValueError, KeyError, csv.Error) as exc:
        sys.exit(f"Cannot verify local inputs: {exc}")
