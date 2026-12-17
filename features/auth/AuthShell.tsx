import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Checkered avatar circle shown at the top of 3a. 4px squares, #fafafa / #ebebeb. */
export function CheckerAvatar() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto size-18 rounded-full"
      style={{
        backgroundColor: "#fafafa",
        backgroundImage:
          "conic-gradient(#ebebeb 25%, transparent 0 50%, #ebebeb 0 75%, transparent 0)",
        backgroundSize: "8px 8px",
        backgroundPosition: "1.5px 1.5px",
      }}
    />
  );
}

/** The 560px auth card (Figma "Auth Card"): radius 24, 1px Border/Default, Elevation/MD. */
export function AuthCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[560px] overflow-hidden rounded-2xl border border-border-default bg-surface-raised shadow-elevation-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
