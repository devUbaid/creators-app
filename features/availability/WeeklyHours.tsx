"use client";

import { PlusIcon, ShieldIcon } from "@phosphor-icons/react/ssr";
import { Checkbox } from "@/components/ui/Checkbox";
import { cn } from "@/lib/cn";
import {
  DAYS,
  DEFAULT_RANGE,
  formatRangeLabel,
  sortRanges,
  type DayHours,
  type DayName,
  type TimeRange,
} from "@/lib/availability";
import { CopyHoursPopover } from "./CopyHoursPopover";
import { isRangeValid, RangeEditor } from "./RangeEditor";

interface WeeklyHoursProps {
  weekly: Record<DayName, DayHours>;
  onChange: (weekly: Record<DayName, DayHours>) => void;
  /** The open hours editor and copy popover live with the page, which enables Save while either is open. */
  editing: EditingState | null;
  onEditingChange: (editing: EditingState | null) => void;
  copyFrom: DayName | null;
  onCopyFromChange: (day: DayName | null) => void;
}

export interface EditingState {
  day: DayName;
  /** null = adding a new range. */
  index: number | null;
  /** The range as picked in the editor. */
  range: TimeRange;
}

const MAX_RANGES = 4;

function nextRange(ranges: TimeRange[]): TimeRange {
  if (ranges.length === 0) return DEFAULT_RANGE;
  const lastEnd = Math.max(...ranges.map((range) => range.to));
  const from = Math.min(lastEnd + 60, 22 * 60);
  return { from, to: Math.min(from + 120, 23 * 60 + 30) };
}

function withRange(hours: DayHours, index: number | null, range: TimeRange): DayHours {
  const ranges = index === null ? [...hours.ranges, range] : hours.ranges.map((item, i) => (i === index ? range : item));
  return { ...hours, ranges: sortRanges(ranges) };
}

/** The week with the open editor's range applied, or `null` while that range is invalid. */
export function applyEditing(weekly: Record<DayName, DayHours>, { day, index, range }: EditingState) {
  if (!isRangeValid(weekly[day].ranges, range, index)) return null;
  return { ...weekly, [day]: withRange(weekly[day], index, range) };
}

