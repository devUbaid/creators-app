"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { useBookings } from "@/store/bookingsStore";
import { BookingsIntro } from "./BookingsIntro";
import { BookingsLanding } from "./BookingsLanding";

/** /dashboard/bookings: the C0 first-time intro until bookings setup has started, then the C1 landing. */
export function BookingsHome() {
  const setupStarted = useBookings((state) => state.setupStarted);
  const startSetup = useBookings((state) => state.startSetup);
  const router = useRouter();

  if (!setupStarted) {
    return (
      <PageContainer title="Bookings" subtitle="Get booked for 1:1 calls by fans and brands." variant="intro">
        <BookingsIntro
          onSetup={() => {
            startSetup();
            router.push("/dashboard/bookings/availability");
          }}
        />
      </PageContainer>
    );
  }

  return <BookingsLanding />;
}
