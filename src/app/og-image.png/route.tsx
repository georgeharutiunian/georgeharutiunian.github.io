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

const font = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

export async function GET() {
  const [fraunces, inter, interMedium, mono] = await Promise.all([
    font("fraunces", "fraunces-latin-600-normal.woff"),
    font("inter", "inter-latin-400-normal.woff"),
    font("inter", "inter-latin-500-normal.woff"),
    font("jetbrains-mono", "jetbrains-mono-latin-500-normal.woff"),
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
        backgroundImage: `radial-gradient(circle at 78% 30%, rgba(233,180,76,0.12), rgba(13,27,42,0) 45%)`,
        color: IVORY,
        fontFamily: "Inter",
        padding: "64px 72px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 700, height: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 46,
              height: 46,
              borderRadius: 12,
              border: `1.5px solid ${GOLD}`,
              color: GOLD,
              fontFamily: "Fraunces",
              fontSize: 22,
            }}
          >
            GH
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 18,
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
            fontFamily: "Fraunces",
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: -2.5,
          }}
        >
          <span>{identity.firstName}</span>
          <span>{identity.lastName}</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 22,
            fontFamily: "Fraunces",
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
                  fontFamily: "JetBrains Mono",
                  fontSize: 54,
                  lineHeight: 1,
                  color: GOLD,
                  letterSpacing: -2,
                }}
              >
                {r.attainment}%
              </span>
              <span
                style={{
                  marginTop: 10,
                  fontFamily: "JetBrains Mono",
                  fontSize: 16,
                  color: MUTED,
                  letterSpacing: 2,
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
                style={{ fontFamily: "JetBrains Mono", fontSize: 36, lineHeight: 1, color: IVORY }}
              >
                {closedText}
              </span>
              <span
                style={{
                  marginTop: 10,
                  fontFamily: "JetBrains Mono",
                  fontSize: 16,
                  color: MUTED,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                Closed
              </span>
            </div>
          ) : null}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          position: "absolute",
          right: 76,
          top: 128,
          width: 300,
          height: 375,
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: -14,
            top: -14,
            width: 328,
            height: 403,
            borderRadius: 30,
            border: "1.5px solid rgba(233,180,76,0.6)",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 300,
            height: 375,
            borderRadius: 22,
            overflow: "hidden",
            background: SURFACE,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser
            <img
              src={photo}
              alt=""
              width={375}
              height={375}
              style={{ width: 375, height: 375, objectFit: "cover", marginLeft: -37 }}
            />
          ) : (
            <span style={{ fontFamily: "Fraunces", fontSize: 120, color: GOLD }}>GH</span>
          )}
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 600, style: "normal" },
        { name: "Inter", data: inter, weight: 400, style: "normal" },
        { name: "Inter", data: interMedium, weight: 500, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
