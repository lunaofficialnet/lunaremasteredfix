"""Strip JPEG backgrounds and export winter decoration PNGs."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "christmasvectors"
OUT = ROOT / "public" / "season" / "winter"
OUT.mkdir(parents=True, exist_ok=True)


def color_distance(a, b):
    return sum(abs(int(a[i]) - int(b[i])) for i in range(3))


def key_background(im: Image.Image, samples, tol=55, white_only=False):
    im = im.convert("RGBA")
    px = im.load()
    w, h = im.size
    bgs = [s[:3] for s in samples]

    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if white_only:
                if r > 245 and g > 245 and b > 245:
                    px[x, y] = (0, 0, 0, 0)
                continue
            for bg in bgs:
                if color_distance((r, g, b), bg) <= tol:
                    px[x, y] = (0, 0, 0, 0)
                    break
    return im


def trim_transparent(im: Image.Image):
    bbox = im.getbbox()
    return im.crop(bbox) if bbox else im


def save(name, im):
    path = OUT / f"{name}.png"
    im.save(path, optimize=True)
    print("wrote", path, im.size)


def main():
    # Santa — white background
    santa = Image.open(SRC / "cartoon-happy-santa-claus-on-white-background-vector.jpg")
    santa = key_background(santa, [(255, 255, 255)], tol=40, white_only=True)
    santa = trim_transparent(santa)
    w, h = santa.size
    if h > 420:
        santa = santa.resize((int(w * 420 / h), 420), Image.Resampling.LANCZOS)
    save("santa", santa)

    # Merry Christmas lockup — black background
    lock = Image.open(
        SRC
        / "christmas-t-shirt-design-merry-christmas-text-creative-christmas-t-shirt-design-christmas-free-vector.jpg"
    )
    lock = key_background(lock, [(0, 0, 0), (15, 15, 15), (25, 25, 25)], tol=48)
    lock = trim_transparent(lock)
    w, h = lock.size
    if w > 320:
        lock = lock.resize((320, int(h * 320 / w)), Image.Resampling.LANCZOS)
    save("merry-christmas", lock)

    # Element sheet — light blue panel background (sample corners)
    sheet = Image.open(
        SRC / "christmas-and-new-year-element-set-design-illustration-free-vector.jpg"
    )
    corner = sheet.getpixel((8, 8))
    sheet_rgba = key_background(sheet, [corner, (255, 255, 255)], tol=50)

    crops = {
        "wreath": (300, 60, 820, 430),
        "snowman": (700, 360, 1020, 760),
        "holly": (1120, 680, 1450, 960),
        "candy-cane": (30, 400, 220, 720),
        "star": (1260, 20, 1460, 220),
        "bells": (850, 90, 1080, 320),
        "gingerbread": (500, 690, 760, 960),
        "gifts": (880, 620, 1240, 900),
        "stocking": (250, 120, 480, 380),
    }

    for name, box in crops.items():
        crop = sheet_rgba.crop(box)
        crop = trim_transparent(crop)
        if crop.width > 10 and crop.height > 10:
            save(name, crop)


if __name__ == "__main__":
    main()