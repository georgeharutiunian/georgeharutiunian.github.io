"""
Rebuilds the trimmed web fonts in src/app/fonts/ from Google Fonts' Latin subsets.

Sources (SIL Open Font License 1.1): the "latin" woff2 files Google Fonts serves for
  - Fraunces (axes opsz, wght, SOFT)
  - Inter (wght)
  - JetBrains Mono (wght)
Download them from https://fonts.google.com (or the css2 API) into one folder, named
fraunces-latin.woff2, inter-latin.woff2 and jbmono-latin.woff2, then run:

  pip install fonttools brotli
  python scripts/subset-fonts.py <that folder>

What it does (about 209 KB -> 120 KB):
  - Fraunces: fixes SOFT at 50 ("slightly soft"), keeps optical size, keeps weights 300-700.
  - JetBrains Mono: drops the code ligatures (the site only shows numbers and labels).
  - All three: keep the same Latin character range, drop unused OpenType features.
"""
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

FONTS = [
    ("fraunces-latin.woff2", "fraunces-latin.woff2", {"SOFT": 50, "wght": (300, 700)}, ["liga", "rvrn", "kern"]),
    ("inter-latin.woff2", "inter-latin.woff2", None, ["calt", "ccmp", "locl", "tnum", "kern"]),
    ("jbmono-latin.woff2", "jetbrains-mono-latin.woff2", None, ["ccmp", "locl", "kern"]),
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
