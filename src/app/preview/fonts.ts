import localFont from "next/font/local";

// Preview only: the three font pairings on the directions board.
// Each pairing reuses the site's variable names, so the page's styles pick them up.

export const aDisplay = localFont({
  src: [{ path: "../fonts/preview/gloock.woff2", weight: "400", style: "normal" }],
  variable: "--font-fraunces",
  display: "swap",
});
export const aSans = localFont({
  src: [{ path: "../fonts/preview/ysabeau-office.woff2", weight: "1 1000", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});
export const aMono = localFont({
  src: [{ path: "../fonts/preview/chivo-mono.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
});

export const bDisplay = localFont({
  src: [{ path: "../fonts/preview/funnel-display.woff2", weight: "300 800", style: "normal" }],
  variable: "--font-fraunces",
  display: "swap",
});
export const bSans = localFont({
  src: [{ path: "../fonts/preview/funnel-sans.woff2", weight: "300 800", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});
export const bMono = localFont({
  src: [{ path: "../fonts/preview/martian-mono.woff2", weight: "100 800", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
});

export const cDisplay = localFont({
  src: [{ path: "../fonts/preview/hedvig-letters-serif.woff2", weight: "400", style: "normal" }],
  variable: "--font-fraunces",
  display: "swap",
});
export const cSans = localFont({
  src: [{ path: "../fonts/preview/wix-madefor-text.woff2", weight: "400 800", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});
export const cMono = localFont({
  src: [{ path: "../fonts/preview/sometype-mono.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
});
