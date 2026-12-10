"""Build The Broad's social, video, poster and merch artwork as HTML templates, then render each to an image.

    python3 scripts/artwork.py      # writes templates/*.html and assets/**.jpg|png
Needs Playwright with Chromium (pip install playwright && playwright install chromium).

System: flat colour fields with grain, Raleway throughout (800 headlines, 600 labels, 500 taglines),
photographs graded in the palette, the folded B, one loop per headline, the dog-ear on every card.
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from brandkit import mark, wordmark, loopword, bare_b

TPL = os.path.join(ROOT, "templates")
os.makedirs(TPL, exist_ok=True)
JOBS = []
IMG = "../assets/imagery/graded/"
PAT = "../assets/patterns/"
BONE = "#F7F1EA"
COLS = {"toll": "Toll Gate", "salt": "Salt", "ideas": "Fictional Ideas", "weekly": "The Broad Weekly", "rant": "The Rant"}


def page(name, w, h, body, out, css="", under=BONE, transparent=False):
    """under: the colour seen where the dog-ear folds back (the page beneath). Bone by default."""
    bg = "transparent" if transparent else under
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>{name}</title>
<link rel="stylesheet" href="../css/brand.css">
<style>html,body{{margin:0;background:{bg}}}.root{{width:{w}px;height:{h}px;position:relative;overflow:hidden;background:{bg}}}
.abs{{position:absolute}}.fill{{position:absolute;inset:0}}{css}</style>
</head><body><div class="root">{body}</div></body></html>"""
    open(os.path.join(TPL, f"{name}.html"), "w").write(html)
    JOBS.append((name, w, h, out, transparent))


def photo(img, pos="center"):
    return f'<div class="fill" style="background:url({IMG}{img}.jpg) {pos}/cover"></div>'


def shade(a=0.0, b=0.85, col="29,18,14"):
    return f'<div class="fill" style="background:linear-gradient(180deg,rgba({col},{a}) 35%,rgba({col},{b}) 100%)"></div>'


def ctag(col, n=None, size=34):
    t = COLS[col].upper() + (f" · {n:02d}" if n else "")
    return f'<span class="ctag" style="font-size:{size}px">{t}<i></i></span>'


def strip(motif, colour="#1D120E", ground=BONE, w=48):
    """A motif strip down the left edge, as on Juwon's thumbnails."""
    return (f'<div class="abs" style="left:0;top:0;bottom:0;width:{w}px;background:{ground}">'
            f'<div class="fill" style="background:url({PAT}{motif}-overlay-{"black" if colour != BONE else "white"}.svg) center/auto 420px repeat-y"></div></div>')


def hl(text, size, colour, extra=""):
    return f'<h1 class="hl" style="margin:0;font-size:{size}px;color:{colour};{extra}">{text}</h1>'


EAR = '<span class="ear"></span>'
EAR_SZ = {1080: 96, 1280: 76, 1920: 110, 1200: 100}

# ---------------------------------------------------------------- Stories 1080x1920
page("story-tollgate", 1080, 1920, f"""
<div class="eared fill" style="--e:110px">{EAR}{photo("pexels-29922683-harmattan")}{shade(0, .9, "73,11,12")}<div class="grain"></div>
<div class="abs" style="left:80px;top:110px">{ctag("toll", 4, 40)}</div>
<div class="abs" style="left:80px;right:80px;bottom:300px">{hl("The price of a " + loopword("passport", BONE), 150, BONE)}
<p class="tag" style="font-size:38px;color:#F4B48A;margin:40px 0 0">Who pays at the border, and who sets the toll.</p></div>
<div class="abs" style="left:80px;right:80px;bottom:110px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:26px;color:{BONE}">Watch the episode ↑</span>{mark(130)}</div></div>""",
     "assets/social/stories/story-tollgate.png")

page("story-tollgate-phone", 1080, 2400, f"""
<div class="eared fill" style="--e:110px">{EAR}{photo("pexels-29922683-harmattan")}{shade(0, .9, "73,11,12")}<div class="grain"></div>
<div class="abs" style="left:80px;top:150px">{ctag("toll", 4, 40)}</div>
<div class="abs" style="left:80px;right:80px;bottom:380px">{hl("The price of a " + loopword("passport", BONE), 150, BONE)}
<p class="tag" style="font-size:38px;color:#F4B48A;margin:40px 0 0">Who pays at the border, and who sets the toll.</p></div>
<div class="abs" style="left:80px;right:80px;bottom:170px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:26px;color:{BONE}">Watch the episode ↑</span>{mark(130)}</div></div>""",
     "assets/social/stories/story-tollgate-phone.png")

