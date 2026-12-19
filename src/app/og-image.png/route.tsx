import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config";
import { headlineMetrics, identity, quotaResults } from "@/content/profile";

/** Social share image (Open Graph + Twitter), rendered once at build time. */
export const dynamic = "force-static";

const NAVY = "#0D1B2A";
const SURFACE = "#16263A";
const IVORY = "#F4EFE6";
const MUTED = "#9AA7B8";
const GOLD = "#E9B44C";

// Satori needs WOFF or TTF (not WOFF2), so it reads the static files from @fontsource.
const font = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

export async function GET() {
  const [display, displayMedium, sans, sansMedium, mono] = await Promise.all([
    font("funnel-display", "funnel-display-latin-400-normal.woff"),
    font("funnel-display", "funnel-display-latin-500-normal.woff"),
    font("funnel-sans", "funnel-sans-latin-400-normal.woff"),
    font("funnel-sans", "funnel-sans-latin-500-normal.woff"),
    font("martian-mono", "martian-mono-latin-500-normal.woff"),
  ]);

  // Only the cropped headshot is ever used (never the uncropped original).
  const photoFile = path.join(process.cwd(), "public/images/george-headshot-crop-og.jpg");
  const photo = existsSync(photoFile)
    ? `data:image/jpeg;base64,${(await readFile(photoFile)).toString("base64")}`
    : null;

  const closed = headlineMetrics.find((m) => m.id === "closed");
  const closedText = closed
    ? `${closed.parts[0].prefix ?? ""}${closed.parts[0].value.toFixed(closed.parts[0].decimals ?? 0)}${closed.parts[0].suffix ?? ""}`
    : "";
  const host = siteConfig.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: NAVY,
        backgroundImage: `radial-gradient(circle at 79% 50%, rgba(233,180,76,0.12), rgba(13,27,42,0) 42%)`,
        color: IVORY,
        fontFamily: "Funnel Sans",
        padding: "64px 72px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 660, height: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Martian Mono",
              fontSize: 16,
              color: MUTED,
              letterSpacing: 1,
            }}
          >
            {host}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 40,
            fontFamily: "Funnel Display",
            fontWeight: 500,
            fontSize: 82,
            lineHeight: 1,
            letterSpacing: -2,
          }}
        >
          <span>{identity.firstName}</span>
          <span>{identity.lastName}</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontFamily: "Funnel Display",
            fontSize: 34,
            color: GOLD,
          }}
        >
          {identity.title}
        </div>
        <div
          style={{ display: "flex", marginTop: 12, fontSize: 18, fontWeight: 500, color: MUTED }}
        >
          {identity.focusAreas.join("  ·  ")}
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 34, marginTop: "auto" }}>
          {quotaResults.map((r) => (
            <div key={r.company} style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: "Martian Mono",
                  fontSize: 46,
                  lineHeight: 1,
                  color: GOLD,
                  letterSpacing: -1.5,
                }}
              >
                {r.attainment}%
              </span>
              <span
                style={{
                  marginTop: 12,
                  fontFamily: "Martian Mono",
                  fontSize: 13,
                  color: MUTED,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                }}
              >
                {r.company} quota
              </span>
            </div>
          ))}
          {closedText ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                paddingLeft: 30,
                borderLeft: "1px solid rgba(244,239,230,0.18)",
              }}
            >
              <span
                style={{
                  fontFamily: "Martian Mono",
                  fontSize: 32,
                  lineHeight: 1,
                  color: IVORY,
                  letterSpacing: -1,
                }}
              >
                {closedText}
              </span>
              <span
                style={{
                  marginTop: 12,
                  fontFamily: "Martian Mono",
                  fontSize: 13,
                  color: MUTED,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                }}
              >
                Closed
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Round photo with a thin gold ring and a faint offset ring, as in the hero */}
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: 92,
          top: 150,
          width: 330,
          height: 330,
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: -6,
            top: -6,
            width: 362,
            height: 362,
            borderRadius: 999,
            border: "1.5px solid rgba(244,239,230,0.12)",
          }}
        />
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: -16,
            top: -16,
            width: 362,
            height: 362,
            borderRadius: 999,
            border: "1.5px solid rgba(233,180,76,0.6)",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 330,
            height: 330,
            borderRadius: 999,
            overflow: "hidden",
            background: SURFACE,
          }}
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser
            <img
              src={photo}
              alt=""
              width={330}
              height={330}
              style={{ width: 330, height: 330, objectFit: "cover" }}
            />
          ) : (
            <span style={{ display: "flex" }} />
          )}
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Funnel Display", data: display, weight: 400, style: "normal" },
        { name: "Funnel Display", data: displayMedium, weight: 500, style: "normal" },
        { name: "Funnel Sans", data: sans, weight: 400, style: "normal" },
        { name: "Funnel Sans", data: sansMedium, weight: 500, style: "normal" },
        { name: "Martian Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
