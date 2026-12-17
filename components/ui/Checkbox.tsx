import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  label: ReactNode;
  description?: ReactNode;
}

/** Native checkbox (keyboard + screen reader support for free) drawn as the 18px dark box from the designs. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, className, id, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descriptionId = description ? `${inputId}-description` : undefined;
  return (
    <div className={cn("flex items-start gap-2.5", className)}>
      <span className="relative mt-px flex size-[18px] shrink-0">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-describedby={descriptionId}
          className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-xs border border-border-strong bg-surface-raised checked:border-button-primary checked:bg-button-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
          {...props}
        />
        <Check
          aria-hidden="true"
          size={13}
          strokeWidth={2.25}
          className="pointer-events-none absolute left-[2.5px] top-[2.5px] text-text-inverse opacity-0 peer-checked:opacity-100"
        />
      </span>
      <div className="min-w-0">
        <label htmlFor={inputId} className="cursor-pointer text-body-sm-medium text-text-strong">
          {label}
        </label>
        {description ? (
          <p id={descriptionId} className="text-small text-text-secondary">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
});
