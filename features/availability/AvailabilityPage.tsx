"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, CalendarIcon, CurrencyCircleDollarIcon, GlobeIcon } from "@phosphor-icons/react/ssr";
import { Select } from "@/components/ui/Select";
import { activeCalls } from "@/lib/calls";
import { cn } from "@/lib/cn";
import { cloneAvailability, TIMEZONES, type AvailabilityState } from "@/lib/availability";
import { useAvailability } from "@/store/availabilityStore";
import { useCalls } from "@/store/callsStore";
import { useClock } from "@/store/clockStore";
import { useLeaveGuard } from "@/store/leaveGuardStore";
import { useSession } from "@/store/sessionStore";
import { useToast } from "@/store/toastStore";
import { AddUnavailableModal } from "./AddUnavailableModal";
import { BarterCard } from "./BarterCard";
import { BookingLinkPill } from "./BookingLinkPill";
import { BookingRulesCard } from "./BookingRulesCard";
import { UnavailableDaysCard } from "./UnavailableDaysCard";
import { UnsavedModal } from "./UnsavedModal";
import { WeeklyHours } from "./WeeklyHours";

type Tab = "availability" | "pricing";
const SAVE_DELAY_MS = 1200;

/** Pending navigation while the "Save changes?" modal is open. */
type Pending = { kind: "leave"; href: string } | { kind: "tab"; tab: Tab } | null;

