import { Bell, CalendarDays, Wallet } from "lucide-react";
import { formatDay, formatTime, isSameDay, parseLocal } from "@/lib/time";
import { BRAND_CALLS, BRAND_REQUESTS } from "./seed";

const pad = (value: number) => String(value).padStart(2, "0");

/** "Next: Today, 4:00 PM" (comma here, as in C32). */
const nextLabel = (start: number, now: number) =>
  `Next: ${isSameDay(start, now) ? "Today" : formatDay(start)}, ${formatTime(start)}`;

interface SummaryCardsProps {
  fanRequests: number;
  upcomingCount: number;
  nextStart: string | undefined;
  now: number;
}

/** "Needs your response / Upcoming this week / Earned" tiles that appear in the after-decline frame (C32). */
export function SummaryCards({ fanRequests, upcomingCount, nextStart, now }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <section aria-label="Needs your response" className="rounded-lg border border-border-default px-3.5 pb-[10px] pt-3.5">
        <p className="flex items-start gap-2.5 text-caption leading-4 text-text-primary">
          <Bell aria-hidden="true" size={14} strokeWidth={1.25} className="mt-px shrink-0" />
          Needs your response
        </p>
        <p className="mt-2 text-[26px] font-semibold leading-8 text-text-strong">{pad(fanRequests + BRAND_REQUESTS)}</p>
        <p className="mt-2 text-chip font-normal text-text-muted">
          {fanRequests} from fans · {BRAND_REQUESTS} from brands
        </p>
      </section>
      <section aria-label="Upcoming this week" className="rounded-lg border border-border-default px-3.5 pb-[10px] pt-3.5">
        <p className="flex items-start gap-2.5 text-caption leading-4 text-text-primary">
          <CalendarDays aria-hidden="true" size={14} strokeWidth={1.25} className="mt-px shrink-0" />
          Upcoming this week
        </p>
        <p className="mt-2 text-[26px] font-semibold leading-8 text-text-strong">{pad(upcomingCount + BRAND_CALLS)}</p>
        <p className="mt-2 text-chip font-normal text-text-muted">
          {nextStart ? nextLabel(parseLocal(nextStart), now) : "Nothing scheduled"}
        </p>
      </section>
      <section aria-label="Earned from calls" className="col-span-2 mt-px rounded-lg border border-border-default px-[19px] pb-[19px] pt-[19px]">
        <p className="flex items-center gap-2.5 text-caption text-text-primary">
          <Wallet aria-hidden="true" size={14} strokeWidth={1.25} />
          Earned from calls · Oct
        </p>
        <p className="mt-1.5 text-[26px] font-bold leading-8 text-text-strong">₹24,300</p>
        <p className="mt-2 text-chip font-normal text-text-muted">+18% vs September</p>
      </section>
    </div>
  );
}
