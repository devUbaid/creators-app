import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "accent" | "muted" | "danger" | "outline" | "social" | "ghost" | "light";
export type ButtonSize = "lg" | "roomy" | "social" | "md" | "sm" | "cta" | "hero" | "action";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-button-primary text-text-inverse hover:bg-button-primary-hover disabled:bg-button-disabled disabled:text-text-disabled",
  accent:
    "bg-button-accent text-text-inverse hover:bg-button-accent-hover disabled:bg-button-disabled disabled:text-text-disabled",
  muted: "bg-button-disabled-dark text-text-inverse disabled:cursor-not-allowed",
  danger: "bg-button-danger text-text-inverse hover:opacity-90 disabled:bg-button-disabled disabled:text-text-disabled",
  outline:
    "border border-border-default bg-surface-raised text-text-strong hover:bg-surface-hover disabled:text-text-disabled",
  social:
    "border border-border-default bg-surface-subtle text-text-primary hover:bg-surface-hover disabled:text-text-disabled",
  light: "bg-surface-raised text-text-strong hover:bg-surface-hover",
  ghost: "text-text-secondary hover:bg-surface-hover disabled:text-text-disabled",
};

const sizes: Record<ButtonSize, string> = {
  lg: "h-12 rounded-md px-4 pt-0.5 text-button-lg",
  roomy: "h-12 rounded-md px-4 text-button-roomy",
  social: "h-[42px] rounded-md px-4 text-button-lg",
  md: "h-10 rounded-md px-4 text-button-md",
  sm: "h-8 rounded-md px-3 text-button-sm",
  action: "h-[34px] rounded-md px-4 text-button-sm",
  cta: "h-[34px] rounded-md px-3.5 text-button-sm",
  hero: "h-12 rounded-md px-[23px] text-card-title",
};

// also used by links that look like buttons
export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "lg") {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed",
    variants[variant],
    sizes[size],
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "lg", fullWidth, className, type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonClasses(variant, size), fullWidth && "w-full", className)}
      {...props}
    />
  );
});
