"""plan.json のとおりにページを選び、元の画像データのまま新しいPDFを書き出す（再圧縮しない）。

使い方: python pdfsplit.py scan.pdf plan.json
  plan.json の例: {"out/書類A.pdf": [1, 2], "out/書類B.pdf": [4, 3]}
"""
import json
import sys
from pathlib import Path

from pdfpages import load

A4_SHORT, A4_LONG = 595, 842                 # A4 は約 595.3 × 841.9 ポイント


def image_header(p):
    w, h = p["w"], p["h"]
    if p["kind"] == "jpg":
        cs = {"L": "/DeviceGray", "RGB": "/DeviceRGB", "CMYK": "/DeviceCMYK"}[p["img"].mode]
        return (f"<</Type/XObject/Subtype/Image/Width {w}/Height {h}/ColorSpace{cs}"
                f"/BitsPerComponent 8/Filter/DCTDecode/Length {len(p['data'])}>>")
    bi = "true" if p["black_is_1"] else "false"          # 元のページと同じにする
    return (f"<</Type/XObject/Subtype/Image/Width {w}/Height {h}/ColorSpace/DeviceGray"
            f"/BitsPerComponent 1/Filter/CCITTFaxDecode"
            f"/DecodeParms<</K {p['k']}/Columns {w}/Rows {h}/BlackIs1 {bi}>>"
            f"/Length {len(p['data'])}>>")


def write_pdf(path, pages):
    objs = []

    def add(x):
        objs.append(x)
        return len(objs)                     # オブジェクト番号（1から）

    placed = []
    for p in pages:
        pw, ph = (A4_LONG, A4_SHORT) if p["w"] > p["h"] else (A4_SHORT, A4_LONG)
        im = add(image_header(p).encode() + b"\nstream\n" + p["data"] + b"\nendstream")
        c = f"q {pw} 0 0 {ph} 0 0 cm /Im0 Do Q".encode()
        ct = add(f"<</Length {len(c)}>>\nstream\n".encode() + c + b"\nendstream")
        placed.append((im, ct, pw, ph, p["rotate"]))
    pages_id = len(objs) + len(placed) + 1   # ページの後に /Pages を置く
    kids = []
    for im, ct, pw, ph, rot in placed:
        kids.append(add(
            f"<</Type/Page/Parent {pages_id} 0 R/MediaBox[0 0 {pw} {ph}]/Rotate {rot}"
            f"/Resources<</XObject<</Im0 {im} 0 R>>>>/Contents {ct} 0 R>>".encode()))
    kid_refs = " ".join(f"{k} 0 R" for k in kids)
    assert add(f"<</Type/Pages/Kids[{kid_refs}]/Count {len(kids)}>>".encode()) == pages_id
    cat = add(f"<</Type/Catalog/Pages {pages_id} 0 R>>".encode())

    out = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = []
    for i, o in enumerate(objs, 1):
        offsets.append(len(out))
        out += f"{i} 0 obj\n".encode() + o + b"\nendobj\n"
    xref = len(out)
    out += f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode()
    for o in offsets:
        out += f"{o:010d} 00000 n \n".encode()
    out += f"trailer\n<</Size {len(objs) + 1}/Root {cat} 0 R>>\nstartxref\n{xref}\n%%EOF\n".encode()
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_bytes(out)


if __name__ == "__main__":
    src = sys.argv[1]
    plan = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
    pages = load(src)
    used = []
    for dest, nums in plan.items():
        write_pdf(dest, [pages[n - 1] for n in nums])
        used += nums
        print(len(nums), "ページ", dest)
    # 確認：使ったページが元のページと過不足なく一致するか
    missing = sorted(set(range(1, len(pages) + 1)) - set(used))
    twice = sorted({n for n in used if used.count(n) > 1})
    print(f"元 {len(pages)} ページ / 出力の合計 {len(used)} ページ")
    if missing:
        print("どこにも入っていないページ:", missing)
    if twice:
        print("2回以上使ったページ:", twice)
