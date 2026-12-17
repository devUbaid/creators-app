import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PageContainerProps {
  title: string;
  subtitle?: string;
  /** Right-aligned slot next to the title (e.g. "Manage availability & Pricing"). */
  actions?: ReactNode;
  /** `intro` is the C0 frame, whose content starts 6px further right than the other bookings pages. */
  variant?: "default" | "intro";
  children: ReactNode;
}

/** Page header (title + subtitle) and the standard content gutters of the signed-in area. */
export function PageContainer({ title, subtitle, actions, variant = "default", children }: PageContainerProps) {
  return (
    <div
      className={cn(
        "px-4 pb-16 pt-6 sm:px-8",
        variant === "intro" ? "lg:pl-10 lg:pr-[41px] lg:pt-[39px]" : "lg:pl-[34px] lg:pr-10 lg:pt-8",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h1
            className={cn(
              "text-title-lg text-text-strong",
              variant === "intro" && "lg:text-page-title lg:leading-10",
              variant === "default" && "lg:mb-1",
            )}
          >
            {title}
          </h1>
          {subtitle ? <p className="text-body-sm text-text-secondary">{subtitle}</p> : null}
        </div>
        {actions ? <div className={variant === "default" ? "lg:mt-[7px]" : undefined}>{actions}</div> : null}
      </div>
      {children}
    </div>
  );
}
