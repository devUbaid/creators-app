import { ArrowLeftIcon } from "@/components/icons";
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

/** The 560px auth card (Figma "Auth Card"): radius 24, 1px Border/Default, Elevation/MD. `narrow` = 440px (3f). */
export function AuthCard({ children, className, narrow }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return (
    <div
      className={cn(
        "mx-auto w-full overflow-hidden rounded-2xl border border-border-default bg-surface-raised shadow-elevation-md",
        narrow ? "max-w-[440px]" : "max-w-[560px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Back arrow at the top of steps 3b–3e. */
export function BackButton({ onClick, label = "Back" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="-m-1 block rounded-sm p-1 text-text-secondary transition-colors hover:text-text-primary"
    >
      <ArrowLeftIcon size={16} />
    </button>
  );
}

/** Grey chip that repeats the email the user entered, with an "Edit" action. */
export function EmailChip({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="mt-6 flex h-14 items-center justify-between rounded-md bg-surface-muted px-4 pt-0.5">
      <span className="min-w-0 truncate text-body text-text-primary">{email}</span>
      <button type="button" onClick={onEdit} className="ml-3 shrink-0 rounded-sm text-button-lg text-text-strong hover:underline">
        Edit
      </button>
    </div>
  );
}

/** Heading + supporting line used by 3b, 3c and the recovery steps. */
export function StepHeading({ id, title, description }: { id: string; title: string; description: ReactNode }) {
  return (
    <>
      <h2 id={id} className="mt-6 text-subheading-md text-text-primary">
        {title}
      </h2>
      <p className="mt-[5px] text-body text-text-secondary">{description}</p>
    </>
  );
}
