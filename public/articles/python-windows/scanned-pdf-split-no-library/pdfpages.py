"""スキャンしたPDFから、ページ順に画像（JPEG または CCITT）を取り出す。PDFライブラリは使わない。

使い方: python pdfpages.py scan.pdf outdir
  outdir に p01.png, p02.png ... （確認用に半分の大きさ）を書き出す。
"""
import io
import re
import struct
import sys
from pathlib import Path

from PIL import Image


def tiff_wrap(data, w, h, k, black_is_1):
    """CCITT の生データに TIFF のヘッダーを付けて、Pillow で開ける形にする。"""
    comp = 4 if k < 0 else 3                 # K<0 は G4、それ以外は G3
    photometric = 1 if black_is_1 else 0     # 逆にすると白黒が反転する
    tags = [
        (256, 4, 1, w), (257, 4, 1, h), (258, 3, 1, 1), (259, 3, 1, comp),
        (262, 3, 1, photometric), (273, 4, 1, 0), (277, 3, 1, 1),
        (278, 4, 1, h), (279, 4, 1, len(data)),
    ]
    data_off = 8 + 2 + len(tags) * 12 + 4
    out = bytearray(b"II*\x00" + struct.pack("<I", 8) + struct.pack("<H", len(tags)))
    for tag, typ, cnt, val in tags:
        if tag == 273:
            val = data_off                   # 画像データの位置
        if typ == 3:
            out += struct.pack("<HHIHH", tag, typ, cnt, val, 0)
        else:
            out += struct.pack("<HHII", tag, typ, cnt, val)
    out += struct.pack("<I", 0) + data
    return Image.open(io.BytesIO(bytes(out)))


def load(pdf):
    """ページ順に、画像と書き出しに必要な情報の dict を返す。"""
    b = Path(pdf).read_bytes()
    if b"/Encrypt" in b:
        raise SystemExit("暗号化されたPDFは読めません")
    objs = {}
    for m in re.finditer(rb"(\d+)\s+0\s+obj(.*?)endobj", b, re.S):
        objs[int(m.group(1))] = m.group(2)

    def val(x):                              # "12 0 R" なら参照先の中身を返す
        x = x.strip()
        r = re.fullmatch(rb"(\d+)\s+0\s+R", x)
        return objs[int(r.group(1))].strip() if r else x

    kids = []

    def walk(n):                             # /Pages の /Kids をたどってページ順を得る
        d = objs[n]
        k = re.search(rb"/Kids\s*\[(.*?)\]", d, re.S)
        if k:
            for c in re.findall(rb"(\d+)\s+0\s+R", k.group(1)):
                walk(int(c))
        else:
            kids.append(n)

    walk(int(re.search(rb"/Pages\s+(\d+)\s+0\s+R", b).group(1)))

    pages = []
    for n in kids:
        d = objs[n]
        rot = re.search(rb"/Rotate\s+(\d+\s+0\s+R|-?\d+)", d)
        rot = int(val(rot.group(1))) % 360 if rot else 0
        res = re.search(rb"/Resources\s+(\d+\s+0\s+R)", d)
        resd = val(res.group(1)) if res else d
        xo = re.search(rb"/XObject\s*(\d+\s+0\s+R|<<.*?>>)", resd, re.S)
        im = int(re.search(rb"(\d+)\s+0\s+R", val(xo.group(1))).group(1))
        hd, st = objs[im].split(b"stream", 1)
        st = st[2:] if st.startswith(b"\r\n") else st[1:]   # 改行1つだけを外す
        length = int(val(re.search(rb"/Length\s+(\d+\s+0\s+R|\d+)", hd).group(1)))
        data = st[:length]
        w = int(re.search(rb"/Width\s+(\d+)", hd).group(1))
        h = int(re.search(rb"/Height\s+(\d+)", hd).group(1))
        page = {"rotate": rot, "data": data, "w": w, "h": h}
        if b"/DCTDecode" in hd:
            img = Image.open(io.BytesIO(data))
            img.load()
            page.update(kind="jpg", img=img)
        elif b"/CCITTFaxDecode" in hd:
            km = re.search(rb"/K\s+(-?\d+)", hd)
            k = int(km.group(1)) if km else 0
            bi = re.search(rb"/BlackIs1\s+true", hd) is not None
            page.update(kind="ccitt", k=k, black_is_1=bi,
                        img=tiff_wrap(data, w, h, k, bi).convert("1"))
        else:
            raise SystemExit(f"{len(pages) + 1}ページ目は JPEG でも CCITT でもありません")
        pages.append(page)
    return pages


if __name__ == "__main__":
    out = Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    for i, p in enumerate(load(sys.argv[1]), 1):
        v = p["img"].rotate(-p["rotate"], expand=True) if p["rotate"] else p["img"]
        v.convert("L").resize((v.width // 2, v.height // 2)).save(out / f"p{i:02d}.png")
        print(i, p["kind"], v.size, "回転", p["rotate"])
