"""Read local X-menu and Rotom message samples. No renderer or file writes."""
import argparse
import hashlib
import json
import math
import re
import struct
from pathlib import Path

REFERENCE = Path(__file__).resolve().parents[1] / "reference"
FOLDER = Path("xmenu/xmenu_top_00_sch")
LAYOUT = REFERENCE / "ui_assets/layouts" / FOLDER
IMAGES = REFERENCE / "ui_assets/ui" / FOLDER
FILES = ("0024", "0000", "0006", "0016")


def string(data, offset=0):
    return data[offset:].split(b"\0", 1)[0].decode("ascii")


def read_sections(data):
    if data[:6] != b"FLYT\xff\xfe":
        raise ValueError("Expected little-endian FLYT")
    pos, version, size, count = struct.unpack_from("<HIIH", data, 6)
    if version != 0x09000000 or size != len(data) or pos != 20:
        raise ValueError("Unexpected sample header")
    for _ in range(count):
        tag, length = struct.unpack_from("<4sI", data, pos)
        if length < 8 or pos + length > size:
            raise ValueError(f"Section outside file at {pos}")
        yield tag.decode("ascii"), pos, data[pos:pos + length]
        pos += length
    if pos != size:
        raise ValueError("Unexpected trailing data")


def names(data):
    count = struct.unpack_from("<H", data, 8)[0]
    return [string(data, p + 12) for p in struct.unpack_from(f"<{count}I", data, 12)]


def materials(data, textures):
    count = struct.unpack_from("<H", data, 8)[0]
    result = []
    for p in struct.unpack_from(f"<{count}I", data, 12):
        flags = struct.unpack_from("<I", data, p + 28)[0]
        # The option slider has two texture references before its two transforms.
        if flags not in (0, 0x15, 0x6A, 0x415, 0x815, 0x800D5):
            raise ValueError("Unsupported sample material")
        mat = {"name": string(data, p), "flags": flags, "rgba40": data[p+40:p+44].hex()}
        if flags:
            layers = 2 if flags == 0x6A else 1
            maps = []
            for i in range(layers):
                idx, mode_u, mode_v = struct.unpack_from("<HBB", data, p + 44 + 4*i)
                srt = struct.unpack_from("<5f", data, p + 44 + 4*layers + 20*i)
                maps.append(dict(texture=textures[idx], sample_bytes=[mode_u, mode_v], srt=list(srt)))
            mat.update(maps[0])
            if layers > 1:
                mat["maps"] = maps
        result.append(mat)
    return result


def read_layout(number, message=False):
    folder = LAYOUT.parent / "xmenu_rotom_00" if message else LAYOUT
    path = folder / (number + ".bflyt")
    return read_file(path, None if message else LAYOUT.parent / "xmenu_top_00" / path.name)


