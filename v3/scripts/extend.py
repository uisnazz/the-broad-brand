"""More artwork in the same system: extra merch prints, Instagram posts, YouTube channel art, the Studio's LinkedIn banner.

    python3 scripts/extend.py           # writes templates/x-*.html, then renders them with headless Chrome
Uses the same helpers as artwork.py (brandkit: mark, wordmark, loopword, bare_b), so every piece matches the brandbook.
Rendering needs a local server at the repo root, e.g. `python3 -m http.server 4321` from the parent folder.
"""
import os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from brandkit import mark, wordmark, loopword, bare_b

TPL = os.path.join(ROOT, "templates")
IMG = "../assets/imagery/graded/"
PAT = "../assets/patterns/"
ICO = "../assets/icons/"
BONE, JAVA, HARM, LAT, HAZE, SCE, CER, SOIL, YEL, LIN = "#F7F1EA", "#1D120E", "#EF6A24", "#C2380F", "#F4B48A", "#490B0C", "#A4BCD4", "#462E24", "#F3E5C2", "#CBC5BA"
JOBS = []
BASE = os.environ.get("BROAD_URL", "http://localhost:4321/v3/templates/")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
COLS = {"toll": "Toll Gate", "salt": "Salt", "ideas": "Fictional Ideas", "weekly": "The Broad Weekly", "rant": "The Rant"}


def page(name, w, h, body, out, transparent=False, under=BONE):
    bg = "transparent" if transparent else under
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>{name}</title>
<link rel="stylesheet" href="../css/brand.css">
<style>html,body{{margin:0;background:{bg}}}.root{{width:{w}px;height:{h}px;position:relative;overflow:hidden;background:{bg}}}
.abs{{position:absolute}}.fill{{position:absolute;inset:0}}</style>
</head><body><div class="root">{body}</div></body></html>"""
    open(os.path.join(TPL, f"{name}.html"), "w").write(html)
    JOBS.append((name, w, h, out, transparent))


def hl(text, size, colour, extra=""):
    return f'<h1 class="hl" style="margin:0;font-size:{size}px;color:{colour};{extra}">{text}</h1>'


def ctag(col, n=None, size=34):
    return f'<span class="ctag" style="font-size:{size}px">{COLS[col].upper()}{f" · {n:02d}" if n else ""}<i></i></span>'


def photo(img, pos="center"):
    return f'<div class="fill" style="background:url({IMG}{img}.jpg) {pos}/cover"></div>'


def icon(col, colour="java", w=200):
    return f'<img src="{ICO}{col}-{colour}.svg" alt="" style="width:{w}px;height:auto;display:block">'


EAR = '<span class="ear"></span>'

# ------------------------------------------------------------ merch prints (transparent)
# Hoodie back: the line, one word looped, the B in its loop above it.
page("x-print-hood-back", 1200, 1120, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:60px;text-align:center">
{mark(330, "dark")}
{hl("new media for<br>the " + loopword("first", HAZE, 2.6) + " continent", 128, YEL, "font-weight:600;letter-spacing:-.02em;line-height:1.08")}
<span class="label" style="font-size:34px;color:{LIN};letter-spacing:.3em">THEBROAD.LIVE</span></div>""",
     "assets/merch/x-print-hood-back.png", transparent=True)

# Hoodie front: a big B, not a small chest logo.
page("x-print-hood-front", 900, 900, f"""
<div class="fill" style="display:grid;place-items:center">{bare_b(560, YEL, CER)}</div>""",
     "assets/merch/x-print-hood-front.png", transparent=True)

# White tee: Toll Gate. The pictogram, the question, one loop.
page("x-print-tee-toll", 1300, 1200, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:0 90px;gap:56px">
{icon("toll", "java", 260)}
{hl("Who pays at the " + loopword("border", LAT, 2.6, "?"), 150, JAVA, "line-height:.98")}
<span class="label" style="font-size:34px;color:{JAVA};letter-spacing:.24em">TOLL GATE · THE BROAD</span></div>""",
     "assets/merch/x-print-tee-toll.png", transparent=True)

# Black tee: The Rant.
page("x-print-tee-rant", 1300, 1200, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:0 90px;gap:60px">
{icon("rant", "linen", 240)}
{hl("Nobody is coming. " + loopword("Build", HARM, 2.6, "."), 160, YEL, "line-height:.98")}
<span class="label" style="font-size:34px;color:{LIN};letter-spacing:.24em">THE RANT · EVERY TWO WEEKS</span></div>""",
     "assets/merch/x-print-tee-rant.png", transparent=True)

