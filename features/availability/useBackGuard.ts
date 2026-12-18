"use client";

import { useCallback, useEffect, useRef } from "react";

const FALLBACK_MS = 1000;

/**
 * Asks before the browser's Back button leaves a page with unsaved edits.
 *
 * While `active`, a second history entry for the current page sits on top (it keeps the router's own state, so the
 * page does not re-render). Back therefore lands on this page again: we step forward and call `onBack`.
 */
export function useBackGuard(active: boolean, onBack: () => void, fallback: () => void) {
  const armed = useRef(false);
  /** Set while a history move of our own is in flight, so its popstate is ignored. */
  const own = useRef<"restore" | "remove" | null>(null);
  const activeRef = useRef(active);
  const callbacks = useRef({ onBack, fallback });
  const timer = useRef<number | null>(null);

  useEffect(() => {
    callbacks.current = { onBack, fallback };
  });

  const arm = useCallback(() => {
    window.history.scrollRestoration = "manual";
    window.history.pushState(window.history.state, "", window.location.href);
    armed.current = true;
  }, []);

  const release = useCallback(() => {
    const wasArmed = armed.current;
    armed.current = false;
    window.history.scrollRestoration = "auto";
    return wasArmed;
  }, []);

  useEffect(() => {
    const onPopState = () => {
      if (timer.current) window.clearTimeout(timer.current);
      const step = own.current;
      own.current = null;
      if (step) {
        if (step === "remove") {
          window.history.scrollRestoration = "auto";
          if (activeRef.current) arm();
        }
        return;
      }
      if (!armed.current) return;
      own.current = "restore";
      window.history.forward();
      callbacks.current.onBack();
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      if (timer.current) window.clearTimeout(timer.current);
      release();
    };
  }, [arm, release]);

  useEffect(() => {
    activeRef.current = active;
    if (own.current) return;
    if (active && !armed.current) {
      arm();
    } else if (!active && armed.current) {
      // Nothing left to lose: take the extra entry away again.
      armed.current = false;
      own.current = "remove";
      window.history.back();
    }
  }, [active, arm]);

  /** Carry on with the Back the user asked for: past the extra entry and this page. */
  const leave = useCallback(() => {
    release();
    // Deferred, so the unsaved-changes listeners are gone before the page unloads.
    window.setTimeout(() => {
      window.history.go(-2);
      // Opened directly (nothing to go back to): go to the parent page instead.
      timer.current = window.setTimeout(() => callbacks.current.fallback(), FALLBACK_MS);
    }, 0);
  }, [release]);

  /** `release` returns true when the extra entry is on top, so the caller should `replace` instead of `push`. */
  return { leave, release };
}
