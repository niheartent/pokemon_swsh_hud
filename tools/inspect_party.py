"""Read the local simplified Chinese party layouts and check two native captures."""
import argparse
import json
import math
from pathlib import Path

from inspect_xmenu import REFERENCE, print_tree, read_file

ASSETS = REFERENCE / "ui_assets"
FOLDER = Path("pokelist/pokelist_top_00_sch")
LAYOUT = ASSETS / "layouts" / FOLDER
IMAGES = ASSETS / "ui" / FOLDER


def read_party():
    records = [read_file(p, LAYOUT.parent / "pokelist_top_00" / p.name)
               for p in sorted(LAYOUT.glob("*.bflyt"))]
    files = {r["name"]: r["file"] for r in records}
    if not records or len(files) != len(records):
        raise ValueError("Missing party layouts or ambiguous part names")
    for r in records:
        for node in r["nodes"]:
            if node["tag"] == "prt1":
                node["part_file"] = files[node["part"]]
        r["missing_png"] = [t for t in r.get("txl1", []) if not (IMAGES / (t + ".png")).is_file()]
        r["shared"] = []
    for screen in ("bag", "xmenu"):
        other = ASSETS / "layouts" / screen / (screen + "_top_00_sch")
        blobs = {p.read_bytes(): p.stem for p in sorted(other.glob("*.bflyt"))}
        for r in records:
            match = blobs.get((LAYOUT / (r["file"] + ".bflyt")).read_bytes())
            if match:
                r["shared"].append(screen + "/" + match)
    return records


