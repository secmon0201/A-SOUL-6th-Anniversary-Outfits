"""Build the image-only GitHub release assets. Python 3.9+, no external packages."""
import argparse
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
from zipfile import ZipFile, ZipInfo, ZIP_STORED

ROOT = Path(__file__).resolve().parents[1]
REPO = "https://github.com/secmon0201/A-SOUL-6th-Anniversary-Outfits"
SITE = "https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/"


def read(file):
    return json.loads((ROOT / file).read_text(encoding="utf-8"))


def members(data):
    files = data["files"]
    groups = {c: [file for k, file in files.items() if k.startswith(c)] for c in "BDE"}
    groups["all"] = [f for c in "BDE" for f in groups[c]]
    groups["sheets"] = [f"整板/{data['people'][c]['name']}_设定整板.png" for c in "BDE"]
    groups["sheets"] += [f"整板/三人_{k}总览.png" for k in ("四视图", "表情", "配件")]
    groups["extras"] = ["独立配件/" + PurePosixPath(f).name for f in groups["all"] if "_配件_" in f]
    return groups


def write_member(z, name, content):
    info = ZipInfo(name, date_time=(2026, 12, 27, 0, 0, 0))
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    z.writestr(info, content, compress_type=ZIP_STORED)


def make(folder):
    packs = read("src/packs.json")
    groups = members(read("src/gallery.json"))
    ver = "v" + read("package.json")["imagePackVersion"]
    assert groups.keys() == packs.keys()
    folder.mkdir(exist_ok=True, parents=True)
    sums = []
    for key, pack in packs.items():
        filename = pack["file"]
        pngs = groups[key]
        assert len(pngs) == len(set(pngs)) == pack["count"]
        assert filename == Path(filename).name and filename.endswith(".zip")
        prefix = filename[:-4] + "/"
        intro = (
            f"A-SOUL六周年装扮 · {pack['label']} · {len(pngs)} 张 PNG · {ver}\n\n"
            "这是图片分包。要看舞台截图、服饰细节和画稿对照，请使用在线图册，"
            "或从 GitHub 下载完整图册 ZIP，全部解压后双击 index.html。\n\n"
            f"在线图册  {SITE}\nGitHub    {REPO}\n\n"
            "本图册为非官方同人整理。人物和配件由 ChatGPT Image 参考舞台截图生成，"
            "遮挡处含推测补画，可能存在错误与瑕疵，请以官方展示为准。"
            "图片不属于代码的 MIT 许可范围，详见随附的素材说明。\n"
        )
        dest = folder / filename
        with ZipFile(dest, "x") as z:
            for f in pngs:
                assert f.endswith(".png") and not PurePosixPath(f).is_absolute() and ".." not in PurePosixPath(f).parts
                raw = (ROOT / f).read_bytes()
                assert raw.startswith(b"\x89PNG\r\n\x1a\n")
                write_member(z, prefix + f, raw)
            write_member(z, prefix + "说明.txt", intro.replace("\n", "\r\n").encode("utf-8-sig"))
            notice = (ROOT / "NOTICE.md").read_text(encoding="utf-8").replace("](LICENSE)", f"]({REPO}/blob/{ver}/LICENSE)")
            write_member(z, prefix + "素材说明.md", notice.encode("utf-8"))
        with ZipFile(dest) as z:
            assert z.testzip() is None and len(z.infolist()) == len(pngs) + 2
            for f in pngs:
                assert z.read(prefix + f) == (ROOT / f).read_bytes()
        sums.append(f"{sha256(dest.read_bytes()).hexdigest()}  {filename}\n")
        print(key, filename, len(pngs), dest.stat().st_size)
    with (folder / "SHA256SUMS.txt").open("x", encoding="ascii", newline="\n") as out:
        out.writelines(sums)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("output", type=Path, help="Directory for the ZIP files and SHA256SUMS.txt")
    make(p.parse_args().output)
