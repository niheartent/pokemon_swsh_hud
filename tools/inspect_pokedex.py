"""Inspect local Pokedex layouts. Measure the two supplied native captures without rendering."""
import argparse
import json
import math

from inspect_xmenu import REFERENCE, print_tree, read_file

ASSETS = REFERENCE / "ui_assets"
FOLDERS = ("pokedex_bg", "pokedex_top_sch", "pokedex_list", "pokedex_details")


def read_dex():
    records = []
    for folder in FOLDERS:
        base = ASSETS / "layouts/pokedex" / folder
        images = ASSETS / "ui/pokedex" / folder
        group = [read_file(p, base.parent / "pokedex_top" / p.name if folder.endswith("_sch") else None)
                 for p in sorted(base.glob("*.bflyt"))]
        files = {r["name"]: r["file"] for r in group}
        if not files or len(files) != len(group):
            raise ValueError(f"Missing or ambiguous layouts in {base}")
        for r in group:
            r["folder"] = folder
            r["missing_png"] = [t for t in r.get("txl1", []) if not (images / (t + ".png")).is_file()]
            for node in r["nodes"]:
                if "part" in node:
                    node["part_file"] = files[node["part"]]
        records.extend(group)
    return records


def measure(records):
    import numpy as np
    from PIL import Image

    def pixels(path):
        with Image.open(path) as im:
            return np.asarray(im.convert("RGBA"))

    def capture(name):
        im = pixels(REFERENCE / "screenshot" / (name + ".png"))
        if im.shape[:2] != (1080, 1920):
            raise ValueError("Expected 1920x1080 PNG")
        return im[:, :, :3]

    def spans(mask, gap=1):
        xs = np.flatnonzero(mask)
        return [(int(s[0]), int(s[-1]+1))
                for s in np.split(xs, np.flatnonzero(np.diff(xs) > gap)+1) if s.size]

    def bounds(mask, x=0, y=0):
        ys, xs = np.where(mask)
        return tuple(map(int, (xs.min()+x, ys.min()+y, xs.max()+x+1, ys.max()+y+1)))

    roots = {r["name"]: {n["name"]: n for n in r["nodes"]} for r in records
             if r["name"] in FOLDERS}
    bg, listing, detail = (roots[k] for k in ("pokedex_bg", "pokedex_list", "pokedex_details"))
    a, b = capture("图鉴-精灵"), capture("图鉴-选中精灵")
    theta = math.radians(-bg["P_bg_l_01"]["rotation"][2])
    c = math.cos(theta)
    for im, state, model, x, y, h in ((a, "01", listing["B_inframe_00"], 1450, 189, 35),
                                       (b, "02", detail["B_model_poke_loader_00"], 1210, 188, 48)):
        outer, inner = (bg[f"P_bg_{key}_{state}"] for key in ("l", "m"))
        mid = 960 + outer["xy"][0]
        if state == "02":
            mid += bg["N_inout_01"]["xy"][0]/c
        distances = [-outer["size"][0]/2, -inner["size"][0]/2]
        print("state", state, "effective axis", round(mid, 3), "model", model["xy"], model["size"])
        for line in (0, 805, 980, 1033):
            edges = [mid + (539.5-line)*math.tan(theta) + d/c for d in distances+[-v for v in distances[::-1]]]
            print("band", line, [round(t, 2) for t in edges if 0 < t < 1920],
                  spans((im[line] == [244, 82, 59]).all(1)))
        # Orange contributes R-G=160, black and white text contribute zero.
        ys = np.arange(y-h+1, y+h-1)
        patch = im[ys, x-38:x+38].astype(float)
        edge = x-38 + (patch[:, :, 0]-patch[:, :, 1]).sum(1)/160
        slope, center = np.polyfit(ys+.5-y, edge, 1)
        print("seam x/angle", round(center, 2), round(math.degrees(math.atan(-slope)), 2))
        print("footer", spans((im[1034:].min(2) > 127).any(0), 7))

    clip = listing["S_scissor_00"]
    scroll = listing["B_list_participant_area"]["user_ints"]
    first = int(540-clip["xy"][1]-scroll["ScrollStartY"])
    print("clip", clip["size"], scroll)
    for i in range(7):
        y = first + i*scroll["ScrollSpaceY"]
        patch = a[y-38:y+38, 1180:1380]
        ink = patch.min(2) > 220 if not i else patch[:, :, 0] < 220
        print("row", i+1, y, "number", bounds(ink, 1180, y-38))
    for color in ([255, 90, 69], [142, 0, 0]):
        print("scroll", color, bounds((a[:1034, 1880:] == color).all(2), 1880))
    arrow = pixels(ASSETS / "ui/cursor/cursor/cursor_black_00^t.png")
    cy, cx = np.where(arrow[:, :, 3] > 247)
    rgb = arrow[cy, cx, :3].astype(float)
    err, x, y = min((float(abs(a[y-62+cy, x-62+cx]-rgb).mean()), x, y)
                    for y in range(184, 195) for x in range(1030, 1110))
    print("cursor x/y/MAE", x, y, round(err, 2))
    # Separate this species from the light field and from the two orange tones respectively.
    print("list silhouette", bounds(a[250:810, 260:688].min(2) < 160, 260, 250))
    roi = b[300:810, 300:690].astype(int)
    diff = np.minimum(abs(roi-[249, 114, 72]).max(2), abs(roi-[253, 121, 74]).max(2))
    print("detail silhouette", bounds(diff > 10, 300, 300))
    print("detail table", spans((b[:, 940] == [219, 219, 218]).all(1)))
    print("detail description", spans((b[:, 940] == 255).all(1)))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--json", action="store_true")
    modes.add_argument("--measure", action="store_true", help="Requires Pillow and NumPy")
    args = parser.parse_args()
    records = read_dex()
    if args.json:
        print(json.dumps(records, ensure_ascii=False, indent=2))
    elif args.measure:
        measure(records)
    else:
        for record in records:
            print(record["folder"], "missing PNGs", record["missing_png"])
            print_tree(record)
