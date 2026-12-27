import { cn } from "@/lib/utils";
import { LOGO } from "./logo-data";

/**
 * Primary horizontal logo. The mark is always Signal Orange (fill-brand);
 * the wordmark uses currentColor, so it is Deep Teal on light and White on dark.
 */
export function Logo({ className, title = "Block Position" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={`0 0 ${LOGO.width} ${LOGO.height}`} className={cn("h-10 w-auto", className)} role="img" aria-label={title}>
      <path className="fill-brand" d={LOGO.mark} />
      <path fill="currentColor" d={LOGO.wordmark} />
    </svg>
  );
}

/** The square mark on its own. Signal Orange by default; pass a text colour and `mono` for one colour. */
export function Monogram({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox={`0 0 ${LOGO.markSize} ${LOGO.markSize}`} className={cn("size-8", className)} aria-hidden focusable="false">
      <path className={mono ? undefined : "fill-brand"} fill={mono ? "currentColor" : undefined} d={LOGO.mark} />
    </svg>
  );
}
