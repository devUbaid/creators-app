"use client";

import { useId, useState } from "react";
import { CalendarDays, TriangleAlert, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { RangeCalendar } from "@/components/ui/RangeCalendar";
import { dayKey, formatDateSpan, fromDayKey, type UnavailableRange } from "@/lib/availability";
import { formatDay, formatTime, parseLocal } from "@/lib/time";
import type { UpcomingCall } from "@/types/bookings";

interface AddUnavailableModalProps {
  existing: UnavailableRange[];
  /** Booked calls, used for the "calls fall on these days" warning. */
  upcoming: UpcomingCall[];
  /** Mock "today". */
  now: number;
  onClose: () => void;
  onAdd: (range: { start: string; end: string; note: string }) => void;
}

const MAX_NOTE = 60;
const DAY_MS = 86_400_000;

/** C27: calendar range picker, optional note and a warning about calls that are already booked. */
export function AddUnavailableModal({ existing, upcoming, now, onClose, onAdd }: AddUnavailableModalProps) {
  const today = dayKey(new Date(now));
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const titleId = useId();
  const noteId = useId();

  const isBlocked = (day: string) => existing.some((range) => day >= range.start && day <= range.end);
  const spansBlocked = (a: string, b: string) => existing.some((range) => range.start <= b && range.end >= a);

  function pick(day: string) {
    if (!start || end) {
      setStart(day);
      setEnd(null);
      return;
    }
    const [lo, hi] = day < start ? [day, start] : [start, day];
    if (spansBlocked(lo, hi)) {
      // The range would swallow days that are already off: start over from this day.
      setStart(day);
      setEnd(null);
      return;
    }
    setStart(lo);
    setEnd(hi);
  }

  const lo = start;
  const hi = end ?? start;
  const dayCount = lo && hi ? Math.round((fromDayKey(hi).getTime() - fromDayKey(lo).getTime()) / DAY_MS) + 1 : 0;
  const summaryDay = (key: string) => formatDay(fromDayKey(key).getTime());

  const conflicts = lo && hi ? upcoming.filter((call) => {
    const key = dayKey(new Date(parseLocal(call.start)));
    return key >= lo && key <= hi;
  }) : [];

  return (
    <Modal
      onClose={onClose}
      labelledBy={titleId}
      backdropClassName="bg-overlay-modal"
      panelClassName="max-w-[560px] rounded-2xl bg-surface-raised shadow-elevation-lg"
    >
      <form
        className="px-7 pb-7 pt-7"
        onSubmit={(event) => {
          event.preventDefault();
          if (lo && hi) onAdd({ start: lo, end: hi, note: note.trim() });
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-subheading-lg text-text-strong">
              Add unavailable days
            </h2>
            <p className="text-body-sm text-text-secondary">Pick the days you’re not available. No one can book you on these days.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-1 flex size-8 shrink-0 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover"
          >
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-[17px]">
          <RangeCalendar
            minDay={today}
            initialMonth={today}
            start={lo}
            end={end}
            isDisabled={isBlocked}
            onPick={pick}
            footnote={
              existing.length > 0
                ? existing
                    .map((range) => `${formatDateSpan(range.start, range.end)} is already unavailable${range.note ? ` (${range.note})` : ""}`)
                    .join(" · ")
                : undefined
            }
          />
        </div>

        {lo && hi ? (
          <p
            role="status"
            className="mt-[19px] flex items-center gap-2 rounded-md bg-surface-sidebar px-3.5 py-[9px] text-caption-medium font-semibold text-text-strong"
          >
            <CalendarDays aria-hidden="true" size={14} strokeWidth={1.25} />
            {lo === hi ? summaryDay(lo) : `${summaryDay(lo)} – ${summaryDay(hi)}`} · {dayCount} {dayCount === 1 ? "day" : "days"}{" "}
            unavailable
          </p>
        ) : null}

        <div className="mt-[15px]">
          <label htmlFor={noteId} className="text-button-sm text-text-strong">
            Note for yourself (optional)
          </label>
          <input
            id={noteId}
            value={note}
            maxLength={MAX_NOTE}
            onChange={(event) => setNote(event.target.value)}
            placeholder="e.g. Travelling"
            className="mt-[5px] h-10 w-full rounded-md border border-border-default bg-surface-raised px-3 text-body-sm text-text-strong outline-none placeholder:text-text-muted focus:border-button-primary focus:shadow-[inset_0_0_0_1px_var(--color-button-primary)]"
          />
        </div>

        {conflicts.length > 0 ? (
          <div role="alert" className="mt-4 rounded-xl border border-border-warning bg-surface-warning px-4 py-3.5 text-text-warning">
            <p className="flex items-center gap-2 text-caption-medium font-semibold">
              <TriangleAlert aria-hidden="true" size={14} strokeWidth={1.5} />
              {conflicts.length} booked {conflicts.length === 1 ? "call falls" : "calls fall"} on these days
            </p>
            <ul className="mt-2 flex flex-col gap-1">
              {conflicts.map((call) => (
                <li key={call.id} className="text-[12px] leading-4">
                  <span className="font-semibold text-text-primary">{call.name}</span>{" "}
                  <span>
                    {formatDay(parseLocal(call.start))} · {formatTime(parseLocal(call.start))} ·{" "}
                    {call.kind === "video" ? "Video" : "Voice"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-[12.5px] leading-[19px]">
              These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick
              another time.
            </p>
          </div>
        ) : null}

        <div className="mt-5 flex justify-end gap-2.5">
          <Button variant="outline" size="md" className="px-5" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="md" className="px-[18px]" disabled={!lo}>
            Add unavailable days
          </Button>
        </div>
      </form>
    </Modal>
  );
}
