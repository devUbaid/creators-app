"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { XIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/Button";
import { CallKindIcon, InitialAvatar } from "@/features/bookings/parts";
import { activeCalls, callPhase, firstName } from "@/lib/calls";
import { cn } from "@/lib/cn";
import { formatCountdown, MINUTE, parseLocal } from "@/lib/time";
import { useCalls } from "@/store/callsStore";
import { useClock } from "@/store/clockStore";
import { useNotifications } from "@/store/notificationStore";
import { useJoinCall } from "./useJoinCall";

const SNOOZE_MS = 5 * MINUTE;
/** The Bookings page already shows the join / live state (C48, C50), so the pop-up would only repeat it there. */
const HIDDEN_ON = "/dashboard/bookings";

/** C51 / C51b: pop-up on any other page when the lobby opens (10 min before) and when the call starts. */
export function CallNotification() {
  const pathname = usePathname();
  const upcoming = useCalls((state) => state.upcoming);
  const now = useClock((state) => state.now);
  const { dismissed, snoozed, dismiss, snooze, wake } = useNotifications();
  const join = useJoinCall();

  const call = activeCalls(upcoming, now)[0];
  const phase = call ? callPhase(call, now) : null;
  const key = call ? `${call.id}:${phase}` : "";
  const snoozedUntil = snoozed[key] ?? 0;
  const isSnoozed = snoozedUntil > now;

  // The mock clock stands still unless the demo panel moves it, so a real 5-minute timer also ends the snooze.
  useEffect(() => {
    if (!snoozedUntil) return;
    const timer = window.setTimeout(() => wake(key), SNOOZE_MS);
    return () => window.clearTimeout(timer);
  }, [key, snoozedUntil, wake]);

  const visible =
    Boolean(call) && (phase === "join" || phase === "live") && pathname !== HIDDEN_ON && !dismissed.includes(key) && !isSnoozed;
  const live = phase === "live";

  return (
    <div aria-live="polite" className="fixed inset-x-3 top-16 z-30 sm:left-auto sm:right-[25px] sm:w-[358px] lg:top-6">
      {visible && call ? (
        <section
          aria-label="Call notification"
          className="animate-fade-in rounded-xl border border-border-default bg-surface-raised px-[15px] pb-4 pt-[15px] shadow-elevation-lg"
        >
          <div className="flex items-start gap-3">
            <InitialAvatar name={call.name} size={40} />
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "flex items-center gap-1.5 pt-px text-[11px] font-semibold uppercase leading-4 tracking-[0.02em]",
                  live ? "text-text-danger" : "text-text-tertiary",
                )}
              >
                {live ? <span aria-hidden="true" className="size-2 rounded-full bg-surface-danger" /> : null}
                {live ? "Live now" : `Starts in ${formatCountdown(parseLocal(call.start) - now)}`}
              </p>
              <p className="mt-0.5 text-card-title leading-5 text-text-strong">
                {live
                  ? `${firstName(call.name)} is waiting — your call has started`
                  : `Your call with ${firstName(call.name)} is coming up`}
              </p>
              <p className="mt-0.5 text-helper text-text-secondary">
                {call.name} · {call.kind === "video" ? "Video" : "Voice"} · {call.minutes} min
              </p>
            </div>
            <button
              type="button"
              aria-label="Close notification"
              onClick={() => dismiss(key)}
              className="-mr-1 -mt-1 flex size-6 shrink-0 items-center justify-center rounded-md text-text-tertiary hover:bg-surface-hover"
            >
              <XIcon aria-hidden="true" size={19} />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="action"
              onClick={() => (live ? dismiss(key) : snooze(key, now + SNOOZE_MS))}
            >
              {live ? "Dismiss" : "Remind me in 5 min"}
            </Button>
            <Button
              variant={live ? "danger" : "primary"}
              size="action"
              onClick={() => {
                dismiss(key);
                join();
              }}
            >
              <CallKindIcon kind={call.kind} size={14} />
              {live ? "Join now" : "Open lobby"}
            </Button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
