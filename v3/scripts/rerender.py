"""Re-render chosen templates with headless Chrome (no Playwright needed).

    python3 scripts/rerender.py name:out[:t] ...     # t = transparent PNG; otherwise JPG
Needs a local server: from the folder above v3, python3 -m http.server 4321
"""
import os, re, subprocess, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.environ.get("BROAD_URL", "http://localhost:4321/v3/templates/")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for job in sys.argv[1:]:
    name, out, *t = job.split(":")
    html = open(os.path.join(ROOT, "templates", name + ".html")).read()
    w, h = map(int, re.search(r"\.root\{width:(\d+)px;height:(\d+)px", html).groups())
    png = os.path.join(ROOT, os.path.splitext(out)[0] + ".png")
    args = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--window-size={w},{h}",
            "--virtual-time-budget=6000", f"--screenshot={png}", BASE + name + ".html"]
    if t:
        args.insert(4, "--default-background-color=00000000")
    subprocess.run(args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if not t:
        Image.open(png).convert("RGB").save(png[:-4] + ".jpg", quality=90); os.remove(png); png = png[:-4] + ".jpg"
    print("rendered", os.path.relpath(png, ROOT))
