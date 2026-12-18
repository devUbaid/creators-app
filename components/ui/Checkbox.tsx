import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  label: ReactNode;
  description?: ReactNode;
  /** Box size in px (18 in the dialogs, 20 in the weekly-hours rows). */
  size?: 18 | 20;
  labelClassName?: string;
}

/** Native checkbox (keyboard + screen reader support for free) drawn as the 18px dark box from the designs. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, className, id, size = 18, labelClassName, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descriptionId = description ? `${inputId}-description` : undefined;
  return (
    <div className={cn("flex items-start gap-2.5", className)}>
      <span className={cn("relative mt-px flex shrink-0", size === 20 ? "size-5" : "size-[18px]")}>
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-describedby={descriptionId}
          className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-[5px] border border-border-strong bg-surface-raised checked:border-button-primary checked:bg-button-primary disabled:cursor-default disabled:checked:border-surface-skeleton disabled:checked:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
          {...props}
        />
        <Check
          aria-hidden="true"
          size={size === 20 ? 14 : 13}
          strokeWidth={2.25}
          className={cn("pointer-events-none absolute text-text-inverse opacity-0 peer-checked:opacity-100 peer-disabled:text-text-disabled", size === 20 ? "left-[3px] top-[3px]" : "left-[2.5px] top-[2.5px]")}
        />
      </span>
      <div className="min-w-0">
        <label htmlFor={inputId} className={cn("text-body-sm-medium", props.disabled ? "cursor-default text-text-disabled" : "cursor-pointer text-text-strong", labelClassName)}>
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
