"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, Globe } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Skeleton } from "@/components/ui/Skeleton";
import { useBookings } from "@/store/bookingsStore";
import { useSession } from "@/store/sessionStore";

const LOAD_MS = 900;

/** Dashboard home. There is no frame for it, so it is built from the shared tokens: skeletons first, then cards. */
export function HomeOverview() {
  const user = useSession((state) => state.user);
  const setupStarted = useBookings((state) => state.setupStarted);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), LOAD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <PageContainer title="Home" subtitle={`Welcome back, ${user?.firstName}. Here's where things stand.`}>
      <div aria-busy={!loaded} className="mt-8 grid gap-4 md:grid-cols-2">
        {!loaded ? (
          <>
            <p role="status" className="sr-only">
              Loading your dashboard
            </p>
            {[0, 1].map((key) => (
              <div key={key} className="rounded-2xl border border-border-default p-6">
                <Skeleton className="size-9 rounded-md" />
                <Skeleton className="mt-5 h-5 w-40" />
                <Skeleton className="mt-3 h-3.5 w-full max-w-xs" />
                <Skeleton className="mt-2 h-3.5 w-2/3 max-w-[13rem]" />
                <Skeleton className="mt-6 h-8 w-32 rounded-md" />
              </div>
            ))}
          </>
        ) : (
          <>
            <HomeCard
              icon={<Globe aria-hidden="true" size={18} strokeWidth={1.5} />}
              title="Your website"
              body={`creators.app/${user?.username} is live. Change its colour and font any time.`}
              href="/onboarding/website"
              cta="Edit website"
            />
            <HomeCard
              icon={<CalendarDays aria-hidden="true" size={18} strokeWidth={1.5} />}
              title="Bookings"
              body={
                setupStarted
                  ? "Manage call requests from fans and brands, and your upcoming calls."
                  : "Get paid for 1:1 calls with fans and brands. Setup takes about 3 minutes."
              }
              href="/dashboard/bookings"
              cta={setupStarted ? "Open bookings" : "Set up bookings"}
            />
          </>
        )}
      </div>
    </PageContainer>
  );
}

function HomeCard({
  icon,
  title,
  body,
  href,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <section className="rounded-2xl border border-border-default p-6">
      <span className="flex size-9 items-center justify-center rounded-md bg-surface-sidebar text-text-primary">{icon}</span>
      <h2 className="mt-5 text-step-title text-text-strong">{title}</h2>
      <p className="mt-2 max-w-sm text-body-sm text-text-secondary">{body}</p>
      <Link
        href={href}
        className="mt-6 inline-flex h-8 items-center gap-1.5 rounded-md border border-border-default px-3 text-button-sm text-text-strong transition-colors hover:bg-surface-hover"
      >
        {cta}
        <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
      </Link>
    </section>
  );
}
