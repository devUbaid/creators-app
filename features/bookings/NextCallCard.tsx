"use client";

import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { formatCountdown, formatTime, formatWhenShort, MINUTE, parseLocal } from "@/lib/time";
import { useClock } from "@/store/clockStore";
import type { UpcomingCall } from "@/types/bookings";
import { InitialAvatar } from "./parts";

/** Dark "Next call" card. Only the "opens in 10 minutes" state is drawn here; the join states come with the call batch. */
export function NextCallCard({ call }: { call: UpcomingCall }) {
  const now = useClock((state) => state.now);
  const start = parseLocal(call.start);
  const opensAt = start - 10 * MINUTE;

  return (
    <section aria-label="Next call" className="rounded-xl bg-surface-inverse p-5 text-text-inverse">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-surface-inverse-raised px-[10px] py-[3px] text-micro-medium text-text-inverse-subtle">
          Next call
        </span>
        <span className="text-helper-medium text-text-inverse-muted">in {formatCountdown(start - now)}</span>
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
      <p className="mt-3 flex h-8 items-center justify-center rounded-md bg-surface-inverse-raised text-caption-medium text-text-inverse-muted">
        Opens at {formatTime(opensAt)}
      </p>
      <p className="mt-[15px] text-micro text-text-tertiary">You can join 10 minutes before the call.</p>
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
