import type { Metadata } from "next";
import { AvailabilityPage } from "@/features/availability/AvailabilityPage";

export const metadata: Metadata = {
  title: "Availability & pricing · Creators.app",
  description: "Set when people can book you: weekly hours, days off and booking rules.",
};

export default function Page() {
  return <AvailabilityPage />;
}
