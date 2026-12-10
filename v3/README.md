# The Broad · identity

**New media for the first continent.**
The identity system for The Broad Media: The Broad (the publication) and The Broad Studio (services).
Columns: Toll Gate, Salt, Fictional Ideas, The Broad Weekly, The Rant.
Pillars: culture, society, geopolitics, ideas, markets. Commitments: truth, objectivity, empathy.

Open `index.html` for the brandbook. It is a static site: publish it with GitHub Pages (Settings → Pages → deploy from the `main` branch, root folder).

## The system in one paragraph

Two marks and a set of colour fields. The **wordmark** is "The Broad" in Raleway Bold, circled once by an editor's pen loop (glass over colour and texture, flat on paper). The **folded B**, designed by Juwon, is a strip of newsprint folded four times into a letter, with a lit lower slot; it sits in the same loop. Primary: black B, grey folds, linen slot, on concrete grey. On dark grounds it turns linen with a Cerulean slot. The **fields** are flat colour with grain: Bone, Harmattan, Laterite, Haze, Sceptre, Cerulean and Soil; texture is kept for moments. Every card folds its **top-right corner** like the B. The loop circles the logo and one key word per headline, nothing else.

## What's here

| Path | What |
|---|---|
| `index.html` | The brandbook |
| `reading-light.html`, `reading-dark.html` | The long-read page, two themes |
| `css/brand.css` | Fonts, colours, textures, the dog-ear (`.eared`), the loop word (`.lw`) |
| `assets/tokens.json` | Colour, type and rules as data |
| `assets/logo/` | Logo pack: wordmark, folded B, avatars, Media and Studio lockups (SVG + PNG, outlined) |
| `assets/profile/` | Profile pictures, folded B on ten grounds |
| `assets/textures/` | The texture library |
| `assets/patterns/` | Juwon's 8 motifs in 6 Broad colourways, plus white and black overlays |
| `assets/icons/` | Column icons, Java and linen |
| `assets/imagery/` | Photographs (Pexels), originals and four grades |
| `assets/social/` | Stories, carousel, map card, clip frame, X header, Facebook cover |
| `assets/video/` | Mark sting, wordmark intro and outro, title card, lower third, end card, a thumbnail for each column |
| `assets/merch/`, `assets/street/` | Prints and mockups: hoodies, tees, totes, badge, poster board, bus shelter, lightbox |
| `assets/fonts/` | Raleway (OFL) |
| `templates/` | Every artwork as editable HTML |
| `scripts/` | The generators (below) |
| `docs/The-Broad-Brand-Guidelines.pdf` | The guidelines PDF |

## Colour

Bone carries the pages. Harmattan is the hero; Laterite and Sceptre give depth; Haze softens; Cerulean is the one cool accent (the slot, links, the number that matters). Potting Soil is the warm dark. Java Brown is ink, not a page; Transparent Yellow is for type on dark, sparingly. Harmattan, Laterite, Haze and Bone come from Juwon's palette. Full list with uses in `assets/tokens.json`.

Grounds are flat colour with fine grain by default. Textures are for moments: covers, the B mark, posters, merch.

## Type

| Role | Font |
|---|---|
| Headlines | Raleway 800, tight tracking |
| Logo | Raleway 700 |
| Taglines | Raleway 500, lowercase |
| Reading | Raleway 500, 18 to 19 px, lining numbers: one family from headline to body |
| Labels, captions, data | Raleway 600, spaced capitals |

## Editing (for Juwon and anyone after)

Everything is plain HTML and CSS, so it can be changed by hand.

- **Colours and fonts:** all in `:root` at the top of `css/brand.css`. Change a value once and every page and template follows.
- **Words on the brandbook:** open `index.html` in a browser and press **Edit text** (bottom right). Click any heading, caption or paragraph and type. Then **Download index.html** (or **Copy page HTML**) and replace `index.html` in the repo with it.
- **Layout:** `index.html` is laid out to be read and edited directly; page styles are in `css/site.css`, reading-page styles in `css/reading.css`.
- **Social, video, poster and merch artwork:** each piece is an HTML file in `templates/`. Edit it there, then run `python3 scripts/artwork.py` and `python3 scripts/mockups.py` to export the images again.
- `scripts/site.py` builds `index.html` from scratch. Once `index.html` has been edited by hand, edit it directly and do not run `site.py` again, or the edits will be replaced.

## Rebuild the artwork

```bash
pip install playwright pillow numpy && playwright install chromium
python3 scripts/grade.py      # grade photographs in assets/imagery/source
python3 scripts/artwork.py    # render templates/*.html to assets/**.png
python3 scripts/mockups.py    # place artwork on merch and street photos
python3 scripts/site.py       # write index.html and the reading pages
```
Edit a template's words in `scripts/artwork.py` (or the HTML in `templates/`) and render again.

## Credits

Folded B and the eight patterns: designed by Juwon, adapted to The Broad's colourways.
Photographs and mockup blanks: Pexels, under the Pexels License; see `assets/imagery/CREDITS.md` and `assets/mockups/CREDITS.md`.
Fonts: SIL Open Font License; licences in `assets/fonts/`.
