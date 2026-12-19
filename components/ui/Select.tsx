"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CheckIcon, CaretDownIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  hint?: string;
}

interface SelectProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  triggerClassName?: string;
  className?: string;
  menuClassName?: string;
  listClassName?: string;
  footer?: ReactNode;
  icon?: ReactNode;
  defaultOpen?: boolean;
  align?: "left" | "right";
  chevronClassName?: string;
}

export function Select({
  value,
  options,
  onChange,
  ariaLabel,
  triggerClassName,
  className,
  menuClassName,
  listClassName,
  footer,
  icon,
  defaultOpen = false,
  align = "left",
  chevronClassName,
}: SelectProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(() => Math.max(0, options.findIndex((option) => option.value === value)));
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  // scroll to the highlighted option
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  // show a couple of options above the selected one
  useEffect(() => {
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!open || !list || !current) return;
    list.scrollTop += current.getBoundingClientRect().top - list.getBoundingClientRect().top - current.offsetHeight * 2;
  }, [open]);

  const move = (step: 1 | -1) => {
    let next = active;
    for (let i = 0; i < options.length; i += 1) {
      next = (next + step + options.length) % options.length;
      if (!options[next].disabled) break;
    }
    setActive(next);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setActive(Math.max(0, options.findIndex((option) => option.value === value)));
        setOpen(true);
      }
      return;
    }
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        move(-1);
        break;
      case "Home":
        event.preventDefault();
        setActive(options.findIndex((option) => !option.disabled));
        break;
      case "End":
        event.preventDefault();
        setActive(options.length - 1 - [...options].reverse().findIndex((option) => !option.disabled));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        choose(active);
        break;
      case "Escape":
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)} onKeyDown={onKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${ariaLabel}: ${selected?.label ?? ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => {
          setActive(Math.max(0, options.findIndex((option) => option.value === value)));
          setOpen((current) => !current);
        }}
        className={cn("flex w-full items-center gap-2 text-left", triggerClassName)}
      >
        {icon}
        <span className="flex-1 truncate">{selected?.label}</span>
        <CaretDownIcon aria-hidden="true" size={14} className={cn("shrink-0 text-text-secondary", chevronClassName)} />
      </button>
      {open ? (
        <div
          className={cn(
            "absolute top-[calc(100%+4px)] z-40 min-w-full animate-fade-in rounded-lg border border-border-default bg-surface-raised p-1 shadow-elevation-md",
            align === "right" ? "right-0" : "left-0",
            menuClassName,
          )}
        >
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={ariaLabel}
            aria-activedescendant={`${listId}-${active}`}
            tabIndex={-1}
            className={cn("overflow-y-auto", listClassName ?? "max-h-[232px]")}
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                data-index={index}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={option.disabled || undefined}
                onMouseEnter={() => !option.disabled && setActive(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(index)}
                className={cn(
                  "flex h-[33px] items-center justify-between gap-3 whitespace-nowrap rounded-md px-2.5 text-body-sm",
                  option.disabled ? "cursor-not-allowed text-text-disabled" : "cursor-pointer text-text-primary",
                  index === active && !option.disabled && "bg-surface-hover",
                  option.value === value && "font-semibold",
                )}
              >
                <span>{option.label}</span>
                {option.hint ? <span className="text-micro text-text-disabled">{option.hint}</span> : null}
                {option.value === value ? <CheckIcon aria-hidden="true" size={14} /> : null}
              </li>
            ))}
          </ul>
          {footer ? <div className="mx-px mt-px border-t border-border-subtle pb-1.5 pt-0.5 text-micro leading-[14px] text-text-muted">{footer}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
