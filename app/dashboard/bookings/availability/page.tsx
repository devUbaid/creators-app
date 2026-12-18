import type { Metadata } from "next";
import { AvailabilityPage } from "@/features/availability/AvailabilityPage";

export const metadata: Metadata = { title: "Availability & pricing · Creators.app" };

export default function Page() {
  return <AvailabilityPage />;
}
