"""Writes the three website pages (web/home.html, web/essay.html, web/studio.html) from shared parts.
All names, figures, dates and the sponsor are samples, marked as such on the pages."""
import os

ROOT = os.path.join(os.path.dirname(__file__), "..")
A = "../assets/"
LOOP = "M78 58 C118 22 232 24 258 70 C284 116 214 156 150 158 C84 160 34 132 44 94 C52 62 104 44 168 42"


def loop(word, col="#C2380F", w=2.6):
    return (f'<span style="white-space:nowrap"><span class="lw">{word}<svg viewBox="0 0 300 180" preserveAspectRatio="none" aria-hidden="true">'
            f'<path d="{LOOP}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" vector-effect="non-scaling-stroke" style="stroke-width:{w*1.4}px"/></svg></span></span>')


def wordmark(col="#1D120E", w=150, studio=False):
    s = (f'<svg viewBox="0 0 300 180" width="{w}" height="{w*0.6:.0f}" role="img" aria-label="The Broad{" Studio" if studio else ""}">'
         f'<path d="{LOOP}" fill="none" stroke="{col}" stroke-width="1.8" stroke-linecap="round"/>'
         f'<text x="150" y="109" text-anchor="middle" font-family="Raleway" font-weight="700" font-size="36" letter-spacing="-0.6" fill="{col}">The Broad</text></svg>')
    if studio:
        s = f'<span style="display:inline-flex;align-items:center;gap:12px">{s}<span style="width:1.5px;height:34px;background:{col};opacity:.6"></span><span style="font:600 22px Raleway;color:{col};letter-spacing:-.01em">studio</span></span>'
    return s


def bmark(size=56, ink="#1D120E", bar="#EF6A24", gid="fb"):
    return (f'<svg viewBox="0 0 94 100" width="{size}" height="{size*100/94:.0f}" aria-hidden="true"><defs><linearGradient id="{gid}" x1="1" y1="0" x2="0" y2="1">'
            '<stop offset="0" stop-color="#F2EFEA"/><stop offset=".55" stop-color="#B9B4AE"/><stop offset="1" stop-color="#76716B"/></linearGradient></defs>'
            f'<path d="M14 14H60L72 26V40L62 50H68L80 62V74L68 86H14Z M32 28H58V36H32Z M32 64H66V72H32Z" fill-rule="evenodd" fill="{ink}" stroke="{ink}" stroke-width="1.6" stroke-linejoin="round"/>'
            f'<path d="M60 14L72 26H60Z M72 40L62 50V40Z M68 50L80 62H68Z M80 74L68 86V74Z" fill="url(#{gid})"/><path d="M32 64H66V72H32Z" fill="{bar}"/></svg>')


def ctag(name, n=None):
    return f'<span class="ctag">{name}{" · " + str(n).zfill(2) if n else ""}<i></i></span>'


def img(src, alt, ar="16/10", e=40, tag="", extra="", para=False):
    cls = "para" if para else ""
    if not e:  # video thumbnails carry their own fold
        return f'<div class="img" style="aspect-ratio:{ar}">{tag}<img src="{A}{src}" alt="{alt}" loading="lazy">{extra}</div>'
    return (f'<div class="img eared unfold" style="--e:{e}px;aspect-ratio:{ar}"><span class="ear"></span>{tag}'
            f'<img class="{cls}" src="{A}{src}" alt="{alt}" loading="lazy">{extra}</div>')


def head(title, desc, body_cls="", on=""):
    nav = [(n, SLUG[n]) for n in SLUG] + [("Watch", "home.html#watch"), ("Studio", "studio.html")]
    links = "".join(f'<a href="{h}"{" class=on" if n == on else ""}>{n}</a>' for n, h in nav)
    studio = body_cls == "studio"
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<link rel="stylesheet" href="../css/brand.css"><link rel="stylesheet" href="web.css"></head>
<body class="{body_cls}">
<header class="top"><div class="in"><a href="{"studio.html" if studio else "home.html"}" aria-label="Home">{wordmark(w=132, studio=studio)}</a>
<nav aria-label="Sections">{links}</nav>
<div style="display:flex;gap:10px;align-items:center"><a class="btn {"dark" if studio else ""}" href="{"#contact" if studio else "home.html#weekly"}">{"Start a project" if studio else "Get the Weekly"}</a><button class="btn ghost menu" aria-label="Open menu" aria-expanded="false" aria-controls="mnav">Menu</button></div></div></header>
<div id="mnav" class="mnav g-harm" hidden><div class="grain"></div><div class="pat" style="background-image:url({A}patterns/weave-overlay-black.svg);opacity:.08"></div>
<div class="mnav-in"><button class="btn dark mclose" aria-label="Close menu">Close</button>
<nav aria-label="Menu">{"".join(f'<a href="{SLUG[n]}" style="--i:{i}"><img src="{A}icons/{c}-java.svg" alt=""><span>{n}</span></a>' for i,(n,c,*_) in enumerate(COLS))}
<a href="home.html#watch" style="--i:5"><span>Watch</span></a><a href="studio.html" style="--i:6"><span>The Broad Studio</span></a></nav>
<a class="btn dark" href="home.html#weekly">Get the Weekly</a></div></div>
<main>"""


def foot(note):
    socials = [("YouTube", "▶"), ("X", "𝕏"), ("Instagram", "◎"), ("Substack", "✉"), ("WhatsApp", "✆")]
    return f"""</main>
