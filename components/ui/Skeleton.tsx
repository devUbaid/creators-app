import { cn } from "@/lib/cn";

/** Placeholder bar, still as in the frames. Decorative: it is hidden from screen readers. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("rounded-sm bg-surface-skeleton", className)} />;
}
