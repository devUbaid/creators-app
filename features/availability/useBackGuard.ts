"use client";

import { useCallback, useEffect, useRef } from "react";

const FALLBACK_MS = 1000;

// adds an extra history entry so we can catch the back button
export function useBackGuard(active: boolean, onBack: () => void, fallback: () => void) {
  const armed = useRef(false);
  // skip the popstate we caused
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
      // no changes left, remove the extra entry
      armed.current = false;
      own.current = "remove";
      window.history.back();
    }
  }, [active, arm]);

  const leave = useCallback(() => {
    release();
    // wait so the beforeunload listener is removed first
    window.setTimeout(() => {
      window.history.go(-2);
      // nothing to go back to
      timer.current = window.setTimeout(() => callbacks.current.fallback(), FALLBACK_MS);
    }, 0);
  }, [release]);

  return { leave, release };
}
