import { cn } from "@/lib/cn";

/** Grey loading bar. Decorative: wrap groups in an element with `aria-busy` + a visually hidden status. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-sm bg-surface-skeleton", className)} />;
}
