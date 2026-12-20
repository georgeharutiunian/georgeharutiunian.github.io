# CLAUDE.md: George Harutyunyan's portfolio site

One-page portfolio for George Harutyunyan (Full-Cycle Account Executive). Goal: land a remote
AE role in SaaS/AI first, SDR/BDR second. Live at https://georgeharutiunian.github.io.

@AGENTS.md

## Hard rules

1. **Never invent facts.** Every number, title, date, company, client and tool comes from
   `src/content/profile.ts`, which was written only from George's brief. No awards, rankings,
   testimonials, client logos, percentages or tools that aren't there. Missing content gets a
   `TODO(George)` comment, never a guess. `npm run factcheck` must pass after every build.
2. Keywords (AE/SDR terms, tools) read naturally. No hidden text, keyword blocks or stuffing.
3. Voice: first person, short sentences, plain confident English. Never use "results-driven",
   "passionate", "synergy", "leverage", "rockstar", "ninja".
4. **All content lives in `src/content/profile.ts`.** Components only read from it. That
   includes section headings (`sectionCopy`) and contact links; derive, never retype.
5. Accessibility and speed matter as much as looks. Animations never hide content from screen
   readers, never block keyboard use, never shift layout. One `<h1>` on the page.
6. Don't change repo settings or visibility. Don't push secrets (there are none: the Formspree ID
   and GoatCounter code are public).

## Where things are