<div class="patband" style="background-image:url({A}patterns/rule-yellow-on-java.svg)" aria-hidden="true"></div>
<footer class="foot"><div class="glow g1" aria-hidden="true"></div><div class="glow g2" aria-hidden="true"></div><div class="grain"></div>
<div class="pat" style="background-image:url({A}patterns/weave-overlay-white.svg);opacity:.018"></div>
<div class="in rel" style="z-index:2">
<div class="f-top rv"><div><span class="k" style="color:var(--haze)">The Broad Weekly · every Monday</span>
<p class="hl f-ask">The week, in full view. <span style="color:var(--haze)">In your inbox.</span></p></div>
<form class="field f-field" onsubmit="event.preventDefault();this.querySelector('button').textContent='You\\'re in ✓'"><input type="email" placeholder="you@example.com" aria-label="Email"><button class="btn">Subscribe</button></form></div>
<div class="f-cols">{"".join(f'<a class="f-chip" href="{SLUG[n]}" style="--i:{i}"><span class="f-ico {g}"><img src="{A}icons/{c}-{v}.svg" alt=""></span><b>{n}</b></a>' for i,(n,c,g,v,_) in enumerate(COLS))}</div>
<div class="cols4">
<div>{wordmark("#F7F1EA", 190)}<p style="max-width:34ch;font-size:15px;line-height:1.5;margin:10px 0 18px;color:var(--linen)">Independent new media for the first continent and its inhabitants.</p>
<div class="f-social">{"".join(f'<a href="#" aria-label="{n}"><span>{g}</span><i>{n}</i></a>' for n,g in socials)}</div></div>
<div><h4>Columns</h4><ul>{"".join(f'<li><a href="{SLUG[n]}">{n}</a></li>' for n in SLUG)}</ul></div>
<div><h4>Watch & read</h4><ul><li><a href="home.html#watch">Episodes</a></li><li><a href="essay.html">Essays</a></li><li><a href="the-weekly.html">The Weekly</a></li><li><a href="#">Podcast</a></li></ul></div>
<div><h4>The Broad</h4><ul><li><a href="#">About</a></li><li><a href="studio.html">The Broad Studio</a></li><li><a href="#">Advertise</a></li><li><a href="#">Contact</a></li></ul>
<p class="f-clock"><span class="live"></span>Lagos <b id="lagos">--:--</b> WAT</p></div></div>
<div class="bigmark-wrap"><div class="bigmark" aria-hidden="true">The Broad</div>
<svg class="bigloop" viewBox="0 0 300 180" preserveAspectRatio="none" aria-hidden="true"><path d="{LOOP}" pathLength="1" fill="none" stroke="#F4B48A" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></div>
<div class="base"><span>Truth · Objectivity · Empathy</span><span>{note}</span><a class="totop" href="#" onclick="scrollTo({{top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}});return false">Back to top ↑</a></div></div></footer>
<script src="motion.js"></script></body></html>"""


COLS = [("Toll Gate", "toll", "g-sce", "linen", "Who pays at the border, and who sets the price."),
        ("Salt", "salt", "g-haze", "java", "The people's economy: trade, work, the street."),
        ("Fictional Ideas", "ideas", "g-cer", "java", "What the continent could build next."),
        ("The Weekly", "weekly", "g-noon", "java", "Every Monday: the week in full view."),
        ("The Rant", "rant", "g-ember", "linen", "Every two weeks: one argument, no hedging.")]
SLUG = {"Toll Gate": "toll-gate.html", "Salt": "salt.html", "Fictional Ideas": "fictional-ideas.html", "The Weekly": "the-weekly.html", "The Rant": "the-rant.html"}
PAT = {"toll": "tollgate", "salt": "salt", "ideas": "ideas", "weekly": "weekly", "rant": "rant"}


def colcards():
    return "".join(f'<a class="colcard eared rv d{i%4} {g}" style="--e:34px" href="{SLUG[n]}"><span class="ear"></span><div class="grain"></div><div class="pat" style="background-image:url({A}patterns/{PAT[s]}-overlay-{"white" if v=="linen" else "black"}.svg);opacity:.12"></div>'
                   f'<img class="ico" src="{A}icons/{s}-{v}.svg" alt=""><div><b>{n}</b><span>{d}</span></div></a>' for i, (n, s, g, v, d) in enumerate(COLS))


def signup(anchor=True):
    return f"""<section {'id="weekly"' if anchor else ''} class="in" style="padding-bottom:clamp(56px,8vw,110px)"><div class="signup eared g-noon drift rv" style="--e:64px"><span class="ear"></span><div class="grain"></div>
