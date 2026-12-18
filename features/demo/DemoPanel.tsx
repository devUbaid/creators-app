"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { DEMO_NOW, formatDay, formatTime, MINUTE } from "@/lib/time";
import { useAvailability } from "@/store/availabilityStore";
import { useBookings } from "@/store/bookingsStore";
import { useCalls } from "@/store/callsStore";
import { useClock } from "@/store/clockStore";
import { useLeaveGuard } from "@/store/leaveGuardStore";
import { useNotifications } from "@/store/notificationStore";
import { useSession } from "@/store/sessionStore";
import { useToast } from "@/store/toastStore";

const STORAGE_KEY = "creators-demo";

/** Times around Kabir's 4:00 PM call on the demo day. */
const PRESETS = [
  { label: "Default", time: DEMO_NOW },
  { label: "10 min before", time: new Date(2026, 9, 5, 15, 50).getTime() },
  { label: "Call started", time: new Date(2026, 9, 5, 16, 2).getTime() },
  { label: "Call over", time: new Date(2026, 9, 5, 16, 35).getTime() },
];

const subscribe = () => () => {};

function readFlag() {
  const param = new URLSearchParams(window.location.search).get("demo");
  if (param !== null) return param === "1";
  return window.sessionStorage.getItem(STORAGE_KEY) === "1";
}

const buttonClass =
  "h-8 rounded-md border border-border-default bg-surface-raised px-2.5 text-button-sm text-text-strong hover:bg-surface-hover aria-pressed:border-button-primary aria-pressed:bg-button-primary aria-pressed:text-text-inverse";

/** Only with ?demo=1 (remembered for the tab): move the mock clock to see the call states, or reset the demo data. */
export function DemoPanel() {
  // Re-render on navigation so a "?demo=1" added later is picked up.
  usePathname();
  const router = useRouter();
  const enabled = useSyncExternalStore(subscribe, readFlag, () => false);
  const signedIn = useSession((state) => Boolean(state.user));
  const now = useClock((state) => state.now);
  const setNow = useClock((state) => state.setNow);
  const [open, setOpen] = useState(false);

  // Remember the flag, so it survives the sign-in redirect and later navigation.
  useEffect(() => {
    if (enabled) window.sessionStorage.setItem(STORAGE_KEY, "1");
  }, [enabled]);

  if (!enabled || !signedIn) return null;

  function goTo(time: number) {
    useNotifications.getState().reset();
    setNow(time);
  }

  function leaveTo(href: string) {
    useLeaveGuard.getState().setGuard(false, null);
    router.push(href);
  }

  function resetData() {
    useCalls.getState().reset();
    useAvailability.getState().reset();
    useNotifications.getState().reset();
    useClock.getState().reset();
    useToast.getState().show("Demo data reset");
    leaveTo("/dashboard/bookings");
  }

  function showIntro() {
    useBookings.getState().reset();
    leaveTo("/dashboard/bookings");
  }

  return (
    <div className="fixed bottom-20 left-4 z-40 flex flex-col items-start gap-2 sm:bottom-4 lg:left-[282px]">
      {open ? (
        <section
          aria-label="Demo controls"
          className="w-[264px] animate-fade-in rounded-xl border border-border-default bg-surface-raised p-4 shadow-elevation-lg"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-card-title text-text-strong">Demo controls</h2>
            <button
              type="button"
              aria-label="Close demo controls"
              onClick={() => setOpen(false)}
              className="flex size-6 items-center justify-center rounded-md text-text-muted hover:bg-surface-hover"
            >
              <X aria-hidden="true" size={15} strokeWidth={1.5} />
            </button>
          </div>
          <p role="status" className="mt-1 text-small text-text-secondary">
            Mock time: {formatDay(now)} · {formatTime(now)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                aria-pressed={now === preset.time}
                onClick={() => goTo(preset.time)}
                className={buttonClass}
              >
                {preset.label}
              </button>
            ))}
            <button type="button" onClick={() => setNow(now + MINUTE)} className={buttonClass}>
              + 1 min
            </button>
            <button type="button" onClick={() => setNow(now + 5 * MINUTE)} className={buttonClass}>
              + 5 min
            </button>
          </div>
          <div className="mt-3 flex flex-col gap-2 border-t border-border-subtle pt-3">
            <button type="button" onClick={showIntro} className={buttonClass}>
              Show first-time bookings
            </button>
            <button type="button" onClick={resetData} className={buttonClass}>
              Reset demo data
            </button>
          </div>
        </section>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex h-9 items-center gap-2 rounded-full bg-button-primary px-4 text-button-sm text-text-inverse shadow-elevation-md hover:bg-button-primary-hover"
      >
        <SlidersHorizontal aria-hidden="true" size={14} strokeWidth={1.5} />
        Demo
      </button>
    </div>
  );
}