page("story-quote", 1080, 1920, f"""
<div class="eared g-sce fill" style="--e:110px">{EAR}<div class="pat" style="background-image:url({PAT}weave-overlay-white.svg);opacity:.06"></div><div class="grain"></div>
<div class="abs" style="left:90px;top:120px">{mark(140)}</div>
<div class="abs" style="left:90px;right:90px;top:560px">
<p class="hl" style="font-size:300px;line-height:.6;margin:0;color:#EF6A24">“</p>
{hl("A border is not a line on a map. It is a " + loopword("queue", "#F4B48A", after="."), 104, BONE, "line-height:1.02")}
<p class="label" style="font-size:26px;color:#F4B48A;margin:70px 0 0">Toll Gate · Episode 04</p></div>
<div class="abs tag" style="left:90px;bottom:120px;font-size:32px;color:#CBC5BA">new media for the first continent</div></div>""",
     "assets/social/stories/story-quote.png")

page("story-weekly", 1080, 1920, f"""
<div class="eared g-bone fill" style="--e:110px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;right:80px;top:110px">
<div style="display:flex;justify-content:space-between;align-items:center">{ctag("weekly", None, 32)}<span class="label" style="font-size:24px">Issue 61</span></div>
<div style="height:10px;background:#1D120E;margin:44px 0 6px"></div><div style="height:2px;background:#1D120E"></div>
{hl("This week, in " + loopword("full", "#C2380F") + " view.", 140, "#1D120E", "margin-top:90px")}
<div style="margin-top:70px;height:420px;background:url({IMG}pexels-36037285-concrete.jpg) center/cover"></div>
<ol style="font-family:var(--label);font-size:34px;line-height:1.45;margin:56px 0 0;padding-left:1.2em;color:#1D120E">
<li>The naira's next move, and who pays for it.</li><li>Inside the queue at the Seme border.</li><li>Why Lagos runs on the danfo.</li></ol></div>
<div class="abs" style="left:80px;right:80px;bottom:100px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:24px;color:#C2380F">Tap the link to read</span>{mark(110, "bone")}</div></div>""",
     "assets/social/stories/story-weekly.png")

# ---------------------------------------------------------------- Carousel 1080x1350
CAR = "assets/social/carousel/"


def foot(n, c):
    return (f'<div class="abs" style="left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between">'
            f'<span class="label" style="font-size:20px;color:{c}">The Broad · Salt</span><span class="label" style="font-size:20px;color:{c}">{n} / 5</span></div>')


page("carousel-1", 1080, 1350, f"""
<div class="eared fill" style="--e:96px">{EAR}{photo("pexels-37567064-harmattan")}{shade(0, .92, "29,18,14")}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("salt", 3, 32)}</div>
<div class="abs" style="left:80px;right:80px;bottom:150px">{hl("Why Lagos runs on the " + loopword("danfo", BONE), 124, BONE)}</div>{foot(1, "#F4B48A")}</div>""", CAR + "carousel-1.png")

page("carousel-2", 1080, 1350, f"""
<div class="eared g-bone fill" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:0;top:0;bottom:0;width:22px;background:#C2380F"></div>
<div class="abs" style="left:100px;right:90px;top:120px;color:#1D120E">
<p class="label" style="font-size:22px;color:#C2380F;margin:0 0 40px">The argument</p>
{hl("The danfo is the plan the city wrote for itself.", 86, "#1D120E")}
<p style="font-family:var(--label);font-size:32px;line-height:1.6;margin:60px 0 0">Every morning, millions of people cross Lagos in yellow buses that no ministry planned and no app can fully map. Routes, fares and stops are set by drivers, conductors and unions, street by street.</p></div>
{foot(2, "#C2380F")}</div>""", CAR + "carousel-2.png")

bars = [("Danfo and minibus", 74), ("Private car", 7), ("Ride-hailing", 6), ("BRT", 9), ("Rail", 4)]
mx = max(v for _, v in bars)
rows = "".join(
    f'<div style="display:grid;grid-template-columns:330px 1fr 100px;align-items:center;gap:22px;margin-bottom:30px">'
    f'<span style="font-family:var(--label);font-size:28px">{k}</span><div style="height:44px;background:rgba(29,18,14,.1)">'
    f'<div style="height:100%;width:{v/mx*100:.0f}%;background:{"#C2380F" if i == 0 else "#1D120E"}"></div></div>'
    f'<span class="hl" style="font-size:40px;text-align:right">{v}%</span></div>' for i, (k, v) in enumerate(bars))