/** C5 / C25 / C26: the weekly-hours card. */
export function WeeklyHours({ weekly, onChange, editing, onEditingChange, copyFrom, onCopyFromChange }: WeeklyHoursProps) {
  const update = (day: DayName, next: DayHours) => onChange({ ...weekly, [day]: next });

  return (
    <section aria-labelledby="weekly-hours-title" className="rounded-xl border border-border-default px-4 pb-6 pt-[22px] sm:px-[25px]">
      <h2 id="weekly-hours-title" className="text-step-title text-text-strong">
        Weekly hours
      </h2>
      <p className="mt-1 text-[13px] leading-[18px] text-text-secondary">
        Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI
        agent’s hours while it’s on.
      </p>

      <ul className="mt-4">
        {DAYS.map((day) => {
          const hours = weekly[day];
          const isEditing = editing?.day === day;
          const editingIndex = isEditing ? editing.index : null;
          const canCopy = hours.enabled && hours.ranges.length > 0;
          return (
            <li
              key={day}
              className={cn(
                "relative flex flex-wrap items-center gap-y-3 border-b border-border-subtle py-3 sm:flex-nowrap",
                hours.enabled ? "min-h-[58px]" : "min-h-[46px]",
              )}
            >
              <div className="w-[128px] shrink-0 sm:w-[152px]">
                <Checkbox
                  size={20}
                  label={day}
                  labelClassName={cn("text-body-md", hours.enabled ? "font-medium" : "font-normal text-text-tertiary")}
                  checked={hours.enabled}
                  onChange={(event) => {
                    if (event.target.checked) {
                      update(day, {
                        enabled: true,
                        ranges: hours.ranges.length ? hours.ranges : [{ ...DEFAULT_RANGE }],
                      });
                    } else {
                      if (isEditing) onEditingChange(null);
                      update(day, { ...hours, enabled: false });
                    }
                  }}
                  className="items-center [&>span]:mt-0 [&_label]:pl-1.5"
                />
              </div>

              <div
                className={cn("min-w-0 sm:order-none sm:flex-1", hours.enabled ? "order-last w-full sm:w-auto" : "flex-1")}
              >
                {hours.enabled ? (
                  <div className="flex flex-col items-start gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      {hours.ranges.map((range, index) => (
                        <button
                          key={`${range.from}-${range.to}`}
                          type="button"
                          aria-label={`Edit ${day} hours ${formatRangeLabel(range)}`}
                          onClick={() => onEditingChange({ day, index, range: hours.ranges[index] })}
                          className={cn(
                            "h-[33px] whitespace-nowrap rounded-md border bg-surface-raised px-2.5 sm:px-3 text-[13px] text-text-primary transition-colors hover:bg-surface-hover",
                            editingIndex === index ? "border-button-primary" : "border-border-default",
                          )}
                        >
                          {formatRangeLabel(range)}
                        </button>
                      ))}
                      {!(isEditing && editingIndex === null) && hours.ranges.length < MAX_RANGES && nextRange(hours.ranges).from < 23 * 60 ? (
                        <button
                          type="button"
                          aria-label={`Add hours on ${day}`}
                          onClick={() => onEditingChange({ day, index: null, range: nextRange(hours.ranges) })}
                          className="flex size-[30px] items-center justify-center rounded-md border border-border-default bg-surface-raised text-text-primary hover:bg-surface-hover"
                        >
                          <PlusIcon aria-hidden="true" size={14} />
                        </button>
                      ) : null}
                    </div>
                    {isEditing ? (
                      <RangeEditor
                        key={`${day}-${editing.index}`}
                        day={day}
                        ranges={hours.ranges}
                        index={editing.index}
                        value={editing.range}
                        onValueChange={(range) => onEditingChange({ ...editing, range })}
                        onCancel={() => onEditingChange(null)}
                        onConfirm={(range) => {
                          update(day, withRange(hours, editing.index, range));
                          onEditingChange(null);
                        }}
                        onRemove={
                          editing.index !== null && hours.ranges.length > 1
                            ? () => {
                                update(day, { ...hours, ranges: hours.ranges.filter((_, i) => i !== editing.index) });
                                onEditingChange(null);
                              }
                            : undefined
                        }
                      />
                    ) : null}
                  </div>
                ) : (
                  <span className="text-body-sm text-text-muted">Unavailable</span>
                )}
              </div>

              <button
                type="button"
                data-copy-trigger
                disabled={!canCopy}
                aria-expanded={copyFrom === day}
                aria-label={`Copy ${day}'s hours to other days`}
                onClick={() => onCopyFromChange(copyFrom === day ? null : day)}
                className={cn(
                  "ml-auto shrink-0 rounded-sm text-small transition-colors",
                  copyFrom === day ? "font-semibold text-text-strong" : "text-text-muted hover:text-text-primary",
                  !canCopy && "cursor-default hover:text-text-muted",
                )}
              >
                Copy
              </button>

              {copyFrom === day ? (
                <CopyHoursPopover
                  source={day}
                  weekly={weekly}
                  onClose={() => onCopyFromChange(null)}
                  onApply={(targets) => {
                    const next = { ...weekly };
                    for (const target of targets) {
                      next[target] = { enabled: true, ranges: weekly[day].ranges.map((range) => ({ ...range })) };
                    }
                    onChange(next);
                    onCopyFromChange(null);
                  }}
                />
              ) : null}
            </li>
          );
        })}
      </ul>

      <p className="mt-[17px] flex items-start gap-2.5 rounded-md bg-surface-stat px-4 py-3 text-[12px] leading-[18px] text-text-primary">
        <ShieldIcon aria-hidden="true" size={14} className="mt-[2px] shrink-0" />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your
        approval, and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  );
}
