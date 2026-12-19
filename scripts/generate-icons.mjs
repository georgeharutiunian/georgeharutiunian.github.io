/**
 * Generates the "GH" favicon and app icons (gold on navy) into /public.
 * Run once with `npm run icons` (the files are committed).
 *   favicon.ico (16/32/48), apple-touch-icon.png (180), icon-192.png, icon-512.png,
 *   icon-maskable-512.png
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

const root = path.resolve(import.meta.dirname, "..");
const pub = (f) => path.join(root, "public", f);
const NAVY = "#0D1B2A";
const GOLD = "#E9B44C";

const fraunces = await readFile(
  path.join(root, "node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff"),
);

/** shape: "rounded" (transparent corners) | "square" (full bleed) */
async function render(size, { shape = "rounded", frame = false, scale = 0.5 } = {}) {
  const radius = shape === "rounded" ? Math.round(size * 0.22) : 0;
  const inset = Math.round(size * 0.1);
  const children = [
    h(
      "div",
      {
        key: "t",
        style: {
          display: "flex",
          fontFamily: "Fraunces",
          fontWeight: 600,
          fontSize: Math.round(size * scale),
          letterSpacing: `${-0.02 * size * scale}px`,
          color: GOLD,
          lineHeight: 1,
          marginTop: Math.round(size * 0.02),
        },
      },
      "GH",
    ),
  ];
  if (frame) {
    children.push(
      h("div", {
        key: "f",
        style: {
          position: "absolute",
          top: inset,
          left: inset,
          right: inset,
          bottom: inset,
          border: `${Math.max(1, Math.round(size / 90))}px solid ${GOLD}`,
          borderRadius: Math.round(radius * 0.55),
          opacity: 0.55,
        },
      }),
    );
  }
  const res = new ImageResponse(
    h(
      "div",
      {
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: NAVY,
          borderRadius: radius,
        },
      },
      ...children,
    ),
    {
      width: size,
      height: size,
      fonts: [{ name: "Fraunces", data: fraunces, weight: 600, style: "normal" }],
    },
  );
  return Buffer.from(await res.arrayBuffer());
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

const ico = [];
for (const size of [16, 32, 48]) {
  ico.push({
    size,
    png: await render(size, { shape: "rounded", scale: size <= 16 ? 0.52 : 0.54 }),
  });
}
await writeFile(pub("favicon.ico"), toIco(ico));
await writeFile(
  pub("apple-touch-icon.png"),
  await render(180, { shape: "square", frame: true, scale: 0.42 }),
);
await writeFile(
  pub("icon-192.png"),
  await render(192, { shape: "rounded", frame: true, scale: 0.42 }),
);
await writeFile(
  pub("icon-512.png"),
  await render(512, { shape: "rounded", frame: true, scale: 0.42 }),
);
await writeFile(pub("icon-maskable-512.png"), await render(512, { shape: "square", scale: 0.34 }));
console.log("Icons written to /public");
