"""More merch on the same blank photographs, with the prints from extend.py. Uses mockups.py's own fabric shading.

    python3 scripts/extend_mockups.py
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mockups import load, print_on, save
from PIL import Image

p = lambda f: load("assets/mockups/source/" + f)
m = lambda f: Image.open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets/merch", f)).convert("RGBA")

save(print_on(p("pexels-9558766.jpg"), m("x-print-tee-rant.png"), (600, 1150), 400, strength=0.9), "assets/merch/x-tee-black-rant.jpg")
save(print_on(p("pexels-12025472.jpg"), m("x-print-tee-ideas.png"), (606, 350), 300), "assets/merch/x-tee-white-ideas.jpg")
save(print_on(p("pexels-6786614.jpg"), m("x-print-tee-toll.png"), (470, 320), 340), "assets/merch/x-tee-white-toll.jpg")
save(print_on(p("pexels-6787035.jpg"), m("x-print-tote-salt.png"), (706, 480), 300), "assets/merch/x-tote-natural-salt.jpg")
save(print_on(p("pexels-6786665.jpg"), m("x-print-tote-ink.png"), (461, 1170), 430, strength=0.9), "assets/merch/x-tote-black-card.jpg")
print("ok")