page("carousel-3", 1080, 1350, f"""
<div class="eared g-haze fill" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;right:80px;top:110px;color:#1D120E">
<p class="label" style="font-size:22px;margin:0 0 24px">The number</p>
{hl("Three in four trips ride a minibus.", 92, "#1D120E", "margin-bottom:80px")}{rows}
<p class="label" style="font-size:18px;margin:40px 0 0;opacity:.7">Sample data for the template · replace with sourced figures</p></div>
{foot(3, "#1D120E")}</div>""", CAR + "carousel-3.png")

page("carousel-4", 1080, 1350, f"""
<div class="eared g-soil fill" style="--e:96px">{EAR}<div class="pat" style="background-image:url({PAT}rule-overlay-white.svg);opacity:.07"></div><div class="grain"></div>
<div class="abs" style="left:90px;right:90px;top:220px">
<p class="hl" style="font-size:240px;line-height:.6;margin:0;color:#F4B48A">“</p>
{hl("The conductor knows the city better than the " + loopword("map", "#F4B48A") + " does.", 88, BONE, "line-height:1.02;margin-top:20px")}
<p class="label" style="font-size:22px;color:#F4B48A;margin:60px 0 0">Source, place, time</p></div>{foot(4, "#F4B48A")}</div>""", CAR + "carousel-4.png")

page("carousel-5", 1080, 1350, f"""
<div class="eared g-harm fill" style="--e:96px">{EAR}<div class="grain"></div>
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;color:#1D120E">
{mark(330, "harm")}{hl("Read the full essay.", 96, "#1D120E")}
<p class="tag" style="font-size:34px;margin:0">Link in bio · new media for the first continent</p></div>{foot(5, "#1D120E")}</div>""", CAR + "carousel-5.png")

# ---------------------------------------------------------------- Map card: one square per country
tiles = json.load(open(os.path.join(HERE, "tilemap.json")))
ECOWAS = {"BEN", "CPV", "CIV", "GMB", "GHA", "GIN", "GNB", "LBR", "NGA", "SEN", "SLE", "TGO"}
AES = {"MLI", "BFA", "NER"}
T, G = 66, 6
cells = "".join(
    f'<div class="abs" style="left:{i*(T+G)}px;top:{j*(T+G)}px;width:{T}px;height:{T}px;background:{f};display:flex;align-items:center;justify-content:center;'
    f'font-family:var(--label);font-weight:600;font-size:15px;color:{c}">{a}</div>'
    for a, n, i, j in tiles
    for f, c in [("#C2380F", BONE) if a in ECOWAS else (("#1D120E", BONE) if a in AES else ("#F4B48A", "#6B4636"))])
gw = 13 * (T + G)
page("map-card", 1080, 1350, f"""
<div class="eared g-bone fill" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;right:80px;top:80px">{ctag("toll", None, 30)}
{hl("West Africa, after the " + loopword("split", "#C2380F"), 84, "#1D120E", "margin-top:40px")}</div>
<div class="abs" style="left:{(1080-gw)//2}px;top:420px;width:{gw}px;height:{10*(T+G)}px">{cells}</div>
<div class="abs" style="left:80px;right:80px;bottom:120px;display:flex;gap:40px;font-family:var(--label);font-size:24px;color:#1D120E">
<span><i style="display:inline-block;width:24px;height:24px;background:#C2380F;vertical-align:-4px;margin-right:10px"></i>ECOWAS members</span>
<span><i style="display:inline-block;width:24px;height:24px;background:#1D120E;vertical-align:-4px;margin-right:10px"></i>Left in 2025 (AES)</span></div>
<div class="abs label" style="left:80px;right:80px;bottom:56px;font-size:16px;color:#6B4636;display:flex;justify-content:space-between"><span>Template example · check membership before publishing</span><span>One square per country</span></div></div>""",
     "assets/social/map-card.png")

