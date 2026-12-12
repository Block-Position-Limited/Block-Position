import { cn } from "@/lib/utils";
import { LOGO } from "./logo-data";

/** Primary horizontal lockup. Uses currentColor for the mark and wordmark. */
export function Logo({ className, title = "Block Position" }: { className?: string; title?: string }) {
  const { width, height, wmX, wmY } = LOGO.horizontal;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={cn("h-8 w-auto", className)} role="img" aria-label={title}>
      <path fill="currentColor" d={LOGO.markBody} />
      <path className="fill-signal [.surface-light_&]:fill-cobalt" d={LOGO.markAccent} />
      <path fill="currentColor" transform={`translate(${wmX} ${wmY})`} d={LOGO.wordmark} />
    </svg>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-8", className)} aria-hidden focusable="false">
      <path fill="currentColor" d={LOGO.markBody} />
      <path className="fill-signal [.surface-light_&]:fill-cobalt" d={LOGO.markAccent} />
    </svg>
  );
}
