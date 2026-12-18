"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { dayKey } from "@/lib/availability";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTH_FMT = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const LABEL_FMT = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

interface RangeCalendarProps {
  /** First selectable day ("today"), local ISO date. Earlier days are greyed out. */
  minDay: string;
  /** Local ISO date of the month to show first. */
  initialMonth: string;
  start: string | null;
  end: string | null;
  /** Days that cannot be picked (already unavailable). */
  isDisabled: (day: string) => boolean;
  onPick: (day: string) => void;
  /** Small note inside the card, under the grid. */
  footnote?: ReactNode;
}

/** Month grid (weeks start on Monday) for picking a start and end day. */
export function RangeCalendar({ minDay, initialMonth, start, end, isDisabled, onPick, footnote }: RangeCalendarProps) {
  const [cursor, setCursor] = useState(() => {
    const [year, month] = initialMonth.split("-").map(Number);
    return new Date(year, month - 1, 1);
  });
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leading = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const cells: (number | null)[] = [...Array(leading).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);
  const canGoBack = dayKey(new Date(year, month, 0)) >= minDay;

  const lo = start && end ? (start < end ? start : end) : start;
  const hi = start && end ? (start < end ? end : start) : start;

  return (
    <div className="rounded-lg border border-border-default px-4 pb-3 pt-[11px]">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => setCursor(new Date(year, month - 1, 1))}
          className="flex size-7 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover disabled:opacity-30"
        >
          <ChevronLeft aria-hidden="true" size={16} strokeWidth={1.25} />
        </button>
        <p aria-live="polite" className="text-card-title text-text-strong">
          {MONTH_FMT.format(cursor)}
        </p>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setCursor(new Date(year, month + 1, 1))}
          className="flex size-7 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover"
        >
          <ChevronRight aria-hidden="true" size={16} strokeWidth={1.25} />
        </button>
      </div>

      <div role="grid" aria-label={MONTH_FMT.format(cursor)}>
        <div role="row" className="grid grid-cols-7">
          {WEEKDAYS.map((weekday) => (
            <span key={weekday} role="columnheader" className="py-1 text-center text-micro text-text-muted">
              {weekday}
            </span>
          ))}
        </div>
        {Array.from({ length: cells.length / 7 }, (_, row) => (
          <div key={row} role="row" className={cn("grid grid-cols-7", row === 0 && "mt-1")}>
            {cells.slice(row * 7, row * 7 + 7).map((day, column) => {
              if (day === null) return <span key={column} role="gridcell" className="h-[42px]" />;
              const key = dayKey(new Date(year, month, day));
              const disabled = key < minDay || isDisabled(key);
              const isEdge = key === lo || key === hi;
              const inRange = lo && hi && key > lo && key < hi;
              return (
                <span key={column} role="gridcell" className="flex h-[42px] items-center justify-center">
                  <button
                    type="button"
                    disabled={disabled}
                    aria-pressed={Boolean(isEdge || inRange)}
                    aria-label={LABEL_FMT.format(new Date(year, month, day))}
                    onClick={() => onPick(key)}
                    className={cn(
                      "h-[34px] w-full text-body-sm-medium font-normal transition-colors",
                      disabled && "cursor-not-allowed text-text-disabled",
                      !disabled && !isEdge && !inRange && "rounded-md text-text-strong hover:bg-surface-hover",
                      inRange && "bg-border-default text-text-strong",
                      isEdge && "bg-button-primary text-text-inverse",
                      isEdge && key === lo && "rounded-l-md",
                      isEdge && key === hi && "rounded-r-md",
                      isEdge && lo === hi && "rounded-md",
                    )}
                  >
                    {day}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {footnote ? <p className="mt-1.5 text-micro text-text-muted">{footnote}</p> : null}
    </div>
  );
}