# ---------------------------------------------------------------- Video clip frame, 4:5
page("clip-frame", 1080, 1350, f"""
<div class="eared g-night fill" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:70px;right:70px;top:70px;display:flex;justify-content:space-between;align-items:center">{ctag("rant", 12, 30)}{mark(90)}</div>
<div class="abs" style="left:70px;right:70px;top:180px">{hl("Nobody voted for the " + loopword("fuel", "#A4BCD4") + " price. Everybody pays it.", 66, BONE, "line-height:1.02")}</div>
<div class="abs" style="left:0;right:0;top:420px;height:700px;background:url({IMG}pexels-5409303-cerulean.jpg) center/cover">
<div class="fill" style="background:linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,.75))"></div>
<p class="abs" style="left:90px;right:90px;bottom:50px;margin:0;text-align:center;font-family:var(--tag);font-weight:700;font-size:42px;line-height:1.25;color:#fff">and the people who decide it<br>never stand in the queue.</p>
<div class="abs" style="left:36px;top:30px;display:flex;gap:10px;align-items:center"><span style="width:14px;height:14px;border-radius:7px;background:#EF6A24"></span><span class="label" style="font-size:18px;color:#fff">Clip · 0:42</span></div></div>
<div class="abs" style="left:70px;right:70px;bottom:60px;display:flex;justify-content:space-between;align-items:flex-end">
<div><p class="label" style="font-size:20px;color:#A4BCD4;margin:0 0 8px">The Rant · Episode 12</p><p class="tag" style="font-size:32px;margin:0;color:{BONE}">Full episode on YouTube</p></div></div></div>""",
     "assets/social/clip-frame.png")

# ---------------------------------------------------------------- YouTube thumbnails, one per column (1280x720)
THUMBS = [
    ("toll", 4, "Who pays at the border?", "pexels-29922683-harmattan", "chevron", "#490B0C", "center"),
    ("salt", 3, "The quiet builders of Aba", "pexels-11572516-haze", "salt", "#462E24", "center 30%"),
    ("ideas", 2, "A calabash studio for export", "pexels-39332490-cerulean", "ideas", "#A4BCD4", "center"),
    ("weekly", 61, "The week, in full view", "pexels-36037285-concrete", "weekly", BONE, "center"),
    ("rant", 7, "Nobody is coming. Build.", "pexels-10476512-harmattan", "rant", "#EF6A24", "center 25%"),
]
for col, n, title, img, motif, g, pos in THUMBS:
    dark_ground = g not in (BONE, "#A4BCD4", "#EF6A24")
    words = title.split()
    key = max(words, key=len).strip("?.,")
    t = title.replace(key, loopword(key, BONE), 1)
    page(f"thumb-{col}", 1280, 720, f"""
<div class="eared fill" style="--e:76px">{EAR}{photo(img, pos)}{shade(.05, .88, "29,18,14")}<div class="grain"></div>
{strip(motif, BONE if dark_ground else "#1D120E", g, 52)}
<div class="abs" style="left:96px;top:52px">{ctag(col, n, 30)}</div>
<div class="abs" style="left:96px;right:200px;bottom:60px">{hl(t, 92, BONE)}</div>
<div class="abs" style="right:50px;bottom:46px">{mark(100)}</div></div>""", f"assets/video/thumbnails/thumb-{col}.png")

# ---------------------------------------------------------------- Video: title card, lower third, end card
page("video-title", 1920, 1080, f"""
<div class="g-dusk fill"><div class="grain"></div>
<div class="abs" style="left:110px;top:90px;display:flex;align-items:center;gap:22px">{mark(84, "harm")}<span class="label" style="font-size:22px;color:#1D120E">The Broad · Salt</span></div>
<div class="abs" style="left:110px;bottom:170px">{ctag("salt", 3, 30)}{hl("The quiet " + loopword("builders", BONE), 190, BONE, "margin-top:30px")}</div>
<div class="abs" style="left:110px;right:110px;bottom:90px;display:flex;align-items:center;gap:30px">
<div style="flex:1;height:4px;background:#A4BCD4"></div><span class="label" style="font-size:22px;color:{BONE}">Aba · 5.1066° N</span></div></div>""", "assets/video/title-card.png")

page("video-lower-third", 1920, 1080, f"""
{photo("pexels-29292086-haze", "center 20%")}<div class="grain"></div>
<div class="abs" style="right:70px;top:60px;opacity:.9">{mark(100)}</div>
<div class="abs" style="left:110px;bottom:140px;display:flex;align-items:center;gap:26px">
<span style="width:90px;height:16px;border-radius:8px;background:#A4BCD4"></span>
<div><p class="hl" style="font-size:64px;margin:0;color:{BONE}">Name Surname</p>
<p class="label" style="font-size:22px;margin:12px 0 0;color:#F4B48A">Role, organisation · Aba</p></div></div>""", "assets/video/lower-third.png")

