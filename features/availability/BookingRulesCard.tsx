"use client";

import { Select, type SelectOption } from "@/components/ui/Select";
import { RECOMMENDED_RULES, type BookingRules } from "@/lib/availability";

interface BookingRulesCardProps {
  rules: BookingRules;
  onChange: (rules: BookingRules) => void;
}

const BREAK_OPTIONS: SelectOption[] = [0, 5, 10, 15, 30].map((value) => ({
  value: String(value),
  label: value === 0 ? "No break" : `${value} min`,
}));
const NOTICE_OPTIONS: SelectOption[] = [1, 2, 6, 12, 24, 48].map((value) => ({
  value: String(value),
  label: `${value} ${value === 1 ? "hour" : "hours"}`,
}));
const AHEAD_OPTIONS: SelectOption[] = [7, 14, 30, 60, 90].map((value) => ({
  value: String(value),
  label: `${value} days ahead`,
}));

const pillClass =
  "h-8 rounded-md bg-surface-sidebar px-3 text-[13px] font-medium text-text-strong hover:bg-surface-hover aria-expanded:bg-surface-hover";

/** "Booking rules": break between calls, notice, how far ahead people can book. */
export function BookingRulesCard({ rules, onChange }: BookingRulesCardProps) {
  return (
    <section aria-labelledby="rules-title" className="rounded-xl border border-border-default px-5 pb-[15px] pt-5">
      <h2 id="rules-title" className="text-card-title text-text-strong">
        Booking rules
      </h2>
      <p className="mt-3 text-[12px] leading-4 text-text-muted">Recommended settings — most creators keep these.</p>

      <dl className="mt-3.5 flex flex-col gap-[13px]">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[13px] text-text-strong">Break between calls</dt>
          <dd>
            <Select
              ariaLabel="Break between calls"
              value={String(rules.breakMinutes)}
              options={BREAK_OPTIONS}
              onChange={(value) => onChange({ ...rules, breakMinutes: Number(value) })}
              triggerClassName={pillClass}
              chevronClassName="size-[11px]"
              align="right"
              menuClassName="min-w-[140px]"
            />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[13px] text-text-strong">Notice before a booking</dt>
          <dd>
            <Select
              ariaLabel="Notice before a booking"
              value={String(rules.noticeHours)}
              options={NOTICE_OPTIONS}
              onChange={(value) => onChange({ ...rules, noticeHours: Number(value) })}
              triggerClassName={pillClass}
              chevronClassName="size-[11px]"
              align="right"
              menuClassName="min-w-[140px]"
            />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[13px] text-text-strong">Book up to</dt>
          <dd>
            <Select
              ariaLabel="Book up to"
              value={String(rules.aheadDays)}
              options={AHEAD_OPTIONS}
              onChange={(value) => onChange({ ...rules, aheadDays: Number(value) })}
              triggerClassName={pillClass}
              chevronClassName="size-[11px]"
              align="right"
              menuClassName="min-w-[150px]"
            />
          </dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={() => onChange({ ...RECOMMENDED_RULES })}
        className="mt-[9px] rounded-sm text-[12.5px] font-semibold text-text-strong"
      >
        Reset to recommended
      </button>
    </section>
  );
}
