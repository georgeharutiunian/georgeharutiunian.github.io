/** Visible only in `npm run dev`, never on the live site. */
export function TodoBadge({ note }: { note: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <span className="ml-2 inline-block rounded border border-dashed border-gold px-1.5 py-0.5 align-middle font-mono text-[0.625rem] tracking-wide text-gold-text">
      TODO(George): {note}
    </span>
  );
}
