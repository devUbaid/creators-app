"use client";

import { PageContainer } from "@/components/layout/PageContainer";
import { useBookings } from "@/store/bookingsStore";
import { BookingsIntro } from "./BookingsIntro";

/** /dashboard/bookings: the C0 first-time intro until bookings setup has started, then the C1 landing. */
export function BookingsHome() {
  const setupStarted = useBookings((state) => state.setupStarted);
  const startSetup = useBookings((state) => state.startSetup);

  if (!setupStarted) {
    return (
      <PageContainer title="Bookings" subtitle="Get booked for 1:1 calls by fans and brands." variant="intro">
        <BookingsIntro onSetup={startSetup} />
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title="Bookings"
      subtitle="Manage 1:1 call requests from fans and brands, and your upcoming calls."
    >
      <p className="mt-8 text-body-sm text-text-secondary">Calls landing (C1) is built in the next batch.</p>
    </PageContainer>
  );
}
