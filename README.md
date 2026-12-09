# The Broad: brand identity

The identity system for **The Broad Media**. The Broad is the publication, and The Broad Studio is its services arm. The columns are Toll Gate, Fictional Ideas, Salt, The Rant and The Broad Weekly.

**The idea.** The B is a broadsheet, folded.
- The mark is one strip of newsprint folded four times into a letter.
- Its four corners are dog-eared to show the reverse.
- The doubled waist is the fold.
- The lower bowl is broader.
- The lower slot is lit lagoon blue: the horizon, a broad view.

Every pattern, card corner and motion in the system is cut from that one strip.

**Palette: Harmattan and Lagoon.**
| Name | Hex |
|---|---|
| Oxblood | `#2A0D07` |
| Laterite | `#C2380F` |
| Harmattan | `#EF6A24` |
| Haze | `#F4B48A` |
| Bone | `#F7F1EA` |
| Ink | `#170E0A` |
| **Lagoon** (the one accent) | `#2E46FF` |

**Type.** Raleway 800 for display, Newsreader for text, IBM Plex Mono for folios.

## What's here

| Path | What |
|---|---|
| `brandbook/index.html` | The interactive brand book. Open it through a local server (below). |
| `brandbook/marks.js` | **Single source** for every mark, lockup, column tag, pattern, sticker and illustration (SVG). |
| `brandbook/broad.css`, `broad.js` | Brand book styles and rendering: surfaces, thumbnails, social platform mockups (X, LinkedIn, Instagram), merch, out-of-home, logo animation, motion. |
| `assets/logo/` | Symbol in every build, plus lockups (horizontal, stacked, masthead, Studio), endorsement and avatars. |
| `assets/columns/` | Column lockups, light and dark. |
| `assets/patterns/` | The eight motifs, ink-on-bone and harmattan-on-oxblood. |
| `assets/stickers/` | 10 type stickers + every illustration as a die-cut sticker. |
| `assets/illustrations/` | 10 cut-paper spot illustrations (website and social). |
| `assets/tokens.json` | Colour, type and easing tokens. |
| `assets/imagery/` | Photography originals and credits (Pexels). |
| `docs/reference-teardown.md` | How each reference is built and what we took from it, with code. |
| `docs/motion-recipes.md` | Fold-in, blur-in, roller, grid draw, lower third and corner fold, in CSS, GSAP, Remotion and After Effects. |

## Run it

```bash
python3 -m http.server 4321
```
Then open http://localhost:4321/brandbook/

## Regenerate the SVG assets

```bash
node scripts/export.mjs
```
Lockup text is live Raleway and IBM Plex Mono. Outline it before sending files to print.

## Credits

Photography, merch blanks and mockup scenes are from Pexels, used under the Pexels License. Photographers are listed in `assets/imagery/CREDITS.md`.
