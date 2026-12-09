# Reference teardown

What each reference does, how it is built, and what The Broad takes from it. Each entry ends with a build note: the exact technique, so the effect can be reproduced in code rather than described.

Sources:
- Racheal James on Contra: Offgrid, Newwave and Scrib.
- Isaac Sixtus Chizaram (Isaac Zara): Torc on Behance and Kalshi on Contra.
- The @ui_jaymez post of logo work on X.
- The four screen recordings supplied with the brief.
- The client's WhatsApp screenshots (Soli frame, Raleway).

Torc and Kalshi are almost entirely image and video, with very little text on the page. Their notes therefore come from the frames themselves, not from any write-up.

> Rule for the whole system: take the **reason** behind each move, not the look. Every borrowed technique below is rebuilt from The Broad's own parts (the folded strip, the slot, the horizon).

---

## 1. Offgrid (Racheal James): brand identity and positioning

**What it is.** A men's natural-vitality brand. The positioning is self-reliance: opting out of a broken system.

**How it's built**

- **The name is drawn, not just set.** The O in the wordmark is a toggle switch sitting at "off". It is also a capsule on its side, the same shape as the product in the bottle. One letterform does three jobs: name, metaphor and product.
- **The grid is literal.** Thin hairlines run through every layout, and a small spark sits where two lines cross. "Off the grid" is drawn as a grid.
- **Four logo builds.**
  - Icon: for favicons and app icons.
  - Horizontal: the default.
  - Stacked: for narrow and square spaces.
  - Light/wide: a thinner build for small inline use.
  - The builds are also used as graphic elements, not only as signatures.
- **Colour.** One green, chosen to read as "growing back" rather than "wellness".
- **Grain on every image.** It makes digital surfaces feel physical and ties photography and flat colour together.
- **Outputs.** Strategy, naming rationale, logo suite, colour and type, voice guide, packaging, paid social, a website and a guideline deck.

**What The Broad takes**
| Offgrid move | The Broad version |
|---|---|
| O = toggle = capsule | B = a broadsheet folded into a letter (sheet, fold and horizon) |
| Grid lines + spark at crossings | Hairline grid + **slot marks** at crossings (the slot comes from the mark) |
| Four builds | Symbol, horizontal, stacked, masthead (`marks.js → lockup()`) |
| One meaningful colour | Harmattan (dust-season sky) + one Lagoon accent |
| Grain over everything | `feTurbulence` grain overlay on every `.surface` |

**Build note: grid with marks at the crossings**
```html
<div class="grid"><!-- generated -->
  <i class="v" style="left:34%"></i><i class="h" style="top:22%"></i>
  <b style="left:34%;top:22%"></b>
</div>
```
```css
.grid i{position:absolute;background:#ffffff40}
.grid .v{top:0;bottom:0;width:1px;transform-origin:top;animation:drawY 1.4s cubic-bezier(.2,.7,.1,1) both}
.grid .h{left:0;right:0;height:1px;transform-origin:left;animation:drawX 1.4s cubic-bezier(.2,.7,.1,1) both}
.grid b{position:absolute;width:14px;height:4px;margin:-2px 0 0 -7px;border-radius:2px;background:#fff;animation:pop .5s both}
@keyframes drawX{from{transform:scaleX(0)}} @keyframes drawY{from{transform:scaleY(0)}} @keyframes pop{from{transform:scale(0)}}
```

**Build note: grain** (an inline SVG data URI, so no image request)
```css
--grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
.surface::after{content:"";position:absolute;inset:-50%;background:var(--grain);opacity:.42;mix-blend-mode:overlay;pointer-events:none}
```

---

## 2. Newwave Tech Foundry (Racheal James): enterprise AI studio rebrand

**What it is.** A repositioning from "another AI agency" to an enterprise studio with authority.

**How it's built**

- **Concept.** N and W are "two ways of drawing the same line". The letters lean into each other as one continuous stroke, so the mark reads like a signature already in motion.
- **System.** A flexible logo suite, a considered palette, typography, a photography direction, supporting graphics and a full brand manual.
- **Story post.** An Instagram rebrand post shows the before and after. The old identity was deliberately shown as generic.
- **Motion in the recording.**
  - Vivid gradient arcs sweep behind the mark.
  - The logo resolves from blur to sharp rather than sliding in.
  - Type is heavy and tightly tracked.

