"use client";

import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { useJoinCall } from "@/features/calls/useJoinCall";
import { Button } from "@/components/ui/Button";
import { callPhase, firstName, JOIN_WINDOW } from "@/lib/calls";
import { formatCountdown, formatTime, formatWhenShort, isSameDay, MINUTE, parseLocal } from "@/lib/time";
import { useClock } from "@/store/clockStore";
import type { UpcomingCall } from "@/types/bookings";
import { InitialAvatar } from "./parts";

const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" });

/** Dark "Next call" card: opens-later (C1), join window (C48) and live (C50) states. */
export function NextCallCard({ call }: { call: UpcomingCall }) {
  const now = useClock((state) => state.now);
  const join = useJoinCall();
  const phase = callPhase(call, now);
  const start = parseLocal(call.start);
  const opensAt = start - JOIN_WINDOW;
  const name = firstName(call.name);
  const startedAgo = Math.floor((now - start) / MINUTE);

  const status =
    phase === "live"
      ? startedAgo < 1
        ? "Started just now"
        : `Started ${startedAgo} min ago`
      : `in ${formatCountdown(start - now)}`;

  const hint = {
    later: "You can join 10 minutes before the call.",
    join: `Check your ${call.kind === "video" ? "camera and mic" : "mic"} in the lobby before ${name} joins.`,
    live: `${name} is waiting for you.`,
    ended: "",
  }[phase];

  return (
    <section aria-label="Next call" className="rounded-xl bg-surface-inverse p-5 text-text-inverse">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-surface-inverse-raised px-[10px] py-[3px] text-micro-medium text-text-inverse-subtle">
          {phase === "live" ? "Live now" : "Next call"}
        </span>
        <span className="text-helper-medium text-text-inverse-muted">{status}</span>
      </div>
      <div className="mt-[15px] flex items-center gap-3">
        <InitialAvatar name={call.name} size={40} tone="dark" />
        <div className="min-w-0">
          <p className="truncate text-card-title text-text-inverse">{call.name}</p>
          <p className="mt-px text-helper text-text-inverse-subtle">
            {formatWhenShort(start, now)} · {call.kind === "video" ? "Video" : "Voice"} · {call.minutes} min
          </p>
        </div>
      </div>
      {phase === "later" ? (
        <p className="mt-3 flex h-8 items-center justify-center rounded-md bg-surface-inverse-raised text-caption-medium text-text-inverse-muted">
          Opens {isSameDay(opensAt, now) ? "" : `${weekday.format(opensAt)} `}at {formatTime(opensAt)}
        </p>
      ) : (
        <Button
          variant={phase === "live" ? "danger" : "light"}
          size="sm"
          fullWidth
          className="mt-3 h-[33px]"
          onClick={join}
        >
          {phase === "live" ? "Join now" : "Join call"}
        </Button>
      )}
      <p className="mt-[15px] text-micro text-text-tertiary">{hint}</p>
    </section>
  );
}

export function AiAgentCard() {
  return (
    <section
      aria-label="AI agent"
      className="flex items-center gap-3 rounded-lg border border-border-default bg-surface-raised py-2.5 pl-4 pr-5"
    >
      <Sparkles aria-hidden="true" size={16} strokeWidth={1.25} className="shrink-0 text-text-primary" />
      <p className="flex-1 text-caption leading-[18px] text-text-primary">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
      <Link href="/dashboard/brands" className="flex shrink-0 items-center gap-1 rounded-sm text-caption-medium font-semibold text-text-strong">
        View all
        <ChevronRight aria-hidden="true" size={14} strokeWidth={1.5} />
      </Link>
    </section>
  );
}
