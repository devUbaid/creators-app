"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { useBookings } from "@/store/bookingsStore";
import { BookingsIntro } from "./BookingsIntro";
import { BookingsLanding } from "./BookingsLanding";

export function BookingsHome() {
  const setupStarted = useBookings((state) => state.setupStarted);
  const router = useRouter();

  if (!setupStarted) {
    return (
      <PageContainer title="Bookings" subtitle="Get booked for 1:1 calls by fans and brands." variant="intro">
        <BookingsIntro onSetup={() => router.push("/dashboard/bookings/availability")} />
      </PageContainer>
    );
  }

  return <BookingsLanding />;
}
