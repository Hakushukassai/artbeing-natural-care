"""写真の元データ(社内のSSD)から、サイト用に縮小した WebP を書き出す。

使い方: python scripts/export-photos.py [SSDのドライブ 例 I:/]
元データはリポジトリに入れない(公開リポジトリのため)。書き出した WebP だけを入れる。
"""
import os
import sys

from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None
SRC = sys.argv[1] if len(sys.argv) > 1 else "I:/"
OUT = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "photo")

# 出力名: (元ファイル, 切り出しの縦横比 または None, 書き出す横幅)
PHOTOS = {
    "hero-herbal-color": ("products/maharani/HerbalColor/HCR/HCR_all.tif", None, [2400, 1200]),
    "care-dye": ("products/maharani/henna/2019/gat/DSC06074.JPG", 4 / 5, [1200, 600]),
    "care-wash": ("products/maharani/KK_shampoo/kko/DSC07268.JPG", 4 / 5, [1200, 600]),
    "care-head": ("1_products/AT/hairoil/DSC00586.JPG", 4 / 5, [1200, 600]),
    "care-skin": ("1_products/AT/cream/DSC09763.JPG", 4 / 5, [1200, 600]),
    "about-leaves": ("2025/sojat S/20.21/IMG_3703.JPG", 4 / 5, [1200, 600]),
    # 2026-12-07 ブランドのページ用。Google Drive の「ArtBeing-画像素材」を元にして書き出す
    # (例: python scripts/export-photos.py "<Drive>/ArtBeing-画像素材" banner-atharva banner-maharani)
    "banner-atharva": ("MIKU/DCIM/100MSDCF/DSC09974.JPG", None, [2400, 1200]),
    "banner-maharani": ("MIKU/20260814/DSC08196.JPG", None, [2400, 1200]),
    "atharva-cream": ("MIKU/20261009/1/DSC00272.JPG", None, [1600, 800]),
    "atharva-oils": ("photoes/oils/DSC00044.JPG", None, [1600, 800]),
    "atharva-morning": ("MIKU/20261009/1/DSC00698.JPG", 1, [1000, 500]),
    # 縦横比の代わりに (左, 上, 右, 下) を 0〜1 の割合で書くと、その範囲を切り出す。
    # 顔が途中で切れる写真は、手元だけの寄りにするか、顔が全部写る写真に替える(2026-12-07)
    "atharva-day": ("MIKU/20261009/1/DSC01332.JPG", (0.33, 0.19, 0.75, 0.82), [1000, 500]),
    "maharani-intro": ("MIKU/20260814/DSC09750.JPG", None, [1600, 800]),
    "maharani-paste": ("MIKU/20260814/DSC09033.JPG", None, [1600, 800]),
    "maharani-dye": ("MIKU/20260814/DSC09272.JPG", 1, [1000, 500]),
    "maharani-wash": ("MIKU/20260814/DSC08913.JPG", 1, [1000, 500]),
    "maharani-finish": ("MIKU/20260814/DSC09630.JPG", 1, [1000, 500]),
    "guide-henna-apply": ("MIKU/20260814/DSC09272.JPG", None, [1600, 800]),
    "guide-henna-wait": ("MIKU/20260814/DSC09511.JPG", None, [1600, 800]),
    "guide-indigo-first": ("MIKU/20260814/DSC09152.JPG", None, [1600, 800]),
    "guide-indigo-mix": ("MIKU/20261009/1/DSC01549.JPG", None, [1600, 800]),
    "guide-indigo-result": ("MIKU/20260814/DSC08196.JPG", None, [1600, 800]),
    "guide-shampoo-mix": ("MIKU/20260814/DSC08794.JPG", None, [1600, 800]),
    "guide-shampoo-apply": ("MIKU/20260814/DSC08913.JPG", None, [1600, 800]),
    "guide-shampoo-finish": ("MIKU/20260814/DSC09630.JPG", None, [1600, 800]),
    "guide-oil-bottle": ("MIKU/DCIM/101MSDCF/DSC01522.JPG", None, [1600, 800]),
    "guide-oil-palm": ("MIKU/20261009/1/DSC01332.JPG", (0.26, 0.15, 0.80, 0.85), [1600, 800]),
    "guide-oil-massage": ("MIKU/20261009/1/DSC00998.JPG", None, [1600, 800]),
    "atharva-night": ("MIKU/20261009/1/DSC00998.JPG", 1, [1000, 500]),
    "home-hair": ("MIKU/20260814/DSC08196.JPG", (0.22, 0.0, 0.78, 1.0), [1200, 600]),
}
# 3つ目からの引数に出力名を書くと、その写真だけを書き出す
ONLY = sys.argv[2:]


def crop_to(im, ratio):
    w, h = im.size
    if w / h > ratio:
        nw = int(h * ratio)
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = int(w / ratio)
    y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))


os.makedirs(OUT, exist_ok=True)
for name, (path, ratio, widths) in PHOTOS.items():
    if ONLY and name not in ONLY:
        continue
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, path))).convert("RGB")
    if isinstance(ratio, tuple):
        l, t, r, b = ratio
        im = im.crop((int(im.width * l), int(im.height * t), int(im.width * r), int(im.height * b)))
    elif ratio:
        im = crop_to(im, ratio)
    for w in widths:
        out = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        dest = os.path.join(OUT, f"{name}-{w}.webp")
        out.save(dest, "WEBP", quality=80, method=6)
        print(f"{name}-{w}.webp {out.size} {os.path.getsize(dest) // 1024}KB")
