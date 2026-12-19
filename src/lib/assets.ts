import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { cvPath, headshot, secondaryPhoto } from "@/content/profile";

const publicPath = (p: string) => path.join(process.cwd(), "public", p.replace(/^\//, ""));

/** Build-time checks for files George uploads himself. */
export const hasCv = existsSync(publicPath(cvPath));
export const hasHeadshot = existsSync(publicPath(`${headshot.base}.webp`));
export const hasSecondaryPhoto = existsSync(publicPath(`${secondaryPhoto.base}.webp`));

if (!hasCv) {
  console.warn(`\n⚠  CV not found at public${cvPath}: download buttons are hidden.\n`);
}
if (!hasHeadshot) {
  console.warn(
    `\n⚠  Cropped headshot not found (public${headshot.base}.webp): showing the "GH" placeholder. Run \`npm run images\`.\n`,
  );
}
