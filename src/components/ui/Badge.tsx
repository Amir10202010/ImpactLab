import type { ReactNode } from "react";

/**
 * Small pill label with a live "pulse" dot — used for eyebrow tags
 * like "Медицинские инновации • Казахстан".
 */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium tracking-wide text-muted backdrop-blur">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
      </span>
      {children}
    </span>
  );
}
