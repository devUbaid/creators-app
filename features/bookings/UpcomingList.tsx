"use client";

import { Clock, Ellipsis } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  dayTileLabel,
  formatCountdown,
  formatInr,
  formatRange,
  parseLocal,
  isSameDay,
} from "@/lib/time";
import { useClock } from "@/store/clockStore";
import type { UpcomingCall } from "@/types/bookings";
import { CallKindIcon, InitialAvatar } from "./parts";

interface UpcomingListProps {
  calls: UpcomingCall[];
  onDetails: (call: UpcomingCall) => void;
}

export function UpcomingList({ calls, onDetails }: UpcomingListProps) {
  const now = useClock((state) => state.now);
  return (
    <ul className="overflow-hidden rounded-lg border border-border-default bg-surface-raised">
      {calls.map((call, index) => {
        const start = parseLocal(call.start);
        const isToday = isSameDay(start, now);
        const label = dayTileLabel(start, now);
        const day = new Date(start).getDate();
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
                isToday
                  ? "bg-surface-inverse text-text-inverse"
                  : "bg-surface-sidebar text-text-strong",
              )}
            >
              <span
                className={cn(
                  "text-[9.5px] font-medium leading-3 tracking-[0.04em]",
                  isToday ? "text-text-inverse-muted" : "text-text-tertiary",
                )}
              >
                {label}
              </span>
              <span className="text-subheading-lg leading-6">{day}</span>
            </div>
            <div className="flex min-w-0 flex-1 basis-[190px] items-center gap-2">
              <InitialAvatar name={call.name} className="self-start mt-[3px]" />
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium leading-5 text-text-strong">
                  {call.name}
                </p>
                <p className="mt-0.5 flex items-center gap-[7px] text-caption text-text-secondary">
                  <CallKindIcon kind={call.kind} size={14} />
                  <span className="sm:truncate">
                    {formatRange(start, call.minutes)} ·{" "}
                    {call.kind === "video" ? "Video" : "Voice"} · {call.minutes}{" "}
                    min · {formatInr(call.price)}
                  </span>
                </p>
              </div>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-[14px]">
              {isToday ? (
                <p className="hidden shrink-0 items-center gap-1.5 text-helper-medium text-text-primary sm:mr-3 sm:flex">
                  <Clock aria-hidden="true" size={13} strokeWidth={1.25} />
                  Starts in {formatCountdown(start - now)}
                </p>
              ) : (
                <Button
                  variant="outline"
                  size="action"
                  className="shrink-0"
                  onClick={() => onDetails(call)}
                >
                  Details
                </Button>
              )}
              <button
                type="button"
                aria-label={`More actions for ${call.name}`}
                className="flex size-9 shrink-0 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover"
              >
                <Ellipsis aria-hidden="true" size={16} strokeWidth={1.5} />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
