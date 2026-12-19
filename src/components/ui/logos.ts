import { siAircall, siBrevo, siClaude, siHubspot } from "simple-icons";
import type { ToolId } from "@/content/profile";

/**
 * Where each logo comes from.
 * - "si": simple-icons (HubSpot, Aircall, Brevo, Claude).
 * - "file": official files saved in /public/logos/tools (see README for sources).
 *   `mono` is the mask used for the monochrome state; `color` is the original,
 *   shown in full color on hover. `ratio` is width / height of the artwork.
 * `label`: show the tool name next to the logo (icon-only marks, or marks whose
 * text is too small to read at chip size).
 */
export type LogoAsset =
  | { kind: "si"; path: string; hex: string; label: true; scale?: number }
  | {
      kind: "file";
      mono: string;
      color: string;
      ratio: number;
      label: boolean;
      /** Optical size correction so logos look balanced side by side. */
      scale?: number;
    };

export const toolLogos: Record<ToolId, LogoAsset> = {
  hubspot: { kind: "si", path: siHubspot.path, hex: siHubspot.hex, label: true },
  salesforce: {
    kind: "file",
    mono: "/logos/tools/salesforce-mono.svg",
    color: "/logos/tools/salesforce.svg",
    ratio: 205.73 / 144,
    label: true,
    scale: 1.2,
  },
  "linkedin-sales-navigator": {
    kind: "file",
    mono: "/logos/tools/linkedin-sales-navigator.png",
    color: "/logos/tools/linkedin-sales-navigator.png",
    ratio: 635 / 540,
    label: true,
    scale: 0.95,
  },
  apollo: {
    kind: "file",
    mono: "/logos/tools/apollo.svg",
    color: "/logos/tools/apollo.svg",
    ratio: 152 / 40,
    label: false,
    scale: 0.92,
  },
  clay: {
    kind: "file",
    mono: "/logos/tools/clay.svg",
    color: "/logos/tools/clay.svg",
    ratio: 209 / 66,
    label: false,
    scale: 0.92,
  },
  lemlist: {
    kind: "file",
    mono: "/logos/tools/lemlist-mono.svg",
    color: "/logos/tools/lemlist.svg",
    ratio: 805 / 200,
    label: false,
    scale: 0.92,
  },
  instantly: {
    kind: "file",
    mono: "/logos/tools/instantly.svg",
    color: "/logos/tools/instantly.svg",
    ratio: 123 / 28,
    label: false,
    scale: 0.92,
  },
  gong: {
    kind: "file",
    mono: "/logos/tools/gong.svg",
    color: "/logos/tools/gong.svg",
    ratio: 117 / 42,
    label: false,
    scale: 1,
  },
  aircall: { kind: "si", path: siAircall.path, hex: siAircall.hex, label: true },
  zoominfo: {
    kind: "file",
    mono: "/logos/tools/zoominfo-mono.svg",
    color: "/logos/tools/zoominfo-light.svg",
    ratio: 236 / 64,
    label: false,
    scale: 1.15,
  },
  brevo: { kind: "si", path: siBrevo.path, hex: siBrevo.hex, label: true },
  claude: { kind: "si", path: siClaude.path, hex: siClaude.hex, label: true },
};

export type EmployerLogo = { src: string; ratio: number; scale?: number } | null;

/** Employer logos (monochrome only). Zocdoc: no official file could be fetched. */
export const employerLogos: Record<string, EmployerLogo> = {
  "10web": { src: "/logos/employers/10web.svg", ratio: 100.997 / 27.9999 },
  solicy: { src: "/logos/employers/solicy.png", ratio: 303 / 80 },
  tco: { src: "/logos/employers/tco.png", ratio: 205 / 48, scale: 1.1 },
  // TODO(George): Zocdoc's site blocks automated downloads. Save the official
  // logo as public/logos/employers/zocdoc.svg (or .png) and add it here.
  zocdoc: null,
};