def measure(records):
    """Bounds are exclusive at right and bottom. Sampling windows belong to these PNGs."""
    import numpy as np
    from PIL import Image

    def pixels(path):
        with Image.open(path) as im:
            return np.asarray(im.convert("RGBA"))

    def bbox(mask, x=0, y=0):
        ys, xs = np.where(mask)
        return tuple(map(int, (xs.min()+x, ys.min()+y, xs.max()+x+1, ys.max()+y+1)))

    def spans(mask, gap=1):
        xs = np.flatnonzero(mask)
        return [(int(s[0]), int(s[-1]+1))
                for s in np.split(xs, np.flatnonzero(np.diff(xs) > gap)+1) if s.size]

    def capture(name):
        data = pixels(REFERENCE / "screenshot" / (name + ".png"))
        if data.shape[:2] != (1080, 1920):
            raise ValueError("Expected native 1920x1080 capture")
        return data[:, :, :3]

    def pos(node):
        x, y = node["xy"]
        return np.array([x, -y])

    nodes = {r["name"]: {n["name"]: n for n in r["nodes"]} for r in records}
    root = nodes["pokelist_top_00"]
    card = nodes["common_temochi_button_00"]
    rows = nodes["common_temochi_00"]
    a = capture("队伍-主界面")
    bag = capture("背包-选中携带的精灵")
    footer = int(np.flatnonzero((a[:, 0] == 0).all(1))[0])
    print("footer", footer, spans((a[footer:].min(2) > 127).any(0), 7))

    # Compare the unselected white outline with two semicircles.
    white = a[314:442, :750].min(2) > 127
    left = white.argmax(1)
    right = white.shape[1] - white[:, ::-1].argmax(1)
    dx = np.sqrt(64**2 - (np.arange(128) + 0.5 - 64)**2)
    residual = abs(np.r_[left - (150-dx), right - (610+dx)])
    print("capsule MAE/max", float(residual.mean()), float(residual.max()))
    print("right edge RGB", [bytes(a[y, -1]).hex() for y in (0, 450, 1033)])

    # Test the hypothesis of zero slide translation against every exposed edge.
    rot = root["N_rot_00"]
    theta = math.radians(-rot["rotation"][2])
    distances = [n["xy"][0] + n["size"][0]/2 for n in (root["P_bg_02"], root["P_bg_01"])]
    ys = np.arange(footer)
    mid = 960 + rot["xy"][0] + (539.5 - ys) * math.tan(theta)
    predicted = mid[:, None] + np.array(distances) / math.cos(theta)
    mask = (a[:footer] == [195, 40, 52]).all(2)
    stripes = [spans(row) for row in mask]
    if any(len(runs) != 1 for runs in stripes):
        raise ValueError("Expected one continuous dark red stripe per scanline")
    edges = np.array([runs[0] for runs in stripes])
    error = abs(predicted - edges)
    print("stripe width", np.unique(np.diff(edges, axis=1)), "degrees",
          np.degrees(np.arctan(-np.polyfit(ys, edges, 1)[0])),
          "MAE/max", round(float(error.mean()), 4), round(float(error.max()), 4))
    for y in (0, 234, 378, 500, 780, 900, 1000, 1033):
        print("edge", y, edges[y].tolist(), predicted[y].round(2).tolist())

    origin = np.array([960, 540]) + pos(root["L_temochi_00"])
    hp = card["L_gauge_HP_00"]
    gauge = nodes[hp["part"]]
    sizes = {o["target"]: o["size"] for o in hp["size_overrides"]}
    if sizes["P_bg_00"] != sizes["P_body_00"]:
        raise ValueError("HP track and fill disagree")
    width, height = map(int, sizes["P_body_00"])
    base = card["P_button_base_00"]
    for i in range(7):
        row = rows[f"L_pokelist_{i:02}"]
        center = origin + pos(row)
        b = center + pos(base)
        print("row", i, "visible bit", row["flags"] & 1, "base", b - np.array(base["size"])/2,
              b + np.array(base["size"])/2, "cursor", center + pos(card["N_cursor"]))
        if i >= 2:
            continue
        x, y = map(int, center + pos(hp) + pos(gauge["P_body_00"]))
        top = y - height//2
        line = a[y, x:x+width]
        cuts = np.flatnonzero((line[1:] != line[:-1]).any(1)) + 1
        vertical = spans((a[:, x] == line[0]).all(1))
        print("HP", (x, top, x+width, top+height), "observed y", vertical,
              "fill", cuts.tolist(), "expected", width * (19/26, 2/14)[i],
              "RGB", bytes(line[0]).hex(), bytes(line[-1]).hex())
        for label, left, right, dy, h in (("name", 216, 510, -63, 58),
                                          ("HP text", 218, 480, 12, 49),
                                          ("level", 500, 640, 12, 49)):
            ty = int(center[1]+dy)
            band = a[ty:ty+h, left:right]
            print(label, bbox(band.max(2) < 15 if i else band.min(2) > 240, left, ty))

    cursor = pixels(IMAGES / "cursor_black_00^t.png")
    cy, cx = np.where(cursor[:, :, 3] > 247)
    rgb = cursor[cy, cx, :3].astype(float)
    for label, frame in (("party", a), ("bag", bag)):
        best = min((float(abs(frame[y-62+cy, x-62+cx]-rgb).mean()), x, y)
                   for x in range(44, 120) for y in range(225, 237))
        print(label, "cursor MAE,x,y", best)
        sample = frame[best[2]+2]
        print(label, "HP green x", spans((sample == sample[218]).all(1)),
              "track x", spans((sample == sample[545]).all(1)))
    title = pixels(IMAGES / "pokelist_title_00^s.png")
    print("title local/screen", bbox(title[:, :, 0] > 128), bbox(a[:160, :810].max(2) < 15))
    print("inframe center", [960, 540] + pos(root["B_inframe_00"]))
    for cutoff in (180, 190, 196):
        print("subject estimate", cutoff, bbox(a[315:880, 1260:1680].min(2) < cutoff, 1260, 315))

    # Fit a circle to unoccluded sections of the white outer rim.
    points = []
    for y in range(522, 866):
        delta = np.diff(a[y, 1080:1245, 0].astype(int))
        i = delta.argmax()
        if delta[i] > 6:
            points.append((1081+i, y+0.5))
    for x in range(1510, 1845):
        hits = np.flatnonzero(np.diff(a[360:590, x, 0].astype(int)) > 6)
        if hits.size:
            points.append((x+0.5, 361+hits[0]))
    p = np.asarray(points)
    cx, cy, v = np.linalg.lstsq(np.c_[2*p, np.ones(len(p))], (p**2).sum(1), rcond=None)[0]
    print("watermark samples,x,y,r", len(p), float(cx), float(cy), math.sqrt(v+cx**2+cy**2))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--json", action="store_true", help="Include material and part overrides")
    mode.add_argument("--measure", action="store_true", help="Compare local PNGs (Pillow and NumPy)")
    args = parser.parse_args()
    records = read_party()
    if args.json:
        print(json.dumps(records, ensure_ascii=False, indent=2))
    elif args.measure:
        measure(records)
    else:
        for record in records:
            print_tree(record)
            print("Shared", record["shared"], "Missing PNGs", record["missing_png"])