<div class="rel" style="z-index:2"><span class="k" style="color:var(--laterite)">The Broad Weekly · every Monday</span><h2 class="hl" style="margin-top:16px">The week, in {loop("full", "#C2380F")} view.</h2></div>
<div class="rel" style="z-index:2"><p class="lede">Five columns, one email. What moved on the continent this week, and why it matters to you.</p>
<form class="field" style="margin-top:24px" onsubmit="event.preventDefault();this.querySelector('button').textContent='You\\'re in'"><input type="email" placeholder="you@example.com" aria-label="Email"><button class="btn dark">Subscribe</button></form>
<p class="small muted">Free. One email a week. Leave any time.</p></div></div></section>"""


def sponsor(where):
    return f"""<div class="sponsor rv"><span class="slab">Sponsored</span><p><b>Partner name</b> supports {where}. Sponsors never see or shape our reporting.</p><span class="logo">Partner logo</span></div>"""


# ------------------------------------------------------------------ Home
home = head("The Broad · new media for the first continent", "The Broad home page design: lead story, columns, video, essays, sponsor slot and the Weekly.", on="") + f"""
<section class="hero-full"><img class="para" src="{A}imagery/graded/pexels-36743658-harmattan.jpg" alt="A walker on a bridge over the Lagos lagoon"><div class="shade"></div><div class="grain"></div>
<div class="in hero-copy"><a href="essay.html" class="rv">{ctag("Toll Gate", 4)}<h1 class="hl">The price of a {loop("passport", "#F4B48A")}</h1>
<p class="lede">Who sets the cost of a visa, and who pays it at the border. A Toll Gate investigation.</p><span class="btn" style="margin-top:26px;background:var(--bone)">Read the essay · 12 min</span></a>
<div class="hero-b rv d2" aria-hidden="true">{bmark(150, "#F7F1EA", "#EF6A24", "fbh")}</div></div>
<span class="scroll-cue" aria-hidden="true">Scroll</span></section>
<div class="ticker" aria-hidden="true"><div>{"".join(f"<span>{n}</span>" for n,*_ in COLS*2)}{"".join(f"<span>{n}</span>" for n,*_ in COLS*2)}</div></div>
<section class="in latest-row sec" style="padding-top:56px"><div class="sec-h rv"><h2>Latest</h2><a href="essay.html">Everything</a></div><div class="g4">
{"".join(f'<a class="card rv d{i+1}" href="{h}">{img(s, x, "4/5", 34, ctag(t))}<h3 style="font-size:20px">{x}</h3></a>' for i,(t,s,x,h) in enumerate([
 ("Salt","imagery/graded/pexels-11572516-haze.jpg","The quiet builders of Aba's shoe trade","salt.html"),
 ("The Weekly","imagery/graded/pexels-36859767-harmattan.jpg","A city that runs on the danfo","the-weekly.html"),
 ("Fictional Ideas","imagery/graded/pexels-29922683-cerulean.jpg","What Lagos would build with an extra hour","fictional-ideas.html"),
 ("The Rant","imagery/graded/pexels-37405043-harmattan.jpg","Stop waiting for the permit","the-rant.html")]))}
</div></section>

<section class="in" style="padding-bottom:clamp(56px,8vw,110px)"><div class="sec-h rv"><h2>Five columns</h2><a href="toll-gate.html">Start with Toll Gate</a></div><div class="g5">{colcards()}</div></section>

