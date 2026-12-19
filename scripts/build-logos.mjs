/**
 * Builds the monochrome "mask" versions of the official logos.
 *
 *   node scripts/build-logos.mjs
 *
 * The site shows every logo in one monochrome color (ivory in dark mode, navy in
 * light mode) using CSS masks, and the original full-color file on hover.
 * A CSS mask only reads a logo's transparency, so logos with white parts drawn on
 * top of a colored shape (Salesforce, Lemlist, ZoomInfo) need a version where
 * those white parts are cut out. This script makes those, without redrawing
 * anything: it only swaps colors inside an SVG <mask>.
 *
 * It also makes `zoominfo-light.svg`: zoominfo.com only serves its logo with a
 * white wordmark (for dark backgrounds), so this copy uses a dark wordmark for
 * the light hover chip.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve(import.meta.dirname, "..", "public", "logos", "tools");

const viewBoxOf = (svg) => svg.match(/viewBox="([^"]+)"/)[1];

/** Wraps already-recolored shapes (white = keep, black = cut out) in a mask. */
function maskSvg(viewBox, inner) {
  const [x, y, w, h] = viewBox.split(/[\s,]+/).map(Number);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><defs><mask id="k" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}" style="mask-type:luminance"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000"/>${inner}</mask></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" mask="url(#k)"/></svg>\n`;
}

const bodyOf = (svg) =>
  svg
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .replace(/<title>[\s\S]*?<\/title>/g, "");

async function salesforce() {
  const src = await readFile(path.join(DIR, "salesforce.svg"), "utf8");
  // Cloud (.cls-3) stays, white wordmark (.cls-1/.cls-2) is cut out.
  const inner = bodyOf(src)
    .replace(/<style>[\s\S]*?<\/style>/, "")
    .replace(/class="cls-3"/g, 'fill="#fff"')
    .replace(/class="cls-1"/g, 'fill="#000" fill-rule="evenodd"')
    .replace(/class="cls-2"/g, 'fill="#000"');
  await writeFile(path.join(DIR, "salesforce-mono.svg"), maskSvg(viewBoxOf(src), inner));
}

async function lemlist() {
  const src = await readFile(path.join(DIR, "lemlist.svg"), "utf8");
  // Tile stays, white glyph on the tile is cut out, wordmark stays. Shadows dropped.
  let inner = bodyOf(src).replace(/<defs>[\s\S]*<\/defs>/, "");
  inner = inner.replace(/fill="url\(#paint0_linear_[^"]+\)"/, 'fill="#fff"');
  inner = inner.replace(/ filter="url\(#filter0_[^"]+\)"/, "");
  inner = inner.replace(/fill="url\(#paint[123]_linear_[^"]+\)"/g, 'fill="#000"');
  inner = inner.replace(/stroke="white"/g, 'stroke="#000"');
  inner = inner.replace(/fill="#222222"/g, 'fill="#fff"');
  await writeFile(path.join(DIR, "lemlist-mono.svg"), maskSvg(viewBoxOf(src), inner));
}

async function zoominfo() {
  const src = await readFile(path.join(DIR, "zoominfo.svg"), "utf8");
  const body = bodyOf(src);
  // Square stays, white glyph on the square is cut out, white wordmark stays.
  const inner = body
    .replace(/fill="#EA1B15"/, 'fill="#fff"')
    .replace(/fill="#FFFFFF"( data-cy="path_fg")/, 'fill="#000"$1');
  await writeFile(path.join(DIR, "zoominfo-mono.svg"), maskSvg(viewBoxOf(src), inner));

  // Light-background copy: same file, dark wordmark (icon unchanged).
  const fgIndex = src.indexOf('data-cy="path_fg"');
  const head = src.slice(0, fgIndex);
  const tail = src.slice(fgIndex).replace(/fill="#FFFFFF"/g, 'fill="#000000"');
  await writeFile(path.join(DIR, "zoominfo-light.svg"), head + tail);
}

await salesforce();
await lemlist();
await zoominfo();
console.log("[logos] built salesforce-mono, lemlist-mono, zoominfo-mono, zoominfo-light");
