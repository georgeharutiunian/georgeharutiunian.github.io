# Fonts

Self-hosted with `next/font/local` (see `src/app/layout.tsx`). All three are licensed under the
[SIL Open Font License 1.1](https://openfontlicense.org): Fraunces (The Fraunces Project Authors),
Inter (The Inter Project Authors), JetBrains Mono (The JetBrains Mono Project Authors). Full text and copyright notices: `OFL.txt`.

They are Google Fonts' Latin subsets, trimmed for speed with `scripts/subset-fonts.py`:

| File | Kept | Removed |
| --- | --- | --- |
| `fraunces-latin.woff2` | optical size (9–144), weight 300–700 | SOFT axis, fixed at 50 |
| `inter-latin.woff2` | weight 100–900 | unused OpenType features |
| `jetbrains-mono-latin.woff2` | weight 100–800 | code ligatures |

Characters outside the Latin range fall back to system fonts.
