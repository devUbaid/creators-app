import type { ReactNode } from "react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

interface StatTileProps {
  label: string;
  icon: Icon;
  value: ReactNode;
  // smaller text for long values like a link
  small?: boolean;
  children: ReactNode;
}

export function StatTile({ label, icon: TileIcon, value, small, children }: StatTileProps) {
  return (
    <section aria-label={label} className="min-w-0 rounded-lg border border-border-default p-4">
      <p className="flex items-start gap-2.5 text-caption leading-4 text-text-primary">
        <TileIcon aria-hidden="true" size={16} className="shrink-0" />
        {label}
      </p>
      <p className={cn("mt-2 break-words font-semibold text-text-strong", small ? "py-1 text-[17px] leading-6" : "text-[26px] leading-8")}>
        {value}
      </p>
      <p className="mt-2 text-chip font-normal text-text-muted">{children}</p>
    </section>
  );
}
