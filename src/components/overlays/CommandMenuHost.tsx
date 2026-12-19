"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { OPEN_COMMAND_MENU } from "@/lib/ui-events";

const CommandMenuDialog = lazy(() => import("./CommandMenuDialog"));

/** Listens for ⌘K / Ctrl+K and loads the command menu (cmdk) only when first needed. */
export function CommandMenuHost({ hasCv, showVideo }: { hasCv: boolean; showVideo: boolean }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
      }
    };
    const onOpen = () => {
      setLoaded(true);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_MENU, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, onOpen);
    };
  }, []);

  if (!loaded) return null;
  return (
    <Suspense fallback={null}>
      <CommandMenuDialog open={open} onOpenChange={setOpen} hasCv={hasCv} showVideo={showVideo} />
    </Suspense>
  );
}
