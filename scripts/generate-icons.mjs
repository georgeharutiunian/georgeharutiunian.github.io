/**
 * Generates the favicon and app icons from George's cartoon portrait into /public.
 * Run with `npm run icons` after replacing scripts/icon/george-cartoon.webp (the files are
 * committed), then bump `iconVersion` in src/config.ts, or browsers keep their saved icons.
 *   favicon.ico (16/32/48), icon-192.png, icon-512.png: the portrait on a clear background
 *   apple-touch-icon.png (180), icon-maskable-512.png: on a navy square (those need a fill)
 * The source is a sticker on a transparent background. It is cleaned first: faint specks
 * around it are dropped and its edge is kept smooth.
 */
import path from "node:path";
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const pub = (f) => path.join(root, "public", f);
const SOURCE = path.join(root, "scripts/icon/george-cartoon.webp");
const NAVY = { r: 13, g: 27, b: 42, alpha: 1 };

/** Clean the sticker and crop it to a transparent square, as a PNG buffer. */
async function cleanSticker() {
  const { data, info } = await sharp(SOURCE)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const n = w * h;

  // Alpha: near-clear specks become clear, the nearly opaque body becomes fully opaque,
  // and the anti-aliased edge in between is stretched to the full range.
  const LOW = 10;
  const HIGH = 250;
  for (let i = 0; i < n; i++) {
    const a = data[i * 4 + 3];
    data[i * 4 + 3] = a <= LOW ? 0 : a >= HIGH ? 255 : Math.round(((a - LOW) / (HIGH - LOW)) * 255);
  }

  // Keep only the largest connected shape (the portrait), drop anything else.
  const label = new Int32Array(n).fill(-1);
  const sizes = [];
  const stack = [];
  for (let start = 0; start < n; start++) {
    if (label[start] !== -1 || data[start * 4 + 3] === 0) continue;
    const id = sizes.length;
    let size = 0;
    label[start] = id;
    stack.push(start);
    while (stack.length) {
      const p = stack.pop();
      size++;
      const x = p % w;
      const y = (p - x) / w;
      for (const q of [x > 0 && p - 1, x < w - 1 && p + 1, y > 0 && p - w, y < h - 1 && p + w]) {
        if (q !== false && label[q] === -1 && data[q * 4 + 3] !== 0) {
          label[q] = id;
          stack.push(q);
        }
      }
    }
    sizes.push(size);
  }
  const keep = sizes.reduce((best, size, id) => (size > sizes[best] ? id : best), 0);
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let p = 0; p < n; p++) {
    if (label[p] !== keep) {
      data[p * 4 + 3] = 0;
      continue;
    }
    const x = p % w;
    const y = (p - x) / w;
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }

  // Crop to the portrait and centre it on a transparent square.
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const side = Math.max(cropW, cropH);
  const cropped = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .png()
    .toBuffer();
  return sharp({
    create: { width: side, height: side, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      {
        input: cropped,
        left: Math.round((side - cropW) / 2),
        top: Math.round((side - cropH) / 2),
      },
    ])
    .png()
    .toBuffer();
}

const sticker = await cleanSticker();

/** The portrait at `size`, filling `scale` of the square, on a clear or navy background. */
async function render(size, { scale = 1, background = null } = {}) {
  const inner = Math.round(size * scale);
  let art = sharp(sticker).resize(inner, inner, { kernel: "lanczos3" });
  if (size <= 32) art = art.sharpen({ sigma: 0.5 });
  const offset = Math.round((size - inner) / 2);
  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: background ?? { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: await art.png().toBuffer(), left: offset, top: offset }])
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

/** Flat cartoon colours compress well to a palette PNG, about a third of the size. */
const compact = async (png) =>
  sharp(await png)
    .png({ palette: true, quality: 95, effort: 10, compressionLevel: 9 })
    .toBuffer();

const ico = [];
for (const size of [16, 32, 48]) ico.push({ size, png: await render(size) });
await writeFile(pub("favicon.ico"), toIco(ico));
await writeFile(pub("icon-192.png"), await compact(render(192)));
await writeFile(pub("icon-512.png"), await compact(render(512)));
await writeFile(
  pub("apple-touch-icon.png"),
  await compact(render(180, { scale: 0.84, background: NAVY })),
);
// Maskable: the portrait stays inside the central safe circle (80% of the width)
await writeFile(
  pub("icon-maskable-512.png"),
  await compact(render(512, { scale: 0.7, background: NAVY })),
);
console.log("Icons written to /public");
