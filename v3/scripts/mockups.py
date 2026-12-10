"""Place The Broad's artwork onto blank merch and street photographs (Pexels, see assets/mockups/CREDITS.md).

    python3 scripts/mockups.py      # run after artwork.py; writes assets/merch/*.jpg and assets/street/*.jpg
Prints are shaded by the fabric underneath so folds and light carry through.
"""
import os
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets/mockups/source")


def load(p):
    return Image.open(os.path.join(ROOT, p))


def shade_map(photo, box, blur=6):
    """Light and shadow of the photo inside box, centred on 1.0."""
    crop = photo.crop(box).convert("L").filter(ImageFilter.GaussianBlur(blur))
    a = np.asarray(crop).astype(float)
    return a / (np.median(a) + 1e-6)


def print_on(photo, art, centre, width, mode="multiply", strength=0.85, opacity=0.95):
    """Fabric print: art (RGBA) at centre, width px; shaded by the fabric."""
    w = int(width)
    h = int(art.height * w / art.width)
    art = art.resize((w, h), Image.LANCZOS)
    x, y = int(centre[0] - w / 2), int(centre[1] - h / 2)
    box = (x, y, x + w, y + h)
    sh = shade_map(photo, box)
    sh = 1 + (np.clip(sh, 0.4, 1.6) - 1) * strength
    a = np.asarray(art).astype(float)
    rgb = np.clip(a[..., :3] * sh[..., None], 0, 255)
    alpha = a[..., 3:] / 255 * opacity
    base = np.asarray(photo.crop(box).convert("RGB")).astype(float)
    out = base * (1 - alpha) + rgb * alpha
    photo = photo.convert("RGB").copy()
    photo.paste(Image.fromarray(out.astype("uint8")), box)
    return photo


def panel(photo, art, box, glow=0.0):
    """Poster in a lit panel: cover-fit art into box."""
    bw, bh = box[2] - box[0], box[3] - box[1]
    s = max(bw / art.width, bh / art.height)
    a = art.convert("RGB").resize((int(art.width * s) + 1, int(art.height * s) + 1), Image.LANCZOS)
    l, t = (a.width - bw) // 2, (a.height - bh) // 2
    a = a.crop((l, t, l + bw, t + bh))
    if glow:
        arr = np.asarray(a).astype(float)
        arr = arr + (255 - arr) * glow
        a = Image.fromarray(arr.clip(0, 255).astype("uint8"))
    photo = photo.convert("RGB").copy()
    mask = Image.new("L", (bw, bh), 255)
    photo.paste(a, box[:2], mask)
    return photo


def save(img, rel, w=1600):
    s = min(1, w / img.width)
    img = img.resize((int(img.width * s), int(img.height * s)), Image.LANCZOS)
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, quality=86)
    print("wrote", rel)


def paper(photo, art, box, strength=0.55):
    """Poster pasted on a board: art fills box, the board's light and creases show through."""
    out = panel(photo, art, box)
    sh = shade_map(photo, box, blur=2)
    sh = 1 + (np.clip(sh, 0.5, 1.3) - 1) * strength
    a = np.asarray(out.crop(box)).astype(float) * sh[..., None]
    out.paste(Image.fromarray(a.clip(0, 255).astype("uint8")), box)
    return out


def crop(img, box):
    return img.crop(box)


def main():
    m = lambda f: load(f"assets/merch/{f}")
    p = lambda f: Image.open(os.path.join(SRC, f))
    st = lambda f: load(f"assets/street/{f}")
    # Street
    save(paper(p("pexels-36519146.jpg"), st("poster-wall.jpg"), (207, 0, 956, 488)), "assets/street/wall-poster.jpg")
    bus = panel(p("pexels-40952519.jpg"), st("poster-bus-shelter.jpg"), (488, 341, 973, 1192))
    save(crop(bus, (60, 150, 1200, 1528)), "assets/street/bus-shelter.jpg")
    lb = panel(p("pexels-4913828.jpg"), st("poster-lightbox.jpg"), (618, 146, 902, 580), glow=0.04)
    save(crop(lb, (430, 0, 1100, 800)), "assets/street/lightbox.jpg")
    save(panel(p("pexels-6278755.jpg"), load("assets/social/stories/story-tollgate-phone.jpg"), (346, 284, 894, 1508)), "assets/social/phone-story.jpg")
    # Merch
    save(print_on(p("pexels-9558766.jpg"), m("print-b-bone.png"), (600, 1130), 250, strength=0.9), "assets/merch/tee-black.jpg")
    save(print_on(p("pexels-12025472.jpg"), m("print-b-java.png"), (606, 330), 190), "assets/merch/tee-white-b.jpg")
    save(print_on(p("pexels-6786614.jpg"), m("print-slogan-java.png"), (470, 300), 250), "assets/merch/tee-white-slogan.jpg")
    hood = p("pexels-7479825.jpg")
    hood = print_on(hood, m("print-panel.png"), (352, 660), 230, strength=0.9)
    hood = print_on(hood, m("print-b-java.png"), (918, 650), 190)
    save(hood, "assets/merch/hoodies-back.jpg")
    save(print_on(p("pexels-6787035.jpg"), m("print-columns-java.png"), (706, 468), 220), "assets/merch/tote-natural.jpg")
    save(print_on(p("pexels-6786665.jpg"), m("print-panel.png"), (461, 1190), 420, strength=0.9), "assets/merch/tote-black.jpg")
    save(panel(p("pexels-7319158.jpg"), m("print-badge.jpg"), (338, 912, 842, 1545)), "assets/merch/press-badge.jpg")


if __name__ == "__main__":
    main()