/** C5 – C27, C40 – C42: the availability editor (weekly hours, days off, booking rules) with the Pricing tab placeholder. */
export function AvailabilityPage() {
  const router = useRouter();
  const saved = useAvailability((state) => state.saved);
  const save = useAvailability((state) => state.save);
  const upcoming = useCalls((state) => state.upcoming);
  const now = useClock((state) => state.now);
  const username = useSession((state) => state.user?.username ?? "");
  const showToast = useToast((state) => state.show);

  const [draft, setDraft] = useState<AvailabilityState>(() => cloneAvailability(saved));
  const [tab, setTab] = useState<Tab>("availability");
  const [saving, setSaving] = useState(false);
  const [addingDays, setAddingDays] = useState(false);
  const [pending, setPending] = useState<Pending>(null);
  const saveTimer = useRef<number | null>(null);

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  useEffect(
    () => () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    },
    [],
  );

  const commit = useCallback(
    (then?: () => void) => {
      save(draft);
      showToast("Availability saved · Your booked calls stay as they are", undefined, "saved");
      then?.();
    },
    [draft, save, showToast],
  );

  // Header button: short "Saving…" state, then saved.
  function saveWithDelay() {
    if (saving || !dirty) return;
    setSaving(true);
    saveTimer.current = window.setTimeout(() => {
      commit();
      setSaving(false);
    }, SAVE_DELAY_MS);
  }

  // Let the sidebar (and any other in-app link) ask before leaving with unsaved edits.
  const requestLeave = useCallback((href: string) => setPending({ kind: "leave", href }), []);
  useEffect(() => {
    useLeaveGuard.getState().setGuard(dirty, requestLeave);
    return () => useLeaveGuard.getState().setGuard(false, null);
  }, [dirty, requestLeave]);

  // Browser reload / tab close.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  function goToTab(next: Tab) {
    if (next === tab) return;
    if (dirty) setPending({ kind: "tab", tab: next });
    else setTab(next);
  }

  function finishPending(action: "discard" | "save") {
    const target = pending;
    if (!target) return;
    const proceed = () => {
      setPending(null);
      if (target.kind === "tab") {
        setTab(target.tab);
      } else {
        // The guard is released once `dirty` is false, so the navigation is not intercepted again.
        useLeaveGuard.getState().setGuard(false, null);
        router.push(target.href);
      }
    };
    if (action === "save") {
      commit(proceed);
    } else {
      setDraft(cloneAvailability(saved));
      proceed();
    }
  }

  return (
    <div className="px-4 pb-28 pt-5 sm:px-8 lg:pl-[34px] lg:pr-10 lg:pt-[27px]">
      <Link
        href="/dashboard/bookings"
        onClick={(event) => {
          if (dirty) {
            event.preventDefault();
            requestLeave("/dashboard/bookings");
          }
        }}
        className="inline-flex items-center gap-2 rounded-sm text-caption text-text-secondary hover:text-text-strong"
      >
        <ArrowLeftIcon aria-hidden="true" size={14} />
        Bookings
      </Link>

      <div className="mt-[19px] flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="text-title-lg text-text-strong lg:mb-1">Availability &amp; pricing</h1>
          <p className="text-body-sm text-text-secondary">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 lg:mt-[9px]">
          <Select
            ariaLabel="Timezone"
            value={draft.timezone}
            options={TIMEZONES}
            onChange={(value) => setDraft({ ...draft, timezone: value })}
            icon={<GlobeIcon aria-hidden="true" size={14} className="text-text-secondary" />}
            triggerClassName="h-[39px] rounded-md border border-border-default bg-surface-raised px-[15px] text-[13.5px] text-text-strong hover:bg-surface-hover"
            align="right"
            menuClassName="min-w-[220px]"
            chevronClassName="size-3"
          />
          <button
            type="button"
            onClick={saveWithDelay}
            disabled={!dirty || saving}
            aria-live="polite"
            className={cn(
              "h-[39px] rounded-md px-[18px] text-button-md transition-colors disabled:cursor-not-allowed",
              saving
                ? "min-w-[92px] bg-surface-inverse-raised px-[18px] text-text-inverse"
                : dirty
                  ? "bg-button-primary text-text-inverse hover:bg-button-primary-hover"
                  : "bg-button-disabled-save text-text-disabled",
            )}
          >
            {saving ? "Saving…" : "Save availability"}
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="Availability and pricing" className="mt-8 inline-flex h-[46px] items-center rounded-xl border border-border-default p-1 lg:mt-[22px]">
        {(
          [
            ["availability", "Availability", CalendarIcon],
            ["pricing", "Pricing", CurrencyCircleDollarIcon],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            onClick={() => goToTab(id)}
            className={cn(
              "flex h-9 items-center gap-[9px] rounded-lg px-[19px] text-button-md transition-colors",
              tab === id ? "bg-button-primary text-text-inverse" : "font-medium text-text-secondary hover:text-text-strong",
            )}
          >
            <Icon aria-hidden="true" size={15} />
            {label}
          </button>
        ))}
      </div>

      {tab === "availability" ? (
        <div
          role="tabpanel"
          id="panel-availability"
          aria-labelledby="tab-availability"
          className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-[25px]"
        >
          <WeeklyHours weekly={draft.weekly} onChange={(weekly) => setDraft({ ...draft, weekly })} />
          <div className="grid items-start gap-[17px] md:grid-cols-2 xl:flex xl:flex-col xl:items-stretch">
            <UnavailableDaysCard
              ranges={draft.unavailable}
              onAdd={() => setAddingDays(true)}
              onRemove={(id) => setDraft({ ...draft, unavailable: draft.unavailable.filter((range) => range.id !== id) })}
            />
            <BookingRulesCard rules={draft.rules} onChange={(rules) => setDraft({ ...draft, rules })} />
            <BarterCard />
          </div>
        </div>
      ) : (
        <div role="tabpanel" id="panel-pricing" aria-labelledby="tab-pricing" className="mt-6">
          <section className="rounded-xl border border-border-default px-6 py-12 text-center">
            <h2 className="text-step-title text-text-strong">Pricing</h2>
            <p className="mx-auto mt-2 max-w-sm text-body-sm text-text-secondary">
              Prices per call length aren’t part of the current designs, so this tab is a placeholder.
            </p>
          </section>
        </div>
      )}

      {addingDays ? (
        <AddUnavailableModal
          existing={draft.unavailable}
          upcoming={activeCalls(upcoming, now)}
          now={now}
          onClose={() => setAddingDays(false)}
          onAdd={({ start, end, note }) => {
            setDraft({
              ...draft,
              unavailable: [...draft.unavailable, { id: `unav-${Date.now()}`, start, end, note }].sort((a, b) =>
                a.start.localeCompare(b.start),
              ),
            });
            setAddingDays(false);
          }}
        />
      ) : null}

      {pending ? (
        <UnsavedModal
          variant={pending.kind}
          onStay={() => setPending(null)}
          onDiscard={() => finishPending("discard")}
          onSave={() => finishPending("save")}
        />
      ) : null}

      <BookingLinkPill username={username} />
    </div>
  );
}