def read_file(path, common_path=None):
    number = path.stem
    blob = path.read_bytes()
    common = None if common_path is None else common_path.read_bytes()
    nodes, stack, groups, strings, sections = [], [], {}, [], {}
    report = dict(file=number, sha256=hashlib.sha256(blob).hexdigest(), same_as_common=None if common is None else blob == common,
                  nodes=nodes, groups=groups, metadata_strings=strings, sections=sections)
    for tag, offset, d in read_sections(blob):
        sections[tag] = sections.get(tag, 0) + 1
        if tag == "lyt1":
            w, h, pw, ph = struct.unpack_from("<4f", d, 12)
            report.update(name=string(d, 28), canvas=[w, h], part_size=[pw, ph])
        elif tag in ("txl1", "fnl1"):
            report[tag] = names(d)
        elif tag == "mat1":
            report[tag] = materials(d, report["txl1"])
        elif tag == "pas1":
            stack.append(nodes[-1]["name"])
        elif tag == "pae1":
            stack.pop()
        elif tag == "grp1":
            count = struct.unpack_from("<H", d, 42)[0]
            groups[string(d, 8)] = [string(d, 44 + 24 * i) for i in range(count)]
        elif tag in ("cnt1", "usd1"):
            if tag == "usd1":
                # Offsets are relative to each 12-byte descriptor, not the section.
                for i in range(struct.unpack_from("<H", d, 8)[0]):
                    pos = 12 + 12*i
                    key, value, count, kind = struct.unpack_from("<IIHB", d, pos)
                    if kind == 1 and count == 1:
                        owner = nodes[-1] if nodes else report
                        owner.setdefault("user_ints", {})[string(d, pos+key)] = struct.unpack_from("<i", d, pos+value)[0]
            values = [v.decode() for v in re.findall(rb"[A-Za-z][A-Za-z0-9_]{1,}\x00", d[8:])]
            if values:
                strings.append((hex(offset), tag, [v.rstrip("\0") for v in values]))
        elif tag in ("pan1", "pic1", "txt1", "wnd1", "prt1", "ali1", "bnd1", "scr1"):
            x, y, z, rx, ry, rz, sx, sy, w, h = struct.unpack_from("<10f", d, 44)
            node = dict(name=string(d, 12), tag=tag, offset=hex(offset), parents=stack.copy(),
                        flags=d[8], anchor=hex(d[9]), alpha=d[10], xy=[x, y], z=z,
                        rotation=[rx, ry, rz], scale=[sx, sy], size=[w, h])
            if tag == "ali1":
                node.update(alignment_fields=struct.unpack_from("<IfI", d, 84))
            elif tag == "prt1":
                # These samples use a 40-byte override record. Do not infer a numeric filename.
                overrides = struct.unpack_from("<I", d, 84)[0]
                node.update(part=string(d, 96 + 40 * overrides), overrides=overrides)
                for pos in range(96, 96 + 40 * overrides, 40):
                    flags, _, pic, _, pane = struct.unpack_from("<HHIII", d, pos + 24)
                    if flags != 0x1000 or not pane:
                        continue
                    item = dict(target=string(d, pos), pane_offset=pane,
                                size=struct.unpack_from("<2f", d, pane + 40))
                    if pic and d[pic:pic+4] == b"pic1":
                        item.update(pic_offset=pic, material=struct.unpack_from("<H", d, pic + 100)[0])
                    node.setdefault("size_overrides", []).append(item)
            elif tag == "pic1":
                idx = struct.unpack_from("<H", d, 100)[0]
                node.update(rgba=[d[k:k+4].hex() for k in range(84, 100, 4)],
                            material=idx, texture=report["mat1"][idx]["texture"],
                            uv=struct.unpack_from("<8f", d, 104))
            elif tag == "txt1":
                idx, font = struct.unpack_from("<HH", d, 88)
                start = struct.unpack_from("<I", d, 100)[0]
                node.update(material=idx, font=report["fnl1"][font],
                            text_rgba=[d[104:108].hex(), d[108:112].hex()],
                            size_fields=struct.unpack_from("<2f", d, 112),
                            text=d[start:].decode("utf-16-le").split("\0")[0])
            elif tag == "wnd1":
                center, frames = struct.unpack_from("<II", d, 104)
                edges = struct.unpack_from(f"<{d[100]}I", d, frames)
                indices = [struct.unpack_from("<H", d, edge)[0] for edge in edges]
                node.update(center_material=struct.unpack_from("<H", d, center + 16)[0],
                            center_rgba=d[center:center+4].hex(), edge_material=indices[0],
                            edge_materials=indices)
            nodes.append(node)
    if stack:
        raise ValueError("Unclosed pane hierarchy")
    return report


def print_tree(record):
    print(record["file"], record["name"], record["canvas"], record["part_size"],
          "common identical:", record["same_as_common"])
    for n in record["nodes"]:
        info = n.get("part", n.get("texture", n.get("font", "")))
        print(n["offset"], "  " * len(n["parents"]) + n["name"], n["xy"], n["size"],
              "anchor", n["anchor"], "alpha", n["alpha"], info)
    print("Groups", record["groups"])


