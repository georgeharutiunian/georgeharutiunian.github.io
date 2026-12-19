/**
 * Builds the optimized, color-treated photos used on the site.
 *
 *   npm run images
 *
 * - Main headshot: exact LinkedIn-style crop (x 113–798, y 0–685 on the
 *   908×908 original), never upscaled.
 * - Both photos get the same "Boardroom" split-tone: navy shadows, slate
 *   mid-tones, warm ivory highlights, with brightness/contrast matched.
 * - Outputs AVIF + WebP at several widths (plus one JPEG used only by the
 *   build-time Open Graph image). The original files are never modified.
 */
import sharp from "sharp";
import { mkdir, access } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const IMG = path.join(ROOT, "public", "images");

/** Split-tone gradient map: [position 0–1, hex color]. */
const STOPS = [
  [0, "#0A1622"],
  [0.45, "#5E6B79"],
  [1, "#F1E9D9"],
];

const PHOTOS = [
  {
    src: "george-headshot.jpg",
    out: "george-headshot-crop",
    // Exact crop from the brief: x 113–798, y 0–685 (685×685).
    crop: { left: 113, top: 0, width: 685, height: 685 },
    // Levels: input black, input white, gamma, output white (0–1)
    levels: { lo: 0.04, hi: 1, gamma: 1, outHi: 0.93 },
    widths: [685, 480, 320, 160],
    jpeg: true,
  },
  {
    src: "george-photo-2.jpg",
    out: "george-photo-2",
    crop: null,
    // Brighter, flatter original: stretch and darken mid-tones to match the headshot.
    levels: { lo: 0.22, hi: 0.97, gamma: 1.4, outHi: 0.93 },
    widths: [618, 400, 240],
    jpeg: false,
  },
];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

function buildLut({ lo, hi, gamma, outHi }) {
  const cols = STOPS.map(([p, c]) => [p, hex(c)]);
  const lut = new Uint8Array(256 * 3);
  for (let v = 0; v < 256; v++) {
    let x = Math.min(1, Math.max(0, (v / 255 - lo) / (hi - lo)));
    x = Math.pow(x, gamma) * outHi;
    let i = 0;
    while (i < cols.length - 2 && x > cols[i + 1][0]) i++;
    const [p0, c0] = cols[i];
    const [p1, c1] = cols[i + 1];
    const t = Math.min(1, Math.max(0, (x - p0) / (p1 - p0)));
    for (let ch = 0; ch < 3; ch++) lut[v * 3 + ch] = Math.round(c0[ch] + (c1[ch] - c0[ch]) * t);
  }
  return lut;
}

async function processPhoto(photo) {
  const input = path.join(IMG, photo.src);
  try {
    await access(input);
  } catch {
    console.warn(`[images] ${photo.src} is missing; skipping (the site shows a placeholder).`);
    return;
  }
  let pipeline = sharp(input).rotate();
  if (photo.crop) pipeline = pipeline.extract(photo.crop);
  const { data, info } = await pipeline.greyscale().raw().toBuffer({ resolveWithObject: true });
  const lut = buildLut(photo.levels);
  const rgb = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) {
    const v = data[i * info.channels];
    rgb[i * 3] = lut[v * 3];
    rgb[i * 3 + 1] = lut[v * 3 + 1];
    rgb[i * 3 + 2] = lut[v * 3 + 2];
  }
  const base = sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } });
  const full = info.width;
  for (const w of photo.widths) {
    if (w > full) continue; // never upscale
    const suffix = w === full ? "" : `-${w}`;
    const resized = base.clone().resize({ width: w, height: w, kernel: "lanczos3" });
    await resized
      .clone()
      .avif({ quality: 58, effort: 7 })
      .toFile(path.join(IMG, `${photo.out}${suffix}.avif`));
    await resized
      .clone()
      .webp({ quality: 80, effort: 6 })
      .toFile(path.join(IMG, `${photo.out}${suffix}.webp`));
  }
  if (photo.jpeg) {
    await base
      .clone()
      .resize({ width: 480, height: 480, kernel: "lanczos3" })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(path.join(IMG, `${photo.out}-og.jpg`));
  }
  console.log(
    `[images] ${photo.src} → ${photo.out} (${photo.widths.filter((w) => w <= full).join(", ")}px)`,
  );
}

await mkdir(IMG, { recursive: true });
for (const photo of PHOTOS) await processPhoto(photo);
