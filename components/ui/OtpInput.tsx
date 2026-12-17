"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  invalid?: boolean;
  disabled?: boolean;
  label?: string;
  describedBy?: string;
  /** Called when Enter is pressed in a box. */
  onEnter?: () => void;
}

/** Row of single-digit boxes: auto-advance, backspace-to-previous, arrow keys and paste of a full code. */
export function OtpInput({
  value,
  onChange,
  length = 6,
  invalid,
  disabled,
  label = "Verification code",
  describedBy,
  onEnter,
}: OtpInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  function focusAt(index: number) {
    const target = refs.current[Math.max(0, Math.min(length - 1, index))];
    target?.focus();
    target?.select();
  }

  function setDigits(next: string[]) {
    onChange(next.join("").slice(0, length));
  }

  function handleInput(index: number, raw: string) {
    const entered = raw.replace(/\D/g, "");
    if (!entered) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }
    // Typing over a filled box or autofill can deliver several digits: spread them forward.
    const next = [...digits];
    entered.split("").forEach((digit, offset) => {
      if (index + offset < length) next[index + offset] = digit;
    });
    setDigits(next);
    focusAt(Math.min(index + entered.length, length - 1));
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case "Backspace":
        if (!digits[index] && index > 0) {
          event.preventDefault();
          const next = [...digits];
          next[index - 1] = "";
          setDigits(next);
          focusAt(index - 1);
        }
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusAt(index - 1);
        break;
      case "ArrowRight":
        event.preventDefault();
        focusAt(index + 1);
        break;
      case "Enter":
        onEnter?.();
        break;
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    event.preventDefault();
    const next = [...digits];
    pasted.split("").forEach((digit, offset) => {
      if (index + offset < length) next[index + offset] = digit;
    });
    setDigits(next);
    focusAt(Math.min(index + pasted.length, length - 1));
  }

  return (
    <div role="group" aria-label={label} className="flex gap-2 sm:justify-between sm:gap-0">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(node) => {
            refs.current[index] = node;
          }}
          value={digit}
          onChange={(event) => handleInput(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => event.target.select()}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={length}
          disabled={disabled}
          aria-label={`Digit ${index + 1} of ${length}`}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            "aspect-square min-w-0 flex-1 rounded-md border bg-surface-raised text-center text-otp sm:size-14 sm:flex-none outline-none transition-colors duration-150",
            invalid
              ? "border-border-error text-text-error"
              : "border-border-default text-text-strong focus:border-text-secondary",
          )}
        />
      ))}
    </div>
  );
}
