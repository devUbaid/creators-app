import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { WarningIcon } from "@/components/icons";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  /** Element rendered inside the field on the right (e.g. the password eye toggle). */
  trailing?: ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, trailing, className, wrapperClassName, ...props },
  ref,
) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "block h-14 w-full rounded-md border bg-surface-raised px-3.5 text-body text-text-primary outline-none transition-colors duration-150",
          "placeholder:text-text-placeholder focus-visible:outline-none",
          invalid ? "border-border-error" : "border-border-default focus:border-text-secondary",
          trailing ? "pr-12" : null,
          className,
        )}
        {...props}
      />
      {trailing ? <div className="absolute inset-y-0 right-4 flex items-center">{trailing}</div> : null}
    </div>
  );
});

/** Inline validation message — always rendered as a live region so screen readers announce changes. */
export function FieldError({ id, children, className }: { id?: string; children?: ReactNode; className?: string }) {
  return (
    <div id={id} role="status" aria-live="polite" className={className}>
      {children ? (
        <p className="flex items-center gap-1.5 text-field-error text-text-error sm:whitespace-nowrap">
          <WarningIcon size={14} className="shrink-0" />
          <span>{children}</span>
        </p>
      ) : null}
    </div>
  );
}