<section id="watch" class="watch g-night rel sec"><div class="grain"></div><div class="in rel" style="z-index:2"><div class="sec-h rv"><h2>Watch</h2><a href="#">All episodes on YouTube</a></div>
<div class="feat"><a class="card vid rv" href="#">{img("video/thumbnails/thumb-toll.jpg", "Toll Gate episode thumbnail", "16/9", 0, "", '<span class="play"></span><span class="dur">24:18</span>')}<div class="meta"><span>Toll Gate · Episode 4</span><span>New</span></div><h3 style="font-size:30px">Who pays at the border?</h3></a>
<div class="list">{"".join(f'<a class="card vid rv d{i+1}" href="#">{img(s, a, "16/9", 0, "", f"<span class=play></span><span class=dur>{d}</span>")}<div><div class="meta"><span>{c}</span></div><h3>{t}</h3></div></a>' for i,(s,a,d,c,t) in enumerate([
 ("video/thumbnails/thumb-salt.jpg","Salt episode","18:40","Salt","The quiet builders"),
 ("video/thumbnails/thumb-ideas.jpg","Fictional Ideas episode","15:02","Fictional Ideas","An extra hour in Lagos"),
 ("video/thumbnails/thumb-rant.jpg","The Rant episode","08:55","The Rant","Build anyway")]))}</div></div></div></section>

<section class="in sec"><div class="sec-h rv"><h2>Essays</h2><a href="essay.html">All essays</a></div>
<div class="g3">{"".join(f'<a class="card rv d{i+1}" href="essay.html">{img(s, a, "4/5", 40, ctag(c, n))}<div class="meta"><span>{m}</span></div><h3>{t}</h3><p class="muted">{d}</p></a>' for i,(s,a,c,n,m,t,d) in enumerate([
 ("imagery/graded/pexels-39097156-harmattan.jpg","Market street","Salt",3,"9 min read","Who decides what bread costs?","Flour, fuel and the price on the shelf."),
 ("imagery/graded/pexels-5409303-cerulean.jpg","City at dusk","Fictional Ideas",3,"11 min read","A continent of ninety cities","If the next billion live in cities we haven't built."),
 ("imagery/graded/pexels-40785826-concrete.jpg","Road and bridge","Toll Gate",5,"14 min read","The border is a business","Fees, fixers and the trade in waiting.")]))}</div>
<div style="margin-top:40px">{sponsor("our essays this month")}</div></section>

<section class="rant g-ember drift"><div class="grain"></div><div class="in rel" style="z-index:2;display:grid;grid-template-columns:auto 1fr;gap:40px;align-items:center">
<img src="{A}icons/rant-linen.svg" alt="" style="height:150px" class="rv"><div><span class="k" style="color:var(--haze)">The Rant · 13</span><q class="rv d1" style="margin-top:18px">Nobody is coming. {loop("Build.", "#F4B48A")}</q><a class="btn" href="#" style="margin-top:34px;background:var(--bone)">Watch The Rant</a></div></div></section>

<section class="brandmo tx-crumpled"><div class="grain"></div><div class="in brandmo-in">
<div class="rv"><span class="k" style="color:var(--haze)">The Broad</span><p class="hl bm-line">new media for the <span style="color:var(--haze)">first</span> continent</p></div>
<div class="bm-b rv d2">{bmark(260, "#1D120E", "#EF6A24", "fbm")}</div></div></section>
<section class="in sec"><div class="g2" style="align-items:center">
<div class="rv"><span class="k" style="color:var(--laterite)">Across the continent</span><h2 class="hl" style="font-size:clamp(38px,4.6vw,64px);margin-top:14px">Read {loop("broadly", "#C2380F")}.</h2><p class="lede muted" style="margin-top:18px">One newsroom, five columns, every platform. Reporting that takes the whole continent as its home.</p></div>
<div class="g2 rv d1" style="gap:20px">{"".join(f'<div style="border-top:2px solid var(--java);padding-top:14px"><div class="stat hl" style="font-size:56px" data-count="{v}" data-suffix="{s}">0</div><p class="muted" style="margin:8px 0 0">{l}</p></div>' for v,s,l in [(54,"","countries we report from"),(5,"","columns, one system"),(61.4,"K","readers on X"),(12,"","languages in our comments")])}</div></div></section>

