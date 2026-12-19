/**
 * Generates the favicon and app icons (a gold line portrait of George on navy) into /public.
 * Run with `npm run icons` after changing scripts/icon/*.svg (the files are committed).
 *   favicon.ico (16/32/48), apple-touch-icon.png (180), icon-192.png, icon-512.png,
 *   icon-maskable-512.png
 * 16 and 32 px use portrait-small.svg (bolder, fewer details); bigger sizes use portrait.svg.
 * Then bump `iconVersion` in src/config.ts, or browsers keep showing their saved old icons.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const pub = (f) => path.join(root, "public", f);
const NAVY = "#0D1B2A";

/** The drawing inside an SVG file, without its outer <svg> tag or comments. */
async function drawing(file) {
  const svg = await readFile(path.join(root, "scripts/icon", file), "utf8");
  return svg
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "");
}

const full = await drawing("portrait.svg");
const small = await drawing("portrait-small.svg");

/**
 * shape: "rounded" (transparent corners, like the tab icon) | "square" (full bleed, for
 * platforms that apply their own mask). scale shrinks the drawing toward the centre.
 */
async function render(size, { art = full, shape = "rounded", scale = 1 } = {}) {
  const radius = shape === "rounded" ? (size <= 32 ? 120 : 146) : 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <rect width="640" height="640" rx="${radius}" fill="${NAVY}"/>
    <g transform="translate(320 320) scale(${scale}) translate(-320 -320)">${art}</g>
  </svg>`;
  // Draw at four times the size, then scale down, for clean edges at small sizes.
  const big = Math.max(size * 4, 256);
  return sharp(Buffer.from(svg), { density: (72 * big) / 640 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Packs PNG images into an .ico (PNG-compressed entries). */
function toIco(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt8(0, e + 2);
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(png.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.png)]);
}

const ico = [
  { size: 16, png: await render(16, { art: small }) },
  { size: 32, png: await render(32, { art: small }) },
  { size: 48, png: await render(48) },
];
await writeFile(pub("favicon.ico"), toIco(ico));
await writeFile(pub("apple-touch-icon.png"), await render(180, { shape: "square", scale: 0.92 }));
await writeFile(pub("icon-192.png"), await render(192));
await writeFile(pub("icon-512.png"), await render(512));
// Maskable: the drawing stays inside the central safe circle (80% of the width)
await writeFile(pub("icon-maskable-512.png"), await render(512, { shape: "square", scale: 0.78 }));
console.log("Icons written to /public");