page("video-end", 1920, 1080, f"""
<div class="g-sce fill"><div class="pat" style="background-image:url({PAT}chevron-overlay-white.svg);opacity:.06"></div><div class="grain"></div>
<div class="abs" style="left:110px;top:110px;width:760px;height:430px;background:url({IMG}pexels-36602313-harmattan.jpg) center/cover"><span class="label abs" style="left:24px;top:20px;font-size:20px;color:{BONE}">Next episode</span></div>
<div class="abs" style="right:110px;top:110px;width:760px;height:430px;background:url({IMG}pexels-37405043-cerulean.jpg) center/cover"><span class="label abs" style="left:24px;top:20px;font-size:20px;color:{BONE}">From the archive</span></div>
<div class="abs" style="left:110px;right:110px;bottom:130px;display:flex;align-items:center;justify-content:space-between">
<div style="display:flex;align-items:center;gap:26px">{mark(110, "lat")}<span class="tag" style="font-size:40px;color:{BONE}">new media for the first continent</span></div>
<span class="hl" style="font-size:34px;background:#EF6A24;color:#1D120E;padding:18px 30px">Subscribe</span></div></div>""", "assets/video/end-card.png")

# ---------------------------------------------------------------- Posters (street)
page("poster-bus-shelter", 1200, 2100, f"""
<div class="g-harm fill"><div class="grain"></div>
<div class="abs" style="left:100px;top:110px">{mark(240, "harm")}</div>
<div class="abs" style="left:100px;right:90px;top:560px">{hl("New media for the first " + loopword("continent", "#1D120E", after="."), 190, "#1D120E", "line-height:.92")}</div>
<div class="abs" style="left:100px;right:100px;top:1330px;display:flex;justify-content:space-between;align-items:flex-end"><img src="../assets/icons/toll-java.svg" alt="" style="height:190px;width:auto"><img src="../assets/icons/salt-java.svg" alt="" style="height:190px;width:auto"><img src="../assets/icons/ideas-java.svg" alt="" style="height:190px;width:auto"><img src="../assets/icons/weekly-java.svg" alt="" style="height:190px;width:auto"><img src="../assets/icons/rant-java.svg" alt="" style="height:190px;width:auto"></div>
<div class="abs" style="left:100px;right:100px;top:1560px;height:4px;background:#1D120E"></div>
<div class="abs" style="left:0;right:0;bottom:0;height:300px;background:#1D120E;display:flex;align-items:center;justify-content:space-between;padding:0 100px">
<span class="hl" style="font-size:58px;color:#F4B48A">Five columns. One continent.</span></div></div>""",
     "assets/street/poster-bus-shelter.png")

page("poster-lightbox", 1200, 1800, f"""
{photo("pexels-39097156-harmattan")}{shade(0, .9, "73,11,12")}<div class="grain"></div>
<div class="abs" style="left:90px;top:90px">{ctag("salt", 3, 44)}</div>
<div class="abs" style="left:90px;right:90px;bottom:300px">{hl("What the " + loopword("market", BONE) + " knows", 170, BONE)}</div>
<div class="abs" style="left:90px;right:90px;bottom:100px;display:flex;justify-content:space-between;align-items:center">
<span class="tag" style="font-size:40px;color:#F4B48A">New episode, Sundays</span>{mark(150)}</div>""",
     "assets/street/poster-lightbox.png")

page("poster-billboard", 2400, 1200, f"""
<div class="g-dusk fill"><div class="grain"></div>
<div class="abs" style="left:140px;top:150px">{hl("Read the " + loopword("whole", BONE), 300, BONE)}{hl("continent.", 300, BONE)}<p class="tag" style="margin:50px 0 0;font-size:64px;color:#490B0C">new media for the first continent</p></div>
<div class="abs" style="left:0;right:0;bottom:0;height:190px;background:#1D120E;display:flex;align-items:center;justify-content:space-between;padding:0 140px">
<div style="display:flex;align-items:center;gap:30px">{mark(130)}<span class="hl" style="font-size:64px;color:{BONE}">The Broad</span></div>
<span class="label" style="font-size:32px;color:#F4B48A">Toll Gate · Salt · Fictional Ideas · The Weekly · The Rant</span></div></div>""",
     "assets/street/poster-billboard.png")

