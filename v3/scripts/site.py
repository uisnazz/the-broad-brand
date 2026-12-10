"""Write the brandbook (index.html) and the two reading pages from the assets in this repo.   python3 scripts/site.py"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from brandkit import mark, wordmark, loopword, bare_b

tok = json.load(open(os.path.join(ROOT, "assets/tokens.json")))
A = "assets/"
BONE = "#F7F1EA"


def icon(col, ink="linen", width=56):
    s = open(os.path.join(ROOT, f"assets/icons/{col}-{ink}.svg")).read()
    return re.sub(r'width="\d+"', f'width="{width}"', s, count=1)


def fig(src, title, note="", ratio="4/3", eared=False, pos="center"):
    e = ' eared site' if eared else ''
    ear = '<span class="ear"></span>' if eared else ''
    return (f'<figure><div class="tile{e}" style="aspect-ratio:{ratio}">{ear}<img src="{src}" alt="{title}" loading="lazy" style="object-position:{pos}"></div>'
            f'<figcaption><b>{title}</b><span>{note}</span></figcaption></figure>')


def head(n, name, title, intro):
    return (f'<div class="folio"><span>{name}</span><span>p. {n}</span></div>'
            f'<div class="head"><h2>{title}</h2><p class="intro">{intro}</p></div>')


COLS = [("toll", "Toll Gate", "Every two weeks", "Borders, power and the price of moving."),
        ("salt", "Salt", "Monthly, plus podcast", "Work, trade and everyday economies, told from inside."),
        ("ideas", "Fictional Ideas", "Monthly", "Ideas, imagined futures and the arguments behind them."),
        ("weekly", "The Broad Weekly", "Every week", "The front page: the week in full view."),
        ("rant", "The Rant", "Every two weeks", "A monologue on video, with Excel Oliva.")]
MOTIFS = ["weave", "chevron", "rule", "tollgate", "salt", "ideas", "weekly", "rant"]
WAYS = [("java-on-yellow", "Ink on yellow"), ("yellow-on-sceptre", "Yellow on Sceptre"), ("java-on-cerulean", "Ink on Cerulean"),
        ("black-on-soli-grey", "Black on Soli Grey"), ("linen-on-soil", "Linen on soil"), ("yellow-on-java", "Yellow on Java")]
DARK = {"sceptre", "soil", "java", "laterite", "black"}

# colour
sw = "".join(
    f'<div class="sw" style="background:{v["hex"]};color:{"#F7F1EA" if k in DARK else "#1D120E"};{"outline:1px solid rgba(29,18,14,.12)" if k in ("bone","white") else ""}">'
    f'<b>{v["name"]}</b>{v["hex"]}<br>{v["use"]}</div>' for k, v in tok["colour"].items() if k not in ("white",))
SPREAD = [("#F7F1EA", 30), ("#EF6A24", 18), ("#C2380F", 10), ("#F4B48A", 10), ("#490B0C", 8), ("#462E24", 8), ("#A4BCD4", 6), ("#1D120E", 6), ("#F3E5C2", 2), ("#9C9A97", 2)]
spread = "".join(f'<span style="background:{c};width:{w}%;outline:1px solid rgba(29,18,14,.08)"></span>' for c, w in SPREAD)
grads = "".join(f'<figure><div class="tile {cls}" style="aspect-ratio:4/3">{disc}<div class="grain"></div></div><figcaption><b>{n}</b><span>{u}</span></figcaption></figure>'
                for cls, n, u, disc in [("g-dusk", "Dusk", "Laterite to Harmattan to Haze: covers, thumbnails", ''),
                                        ("g-noon", "Noon", "Haze to Bone: essays, light covers", ""),
                                        ("g-night", "Night", "Java to Sceptre: The Rant, night video", "")])

# logo on every ground
GROUNDS = [("g-harm", "harm", "#1D120E", "Harmattan"), ("g-lat", "lat", BONE, "Laterite"), ("g-sce", "dark", BONE, "Sceptre"),
           ("g-cer", "cer", "#1D120E", "Cerulean"), ("g-soil", "dark", BONE, "Soil"), ("g-bone", "bone", "#1D120E", "Bone")]
grounds = "".join(
    f'<figure><div class="tile {cls}" style="aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px"><div class="grain"></div>'
    f'{mark(110, p)}<span style="font-family:var(--head);font-weight:800;font-size:22px;color:{c};position:relative;z-index:2">The Broad</span></div>'
    f'<figcaption><b>{n}</b></figcaption></figure>' for cls, p, c, n in GROUNDS)

# grounds: flat, patterns, textures
flats = "".join(f'<figure><div class="tile {c}" style="aspect-ratio:4/3"><div class="grain"></div></div><figcaption><b>{n}</b><span>{u}</span></figcaption></figure>'
                for c, n, u in [("g-bone", "Bone", "Pages, cards"), ("g-harm", "Harmattan", "Covers, merch"), ("g-lat", "Laterite", "Deep fields"),
                                ("g-haze", "Haze", "Soft fills"), ("g-sce", "Sceptre", "Toll Gate, quotes"), ("g-cer", "Cerulean", "Fictional Ideas, Studio")])
tabs = "".join(f'<button aria-pressed="{"true" if i == 0 else "false"}" data-way="{w}">{n}</button>' for i, (w, n) in enumerate(WAYS))
patterns = "".join(f'<figure><div class="pt" data-motif="{m}" style="background-image:url({A}patterns/{m}-{WAYS[0][0]}.svg)"></div><figcaption><b>{m.replace("tollgate", "toll gate").title()}</b><span>Motif by Juwon</span></figcaption></figure>' for m in MOTIFS)
textures = "".join(f'<figure><div class="tile tx-{k}" style="aspect-ratio:4/3"></div><figcaption><b>{n}</b><span>{u}</span></figcaption></figure>'
                   for k, n, u in [("concrete", "Concrete", "The primary B"), ("foil", "Foil", "Hero covers"), ("crumpled", "Crumpled Sceptre", "Essay covers"),
                                   ("earth", "Red earth", "Salt specials"), ("news", "Newsprint", "The Weekly"), ("brick-brown", "Brick", "Merch, profiles")])

cols = "".join(f'<div class="col">{icon(k, "linen", 50)}<h4>{n}</h4><p style="margin:0 0 8px;font-size:12px;opacity:.85">{c}</p><p style="margin:0;font-size:13px">{d}</p></div>' for k, n, c, d in COLS)

ear_demo = "".join(
    f'<div class="eared {cls}" style="--e:44px;aspect-ratio:4/5;padding:26px;display:flex;flex-direction:column;justify-content:space-between;position:relative"><span class="ear"></span><div class="grain"></div>'
    f'<span class="ctag" style="font-size:13px;align-self:flex-start;position:relative;z-index:2">{lab}<i></i></span>'
    f'<p class="hl" style="font-size:38px;margin:0;color:{fg};position:relative;z-index:2">{t}</p></div>'
    for cls, lab, t, fg in [("g-harm", "Toll Gate · 04", "The price of a passport", "#1D120E"), ("g-cer", "Fictional Ideas · 02", "A calabash studio for export", "#1D120E"),
                            ("g-sce", "The Rant · 07", "Nobody is coming. Build.", BONE)])

GRADES = "".join(fig(f"{A}imagery/graded/pexels-29922683-{g}.jpg", n, u, "4/5", True) for g, n, u in
                 [("harmattan", "Harmattan duotone", "Thumbnails, covers, Toll Gate"), ("haze", "Haze", "Salt portraits, essays"),
                  ("cerulean", "Cerulean", "Fictional Ideas, Studio"), ("concrete", "Concrete", "Grainy black and white, The Weekly")])
GAL = [("pexels-37405043", "harmattan", "The broad view", "16/9"), ("pexels-10476512", "haze", "Salt portrait", "4/5"), ("pexels-36602313", "cerulean", "Lagoon at dusk", "4/5"),
       ("pexels-36743658", "harmattan", "The toll bridge", "4/5"), ("pexels-38784178", "haze", "Market, Lagos", "4/5"), ("pexels-5409303", "cerulean", "Danfo terminal", "4/5"),
       ("pexels-39332490", "haze", "Hands at work", "4/5"), ("pexels-40785826", "concrete", "Leather, Katsina", "4/5"), ("pexels-36859767", "harmattan", "Elder, in her own words", "4/5"),
       ("pexels-29292086", "concrete", "Portrait", "4/5"), ("pexels-36037285", "harmattan", "Street, golden hour", "4/5"), ("pexels-37567064", "cerulean", "Yellow danfo", "4/5"),
       ("pexels-11572516", "haze", "Man in a white cap", "4/5"), ("pexels-39097156", "harmattan", "Market vendor", "4/5"), ("pexels-29922683", "concrete", "Lekki link bridge", "4/5")]
gallery = "".join(fig(f"{A}imagery/graded/{i}-{g}.jpg", t, g.title() + " grade", "4/5", True, "center 30%") for i, g, t, r in GAL)

thumbs = "".join(fig(f"{A}video/thumbnails/thumb-{c}.jpg", n, "1280×720", "16/9") for c, n, _, _ in COLS)
stories = "".join(f'<div style="width:240px">{fig(f"{A}social/stories/{s}.jpg", n, "1080×1920", "9/16")}</div>' for s, n in
                  [("story-tollgate", "Episode"), ("story-quote", "Quote"), ("story-weekly", "The Weekly")])
stories += f'<div style="width:240px">{fig(f"{A}social/phone-story.jpg", "On a phone", "", "9/16")}</div>'
carousel = "".join(f'<div style="width:280px">{fig(f"{A}social/carousel/carousel-{i}.jpg", f"Slide {i}", "1080×1350", "4/5")}</div>' for i in range(1, 6))
profiles = "".join(f'<figure><div class="tile" style="border-radius:50%;aspect-ratio:1"><img src="{A}profile/{f}.png" alt="{n}" loading="lazy"></div><figcaption><b>{n}</b></figcaption></figure>' for f, n in
                   [("The-Broad-B-01-PRIMARY-black-on-concrete", "Primary"), ("The-Broad-B-02-glass-on-foil", "Foil"), ("The-Broad-B-04-glass-on-dusty-sceptre", "Dusty Sceptre"),
                    ("The-Broad-B-05-glass-on-brown-brick", "Brown brick"), ("The-Broad-B-09-black-on-cerulean", "Cerulean")])
merch = "".join(fig(f"{A}merch/{f}.jpg", n, u, "4/5", True) for f, n, u in [
    ("hoodies-back", "Hoodies, back", "Dusk panel and the B"), ("tee-black", "Tee, black", "Bone B, Harmattan slot"),
    ("tote-black", "Tote, black", "A broad view."), ("tee-white-slogan", "Tee, white", "The tagline"),
    ("tote-natural", "Tote, natural", "The five columns as a masthead"), ("press-badge", "Press badge", "Harmattan")])

V = lambda f: f'{A}video/{f}'
html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Broad · Brandbook</title>
<meta name="claude:search" content="A brand book for a pan-African commentary publication. It shows the logo, folded B mark, colours, type, patterns and photography grades, then thumbnails, social posts, video frames, merch and street posters in use. Bone pages with orange, red-earth and blue fields and bold type, like a printed identity manual or style guide.">
<link rel="icon" href="assets/logo/B-Mark/Flat/The-Broad-B-flat-black.svg">
<link rel="stylesheet" href="css/brand.css"><link rel="stylesheet" href="css/site.css">
</head><body>
<nav class="top"><div class="wrap"><a class="brand" href="#top">{mark(30, "bone")}The Broad</a>
<button type="button" class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="nav-links">Menu</button>
<div class="links" id="nav-links">
<a href="#idea">Idea</a><a href="#logo">Logo</a><a href="#colour">Colour</a><a href="#type">Type</a><a href="#grounds">Grounds</a><a href="#fold">Fold</a>
<a href="#columns">Columns</a><a href="#imagery">Imagery</a><a href="#video">Video</a><a href="#social">Social</a><a href="#merch">Merch</a><a href="#street">Street</a><a href="#reading">Reading</a><a href="#files">Files</a></div></div></nav>

<header id="top" class="tx-foil" style="position:relative"><div class="grain"></div><div class="wrap hero glass">
<div class="top"><span class="label lc">the broad media · brand identity</span><span class="label lc">lagos · 2026</span><span class="m-only top-b">{mark(54)}</span></div>
<div class="mid">{wordmark(560, "#F3E5C2", "glass")}<span class="rule"></span><span class="tag" style="font-size:clamp(26px,3vw,42px);line-height:1.25">new media for<br>the first continent</span></div>
<div class="foot"><span class="label lc range" style="color:var(--linen)">culture · society · geopolitics · ideas · markets</span><span class="d-only">{mark(110)}</span></div></div></header>

<section id="idea"><div class="wrap">{head("02", "The idea", "The length and breadth of a " + loopword("continent", "#C2380F", after="."),
 "The Broad is a pan-African commentary network on culture, society, geopolitics, ideas and markets. Its name means the full range: every issue, every country, every reader. Three commitments run through it: truth, objectivity and empathy.")}
<div class="grid g3">
<div class="col"><h4>The loop.</h4><p style="margin:0">The wordmark is the name, circled once by an editor's pen. In headlines the same loop circles one key word, and nothing else.</p></div>
<div class="col"><h4>The folded B.</h4><p style="margin:0">Drawn by Juwon: one strip of newsprint folded four times into a letter, with the lower slot lit. Its dog-eared corners fold every card in the system.</p></div>
<div class="col"><h4>The fields.</h4><p style="margin:0">Flat colour with fine grain: Harmattan, Laterite, Haze, Sceptre, Cerulean and Soil on Bone. Textures are kept for moments: covers, the B, posters, merch.</p></div></div>
</div></section>

<section id="logo"><div class="wrap">{head("04", "Logo", "Two marks, one loop.", "The wordmark is Raleway Bold inside the pen loop. The folded B sits in the same loop for avatars, favicons and watermarks. Primary B: black, grey folds, linen slot, on concrete.")}
<div class="grid g2">
<figure><div class="tile g-dusk center" style="aspect-ratio:16/10"><div class="grain"></div>{wordmark(440, BONE, "glass")}</div><figcaption><b>Wordmark</b><span>Glass over colour and photography; flat on paper</span></figcaption></figure>
<figure><div class="tile tx-concrete center" style="aspect-ratio:16/10">{mark(280, "concrete")}</div><figcaption><b>The folded B · primary</b><span>Black on concrete</span></figcaption></figure></div>
<h3>On every ground</h3><div class="grid g6">{grounds}</div>
<h3>Rules</h3><ul class="rules"><li>Loop the logo and one key word per headline. Nothing else is circled.</li><li>Glass only over colour or photography; flat on Bone, white and print.</li><li>Clear space: the height of the B on every side. Minimum: wordmark 120 px wide, B 32 px.</li><li>Never stretch, rotate, recolour outside these builds, add shadows, fill the loop or redraw the B.</li></ul>
</div></section>

<section id="colour" class="haze"><div class="wrap">{head("07", "Colour", "Harmattan, red earth and dust light.", "Bone carries the pages. Harmattan is the hero; Laterite and Sceptre give depth; Haze softens; Cerulean is the one cool accent, saved for the slot, links and the number that matters. Java is ink, not a page.")}
<div class="grid g6">{sw}</div><div class="spread">{spread}</div><p style="font-size:12px;margin:8px 0 0">Across a typical spread: Bone 30, Harmattan 18, Laterite 10, Haze 10, Sceptre 8, Soil 8, Cerulean 6, Java 6, the rest 4.</p>
<h3>Three gradients, each with a job</h3><div class="grid g3">{grads}</div></div></section>

<section id="type"><div class="wrap">{head("08", "Type", "One family, from headline to last line.", "One family does every job: 800 for headlines, set tight; 700 for the logo; 600 in spaced capitals for labels; 500 for taglines and long reads, with level numbers.")}
<div class="spec"><span>Headlines · Raleway 800</span><span class="hl" style="font-size:clamp(40px,6vw,84px)">The price of a {loopword("passport", "#C2380F")}</span></div>
<div class="spec"><span>Taglines · Raleway 500</span><span class="tag" style="font-size:30px">new media for the first continent</span></div>
<div class="spec"><span>Reading · Raleway 500</span><span style="font-family:var(--body);font-weight:500;font-size:18.5px;line-height:1.72;max-width:64ch">Every morning, millions of people cross Lagos in yellow buses that no ministry planned and no app can fully map. Long reads and newsletters are set in Raleway 500 at 18 to 19 px, on a 64-character line, with level (lining) numbers: 2026, 74%, ₦1,500.</span></div>
<div class="spec"><span>Labels · Raleway 600 capitals</span><span class="label" style="font-size:14px">Toll Gate · Episode 04 · 12 min read</span></div>
</div></section>

<section id="grounds"><div class="wrap">{head("09", "Grounds", "Flat first. Patterns cut from the fold.", "Most surfaces are a flat field with fine grain. Juwon's eight motifs, cut from the strip that makes the B, are the second ground, in our colourways. Textures come out for moments.")}
<h3>Flat fields</h3><div class="grid g6">{flats}</div>
<h3>Patterns · choose a colourway</h3><div class="pt-tabs" role="group" aria-label="Pattern colourway">{tabs}</div><div class="grid g4">{patterns}</div>
<h3>Textures, for moments</h3><div class="grid g6">{textures}</div></div></section>

<section id="fold"><div class="wrap">{head("10", "The fold", "Every card folds its corner.", "Taken from the B: the top-right corner of every card, thumbnail, cover and story folds back to show the reverse, red earth into haze. It marks The Broad at a glance, even with the logo out of frame.")}
<div class="grid g3">{ear_demo}</div></div></section>

<section id="columns" class="lat"><div class="wrap">{head("11", "Columns", "Five columns, five marks.", "Rock-art pictograms for four columns; a line mark for The Rant. Each column keeps its tag, its motif and its grade.")}
<div class="cols">{cols}</div></div></section>

<section id="imagery"><div class="wrap">{head("12", "Imagery", "Grainy, warm and graded.", "Every photograph goes through one of four grades with film grain. Portraits at eye level, places shot whole, hands at work. Never stock handshakes, never poverty as spectacle.")}
<div class="grid g4">{GRADES}</div><h3>Brand imagery</h3><div class="grid g5">{gallery}</div>
<p style="font-size:12px;margin-top:16px">Photographs from Pexels, chosen by Juwon; credits in assets/imagery/CREDITS.md. Grade new ones with scripts/grade.py.</p></div></section>

<section id="video" class="night"><div class="wrap">{head("13", "Video", "Recognisable before the title is read.", "Every thumbnail uses the same parts in the same places: column tag top left, motif strip down the left edge, headline low, the B bottom right, the folded corner.")}
<div class="grid g3">{thumbs}{fig(f"{A}video/title-card.jpg", "Title card", "Dusk, sting then title", "16/9")}</div>
<div class="grid g3" style="margin-top:20px">{fig(f"{A}video/lower-third.jpg", "Lower third", "Name, role, place", "16/9")}{fig(f"{A}video/end-card.jpg", "End card", "Two slots and subscribe", "16/9")}
<figure><div class="tile" style="aspect-ratio:16/9"><video src="{V("The-Broad-folded-B-intro-16x9.mp4")}" autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover"></video></div><figcaption><b>Mark sting</b><span>The B folds, the slot lights, the loop closes</span></figcaption></figure></div>
</div></section>

<section id="social"><div class="wrap">{head("14", "Social", "Stories, carousels, maps and clips.", "One post per idea. The carousel carries one essay in five slides: cover, argument, number, quote, end. Maps are tile maps, one square per country. Clips are 4:5 with captions burned in.")}
<h3>Stories</h3><div class="rail">{stories}</div>
<h3>Carousel: one essay in five slides</h3><div class="rail">{carousel}</div>
<div class="grid g2" style="margin-top:36px">{fig(f"{A}social/map-card.jpg", "Map card", "One square per country", "4/5")}{fig(f"{A}social/clip-frame.jpg", "Video clip frame", "4:5, captions burned in", "4/5")}</div>
<h3>Profiles and covers</h3><div class="grid g5">{profiles}</div>
<div class="grid g2" style="margin-top:20px">{fig(f"{A}social/The-Broad-X-header.jpg", "X header", "1500×500", "3/1")}{fig(f"{A}social/The-Broad-Facebook-cover-dusty-sceptre.jpg", "Facebook cover", "1640×624", "1640/624")}</div>
</div></section>

<section id="merch" class="haze"><div class="wrap">{head("15", "Merch", "Things a reader would carry.", "Harmattan, ink and bone, one Cerulean or Harmattan slot. A framed scene or a big B, never a small chest logo on its own.")}
<div class="grid g3">{merch}</div></div></section>

<section id="street" class="soil"><div class="wrap">{head("16", "Street", "Out where the readers are.", "Read from across a road: one field, one heavy headline, the B at the foot. Posters sit on Harmattan or on a graded photograph.")}
{fig(f"{A}street/wall-poster.jpg", "Poster board", "Four-sheet, dusk", "3/2")}
<div class="grid g2" style="margin-top:20px">{fig(f"{A}street/bus-shelter.jpg", "Bus shelter", "Six-sheet, Harmattan", "4/5", pos="center")}{fig(f"{A}street/lightbox.jpg", "Street lightbox", "Salt episode", "4/5", pos="center")}</div></div></section>

<section id="reading"><div class="wrap">{head("17", "Reading", "A page made for long reads.", "Raleway 500 at 18.5 px on a 1.72 line, 64 characters a line. One loop in the headline, the column chip above it, the folded corner on the lead image. Bone for day, night for night.")}
<div class="grid g2">
<figure><a href="reading-light.html" class="tile" style="display:block;aspect-ratio:4/3"><img src="{A}site/reading-light.png" alt="Light reading page" style="width:100%;height:100%;object-fit:cover;object-position:top"></a><figcaption><b>Bone</b><span><a href="reading-light.html">Open the page</a></span></figcaption></figure>
<figure><a href="reading-dark.html" class="tile" style="display:block;aspect-ratio:4/3"><img src="{A}site/reading-dark.png" alt="Night reading page" style="width:100%;height:100%;object-fit:cover;object-position:top"></a><figcaption><b>Night</b><span><a href="reading-dark.html">Open the page</a></span></figcaption></figure></div></div></section>

<section id="files" class="dark"><div class="wrap">{head("18", "Files", "Everything, in one place.", "The repo holds every file and the scripts that make them. Change a template's words and render again.")}
<div class="dl">
<a href="assets/logo/"><b>Logo pack</b>Wordmark, folded B, avatars, lockups.</a>
<a href="docs/The-Broad-Brand-Guidelines.pdf"><b>Guidelines PDF</b>The first edition.</a>
<a href="assets/tokens.json"><b>Tokens</b>Colour, type and rules as data.</a>
<a href="assets/patterns/"><b>Patterns</b>8 motifs, 6 colourways, overlays.</a>
<a href="assets/imagery/"><b>Imagery</b>15 photographs, four grades.</a>
<a href="templates/"><b>Templates</b>Every artwork as editable HTML.</a></div></div></section>

<footer class="site"><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap">
<span>The Broad Media · The Broad · The Broad Studio</span><span>Folded B and patterns by Juwon. Photographs from Pexels.</span></div></footer>
<script>
{{const mb=document.getElementById('menu-btn'),nl=document.getElementById('nav-links');
mb.addEventListener('click',()=>{{const o=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';nl.classList.toggle('open',o);}});
nl.addEventListener('click',e=>{{if(e.target.closest('a')){{mb.setAttribute('aria-expanded','false');mb.textContent='Menu';nl.classList.remove('open');}}}});}}
{{const bs=document.querySelectorAll('.pt-tabs button');
bs.forEach(b=>b.addEventListener('click',()=>{{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('.pt[data-motif]').forEach(p=>p.style.backgroundImage=`url(assets/patterns/${{p.dataset.motif}}-${{b.dataset.way}}.svg)`);}}));}}
</script>
<div id="editbar" class="editbar" data-editor-ui>
<button type="button" id="ed-toggle" aria-pressed="false">Edit text</button>
<button type="button" id="ed-copy" hidden>Copy page HTML</button>
<button type="button" id="ed-save" hidden>Download index.html</button>
<span id="ed-msg" role="status"></span></div>
<script>
{{const sel='h1,h2,h3,h4,p,li,figcaption b,figcaption span,.spec>span,.sw,.dl a,.label,.tag,.ctag';
const bar=document.getElementById('editbar'),tg=document.getElementById('ed-toggle'),cp=document.getElementById('ed-copy'),sv=document.getElementById('ed-save'),msg=document.getElementById('ed-msg');
let on=false;
function setEdit(v){{on=v;tg.setAttribute('aria-pressed',v);tg.textContent=v?'Done editing':'Edit text';cp.hidden=!v;sv.hidden=!v;
  document.querySelectorAll(sel).forEach(el=>{{if(el.closest('[data-editor-ui]'))return;if(v)el.setAttribute('contenteditable','true');else el.removeAttribute('contenteditable');}});
  document.body.classList.toggle('editing',v);msg.textContent=v?'Click any text to change it.':'';}}
function pageHTML(){{const d=document.documentElement.cloneNode(true);
  d.querySelectorAll('[contenteditable]').forEach(e=>e.removeAttribute('contenteditable'));
  d.querySelector('body').classList.remove('editing');
  const b=d.querySelector('#editbar');b.querySelector('#ed-msg').textContent='';b.querySelector('#ed-toggle').textContent='Edit text';b.querySelector('#ed-toggle').setAttribute('aria-pressed','false');
  b.querySelectorAll('#ed-copy,#ed-save').forEach(x=>x.hidden=true);
  return '<!doctype html>'+String.fromCharCode(10)+d.outerHTML;}}
tg.addEventListener('click',()=>setEdit(!on));
cp.addEventListener('click',async()=>{{try{{await navigator.clipboard.writeText(pageHTML());msg.textContent='Copied. Paste it over index.html.';}}catch(e){{msg.textContent='Copy was blocked here: use Download, or open the page from the repo.';}}}});
sv.addEventListener('click',async()=>{{const html=pageHTML();
  if(window.claude&&typeof window.claude.use==='function'){{let dl=null;try{{dl=await window.claude.use('downloads');}}catch(e){{}}
    if(dl){{try{{await dl.save({{filename:'index.html',data:html}});msg.textContent='Saved. Replace index.html in the repo with it.';}}catch(e){{msg.textContent='Not saved. Try again, or use Copy.';}}return;}}}}
  try{{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{{type:'text/html'}}));a.download='index.html';document.body.appendChild(a);a.click();a.remove();msg.textContent='Saved. Replace index.html in the repo with it.';}}catch(e){{msg.textContent='Download was blocked here: use Copy.';}}}});}}
</script>
</body></html>"""
# lay the source out so it can be read and edited by hand
html = re.sub(r'(?<!^)(<(?:section|header|nav|footer|figure|h2|h3|ul|div class="(?:grid|spec|col|head|folio|dl|rail|cols|wrap)[^"]*"))', r'\n\1', html)
html = re.sub(r'(</(?:section|header|figure|ul)>)', r'\1\n', html)
open(os.path.join(ROOT, "index.html"), "w").write(html)
print("wrote index.html", len(html))

