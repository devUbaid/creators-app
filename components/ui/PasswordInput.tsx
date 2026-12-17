"use client";

import { forwardRef, useState } from "react";
import { EyeIcon } from "@/components/icons";
import { Input, type InputProps } from "./Input";

/** Password field with the show/hide eye toggle used on 3b and 3c. */
export const PasswordInput = forwardRef<HTMLInputElement, Omit<InputProps, "type" | "trailing">>(
  function PasswordInput(props, ref) {
    const [visible, setVisible] = useState(false);
    return (
      <Input
        ref={ref}
        type={visible ? "text" : "password"}
        trailing={
          <button
            type="button"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="flex size-5 items-center justify-center rounded-sm text-text-primary"
          >
            {/* Figma uses the same eye glyph in both states; aria-pressed carries the state. */}
            <EyeIcon size={20} />
          </button>
        }
        {...props}
      />
    );
  },
);
