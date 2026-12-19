/**
 * Pre-build check for files George adds himself. Never fails the build:
 * missing files only print a warning, and the site hides what depends on them.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const pub = (p) => path.join(root, "public", p);
const warn = (msg) => console.warn(`\x1b[33m⚠  ${msg}\x1b[0m`);
let warnings = 0;

const profile = readFileSync(path.join(root, "src/content/profile.ts"), "utf8");
const cvPath =
  profile.match(/export const cvPath = "([^"]+)"/)?.[1] ?? "/George-Harutyunyan-CV.pdf";

if (!existsSync(pub(cvPath))) {
  warnings++;
  warn(`CV not found at public${cvPath}. The "Download CV" buttons will be hidden.`);
}
if (!existsSync(pub("images/george-headshot-crop.webp"))) {
  warnings++;
  warn(
    existsSync(pub("images/george-headshot.jpg"))
      ? "Cropped headshot missing. Run `npm run images` to create it."
      : "Headshot not found (public/images/george-headshot.jpg). The site shows a plain placeholder.",
  );
}
if (!existsSync(pub("images/george-headshot-crop-og.jpg"))) {
  warnings++;
  warn(
    "Social image headshot missing (public/images/george-headshot-crop-og.jpg). Run `npm run images`.",
  );
}
if (
  !existsSync(pub("logos/employers/zocdoc.svg")) &&
  !existsSync(pub("logos/employers/zocdoc.png"))
) {
  warnings++;
  warn("Zocdoc logo not found in public/logos/employers/: showing a text wordmark instead.");
}

if (warnings === 0) console.log("✓ Assets: CV, headshot and logos found.");