# White tee on a model: Fictional Ideas.
page("x-print-tee-ideas", 1200, 1200, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:56px">
{icon("ideas", "java", 200)}
{hl("Ideas are scarce.<br>Not " + loopword("here", CER, 2.8, "."), 150, JAVA, "line-height:1")}</div>""",
     "assets/merch/x-print-tee-ideas.png", transparent=True)

# Ink tote: a crumpled Sceptre card with the folded corner, the line, one loop.
page("x-print-tote-ink", 1100, 1500, f"""
<div class="eared abs" style="--e:120px;left:80px;right:80px;top:60px;height:1000px;background:{SCE} url(../assets/textures/crumpled-sceptre.jpg) center/cover">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{mark(220, "dark")}</div>
<div class="abs" style="left:80px;right:80px;bottom:90px">{hl("The length and breadth of a " + loopword("continent", HAZE, 2.6, "."), 112, YEL, "line-height:1")}</div></div>
<div class="abs label" style="left:80px;right:80px;top:1130px;text-align:center;font-size:40px;color:{YEL};letter-spacing:.28em">THEBROAD.LIVE</div>""",
     "assets/merch/x-print-tote-ink.png", transparent=True)

# Natural tote: Salt.
page("x-print-tote-salt", 1100, 1400, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:60px;padding:0 60px">
{icon("salt", "java", 300)}
{hl("Work, trade and everyday " + loopword("economies", LAT, 2.6, "."), 112, JAVA, "line-height:1.02")}
<span class="label" style="font-size:36px;color:{JAVA};letter-spacing:.26em">SALT · THE BROAD</span></div>""",
     "assets/merch/x-print-tote-salt.png", transparent=True)

# ------------------------------------------------------------ street posters at the real slot sizes
page("x-poster-shelter", 1200, 1840, f"""
<div class="fill" style="background:{SCE} url(../assets/textures/crumpled-sceptre.jpg) center/cover"><div class="grain"></div>
<div class="abs" style="left:100px;top:110px">{wordmark(420, YEL, "glass")}</div>
<div class="abs" style="left:100px;right:90px;top:560px">{hl("Read the " + loopword("whole", HAZE, 2.8) + " continent.", 196, YEL, "line-height:.92")}</div>
<div class="abs" style="left:0;right:0;bottom:0;height:260px;background:{JAVA};display:flex;align-items:center;justify-content:space-between;padding:0 100px">
<span class="tag" style="font-size:46px;color:{LIN}">new media for the first continent</span>{mark(170, "dark")}</div></div>""",
     "assets/street/x-poster-shelter.png")

page("x-poster-lightbox", 1200, 1824, f"""
<div class="fill">{photo("pexels-11572516-haze", "center 20%")}<div class="fill" style="background:linear-gradient(180deg,rgba(70,46,36,0) 40%,rgba(70,46,36,.95) 78%)"></div><div class="grain"></div>
<div class="abs" style="left:90px;top:100px">{ctag("salt", 3, 44)}</div>
<div class="abs" style="left:90px;right:90px;bottom:300px">{hl("The known and the " + loopword("unseen", HAZE, 2.8, "."), 150, YEL, "line-height:.95")}</div>
<div class="abs" style="left:90px;right:90px;bottom:100px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:32px;color:{LIN}">A new conversation every month</span>{mark(150, "dark")}</div></div>""",
     "assets/street/x-poster-lightbox.png")

page("x-poster-billboard", 2464, 1249, f"""
<div class="fill g-harm"><div class="grain"></div>
<div class="abs" style="left:130px;top:150px;right:700px">{hl("New media for the first " + loopword("continent", JAVA, 2.6, "."), 230, JAVA, "line-height:.92")}</div>
<div class="abs" style="right:150px;top:170px">{mark(440, "harm")}</div>
<div class="abs" style="left:0;right:0;bottom:0;height:230px;background:{JAVA};display:flex;align-items:center;justify-content:space-between;padding:0 130px">
<span class="label" style="font-size:48px;color:{LIN};letter-spacing:.2em">CULTURE · SOCIETY · GEOPOLITICS · IDEAS · MARKETS</span>
<span class="hl" style="font-size:72px;color:{HAZE}">thebroad.live</span></div></div>""",
     "assets/street/x-poster-billboard.png")

