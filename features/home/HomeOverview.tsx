"use client";

import Link from "next/link";
import { ArrowRightIcon, BellIcon, CalendarIcon, GlobeIcon, WalletIcon } from "@phosphor-icons/react/ssr";
import { buttonClasses } from "@/components/ui/Button";
import { BRAND_CALLS, BRAND_REQUESTS } from "@/lib/seed";
import { activeCalls } from "@/lib/calls";
import { formatDay, formatRange, formatWhenShort, parseLocal } from "@/lib/time";
import { useBookings } from "@/store/bookingsStore";
import { useCalls } from "@/store/callsStore";
import { useClock } from "@/store/clockStore";
import { useSession } from "@/store/sessionStore";
import { CallList } from "./CallList";
import { Greeting } from "./Greeting";
import { StatTile } from "./StatTile";

const pad = (value: number) => String(value).padStart(2, "0");
const kindName = (kind: "video" | "voice") => (kind === "video" ? "Video" : "Voice");
const linkClass = "inline-flex items-center gap-1 rounded-sm text-caption-medium text-text-primary hover:text-text-strong";

export function HomeOverview() {
  const username = useSession((state) => state.user?.username);
  const setupStarted = useBookings((state) => state.setupStarted);
  const allRequests = useCalls((state) => state.requests);
  const upcoming = useCalls((state) => state.upcoming);
  const now = useClock((state) => state.now);

  // nothing to show until bookings are set up
  const requests = setupStarted ? allRequests : [];
  const calls = setupStarted ? activeCalls(upcoming, now) : [];
  const brandRequests = setupStarted ? BRAND_REQUESTS : 0;
  const brandCalls = setupStarted ? BRAND_CALLS : 0;

  return (
    <div className="px-4 pb-16 pt-6 sm:px-8 lg:pl-[34px] lg:pr-10 lg:pt-8">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <Greeting />
        </div>
        <Link href="/dashboard/bookings" className={buttonClasses("primary", "md")}>
          <CalendarIcon aria-hidden="true" size={16} />
          {setupStarted ? "Open bookings" : "Set up bookings"}
        </Link>
      </div>

      <div className="mt-[23px] grid grid-cols-2 gap-[17px] lg:grid-cols-4">
        <StatTile label="Needs your response" icon={BellIcon} value={pad(requests.length + brandRequests)}>
          {requests.length} from fans · {brandRequests} from brands
        </StatTile>
        <StatTile label="Upcoming this week" icon={CalendarIcon} value={pad(calls.length + brandCalls)}>
          {calls[0] ? `Next: ${formatWhenShort(parseLocal(calls[0].start), now)}` : "Nothing scheduled"}
        </StatTile>
        <StatTile label="Earned from calls · Oct" icon={WalletIcon} value={setupStarted ? "₹24,300" : "₹0"}>
          {setupStarted ? "+18% vs September" : "No calls yet"}
        </StatTile>
        <StatTile
          label="Your page"
          icon={GlobeIcon}
          small
          value={
            <>
              creators.app/
              <wbr />
              {username}
            </>
          }
        >
          <Link href="/onboarding/website" className="rounded-sm underline underline-offset-2 hover:text-text-strong">
            Customize colour and font
          </Link>
        </StatTile>
      </div>

      {setupStarted ? (
        <div className="mt-[25px] grid grid-cols-1 items-start gap-[17px] md:grid-cols-2">
          <CallList
            title="Needs your response"
            emptyText="No requests waiting."
            rows={requests.map((request) => {
              const start = parseLocal(request.start);
              return {
                id: request.id,
                name: request.name,
                detail: `${formatDay(start)} · ${formatRange(start, request.minutes)} · ${kindName(request.kind)}`,
                price: request.price,
              };
            })}
          />
          <CallList
            title="Upcoming"
            emptyText="Nothing scheduled."
            rows={calls.map((call) => ({
              id: call.id,
              name: call.name,
              detail: `${formatWhenShort(parseLocal(call.start), now)} · ${kindName(call.kind)} · ${call.minutes} min`,
              price: call.price,
            }))}
          />
        </div>
      ) : (
        <section aria-label="Set up bookings" className="mt-[25px] rounded-lg border border-border-default px-5 py-12 text-center">
          <h2 className="text-card-title text-text-strong">Set up bookings to see requests</h2>
          <p className="mt-2 text-body-sm text-text-secondary">Add your hours and prices so fans and brands can book you.</p>
        </section>
      )}

      <div className="mt-5">
        <Link href="/dashboard/bookings/availability" className={linkClass}>
          Availability and pricing
          <ArrowRightIcon aria-hidden="true" size={12} />
        </Link>
      </div>
    </div>
  );
}
