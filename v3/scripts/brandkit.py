"""Shared marks for The Broad artwork templates: the folded B, the pen loop, the wordmark, the loop word."""
from foldb import fold_b, LINEN, CERULEAN, BLACK

LOOP_B = "M52 50 C82 20 150 24 158 78 C166 130 118 162 84 156 C44 150 20 120 28 86 C34 58 70 38 116 38"
LOOP_W = "M78 58 C118 22 232 24 258 70 C284 116 214 156 150 158 C84 160 34 132 44 94 C52 62 104 44 168 42"
_n = [0]


def _uid(p):
    _n[0] += 1
    return f"{p}{_n[0]}"


def glass_defs(gid):
    return (f'<linearGradient id="{gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.95"/>'
            f'<stop offset="0.3" stop-color="#fff" stop-opacity="0.4"/><stop offset="0.55" stop-color="#fff" stop-opacity="1"/>'
            f'<stop offset="0.8" stop-color="#fff" stop-opacity="0.35"/><stop offset="1" stop-color="#fff" stop-opacity="0.85"/></linearGradient>')


def loop_paths(d, style, ink, sw):
    if style == "glass":
        g = _uid("gl")
        return (f'<defs>{glass_defs(g)}</defs>'
                f'<path d="{d}" fill="none" stroke="#fff" stroke-opacity="0.14" stroke-width="{sw*3.2}" stroke-linecap="round"/>'
                f'<path d="{d}" fill="none" stroke="#A4BCD4" stroke-opacity="0.7" stroke-width="{sw*.5}" stroke-linecap="round" transform="translate(1.4 1.6)"/>'
                f'<path d="{d}" fill="none" stroke="url(#{g})" stroke-width="{sw*1.15}" stroke-linecap="round"/>')
    return f'<path d="{d}" fill="none" stroke="{ink}" stroke-width="{sw}" stroke-linecap="round"/>'


PRESETS = {
    # ground: (B colour, slot colour, loop colour, loop style)
    "concrete": ("#111111", "#F3E5C2", "#111111", "flat"),   # primary
    "dark": ("#F3E5C2", "#A4BCD4", "#F3E5C2", "glass"),       # java, sceptre, soil, night, photos
    "harm": ("#1D120E", "#A4BCD4", "#1D120E", "flat"),        # harmattan, dusk, haze
    "bone": ("#1D120E", "#EF6A24", "#1D120E", "flat"),        # bone, white, noon
    "cer": ("#1D120E", "#F7F1EA", "#1D120E", "flat"),         # cerulean
    "lat": ("#F7F1EA", "#A4BCD4", "#F7F1EA", "flat"),         # laterite, sceptre flat
}


def mark(width, on="dark", loop=True, style=None):
    """The folded B in the loop, coloured for its ground (see PRESETS). 'light' is an alias of 'bone'."""
    b, slot, ink, lstyle = PRESETS["bone" if on == "light" else on]
    lp = loop_paths(LOOP_B, style or lstyle, ink, 3) if loop else ""
    return (f'<svg viewBox="0 0 180 180" width="{width}" height="{width}" role="img" aria-label="The Broad">'
            f'{lp}{fold_b(_uid("fb"), b, slot, close=False)}</svg>')


def bare_b(width, base=BLACK, slot=LINEN):
    """The folded B on its own, cropped to its box."""
    return (f'<svg viewBox="10 10 74 80" width="{width}" height="{width*80/74:.1f}" role="img" aria-label="The Broad B">'
            f'{fold_b(_uid("fb"), base, slot, cx=47, cy=50, s=1, close=False)}</svg>')


def wordmark(width, ink="#F3E5C2", style="glass"):
    return (f'<svg viewBox="0 0 300 180" width="{width}" height="{width*0.6:.1f}" role="img" aria-label="The Broad">'
            f'{loop_paths(LOOP_W, style, ink, 1.8)}'
            f'<text x="150" y="109" text-anchor="middle" font-family="Raleway" font-weight="700" font-size="36" '
            f'letter-spacing="-0.6" fill="{ink}">The Broad</text></svg>')


def loopword(word, colour="#A4BCD4", sw=2.2, after=""):
    """Circle one key word. after: punctuation kept on the same line."""
    return (f'<span style="white-space:nowrap"><span class="lw">{word}<svg viewBox="0 0 300 180" preserveAspectRatio="none" aria-hidden="true">'
            f'<path d="{LOOP_W}" fill="none" stroke="{colour}" stroke-width="{sw}" stroke-linecap="round" '
            f'vector-effect="non-scaling-stroke" style="stroke-width:{sw*1.6}px"/></svg></span>{after}</span>')
