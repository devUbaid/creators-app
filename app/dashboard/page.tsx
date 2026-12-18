import type { Metadata } from "next";
import { HomeOverview } from "@/features/bookings/HomeOverview";

export const metadata: Metadata = {
  title: "Home · Creators.app",
  description: "What is happening with your creator page today.",
};

export default function DashboardHome() {
  return <HomeOverview />;
}
