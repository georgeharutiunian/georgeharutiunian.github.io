"use client";

import { useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { getToast, getToastServer, subscribeToast } from "@/lib/toast";

/** One polite live region for short confirmations like "Copied". */
export function Toaster() {
  const toast = useSyncExternalStore(subscribeToast, getToast, getToastServer);
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="no-print pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4"
    >
      {toast ? (
        <p
          key={toast.id}
          className="toast-in flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-text shadow-[var(--shadow-card)]"
        >
          <Check aria-hidden="true" className="size-4 text-gold-text" strokeWidth={2.5} />
          {toast.message}
        </p>
      ) : null}
    </div>
  );
}