{signup()}
""" + foot("Design sample · names, figures and the sponsor are placeholders")

# ------------------------------------------------------------------ Essay
essay = head("The price of a passport · The Broad", "The Broad essay page design: headline with the loop, standfirst, byline, hero image, body, fact box, sponsor slot and related reads.", on="Toll Gate") + f"""
<div class="progress" aria-hidden="true"><i id="prog"></i></div>
<section class="in"><div class="ess-head rv">{ctag("Toll Gate", 4)}<span class="k muted" style="margin-left:14px">Essay</span>
<h1 class="hl">The price of a {loop("passport")}</h1>
<p class="lede muted" style="font-size:clamp(19px,2vw,24px)">Who sets the cost of a visa, and who pays it at the border. Sample standfirst: one or two sentences, Raleway 500.</p>
<div class="byl"><span class="who"><span class="av"></span>Author Name</span><span class="k muted">Date</span><span class="k muted">12 min read</span><span class="k muted">Lagos</span></div></div>
<figure style="margin:0" class="rv"><div class="hero-e eared unfold" style="--e:64px;overflow:hidden"><span class="ear"></span><img class="para" src="{A}imagery/graded/pexels-36743658-harmattan.jpg" alt="A walker on a bridge over the Lagos lagoon"></div>
<figcaption class="cap">A bridge over the Lagos lagoon. Photograph: Pexels.</figcaption></figure></section>
<section class="in"><div class="ess">
<aside><span class="k muted">Share</span><div class="share"><span>X</span><span>in</span><span>W</span><span>↗</span></div><span class="k muted">In this essay</span><span>1 · The queue<br>2 · The fee<br>3 · The fixer</span></aside>
<div class="body">
<p class="drop">This page shows how a long read sits on The Broad. The body is Raleway 500 at nineteen pixels on a line of about sixty-four characters, with generous space between lines. The text here is a placeholder for the real essay.</p>
<p>Paragraphs are short and separated by space, not indents. Links are <a href="#" style="text-decoration:underline;text-decoration-color:var(--harmattan);text-underline-offset:3px">underlined in Harmattan</a> and keep the text colour. Numbers are written the way a reader would say them, and every figure has a source.</p>
<h2>The queue</h2>
<p>Subheads are Raleway 800, a size down from the headline. Use one every four to six paragraphs on long pieces, and list them in the side rail so readers can jump.</p>
<blockquote class="rv">The border is not a line. It is a business, and someone is always collecting.</blockquote>
<p>Pull quotes use the Harmattan rule and Raleway 800. The loop appears once on the page, around one word in the headline, and nowhere else.</p>
<div class="fact eared rv" style="--e:30px"><span class="ear"></span><div class="grain"></div><div class="rel" style="z-index:2"><span class="k">Fact box · sample figure</span><div class="big" data-count="38" data-suffix="%">0</div><p style="margin:6px 0 0">of visa applications in the sample were refused. Fact boxes sit on Tide, one per essay.</p></div></div>
{sponsor("Toll Gate")}
<h2>The fee</h2>
<p>Images inside the essay fold their top-right corner like every card in the system and run the width of the text column. Captions are spaced capitals in the muted brown.</p>
<figure class="rv"><div class="eared unfold" style="--e:36px;overflow:hidden"><span class="ear"></span><img src="{A}imagery/graded/pexels-40785826-concrete.jpg" alt="A road and bridge"></div><figcaption class="cap">Concrete grade, for reportage. Photograph: Pexels.</figcaption></figure>
<h2>The fixer</h2>
<p>The essay ends with the B in its loop, so readers know the piece is over, followed by the Weekly signup and three related reads from the same column.</p>
<div class="endmark rv">{bmark(64, gid="fbe")}</div>
</div><div></div></div></section>
<section class="in" style="padding-bottom:clamp(56px,8vw,90px)"><div class="sec-h rv"><h2>More from Toll Gate</h2><a href="home.html">All essays</a></div>
<div class="g3">{"".join(f'<a class="card rv d{i+1}" href="#">{img(s, a, "3/2", 32, ctag("Toll Gate", n))}<div class="meta"><span>{m}</span></div><h3>{t}</h3></a>' for i,(s,a,n,m,t) in enumerate([
 ("imagery/graded/pexels-29922683-harmattan.jpg","Bridge cables",3,"10 min read","The hidden tax on every crossing"),
 ("imagery/graded/pexels-37567064-cerulean.jpg","Port at dawn",2,"8 min read","Who owns the port?"),
 ("imagery/graded/pexels-36602313-cerulean.jpg","Market",1,"13 min read","A visa for your goods")]))}</div></section>
{signup(False)}
<script>addEventListener('scroll',()=>{{const b=document.querySelector('.body').getBoundingClientRect();document.getElementById('prog').style.width=Math.max(0,Math.min(100,(-b.top+innerHeight*.3)/b.height*100))+'%'}},{{passive:true}})</script>
""" + foot("Design sample · text, names and the sponsor are placeholders")

# ------------------------------------------------------------------ Studio
studio = head("The Broad Studio · stories that need room", "The Broad Studio page design: services, selected work, process, a co-branded example and contact.", "studio", on="Studio") + f"""
<section class="s-hero tx-grid-cerulean"><div class="in rel" style="z-index:2">
<span class="k rv">The Broad Studio · Lagos and everywhere</span>
<h1 class="hl rv d1" style="margin:22px 0 28px">Stories that need {loop("room.", "#1D120E")}</h1>
<div class="g2 rv d2" style="align-items:end"><p class="lede">The production arm of The Broad. We make documentaries, branded series, explainers and live events with partners who want to be understood across the continent.</p>
<div style="display:flex;gap:12px;justify-content:flex-end;flex-wrap:wrap"><a class="btn dark" href="#contact">Start a project</a><a class="btn ghost" href="#work">See the work</a></div></div></div></section>

