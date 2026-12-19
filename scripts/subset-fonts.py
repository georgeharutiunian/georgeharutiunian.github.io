"""
Rebuilds the trimmed web fonts in src/app/fonts/ from their Latin variable files.

Sources (SIL Open Font License 1.1): the "latin" variable woff2 files from Fontsource
(npm @fontsource-variable/<name>, folder files/) or Google Fonts:
  - Funnel Display  (funnel-display-latin-wght-normal.woff2, axis wght)
  - Funnel Sans     (funnel-sans-latin-wght-normal.woff2, axis wght)
  - Martian Mono    (martian-mono-latin-wght-normal.woff2, axis wght, standard width)
Copy them into one folder as funnel-display-latin.woff2, funnel-sans-latin.woff2 and
martian-mono-latin.woff2, then run:

  pip install fonttools brotli
  python scripts/subset-fonts.py <that folder>

What it does (about 58 KB -> 46 KB, against 120 KB for the old trio):
  - All three: keep weights 400-700 (the site uses 400, 450, 500 and 600), the same Latin
    character range, and only the OpenType features the site needs.
  - Funnel keeps tabular and proportional figures (tabular is its default) and kerning.
  - Martian Mono drops its contextual alternates and fractions (it only shows numbers and labels).
"""
import io
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

LATIN = (
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,"
    "U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
)
OUT = os.path.join(os.path.dirname(__file__), "..", "src", "app", "fonts")

FUNNEL_FEATURES = ["ccmp", "locl", "liga", "kern", "mark", "mkmk", "tnum", "pnum"]
FONTS = [
    ("funnel-display-latin.woff2", "funnel-display-latin.woff2", {"wght": (400, 700)}, FUNNEL_FEATURES),
    ("funnel-sans-latin.woff2", "funnel-sans-latin.woff2", {"wght": (400, 700)}, FUNNEL_FEATURES),
    ("martian-mono-latin.woff2", "martian-mono-latin.woff2", {"wght": (400, 700)}, ["ccmp", "locl"]),
]


def codepoints(spec):
    points = []
    for part in spec.replace("U+", "").split(","):
        start, _, end = part.partition("-")
        points.extend(range(int(start, 16), int(end or start, 16) + 1))
    return points


def main(src_dir):
    for src, dst, limits, features in FONTS:
        font = TTFont(os.path.join(src_dir, src))
        if limits:
            font = instancer.instantiateVariableFont(font, limits, updateFontNames=False)
            # Round-trip once so the subsetter sees fully loaded tables
            buffer = io.BytesIO()
            font.save(buffer)
            buffer.seek(0)
            font = TTFont(buffer)
        options = subset.Options()
        options.flavor = "woff2"
        options.layout_features = features
        options.name_IDs = ["*"]
        options.notdef_outline = True
        options.hinting = False
        options.desubroutinize = True
        subsetter = subset.Subsetter(options)
        subsetter.populate(unicodes=codepoints(LATIN))
        subsetter.subset(font)
        font.flavor = "woff2"
        path = os.path.join(OUT, dst)
        font.save(path)
        print(f"{dst}: {os.path.getsize(path) / 1024:.1f} KB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
