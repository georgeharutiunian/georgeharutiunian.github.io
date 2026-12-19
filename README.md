# georgeharutiunian.github.io

George Harutyunyan - Full-Cycle Account Executive | Portfolio website

Live: https://georgeharutiunian.github.io

One-page site built with Next.js (static export), TypeScript, Tailwind CSS, GSAP, Lenis and
Motion. It deploys to GitHub Pages through GitHub Actions on every push to `main`.

## How to edit content and redeploy

1. Open `src/content/profile.ts` on GitHub (or locally). All text, numbers, links, dates and section headings live there.
2. Edit the text you need, keeping the same structure (quotes, commas, brackets).
3. To swap files, replace `public/George-Harutyunyan-CV.pdf` or `public/images/george-headshot.jpg` (then run `npm run images`).
4. Commit to a branch and open a pull request; check the build passes.
5. Merge into `main`: GitHub Actions rebuilds and the live site updates in about 2 minutes.

## Run it locally

```bash
npm install
npm run dev
```

Other commands: `npm run lint`, `npm run typecheck`, `npm run build` (static site in `out/`),
`npm run factcheck` (checks every number on the built page against `profile.ts`),
`npm run images` (re-crops and treats the photos), `npm run icons` (favicon and app icons).

## Settings

No secrets are needed. The Formspree form ID (`xpprrlqy`) and GoatCounter code
(`georgeharutiunian`) are defaults in `src/config.ts`; environment variables
`NEXT_PUBLIC_FORMSPREE_ID` and `NEXT_PUBLIC_GOATCOUNTER_CODE` override them (see `.env.example`).
An empty Formspree ID hides the form; an empty GoatCounter code turns analytics off.

To add the intro video later, paste a Loom or YouTube link into `videoUrl` in `profile.ts`.
The Video section and its nav link appear automatically.

## Logos

Tool and employer logos are real brand files, shown in one monochrome style and in full
color on hover.

- simple-icons package: HubSpot, Aircall, Brevo, Claude, plus the WhatsApp and Telegram icons.
- Official websites or brand kits, saved in `public/logos/`: Salesforce (salesforce.com),
  Apollo (apollo.io), Clay (clay.com press kit), Lemlist (lemlist.com), Instantly
  (instantly.ai), Gong (gong.io), ZoomInfo (zoominfo.com), LinkedIn (brand.linkedin.com,
  used for LinkedIn Sales Navigator), 10Web (10web.io), Solicy (solicy.net), TCO (TCO's website).
- `*-mono.svg` files are masks made from the originals by `scripts/build-logos.mjs` (white
  text knocked out so the monochrome version keeps its shape). `zoominfo-light.svg` is the
  ZoomInfo logo with its white wordmark set to black, for the light hover state.
- Zocdoc: no official file yet, so the site shows a text wordmark. Add
  `public/logos/employers/zocdoc.svg` and register it in `src/components/ui/logos.ts`.

See `CLAUDE.md` for the full rules, design tokens and motion guidelines.
