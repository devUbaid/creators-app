"use client";

import { XIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/Button";
import { fromDayKey, type UnavailableRange } from "@/lib/availability";

interface UnavailableDaysCardProps {
  ranges: UnavailableRange[];
  onAdd: () => void;
  onRemove: (id: string) => void;
}

function spanLabel(range: UnavailableRange) {
  const start = fromDayKey(range.start);
  const end = fromDayKey(range.end);
  if (range.start === range.end) return String(start.getDate());
  if (start.getMonth() === end.getMonth()) return `${start.getDate()}–${end.getDate()}`;
  return `${start.getDate()}–${end.getDate()}`;
}

/** Right-hand card: days off, with an "Add unavailable days" button that opens the calendar modal (C27). */
export function UnavailableDaysCard({ ranges, onAdd, onRemove }: UnavailableDaysCardProps) {
  return (
    <section aria-labelledby="unavailable-title" className="rounded-xl border border-border-default p-5 pb-5">
      <h2 id="unavailable-title" className="text-card-title text-text-strong">
        Unavailable days
      </h2>
      <p className="mt-3 text-[12px] leading-4 text-text-muted">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>

      {ranges.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-2">
          {ranges.map((range) => (
            <li key={range.id} className="flex items-center gap-3.5 rounded-md bg-surface-stat py-2.5 pl-3.5 pr-1">
              <div className="flex w-10 shrink-0 flex-col items-center leading-none">
                <span className="text-[9.5px] font-medium uppercase tracking-[0.04em] text-text-muted">
                  {fromDayKey(range.start).toLocaleDateString("en-US", { month: "short" })}
                </span>
                <span className="mt-1 whitespace-nowrap text-card-title text-text-strong">{spanLabel(range)}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-caption-medium font-semibold text-text-strong">{range.note || "Unavailable"}</p>
                <p className="text-chip font-normal text-text-muted">Unavailable all day</p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${range.note || "unavailable days"}`}
                onClick={() => onRemove(range.id)}
                className="flex size-7 shrink-0 items-center justify-center rounded-md text-text-muted hover:bg-surface-hover hover:text-text-primary"
              >
                <XIcon aria-hidden="true" size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <Button variant="outline" size="sm" fullWidth className="mt-3 h-[35px]" onClick={onAdd}>
        Add unavailable days
      </Button>
    </section>
  );
}
