"use client";

import { CalendarDays, Check, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatDay, formatInr, formatRange, parseLocal } from "@/lib/time";
import { useClock } from "@/store/clockStore";
import type { BookingRequest } from "@/types/bookings";
import { CallKindIcon, InitialAvatar } from "./parts";
import { AVATARS } from "./seed";

interface RequestCardProps {
  request: BookingRequest;
  /** Black outline while its detail drawer is open (C23). */
  focused?: boolean;
  /** Tick on the Accept button, as drawn once another request has been answered (C32). */
  showCheck?: boolean;
  onView: () => void;
  onAccept: () => void;
  onDecline: () => void;
}

const firstSentence = (text: string) => text.split(/(?<=[!.?])\s/)[0];

export function RequestCard({ request, focused, showCheck, onView, onAccept, onDecline }: RequestCardProps) {
  const now = useClock((state) => state.now);
  const start = parseLocal(request.start);
  const respondHours = Math.max(0, Math.floor((parseLocal(request.respondBy) - now) / 3_600_000));
  const firstName = request.name.split(" ")[0];

  return (
    <article
      aria-label={`Request from ${request.name}`}
      className={
        focused
          ? "rounded-lg border-2 border-button-primary bg-surface-raised px-5 pb-5 pt-4"
          : "rounded-lg border border-border-default bg-surface-raised px-5 pb-[21px] pt-[17px]"
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-2">
              <InitialAvatar name={request.name} photo={AVATARS[request.name]} />
              <h3 className="text-card-title text-text-strong">{request.name}</h3>
            </div>
            <p className="flex items-center gap-1.5 text-micro-medium text-text-primary">
              <CallKindIcon kind={request.kind} size={14} className="text-text-secondary" />
              <span className="font-normal">
                {request.kind === "video" ? "Video" : "Voice"} · {request.minutes} min
              </span>
            </p>
          </div>
          <p className="mt-0.5 pl-8 text-caption text-text-tertiary">
            @{request.handle} · {request.context}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <p className="mt-px text-card-title text-text-strong">{formatInr(request.price)}</p>
          <p className="flex h-[22px] items-center gap-1.5 rounded-full bg-surface-warning px-[8.5px] text-chip text-text-warning">
            <Clock aria-hidden="true" size={11} strokeWidth={1.5} />
            Respond in {respondHours}h
          </p>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-2 text-caption text-text-primary">
        <CalendarDays aria-hidden="true" size={14} strokeWidth={1.25} className="shrink-0 text-text-secondary" />
        {formatDay(start)} · {formatRange(start, request.minutes)}
      </p>

      {request.otherRequests > 0 ? (
        <p className="mt-[7px] inline-flex items-center gap-1.5 rounded-sm bg-surface-sidebar py-[3px] pl-2.5 pr-[16px] text-micro text-text-primary">
          <Clock aria-hidden="true" size={11} strokeWidth={1.25} />
          {request.otherRequests} other request{request.otherRequests > 1 ? "s" : ""} for this time · the first one you
          accept gets the slot
        </p>
      ) : null}

      <p className="mt-1.5 text-caption text-text-secondary">“{firstSentence(request.message)}”</p>

      <div className="mt-[15px] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onView}
          aria-label={`View details of ${firstName}'s request`}
          className="flex items-center gap-1 rounded-sm text-caption-medium text-text-primary hover:text-text-strong"
        >
          View details
          <ChevronRight aria-hidden="true" size={14} strokeWidth={1.5} />
        </button>
        <div className="flex gap-2.5">
          <Button variant="outline" size="action" onClick={onDecline} aria-label={`Decline ${firstName}'s request`}>
            Decline
          </Button>
          <Button size="action" onClick={onAccept} aria-label={`Accept ${firstName}'s request`}>
            {showCheck ? <Check aria-hidden="true" size={14} strokeWidth={1.5} /> : null}
            Accept
          </Button>
        </div>
      </div>
    </article>
  );
}
