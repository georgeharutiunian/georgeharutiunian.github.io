import { siAircall, siBrevo, siClaude, siHubspot } from "simple-icons";
import type { ToolId } from "@/content/profile";

/**
 * Where each logo comes from.
 * - "si": a single-path mark in a 24x24 box: simple-icons (HubSpot, Aircall, Brevo,
 *   Claude) or a mark traced from the official file (Codex).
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
  // Codex: traced from the official Codex app icon on openai.com/codex (24x24 viewBox).
  codex: {
    kind: "si",
    path: "M12.95 23.97C11.78 23.83 10.58 23.32 9.76 22.64C9.35 22.29 9.4 22.3 8.14 22.41C6.31 22.58 4.38 21.79 3.12 20.36C2.04 19.14 1.47 17.42 1.62 15.86C1.65 15.6 1.68 15.23 1.69 15.05L1.71 14.71L1.45 14.4C0.76 13.57 0.32 12.67 0.09 11.6C-0.01 11.12-0.01 9.75 0.09 9.27C0.51 7.38 1.71 5.82 3.39 4.99C3.65 4.87 3.98 4.72 4.12 4.68C4.47 4.56 4.49 4.54 4.61 4.18C5.1 2.7 6.26 1.37 7.68 0.65C9.86-0.44 12.57-0.1 14.39 1.51L14.63 1.71L14.95 1.69C15.12 1.67 15.37 1.65 15.49 1.63C16.09 1.52 17.21 1.6 17.9 1.79C20.71 2.55 22.66 5.32 22.38 8.14C22.35 8.4 22.32 8.77 22.31 8.95L22.29 9.29L22.55 9.6C23.24 10.42 23.68 11.33 23.91 12.36C24.02 12.89 24.01 14.25 23.89 14.81C23.42 16.91 21.92 18.61 19.94 19.31C19.53 19.45 19.51 19.47 19.37 19.9C18.7 21.91 16.83 23.51 14.7 23.9C14.37 23.97 13.24 24.01 12.95 23.97ZM17.63 16.22C18.03 16.08 18.22 15.8 18.22 15.35C18.22 14.87 18.02 14.6 17.6 14.47C17.32 14.39 12.85 14.39 12.58 14.47C12.15 14.6 11.96 14.87 11.96 15.35C11.96 15.82 12.15 16.09 12.56 16.22C12.81 16.3 17.42 16.3 17.63 16.22ZM7.04 16.16C7.2 16.09 7.39 15.9 7.56 15.61C8.09 14.71 9.29 12.64 9.34 12.52C9.38 12.42 9.39 12.29 9.38 12.08C9.36 11.79 9.35 11.76 9.06 11.25C8.9 10.95 8.46 10.17 8.1 9.5C7.73 8.84 7.38 8.24 7.31 8.17C7.04 7.88 6.46 7.83 6.13 8.06C5.86 8.25 5.77 8.46 5.79 8.87L5.8 9.21L6.61 10.65C7.05 11.44 7.41 12.11 7.41 12.14C7.41 12.17 7.11 12.71 6.75 13.34C5.77 15.02 5.78 15.0 5.78 15.33C5.78 15.48 5.8 15.64 5.82 15.7C5.87 15.84 6.1 16.08 6.24 16.14C6.38 16.21 6.88 16.21 7.04 16.16Z",
    hex: "7587FF",
    label: true,
  },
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
