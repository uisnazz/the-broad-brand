"""Merch and screen mockups that sit in the photo: prints bend with the fabric's folds, take its light and grain.

    python3 scripts/merch2.py        # run after extend.py; writes assets/merch/m-*.jpg and assets/social/m-*.jpg
Print areas were measured on each blank photo in assets/mockups/source.
"""
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets/mockups/source")
OUT = os.path.join(ROOT, "assets/merch")


def photo(f):
    return Image.open(os.path.join(SRC, f)).convert("RGB")


def art(f, folder="assets/merch"):
    im = Image.open(os.path.join(ROOT, folder, f)).convert("RGBA")
    box = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    return im.crop(box) if box else im


def fabric(base, art_img, cx, top, width, dark=False, depth=6.0, ink=0.94, rot=0.0):
    """Screen print: art (RGBA) centred on cx, top edge at top, width px. Displaced by the folds, shaded by the light."""
    if rot:
        art_img = art_img.rotate(rot, Image.BICUBIC, expand=True)
    w = int(width)
    h = int(art_img.height * w / art_img.width)
    a = np.asarray(art_img.resize((w, h), Image.LANCZOS)).astype(float) / 255
    x0, y0 = int(cx - w / 2), int(top)
    P = np.asarray(base).astype(float) / 255
    crop = P[y0:y0 + h, x0:x0 + w]
    L = crop.mean(2)
    Lb = nd.gaussian_filter(L, 3)
    # displacement from the slope of the fabric's light
    gy, gx = np.gradient(nd.gaussian_filter(L, 7))
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    sy, sx = yy - gy * depth * 40, xx - gx * depth * 40
    warped = np.stack([nd.map_coordinates(a[..., c], [sy, sx], order=1, mode="constant") for c in range(4)], -1)
    rgb, al = warped[..., :3], warped[..., 3:] * ink
    med = np.median(Lb)
    shade = np.clip(Lb / (med + 1e-6), 0.35, 1.5)[..., None]
    if dark:   # light ink on dark cloth: keep the ink, carry the cloth's shadows and highlights
        rgb = np.clip(rgb * (0.72 + 0.28 * shade) + (Lb - med)[..., None] * 0.6, 0, 1)
    else:      # dark ink on light cloth: multiply into the weave
        rgb = np.clip(rgb * shade, 0, 1)
    grain = (L - nd.gaussian_filter(L, 1.2))[..., None]
    rgb = np.clip(rgb + grain * 0.8, 0, 1)
    rgb = nd.gaussian_filter(rgb, (0.5, 0.5, 0))
    crop[:] = crop * (1 - al) + rgb * al
    return Image.fromarray((P * 255).astype("uint8"))


def screen(base, art_img, quad_box, mask_thr=235, glass=0.10, feather=1.5):
    """Replace the bright screen or window inside quad_box with art, using the bright area itself as the mask."""
    x0, y0, x1, y1 = quad_box
    P = np.asarray(base).astype(float) / 255
    sub = P[y0:y1, x0:x1]
    m = nd.binary_opening(sub.mean(2) * 255 > mask_thr, iterations=2)
    lab, n = nd.label(m)
    k = np.argmax(nd.sum(m, lab, range(1, n + 1))) + 1
    m = nd.binary_fill_holes(lab == k)
    m = nd.binary_dilation(m, iterations=2)
    ys, xs = np.nonzero(m)
    bx0, by0, bx1, by1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    bw, bh = bx1 - bx0, by1 - by0
    a = art_img.convert("RGB")
    s = max(bw / a.width, bh / a.height)
    a = a.resize((int(a.width * s) + 1, int(a.height * s) + 1), Image.LANCZOS)
    l, t = (a.width - bw) // 2, (a.height - bh) // 2
    a = np.asarray(a.crop((l, t, l + bw, t + bh))).astype(float) / 255
    full = np.zeros_like(sub)
    full[by0:by1, bx0:bx1] = a
    # a soft diagonal reflection, as glass gives
    yy, xx = np.mgrid[0:sub.shape[0], 0:sub.shape[1]]
    refl = np.clip(1 - ((xx / sub.shape[1]) + (yy / sub.shape[0]) * 0.6), 0, 1)[..., None] * glass
    full = np.clip(full + refl, 0, 1)
    al = nd.gaussian_filter(m.astype(float), feather)[..., None]
    sub[:] = sub * (1 - al) + full * al
    return Image.fromarray((P * 255).astype("uint8"))


def save(img, name, folder=OUT, w=1600):
    if img.width > w:
        img = img.resize((w, int(img.height * w / img.width)), Image.LANCZOS)
    path = os.path.join(folder, name)
    img.save(path, quality=88)
    print("wrote", os.path.relpath(path, ROOT))


