"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

const FOCUSABLE =
  'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Open dialogs, topmost last. Only the topmost one reacts to Esc / Tab (e.g. crop modal over the profile card). */
const openPanels: HTMLElement[] = [];

/** false during SSR and hydration, true afterwards – the portal target only exists in the browser. */
const useIsClient = () => useSyncExternalStore(() => () => {}, () => true, () => false);

export interface ModalProps {
  onClose: () => void;
  /** id of the element that titles the dialog. */
  labelledBy: string;
  children: ReactNode;
  /** Classes for the full-screen backdrop (colour + backdrop-filter). */
  backdropClassName?: string;
  /** Classes for the dialog panel itself. */
  panelClassName?: string;
  closeOnBackdrop?: boolean;
}

/**
 * Accessible modal: role=dialog + aria-modal, focus trap, scroll lock, Esc to close,
 * focus restored to the trigger on unmount.
 */
export function Modal({
  onClose,
  labelledBy,
  children,
  backdropClassName,
  panelClassName,
  closeOnBackdrop = true,
}: ModalProps) {
  const isClient = useIsClient();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // scroll lock
  useEffect(() => {
    if (!isClient) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isClient]);

  // focus management + Esc + Tab trap
  useEffect(() => {
    const panel = panelRef.current;
    if (!isClient || !panel) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    // Focus the dialog itself (no visible ring); the first Tab then lands on its first control.
    if (!panel?.contains(document.activeElement)) panel?.focus({ preventScroll: true });
    if (panel) openPanels.push(panel);

    function onKeyDown(event: KeyboardEvent) {
      if (openPanels[openPanels.length - 1] !== panel) return;
      if (event.key === "Escape") {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      const index = panel ? openPanels.indexOf(panel) : -1;
      if (index >= 0) openPanels.splice(index, 1);
      document.removeEventListener("keydown", onKeyDown);
      opener?.focus?.({ preventScroll: true });
    };
  }, [isClient]);

  if (!isClient) return null;
  return createPortal(
    <div
      className={cn("fixed inset-0 z-50 flex animate-fade-in overflow-y-auto p-4 transition-[background-color,backdrop-filter] duration-200", backdropClassName)}
      onMouseDown={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={cn("m-auto w-full animate-modal-in outline-none", panelClassName)}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
