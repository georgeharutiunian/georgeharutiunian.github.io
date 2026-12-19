"use client";

import { Copy } from "lucide-react";
import { links } from "@/content/profile";
import { copyEmail } from "@/lib/clipboard";
import { cn } from "@/components/ui/cn";

export function CopyEmailButton({
  className,
  label = "Copy email",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => copyEmail(links.email)}
      className={cn("btn btn-outline", className)}
      aria-label={`${label}: ${links.email}`}
    >
      <Copy aria-hidden="true" className="size-4" />
      {label}
    </button>
  );
}