def main():
    # ---- his designs, re-placed
    save(fabric(photo("pexels-9558766.jpg"), art("print-b-bone.png"), 625, 1110, 175, dark=True), "m-tee-black-b.jpg")
    save(fabric(photo("pexels-6786614.jpg"), art("print-slogan-java.png"), 432, 175, 175), "m-tee-white-slogan.jpg")
    hood = photo("pexels-7479825.jpg")
    hood = fabric(hood, art("print-panel.png"), 330, 560, 150, dark=True, depth=4)
    hood = fabric(hood, art("print-b-java.png"), 872, 575, 110, depth=4)
    save(hood, "m-hoodies-back.jpg")
    save(fabric(photo("pexels-6787035.jpg"), art("print-columns-java.png"), 722, 330, 150, depth=3), "m-tote-natural.jpg")
    save(fabric(photo("pexels-6786665.jpg"), art("print-panel.png"), 500, 960, 330, dark=True, depth=4), "m-tote-black.jpg")
    # ---- the column line
    save(fabric(photo("pexels-9558766.jpg"), art("x-print-tee-rant.png"), 625, 1090, 290, dark=True), "m-tee-black-rant.jpg")
    save(fabric(photo("pexels-6786614.jpg"), art("x-print-tee-toll.png"), 432, 165, 195), "m-tee-white-toll.jpg")
    # ---- The Broad Studio
    save(fabric(photo("pexels-12025472.jpg"), art("x-print-studio-crew-back.png"), 578, 215, 250, depth=3), "m-studio-crew-tee.jpg")
    save(fabric(photo("pexels-9558605.jpg"), art("x-print-cap-patch.png"), 492, 300, 150, depth=2, ink=0.98, rot=-4), "m-studio-cap.jpg")
    save(fabric(photo("pexels-9558605.jpg"), art("x-print-studio-crew-front.png"), 520, 1040, 300, depth=3), "m-studio-cap-tee.jpg")
    # ---- lanyards and the phone: replace the bright window
    save(screen(photo("pexels-7319158.jpg"), Image.open(os.path.join(OUT, "x-card-press.jpg")), (300, 880, 780, 1590), mask_thr=200, glass=0.08), "m-badge-press.jpg")
    save(screen(photo("pexels-7319158.jpg"), Image.open(os.path.join(OUT, "x-card-crew.jpg")), (300, 880, 780, 1590), mask_thr=200, glass=0.08), "m-badge-crew.jpg")
    story = Image.open(os.path.join(ROOT, "assets/social/stories/story-tollgate-phone.jpg"))
    save(screen(photo("pexels-6278755.jpg"), story, (300, 270, 850, 1430), mask_thr=235, glass=0.12), "m-phone-story.jpg", folder=os.path.join(ROOT, "assets/social"))



def find_coeffs(dst, src):
    """Perspective coefficients mapping output quad dst to source rect src (PIL's convention)."""
    m = []
    for (x, y), (X, Y) in zip(dst, src):
        m.append([x, y, 1, 0, 0, 0, -X * x, -X * y])
        m.append([0, 0, 0, x, y, 1, -Y * x, -Y * y])
    A = np.array(m, float)
    B = np.array(src, float).reshape(8)
    return np.linalg.solve(A, B).tolist()


def card_in_holder(base, card, quad, radius=14):
    """A card behind clear plastic: warped to the holder's inner window, the plastic's sheen kept on top."""
    W, H = base.size
    cw, ch = card.size
    c = find_coeffs(quad, [(0, 0), (cw, 0), (cw, ch), (0, ch)])
    warped = card.convert("RGB").transform((W, H), Image.PERSPECTIVE, c, Image.BICUBIC)
    mask = Image.new("L", (cw, ch), 0)
    from PIL import ImageDraw
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, cw - 1, ch - 1), radius * cw // 400, fill=255)
    mask = mask.transform((W, H), Image.PERSPECTIVE, c, Image.BICUBIC).filter(ImageFilter.GaussianBlur(1))
    P = np.asarray(base).astype(float) / 255
    A = np.asarray(warped).astype(float) / 255
    L = P.mean(2)
    sheen = np.clip(L - nd.gaussian_filter(L, 12), 0, 1)[..., None] * 1.6   # the plastic's rim and glints
    shade = nd.gaussian_filter(L, 25)[..., None]
    shade = shade / np.median(shade[np.asarray(mask) > 128])
    A = np.clip(A * np.clip(shade, .85, 1.08) * 0.96 + sheen + 0.03, 0, 1)
    al = (np.asarray(mask).astype(float) / 255)[..., None]
    return Image.fromarray((np.clip(P * (1 - al) + A * al, 0, 1) * 255).astype("uint8"))


HOLDER = [(347, 893), (748, 907), (741, 1543), (322, 1531)]
if __name__ == "__main__":
    main()
    for n in ("press", "crew"):
        save(card_in_holder(photo("pexels-7319158.jpg"), Image.open(os.path.join(OUT, f"x-card-{n}.jpg")), HOLDER), f"m-badge-{n}.jpg")