<section class="in sec"><div class="sec-h rv"><h2>What we make</h2><span class="k muted">Four formats</span></div>
<div class="g4">{"".join(f'<div class="svc eared rv d{i+1} {g}" style="--e:34px"><span class="ear"></span><div class="grain"></div><span class="n rel" style="z-index:2">0{i+1}</span><div class="rel" style="z-index:2"><h3>{t}</h3><p>{d}</p></div></div>' for i,(g,t,d) in enumerate([
 ("g-cer","Documentary","Long-form films, from one story to a full series, made with our newsroom."),
 ("g-noon","Branded series","Recurring shows for partners, in our voice, clearly labelled as partner work."),
 ("g-tide","Research & explainers","Data, maps and short films that make a hard subject plain."),
 ("g-java","Live & events","Recordings, panels and screenings, in the room and on stream.")]))}</div></section>

<section id="work" class="g-java sec rel" style="color:var(--bone)"><div class="grain"></div><div class="in rel" style="z-index:2"><div class="sec-h rv"><h2>Selected work</h2><span class="k" style="color:var(--cerulean)">Samples</span></div>
<div class="g2">{"".join(f'<a class="card vid rv d{i%2+1}" href="#">{img(s, a, "16/9", 44, "", "<span class=play></span>")}<div class="meta" style="color:var(--cerulean)"><span>{k}</span></div><h3 style="font-size:28px">{t}</h3><p style="color:var(--linen)">{d}</p></a>' for i,(s,a,k,t,d) in enumerate([
 ("imagery/graded/pexels-36602313-cerulean.jpg","Market film still","Documentary · 3 × 25 min","The makers","A series on the people who build the continent's goods."),
 ("imagery/graded/pexels-29922683-cerulean.jpg","Bridge film still","Explainer · with a partner","How a crossing works","Maps and interviews on one border, end to end."),
 ("imagery/graded/pexels-5409303-cerulean.jpg","City film still","Branded series · 6 episodes","Cities of tomorrow","A partner series in our Fictional Ideas voice."),
 ("imagery/graded/pexels-37567064-cerulean.jpg","Port film still","Live · Lagos","Salt, live","A live recording with an audience in Yaba.")]))}</div></div></section>

<section class="in sec"><div class="sec-h rv"><h2>How we work</h2><span class="k muted">Three steps</span></div>
<div class="steps rv"><div><b>The sentence</b><p class="muted">We start by writing, together, the one thing your story can say that nobody else can.</p></div>
<div><b>The film</b><p class="muted">Our newsroom reports it. You see cuts, not scripts handed down. Facts stay ours.</p></div>
<div><b>The reach</b><p class="muted">It runs across The Broad's channels, labelled as partner work, and on yours.</p></div></div></section>

<section class="in" style="padding-bottom:clamp(56px,8vw,110px)"><div class="sec-h rv"><h2>Co-branded, done right</h2><span class="k muted">Sample client</span></div>
<div class="cobrand rv"><div class="l" style="background:#2F5D4A;color:#F7F1EA"><div class="grain"></div><div class="rel" style="z-index:2"><span class="k" style="color:#CFE3D6">Aba Makers Fund × The Broad Studio</span>
<h3 class="hl" style="font-size:clamp(36px,4vw,56px);margin-top:16px">Made in {loop("Aba", "#F4B48A")}.</h3><p style="max-width:40ch;line-height:1.5;margin-top:16px">The client leads with its own colour and logo. We keep our grammar: the tag, the folded corner and the line "A Broad Studio project".</p></div>
<div class="rel" style="z-index:2;display:flex;justify-content:space-between;align-items:end"><span class="k" style="color:#CFE3D6">A Broad Studio project</span>{bmark(42, "#F7F1EA", "#F4B48A", "fbs")}</div></div>
<div class="eared unfold" style="--e:56px;overflow:hidden;min-height:460px"><span class="ear"></span><img src="{A}imagery/graded/pexels-11572516-haze.jpg" alt="A shoemaker" style="width:100%;height:100%;object-fit:cover"></div></div>
<div class="g4" style="margin-top:44px">{"".join(f'<div class="rv d{i+1}" style="border-top:2px solid var(--java);padding-top:14px"><div class="stat" data-count="{v}" data-suffix="{s}">0</div><p class="muted" style="margin:8px 0 0">{l}</p></div>' for i,(v,s,l) in enumerate([(24,"","partner films (sample)"),(3.2,"M","views across channels (sample)"),(11,"","countries filmed (sample)"),(100,"%","editorial control kept")]))}</div></section>

