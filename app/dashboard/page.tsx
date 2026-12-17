import type { Metadata } from "next";
import { HomeOverview } from "@/features/bookings/HomeOverview";

export const metadata: Metadata = { title: "Home · Creators.app" };

export default function DashboardHome() {
  return <HomeOverview />;
}