**What The Broad takes**

- **One line drawn twice** becomes **one strip folded four times**: the B is a single 14-unit strip on a 100 grid.
- **Gradient arcs** become **sky gradients that act as light sources**: Harmattan dusk, noon and Lagoon night. Each gradient is a sun disc or a light rising from below, never decoration.
- **Blur-to-sharp reveal** becomes the **blur-in** used for the wordmark after the fold-in.

**Build note: blur-in per letter**
```js
el.innerHTML = 'The Broad'.split(' ').map(w =>
  `<span class="w">${[...w].map(ch => `<span style="--i:${i++}">${ch}</span>`).join('')}</span>`).join(' ');
```
```css
.w{display:inline-block;white-space:nowrap}           /* never break inside a word */
.w span{display:inline-block;animation:blurIn .8s cubic-bezier(.2,.7,.1,1) both;animation-delay:calc(var(--i) * 55ms)}
@keyframes blurIn{from{opacity:0;filter:blur(10px);transform:translateY(.15em)}}
```

---

## 3. Scrib (Racheal James): journaling app, made with AI in the loop

**What it is.** A full identity built in one day:
- a hand-lettered script wordmark;
- a mascot, Inkling, an ink-blot with two dot eyes;
- a paper-toned palette;
- app screens, billboards, social cards, apparel and a motion piece.

**How it's built**

- **Three decisions drive everything.**
  - The wordmark is written, not typed.
  - One character appears everywhere, so the brand always has a face.
  - The palette reads as stationery, not software.
- **Illustration at volume.** Inkling's poses were generated from a locked reference style to make stickers, patterns and app icons. The character was designed to recolour across the palette.
- **Motion.** In the billboard film, Inkling runs up and settles into the poster artwork. Start and end frames plus reference images keep the character consistent.
- **Honest limits.** AI video struggles with legible text and with shots in very different framings. Those moments needed start/end frame control or templates.

**What The Broad takes**

- **One illustration language, many outputs.** The cut-paper illustrations in `marks.js → ILLOS` follow these rules:
  - they sit on a 240 grid;
  - folds are always at 45°;
  - openings are slots;
  - there is one lagoon accent per illustration.
- **Every illustration is also a sticker.** One SVG filter does it (`feMorphology dilate`, filled white). Nothing is redrawn: `illo(id, { sticker: true })`.
- **Settles into the poster.** Our fold-in ends with the horizon settling into the slot. Thumbnails end on a held frame.

**Build note: die-cut sticker border from any artwork**
```svg
<filter id="die" x="-20%" y="-20%" width="140%" height="140%">
  <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/>
  <feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/>
  <feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".18"/>
  <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
```

---

## 4. Torc (Isaac Zara): marketing and merch

**What it is.** Marketing and merch for Torc. Video was shot by the Torc media team in Durham, NC, and animated by the designer.

**How it's built** (from the frames)

- **One electric colour, fully committed.** It is used as fields, not as small accents.
- **Merch is photographed on people**, not shown as flat vectors. Graphics sit in real fabric.
- **Circular text.** The name and a line run around a seal, built for backs of garments and stickers.
- **Coordinates as typography.** Location numbers set in mono as a graphic element.
- **Motion.** Type and the seal rotate and cut on the beat over real footage.

**What The Broad takes**

- **Lagoon** is the single electric accent. It is used rarely, but with total confidence: the slot, the live dot, the one number that matters.
- **The seal**: "A BROAD VIEW · FROM LAGOS · TO THE WORLD", with the mark at its centre.
- **The coordinate folio**: 6.5244° N, 3.3792° E.
- **Merch shown as photo mockups.** Real Pexels garments have the brand composited on top (see the next note).

**Build note: compositing a print onto a photo, in the browser**

Put the photo and the graphic in one SVG that uses the photo's own pixel space. That way, print areas stay locked to the cloth at any crop.
```svg
<svg viewBox="0 150 1000 1250" preserveAspectRatio="xMidYMid slice">
  <image href="merch/pexels-8217415.jpg" width="1000" height="1500"/>
  <g style="mix-blend-mode:multiply" filter="url(#ink)"> <!-- seal at the upper back --> </g>
</svg>
```
- **Light fabric:** use `multiply`, so folds and weave show through the ink.
- **Dark fabric:** use bone ink in normal blend, plus a worn-print mask:
  - make `feTurbulence` noise;
  - turn it into alpha with `feColorMatrix`;
  - cut it into the graphic with `feComposite in`.

