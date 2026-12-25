"""Read the local bag layouts and compare three native captures."""
import argparse
import json
import math

from inspect_xmenu import REFERENCE, print_tree, read_file

ASSETS = REFERENCE / "ui_assets"
BASE = ASSETS / "layouts/bag"
MAIN = BASE / "bag_top_00_sch"


def read_bag():
    records = [read_file(p, BASE / "bag_top_00" / p.name) for p in sorted(MAIN.glob("*.bflyt"))]
    files = {r["name"]: r["file"] for r in records}
    if "bag_top_00" not in files or len(files) != len(records):
        raise ValueError("Missing or ambiguous bag layouts")
    party = ASSETS / "layouts/pokelist/pokelist_top_00_sch"
    shared = {p.read_bytes(): p.stem for p in party.glob("*.bflyt")}
    for r in records:
        r["party_file"] = shared.get((MAIN / (r["file"] + ".bflyt")).read_bytes())
        r["missing_png"] = [t for t in r.get("txl1", [])
                            if not (ASSETS / "ui/bag/bag_top_00_sch" / (t + ".png")).is_file()]
        for n in r["nodes"]:
            if "part" in n:
                n["part_file"] = files[n["part"]]
    return records


def measure(records):
    import numpy as np
    from PIL import Image

    def pixels(p):
        with Image.open(p) as im:
            return np.asarray(im.convert("RGBA"))

    def spans(mask, gap=1):
        xs = np.flatnonzero(mask)
        return [(int(v[0]), int(v[-1]+1)) for v in
                np.split(xs, np.flatnonzero(np.diff(xs) > gap)+1) if v.size]

    def box(mask, x=0, y=0):
        j, i = np.where(mask)
        return tuple(map(int, (x+i.min(), y+j.min(), x+i.max()+1, y+j.max()+1)))

    def nodes(r):
        return {n["name"]: n for n in r["nodes"]}

    root = nodes(next(r for r in records if r["name"] == "bag_top_00"))
    frames = [pixels(REFERENCE / "screenshot" / ("背包-"+name+".png"))[:, :, :3]
              for name in ("进入界面", "道具携带提示", "选中携带的精灵")]
    if any(f.shape != (1080, 1920, 3) for f in frames):
        raise ValueError("Expected 1920x1080 PNGs")
    a, b, c = frames
    rot = root["N_rot_00"]
    angle = math.radians(-rot["rotation"][2])
    for y in (0, 350, 500, 760, 820, 1033):
        mid = 960 + rot["xy"][0] + (539.5-y)*math.tan(angle)
        edges = [round(mid-root[key]["size"][0]/2/math.cos(angle), 2)
                 for key in ("P_bg_01", "P_bg_00")]
        print("band", y, edges, spans((a[y] == [230, 163, 0]).all(1)))
    for i in range(9):
        x = 960 + int(root[f"L_categoryBtn_{i:02}"]["xy"][0])
        patch = a[58:155, x-40:x+40]
        print("category", i, x, box(patch.min(2) > 240 if i else patch.max(2) < 20, x-40, 58))

    clip = root["S_scissor_00"]
    scroll = root["B_bag_scroll"]["user_ints"]
    x = 960 + clip["xy"][0] + scroll["ScrollStartX"]
    y = 540 - clip["xy"][1] - scroll["ScrollStartY"]
    print("rows", x, [y+i*scroll["ScrollSpaceY"] for i in range(10)])
    print("name ink", box(a[222:290, 1020:1350].min(2) > 240, 1020, 222),
          box(a[310:380, 1020:1350].max(2) < 15, 1020, 310))
    ys = np.arange(222, 290)
    edge = 1540 + (1-a[ys, 1540:1598, 0].astype(float)/227).sum(1)
    slope, center = np.polyfit(ys+.5-y, edge, 1)
    print("separator", round(center, 2), round(math.degrees(math.atan(-slope)), 2))
    print("description ink y", [(l+875, r+875) for l, r in spans((a[875:1034, 875:1200].max(2) < 40).any(1))])
    cursor = pixels(ASSETS / "ui/cursor/cursor/cursor_black_00^t.png")
    cy, cx = np.where(cursor[:, :, 3] > 247)
    ink = cursor[cy, cx, :3].astype(float)
    for frame, left, top in ((a, 950, 256), (c, 58, 228)):
        err, px, py = min((float(abs(frame[j-62+cy, i-62+cx]-ink).mean()), i, j)
                          for j in range(top-6, top+7) for i in range(left-25, left+26))
        print("cursor x/y/MAE", px, py, round(err, 2))
    for f in frames:
        print("left RGB", bytes(f[500, 0]).hex(), "footer", spans((f[1034:].min(2) > 127).any(0), 7),
              "changed item pixels", int((f[221:291, 990:1742] != a[221:291, 990:1742]).any(2).sum()))
    # External comparison layouts, not prt1 links in the bag.
    context = nodes(read_file(ASSETS / "layouts/context/context_00/0001.bflyt"))
    msg = nodes(read_file(ASSETS / "layouts/msg_sys/msg_sys_00/0004.bflyt"))
    print("popup corner", context["N_pos_rb"]["xy"], "white bounds excluding arrow",
          box(b[600:855, 1290:1650].min(2) > 248, 1290, 600))
    print("popup label ink", [box(b[t:t+55, 1330:1530].min(2) > 240 if t == 642 else
                                  b[t:t+55, 1330:1530].max(2) < 20, 1330, t) for t in (642, 702, 762)])
    print("message size", msg["P_bg_00"]["size"], "dark runs", spans(c[863].max(1) < 85),
          spans(c[:, 1500].max(1) < 85))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--json", action="store_true")
    modes.add_argument("--measure", action="store_true", help="Requires Pillow and NumPy")
    args = parser.parse_args()
    records = read_bag()
    if args.json:
        print(json.dumps(records, ensure_ascii=False, indent=2))
    elif args.measure:
        measure(records)
    else:
        for record in records:
            print_tree(record)
            print("Party match", record["party_file"], "Missing PNGs", record["missing_png"])
