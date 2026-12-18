"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { DAYS, sameHours, shortDay, summarizeDay, type DayHours, type DayName } from "@/lib/availability";

interface CopyHoursPopoverProps {
  source: DayName;
  weekly: Record<DayName, DayHours>;
  onApply: (targets: DayName[]) => void;
  onClose: () => void;
}

const joinNames = (names: string[]) =>
  names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

/** C26 / C26b: "Copy Monday's hours to" with a checkbox per other day. */
export function CopyHoursPopover({ source, weekly, onApply, onClose }: CopyHoursPopoverProps) {
  const others = DAYS.filter((day) => day !== source);
  const same = others.filter((day) => sameHours(weekly[source], weekly[day]));
  const differing = others.filter((day) => !same.includes(day));
  // Pre-pick the weekdays that differ; if none do, the enabled days that differ.
  const weekdayCandidates = differing.filter((day) => DAYS.indexOf(day) < 5 && weekly[day].enabled);
  const initial = weekdayCandidates.length > 0 ? weekdayCandidates : differing.filter((day) => weekly[day].enabled);
  const [picked, setPicked] = useState<DayName[]>(initial);
  const rootRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    // On a phone the popover runs past the fold: bring its buttons into view (no scroll when it already fits).
    rootRef.current?.scrollIntoView({ block: "nearest" });
    rootRef.current?.querySelector<HTMLElement>("input:not(:disabled)")?.focus({ preventScroll: true });
    const onPointer = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      // Clicks on the "Copy" trigger are handled by the trigger itself.
      if (!rootRef.current?.contains(target) && !target.closest?.("[data-copy-trigger]")) onClose();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const count = picked.length;
  const label = count === 1 ? `Copy to ${picked[0]}` : `Copy to ${count} days`;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-labelledby={titleId}
      className="absolute right-0 top-11 sm:top-[calc(100%+30px)] z-40 w-[278px] animate-fade-in rounded-xl border border-border-default bg-surface-raised p-4 shadow-elevation-lg"
    >
      <h3 id={titleId} className="text-card-title leading-5 text-text-strong">
        Copy {source}’s hours to
      </h3>
      <p className="mt-1.5 text-chip font-normal text-text-secondary">{summarizeDay(weekly[source])}</p>

      {same.length > 0 ? (
        <p className="mt-3 rounded-md bg-surface-sidebar px-2.5 py-2 text-chip font-normal leading-4 text-text-primary">
          {joinNames(same.map(shortDay))} already {same.length === 1 ? "has" : "have"}{" "}
          {same.length === 1 ? "this" : "these"} hours — nothing to copy there.
        </p>
      ) : null}

      <ul className="mt-1.5 flex flex-col">
        {others.map((day) => {
          const isSame = same.includes(day);
          return (
            <li key={day} className="flex h-9 items-center justify-between gap-2">
              <Checkbox
                label={day}
                labelClassName="text-[13px] font-normal"
                checked={isSame || picked.includes(day)}
                disabled={isSame}
                onChange={(event) =>
                  setPicked((current) =>
                    event.target.checked ? [...current, day] : current.filter((item) => item !== day),
                  )
                }
              />
              {isSame ? (
                <span className="text-micro text-text-muted">Same hours</span>
              ) : !weekly[day].enabled ? (
                <span className="text-micro text-text-muted">Turns it on</span>
              ) : null}
            </li>
          );
        })}
      </ul>

      <p className="mt-1 text-micro text-text-muted">Replaces the hours on the days you pick.</p>
      <div className="mt-2 flex justify-end gap-2">
        <Button variant="outline" size="sm" className="h-9 px-4" onClick={onClose}>
          Cancel
        </Button>
        <Button size="sm" className="h-9 px-4" disabled={count === 0} onClick={() => onApply(picked)}>
          {count === 0 ? "Copy" : label}
        </Button>
      </div>
    </div>
  );
}
