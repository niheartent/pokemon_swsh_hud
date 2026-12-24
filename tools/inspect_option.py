"""Inspect the local simplified Chinese option layouts and their native capture."""
import argparse
import json
import math
from pathlib import Path

from inspect_xmenu import REFERENCE, print_tree, read_file

ASSETS = REFERENCE / "ui_assets"
FOLDER = Path("option/option_top_00_sch")
LAYOUT = ASSETS / "layouts" / FOLDER
IMAGES = ASSETS / "ui" / FOLDER


def read_options():
    records = [read_file(p, LAYOUT.parent / "option_top_00" / p.name)
               for p in sorted(LAYOUT.glob("*.bflyt"))]
    files = {r["name"]: r["file"] for r in records}
    if "option_top_00" not in files or len(files) != len(records):
        raise ValueError("Missing or ambiguous option layouts")
    for r in records:
        for n in r["nodes"]:
            if n["tag"] == "prt1":
                n["part_file"] = files[n["part"]]
        r["missing_png"] = [t for t in r.get("txl1", []) if not (IMAGES / (t + ".png")).is_file()]
        r["shared"] = []
    for screen in ("xmenu", "pokelist"):
        folder = ASSETS / "layouts" / screen / (screen + "_top_00_sch")
        others = {p.read_bytes(): p.stem for p in folder.glob("*.bflyt")}
        for r in records:
            match = others.get((LAYOUT / (r["file"] + ".bflyt")).read_bytes())
            if match:
                r["shared"].append(screen + "/" + match)
    return records