# ------------------------------------------------------------ Instagram, square posts 1080x1080
page("x-ig-quote", 1080, 1080, f"""
<div class="eared fill g-harm" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("rant", 12, 30)}</div>
<div class="abs" style="left:80px;right:80px;top:300px">{hl("Nobody voted for the " + loopword("fuel", JAVA, 2.4) + " price. Everybody pays it.", 96, JAVA, "line-height:1")}</div>
<div class="abs" style="left:80px;right:80px;bottom:80px;display:flex;align-items:center;justify-content:space-between">
<span class="tag" style="font-size:30px;color:{JAVA}">new media for the first continent</span>{mark(110, "harm")}</div></div>""",
     "assets/social/x-ig-quote.png")

page("x-ig-column", 1080, 1080, f"""
<div class="eared fill g-cer" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("ideas", 2, 30)}</div>
<div class="abs" style="right:110px;top:200px">{icon("ideas", "java", 210)}</div>
<div class="abs" style="left:80px;right:80px;bottom:200px">{hl("A calabash studio for " + loopword("export", JAVA, 2.4, "."), 104, JAVA, "line-height:.98")}</div>
<div class="abs label" style="left:80px;bottom:90px;font-size:26px;color:{JAVA}">Read on thebroad.live</div>
<div class="abs" style="right:80px;bottom:70px">{mark(110, "cer")}</div></div>""",
     "assets/social/x-ig-column.png")

page("x-ig-photo", 1080, 1080, f"""
<div class="eared fill" style="--e:96px">{EAR}{photo("pexels-38784178-harmattan")}<div class="fill" style="background:linear-gradient(180deg,rgba(73,11,12,0) 35%,rgba(73,11,12,.9))"></div><div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("toll", 5, 30)}</div>
<div class="abs" style="left:80px;right:80px;bottom:190px">{hl("Who sets the price of a " + loopword("visa", HAZE, 2.4, "?"), 100, BONE, "line-height:.98")}</div>
<div class="abs" style="left:80px;right:80px;bottom:70px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:26px;color:{HAZE}">Watch Friday · YouTube</span>{mark(110)}</div></div>""",
     "assets/social/x-ig-photo.png")

# ------------------------------------------------------------ YouTube channel art 2560x1440 (safe area 1546x423 in the middle)
page("x-yt-channel", 2560, 1440, f"""
<div class="fill" style="background:{JAVA} url(../assets/textures/foil-java.jpg) center/cover"><div class="grain"></div>
<div class="abs" style="left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;gap:70px">
{wordmark(760, YEL, "glass")}
<div style="border-left:3px solid {LIN};padding-left:60px"><p class="tag" style="margin:0;font-size:72px;line-height:1.15;color:{LIN}">new films every friday<br>salt · the rant · toll gate</p></div></div></div>""",
     "assets/social/x-yt-channel.png")

# ------------------------------------------------------------ The Broad Studio, LinkedIn 1584x396
page("x-li-studio", 1584, 396, f"""
<div class="fill g-cer"><div class="grain"></div>
<div class="pat" style="position:absolute;inset:0;background:url({PAT}ideas-overlay-black.svg) center/auto 240px;opacity:.08"></div>
<div class="abs" style="left:500px;top:30px;display:flex;align-items:center;gap:40px">{wordmark(470, JAVA, "flat")}
<span class="tag" style="font-size:54px;color:{JAVA};border-left:3px solid {JAVA};padding-left:36px">studio</span></div>
<div class="abs label" style="left:530px;bottom:60px;font-size:24px;color:{JAVA};letter-spacing:.22em">FILM · DESIGN · RESEARCH FOR STORIES THAT NEED ROOM</div></div>""",
     "assets/social/x-li-studio.png")


def render():
    for name, w, h, out, transparent in JOBS:
        path = os.path.join(ROOT, out)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        png = path if path.endswith(".png") else path + ".png"
        args = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--window-size={w},{h}",
                "--virtual-time-budget=6000", f"--screenshot={png}", BASE + name + ".html"]
        if transparent:
            args.insert(4, "--default-background-color=00000000")
        subprocess.run(args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if not transparent:
            from PIL import Image
            jpg = png[:-4] + ".jpg"
            Image.open(png).convert("RGB").save(jpg, quality=90)
            os.remove(png)
            png = jpg
        print("rendered", os.path.relpath(png, ROOT))


if __name__ == "__main__":
    render()