| What | Where |
| --- | --- |
| All text, numbers, links, section headings, `videoUrl`, `cvPath`, photo settings | `src/content/profile.ts` |
| Formspree ID / GoatCounter code (env vars override) | `src/config.ts`, `.env.example` |
| Page order | `src/app/page.tsx` |
| Fonts, metadata, JSON-LD, theme, boot script | `src/app/layout.tsx` |
| Self-hosted font files (trimmed, OFL) | `src/app/fonts/` (rebuild with `scripts/subset-fonts.py`) |
| Design tokens and all custom CSS | `src/app/globals.css` |
| Sections | `src/components/sections/` |
| Nav, footer, theme toggle, reduce-motion switch, dialog focus trap | `src/components/site/` |
| ⌘K menu, recruiter view (`#recruiter`, printable) | `src/components/overlays/` |
| Scroll motion, all screens (no libraries) | `src/components/motion/scroll-lite.ts` |
| Desktop extras (Lenis, pinned pipeline; GSAP, lazy) | `src/components/motion/runtime.ts` |
| Tool / employer logo registry | `src/components/ui/logos.ts`, files in `public/logos/` |
| Social image (built at build time) | `src/app/og-image.png/route.tsx` |
| Favicon and app icons (George's cartoon) | source `scripts/icon/george-cartoon.webp`, files in `public/` (`npm run icons`) |
| CV | `public/George-Harutyunyan-CV.pdf` (if missing: buttons hide, build warns) |

## Design system: "Boardroom"

Premium and calm: navy space, ivory text, gold only for what matters (numbers, progress,
primary actions). No purple/blue AI gradients, neon glows or glassmorphism.

| Token | Dark (default) | Light |
| --- | --- | --- |
| `--bg` | `#0D1B2A` | `#F7F3EA` |
| `--surface` | `#16263A` | `#FFFFFF` |
| `--surface-2` | `#1E3149` | `#EFE9DC` |
| `--text` | `#F4EFE6` | `#0D1B2A` |
| `--text-muted` | `#9AA7B8` | `#4A5868` |
| `--border` | `rgba(244,239,230,0.10)` | `rgba(13,27,42,0.12)` |
| `--gold` | `#E9B44C` | `#E9B44C` |
| `--gold-text` | `#E9B44C` | `#8A5E0F` |
| `--on-gold` | `#0D1B2A` | `#0D1B2A` |
| `--success` | `#7FC8A9` | `#2F7A5B` |

- Tailwind v4 reads the tokens (`bg-bg`, `text-muted`, `text-gold-text`, `border-line`...).
- Theme: next-themes, class strategy, dark by default, remembered (`gh-theme`), no flash.
- Fonts (`next/font/local`, self-hosted, all SIL OFL): Funnel Display (headings, name), Funnel
  Sans (UI/body; its figures are tabular by default), Martian Mono (numbers and labels). About
  46 KB in total: Latin only, weights 400–700, only the features we use (`scripts/subset-fonts.py`,
  details in `src/app/fonts/README.md`). Martian Mono runs wide: keep big numbers on one line
  (`whitespace-nowrap`) and check phones when adding mono text. Never Inter, Fraunces, Playfair,
  Poppins, Montserrat, Roboto, Geist or other overused fonts.
- Hero ("Cover"): the round headshot in the middle, the four headline numbers around it as cover
  lines (≥1024px; a ruled row below on phones and tablets), the name underneath, on one line
  from 640px (40px on phones, 96px on desktop, 25% under the old size). Sizes live in the
  `.cover` CSS variables. On desktop the photo shrinks on short screens (`100svh - 35rem`) so
  the name, pitch and buttons fit the first screen.
- Site icon: George's own cartoon portrait (navy hair, gold outline), a sticker on a clear
  background in the tab; on a navy square for the iPhone and Android home screen icons. Never
  initials or a monogram ("GH" is gone everywhere). After `npm run icons`, bump `iconVersion`
  in `src/config.ts`: browsers keep old tab icons until the icon URL changes.
- Layout: ~1200px max width (`container-site`), section padding 120px+ desktop / 72px mobile
  (`section-pad`). Cards: surface, 1px border, 16px radius, gold top hairline on hover.
- Icons: lucide-react. Tool logos: real logos only (simple-icons or official files), shown
  monochrome (ivory on dark, navy on light) and full color on hover. Text chip only if no logo.
- Texture: a faint grid under 2% opacity, CSS only (`.page-texture`, faded by a gradient layer,
  no mask-image).
- WCAG AA contrast. Avoid small `--success` text on `--surface-2` in light mode (4.28:1).
- Photos: never change site colors for photos. `npm run images` bakes a navy→ivory split-tone
  into the B&W photos; CSS adds the vignette, film grain and thin gold rings (`.photo-frame`).
  Only the cropped headshot (`george-headshot-crop.*`, crop x 113–798, y 0–685) is used; never
  the original.

## Motion rules

- `MotionRuntime` starts after first paint (idle callback). Every screen gets `scroll-lite.ts`:
  section reveals, quota bars, timeline line and hero parallax (the photo and its cover lines)
  with IntersectionObserver + rAF,
  no libraries. Desktops (≥1024px) also lazy-load `runtime.ts` in its own chunk: Lenis (fine
  pointers only) and the GSAP + ScrollTrigger pinned pipeline. Motion (`motion/react`) is for
  micro-interactions only.
- Animate transform and opacity only. No animation library in the hero's critical path: the
  intro (≤1.2s, first visit per session) is pure CSS.
- Reduced motion (OS setting or footer switch, `gh-reduce-motion`) turns off Lenis, pinning,
  scrubbing, parallax, tilt and the confetti burst, and shows final states.
- States hidden for animation are scoped to `html.motion`, so no JS = everything visible.
  Screen readers always get final values (counters have sr-only text).

## Performance and accessibility notes

- Lighthouse mobile target: Performance ≥ 90, the rest 100 (measure with gzip, as GitHub Pages
  serves it: `npx serve out`). The hero headshot (phones) and pitch are the LCP candidates: both
  are visible from the first frame (transform-only intro) and the headshot is preloaded with high
  priority. Don't add font files or scripts to the critical path; GoatCounter loads `lazyOnload`.
- Below 1024px, sections after the hero use `content-visibility: auto` (desktop keeps full layout
  for the pin). Full-page screenshots must scroll and stitch, or off-screen sections look blank.
- The recruiter view renders its content on first open; marquee copies are added client-side
  to fill wide screens (`Marquee.tsx`).
- Dialogs are native `<dialog>` + `showModal()`. `DialogFocusTrap` wraps Tab inside the open
  one. Open the recruiter view with `openRecruiterView()` (pushState, so focus returns to the
  trigger on close), never by assigning `location.hash`.
- In-page links scroll without changing the URL: on every URL change Chrome first shows the
  tab icon it saved for that URL, so old icons flashed in the tab. Only the recruiter view
  changes it (`#recruiter`).
- `html, body { overscroll-behavior-x: none }` stops Chrome's trackpad swipe-back: a slightly
  sideways scroll on a Mac took visitors back to their previous page. Keep it.
- Conditional class names: always use `cn()`. Don't build them with template strings: the
  Prettier Tailwind plugin strips the leading space in the conditional part, which glues two
  classes into one invalid class.

## Commands

```bash
npm run dev         # local dev server
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # static export to ./out (runs the asset check first)
npm run factcheck   # numbers/dates on the built page vs profile.ts
npm run images      # re-crop and treat the photos (sharp)
npm run icons       # regenerate favicon and app icons
python3 scripts/subset-fonts.py <dir>   # re-trim the font files (needs fonttools + brotli)
```

## Deploy

GitHub Pages deploys from GitHub Actions (`.github/workflows/deploy.yml`) on every push to
`main`: install → lint → typecheck → build → configure-pages → upload `out/` → deploy-pages.
Static export settings: `output: "export"`, `images.unoptimized`, `trailingSlash: true`, no
`basePath`, `public/.nojekyll`. Work on a branch, open a PR, merge to `main` to deploy.

## Analytics

GoatCounter (`georgeharutiunian`), production only. Events: `cv-download`, `calendly-click`,
`email-copy`, `form-submit`, `recruiter-view-open` (via `data-track` or `track()`).

## Open items (TODO(George))

- `src/content/profile.ts`: add a real figure for the Demo pipeline stage, if there is one.
- `src/components/ui/logos.ts`: add the official Zocdoc logo (`public/logos/employers/zocdoc.svg`).
