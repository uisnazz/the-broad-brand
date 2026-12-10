"""The Broad folded B (after Juwon's design), in our colourway. v3: corners and folds softened with a round-joined stroke."""
BASE="M14 14H60L72 26V40L62 50H68L80 62V74L68 86H14Z M32 28H58V36H32Z M32 64H66V72H32Z"
FLAPS=["M60 14L72 26H60Z","M72 40L62 50V40Z","M68 50L80 62H68Z","M80 74L68 86V74Z"]
SLOT="M32 64H66V72H32Z"
METAL=('#F2EFEA','#B9B4AE','#76716B')
LINEN, BLACK, CERULEAN, JAVA = '#F3E5C2', '#111111', '#A4BCD4', '#1D120E'
def is_light(c):
    c=c.lstrip('#'); 
    if len(c)!=6: return True
    r,g,b=(int(c[i:i+2],16) for i in (0,2,4)); return 0.299*r+0.587*g+0.114*b>140
def scheme(ink):
    """ink = the colour the B is drawn in. Light ink -> linen B + Cerulean slot; dark ink -> black B + linen slot."""
    return (LINEN, CERULEAN) if is_light(ink) else (BLACK, LINEN)
def fold_b(uid, base=BLACK, slot=LINEN, cx=92, cy=91.5, s=0.9, close=True):
    a,b,c=METAL
    e=(lambda t: f'<{t}></{t.split()[0]}>') if close else (lambda t: f'<{t}/>')
    g=(f'<defs><linearGradient id="{uid}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"></stop>'
       f'<stop offset=".55" stop-color="{b}"></stop><stop offset="1" stop-color="{c}"></stop></linearGradient></defs>')
    tx, ty = cx-47*s, cy-50*s
    body=e(f'path d="{BASE}" fill-rule="evenodd" fill="{base}" stroke="{base}" stroke-width="1.6" stroke-linejoin="round"')+''.join(e(f'path d="{f}" fill="url(#{uid})" stroke="url(#{uid})" stroke-width="1.6" stroke-linejoin="round"') for f in FLAPS)+e(f'path d="{SLOT}" fill="{slot}"')
    return f'<g transform="translate({tx:.2f} {ty:.2f}) scale({s})">{g}{body}</g>'