**Build note: text on a circle**
```svg
<defs><path id="ring" d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0"/></defs>
<text font-size="15" letter-spacing="2"><textPath href="#ring" textLength="436" lengthAdjust="spacing">A BROAD VIEW · FROM LAGOS · TO THE WORLD ·</textPath></text>
```
`textLength` = 2πr − a small gap. It forces the string to fill the ring exactly, so nothing is clipped and there is no uneven gap.

---

## 5. Kalshi US election ad (Isaac Sixtus Chizaram)

**What it is.** Billboard motion and design for Kalshi's US election campaign, made in After Effects.

**How it's built** (from the frames)

- **Portraits in hard frames.** Candidates are cut out and boxed, set over a dot or halftone texture.
- **Colour blocks that shout.** Big flat fields carry the odds or the numbers.
- **Data as the hero.** One number dominates each frame, and the rest is support.
- **Motion.** Hard cuts, frames sliding open, and numbers ticking.

**What The Broad takes**

- **Thumbnails:**
  - a photo subject in a hard frame;
  - a column tag (the black label plus a lagoon slot);
  - a heavy Raleway headline set low;
  - a folded corner.
- **The chart card for The Broad Weekly** shows one number that matters, marked in Lagoon.
- **The halftone** survives as the Weekly's pattern (`pattern('weekly')`).

**Build note: a thumbnail as a component** (see `.thumb` in `broad.css`)
- 16:9;
- `container-type:inline-size`, so all type is set in `cqw` and scales with the card;
- the photo is a graded `<img>` (`filter:url(#duo-harm)`);
- an oxblood gradient shade from the bottom;
- the tag and headline on a fixed baseline;
- the folded corner is `clip-path` plus an `.ear` triangle.

---

## 6. Racheal James logo set (@ui_jaymez on X)

**What it is.** A run of logo marks. In each one, a letter is reshaped by the product's idea: a switch, a line, a fold.

**Pattern across the set**

- One geometric idea per mark, carried by a single letter.
- Built on a strict grid. Diagonals are only 45°. Each mark is tested as a favicon first.
- Each mark is shown with its construction lines. The rationale is part of the presentation.

**What The Broad takes.** The logo page shows the B **with its anatomy**:
- one strip;
- four dog-eared corners;
- the waist is the fold;
- a broader base;
- the horizon slot.

There is also a "Never" grid. The mark is tested at 16px, which is why the one-colour version exists below 32px.

---

## 7. Client references (from the brief and WhatsApp)

- **Soli Family Office:**
  - a grain-gradient frame;
  - a small black label tag;
  - heavy type set low.
  - **Kept:** the black tag (column labels) and the grain frame logic (our `.surface`).
  - **Retired:** the silver and grey palette, per the creative lead, in favour of Harmattan and Lagoon.
- **Raleway.** Kept as the display face at 800, with lining figures. It is paired with Newsreader for long reading and IBM Plex Mono for folios.
- **4th Estate.** Proof that Raleway and a heavy square mark can carry literary authority.
- **Zeitgeist Now, TCN, Diary of a CEO** (from the brief):
  - a named-column system;
  - one brand that holds across video, site and social;
  - a thumbnail family you recognise before you read it.

---

## Where each idea landed in the brand book

| Section | Reference source |
|---|---|
| The idea (B = folded broadsheet) | Offgrid's toggle-O principle, Newwave's one-line concept |
| Logo builds + anatomy | Offgrid's four builds, Racheal James logo presentations |
| Colour (one accent) | Torc's one electric colour, Offgrid's meaningful green |
| Gradients as light | Newwave arcs, Soli grain frame |
| Graphics (grid + slot marks, patterns from the mark) | Offgrid's grid + spark |
| Thumbnails | Kalshi's frames + number-as-hero |
| Merch photo mockups, seal, coordinates | Torc |
| Illustrations → stickers | Scrib's Inkling system |
| Motion (fold-in, blur-in, roller, grid draw) | Newwave reveal, Offgrid grid, Scrib "settles into the poster" |