def measure(records):
    """Measure this capture only. Use half-open bounds for all pixel intervals."""
    import numpy as np
    from PIL import Image

    def pixels(path):
        with Image.open(path) as im:
            return np.asarray(im.convert("RGBA"))

    def spans(mask, gap=1):
        xs = np.flatnonzero(mask)
        return [(int(s[0]), int(s[-1]+1))
                for s in np.split(xs, np.flatnonzero(np.diff(xs) > gap)+1) if s.size]

    def bbox(mask, x=0, y=0):
        ys, xs = np.where(mask)
        return tuple(map(int, (xs.min()+x, ys.min()+y, xs.max()+x+1, ys.max()+y+1)))

    def color(n):
        return list(bytes.fromhex(n["rgba"][0])[:3])

    def tree(r):
        return {n["name"]: n for n in r["nodes"]}

    layouts = {r["name"]: tree(r) for r in records}
    root = layouts["option_top_00"]
    row = layouts["option_button_00"]
    a = pixels(REFERENCE / "screenshot/设置.png")[:, :, :3]
    if a.shape != (1080, 1920, 3):
        raise ValueError("Expected a native 1920x1080 screenshot")

    # The outer color is visible in two bands. Sample clear scanlines only.
    outer, inner = [root[f"P_option_top_bg_0{i}"] for i in (1, 2)]
    theta = math.radians(-root["N_bg"]["rotation"][2])
    half = [n["size"][0]/2 for n in (outer, inner)]
    for y in (0, 200, 310, 498, 840, 1033):
        mid = 960 + (539.5-y) * math.tan(theta)
        edges = [mid + d/math.cos(theta) for d in (-half[0], -half[1], half[1], half[0])]
        print("band", y, "predicted", [round(x, 2) for x in edges if 0 < x < 1920],
              "observed", spans((a[y] == color(outer)).all(1)))
    title = root["P_sene_title_option_00"]
    mask = pixels(IMAGES / (title["texture"] + ".png"))[:, :, 0] > 128
    print("title local/screen", bbox(mask), bbox(a[:200].max(2) < 35))

    # Compare only pixels of the two flat background colors with the mirrored quadrant.
    gear = root["P_icon_top_bg_00"]
    quadrant = pixels(IMAGES / (gear["texture"] + ".png"))[:, :, 0]
    y, x = np.mgrid[310:852, 525:1610]
    sample = a[y, x]
    marked = (sample == [192, 181, 255]).all(2)
    clean = marked | (sample == color(inner)).all(2)
    dx = x[clean] + .5 - (960 + gear["xy"][0])
    dy = y[clean] + .5 - (540 - gear["xy"][1])
    angle = math.radians(gear["rotation"][2])
    c, s = math.cos(angle), math.sin(angle)
    u = np.floor(quadrant.shape[1] - abs(dx*c-dy*s)).astype(int)
    v = np.floor(quadrant.shape[0] - abs(dx*s+dy*c)).astype(int)
    valid = (u >= 0) & (v >= 0)
    match = np.zeros_like(u, dtype=bool)
    match[valid] = quadrant[v[valid], u[valid]] > 127
    print("gear compared/marked/disagreements", match.size, int(marked.sum()),
          int((match != marked[clean]).sum()))

    area, clip = root["B_list_option_area_00"], root["S_scissor_00"]
    if area["xy"] != clip["xy"] or area["size"] != clip["size"]:
        raise ValueError("Bounds and scissor differ")
    group = root["N_option_button"]
    center = [960+group["xy"][0], 540-group["xy"][1]-clip["xy"][1]]
    print("viewport", center, clip["size"], area["user_ints"])
    start = int(center[1] - area["user_ints"]["ScrollStartY"])
    pitch = area["user_ints"]["ScrollSpaceY"]
    for i in range(7):
        y = start + pitch*i
        columns = [(270, 760), (809, 1050), (1080, 1300), (1350, 1590)] if not i else [
            (265, 758), (790, 1200), (1230, 1660)]
        ink = []
        for left, right in columns:
            q = a[y-30:y+30, left:right]
            gray = np.ptp(q, axis=2) == 0
            if not i:
                gray &= q[:, :, 0] != 0
            tone = int(np.bincount(q[gray][:, 0]).argmax())
            ink.append((bbox(gray, left, y-30), tone))
        raw_y = center[1] - root[f"L_option_button_{i:02}"]["xy"][1]
        print("row", i, "static/scroll", raw_y, y, "glyph bounds and gray", ink)

    # Estimate the diagonal separator from fractional blue coverage at each pixel.
    rows = np.arange(start-34, start+34)
    seam = 750 + a[rows, 750:810, 2].sum(1)/float(a[start, 500, 2])
    slope, intercept = np.polyfit(rows+.5-start, seam, 1)
    print("focus separator center/angle", round(intercept, 2), round(math.degrees(math.atan(-slope)), 2))
    cursor = pixels(ASSETS / "ui/cursor/cursor/cursor_black_00^t.png")
    cy, cx = np.where(cursor[:, :, 3] > 247)
    rgb = cursor[cy, cx, :3].astype(float)
    err, x, y = min((float(abs(a[y-62+cy, x-62+cx]-rgb).mean()), x, y)
                    for y in range(start-6, start+7) for x in range(176, 266))
    print("cursor anchor/observed/MAE", 960+row["N_cursor"]["xy"][0], x, y, round(err, 2))

    bar = root["N_scroll_bar_00"]
    bx = int(center[0]+bar["xy"][0])
    by = 540-group["xy"][1]-bar["xy"][1]
    print("track endpoints", [by+root[f"N_{end}_00"]["xy"][0] for end in ("top", "bottom")])
    for part in ("front", "rear"):
        shade = color(root[f"W_scroll_{part}_00"])
        print(part, "y / bounds", spans((a[:, bx] == shade).all(1)),
              bbox((a[:900, bx-15:bx+16] == shade).all(2), bx-15))

    # Independent comparison only. These panels are not linked from option_top_00.
    msg = tree(read_file(ASSETS / "layouts/msg_sys/msg_sys_00/0004.bflyt"))
    print("message pos/size", msg["pos"]["xy"], msg["P_bg_00"]["size"])
    print("message dark bounds", bbox(a[842:1034, 400:1520].max(2) < 90, 400, 842))
    for top in (878, 938):
        print("message text", bbox(a[top:top+60, 480:1440].min(2) > 240, 480, top))
    footer = int(np.flatnonzero((a[:, 0] == 0).all(1))[0])
    print("footer", footer, spans((a[footer:].min(2) > 127).any(0), 7))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--json", action="store_true", help="Include materials, scroll parameters and groups")
    mode.add_argument("--measure", action="store_true", help="Compare native PNGs (Pillow and NumPy)")
    args = parser.parse_args()
    records = read_options()
    if args.json:
        print(json.dumps(records, ensure_ascii=False, indent=2))
    elif args.measure:
        measure(records)
    else:
        for record in records:
            print_tree(record)
            print("Shared", record["shared"], "Missing PNGs", record["missing_png"])
            for node in record["nodes"]:
                if "ScrollSpaceY" in node.get("user_ints", {}):
                    print(node["name"], node["user_ints"])