<section id="contact" class="sec g-cer rel"><div class="grain"></div><div class="in rel" style="z-index:2"><div class="g2" style="align-items:end">
<div class="rv"><span class="k">Start a project</span><h2 class="hl" style="font-size:clamp(44px,6vw,90px);margin-top:16px">Tell us the {loop("story.", "#1D120E")}</h2></div>
<form class="rv d1" style="display:grid;gap:12px" onsubmit="event.preventDefault();this.querySelector('button').textContent='Thanks, we\\'ll write back'">
<input class="fin" placeholder="Your name" aria-label="Your name"><input class="fin" type="email" placeholder="Email" aria-label="Email"><textarea class="fin" rows="4" placeholder="The story, in a few lines" aria-label="The story"></textarea>
<button class="btn dark" style="justify-self:start">Send</button></form></div></div></section>
<style>.fin{{font:500 16px var(--body);padding:16px 18px;border:1.5px solid rgba(29,18,14,.35);background:rgba(247,241,234,.7);color:var(--java);outline:none;border-radius:0}}.fin:focus{{border-color:var(--java);background:var(--bone)}}</style>
""" + foot("Design sample · work, clients and figures are placeholders")


# ------------------------------------------------------------------ Column pages
CP = {
 "toll": dict(name="Toll Gate", file="toll-gate.html", g="g-sce", tx="tx-crumpled", v="linen", word="border", line="Who pays at the {w}, and who sets the price.", loopc="#F4B48A",
   when="Video every two weeks · essays monthly", photo="imagery/graded/pexels-40785826-concrete.jpg", thumb="video/thumbnails/thumb-toll.jpg", ep="Who pays at the border?",
   pieces=[("imagery/graded/pexels-36743658-harmattan.jpg","The price of a passport","Essay · 12 min"),("imagery/graded/pexels-29922683-harmattan.jpg","The hidden tax on every crossing","Essay · 10 min"),("imagery/graded/pexels-37567064-cerulean.jpg","Who owns the port?","Video · 21 min")]),
 "salt": dict(name="Salt", file="salt.html", g="g-haze", tx="tx-earth", v="java", word="economy", line="The people's {w}: trade, work and the street.", loopc="#C2380F",
   when="Monthly · film and essay", photo="imagery/graded/pexels-11572516-haze.jpg", thumb="video/thumbnails/thumb-salt.jpg", ep="The quiet builders",
   pieces=[("imagery/graded/pexels-39097156-harmattan.jpg","Who decides what bread costs?","Essay · 9 min"),("imagery/graded/pexels-36602313-cerulean.jpg","A market that never closes","Video · 17 min"),("imagery/graded/pexels-10476512-haze.jpg","Credit without a bank","Essay · 8 min")]),
 "ideas": dict(name="Fictional Ideas", file="fictional-ideas.html", g="g-cer", tx="tx-grid-cerulean", v="java", word="next", line="What the continent could build {w}.", loopc="#1D120E",
   when="Monthly · essay and explainer", photo="imagery/graded/pexels-29922683-cerulean.jpg", thumb="video/thumbnails/thumb-ideas.jpg", ep="An extra hour in Lagos",
   pieces=[("imagery/graded/pexels-5409303-cerulean.jpg","A continent of ninety cities","Essay · 11 min"),("imagery/graded/pexels-37567064-cerulean.jpg","Trains that don't exist yet","Explainer · 6 min"),("imagery/graded/pexels-36602313-cerulean.jpg","The school of 2050","Essay · 9 min")]),
 "weekly": dict(name="The Weekly", file="the-weekly.html", g="g-noon", tx="tx-news", v="java", word="full", line="The week, in {w} view. Every Monday.", loopc="#C2380F",
   when="Every Monday · email and video", photo="imagery/graded/pexels-36859767-harmattan.jpg", thumb="video/thumbnails/thumb-weekly.jpg", ep="The week in full view · Issue 62",
   pieces=[("imagery/graded/pexels-36859767-harmattan.jpg","Issue 62: a city that runs on the danfo","Issue · 7 min"),("imagery/graded/pexels-38784178-haze.jpg","Issue 61: the price of rice","Issue · 6 min"),("imagery/graded/pexels-39332490-haze.jpg","Issue 60: four elections","Issue · 8 min")]),
 "rant": dict(name="The Rant", file="the-rant.html", g="g-ember", tx="tx-brick-red", v="linen", word="hedging", line="One argument, no {w}. Every two weeks.", loopc="#F4B48A",
   when="Every two weeks · video", photo="imagery/graded/pexels-37405043-harmattan.jpg", thumb="video/thumbnails/thumb-rant.jpg", ep="Build anyway",
   pieces=[("imagery/graded/pexels-37405043-harmattan.jpg","Stop waiting for the permit","Video · 9 min"),("imagery/graded/pexels-36037285-harmattan.jpg","Nobody is coming. Build.","Video · 8 min"),("imagery/graded/pexels-36743658-harmattan.jpg","The visa is the policy","Video · 10 min")]),
}

def column_page(key):
    c = CP[key]; n = c["name"]; dark = c["v"] == "linen"
    fg = "var(--bone)" if dark else "var(--java)"
    others = [(m, k) for m, k, *_ in COLS if k != key]
    return head(f"{n} · The Broad", f"The Broad column page design: {n}.", on=n) + f"""
