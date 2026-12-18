"use client";

import { useId, useState } from "react";
import { CalendarIcon, WarningIcon, XIcon } from "@phosphor-icons/react/ssr";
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
      // As in C27: the dialog starts 60px down and grows downwards, so it doesn’t move when the summary and warning appear.
      panelClassName="max-w-[560px] rounded-2xl bg-surface-raised shadow-elevation-lg [@media(min-width:1024px)_and_(min-height:900px)]:mt-[max(0px,calc(50dvh-468px))]"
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
            <XIcon aria-hidden="true" size={18} />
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
            className="mt-[19px] flex items-center gap-2 rounded-md bg-surface-hover px-3.5 py-[9px] text-caption-medium font-semibold text-text-strong"
          >
            <CalendarIcon aria-hidden="true" size={14} />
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
          <div role="alert" className="mt-4 rounded-lg bg-surface-warning px-4 pb-[14px] pt-[13px] text-text-warning">
            <p className="flex items-center gap-2 text-caption-medium font-semibold">
              <WarningIcon aria-hidden="true" size={14} />
              {conflicts.length} booked {conflicts.length === 1 ? "call falls" : "calls fall"} on these days
            </p>
            <ul className="mt-[10px] flex flex-col gap-[11px]">
              {conflicts.map((call) => (
                <li key={call.id} className="flex flex-wrap items-baseline gap-x-[9px] text-[12px] leading-4">
                  <span className="text-[13px] font-semibold text-text-strong">{call.name}</span>
                  <span className="text-text-secondary">
                    {formatDay(parseLocal(call.start))} · {formatTime(parseLocal(call.start))} ·{" "}
                    {call.kind === "video" ? "Video" : "Voice"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-[13px] leading-[19px]">
              These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick
              another time.
            </p>
          </div>
        ) : null}

        <div className="mt-[18px] flex justify-end gap-2.5">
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
