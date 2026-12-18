"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Clock, Ellipsis } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useJoinCall } from "@/features/calls/useJoinCall";
import { callPhase, type CallPhase } from "@/lib/calls";
import { cn } from "@/lib/cn";
import { dayTileLabel, formatCountdown, formatInr, formatRange, isSameDay, parseLocal } from "@/lib/time";
import { useClock } from "@/store/clockStore";
import type { UpcomingCall } from "@/types/bookings";
import { CallKindIcon, InitialAvatar } from "./parts";
import { AVATARS } from "./seed";

interface UpcomingListProps {
  calls: UpcomingCall[];
  onDetails: (call: UpcomingCall) => void;
  /** Ask to cancel these calls (one from the row menu, or all of them). */
  onCancel: (calls: UpcomingCall[]) => void;
}

export function UpcomingList({ calls, onDetails, onCancel }: UpcomingListProps) {
  const now = useClock((state) => state.now);
  const join = useJoinCall();
  /** Row whose "⋯" menu is open. While it is, "Cancel all upcoming calls" shows under the list (C49). */
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const cancelAllRef = useRef<HTMLButtonElement>(null);

  const cancellable = calls.filter((call) => callPhase(call, now) !== "live");

  useEffect(() => {
    if (!menuFor) return;
    rootRef.current?.querySelector<HTMLElement>("[data-menu-item]")?.focus({ preventScroll: true });
    // "Cancel all" sits under the list, which can be below the fold: bring it into view.
    cancelAllRef.current?.scrollIntoView({ block: "nearest" });
    const onPointer = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest("[data-call-menu]")) setMenuFor(null);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [menuFor]);

  /** Close the menu (focus back on its "⋯" button, so a dialog opened next can return there) and run the action. */
  function choose(action: () => void) {
    if (menuFor) triggerRefs.current.get(menuFor)?.focus();
    setMenuFor(null);
    action();
  }

  function onMenuKeyDown(event: KeyboardEvent) {
    if (!menuFor) return;
    if (event.key === "Escape") {
      event.stopPropagation();
      choose(() => {});
      return;
    }
    if (event.key === "Tab") {
      choose(() => {});
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...(rootRef.current?.querySelectorAll<HTMLElement>("[data-menu-item]:not(:disabled)") ?? [])];
    const current = items.indexOf(document.activeElement as HTMLElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(current + step + items.length) % items.length]?.focus();
  }

  if (calls.length === 0) {
    return (
      <p className="rounded-lg border border-border-default px-5 py-8 text-center text-body-sm text-text-secondary">
        No upcoming calls. Accepted requests show up here.
      </p>
    );
  }

  return (
    <div ref={rootRef} onKeyDown={onMenuKeyDown}>
      <ul className="rounded-lg border border-border-default bg-surface-raised">
        {calls.map((call, index) => {
          const start = parseLocal(call.start);
          const isToday = isSameDay(start, now);
          const phase = callPhase(call, now);
          const menuOpen = menuFor === call.id;
          return (
            <li
              key={call.id}
              className={cn(
                "flex flex-wrap items-center gap-x-4 gap-y-3 py-4 pl-5 pr-[19px]",
                index > 0 && "border-t border-border-default",
              )}
            >
              <div
                className={cn(
                  "flex h-[54px] w-14 shrink-0 flex-col items-center justify-center rounded-md",
                  isToday ? "bg-surface-inverse text-text-inverse" : "bg-surface-sidebar text-text-strong",
                )}
              >
                <span
                  className={cn(
                    "text-[9.5px] font-medium leading-3 tracking-[0.04em]",
                    isToday ? "text-text-inverse-muted" : "text-text-tertiary",
                  )}
                >
                  {dayTileLabel(start, now)}
                </span>
                <span className="text-subheading-lg leading-6">{new Date(start).getDate()}</span>
              </div>
              <div className="flex min-w-0 flex-1 basis-[190px] items-center gap-2">
                <InitialAvatar name={call.name} photo={AVATARS[call.name]} className="self-start mt-[3px]" />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium leading-5 text-text-strong">{call.name}</p>
                  <p className="mt-0.5 flex items-center gap-[7px] text-caption text-text-secondary">
                    <CallKindIcon kind={call.kind} size={14} />
                    <span className="sm:truncate">
                      {formatRange(start, call.minutes)} · {call.kind === "video" ? "Video" : "Voice"} · {call.minutes} min
                      · {formatInr(call.price)}
                    </span>
                  </p>
                </div>
              </div>
              <div className="ml-auto flex shrink-0 items-center gap-[14px]">
                <RowStatus
                  call={call}
                  phase={phase}
                  isToday={isToday}
                  now={now}
                  onDetails={() => onDetails(call)}
                  onJoin={join}
                />
                <div data-call-menu className="relative">
                  <button
                    ref={(node) => {
                      if (node) triggerRefs.current.set(call.id, node);
                      else triggerRefs.current.delete(call.id);
                    }}
                    type="button"
                    aria-label={`More actions for ${call.name}`}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuFor(menuOpen ? null : call.id)}
                    className="flex size-9 shrink-0 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover aria-expanded:bg-surface-hover"
                  >
                    <Ellipsis aria-hidden="true" size={16} strokeWidth={1.5} />
                  </button>
                  {menuOpen ? (
                    <div
                      role="menu"
                      aria-label={`Actions for ${call.name}`}
                      className="absolute right-0 top-[calc(100%+4px)] z-30 w-40 animate-fade-in rounded-lg border border-border-default bg-surface-raised p-1 shadow-elevation-md"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        data-menu-item
                        onClick={() => choose(() => onDetails(call))}
                        className={cn(menuItemClass, "text-text-primary")}
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        data-menu-item
                        disabled={phase === "live"}
                        onClick={() => choose(() => onCancel([call]))}
                        className={cn(menuItemClass, "text-text-error disabled:cursor-not-allowed disabled:text-text-disabled")}
                      >
                        Cancel call
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {menuFor && cancellable.length > 0 ? (
        <div data-call-menu className="mt-[72px] flex lg:mt-[47px] justify-center lg:justify-start lg:pl-[288px]">
          <button
            ref={cancelAllRef}
            type="button"
            data-menu-item
            onClick={() => choose(() => onCancel(cancellable))}
            className="h-[47px] rounded-lg bg-surface-badge px-[21px] text-caption-medium text-text-inverse hover:opacity-90"
          >
            Cancel all upcoming calls
          </button>
        </div>
      ) : null}
    </div>
  );
}

const menuItemClass =
  "flex h-[33px] w-full items-center rounded-md px-2.5 text-left text-body-sm hover:bg-surface-hover focus-visible:bg-surface-hover";

interface RowStatusProps {
  call: UpcomingCall;
  phase: CallPhase;
  isToday: boolean;
  now: number;
  onDetails: () => void;
  onJoin: () => void;
}

/** Right side of a row: countdown / Details, the join window (C48) or the live call (C50). */
function RowStatus({ call, phase, isToday, now, onDetails, onJoin }: RowStatusProps) {
  const start = parseLocal(call.start);

  if (phase === "join" || phase === "live") {
    const live = phase === "live";
    return (
      <>
        <p
          className={cn(
            "mr-0.5 flex h-7 shrink-0 items-center gap-1.5 rounded-full text-helper-medium",
            live ? "bg-surface-danger-subtle px-2.5 text-text-danger" : "bg-surface-success-subtle px-[11px] text-text-success-strong",
          )}
        >
          {live ? (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-surface-danger" />
          ) : (
            <Clock aria-hidden="true" size={13} strokeWidth={1.25} />
          )}
          {live ? "Live" : `Starts in ${formatCountdown(start - now)}`}
        </p>
        <Button variant={live ? "danger" : "primary"} size="action" className="shrink-0" onClick={onJoin}>
          <CallKindIcon kind={call.kind} size={14} />
          {live ? "Join now" : "Join"}
        </Button>
      </>
    );
  }

  if (isToday) {
    return (
      <p className="hidden shrink-0 items-center gap-1.5 text-helper-medium text-text-primary sm:mr-3 sm:flex">
        <Clock aria-hidden="true" size={13} strokeWidth={1.25} />
        Starts in {formatCountdown(start - now)}
      </p>
    );
  }

  return (
    <Button variant="outline" size="action" className="shrink-0" onClick={onDetails}>
      Details
    </Button>
  );
}