# ---------------------------------------------------------------- Reading pages
def reading(theme):
    dark = theme == "dark"
    other = "light" if dark else "dark"
    wm = wordmark(170, "#F7F1EA" if dark else "#1D120E", "glass" if dark else "flat")
    ink = "linen" if dark else "java"
    loopc = "#A4BCD4" if dark else "#C2380F"
    end = mark(70) if dark else mark(70, "bone")
    page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The price of a passport · The Broad</title>
<meta name="claude:search" content="A sample long-read article page for a publication, showing headline, standfirst, photo and body text styles. Comes in light and dark themes. Like a newspaper or magazine article template.">
<link rel="stylesheet" href="css/brand.css"><link rel="stylesheet" href="css/reading.css">
</head><body class="{theme}">
<header class="mast"><div class="in"><a href="index.html" aria-label="The Broad home">{wm}</a>
<nav><a href="#">Culture</a><a href="#">Society</a><a href="#">Geopolitics</a><a href="#">Ideas</a><a href="#">Markets</a></nav>
<a class="theme" href="reading-{other}.html">{other} page</a></div></header>
<article>
<span class="ctag" style="font-size:13px">Toll Gate · Essay<i></i></span>
<h1>The price of a {loopword("passport", loopc)}</h1>
<p class="stand">Sample article for the reading template. Keep the shape: one standfirst, two sentences at most, in Raleway 500.</p>
<div class="byline"><span>By Author Name</span><span>Date</span><span>12 min read</span></div>
<figure class="hero-img"><img src="assets/imagery/graded/pexels-36743658-{"cerulean" if dark else "harmattan"}.jpg" alt="A walker on a bridge over the Lagos lagoon"><span class="ear"></span></figure>
<p class="cap">A bridge over the Lagos lagoon. Photograph: FERA, Pexels.</p>
<div class="body">
<p class="drop">This page shows how a long read looks in The Broad. The body is Raleway 500 at eighteen and a half pixels, the same family as the headline, on a line of about sixty-four characters, with generous space between lines. The first letter drops in Raleway and takes the accent colour.</p>
<p>Paragraphs are short and separated by space, not indents. Links are underlined and keep the text colour. Numbers are written the way a reader would say them, and every figure has a source.</p>
<h2>Subheads are short and bold</h2>
<p>Subheads are Raleway 800, a size down from the headline. Use one every four to six paragraphs on long pieces.</p>
<blockquote>Pull quotes use Raleway 800 and the accent rule, never the loop.</blockquote>
<p>The loop appears once on the page: around one key word in the headline. Images fold their top-right corner, like every card in the system. The essay ends with the B, so readers know the piece is over.</p>
<div class="end">{end}</div></div></article>
<footer><div class="in"><span>The Broad · new media for the first continent</span><span>Truth · Objectivity · Empathy</span></div></footer>
</body></html>"""
    page = page.replace("url(../assets/", "url(assets/")
    open(os.path.join(ROOT, f"reading-{theme}.html"), "w").write(page)


reading("light")
reading("dark")
print("wrote reading pages")
