"use client";

import { CheckIcon, TrashIcon, XIcon } from "@phosphor-icons/react/ssr";
import { Select, type SelectOption } from "@/components/ui/Select";
import { formatMinutes, isMinuteInUse, overlapsOthers, TIME_STEPS, type TimeRange } from "@/lib/availability";

interface RangeEditorProps {
  day: string;
  /** All ranges of the day. */
  ranges: TimeRange[];
  /** Index being edited, or null when adding a new range. */
  index: number | null;
  /** The range as picked so far (not yet applied to the day). */
  value: TimeRange;
  onValueChange: (range: TimeRange) => void;
  onConfirm: (range: TimeRange) => void;
  onCancel: () => void;
  onRemove?: () => void;
}

const LAST_MINUTE = 24 * 60 - 1;

export function isRangeValid(ranges: TimeRange[], { from, to }: TimeRange, index: number | null) {
  return to > from && !overlapsOthers(ranges, from, to, index ?? -1);
}

const triggerClass =
  "h-[34px] w-full gap-1 whitespace-nowrap rounded-md border border-border-default bg-surface-raised px-2.5 text-[13px] text-text-strong aria-expanded:border-button-primary aria-expanded:shadow-[inset_0_0_0_1px_var(--color-button-primary)]";

/** C25: inline "from – to" editor with the time dropdowns and ✓ / × buttons. */
export function RangeEditor({ day, ranges, index, value, onValueChange, onConfirm, onCancel, onRemove }: RangeEditorProps) {
  const { from, to } = value;
  const ignore = index ?? -1;

  const fromOptions: SelectOption[] = TIME_STEPS.map((minute) => {
    const inUse = isMinuteInUse(ranges, minute, ignore);
    return { value: String(minute), label: formatMinutes(minute), disabled: inUse, hint: inUse ? "In use" : undefined };
  });
  const toOptions: SelectOption[] = [...TIME_STEPS.slice(1), LAST_MINUTE].map((minute) => ({
    value: String(minute),
    label: formatMinutes(minute),
    disabled: minute <= from || overlapsOthers(ranges, from, minute, ignore),
  }));

  const valid = isRangeValid(ranges, value, index);

  return (
    <div className="flex max-w-full flex-wrap items-center gap-2 rounded-lg bg-surface-sidebar p-1">
      <Select
        value={String(from)}
        options={fromOptions}
        ariaLabel={`${day} start time`}
        onChange={(value) => {
          const next = Number(value);
          onValueChange({ from: next, to: to <= next ? Math.min(next + 120, LAST_MINUTE) : to });
        }}
        triggerClassName={triggerClass}
        className="min-w-[92px]"
        menuClassName="mt-[41px] w-[190px]"
        listClassName="max-h-[198px]"
        defaultOpen={index === null}
        footer="Times already in your hours are greyed out."
      />
      <span aria-hidden="true" className="text-text-muted">
        –
      </span>
      <Select
        value={String(to)}
        options={toOptions}
        ariaLabel={`${day} end time`}
        onChange={(value) => onValueChange({ from, to: Number(value) })}
        triggerClassName={triggerClass}
        className="min-w-[92px]"
        menuClassName="mt-[41px] w-[150px]"
        listClassName="max-h-[198px]"
      />
      <button
        type="button"
        aria-label="Save hours"
        disabled={!valid}
        onClick={() => onConfirm({ from, to })}
        className="flex size-7 shrink-0 items-center justify-center rounded-md bg-button-primary text-text-inverse hover:bg-button-primary-hover disabled:bg-button-disabled disabled:text-text-disabled"
      >
        <CheckIcon aria-hidden="true" size={15} />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-chip text-text-secondary hover:bg-surface-hover"
      >
        <XIcon aria-hidden="true" size={15} />
      </button>
      {onRemove ? (
        <button
          type="button"
          aria-label="Remove these hours"
          onClick={onRemove}
          className="flex size-7 shrink-0 items-center justify-center rounded-md text-text-error hover:bg-surface-danger-subtle"
        >
          <TrashIcon aria-hidden="true" size={14} />
        </button>
      ) : null}
    </div>
  );
}
