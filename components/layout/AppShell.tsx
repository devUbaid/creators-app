"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRequireAuth } from "@/features/auth/useRequireAuth";
import { ToastHost } from "@/components/ui/ToastHost";
import { CallNotification } from "@/features/calls/CallNotification";
import { Sidebar } from "./Sidebar";

/** Signed-in layout: fixed 266px sidebar on desktop, top bar + slide-in drawer below 1024px. */
export function AppShell({ children }: { children: ReactNode }) {
  const { ready } = useRequireAuth();
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const pathname = usePathname();
  // The drawer closes on its own when the route changes.
  const drawerOpen = drawerPath === pathname;

  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Mobile drawer: Esc closes, Tab stays inside, page scroll is locked, focus returns to the menu button.
  useEffect(() => {
    if (!drawerOpen) return;
    const menuButton = menuButtonRef.current;
    const drawer = drawerRef.current;
    drawer?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerPath(null);
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const focusable = drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === drawer)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      menuButton?.focus({ preventScroll: true });
    };
  }, [drawerOpen]);

  if (!ready) return null;

  return (
    <div className="min-h-dvh lg:pl-[266px]">
      <aside
        aria-label="Sidebar"
        className="fixed inset-y-0 left-0 z-30 hidden w-[266px] border-r border-border-sidebar lg:block"
      >
        <Sidebar />
      </aside>

      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border-default bg-surface-raised px-4 lg:hidden">
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerPath(pathname)}
          className="flex size-9 items-center justify-center rounded-md text-text-strong hover:bg-surface-hover"
        >
          <Menu aria-hidden="true" size={20} strokeWidth={1.5} />
        </button>
        <span className="flex items-center gap-2.5 text-button-lg text-text-strong">
          <span aria-hidden="true" className="size-6 rounded-sm bg-surface-inverse" />
          Creators.app
        </span>
      </header>

      {drawerOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setDrawerPath(null)}
            className="absolute inset-0 animate-fade-in bg-overlay-dim"
          />
          <aside
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-y-0 left-0 w-[266px] max-w-[85vw] animate-fade-in border-r border-border-sidebar outline-none"
          >
            <Sidebar onNavigate={() => setDrawerPath(null)} />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerPath(null)}
              className="absolute right-2 top-3 flex size-8 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover"
            >
              <X aria-hidden="true" size={18} strokeWidth={1.5} />
            </button>
          </aside>
        </div>
      ) : null}

      <main id="main" className="min-w-0">
        {children}
      </main>
      <CallNotification />
      <ToastHost />
    </div>
  );
}