def measure(records):
    """Read-only comparisons for the two known 1920x1080 captures, in native pixels."""
    import numpy as np
    from PIL import Image

    def pixels(path):
        with Image.open(path) as image:
            return np.asarray(image)

    def spans(mask, gap=1):
        hits = np.flatnonzero(mask)
        return [(int(v[0]), int(v[-1]) + 1)
                for v in np.split(hits, np.where(np.diff(hits) > gap)[0] + 1) if v.size]

    main = {n["name"]: n for n in records[0]["nodes"]}
    slope = math.radians(-main["N_rot_05"]["rotation"][2])
    red = [bytes.fromhex(main[f"P_diagonal_0{i}"]["rgba"][0])[:3] for i in (0, 1)]
    half = [main[f"P_diagonal_0{i}"]["size"][0] / 2 for i in (0, 1)]
    cursor = pixels(IMAGES / "cursor_black_00^t.png")
    cy, cx = np.where(cursor[:, :, 3] > 247)
    ink = cursor[cy, cx, :3].astype(float)
    yy, xx = np.ogrid[:220, :220]
    inside = (xx - 109.5)**2 + (yy - 109.5)**2 < 105**2
    icons = {p.stem.removeprefix("xmenu_button_icon_").removesuffix("_00^s"): pixels(p)[:, :, 0][inside].astype(float)
             for p in sorted(IMAGES.glob("xmenu_button_icon_*_00^s.png"))}
    for name in ("主菜单", "主菜单界面"):
        a = pixels(REFERENCE / "screenshot" / (name + ".png"))[:, :, :3]
        if a.shape != (1080, 1920, 3):
            raise ValueError("Measurements require native-size screenshots")
        print(name, "sample RGB", [bytes(a[y, x]).hex() for x, y in
                                   [(0, 0), (300, 40), (960, 60), (1919, 700)]])
        for y in (0, 90, 451, 820):
            mid = 960 + (539.5 - y) * math.tan(slope)
            xs = [mid + w / math.cos(slope) for w in (-half[0], -half[1], half[1], half[0])]
            edges = np.flatnonzero(np.any(a[y, 1:] != a[y, :-1], axis=1)) + 1
            # Only inspect color transitions of the red planes, not subtle side gradients.
            edges = [int(i) for i in edges if bytes(a[y, i]) in red or bytes(a[y, i-1]) in red]
            print("scan", y, "predicted", [round(x, 2) for x in xs if 0 < x < 1920],
                  "observed", edges)
        for i in range(10):
            dx, dy = main[f"L_button_{i:02}"]["xy"]
            x, y = int(960 + dx), int(540 - dy)
            tile = a[y-110:y+110, x-110:x+110]
            label = a[y+129:y+175, x-115:x+115].min(2) > 248
            if not label.any():
                print(i, "no white label")
                continue
            indices = np.where(label)
            bounds = [(int(v.min()) + p, int(v.max()) + 1 + p)
                      for v, p in zip(indices, (y + 129, x - 115))]
            chroma = np.ptp(tile, axis=2)[inside]
            scores = [(float(np.corrcoef(chroma, m)[0, 1]), k) for k, m in icons.items()]
            score, key = max(scores)
            values, counts = np.unique(tile[inside], axis=0, return_counts=True)
            dominant = [bytes(values[k]).hex() for k in counts.argsort()[-2:][::-1]]
            center = a[y-115:y+115, x-4:x+4]
            hits = (center == np.frombuffer(bytes.fromhex(dominant[0]), dtype=np.uint8)).all(2)
            rows = np.flatnonzero(hits.sum(1) > 3)
            diameter = (int(rows[0])+y-115, int(rows[-1])+y-114) if rows.size else None
            print(i, (x, y), key, round(score, 4), dominant, "label y,x", bounds, "disc y", diameter)
            if dominant[0] == "000000":
                err, sx, sy = min((float(np.abs(a[y-62+cy+j, x-62+cx+k]-ink).mean()), k, j)
                                  for k in range(-150, -64) for j in range(-3, 4))
                print("cursor center", x + sx, y + sy, "offset", sx, sy, "MAE", round(err, 2))
        bar_top = int(np.flatnonzero((a[:, 0] == 0).all(axis=1))[0])
        mask = a[bar_top:].min(2) > 127
        print("footer", bar_top, "horizontal runs", spans(mask.any(0), 7),
              "vertical runs", spans(mask.any(1)))
        for y in (824, 878, 1013, 1014):
            print("message row", y, spans(a[y].max(1) < 85))
        print("message text y", [(l+880, r+880) for l, r in
                                spans((a[880:998, 715:1215].min(2) > 244).any(1))])


def measure_message(records):
    """Check native screen coordinates for the message and its attached button."""
    import numpy as np
    from PIL import Image

    panel, button = records
    nodes = {n["name"]: n for n in panel["nodes"]}
    notice = nodes["L_notice_00"]
    if (notice["part"], notice["size"]) != (button["name"], button["part_size"]):
        raise ValueError("Unexpected message button binding")

    def bounds(name):
        node = nodes[name]
        chain = [nodes[key] for key in node["parents"]] + [node]
        if any(n["anchor"] != "0x0" or n["rotation"] != [0, 0, 0] or
               n["scale"] != [1, 1] for n in chain):
            raise ValueError("Expected only center-relative translations")
        x = panel["canvas"][0] / 2 + sum(n["xy"][0] for n in chain)
        y = panel["canvas"][1] / 2 - sum(n["xy"][1] for n in chain)
        w, h = node["size"]
        return tuple(round(v) for v in (x-w/2, y-h/2, x+w/2, y+h/2))

    for key in ("P_bg_00", "W_bg_00", "T_rotom_00", "L_notice_00"):
        print(key, bounds(key))
    for name in ("主菜单", "主菜单界面"):
        with Image.open(REFERENCE / "screenshot" / (name + ".png")) as im:
            if list(im.size) != panel["canvas"]:
                raise ValueError("Expected native-size screenshot")
            a = np.asarray(im.convert("RGB"))
        print(name)
        for key, threshold in (("T_rotom_00", 244), ("L_notice_00", 127)):
            x, y, right, bottom = bounds(key)
            white = a[y:bottom, x:right].min(axis=2) > threshold
            rows = np.flatnonzero(white.any(axis=1))
            for band in np.split(rows, np.flatnonzero(np.diff(rows) > 1) + 1):
                if band.size:
                    cols = np.flatnonzero(white[band].any(axis=0))
                    print(key, "ink", int(cols[0])+x, int(band[0])+y,
                          int(cols[-1])+x+1, int(band[-1])+y+1)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--json", action="store_true", help="Print the full parsed records")
    modes.add_argument("--measure", action="store_true", help="Compare local PNGs (Pillow and NumPy)")
    parser.add_argument("--message", action="store_true", help="Select the Rotom message and its button")
    args = parser.parse_args()
    files = ("0012", "0005") if args.message else FILES
    records = [read_layout(n, args.message) for n in files]
    if args.json:
        print(json.dumps(records, ensure_ascii=False, indent=2))
    elif args.measure:
        if args.message:
            measure_message(records)
        else:
            measure(records)
    else:
        for record in records:
            print_tree(record)
