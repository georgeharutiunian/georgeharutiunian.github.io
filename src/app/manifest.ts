import type { MetadataRoute } from "next";
import { iconUrl } from "@/config";
import { identity } from "@/content/profile";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${identity.name} · ${identity.title}`,
    short_name: identity.firstName,
    description: identity.availability,
    start_url: "/",
    display: "browser",
    background_color: "#0D1B2A",
    theme_color: "#0D1B2A",
    icons: [
      { src: iconUrl("icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
      { src: iconUrl("icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: iconUrl("icon-maskable-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
