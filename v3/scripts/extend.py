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
page("x-print-tee-toll", 1200, 1200, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:50px">
{icon("toll", "java", 210)}
{hl("Who pays at<br>the " + loopword("border", LAT, 2.6, "?"), 140, JAVA, "line-height:1")}
<span class="label" style="font-size:30px;color:{JAVA};letter-spacing:.24em">TOLL GATE · THE BROAD</span></div>""",
     "assets/merch/x-print-tee-toll.png", transparent=True)

page("x-print-tee-rant", 1200, 1200, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:56px">
{icon("rant", "linen", 200)}
{hl("Nobody is coming.<br>" + loopword("Build", HARM, 2.6, "."), 150, YEL, "line-height:1")}
<span class="label" style="font-size:30px;color:{LIN};letter-spacing:.24em">THE RANT · EVERY TWO WEEKS</span></div>""",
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


# ------------------------------------------------------------ The Broad Studio: crew kit
def studio_lockup(w, ink, style="flat"):
    return (f'<div style="display:flex;align-items:center;gap:{w*0.08:.0f}px">{wordmark(w, ink, style)}'
            f'<span class="tag" style="font-size:{w*0.15:.0f}px;color:{ink};border-left:{max(2, w//120)}px solid {ink};padding-left:{w*0.08:.0f}px">studio</span></div>')

page("x-print-studio-crew-front", 1000, 600, f"""
<div class="fill" style="display:grid;place-items:center">{studio_lockup(560, JAVA)}</div>""",
     "assets/merch/x-print-studio-crew-front.png", transparent=True)

page("x-print-studio-crew-back", 1200, 1300, f"""
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:40px">
<span class="label" style="font-size:44px;color:{JAVA};letter-spacing:.5em">CREW</span>
{hl("Stories that<br>need " + loopword("room", CER, 2.8, "."), 170, JAVA, "line-height:.98")}
<div style="display:flex;gap:26px;align-items:center;margin-top:10px">{bare_b(70, JAVA, CER)}<span class="label" style="font-size:30px;color:{JAVA};letter-spacing:.22em">THE BROAD STUDIO · FILM · DESIGN · RESEARCH</span></div></div>""",
     "assets/merch/x-print-studio-crew-back.png", transparent=True)

# cap: a woven patch, the B in its loop on Cerulean
page("x-print-cap-patch", 700, 520, f"""
<div class="fill" style="display:grid;place-items:center"><div style="width:620px;height:440px;border-radius:70px;background:{CER};box-shadow:inset 0 0 0 14px #8FA9C2, inset 0 0 0 18px {JAVA};display:flex;align-items:center;justify-content:center;gap:28px">
{mark(250, "cer")}<span class="hl" style="font-size:86px;color:{JAVA};line-height:.9">studio</span></div></div>""",
     "assets/merch/x-print-cap-patch.png", transparent=True)

# lanyard cards, sized to the holder window (405 x 630)
def card(name, ground, role, who, foot, on):
    page(name, 810, 1260, f"""
<div class="fill {ground}"><div class="grain"></div>
<div class="abs" style="left:0;right:0;top:110px;display:flex;justify-content:center">{mark(330, on)}</div>
<p class="label abs" style="left:0;right:0;top:560px;text-align:center;font-size:46px;margin:0;color:{JAVA};letter-spacing:.3em">{role}</p>
<p class="hl abs" style="left:0;right:0;top:640px;text-align:center;font-size:82px;margin:0;color:{JAVA}">{who}</p>
<div class="abs" style="left:0;right:0;bottom:0;height:230px;background:{JAVA};display:flex;align-items:center;justify-content:center">
<span class="label" style="font-size:36px;color:{HAZE};letter-spacing:.2em">{foot}</span></div></div>""", f"assets/merch/{name}.jpg")

card("x-card-press", "g-harm", "PRESS", "Name Surname", "THE BROAD · TOLL GATE", "harm")
card("x-card-crew", "g-cer", "CREW", "Name Surname", "THE BROAD STUDIO", "cer")

# Studio tote: a Cerulean card with grid paper
page("x-print-tote-studio", 1100, 1400, f"""
<div class="eared abs" style="--e:110px;left:80px;right:80px;top:60px;height:1000px;background:{CER} url(../assets/textures/grid-paper-cerulean.jpg) center/cover">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:90px">{studio_lockup(420, JAVA)}</div>
<div class="abs" style="left:80px;right:80px;bottom:90px">{hl("Film, design and research for stories that need " + loopword("room", JAVA, 2.6, "."), 92, JAVA, "line-height:1.02")}</div></div>""",
     "assets/merch/x-print-tote-studio.png", transparent=True)

# ------------------------------------------------------------ More feed posts, 1080x1350 (Instagram portrait)
def shade_(a=0.0, b=0.9, col="29,18,14"):
    return f'<div class="fill" style="background:linear-gradient(180deg,rgba({col},{a}) 35%,rgba({col},{b}) 100%)"></div>'

def foot_(txt, col, on="dark"):
    return (f'<div class="abs" style="left:80px;right:80px;bottom:70px;display:flex;align-items:center;justify-content:space-between">'
            f'<span class="label" style="font-size:24px;color:{col}">{txt}</span>{mark(104, on)}</div>')

FEED = "assets/social/feed/"
page("f-episode-salt", 1080, 1350, f"""
<div class="eared fill" style="--e:96px">{EAR}{photo("pexels-11572516-haze", "center 25%")}{shade_(0, .92, "70,46,36")}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("salt", 3, 30)}</div>
<div class="abs" style="left:80px;right:80px;bottom:200px">{hl("The quiet " + loopword("builders", HAZE, 2.4), 128, YEL, "line-height:.95")}
<p class="tag" style="font-size:34px;color:{HAZE};margin:30px 0 0">Aba's shoemakers, and the trade nobody counts.</p></div>
{foot_("New episode · Friday", LIN)}</div>""", FEED + "f-episode-salt.png")

page("f-weekly-issue", 1080, 1350, f"""
<div class="eared fill g-noon" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;right:80px;top:80px;display:flex;justify-content:space-between;align-items:center">{ctag("weekly", None, 30)}<span class="label" style="font-size:24px;color:{JAVA}">Issue 62</span></div>
<div class="abs" style="left:80px;right:80px;top:170px;height:8px;background:{JAVA}"></div>
<div class="abs" style="left:80px;right:80px;top:250px">{hl("The week, in " + loopword("full", LAT, 2.4) + " view.", 120, JAVA, "line-height:.95")}
<ol style="font-family:var(--body);font-weight:600;font-size:36px;line-height:1.5;margin:70px 0 0;padding-left:1.1em;color:{JAVA}">
<li>Who sets the price of a visa.</li><li>Inside Aba's shoe trade.</li><li>A city that runs on the danfo.</li><li>The Rant: build anyway.</li></ol></div>
{foot_("Every Monday · link in bio", JAVA, "bone")}</div>""", FEED + "f-weekly-issue.png")

page("f-rant-ember", 1080, 1350, f"""
<div class="eared fill g-ember" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("rant", 13, 30)}</div>
<div class="abs" style="left:80px;top:250px">{icon("rant", "linen", 150)}</div>
<div class="abs" style="left:80px;right:80px;bottom:220px">{hl("Stop waiting for the " + loopword("permit", HAZE, 2.4) + ".", 132, YEL, "line-height:.95")}</div>
{foot_("The Rant · every two weeks", HAZE)}</div>""", FEED + "f-rant-ember.png")

page("f-ideas-tide", 1080, 1350, f"""
<div class="eared fill g-tide" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("ideas", 3, 30)}</div>
<div class="abs" style="right:100px;top:200px">{icon("ideas", "java", 230)}</div>
<div class="abs" style="left:80px;right:80px;bottom:220px">{hl("What would Lagos build with an extra " + loopword("hour", JAVA, 2.4) + "?", 112, JAVA, "line-height:.98")}</div>
{foot_("Fictional Ideas · read the essay", JAVA, "cer")}</div>""", FEED + "f-ideas-tide.png")

page("f-toll-cer", 1080, 1350, f"""
<div class="eared fill" style="--e:96px">{EAR}{photo("pexels-29922683-cerulean")}{shade_(0, .9, "29,18,14")}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("toll", 5, 30)}</div>
<div class="abs" style="left:80px;right:80px;bottom:200px">{hl("The border is a " + loopword("business", CER, 2.4) + ".", 124, BONE, "line-height:.95")}</div>
{foot_("Watch on YouTube", CER)}</div>""", FEED + "f-toll-cer.png")

page("f-live-night", 1080, 1350, f"""
<div class="eared fill g-night" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:90px"><span class="label" style="font-size:28px;color:{HAZE};letter-spacing:.3em">LIVE RECORDING</span></div>
<div class="abs" style="left:80px;right:80px;top:250px">{hl("Salt, " + loopword("live", HARM, 2.4) + " in Lagos.", 140, BONE, "line-height:.95")}</div>
<div class="abs" style="left:80px;right:80px;top:720px;border-top:3px solid {HAZE};padding-top:36px;display:grid;grid-template-columns:1fr 1fr;gap:20px 40px">
<div><p class="label" style="font-size:22px;color:{HAZE};margin:0">When</p><p class="hl" style="font-size:50px;color:{BONE};margin:10px 0 0">Sat, 7pm</p></div>
<div><p class="label" style="font-size:22px;color:{HAZE};margin:0">Where</p><p class="hl" style="font-size:50px;color:{BONE};margin:10px 0 0">Yaba</p></div></div>
{foot_("Free · seats are limited", LIN)}</div>""", FEED + "f-live-night.png")

page("f-brand-dusk", 1080, 1350, f"""
<div class="eared fill g-dusk" style="--e:96px">{EAR}<div class="grain"></div>
<div class="fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px">{wordmark(760, BONE, "glass")}
<p class="tag" style="font-size:44px;color:{BONE};margin:0">new media for the first continent</p></div></div>""", FEED + "f-brand-dusk.png")

page("f-question-bone", 1080, 1350, f"""
<div class="eared fill g-bone" style="--e:96px">{EAR}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px"><span class="label" style="font-size:26px;color:{LAT};letter-spacing:.24em">ONE QUESTION</span></div>
<div class="abs" style="left:80px;right:80px;top:300px">{hl("Who decides what bread " + loopword("costs", LAT, 2.4) + "?", 140, JAVA, "line-height:.95")}</div>
<div class="abs" style="left:80px;right:80px;bottom:200px"><p class="tag" style="font-size:36px;color:{JAVA};margin:0">Answer in the comments. We read every one for Salt.</p></div>
{foot_("Salt · the people's economy", LAT, "bone")}</div>""", FEED + "f-question-bone.png")

page("f-photo-harm", 1080, 1350, f"""
<div class="eared fill" style="--e:96px">{EAR}{photo("pexels-36859767-harmattan")}{shade_(0, .85, "73,11,12")}<div class="grain"></div>
<div class="abs" style="left:80px;top:80px">{ctag("weekly", None, 30)}</div>
<div class="abs" style="left:80px;right:80px;bottom:200px">{hl("A city that runs on the " + loopword("danfo", HAZE, 2.4) + ".", 120, BONE, "line-height:.95")}</div>
{foot_("Swipe for the story →", HAZE)}</div>""", FEED + "f-photo-harm.png")

# ------------------------------------------------------------ Feed views: an Instagram profile on a phone, an X profile
IGT = ["f-brand-dusk", "f-episode-salt", "f-ideas-tide", "f-weekly-issue", "f-photo-harm", "f-rant-ember",
       "f-toll-cer", "f-question-bone", "f-live-night", "../carousel/carousel-1", "../../video/thumbnails/thumb-salt", "../stories/story-quote"]
grid = "".join(f'<div style="aspect-ratio:3/4;background:url(../assets/social/feed/{t}.jpg) center/cover"></div>' for t in IGT)
hi = "".join(f'<div style="display:flex;flex-direction:column;align-items:center;gap:14px"><div style="width:150px;height:150px;border-radius:50%;border:3px solid #D9D2C4;display:grid;place-items:center;background:{bg}"><img src="../assets/icons/{c}-{v}.svg" style="height:86px"></div><span style="font:500 26px var(--body);color:#111">{n}</span></div>'
             for c, n, bg, v in [("toll", "Toll Gate", HARM, "java"), ("salt", "Salt", HAZE, "java"), ("ideas", "Ideas", CER, "java"), ("weekly", "Weekly", YEL, "java"), ("rant", "Rant", SCE, "linen")])
page("x-feed-instagram", 1170, 2532, f"""
<div class="fill" style="background:#fff;font-family:var(--body);color:#111">
<div style="height:140px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16px;font:600 40px var(--body)">thebroad.live</div>
<div style="display:flex;align-items:center;gap:60px;padding:30px 40px 0">
<img src="../assets/profile/The-Broad-B-01-PRIMARY-black-on-concrete.png" style="width:250px;height:250px;border-radius:50%;object-fit:cover">
<div style="display:flex;gap:70px;text-align:center">{"".join(f'<div><div style="font:700 44px var(--body)">{a}</div><div style="font:400 30px var(--body)">{b}</div></div>' for a, b in [("214", "posts"), ("48.2K", "followers"), ("312", "following")])}</div></div>
<div style="padding:28px 40px 0;font-size:32px;line-height:1.4"><b style="font-weight:700">The Broad</b><br>New media for the first continent.<br>Culture · society · geopolitics · ideas · markets<br><span style="color:#2A4E8C">thebroad.live/weekly</span></div>
<div style="display:flex;gap:16px;padding:30px 40px 0">{"".join(f'<div style="flex:1;height:80px;border-radius:16px;background:{b};color:{c};display:grid;place-items:center;font:600 30px var(--body)">{t}</div>' for t, b, c in [("Follow", "#EF6A24", "#1D120E"), ("Message", "#EFEFEF", "#111"), ("Weekly", "#EFEFEF", "#111")])}</div>
<div style="display:flex;justify-content:space-between;padding:40px 50px 30px">{hi}</div>
<div style="display:flex;border-top:1px solid #DBDBDB"><div style="flex:1;height:90px;border-bottom:3px solid #111;display:grid;place-items:center;font:600 28px var(--body)">Posts</div><div style="flex:1;display:grid;place-items:center;font:500 28px var(--body);color:#8E8E8E">Reels</div><div style="flex:1;display:grid;place-items:center;font:500 28px var(--body);color:#8E8E8E">Tagged</div></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px">{grid}</div></div>""", "assets/social/x-feed-instagram.png")

def xpost(body, img, ar, time, stats):
    return (f'<div style="display:flex;gap:24px;padding:30px 36px;border-bottom:1px solid #EFF3F4">'
            f'<img src="../assets/profile/The-Broad-B-01-PRIMARY-black-on-concrete.png" style="width:84px;height:84px;border-radius:50%;object-fit:cover;flex:none">'
            f'<div style="flex:1"><div style="font:700 30px var(--body)">The Broad <span style="font-weight:400;color:#536471">@thebroadlive · {time}</span></div>'
            f'<div style="font:400 32px/1.4 var(--body);margin:8px 0 20px">{body}</div>'
            f'<div style="border-radius:28px;overflow:hidden;border:1px solid #CFD9DE;aspect-ratio:{ar};background:url({img}) center/cover"></div>'
            f'<div style="display:flex;justify-content:space-between;color:#536471;font:400 26px var(--body);margin-top:18px;padding-right:80px">{"".join(f"<span>{x}</span>" for x in stats)}</div></div></div>')

page("x-feed-x", 1200, 2400, f"""
<div class="fill" style="background:#fff;font-family:var(--body);color:#0F1419">
<div style="height:400px;background:url(../assets/social/The-Broad-X-header.jpg) center/cover"></div>
<div style="padding:0 36px;position:relative;height:200px"><img src="../assets/profile/The-Broad-B-01-PRIMARY-black-on-concrete.png" style="position:absolute;left:36px;top:-110px;width:220px;height:220px;border-radius:50%;border:6px solid #fff;object-fit:cover">
<div style="position:absolute;right:36px;top:30px;padding:18px 40px;border-radius:999px;background:#0F1419;color:#fff;font:700 30px var(--body)">Follow</div></div>
<div style="padding:0 36px 30px"><div style="font:800 46px var(--body)">The Broad</div><div style="font:400 30px var(--body);color:#536471">@thebroadlive</div>
<div style="font:400 32px/1.45 var(--body);margin-top:20px">Independent new media for the first continent and its inhabitants. Culture, society, geopolitics, ideas, markets.</div>
<div style="font:400 30px var(--body);color:#536471;margin-top:16px"><span style="color:#1D9BF0">thebroad.live</span> · Lagos</div>
<div style="font:400 30px var(--body);margin-top:16px"><b>312</b> <span style="color:#536471">Following</span> &nbsp; <b>61.4K</b> <span style="color:#536471">Followers</span></div></div>
<div style="display:flex;border-bottom:1px solid #EFF3F4">{"".join(f'<div style="flex:1;height:96px;display:grid;place-items:center;font:{"700" if i==0 else "500"} 30px var(--body);color:{"#0F1419" if i==0 else "#536471"};{"box-shadow:inset 0 -6px 0 #EF6A24" if i==0 else ""}">{t}</div>' for i, t in enumerate(["Posts", "Replies", "Media", "Likes"]))}</div>
{xpost("New Toll Gate: who sets the price of a visa, and who pays it at the border. Watch the episode.", "../assets/video/thumbnails/thumb-toll.jpg", "16/9", "2h", ["48", "312", "1.9K", "84K"])}
{xpost("Stop waiting for the permit. The Rant, every two weeks.", "../assets/social/feed/f-rant-ember.jpg", "4/5", "1d", ["120", "870", "5.2K", "210K"])}
</div>""", "assets/social/x-feed-x.png")

# ------------------------------------------------------------ Reel posters (more street mockups)
page("r-city-rant", 1200, 1824, f"""
<div class="fill g-ember"><div class="grain"></div>
<div class="abs" style="left:90px;top:100px">{ctag("rant", 13, 44)}</div>
<div class="abs" style="left:90px;top:300px">{icon("rant", "linen", 300)}</div>
<div class="abs" style="left:90px;right:90px;bottom:320px">{hl("Stop waiting for the " + loopword("permit", HAZE, 2.8, "."), 170, YEL, "line-height:.92")}</div>
<div class="abs" style="left:90px;right:90px;bottom:100px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:32px;color:{HAZE}">The Rant · every two weeks</span>{mark(150, "dark")}</div></div>""", "assets/street/r-city-rant.png")

page("r-city-ideas", 1200, 1824, f"""
<div class="fill g-tide"><div class="grain"></div>
<div class="abs" style="left:90px;top:100px">{ctag("ideas", 3, 44)}</div>
<div class="abs" style="right:110px;top:260px">{icon("ideas", "java", 380)}</div>
<div class="abs" style="left:90px;right:90px;bottom:320px">{hl("What would Lagos build with an extra " + loopword("hour", JAVA, 2.8, "?"), 150, JAVA, "line-height:.95")}</div>
<div class="abs" style="left:90px;right:90px;bottom:100px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:32px;color:{JAVA}">Fictional Ideas · read the essay</span>{mark(150, "cer")}</div></div>""", "assets/street/r-city-ideas.png")

page("r-bill-weekly", 2464, 1249, f"""
<div class="fill g-noon"><div class="grain"></div>
<div class="abs" style="left:130px;top:120px">{ctag("weekly", None, 56)}</div>
<div class="abs" style="left:130px;top:300px;right:760px">{hl("The week, in " + loopword("full", LAT, 2.6) + " view.", 250, JAVA, "line-height:.92")}</div>
<div class="abs" style="right:170px;top:200px">{icon("weekly", "java", 560)}</div>
<div class="abs" style="left:0;right:0;bottom:0;height:200px;background:{JAVA};display:flex;align-items:center;justify-content:space-between;padding:0 130px">
<span class="label" style="font-size:46px;color:{LIN};letter-spacing:.2em">EVERY MONDAY · FREE</span><span class="hl" style="font-size:70px;color:{HAZE}">thebroad.live/weekly</span></div></div>""", "assets/street/r-bill-weekly.png")

page("r-bus-toll", 1200, 1840, f"""
<div class="fill tx-crumpled"><div class="grain"></div>
<div class="abs" style="left:90px;top:100px">{ctag("toll", 5, 44)}</div>
<div class="abs" style="left:90px;top:300px">{icon("toll", "linen", 330)}</div>
<div class="abs" style="left:90px;right:90px;bottom:330px">{hl("Who pays at the " + loopword("border", HAZE, 2.8, "?"), 180, YEL, "line-height:.92")}</div>
<div class="abs" style="left:90px;right:90px;bottom:100px;display:flex;align-items:center;justify-content:space-between">
<span class="label" style="font-size:32px;color:{HAZE}">Toll Gate · watch on YouTube</span>{mark(150, "dark")}</div></div>""", "assets/street/r-bus-toll.png")

def render():
    for name, w, h, out, transparent in JOBS:
        path = os.path.join(ROOT, out)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        png = os.path.splitext(path)[0] + ".png"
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