<section class="col-hero {c['g']}"><div class="grain"></div><div class="pat" style="background-image:url({A}patterns/{PAT[key]}-overlay-{"white" if dark else "black"}.svg);opacity:.1"></div>
<div class="in col-hero-in" style="color:{fg}"><div class="rv"><span class="ctag">{n}<i></i></span><span class="k" style="margin-left:14px;opacity:.85">{c['when']}</span>
<h1 class="hl">{c['line'].format(w=loop(c['word'], c['loopc']))}</h1>
<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:30px"><a class="btn {"" if dark else "dark"}" href="#latest">Read {n}</a><a class="btn ghost" href="#watch">Watch the latest</a></div></div>
<img class="col-ico rv d2" src="{A}icons/{key}-{c['v']}.svg" alt=""></div></section>
<div class="patband" style="background-image:url({A}patterns/{PAT[key]}-{"yellow-on-sceptre" if dark else "java-on-yellow"}.svg)" aria-hidden="true"></div>
<section id="watch" class="in sec"><div class="feat" style="align-items:center"><a class="card vid rv" href="#">{img(c['thumb'], n + " episode", "16/9", 0, "", '<span class="play"></span><span class="dur">22:10</span>')}</a>
<div class="rv d1"><span class="k muted">Latest episode</span><h2 class="hl" style="font-size:clamp(34px,4vw,56px);margin:14px 0 16px">{c['ep']}</h2><p class="lede muted">The newest {n} on YouTube. Episode titles and running times are samples.</p><a class="btn dark" style="margin-top:24px" href="#">Watch on YouTube</a></div></div></section>
<section id="latest" class="in" style="padding-bottom:clamp(56px,8vw,110px)"><div class="sec-h rv"><h2>From {n}</h2><a href="essay.html">Archive</a></div>
<div class="g3">{"".join(f'<a class="card rv d{i+1}" href="essay.html">{img(ph, t, "4/5", 36, ctag(n))}<div class="meta"><span>{m}</span></div><h3>{t}</h3></a>' for i,(ph,t,m) in enumerate(c['pieces']))}</div>
<div style="margin-top:40px">{sponsor(n)}</div></section>
<section class="{c['tx']} rel" style="padding:clamp(56px,8vw,100px) 0"><div class="grain"></div><div class="in rel" style="z-index:2;color:var(--bone)">
<span class="k" style="color:var(--haze)">Also on The Broad</span><div class="g4" style="margin-top:24px">{"".join(f'<a class="mini rv d{i+1}" href="{SLUG[m]}"><img src="{A}icons/{k}-linen.svg" alt=""><b>{m}</b><span>→</span></a>' for i,(m,k) in enumerate(others))}</div></div></section>
{signup(False)}
""" + foot("Design sample · titles, dates and the sponsor are placeholders")

os.makedirs(os.path.join(ROOT, "web"), exist_ok=True)
for n, h in [("home", home), ("essay", essay), ("studio", studio)] + [(CP[k]["file"][:-5], column_page(k)) for k in CP]:
    open(os.path.join(ROOT, "web", n + ".html"), "w").write(h)
    print("wrote web/" + n + ".html")
