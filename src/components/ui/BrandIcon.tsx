import type { CSSProperties } from "react";
import { siTelegram, siWhatsapp } from "simple-icons";
import { cn } from "./cn";

type IconProps = { className?: string };

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path d={siWhatsapp.path} fill="currentColor" />
    </svg>
  );
}

export function TelegramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path d={siTelegram.path} fill="currentColor" />
    </svg>
  );
}

/** LinkedIn's official [in] logo (from LinkedIn's brand kit), monochrome. */
export function LinkedInIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("logo-mono shrink-0", className)}
      style={
        {
          width: Math.round((size * 635) / 540),
          height: size,
          "--logo": "url(/logos/tools/linkedin-sales-navigator.png)",
        } as CSSProperties
      }
    />
  );
}