page("poster-wall", 1540, 1000, f"""
<div class="g-dusk fill"><div class="grain"></div>
<div class="abs" style="left:90px;top:110px">{hl("Read the " + loopword("whole", BONE), 190, BONE)}{hl("continent.", 190, BONE)}</div>
<div class="abs" style="left:0;right:0;bottom:0;height:170px;background:#1D120E;display:flex;align-items:center;justify-content:space-between;padding:0 90px">
<div style="display:flex;align-items:center;gap:24px">{mark(110)}<span class="hl" style="font-size:54px;color:{BONE}">The Broad</span></div>
<span class="tag" style="font-size:34px;color:#F4B48A">new media for the first continent</span></div></div>""",
     "assets/street/poster-wall.png")

# ---------------------------------------------------------------- Merch prints (transparent)
TP = dict(transparent=True)
page("print-b-bone", 1400, 1400, f'<div class="fill" style="display:flex;align-items:center;justify-content:center">{bare_b(900, BONE, "#EF6A24")}</div>', "assets/merch/print-b-bone.png", **TP)
page("print-b-java", 1400, 1400, f'<div class="fill" style="display:flex;align-items:center;justify-content:center">{bare_b(900, "#1D120E", "#EF6A24")}</div>', "assets/merch/print-b-java.png", **TP)
page("print-panel", 1400, 1500, f"""<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:50px">
<div style="width:1100px;height:900px;position:relative;overflow:hidden" class="g-dusk">
<div class="abs" style="left:90px;bottom:90px">{bare_b(300, "#1D120E", "#A4BCD4")}</div></div>
<p class="hl" style="font-size:110px;margin:0;color:#EF6A24">A broad view.</p></div>""", "assets/merch/print-panel.png", **TP)
page("print-slogan-java", 1600, 1100, f"""<div class="fill" style="display:flex;flex-direction:column;justify-content:center;padding-left:80px;gap:40px">
{bare_b(150, "#1D120E", "#EF6A24")}{hl("New media<br>for the first<br>continent.", 190, "#1D120E", "line-height:.92")}</div>""", "assets/merch/print-slogan-java.png", **TP)
page("print-columns-java", 1400, 1600, f"""<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;color:#1D120E">
<div style="width:1100px;border-top:14px solid #1D120E;border-bottom:3px solid #1D120E;padding:26px 0;text-align:center" class="hl"><span style="font-size:150px">THE BROAD</span></div>
<div style="display:grid;gap:18px;width:1100px">{''.join(f'<div style="display:flex;justify-content:space-between;border-bottom:2px solid #1D120E;padding:10px 0"><span class="hl" style="font-size:66px">{v}</span><span style="font-family:var(--label);font-size:34px;align-self:center">{c}</span></div>' for v, c in [("Toll Gate", "Bi-weekly"), ("Salt", "Monthly"), ("Fictional Ideas", "Monthly"), ("The Weekly", "Weekly"), ("The Rant", "Bi-weekly")])}</div></div>""",
     "assets/merch/print-columns-java.png", **TP)
page("badge", 520, 650, f"""
<div class="g-harm fill"><div class="grain"></div>
<div class="abs" style="left:0;right:0;top:60px;display:flex;justify-content:center">{mark(220, "harm")}</div>
<p class="label abs" style="left:0;right:0;top:320px;text-align:center;font-size:30px;margin:0;color:#1D120E">Press</p>
<p class="hl abs" style="left:0;right:0;top:372px;text-align:center;font-size:46px;margin:0;color:#1D120E">Name Surname</p>
<div class="abs" style="left:0;right:0;bottom:0;height:110px;background:#1D120E;display:flex;align-items:center;justify-content:center"><span class="label" style="font-size:22px;color:#F4B48A">The Broad · Toll Gate</span></div></div>""",
     "assets/merch/print-badge.png")


def render():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        for name, w, h, out, transparent in JOBS:
            pg = b.new_page(viewport={"width": w, "height": h})
            pg.goto("file://" + os.path.join(TPL, name + ".html"))
            pg.wait_for_timeout(450)
            path = os.path.join(ROOT, out)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            if transparent:
                pg.locator(".root").screenshot(path=path, omit_background=True)
            else:
                path = path[:-4] + ".jpg"
                pg.locator(".root").screenshot(path=path, type="jpeg", quality=90)
            pg.close()
            print("rendered", os.path.relpath(path, ROOT))
        b.close()


if __name__ == "__main__":
    render()
