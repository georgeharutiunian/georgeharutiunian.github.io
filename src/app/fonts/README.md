# Fonts

Self-hosted with `next/font/local` (see `src/app/layout.tsx`). All three are licensed under the
[SIL Open Font License 1.1](https://openfontlicense.org): Funnel Display and Funnel Sans (The Funnel
Project Authors, by Dicotype) and Martian Mono (The Martian Mono Project Authors, by Evil Martians).
Full text and copyright notices: `OFL.txt`.

| Role | Font | File |
| --- | --- | --- |
| Headings, name | Funnel Display | `funnel-display-latin.woff2` |
| Body, buttons | Funnel Sans | `funnel-sans-latin.woff2` |
| Numbers, labels | Martian Mono | `martian-mono-latin.woff2` |

They are the Latin variable files from Fontsource, trimmed for speed with
`scripts/subset-fonts.py` (about 46 KB for all three):

- Weights 400–700 only (the site uses 400, 450, 500 and 600).
- Funnel keeps kerning, ligatures and both figure styles. Its default figures are tabular, so
  numbers line up without extra CSS.
- Martian Mono drops its contextual alternates and fractions. Every character has the same width,
  so the quota and deal numbers line up.

Characters outside the Latin range fall back to system fonts.

The link preview image (`src/app/og-image.png/route.tsx`) needs WOFF, not WOFF2, so it reads the
static files from the `@fontsource/funnel-display`, `@fontsource/funnel-sans` and
`@fontsource/martian-mono` dev dependencies at build time.
