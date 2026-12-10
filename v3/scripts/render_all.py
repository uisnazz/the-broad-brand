"""Rebuild every template from artwork.py and extend.py, then render each with headless Chrome.

    python3 scripts/render_all.py     # needs the local server (see rerender.py)
"""
import os, sys, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import artwork, extend
jobs = [(n, o, t) for n, w, h, o, t in artwork.JOBS] + [(n, o, t) for n, w, h, o, t in extend.JOBS]
args = []
for n, o, t in jobs:
    out = o if t else os.path.splitext(o)[0] + ".jpg"
    args.append(f"{n}:{out}" + (":t" if t else ""))
for i in range(0, len(args), 10):
    subprocess.run([sys.executable, os.path.join(HERE, "rerender.py")] + args[i:i + 10], check=True)
